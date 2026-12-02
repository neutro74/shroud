// Timers, alarms, the stopwatch and world clocks, shared by the Clock app and the assistant's timer tool.
// They ring while Veil is open: a chime and a notice you dismiss.
import { toast } from './state.svelte.js';

const load = (k, d) => {
  try {
    return JSON.parse(localStorage.getItem('shroud:' + k) || 'null') ?? d;
  } catch {
    return d;
  }
};
export const clock = $state({
  timers: [],
  alarms: load('alarms', []),
  zones: load('zones', ['Europe/London', 'America/Los_Angeles', 'Asia/Tokyo']),
  watch: { running: false, since: 0, acc: 0, laps: [] },
  now: Date.now(),
});
$effect.root(() => {
  $effect(() => localStorage.setItem('shroud:alarms', JSON.stringify(clock.alarms)));
  $effect(() => localStorage.setItem('shroud:zones', JSON.stringify(clock.zones)));
});

export function chime() {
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
function ring(title, label) {
  chime();
  const again = setInterval(chime, 4000);
  const stop = () => clearInterval(again);
  setTimeout(stop, 60000);
  toast(label || 'Veil', { title, icon: 'timer', duration: 60000, actions: [{ label: 'Dismiss', run: stop }], onclick: stop });
}

/* ---------- timers ---------- */
let seq = 0;
export function startTimer(ms, label = '') {
  const t = { id: ++seq, label: String(label).slice(0, 80), dur: ms, end: Date.now() + ms, left: ms, paused: false };
  clock.timers.push(t);
  return t;
}
export function pauseTimer(t) {
  t.left = Math.max(0, t.end - Date.now());
  t.paused = true;
}
export function resumeTimer(t) {
  t.end = Date.now() + t.left;
  t.paused = false;
}
export function cancelTimer(id) {
  clock.timers = clock.timers.filter((t) => t.id !== id);
}
export const leftOf = (t) => (t.paused ? t.left : Math.max(0, t.end - clock.now));

/* ---------- the stopwatch ---------- */
export const elapsed = () => clock.watch.acc + (clock.watch.running ? clock.now - clock.watch.since : 0);
export function startWatch() {
  clock.watch.since = Date.now();
  clock.watch.running = true;
}
export function stopWatch() {
  clock.watch.acc += Date.now() - clock.watch.since;
  clock.watch.running = false;
}
export function lap() {
  clock.watch.laps = [elapsed(), ...clock.watch.laps];
}
export function resetWatch() {
  clock.watch = { running: false, since: 0, acc: 0, laps: [] };
}

/* ---------- alarms: { id, h, m, label, days: [0-6] (none = once), on } ---------- */
export function addAlarm(h, m, label = '', days = []) {
  clock.alarms = [...clock.alarms, { id: 'a' + Math.random().toString(36).slice(2, 8), h, m, label, days, on: true }].sort((a, b) => a.h * 60 + a.m - (b.h * 60 + b.m));
}
let firedAt = '';

// One tick for everything: timers that end, alarms whose minute comes.
setInterval(() => {
  clock.now = Date.now();
  for (const t of clock.timers) {
    if (!t.paused && t.end <= clock.now) {
      cancelTimer(t.id);
      ring('Time’s up', t.label);
    }
  }
  const d = new Date();
  const key = `${d.toDateString()} ${d.getHours()}:${d.getMinutes()}`;
  if (key !== firedAt) {
    for (const a of clock.alarms) {
      if (a.on && a.h === d.getHours() && a.m === d.getMinutes() && (!a.days.length || a.days.includes(d.getDay()))) {
        firedAt = key;
        if (!a.days.length) a.on = false;
        ring('Alarm', a.label || `${String(a.h).padStart(2, '0')}:${String(a.m).padStart(2, '0')}`);
      }
    }
  }
}, 250);

export function fmtMs(ms, { tenths = false } = {}) {
  const s = Math.floor(ms / 1000);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const out = `${h ? h + ':' + String(m).padStart(2, '0') : String(m).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  return tenths ? out + '.' + Math.floor((ms % 1000) / 10).toString().padStart(2, '0') : out;
}
