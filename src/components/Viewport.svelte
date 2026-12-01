<script>
  import { isInternal, pageOf } from '../lib/pages.js';
  import { fade } from 'svelte/transition';
  import { session, settings, live, ui } from '../lib/state.svelte.js';
  import { activeTab, peekLive, navigate } from '../lib/tabs.svelte.js';
  import { HOME, hostOf } from '../lib/url.js';
  import Favicon from './ui/Favicon.svelte';
  import { ENGINES, prepare } from '../lib/engines.js';
  import TabFrame from './TabFrame.svelte';
  import Home from './Home.svelte';
  import InternalPage from './pages/InternalPage.svelte';
  import { TriangleAlert, RotateCw } from '@lucide/svelte';

  const tab = $derived(activeTab());
  const isHome = $derived(!tab || tab.url === HOME);
  const page = $derived(tab && isInternal(tab.url) && tab.url !== HOME ? pageOf(tab.url) : null);
  const state = $derived(tab ? peekLive(tab.id) : null);

  // Tabs that hold a page; asleep tabs are dropped from the DOM until they are opened again.
  const mounted = $derived(session.tabs.filter((t) => !isInternal(t.url) && live[t.id]?.awake));

  // Browser-style progress: creeps toward 90% while loading, then fills and fades out.
  let progress = $state(0);
  let showBar = $state(false);
  $effect(() => {
    const loading = !!state?.loading && !isHome && !page;
    if (loading) {
      showBar = true;
      if (progress >= 1) progress = 0;
      progress = Math.max(progress, 0.08);
      const t = setInterval(() => (progress += (0.9 - progress) * 0.07), 220);
      return () => clearInterval(t);
    }
    if (!showBar) return;
    progress = 1;
    const t = setTimeout(() => {
      showBar = false;
      progress = 0;
    }, 420);
    return () => clearTimeout(t);
  });

  const waiting = $derived(!isHome && !page && tab && state && !state.painted && !state.error);
  const host = $derived(tab ? hostOf(tab.url).replace(/^www\./, '') : '');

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
  {:else if page}
    <InternalPage {page} />
  {/if}

  {#if waiting}
    {#key tab.id}
      <div class="loader" transition:fade={{ duration: 260 }}>
        <div class="badge">
          <svg class="ring" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="29" /></svg>
          <Favicon url={tab.url} size={26} />
        </div>
        <span class="host">{host}</span>
        <span class="sub">{ui.engineStatus === 'starting' ? `Starting ${ENGINES[settings.engine].name}` : 'Loading'}</span>
      </div>
    {/key}
  {/if}

  <div class="bar" class:show={showBar} class:done={progress >= 1} aria-hidden="true">
    <i style:transform="scaleX({progress})"></i>
  </div>

  {#if state?.error && !isHome && !page}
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
    z-index: 7;
    pointer-events: none;
    opacity: 0;
    transition: opacity 260ms var(--ease) 160ms;
  }
  .bar.show {
    opacity: 1;
    transition-delay: 0s;
  }
  .bar.done {
    opacity: 0;
    transition-delay: 180ms;
  }
  .bar i {
    position: absolute;
    inset: 0;
    transform-origin: left;
    background: var(--accent);
    box-shadow: 0 0 8px color-mix(in srgb, var(--accent) 60%, transparent);
    border-radius: 0 2px 2px 0;
    transition: transform 240ms var(--ease);
  }
  .loader {
    position: absolute;
    inset: 0;
    z-index: 5;
    display: grid;
    place-content: center;
    justify-items: center;
    gap: 6px;
    background: var(--surface);
    animation: appear 320ms var(--ease) 140ms both;
  }
  @keyframes appear {
    from {
      opacity: 0;
      transform: translateY(4px);
    }
  }
  .badge {
    position: relative;
    display: grid;
    place-items: center;
    width: 64px;
    height: 64px;
    margin-bottom: 10px;
  }
  .badge :global(.fav),
  .badge :global(.blank) {
    border-radius: 6px;
  }
  .ring {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    animation: spin 0.9s linear infinite;
  }
  .ring circle {
    fill: none;
    stroke: var(--accent);
    stroke-width: 2;
    stroke-linecap: round;
    stroke-dasharray: 46 140;
  }
  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
  .badge::before {
    content: '';
    position: absolute;
    inset: 2px;
    border-radius: 50%;
    border: 2px solid var(--line);
  }
  .host {
    font-size: 14px;
    font-weight: 600;
    color: var(--text);
    max-width: 60vw;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .sub {
    font-size: 12px;
    color: var(--faint);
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
