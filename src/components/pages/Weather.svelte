<script>
  import { tip } from '../../lib/tooltip.js';
  // shroud://weather: forecasts from Open-Meteo, fetched through the relay. Saved places sync with the account.
  import { fly, fade, slide } from 'svelte/transition';
  import { flip } from 'svelte/animate';
  import { cubicOut } from 'svelte/easing';
  import { settings, toast } from '../../lib/state.svelte.js';
  import { relayFetch } from '../../lib/engines.js';
  import { api } from '../../lib/account.svelte.js';
  import Effect from '../profile/Effect.svelte';
  import { Search, Sun, Moon, Cloud, CloudSun, CloudMoon, CloudFog, CloudDrizzle, CloudRain, CloudSnow, CloudLightning, Wind, Droplets, Gauge, Eye, Sunrise, Sunset, Thermometer, Umbrella, Plus, X, MapPin, Star, LocateFixed } from '@lucide/svelte';

  const imperialByDefault = /^en-(US|LR|MM)$/i.test(navigator.language);
  const imperial = $derived(settings.weather.units === 'auto' ? imperialByDefault : settings.weather.units === 'imperial');

  let q = $state('');
  let results = $state([]);
  let place = $state(settings.weather.places[settings.weather.current] ?? null);
  let data = $state(null);
  let loading = $state(false);
  let error = $state('');

  const json = async (url) => {
    const r = await relayFetch(url, { accept: 'application/json', timeout: 20000 });
    if (r.status !== 200) throw new Error(`The weather service answered ${r.status}`);
    return r.json();
  };

  $effect(() => {
    const term = q.trim();
    if (term.length < 2) return void (results = []);
    const t = setTimeout(async () => {
      try {
        const r = await json(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(term)}&count=6&language=en`);
        results = (r.results ?? []).map((g) => ({ name: g.name, region: [g.admin1, g.country].filter(Boolean).join(', '), lat: g.latitude, lon: g.longitude, tz: g.timezone }));
      } catch {}
    }, 220);
    return () => clearTimeout(t);
  });

  async function load(p) {
    if (!p) return;
    loading = true;
    error = '';
    try {
      const params = new URLSearchParams({
        latitude: p.lat,
        longitude: p.lon,
        current: 'temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,wind_direction_10m,precipitation,pressure_msl,is_day,visibility,uv_index',
        hourly: 'temperature_2m,weather_code,precipitation_probability,is_day',
        daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset,uv_index_max',
        timezone: 'auto',
        forecast_days: '8',
        ...(imperial ? { temperature_unit: 'fahrenheit', wind_speed_unit: 'mph', precipitation_unit: 'inch' } : {}),
      });
      data = await json(`https://api.open-meteo.com/v1/forecast?${params}`);
    } catch (e) {
      error = e.message;
    } finally {
      loading = false;
    }
  }
  $effect(() => {
    imperial;
    load(place);
  });

  function choose(p) {
    place = p;
    q = '';
    results = [];
  }
  const saved = $derived(settings.weather.places);
  const isSaved = $derived(place && saved.some((s) => s.lat === place.lat && s.lon === place.lon));
  function toggleSave() {
    if (isSaved) settings.weather.places = saved.filter((s) => !(s.lat === place.lat && s.lon === place.lon));
    else settings.weather.places = [...saved, $state.snapshot(place)];
  }
  // The browser's location if it will share it; otherwise the Pi's rough guess from your connection.
  let locating = $state(false);
  async function locate() {
    locating = true;
    const fromIp = async () => {
      try {
        const g = await api('GET', '/geo');
        choose({ name: g.name, region: g.region, lat: +g.lat.toFixed(3), lon: +g.lon.toFixed(3) });
      } catch (e) {
        toast('Couldn’t find your location. Search for your city instead.', { icon: 'alert' });
      }
    };
    try {
      if (!navigator.geolocation) return await fromIp();
      await new Promise((resolve) =>
        navigator.geolocation.getCurrentPosition(
          (pos) => (choose({ name: 'Your location', region: '', lat: +pos.coords.latitude.toFixed(3), lon: +pos.coords.longitude.toFixed(3) }), resolve()),
          () => fromIp().then(resolve),
          { timeout: 8000, maximumAge: 600_000 },
        ),
      );
    } finally {
      locating = false;
    }
  }

  /* ----- display ----- */
  const KIND = (code) =>
    code === 0 ? 'clear' : code <= 2 ? 'partly' : code === 3 ? 'cloudy' : code <= 48 ? 'fog' : code <= 57 ? 'drizzle' : code <= 67 || (code >= 80 && code <= 82) ? 'rain' : code <= 77 || code === 85 || code === 86 ? 'snow' : 'storm';
  const LABEL = { clear: 'Clear', partly: 'Partly cloudy', cloudy: 'Cloudy', fog: 'Fog', drizzle: 'Drizzle', rain: 'Rain', snow: 'Snow', storm: 'Thunderstorm' };
  const icon = (code, day = true) => {
    const k = KIND(code);
    return { clear: day ? Sun : Moon, partly: day ? CloudSun : CloudMoon, cloudy: Cloud, fog: CloudFog, drizzle: CloudDrizzle, rain: CloudRain, snow: CloudSnow, storm: CloudLightning }[k];
  };
  // Shades of grey for the sky: lighter and clearer in fair weather, heavier in storms, deep at night.
  const SKY = {
    clear: ['#3a3d4a', '#6e7282'],
    partly: ['#33363f', '#5e6270'],
    cloudy: ['#2c2e35', '#4e515b'],
    fog: ['#34363c', '#5a5c63'],
    drizzle: ['#23252c', '#3f424b'],
    rain: ['#1b1d23', '#363941'],
    snow: ['#43454c', '#7c7f88'],
    storm: ['#121318', '#2a2c34'],
  };
  const NIGHT = ['#08090d', '#1d1f27'];

  const cur = $derived(data?.current);
  const NowIcon = $derived(cur ? icon(cur.weather_code, cur.is_day) : Sun);
  const kind = $derived(cur ? KIND(cur.weather_code) : 'clear');
  const sky = $derived(cur ? (cur.is_day ? SKY[kind] : kind === 'clear' || kind === 'partly' ? NIGHT : SKY[kind].map((c) => `color-mix(in srgb, ${c} 55%, #05070f)`)) : ['#1a1d29', '#2a2e40']);
  const effect = $derived(kind === 'rain' || kind === 'drizzle' || kind === 'storm' ? 'rain' : kind === 'snow' ? 'snow' : cur && !cur.is_day && (kind === 'clear' || kind === 'partly') ? 'stars' : 'none');
  const T = $derived(imperial ? '°' : '°');
  const r = (n) => Math.round(n);

  const hours = $derived.by(() => {
    if (!data) return [];
    const now = Date.now();
    const out = [];
    for (let i = 0; i < data.hourly.time.length && out.length < 24; i++) {
      const t = new Date(data.hourly.time[i]).getTime();
      if (t < now - 3600_000) continue;
      out.push({ t: data.hourly.time[i], temp: data.hourly.temperature_2m[i], code: data.hourly.weather_code[i], pop: data.hourly.precipitation_probability[i], day: data.hourly.is_day[i] });
    }
    return out;
  });
  const days = $derived.by(() => {
    if (!data) return [];
    const d = data.daily;
    const lo = Math.min(...d.temperature_2m_min);
    const hi = Math.max(...d.temperature_2m_max);
    return d.time.map((t, i) => ({ t, code: d.weather_code[i], min: d.temperature_2m_min[i], max: d.temperature_2m_max[i], pop: d.precipitation_probability_max[i], lo, hi }));
  });
  const hm = (s) => new Date(s).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  const hourLabel = (s, i) => (i === 0 ? 'Now' : new Date(s).toLocaleTimeString([], { hour: 'numeric' }));
  const dayLabel = (s, i) => (i === 0 ? 'Today' : new Date(s + 'T12:00').toLocaleDateString([], { weekday: 'short' }));
  const compass = (deg) => ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][Math.round(deg / 45) % 8];
</script>

<div class="wx" style:--s1={sky[0]} style:--s2={sky[1]}>
  <div class="bg"></div>
  {#key effect}<div class="fx" in:fade={{ duration: 800 }}><Effect effect={effect} colors={['#ffffff', '#ffffff']} /></div>{/key}

  <div class="scroll"><div class="inner">
    <div class="top">
      <div class="search">
        <Search size={16} />
        <input bind:value={q} placeholder="Search for a city" />
        <button class="loc" class:busy={locating} onclick={locate} use:tip={'Use my location'}><LocateFixed size={16} /></button>
        {#if results.length}
          <div class="drop" transition:fly={{ y: -6, duration: 180 }}>
            {#each results as p (p.lat + ',' + p.lon)}
              <button onclick={() => choose(p)}><MapPin size={14} /><b>{p.name}</b><span>{p.region}</span></button>
            {/each}
          </div>
        {/if}
      </div>
      <div class="units">
        <button class:on={!imperial} onclick={() => (settings.weather.units = 'metric')}>°C</button>
        <button class:on={imperial} onclick={() => (settings.weather.units = 'imperial')}>°F</button>
      </div>
    </div>

    {#if saved.length}
      <div class="places">
        {#each saved as p, i (p.lat + ',' + p.lon)}
          <button class="pl" class:on={place && p.lat === place.lat && p.lon === place.lon} onclick={() => ((place = p), (settings.weather.current = i))} animate:flip={{ duration: 240 }}>{p.name}</button>
        {/each}
      </div>
    {/if}

    {#if !place}
      <div class="empty" in:fade>
        <CloudSun size={56} strokeWidth={1.2} />
        <h2>Search for a place</h2>
        <p>Or use your location.</p>
      </div>
    {:else if error}
      <div class="empty" in:fade><h2>Couldn’t get the weather</h2><p>{error}</p></div>
    {:else if !data}
      <div class="empty"><span class="spin"></span></div>
    {:else}
      {#key place.lat + ',' + place.lon + imperial}
        <div class="hero" in:fly={{ y: 14, duration: 520, easing: cubicOut }}>
          <div class="where">
            <h1>{place.name}</h1>
            <button class="star" class:on={isSaved} onclick={toggleSave} aria-label={isSaved ? 'Remove place' : 'Save place'}><Star size={18} fill={isSaved ? 'currentColor' : 'none'} /></button>
          </div>
          {#if place.region}<p class="region">{place.region}</p>{/if}
          <div class="now">
            <span class="bigi"><NowIcon size={64} strokeWidth={1.3} /></span>
            <span class="temp">{r(cur.temperature_2m)}<sup>{T}</sup></span>
          </div>
          <p class="cond">{LABEL[kind]} · Feels like {r(cur.apparent_temperature)}{T}</p>
          <p class="hl">H {r(days[0].max)}{T} · L {r(days[0].min)}{T}</p>
        </div>

        <div class="cards" in:fly={{ y: 20, duration: 560, delay: 80, easing: cubicOut }}>
          <section class="card hours">
            <h4>Next 24 hours</h4>
            <div class="hrow">
              {#each hours as h, i (h.t)}
                {@const I = icon(h.code, h.day)}
                <div class="hr">
                  <span class="ht">{hourLabel(h.t, i)}</span>
                  <I size={22} strokeWidth={1.6} />
                  <span class="hp">{h.pop >= 20 ? `${h.pop}%` : ''}</span>
                  <b>{r(h.temp)}{T}</b>
                </div>
              {/each}
            </div>
          </section>

          <section class="card days">
            <h4>This week</h4>
            {#each days as d, i (d.t)}
              {@const I = icon(d.code)}
              <div class="dr">
                <span class="dn">{dayLabel(d.t, i)}</span>
                <I size={20} strokeWidth={1.6} />
                <span class="dp">{d.pop >= 20 ? `${d.pop}%` : ''}</span>
                <span class="lo">{r(d.min)}{T}</span>
                <span class="bar"><i style:left="{((d.min - d.lo) / (d.hi - d.lo || 1)) * 100}%" style:right="{100 - ((d.max - d.lo) / (d.hi - d.lo || 1)) * 100}%"></i></span>
                <span class="hi">{r(d.max)}{T}</span>
              </div>
            {/each}
          </section>

          <section class="grid">
            {#each [[Wind, 'Wind', `${r(cur.wind_speed_10m)} ${imperial ? 'mph' : 'km/h'} ${compass(cur.wind_direction_10m)}`], [Droplets, 'Humidity', `${cur.relative_humidity_2m}%`], [Sun, 'UV index', `${Math.round(cur.uv_index ?? data.daily.uv_index_max[0] ?? 0)}`], [Umbrella, 'Rain chance', `${days[0].pop ?? 0}%`], [Sunrise, 'Sunrise', hm(data.daily.sunrise[0])], [Sunset, 'Sunset', hm(data.daily.sunset[0])], [Gauge, 'Pressure', `${r(cur.pressure_msl)} hPa`], [Eye, 'Visibility', `${imperial ? r(cur.visibility / 1609) + ' mi' : r(cur.visibility / 1000) + ' km'}`]] as [I, label, value] (label)}
              <div class="tile">
                <span class="tl"><I size={14} /> {label}</span>
                <b>{value}</b>
              </div>
            {/each}
          </section>
        </div>
      {/key}
    {/if}
    <p class="src">Weather from Open-Meteo</p>
  </div></div>
</div>

<style>
  .wx {
    position: absolute;
    inset: 0;
    overflow: hidden;
    color: #fff;
    isolation: isolate;
  }
  .scroll {
    position: absolute;
    inset: 0;
    overflow-y: auto;
  }
  .bg {
    position: absolute;
    inset: 0;
    z-index: -2;
    background: linear-gradient(170deg, var(--s1), var(--s2));
    transition: background 1.2s var(--ease);
  }
  .fx {
    position: absolute;
    inset: 0;
    z-index: -1;
    opacity: 0.8;
  }
  .inner {
    max-width: 860px;
    margin: 0 auto;
    padding: 28px 28px 40px;
  }
  .top {
    display: flex;
    gap: 10px;
  }
  .search {
    position: relative;
    flex: 1;
    display: flex;
    align-items: center;
    gap: 10px;
    height: 44px;
    padding: 0 6px 0 14px;
    border-radius: 14px;
    background: rgba(255, 255, 255, 0.14);
    border: 1px solid rgba(255, 255, 255, 0.18);
    backdrop-filter: blur(16px);
  }
  .search input {
    flex: 1;
    min-width: 0;
    background: none;
    border: 0;
    outline: none;
    color: #fff;
    font-size: 14px;
  }
  .search input::placeholder {
    color: rgba(255, 255, 255, 0.65);
  }
  .loc {
    display: grid;
    place-items: center;
    width: 34px;
    height: 34px;
    border-radius: 10px;
  }
  .loc:hover {
    background: rgba(255, 255, 255, 0.15);
  }
  .loc.busy {
    animation: spin 1s linear infinite;
  }
  .drop {
    position: absolute;
    left: 0;
    right: 0;
    top: 50px;
    z-index: 10;
    padding: 6px;
    border-radius: 14px;
    background: rgba(20, 24, 36, 0.92);
    border: 1px solid rgba(255, 255, 255, 0.12);
    backdrop-filter: blur(16px);
    box-shadow: 0 20px 40px -10px rgba(0, 0, 0, 0.5);
  }
  .drop button {
    display: flex;
    align-items: center;
    gap: 9px;
    width: 100%;
    padding: 9px 10px;
    border-radius: 9px;
    text-align: left;
  }
  .drop button:hover {
    background: rgba(255, 255, 255, 0.1);
  }
  .drop span {
    color: rgba(255, 255, 255, 0.6);
    font-size: 12.5px;
  }
  .units {
    display: flex;
    padding: 3px;
    border-radius: 14px;
    background: rgba(255, 255, 255, 0.14);
    border: 1px solid rgba(255, 255, 255, 0.18);
  }
  .units button {
    width: 44px;
    border-radius: 11px;
    font-weight: 600;
    color: rgba(255, 255, 255, 0.7);
  }
  .units button.on {
    background: rgba(255, 255, 255, 0.9);
    color: #1a2233;
  }
  .places {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
    margin-top: 12px;
  }
  .pl {
    height: 30px;
    padding: 0 13px;
    border-radius: 99px;
    background: rgba(255, 255, 255, 0.12);
    font-weight: 550;
    font-size: 12.5px;
    transition: background var(--t-fast);
  }
  .pl.on {
    background: rgba(255, 255, 255, 0.9);
    color: #1a2233;
  }
  .empty {
    display: grid;
    justify-items: center;
    gap: 6px;
    padding: 100px 0;
    color: rgba(255, 255, 255, 0.85);
  }
  .empty h2 {
    margin: 10px 0 0;
  }
  .empty p {
    margin: 0;
    opacity: 0.75;
  }
  .spin {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    border: 2.5px solid rgba(255, 255, 255, 0.25);
    border-top-color: #fff;
    animation: spin 800ms linear infinite;
  }
  @keyframes spin {
    to {
      transform: rotate(1turn);
    }
  }
  .hero {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 34px 0 24px;
    text-shadow: 0 2px 20px rgba(0, 0, 0, 0.2);
  }
  .where {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  h1 {
    margin: 0;
    font-size: 30px;
    font-weight: 650;
  }
  .star {
    display: grid;
    place-items: center;
    width: 34px;
    height: 34px;
    border-radius: 10px;
    color: rgba(255, 255, 255, 0.75);
    transition: transform 300ms var(--spring);
  }
  .star:hover {
    background: rgba(255, 255, 255, 0.14);
  }
  .star.on {
    color: #fff;
  }
  .star:active {
    transform: scale(0.85);
  }
  .region {
    margin: 2px 0 0;
    opacity: 0.75;
  }
  .now {
    display: flex;
    align-items: center;
    gap: 14px;
    margin: 10px 0 2px;
  }
  .bigi {
    animation: bob 5s ease-in-out infinite;
  }
  @keyframes bob {
    50% {
      transform: translateY(-6px);
    }
  }
  .temp {
    font-size: 96px;
    font-weight: 200;
    letter-spacing: -0.04em;
    line-height: 1;
  }
  .temp sup {
    font-size: 40px;
    vertical-align: top;
    position: relative;
    top: 10px;
  }
  .cond {
    margin: 4px 0 0;
    font-size: 16px;
    font-weight: 500;
  }
  .hl {
    margin: 2px 0 0;
    opacity: 0.8;
  }
  .cards {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .card {
    padding: 14px 16px;
    border-radius: 20px;
    background: rgba(10, 16, 30, 0.22);
    border: 1px solid rgba(255, 255, 255, 0.14);
    backdrop-filter: blur(18px);
  }
  .card h4 {
    margin: 0 0 10px;
    font-size: 12px;
    font-weight: 650;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    opacity: 0.7;
  }
  .hrow {
    display: flex;
    gap: 4px;
    overflow-x: auto;
    padding-bottom: 4px;
  }
  .hr {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    min-width: 52px;
    padding: 6px 0;
  }
  .ht {
    font-size: 12px;
    opacity: 0.8;
  }
  .hp {
    height: 12px;
    font-size: 10.5px;
    color: rgba(255, 255, 255, 0.7);
  }
  .hr b {
    font-weight: 600;
  }
  .dr {
    display: grid;
    grid-template-columns: 64px 26px 40px 42px 1fr 42px;
    align-items: center;
    gap: 10px;
    padding: 8px 0;
  }
  .dr + .dr {
    border-top: 1px solid rgba(255, 255, 255, 0.1);
  }
  .dn {
    font-weight: 550;
  }
  .dp {
    font-size: 12px;
    color: rgba(255, 255, 255, 0.7);
  }
  .lo {
    text-align: right;
    opacity: 0.7;
  }
  .hi {
    font-weight: 600;
  }
  .bar {
    position: relative;
    height: 5px;
    border-radius: 99px;
    background: rgba(255, 255, 255, 0.15);
  }
  .bar i {
    position: absolute;
    top: 0;
    bottom: 0;
    border-radius: 99px;
    background: linear-gradient(90deg, rgba(255, 255, 255, 0.45), #fff);
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 12px;
  }
  .tile {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 14px;
    border-radius: 18px;
    background: rgba(10, 16, 30, 0.22);
    border: 1px solid rgba(255, 255, 255, 0.14);
    backdrop-filter: blur(18px);
  }
  .tl {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 11.5px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    opacity: 0.7;
  }
  .tile b {
    font-size: 19px;
    font-weight: 550;
  }
  .src {
    margin: 22px 0 0;
    text-align: center;
    font-size: 11.5px;
    opacity: 0.55;
  }
</style>
