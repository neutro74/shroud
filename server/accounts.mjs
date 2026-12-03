// Accounts: access tokens (invites) made by admins, username + password sign-in, sessions, profiles, synced
// data and the admin's tools. Session tokens double as the relay key, so signing in is what unlocks browsing.
import { randomBytes, scryptSync, timingSafeEqual, createHash, randomUUID } from 'node:crypto';
import { writeFileSync, unlinkSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import os from 'node:os';
import { q, tx, audit, getConfig, setConfig, diskUsage, MEDIA_DIR } from './store.mjs';
import { netPolicy, setNetPolicy } from './netpolicy.mjs';
import { emit, liveUsers } from './live.mjs';

const RELAY_KEY = process.env.RELAY_KEY || '';
export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}
const fail = (status, message) => {
  throw new HttpError(status, message);
};

/* ---------- passwords and sessions ---------- */

function hashPassword(pw) {
  const salt = randomBytes(16);
  const hash = scryptSync(pw, salt, 64);
  return `scrypt$${salt.toString('base64')}$${hash.toString('base64')}`;
}
function checkPassword(pw, stored) {
  const [, salt, hash] = String(stored).split('$');
  if (!salt || !hash) return false;
  const want = Buffer.from(hash, 'base64');
  const got = scryptSync(pw, Buffer.from(salt, 'base64'), want.length);
  return timingSafeEqual(got, want);
}
const sha = (s) => createHash('sha256').update(s).digest('hex');

function newSession(userId, agent) {
  const token = 'u.' + randomBytes(24).toString('base64url');
  const now = Date.now();
  q('INSERT INTO sessions (hash, user, created, seen, agent) VALUES (?, ?, ?, ?, ?)').run(sha(token), userId, now, now, String(agent || '').slice(0, 200));
  return token;
}

const seenWrites = new Map();
// What a relay path key stands for: the admin's relay key, a signed-in user, the public sign-in door, or nothing.
export function resolveKey(key) {
  if (!key) return RELAY_KEY ? null : { kind: 'open' };
  if (RELAY_KEY && key.length === RELAY_KEY.length && timingSafeEqual(Buffer.from(key), Buffer.from(RELAY_KEY))) return { kind: 'relay' };
  if (key === 'pub') return { kind: 'public' };
  if (!key.startsWith('u.') || key.length > 80) return null;
  const hash = sha(key);
  const row = q('SELECT s.hash, u.* FROM sessions s JOIN users u ON u.id = s.user WHERE s.hash = ?').get(hash);
  if (!row || row.disabled) return null;
  const now = Date.now();
  if (now - (seenWrites.get(hash) ?? 0) > 60_000) {
    seenWrites.set(hash, now);
    q('UPDATE sessions SET seen = ? WHERE hash = ?').run(now, hash);
    q('UPDATE users SET seen = ? WHERE id = ?').run(now, row.id);
  }
  return { kind: 'user', user: row, session: hash };
}

/* ---------- users ---------- */

const USERNAME = /^[a-z0-9_.]{2,32}$/;
const RESERVED = new Set(['admin', 'administrator', 'shroud', 'system', 'support', 'mod', 'moderator', 'everyone', 'here', 'root']);
const ROLES = new Set(['member', 'admin']);

const STATUSES = new Set(['online', 'idle', 'dnd', 'invisible']);

const hex = (v, fallback) => (typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v) ? v.toLowerCase() : fallback);
const text = (v, max) => (typeof v === 'string' ? v.replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, '').slice(0, max) : '');
const mediaId = (v) => (typeof v === 'string' && /^[a-f0-9]{32}$/.test(v) && existsSync(join(MEDIA_DIR, v)) ? v : null);
const isVideo = (id) => !!id && q('SELECT type FROM media WHERE id = ?').get(id)?.type?.startsWith('video/');

// A profile: picture and banner (images, GIFs or short videos), bio, pronouns and status.
const PROFILE_KEYS = ['bio', 'pronouns', 'avatar', 'avatarVideo', 'banner', 'bannerVideo', 'status', 'customStatus'];
function cleanProfile(p, old = {}) {
  const out = Object.fromEntries(Object.entries(old).filter(([k]) => PROFILE_KEYS.includes(k)));
  if ('bio' in p) out.bio = text(p.bio, 300);
  if ('pronouns' in p) out.pronouns = text(p.pronouns, 40);
  if ('avatar' in p) {
    out.avatar = p.avatar ? mediaId(p.avatar) : null;
    out.avatarVideo = isVideo(out.avatar);
  }
  if ('banner' in p) {
    out.banner = p.banner ? mediaId(p.banner) : null;
    out.bannerVideo = isVideo(out.banner);
  }
  if ('status' in p) out.status = STATUSES.has(p.status) ? p.status : 'online';
  if ('customStatus' in p) out.customStatus = text(p.customStatus, 80);
  return out;
}

const parseProfile = (row) => {
  try {
    const p = JSON.parse(row.profile || '{}');
    return Object.fromEntries(Object.entries(p).filter(([k]) => PROFILE_KEYS.includes(k)));
  } catch {
    return {};
  }
};

export const isOnline = (row) => Date.now() - (row.seen || 0) < 150_000;

export function linksOf(id, all = false) {
  return q('SELECT kind, ext_id, name, url, verified, shown, at FROM links WHERE user = ? ORDER BY at').all(id)
    .filter((l) => all || l.shown)
    .map((l) => ({ kind: l.kind, id: l.ext_id, name: l.name, url: l.url, verified: !!l.verified, shown: !!l.shown, at: l.at }));
}

export function perksOf(id) {
  const perks = [];
  if (q("SELECT 1 FROM links WHERE user = ? AND kind = 'steam' AND verified = 1").get(id)) perks.push('steam');
  return perks;
}

function badgesOf(row, links) {
  const b = [];
  if (row.role === 'admin') b.push('admin');
  if (links.some((l) => l.kind === 'steam' && l.verified)) b.push('steam');
  if (links.filter((l) => l.verified).length >= 3) b.push('connected');
  const first = q('SELECT created FROM users ORDER BY created LIMIT 1 OFFSET 9').get();
  if (!first || row.created <= first.created) b.push('early');
  return b;
}

// What anyone signed in may see about a user.
export function publicUser(row) {
  if (!row) return null;
  const profile = parseProfile(row);
  const links = linksOf(row.id);
  const status = profile.status === 'invisible' || !isOnline(row) ? 'offline' : profile.status || 'online';
  return {
    id: row.id,
    username: row.username,
    display: row.display,
    role: row.role,
    created: row.created,
    status,
    profile: { ...profile, status: undefined },
    links,
    badges: badgesOf(row, links),
  };
}

// What the user sees about themselves.
export function selfUser(row) {
  const pub = publicUser(row);
  return { ...pub, profile: parseProfile(row), links: linksOf(row.id, true), perks: perksOf(row.id), disabled: !!row.disabled };
}

const userById = (id) => q('SELECT * FROM users WHERE id = ?').get(id);
const userByName = (name) => q('SELECT * FROM users WHERE username = ?').get(String(name || '').toLowerCase());

function checkUsername(name, selfId) {
  const u = String(name || '').trim().toLowerCase();
  if (!USERNAME.test(u)) fail(400, 'Usernames are 2–32 characters: letters, numbers, _ and .');
  if (RESERVED.has(u)) fail(400, 'That username is reserved.');
  const other = userByName(u);
  if (other && other.id !== selfId) fail(409, 'That username is taken.');
  return u;
}
function checkPasswordRules(pw) {
  if (typeof pw !== 'string' || pw.length < 6) fail(400, 'Passwords need at least 6 characters.');
  if (pw.length > 200) fail(400, 'That password is too long.');
  return pw;
}

/* ---------- sign-in throttling ---------- */

const failures = new Map();
function throttle(key) {
  const now = Date.now();
  const f = failures.get(key);
  if (f && f.n >= 8 && now - f.t < 10 * 60_000) fail(429, 'Too many tries. Wait a few minutes and try again.');
}
function noteFailure(key) {
  const now = Date.now();
  const f = failures.get(key);
  failures.set(key, !f || now - f.t > 10 * 60_000 ? { n: 1, t: now } : { n: f.n + 1, t: f.t });
}

/* ---------- invites (access tokens) ---------- */

const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
function inviteCode() {
  const b = randomBytes(12);
  let s = '';
  for (let i = 0; i < 12; i++) s += ALPHABET[b[i] % ALPHABET.length];
  return `${s.slice(0, 4)}-${s.slice(4, 8)}-${s.slice(8)}`;
}

export function makeInvite({ role, maxUses = 1, expiresDays = 0, note = '', by = null, via = '' }) {
  role = ROLES.has(role) ? role : 'member';
  maxUses = Math.max(0, Math.min(1000, Math.floor(Number(maxUses))));
  const days = Number(expiresDays || 0);
  const code = inviteCode();
  q('INSERT INTO invites (code, note, role, max_uses, uses, expires, created, by) VALUES (?, ?, ?, ?, 0, ?, ?, ?)').run(
    code, text(note, 80), role, maxUses, days > 0 ? Date.now() + days * 864e5 : 0, Date.now(), by,
  );
  audit(by, 'invite', `${code} (${role}, ${maxUses || '∞'} uses)${via ? ` ${via}` : ''}`);
  return q('SELECT * FROM invites WHERE code = ?').get(code);
}

function takeInvite(code) {
  const c = String(code || '').trim();
  if (RELAY_KEY && c === RELAY_KEY) return { code: null, role: 'admin' };
  const inv = q('SELECT * FROM invites WHERE code = ?').get(c.toUpperCase());
  if (!inv || inv.revoked) fail(403, 'That access token is not valid.');
  if (inv.expires && inv.expires < Date.now()) fail(403, 'That access token has expired.');
  if (inv.max_uses && inv.uses >= inv.max_uses) fail(403, 'That access token has already been used.');
  return { code: inv.code, role: inv.role };
}

/* ---------- media ---------- */

const MAGIC = [
  ['image/png', (b) => b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47],
  ['image/jpeg', (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff],
  ['image/gif', (b) => b.subarray(0, 4).toString('latin1') === 'GIF8'],
  ['image/webp', (b) => b.subarray(0, 4).toString('latin1') === 'RIFF' && b.subarray(8, 12).toString('latin1') === 'WEBP'],
  ['video/webm', (b) => b[0] === 0x1a && b[1] === 0x45 && b[2] === 0xdf && b[3] === 0xa3],
  ['video/mp4', (b) => b.subarray(4, 8).toString('latin1') === 'ftyp'],
];
export const MAX_MEDIA = 10 * 1024 * 1024;

export function saveMedia(userId, body) {
  if (!body?.length) fail(400, 'Nothing uploaded.');
  if (body.length > MAX_MEDIA) fail(413, 'Files can be up to 10 MB.');
  const type = MAGIC.find(([, ok]) => ok(body))?.[0];
  if (!type) fail(415, 'Only PNG, JPEG, GIF or WebP images, or MP4 or WebM videos.');
  const id = randomBytes(16).toString('hex');
  writeFileSync(join(MEDIA_DIR, id), body);
  q('INSERT INTO media (id, user, type, size, created) VALUES (?, ?, ?, ?, ?)').run(id, userId, type, body.length, Date.now());
  return { id, type };
}

export function mediaInfo(id) {
  if (!/^[a-f0-9]{32}$/.test(id)) return null;
  return q('SELECT * FROM media WHERE id = ?').get(id);
}

/* ---------- sync ---------- */

const SYNC_NS = /^[a-z][a-z0-9_-]{0,31}$/;
const MAX_SYNC = 2 * 1024 * 1024;

/* ---------- routes ---------- */

const START = Date.now();
export const routes = {
  // Signing up with an access token from an admin. The relay key also works, once, to make the first admin.
  'POST /auth/signup': ({ body, agent, ip }) => {
    throttle('ip:' + ip);
    const inv = takeInvite(body.token);
    if (inv.code && getConfig('features', {}).signups === false) fail(403, 'New accounts are paused right now.');
    const username = checkUsername(body.username);
    const password = checkPasswordRules(body.password);
    const display = text(body.display, 32).trim() || username;
    const id = randomUUID();
    const now = Date.now();
    tx(() => {
      q('INSERT INTO users (id, username, display, pass, role, created, seen, invite, profile) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)').run(
        id, username, display, hashPassword(password), inv.role, now, now, inv.code ?? 'relay-key',
        JSON.stringify({ status: 'online' }),
      );
      if (inv.code) q('UPDATE invites SET uses = uses + 1 WHERE code = ?').run(inv.code);
    });
    audit(id, 'signup', `${username} (${inv.role}) with ${inv.code ?? 'relay key'}`);
    return { session: newSession(id, agent), user: selfUser(userById(id)) };
  },

  'POST /auth/login': ({ body, agent, ip }) => {
    const name = String(body.username || '').trim().toLowerCase();
    throttle('ip:' + ip);
    throttle('user:' + name);
    const row = userByName(name);
    if (!row || !checkPassword(String(body.password || ''), row.pass)) {
      noteFailure('ip:' + ip);
      noteFailure('user:' + name);
      fail(401, 'Wrong username or password.');
    }
    if (row.disabled) fail(403, 'This account is turned off. Ask an admin.');
    failures.delete('user:' + name);
    audit(row.id, 'login', agent);
    return { session: newSession(row.id, agent), user: selfUser(row) };
  },

  'POST /auth/logout': ({ auth }) => {
    if (auth.session) q('DELETE FROM sessions WHERE hash = ?').run(auth.session);
    return {};
  },

  'GET /auth/me': ({ user }) => ({ user: selfUser(user), announcement: getConfig('announcement', null), features: getConfig('features', {}), links: getConfig('links', {}) }),

  'GET /auth/sessions': ({ user, auth }) => ({
    sessions: q('SELECT hash, created, seen, agent FROM sessions WHERE user = ? ORDER BY seen DESC').all(user.id).map((s) => ({ id: s.hash.slice(0, 12), created: s.created, seen: s.seen, agent: s.agent, current: s.hash === auth.session })),
  }),

  'POST /auth/sessions/end': ({ user, auth, body }) => {
    if (body.all) q('DELETE FROM sessions WHERE user = ? AND hash != ?').run(user.id, auth.session);
    else if (typeof body.id === 'string' && body.id.length === 12) q("DELETE FROM sessions WHERE user = ? AND substr(hash, 1, 12) = ? AND hash != ?").run(user.id, body.id, auth.session);
    return {};
  },

  'POST /auth/password': ({ user, body, auth }) => {
    if (!checkPassword(String(body.old || ''), user.pass)) fail(401, 'Your current password is wrong.');
    q('UPDATE users SET pass = ? WHERE id = ?').run(hashPassword(checkPasswordRules(body.password)), user.id);
    q('DELETE FROM sessions WHERE user = ? AND hash != ?').run(user.id, auth.session);
    audit(user.id, 'password');
    return {};
  },

  'PATCH /me': ({ user, body }) => {
    if ('username' in body) {
      const u = checkUsername(body.username, user.id);
      if (u !== user.username) {
        q('UPDATE users SET username = ? WHERE id = ?').run(u, user.id);
        audit(user.id, 'rename', `${user.username} → ${u}`);
      }
    }
    if ('display' in body) q('UPDATE users SET display = ? WHERE id = ?').run(text(body.display, 32).trim() || user.username, user.id);
    if (body.profile && typeof body.profile === 'object') q('UPDATE users SET profile = ? WHERE id = ?').run(JSON.stringify(cleanProfile(body.profile, parseProfile(user))), user.id);
    const row = userById(user.id);
    // Everyone with Veil open sees the new name, picture and status straight away.
    emit(liveUsers(), 'user', { user: publicUser(row) });
    return { user: selfUser(row) };
  },

  'POST /media': ({ user, raw }) => saveMedia(user.id, raw),

  // Roughly where the person is, from their connection's address, for when the browser won't share location.
  'GET /geo': async ({ ip }) => {
    const addr = String(ip || '').replace(/^::ffff:/, '');
    if (!addr || /^(127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|::1|100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7])\.)/.test(addr)) fail(404, 'Can’t tell where you are from here.');
    const r = await fetch(`http://ip-api.com/json/${encodeURIComponent(addr)}?fields=status,city,regionName,country,lat,lon,timezone`, { signal: AbortSignal.timeout(8000) }).then((x) => x.json()).catch(() => null);
    if (r?.status !== 'success') fail(404, 'Can’t tell where you are.');
    return { name: r.city, region: [r.regionName, r.country].filter(Boolean).join(', '), lat: r.lat, lon: r.lon, tz: r.timezone };
  },

  'GET /users/:name': ({ params }) => {
    const row = userByName(params.name) ?? userById(params.name);
    if (!row || row.disabled) fail(404, 'No such user.');
    return { user: publicUser(row) };
  },

  'GET /users': ({ query }) => {
    const ids = String(query.ids || '').split(',').filter(Boolean).slice(0, 200);
    if (ids.length) return { users: ids.map(userById).filter((r) => r && !r.disabled).map(publicUser) };
    const term = String(query.q || '').toLowerCase().replace(/[%_]/g, '');
    const rows = q("SELECT * FROM users WHERE disabled = 0 AND (username LIKE ? OR lower(display) LIKE ?) ORDER BY seen DESC LIMIT 50").all(`%${term}%`, `%${term}%`);
    return { users: rows.map(publicUser) };
  },

  'GET /sync': ({ user }) => ({ items: q('SELECT ns, rev, at FROM sync WHERE user = ?').all(user.id) }),

  'GET /sync/:ns': ({ user, params }) => {
    const r = q('SELECT data, rev, at FROM sync WHERE user = ? AND ns = ?').get(user.id, params.ns);
    return r ? { data: JSON.parse(r.data), rev: r.rev, at: r.at } : { data: null, rev: 0, at: 0 };
  },

  // Saves one synced document. With base, refuses (409) if another device saved since, so the page can merge.
  'PUT /sync/:ns': ({ user, params, body }) => {
    if (!SYNC_NS.test(params.ns)) fail(400, 'bad name');
    const data = JSON.stringify(body.data ?? null);
    if (data.length > MAX_SYNC) fail(413, 'That is too much to sync.');
    const cur = q('SELECT rev, at FROM sync WHERE user = ? AND ns = ?').get(user.id, params.ns);
    if (cur && typeof body.base === 'number' && body.base !== cur.rev) return { conflict: true, rev: cur.rev, ...routes['GET /sync/:ns']({ user, params }) };
    const rev = (cur?.rev ?? 0) + 1;
    const at = Date.now();
    q('INSERT INTO sync (user, ns, data, rev, at) VALUES (?, ?, ?, ?, ?) ON CONFLICT(user, ns) DO UPDATE SET data = excluded.data, rev = excluded.rev, at = excluded.at').run(user.id, params.ns, data, rev, at);
    return { rev, at };
  },

  'DELETE /sync/:ns': ({ user, params }) => {
    q('DELETE FROM sync WHERE user = ? AND ns = ?').run(user.id, params.ns);
    return {};
  },

  /* ----- admin ----- */

  'GET /admin/overview': () => {
    const now = Date.now();
    const count = (sqlText, ...a) => q(sqlText).get(...a).n;
    const mem = process.memoryUsage();
    return {
      users: count('SELECT count(*) n FROM users'),
      admins: count("SELECT count(*) n FROM users WHERE role = 'admin'"),
      disabled: count('SELECT count(*) n FROM users WHERE disabled = 1'),
      online: count('SELECT count(*) n FROM users WHERE seen > ?', now - 150_000),
      activeToday: count('SELECT count(*) n FROM users WHERE seen > ?', now - 864e5),
      sessions: count('SELECT count(*) n FROM sessions'),
      invites: count('SELECT count(*) n FROM invites WHERE revoked = 0 AND (max_uses = 0 OR uses < max_uses) AND (expires = 0 OR expires > ?)', now),
      media: count('SELECT count(*) n FROM media'),
      signupsWeek: count('SELECT count(*) n FROM users WHERE created > ?', now - 7 * 864e5),
      server: {
        uptime: now - START,
        hostUptime: os.uptime() * 1000,
        load: os.loadavg(),
        cpus: os.cpus().length,
        memory: { rss: mem.rss, heap: mem.heapUsed, free: os.freemem(), total: os.totalmem() },
        disk: diskUsage(),
        node: process.version,
        platform: `${os.platform()} ${os.arch()}`,
      },
      stats: globalThis.shroudStats ?? {},
    };
  },

  'GET /admin/invites': () => ({ invites: q('SELECT i.*, u.username AS by_name FROM invites i LEFT JOIN users u ON u.id = i.by ORDER BY i.created DESC').all() }),

  'POST /admin/invites': ({ user, body }) => ({ invite: makeInvite({ ...body, by: user.id }) }),

  'POST /admin/invites/revoke': ({ user, body }) => {
    q('UPDATE invites SET revoked = 1 WHERE code = ?').run(String(body.code || ''));
    audit(user.id, 'revoke invite', body.code);
    return {};
  },

  'POST /admin/invites/delete': ({ user, body }) => {
    q('DELETE FROM invites WHERE code = ?').run(String(body.code || ''));
    audit(user.id, 'delete invite', body.code);
    return {};
  },

  'GET /admin/users': () => ({
    users: q('SELECT u.*, (SELECT count(*) FROM sessions s WHERE s.user = u.id) AS sessions FROM users u ORDER BY u.created DESC').all().map((r) => ({
      ...publicUser(r),
      disabled: !!r.disabled,
      seen: r.seen,
      invite: r.invite,
      sessions: r.sessions,
      online: isOnline(r),
    })),
  }),

  'POST /admin/users/update': ({ user, body }) => {
    const target = userById(body.id);
    if (!target) fail(404, 'No such user.');
    if ('role' in body) {
      if (!ROLES.has(body.role)) fail(400, 'bad role');
      if (target.id === user.id && body.role !== 'admin') fail(400, 'You cannot remove your own admin role.');
      q('UPDATE users SET role = ? WHERE id = ?').run(body.role, target.id);
      audit(user.id, 'role', `${target.username} → ${body.role}`);
    }
    if ('disabled' in body) {
      if (target.id === user.id) fail(400, 'You cannot turn off your own account.');
      q('UPDATE users SET disabled = ? WHERE id = ?').run(body.disabled ? 1 : 0, target.id);
      if (body.disabled) q('DELETE FROM sessions WHERE user = ?').run(target.id);
      audit(user.id, body.disabled ? 'disable' : 'enable', target.username);
    }
    if ('username' in body) {
      q('UPDATE users SET username = ? WHERE id = ?').run(checkUsername(body.username, target.id), target.id);
      audit(user.id, 'rename user', `${target.username} → ${body.username}`);
    }
    if ('display' in body) q('UPDATE users SET display = ? WHERE id = ?').run(text(body.display, 32).trim() || target.username, target.id);
    if ('password' in body) {
      q('UPDATE users SET pass = ? WHERE id = ?').run(hashPassword(checkPasswordRules(body.password)), target.id);
      q('DELETE FROM sessions WHERE user = ?').run(target.id);
      audit(user.id, 'reset password', target.username);
    }
    if (body.signOut) {
      q('DELETE FROM sessions WHERE user = ?').run(target.id);
      audit(user.id, 'sign out', target.username);
    }
    if (body.clearProfile) q("UPDATE users SET profile = '{}' WHERE id = ?").run(target.id);
    return { user: publicUser(userById(target.id)) };
  },

  'POST /admin/users/delete': ({ user, body }) => {
    const target = userById(body.id);
    if (!target) fail(404, 'No such user.');
    if (target.id === user.id) fail(400, 'You cannot delete your own account here.');
    for (const m of q('SELECT id FROM media WHERE user = ?').all(target.id)) {
      try {
        unlinkSync(join(MEDIA_DIR, m.id));
      } catch {}
    }
    q('DELETE FROM media WHERE user = ?').run(target.id);
    q('DELETE FROM users WHERE id = ?').run(target.id);
    audit(user.id, 'delete user', target.username);
    return {};
  },

  'GET /admin/audit': ({ query }) => {
    const before = Number(query.before) || Number.MAX_SAFE_INTEGER;
    const rows = q('SELECT a.*, u.username FROM audit a LEFT JOIN users u ON u.id = a.actor WHERE a.id < ? ORDER BY a.id DESC LIMIT 100').all(before);
    return { items: rows };
  },

  'GET /admin/config': () => ({ announcement: getConfig('announcement', null), features: getConfig('features', {}), links: getConfig('links', {}), network: netPolicy() }),

  'POST /admin/config': ({ user, body }) => {
    if ('announcement' in body) {
      const a = body.announcement;
      setConfig('announcement', a && a.text ? { text: text(a.text, 300), tone: ['info', 'warn', 'good'].includes(a.tone) ? a.tone : 'info', id: Date.now() } : null);
      audit(user.id, 'announcement', a?.text ?? 'cleared');
    }
    // Community links shown in About (a Discord invite, for now). Empty clears it.
    if (body.links && typeof body.links === 'object' && 'discord' in body.links) {
      const l = getConfig('links', {});
      const d = String(body.links.discord ?? '').trim();
      if (d && !/^https:\/\/(discord\.gg|(www\.)?discord\.com\/invite)\/[\w-]{2,40}\/?$/.test(d)) fail(400, 'That isn’t a Discord invite link (https://discord.gg/…).');
      l.discord = d || null;
      setConfig('links', l);
      audit(user.id, 'links', d || 'cleared');
    }
    // UDP and blocked ports for both relays (netpolicy.mjs).
    if (body.network && typeof body.network === 'object') {
      try {
        const p = setNetPolicy(body.network);
        audit(user.id, 'network', `udp ${p.udp ? 'on' : 'off'}, blocked ${p.blockedPorts.map((x) => (Array.isArray(x) ? x.join('-') : x)).join(' ') || 'none'}`);
      } catch (e) {
        fail(400, e.message);
      }
    }
    if (body.features && typeof body.features === 'object') {
      const f = getConfig('features', {});
      for (const [k, v] of Object.entries(body.features)) if (/^[a-z]{2,20}$/.test(k)) f[k] = !!v;
      setConfig('features', f);
      audit(user.id, 'features', JSON.stringify(body.features));
    }
    return routes['GET /admin/config']();
  },
};

export const ADMIN_ONLY = (key) => key.includes(' /admin/');
export const PUBLIC = new Set(['POST /auth/signup', 'POST /auth/login']);
