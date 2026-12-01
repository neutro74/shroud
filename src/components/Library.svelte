<script>
  import { tip } from '../lib/tooltip.js';
  import { fly } from 'svelte/transition';
  import { flip } from 'svelte/animate';
  import { ui, library, history, toast } from '../lib/state.svelte.js';
  import { activeTab, navigate, newTab } from '../lib/tabs.svelte.js';
  import { displayUrl } from '../lib/url.js';
  import { openMenu } from '../lib/menu.js';
  import { historyMenu } from '../lib/menus.js';
  import Favicon from './ui/Favicon.svelte';
  import EditDialog from './ui/EditDialog.svelte';
  import DrawerHeader from './ui/DrawerHeader.svelte';
  import { Search, Trash2, Pencil, ExternalLink, Link, Bookmark, Clock } from '@lucide/svelte';

  // Bookmarks or History, shown inside the tab column (or the right column in the top bar layout).
  let { kind, back = true } = $props();

  let q = $state('');
  let editing = $state(null);

  const match = (x) => !q.trim() || ((x.title || '') + ' ' + x.url).toLowerCase().includes(q.toLowerCase());
  const bookmarks = $derived(library.bookmarks.filter(match));

  const days = $derived.by(() => {
    const out = [];
    let cur = null;
    let n = 0;
    for (const h of history.items) {
      if (!match(h)) continue;
      if (++n > 400) break;
      const label = dayLabel(new Date(h.t));
      if (!cur || cur.label !== label) out.push((cur = { label, items: [] }));
      cur.items.push(h);
    }
    return out;
  });

  function dayLabel(d) {
    const today = new Date();
    const y = new Date(Date.now() - 864e5);
    if (d.toDateString() === today.toDateString()) return 'Today';
    if (d.toDateString() === y.toDateString()) return 'Yesterday';
    return d.toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric' });
  }

  function open(url, e) {
    if (e?.shiftKey || e?.button === 1) newTab(url, { background: e.button === 1 });
    else navigate(activeTab().id, url);
  }

  function bmMenu(e, b) {
    openMenu(e, [
      { label: 'Open in new tab', icon: ExternalLink, action: () => newTab(b.url) },
      { label: 'Edit', icon: Pencil, action: () => (editing = b) },
      { label: 'Copy link', icon: Link, action: () => navigator.clipboard.writeText(b.url) },
      { sep: true },
      { label: 'Delete', icon: Trash2, danger: true, action: () => (library.bookmarks = library.bookmarks.filter((x) => x !== b)) },
    ]);
  }

  function clearHistory() {
    history.items = [];
    toast('History cleared', { icon: 'trash' });
  }
</script>

<div class="lib">
  <DrawerHeader title={kind === 'bookmarks' ? 'Bookmarks' : 'History'} icon={kind === 'bookmarks' ? Bookmark : Clock} keys={kind === 'history' ? 'Alt+H' : ''}>
    {#if kind === 'history' && history.items.length}
      <button class="icon-btn" use:tip={'Clear history'} onclick={clearHistory}><Trash2 size={15} strokeWidth={1.8} /></button>
    {/if}
  </DrawerHeader>
  <label class="search">
    <Search size={14} strokeWidth={1.9} />
    <input bind:value={q} placeholder="Search {kind}" spellcheck="false" />
  </label>

  <div class="list">
    {#if kind === 'bookmarks'}
      {#each bookmarks as b, i (b.id)}
        <button
          class="item"
          style:--i={Math.min(i, 12)}
          animate:flip={{ duration: 220 }}
          onclick={(e) => open(b.url, e)}
          onauxclick={(e) => open(b.url, e)}
          oncontextmenu={(e) => bmMenu(e, b)}
          use:tip={{ label: b.url, delay: 900 }}
        >
          <Favicon url={b.url} size={16} />
          <span class="text"><span class="t">{b.title || displayUrl(b.url)}</span><span class="u">{displayUrl(b.url)}</span></span>
        </button>
      {:else}
        <p class="empty" in:fly={{ y: 6, duration: 240 }}>{q ? 'No matches' : 'Star a page to keep it here.'}</p>
      {/each}
    {:else}
      {#each days as day, di (day.label)}
        <div class="day">{day.label}</div>
        {#each day.items as h, i (h.t + h.url)}
          <button class="item" style:--i={Math.min(di * 4 + i, 12)} oncontextmenu={(e) => historyMenu(e, h)} onclick={(e) => open(h.url, e)} onauxclick={(e) => open(h.url, e)} use:tip={{ label: h.url, delay: 900 }}>
            <Favicon url={h.url} size={16} />
            <span class="text"><span class="t">{h.title || displayUrl(h.url)}</span><span class="u">{displayUrl(h.url)}</span></span>
            <span class="time">{new Date(h.t).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</span>
          </button>
        {/each}
      {:else}
        <p class="empty" in:fly={{ y: 6, duration: 240 }}>{q ? 'No matches' : 'Pages you visit show up here.'}</p>
      {/each}
    {/if}
  </div>
</div>

{#if editing}
  <EditDialog
    title="Edit bookmark"
    fields={[
      { key: 'title', label: 'Name', value: editing.title },
      { key: 'url', label: 'URL', value: editing.url },
    ]}
    onsave={(v) => {
      editing.title = v.title;
      editing.url = v.url;
      editing = null;
    }}
    onclose={() => (editing = null)}
  />
{/if}

<style>
  .lib {
    display: flex;
    flex-direction: column;
    min-height: 0;
    height: 100%;
    gap: 8px;
  }
  .search,
  .list {
    margin-left: 12px;
    margin-right: 12px;
  }
  .search {
    display: flex;
    align-items: center;
    gap: 8px;
    height: 32px;
    padding: 0 10px;
    border-radius: var(--r-md);
    background: var(--hover);
    color: var(--faint);
    flex: none;
    transition: background var(--t-fast), box-shadow var(--t-fast);
  }
  .search:focus-within {
    background: var(--press);
    box-shadow: 0 0 0 1px var(--line);
  }
  .search input {
    flex: 1;
    min-width: 0;
    background: none;
    border: 0;
    outline: none;
  }
  .list {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    margin: 0 -4px;
    padding: 0 4px 12px;
    scrollbar-width: thin;
    scrollbar-color: transparent transparent;
  }
  .list:hover {
    scrollbar-color: var(--press) transparent;
  }
  .day {
    position: sticky;
    top: 0;
    padding: 10px 8px 5px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--faint);
    background: linear-gradient(var(--chrome-solid) 70%, transparent);
    z-index: 1;
  }
  .item {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 10px;
    height: 40px;
    padding: 0 8px;
    border-radius: var(--r-md);
    text-align: left;
    animation: rise 320ms var(--glide) both;
    animation-delay: calc(var(--i) * 18ms);
    transition: background var(--t-fast), transform var(--t) var(--spring);
  }
  @keyframes rise {
    from {
      opacity: 0;
      transform: translateY(6px);
    }
  }
  .item:hover {
    background: var(--hover);
  }
  .item:active {
    transform: scale(0.985);
  }
  .text {
    flex: 1;
    min-width: 0;
    display: grid;
  }
  .t,
  .u {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .t {
    font-size: 13px;
  }
  .u {
    font-size: 11px;
    color: var(--faint);
  }
  .time {
    font-size: 11px;
    color: var(--faint);
    font-variant-numeric: tabular-nums;
  }
  .empty {
    margin: 32px 0;
    text-align: center;
    color: var(--faint);
    font-size: 12.5px;
  }
</style>
