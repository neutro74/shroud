<script>
  // Weather: now (small), the next hours (medium), and the week with each day's range (large).
  import { wx, place, startWeather, iconOf, kindOf, LABEL, hours } from '../../../lib/weathernow.svelte.js';
  import { settings } from '../../../lib/state.svelte.js';
  import { MapPin, Navigation, Cloud } from '@lucide/svelte';

  let { size } = $props();
  $effect(() => {
    settings.weather.places.length;
    settings.weather.current;
    startWeather();
  });
  const p = $derived(place());
  const d = $derived(wx.data);
  const r = Math.round;
  const Now = $derived(d ? iconOf(d.current.weather_code, d.current.is_day) : null);
  const hrs = $derived(d ? hours(6) : []);
  const days = $derived(d ? d.daily.time.slice(0, 5).map((t, i) => ({ t, lo: d.daily.temperature_2m_min[i], hi: d.daily.temperature_2m_max[i], code: d.daily.weather_code[i] })) : []);
  const lo = $derived(Math.min(...days.map((x) => x.lo)));
  const hi = $derived(Math.max(...days.map((x) => x.hi)));
  const hourLabel = (h) => (h.now ? 'Now' : new Date(h.t).toLocaleTimeString([], { hour: 'numeric' }).replace(' ', '').toLowerCase());
  const dayLabel = (t, i) => (i === 0 ? 'Today' : new Date(t + 'T12:00').toLocaleDateString([], { weekday: 'short' }));
</script>

<div class="wg {size}">
  {#if !p && wx.lost}
    <div class="none"><MapPin size="1.4em" strokeWidth={1.6} /><span>Add a place in Weather</span></div>
  {:else if !p || !d}
    <div class="none">
      <span class="throb"><i></i><Cloud size="1.5em" strokeWidth={1.5} /></span>
      <span>{p ? p.name : 'Finding where you are'}</span>
    </div>
  {:else}
    <div class="top">
      <div class="lft">
        <span class="pl">{p.name} <Navigation size="0.8em" fill="currentColor" /></span>
        <span class="t">{r(d.current.temperature_2m)}°</span>
      </div>
      {#if size !== 's'}
        <div class="rgt">
          <Now size="1.9em" strokeWidth={1.4} />
          <span class="c">{LABEL[kindOf(d.current.weather_code)]}</span>
          <span class="hl">H:{r(d.daily.temperature_2m_max[0])}° L:{r(d.daily.temperature_2m_min[0])}°</span>
        </div>
      {/if}
    </div>
    {#if size === 's'}
      <div class="sb">
        <Now size="1.3em" strokeWidth={1.5} />
        <span class="c">{LABEL[kindOf(d.current.weather_code)]}</span>
        <span class="hl">H:{r(d.daily.temperature_2m_max[0])}° L:{r(d.daily.temperature_2m_min[0])}°</span>
      </div>
    {:else}
      <div class="hrs">
        {#each hrs as h, i (h.t)}
          {@const I = iconOf(h.code, h.day)}
          <div class="hr" style:--i={i}><span>{hourLabel(h)}</span><I size="1.35em" strokeWidth={1.5} /><b>{r(h.temp)}°</b></div>
        {/each}
      </div>
      {#if size === 'l'}
        <div class="days">
          {#each days as x, i (x.t)}
            {@const I = iconOf(x.code)}
            <div class="day" style:--i={i}>
              <span class="dn">{dayLabel(x.t, i)}</span>
              <I size="1.25em" strokeWidth={1.5} />
              <span class="lo">{r(x.lo)}°</span>
              <span class="bar"><i style:left="{((x.lo - lo) / (hi - lo || 1)) * 100}%" style:right="{100 - ((x.hi - lo) / (hi - lo || 1)) * 100}%"></i></span>
              <span class="hi">{r(x.hi)}°</span>
            </div>
          {/each}
        </div>
      {/if}
    {/if}
  {/if}
</div>

<style>
  .wg {
    font-size: calc(var(--k) * 13px);
  }
  .none {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    color: var(--muted);
    text-align: center;
  }
  /* Loading: a cloud drifting inside a ring that turns. */
  .throb {
    position: relative;
    display: grid;
    place-items: center;
    width: calc(var(--k) * 58px);
    height: calc(var(--k) * 58px);
    margin-bottom: calc(var(--k) * 4px);
    color: var(--text);
  }
  .throb i {
    position: absolute;
    inset: 0;
    border-radius: 50%;
    border: 2px solid color-mix(in srgb, var(--text) 12%, transparent);
    border-top-color: var(--text);
    animation: spin 900ms linear infinite;
  }
  .throb :global(svg) {
    animation: bob 1.8s ease-in-out infinite;
  }
  @keyframes spin {
    to {
      transform: rotate(1turn);
    }
  }
  @keyframes bob {
    50% {
      transform: translateY(-3px);
    }
  }
  .top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
  }
  .lft {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }
  .pl {
    display: flex;
    align-items: center;
    gap: 4px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-weight: 650;
    font-size: calc(var(--k) * 14px);
  }
  .t {
    font-size: calc(var(--k) * 46px);
    font-weight: 250;
    letter-spacing: -0.03em;
    line-height: 1.05;
  }
  .rgt {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 2px;
    text-align: right;
  }
  .c {
    font-weight: 600;
  }
  .hl {
    color: var(--muted);
    font-weight: 550;
  }
  .sb {
    margin-top: auto;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .hrs {
    margin-top: auto;
    display: flex;
    justify-content: space-between;
  }
  .hr {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: calc(var(--k) * 6px);
    animation: rise 500ms var(--ease) both;
    animation-delay: calc(var(--i) * 40ms);
  }
  .hr span {
    font-size: calc(var(--k) * 11.5px);
    font-weight: 600;
    color: var(--muted);
  }
  .hr b {
    font-weight: 600;
  }
  .l .hrs {
    margin-top: calc(var(--k) * 16px);
  }
  .days {
    margin-top: auto;
    display: flex;
    flex-direction: column;
    gap: calc(var(--k) * 7px);
  }
  .day {
    display: grid;
    grid-template-columns: 3.6em 1.5em 2.2em 1fr 2.2em;
    align-items: center;
    gap: calc(var(--k) * 6px);
    animation: rise 500ms var(--ease) both;
    animation-delay: calc(200ms + var(--i) * 45ms);
  }
  .dn {
    font-weight: 600;
  }
  .lo {
    color: var(--muted);
    text-align: right;
  }
  .hi {
    font-weight: 600;
  }
  .bar {
    position: relative;
    height: calc(var(--k) * 4px);
    border-radius: 99px;
    background: color-mix(in srgb, var(--text) 12%, transparent);
  }
  .bar i {
    position: absolute;
    top: 0;
    bottom: 0;
    border-radius: 99px;
    background: linear-gradient(90deg, color-mix(in srgb, var(--text) 55%, transparent), var(--text));
  }
  @keyframes rise {
    from {
      opacity: 0;
      transform: translateY(6px);
    }
  }
</style>
