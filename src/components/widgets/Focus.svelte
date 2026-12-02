<script>
  import { blipDone } from './chime.js';
  import { Play, Pause, RotateCcw } from '@lucide/svelte';
  let { size } = $props();
  const LENGTHS = [5, 15, 25, 50];
  let minutes = $state(25);
  let left = $state(25 * 60);
  let running = $state(false);
  let end = 0;
  $effect(() => {
    if (!running) return;
    end = Date.now() + left * 1000;
    const t = setInterval(() => {
      left = Math.max(0, Math.round((end - Date.now()) / 1000));
      if (!left) {
        running = false;
        blipDone();
      }
    }, 250);
    return () => clearInterval(t);
  });
  const frac = $derived(1 - left / (minutes * 60));
  const mm = $derived(String(Math.floor(left / 60)).padStart(2, '0'));
  const ss = $derived(String(left % 60).padStart(2, '0'));
  function set(m) {
    minutes = m;
    left = m * 60;
    running = false;
  }
</script>

<div class="fw {size}">
  <div class="ring">
    <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" class="bg" /><circle cx="50" cy="50" r="44" class="fg" style:stroke-dashoffset={276.5 * (1 - frac)} /></svg>
    <div class="tm">{mm}:{ss}</div>
  </div>
  <div class="side">
    {#if size !== 's'}
      <div class="lens">{#each LENGTHS as m (m)}<button class:on={minutes === m} onclick={() => set(m)}>{m}</button>{/each}</div>
    {/if}
    <div class="ctl">
      <button class="main" onclick={() => (left ? (running = !running) : set(minutes))} aria-label={running ? 'Pause' : 'Start'}>
        {#if running}<Pause size={15} fill="currentColor" />{:else}<Play size={15} fill="currentColor" />{/if}
      </button>
      <button onclick={() => set(minutes)} aria-label="Reset"><RotateCcw size={14} /></button>
    </div>
  </div>
</div>

<style>
  .fw {
    height: 100%;
    display: flex;
    align-items: center;
    gap: 18px;
  }
  .fw.s {
    flex-direction: column;
    gap: 8px;
    justify-content: center;
  }
  .ring {
    position: relative;
    width: 104px;
    height: 104px;
    flex: none;
  }
  .s .ring {
    width: 92px;
    height: 92px;
  }
  svg {
    width: 100%;
    height: 100%;
    transform: rotate(-90deg);
  }
  circle {
    fill: none;
    stroke-width: 5;
  }
  .bg {
    stroke: var(--line);
  }
  .fg {
    stroke: var(--text);
    stroke-linecap: round;
    stroke-dasharray: 276.5;
    transition: stroke-dashoffset 300ms linear;
  }
  .tm {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    font-size: 20px;
    font-weight: 300;
    font-variant-numeric: tabular-nums;
  }
  .side {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .lens {
    display: flex;
    gap: 4px;
  }
  .lens button {
    width: 34px;
    height: 26px;
    border-radius: 8px;
    color: var(--muted);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
  }
  .lens button.on {
    background: var(--hover);
    color: var(--text);
  }
  .ctl {
    display: flex;
    gap: 6px;
  }
  .ctl button {
    display: grid;
    place-items: center;
    width: 34px;
    height: 34px;
    border-radius: 11px;
    background: var(--surface2);
    color: var(--muted);
  }
  .ctl .main {
    background: var(--text);
    color: var(--bg);
  }
</style>
