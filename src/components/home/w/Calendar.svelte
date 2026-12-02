<script>
  // Calendar: today (small), today and the month (medium), the month with your alarms and timers (large).
  import { tick } from '../../../lib/ticker.svelte.js';
  import { clock, leftOf, fmtMs } from '../../../lib/clock.svelte.js';
  import { AlarmClock, Timer } from '@lucide/svelte';

  let { size } = $props();
  const now = $derived(new Date(Math.floor(tick.t / 60000) * 60000));
  const wd = $derived(now.toLocaleDateString([], { weekday: 'long' }));
  const mon = $derived(now.toLocaleDateString([], { month: 'long' }));
  const days = $derived.by(() => {
    const first = new Date(now.getFullYear(), now.getMonth(), 1);
    const lead = first.getDay();
    const n = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    return [...Array(lead).fill(0), ...Array.from({ length: n }, (_, i) => i + 1)];
  });
  const heads = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  const pad = (n) => String(n).padStart(2, '0');
  const nextAlarm = $derived.by(() => {
    const on = clock.alarms.filter((a) => a.on);
    if (!on.length) return null;
    const mins = now.getHours() * 60 + now.getMinutes();
    return [...on].sort((a, b) => ((a.h * 60 + a.m - mins + 1440) % 1440) - ((b.h * 60 + b.m - mins + 1440) % 1440))[0];
  });
  const alarmLabel = (a) => new Date(2000, 0, 1, a.h, a.m).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
</script>

<div class="wg {size}">
  {#if size === 's'}
    <span class="wd">{wd}</span>
    <span class="num">{now.getDate()}</span>
    <span class="sub">{#if nextAlarm}<AlarmClock size="1em" /> {alarmLabel(nextAlarm)}{:else}No alarms set{/if}</span>
  {:else}
    <div class="cols">
      <div class="today">
        <span class="wd">{wd}</span>
        <span class="num">{now.getDate()}</span>
        {#if size === 'm'}<span class="sub">{#if nextAlarm}<AlarmClock size="1em" /> {alarmLabel(nextAlarm)}{:else}No alarms set{/if}</span>{/if}
      </div>
      <div class="month">
        <span class="mn">{mon}</span>
        <div class="grid">
          {#each heads as h, i (i)}<span class="hd">{h}</span>{/each}
          {#each days as d, i (i)}<span class="d" class:on={d === now.getDate()} class:we={i % 7 === 0 || i % 7 === 6}>{d || ''}</span>{/each}
        </div>
      </div>
    </div>
    {#if size === 'l'}
      <div class="items">
        {#each clock.timers as t (t.id)}
          <div class="it"><Timer size="1.1em" /><span>{t.label || 'Timer'}</span><b>{fmtMs(leftOf(t))}</b></div>
        {/each}
        {#each clock.alarms.filter((a) => a.on).slice(0, 4) as a (a.id)}
          <div class="it"><AlarmClock size="1.1em" /><span>{a.label || 'Alarm'}</span><b>{pad(a.h)}:{pad(a.m)}</b></div>
        {/each}
        {#if !clock.timers.length && !clock.alarms.some((a) => a.on)}<p class="none">No alarms or timers. Set them in Clock.</p>{/if}
      </div>
    {/if}
  {/if}
</div>

<style>
  .wg {
    font-size: calc(var(--k) * 13px);
  }
  .wd {
    font-size: calc(var(--k) * 12px);
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--text);
  }
  .num {
    font-size: calc(var(--k) * 54px);
    font-weight: 300;
    line-height: 1;
    letter-spacing: -0.04em;
  }
  .sub {
    margin-top: auto;
    display: flex;
    align-items: center;
    gap: 5px;
    color: var(--muted);
    font-weight: 550;
  }
  .cols {
    display: flex;
    gap: calc(var(--k) * 16px);
    min-height: 0;
  }
  .m .cols {
    flex: 1;
  }
  .today {
    display: flex;
    flex-direction: column;
    flex: none;
    width: 34%;
  }
  .month {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: calc(var(--k) * 4px);
  }
  .mn {
    font-size: calc(var(--k) * 12px);
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--muted);
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    row-gap: calc(var(--k) * 1px);
    text-align: center;
    font-size: calc(var(--k) * 10.5px);
    font-variant-numeric: tabular-nums;
  }
  .l .grid {
    font-size: calc(var(--k) * 12px);
    row-gap: calc(var(--k) * 5px);
  }
  .hd {
    font-weight: 700;
    color: var(--faint);
  }
  .d {
    display: grid;
    place-items: center;
    aspect-ratio: 1;
    max-height: calc(var(--k) * 19px);
    margin: 0 auto;
    border-radius: 50%;
    font-weight: 550;
  }
  .l .d {
    max-height: calc(var(--k) * 26px);
  }
  .d.we {
    color: var(--muted);
  }
  .d.on {
    background: var(--text);
    color: var(--bg);
    font-weight: 700;
  }
  .items {
    margin-top: auto;
    display: flex;
    flex-direction: column;
    gap: calc(var(--k) * 6px);
  }
  .it {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: calc(var(--k) * 7px) calc(var(--k) * 10px);
    border-radius: calc(var(--k) * 10px);
    background: color-mix(in srgb, var(--text) 7%, transparent);
  }
  .it span {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .it b {
    font-variant-numeric: tabular-nums;
  }
  .none {
    margin: 0;
    color: var(--faint);
  }
</style>
