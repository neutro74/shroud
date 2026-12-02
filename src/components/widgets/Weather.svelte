<script>
  import { settings } from '../../lib/state.svelte.js';
  import { relayFetch } from '../../lib/engines.js';
  import { openApp } from '../../lib/shards.js';
  import { api } from '../../lib/account.svelte.js';
  import { Sun, Moon, Cloud, CloudSun, CloudMoon, CloudFog, CloudDrizzle, CloudRain, CloudSnow, CloudLightning, MapPin } from '@lucide/svelte';

  let { size } = $props();
  const place = $derived(settings.weather.places[settings.weather.current] ?? settings.weather.places[0]);
  const imperial = $derived(settings.weather.units === 'auto' ? /^en-(US|LR|MM)$/i.test(navigator.language) : settings.weather.units === 'imperial');
  let data = $state(null);
  // No place yet: a rough one from your connection (the Pi looks it up), saved like one you chose in Weather.
  let guessed = false;
  let lost = $state(false);
  $effect(() => {
    if (place || guessed) return;
    guessed = true;
    api('GET', '/geo')
      .then((g) => {
        if (g?.lat == null) throw 0;
        if (!settings.weather.places.length) settings.weather.places = [{ name: g.name, region: g.region, lat: +g.lat.toFixed(3), lon: +g.lon.toFixed(3) }];
      })
      .catch(() => (lost = true));
  });

  $effect(() => {
    const p = place;
    const imp = imperial;
    if (!p) return;
    const load = async () => {
      const q = new URLSearchParams({ latitude: p.lat, longitude: p.lon, current: 'temperature_2m,weather_code,is_day', daily: 'temperature_2m_max,temperature_2m_min,weather_code', hourly: 'temperature_2m', forecast_days: '5', timezone: 'auto', ...(imp ? { temperature_unit: 'fahrenheit' } : {}) });
      try {
        const r = await relayFetch(`https://api.open-meteo.com/v1/forecast?${q}`, { accept: 'application/json', timeout: 20000 });
        if (r.status === 200) data = await r.json();
      } catch {}
    };
    load();
    const t = setInterval(load, 15 * 60_000);
    return () => clearInterval(t);
  });

  const KIND = (c) => (c === 0 ? 'clear' : c <= 2 ? 'partly' : c === 3 ? 'cloudy' : c <= 48 ? 'fog' : c <= 57 ? 'drizzle' : c <= 67 || (c >= 80 && c <= 82) ? 'rain' : c <= 77 || c === 85 || c === 86 ? 'snow' : 'storm');
  const LABEL = { clear: 'Clear', partly: 'Partly cloudy', cloudy: 'Cloudy', fog: 'Fog', drizzle: 'Drizzle', rain: 'Rain', snow: 'Snow', storm: 'Storms' };
  const icon = (c, day = 1) => ({ clear: day ? Sun : Moon, partly: day ? CloudSun : CloudMoon, cloudy: Cloud, fog: CloudFog, drizzle: CloudDrizzle, rain: CloudRain, snow: CloudSnow, storm: CloudLightning })[KIND(c)];
  const Now = $derived(data ? icon(data.current.weather_code, data.current.is_day) : Cloud);
  const r = Math.round;
  const day = (s, i) => (i === 0 ? 'Today' : new Date(s + 'T12:00').toLocaleDateString([], { weekday: 'short' }));
</script>

<button class="wx {size}" onclick={() => openApp('weather')}>
  {#if !place}
    <span class="none"><MapPin size={20} strokeWidth={1.6} />{lost ? 'Add a place in Weather' : 'Finding where you are…'}</span>
  {:else if data}
    <div class="top">
      <div>
        <span class="pl">{place.name}</span>
        <span class="t">{r(data.current.temperature_2m)}°</span>
      </div>
      <Now size={size === 's' ? 30 : 38} strokeWidth={1.4} />
    </div>
    <div class="cond">{LABEL[KIND(data.current.weather_code)]} · H {r(data.daily.temperature_2m_max[0])}° L {r(data.daily.temperature_2m_min[0])}°</div>
    {#if size !== 's'}
      <div class="days">
        {#each data.daily.time.slice(0, size === 'l' ? 5 : 4) as d, i (d)}
          {@const I = icon(data.daily.weather_code[i])}
          <div class="d"><span>{day(d, i)}</span><I size={16} strokeWidth={1.6} /><b>{r(data.daily.temperature_2m_max[i])}°</b></div>
        {/each}
      </div>
    {/if}
  {/if}
</button>

<style>
  .wx {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    text-align: left;
  }
  .none {
    margin: auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    color: var(--muted);
    font-size: 12.5px;
    text-align: center;
  }
  .top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
  }
  .pl {
    display: block;
    font-size: 12.5px;
    font-weight: 600;
    color: var(--muted);
  }
  .t {
    font-size: 44px;
    font-weight: 250;
    letter-spacing: -0.03em;
    line-height: 1.1;
  }
  .cond {
    font-size: 12px;
    color: var(--muted);
  }
  .days {
    display: flex;
    justify-content: space-between;
    margin-top: 10px;
    padding-top: 10px;
    border-top: 1px solid var(--line);
  }
  .d {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 5px;
    font-size: 11.5px;
    color: var(--muted);
  }
  .d b {
    color: var(--text);
    font-weight: 550;
  }
</style>
