<script>
  import { isInternal, pageOf } from './lib/pages.js';
  import { onMount, tick } from 'svelte';
  import { prepareMorph } from './lib/morph.js';
  import { settings, ui } from './lib/state.svelte.js';
  import { themeById, applyTheme, accentHex, onSystemChange } from './lib/themes.js';
  import { activeTab, restoreSession, sleepIdleTabs, closeMenus } from './lib/tabs.svelte.js';
  import { watchKeys } from './lib/keys.svelte.js';
  import { initCloak, isEmbedded } from './lib/cloak.svelte.js';
  import { prepare } from './lib/engines.js';
  import { HOME } from './lib/url.js';
  import Background from './components/Background.svelte';
  import Sidebar from './components/Sidebar.svelte';
  import MiniTabs from './components/MiniTabs.svelte';
  import TopBar from './components/TopBar.svelte';
  import Toolbar from './components/Toolbar.svelte';
  import BookmarksBar from './components/BookmarksBar.svelte';
  import Drawer from './components/Drawer.svelte';
  import Rail from './components/Rail.svelte';
  import Viewport from './components/Viewport.svelte';
  import Menu from './components/ui/Menu.svelte';
  import Toasts from './components/ui/Toasts.svelte';
  import CloakOverlay from './components/CloakOverlay.svelte';
  import Gate from './components/Gate.svelte';
  import Announcement from './components/Announcement.svelte';
  import ShardMenu from './components/ShardMenu.svelte';
  import ShardView from './components/ShardView.svelte';
  import { account, checkSession } from './lib/account.svelte.js';
  import { startLive } from './lib/chat.svelte.js';
  import { startNotes } from './lib/notes.svelte.js';
  import NotificationCenter from './components/NotificationCenter.svelte';
  import { watchUpdates } from './lib/updates.js';
  import { fade } from 'svelte/transition';

  let systemTick = $state(0);
  $effect(() => onSystemChange(() => systemTick++));
  $effect(() => {
    systemTick;
    applyTheme(themeById(settings.theme), accentHex(settings.accent));
  });

  $effect(() => {
    const root = document.documentElement;
    root.dataset.motion = settings.motion;
    root.dataset.font = settings.font;
    root.style.setProperty('--radius', settings.radius + 'px');
  });

  const onSite = $derived.by(() => {
    const t = activeTab();
    return !!t && !isInternal(t.url);
  });
  // Engines start once signed in: the session token is the relay key.
  const signedIn = $derived(account.status === 'in');
  let started = false;
  $effect(() => {
    if (signedIn && !started) {
      started = true;
      prepare().catch(() => {});
      startLive();
      startNotes();
    }
  });

  const sidebar = $derived(settings.layout === 'sidebar');
  const collapsed = $derived(sidebar && settings.sidebarCollapsed);
  const left = $derived(settings.sidebarSide === 'left');

  // Opening or closing the tab bar: measure both layouts before the switch, then glide each icon across.
  let fullLayer;
  let slimLayer;
  let wasCollapsed = null;
  $effect.pre(() => {
    const now = collapsed;
    if (wasCollapsed !== null && now !== wasCollapsed && fullLayer && slimLayer && settings.motion !== 'none') {
      const ms = settings.motion === 'reduced' ? 180 : 440;
      tick().then(now ? prepareMorph(fullLayer, slimLayer, ms) : prepareMorph(slimLayer, fullLayer, ms));
    }
    wasCollapsed = now;
  });

  function startResize(e) {
    e.preventDefault();
    const startX = e.clientX;
    const startW = settings.sidebarWidth;
    const dir = left ? 1 : -1;
    const move = (ev) => (settings.sidebarWidth = Math.max(200, Math.min(420, startW + (ev.clientX - startX) * dir)));
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      document.body.classList.remove('resizing');
    };
    document.body.classList.add('resizing');
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  }

  onMount(() => {
    restoreSession();
    watchKeys(window);
    initCloak();
    checkSession();
    watchUpdates();
    const t = setInterval(sleepIdleTabs, 60_000);
    if (isEmbedded()) document.documentElement.dataset.embedded = '';
    return () => clearInterval(t);
  });
</script>

<Background quiet={onSite && ui.space === 'browse'} />

{#if !signedIn}
  <Gate />
{:else}
<div class="desk" in:fade={{ duration: 420 }}>
  <div class="window" class:away={ui.space !== 'browse'} inert={ui.space !== 'browse'} role="application">
    {#if !sidebar}<TopBar />{/if}
    <Toolbar />
    {#if !sidebar}<BookmarksBar />{/if}

    <div class="body" class:right={!left} class:bare={!sidebar}>
      {#if sidebar}
        <div class="side-slot" class:shut={collapsed} style:--w="{settings.sidebarWidth}px">
          <div class="side-inner full" inert={collapsed} bind:this={fullLayer}><Sidebar /></div>
          <div class="side-inner slim" inert={!collapsed} bind:this={slimLayer}><MiniTabs /></div>
          {#if !collapsed}<div class="resize" onpointerdown={startResize} role="separator" aria-orientation="vertical"></div>{/if}
        </div>
      {/if}

      <main class="stage" class:site={onSite}>
        <Announcement />
        <Viewport />
      </main>

      <Drawer />
      <Rail />

    </div>
  </div>
  <ShardView />
</div>
<ShardMenu />
<NotificationCenter />
{/if}

<Menu />
<Toasts />
<CloakOverlay />

<svelte:window
  onpointerdown={(e) => !e.target.closest?.('.menu') && closeMenus()}
  oncontextmenu={(e) => !e.defaultPrevented && !e.target.closest?.('input, textarea, [contenteditable]') && e.preventDefault()}
/>

<style>
  .desk {
    position: relative;
    z-index: 1;
    height: 100%;
    display: flex;
    overflow: hidden;
  }
  .window {
    position: relative;
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    /* Coming back: rises into place once the Shard on top has faded (the same fade-through as the other Shards). */
    transition:
      opacity 380ms cubic-bezier(0.2, 0.8, 0.2, 1) 160ms,
      transform 520ms cubic-bezier(0.2, 0.8, 0.2, 1) 160ms,
      visibility 0s;
  }
  /* Another Shard is showing: the browser sinks back and fades, but keeps running. */
  .window.away {
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    transform: scale(0.982);
    transition:
      opacity 200ms cubic-bezier(0.4, 0, 1, 1),
      transform 240ms cubic-bezier(0.4, 0, 1, 1),
      visibility 0s 240ms;
  }
  /* Chrome sits above the page's frame colour (painted by the stage's shadow, see .stage). */
  .window > :global(.toolbar),
  .window > :global(.top),
  .window > :global(.bmbar),
  .side-slot {
    position: relative;
    z-index: 2;
  }
  /* Left to right: tabs, page, drawer, rail. A right-hand tab column sits between the drawer and the rail. */
  .body {
    position: relative;
    flex: 1;
    min-height: 0;
    display: flex;
    padding: 0 0 8px 0;
  }
  .body.bare,
  .body.right {
    padding-left: 8px;
  }
  .body.right .side-slot {
    order: 3;
  }
  .body.right :global(.rail) {
    order: 4;
  }
  /* Full tab column and the slim icon strip share the slot. Its width glides between them; the layer
     being shown appears at once with its icons flying in from the other layer (morph.js), and the layer
     being hidden fades. */
  .side-slot {
    display: flex;
    flex: none;
    width: var(--w);
    overflow: hidden;
    transition: width 440ms var(--glide);
  }
  .side-slot.shut {
    width: 56px;
  }
  .side-inner {
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    display: flex;
    transition: opacity 200ms var(--ease);
  }
  .side-inner.full {
    width: var(--w);
  }
  .side-inner :global(.sidebar) {
    width: 100%;
  }
  .side-inner.slim {
    right: 0;
    opacity: 0;
    pointer-events: none;
  }
  .side-slot.shut > .full {
    opacity: 0;
    pointer-events: none;
  }
  .side-slot.shut > .slim {
    opacity: 1;
    pointer-events: auto;
    transition: none;
  }
  .side-slot:not(.shut) > .full {
    transition: none;
  }
  :global(body.resizing) .side-slot {
    transition: none;
  }
  .resize {
    position: absolute;
    top: 0;
    bottom: 0;
    right: 0;
    width: 8px;
    cursor: col-resize;
    z-index: 5;
  }
  .right .resize {
    right: auto;
    left: 0;
  }
  .resize::after {
    content: '';
    position: absolute;
    top: 40%;
    bottom: 40%;
    left: 3px;
    width: 2px;
    border-radius: 2px;
    background: var(--text);
    opacity: 0;
    transition:
      opacity var(--t),
      top var(--t) var(--ease),
      bottom var(--t) var(--ease);
  }
  .resize:hover::after,
  :global(body.resizing) .resize::after {
    opacity: 0.35;
    top: 20%;
    bottom: 20%;
  }
  :global(body.resizing) {
    cursor: col-resize;
    user-select: none;
  }
  :global(body.resizing iframe) {
    pointer-events: none;
  }
  .stage {
    position: relative;
    flex: 1;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
    z-index: 1;
    border-radius: var(--radius);
    /* The huge shadow is the window's chrome colour everywhere except the page, so the start page
       shows the live background while toolbar and tabs sit on solid chrome. */
    box-shadow:
      0 0 0 1px var(--line),
      0 0 0 200vmax var(--chrome);
    transition: box-shadow var(--t-slow) var(--ease);
  }
  .stage.site {
    box-shadow:
      0 0 0 1px var(--line),
      0 4px 18px -6px rgba(0, 0, 0, 0.35),
      0 0 0 200vmax var(--chrome);
  }
</style>
