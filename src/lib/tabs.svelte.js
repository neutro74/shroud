import { session, settings, library, history, live, ui, uid, toast } from './state.svelte.js';
import { HOME, resolveInput } from './url.js';
import { isInternal, pageOf } from './pages.js';

export const GROUP_COLORS = ['#5b8cff', '#9b87ff', '#36bfc6', '#45c07f', '#eba23a', '#ef6b6b', '#ef79a8', '#9b9b9b'];
export const GROUP_COLOR_NAMES = { '#5b8cff': 'Blue', '#9b87ff': 'Violet', '#36bfc6': 'Teal', '#45c07f': 'Green', '#eba23a': 'Amber', '#ef6b6b': 'Red', '#ef79a8': 'Pink', '#9b9b9b': 'Grey' };

export function activeTab() {
  return session.tabs.find((t) => t.id === session.activeId) ?? null;
}

const IDLE = Object.freeze({ loading: false, painted: true, nav: 0, engine: null, awake: false, error: null, lastActive: 0, progress: 0 });

// Read-only view for templates and derived values, which must not create state.
export function peekLive(id) {
  return live[id] ?? IDLE;
}

export function liveOf(id) {
  live[id] ??= { loading: false, painted: false, nav: 0, engine: null, awake: false, error: null, lastActive: Date.now(), progress: 0 };
  return live[id];
}

export function newTab(input = HOME, opts = {}) {
  const url = isInternal(input) ? input : resolveInput(input, settings.search.engine) ?? HOME;
  const active = activeTab();
  // Already on a blank tab: focus its search box rather than stacking another blank tab.
  if (url === HOME && active?.url === HOME && !opts.groupId && !opts.pinId && !opts.background) {
    ui.focusHome++;
    return active;
  }
  const tab = {
    id: uid(),
    url,
    title: pageOf(url)?.title ?? '',
    groupId: opts.groupId ?? (active && settings.tabs.position === 'after' && !opts.pinId ? active.groupId : null) ?? null,
    pinId: opts.pinId ?? null,
  };
  let at = session.tabs.length;
  if (settings.tabs.position === 'after' && active && !opts.end) at = session.tabs.indexOf(active) + 1;
  session.tabs.splice(at, 0, tab);
  const l = liveOf(tab.id);
  l.awake = !isInternal(url);
  if (!isInternal(url)) recordHistory(url, '');
  if (opts.background) return tab;
  activate(tab.id);
  return tab;
}

export function activate(id) {
  if (!session.tabs.some((t) => t.id === id)) return;
  session.activeId = id;
  const l = liveOf(id);
  l.awake = true;
  l.lastActive = Date.now();
}

export function closeTab(id) {
  const i = session.tabs.findIndex((t) => t.id === id);
  if (i === -1) return;
  const [tab] = session.tabs.splice(i, 1);
  delete live[id];
  closedStack.push({ ...tab, index: i });
  if (closedStack.length > 25) closedStack.shift();
  if (session.activeId === id) {
    const next = session.tabs[i] ?? session.tabs[i - 1];
    if (next) activate(next.id);
    else newTab(HOME);
  }
}

const closedStack = [];
export function reopenClosed() {
  const tab = closedStack.pop();
  if (!tab) return;
  const { index, ...rest } = tab;
  session.tabs.splice(Math.min(index, session.tabs.length), 0, rest);
  liveOf(rest.id).awake = true;
  activate(rest.id);
}

export function closeOthers(id) {
  for (const t of [...session.tabs]) if (t.id !== id && !t.pinId) closeTab(t.id);
}

export function duplicate(id) {
  const t = session.tabs.find((x) => x.id === id);
  if (t) newTab(t.url, { groupId: t.groupId });
}

// Switches to the tab already showing one of Shroud's pages, or opens it.
export function openPage(url) {
  const name = url.split('/')[2];
  const t = session.tabs.find((x) => x.url.split('/')[2] === name && x.url.startsWith('shroud://'));
  if (t) activate(t.id);
  else newTab(url);
}

export function navigate(id, input) {
  const tab = session.tabs.find((t) => t.id === id);
  if (!tab) return;
  const url = resolveInput(input, settings.search.engine);
  if (!url) return;
  tab.url = url;
  // Until the new page names itself, the tab shows its address, as browsers do.
  tab.title = pageOf(url)?.title ?? '';
  if (!isInternal(url)) recordHistory(url, '');
  const l = liveOf(id);
  l.awake = true;
  l.error = null;
  l.nav++;
}

// Called by the frame when the proxied page changes its own URL or title.
export function reportPage(id, { url, title }) {
  const tab = session.tabs.find((t) => t.id === id);
  if (!tab) return;
  if (url && url !== tab.url) {
    tab.url = url;
    recordHistory(url, title || '');
  }
  if (title !== undefined && title !== tab.title) {
    tab.title = title;
    nameHistory(tab.url, title);
  }
}

// One entry per visit: a page seen again within a few minutes moves to the top instead of repeating.
function recordHistory(url, title) {
  if (!url || isInternal(url) || url.startsWith('about:')) return;
  const items = history.items;
  const now = Date.now();
  const i = items.slice(0, 30).findIndex((h) => h.url === url && now - h.t < 5 * 60_000);
  if (i !== -1) {
    const [h] = items.splice(i, 1);
    h.t = now;
    if (title) h.title = title;
    items.unshift(h);
    return;
  }
  items.unshift({ url, title, t: now });
  if (items.length > 3000) items.length = 3000;
}

function nameHistory(url, title) {
  const h = history.items.slice(0, 30).find((x) => x.url === url);
  if (h && title) h.title = title;
}

export function moveTab(id, toIndex, groupId) {
  const from = session.tabs.findIndex((t) => t.id === id);
  if (from === -1) return;
  const [tab] = session.tabs.splice(from, 1);
  if (groupId !== undefined) tab.groupId = groupId;
  session.tabs.splice(toIndex > from ? toIndex - 1 : toIndex, 0, tab);
}

export function cycle(dir) {
  const visible = session.tabs.filter((t) => !t.pinId);
  const all = [...session.tabs.filter((t) => t.pinId), ...visible];
  if (!all.length) return;
  const i = all.findIndex((t) => t.id === session.activeId);
  activate(all[(i + dir + all.length) % all.length].id);
}

export function createGroup(name, tabIds = []) {
  const group = {
    id: uid(),
    name: name && name !== 'New group' ? name : nextGroupName(),
    color: GROUP_COLORS[session.groups.length % GROUP_COLORS.length],
    collapsed: false,
  };
  session.groups.push(group);
  for (const id of tabIds) {
    const t = session.tabs.find((x) => x.id === id);
    if (t) t.groupId = group.id;
  }
  return group;
}

function nextGroupName() {
  let n = 1;
  while (session.groups.some((g) => g.name === `Group ${n}`)) n++;
  return `Group ${n}`;
}

export function ungroup(groupId) {
  for (const t of session.tabs) if (t.groupId === groupId) t.groupId = null;
  session.groups = session.groups.filter((g) => g.id !== groupId);
}

export function closeGroup(groupId) {
  for (const t of [...session.tabs]) if (t.groupId === groupId) closeTab(t.id);
  session.groups = session.groups.filter((g) => g.id !== groupId);
}

export function pinFromTab(id) {
  const t = session.tabs.find((x) => x.id === id);
  if (!t || isInternal(t.url)) return;
  const pin = { id: uid(), url: t.url, title: t.title || '' };
  library.pins.push(pin);
  t.pinId = pin.id;
  t.groupId = null;
  toast('Pinned', { icon: 'pin' });
}

export function unpin(pinId) {
  library.pins = library.pins.filter((p) => p.id !== pinId);
  for (const t of session.tabs) if (t.pinId === pinId) t.pinId = null;
}

export function openPin(pin) {
  const existing = session.tabs.find((t) => t.pinId === pin.id);
  if (existing) return activate(existing.id);
  newTab(pin.url, { pinId: pin.id, end: true });
}

export function isBookmarked(url) {
  return library.bookmarks.some((b) => b.url === url);
}

export function toggleBookmark(tab) {
  if (!tab || isInternal(tab.url)) return;
  const i = library.bookmarks.findIndex((b) => b.url === tab.url);
  if (i !== -1) {
    library.bookmarks.splice(i, 1);
    toast('Bookmark removed', { icon: 'bookmark' });
  } else {
    library.bookmarks.unshift({ id: uid(), url: tab.url, title: tab.title || tab.url, folder: null, t: Date.now() });
    toast('Bookmarked', { icon: 'bookmark' });
  }
}

// Puts back the last session's tabs; only the active one loads right away.
export function restoreSession() {
  if (!settings.tabs.restore) {
    session.tabs = [];
    session.activeId = null;
  }
  session.tabs = session.tabs.filter((t) => t && t.id && t.url);
  for (const t of session.tabs) liveOf(t.id).awake = false;
  if (!session.tabs.length) newTab(HOME);
  else activate(session.activeId && session.tabs.some((t) => t.id === session.activeId) ? session.activeId : session.tabs[0].id);
  const known = new Set(session.groups.map((g) => g.id));
  for (const t of session.tabs) if (t.groupId && !known.has(t.groupId)) t.groupId = null;
  const pins = new Set(library.pins.map((p) => p.id));
  for (const t of session.tabs) if (t.pinId && !pins.has(t.pinId)) t.pinId = null;
}

// Unloads background tabs that have not been looked at for a while.
export function sleepIdleTabs() {
  const limit = settings.tabs.sleepMinutes * 60_000;
  if (!limit) return;
  const now = Date.now();
  for (const t of session.tabs) {
    const l = live[t.id];
    if (l?.awake && t.id !== session.activeId && now - l.lastActive > limit) l.awake = false;
  }
}

export function closeTabsBelow(id) {
  const i = session.tabs.findIndex((t) => t.id === id);
  const tab = session.tabs[i];
  if (!tab) return;
  for (const t of session.tabs.slice(i + 1)) if (!t.pinId && t.groupId === tab.groupId) closeTab(t.id);
}

export function closeAll() {
  for (const t of [...session.tabs]) if (!t.pinId) closeTab(t.id);
}

// Within its group (or among loose tabs): to the first or last place.
export function moveToEdge(id, end) {
  const tab = session.tabs.find((t) => t.id === id);
  if (!tab) return;
  const peers = session.tabs.filter((t) => t.groupId === tab.groupId && !t.pinId);
  const target = end ? peers[peers.length - 1] : peers[0];
  if (!target || target === tab) return;
  const i = session.tabs.indexOf(target) + (end ? 1 : 0);
  moveTab(id, i, tab.groupId);
}

export function sortBySite() {
  const host = (u) => {
    try {
      return new URL(u).hostname.replace(/^www\./, '');
    } catch {
      return '~';
    }
  };
  session.tabs.sort((a, b) => (a.groupId ?? '').localeCompare(b.groupId ?? '') || host(a.url).localeCompare(host(b.url)));
}

export function newGroupWithTab() {
  const g = createGroup('New group');
  newTab(HOME, { groupId: g.id });
  return g;
}

export function moveGroup(groupId, dir) {
  const i = session.groups.findIndex((g) => g.id === groupId);
  const j = i + dir;
  if (i === -1 || j < 0 || j >= session.groups.length) return;
  const [g] = session.groups.splice(i, 1);
  session.groups.splice(j, 0, g);
}

export function setGroupsCollapsed(collapsed) {
  for (const g of session.groups) g.collapsed = collapsed;
}

export function bookmarkGroup(groupId) {
  let n = 0;
  for (const t of session.tabs) {
    if (t.groupId !== groupId || isInternal(t.url) || isBookmarked(t.url)) continue;
    library.bookmarks.unshift({ id: uid(), url: t.url, title: t.title || t.url, folder: null, t: Date.now() });
    n++;
  }
  toast(n ? `Bookmarked ${n} tab${n === 1 ? '' : 's'}` : 'Already bookmarked', { icon: 'bookmark' });
}

export function closedCount() {
  return closedStack.length;
}

export function closeMenus() {
  ui.menu = null;
}
