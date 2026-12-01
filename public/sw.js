// One service worker for both engines (Scramjet's controller relay and Ultraviolet), plus a fix for
// StaticDelivr, which will not serve binary files itself. Paths are relative to this file.
importScripts('vendor/uv/uv.bundle.js', 'uv.config.js', 'vendor/uv/uv.sw.js', 'vendor/controller/controller.sw.js');

const uv = new UVServiceWorker();

// On cdn.staticdelivr.com/gh/<user>/<repo>/<ref>/, images and wasm come straight from GitHub instead.
const SCOPE = new URL('./', location.href).pathname;
const RAW = (() => {
  const m = location.pathname.match(/^\/gh\/([^/]+)\/([^/]+)\/([^/]+)\//);
  return location.hostname === 'cdn.staticdelivr.com' && m ? `https://raw.githubusercontent.com/${m[1]}/${m[2]}/${m[3]}/` : null;
})();
const BINARY = { png: 'image/png', webp: 'image/webp', avif: 'image/avif', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', ico: 'image/x-icon', wasm: 'application/wasm' };

async function fromGitHub(path, type) {
  const r = await fetch(RAW + path, { credentials: 'omit' });
  return new Response(r.body, { status: r.status, statusText: r.statusText, headers: { 'content-type': type, 'cache-control': 'public, max-age=86400' } });
}

self.addEventListener('fetch', (event) => {
  if ($scramjetController.shouldRoute(event)) {
    event.respondWith($scramjetController.route(event));
    return;
  }
  if (uv.route(event)) {
    event.respondWith(uv.fetch(event));
    return;
  }
  if (!RAW || event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== location.origin || !url.pathname.startsWith(SCOPE)) return;
  const type = BINARY[url.pathname.split('.').pop().toLowerCase()];
  if (type) event.respondWith(fromGitHub(url.pathname.slice(SCOPE.length), type));
});
