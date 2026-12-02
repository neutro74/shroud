<script>
  import { library, history } from '../../lib/state.svelte.js';
  import { newTab } from '../../lib/tabs.svelte.js';
  import { go } from '../../lib/shards.js';
  import { hostOf } from '../../lib/url.js';
  import Favicon from '../ui/Favicon.svelte';
  let { size } = $props();
  // Pins first, then the most visited sites.
  const sites = $derived.by(() => {
    const out = library.pins.map((p) => ({ url: p.url, title: p.title || hostOf(p.url) }));
    const counts = new Map();
    for (const h of history.items.slice(0, 400)) {
      const host = hostOf(h.url);
      if (!host || out.some((o) => hostOf(o.url) === host)) continue;
      const c = counts.get(host) ?? { url: h.url, title: host, n: 0 };
      c.n++;
      counts.set(host, c);
    }
    out.push(...[...counts.values()].sort((a, b) => b.n - a.n));
    return out.slice(0, size === 'l' ? 8 : size === 'm' ? 4 : 4);
  });
  function open(s) {
    newTab(s.url);
    go('browse');
  }
</script>

<div class="sc {size}">
  {#each sites as s (s.url)}
    <button class="it" onclick={() => open(s)}>
      <span class="ic"><Favicon url={s.url} size={22} /></span>
      <span class="lb">{s.title}</span>
    </button>
  {:else}
    <p>Pin sites in the browser to keep them here.</p>
  {/each}
</div>

<style>
  .sc {
    height: 100%;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    align-content: center;
    gap: 8px;
  }
  .sc.s {
    grid-template-columns: repeat(2, 1fr);
  }
  .it {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    min-width: 0;
    padding: 6px 2px;
    border-radius: 14px;
    transition: background var(--t-fast);
  }
  .it:hover {
    background: var(--hover);
  }
  .ic {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    border-radius: 14px;
    background: var(--surface2);
    border: 1px solid var(--line);
    transition: transform 300ms var(--spring);
  }
  .it:hover .ic {
    transform: translateY(-2px);
  }
  .lb {
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 11.5px;
    color: var(--muted);
  }
  p {
    grid-column: 1 / -1;
    margin: 0;
    text-align: center;
    color: var(--faint);
    font-size: 12.5px;
  }
</style>
