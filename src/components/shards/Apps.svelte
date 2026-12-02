<script>
  import { tip } from '../../lib/tooltip.js';
  // The Apps Shard: a quiet grid of apps; one opens in place, with a bar to switch or go back.
  import { fly, fade, scale } from 'svelte/transition';
  import { cubicOut } from 'svelte/easing';
  import { ui } from '../../lib/state.svelte.js';
  import { account } from '../../lib/account.svelte.js';
  import { APPS, openApp } from '../../lib/shards.js';
  import AI from '../pages/AI.svelte';
  import Calculator from '../pages/Calculator.svelte';
  import Weather from '../pages/Weather.svelte';
  import Code from '../pages/Code.svelte';
  import Html from '../pages/Html.svelte';
  import YouTube from '../pages/YouTube.svelte';
  import { ChevronLeft, Search } from '@lucide/svelte';

  const VIEWS = { ai: AI, calculator: Calculator, weather: Weather, code: Code, html: Html, youtube: YouTube };
  const list = $derived(Object.entries(APPS).filter(([, a]) => !a.feature || account.features?.[a.feature] !== false));
  let q = $state('');
  const shown = $derived(list.filter(([, a]) => !q || (a.title + ' ' + a.desc).toLowerCase().includes(q.toLowerCase())));
  const current = $derived(ui.app && VIEWS[ui.app] ? ui.app : null);
  const View = $derived(current ? VIEWS[current] : null);
</script>

{#if View}
  <div class="app" in:scale={{ start: 0.97, duration: 320, easing: cubicOut, opacity: 0 }}>
    <!-- Back to the apps: a small tab on the left edge, faint until the pointer comes near. -->
    <div class="edge-back">
      <button onclick={() => (ui.app = null)} use:tip={{ label: 'All apps', side: 'right' }}><ChevronLeft size={16} strokeWidth={2} /></button>
    </div>
    <div class="view">
      {#key current}
        <div class="vi" in:fade={{ duration: 200 }}><View /></div>
      {/key}
    </div>
  </div>
{:else}
  <div class="grid-wrap" in:fade={{ duration: 220 }}>
    <div class="inner">
      <header>
        <h1>Apps</h1>
        <label class="srch"><Search size={15} /><input bind:value={q} placeholder="Find an app" /></label>
      </header>
      <div class="grid">
        {#each shown as [id, a], i (id)}
          <button class="tile" style:--i={i} onclick={() => openApp(id)}>
            <span class="ic"><a.icon size={26} strokeWidth={1.5} /></span>
            <b>{a.title}</b>
            <em>{a.desc}</em>
          </button>
        {/each}
      </div>
    </div>
  </div>
{/if}

<style>
  .grid-wrap {
    position: absolute;
    inset: 0;
    overflow-y: auto;
  }
  .inner {
    max-width: 920px;
    margin: 0 auto;
    padding: 52px 32px 60px;
  }
  header {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 20px;
    margin-bottom: 26px;
  }
  h1 {
    margin: 0;
    font-size: 28px;
    font-weight: 700;
    letter-spacing: -0.02em;
  }
  .srch {
    display: flex;
    align-items: center;
    gap: 9px;
    width: 240px;
    height: 38px;
    padding: 0 12px;
    border-radius: 12px;
    background: var(--surface);
    border: 1px solid var(--line);
    color: var(--faint);
  }
  .srch input {
    flex: 1;
    min-width: 0;
    background: none;
    border: 0;
    outline: none;
    color: var(--text);
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 12px;
  }
  /* Monochrome tiles: one neutral surface, a line icon, a soft lift on hover. */
  .tile {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 3px;
    padding: 18px;
    border-radius: 20px;
    background: var(--surface);
    border: 1px solid var(--line);
    text-align: left;
    animation: rise 480ms var(--ease) both;
    animation-delay: calc(var(--i) * 35ms);
    transition:
      transform 320ms var(--spring),
      border-color var(--t),
      background var(--t);
  }
  @keyframes rise {
    from {
      opacity: 0;
      transform: translateY(12px);
    }
  }
  .tile:hover {
    transform: translateY(-3px);
    background: var(--surface2);
    border-color: color-mix(in srgb, var(--text) 16%, transparent);
  }
  .tile:active {
    transform: scale(0.98);
  }
  .ic {
    display: grid;
    place-items: center;
    width: 52px;
    height: 52px;
    margin-bottom: 12px;
    border-radius: 16px;
    background: linear-gradient(160deg, color-mix(in srgb, var(--text) 10%, transparent), color-mix(in srgb, var(--text) 3%, transparent));
    border: 1px solid var(--line);
    color: var(--text);
    transition: transform 380ms var(--spring);
  }
  .tile:hover .ic {
    transform: scale(1.06) rotate(-4deg);
  }
  b {
    font-size: 15px;
    font-weight: 650;
  }
  em {
    font-style: normal;
    font-size: 12.5px;
    color: var(--muted);
  }
  .app {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
  }
  .edge-back {
    position: absolute;
    left: 0;
    top: 50%;
    z-index: 40;
    width: 44px;
    height: 120px;
    margin-top: -60px;
    display: flex;
    align-items: center;
  }
  .edge-back button {
    display: grid;
    place-items: center;
    width: 22px;
    height: 56px;
    border-radius: 0 14px 14px 0;
    background: color-mix(in srgb, var(--surface2) 90%, transparent);
    color: var(--text);
    opacity: 0.18;
    transform: translateX(-6px);
    transition:
      opacity 240ms var(--ease),
      transform 320ms var(--spring),
      width 320ms var(--spring);
  }
  .edge-back:hover button {
    opacity: 1;
    transform: none;
    width: 30px;
  }
  .view {
    position: relative;
    flex: 1;
    min-height: 0;
  }
  .vi {
    position: absolute;
    inset: 0;
  }
</style>
