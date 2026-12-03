// Chat on the page: Shroud's one community (channels, forums, voice) and direct messages, kept current by live events from the Pi over a
// WebSocket, or by long-polling through the HTTPS relay where WebSockets stall.
import { api, account } from './account.svelte.js';
import { wispUrl } from './engines.js';
import { getKey } from './authkey.js';
import { toast } from './state.svelte.js';
import { voiceEvent, voiceAudio, voice, heard } from './voice.svelte.js';

export const chat = $state({
  ready: false,
  error: '',
  link: 'off',
  channels: [],
  canManage: false,
  dms: [],
  unread: {},
  voice: {},
  users: {},
  messages: {},
  posts: {},
  members: null,
  typing: {},
  // The newest message seen live in each channel, for previews (the Chat widget).
  latest: {},
  // channel: a channel or DM id; post: an open forum post.
  view: { channel: localStorage.getItem('shroud:chat-last') || null, post: null },
});

export const me = () => account.user;
// You are drawn from your own account, which changes the moment you save your profile; chat's copy of you only adds
// your presence.
export function userOf(id) {
  const me = account.user;
  if (!id || id !== me?.id) return chat.users[id] ?? null;
  const c = chat.users[id];
  return c ? { ...c, username: me.username, display: me.display, profile: { ...me.profile, status: undefined }, links: c.links } : me;
}
export function channelOf(id) {
  const c = chat.channels.find((c) => c.id === id);
  if (c) return c;
  const d = chat.dms.find((d) => d.id === id);
  return d ? { ...d, kind: 'dm' } : null;
}
export const dmPeer = (d) => userOf(d.users.find((u) => u !== account.user?.id) ?? d.users[0]);

export function addUsers(map) {
  if (map) for (const [id, u] of Object.entries(map)) chat.users[id] = u;
}

/* ---------- loading ---------- */

export async function loadState() {
  try {
    const s = await api('GET', '/chat/state');
    chat.channels = s.channels;
    chat.canManage = s.canManage;
    chat.dms = s.dms;
    chat.unread = s.unread;
    chat.voice = s.voice;
    addUsers(s.users);
    chat.ready = true;
    chat.error = '';
  } catch (e) {
    chat.error = e.message;
  }
}

export async function loadMessages(channel, { older = false } = {}) {
  chat.messages[channel] ??= { items: [], more: true, loading: false, loaded: false };
  const box = chat.messages[channel];
  if (box.loading || (older && !box.more)) return;
  box.loading = true;
  try {
    const before = older && box.items.length ? `&before=${box.items[0].id}` : '';
    const r = await api('GET', `/chat/messages?channel=${encodeURIComponent(channel)}&limit=50${before}`);
    addUsers(r.users);
    box.items = older ? [...r.messages, ...box.items] : r.messages;
    box.more = r.more;
    box.loaded = true;
    if (r.post) box.post = r.post;
  } catch (e) {
    toast(e.message, { icon: 'alert' });
  } finally {
    box.loading = false;
  }
}

export async function loadPosts(forum) {
  const r = await api('GET', `/chat/posts?forum=${encodeURIComponent(forum)}`);
  addUsers(r.users);
  chat.posts[forum] = r.posts;
  Object.assign(chat.unread, r.unread);
}

export async function loadMembers() {
  const r = await api('GET', '/chat/members');
  addUsers(r.users);
  chat.members = r.members;
}

/* ---------- actions ---------- */

export async function send(channel, body, { reply = null, files = [] } = {}) {
  const r = await api('POST', '/chat/messages', { channel, body, reply, files });
  receive(r.message);
  return r.message;
}
export const editMessage = (id, body) => api('POST', '/chat/messages/edit', { id, body });
export const deleteMessage = (id) => api('POST', '/chat/messages/delete', { id });
export const pinMessage = (id, on) => api('POST', '/chat/messages/pin', { id, on });
export function react(m, emoji) {
  const on = !(m.reactions[emoji] ?? []).includes(account.user.id);
  return api('POST', '/chat/react', { id: m.id, emoji, on });
}

let typingAt = 0;
export function typing(channel) {
  if (Date.now() - typingAt < 4000) return;
  typingAt = Date.now();
  api('POST', '/chat/typing', { channel }).catch(() => {});
}

export function markRead(channel) {
  if (!chatVisible) return;
  const u = chat.unread[channel];
  const items = chat.messages[channel]?.items;
  const last = items?.at(-1)?.id;
  if (!u && !last) return;
  if (u) delete chat.unread[channel];
  api('POST', '/chat/read', { channel, last }).catch(() => {});
}

export async function openDm(userId) {
  const r = await api('POST', '/chat/dm', { user: userId });
  addUsers(r.users);
  if (!chat.dms.some((d) => d.id === r.dm.id)) chat.dms.unshift({ ...r.dm, last: 0 });
  go(r.dm.id);
}

export async function addChannel(fields) {
  const r = await api('POST', '/chat/channels', fields);
  go(r.channel.id);
}
export const updateChannel = (fields) => api('POST', '/chat/channels/update', fields);
export const deleteChannel = (id) => api('POST', '/chat/channels/delete', { id });
export const setModerator = (user, on) => api('POST', '/chat/members/update', { user, role: on ? 'mod' : 'member' });

/* ---------- navigation ---------- */

export function go(channel, post = null) {
  chat.view = { channel, post };
  if (channel) localStorage.setItem('shroud:chat-last', channel);
}

// The channel to show when nothing valid is chosen: the last one, else the first text channel.
export function ensureView() {
  if (chat.view.channel && (chat.view.channel === '@friends' || channelOf(chat.view.channel))) return;
  go(chat.channels.find((c) => c.kind === 'text')?.id ?? chat.channels[0]?.id ?? null);
}

/* ---------- live events ---------- */

function receive(m) {
  const box = chat.messages[m.channel];
  if (box?.loaded && !box.items.some((x) => x.id === m.id)) box.items.push(m);
  const c = channelOf(m.channel);
  if (c) c.last = Math.max(c.last ?? 0, m.id);
  chat.latest[m.channel] = m;
}

// Other parts of Shroud listen for their own live events (the Code app's output, for one).
const listeners = new Map();
export function listen(type, fn) {
  if (!listeners.has(type)) listeners.set(type, new Set());
  listeners.get(type).add(fn);
  return () => listeners.get(type).delete(fn);
}

function onEvent(t, d) {
  for (const fn of listeners.get(t) ?? []) fn(d);
  switch (t) {
    case 'message': {
      addUsers(d.users);
      receive(d.message);
      const mine = d.message.author === account.user?.id;
      if (d.message.channel.startsWith('d_') && !chat.dms.some((x) => x.id === d.message.channel)) loadState();
      const dm = chat.dms.find((x) => x.id === d.message.channel);
      if (dm) {
        dm.last = d.message.id;
        chat.dms = [dm, ...chat.dms.filter((x) => x !== dm)];
      }
      if (d.forum) {
        const list = chat.posts[d.forum];
        const p = list?.find((x) => x.id === d.message.channel);
        if (p) (p.count++, (p.last = d.message.id));
      }
      const viewing = (chat.view.post ?? chat.view.channel) === d.message.channel && document.visibilityState === 'visible' && chatVisible;
      if (!mine && !viewing) {
        chat.unread[d.message.channel] ??= { n: 0, mention: false };
        const u = chat.unread[d.message.channel];
        u.n++;
        if (d.mentions?.includes(account.user?.id)) u.mention = true;
      } else if (viewing) markRead(d.message.channel);
      const ty = chat.typing[d.message.channel];
      if (ty) delete ty[d.message.author];
      break;
    }
    case 'message.edit': {
      const box = chat.messages[d.message.channel];
      const i = box?.items.findIndex((x) => x.id === d.message.id) ?? -1;
      if (i !== -1) box.items[i] = d.message;
      break;
    }
    case 'message.delete': {
      const box = chat.messages[d.channel];
      if (box) box.items = box.items.filter((x) => x.id !== d.id);
      break;
    }
    case 'reactions': {
      addUsers(d.users);
      const m = chat.messages[d.channel]?.items.find((x) => x.id === d.id);
      if (m) m.reactions = d.reactions;
      break;
    }
    case 'typing': {
      chat.typing[d.channel] ??= {};
      const ty = chat.typing[d.channel];
      ty[d.user] = Date.now() + 6000;
      setTimeout(() => {
        if (ty[d.user] && ty[d.user] <= Date.now()) delete ty[d.user];
      }, 6200);
      break;
    }
    case 'channels':
      chat.channels = d.channels;
      if (chat.view.channel?.startsWith('c_') && !channelOf(chat.view.channel)) ensureView();
      break;
    case 'member': {
      addUsers({ [d.user.id]: d.user });
      const m = chat.members?.find((x) => x.id === d.user.id);
      if (m) m.role = m.role === 'admin' ? 'admin' : d.role;
      if (d.user.id === account.user?.id) chat.canManage = account.user.role === 'admin' || d.role === 'mod';
      break;
    }
    case 'post': {
      addUsers(d.users);
      const list = chat.posts[d.post.forum];
      if (list && !list.some((p) => p.id === d.post.id)) list.unshift(d.post);
      break;
    }
    case 'post.gone':
      if (chat.posts[d.forum]) chat.posts[d.forum] = chat.posts[d.forum].filter((p) => p.id !== d.id);
      if (chat.view.post === d.id) chat.view.post = null;
      break;
    case 'dm':
      addUsers(d.users);
      if (!chat.dms.some((x) => x.id === d.dm.id)) chat.dms.unshift(d.dm);
      break;
    case 'user':
      if (d.user?.id) chat.users[d.user.id] = { ...chat.users[d.user.id], ...d.user };
      break;
    case 'presence': {
      const u = chat.users[d.id];
      if (u) u.status = d.status;
      break;
    }
    case 'voice':
      if (d.users.length) chat.voice[d.channel] = d.users;
      else delete chat.voice[d.channel];
      voiceEvent(d);
      break;
    case 'vs':
      heard(d.u);
      break;
    case 'va':
      voiceAudio(d.u, d.f.map((b) => Uint8Array.from(atob(b), (c) => c.charCodeAt(0))));
      break;
  }
}

let chatVisible = false;
export const setChatVisible = (v) => (chatVisible = v);

// Whether a channel (or forum post) is on screen right now; its notifications then don't pop up.
export const isViewing = (channel) => (chat.view.post ?? chat.view.channel) === channel && document.visibilityState === 'visible' && chatVisible;

/* ---------- the live link ---------- */

let seq = 0;
let socket = null;
let stopped = true;
let pollCtrl = null;

function liveUrl() {
  const u = new URL(wispUrl(getKey()));
  u.pathname = u.pathname.replace(/\/?$/, '/') + 'live';
  return u.href;
}

function tryWebSocket() {
  return new Promise((resolve) => {
    let ws;
    try {
      ws = new WebSocket(liveUrl());
    } catch {
      return resolve(null);
    }
    ws.binaryType = 'arraybuffer';
    // Counts as working only once the server's hello arrives: a filter can open a socket and then
    // pass nothing through it.
    const t = setTimeout(() => (ws.close(), resolve(null)), 4500);
    ws.onmessage = (e) => {
      if (typeof e.data !== 'string') return;
      const ev = JSON.parse(e.data);
      if (ev.t !== 'hello') return;
      clearTimeout(t);
      ws.hello = ev.d.seq;
      resolve(ws);
    };
    ws.onerror = () => {
      clearTimeout(t);
      resolve(null);
    };
  });
}

async function runPoll() {
  chat.link = 'poll';
  while (!stopped && chat.link === 'poll') {
    pollCtrl = new AbortController();
    try {
      const r = await api('GET', `/live/poll?after=${seq}`, null, { signal: pollCtrl.signal });
      if (r.reset) {
        seq = r.seq;
        await loadState();
        continue;
      }
      for (const e of r.events) {
        seq = Math.max(seq, e.s);
        onEvent(e.t, e.d);
      }
      seq = Math.max(seq, r.seq);
    } catch (e) {
      if (stopped) return;
      if (e.status === 401) return stopLive();
      await new Promise((r) => setTimeout(r, 2500));
    }
  }
}

async function connect() {
  const pick = localStorage.getItem('shroud:last-transport');
  const ws = pick === 'https' ? null : await tryWebSocket();
  if (stopped) return ws?.close();
  if (!ws) return runPoll();
  socket = ws;
  chat.link = 'ws';
  if (seq && ws.hello !== seq) loadState();
  seq = ws.hello;
  ws.onmessage = (e) => {
    if (typeof e.data !== 'string') {
      const b = new Uint8Array(e.data);
      if (b[0] === 1) voiceAudio(new TextDecoder().decode(b.subarray(1, 37)), [b.subarray(37)]);
      return;
    }
    const ev = JSON.parse(e.data);
    if (ev.t === 'hello') {
      if (seq && ev.d.seq !== seq) loadState();
      seq = ev.d.seq;
      return;
    }
    seq = Math.max(seq, ev.s);
    onEvent(ev.t, ev.d);
  };
  ws.onclose = () => {
    socket = null;
    if (stopped) return;
    chat.link = 'off';
    setTimeout(() => !stopped && connect(), 1500);
  };
}

export function startLive() {
  if (!stopped) return;
  stopped = false;
  loadState().then(connect);
}

export function stopLive() {
  stopped = true;
  pollCtrl?.abort();
  socket?.close();
  chat.link = 'off';
}

// Sends voice frames: over the socket as [1][opus], or batched over HTTPS as [u16 length][opus]…
let batch = [];
let batchTimer = null;
export function sendAudio(frame) {
  if (socket?.readyState === 1) {
    const b = new Uint8Array(frame.length + 1);
    b[0] = 1;
    b.set(frame, 1);
    socket.send(b);
    return;
  }
  batch.push(frame);
  if (!batchTimer)
    batchTimer = setTimeout(() => {
      const frames = batch;
      batch = [];
      batchTimer = null;
      const size = frames.reduce((n, f) => n + 2 + f.length, 0);
      const out = new Uint8Array(size);
      let o = 0;
      for (const f of frames) {
        out[o] = f.length >> 8;
        out[o + 1] = f.length & 255;
        out.set(f, o + 2);
        o += 2 + f.length;
      }
      api('POST', '/chat/voice/send', out, { type: 'application/octet-stream' }).catch(() => {});
    }, 120);
}

export const linkKind = () => chat.link;
export { voice };
