// WebSockets over the HTTPS relay, for networks that stall real ones (see http-relay.mjs). The page opens a
// socket with one request, sends with others, and long-polls for what arrives. Each socket belongs to the key
// that opened it and closes when nobody has polled it for a while.
//   shroud-ws:open  { url, protocols, headers }  -> { id, protocol } once connected
//   shroud-ws:poll  { id, after }                -> { msgs: [{ n, t: 's'|'b', d }], closed?: { code, reason } }
//   shroud-ws:send  { id, msgs: [{ t, d }] }     -> {}
//   shroud-ws:close { id, code, reason }         -> {}
import { WebSocket } from 'ws';
import { randomBytes } from 'node:crypto';

const socks = new Map();
const IDLE = 45_000;
const WAIT = 20_000;
const MAX_QUEUE = 16 * 1024 * 1024;
const debug = (...a) => process.env.WISP_LOG === 'debug' && console.log('carried socket:', ...a);
const PASS = new Set(['origin', 'user-agent', 'cookie', 'accept-language', 'authorization']);

setInterval(() => {
  for (const [id, s] of socks) if (Date.now() - s.seen > IDLE) end(id, 1001, 'idle');
}, 10_000).unref();

function end(id, code = 1000, reason = '') {
  const s = socks.get(id);
  if (!s) return;
  try {
    s.ws.close(code, reason);
  } catch {
    s.ws.terminate();
  }
  socks.delete(id);
}
function wake(s) {
  const w = s.waiters.splice(0);
  for (const f of w) f();
}

export async function socketCall(kind, body, owner, check, signal) {
  let a;
  try {
    a = JSON.parse(body.toString('utf8') || '{}');
  } catch {
    return { status: 400, json: { error: 'bad request' } };
  }
  if (kind === 'open') {
    let target;
    try {
      target = new URL(a.url);
    } catch {
      return { status: 400, json: { error: 'bad address' } };
    }
    if (target.protocol !== 'ws:' && target.protocol !== 'wss:') return { status: 400, json: { error: 'only ws and wss' } };
    const bad = check(target);
    if (bad) return { status: 403, json: { error: bad } };
    const headers = {};
    for (const [k, v] of Array.isArray(a.headers) ? a.headers : Object.entries(a.headers ?? {})) if (PASS.has(String(k).toLowerCase())) headers[String(k).toLowerCase()] = String(v);
    const protocols = (Array.isArray(a.protocols) ? a.protocols : a.protocols ? [a.protocols] : []).map(String);
    if (check.forwarded && check.own(target)) headers['x-forwarded-for'] = check.forwarded;
    const lookup = check.lookupFor(target);
    // The relay's own wisp endpoint (the HTTPS transport's tunnel): straight to this server, not out and back in.
    if (check.own(target) && target.pathname.startsWith('/wisp/') && process.env.PORT) target = new URL(`ws://127.0.0.1:${process.env.PORT}${target.pathname}${target.search}`);
    const ws = new WebSocket(target, protocols, { headers, handshakeTimeout: 15_000, perMessageDeflate: true, lookup });
    const id = randomBytes(12).toString('hex');
    const s = { ws, owner, seen: Date.now(), n: 0, queue: [], size: 0, waiters: [], closed: null };
    return await new Promise((resolve) => {
      ws.once('open', () => {
        debug('open', target.href.slice(0, 80));
        socks.set(id, s);
        resolve({ status: 200, json: { id, protocol: ws.protocol || '' } });
      });
      ws.once('error', (e) => debug('error', target.host, e.message));
      ws.once('error', (e) => !socks.has(id) && resolve({ status: 502, json: { error: e.message } }));
      ws.on('unexpected-response', (_, r) => debug('refused', target.host, r.statusCode, JSON.stringify(headers)) || resolve({ status: 502, json: { error: `the site answered ${r.statusCode}` } }));
      ws.on('message', (data, binary) => {
        const d = binary ? Buffer.from(data).toString('base64') : data.toString('utf8');
        s.queue.push({ n: ++s.n, t: binary ? 'b' : 's', d });
        s.size += d.length;
        // A page that stopped reading: drop the oldest rather than grow forever.
        while (s.size > MAX_QUEUE && s.queue.length > 1) s.size -= s.queue.shift().d.length;
        wake(s);
      });
      ws.on('close', (code, reason) => {
        debug('closed', target.host, code, reason?.toString());
        s.closed = { code: code || 1006, reason: reason?.toString() || '' };
        wake(s);
      });
      signal?.addEventListener('abort', () => !socks.has(id) && ws.terminate(), { once: true });
    });
  }

  const s = socks.get(String(a.id));
  if (!s || s.owner !== owner) return { status: 200, json: { msgs: [], closed: { code: 1006, reason: 'gone' } } };
  s.seen = Date.now();

  if (kind === 'poll') {
    const after = Number(a.after) || 0;
    while (s.queue.length && s.queue[0].n <= after) s.size -= s.queue.shift().d.length;
    if (!s.queue.length && !s.closed) {
      await new Promise((r) => {
        const t = setTimeout(r, WAIT);
        s.waiters.push(() => (clearTimeout(t), setTimeout(r, 25)));
        signal?.addEventListener('abort', () => (clearTimeout(t), r()), { once: true });
      });
    }
    s.seen = Date.now();
    const out = { msgs: s.queue.slice(0, 500) };
    if (s.closed && out.msgs.length === s.queue.length) {
      out.closed = s.closed;
      socks.delete(String(a.id));
    }
    return { status: 200, json: out };
  }
  if (kind === 'send') {
    for (const m of Array.isArray(a.msgs) ? a.msgs : []) {
      if (s.ws.readyState !== WebSocket.OPEN) break;
      s.ws.send(m.t === 'b' ? Buffer.from(String(m.d), 'base64') : String(m.d), { binary: m.t === 'b' });
    }
    return { status: 200, json: {} };
  }
  if (kind === 'close') {
    end(String(a.id), Number(a.code) >= 1000 && Number(a.code) < 5000 && Number(a.code) !== 1005 && Number(a.code) !== 1006 ? Number(a.code) : 1000, String(a.reason ?? '').slice(0, 120));
    return { status: 200, json: {} };
  }
  return { status: 400, json: { error: 'unknown' } };
}
