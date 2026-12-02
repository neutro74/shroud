<script>
  // Shortcuts: your pinned sites, then the ones you visit most, as icons that open in the browser.
  import { library, history } from '../../../lib/state.svelte.js';
  import { newTab } from '../../../lib/tabs.svelte.js';
  import { go } from '../../../lib/shards.js';
  import { hostOf } from '../../../lib/url.js';
  import Favicon from '../../ui/Favicon.svelte';

  let { size } = $props();
  const max = $derived(size === 'l' ? 12 : size === 'm' ? 8 : 4);
  const sites = $derived.by(() => {
    const out = library.pins.map((p) => ({ url: p.url, title: p.title || hostOf(p.url) }));
    const counts = new Map();
    for (const h of history.items.slice(0, 400)) {
      const host = hostOf(h.url);
      if (!host || out.some((o) => hostOf(o.url) === host)) continue;
      const c = counts.get(host) ?? { url: h.url, title: host.replace(/^www\./, ''), n: 0 };
      c.n++;
      counts.set(host, c);
    }
    out.push(...[...counts.values()].sort((a, b) => b.n - a.n));
    return out.slice(0, max);
  });
  const open = (s) => (newTab(s.url), go('browse'));
</script>

<div class="wg sc {size}">
  {#if sites.length}
    <div class="grid">
      {#each sites as s, i (s.url)}
        <button class="it" style:--i={i} onclick={() => open(s)}>
          <span class="ic"><Favicon url={s.url} size={22} /></span>
          {#if size !== 's'}<span class="nm">{s.title}</span>{/if}
        </button>
      {/each}
    </div>
  {:else}
    <p class="none">Sites you pin or visit often show up here.</p>
  {/if}
</div>

<style>
  .sc {
    font-size: calc(var(--k) * 12px);
  }
  .grid {
    flex: 1;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: calc(var(--k) * 8px);
  }
  .m .grid,
  .l .grid {
    grid-template-columns: repeat(4, 1fr);
  }
  .it {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: calc(var(--k) * 6px);
    min-width: 0;
    animation: pop 420ms var(--spring) both;
    animation-delay: calc(var(--i) * 30ms);
  }
  .ic {
    display: grid;
    place-items: center;
    width: calc(var(--k) * 48px);
    height: calc(var(--k) * 48px);
    border-radius: calc(var(--k) * 14px);
    background: color-mix(in srgb, var(--text) 9%, transparent);
    transition: transform 240ms var(--spring);
  }
  .it:hover .ic {
    transform: translateY(-2px) scale(1.05);
  }
  .nm {
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: var(--muted);
  }
  .none {
    margin: auto 0;
    color: var(--muted);
  }
  @keyframes pop {
    from {
      opacity: 0;
      transform: scale(0.8);
    }
  }
</style>
