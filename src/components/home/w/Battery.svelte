<script>
  // Battery: this device's charge as a ring, and whether it's charging (and how long it has left, when medium).
  import { Zap } from '@lucide/svelte';
  let { size } = $props();
  let b = $state(null);
  $effect(() => {
    let bat;
    const read = () => (b = { level: bat.level, charging: bat.charging, left: bat.charging ? bat.chargingTime : bat.dischargingTime });
    navigator.getBattery?.().then((x) => {
      bat = x;
      read();
      for (const e of ['levelchange', 'chargingchange', 'chargingtimechange', 'dischargingtimechange']) bat.addEventListener(e, read);
    });
    return () => {
      if (bat) for (const e of ['levelchange', 'chargingchange', 'chargingtimechange', 'dischargingtimechange']) bat.removeEventListener(e, read);
    };
  });
  const pct = $derived(b ? Math.round(b.level * 100) : 0);
  const C = 2 * Math.PI * 42;
  const leftText = $derived.by(() => {
    if (!b || !Number.isFinite(b.left) || !b.left) return b?.charging ? (pct === 100 ? 'Charged' : 'Charging') : 'On battery';
    const m = Math.round(b.left / 60);
    const t = m >= 60 ? `${Math.floor(m / 60)} hr ${m % 60} min` : `${m} min`;
    return b.charging ? `${t} until full` : `${t} left`;
  });
</script>

<div class="wg bt {size}">
  <div class="ring" class:low={pct <= 20 && !b?.charging}>
    <svg viewBox="0 0 100 100">
      <circle class="tr" cx="50" cy="50" r="42" />
      <circle class="fg" cx="50" cy="50" r="42" stroke-dasharray={C} stroke-dashoffset={C * (1 - (b?.level ?? 0))} />
    </svg>
    <span class="in">{#if b?.charging}<Zap size="0.9em" fill="currentColor" />{/if}{pct}%</span>
  </div>
  {#if size === 'm'}
    <div class="tx">
      <b>{b?.charging ? 'Charging' : 'This device'}</b>
      <span>{leftText}</span>
      <span class="bar"><i style:width="{pct}%"></i></span>
    </div>
  {:else}
    <span class="cap">{b?.charging ? 'Charging' : 'Battery'}</span>
  {/if}
</div>

<style>
  .bt {
    align-items: center;
    justify-content: center;
    gap: calc(var(--k) * 10px);
    font-size: calc(var(--k) * 13px);
  }
  .m {
    flex-direction: row !important;
    justify-content: flex-start;
    gap: calc(var(--k) * 18px);
  }
  .ring {
    position: relative;
    width: 62%;
    aspect-ratio: 1;
  }
  .m .ring {
    width: auto;
    height: 82%;
  }
  svg {
    width: 100%;
    height: 100%;
    transform: rotate(-90deg);
  }
  circle {
    fill: none;
    stroke-width: 9;
    stroke-linecap: round;
  }
  .tr {
    stroke: color-mix(in srgb, var(--text) 12%, transparent);
  }
  .fg {
    stroke: var(--text);
    transition: stroke-dashoffset 900ms var(--ease);
  }
  .low .fg {
    stroke: #ff6b6b;
  }
  .in {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 2px;
    font-size: calc(var(--k) * 20px);
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
  .cap {
    color: var(--muted);
    font-weight: 550;
  }
  .tx {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 3px;
  }
  .tx b {
    font-size: calc(var(--k) * 16px);
    font-weight: 650;
  }
  .tx span {
    color: var(--muted);
  }
  .bar {
    height: calc(var(--k) * 6px);
    margin-top: calc(var(--k) * 8px);
    border-radius: 99px;
    background: color-mix(in srgb, var(--text) 12%, transparent);
    overflow: hidden;
  }
  .bar i {
    display: block;
    height: 100%;
    border-radius: 99px;
    background: var(--text);
    transition: width 900ms var(--ease);
  }
</style>
