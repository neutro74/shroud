// Chat: one community with text, announcement, forum and voice channels, plus direct messages, reactions,
// replies, unread counts and voice rooms. Everyone signed in is in it; admins and moderators manage channels.
import { randomBytes } from 'node:crypto';
import { sql, q, tx, audit } from './store.mjs';
import { publicUser, HttpError, mediaInfo } from './accounts.mjs';
import { emit, poll, isLive, liveUsers, onLive } from './live.mjs';
import { notify, unnotify, readKey } from './notes.mjs';

sql.exec(`
  CREATE TABLE IF NOT EXISTS chat_servers (
    id TEXT PRIMARY KEY, name TEXT NOT NULL, icon TEXT, banner TEXT, description TEXT NOT NULL DEFAULT '',
    owner TEXT NOT NULL, public INTEGER NOT NULL DEFAULT 1, created INTEGER NOT NULL
  );
  CREATE TABLE IF NOT EXISTS chat_members (
    server TEXT NOT NULL REFERENCES chat_servers(id) ON DELETE CASCADE,
    user TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    role TEXT NOT NULL DEFAULT 'member', nick TEXT NOT NULL DEFAULT '', joined INTEGER NOT NULL,
    PRIMARY KEY (server, user)
  );
  CREATE INDEX IF NOT EXISTS chat_members_user ON chat_members(user);
  CREATE TABLE IF NOT EXISTS chat_channels (
    id TEXT PRIMARY KEY, server TEXT REFERENCES chat_servers(id) ON DELETE CASCADE,
    kind TEXT NOT NULL, name TEXT NOT NULL DEFAULT '', topic TEXT NOT NULL DEFAULT '', category TEXT NOT NULL DEFAULT '',
    position INTEGER NOT NULL DEFAULT 0, created INTEGER NOT NULL, last_id INTEGER NOT NULL DEFAULT 0
  );
  CREATE TABLE IF NOT EXISTS chat_dm (
    channel TEXT NOT NULL REFERENCES chat_channels(id) ON DELETE CASCADE,
    user TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    PRIMARY KEY (channel, user)
  );
  CREATE INDEX IF NOT EXISTS chat_dm_user ON chat_dm(user);
  CREATE TABLE IF NOT EXISTS chat_posts (
    id TEXT PRIMARY KEY, forum TEXT NOT NULL REFERENCES chat_channels(id) ON DELETE CASCADE,
    author TEXT, title TEXT NOT NULL, tags TEXT NOT NULL DEFAULT '', created INTEGER NOT NULL,
    last_id INTEGER NOT NULL DEFAULT 0, count INTEGER NOT NULL DEFAULT 0, pinned INTEGER NOT NULL DEFAULT 0
  );
  CREATE TABLE IF NOT EXISTS chat_messages (
    id INTEGER PRIMARY KEY, channel TEXT NOT NULL, author TEXT, body TEXT NOT NULL DEFAULT '',
    reply INTEGER, files TEXT NOT NULL DEFAULT '[]', mentions TEXT NOT NULL DEFAULT '',
    created INTEGER NOT NULL, edited INTEGER, kind TEXT NOT NULL DEFAULT 'msg', pinned INTEGER NOT NULL DEFAULT 0
  );
  CREATE INDEX IF NOT EXISTS chat_messages_channel ON chat_messages(channel, id);
  CREATE TABLE IF NOT EXISTS chat_reactions (
    message INTEGER NOT NULL REFERENCES chat_messages(id) ON DELETE CASCADE, user TEXT NOT NULL, emoji TEXT NOT NULL,
    PRIMARY KEY (message, user, emoji)
  );
  CREATE TABLE IF NOT EXISTS chat_reads (user TEXT NOT NULL, channel TEXT NOT NULL, last INTEGER NOT NULL, PRIMARY KEY (user, channel));
`);

// Messages copied from Discord's #announcements and #updates (mirror(), below): where each came from, so an
// edit or delete there follows here and nothing is copied twice.
for (const col of ['ext TEXT', 'source TEXT']) {
  try {
    sql.exec(`ALTER TABLE chat_messages ADD COLUMN ${col}`);
  } catch {}
}
sql.exec('CREATE UNIQUE INDEX IF NOT EXISTS chat_messages_ext ON chat_messages(ext) WHERE ext IS NOT NULL');

const fail = (status, message) => {
  throw new HttpError(status, message);
};
const id = (prefix) => prefix + randomBytes(9).toString('base64url');
const text = (v, max) => (typeof v === 'string' ? v.replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, '').slice(0, max) : '');
const name = (v, max = 40) => text(v, max).trim();
const chanName = (v) =>
  name(v, 40)
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\p{L}\p{N}_-]/gu, '') || 'channel';

let lastId = 0;
const nextId = () => (lastId = Math.max(Date.now() * 1000, lastId + 1));

const KINDS = new Set(['text', 'forum', 'voice', 'announce']);
const MAIN = 's_main';

/* ---------- lookups and access ---------- */

const userRow = (uid) => q('SELECT * FROM users WHERE id = ?').get(uid);
const serverRow = (sid) => q('SELECT * FROM chat_servers WHERE id = ?').get(sid);
const membership = (sid, uid) => q('SELECT * FROM chat_members WHERE server = ? AND user = ?').get(sid, uid);

// A channel, forum post or DM, with the server it belongs to (null for DMs).
function place(cid) {
  if (typeof cid !== 'string') return null;
  if (cid.startsWith('p_')) {
    const p = q('SELECT p.*, c.server FROM chat_posts p JOIN chat_channels c ON c.id = p.forum WHERE p.id = ?').get(cid);
    return p ? { id: p.id, kind: 'post', server: p.server, forum: p.forum, post: p } : null;
  }
  const c = q('SELECT * FROM chat_channels WHERE id = ?').get(cid);
  return c ? { ...c } : null;
}

// Chat is one community everyone belongs to. chat_members only records who moderates it.
const isMod = (_sid, user) => user.role === 'admin' || membership(MAIN, user.id)?.role === 'mod';

function canSee(user, pl) {
  if (!pl) return false;
  if (!pl.server) return !!q('SELECT 1 FROM chat_dm WHERE channel = ? AND user = ?').get(pl.id, user.id);
  return true;
}
function mustSee(user, cid) {
  const pl = place(cid);
  if (!canSee(user, pl)) fail(404, 'No such channel.');
  return pl;
}

// Who hears about events in a place: the server's members, or the DM's people.
const everyone = () => q('SELECT id FROM users WHERE disabled = 0').all().map((r) => r.id);
function audience(pl) {
  if (!pl) return [];
  if (!pl.server) return q('SELECT user FROM chat_dm WHERE channel = ?').all(pl.id).map((r) => r.user);
  return everyone();
}
const channelsOut = () => q('SELECT * FROM chat_channels WHERE server = ? ORDER BY position, created').all(MAIN).map(channelOut);
const channelsChanged = () => emit(everyone(), 'channels', { channels: channelsOut() });

/* ---------- shapes sent to pages ---------- */

const channelOut = (c) => ({ id: c.id, server: c.server, kind: c.kind, name: c.name, topic: c.topic, category: c.category, position: c.position, last: c.last_id });

function reactionsOf(mid) {
  const out = {};
  for (const r of q('SELECT user, emoji FROM chat_reactions WHERE message = ? ORDER BY rowid').all(mid)) (out[r.emoji] ??= []).push(r.user);
  return out;
}

function messageOut(m) {
  if (!m) return null;
  let reply = null;
  if (m.reply) {
    const r = q('SELECT id, author, body, files FROM chat_messages WHERE id = ?').get(m.reply);
    reply = r ? { id: r.id, author: r.author, body: r.body.slice(0, 160), files: JSON.parse(r.files).length } : { id: m.reply, gone: true };
  }
  return {
    id: m.id,
    channel: m.channel,
    author: m.author,
    body: m.body,
    reply,
    files: JSON.parse(m.files || '[]'),
    created: m.created,
    edited: m.edited,
    kind: m.kind,
    pinned: !!m.pinned,
    reactions: reactionsOf(m.id),
    source: m.source ? JSON.parse(m.source) : null,
  };
}

const usersOut = (ids) => {
  const out = {};
  for (const uid of new Set(ids)) {
    if (!uid) continue;
    const u = publicUser(userRow(uid));
    if (u) out[uid] = { ...u, status: statusOf(uid) };
  }
  return out;
};

function postOut(p) {
  return { id: p.id, forum: p.forum, author: p.author, title: p.title, tags: p.tags ? p.tags.split(',') : [], created: p.created, last: p.last_id, count: p.count, pinned: !!p.pinned };
}

/* ---------- unread ---------- */

function unreadFor(user, cids) {
  const out = {};
  for (const cid of cids) {
    const last = q('SELECT last FROM chat_reads WHERE user = ? AND channel = ?').get(user.id, cid)?.last ?? 0;
    const n = q('SELECT count(*) n FROM (SELECT 1 FROM chat_messages WHERE channel = ? AND id > ? AND author IS NOT ? LIMIT 100)').get(cid, last, user.id).n;
    if (!n) continue;
    const mention = !!q("SELECT 1 FROM chat_messages WHERE channel = ? AND id > ? AND mentions LIKE ? LIMIT 1").get(cid, last, `%,${user.id},%`);
    out[cid] = { n, mention, last };
  }
  return out;
}

/* ---------- voice ---------- */

const rooms = new Map();
const voiceOf = new Map();

function roomState(cid) {
  const r = rooms.get(cid);
  return r ? [...r.entries()].map(([uid, s]) => ({ id: uid, muted: s.muted, deaf: s.deaf, video: s.video })) : [];
}
function voiceBroadcast(cid) {
  const pl = place(cid);
  emit(audience(pl), 'voice', { channel: cid, server: pl?.server ?? null, users: roomState(cid) });
}
function leaveVoice(uid) {
  const cid = voiceOf.get(uid);
  if (!cid) return;
  voiceOf.delete(uid);
  const r = rooms.get(cid);
  r?.delete(uid);
  if (r && !r.size) rooms.delete(cid);
  voiceBroadcast(cid);
}

// Audio frames from one person go to everyone else in their room. WebSocket listeners get raw binary:
// [1][36-byte user id][opus]; polling listeners get the frames as base64 in a 'va' event.
const sockets = new Map();
// Who is talking, for everyone (people outside the call and deafened ones get no audio): a sender only sends
// while talking, so a frame means they are. At most a few times a second per person.
const talkedAt = new Map();
export function relayAudio(from, frames) {
  const cid = voiceOf.get(from);
  if (!cid) return;
  const me = rooms.get(cid)?.get(from);
  if (!me || me.muted) return;
  const now = Date.now();
  if (now - (talkedAt.get(from) ?? 0) > 250) {
    talkedAt.set(from, now);
    const pl = place(cid);
    const to = pl?.server ? liveUsers() : audience(pl);
    emit(to.filter((u) => u !== from), 'vs', { c: cid, u: from }, { volatile: true });
  }
  const head = Buffer.alloc(37);
  head[0] = 1;
  head.write(from, 1, 'ascii');
  for (const [uid, s] of rooms.get(cid)) {
    if (uid === from || s.deaf) continue;
    const socks = sockets.get(uid);
    if (socks?.size) {
      for (const ws of socks) if (ws.readyState === 1) for (const f of frames) ws.send(Buffer.concat([head, f]), { binary: true });
    } else emit([uid], 'va', { u: from, f: frames.map((f) => f.toString('base64')) }, { volatile: true });
  }
}

onLive('connect', (uid) => {
  emit(liveUsers(), 'presence', { id: uid, status: statusOf(uid) });
});
onLive('disconnect', (uid) => {
  setTimeout(() => {
    if (isLive(uid)) return;
    leaveVoice(uid);
    emit(liveUsers(), 'presence', { id: uid, status: 'offline' });
  }, 8000);
});
onLive('message', (uid, data, binary) => {
  if (binary && data[0] === 1 && data.length > 1 && data.length < 4000) relayAudio(uid, [data.subarray(1)]);
});
// Every live socket, so audio reaches listeners who never send anything.
onLive('socket', (uid, ws) => {
  let set = sockets.get(uid);
  if (!set) sockets.set(uid, (set = new Set()));
  set.add(ws);
  ws.once('close', () => set.delete(ws));
});

setInterval(() => {
  for (const uid of [...voiceOf.keys()]) if (!isLive(uid)) leaveVoice(uid);
}, 15_000).unref();

function statusOf(uid) {
  const row = userRow(uid);
  if (!row || !isLive(uid)) return 'offline';
  const s = JSON.parse(row.profile || '{}').status || 'online';
  return s === 'invisible' ? 'offline' : s;
}

/* ---------- creating things ---------- */

function makeChannel(sid, kind, cname, category = '', topic = '') {
  const cid = id('c_');
  const pos = (q('SELECT max(position) p FROM chat_channels WHERE server = ?').get(sid)?.p ?? -1) + 1;
  q('INSERT INTO chat_channels (id, server, kind, name, topic, category, position, created) VALUES (?, ?, ?, ?, ?, ?, ?, ?)').run(
    cid, sid, kind, kind === 'voice' ? name(cname, 40) || 'Voice' : chanName(cname), text(topic, 300), name(category, 30), pos, Date.now(),
  );
  return cid;
}

function postMessage(user, pl, { body = '', reply = null, files = [], kind = 'msg' }) {
  const mid = nextId();
  const now = Date.now();
  const clean = text(body, 4000).trim();
  const mentioned = new Set();
  for (const m of clean.matchAll(/@([a-z0-9_.]{2,32})/gi)) {
    const u = q('SELECT id FROM users WHERE username = ?').get(m[1].toLowerCase());
    if (u) mentioned.add(u.id);
  }
  if (/@(everyone|here)\b/.test(clean) && pl.server && isMod(pl.server, user)) for (const uid of audience(pl)) mentioned.add(uid);
  const fileList = (Array.isArray(files) ? files : []).slice(0, 10).map((f) => mediaInfo(String(f?.id ?? f))).filter(Boolean).map((m) => ({ id: m.id, type: m.type, size: m.size }));
  if (!clean && !fileList.length && kind === 'msg') fail(400, 'Empty message.');
  const replyTo = reply ? q('SELECT id, author FROM chat_messages WHERE id = ? AND channel = ?').get(Number(reply), pl.id) : null;
  if (replyTo?.author) mentioned.add(replyTo.author);
  tx(() => {
    q('INSERT INTO chat_messages (id, channel, author, body, reply, files, mentions, created, kind) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)').run(
      mid, pl.id, user.id, clean, replyTo?.id ?? null, JSON.stringify(fileList), mentioned.size ? `,${[...mentioned].join(',')},` : '', now, kind,
    );
    if (pl.kind === 'post') q('UPDATE chat_posts SET last_id = ?, count = count + 1 WHERE id = ?').run(mid, pl.id);
    else q('UPDATE chat_channels SET last_id = ? WHERE id = ?').run(mid, pl.id);
    q('INSERT INTO chat_reads (user, channel, last) VALUES (?, ?, ?) ON CONFLICT(user, channel) DO UPDATE SET last = excluded.last').run(user.id, pl.id, mid);
  });
  const msg = messageOut(q('SELECT * FROM chat_messages WHERE id = ?').get(mid));
  emit(audience(pl), 'message', { message: msg, server: pl.server ?? null, forum: pl.forum ?? null, mentions: [...mentioned], users: usersOut([user.id]) });
  // The notification center: every DM, and mentions (and replies) elsewhere.
  if (kind === 'msg') {
    const from = { id: user.id, display: user.display, username: user.username };
    const snippet = clean.slice(0, 160) || (fileList.length ? 'Sent a file' : '');
    if (pl.kind === 'dm') {
      for (const uid of audience(pl)) if (uid !== user.id) notify(uid, 'dm', { from, channel: pl.id, text: snippet }, { key: 'c:' + pl.id });
    } else {
      const where = pl.kind === 'post' ? pl.post.title : pl.name;
      for (const uid of mentioned) if (uid !== user.id) notify(uid, 'mention', { from, channel: pl.id, forum: pl.forum ?? null, where, text: snippet, reply: uid === replyTo?.author }, { key: 'c:' + pl.id });
    }
  }
  return msg;
}

/* ---------- the community ---------- */

if (!serverRow(MAIN)) {
  tx(() => {
    q("INSERT INTO chat_servers (id, name, owner, public, created) VALUES (?, 'Veil', '', 1, ?)").run(MAIN, Date.now());
    makeChannel(MAIN, 'announce', 'announcements', 'Info', 'News from the admins.');
    makeChannel(MAIN, 'text', 'general', 'Talk');
    makeChannel(MAIN, 'text', 'games', 'Talk');
    makeChannel(MAIN, 'text', 'media', 'Talk', 'Pictures, clips and links.');
    makeChannel(MAIN, 'forum', 'ideas', 'Talk', 'Suggest things for Veil.');
    makeChannel(MAIN, 'forum', 'help', 'Talk', 'Ask for help.');
    makeChannel(MAIN, 'voice', 'Lounge', 'Voice');
    makeChannel(MAIN, 'voice', 'Gaming', 'Voice');
  });
}

// Release notes and news from Discord's #updates land here.
if (!q("SELECT 1 FROM chat_channels WHERE server = ? AND name = 'updates'").get(MAIN)) {
  const ann = q("SELECT position, category FROM chat_channels WHERE server = ? AND name = 'announcements'").get(MAIN);
  const cid = makeChannel(MAIN, 'announce', 'updates', ann?.category || 'Info', 'New versions of Veil and what changed.');
  if (ann) {
    q('UPDATE chat_channels SET position = position + 1 WHERE server = ? AND position > ? AND id != ?').run(MAIN, ann.position, cid);
    q('UPDATE chat_channels SET position = ? WHERE id = ?').run(ann.position + 1, cid);
  }
}

// Whether the mirrored message with Discord's id `ext` has its pictures already (so they are fetched once).
export function mirroredMedia(ext) {
  const m = q('SELECT files FROM chat_messages WHERE ext = ?').get('discord:' + ext);
  return !!m && JSON.parse(m.files || '[]').length > 0;
}

// A message posted, edited or deleted in one of Discord's channels that Veil mirrors (#announcements and
// #updates; the bot sends them, server/index.mjs). `ext` is Discord's message id. The author is the Veil
// account the Discord account is linked to when there is one, else just the Discord name.
const MIRRORED = new Set(['announcements', 'updates']);
export function mirror({ op, channel, ext, body, created, author, name: who, files = [] }) {
  if (!MIRRORED.has(channel) || !/^\d{5,25}$/.test(String(ext))) fail(400, 'Bad message.');
  const pl = q("SELECT * FROM chat_channels WHERE server = ? AND name = ? AND kind = 'announce'").get(MAIN, channel);
  if (!pl) fail(404, 'No such channel.');
  const key = 'discord:' + ext;
  const old = q('SELECT * FROM chat_messages WHERE ext = ?').get(key);
  const clean = text(body, 4000).trim();
  const media = (Array.isArray(files) ? files : []).map((id) => mediaInfo(String(id))).filter(Boolean).map((m) => ({ id: m.id, type: m.type, size: m.size }));
  const had = old ? JSON.parse(old.files || '[]') : [];
  if (op === 'delete' || (old && !clean && !had.length && !media.length)) {
    if (!old) return { ok: true };
    q('DELETE FROM chat_messages WHERE id = ?').run(old.id);
    emit(audience(pl), 'message.delete', { id: old.id, channel: old.channel });
    return { ok: true };
  }
  if (!clean && !media.length && !had.length) return { ok: true };
  if (old) {
    // Pictures come once (mirroredMedia()): an edit that only brings them is not an edit.
    if (!had.length && media.length) q('UPDATE chat_messages SET files = ? WHERE id = ?').run(JSON.stringify(media), old.id);
    else if (old.body === clean) return { ok: true, id: old.id };
    if (old.body !== clean) q('UPDATE chat_messages SET body = ?, edited = ? WHERE id = ?').run(clean, Date.now(), old.id);
    emit(audience(pl), 'message.edit', { message: messageOut(q('SELECT * FROM chat_messages WHERE id = ?').get(old.id)) });
    return { ok: true, id: old.id };
  }
  if (op !== 'post') return { ok: true };
  const user = author ? userRow(String(author)) : null;
  const mid = nextId();
  const at = Number(created) > 0 && Number(created) <= Date.now() ? Number(created) : Date.now();
  tx(() => {
    q('INSERT INTO chat_messages (id, channel, author, body, files, created, kind, ext, source) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)').run(
      mid, pl.id, user?.id ?? null, clean, JSON.stringify(media), at, 'msg', key, JSON.stringify({ from: 'Discord', name: name(who, 40) || 'Discord' }),
    );
    q('UPDATE chat_channels SET last_id = ? WHERE id = ?').run(mid, pl.id);
  });
  const msg = messageOut(q('SELECT * FROM chat_messages WHERE id = ?').get(mid));
  emit(audience(pl), 'message', { message: msg, server: MAIN, forum: null, mentions: [], users: usersOut([user?.id]) });
  return { ok: true, id: mid };
}

// Shroud became Veil.
q("UPDATE chat_channels SET topic = replace(topic, 'Shroud', 'Veil') WHERE topic LIKE '%Shroud%'").run();
q("UPDATE chat_servers SET name = 'Veil' WHERE id = ? AND name = 'Shroud'").run(MAIN);

// The first time someone opens chat, #general says hello.
function welcome(user) {
  if (q('SELECT 1 FROM chat_members WHERE server = ? AND user = ?').get(MAIN, user.id)) return;
  q('INSERT INTO chat_members (server, user, role, joined) VALUES (?, ?, ?, ?)').run(MAIN, user.id, 'member', Date.now());
  const general = q("SELECT * FROM chat_channels WHERE server = ? AND kind = 'text' ORDER BY position LIMIT 1").get(MAIN);
  if (general) postMessage(user, general, { kind: 'join' });
}

/* ---------- routes ---------- */

/* ---------- friends ---------- */

sql.exec(`CREATE TABLE IF NOT EXISTS friends (a TEXT NOT NULL, b TEXT NOT NULL, status TEXT NOT NULL, asker TEXT NOT NULL, at INTEGER NOT NULL, PRIMARY KEY (a, b))`);
const pair = (x, y) => (x < y ? [x, y] : [y, x]);
const friendRow = (x, y) => q('SELECT * FROM friends WHERE a = ? AND b = ?').get(...pair(x, y));
function friendsOf(uid) {
  const rows = q('SELECT * FROM friends WHERE a = ? OR b = ?').all(uid, uid);
  const other = (r) => (r.a === uid ? r.b : r.a);
  return {
    friends: rows.filter((r) => r.status === 'friends').map((r) => ({ id: other(r), at: r.at })),
    incoming: rows.filter((r) => r.status === 'pending' && r.asker !== uid).map((r) => ({ id: other(r), at: r.at })),
    outgoing: rows.filter((r) => r.status === 'pending' && r.asker === uid).map((r) => ({ id: other(r), at: r.at })),
    users: usersOut(rows.map(other)),
  };
}
const friendsChanged = (...ids) => emit(ids, 'friends', {});

export const chatRoutes = {
  'GET /friends': ({ user }) => friendsOf(user.id),

  // By username (the Add friend box) or id (a profile's button). Asking someone who already asked you accepts.
  'POST /friends/add': ({ user, body }) => {
    const other = body.user ? userRow(String(body.user)) : q('SELECT * FROM users WHERE username = ?').get(String(body.username ?? '').trim().replace(/^@/, '').toLowerCase());
    if (!other || other.disabled) fail(404, 'Nobody has that username.');
    if (other.id === user.id) fail(400, 'That’s you.');
    const row = friendRow(user.id, other.id);
    const from = { id: user.id, display: user.display, username: user.username };
    if (row?.status === 'friends') fail(400, `You’re already friends with ${other.display}.`);
    if (row?.status === 'pending' && row.asker === user.id) fail(400, 'Already asked; waiting on them.');
    if (row?.status === 'pending') {
      q("UPDATE friends SET status = 'friends', at = ? WHERE a = ? AND b = ?").run(Date.now(), ...pair(user.id, other.id));
      unnotify(user.id, 'f:' + other.id);
      notify(other.id, 'friend-accept', { from }, { key: 'f:' + user.id });
    } else {
      q("INSERT INTO friends (a, b, status, asker, at) VALUES (?, ?, 'pending', ?, ?)").run(...pair(user.id, other.id), user.id, Date.now());
      notify(other.id, 'friend-request', { from }, { key: 'f:' + user.id });
    }
    friendsChanged(user.id, other.id);
    return friendsOf(user.id);
  },

  'POST /friends/accept': ({ user, body }) => {
    const other = userRow(String(body.user));
    const row = other && friendRow(user.id, other.id);
    if (!row || row.status !== 'pending' || row.asker === user.id) fail(404, 'No request from them.');
    q("UPDATE friends SET status = 'friends', at = ? WHERE a = ? AND b = ?").run(Date.now(), ...pair(user.id, other.id));
    unnotify(user.id, 'f:' + other.id);
    notify(other.id, 'friend-accept', { from: { id: user.id, display: user.display, username: user.username } }, { key: 'f:' + user.id });
    friendsChanged(user.id, other.id);
    return friendsOf(user.id);
  },

  // Declines a request, cancels your own, or unfriends.
  'POST /friends/remove': ({ user, body }) => {
    const id = String(body.user);
    q('DELETE FROM friends WHERE a = ? AND b = ?').run(...pair(user.id, id));
    unnotify(user.id, 'f:' + id);
    unnotify(id, 'f:' + user.id);
    friendsChanged(user.id, id);
    return friendsOf(user.id);
  },

  'GET /live/poll': ({ user, query, signal }) => poll(user.id, Number(query.after) || 0, signal),

  // Everything the chat page needs to start: servers and channels, DMs, unread counts and voice rooms.
  'GET /chat/state': ({ user }) => {
    welcome(user);
    const channels = channelsOut();
    const dmRows = q(`SELECT c.* FROM chat_channels c JOIN chat_dm d ON d.channel = c.id WHERE d.user = ? AND c.kind = 'dm' ORDER BY c.last_id DESC`).all(user.id);
    const dms = dmRows.map((c) => ({ id: c.id, last: c.last_id, users: q('SELECT user FROM chat_dm WHERE channel = ?').all(c.id).map((r) => r.user) }));
    const cids = [...channels.filter((c) => c.kind !== 'voice').map((c) => c.id), ...dms.map((d) => d.id)];
    const voice = {};
    for (const [cid] of rooms) {
      const pl = place(cid);
      if (canSee(user, pl)) voice[cid] = roomState(cid);
    }
    const ids = [...dms.flatMap((d) => d.users), ...Object.values(voice).flatMap((v) => v.map((x) => x.id))];
    return { channels, dms, unread: unreadFor(user, cids), voice, users: usersOut(ids), canManage: isMod(MAIN, user) };
  },

  // Everyone in Shroud, with their chat role: site admins, moderators chosen by admins, and members.
  'GET /chat/members': () => {
    const rows = q('SELECT u.id, u.role AS site, m.role FROM users u LEFT JOIN chat_members m ON m.server = ? AND m.user = u.id WHERE u.disabled = 0').all(MAIN);
    return { members: rows.map((r) => ({ id: r.id, role: r.site === 'admin' ? 'admin' : r.role === 'mod' ? 'mod' : 'member' })), users: usersOut(rows.map((r) => r.id)) };
  },

  'POST /chat/members/update': ({ user, body }) => {
    if (user.role !== 'admin') fail(403, 'Only admins choose moderators.');
    const target = userRow(String(body.user));
    if (!target) fail(404, 'No such person.');
    const role = body.role === 'mod' ? 'mod' : 'member';
    q('INSERT INTO chat_members (server, user, role, joined) VALUES (?, ?, ?, ?) ON CONFLICT(server, user) DO UPDATE SET role = excluded.role').run(MAIN, target.id, role, Date.now());
    emit(everyone(), 'member', { user: usersOut([target.id])[target.id], role });
    return {};
  },

  'POST /chat/channels': ({ user, body }) => {
    if (!isMod(MAIN, user)) fail(403, 'Only admins and moderators add channels.');
    const kind = KINDS.has(body.kind) ? body.kind : 'text';
    const cid = makeChannel(MAIN, kind, body.name, body.category ?? (kind === 'voice' ? 'Voice' : 'Text'), body.topic);
    channelsChanged();
    return { channel: channelOut(place(cid)) };
  },

  'POST /chat/channels/update': ({ user, body }) => {
    const c = place(body.id);
    if (!c || !c.server || !isMod(c.server, user)) fail(403, 'You can’t change this channel.');
    if ('name' in body) q('UPDATE chat_channels SET name = ? WHERE id = ?').run(c.kind === 'voice' ? name(body.name) || c.name : chanName(body.name), c.id);
    if ('topic' in body) q('UPDATE chat_channels SET topic = ? WHERE id = ?').run(text(body.topic, 300), c.id);
    if ('category' in body) q('UPDATE chat_channels SET category = ? WHERE id = ?').run(name(body.category, 30), c.id);
    if (Array.isArray(body.order)) body.order.forEach((cid, i) => q('UPDATE chat_channels SET position = ? WHERE id = ? AND server = ?').run(i, String(cid), c.server));
    channelsChanged();
    return {};
  },

  'POST /chat/channels/delete': ({ user, body }) => {
    const c = place(body.id);
    if (!c || !c.server || !isMod(c.server, user)) fail(403, 'You can’t delete this channel.');
    q('DELETE FROM chat_messages WHERE channel = ? OR channel IN (SELECT id FROM chat_posts WHERE forum = ?)').run(c.id, c.id);
    q('DELETE FROM chat_channels WHERE id = ?').run(c.id);
    channelsChanged();
    return {};
  },

  'GET /chat/messages': ({ user, query }) => {
    const pl = mustSee(user, String(query.channel));
    const limit = Math.max(1, Math.min(100, Number(query.limit) || 50));
    const before = Number(query.before) || Number.MAX_SAFE_INTEGER;
    const after = Number(query.after) || 0;
    const rows = after
      ? q('SELECT * FROM chat_messages WHERE channel = ? AND id > ? ORDER BY id LIMIT ?').all(pl.id, after, limit)
      : q('SELECT * FROM chat_messages WHERE channel = ? AND id < ? ORDER BY id DESC LIMIT ?').all(pl.id, before, limit).reverse();
    const messages = rows.map(messageOut);
    const ids = messages.flatMap((m) => [m.author, m.reply?.author, ...Object.values(m.reactions).flat()]);
    return { messages, users: usersOut(ids), more: rows.length === limit, post: pl.post ? postOut(pl.post) : null };
  },

  'GET /chat/search': ({ user, query }) => {
    const pl = mustSee(user, String(query.channel));
    const term = String(query.q || '').replace(/[%_]/g, '').slice(0, 100);
    if (!term) return { messages: [], users: {} };
    const rows = q('SELECT * FROM chat_messages WHERE channel = ? AND body LIKE ? ORDER BY id DESC LIMIT 40').all(pl.id, `%${term}%`);
    const messages = rows.map(messageOut);
    return { messages, users: usersOut(messages.map((m) => m.author)) };
  },

  'POST /chat/messages': ({ user, body }) => {
    const pl = mustSee(user, String(body.channel));
    if (pl.kind === 'voice') fail(400, 'That’s a voice channel.');
    if (pl.kind === 'forum') fail(400, 'Start a post in a forum.');
    if (pl.kind === 'announce' && !isMod(pl.server, user)) fail(403, 'Only moderators post here.');
    return { message: postMessage(user, pl, body) };
  },

  'POST /chat/messages/edit': ({ user, body }) => {
    const m = q('SELECT * FROM chat_messages WHERE id = ?').get(Number(body.id));
    if (!m || m.author !== user.id) fail(403, 'You can only edit your own messages.');
    const pl = place(m.channel);
    q('UPDATE chat_messages SET body = ?, edited = ? WHERE id = ?').run(text(body.body, 4000).trim() || m.body, Date.now(), m.id);
    emit(audience(pl), 'message.edit', { message: messageOut(q('SELECT * FROM chat_messages WHERE id = ?').get(m.id)) });
    return {};
  },

  'POST /chat/messages/delete': ({ user, body }) => {
    const m = q('SELECT * FROM chat_messages WHERE id = ?').get(Number(body.id));
    if (!m) fail(404, 'No such message.');
    const pl = place(m.channel);
    if (m.author !== user.id && !(pl.server && isMod(pl.server, user)) && user.role !== 'admin') fail(403, 'You can’t delete that.');
    q('DELETE FROM chat_messages WHERE id = ?').run(m.id);
    if (pl.kind === 'post') q('UPDATE chat_posts SET count = max(0, count - 1) WHERE id = ?').run(pl.id);
    emit(audience(pl), 'message.delete', { id: m.id, channel: m.channel });
    return {};
  },

  'POST /chat/messages/pin': ({ user, body }) => {
    const m = q('SELECT * FROM chat_messages WHERE id = ?').get(Number(body.id));
    if (!m) fail(404, 'No such message.');
    const pl = place(m.channel);
    if (pl.server ? !isMod(pl.server, user) : !canSee(user, pl)) fail(403, 'You can’t pin here.');
    q('UPDATE chat_messages SET pinned = ? WHERE id = ?').run(body.on ? 1 : 0, m.id);
    emit(audience(pl), 'message.edit', { message: messageOut(q('SELECT * FROM chat_messages WHERE id = ?').get(m.id)) });
    return {};
  },

  'GET /chat/pins': ({ user, query }) => {
    const pl = mustSee(user, String(query.channel));
    const messages = q('SELECT * FROM chat_messages WHERE channel = ? AND pinned = 1 ORDER BY id DESC LIMIT 50').all(pl.id).map(messageOut);
    return { messages, users: usersOut(messages.map((m) => m.author)) };
  },

  'POST /chat/react': ({ user, body }) => {
    const m = q('SELECT * FROM chat_messages WHERE id = ?').get(Number(body.id));
    if (!m) fail(404, 'No such message.');
    const pl = mustSee(user, m.channel);
    const emoji = text(body.emoji, 16).trim();
    if (!emoji) fail(400, 'No emoji.');
    if (body.on === false) q('DELETE FROM chat_reactions WHERE message = ? AND user = ? AND emoji = ?').run(m.id, user.id, emoji);
    else {
      if (q('SELECT count(DISTINCT emoji) n FROM chat_reactions WHERE message = ?').get(m.id).n >= 20) fail(400, 'Too many reactions.');
      q('INSERT OR IGNORE INTO chat_reactions (message, user, emoji) VALUES (?, ?, ?)').run(m.id, user.id, emoji);
    }
    emit(audience(pl), 'reactions', { id: m.id, channel: m.channel, reactions: reactionsOf(m.id), users: usersOut([user.id]) });
    return {};
  },

  'POST /chat/typing': ({ user, body }) => {
    const pl = mustSee(user, String(body.channel));
    emit(audience(pl).filter((u) => u !== user.id), 'typing', { channel: pl.id, user: user.id }, { volatile: true });
    return {};
  },

  'POST /chat/read': ({ user, body }) => {
    const pl = mustSee(user, String(body.channel));
    const last = Number(body.last) || (pl.kind === 'post' ? pl.post.last_id : pl.last_id);
    q('INSERT INTO chat_reads (user, channel, last) VALUES (?, ?, ?) ON CONFLICT(user, channel) DO UPDATE SET last = max(last, excluded.last)').run(user.id, pl.id, last);
    readKey(user.id, 'c:' + pl.id);
    return {};
  },

  'GET /chat/posts': ({ user, query }) => {
    const pl = mustSee(user, String(query.forum));
    if (pl.kind !== 'forum') fail(400, 'Not a forum.');
    const posts = q('SELECT * FROM chat_posts WHERE forum = ? ORDER BY pinned DESC, last_id DESC LIMIT 200').all(pl.id).map(postOut);
    const firsts = {};
    for (const p of posts) {
      const m = q('SELECT body, files FROM chat_messages WHERE channel = ? ORDER BY id LIMIT 1').get(p.id);
      firsts[p.id] = m ? { body: m.body.slice(0, 220), image: JSON.parse(m.files)[0]?.id ?? null } : null;
    }
    return { posts: posts.map((p) => ({ ...p, first: firsts[p.id] })), users: usersOut(posts.map((p) => p.author)), unread: unreadFor(user, posts.map((p) => p.id)) };
  },

  'POST /chat/posts': ({ user, body }) => {
    const pl = mustSee(user, String(body.forum));
    if (pl.kind !== 'forum') fail(400, 'Not a forum.');
    const title = name(body.title, 100);
    if (!title) fail(400, 'Give the post a title.');
    const pid = id('p_');
    q('INSERT INTO chat_posts (id, forum, author, title, tags, created) VALUES (?, ?, ?, ?, ?, ?)').run(pid, pl.id, user.id, title, (Array.isArray(body.tags) ? body.tags : []).slice(0, 5).map((t) => name(t, 20)).filter(Boolean).join(','), Date.now());
    const post = place(pid);
    postMessage(user, post, { body: body.body, files: body.files });
    q('UPDATE chat_channels SET last_id = ? WHERE id = ?').run(lastId, pl.id);
    const out = postOut(q('SELECT * FROM chat_posts WHERE id = ?').get(pid));
    emit(audience(pl), 'post', { post: out, users: usersOut([user.id]) });
    return { post: out };
  },

  'POST /chat/posts/delete': ({ user, body }) => {
    const pl = place(String(body.id));
    if (!pl || pl.kind !== 'post') fail(404, 'No such post.');
    if (pl.post.author !== user.id && !isMod(pl.server, user)) fail(403, 'You can’t delete that.');
    q('DELETE FROM chat_messages WHERE channel = ?').run(pl.id);
    q('DELETE FROM chat_posts WHERE id = ?').run(pl.id);
    emit(audience(pl), 'post.gone', { id: pl.id, forum: pl.forum });
    return {};
  },

  // Opens (or finds) the direct-message channel with another person.
  'POST /chat/dm': ({ user, body }) => {
    const other = userRow(String(body.user));
    if (!other || other.disabled) fail(404, 'No such person.');
    if (other.id === user.id) fail(400, 'That’s you.');
    const found = q(`SELECT a.channel FROM chat_dm a JOIN chat_dm b ON a.channel = b.channel WHERE a.user = ? AND b.user = ? AND (SELECT count(*) FROM chat_dm c WHERE c.channel = a.channel) = 2`).get(user.id, other.id);
    let cid = found?.channel;
    if (!cid) {
      cid = id('d_');
      tx(() => {
        q("INSERT INTO chat_channels (id, server, kind, created) VALUES (?, NULL, 'dm', ?)").run(cid, Date.now());
        q('INSERT INTO chat_dm (channel, user) VALUES (?, ?), (?, ?)').run(cid, user.id, cid, other.id);
      });
      emit([user.id, other.id], 'dm', { dm: { id: cid, last: 0, users: [user.id, other.id] }, users: usersOut([user.id, other.id]) });
    }
    return { dm: { id: cid, users: [user.id, other.id] }, users: usersOut([user.id, other.id]) };
  },

  'GET /chat/people': ({ user, query }) => {
    const term = String(query.q || '').toLowerCase().replace(/[%_]/g, '');
    const rows = q("SELECT id FROM users WHERE disabled = 0 AND id != ? AND (username LIKE ? OR lower(display) LIKE ?) ORDER BY seen DESC LIMIT 30").all(user.id, `%${term}%`, `%${term}%`);
    return { users: usersOut(rows.map((r) => r.id)) };
  },

  'POST /chat/voice/join': ({ user, body }) => {
    const pl = mustSee(user, String(body.channel));
    if (pl.kind !== 'voice' && pl.kind !== 'dm') fail(400, 'Not a voice channel.');
    leaveVoice(user.id);
    if (!rooms.has(pl.id)) rooms.set(pl.id, new Map());
    rooms.get(pl.id).set(user.id, { muted: !!body.muted, deaf: !!body.deaf, video: false, since: Date.now() });
    voiceOf.set(user.id, pl.id);
    voiceBroadcast(pl.id);
    return { users: roomState(pl.id), people: usersOut(roomState(pl.id).map((x) => x.id)) };
  },

  'POST /chat/voice/leave': ({ user }) => {
    leaveVoice(user.id);
    return {};
  },

  'POST /chat/voice/state': ({ user, body }) => {
    const cid = voiceOf.get(user.id);
    const s = cid && rooms.get(cid)?.get(user.id);
    if (!s) return {};
    if ('muted' in body) s.muted = !!body.muted;
    if ('deaf' in body) s.deaf = !!body.deaf;
    voiceBroadcast(cid);
    return {};
  },

  // Audio from pages without a WebSocket: [u16 length][opus] repeated.
  'POST /chat/voice/send': ({ user, raw }) => {
    const frames = [];
    for (let i = 0; raw && i + 2 <= raw.length; ) {
      const n = raw.readUInt16BE(i);
      if (!n || i + 2 + n > raw.length) break;
      frames.push(Buffer.from(raw.subarray(i + 2, i + 2 + n)));
      i += 2 + n;
    }
    if (frames.length) relayAudio(user.id, frames.slice(0, 50));
    return {};
  },
};
