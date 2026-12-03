export const HOME = 'shroud://home';

export const searchEngines = {
  google: { name: 'Google', url: 'https://www.google.com/search?q=%s', host: 'google.com' },
  duckduckgo: { name: 'DuckDuckGo', url: 'https://duckduckgo.com/?q=%s', host: 'duckduckgo.com' },
  bing: { name: 'Bing', url: 'https://www.bing.com/search?q=%s', host: 'bing.com' },
  brave: { name: 'Brave', url: 'https://search.brave.com/search?q=%s', host: 'search.brave.com' },
  startpage: { name: 'Startpage', url: 'https://www.startpage.com/do/search?q=%s', host: 'startpage.com' },
};

// Built into the bundle as data: addresses. StaticDelivr no longer serves .png files itself (it answers with a
// redirect to GitHub that browsers can't follow), and the search box shouldn't wait on anything for its icon.
const ENGINE_ICONS = import.meta.glob('../assets/search/*.png', { eager: true, query: '?inline', import: 'default' });
export const engineIcon = (id) => ENGINE_ICONS[`../assets/search/${id}.png`] ?? '';

const TLDISH = /^[^\s/?#]+\.[a-z]{2,}(:\d+)?([/?#].*)?$/i;

// Turns what the user typed into a URL, or a search when it does not look like one.
export function resolveInput(input, engine = 'duckduckgo') {
  const text = input.trim();
  if (!text) return null;
  if (/^shroud:\/\/[a-z]+(\/[^\s]*)?$/i.test(text)) return text.toLowerCase().startsWith('shroud://') ? 'shroud://' + text.slice(9) : text;
  if (/^https?:\/\//i.test(text)) {
    try {
      return new URL(text).href;
    } catch {}
  }
  if (!/\s/.test(text) && (TLDISH.test(text) || /^localhost(:\d+)?/i.test(text))) {
    try {
      return new URL('https://' + text).href;
    } catch {}
  }
  const e = searchEngines[engine] ?? searchEngines.google;
  return e.url.replace('%s', encodeURIComponent(text));
}

export function hostOf(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
}

export function displayUrl(url) {
  if (!url || url === HOME) return '';
  if (url.startsWith('shroud://')) return url;
  try {
    const u = new URL(url);
    const path = u.pathname === '/' ? '' : u.pathname;
    return u.hostname.replace(/^www\./, '') + path + u.search;
  } catch {
    return url;
  }
}

// If the URL is a search on a known engine, returns the query so the address bar can show it.
export function searchQueryOf(url) {
  try {
    const u = new URL(url);
    for (const e of Object.values(searchEngines)) {
      const t = new URL(e.url.replace('%s', 'x'));
      if (u.hostname === t.hostname && u.pathname === t.pathname) return u.searchParams.get('q');
    }
  } catch {}
  return null;
}

// Links that open in the browser itself, not in Veil's: Discord and GitHub (Veil's community and its code), which
// need their own sign-ins and apps.
const OUTSIDE = /^https:\/\/((www\.|ptb\.|canary\.)?discord(app)?\.(com|gg)|discord\.gg|(www\.|gist\.)?github\.com)(\/|$)/i;
export const opensOutside = (url) => OUTSIDE.test(String(url));
export function openOutside(url) {
  window.open(url, '_blank', 'noopener,noreferrer');
}
