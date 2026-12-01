// One service worker for both engines: Scramjet's controller relay and Ultraviolet.
// Paths are relative to this file, so Shroud can live in any folder (a CDN subpath included).
importScripts('vendor/uv/uv.bundle.js', 'uv.config.js', 'vendor/uv/uv.sw.js', 'vendor/controller/controller.sw.js');

const uv = new UVServiceWorker();

self.addEventListener('fetch', (event) => {
  if ($scramjetController.shouldRoute(event)) {
    event.respondWith($scramjetController.route(event));
  } else if (uv.route(event)) {
    event.respondWith(uv.fetch(event));
  }
});
