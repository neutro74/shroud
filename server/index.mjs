// Shroud's Node side, for two jobs:
//  - the Wisp relay the page sends traffic through (/wisp/), which is all a deployed Shroud needs from a server;
//  - a local static host for development and tests, with BASE_PATH to mimic a CDN subfolder.
import http from 'node:http';
import { createReadStream, statSync, existsSync } from 'node:fs';
import { join, extname, normalize, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { timingSafeEqual } from 'node:crypto';
import { server as wisp, logging } from '@mercuryworkshop/wisp-js/server';
import { httpRelay } from './http-relay.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const PORT = Number(process.env.PORT || 8790);
const HOST = process.env.HOST || '127.0.0.1';
const TRUST_PROXY = process.env.TRUST_PROXY === '1';
const DIST = process.env.DIST || join(root, 'dist');
const SERVE_STATIC = process.env.STATIC !== '0';
const BASE_PATH = ('/' + (process.env.BASE_PATH || '').replace(/^\/|\/$/g, '') + '/').replace('//', '/');
const RELAY_KEY = process.env.RELAY_KEY || '';
const ORIGINS = (process.env.ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean);

logging.set_level(process.env.WISP_LOG === 'debug' ? logging.DEBUG : logging.WARN);
Object.assign(wisp.options, {
  allow_private_ips: false,
  allow_loopback_ips: false,
  allow_direct_ip: true,
  allow_udp_streams: false,
  parse_real_ip: TRUST_PROXY,
  parse_real_ip_from: ['127.0.0.1', '::1'],
  stream_limit_total: 512,
  dns_result_order: 'ipv4first',
  // No mail, SSH or other low services; web ports and everything from 1024 up.
  port_whitelist: [80, 443, [1024, 65535]],
});

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.wasm': 'application/wasm',
  '.woff2': 'font/woff2',
};

function sendFile(req, res, file) {
  let st;
  try {
    st = statSync(file);
    if (!st.isFile()) return false;
  } catch {
    return false;
  }
  res.writeHead(200, {
    'content-type': MIME[extname(file)] || 'application/octet-stream',
    'content-length': st.size,
    'cache-control': 'no-cache',
  });
  if (req.method === 'HEAD') res.end();
  else createReadStream(file).pipe(res);
  return true;
}

// The key arrives as /wisp/<key>/ (or ?k= from older pages).
function keyOk(url, pathKey) {
  if (!RELAY_KEY) return true;
  const got = Buffer.from(pathKey ?? url.searchParams.get('k') ?? '');
  const want = Buffer.from(RELAY_KEY);
  return got.length === want.length && timingSafeEqual(got, want);
}

const relayOverHttp = httpRelay({ key: RELAY_KEY, origins: ORIGINS });

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://x');
  const h = /^\/wisp\/(?:([^/]+)\/)?h$/.exec(url.pathname);
  if (h) {
    if (!keyOk(url, h[1] ? decodeURIComponent(h[1]) : '')) {
      res.writeHead(401, { 'access-control-allow-origin': req.headers.origin || '*' });
      return res.end();
    }
    return relayOverHttp(req, res);
  }
  if (url.pathname === '/health') {
    res.writeHead(200, { 'content-type': 'application/json' });
    return res.end(JSON.stringify({ ok: true, relay: '/wisp/', key: !!RELAY_KEY }));
  }
  if (!SERVE_STATIC || (req.method !== 'GET' && req.method !== 'HEAD') || !url.pathname.startsWith(BASE_PATH)) {
    res.writeHead(404, { 'content-type': 'text/plain' });
    return res.end('Not found');
  }
  let path = decodeURIComponent(url.pathname.slice(BASE_PATH.length - 1));
  if (path.endsWith('/')) path += 'index.html';
  const file = normalize(join(DIST, path));
  if (file.startsWith(DIST) && sendFile(req, res, file)) return;
  res.writeHead(404, { 'content-type': 'text/plain' });
  res.end('Not found');
});

server.on('upgrade', (req, socket, head) => {
  const url = new URL(req.url, 'http://x');
  const m = /^\/wisp\/(?:([^/]+)\/)?$/.exec(url.pathname);
  if (!m) return socket.destroy();
  if (ORIGINS.length && !ORIGINS.includes(req.headers.origin)) return socket.destroy();
  if (!keyOk(url, m[1] && decodeURIComponent(m[1]))) {
    socket.end('HTTP/1.1 401 Unauthorized\r\nConnection: close\r\n\r\n');
    return;
  }
  // wisp-js picks its protocol from a trailing slash, so the key has to go.
  req.url = '/wisp/';
  wisp.routeRequest(req, socket, head);
});

server.keepAliveTimeout = 65_000;
server.listen(PORT, HOST, () => {
  if (SERVE_STATIC && !existsSync(join(DIST, 'index.html'))) console.warn('shroud: dist/ is missing, run `npm run build`');
  const parts = [`relay ws://${HOST}:${PORT}/wisp/${RELAY_KEY ? ' (key required)' : ''}`];
  if (SERVE_STATIC) parts.push(`app http://${HOST}:${PORT}${BASE_PATH}`);
  console.log('shroud: ' + parts.join(', '));
});

for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => (server.close(), process.exit(0)));
