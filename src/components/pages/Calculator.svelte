<script>
  import { ui } from '../../lib/state.svelte.js';
  // shroud://calculator: a scientific calculator with history, and a unit converter.
  import { fly, slide, fade } from 'svelte/transition';
  import { flip } from 'svelte/animate';
  import { cubicOut } from 'svelte/easing';
  import { evaluate, formatNumber, UNIT_GROUPS, convertValue } from '../../lib/aitools.js';
  import { ArrowLeftRight, Delete, History, Trash2 } from '@lucide/svelte';

  let mode = $state('calc');
  let expr = $state('');
  let deg = $state(localStorage.getItem('shroud:calc-deg') === '1');
  let sci = $state(localStorage.getItem('shroud:calc-sci') !== '0');
  let history = $state(JSON.parse(localStorage.getItem('shroud:calc-history') || '[]'));
  let shake = $state(0);
  let ans = $state(0);
  $effect(() => localStorage.setItem('shroud:calc-deg', deg ? '1' : '0'));
  $effect(() => localStorage.setItem('shroud:calc-sci', sci ? '1' : '0'));
  $effect(() => localStorage.setItem('shroud:calc-history', JSON.stringify(history.slice(0, 100))));

  // After =, typing a number or function starts a new sum; an operator carries on from the answer.
  let fresh = false;
  const prepared = (s) => s.replace(/\bans\b/gi, `(${ans})`);
  const closed = (s) => s + ')'.repeat(Math.max(0, (s.match(/\(/g) ?? []).length - (s.match(/\)/g) ?? []).length));
  const preview = $derived.by(() => {
    if (!expr.trim()) return '';
    try {
      const v = evaluate(closed(prepared(expr)), deg);
      return Number.isFinite(v) || Number.isNaN(v) ? formatNumber(v) : String(v);
    } catch {
      return '';
    }
  });

  function equals() {
    if (!expr.trim()) return;
    try {
      const full = closed(expr);
      const v = evaluate(prepared(full), deg);
      history = [{ e: full, r: formatNumber(v), t: Date.now() }, ...history];
      ans = v;
      expr = Number.isFinite(v) ? String(Number(v.toPrecision(14))) : String(v);
      fresh = true;
    } catch {
      shake++;
    }
  }

  function put(s) {
    if (fresh && !/^[\s+\-*/^%!)]/.test(s)) expr = '';
    fresh = false;
    expr += s;
  }
  function back() {
    fresh = false;
    expr = expr.replace(/(sqrt\(|sin\(|cos\(|tan\(|asin\(|acos\(|atan\(|ln\(|log\(|abs\(|ans|pi|.)$/i, '');
  }

  const BASIC = [
    ['C', () => (expr = ''), 'fn'], ['(', () => put('('), 'fn'], [')', () => put(')'), 'fn'], ['÷', () => put('/'), 'op'],
    ['7', () => put('7')], ['8', () => put('8')], ['9', () => put('9')], ['×', () => put('*'), 'op'],
    ['4', () => put('4')], ['5', () => put('5')], ['6', () => put('6')], ['−', () => put('-'), 'op'],
    ['1', () => put('1')], ['2', () => put('2')], ['3', () => put('3')], ['+', () => put('+'), 'op'],
    ['0', () => put('0')], ['.', () => put('.')], ['⌫', back, 'fn'], ['=', equals, 'eq'],
  ];
  const SCI = [
    ['sin', () => put('sin(')], ['cos', () => put('cos(')], ['tan', () => put('tan(')], ['π', () => put('pi')],
    ['asin', () => put('asin(')], ['acos', () => put('acos(')], ['atan', () => put('atan(')], ['e', () => put('e')],
    ['ln', () => put('ln(')], ['log', () => put('log(')], ['√', () => put('sqrt(')], ['xʸ', () => put('^')],
    ['x²', () => put('^2')], ['x!', () => put('!')], ['%', () => put('%')], ['ans', () => put('ans')],
    ['1/x', () => put('1/(')], ['|x|', () => put('abs(')], ['mod', () => put(' mod ')], ['10ˣ', () => put('10^')],
  ];

  let pressed = $state('');
  function onKey(e) {
    if (mode !== 'calc' || e.target.closest?.('input, textarea')) return;
    const k = e.key;
    let label = null;
    if (/^[0-9.()+\-*/^%!]$/.test(k)) (put(k), (label = { '*': '×', '/': '÷', '-': '−' }[k] ?? k));
    else if (k === 'Enter' || k === '=') (equals(), (label = '='));
    else if (k === 'Backspace') (back(), (label = '⌫'));
    else if (k === 'Escape' || k === 'Delete') ((expr = ''), (label = 'C'));
    else return;
    e.preventDefault();
    pressed = label;
    setTimeout(() => pressed === label && (pressed = ''), 120);
  }

  /* ----- converter ----- */
  const GROUP_NAMES = { length: 'Length', mass: 'Weight', volume: 'Volume', area: 'Area', speed: 'Speed', temperature: 'Temperature', time: 'Time', data: 'Data', energy: 'Energy', pressure: 'Pressure', power: 'Power', angle: 'Angle' };
  let group = $state('length');
  let from = $state('mi');
  let to = $state('km');
  let amount = $state('1');
  $effect(() => {
    const units = UNIT_GROUPS[group];
    if (!units.includes(from)) from = units[0];
    if (!units.includes(to)) to = units[1] ?? units[0];
  });
  const converted = $derived.by(() => {
    const v = Number(amount);
    if (!amount.trim() || !Number.isFinite(v)) return '';
    try {
      return formatNumber(convertValue(v, from, to).value);
    } catch {
      return '';
    }
  });
  const swap = () => ([from, to] = [to, from]);
</script>

<svelte:window onkeydown={(e) => ui.space === 'apps' && onKey(e)} />

<div class="calc">
  <div class="seg">
    <span class="thumb" class:right={mode === 'conv'}></span>
    <button class:on={mode === 'calc'} onclick={() => (mode = 'calc')}>Calculator</button>
    <button class:on={mode === 'conv'} onclick={() => (mode = 'conv')}>Converter</button>
  </div>

  {#if mode === 'calc'}
    <div class="wrap" in:fly={{ y: 10, duration: 300, easing: cubicOut }}>
      <div class="pad">
        <div class="display">
          <div class="flags">
            <button class:on={deg} onclick={() => (deg = !deg)}>{deg ? 'DEG' : 'RAD'}</button>
            <button class:on={sci} onclick={() => (sci = !sci)}>SCI</button>
          </div>
          {#key shake}
            <div class="expr" class:shake={shake > 0}>{expr.replace(/\*/g, '×').replace(/\//g, '÷') || '0'}</div>
          {/key}
          <div class="res">{#if preview && preview !== expr}{#key preview}<span in:fly={{ y: 6, duration: 160 }}>= {preview}</span>{/key}{/if}</div>
        </div>
        <div class="keys" class:sci>
          {#if sci}
            <div class="sk" transition:slide={{ duration: 260, axis: 'x' }}>
              {#each SCI as [label, run] (label)}
                <button class="k s" class:down={pressed === label} onclick={run}>{label}</button>
              {/each}
            </div>
          {/if}
          <div class="bk">
            {#each BASIC as [label, run, kind] (label)}
              <button class="k {kind ?? ''}" class:down={pressed === label} onclick={run}>
                {#if label === '⌫'}<Delete size={18} />{:else}{label}{/if}
              </button>
            {/each}
          </div>
        </div>
      </div>
      <aside class="hist">
        <h4><History size={14} /> History {#if history.length}<button onclick={() => (history = [])} aria-label="Clear"><Trash2 size={13} /></button>{/if}</h4>
        <div class="hl">
          {#each history as h (h.t)}
            <button class="hi" onclick={() => (expr = h.e)} animate:flip={{ duration: 220 }} in:fly={{ y: -8, duration: 240 }}>
              <span>{h.e.replace(/\*/g, '×').replace(/\//g, '÷')}</span>
              <b>{h.r}</b>
            </button>
          {:else}
            <p>Your calculations show up here.</p>
          {/each}
        </div>
      </aside>
    </div>
  {:else}
    <div class="conv" in:fly={{ y: 10, duration: 300, easing: cubicOut }}>
      <div class="groups">
        {#each Object.keys(UNIT_GROUPS) as g (g)}
          <button class:on={group === g} onclick={() => (group = g)}>{GROUP_NAMES[g] ?? g}</button>
        {/each}
      </div>
      <div class="cbox">
        <div class="side">
          <input class="num" bind:value={amount} inputmode="decimal" />
          <select bind:value={from}>{#each UNIT_GROUPS[group] as u (u)}<option>{u}</option>{/each}</select>
        </div>
        <button class="swap" onclick={swap} aria-label="Swap"><ArrowLeftRight size={18} /></button>
        <div class="side">
          {#key converted + to}<div class="num out" in:fade={{ duration: 160 }}>{converted || '—'}</div>{/key}
          <select bind:value={to}>{#each UNIT_GROUPS[group] as u (u)}<option>{u}</option>{/each}</select>
        </div>
      </div>
    </div>
  {/if}
</div>

<style>
  /* Full height and flush: the keypad and its display on the left, history on the right. No cards. */
  .calc {
    position: absolute;
    inset: 0;
    background: var(--bg);
  }
  .seg {
    position: absolute;
    top: 18px;
    left: calc((100% - 300px) / 2);
    translate: -50% 0;
    z-index: 2;
    display: grid;
    grid-template-columns: 1fr 1fr;
    padding: 3px;
    border-radius: 12px;
    background: color-mix(in srgb, var(--text) 6%, transparent);
  }
  .seg button {
    position: relative;
    z-index: 1;
    height: 30px;
    padding: 0 20px;
    border-radius: 9px;
    color: var(--muted);
    font-weight: 550;
    font-size: 13px;
    transition: color var(--t);
  }
  .seg button.on {
    color: var(--text);
  }
  .thumb {
    position: absolute;
    top: 3px;
    bottom: 3px;
    left: 3px;
    width: calc(50% - 3px);
    border-radius: 9px;
    background: color-mix(in srgb, var(--text) 11%, transparent);
    transition: transform 340ms var(--glide);
  }
  .thumb.right {
    transform: translateX(100%);
  }
  .wrap {
    position: absolute;
    inset: 0;
    display: grid;
    grid-template-columns: 1fr 300px;
  }
  .pad {
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    width: 100%;
    max-width: 640px;
    margin: 0 auto;
    padding: 70px 32px 40px;
    min-height: 0;
  }
  .display {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    justify-content: flex-end;
    flex: 1;
    min-height: 150px;
    padding: 0 6px 22px;
  }
  .flags {
    position: absolute;
    bottom: 30px;
    left: 6px;
    display: flex;
    gap: 6px;
  }
  .flags button {
    height: 24px;
    padding: 0 9px;
    border-radius: 7px;
    font-size: 11px;
    font-weight: 650;
    letter-spacing: 0.04em;
    color: var(--faint);
    background: color-mix(in srgb, var(--text) 5%, transparent);
    transition:
      color var(--t),
      background var(--t);
  }
  .flags button.on {
    color: var(--text);
    background: color-mix(in srgb, var(--text) 12%, transparent);
  }
  .expr {
    max-width: 100%;
    font-size: clamp(40px, 7vw, 72px);
    font-weight: 300;
    letter-spacing: -0.03em;
    line-height: 1.05;
    text-align: right;
    overflow-wrap: anywhere;
    font-variant-numeric: tabular-nums;
  }
  .expr.shake {
    animation: shake 380ms var(--ease);
  }
  @keyframes shake {
    20%,
    60% {
      transform: translateX(-6px);
    }
    40%,
    80% {
      transform: translateX(6px);
    }
  }
  .res {
    height: 30px;
    margin-top: 6px;
    font-size: 22px;
    color: var(--muted);
    font-variant-numeric: tabular-nums;
  }
  .keys {
    display: flex;
    gap: 10px;
  }
  .sk {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;
    flex: 4;
  }
  .bk {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;
    flex: 4;
  }
  .keys.sci .bk {
    flex: 4;
  }
  .k {
    height: clamp(48px, 8.5vh, 68px);
    border-radius: 18px;
    font-size: 21px;
    font-weight: 450;
    color: var(--text);
    background: color-mix(in srgb, var(--text) 6%, transparent);
    transition:
      background 160ms,
      transform 200ms var(--spring);
  }
  .k:hover {
    background: color-mix(in srgb, var(--text) 10%, transparent);
  }
  .k:active,
  .k.down {
    transform: scale(0.94);
    background: color-mix(in srgb, var(--text) 16%, transparent);
  }
  .k.s {
    font-size: 15px;
    color: var(--muted);
    background: transparent;
  }
  .k.s:hover {
    background: color-mix(in srgb, var(--text) 6%, transparent);
    color: var(--text);
  }
  .k.fn {
    color: var(--muted);
  }
  .k.op {
    background: color-mix(in srgb, var(--text) 13%, transparent);
    font-size: 24px;
  }
  .k.eq {
    background: var(--text);
    color: var(--bg);
    font-size: 26px;
  }
  .k.eq:hover {
    background: color-mix(in srgb, var(--text) 88%, var(--bg));
  }
  .hist {
    display: flex;
    flex-direction: column;
    min-height: 0;
    padding: 20px 14px 14px;
    background: color-mix(in srgb, var(--text) 2.5%, transparent);
  }
  .hist h4 {
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0 6px 12px;
    font-size: 12px;
    font-weight: 600;
    color: var(--faint);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
  .hist h4 button {
    margin-left: auto;
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    border-radius: 8px;
    color: var(--faint);
  }
  .hist h4 button:hover {
    background: var(--hover);
    color: var(--text);
  }
  .hl {
    flex: 1;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .hi {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 2px;
    padding: 10px 12px;
    border-radius: 12px;
    text-align: right;
    transition: background var(--t);
  }
  .hi:hover {
    background: var(--hover);
  }
  .hi span {
    font-size: 13px;
    color: var(--muted);
    overflow-wrap: anywhere;
  }
  .hi b {
    font-size: 19px;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
  }
  .hist p {
    margin: 30px 10px;
    text-align: center;
    font-size: 13px;
    color: var(--faint);
  }
  .conv {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 34px;
    padding: 70px 32px 40px;
  }
  .groups {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 6px;
    max-width: 720px;
  }
  .groups button {
    height: 32px;
    padding: 0 14px;
    border-radius: 99px;
    color: var(--muted);
    font-weight: 550;
    font-size: 13px;
    transition:
      background var(--t),
      color var(--t);
  }
  .groups button:hover {
    color: var(--text);
    background: var(--hover);
  }
  .groups button.on {
    background: var(--text);
    color: var(--bg);
  }
  .cbox {
    display: flex;
    align-items: center;
    gap: 18px;
    width: min(760px, 100%);
  }
  .side {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .num {
    width: 100%;
    height: 84px;
    padding: 0 20px;
    border: 0;
    border-radius: 20px;
    outline: none;
    background: color-mix(in srgb, var(--text) 5%, transparent);
    color: var(--text);
    font: 300 40px/84px var(--font);
    letter-spacing: -0.02em;
    font-variant-numeric: tabular-nums;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    transition: box-shadow var(--t);
  }
  input.num:focus {
    box-shadow: 0 0 0 1px color-mix(in srgb, var(--text) 25%, transparent);
  }
  .num.out {
    background: transparent;
    box-shadow: inset 0 0 0 1px var(--line);
  }
  select {
    height: 40px;
    padding: 0 12px;
    border-radius: 12px;
    border: 0;
    background: color-mix(in srgb, var(--text) 6%, transparent);
    color: var(--text);
    font: inherit;
  }
  .swap {
    display: grid;
    place-items: center;
    width: 46px;
    height: 46px;
    margin-bottom: 50px;
    border-radius: 50%;
    color: var(--muted);
    background: color-mix(in srgb, var(--text) 6%, transparent);
    transition:
      transform 360ms var(--spring),
      color var(--t);
  }
  .swap:hover {
    color: var(--text);
    transform: rotate(180deg);
  }
  @media (max-width: 860px) {
    .wrap {
      grid-template-columns: 1fr;
    }
    .hist {
      display: none;
    }
    .seg {
      left: 50%;
    }
  }
</style>
