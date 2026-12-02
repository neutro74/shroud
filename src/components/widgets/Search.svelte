<script>
  import { settings } from '../../lib/state.svelte.js';
  import { newTab } from '../../lib/tabs.svelte.js';
  import { go } from '../../lib/shards.js';
  import { searchEngines, engineIcon } from '../../lib/url.js';
  import { ArrowRight } from '@lucide/svelte';
  let { size } = $props();
  let q = $state('');
  function submit(e) {
    e.preventDefault();
    if (!q.trim()) return;
    newTab(q);
    q = '';
    go('browse');
  }
</script>

<form class="sw" onsubmit={submit}>
  <img src={engineIcon(settings.search.engine)} alt="" width="18" height="18" />
  <input bind:value={q} placeholder="Search {searchEngines[settings.search.engine].name} or type a URL" />
  <button class:on={q.trim()} aria-label="Go"><ArrowRight size={16} /></button>
</form>

<style>
  .sw {
    height: 100%;
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 4px 0 6px;
  }
  img {
    filter: grayscale(1);
    opacity: 0.8;
  }
  input {
    flex: 1;
    min-width: 0;
    background: none;
    border: 0;
    outline: none;
    color: var(--text);
    font-size: 16px;
  }
  input::placeholder {
    color: var(--faint);
  }
  button {
    display: grid;
    place-items: center;
    width: 36px;
    height: 36px;
    border-radius: 12px;
    background: var(--surface2);
    color: var(--faint);
    transition:
      background var(--t),
      color var(--t);
  }
  button.on {
    background: var(--text);
    color: var(--bg);
  }
</style>
