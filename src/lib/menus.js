// Right-click menus for every part of the interface.
import { isInternal } from './pages.js';
import { session, library, history, settings, ui, toast } from './state.svelte.js';
import {
  closeTab, closeOthers, closeTabsBelow, closeAll, duplicate, pinFromTab, unpin, createGroup, ungroup, closeGroup,
  toggleBookmark, isBookmarked, activate, activeTab, newTab, navigate, openPin, reopenClosed, closedCount,
  moveToEdge, sortBySite, newGroupWithTab, moveGroup, setGroupsCollapsed, bookmarkGroup, GROUP_COLORS, GROUP_COLOR_NAMES,
} from './tabs.svelte.js';
import { frameAction } from './frames.js';
import { HOME, hostOf, searchEngines, engineIcon } from './url.js';
import { openMenu } from './menu.js';
import { toggleDrawer, openSettings } from './rail.js';
import { openOmnibox } from './keys.svelte.js';
import { toggleCloak, PRESETS, presetIcon, panic, launchBlank } from './cloak.svelte.js';
import { ENGINES, switchEngine } from './engines.js';
import { reset as resetChat } from './ai.svelte.js';
import { SCENE_NAMES } from './backgrounds/index.js';
import {
  RotateCw, Copy, Pin, PinOff, FolderPlus, Folder, Bookmark, BookmarkMinus, X, Link, ListX, Ungroup, Pencil, Plus, Code,
  ArrowUpToLine, ArrowDownToLine, ArrowUp, ArrowDown, ChevronsDownUp, ChevronsUpDown, ArrowDownAZ, Undo2, ExternalLink,
  ArrowLeft, ArrowRight, Image, Search, ClipboardPaste, PanelLeft, PanelTop, Settings, Trash2, Clock, Ghost, Siren,
  SquareDashed, Zap, Palette, Eye, EyeOff, Clipboard, Type, Globe, Wallpaper,
  Sparkles,
  SquarePen,
} from '@lucide/svelte';

const copy = (text, what = 'Link') => navigator.clipboard.writeText(text).then(() => toast(`${what} copied`, { icon: 'link' }));
const isSite = (url) => url && !isInternal(url);

function groupItems(tab) {
  const others = session.groups.filter((g) => g.id !== tab.groupId);
  return [
    { label: 'New group', icon: FolderPlus, action: () => createGroup('New group', [tab.id]) },
    others.length && { sep: true },
    ...others.map((g) => ({ label: g.name, dot: g.color, action: () => (tab.groupId = g.id) })),
    tab.groupId && { sep: true },
    tab.groupId && { label: 'Remove from group', icon: Ungroup, action: () => (tab.groupId = null) },
  ];
}

export function tabMenu(e, tab) {
  const site = isSite(tab.url);
  openMenu(e, [
    { label: 'New tab below', icon: Plus, action: () => (activate(tab.id), newTab(HOME, { groupId: tab.groupId })) },
    site && { label: 'Reload', icon: RotateCw, hint: 'Alt+R', action: () => (activate(tab.id), frameAction('reload', tab.id)) },
    { label: 'Duplicate', icon: Copy, action: () => duplicate(tab.id) },
    { sep: true },
    !tab.pinId && { label: tab.groupId ? 'Move to group' : 'Add to group', icon: Folder, items: groupItems(tab) },
    site && (tab.pinId ? { label: 'Unpin', icon: PinOff, action: () => unpin(tab.pinId) } : { label: 'Pin', icon: Pin, action: () => pinFromTab(tab.id) }),
    site && { label: isBookmarked(tab.url) ? 'Remove bookmark' : 'Bookmark', icon: isBookmarked(tab.url) ? BookmarkMinus : Bookmark, hint: 'Alt+B', action: () => toggleBookmark(tab) },
    !tab.pinId && {
      label: 'Move',
      icon: ArrowUp,
      items: [
        { label: 'To the top', icon: ArrowUpToLine, action: () => moveToEdge(tab.id, false) },
        { label: 'To the bottom', icon: ArrowDownToLine, action: () => moveToEdge(tab.id, true) },
      ],
    },
    { sep: true },
    site && {
      label: 'Copy',
      icon: Clipboard,
      items: [
        { label: 'Link', icon: Link, action: () => copy(tab.url) },
        { label: 'Title', icon: Type, action: () => copy(tab.title || tab.url, 'Title') },
        { label: 'Title and link', icon: Copy, action: () => copy(`${tab.title}\n${tab.url}`, 'Title and link') },
      ],
    },
    site && { label: 'Inspect', icon: Code, hint: 'Alt+I', action: () => (activate(tab.id), (ui.drawer = 'devtools')) },
    { sep: true },
    { label: 'Close tabs below', icon: ArrowDownToLine, action: () => closeTabsBelow(tab.id) },
    { label: 'Close other tabs', icon: ListX, action: () => closeOthers(tab.id) },
    { label: 'Close', icon: X, hint: 'Alt+W', danger: true, action: () => closeTab(tab.id) },
  ]);
}

export function groupMenu(e, group, rename) {
  const i = session.groups.indexOf(group);
  const count = session.tabs.filter((t) => t.groupId === group.id).length;
  openMenu(e, [
    { label: 'New tab in group', icon: Plus, action: () => ((group.collapsed = false), newTab(HOME, { groupId: group.id })) },
    { label: 'Rename', icon: Pencil, action: rename },
    { label: 'Color', icon: Palette, items: GROUP_COLORS.map((c) => ({ label: GROUP_COLOR_NAMES[c], dot: c, checked: group.color === c, action: () => (group.color = c) })) },
    { label: group.collapsed ? 'Expand' : 'Collapse', icon: group.collapsed ? ChevronsUpDown : ChevronsDownUp, action: () => (group.collapsed = !group.collapsed) },
    { sep: true },
    {
      label: 'Move group',
      icon: ArrowUp,
      items: [
        { label: 'Up', icon: ArrowUp, disabled: i <= 0, action: () => moveGroup(group.id, -1) },
        { label: 'Down', icon: ArrowDown, disabled: i >= session.groups.length - 1, action: () => moveGroup(group.id, 1) },
      ],
    },
    count && { label: 'Bookmark all tabs', icon: Bookmark, action: () => bookmarkGroup(group.id) },
    { sep: true },
    { label: 'Ungroup', icon: Ungroup, action: () => ungroup(group.id) },
    { label: `Close group${count ? ` (${count})` : ''}`, icon: X, danger: true, action: () => closeGroup(group.id) },
  ]);
}

export function pinMenu(e, pin, edit) {
  const open = session.tabs.find((t) => t.pinId === pin.id);
  const i = library.pins.indexOf(pin);
  const move = (d) => {
    const [p] = library.pins.splice(i, 1);
    library.pins.splice(i + d, 0, p);
  };
  openMenu(e, [
    { label: open ? 'Go to tab' : 'Open', icon: ExternalLink, action: () => openPin(pin) },
    { label: 'Open in new tab', icon: Plus, action: () => newTab(pin.url) },
    open && { label: 'Reload', icon: RotateCw, action: () => (activate(open.id), frameAction('reload', open.id)) },
    { sep: true },
    { label: 'Edit', icon: Pencil, action: edit },
    { label: 'Copy link', icon: Link, action: () => copy(pin.url) },
    {
      label: 'Move',
      icon: ArrowLeft,
      items: [
        { label: 'Earlier', icon: ArrowUp, disabled: i <= 0, action: () => move(-1) },
        { label: 'Later', icon: ArrowDown, disabled: i >= library.pins.length - 1, action: () => move(1) },
      ],
    },
    { sep: true },
    open && { label: 'Close tab', icon: X, action: () => closeTab(open.id) },
    { label: 'Unpin', icon: PinOff, danger: true, action: () => unpin(pin.id) },
  ]);
}

// Empty space in the tab column or strip.
export function tabsAreaMenu(e) {
  const anyGroups = session.groups.length > 0;
  openMenu(e, [
    { label: 'New tab', icon: Plus, hint: 'Alt+T', action: () => newTab() },
    { label: 'New tab group', icon: FolderPlus, action: () => newGroupWithTab() },
    { label: 'Reopen closed tab', icon: Undo2, hint: 'Alt+Shift+T', disabled: !closedCount(), action: reopenClosed },
    { sep: true },
    anyGroups && { label: 'Collapse all groups', icon: ChevronsDownUp, action: () => setGroupsCollapsed(true) },
    anyGroups && { label: 'Expand all groups', icon: ChevronsUpDown, action: () => setGroupsCollapsed(false) },
    { label: 'Sort tabs by site', icon: ArrowDownAZ, action: sortBySite },
    { sep: true },
    settings.layout === 'sidebar' && { label: settings.sidebarCollapsed ? 'Expand tab bar' : 'Collapse tab bar', icon: PanelLeft, hint: 'Alt+S', action: () => (settings.sidebarCollapsed = !settings.sidebarCollapsed) },
    { label: settings.layout === 'sidebar' ? 'Tabs on top' : 'Tabs on the side', icon: settings.layout === 'sidebar' ? PanelTop : PanelLeft, action: () => (settings.layout = settings.layout === 'sidebar' ? 'top' : 'sidebar') },
    { sep: true },
    { label: 'Close all tabs', icon: X, danger: true, action: closeAll },
  ]);
}

export function addressMenu(e) {
  const tab = activeTab();
  const site = tab && isSite(tab.url);
  openMenu(e, [
    { label: 'Edit address', icon: Pencil, hint: 'Ctrl+K', action: () => openOmnibox() },
    {
      label: 'Paste and go',
      icon: ClipboardPaste,
      action: async () => {
        try {
          const text = (await navigator.clipboard.readText()).trim();
          if (text && tab) navigate(tab.id, text);
        } catch {
          toast('The browser blocked reading the clipboard', { icon: 'alert' });
        }
      },
    },
    site && { label: 'Copy link', icon: Link, action: () => copy(tab.url) },
    site && { label: 'Copy title', icon: Type, action: () => copy(tab.title || tab.url, 'Title') },
    { sep: true },
    site && { label: isBookmarked(tab.url) ? 'Remove bookmark' : 'Bookmark', icon: isBookmarked(tab.url) ? BookmarkMinus : Bookmark, action: () => toggleBookmark(tab) },
    site && { label: 'Pin', icon: Pin, disabled: !!tab.pinId, action: () => pinFromTab(tab.id) },
    site && { label: 'Inspect', icon: Code, action: () => (ui.drawer = 'devtools') },
  ]);
}

export function toolbarMenu(e) {
  openMenu(e, [
    settings.layout === 'sidebar' && { label: settings.sidebarCollapsed ? 'Expand tab bar' : 'Collapse tab bar', icon: PanelLeft, hint: 'Alt+S', action: () => (settings.sidebarCollapsed = !settings.sidebarCollapsed) },
    { label: settings.layout === 'sidebar' ? 'Tabs on top' : 'Tabs on the side', icon: settings.layout === 'sidebar' ? PanelTop : PanelLeft, action: () => (settings.layout = settings.layout === 'sidebar' ? 'top' : 'sidebar') },
    { label: 'Engine', icon: Zap, items: Object.values(ENGINES).map((en) => ({ label: en.name, checked: settings.engine === en.id, action: () => switchEngine(en.id) })) },
    { sep: true },
    { label: 'Settings', icon: Settings, hint: 'Alt+,', action: () => openSettings() },
  ]);
}

export function railMenu(e, kind) {
  const common = { label: 'Settings', icon: Settings, action: () => openSettings() };
  const menus = {
    bookmarks: [
      { label: ui.drawer === 'bookmarks' ? 'Close bookmarks' : 'Open bookmarks', icon: Bookmark, action: () => toggleDrawer('bookmarks') },
      { label: 'Open all in new tabs', icon: ExternalLink, disabled: !library.bookmarks.length, action: () => library.bookmarks.slice(0, 20).forEach((b) => newTab(b.url, { background: true })) },
      { label: settings.bookmarksBar ? 'Hide bookmarks bar' : 'Show bookmarks bar', icon: settings.bookmarksBar ? EyeOff : Eye, action: () => (settings.bookmarksBar = !settings.bookmarksBar) },
    ],
    history: [
      { label: ui.drawer === 'history' ? 'Close history' : 'Open history', icon: Clock, hint: 'Alt+H', action: () => toggleDrawer('history') },
      { label: 'Reopen closed tab', icon: Undo2, disabled: !closedCount(), action: reopenClosed },
      { sep: true },
      { label: 'Clear history', icon: Trash2, danger: true, disabled: !history.items.length, action: () => ((history.items = []), toast('History cleared', { icon: 'trash' })) },
    ],
    assistant: [
      { label: ui.drawer === 'assistant' ? 'Close assistant' : 'Open assistant', icon: Sparkles, hint: 'Alt+A', action: () => toggleDrawer('assistant') },
      { label: 'New chat', icon: SquarePen, action: () => (resetChat(), (ui.drawer = 'assistant')) },
      { sep: true },
      { label: 'Assistant settings', icon: Settings, action: () => openSettings('assistant') },
    ],
    devtools: [
      { label: ui.drawer === 'devtools' ? 'Close DevTools' : 'Open DevTools', icon: Code, hint: 'Alt+I', action: () => toggleDrawer('devtools') },
      { label: 'Reset width', icon: ArrowLeft, action: () => (settings.devtoolsWidth = 560) },
    ],
    cloak: [
      { label: settings.cloak.enabled ? 'Turn cloak off' : 'Turn cloak on', icon: Ghost, hint: 'Alt+C', action: toggleCloak },
      {
        label: 'Disguise as',
        icon: Globe,
        items: PRESETS.map((p) => ({ label: p.name, image: presetIcon(p.id), checked: settings.cloak.preset === p.id && !settings.cloak.title, action: () => Object.assign(settings.cloak, { preset: p.id, title: '', icon: '', panicUrl: p.url, enabled: true }) })),
      },
      { label: 'Open in about:blank', icon: SquareDashed, action: launchBlank },
      { label: 'Panic now', icon: Siren, danger: true, action: panic },
      { sep: true },
      { label: 'Cloak settings', icon: Settings, action: () => openSettings('cloak') },
    ],
    settings: [
      { label: 'Appearance', icon: Palette, action: () => openSettings('appearance') },
      { label: 'Background', icon: Wallpaper, action: () => openSettings('background') },
      { label: 'Start page', icon: Clock, action: () => openSettings('start') },
      { label: 'Engine', icon: Zap, action: () => openSettings('engine') },
      { label: 'Cloaking', icon: Ghost, action: () => openSettings('cloak') },
    ],
  };
  openMenu(e, menus[kind] ?? [common]);
}

export function homeMenu(e) {
  const bg = settings.background;
  openMenu(e, [
    { label: 'Background', icon: Wallpaper, items: [...Object.entries(SCENE_NAMES), ['solid', 'Gradient']].map(([k, l]) => ({ label: l, checked: bg.kind === k, action: () => (bg.kind = k) })).concat([{ sep: true }, { label: 'Your own…', icon: Image, action: () => openSettings('background') }]) },
    { label: 'Search with', icon: Search, items: Object.entries(searchEngines).map(([id, en]) => ({ label: en.name, image: engineIcon(id), checked: settings.search.engine === id, action: () => (settings.search.engine = id) })) },
    { sep: true },
    { label: 'Clock', checked: settings.home.clock, action: () => (settings.home.clock = !settings.home.clock) },
    { label: 'Seconds', checked: settings.home.seconds, action: () => (settings.home.seconds = !settings.home.seconds) },
    { label: '24-hour time', checked: settings.home.h24, action: () => (settings.home.h24 = !settings.home.h24) },
    { label: 'Greeting', checked: settings.home.greeting, action: () => (settings.home.greeting = !settings.home.greeting) },
    { label: 'Shortcuts', checked: settings.home.shortcuts, action: () => (settings.home.shortcuts = !settings.home.shortcuts) },
    { sep: true },
    { label: 'Start page settings', icon: Settings, action: () => openSettings('start') },
  ]);
}

export function shortcutMenu(e, item, { isPin, edit }) {
  openMenu(e, [
    { label: 'Open', icon: ExternalLink, action: () => (isPin ? openPin(item) : navigate(activeTab().id, item.url)) },
    { label: 'Open in new tab', icon: Plus, action: () => newTab(item.url) },
    { label: 'Open in background', icon: Plus, action: () => newTab(item.url, { background: true }) },
    { sep: true },
    { label: 'Edit', icon: Pencil, action: edit },
    { label: 'Copy link', icon: Link, action: () => copy(item.url) },
    { sep: true },
    { label: 'Remove', icon: Trash2, danger: true, action: () => (isPin ? unpin(item.id) : (library.bookmarks = library.bookmarks.filter((b) => b !== item))) },
  ]);
}

export function historyMenu(e, h) {
  const site = hostOf(h.url);
  openMenu(e, [
    { label: 'Open', icon: ExternalLink, action: () => navigate(activeTab().id, h.url) },
    { label: 'Open in new tab', icon: Plus, action: () => newTab(h.url) },
    { label: 'Copy link', icon: Link, action: () => copy(h.url) },
    !isBookmarked(h.url) && { label: 'Bookmark', icon: Bookmark, action: () => library.bookmarks.unshift({ id: Math.random().toString(36).slice(2), url: h.url, title: h.title || h.url, folder: null, t: Date.now() }) },
    { sep: true },
    { label: 'Remove from history', icon: Trash2, action: () => (history.items = history.items.filter((x) => x !== h)) },
    site && { label: `Remove everything from ${site}`, icon: Trash2, danger: true, action: () => (history.items = history.items.filter((x) => hostOf(x.url) !== site)) },
  ]);
}

// Inside a proxied page: link, image and selection aware, like a browser's own menu.
export function pageMenu(e, { tabId, link, image, selection, x, y }) {
  const open = (url, bg) => newTab(url, { background: bg });
  openMenu({ clientX: x, clientY: y, preventDefault() {}, stopPropagation() {} }, [
    ...(link
      ? [
          { label: 'Open link in new tab', icon: ExternalLink, action: () => open(link, false) },
          { label: 'Open link in background', icon: Plus, action: () => open(link, true) },
          { label: 'Copy link address', icon: Link, action: () => copy(link) },
          { sep: true },
        ]
      : []),
    ...(image
      ? [
          { label: 'Open image in new tab', icon: Image, action: () => open(image, false) },
          { label: 'Copy image address', icon: Link, action: () => copy(image, 'Image address') },
          { sep: true },
        ]
      : []),
    ...(selection
      ? [
          { label: 'Copy', icon: Copy, action: () => copy(selection, 'Text') },
          { label: `Search for “${selection.length > 24 ? selection.slice(0, 24) + '…' : selection}”`, icon: Search, action: () => open(selection, false) },
          { sep: true },
        ]
      : []),
    { label: 'Back', icon: ArrowLeft, action: () => frameAction('back', tabId) },
    { label: 'Forward', icon: ArrowRight, action: () => frameAction('forward', tabId) },
    { label: 'Reload', icon: RotateCw, hint: 'Alt+R', action: () => frameAction('reload', tabId) },
    { sep: true },
    { label: 'Copy page link', icon: Link, action: () => copy(session.tabs.find((t) => t.id === tabId)?.url ?? '') },
    { label: 'Bookmark page', icon: Bookmark, action: () => toggleBookmark(session.tabs.find((t) => t.id === tabId)) },
    { label: 'Inspect', icon: Code, hint: 'Alt+I', action: () => (ui.drawer = 'devtools') },
  ]);
}
