<script>
  // Timer: one tap starts a timer (the Clock app's, so it rings and shows there too); while one runs, its ring
  // counts down and a tap pauses it.
  import { clock, startTimer, pauseTimer, resumeTimer, cancelTimer, leftOf, fmtMs } from '../../../lib/clock.svelte.js';
  import { Play, Pause, X } from '@lucide/svelte';

  let { size } = $props();
  const PRESETS = [1, 5, 10, 25];
  const t = $derived(clock.timers[0] ?? null);
  const left = $derived(t ? leftOf(t) : 0);
  const frac = $derived(t ? left / t.dur : 1);
  const C = 2 * Math.PI * 44;
  const toggle = () => (t.paused ? resumeTimer(t) : pauseTimer(t));
</script>

<div class="wg tm {size}">
  {#if t || size === 'm'}
    <button class="ring" class:idle={!t} onclick={() => t && toggle()} aria-label={t ? (t.paused ? 'Resume' : 'Pause') : 'Timer'}>
      <svg viewBox="0 0 100 100">
        <circle class="tr" cx="50" cy="50" r="44" />
        <circle class="fg" cx="50" cy="50" r="44" stroke-dasharray={C} stroke-dashoffset={C * (1 - frac)} />
      </svg>
      <span class="in">
        <b>{t ? fmtMs(left) : '00:00'}</b>
        {#if t}<span class="st">{#if t.paused}<Play size="1em" fill="currentColor" />{:else}<Pause size="1em" fill="currentColor" />{/if}</span>{/if}
      </span>
    </button>
  {/if}
  {#if !t || size === 'm'}
    <div class="side">
      {#if size === 'm'}
        <span class="lbl">{t ? t.label || 'Timer' : 'Start a timer'}</span>
      {:else}
        <span class="lbl">Timer</span>
      {/if}
      <div class="presets">
        {#each PRESETS as m (m)}<button onclick={() => startTimer(m * 60_000, `${m} min`)}>{m}<em>min</em></button>{/each}
      </div>
      {#if t && size === 'm'}<button class="cancel" onclick={() => cancelTimer(t.id)}><X size="1em" /> Cancel</button>{/if}
    </div>
  {/if}
</div>

<style>
  .tm {
    font-size: calc(var(--k) * 13px);
  }
  .s {
    align-items: center;
    justify-content: center;
  }
  .m {
    flex-direction: row !important;
    align-items: center;
    gap: calc(var(--k) * 16px);
  }
  .ring {
    position: relative;
    width: 86%;
    aspect-ratio: 1;
    transition: transform 220ms var(--spring);
  }
  .m .ring {
    width: auto;
    height: 92%;
  }
  .ring:active {
    transform: scale(0.95);
  }
  svg {
    width: 100%;
    height: 100%;
    transform: rotate(-90deg);
  }
  circle {
    fill: none;
    stroke-width: 7;
    stroke-linecap: round;
  }
  .tr {
    stroke: color-mix(in srgb, var(--text) 12%, transparent);
  }
  .fg {
    stroke: var(--text);
    transition: stroke-dashoffset 260ms linear;
  }
  .idle .fg {
    stroke: transparent;
  }
  .in {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
  }
  .in b {
    font-size: calc(var(--k) * 22px);
    font-weight: 500;
    font-variant-numeric: tabular-nums;
    letter-spacing: -0.02em;
  }
  .st {
    color: var(--muted);
    font-size: calc(var(--k) * 12px);
  }
  .side {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: calc(var(--k) * 8px);
    width: 100%;
  }
  .s .side {
    height: 100%;
  }
  .lbl {
    font-size: calc(var(--k) * 12px);
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--muted);
  }
  .presets {
    flex: 1;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: calc(var(--k) * 6px);
  }
  .m .presets {
    flex: none;
    grid-template-columns: repeat(4, 1fr);
  }
  .presets button {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    border-radius: calc(var(--k) * 14px);
    background: color-mix(in srgb, var(--text) 8%, transparent);
    font-size: calc(var(--k) * 17px);
    font-weight: 600;
    line-height: 1.1;
    min-height: calc(var(--k) * 40px);
    transition:
      background var(--t-fast),
      transform 200ms var(--spring);
  }
  .presets button:hover {
    background: color-mix(in srgb, var(--text) 14%, transparent);
  }
  .presets button:active {
    transform: scale(0.94);
  }
  .presets em {
    font-style: normal;
    font-size: calc(var(--k) * 10.5px);
    font-weight: 550;
    color: var(--muted);
  }
  .cancel {
    display: flex;
    align-items: center;
    gap: 6px;
    align-self: flex-start;
    color: var(--muted);
  }
  .cancel:hover {
    color: var(--text);
  }
</style>
