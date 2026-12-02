<script>
  // Clock: small is an analog face; medium the time in rolling digits with two other cities; large a big face with
  // the cities you keep in the Clock app.
  import Analog from '../Analog.svelte';
  import Roll from '../Roll.svelte';
  import { tick } from '../../../lib/ticker.svelte.js';
  import { clock } from '../../../lib/clock.svelte.js';
  import { settings } from '../../../lib/state.svelte.js';

  let { size } = $props();
  const h24 = $derived(!!settings.home.h24);
  const now = $derived(new Date(Math.floor(tick.t / 1000) * 1000));
  const hm = $derived(now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: !h24 }).replace(/\s?[AP]M$/i, ''));
  const ampm = $derived(h24 ? '' : now.getHours() < 12 ? 'AM' : 'PM');
  const date = $derived(now.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' }));
  const city = (z) => z.split('/').pop().replace(/_/g, ' ');
  const zoneTime = (z) => new Date(tick.t).toLocaleTimeString([], { timeZone: z, hour: 'numeric', minute: '2-digit', hour12: !h24 });
  const diff = (z) => {
    const here = new Date(new Date(tick.t).toLocaleString('en-US')).getTime();
    const there = new Date(new Date(tick.t).toLocaleString('en-US', { timeZone: z })).getTime();
    const h = Math.round((there - here) / 3600e3);
    return h === 0 ? 'Same time' : `${h > 0 ? '+' : ''}${h} hr`;
  };
</script>

{#if size === 's'}
  <div class="wg s">
    <div class="face"><Analog /></div>
  </div>
{:else if size === 'm'}
  <div class="wg m">
    <div class="dig">
      <span class="time"><Roll text={hm} /><em>{ampm}</em></span>
      <span class="date">{date}</span>
    </div>
    <div class="zones">
      {#each clock.zones.slice(0, 2) as z (z)}
        <div class="zone">
          <div class="mini"><Analog zone={z} seconds={false} /></div>
          <b>{city(z)}</b>
          <span>{diff(z)}</span>
        </div>
      {/each}
    </div>
  </div>
{:else}
  <div class="wg l">
    <div class="big"><Analog /></div>
    <div class="list">
      {#each clock.zones.slice(0, 4) as z (z)}
        <div class="row"><b>{city(z)}</b><span>{diff(z)}</span><i>{zoneTime(z)}</i></div>
      {/each}
    </div>
  </div>
{/if}

<style>
  .s {
    display: grid;
    place-items: center;
  }
  .face {
    width: 100%;
    aspect-ratio: 1;
  }
  .m {
    flex-direction: row !important;
    align-items: center;
    gap: calc(var(--k) * 14px);
  }
  .dig {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }
  .time {
    display: flex;
    align-items: baseline;
    gap: calc(var(--k) * 6px);
    font-size: calc(var(--k) * 52px);
    font-weight: 250;
    letter-spacing: -0.03em;
    line-height: 1;
  }
  .time em {
    font-style: normal;
    font-size: calc(var(--k) * 15px);
    font-weight: 600;
    letter-spacing: 0;
    color: var(--muted);
  }
  .date {
    margin-top: calc(var(--k) * 8px);
    font-size: calc(var(--k) * 13px);
    font-weight: 550;
    color: var(--muted);
  }
  .zones {
    display: flex;
    gap: calc(var(--k) * 12px);
  }
  .zone {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
    width: calc(var(--k) * 66px);
  }
  .mini {
    width: calc(var(--k) * 58px);
    height: calc(var(--k) * 58px);
    margin-bottom: calc(var(--k) * 4px);
  }
  .zone b {
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: calc(var(--k) * 12px);
    font-weight: 650;
  }
  .zone span {
    font-size: calc(var(--k) * 11px);
    color: var(--faint);
  }
  .l {
    align-items: center;
    gap: calc(var(--k) * 16px);
  }
  .big {
    width: 62%;
    aspect-ratio: 1;
    margin-top: calc(var(--k) * 4px);
  }
  .list {
    align-self: stretch;
    display: flex;
    flex-direction: column;
    gap: calc(var(--k) * 6px);
  }
  .row {
    display: grid;
    grid-template-columns: 1fr auto auto;
    align-items: baseline;
    gap: calc(var(--k) * 10px);
    font-size: calc(var(--k) * 13px);
  }
  .row b {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-weight: 600;
  }
  .row span {
    font-size: calc(var(--k) * 11.5px);
    color: var(--faint);
  }
  .row i {
    font-style: normal;
    font-variant-numeric: tabular-nums;
    color: var(--muted);
  }
</style>
