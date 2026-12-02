// The widgets Home can show. sizes: which of 's' (1×1), 'm' (2×1) and 'l' (2×2) suit each one.
import { Clock3, CloudSun, MessagesSquare, Sparkles, Globe, CalendarDays, StickyNote, Timer, Image, LayoutGrid, Search } from '@lucide/svelte';
import ClockW from './Clock.svelte';
import WeatherW from './Weather.svelte';
import ChatW from './Chat.svelte';
import AssistantW from './Assistant.svelte';
import TabsW from './Tabs.svelte';
import CalendarW from './Calendar.svelte';
import NotesW from './Notes.svelte';
import FocusW from './Focus.svelte';
import PhotoW from './Photo.svelte';
import ShortcutsW from './Shortcuts.svelte';
import SearchW from './Search.svelte';

export const WIDGETS = {
  clock: { name: 'Clock', icon: Clock3, sizes: ['s', 'm', 'l'], comp: ClockW },
  search: { name: 'Search', icon: Search, sizes: ['m'], comp: SearchW, bare: true },
  weather: { name: 'Weather', icon: CloudSun, sizes: ['s', 'm', 'l'], comp: WeatherW },
  chat: { name: 'Chat', icon: MessagesSquare, sizes: ['s', 'm', 'l'], comp: ChatW },
  assistant: { name: 'Ask', icon: Sparkles, sizes: ['m'], comp: AssistantW },
  tabs: { name: 'Jump back in', icon: Globe, sizes: ['s', 'm', 'l'], comp: TabsW },
  shortcuts: { name: 'Shortcuts', icon: LayoutGrid, sizes: ['s', 'm', 'l'], comp: ShortcutsW },
  calendar: { name: 'Calendar', icon: CalendarDays, sizes: ['s', 'm'], comp: CalendarW },
  notes: { name: 'Note', icon: StickyNote, sizes: ['s', 'm', 'l'], comp: NotesW },
  focus: { name: 'Focus timer', icon: Timer, sizes: ['s', 'm'], comp: FocusW },
  photo: { name: 'Photo', icon: Image, sizes: ['s', 'm', 'l'], comp: PhotoW, bleed: true },
};
