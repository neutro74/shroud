// Notices when a newer Shroud has been published (tools/release.sh tells the Pi) and offers to switch to it.
// Only for the CDN copy, whose address names its version (…/shroud/v0.16/index.html).
import { toast } from './state.svelte.js';
import { wispUrl } from './engines.js';

const KEY = 'shroud:latest-url';
const here = /\/(v\d[\w.-]*)\//.exec(location.pathname)?.[1] ?? null;
let offered = '';

async function check() {
  if (!here) return;
  try {
    const base = new URL(wispUrl(''));
    base.protocol = base.protocol === 'ws:' ? 'http:' : 'https:';
    const r = await fetch(new URL('latest', base), { cache: 'no-store', referrerPolicy: 'no-referrer' });
    const j = await r.json();
    if (!j?.url || new URL(j.url).origin !== location.origin) return;
    localStorage.setItem(KEY, j.url);
    if (j.version === here || offered === j.version) return;
    offered = j.version;
    toast(`A new version of Shroud is out (${j.version})`, {
      icon: 'engine',
      duration: 60 * 60_000,
      action: { label: 'Update', run: () => location.replace(j.url + location.hash) },
    });
  } catch {}
}

export function watchUpdates() {
  if (!here) return;
  localStorage.setItem(KEY, location.href.split('#')[0]);
  setTimeout(check, 8000);
  setInterval(check, 5 * 60_000);
  document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && check());
}
