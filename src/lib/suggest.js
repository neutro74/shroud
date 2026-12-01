import { settings, session, library, history } from './state.svelte.js';
import { isInternal } from './pages.js';
import { resolveInput, searchEngines, hostOf, HOME } from './url.js';
import { relayFetch } from './engines.js';

const SUGGEST = {
  google: (q) => `https://suggestqueries.google.com/complete/search?client=firefox&ie=utf-8&oe=utf-8&q=${q}`,
  duckduckgo: (q) => `https://duckduckgo.com/ac/?type=list&q=${q}`,
};

// Fetched through the relay, so the browser itself only ever talks to the CDN and the relay.
let seq = 0;
export async function remoteSuggestions(q) {
  const mine = ++seq;
  if (!q.trim() || !settings.search.suggestions) return [];
  const make = SUGGEST[settings.search.engine] ?? SUGGEST.google;
  try {
    const r = await relayFetch(make(encodeURIComponent(q)), { timeout: 4000 });
    if (!r.ok || mine !== seq) return [];
    const data = JSON.parse(new TextDecoder('utf-8').decode(await r.arrayBuffer()));
    return (data[1] || []).slice(0, 6);
  } catch {
    return [];
  }
}

function match(q, ...fields) {
  const s = q.toLowerCase();
  return fields.some((f) => f && f.toLowerCase().includes(s));
}

// Local results for the omnibox: open tabs, pins, bookmarks and history, best first.
export function localResults(q) {
  const out = [];
  const seen = new Set();
  const add = (kind, item) => {
    const key = kind === 'tab' ? 'tab:' + item.id : item.url;
    if (seen.has(key) || seen.has(item.url)) return;
    seen.add(key);
    seen.add(item.url);
    out.push({ kind, ...item });
  };
  if (!q.trim()) {
    for (const t of session.tabs.filter((t) => !isInternal(t.url) && t.id !== session.activeId).slice(0, 4)) add('tab', t);
    for (const h of history.items.slice(0, 5)) add('history', h);
    return out;
  }
  for (const t of session.tabs) if (!isInternal(t.url) && match(q, t.title, t.url)) add('tab', t);
  for (const p of library.pins) if (match(q, p.title, p.url)) add('pin', p);
  for (const b of library.bookmarks) if (match(q, b.title, b.url)) add('bookmark', b);
  let n = 0;
  for (const h of history.items) {
    if (n >= 6) break;
    if (match(q, h.title, h.url)) {
      add('history', h);
      n++;
    }
  }
  return out.slice(0, 8);
}

export function primaryAction(q) {
  const url = resolveInput(q, settings.search.engine);
  const engine = searchEngines[settings.search.engine];
  const isSearch = url && url.startsWith(engine.url.split('%s')[0]) && !/^https?:\/\//i.test(q.trim());
  return { url, isSearch, label: isSearch ? `Search ${engine.name} for “${q.trim()}”` : hostOf(url) ? url : q };
}
