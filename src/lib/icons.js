// Site icons fetched through the relay (Google's favicon service) and kept in IndexedDB, so each host is fetched once.
import { relayFetch } from './engines.js';
import { getFile, putFile } from './db.js';

const urls = new Map();
const MISSING = '';

export function iconUrl(host) {
  if (!host) return Promise.resolve(MISSING);
  if (!urls.has(host)) urls.set(host, load(host));
  return urls.get(host);
}

async function load(host) {
  const key = 'icon:' + host;
  try {
    let blob = await getFile(key);
    if (blob === MISSING) return MISSING;
    if (!blob) {
      const r = await relayFetch(`https://www.google.com/s2/favicons?domain=${encodeURIComponent(host)}&sz=64`);
      if (!r.ok) {
        await putFile(key, MISSING);
        return MISSING;
      }
      blob = new Blob([await r.arrayBuffer()], { type: r.headers.get('content-type') || 'image/png' });
      await putFile(key, blob);
    }
    return URL.createObjectURL(blob);
  } catch (e) {
    console.warn('shroud: icon', host, e);
    // Relay not reachable yet; try again next time this host is shown.
    urls.delete(host);
    return MISSING;
  }
}
