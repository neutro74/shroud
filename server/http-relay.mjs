// The relay over plain HTTPS, for networks whose filters stall WebSockets. One POST carries one request:
//   16-byte nonce, then (XOR'd with a key stream from the relay key and nonce) a 4-byte length, a JSON
//   description { u, m, h } and the body. The answer is a 4-byte length, JSON { s, t, h } and the body,
//   under the same key stream, so a filter that decrypts the connection sees neither the site nor the page.
// It refuses the same destinations as the Wisp relay: private, loopback and tailnet addresses, low ports.
import http from 'node:http';
import https from 'node:https';
import dns from 'node:dns';
import net from 'node:net';
import zlib from 'node:zlib';
import { createHash } from 'node:crypto';
import { Transform } from 'node:stream';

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
    case 'br':
      return zlib.createBrotliDecompress();
    default:
      return null;
  }
}

export function httpRelay({ key, origins }) {
  return async function handle(req, res) {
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

    let target;
    try {
      target = new URL(meta.u);
    } catch {
      return fail(400, 'bad address');
    }
    if (target.protocol !== 'http:' && target.protocol !== 'https:') return fail(400, 'only http and https');
    const port = Number(target.port || (target.protocol === 'https:' ? 443 : 80));
    if (port !== 80 && port !== 443 && port < 1024) return fail(403, 'port not allowed');
    const host = target.hostname.replace(/^\[|\]$/g, '');
    if (net.isIP(host) && isBlocked(host)) return fail(403, `${host} is not a public address`);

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

    const up = (target.protocol === 'https:' ? https : http).request(target, { method, headers, lookup: safeLookup, timeout: 30_000, maxHeaderSize: 256 * 1024 });
    res.on('close', () => up.destroy());
    up.on('timeout', () => up.destroy(new Error('the site took too long to answer')));
    up.on('error', (e) => fail(502, e.code === 'EBLOCKED' ? e.message : `could not reach ${host}: ${e.code || e.message}`));
    up.on('response', (r) => {
      const dec = method === 'HEAD' ? null : decoder(r.headers['content-encoding']);
      const out = [];
      for (let i = 0; i < r.rawHeaders.length; i += 2) {
        const name = r.rawHeaders[i].toLowerCase();
        if (HOP.has(name) && name !== 'content-length') continue;
        if (dec && (name === 'content-encoding' || name === 'content-length')) continue;
        if (name === 'host') continue;
        out.push([r.rawHeaders[i], r.rawHeaders[i + 1]]);
      }
      const info = Buffer.from(JSON.stringify({ s: r.statusCode, t: r.statusMessage || '', h: out }));
      const head = Buffer.alloc(4 + info.length);
      head.writeUInt32BE(info.length, 0);
      info.copy(head, 4);
      const xor = new Xor(ks);
      res.writeHead(200, { ...cors, 'content-type': 'application/octet-stream' });
      xor.pipe(res);
      xor.write(head);
      let src = r;
      if (dec) {
        dec.on('error', () => res.destroy());
        src = r.pipe(dec);
      }
      src.pipe(xor);
    });
    up.end(body.length && method !== 'GET' && method !== 'HEAD' ? body : undefined);
  };
}
