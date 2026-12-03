// Veil's Shards: Home, Browser, Chat, Games, Apps and Virtual Machines, switched from the menu that slides up from
// the bottom edge (ShardMenu.svelte). They are not tabs; the browser keeps running while another Shard shows.
import { House, Globe, MessagesSquare, Gamepad2, LayoutGrid, MonitorCog, Sparkles, TvMinimalPlay, Calculator, CloudSun, SquareTerminal, PanelsTopLeft, NotebookPen, AlarmClock, Languages, Music2, Brush } from '@lucide/svelte';
import DiscordGlyph from '../components/icons/DiscordGlyph.svelte';
import { ui } from './state.svelte.js';

export const SHARDS = [
  { id: 'home', label: 'Home', icon: House },
  { id: 'browse', label: 'Browser', icon: Globe },
  { id: 'chat', label: 'Chat', icon: MessagesSquare, feature: 'chat' },
  { id: 'games', label: 'Games', icon: Gamepad2, feature: 'games' },
  { id: 'apps', label: 'Apps', icon: LayoutGrid },
  { id: 'vms', label: 'Virtual Machines', icon: MonitorCog },
];
// Settings is a Shard too, opened from the menu's gear, your picture, Ctrl+, or veil://settings rather than the grid.
const ROUTABLE = [...SHARDS.map((s) => s.id), 'settings'];

export const ORDER = SHARDS.map((s) => s.id);

export const APPS = {
  ai: { title: 'Assistant', icon: Sparkles, desc: 'Ask anything; it remembers you', feature: 'assistant' },
  youtube: { title: 'YouTube', icon: TvMinimalPlay, desc: 'Watch, save and download', feature: 'youtube' },
  music: { title: 'Music', icon: Music2, desc: 'Any song, album or artist, with lyrics and radio', feature: 'youtube' },
  draw: { title: 'Draw', icon: Brush, desc: 'A whiteboard for sketches, diagrams and notes' },
  notes: { title: 'Notes', icon: NotebookPen, desc: 'Write things down; it keeps them for you' },
  clock: { title: 'Clock', icon: AlarmClock, desc: 'World clocks, alarms, timers and a stopwatch' },
  translate: { title: 'Translate', icon: Languages, desc: 'Between more than 30 languages' },
  calculator: { title: 'Calculator', icon: Calculator, desc: 'Scientific, with a converter' },
  weather: { title: 'Weather', icon: CloudSun, desc: 'Forecasts anywhere' },
  code: { title: 'Code', icon: SquareTerminal, desc: 'Run Python, JavaScript, C and C++' },
  html: { title: 'HTML', icon: PanelsTopLeft, desc: 'Build pages with a live preview' },
  discord: { title: 'Discord', icon: DiscordGlyph, desc: 'Your servers, friends and calls, through Veil' },
};

// section: a part of the Shard to show (a Settings section, say).
export function go(shard, { app, section } = {}) {
  if (app !== undefined) ui.app = app;
  if (section !== undefined) ui.section = section;
  if (shard !== ui.space) ui.space = shard;
}
export const openApp = (id) => go('apps', { app: id });
export const openSettings = (section = '') => go('settings', { section });

// veil:// or shroud:// addresses typed in the address bar: shroud://chat, shroud://code, shroud://settings/profile …
export function goUrl(url) {
  const [name, ...rest] = url.replace(/^[a-z]+:\/\//, '').split('/');
  if (name === 'account') return openSettings(rest[0] || 'profile'), true;
  if (name === 'admin') return openSettings('admin-' + (rest[0] || 'overview')), true;
  if (ROUTABLE.includes(name)) return go(name, { section: rest.join('/') }), true;
  if (APPS[name]) return openApp(name), true;
  return false;
}
