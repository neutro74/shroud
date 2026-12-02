// Home: widget blocks on one board, iPhone-style. A block is small (2×2), medium (4×2) or large (4×4) in half-cells,
// and holds one widget or a stack of them (swipe through). Blocks are packed in order, each into the first place it
// fits, and the board sizes its cells so everything shows without scrolling.
import { settings } from './state.svelte.js';
import { Clock3, CloudSun, CalendarDays, Music2, NotebookPen, MessagesSquare, Sparkles, Gamepad2, Users, BatteryMedium, Timer, Image, Globe, LayoutGrid, Bell, TvMinimalPlay } from '@lucide/svelte';

// Size in cells (a small widget is one cell).
export const SPAN = { s: [1, 1], m: [2, 1], l: [2, 2] };
export const SIZE_NAME = { s: 'Small', m: 'Medium', l: 'Large' };

// name, icon, sizes it comes in, a line for the gallery, and whether it can show here (battery needs the API).
export const KINDS = {
  clock: { name: 'Clock', icon: Clock3, sizes: ['s', 'm', 'l'], about: 'The time, here and in other cities.' },
  weather: { name: 'Weather', icon: CloudSun, sizes: ['s', 'm', 'l'], about: 'Now, the next hours and the week.' },
  calendar: { name: 'Calendar', icon: CalendarDays, sizes: ['s', 'm', 'l'], about: 'Today, the month, and your alarms.' },
  music: { name: 'Music', icon: Music2, sizes: ['s', 'm', 'l'], about: 'What’s playing, with the controls.' },
  youtube: { name: 'Continue watching', icon: TvMinimalPlay, sizes: ['m', 'l'], about: 'Pick up where you left off.' },
  notes: { name: 'Notes', icon: NotebookPen, sizes: ['s', 'm', 'l'], about: 'Your newest notes.' },
  chat: { name: 'Chat', icon: MessagesSquare, sizes: ['s', 'm', 'l'], about: 'Unread messages and who’s around.' },
  assistant: { name: 'Assistant', icon: Sparkles, sizes: ['s', 'm', 'l'], about: 'Ask anything, or carry on a chat.' },
  games: { name: 'Games', icon: Gamepad2, sizes: ['s', 'm', 'l'], about: 'Jump back into what you played.' },
  friends: { name: 'Friends', icon: Users, sizes: ['s', 'm', 'l'], about: 'Who’s online.' },
  battery: { name: 'Battery', icon: BatteryMedium, sizes: ['s', 'm'], about: 'This device’s battery.', when: () => 'getBattery' in navigator },
  timer: { name: 'Timer', icon: Timer, sizes: ['s', 'm'], about: 'Start a timer in one tap.' },
  photo: { name: 'Photo', icon: Image, sizes: ['s', 'm', 'l'], about: 'A picture of yours.' },
  tabs: { name: 'Jump back in', icon: Globe, sizes: ['m', 'l'], about: 'Your open tabs and recent pages.' },
  shortcuts: { name: 'Shortcuts', icon: LayoutGrid, sizes: ['s', 'm', 'l'], about: 'The sites you visit most.' },
  inbox: { name: 'Notifications', icon: Bell, sizes: ['m', 'l'], about: 'The newest from the notification center.' },
};
export const available = (k) => KINDS[k] && (!KINDS[k].when || KINDS[k].when());

const uid = () => 'b' + Math.random().toString(36).slice(2, 9);
export const block = (size, ...kinds) => ({ id: uid(), size, stack: kinds, at: 0 });
const DEFAULT = () => [block('m', 'clock'), block('s', 'weather'), block('s', 'calendar'), block('m', 'music', 'youtube'), block('s', 'notes'), block('s', 'chat'), block('m', 'assistant'), block('m', 'games', 'tabs'), block('s', 'friends', 'inbox'), block('s', 'timer')];

// The board, made on first use (from the old widget list, if there was one).
export function board() {
  if (!settings.board) {
    const old = (settings.widgets ?? []).filter((w) => KINDS[w.type === 'focus' ? 'timer' : w.type]);
    settings.board = { blocks: old.length > 2 ? old.map((w) => block(w.size, w.type === 'focus' ? 'timer' : w.type)).map(fitSize) : DEFAULT() };
  }
  return settings.board;
}
// A block's size must suit everything in its stack.
export function fitSize(b) {
  const ok = (s) => b.stack.every((k) => KINDS[k]?.sizes.includes(s));
  if (!ok(b.size)) b.size = ['s', 'm', 'l'].find(ok) ?? 'm';
  return b;
}
export const sizesFor = (b) => ['s', 'm', 'l'].filter((s) => b.stack.every((k) => KINDS[k]?.sizes.includes(s)));

// Each block into the first place it fits, row by row. Returns positions and the rows used.
export function pack(blocks, cols) {
  const used = [];
  const free = (r, c, w, h) => {
    if (c + w > cols) return false;
    for (let y = r; y < r + h; y++) for (let x = c; x < c + w; x++) if (used[y]?.[x]) return false;
    return true;
  };
  const place = {};
  let rows = 0;
  for (const b of blocks) {
    const [w, h] = SPAN[b.size] ?? [1, 1];
    let done = false;
    for (let r = 0; !done; r++) {
      for (let c = 0; c <= cols - w; c++) {
        if (!free(r, c, w, h)) continue;
        for (let y = r; y < r + h; y++) {
          used[y] ??= [];
          for (let x = c; x < c + w; x++) used[y][x] = true;
        }
        place[b.id] = { r, c, w, h };
        rows = Math.max(rows, r + h);
        done = true;
        break;
      }
      if (r > 200) break;
    }
  }
  return { place, rows };
}
