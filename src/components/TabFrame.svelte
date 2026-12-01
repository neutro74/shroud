<script>
  import { onMount, untrack } from 'svelte';
  import { attach } from '../lib/engines.js';
  import { liveOf, reportPage, closeMenus, newTab } from '../lib/tabs.svelte.js';
  import { frames } from '../lib/frames.js';
  import { watchKeys } from '../lib/keys.svelte.js';
  import { watchWindow } from '../lib/cloak.svelte.js';
  import { pageMenu } from '../lib/menus.js';

  let { tab, engine, active } = $props();

  let iframe = $state();
  let handle = null;
  const l = liveOf(tab.id);
  // The frame stays hidden until the page has drawn something, so a load never flashes a blank white frame.
  let goneAt = 0;

  // Neutral scrollbars for pages that do not style their own, readable on light and dark pages alike.
  const PAGE_CSS = `::-webkit-scrollbar{width:10px;height:10px}::-webkit-scrollbar-track,::-webkit-scrollbar-corner{background:transparent}::-webkit-scrollbar-button{display:none}::-webkit-scrollbar-thumb{border:2px solid transparent;border-radius:10px;background:rgba(128,128,128,.5) padding-box}::-webkit-scrollbar-thumb:hover{background-color:rgba(128,128,128,.75)}`;
  function styleScrollbars(doc) {
    try {
      const st = doc.createElement('style');
      st.textContent = PAGE_CSS;
      (doc.head || doc.documentElement).append(st);
    } catch {}
  }

  function checkPainted() {
    if (l.painted) return;
    try {
      const doc = iframe.contentDocument;
      const href = iframe.contentWindow.location.href;
      if (!doc || !href || href === 'about:blank') return;
      const ready = doc.readyState !== 'loading';
      // Heavy pages can hold DOMContentLoaded back while their content is already on screen.
      const content = doc.body?.childElementCount > 0 && performance.now() - goneAt > 2500;
      if (ready || content) l.painted = true;
    } catch {}
  }

  function hookWindow() {
    let win;
    try {
      win = iframe.contentWindow;
      if (!win || win.__shroudHooked) return;
      win.__shroudHooked = true;
    } catch {
      return;
    }
    styleScrollbars(win.document);
    win.addEventListener('DOMContentLoaded', checkPainted);
    watchKeys(win);
    watchWindow(win, iframe);
    win.addEventListener('pointerdown', closeMenus, true);
    win.addEventListener('keydown', (e) => e.key === 'Escape' && closeMenus(), true);
    win.document.addEventListener('click', onLinkClick, true);
    win.document.addEventListener('contextmenu', onContext, true);
    win.document.addEventListener('auxclick', onLinkClick, true);
    win.addEventListener('beforeunload', () => {
      l.loading = true;
    });
  }

  // Links meant for a new window (target=_blank, Ctrl or middle click) open as Shroud tabs instead.
  function onLinkClick(e) {
    if (e.defaultPrevented || (e.type === 'auxclick' && e.button !== 1)) return;
    const a = e.target?.closest?.('a[href]');
    if (!a) return;
    const target = (a.getAttribute('target') || '').toLowerCase();
    const modified = e.button === 1 || e.ctrlKey || e.metaKey;
    if (!modified && target !== '_blank') return;
    let url = null;
    try {
      url = handle?.decode(a.href) ?? a.href;
    } catch {
      url = a.href;
    }
    if (!/^https?:/i.test(url)) return;
    e.preventDefault();
    e.stopPropagation();
    newTab(url, { background: modified, groupId: tab.groupId });
  }

  // Shroud's own page menu, so link actions open Shroud tabs; Shift+right-click keeps the browser's menu.
  function onContext(e) {
    if (e.shiftKey || e.defaultPrevented) return;
    const t = e.target;
    const decode = (u) => {
      if (!u) return null;
      try {
        return handle?.decode(u) ?? u;
      } catch {
        return u;
      }
    };
    const a = t?.closest?.('a[href]');
    const img = t?.closest?.('img');
    let selection = '';
    try {
      selection = iframe.contentWindow.getSelection()?.toString().trim() ?? '';
    } catch {}
    const link = a ? decode(a.href) : null;
    const image = img ? decode(img.currentSrc || img.src) : null;
    const r = iframe.getBoundingClientRect();
    e.preventDefault();
    e.stopPropagation();
    pageMenu(null, {
      tabId: tab.id,
      link: link && /^https?:/i.test(link) ? link : null,
      image: image && /^https?:/i.test(image) ? image : null,
      selection: selection.slice(0, 500),
      x: r.left + e.clientX,
      y: r.top + e.clientY,
    });
  }

  function poll() {
    if (!handle || !iframe) return;
    let href, title;
    try {
      href = iframe.contentWindow.location.href;
      title = iframe.contentDocument?.title;
    } catch {
      // Only something outside Shroud (a network filter's block page) can put this frame on another origin.
      if (!l.blocked) {
        l.blocked = true;
        l.loading = false;
        l.error = 'blocked';
      }
      return;
    }
    l.blocked = false;
    if (!href || href === 'about:blank') return;
    hookWindow();
    let url = null;
    try {
      url = handle.decode(href);
    } catch {}
    if (url) reportPage(tab.id, { url, title: title?.trim() || undefined });
    checkPainted();
    try {
      const ready = iframe.contentDocument?.readyState;
      if (ready === 'interactive' || ready === 'complete') l.loading = ready !== 'complete' && l.loading;
    } catch {}
  }

  function onLoad() {
    l.loading = false;
    l.progress = 1;
    poll();
    try {
      if (!l.painted && iframe && iframe.contentWindow.location.href !== 'about:blank') l.painted = true;
    } catch {}
  }

  // One handle per frame even if navigations arrive while the engine is still starting; only the latest one runs.
  let attaching = null;
  let goSeq = 0;
  async function go(url) {
    const mine = ++goSeq;
    l.loading = true;
    l.painted = false;
    goneAt = performance.now();
    l.error = null;
    try {
      attaching ??= attach(iframe, engine).then((h) => (handle = h));
      await attaching;
      if (mine !== goSeq) return;
      handle.go(url);
    } catch (e) {
      console.error(e);
      attaching = null;
      l.loading = false;
      l.error = e.message || String(e);
    }
  }

  onMount(() => {
    l.engine = engine;
    frames.set(tab.id, {
      iframe,
      reload: () => {
        l.loading = true;
        try {
          iframe.contentWindow.location.reload();
        } catch {
          go(tab.url);
        }
      },
    });
    go(tab.url);
    let timer;
    const tick = () => {
      poll();
      timer = setTimeout(tick, !l.painted ? 120 : active ? 400 : 1500);
    };
    tick();
    return () => {
      clearTimeout(timer);
      if (frames.get(tab.id)?.iframe === iframe) frames.delete(tab.id);
    };
  });

  // Navigations started from Shroud (address bar, links in the UI) bump `nav`.
  let seen = l.nav;
  $effect(() => {
    const n = l.nav;
    if (n === seen) return;
    seen = n;
    untrack(() => go(tab.url));
  });
</script>

<iframe
  bind:this={iframe}
  class:active
  class:waiting={!l.painted}
  title={tab.title || 'Tab'}
  onload={onLoad}
  allow="fullscreen; clipboard-read; clipboard-write; autoplay; encrypted-media; picture-in-picture; camera; microphone; display-capture; geolocation; gamepad; web-share"
  allowfullscreen
  referrerpolicy="no-referrer"
></iframe>

<style>
  iframe {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    border: 0;
    background: #fff;
    visibility: hidden;
    opacity: 0;
    transform: scale(0.992);
    transition:
      opacity var(--t) var(--ease),
      transform var(--t) var(--ease),
      visibility 0s linear var(--t);
  }
  iframe.active {
    visibility: visible;
    opacity: 1;
    transform: none;
    transition:
      opacity var(--t) var(--ease),
      transform var(--t) var(--ease),
      visibility 0s;
  }
  /* Still loading: kept rendering underneath the loading screen, out of sight. */
  iframe.active.waiting {
    opacity: 0;
    transform: scale(0.992);
    pointer-events: none;
  }
</style>
