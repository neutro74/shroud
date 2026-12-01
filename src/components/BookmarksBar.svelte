<script>
  import { tip } from '../lib/tooltip.js';
  import { slide } from 'svelte/transition';
  import { flip } from 'svelte/animate';
  import { settings, library } from '../lib/state.svelte.js';
  import { activeTab, navigate } from '../lib/tabs.svelte.js';
  import Favicon from './ui/Favicon.svelte';
</script>

{#if settings.bookmarksBar && library.bookmarks.length}
  <div class="bmbar" transition:slide={{ duration: 200 }}>
    {#each library.bookmarks.slice(0, 30) as b (b.id)}
      <button class="bm" use:tip={b.url} onclick={() => navigate(activeTab().id, b.url)} animate:flip={{ duration: 220 }}>
        <Favicon url={b.url} size={14} />
        <span>{b.title}</span>
      </button>
    {/each}
  </div>
{/if}

<style>
  .bmbar {
    display: flex;
    gap: 2px;
    overflow: hidden;
  }
  .bm {
    display: flex;
    align-items: center;
    gap: 7px;
    height: 26px;
    max-width: 180px;
    padding: 0 9px;
    border-radius: 7px;
    font-size: 12px;
    color: var(--muted);
    flex: none;
    transition: background var(--t-fast), color var(--t-fast);
  }
  .bm span {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
  .bm:hover {
    background: var(--hover);
    color: var(--text);
  }
  .bmbar {
    padding: 0 8px 6px;
  }
</style>
