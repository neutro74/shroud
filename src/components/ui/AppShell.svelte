<script>
  // The browser's frame for apps with a sidebar: a toolbar row along the top, a sidebar styled like the browser's tab
  // list (it slides shut to give the page the room), and the app itself on the same rounded page as a website.
  // Snippets: side (the sidebar), lead / center / trail (the toolbar's three parts), bottom (a bar under the page, on
  // the frame), children (the page).
  // In the sidebar, these classes match the browser's tabs: .s-new (its New tab row), .s-item (a tab; .on when chosen),
  // .s-label (a group heading), .s-div (a divider), .s-scroll (the part that scrolls), .s-foot (pinned to the bottom).
  import { tip } from '../../lib/tooltip.js';
  import { PanelLeft, ChevronLeft } from '@lucide/svelte';
  import { ui } from '../../lib/state.svelte.js';

  let { id, title, icon: Icon = null, side = null, lead = null, center = null, trail = null, bottom = null, children, width = 250, open = $bindable() } = $props();
  const key = `shroud:shell-${id}`;
  if (open === undefined) open = localStorage.getItem(key) !== '0';
  $effect(() => localStorage.setItem(key, open ? '1' : '0'));
</script>

<div class="shell" class:noside={!side}>
  <div class="bar">
    <div class="lead">
      {#if Icon}
        {#if ui.space === 'apps' && ui.app}
          <button class="brand back" onclick={() => (ui.app = null)} use:tip={'All apps'}><span class="i"><Icon size={17} strokeWidth={1.8} /></span><span class="c"><ChevronLeft size={17} strokeWidth={2} /></span></button>
        {:else}
          <span class="brand"><Icon size={17} strokeWidth={1.8} /></span>
        {/if}
      {/if}
      {#if side}
        <button class="icon-btn" class:on={open} onclick={() => (open = !open)} use:tip={open ? 'Hide sidebar' : 'Show sidebar'}><PanelLeft size={16} strokeWidth={1.8} /></button>
      {/if}
      <span class="sep"></span>
      <span class="title">{title}</span>
      {@render lead?.()}
    </div>
    {#if center}<div class="center">{@render center()}</div>{/if}
    <div class="trail">{@render trail?.()}</div>
  </div>
  <div class="body" class:shut={!side || !open}>
    {#if side}
      <div class="slot" class:shut={!open} style:--w="{width}px" inert={!open}>
        <div class="side">{@render side()}</div>
      </div>
    {/if}
    <main class="stage">{@render children()}</main>
  </div>
  {#if bottom}<div class="bottom">{@render bottom()}</div>{/if}
</div>

<style>
  .shell {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    background: var(--chrome-solid, var(--bg));
  }
  .bar {
    display: flex;
    align-items: center;
    gap: 12px;
    height: 46px;
    padding: 0 10px 0 12px;
    flex: none;
  }
  .lead,
  .trail {
    flex: 1 1 0;
    min-width: 0;
    display: flex;
    align-items: center;
    gap: 4px;
  }
  .trail {
    justify-content: flex-end;
  }
  .center {
    flex: 0 1 680px;
    min-width: 0;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .brand {
    display: grid;
    place-items: center;
    width: 30px;
    height: 30px;
    color: var(--text);
  }
  .brand.back {
    position: relative;
    border-radius: var(--r-sm);
    transition: background var(--t-fast);
  }
  .brand.back:hover {
    background: var(--hover);
  }
  .brand.back .i,
  .brand.back .c {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    transition:
      opacity 180ms var(--ease),
      transform 220ms var(--spring);
  }
  .brand.back .c {
    opacity: 0;
    transform: translateX(4px);
  }
  .brand.back:hover .i {
    opacity: 0;
    transform: translateX(-4px);
  }
  .brand.back:hover .c {
    opacity: 1;
    transform: none;
  }
  .icon-btn.on {
    color: var(--text);
  }
  .sep {
    width: 1px;
    height: 16px;
    margin: 0 6px;
    background: var(--line);
  }
  .title {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 13.5px;
    font-weight: 600;
  }
  .body {
    position: relative;
    flex: 1;
    min-height: 0;
    display: flex;
    padding: 0 8px 8px 0;
    transition: padding 320ms var(--ease);
  }
  .body.shut {
    padding-left: 8px;
  }
  .slot {
    flex: none;
    width: var(--w);
    overflow: hidden;
    transition:
      width 320ms var(--ease),
      opacity 240ms var(--ease);
  }
  .slot.shut {
    width: 0;
    opacity: 0;
  }
  .side {
    width: var(--w);
    height: 100%;
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: 4px 8px 0 10px;
  }
  .bottom {
    flex: none;
    margin-top: -6px;
    padding-bottom: 6px;
  }
  .stage {
    position: relative;
    flex: 1;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
    border-radius: var(--radius);
    background: var(--bg);
    box-shadow: 0 0 0 1px var(--line);
  }

  /* A search box in the toolbar, drawn like the browser's address bar. */
  .bar :global(.s-search) {
    position: relative;
    display: flex;
    align-items: center;
    gap: 9px;
    width: 100%;
    max-width: 680px;
    height: 34px;
    padding: 0 10px 0 11px;
    border-radius: 11px;
    background: var(--surface);
    border: 1px solid var(--line);
    color: var(--faint);
    transition:
      border-color var(--t),
      box-shadow var(--t);
  }
  .bar :global(.s-search:hover) {
    border-color: color-mix(in srgb, var(--text) 16%, transparent);
  }
  .bar :global(.s-search:focus-within) {
    border-color: color-mix(in srgb, var(--text) 26%, transparent);
    box-shadow: 0 0 0 4px color-mix(in srgb, var(--text) 6%, transparent);
  }
  .bar :global(.s-search input) {
    flex: 1;
    min-width: 0;
    border: 0;
    outline: none;
    background: none;
    color: var(--text);
    font: 13.5px var(--font);
  }

  /* The sidebar's parts, as the browser's tab list draws them. */
  .side :global(.s-new),
  .side :global(.s-item) {
    position: relative;
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: 36px;
    padding: 0 8px 0 11px;
    flex: none;
    border-radius: var(--r-md);
    color: var(--muted);
    font-size: 13.5px;
    text-align: left;
    white-space: nowrap;
    user-select: none;
    transition:
      background var(--t-fast) var(--ease),
      color var(--t-fast),
      box-shadow var(--t) var(--ease),
      transform var(--t) var(--spring);
  }
  .side :global(.s-item > span),
  .side :global(.s-item > .s-text) {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .side :global(.s-item > .av) {
    flex: none;
  }
  .side :global(.s-new:hover),
  .side :global(.s-item:hover) {
    background: var(--hover);
    color: var(--text);
  }
  .side :global(.s-item:active) {
    transform: scale(0.985);
  }
  .side :global(.s-item.on) {
    background: var(--surface);
    color: var(--text);
    box-shadow:
      0 1px 0 var(--line) inset,
      0 1px 3px rgba(0, 0, 0, 0.18),
      0 0 0 1px var(--line);
  }
  .side :global(.s-label) {
    display: flex;
    align-items: center;
    gap: 8px;
    height: 32px;
    padding: 0 6px 0 11px;
    margin-top: 6px;
    flex: none;
    color: var(--faint);
    font-size: 12px;
    font-weight: 600;
  }
  .side :global(.s-div) {
    height: 1px;
    margin: 6px 10px;
    flex: none;
    background: var(--line);
  }
  .side :global(.s-scroll) {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
    margin: 0 -4px;
    padding: 2px 4px 24px;
    overflow-x: hidden;
    overflow-y: auto;
  }
  .side :global(.s-foot) {
    flex: none;
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: 6px 0 8px;
  }
  .side :global(.s-badge) {
    min-width: 18px;
    height: 18px;
    padding: 0 5px;
    border-radius: 99px;
    background: var(--text);
    color: var(--bg);
    font: 700 10.5px/18px var(--font);
    text-align: center;
  }
  .side :global(.s-acts) {
    position: absolute;
    top: 50%;
    right: 4px;
    translate: 0 -50%;
    display: flex;
    gap: 1px;
    padding-left: 18px;
    border-radius: 0 var(--r-md) var(--r-md) 0;
    background: linear-gradient(to right, transparent, color-mix(in srgb, var(--chrome-solid) 70%, var(--text) 6%) 16px);
    opacity: 0;
    pointer-events: none;
    transition: opacity var(--t-fast);
  }
  .side :global(.s-item.on .s-acts) {
    background: linear-gradient(to right, transparent, var(--surface) 16px);
  }
  .side :global(.s-item:hover .s-acts) {
    pointer-events: auto;
  }
  .side :global(.s-item:hover .s-acts) {
    opacity: 1;
  }
  .side :global(.s-acts button) {
    display: grid;
    place-items: center;
    width: 24px;
    height: 24px;
    border-radius: 6px;
    color: var(--muted);
  }
  .side :global(.s-acts button:hover) {
    background: var(--hover);
    color: var(--text);
  }
</style>
