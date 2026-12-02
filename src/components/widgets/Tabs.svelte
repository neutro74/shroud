<script>
  // Jump back in: your open tabs, or the pages you visited last when none are open.
  import { session, history } from '../../lib/state.svelte.js';
  import { activate, newTab } from '../../lib/tabs.svelte.js';
  import { go } from '../../lib/shards.js';
  import { isInternal } from '../../lib/pages.js';
  import { displayUrl } from '../../lib/url.js';
  import Favicon from '../ui/Favicon.svelte';
  import { Globe, Plus } from '@lucide/svelte';

  let { size } = $props();
  const tabs = $derived(session.tabs.filter((t) => !isInternal(t.url)));
  const past = $derived.by(() => {
    const seen = new Set();
    return (history.items ?? []).filter((h) => h.url && !isInternal(h.url) && !seen.has(h.url) && seen.add(h.url));
  });
  const rows = $derived(tabs.length ? tabs.map((t) => ({ key: t.id, url: t.url, title: t.title, run: () => (activate(t.id), go('browse')) })) : past.slice(0, 40).map((h) => ({ key: h.url, url: h.url, title: h.title, run: () => (newTab(h.url), go('browse')) })));
</script>

<div class="tw">
  <div class="head"><Globe size={15} strokeWidth={1.7} /> {tabs.length ? 'Open tabs' : 'Jump back in'}
    <button class="nt" onclick={() => (newTab(), go('browse'))} aria-label="New tab"><Plus size={14} /></button>
  </div>
  <div class="list">
    {#each rows as r (r.key)}
      <button class="it" onclick={r.run}>
        <Favicon url={r.url} size={16} />
        <span class="tt"><b>{r.title || displayUrl(r.url)}</b>{#if size !== 's'}<em>{displayUrl(r.url).split('/')[0]}</em>{/if}</span>
      </button>
    {:else}
      <button class="quiet" onclick={() => (newTab(), go('browse'))}>Open a new tab</button>
    {/each}
  </div>
</div>

<style>
  .tw {
    height: 100%;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .head {
    display: flex;
    align-items: center;
    gap: 7px;
    margin-bottom: 6px;
    font-size: 12.5px;
    font-weight: 600;
    color: var(--muted);
  }
  .list {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
    margin: 0 -8px;
    padding: 0 8px 8px;
    overflow-y: auto;
    overscroll-behavior: contain;
    scrollbar-width: none;
    mask-image: linear-gradient(to bottom, #000 calc(100% - 18px), transparent);
  }
  .list::-webkit-scrollbar {
    display: none;
  }
  .it {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 6px 8px;
    margin: 0 -8px;
    border-radius: 10px;
    text-align: left;
  }
  .it:hover {
    background: var(--hover);
  }
  .it span {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .tt {
    display: flex;
    flex-direction: column;
  }
  .tt b {
    font-weight: 550;
    font-size: 13.5px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .tt em {
    font-style: normal;
    font-size: 12px;
    color: var(--faint);
  }
  .nt {
    margin-left: auto;
    display: grid;
    place-items: center;
    width: 24px;
    height: 24px;
    border-radius: 7px;
    color: var(--faint);
  }
  .nt:hover {
    background: var(--hover);
    color: var(--text);
  }
  .quiet {
    flex: 1;
    color: var(--faint);
    font-size: 13px;
  }
</style>
