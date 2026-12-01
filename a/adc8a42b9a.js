// A cache in front of any ProxyTransport, shared by both engines: GET responses a site marks cacheable
// (max-age or Expires, no no-store/no-cache, no cookies set) are kept in Cache Storage until they expire,
// so scripts, styles, fonts and images are not fetched through the relay again on every visit.
export const CACHE = 'shroud-pages';
const MAX_BYTES = 16 * 1024 * 1024;
const MIN_AGE = 60;
const MAX_ENTRIES = 4000;

const get = (h, name) => {
  if (!h) return null;
  if (!Array.isArray(h)) {
    const v = h[name] ?? h[name.toLowerCase()];
    return v == null ? null : [].concat(v).join(', ');
  }
  for (const [k, v] of h) if (k.toLowerCase() === name) return v;
  return null;
};

function lifetime(h) {
  const cc = (get(h, 'cache-control') || '').toLowerCase();
  if (/no-store|no-cache/.test(cc)) return 0;
  const m = /(?:^|[,\s])max-age\s*=\s*(\d+)/.exec(cc);
  if (m) return +m[1];
  const exp = get(h, 'expires');
  return exp ? (Date.parse(exp) - Date.now()) / 1000 || 0 : 0;
}

function varyOk(h) {
  const v = (get(h, 'vary') || '').toLowerCase();
  if (!v) return true;
  return v.split(',').every((x) => ['accept-encoding', 'origin', 'accept'].includes(x.trim()));
}

// Errors the stored copy (so it is dropped) if a body turns out to be larger than the cache allows.
function capped() {
  let n = 0;
  return new TransformStream({
    transform(chunk, c) {
      n += chunk.byteLength;
      if (n > MAX_BYTES) c.error(new Error('too large to cache'));
      else c.enqueue(chunk);
    },
  });
}

let opened;
const open = () => (opened ??= caches.open(CACHE).catch(() => null));
let stores = 0;

async function trim(cache) {
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - MAX_ENTRIES; i++) await cache.delete(keys[i]);
}

// Plain delegation, so the inner transport keeps its own `this` for everything but request().
export function withCache(inner) {
  const wrapped = {
    get ready() {
      return inner.ready;
    },
    init: () => inner.init(),
    meta: (...a) => inner.meta?.(...a),
    connect: (...a) => inner.connect(...a),
  };
  wrapped.request = async (remote, method, body, headers, signal) => {
    const url = String(remote);
    const cacheable = method === 'GET' && /^https?:/.test(url) && !get(headers, 'range') && !get(headers, 'authorization');
    const cache = cacheable ? await open() : null;
    if (cache) {
      try {
        const hit = await cache.match(url);
        if (hit) {
          if (+hit.headers.get('x-shroud-until') > Date.now()) {
            return { body: hit.body, headers: JSON.parse(hit.headers.get('x-shroud-h')), status: 200, statusText: 'OK' };
          }
          cache.delete(url);
        }
      } catch {}
    }
    const r = await inner.request(remote, method, body, headers, signal);
    if (!cache || r.status !== 200 || !r.body || get(r.headers, 'set-cookie') || !varyOk(r.headers)) return r;
    const age = lifetime(r.headers);
    if (age < MIN_AGE || +(get(r.headers, 'content-length') || 0) > MAX_BYTES) return r;
    const stream = r.body instanceof ReadableStream ? r.body : new Response(r.body).body;
    const [page, keep] = stream.tee();
    const raw = Array.isArray(r.headers) ? r.headers : Object.entries(r.headers);
    const saved = new Response(keep.pipeThrough(capped()), {
      headers: { 'x-shroud-until': String(Date.now() + Math.min(age, 30 * 86400) * 1000), 'x-shroud-h': JSON.stringify(raw) },
    });
    cache
      .put(url, saved)
      .then(() => ++stores % 100 === 0 && trim(cache))
      .catch(() => {});
    return { ...r, body: page };
  };
  return wrapped;
}
