<script>
  import { tip } from '../lib/tooltip.js';
  import { session, ui } from '../lib/state.svelte.js';
  import { activate, closeTab, peekLive } from '../lib/tabs.svelte.js';
  import { tabMenu } from '../lib/menus.js';
  import { dragStart, dragEnd, overTab, finish, drop } from '../lib/dnd.svelte.js';
  import { HOME } from '../lib/url.js';
  import { isInternal, pageOf } from '../lib/pages.js';
  import Favicon from './ui/Favicon.svelte';
  import { X, Sparkle } from '@lucide/svelte';

  let { tab, horizontal = false } = $props();
  const active = $derived(session.activeId === tab.id);
  const l = $derived(peekLive(tab.id));
  const asleep = $derived(!l.awake && !isInternal(tab.url));
  const title = $derived(tab.title || (tab.url === HOME ? 'Home' : tab.url.replace(/^https?:\/\/(www\.)?/, '')));

  function onAux(e) {
    if (e.button === 1) {
      e.preventDefault();
      closeTab(tab.id);
    }
  }
</script>

<div
  class="tab"
  data-morph="tab:{tab.id}"
  class:active
  class:asleep
  class:horizontal
  class:dragging={ui.dragging === tab.id}
  class:drop-before={drop.id === tab.id && drop.where === 'before'}
  class:drop-after={drop.id === tab.id && drop.where === 'after'}
  role="tab"
  tabindex="0"
  aria-selected={active}
  draggable="true"
  use:tip={{ label: title, delay: 900 }}
  onclick={() => activate(tab.id)}
  onkeydown={(e) => e.key === 'Enter' && activate(tab.id)}
  onauxclick={onAux}
  onmousedown={(e) => e.button === 1 && e.preventDefault()}
  oncontextmenu={(e) => tabMenu(e, tab)}
  ondragstart={(e) => dragStart(e, tab)}
  ondragend={dragEnd}
  ondragover={(e) => overTab(e, tab, horizontal)}
  ondrop={finish}
>
  <span class="icon" data-icon>
    {#if l.loading}
      <span class="spin"></span>
    {:else if isInternal(tab.url)}
      {@const P = pageOf(tab.url).icon}
      <P size={14} strokeWidth={1.8} />
    {:else}
      <Favicon url={tab.url} size={16} />
    {/if}
  </span>
  <span class="title">{title}</span>
  <button class="close" use:tip={'Close tab'} onclick={(e) => { e.stopPropagation(); closeTab(tab.id); }}>
    <X size={13} strokeWidth={2} />
  </button>
</div>

<style>
  .tab {
    position: relative;
    display: flex;
    align-items: center;
    gap: 10px;
    height: 36px;
    padding: 0 6px 0 11px;
    border-radius: var(--r-md);
    color: var(--muted);
    cursor: default;
    user-select: none;
    animation: enter 280ms var(--spring) both;
    transition:
      background var(--t-fast) var(--ease),
      color var(--t-fast),
      box-shadow var(--t) var(--ease),
      transform var(--t) var(--spring),
      opacity var(--t);
  }
  @keyframes enter {
    from {
      opacity: 0;
      transform: translateX(-8px) scale(0.98);
    }
  }
  .horizontal {
    animation-name: enter-h;
  }
  @keyframes enter-h {
    from {
      opacity: 0;
      transform: translateY(6px) scale(0.96);
    }
  }
  .tab:hover {
    background: var(--hover);
    color: var(--text);
  }
  .tab:active {
    transform: scale(0.985);
  }
  .tab.active {
    background: var(--surface);
    color: var(--text);
    box-shadow:
      0 1px 0 var(--line) inset,
      0 1px 3px rgba(0, 0, 0, 0.18),
      0 0 0 1px var(--line);
  }
  .tab.asleep .icon,
  .tab.asleep .title {
    opacity: 0.6;
  }
  .tab.dragging {
    opacity: 0.35;
  }
  .drop-before::before,
  .drop-after::after {
    content: '';
    position: absolute;
    left: 8px;
    right: 8px;
    height: 2px;
    border-radius: 2px;
    background: var(--accent);
    box-shadow: 0 0 8px var(--accent-ring);
  }
  .drop-before::before {
    top: -2px;
  }
  .drop-after::after {
    bottom: -2px;
  }
  .horizontal.drop-before::before,
  .horizontal.drop-after::after {
    top: 6px;
    bottom: 6px;
    width: 2px;
    height: auto;
    left: auto;
    right: auto;
  }
  .horizontal.drop-before::before {
    left: -2px;
  }
  .horizontal.drop-after::after {
    right: -2px;
  }
  .icon {
    width: 16px;
    height: 16px;
    display: grid;
    place-items: center;
    flex: none;
  }
  .spin {
    width: 13px;
    height: 13px;
    border-radius: 50%;
    border: 1.6px solid var(--line);
    border-top-color: var(--accent);
    animation: spin 700ms linear infinite;
  }
  @keyframes spin {
    to {
      transform: rotate(1turn);
    }
  }
  .title {
    flex: 1;
    min-width: 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    mask-image: linear-gradient(90deg, #000 85%, transparent);
  }
  .close {
    width: 22px;
    height: 22px;
    display: grid;
    place-items: center;
    border-radius: 6px;
    color: var(--muted);
    opacity: 0;
    transform: scale(0.8);
    transition:
      opacity var(--t-fast),
      transform var(--t) var(--spring),
      background var(--t-fast);
  }
  .tab:hover .close,
  .tab.active .close {
    opacity: 1;
    transform: none;
  }
  .close:hover {
    background: var(--press);
    color: var(--text);
  }
  .horizontal {
    height: 32px;
    min-width: 0;
    flex: 1 1 200px;
    max-width: 220px;
  }
</style>
