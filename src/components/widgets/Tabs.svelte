<script>
  import { session } from '../../lib/state.svelte.js';
  import { activate } from '../../lib/tabs.svelte.js';
  import { go } from '../../lib/shards.js';
  import { isInternal } from '../../lib/pages.js';
  import { displayUrl } from '../../lib/url.js';
  import Favicon from '../ui/Favicon.svelte';
  import { Globe } from '@lucide/svelte';

  let { size } = $props();
  const tabs = $derived(session.tabs.filter((t) => !isInternal(t.url)).slice(0, size === 'l' ? 8 : size === 'm' ? 4 : 3));
  function open(t) {
    activate(t.id);
    go('browse');
  }
</script>

<div class="tw">
  <div class="head"><Globe size={15} strokeWidth={1.7} /> Jump back in</div>
  {#each tabs as t (t.id)}
    <button class="it" onclick={() => open(t)}>
      <Favicon url={t.url} size={16} />
      <span>{t.title || displayUrl(t.url)}</span>
    </button>
  {:else}
    <button class="quiet" onclick={() => go('browse')}>No open tabs</button>
  {/each}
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
  .it {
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
  .quiet {
    flex: 1;
    color: var(--faint);
    font-size: 13px;
  }
</style>
