<script>
  // Jump back in: your open tabs, or the pages you visited last when none are open. It scrolls when there are more.
  import { session, history } from '../../../lib/state.svelte.js';
  import { activate, newTab } from '../../../lib/tabs.svelte.js';
  import { go } from '../../../lib/shards.js';
  import { isInternal } from '../../../lib/pages.js';
  import { displayUrl } from '../../../lib/url.js';
  import Favicon from '../../ui/Favicon.svelte';
  import { Globe, Plus } from '@lucide/svelte';

  let { size } = $props();
  const tabs = $derived(session.tabs.filter((t) => !isInternal(t.url)));
  const past = $derived.by(() => {
    const seen = new Set();
    return (history.items ?? []).filter((h) => h.url && !isInternal(h.url) && !seen.has(h.url) && seen.add(h.url));
  });
  const rows = $derived(tabs.length ? tabs.map((t) => ({ key: t.id, url: t.url, title: t.title, run: () => (activate(t.id), go('browse')) })) : past.slice(0, 40).map((h) => ({ key: h.url, url: h.url, title: h.title, run: () => (newTab(h.url), go('browse')) })));
</script>

<div class="wg tb {size}">
  <div class="hd">
    <span><Globe size="1.05em" /> {tabs.length ? 'Open tabs' : 'Jump back in'}</span>
    <button onclick={() => (newTab(), go('browse'))} aria-label="New tab"><Plus size="1.1em" /></button>
  </div>
  <div class="list">
    {#each rows as r, i (r.key)}
      <button class="it" style:--i={Math.min(i, 8)} onclick={r.run}>
        <span class="fv"><Favicon url={r.url} size={16} /></span>
        <span class="tx"><b>{r.title || displayUrl(r.url)}</b><em>{displayUrl(r.url).split('/')[0]}</em></span>
      </button>
    {:else}
      <button class="empty" onclick={() => (newTab(), go('browse'))}>Open a new tab</button>
    {/each}
  </div>
</div>

<style>
  .tb {
    font-size: calc(var(--k) * 13px);
  }
  .hd {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: calc(var(--k) * 6px);
  }
  .hd span {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: calc(var(--k) * 12px);
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--muted);
  }
  .hd button {
    display: grid;
    place-items: center;
    width: calc(var(--k) * 26px);
    height: calc(var(--k) * 26px);
    border-radius: 50%;
    color: var(--muted);
    background: color-mix(in srgb, var(--text) 8%, transparent);
  }
  .list {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
    gap: 1px;
    margin: 0 calc(var(--k) * -6px);
    padding: 0 calc(var(--k) * 6px) calc(var(--k) * 8px);
    overflow-y: auto;
    overscroll-behavior: contain;
    scrollbar-width: none;
    mask-image: linear-gradient(to bottom, #000 calc(100% - 14px), transparent);
  }
  .it {
    flex: none;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: calc(var(--k) * 5px) calc(var(--k) * 6px);
    margin: 0 calc(var(--k) * -6px);
    border-radius: calc(var(--k) * 10px);
    text-align: left;
    animation: rise 420ms var(--ease) both;
    animation-delay: calc(var(--i) * 30ms);
  }
  .it:hover {
    background: var(--hover);
  }
  .fv {
    display: grid;
    place-items: center;
    flex: none;
    width: calc(var(--k) * 30px);
    height: calc(var(--k) * 30px);
    border-radius: calc(var(--k) * 8px);
    background: color-mix(in srgb, var(--text) 8%, transparent);
  }
  .tx {
    min-width: 0;
    display: flex;
    flex-direction: column;
  }
  .tx b,
  .tx em {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .tx b {
    font-weight: 600;
  }
  .tx em {
    font-style: normal;
    font-size: calc(var(--k) * 11.5px);
    color: var(--faint);
  }
  .empty {
    flex: 1;
    color: var(--muted);
  }
  @keyframes rise {
    from {
      opacity: 0;
      transform: translateY(5px);
    }
  }
</style>
