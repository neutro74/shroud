<script>
  import { flip } from 'svelte/animate';
  import { scale, slide } from 'svelte/transition';
  import { tip } from '../lib/tooltip.js';
  import { session, library, live, settings } from '../lib/state.svelte.js';
  import { activate, closeTab, newTab, openPin } from '../lib/tabs.svelte.js';
  import { tabMenu, groupMenu, pinMenu, tabsAreaMenu } from '../lib/menus.js';
  import { HOME, hostOf } from '../lib/url.js';
  import { isInternal, pageOf } from '../lib/pages.js';
  import Favicon from './ui/Favicon.svelte';
  import { Plus, Sparkle } from '@lucide/svelte';

  // The tab bar when collapsed: one icon per pin and tab, with groups as coloured markers.
  const side = $derived(settings.sidebarSide === 'left' ? 'right' : 'left');
  const loose = $derived(session.tabs.filter((t) => !t.pinId && !t.groupId));
  const groups = $derived(session.groups.map((g) => ({ g, tabs: session.tabs.filter((t) => t.groupId === g.id && !t.pinId) })));
  const pinTab = (pin) => session.tabs.find((t) => t.pinId === pin.id);
  const title = (t) => t.title || (t.url === HOME ? 'Home' : hostOf(t.url));

  function aux(e, t) {
    if (e.button === 1) {
      e.preventDefault();
      closeTab(t.id);
    }
  }
</script>

{#snippet tabIcon(t)}
  <button
    class="mt"
    data-morph="tab:{t.id}"
    class:active={session.activeId === t.id}
    onclick={() => activate(t.id)}
    onauxclick={(e) => aux(e, t)}
    onmousedown={(e) => e.button === 1 && e.preventDefault()}
    oncontextmenu={(e) => tabMenu(e, t)}
    use:tip={{ label: title(t), side, delay: 250 }}
    in:scale={{ start: 0.6, duration: 240 }}
  >
    <span class="ic" data-icon>
      {#if live[t.id]?.loading}
        <span class="spin"></span>
      {:else if isInternal(t.url)}
        {@const P = pageOf(t.url).icon}
        <P size={14} strokeWidth={1.8} />
      {:else}
        <Favicon url={t.url} size={16} />
      {/if}
    </span>
  </button>
{/snippet}

<div class="mini" oncontextmenu={(e) => e.target === e.currentTarget && tabsAreaMenu(e)} role="list">
  {#each library.pins as pin (pin.id)}
    {@const t = pinTab(pin)}
    <button
      class="mt pin"
      data-morph="pin:{pin.id}"
      class:open={!!t}
      class:active={t && session.activeId === t.id}
      onclick={() => openPin(pin)}
      oncontextmenu={(e) => pinMenu(e, pin, () => {})}
      use:tip={{ label: pin.title || pin.url, side, delay: 250 }}
      animate:flip={{ duration: 240 }}
    >
      <span class="ic" data-icon><Favicon url={pin.url} size={18} /></span>
    </button>
  {/each}
  {#if library.pins.length}<span class="div" data-fade></span>{/if}
  <button class="mt add" data-morph="new" onclick={() => newTab()} use:tip={{ label: 'New tab', keys: 'Alt+T', side, delay: 250 }}>
    <span class="ic" data-icon><Plus size={15} strokeWidth={2} /></span>
  </button>

  {#each groups as { g, tabs } (g.id)}
    <div class="grp" style:--gc={g.color} animate:flip={{ duration: 240 }}>
      <button
        class="gmark"
        data-morph="group:{g.id}"
        data-morph-mode="scale"
        class:shut={g.collapsed}
        onclick={() => (g.collapsed = !g.collapsed)}
        oncontextmenu={(e) => groupMenu(e, g, () => {})}
        use:tip={{ label: `${g.name} · ${tabs.length} tab${tabs.length === 1 ? '' : 's'}`, side, delay: 250 }}
        aria-label={g.name}
      ></button>
      {#if !g.collapsed}
        <div class="gtabs" transition:slide={{ duration: 220 }}>
          {#each tabs as t (t.id)}
            <div animate:flip={{ duration: 220 }}>{@render tabIcon(t)}</div>
          {/each}
        </div>
      {/if}
    </div>
  {/each}

  {#each loose as t (t.id)}
    <div animate:flip={{ duration: 220 }}>{@render tabIcon(t)}</div>
  {/each}

</div>

<style>
  /* Left-aligned rather than centred, so an icon's box can grow or shrink from its left edge while the
     tab bar opens and closes (see morph.js) and the icon stays put. */
  .mini {
    height: 100%;
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
    padding: 4px 0 12px 9px;
    overflow-y: auto;
    overflow-x: hidden;
    scrollbar-width: none;
  }
  .mini::-webkit-scrollbar {
    display: none;
  }
  .mt {
    position: relative;
    width: 38px;
    height: 38px;
    flex: none;
    display: flex;
    align-items: center;
    padding-left: 11px;
    border-radius: var(--r-md);
    color: var(--muted);
    transition:
      background var(--t-fast),
      box-shadow var(--t),
      transform var(--t) var(--spring);
  }
  .mt:hover {
    background: var(--hover);
  }
  .mt:active {
    transform: scale(0.9);
  }
  .mt.active {
    background: var(--surface);
    box-shadow:
      0 0 0 1px var(--line),
      0 1px 3px rgba(0, 0, 0, 0.18);
    color: var(--text);
  }
  .pin.open::after {
    content: '';
    position: absolute;
    bottom: 3px;
    width: 3px;
    height: 3px;
    border-radius: 50%;
    background: var(--faint);
  }
  .pin.active::after {
    background: var(--accent);
  }
  .mt.pin {
    padding: 0;
    justify-content: center;
  }
  .ic {
    width: 16px;
    height: 16px;
    flex: none;
    display: grid;
    place-items: center;
  }
  .pin .ic {
    width: 18px;
    height: 18px;
  }
  .add {
    color: var(--muted);
  }
  .div {
    width: 22px;
    height: 1px;
    margin: 4px 0 4px 8px;
    background: var(--line);
    flex: none;
  }
  .grp {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
    padding: 2px 0;
  }
  .grp::before {
    content: '';
    position: absolute;
    left: -6px;
    top: 14px;
    bottom: 6px;
    width: 2px;
    border-radius: 2px;
    background: color-mix(in srgb, var(--gc) 55%, transparent);
  }
  .gmark {
    width: 24px;
    height: 8px;
    margin: 4px 0 4px 7px;
    border-radius: 4px;
    background: var(--gc);
    transition:
      width var(--t) var(--glide),
      margin var(--t) var(--glide),
      transform var(--t) var(--spring);
  }
  .gmark:hover {
    transform: scaleY(1.3);
  }
  .gmark.shut {
    width: 14px;
    margin-left: 12px;
  }
  .gtabs {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .spin {
    width: 13px;
    height: 13px;
    border-radius: 50%;
    border: 1.6px solid var(--line);
    border-top-color: var(--text);
    animation: spin 700ms linear infinite;
  }
  @keyframes spin {
    to {
      transform: rotate(1turn);
    }
  }
</style>
