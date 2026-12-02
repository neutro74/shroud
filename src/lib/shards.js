// Veil's Shards: Home, Browser, Chat, Games, Apps and Settings, switched from the menu that slides up from
// the bottom edge (ShardMenu.svelte). They are not tabs; the browser keeps running while another Shard shows.
import { House, Globe, MessagesSquare, Gamepad2, LayoutGrid, Settings2, Sparkles, TvMinimalPlay, Calculator, CloudSun, SquareTerminal, PanelsTopLeft } from '@lucide/svelte';
import { ui } from './state.svelte.js';

export const SHARDS = [
  { id: 'home', label: 'Home', icon: House },
  { id: 'browse', label: 'Browser', icon: Globe },
  { id: 'chat', label: 'Chat', icon: MessagesSquare, feature: 'chat' },
  { id: 'games', label: 'Games', icon: Gamepad2, feature: 'games' },
  { id: 'apps', label: 'Apps', icon: LayoutGrid },
  { id: 'settings', label: 'Settings', icon: Settings2 },
];

// Shards sit side by side in this order; switching slides toward the one picked.
export const ORDER = SHARDS.map((s) => s.id);
export const slide = { dir: 1 };

export const APPS = {
  ai: { title: 'Assistant', icon: Sparkles, desc: 'Ask anything; it remembers you', feature: 'assistant' },
  youtube: { title: 'YouTube', icon: TvMinimalPlay, desc: 'Watch, save and download', feature: 'youtube' },
  calculator: { title: 'Calculator', icon: Calculator, desc: 'Scientific, with a converter' },
  weather: { title: 'Weather', icon: CloudSun, desc: 'Forecasts anywhere' },
  code: { title: 'Code', icon: SquareTerminal, desc: 'Run Python, JavaScript, C and C++' },
  html: { title: 'HTML', icon: PanelsTopLeft, desc: 'Build pages with a live preview' },
};

// section: a part of the Shard to show (a Settings section, say).
export function go(shard, { app, section } = {}) {
  if (app !== undefined) ui.app = app;
  if (section !== undefined) ui.section = section;
  if (shard === ui.space) return;
  const a = ORDER.indexOf(ui.space);
  const b = ORDER.indexOf(shard);
  slide.dir = a < 0 || b < 0 ? 1 : b > a ? 1 : -1;
  ui.space = shard;
}
export const openApp = (id) => go('apps', { app: id });
export const openSettings = (section = '') => go('settings', { section });

// veil:// or shroud:// addresses typed in the address bar: shroud://chat, shroud://code, shroud://settings/profile …
export function goUrl(url) {
  const [name, ...rest] = url.replace(/^[a-z]+:\/\//, '').split('/');
  if (name === 'account') return openSettings(rest[0] || 'profile'), true;
  if (name === 'admin') return openSettings('admin-' + (rest[0] || 'overview')), true;
  if (SHARDS.some((s) => s.id === name)) return go(name, { section: rest.join('/') }), true;
  if (APPS[name]) return openApp(name), true;
  return false;
}
