// The weather for Home's widget: your current place (found from your connection when you haven't picked one),
// refreshed every 15 minutes, shared by every Weather widget.
import { settings } from './state.svelte.js';
import { relayFetch } from './engines.js';
import { api } from './account.svelte.js';
import { Sun, Moon, Cloud, CloudSun, CloudMoon, CloudFog, CloudDrizzle, CloudRain, CloudSnow, CloudLightning } from '@lucide/svelte';

export const wx = $state({ data: null, lost: false });
export const place = () => settings.weather.places[settings.weather.current] ?? settings.weather.places[0] ?? null;
const imperial = () => (settings.weather.units === 'auto' ? /^en-(US|LR|MM)$/i.test(navigator.language) : settings.weather.units === 'imperial');

let guessed = false;
let key = '';
let timer;
export function startWeather() {
  const p = place();
  if (!p) {
    if (!guessed) {
      guessed = true;
      api('GET', '/geo')
        .then((g) => {
          if (g?.lat == null) throw 0;
          if (!settings.weather.places.length) settings.weather.places = [{ name: g.name, region: g.region, lat: +g.lat.toFixed(3), lon: +g.lon.toFixed(3) }];
        })
        .catch(() => (wx.lost = true));
    }
    return;
  }
  const k = `${p.lat},${p.lon},${imperial()}`;
  if (k === key) return;
  key = k;
  clearInterval(timer);
  const load = async () => {
    const q = new URLSearchParams({
      latitude: p.lat,
      longitude: p.lon,
      current: 'temperature_2m,weather_code,is_day,apparent_temperature',
      hourly: 'temperature_2m,weather_code,is_day',
      daily: 'temperature_2m_max,temperature_2m_min,weather_code',
      forecast_days: '6',
      timezone: 'auto',
      ...(imperial() ? { temperature_unit: 'fahrenheit' } : {}),
    });
    try {
      const r = await relayFetch(`https://api.open-meteo.com/v1/forecast?${q}`, { accept: 'application/json', timeout: 20000 });
      if (r.status === 200) wx.data = await r.json();
    } catch {}
  };
  load();
  timer = setInterval(load, 15 * 60_000);
}

const KIND = (c) => (c === 0 ? 'clear' : c <= 2 ? 'partly' : c === 3 ? 'cloudy' : c <= 48 ? 'fog' : c <= 57 ? 'drizzle' : c <= 67 || (c >= 80 && c <= 82) ? 'rain' : c <= 77 || c === 85 || c === 86 ? 'snow' : 'storm');
export const LABEL = { clear: 'Clear', partly: 'Partly cloudy', cloudy: 'Cloudy', fog: 'Fog', drizzle: 'Drizzle', rain: 'Rain', snow: 'Snow', storm: 'Storms' };
export const kindOf = KIND;
export const iconOf = (c, day = 1) => ({ clear: day ? Sun : Moon, partly: day ? CloudSun : CloudMoon, cloudy: Cloud, fog: CloudFog, drizzle: CloudDrizzle, rain: CloudRain, snow: CloudSnow, storm: CloudLightning })[KIND(c)];

// The next hours from now.
export function hours(n) {
  const d = wx.data;
  if (!d?.hourly) return [];
  const now = Date.now();
  const out = [];
  for (let i = 0; i < d.hourly.time.length && out.length < n; i++) {
    const t = new Date(d.hourly.time[i]).getTime();
    if (t + 3600e3 <= now) continue;
    out.push({ t, temp: d.hourly.temperature_2m[i], code: d.hourly.weather_code[i], day: d.hourly.is_day[i], now: !out.length });
  }
  return out;
}
