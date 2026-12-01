// The assistant's everyday tools: clock, calculator, unit and date maths, random picks, timers, and a few
// lookups (weather, exchange rates, dictionary, reading a page) fetched through the relay like any page.
import { relayFetch } from './engines.js';
import { toast } from './state.svelte.js';

const fn = (name, description, parameters = {}, required = []) => ({
  type: 'function',
  function: { name, description, parameters: { type: 'object', properties: parameters, required } },
});

export const EVERYDAY = [
  fn('get_time', 'Current date and time, in the user’s time zone or any IANA zone (e.g. "Asia/Tokyo").', { timezone: { type: 'string' } }),
  fn(
    'calculate',
    'Evaluate a maths expression exactly instead of working it out yourself. Supports + - * / ^ !, % (remainder between numbers, percent after one: 15% = 0.15), parentheses, pi, e, sqrt, cbrt, abs, sin, cos, tan, asin, acos, atan, atan2, ln, log (base 10, or log(x, base)), log2, exp, round(x, digits), floor, ceil, min, max, sum, avg, median, stdev, hypot, nCr, nPr, gcd, lcm.',
    { expression: { type: 'string' }, angles: { type: 'string', enum: ['radians', 'degrees'], description: 'For trig functions; default radians' } },
    ['expression'],
  ),
  fn(
    'convert_units',
    'Convert between units of length, mass, volume, area, speed, time, temperature, data, energy, pressure, power and angle (e.g. "mi" to "km", "F" to "C", "cup" to "ml", "GB" to "MiB").',
    { value: { type: 'number' }, from: { type: 'string' }, to: { type: 'string' } },
    ['value', 'from', 'to'],
  ),
  fn(
    'dates',
    'Date maths. "between": time from date to other (default now). "add": date plus amount of unit (negative to subtract). "info": weekday, day of year and week number of date. Dates like 2026-03-14, "today", "tomorrow" or "March 14 2026".',
    {
      operation: { type: 'string', enum: ['between', 'add', 'info'] },
      date: { type: 'string' },
      other: { type: 'string' },
      amount: { type: 'number' },
      unit: { type: 'string', enum: ['minutes', 'hours', 'days', 'weeks', 'months', 'years'] },
    },
    ['operation'],
  ),
  fn(
    'random',
    'Fair random results: integer or decimal between min and max, dice rolls, coin flips, picking from or shuffling a list, a password, or a UUID.',
    {
      kind: { type: 'string', enum: ['integer', 'decimal', 'dice', 'coin', 'pick', 'shuffle', 'password', 'uuid'] },
      min: { type: 'number' },
      max: { type: 'number' },
      count: { type: 'integer', description: 'How many results (or dice), default 1' },
      sides: { type: 'integer', description: 'Dice sides, default 6' },
      items: { type: 'array', items: { type: 'string' } },
      length: { type: 'integer', description: 'Password length, default 16' },
    },
    ['kind'],
  ),
  fn(
    'timer',
    'Start a timer or reminder that pops up in Shroud with a sound when it ends, list running timers, or cancel one. Give seconds, or at (a clock time like "15:30").',
    { action: { type: 'string', enum: ['start', 'list', 'cancel'] }, seconds: { type: 'number' }, at: { type: 'string' }, label: { type: 'string' }, id: { type: 'integer' } },
    ['action'],
  ),
  fn(
    'weather',
    'Current weather and a daily forecast for a place.',
    { place: { type: 'string', description: 'City or town, optionally with country' }, days: { type: 'integer', description: '1 to 7, default 3' }, units: { type: 'string', enum: ['metric', 'imperial'] } },
    ['place'],
  ),
  fn(
    'currency',
    'Convert money with today’s reference exchange rates (European Central Bank, major currencies only).',
    { amount: { type: 'number' }, from: { type: 'string', description: 'ISO code like USD' }, to: { type: 'string', description: 'ISO code, or several separated by commas' } },
    ['amount', 'from', 'to'],
  ),
  fn('define', 'Dictionary definitions of an English word.', { word: { type: 'string' } }, ['word']),
  fn(
    'read_url',
    'Fetch a web page or API in the background, without touching the user’s tabs, and return its text with links. Faster than opening it. Long pages come in parts.',
    { url: { type: 'string' }, part: { type: 'integer' } },
    ['url'],
  ),
];

const NAMES = new Set(EVERYDAY.map((t) => t.function.name));
export const isEveryday = (name) => NAMES.has(name);

export function describeEveryday(name, a = {}) {
  switch (name) {
    case 'get_time':
      return a.timezone ? `Checking the time in ${a.timezone.split('/').pop().replace(/_/g, ' ')}` : 'Checking the time';
    case 'calculate':
      return `Calculating ${String(a.expression ?? '').slice(0, 48)}`;
    case 'convert_units':
      return `Converting ${a.value} ${a.from} to ${a.to}`;
    case 'dates':
      return 'Working out dates';
    case 'random':
      return { coin: 'Flipping a coin', dice: 'Rolling dice', pick: 'Picking at random', shuffle: 'Shuffling', password: 'Making a password', uuid: 'Making an ID' }[a.kind] ?? 'Picking a random number';
    case 'timer':
      return a.action === 'start' ? `Setting a timer${a.label ? ` for “${a.label}”` : ''}` : a.action === 'cancel' ? 'Cancelling a timer' : 'Checking timers';
    case 'weather':
      return `Getting the weather for ${a.place}`;
    case 'currency':
      return `Converting ${a.amount} ${String(a.from ?? '').toUpperCase()} to ${String(a.to ?? '').toUpperCase()}`;
    case 'define':
      return `Looking up “${a.word}”`;
    case 'read_url':
      return `Reading ${String(a.url ?? '').replace(/^https?:\/\/(www\.)?/, '').slice(0, 50)}`;
  }
  return name;
}

export async function runEveryday(name, a = {}, signal) {
  switch (name) {
    case 'get_time':
      return now(a.timezone);
    case 'calculate':
      return calculate(String(a.expression ?? ''), a.angles === 'degrees');
    case 'convert_units':
      return convert(Number(a.value), String(a.from ?? ''), String(a.to ?? ''));
    case 'dates':
      return dates(a);
    case 'random':
      return random(a);
    case 'timer':
      return timer(a);
    case 'weather':
      return weather(a, signal);
    case 'currency':
      return currency(a, signal);
    case 'define':
      return define(String(a.word ?? ''), signal);
    case 'read_url':
      return readUrl(String(a.url ?? ''), Number(a.part) || 1, signal);
  }
  return `Unknown tool ${name}.`;
}

/* ---------- time ---------- */

function now(zone) {
  const d = new Date();
  const local = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const tz = zone || local;
  let fmt;
  try {
    fmt = new Intl.DateTimeFormat('en-US', { timeZone: tz, weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit', second: '2-digit', timeZoneName: 'longOffset' });
  } catch {
    return `Failed: unknown time zone “${zone}”. Use an IANA name like Europe/London.`;
  }
  return `${fmt.format(d)} (${tz})${zone && zone !== local ? `\nThe user’s own time zone is ${local}.` : ''}`;
}

/* ---------- calculator ---------- */

const CONST = { pi: Math.PI, e: Math.E, tau: Math.PI * 2, phi: (1 + Math.sqrt(5)) / 2, inf: Infinity, infinity: Infinity };

function factorial(n) {
  if (n < 0 || !Number.isInteger(n)) {
    if (n < 0) throw new Error('factorial of a negative number');
    return gamma(n + 1);
  }
  if (n > 170) return Infinity;
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}
function gamma(z) {
  const g = 7;
  const c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61503916999185, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
  if (z < 0.5) return Math.PI / (Math.sin(Math.PI * z) * gamma(1 - z));
  z -= 1;
  let x = c[0];
  for (let i = 1; i < g + 2; i++) x += c[i] / (z + i);
  const t = z + g + 0.5;
  return Math.sqrt(2 * Math.PI) * t ** (z + 0.5) * Math.exp(-t) * x;
}
const gcd = (a, b) => {
  a = Math.abs(Math.round(a));
  b = Math.abs(Math.round(b));
  while (b) [a, b] = [b, a % b];
  return a;
};
const nCr = (n, k) => {
  if (k < 0 || k > n) return 0;
  k = Math.min(k, n - k);
  let r = 1;
  for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i;
  return Math.round(r);
};

function functions(deg) {
  const toRad = (x) => (deg ? (x * Math.PI) / 180 : x);
  const fromRad = (x) => (deg ? (x * 180) / Math.PI : x);
  const avg = (...v) => v.reduce((s, x) => s + x, 0) / v.length;
  return {
    sqrt: Math.sqrt,
    cbrt: Math.cbrt,
    abs: Math.abs,
    sin: (x) => Math.sin(toRad(x)),
    cos: (x) => Math.cos(toRad(x)),
    tan: (x) => Math.tan(toRad(x)),
    asin: (x) => fromRad(Math.asin(x)),
    acos: (x) => fromRad(Math.acos(x)),
    atan: (x) => fromRad(Math.atan(x)),
    atan2: (y, x) => fromRad(Math.atan2(y, x)),
    sinh: Math.sinh,
    cosh: Math.cosh,
    tanh: Math.tanh,
    ln: Math.log,
    log: (x, b) => (b === undefined ? Math.log10(x) : Math.log(x) / Math.log(b)),
    log2: Math.log2,
    log10: Math.log10,
    exp: Math.exp,
    round: (x, d = 0) => Math.round(x * 10 ** d) / 10 ** d,
    floor: Math.floor,
    ceil: Math.ceil,
    trunc: Math.trunc,
    sign: Math.sign,
    min: Math.min,
    max: Math.max,
    pow: Math.pow,
    hypot: Math.hypot,
    sum: (...v) => v.reduce((s, x) => s + x, 0),
    avg,
    mean: avg,
    median: (...v) => {
      const s = [...v].sort((a, b) => a - b);
      const m = s.length >> 1;
      return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
    },
    stdev: (...v) => {
      const m = avg(...v);
      return Math.sqrt(v.reduce((s, x) => s + (x - m) ** 2, 0) / (v.length - 1 || 1));
    },
    fact: factorial,
    factorial,
    gamma,
    ncr: nCr,
    npr: (n, k) => Math.round(factorial(n) / factorial(n - k)),
    gcd: (...v) => v.reduce(gcd),
    lcm: (...v) => v.reduce((a, b) => Math.abs(a * b) / gcd(a, b)),
  };
}

function tokenize(src) {
  const s = src
    .replace(/[×·]/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-')
    .replace(/\*\*/g, '^')
    .replace(/π/g, 'pi')
    .replace(/√/g, 'sqrt');
  const out = [];
  const re = /\s*(?:(0x[0-9a-f]+|(?:\d[\d_]*\.?\d*|\.\d+)(?:e[+-]?\d+)?)|([a-z_][a-z0-9_]*)|(\S))/giy;
  let m;
  while (re.lastIndex < s.length && (m = re.exec(s))) {
    if (m[1]) out.push({ t: 'n', v: Number(m[1].replace(/_/g, '')) });
    else if (m[2]) out.push({ t: 'id', v: m[2].toLowerCase() });
    else if (m[3]) out.push({ t: 'op', v: m[3] });
  }
  return out;
}

export function evaluate(src, deg = false) {
  const toks = tokenize(src);
  const fns = functions(deg);
  let i = 0;
  const peek = () => toks[i];
  const isOp = (v) => peek()?.t === 'op' && peek().v === v;
  const expect = (v) => {
    if (!isOp(v)) throw new Error(`expected “${v}”`);
    i++;
  };
  const startsValue = () => peek() && (peek().t === 'n' || peek().t === 'id' || isOp('('));

  function expr() {
    let v = term();
    while (isOp('+') || isOp('-')) v = toks[i++].v === '+' ? v + term() : v - term();
    return v;
  }
  function term() {
    let v = unary();
    for (;;) {
      if (isOp('*')) (i++, (v *= unary()));
      else if (isOp('/')) (i++, (v /= unary()));
      else if (isOp('%')) (i++, (v %= unary()));
      else if (peek()?.t === 'id' && peek().v === 'mod') (i++, (v %= unary()));
      else if (startsValue()) v *= unary();
      else return v;
    }
  }
  function unary() {
    if (isOp('-')) return i++, -unary();
    if (isOp('+')) return i++, unary();
    return power();
  }
  function power() {
    const b = postfix();
    if (isOp('^')) return i++, b ** unary();
    return b;
  }
  function postfix() {
    let v = primary();
    for (;;) {
      if (isOp('!')) (i++, (v = factorial(v)));
      else if (isOp('%') && !(toks[i + 1] && (toks[i + 1].t !== 'op' || toks[i + 1].v === '('))) (i++, (v /= 100));
      else return v;
    }
  }
  function primary() {
    const t = toks[i++];
    if (!t) throw new Error('the expression ends too soon');
    if (t.t === 'n') return t.v;
    if (t.t === 'op' && t.v === '(') {
      const v = expr();
      expect(')');
      return v;
    }
    if (t.t === 'id') {
      if (t.v in fns) {
        const args = [];
        if (isOp('(')) {
          i++;
          if (!isOp(')')) {
            args.push(expr());
            while (isOp(',')) (i++, args.push(expr()));
          }
          expect(')');
        } else args.push(power());
        return fns[t.v](...args);
      }
      if (t.v in CONST) return CONST[t.v];
      throw new Error(`unknown name “${t.v}”`);
    }
    throw new Error(`unexpected “${t.v}”`);
  }
  if (!toks.length) throw new Error('empty expression');
  const v = expr();
  if (i < toks.length) throw new Error(`unexpected “${toks[i].v}”`);
  return v;
}

const show = (n) => {
  if (!Number.isFinite(n)) return String(n);
  if (Number.isInteger(n) && Math.abs(n) < 1e21) return n.toLocaleString('en-US', { maximumFractionDigits: 0 });
  const p = Number(n.toPrecision(12));
  return Math.abs(p) >= 1e15 || (Math.abs(p) < 1e-6 && p) ? p.toExponential(8).replace(/\.?0+e/, 'e') : String(p);
};

function calculate(src, deg) {
  try {
    return `${src} = ${show(evaluate(src, deg))}`;
  } catch (e) {
    return `Failed: ${e.message}`;
  }
}

/* ---------- units ---------- */

const UNITS = {
  length: { m: 1, km: 1e3, cm: 0.01, mm: 1e-3, um: 1e-6, nm: 1e-9, mi: 1609.344, yd: 0.9144, ft: 0.3048, in: 0.0254, nmi: 1852, ly: 9.4607304725808e15, au: 1.495978707e11 },
  mass: { kg: 1, g: 1e-3, mg: 1e-6, ug: 1e-9, t: 1e3, lb: 0.45359237, oz: 0.028349523125, st: 6.35029318, ton: 907.18474, longton: 1016.0469088, ct: 2e-4 },
  volume: { l: 1, ml: 1e-3, cl: 0.01, dl: 0.1, m3: 1e3, cm3: 1e-3, gal: 3.785411784, qt: 0.946352946, pt: 0.473176473, cup: 0.2365882365, floz: 0.0295735295625, tbsp: 0.01478676478125, tsp: 0.00492892159375, impgal: 4.54609, imppt: 0.56826125, ft3: 28.316846592, in3: 0.016387064 },
  area: { m2: 1, km2: 1e6, cm2: 1e-4, mm2: 1e-6, ft2: 0.09290304, in2: 0.00064516, yd2: 0.83612736, mi2: 2589988.110336, acre: 4046.8564224, ha: 1e4 },
  speed: { 'm/s': 1, 'km/h': 1 / 3.6, mph: 0.44704, kn: 0.514444444, 'ft/s': 0.3048, mach: 343 },
  time: { s: 1, ms: 1e-3, us: 1e-6, ns: 1e-9, min: 60, h: 3600, day: 86400, week: 604800, fortnight: 1209600, month: 2629746, year: 31556952, decade: 315569520, century: 3155695200 },
  data: { bit: 0.125, B: 1, KB: 1e3, MB: 1e6, GB: 1e9, TB: 1e12, PB: 1e15, KiB: 1024, MiB: 1024 ** 2, GiB: 1024 ** 3, TiB: 1024 ** 4, Kb: 125, Mb: 125e3, Gb: 125e6 },
  energy: { J: 1, kJ: 1e3, MJ: 1e6, cal: 4.184, kcal: 4184, Wh: 3600, kWh: 3.6e6, BTU: 1055.05585262, eV: 1.602176634e-19, ftlb: 1.3558179483 },
  pressure: { Pa: 1, kPa: 1e3, MPa: 1e6, bar: 1e5, mbar: 100, atm: 101325, psi: 6894.757293168, mmHg: 133.322387415, inHg: 3386.389 },
  power: { W: 1, kW: 1e3, MW: 1e6, hp: 745.69987158227, ps: 735.49875 },
  angle: { rad: 1, deg: Math.PI / 180, grad: Math.PI / 200, turn: Math.PI * 2, arcmin: Math.PI / 10800, arcsec: Math.PI / 648000 },
};
const ALIAS = {
  meter: 'm', metre: 'm', kilometer: 'km', kilometre: 'km', centimeter: 'cm', centimetre: 'cm', millimeter: 'mm', millimetre: 'mm', micrometer: 'um', 'µm': 'um', nanometer: 'nm',
  mile: 'mi', yard: 'yd', foot: 'ft', feet: 'ft', inch: 'in', inches: 'in', '"': 'in', "'": 'ft', nauticalmile: 'nmi', lightyear: 'ly',
  kilogram: 'kg', kilo: 'kg', gram: 'g', milligram: 'mg', microgram: 'ug', tonne: 't', metricton: 't', pound: 'lb', lbs: 'lb', ounce: 'oz', stone: 'st', shortton: 'ton', carat: 'ct',
  liter: 'l', litre: 'l', milliliter: 'ml', millilitre: 'ml', centiliter: 'cl', deciliter: 'dl', cubicmeter: 'm3', 'm^3': 'm3', cc: 'cm3', 'cm^3': 'cm3', gallon: 'gal', usgal: 'gal', quart: 'qt', pint: 'pt', 'fl oz': 'floz', fluidounce: 'floz', tablespoon: 'tbsp', teaspoon: 'tsp', imperialgallon: 'impgal', ukgal: 'impgal', 'ft^3': 'ft3', cubicfoot: 'ft3', cubicfeet: 'ft3', 'in^3': 'in3',
  'm^2': 'm2', sqm: 'm2', squaremeter: 'm2', 'km^2': 'km2', sqkm: 'km2', 'cm^2': 'cm2', 'ft^2': 'ft2', sqft: 'ft2', squarefoot: 'ft2', squarefeet: 'ft2', 'in^2': 'in2', sqin: 'in2', 'yd^2': 'yd2', 'mi^2': 'mi2', sqmi: 'mi2', squaremile: 'mi2', acres: 'acre', hectare: 'ha',
  mps: 'm/s', kph: 'km/h', kmh: 'km/h', 'km/hr': 'km/h', 'mi/h': 'mph', knot: 'kn', knots: 'kn', kt: 'kn', fps: 'ft/s',
  sec: 's', second: 's', millisecond: 'ms', microsecond: 'us', nanosecond: 'ns', minute: 'min', mins: 'min', hour: 'h', hr: 'h', hrs: 'h', d: 'day', days: 'day', wk: 'week', yr: 'year', y: 'year', mo: 'month',
  bits: 'bit', b: 'bit', byte: 'B', bytes: 'B', kb: 'KB', kilobyte: 'KB', mb: 'MB', megabyte: 'MB', gb: 'GB', gigabyte: 'GB', tb: 'TB', terabyte: 'TB', pb: 'PB', kib: 'KiB', mib: 'MiB', gib: 'GiB', tib: 'TiB', kbit: 'Kb', mbit: 'Mb', gbit: 'Gb', kbps: 'Kb', mbps: 'Mb', gbps: 'Gb',
  j: 'J', joule: 'J', kj: 'kJ', mj: 'MJ', calorie: 'cal', kilocalorie: 'kcal', wh: 'Wh', kwh: 'kWh', btu: 'BTU', ev: 'eV',
  pa: 'Pa', pascal: 'Pa', kpa: 'kPa', mpa: 'MPa', millibar: 'mbar', atmosphere: 'atm', mmhg: 'mmHg', inhg: 'inHg',
  w: 'W', watt: 'W', kw: 'kW', kilowatt: 'kW', mw: 'MW', horsepower: 'hp',
  radian: 'rad', degree: 'deg', '°': 'deg', gradian: 'grad', revolution: 'turn', rev: 'turn',
  c: 'C', celsius: 'C', centigrade: 'C', '°c': 'C', f: 'F', fahrenheit: 'F', '°f': 'F', k: 'K', kelvin: 'K',
};
const TEMP = { C: [1, 0], F: [5 / 9, -32], K: [1, -273.15] };

function unitOf(raw) {
  const s = raw.trim().replace(/\s+/g, ' ');
  const tryKey = (k) => {
    if (TEMP[k]) return { cat: 'temperature', key: k };
    for (const [cat, table] of Object.entries(UNITS)) if (k in table) return { cat, key: k };
    return null;
  };
  const exact = tryKey(s) ?? (ALIAS[s] && tryKey(ALIAS[s]));
  if (exact) return exact;
  const low = s.toLowerCase().replace(/ /g, '');
  const sing = low.replace(/(es|s)$/, '');
  for (const k of [low, sing, low.replace(/s$/, '')]) {
    const hit = (ALIAS[k] && tryKey(ALIAS[k])) || tryKey(k);
    if (hit) return hit;
    for (const table of Object.values(UNITS)) {
      const key = Object.keys(table).find((u) => u.toLowerCase() === k);
      if (key && !['b', 'kb', 'mb', 'gb'].includes(k)) return tryKey(key);
    }
  }
  return null;
}

// Units by kind, for the Calculator's converter.
export const UNIT_GROUPS = { ...Object.fromEntries(Object.entries(UNITS).map(([k, v]) => [k, Object.keys(v)])), temperature: ['C', 'F', 'K'] };

export function convertValue(value, from, to) {
  const a = unitOf(from);
  const b = unitOf(to);
  if (!a) throw new Error(`unknown unit “${from}”`);
  if (!b) throw new Error(`unknown unit “${to}”`);
  if (a.cat !== b.cat) throw new Error(`cannot convert ${a.cat} (${from}) to ${b.cat} (${to})`);
  let out;
  if (a.cat === 'temperature') {
    const [ma, oa] = TEMP[a.key];
    const [mb, ob] = TEMP[b.key];
    out = ((value + oa) * ma) / mb - ob;
  } else out = (value * UNITS[a.cat][a.key]) / UNITS[b.cat][b.key];
  return { value: out, from: a.key, to: b.key };
}

export const formatNumber = (n) => show(n);

function convert(value, from, to) {
  if (!Number.isFinite(value)) return 'Failed: value must be a number.';
  try {
    const r = convertValue(value, from, to);
    return `${show(value)} ${r.from} = ${show(r.value)} ${r.to}`;
  } catch (e) {
    return `Failed: ${e.message}.`;
  }
}

/* ---------- dates ---------- */

function parseDate(s) {
  if (!s || /^(now|today)$/i.test(s.trim())) return new Date();
  const t = s.trim().toLowerCase();
  const d = new Date();
  if (t === 'tomorrow') return new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);
  if (t === 'yesterday') return new Date(d.getFullYear(), d.getMonth(), d.getDate() - 1);
  const ymd = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(t);
  if (ymd) return new Date(+ymd[1], ymd[2] - 1, +ymd[3]);
  const p = new Date(s);
  if (isNaN(p)) throw new Error(`cannot read the date “${s}”; use YYYY-MM-DD`);
  return p;
}
const long = (d, time) => d.toLocaleString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', ...(time ? { hour: 'numeric', minute: '2-digit' } : {}) });
const hasTime = (d) => d.getHours() || d.getMinutes();

function dates(a) {
  try {
    const d = parseDate(a.date);
    if (a.operation === 'add') {
      const n = Number(a.amount) || 0;
      const r = new Date(d);
      const u = a.unit || 'days';
      if (u === 'minutes') r.setMinutes(r.getMinutes() + n);
      else if (u === 'hours') r.setHours(r.getHours() + n);
      else if (u === 'days') r.setDate(r.getDate() + n);
      else if (u === 'weeks') r.setDate(r.getDate() + n * 7);
      else if (u === 'months' || u === 'years') {
        // Jan 31 + 1 month is the last day of February, not early March.
        const day = r.getDate();
        r.setDate(1);
        if (u === 'months') r.setMonth(r.getMonth() + n);
        else r.setFullYear(r.getFullYear() + n);
        r.setDate(Math.min(day, new Date(r.getFullYear(), r.getMonth() + 1, 0).getDate()));
      }
      return `${long(d, hasTime(d) && /minutes|hours/.test(u))} ${n < 0 ? '-' : '+'} ${Math.abs(n)} ${u} = ${long(r, /minutes|hours/.test(u))}`;
    }
    if (a.operation === 'info') {
      const start = new Date(d.getFullYear(), 0, 1);
      const doy = Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - start) / 864e5) + 1;
      const th = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
      th.setUTCDate(th.getUTCDate() + 4 - (th.getUTCDay() || 7));
      const week = Math.ceil(((th - Date.UTC(th.getUTCFullYear(), 0, 1)) / 864e5 + 1) / 7);
      const leap = new Date(d.getFullYear(), 1, 29).getDate() === 29;
      return `${long(d)}: day ${doy} of ${leap ? 366 : 365}, ISO week ${week}.`;
    }
    const o = parseDate(a.other);
    const [x, y] = d <= o ? [d, o] : [o, d];
    let months = (y.getFullYear() - x.getFullYear()) * 12 + y.getMonth() - x.getMonth();
    if (y.getDate() < x.getDate()) months--;
    const anchor = new Date(x.getFullYear(), x.getMonth() + months, x.getDate());
    const restDays = Math.round((new Date(y.getFullYear(), y.getMonth(), y.getDate()) - anchor) / 864e5);
    const ms = y - x;
    const days = Math.round((new Date(y.getFullYear(), y.getMonth(), y.getDate()) - new Date(x.getFullYear(), x.getMonth(), x.getDate())) / 864e5);
    const parts = [Math.floor(months / 12) && `${Math.floor(months / 12)} years`, months % 12 && `${months % 12} months`, restDays && `${restDays} days`].filter(Boolean);
    return [
      `From ${long(x, hasTime(x))} to ${long(y, hasTime(y))}${d > o ? ' (the first date is later)' : ''}:`,
      `${days.toLocaleString()} days (${(days / 7).toFixed(1)} weeks)`,
      parts.length ? parts.join(', ') : 'same day',
      ms < 864e5 * 3 ? `${(ms / 36e5).toFixed(2)} hours` : '',
    ]
      .filter(Boolean)
      .join('\n');
  } catch (e) {
    return `Failed: ${e.message}`;
  }
}

/* ---------- random ---------- */

function randInt(lo, hi) {
  const span = hi - lo + 1;
  if (span <= 0 || !Number.isFinite(span)) throw new Error('max must be at least min');
  if (span > 2 ** 32) return lo + Math.floor(Math.random() * span);
  const limit = Math.floor(2 ** 32 / span) * span;
  const buf = new Uint32Array(1);
  do crypto.getRandomValues(buf);
  while (buf[0] >= limit);
  return lo + (buf[0] % span);
}

function random(a) {
  try {
    const count = Math.max(1, Math.min(100, Math.floor(a.count ?? 1)));
    const many = (f) => Array.from({ length: count }, f);
    switch (a.kind) {
      case 'coin':
        return many(() => (randInt(0, 1) ? 'Heads' : 'Tails')).join(', ');
      case 'dice': {
        const sides = Math.max(2, Math.floor(a.sides ?? 6));
        const rolls = many(() => randInt(1, sides));
        return `Rolled ${count}d${sides}: ${rolls.join(', ')}${count > 1 ? ` (total ${rolls.reduce((s, x) => s + x, 0)})` : ''}`;
      }
      case 'pick': {
        const items = [...(a.items ?? [])];
        if (!items.length) return 'Failed: give items to pick from.';
        const out = [];
        for (let i = 0; i < Math.min(count, items.length); i++) out.push(items.splice(randInt(0, items.length - 1), 1)[0]);
        return out.join(', ');
      }
      case 'shuffle': {
        const items = [...(a.items ?? [])];
        for (let i = items.length - 1; i > 0; i--) {
          const j = randInt(0, i);
          [items[i], items[j]] = [items[j], items[i]];
        }
        return items.join(', ') || 'Failed: give items to shuffle.';
      }
      case 'password': {
        const len = Math.max(4, Math.min(128, Math.floor(a.length ?? 16)));
        const set = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%^&*-_=+?';
        return many(() => Array.from({ length: len }, () => set[randInt(0, set.length - 1)]).join('')).join('\n');
      }
      case 'uuid':
        return many(() => crypto.randomUUID()).join('\n');
      case 'decimal': {
        const lo = Number(a.min ?? 0);
        const hi = Number(a.max ?? 1);
        return many(() => show(lo + (randInt(0, 2 ** 32 - 1) / 2 ** 32) * (hi - lo))).join(', ');
      }
      default: {
        const lo = Math.ceil(Number(a.min ?? 1));
        const hi = Math.floor(Number(a.max ?? 100));
        return many(() => randInt(lo, hi)).join(', ');
      }
    }
  } catch (e) {
    return `Failed: ${e.message}`;
  }
}

/* ---------- timers ---------- */

const timers = new Map();
let timerSeq = 0;

function chime() {
  try {
    const ac = new AudioContext();
    [0, 0.22, 0.44].forEach((at, i) => {
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.frequency.value = [880, 1175, 1568][i];
      g.gain.setValueAtTime(0.0001, ac.currentTime + at);
      g.gain.exponentialRampToValueAtTime(0.18, ac.currentTime + at + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + at + 0.5);
      o.connect(g).connect(ac.destination);
      o.start(ac.currentTime + at);
      o.stop(ac.currentTime + at + 0.55);
    });
    setTimeout(() => ac.close(), 1500);
  } catch {}
}

const fmtLeft = (ms) => {
  const s = Math.max(0, Math.round(ms / 1000));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  return [h && `${h}h`, m && `${m}m`, s % 60 && `${s % 60}s`].filter(Boolean).join(' ') || '0s';
};

function timer(a) {
  if (a.action === 'list') {
    if (!timers.size) return 'No timers running.';
    return [...timers.entries()].map(([id, t]) => `#${id} ${t.label || 'Timer'}: ${fmtLeft(t.end - Date.now())} left`).join('\n');
  }
  if (a.action === 'cancel') {
    const id = Number(a.id) || [...timers.keys()].pop();
    const t = timers.get(id);
    if (!t) return 'No such timer.';
    clearTimeout(t.handle);
    timers.delete(id);
    return `Cancelled timer #${id}${t.label ? ` (${t.label})` : ''}.`;
  }
  let ms;
  if (a.at) {
    const m = /^(\d{1,2})(?::(\d{2}))?\s*(am|pm)?$/i.exec(String(a.at).trim());
    let target;
    if (m) {
      let h = +m[1] % (m[3] ? 12 : 24);
      if (m[3]?.toLowerCase() === 'pm') h += 12;
      target = new Date();
      target.setHours(h, +(m[2] ?? 0), 0, 0);
      if (target <= new Date()) target.setDate(target.getDate() + 1);
    } else target = new Date(a.at);
    if (isNaN(target)) return `Failed: cannot read the time “${a.at}”.`;
    ms = target - Date.now();
  } else ms = Number(a.seconds) * 1000;
  if (!(ms > 0) || ms > 7 * 864e5) return 'Failed: a timer needs a positive length up to a week.';
  const id = ++timerSeq;
  const label = String(a.label ?? '').slice(0, 80);
  const handle = setTimeout(() => {
    timers.delete(id);
    chime();
    toast(`Time’s up${label ? `: ${label}` : ''}`, { icon: 'timer', duration: 20000 });
  }, ms);
  timers.set(id, { end: Date.now() + ms, label, handle });
  const at = new Date(Date.now() + ms).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  return `Timer #${id}${label ? ` “${label}”` : ''} set for ${fmtLeft(ms)} (ends at ${at}). It rings while Shroud stays open.`;
}

/* ---------- lookups through the relay ---------- */

async function json(url, signal) {
  const r = await relayFetch(url, { signal, accept: 'application/json', timeout: 20000 });
  if (r.status === 404) return null;
  if (r.status !== 200) throw new Error(`the service answered ${r.status}`);
  return r.json();
}

const WMO = {
  0: 'clear', 1: 'mostly clear', 2: 'partly cloudy', 3: 'overcast', 45: 'fog', 48: 'freezing fog',
  51: 'light drizzle', 53: 'drizzle', 55: 'heavy drizzle', 56: 'freezing drizzle', 57: 'freezing drizzle',
  61: 'light rain', 63: 'rain', 65: 'heavy rain', 66: 'freezing rain', 67: 'freezing rain',
  71: 'light snow', 73: 'snow', 75: 'heavy snow', 77: 'snow grains', 80: 'light showers', 81: 'showers', 82: 'heavy showers',
  85: 'snow showers', 86: 'heavy snow showers', 95: 'thunderstorm', 96: 'thunderstorm with hail', 99: 'thunderstorm with heavy hail',
};

async function weather(a, signal) {
  try {
    const place = String(a.place ?? '').trim();
    const [name, ...rest] = place.split(',').map((s) => s.trim());
    const geo = await json(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=8&language=en`, signal);
    let hits = geo?.results ?? [];
    const hint = rest.join(' ').toLowerCase();
    if (hint) hits = hits.filter((h) => [h.country, h.country_code, h.admin1, h.admin2].some((v) => v && (v.toLowerCase().includes(hint) || hint.includes(v.toLowerCase())))).concat(hits);
    const g = hits[0];
    if (!g) return `Failed: could not find “${place}”.`;
    const imperial = a.units ? a.units === 'imperial' : /^en-(US|LR|MM)$/i.test(navigator.language);
    const days = Math.max(1, Math.min(7, Math.floor(a.days ?? 3)));
    const q = new URLSearchParams({
      latitude: g.latitude,
      longitude: g.longitude,
      current: 'temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,precipitation',
      daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset',
      timezone: 'auto',
      forecast_days: String(days),
      ...(imperial ? { temperature_unit: 'fahrenheit', wind_speed_unit: 'mph', precipitation_unit: 'inch' } : {}),
    });
    const w = await json(`https://api.open-meteo.com/v1/forecast?${q}`, signal);
    const c = w.current;
    const T = imperial ? '°F' : '°C';
    const V = imperial ? 'mph' : 'km/h';
    const hm = (s) => s?.slice(11, 16);
    const lines = [
      `${[g.name, g.admin1, g.country].filter(Boolean).join(', ')} (local time ${c.time.replace('T', ' ')})`,
      `Now: ${Math.round(c.temperature_2m)}${T}, feels like ${Math.round(c.apparent_temperature)}${T}, ${WMO[c.weather_code] ?? 'unknown'}, humidity ${c.relative_humidity_2m}%, wind ${Math.round(c.wind_speed_10m)} ${V}.`,
      ...w.daily.time.map((day, i) => {
        const label = new Date(day + 'T12:00').toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
        return `${label}: ${WMO[w.daily.weather_code[i]] ?? '?'}, ${Math.round(w.daily.temperature_2m_min[i])}–${Math.round(w.daily.temperature_2m_max[i])}${T}, ${w.daily.precipitation_probability_max[i] ?? 0}% chance of precipitation, sunrise ${hm(w.daily.sunrise[i])}, sunset ${hm(w.daily.sunset[i])}`;
      }),
      'Source: Open-Meteo (https://open-meteo.com)',
    ];
    return lines.join('\n');
  } catch (e) {
    return `Failed: ${e.message}`;
  }
}

async function currency(a, signal) {
  try {
    const from = String(a.from ?? '').trim().toUpperCase();
    const to = String(a.to ?? '').toUpperCase().split(/[\s,]+/).filter(Boolean);
    if (!/^[A-Z]{3}$/.test(from) || !to.length || to.some((c) => !/^[A-Z]{3}$/.test(c))) return 'Failed: use three-letter currency codes like USD or EUR.';
    const amount = Number(a.amount);
    const r = await json(`https://api.frankfurter.dev/v1/latest?base=${from}&symbols=${to.join(',')}`, signal);
    if (!r?.rates) return `Failed: no rates for ${from}; only major currencies are covered.`;
    const out = Object.entries(r.rates).map(([c, rate]) => `${amount.toLocaleString('en-US')} ${from} = ${(amount * rate).toLocaleString('en-US', { maximumFractionDigits: 2 })} ${c} (1 ${from} = ${rate} ${c})`);
    const missing = to.filter((c) => !(c in r.rates));
    return [...out, missing.length ? `No rate for ${missing.join(', ')}.` : '', `Rates from ${r.date} (European Central Bank via frankfurter.dev).`].filter(Boolean).join('\n');
  } catch (e) {
    return `Failed: ${e.message}`;
  }
}

async function define(word, signal) {
  try {
    const w = word.trim().toLowerCase();
    if (!w) return 'Failed: no word given.';
    const r = await json(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(w)}`, signal);
    if (!Array.isArray(r) || !r.length) return `No dictionary entry for “${word}”.`;
    const lines = [];
    const phon = r.find((e) => e.phonetic)?.phonetic;
    lines.push(`${r[0].word}${phon ? ` ${phon}` : ''}`);
    let n = 0;
    for (const e of r)
      for (const m of e.meanings ?? []) {
        lines.push(`(${m.partOfSpeech})`);
        for (const d of (m.definitions ?? []).slice(0, 3)) {
          lines.push(`- ${d.definition}${d.example ? ` Example: “${d.example}”` : ''}`);
          if (++n >= 8) break;
        }
        if (m.synonyms?.length) lines.push(`  Synonyms: ${m.synonyms.slice(0, 6).join(', ')}`);
        if (n >= 8) break;
      }
    return lines.join('\n');
  } catch (e) {
    return `Failed: ${e.message}`;
  }
}

const PART = 12000;
const readCache = new Map();
const SKIP = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE', 'SVG', 'CANVAS', 'IFRAME', 'OBJECT', 'HEAD', 'NAV', 'FOOTER']);
const BLOCK = /^(P|DIV|SECTION|ARTICLE|MAIN|HEADER|ASIDE|LI|UL|OL|TR|TABLE|FORM|H[1-6]|BR|HR|BLOCKQUOTE|PRE|FIGURE|DL|DT|DD)$/;

function pageText(html, base) {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const out = [];
  const walk = (n) => {
    if (n.nodeType === 3) {
      const t = n.data.replace(/\s+/g, ' ');
      if (t.trim()) out.push(t);
      return;
    }
    if (n.nodeType !== 1 || SKIP.has(n.tagName) || n.hidden || n.getAttribute('aria-hidden') === 'true' || /^(navigation|banner|contentinfo|search)$/.test(n.getAttribute('role'))) return;
    const block = BLOCK.test(n.tagName);
    if (block) out.push('\n');
    if (/^H[1-6]$/.test(n.tagName)) out.push('#'.repeat(+n.tagName[1]) + ' ');
    if (n.tagName === 'LI') out.push('- ');
    if (n.tagName === 'A' && n.getAttribute('href') && !n.getAttribute('href').startsWith('#')) {
      const text = n.textContent.replace(/\s+/g, ' ').trim();
      let href = '';
      try {
        href = new URL(n.getAttribute('href'), base).href;
      } catch {}
      if (text && /^https?:/.test(href)) {
        out.push(`[${text}](${href})`);
        return;
      }
    }
    for (const c of n.childNodes) walk(c);
    if (block) out.push('\n');
  };
  // The main content when the page marks it, so menus and language lists don't bury the text.
  const main = doc.querySelector('main, [role=main], article, #content, #main');
  walk(main && main.textContent.trim().length > 200 ? main : (doc.body ?? doc.documentElement));
  const title = doc.title?.trim();
  const text = out.join('').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
  return (title ? `Title: ${title}\n\n` : '') + text;
}

async function readUrl(raw, part, signal) {
  try {
    let url = raw.trim();
    if (!/^https?:\/\//i.test(url)) url = 'https://' + url;
    let parts = readCache.get(url);
    if (!parts || part === 1) {
      const r = await relayFetch(url, { signal, timeout: 25000, accept: 'text/html,application/xhtml+xml,application/json,text/plain;q=0.9,*/*;q=0.5' });
      if (r.status >= 400) return `Failed: ${url} answered ${r.status}.`;
      const type = r.headers.get('content-type') || '';
      const raw = await r.text();
      let text;
      if (/html|xml/.test(type)) text = pageText(raw, url);
      else if (/json/.test(type)) {
        try {
          text = JSON.stringify(JSON.parse(raw), null, 1);
        } catch {
          text = raw;
        }
      } else if (/^text\//.test(type) || !type) text = raw;
      else return `That address is a ${type} file, not a page.`;
      parts = [];
      for (let i = 0; i < text.length; i += PART) parts.push(text.slice(i, i + PART));
      if (!parts.length) parts.push('(empty page)');
      readCache.set(url, parts);
      if (readCache.size > 12) readCache.delete(readCache.keys().next().value);
    }
    const body = parts[part - 1];
    if (!body) return `The page has only ${parts.length} part(s).`;
    return `${url}${parts.length > 1 ? ` (part ${part} of ${parts.length})` : ''}\n\n${body}`;
  } catch (e) {
    return `Failed: ${e.message}`;
  }
}
