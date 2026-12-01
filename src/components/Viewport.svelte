<script>
  import { fade } from 'svelte/transition';
  import { session, settings, live } from '../lib/state.svelte.js';
  import { activeTab, peekLive, navigate } from '../lib/tabs.svelte.js';
  import { HOME } from '../lib/url.js';
  import { ENGINES, prepare } from '../lib/engines.js';
  import TabFrame from './TabFrame.svelte';
  import Home from './Home.svelte';
  import { TriangleAlert, RotateCw } from '@lucide/svelte';

  const tab = $derived(activeTab());
  const isHome = $derived(!tab || tab.url === HOME);
  const state = $derived(tab ? peekLive(tab.id) : null);

  // Tabs that hold a page; asleep tabs are dropped from the DOM until they are opened again.
  const mounted = $derived(session.tabs.filter((t) => t.url !== HOME && live[t.id]?.awake));

  function retry(engine) {
    if (engine && engine !== settings.engine) settings.engine = engine;
    prepare().catch(() => {});
    if (tab) navigate(tab.id, tab.url);
  }
</script>

<div class="viewport" class:home={isHome}>
  {#each mounted as t (t.id + ':' + settings.engine)}
    <TabFrame tab={t} engine={settings.engine} active={t.id === session.activeId} />
  {/each}

  {#if isHome}
    <div class="home-wrap" transition:fade={{ duration: 220 }}>
      <Home />
    </div>
  {/if}

  {#if state?.loading && !isHome}
    <div class="bar" transition:fade={{ duration: 300 }}><i></i></div>
  {/if}

  {#if state?.error && !isHome}
    <div class="error" transition:fade={{ duration: 180 }}>
      <div class="card">
        <TriangleAlert size={22} strokeWidth={1.75} />
        {#if state.error === 'blocked'}
          <h3>Your network blocked this page</h3>
          <p>A filter on this network replaced the page before it reached Shroud. Try the other engine, or a different site.</p>
        {:else}
          <h3>{ENGINES[settings.engine].name} could not open this page</h3>
          <p>{state.error}</p>
        {/if}
        <div class="row">
          <button class="btn primary" onclick={() => retry()}><RotateCw size={14} /> Try again</button>
          {#each Object.values(ENGINES).filter((e) => e.id !== settings.engine) as e (e.id)}
            <button class="btn" onclick={() => retry(e.id)}>Use {e.name}</button>
          {/each}
        </div>
      </div>
    </div>
  {/if}
</div>

<style>
  .viewport {
    position: relative;
    width: 100%;
    height: 100%;
    overflow: hidden;
    border-radius: inherit;
    background: var(--surface);
    transition: background var(--t-slow) var(--ease);
  }
  .viewport.home {
    background: transparent;
  }
  .home-wrap {
    position: absolute;
    inset: 0;
  }
  .bar {
    position: absolute;
    left: 0;
    right: 0;
    top: 0;
    height: 2px;
    overflow: hidden;
    z-index: 5;
  }
  .bar i {
    position: absolute;
    inset: 0;
    width: 40%;
    background: linear-gradient(90deg, transparent, var(--accent), transparent);
    animation: slide 1.1s var(--ease) infinite;
  }
  @keyframes slide {
    from { transform: translateX(-100%); }
    to { transform: translateX(260%); }
  }
  .error {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    background: var(--surface);
    z-index: 6;
  }
  .card {
    max-width: 440px;
    text-align: center;
    display: grid;
    justify-items: center;
    gap: 8px;
    color: var(--muted);
    padding: 24px;
  }
  .card h3 {
    margin: 6px 0 0;
    color: var(--text);
    font-size: 16px;
    font-weight: 600;
  }
  .card p {
    margin: 0 0 10px;
    font-size: 12.5px;
    word-break: break-word;
  }
  .row {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    justify-content: center;
  }
</style>
