// Linked accounts. Steam is proven with Steam's own OpenID sign-in and needs no setup. GitHub, Reddit,
// Google (YouTube), Discord and Twitch use OAuth once their app ID and secret are in /etc/shroud.env
// (<NAME>_CLIENT_ID / <NAME>_CLIENT_SECRET). Everything else, and those until configured, can be added by
// hand and shows as unverified.
// The sign-in runs in a popup on the provider's site and returns to PUBLIC_URL/wisp/link/<kind>/return.
import { randomBytes } from 'node:crypto';
import { q, audit } from './store.mjs';

const PUBLIC_URL = (process.env.PUBLIC_URL || '').replace(/\/$/, '');
const env = (k) => (process.env[k] || '').trim();

export const KINDS = {
  steam: { name: 'Steam', url: (id) => `https://steamcommunity.com/profiles/${id}` },
  github: { name: 'GitHub', url: (_, n) => `https://github.com/${n}` },
  reddit: { name: 'Reddit', url: (_, n) => `https://www.reddit.com/user/${n}` },
  youtube: { name: 'YouTube', url: (id) => `https://www.youtube.com/channel/${id}` },
  discord: { name: 'Discord', url: () => '' },
  twitch: { name: 'Twitch', url: (_, n) => `https://www.twitch.tv/${n}` },
  x: { name: 'X', url: (_, n) => `https://x.com/${n}` },
  instagram: { name: 'Instagram', url: (_, n) => `https://www.instagram.com/${n}` },
  tiktok: { name: 'TikTok', url: (_, n) => `https://www.tiktok.com/@${n}` },
  spotify: { name: 'Spotify', url: (id) => (id ? `https://open.spotify.com/user/${id}` : '') },
  roblox: { name: 'Roblox', url: (id, n) => (id ? `https://www.roblox.com/users/${id}/profile` : `https://www.roblox.com/search/users?keyword=${encodeURIComponent(n)}`) },
  epic: { name: 'Epic Games', url: () => '' },
  xbox: { name: 'Xbox', url: (_, n) => `https://www.xbox.com/play/user/${encodeURIComponent(n)}` },
  playstation: { name: 'PlayStation', url: () => '' },
  bluesky: { name: 'Bluesky', url: (_, n) => `https://bsky.app/profile/${n}` },
  website: { name: 'Website', url: (_, n) => (/^https?:\/\//.test(n) ? n : `https://${n}`) },
};

const OAUTH = {
  github: {
    auth: 'https://github.com/login/oauth/authorize',
    token: 'https://github.com/login/oauth/access_token',
    scope: 'read:user',
    async me(t) {
      const u = await getJson('https://api.github.com/user', { authorization: `Bearer ${t}` });
      return { id: String(u.id), name: u.login };
    },
  },
  reddit: {
    auth: 'https://www.reddit.com/api/v1/authorize',
    token: 'https://www.reddit.com/api/v1/access_token',
    scope: 'identity',
    extra: { duration: 'temporary' },
    basic: true,
    async me(t) {
      const u = await getJson('https://oauth.reddit.com/api/v1/me', { authorization: `Bearer ${t}` });
      return { id: u.id, name: u.name };
    },
  },
  youtube: {
    env: 'GOOGLE',
    auth: 'https://accounts.google.com/o/oauth2/v2/auth',
    token: 'https://oauth2.googleapis.com/token',
    scope: 'https://www.googleapis.com/auth/youtube.readonly',
    async me(t) {
      const r = await getJson('https://www.googleapis.com/youtube/v3/channels?part=snippet&mine=true', { authorization: `Bearer ${t}` });
      const c = r.items?.[0];
      if (!c) throw new Error('That Google account has no YouTube channel.');
      return { id: c.id, name: c.snippet?.customUrl?.replace(/^@/, '') || c.snippet?.title };
    },
  },
  discord: {
    auth: 'https://discord.com/oauth2/authorize',
    token: 'https://discord.com/api/oauth2/token',
    scope: 'identify',
    async me(t) {
      const u = await getJson('https://discord.com/api/users/@me', { authorization: `Bearer ${t}` });
      return { id: u.id, name: u.username };
    },
  },
  twitch: {
    auth: 'https://id.twitch.tv/oauth2/authorize',
    token: 'https://id.twitch.tv/oauth2/token',
    scope: '',
    async me(t, clientId) {
      const r = await getJson('https://api.twitch.tv/helix/users', { authorization: `Bearer ${t}`, 'client-id': clientId });
      const u = r.data?.[0];
      return { id: u.id, name: u.login };
    },
  },
};

const creds = (kind) => {
  const p = OAUTH[kind];
  const base = p.env || kind.toUpperCase();
  const id = env(`${base}_CLIENT_ID`);
  const secret = env(`${base}_CLIENT_SECRET`);
  return id && secret ? { id, secret } : null;
};

export function providers() {
  return Object.entries(KINDS).map(([kind, k]) => ({
    kind,
    name: k.name,
    verify: PUBLIC_URL ? kind === 'steam' || (OAUTH[kind] ? !!creds(kind) : false) : false,
  }));
}

async function getJson(url, headers = {}) {
  const r = await fetch(url, { headers: { 'user-agent': 'Shroud/1.0', accept: 'application/json', ...headers }, signal: AbortSignal.timeout(12_000) });
  if (!r.ok) throw new Error(`${new URL(url).hostname} answered ${r.status}`);
  return r.json();
}

const pending = new Map();
const returnUrl = (kind) => `${PUBLIC_URL}/wisp/link/${kind}/return`;

export function startLink(userId, kind) {
  const p = providers().find((x) => x.kind === kind);
  if (!p?.verify) throw Object.assign(new Error('That account type cannot be verified here yet.'), { status: 400 });
  const state = randomBytes(18).toString('base64url');
  pending.set(state, { userId, kind, exp: Date.now() + 10 * 60_000 });
  for (const [k, v] of pending) if (v.exp < Date.now()) pending.delete(k);
  if (kind === 'steam') {
    const ret = `${returnUrl('steam')}?state=${state}`;
    const u = new URL('https://steamcommunity.com/openid/login');
    for (const [k, v] of Object.entries({
      'openid.ns': 'http://specs.openid.net/auth/2.0',
      'openid.mode': 'checkid_setup',
      'openid.return_to': ret,
      'openid.realm': PUBLIC_URL,
      'openid.identity': 'http://specs.openid.net/auth/2.0/identifier_select',
      'openid.claimed_id': 'http://specs.openid.net/auth/2.0/identifier_select',
    }))
      u.searchParams.set(k, v);
    return { url: u.href };
  }
  const o = OAUTH[kind];
  const c = creds(kind);
  const u = new URL(o.auth);
  u.searchParams.set('client_id', c.id);
  u.searchParams.set('redirect_uri', returnUrl(kind));
  u.searchParams.set('response_type', 'code');
  u.searchParams.set('state', state);
  if (o.scope) u.searchParams.set('scope', o.scope);
  for (const [k, v] of Object.entries(o.extra ?? {})) u.searchParams.set(k, v);
  return { url: u.href };
}

async function steamName(id) {
  try {
    const r = await fetch(`https://steamcommunity.com/profiles/${id}/?xml=1`, { signal: AbortSignal.timeout(10_000) });
    const xml = await r.text();
    return /<steamID><!\[CDATA\[(.*?)\]\]><\/steamID>/s.exec(xml)?.[1] ?? '';
  } catch {
    return '';
  }
}

async function finishSteam(params) {
  if (params.get('openid.mode') !== 'id_res') throw new Error('Steam sign-in was cancelled.');
  const check = new URLSearchParams(params);
  check.set('openid.mode', 'check_authentication');
  const r = await fetch('https://steamcommunity.com/openid/login', { method: 'POST', body: check, signal: AbortSignal.timeout(12_000) });
  if (!/is_valid\s*:\s*true/.test(await r.text())) throw new Error('Steam could not confirm the sign-in.');
  const id = /^https?:\/\/steamcommunity\.com\/openid\/id\/(\d{17})$/.exec(params.get('openid.claimed_id') || '')?.[1];
  if (!id) throw new Error('Steam sent back an unexpected account.');
  return { id, name: (await steamName(id)) || id };
}

async function finishOAuth(kind, params) {
  const code = params.get('code');
  if (!code) throw new Error(params.get('error_description') || params.get('error') || 'Sign-in was cancelled.');
  const o = OAUTH[kind];
  const c = creds(kind);
  const form = new URLSearchParams({ grant_type: 'authorization_code', code, redirect_uri: returnUrl(kind) });
  const headers = { accept: 'application/json', 'content-type': 'application/x-www-form-urlencoded', 'user-agent': 'Shroud/1.0' };
  if (o.basic) headers.authorization = 'Basic ' + Buffer.from(`${c.id}:${c.secret}`).toString('base64');
  else form.set('client_id', c.id), form.set('client_secret', c.secret);
  const r = await fetch(o.token, { method: 'POST', headers, body: form, signal: AbortSignal.timeout(12_000) });
  const tok = await r.json().catch(() => ({}));
  if (!tok.access_token) throw new Error(tok.error_description || tok.error || 'The sign-in could not be finished.');
  return o.me(tok.access_token, c.id);
}

export function saveLink(userId, kind, { id = '', name = '', verified = false }) {
  const k = KINDS[kind];
  q(`INSERT INTO links (user, kind, ext_id, name, url, verified, shown, at) VALUES (?, ?, ?, ?, ?, ?, 1, ?)
     ON CONFLICT(user, kind) DO UPDATE SET ext_id = excluded.ext_id, name = excluded.name, url = excluded.url, verified = excluded.verified, at = excluded.at`).run(
    userId, kind, String(id).slice(0, 100), String(name).slice(0, 100), k.url(id, name) || '', verified ? 1 : 0, Date.now(),
  );
}

const page = (ok, message) => `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<title>Shroud</title>
<style>body{margin:0;height:100vh;display:grid;place-items:center;background:#0e0e12;color:#e9e9f1;font:15px system-ui,sans-serif}
div{text-align:center;max-width:320px}b{display:block;font-size:18px;margin-bottom:6px}span{color:#9a9aa8}</style>
<div><b>${ok ? 'Linked' : 'Not linked'}</b><span>${message.replace(/[<>&]/g, '')}</span></div>
<script>try{opener&&opener.postMessage({shroudLink:${JSON.stringify(ok)}},'*')}catch(e){}${ok ? 'setTimeout(()=>close(),900)' : ''}</script>`;

// GET /wisp/link/<kind>/return, reached in the popup after the provider's sign-in.
export async function linkReturn(kind, url, res) {
  const params = url.searchParams;
  const p = pending.get(params.get('state') || '');
  let ok = false;
  let msg;
  try {
    if (!p || p.kind !== kind || p.exp < Date.now()) throw new Error('This link request expired. Start again from your profile.');
    pending.delete(params.get('state'));
    const acct = kind === 'steam' ? await finishSteam(params) : await finishOAuth(kind, params);
    const taken = q('SELECT u.username FROM links l JOIN users u ON u.id = l.user WHERE l.kind = ? AND l.ext_id = ? AND l.verified = 1 AND l.user != ?').get(kind, acct.id, p.userId);
    if (taken) throw new Error(`That ${KINDS[kind].name} account is already linked to another Shroud account.`);
    saveLink(p.userId, kind, { ...acct, verified: true });
    audit(p.userId, 'link', `${kind}: ${acct.name}`);
    ok = true;
    msg = `${KINDS[kind].name} account ${acct.name} is now on your profile. You can close this window.`;
  } catch (e) {
    msg = e.message;
  }
  res.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'referrer-policy': 'no-referrer' });
  res.end(page(ok, msg));
}

export const linkRoutes = {
  'GET /links/providers': () => ({ providers: providers() }),
  'POST /links/start': ({ user, body }) => startLink(user.id, String(body.kind)),
  'POST /links/manual': ({ user, body }) => {
    const kind = String(body.kind);
    if (!KINDS[kind]) throw Object.assign(new Error('Unknown account type.'), { status: 400 });
    const name = String(body.name || '').trim().replace(/^@/, '').slice(0, 100);
    if (!name) throw Object.assign(new Error('Enter your name on that site.'), { status: 400 });
    const existing = q('SELECT verified FROM links WHERE user = ? AND kind = ?').get(user.id, kind);
    if (existing?.verified) throw Object.assign(new Error('Unlink the verified account first.'), { status: 409 });
    saveLink(user.id, kind, { id: String(body.id || ''), name, verified: false });
    return {};
  },
  'POST /links/update': ({ user, body }) => {
    q('UPDATE links SET shown = ? WHERE user = ? AND kind = ?').run(body.shown ? 1 : 0, user.id, String(body.kind));
    return {};
  },
  'POST /links/remove': ({ user, body }) => {
    q('DELETE FROM links WHERE user = ? AND kind = ?').run(user.id, String(body.kind));
    audit(user.id, 'unlink', body.kind);
    return {};
  },
};
