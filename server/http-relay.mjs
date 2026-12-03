// The relay over plain HTTPS, for networks whose filters stall WebSockets. One POST carries one request:
//   16-byte nonce, then (XOR'd with a key stream from the relay key and nonce) a 4-byte length, a JSON
//   description { u, m, h } and the body. The answer is a 4-byte length, JSON { s, t, h } and the body,
//   under the same key stream, so a filter that decrypts the connection sees neither the site nor the page.
// It refuses the same destinations as the Wisp relay: private, loopback and tailnet addresses, and the ports an
// admin blocked (netpolicy.mjs).
// Bodies travel compressed: gzip, deflate or brotli from the site passes straight through for the page to
// unpack, and uncompressed text is gzipped here, since the relay's own replies cannot be compressed.
// The address shroud-ai:chat goes to the assistant (ai.mjs) and shroud-api:/… to Shroud's API (api.mjs).
// The key stream comes from the key in the request's path: a session token, the relay key, or 'pub' for
// signing in, which reaches nothing but the sign-in API.
import http from 'node:http';
import https from 'node:https';
import dns from 'node:dns';
import net from 'node:net';
import zlib from 'node:zlib';
import { createHash } from 'node:crypto';
import { Transform, Readable } from 'node:stream';
import { aiChat } from './ai.mjs';
import { handleApi } from './api.mjs';
import { socketCall } from './http-sockets.mjs';
import { portBlocked } from './netpolicy.mjs';

export const stats = (globalThis.shroudStats = { pages: 0, api: 0, ai: 0, sockets: 0, since: Date.now() });

const MAX_BODY = 64 * 1024 * 1024;
const HOP = new Set(['connection', 'keep-alive', 'transfer-encoding', 'upgrade', 'te', 'trailer', 'proxy-connection', 'proxy-authorization', 'proxy-authenticate', 'host', 'content-length']);

const blocked = new net.BlockList();
for (const [a, p] of [['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8], ['169.254.0.0', 16], ['172.16.0.0', 12], ['192.0.0.0', 24], ['192.168.0.0', 16], ['198.18.0.0', 15], ['224.0.0.0', 3]]) {
  blocked.addSubnet(a, p, 'ipv4');
}
// No ::ffff:0:0/96 rule: BlockList matches every IPv4 address against it. Mapped addresses are unwrapped instead.
for (const [a, p] of [['::', 127], ['64:ff9b::', 96], ['fc00::', 7], ['fe80::', 10], ['ff00::', 8]]) blocked.addSubnet(a, p, 'ipv6');
function isBlocked(ip) {
  const mapped = /^::ffff:(\d+\.\d+\.\d+\.\d+)$/i.exec(ip);
  if (mapped) ip = mapped[1];
  return blocked.check(ip, net.isIPv6(ip) ? 'ipv6' : 'ipv4');
}

function safeLookup(host, opts, cb) {
  dns.lookup(host, { ...opts, all: true, order: 'ipv4first' }, (err, list) => {
    if (err) return cb(err);
    const ok = list.filter((a) => !isBlocked(a.address));
    if (!ok.length) return cb(Object.assign(new Error(`${host} is not a public address`), { code: 'EBLOCKED' }));
    if (opts?.all) cb(null, ok);
    else cb(null, ok[0].address, ok[0].family);
  });
}

// Connections to sites are kept open and reused across requests.
const agents = {
  'http:': new http.Agent({ keepAlive: true, maxSockets: 32, maxFreeSockets: 16 }),
  'https:': new https.Agent({ keepAlive: true, maxSockets: 32, maxFreeSockets: 16 }),
};
const COMPRESSIBLE = /^(text\/(?!event-stream)|application\/(javascript|json|xml|wasm|manifest\+json|ld\+json|x-javascript)|image\/svg\+xml|font\/(ttf|otf))/i;

const keyStream = (key, nonce) => createHash('sha256').update(`${key}:${nonce.toString('hex')}`).digest();

class Xor extends Transform {
  constructor(ks, offset = 0) {
    super();
    this.ks = ks;
    this.off = offset;
  }
  _transform(chunk, _, done) {
    const out = Buffer.from(chunk);
    for (let i = 0; i < out.length; i++) out[i] ^= this.ks[(this.off + i) & 31];
    this.off += out.length;
    done(null, out);
  }
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const parts = [];
    let size = 0;
    req.on('data', (c) => {
      size += c.length;
      if (size > MAX_BODY) return reject(Object.assign(new Error('request too large'), { status: 413 })), req.destroy();
      parts.push(c);
    });
    req.on('end', () => resolve(Buffer.concat(parts)));
    req.on('error', reject);
  });
}

function decoder(encoding) {
  switch ((encoding || '').trim().toLowerCase()) {
    case 'gzip':
    case 'x-gzip':
      return zlib.createGunzip();
    case 'deflate':
      return zlib.createUnzip();
    case 'zstd':
      return zlib.createZstdDecompress ? zlib.createZstdDecompress() : null;
    case 'br':
      return zlib.createBrotliDecompress();
    default:
      return null;
  }
}

// Sends one framed, scrambled reply: length, { s, t, h, e }, then the body.
function reply(res, cors, ks, info, body) {
  const json = Buffer.from(JSON.stringify(info));
  const head = Buffer.alloc(4 + json.length);
  head.writeUInt32BE(json.length, 0);
  json.copy(head, 4);
  const xor = new Xor(ks);
  res.writeHead(200, { ...cors, 'content-type': 'application/octet-stream' });
  xor.pipe(res);
  xor.write(head);
  if (!body) return xor.end();
  body.on('error', () => res.destroy());
  body.pipe(xor);
}

// Where a carried WebSocket may go: the same rules as pages, except this server's own public address (Garry's Web's hub
// lives there), which is reached as any visitor would and told who the visitor really is.
const OWN = (() => {
  try {
    return new URL(process.env.PUBLIC_URL).hostname;
  } catch {
    return '';
  }
})();
function socketCheck(ip) {
  const check = (target) => {
    const port = Number(target.port || (target.protocol === 'wss:' ? 443 : 80));
    if (portBlocked(port)) return 'port not allowed';
    const host = target.hostname.replace(/^\[|\]$/g, '');
    if (host === OWN) return null;
    if (net.isIP(host) && isBlocked(host)) return `${host} is not a public address`;
    return null;
  };
  check.lookupFor = (target) => (target.hostname === OWN ? undefined : safeLookup);
  check.forwarded = ip;
  check.own = (target) => !!OWN && target.hostname === OWN;
  return check;
}

export function httpRelay({ origins }) {
  return async function handle(req, res, auth, key) {
    const origin = req.headers.origin;
    if (origins.length && origin && !origins.includes(origin)) {
      res.writeHead(403);
      return res.end();
    }
    const cors = { 'access-control-allow-origin': origin || '*', vary: 'Origin', 'cache-control': 'no-store' };
    if (req.method === 'OPTIONS') {
      res.writeHead(204, { ...cors, 'access-control-allow-methods': 'GET, POST', 'access-control-max-age': '7200' });
      return res.end();
    }
    // A GET answers the connection check in Settings.
    if (req.method !== 'POST') {
      res.writeHead(204, cors);
      return res.end();
    }
    const fail = (status, message) => {
      if (process.env.WISP_LOG === 'debug') console.log('http relay:', status, message);
      if (res.headersSent) return res.destroy();
      res.writeHead(status, { ...cors, 'content-type': 'text/plain' });
      res.end(message);
    };

    let meta, body, ks;
    try {
      const raw = await readBody(req);
      if (raw.length < 20) return fail(400, 'bad request');
      ks = keyStream(key, raw.subarray(0, 16));
      const plain = raw.subarray(16);
      for (let i = 0; i < plain.length; i++) plain[i] ^= ks[i & 31];
      const n = plain.readUInt32BE(0);
      meta = JSON.parse(plain.subarray(4, 4 + n).toString('utf8'));
      body = plain.subarray(4 + n);
    } catch (e) {
      return fail(e.status || 400, 'bad request');
    }

    if (String(meta.u).startsWith('shroud-api:')) {
      stats.api++;
      const ctrl = new AbortController();
      res.on('close', () => ctrl.abort());
      const ip = (process.env.TRUST_PROXY === '1' && String(req.headers['x-forwarded-for'] || '').split(',')[0].trim()) || req.socket.remoteAddress;
      const out = await handleApi({ auth, method: String(meta.m || 'GET').toUpperCase(), address: String(meta.u), raw: body, headers: meta.h || [], ip, signal: ctrl.signal });
      return reply(res, cors, ks, { s: out.status, t: '', h: [['content-type', 'application/json']] }, Readable.from([JSON.stringify(out.json)]));
    }
    if (auth.kind !== 'user' && auth.kind !== 'relay' && auth.kind !== 'open') return reply(res, cors, ks, { s: 401, t: '', h: [['content-type', 'text/plain']] }, Readable.from(['Sign in first.']));

    if (String(meta.u).startsWith('shroud-ai:')) {
      stats.ai++;
      const ctrl = new AbortController();
      res.on('close', () => ctrl.abort());
      const out = await aiChat(body, ctrl.signal);
      if (out.status !== 200) return reply(res, cors, ks, { s: out.status, t: '', h: [['content-type', 'text/plain']] }, Readable.from([out.text]));
      return reply(res, cors, ks, { s: 200, t: 'OK', h: [['content-type', 'application/x-ndjson']] }, out.stream);
    }

    // A name lookup, for clients that open their own connections through the Wisp relay (which has no DNS), such
    // as Veil Linux's network: public IPv4 addresses only, like everything else the relay reaches.
    if (meta.u === 'shroud-dns:lookup') {
      let name = '';
      try {
        name = String(JSON.parse(body.toString('utf8')).name ?? '');
      } catch {}
      const answer = (json) => reply(res, cors, ks, { s: 200, t: '', h: [['content-type', 'application/json']] }, Readable.from([JSON.stringify(json)]));
      if (!/^(?=.{1,253}$)([a-z0-9_]([a-z0-9_-]{0,61}[a-z0-9_])?\.)*[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.?$/i.test(name)) return answer({ error: 'ENOTFOUND' });
      return dns.lookup(name, { all: true, family: 4 }, (err, list) => {
        if (err) return answer({ error: err.code === 'ENOTFOUND' || err.code === 'ENODATA' ? 'ENOTFOUND' : 'SERVFAIL' });
        const addrs = [...new Set(list.map((a) => a.address).filter((a) => !isBlocked(a)))];
        answer(addrs.length ? { addrs } : { error: 'ENOTFOUND' });
      });
    }

    // WebSockets carried over these requests (http-sockets.mjs).
    const ws = /^shroud-ws:(open|poll|send|close)$/.exec(String(meta.u));
    if (ws) {
      if (ws[1] === 'open') stats.sockets++;
      const ctrl = new AbortController();
      res.on('close', () => ctrl.abort());
      const ip = (process.env.TRUST_PROXY === '1' && String(req.headers['x-forwarded-for'] || '').split(',')[0].trim()) || req.socket.remoteAddress;
      const out = await socketCall(ws[1], body, key, socketCheck(ip), ctrl.signal);
      return reply(res, cors, ks, { s: out.status, t: '', h: [['content-type', 'application/json']] }, Readable.from([JSON.stringify(out.json)]));
    }

    stats.pages++;
    let target;
    try {
      target = new URL(meta.u);
    } catch {
      return fail(400, 'bad address');
    }
    if (target.protocol !== 'http:' && target.protocol !== 'https:') return fail(400, 'only http and https');
    const port = Number(target.port || (target.protocol === 'https:' ? 443 : 80));
    if (portBlocked(port)) return fail(403, 'port not allowed');
    const host = target.hostname.replace(/^\[|\]$/g, '');
    if (net.isIP(host) && isBlocked(host)) return fail(403, `${host} is not a public address`);

    // The encodings the page can unpack itself (older pages send none, and get plain bodies).
    const canDecode = new Set(Array.isArray(meta.z) ? meta.z.filter((z) => ['gzip', 'deflate', 'br', 'zstd'].includes(z)) : []);
    const headers = {};
    for (const [k, v] of Array.isArray(meta.h) ? meta.h : []) {
      const name = String(k).toLowerCase();
      if (HOP.has(name) || name === 'accept-encoding' || name.startsWith(':')) continue;
      if (name === 'cookie' && headers.cookie) headers.cookie += '; ' + v;
      else if (name in headers) headers[name] = [].concat(headers[name], String(v));
      else headers[name] = String(v);
    }
    headers['accept-encoding'] = 'gzip, deflate, br';
    const method = String(meta.m || 'GET').toUpperCase();
    if (body.length && method !== 'GET' && method !== 'HEAD') headers['content-length'] = String(body.length);

    const up = (target.protocol === 'https:' ? https : http).request(target, {
      method,
      headers,
      agent: agents[target.protocol],
      lookup: safeLookup,
      timeout: 30_000,
      maxHeaderSize: 256 * 1024,
    });
    res.on('close', () => up.destroy());
    up.on('timeout', () => up.destroy(new Error('the site took too long to answer')));
    up.on('error', (e) => fail(502, e.code === 'EBLOCKED' ? e.message : `could not reach ${host}: ${e.code || e.message}`));
    up.on('response', (r) => {
      const noBody = method === 'HEAD' || r.statusCode === 204 || r.statusCode === 304;
      const enc = String(r.headers['content-encoding'] || '').trim().toLowerCase();
      // Pass through what the page can unpack; unpack the rest here; gzip plain text the page will want.
      let pass = !noBody && enc && canDecode.has(enc === 'x-gzip' ? 'gzip' : enc) ? (enc === 'x-gzip' ? 'gzip' : enc) : null;
      const dec = !noBody && enc && !pass ? decoder(enc) : null;
      const plain = !noBody && (!enc || dec);
      const zip = plain && canDecode.has('gzip') && COMPRESSIBLE.test(String(r.headers['content-type'] || '')) ? zlib.createGzip({ level: 5 }) : null;
      const recoded = pass || dec || zip;
      const out = [];
      for (let i = 0; i < r.rawHeaders.length; i += 2) {
        const name = r.rawHeaders[i].toLowerCase();
        if (HOP.has(name) && name !== 'content-length') continue;
        if (recoded && (name === 'content-encoding' || name === 'content-length')) continue;
        out.push([r.rawHeaders[i], r.rawHeaders[i + 1]]);
      }
      let src = noBody ? null : r;
      for (const st of [r, dec, zip]) st?.on('error', () => res.destroy());
      if (dec) src = src.pipe(dec);
      if (zip) {
        src = src.pipe(zip);
        pass = 'gzip';
      }
      reply(res, cors, ks, { s: r.statusCode, t: r.statusMessage || '', h: out, ...(pass ? { e: pass } : {}) }, src);
      if (noBody) r.resume();
    });
    up.end(body.length && method !== 'GET' && method !== 'HEAD' ? body : undefined);
  };
}
