<script>
  // Clock: the time here and in other cities, alarms, timers and a stopwatch.
  import { fade, fly, slide, scale } from 'svelte/transition';
  import { flip } from 'svelte/animate';
  import { cubicOut } from 'svelte/easing';
  import { tip } from '../../lib/tooltip.js';
  import { clock, startTimer, pauseTimer, resumeTimer, cancelTimer, leftOf, elapsed, startWatch, stopWatch, lap, resetWatch, addAlarm, fmtMs } from '../../lib/clock.svelte.js';
  import { Globe, AlarmClock, Timer, TimerReset, Plus, X, Play, Pause, Flag, RotateCcw } from '@lucide/svelte';

  const TABS = [
    ['world', 'Clock', Globe],
    ['alarms', 'Alarms', AlarmClock],
    ['timer', 'Timer', Timer],
    ['watch', 'Stopwatch', TimerReset],
  ];
  let tab = $state(localStorage.getItem('shroud:clock-tab') || 'world');
  $effect(() => localStorage.setItem('shroud:clock-tab', tab));
  const now = $derived(new Date(clock.now));
  const h12 = !/^(?:en-GB|de|fr|es|it|nl|pt|ru|ja|zh|ko|sv|da|nb|fi|pl)/.test(navigator.language);
  const fmt = (d, tz) => d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: h12, ...(tz ? { timeZone: tz } : {}) });

  /* world */
  const ZONES = Intl.supportedValuesOf?.('timeZone') ?? [];
  let adding = $state(false);
  let zq = $state('');
  const zmatch = $derived(zq.trim() ? ZONES.filter((z) => z.toLowerCase().replace(/_/g, ' ').includes(zq.trim().toLowerCase())).slice(0, 8) : []);
  const city = (z) => z.split('/').pop().replace(/_/g, ' ');
  function offset(tz) {
    const here = new Date(now.toLocaleString('en-US'));
    const there = new Date(now.toLocaleString('en-US', { timeZone: tz }));
    const hrs = Math.round((there - here) / 36e5 * 2) / 2;
    return hrs === 0 ? 'Same time' : `${hrs > 0 ? '+' : ''}${hrs} h`;
  }
  const dayOf = (tz) => now.toLocaleDateString([], { weekday: 'short', timeZone: tz });

  /* alarms */
  let newAlarm = $state(null);
  const DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  function saveAlarm() {
    const [h, m] = newAlarm.time.split(':').map(Number);
    addAlarm(h, m, newAlarm.label.trim(), newAlarm.days);
    newAlarm = null;
  }
  const alarmTime = (a) => new Date(2000, 0, 1, a.h, a.m).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: h12 });

  /* timer */
  let hh = $state(0);
  let mm = $state(5);
  let ss = $state(0);
  let tlabel = $state('');
  const PRESETS = [1, 3, 5, 10, 15, 25, 30, 60];
  function go(ms = (hh * 3600 + mm * 60 + ss) * 1000) {
    if (ms > 0) startTimer(ms, tlabel.trim());
    tlabel = '';
  }
</script>

<div class="clk">
  <nav class="tabs">
    {#each TABS as [id, label, I] (id)}
      <button class:on={tab === id} onclick={() => (tab = id)}><I size={16} strokeWidth={1.8} /> {label}</button>
    {/each}
  </nav>

  {#key tab}
    <div class="pane" in:fly={{ y: 10, duration: 320, easing: cubicOut }}>
      {#if tab === 'world'}
        <div class="here">
          <span class="big">{fmt(now)}</span>
          <span class="sub">{now.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' })} · {Intl.DateTimeFormat().resolvedOptions().timeZone.replace(/_/g, ' ')}</span>
        </div>
        <div class="zones">
          {#each clock.zones as z (z)}
            <div class="zone" animate:flip={{ duration: 260 }} transition:scale={{ start: 0.95, duration: 220 }}>
              <div><b>{city(z)}</b><em>{dayOf(z)} · {offset(z)}</em></div>
              <span class="zt">{fmt(now, z)}</span>
              <button class="x" use:tip={'Remove'} onclick={() => (clock.zones = clock.zones.filter((x) => x !== z))}><X size={14} /></button>
            </div>
          {/each}
          {#if adding}
            <div class="zone add" transition:scale={{ start: 0.95, duration: 220 }}>
              <!-- svelte-ignore a11y_autofocus -->
              <input bind:value={zq} placeholder="Find a city" autofocus onkeydown={(e) => e.key === 'Escape' && (adding = false)} />
              {#if zmatch.length}
                <div class="zl">
                  {#each zmatch as z (z)}<button onclick={() => ((clock.zones = [...clock.zones, z]), (adding = false), (zq = ''))}>{city(z)} <em>{z.split('/')[0]}</em></button>{/each}
                </div>
              {/if}
            </div>
          {:else}
            <button class="zone plus" onclick={() => (adding = true)}><Plus size={18} /> Add a city</button>
          {/if}
        </div>
      {:else if tab === 'alarms'}
        <div class="list">
          {#each clock.alarms as a (a.id)}
            <div class="alarm" class:off={!a.on} animate:flip={{ duration: 260 }} transition:slide={{ duration: 200 }}>
              <div>
                <span class="at">{alarmTime(a)}</span>
                <em>{a.label || 'Alarm'} · {a.days.length ? (a.days.length === 7 ? 'Every day' : a.days.map((d) => ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d]).join(', ')) : 'Once'}</em>
              </div>
              <button class="tog" class:on={a.on} onclick={() => (a.on = !a.on)} aria-label="On or off"><i></i></button>
              <button class="x" use:tip={'Delete'} onclick={() => (clock.alarms = clock.alarms.filter((x) => x.id !== a.id))}><X size={15} /></button>
            </div>
          {:else}
            {#if !newAlarm}<p class="none">No alarms. They ring while Veil is open.</p>{/if}
          {/each}
          {#if newAlarm}
            <div class="alarm new" transition:slide={{ duration: 220 }}>
              <input type="time" bind:value={newAlarm.time} />
              <input class="lab" bind:value={newAlarm.label} placeholder="Label" />
              <div class="days">{#each DAYS as d, i (i)}<button class:on={newAlarm.days.includes(i)} onclick={() => (newAlarm.days = newAlarm.days.includes(i) ? newAlarm.days.filter((x) => x !== i) : [...newAlarm.days, i])}>{d}</button>{/each}</div>
              <button class="pri" onclick={saveAlarm}>Save</button>
              <button class="x" onclick={() => (newAlarm = null)}><X size={15} /></button>
            </div>
          {:else}
            <button class="addb" onclick={() => (newAlarm = { time: '07:00', label: '', days: [] })}><Plus size={16} /> New alarm</button>
          {/if}
        </div>
      {:else if tab === 'timer'}
        <div class="setter">
          <div class="dials">
            {#each [['h', 23], ['m', 59], ['s', 59]] as [k, max] (k)}
              <label>
                <input type="number" min="0" {max} value={k === 'h' ? hh : k === 'm' ? mm : ss} oninput={(e) => { const v = Math.max(0, Math.min(max, Number(e.currentTarget.value) || 0)); if (k === 'h') hh = v; else if (k === 'm') mm = v; else ss = v; }} />
                <span>{k === 'h' ? 'hours' : k === 'm' ? 'minutes' : 'seconds'}</span>
              </label>
            {/each}
          </div>
          <div class="presets">{#each PRESETS as p (p)}<button onclick={() => go(p * 60000)}>{p < 60 ? p + ' min' : '1 hour'}</button>{/each}</div>
          <div class="startrow">
            <input class="lab" bind:value={tlabel} placeholder="Label (optional)" />
            <button class="pri big" onclick={() => go()}><Play size={16} fill="currentColor" /> Start</button>
          </div>
        </div>
        <div class="timers">
          {#each clock.timers as t (t.id)}
            {@const left = leftOf(t)}
            <div class="tm" animate:flip={{ duration: 260 }} transition:scale={{ start: 0.95, duration: 220 }}>
              <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" class="rg" /><circle cx="50" cy="50" r="45" class="rf" style:stroke-dashoffset={283 * (1 - left / t.dur)} /></svg>
              <div class="tt"><span class="tl">{fmtMs(left)}</span><em>{t.label || fmtMs(t.dur)}</em></div>
              <div class="ta">
                <button onclick={() => (t.paused ? resumeTimer(t) : pauseTimer(t))} aria-label={t.paused ? 'Resume' : 'Pause'}>{#if t.paused}<Play size={16} fill="currentColor" />{:else}<Pause size={16} fill="currentColor" />{/if}</button>
                <button onclick={() => cancelTimer(t.id)} aria-label="Cancel"><X size={16} /></button>
              </div>
            </div>
          {/each}
        </div>
      {:else}
        <div class="sw">
          <span class="swt">{fmtMs(elapsed(), { tenths: true })}</span>
          <div class="swa">
            {#if clock.watch.running}
              <button onclick={lap}><Flag size={16} /> Lap</button>
              <button class="pri" onclick={stopWatch}><Pause size={16} fill="currentColor" /> Stop</button>
            {:else}
              <button onclick={resetWatch} disabled={!elapsed()}><RotateCcw size={16} /> Reset</button>
              <button class="pri" onclick={startWatch}><Play size={16} fill="currentColor" /> {elapsed() ? 'Resume' : 'Start'}</button>
            {/if}
          </div>
          {#if clock.watch.laps.length}
            <div class="laps" transition:slide>
              {#each clock.watch.laps as l, i (clock.watch.laps.length - i)}
                <div class="lp" in:fly={{ y: -6, duration: 200 }}><span>Lap {clock.watch.laps.length - i}</span><b>{fmtMs(l - (clock.watch.laps[i + 1] ?? 0), { tenths: true })}</b><em>{fmtMs(l, { tenths: true })}</em></div>
              {/each}
            </div>
          {/if}
        </div>
      {/if}
    </div>
  {/key}
</div>

<style>
  .clk {
    position: absolute;
    inset: 0;
    overflow-y: auto;
    background: var(--bg);
  }
  .tabs {
    position: sticky;
    top: 0;
    z-index: 3;
    display: flex;
    justify-content: center;
    gap: 6px;
    padding: 18px;
    background: linear-gradient(var(--bg) 70%, transparent);
  }
  .tabs button {
    display: flex;
    align-items: center;
    gap: 8px;
    height: 36px;
    padding: 0 16px;
    border-radius: 12px;
    color: var(--muted);
    font-weight: 550;
    transition:
      background var(--t),
      color var(--t);
  }
  .tabs button:hover {
    color: var(--text);
    background: var(--hover);
  }
  .tabs button.on {
    background: color-mix(in srgb, var(--text) 10%, transparent);
    color: var(--text);
  }
  .pane {
    max-width: 820px;
    margin: 0 auto;
    padding: 4vh 32px 80px;
  }
  .here {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 44px;
  }
  .big {
    font-size: clamp(64px, 11vw, 128px);
    font-weight: 250;
    letter-spacing: -0.04em;
    font-variant-numeric: tabular-nums;
    line-height: 1;
  }
  .sub {
    margin-top: 12px;
    color: var(--muted);
  }
  .zones {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 12px;
  }
  .zone {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 14px;
    min-height: 120px;
    padding: 18px;
    border-radius: 20px;
    background: color-mix(in srgb, var(--text) 4%, transparent);
  }
  .zone b {
    display: block;
    font-size: 15px;
  }
  .zone em {
    font-style: normal;
    font-size: 12.5px;
    color: var(--muted);
  }
  .zt {
    margin-top: auto;
    font-size: 34px;
    font-weight: 300;
    letter-spacing: -0.02em;
    font-variant-numeric: tabular-nums;
  }
  .zone.plus {
    align-items: center;
    justify-content: center;
    flex-direction: row;
    gap: 8px;
    color: var(--muted);
    background: transparent;
    box-shadow: inset 0 0 0 1px var(--line);
  }
  .zone.plus:hover {
    color: var(--text);
    background: var(--hover);
  }
  .zone.add input {
    background: none;
    border: 0;
    outline: none;
    color: var(--text);
    font-size: 15px;
  }
  .zl {
    display: flex;
    flex-direction: column;
    max-height: 200px;
    overflow-y: auto;
  }
  .zl button {
    display: flex;
    justify-content: space-between;
    padding: 7px 8px;
    border-radius: 8px;
    text-align: left;
  }
  .zl button:hover {
    background: var(--hover);
  }
  .x {
    position: absolute;
    top: 10px;
    right: 10px;
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    border-radius: 8px;
    color: var(--faint);
    opacity: 0;
    transition: opacity var(--t);
  }
  .zone:hover .x,
  .alarm:hover .x,
  .alarm.new .x {
    opacity: 1;
  }
  .x:hover {
    background: var(--hover);
    color: var(--text);
  }
  .list {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .alarm {
    position: relative;
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 18px 50px 18px 22px;
    border-radius: 20px;
    background: color-mix(in srgb, var(--text) 4%, transparent);
    transition: opacity var(--t);
  }
  .alarm > div {
    flex: 1;
    display: flex;
    flex-direction: column;
  }
  .alarm.off > div {
    opacity: 0.45;
  }
  .at {
    font-size: 40px;
    font-weight: 300;
    letter-spacing: -0.02em;
    font-variant-numeric: tabular-nums;
  }
  .alarm em {
    font-style: normal;
    color: var(--muted);
    font-size: 13px;
  }
  .tog {
    position: relative;
    width: 44px;
    height: 26px;
    border-radius: 13px;
    background: color-mix(in srgb, var(--text) 14%, transparent);
    transition: background var(--t);
  }
  .tog i {
    position: absolute;
    top: 3px;
    left: 3px;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: var(--text);
    transition: transform 260ms var(--spring);
  }
  .tog.on {
    background: var(--text);
  }
  .tog.on i {
    background: var(--bg);
    transform: translateX(18px);
  }
  .alarm.new {
    flex-wrap: wrap;
  }
  .alarm.new input[type='time'] {
    background: none;
    border: 0;
    outline: none;
    color: var(--text);
    font: 300 36px var(--font);
    color-scheme: dark;
  }
  .lab {
    flex: 1;
    min-width: 140px;
    height: 40px;
    padding: 0 14px;
    border: 0;
    border-radius: 12px;
    outline: none;
    background: color-mix(in srgb, var(--text) 6%, transparent);
    color: var(--text);
  }
  .days {
    display: flex;
    gap: 4px;
  }
  .days button {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    font-size: 12.5px;
    font-weight: 600;
    color: var(--muted);
    background: color-mix(in srgb, var(--text) 6%, transparent);
  }
  .days button.on {
    background: var(--text);
    color: var(--bg);
  }
  .pri,
  .addb,
  .presets button,
  .swa button {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    height: 40px;
    padding: 0 18px;
    border-radius: 13px;
    font-weight: 600;
    background: color-mix(in srgb, var(--text) 8%, transparent);
    transition:
      background var(--t),
      transform 200ms var(--spring);
  }
  .pri {
    background: var(--text);
    color: var(--bg);
  }
  .pri.big {
    height: 46px;
    padding: 0 26px;
  }
  .addb {
    align-self: center;
    margin-top: 8px;
  }
  button:active:not(:disabled) {
    transform: scale(0.97);
  }
  .none {
    text-align: center;
    color: var(--muted);
    padding: 30px 0 10px;
  }
  .setter {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 22px;
  }
  .dials {
    display: flex;
    gap: 14px;
  }
  .dials label {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    color: var(--faint);
    font-size: 12px;
  }
  .dials input {
    width: 120px;
    height: 110px;
    border: 0;
    border-radius: 24px;
    outline: none;
    text-align: center;
    background: color-mix(in srgb, var(--text) 5%, transparent);
    color: var(--text);
    font: 250 60px var(--font);
    font-variant-numeric: tabular-nums;
    -moz-appearance: textfield;
    appearance: textfield;
  }
  .dials input::-webkit-inner-spin-button {
    -webkit-appearance: none;
  }
  .dials input:focus {
    box-shadow: 0 0 0 1px color-mix(in srgb, var(--text) 25%, transparent);
  }
  .presets {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 6px;
  }
  .presets button {
    height: 32px;
    padding: 0 13px;
    font-size: 13px;
    border-radius: 99px;
  }
  .startrow {
    display: flex;
    gap: 10px;
    width: min(460px, 100%);
  }
  .timers {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 14px;
    margin-top: 40px;
  }
  .tm {
    position: relative;
    display: grid;
    place-items: center;
    padding: 22px;
    border-radius: 24px;
    background: color-mix(in srgb, var(--text) 4%, transparent);
  }
  .tm svg {
    grid-area: 1 / 1;
    width: 170px;
    height: 170px;
    transform: rotate(-90deg);
  }
  .rg,
  .rf {
    fill: none;
    stroke-width: 3;
  }
  .rg {
    stroke: color-mix(in srgb, var(--text) 10%, transparent);
  }
  .rf {
    stroke: var(--text);
    stroke-linecap: round;
    stroke-dasharray: 283;
    transition: stroke-dashoffset 250ms linear;
  }
  .tt {
    grid-area: 1 / 1;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .tl {
    font-size: 30px;
    font-weight: 300;
    font-variant-numeric: tabular-nums;
  }
  .tt em {
    font-style: normal;
    font-size: 12px;
    color: var(--muted);
    max-width: 120px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .ta {
    display: flex;
    gap: 8px;
    margin-top: 12px;
  }
  .ta button {
    display: grid;
    place-items: center;
    width: 38px;
    height: 38px;
    border-radius: 50%;
    background: color-mix(in srgb, var(--text) 8%, transparent);
  }
  .sw {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .swt {
    margin: 4vh 0 34px;
    font-size: clamp(56px, 10vw, 110px);
    font-weight: 250;
    letter-spacing: -0.03em;
    font-variant-numeric: tabular-nums;
  }
  .swa {
    display: flex;
    gap: 10px;
  }
  .swa button {
    min-width: 130px;
    height: 46px;
  }
  .swa button:disabled {
    opacity: 0.4;
  }
  .laps {
    width: min(460px, 100%);
    margin-top: 34px;
  }
  .lp {
    display: flex;
    justify-content: space-between;
    padding: 12px 6px;
    border-bottom: 1px solid var(--line);
    font-variant-numeric: tabular-nums;
  }
  .lp span,
  .lp em {
    color: var(--muted);
    font-style: normal;
  }
</style>
