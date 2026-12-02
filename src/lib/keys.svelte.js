import { settings, session, ui } from './state.svelte.js';
import { newTab, closeTab, reopenClosed, activate, cycle, activeTab, toggleBookmark } from './tabs.svelte.js';
import { toggleCloak } from './cloak.svelte.js';
import { frameAction } from './frames.js';
import { toggleDrawer } from './rail.js';
import { openSettings, go } from './shards.js';

// Alt-based, because the browser keeps Ctrl+T/W/N for itself.
export const SHORTCUTS = [
  { keys: 'Alt+T', label: 'New tab' },
  { keys: 'Alt+W', label: 'Close tab' },
  { keys: 'Alt+Shift+T', label: 'Reopen closed tab' },
  { keys: 'Ctrl+K', label: 'Address bar' },
  { keys: 'Alt+L', label: 'Address bar' },
  { keys: 'Alt+1 … 9', label: 'Go to tab' },
  { keys: 'Alt+↑ / ↓', label: 'Previous / next tab' },
  { keys: 'Alt+R', label: 'Reload' },
  { keys: 'Alt+B', label: 'Bookmark page' },
  { keys: 'Alt+S', label: 'Show or hide sidebar' },
  { keys: 'Alt+C', label: 'Toggle cloak' },
  { keys: 'Alt+A', label: 'Assistant' },
  { keys: 'Alt+I', label: 'DevTools' },
  { keys: 'Alt+H', label: 'History' },
  { keys: 'Alt+,', label: 'Settings' },
  { keys: 'Alt+`', label: 'Shards menu' },
  { keys: 'Alt+Shift+1 … 6', label: 'Go to a Shard' },
];

function handle(e) {
  if (e.defaultPrevented) return;
  const k = e.code;
  if ((e.ctrlKey || e.metaKey) && !e.altKey && k === 'KeyK') return run(e, () => openOmnibox());
  if (!e.altKey || e.ctrlKey || e.metaKey) return;
  if (k === 'KeyT' && e.shiftKey) return run(e, reopenClosed);
  if (e.shiftKey) return;
  const n = /^Digit([1-9])$/.exec(k);
  if (n) {
    const i = Number(n[1]) - 1;
    const t = session.tabs[i === 8 ? session.tabs.length - 1 : i];
    return t && run(e, () => (go('browse'), activate(t.id)));
  }
  const map = {
    KeyT: () => (go('browse'), newTab()),
    KeyW: () => session.activeId && closeTab(session.activeId),
    KeyL: () => openOmnibox(),
    KeyD: () => openOmnibox(),
    ArrowUp: () => cycle(-1),
    ArrowDown: () => cycle(1),
    KeyR: () => frameAction('reload'),
    KeyB: () => toggleBookmark(activeTab()),
    KeyS: () => (settings.sidebarCollapsed = !settings.sidebarCollapsed),
    KeyC: () => toggleCloak(),
    KeyA: () => toggleDrawer('assistant'),
    KeyI: () => toggleDrawer('devtools'),
    KeyH: () => toggleDrawer('history'),
    Comma: () => openSettings(),
  };
  if (map[k]) run(e, map[k]);
}

function run(e, fn) {
  e.preventDefault();
  e.stopPropagation();
  fn();
}

// Ctrl+K, Alt+L and Alt+D put the cursor in the address bar.
// The address bar lives in the Browser Shard, so this brings it forward first.
export function openOmnibox() {
  const away = ui.space !== 'browse';
  if (away) go('browse');
  setTimeout(() => ui.focusAddress++, away ? 60 : 0);
}

export function watchKeys(win) {
  try {
    win.addEventListener('keydown', handle, true);
  } catch {}
}
