<script>
  import { ui } from '../../lib/state.svelte.js';
  import { Check, ChevronRight } from '@lucide/svelte';

  // Context menus: one level of submenus (items with `items`), keyboard navigation, edge-aware placement.
  let el = $state();
  let subEl = $state();
  let pos = $state({ x: 0, y: 0 });
  let sub = $state(null);
  let subPos = $state({ x: 0, y: 0 });
  let focus = $state(-1);
  let subTimer;

  const items = $derived(ui.menu ? ui.menu.items.filter(Boolean) : []);

  $effect(() => {
    const m = ui.menu;
    sub = null;
    focus = -1;
    if (!m || !el) return;
    const r = el.getBoundingClientRect();
    let x = m.align === 'right' ? m.x - r.width : m.x;
    let y = m.above ? m.y - r.height - 6 : m.y;
    x = Math.max(8, Math.min(x, innerWidth - r.width - 8));
    y = Math.max(8, Math.min(y, innerHeight - r.height - 8));
    pos = { x, y };
  });

  $effect(() => {
    if (!sub || !subEl) return;
    const r = subEl.getBoundingClientRect();
    let x = sub.right - 2;
    if (x + r.width > innerWidth - 8) x = sub.left - r.width + 2;
    const y = Math.max(8, Math.min(sub.top - 5, innerHeight - r.height - 8));
    subPos = { x, y };
  });

  function openSub(item, node, i) {
    clearTimeout(subTimer);
    if (sub?.index === i) return;
    const r = node.getBoundingClientRect();
    sub = { items: item.items.filter(Boolean), left: r.left, right: r.right, top: r.top, index: i };
  }

  function hover(item, node, i) {
    focus = i;
    if (item.items) openSub(item, node, i);
    else {
      clearTimeout(subTimer);
      subTimer = setTimeout(() => (sub = null), 160);
    }
  }

  function run(item, e) {
    if (item.items) return openSub(item, e.currentTarget, items.indexOf(item));
    if (item.disabled) return;
    ui.menu = null;
    item.action?.();
  }

  const actionable = (list) => list.map((it, i) => (it.sep || it.heading || it.disabled ? -1 : i)).filter((i) => i !== -1);

  function onKey(e) {
    if (!ui.menu) return;
    if (e.key === 'Escape') {
      if (sub) sub = null;
      else ui.menu = null;
      return;
    }
    const list = actionable(items);
    if (!list.length) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const at = list.indexOf(focus);
      focus = list[(at + (e.key === 'ArrowDown' ? 1 : -1) + list.length) % list.length];
    } else if (e.key === 'Enter' && focus !== -1) {
      e.preventDefault();
      const node = el?.querySelectorAll('.item')[list.indexOf(focus)];
      const item = items[focus];
      if (item.items && node) openSub(item, node, focus);
      else run(item, e);
    }
  }
</script>

<svelte:window onkeydown={onKey} onresize={() => (ui.menu = null)} />

{#snippet entry(item, i, inSub)}
  {#if item.sep}
    <div class="sep"></div>
  {:else if item.heading}
    <div class="heading">{item.heading}</div>
  {:else}
    <button
      class="item"
      class:danger={item.danger}
      class:disabled={item.disabled}
      class:focus={!inSub && focus === i}
      class:open={!inSub && sub?.index === i}
      role="menuitem"
      style:--i={i}
      onpointerenter={(e) => !inSub && hover(item, e.currentTarget, i)}
      onclick={(e) => run(item, e)}
    >
      <span class="ico">
        {#if item.image}<img class="mimg" src={item.image} alt="" width="16" height="16" />{:else if item.checked}<Check size={14} />{:else if item.icon}<item.icon size={15} strokeWidth={1.75} />{:else if item.dot}<i class="dot" style:background={item.dot}></i>{/if}
      </span>
      <span class="label">{item.label}</span>
      {#if item.hint}<span class="hint">{item.hint}</span>{/if}
      {#if item.image && item.checked}<span class="tick"><Check size={14} /></span>{/if}
      {#if item.items}<span class="more"><ChevronRight size={13} strokeWidth={2} /></span>{/if}
    </button>
  {/if}
{/snippet}

{#if ui.menu}
  {#key ui.menu.key}
    <div class="scrim" role="presentation" onpointerdown={() => (ui.menu = null)} oncontextmenu={(e) => { e.preventDefault(); ui.menu = null; }}></div>
    <div class="menu" class:above={ui.menu.above} bind:this={el} style:left="{pos.x}px" style:top="{pos.y}px" role="menu">
      {#each items as item, i (i)}
        {@render entry(item, i, false)}
      {/each}
    </div>
    {#if sub}
      {#key sub.index}
        <div
          class="menu sub"
          bind:this={subEl}
          style:left="{subPos.x}px"
          style:top="{subPos.y}px"
          role="menu"
          tabindex="-1"
          onpointerenter={() => clearTimeout(subTimer)}
        >
          {#each sub.items as item, i (i)}
            {@render entry(item, i, true)}
          {/each}
        </div>
      {/key}
    {/if}
  {/key}
{/if}

<style>
  .scrim {
    position: fixed;
    inset: 0;
    z-index: 900;
  }
  .menu {
    position: fixed;
    z-index: 901;
    min-width: 210px;
    max-width: 320px;
    max-height: calc(100vh - 16px);
    overflow-y: auto;
    padding: 5px;
    border-radius: 12px;
    background: var(--surface);
    border: 1px solid var(--line);
    box-shadow: var(--shadow);
    transform-origin: top left;
    animation: pop 180ms var(--glide) both;
  }
  .menu.sub {
    z-index: 902;
    animation-name: popside;
  }
  .menu.above {
    transform-origin: bottom left;
  }
  @keyframes pop {
    from {
      opacity: 0;
      transform: scale(0.96) translateY(-4px);
    }
  }
  @keyframes popside {
    from {
      opacity: 0;
      transform: translateX(-6px);
    }
  }
  .item {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 10px;
    height: 31px;
    padding: 0 10px 0 8px;
    border-radius: 8px;
    text-align: left;
    color: var(--text);
    font-size: 13px;
    animation: in 220ms var(--ease) both;
    animation-delay: calc(var(--i) * 12ms);
    transition: background var(--t-fast);
  }
  @keyframes in {
    from {
      opacity: 0;
      transform: translateX(-4px);
    }
  }
  .item:hover,
  .item.focus,
  .item.open {
    background: var(--hover);
  }
  .item.danger {
    color: #ef6b6b;
  }
  .item.disabled {
    opacity: 0.4;
    pointer-events: none;
  }
  .ico {
    width: 18px;
    display: grid;
    place-items: center;
    color: var(--muted);
    flex: none;
  }
  .danger .ico {
    color: inherit;
  }
  .dot {
    width: 9px;
    height: 9px;
    border-radius: 50%;
  }
  .mimg {
    border-radius: 4px;
    display: block;
  }
  .label {
    flex: 1;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .hint {
    font-family: var(--mono);
    font-size: 10.5px;
    color: var(--faint);
  }
  .tick,
  .more {
    display: grid;
    color: var(--muted);
  }
  .sep {
    height: 1px;
    margin: 5px 6px;
    background: var(--line);
  }
  .heading {
    padding: 6px 10px 4px;
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: var(--faint);
  }
</style>
