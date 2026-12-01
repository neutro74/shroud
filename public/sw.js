// One service worker for both engines (Scramjet's controller relay and Ultraviolet), plus a fix for
// StaticDelivr, which will not serve binary files itself. Paths are relative to this file.

// Each engine loads separately, so a browser that chokes on one still gets the other; failures are
// reported to the page instead of the whole worker failing to start.
const failures = [];
function load(...files) {
  for (const f of files) {
    try {
      importScripts(f);
    } catch (e) {
      failures.push(`${f}: ${e && e.message ? e.message : e}`);
      console.error('shroud sw: could not load', f, e);
      return false;
    }
  }
  return true;
}
const hasUV = load('vendor/uv/uv.bundle.js', 'uv.config.js', 'vendor/uv/uv.sw.js');
const hasScramjet = load('vendor/controller/controller.sw.js');

// Ultraviolet starts its bare-mux client on construction, so it waits until a UV page is opened.
let uv = null;
const uvPrefix = hasUV ? new URL(self.__uv$config.prefix, location.origin).href : null;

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

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

self.addEventListener('message', (event) => {
  if (event.data === 'shroud:sw-status') event.source?.postMessage({ shroudSw: { failures, hasUV, hasScramjet } });
});

self.addEventListener('fetch', (event) => {
  if (hasScramjet && $scramjetController.shouldRoute(event)) {
    event.respondWith($scramjetController.route(event));
    return;
  }
  if (uvPrefix && event.request.url.startsWith(uvPrefix)) {
    uv ??= new UVServiceWorker();
    event.respondWith(uv.fetch(event));
    return;
  }
  if (!RAW || event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== location.origin || !url.pathname.startsWith(SCOPE)) return;
  const type = BINARY[url.pathname.split('.').pop().toLowerCase()];
  if (type) event.respondWith(fromGitHub(url.pathname.slice(SCOPE.length), type));
});
