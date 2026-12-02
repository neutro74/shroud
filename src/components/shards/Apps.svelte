<script>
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
    <header class="ab">
      <button class="back" onclick={() => (ui.app = null)}><ChevronLeft size={16} /> Apps</button>
      <div class="switch">
        {#each list as [id, a] (id)}
          <button class:on={id === current} onclick={() => openApp(id)} title={a.title}><a.icon size={16} strokeWidth={1.7} /></button>
        {/each}
      </div>
      <span class="title">{APPS[current].title}</span>
    </header>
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
  .ab {
    display: flex;
    align-items: center;
    gap: 12px;
    height: 46px;
    flex: none;
    padding: 0 12px 0 8px;
    margin: 0;
    border-bottom: 1px solid var(--line);
  }
  .back {
    display: flex;
    align-items: center;
    gap: 3px;
    height: 30px;
    padding: 0 10px 0 6px;
    border-radius: 9px;
    color: var(--muted);
    font-weight: 550;
  }
  .back:hover {
    background: var(--hover);
    color: var(--text);
  }
  .switch {
    display: flex;
    gap: 2px;
    padding: 3px;
    border-radius: 11px;
    background: var(--surface);
    border: 1px solid var(--line);
  }
  .switch button {
    display: grid;
    place-items: center;
    width: 30px;
    height: 26px;
    border-radius: 8px;
    color: var(--faint);
    transition:
      background var(--t-fast),
      color var(--t-fast);
  }
  .switch button:hover {
    color: var(--text);
  }
  .switch button.on {
    background: var(--raised);
    color: var(--text);
  }
  .title {
    margin-left: auto;
    color: var(--muted);
    font-size: 12.5px;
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
