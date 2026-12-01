// Live events for chat: new messages, typing, presence and voice. Each signed-in user has a numbered queue;
// pages receive it over a WebSocket (/wisp/<session>/live) or, on networks that stall WebSockets, by
// long-polling GET /live/poll through the HTTPS relay. Voice audio rides the same paths.
import { WebSocketServer } from 'ws';
import { resolveKey } from './accounts.mjs';

const QUEUE = 400;
const POLL_WAIT = 25_000;
const users = new Map();
const wss = new WebSocketServer({ noServer: true, maxPayload: 256 * 1024 });

function slot(id) {
  let u = users.get(id);
  if (!u) users.set(id, (u = { seq: 0, buf: [], waiters: new Set(), sockets: new Set(), polled: 0 }));
  return u;
}

export const isLive = (id) => {
  const u = users.get(id);
  return !!u && (u.sockets.size > 0 || Date.now() - u.polled < POLL_WAIT + 15_000);
};
export const liveUsers = () => [...users.keys()].filter(isLive);

// Sends one event to some users. Voice audio (volatile) skips the saved queue of WebSocket users.
export function emit(userIds, type, data, { volatile = false } = {}) {
  for (const id of new Set(userIds)) {
    const u = slot(id);
    const ev = { s: ++u.seq, t: type, d: data };
    const text = JSON.stringify(ev);
    for (const ws of u.sockets) if (ws.readyState === 1) ws.send(text);
    if (volatile && u.sockets.size) continue;
    u.buf.push(ev);
    if (u.buf.length > QUEUE) u.buf.splice(0, u.buf.length - QUEUE);
    for (const w of u.waiters) w();
  }
}

// Long-poll: events after `after`, waiting up to 25 s for one. reset tells the page it missed events.
export async function poll(userId, after, signal) {
  const u = slot(userId);
  const was = isLive(userId);
  u.polled = Date.now();
  if (!was) hooks.connect?.(userId);
  const pending = () => u.buf.filter((e) => e.s > after);
  if (after > u.seq || (after && u.buf.length && u.buf[0].s > after + 1)) return { seq: u.seq, events: [], reset: true };
  let ev = pending();
  if (!ev.length) {
    await new Promise((resolve) => {
      const done = () => {
        clearTimeout(timer);
        u.waiters.delete(done);
        resolve();
      };
      const timer = setTimeout(done, POLL_WAIT);
      u.waiters.add(done);
      signal?.addEventListener('abort', done, { once: true });
    });
    ev = pending();
  }
  u.polled = Date.now();
  return { seq: u.seq, events: ev };
}

const hooks = { message: null, connect: null, disconnect: null, socket: null };
export const onLive = (name, fn) => (hooks[name] = fn);

// The WebSocket door: /wisp/<session>/live.
export function upgradeLive(req, socket, head, key) {
  const auth = resolveKey(key);
  if (!auth || auth.kind !== 'user') {
    socket.end('HTTP/1.1 401 Unauthorized\r\nConnection: close\r\n\r\n');
    return;
  }
  wss.handleUpgrade(req, socket, head, (ws) => {
    const id = auth.user.id;
    const u = slot(id);
    const first = u.sockets.size === 0;
    u.sockets.add(ws);
    ws.isAlive = true;
    ws.send(JSON.stringify({ s: u.seq, t: 'hello', d: { seq: u.seq } }));
    hooks.socket?.(id, ws);
    if (first && !(Date.now() - u.polled < POLL_WAIT + 15_000)) hooks.connect?.(id);
    ws.on('pong', () => (ws.isAlive = true));
    ws.on('message', (data, binary) => hooks.message?.(id, data, binary, ws));
    ws.on('close', () => {
      u.sockets.delete(ws);
      if (!u.sockets.size) hooks.disconnect?.(id);
    });
    ws.on('error', () => {});
  });
}

setInterval(() => {
  for (const u of users.values())
    for (const ws of u.sockets) {
      if (!ws.isAlive) {
        ws.terminate();
        continue;
      }
      ws.isAlive = false;
      ws.ping();
    }
}, 30_000).unref();
