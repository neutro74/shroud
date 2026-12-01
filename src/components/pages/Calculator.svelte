<script>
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

<svelte:window onkeydown={onKey} />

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
  .calc {
    position: absolute;
    inset: 0;
    overflow: auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 22px;
    padding: 32px 24px;
    background: var(--bg);
  }
  .seg {
    position: relative;
    display: grid;
    grid-template-columns: 1fr 1fr;
    padding: 3px;
    border-radius: 12px;
    background: var(--surface);
    border: 1px solid var(--line);
  }
  .seg button {
    position: relative;
    z-index: 1;
    height: 32px;
    padding: 0 22px;
    border-radius: 9px;
    color: var(--muted);
    font-weight: 550;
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
    background: var(--raised);
    transition: transform 340ms var(--glide);
  }
  .thumb.right {
    transform: translateX(100%);
  }
  .wrap {
    display: flex;
    gap: 16px;
    align-items: stretch;
  }
  .pad {
    padding: 16px;
    border-radius: 24px;
    background: var(--surface);
    border: 1px solid var(--line);
    box-shadow: 0 24px 60px -30px rgba(0, 0, 0, 0.7);
  }
  .display {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    justify-content: flex-end;
    min-height: 118px;
    padding: 14px 16px;
    margin-bottom: 14px;
    border-radius: 16px;
    background: var(--bg);
    overflow: hidden;
  }
  .flags {
    position: absolute;
    top: 10px;
    left: 12px;
    display: flex;
    gap: 4px;
  }
  .flags button {
    padding: 2px 7px;
    border-radius: 6px;
    font-size: 10.5px;
    font-weight: 700;
    letter-spacing: 0.06em;
    color: var(--faint);
    border: 1px solid var(--line);
  }
  .flags button.on {
    color: var(--text);
    background: var(--surface2);
  }
  .expr {
    max-width: 100%;
    font-size: 34px;
    font-weight: 300;
    font-variant-numeric: tabular-nums;
    letter-spacing: -0.01em;
    word-break: break-all;
    text-align: right;
  }
  .expr.shake {
    animation: shake 360ms var(--ease);
  }
  @keyframes shake {
    25% {
      transform: translateX(-6px);
    }
    50% {
      transform: translateX(5px);
    }
    75% {
      transform: translateX(-3px);
    }
  }
  .res {
    height: 22px;
    font-size: 17px;
    color: var(--muted);
    font-variant-numeric: tabular-nums;
  }
  .keys {
    display: flex;
    gap: 10px;
  }
  .sk,
  .bk {
    display: grid;
    grid-template-columns: repeat(4, 62px);
    gap: 8px;
  }
  .k {
    height: 56px;
    border-radius: 16px;
    background: var(--surface2);
    font-size: 19px;
    font-weight: 450;
    display: grid;
    place-items: center;
    transition:
      background var(--t-fast),
      transform 180ms var(--spring),
      filter var(--t-fast);
  }
  .k:hover {
    background: var(--raised);
  }
  .k:active,
  .k.down {
    transform: scale(0.9);
    filter: brightness(1.2);
  }
  .k.s {
    font-size: 14px;
    color: var(--muted);
    background: color-mix(in srgb, var(--surface2) 60%, transparent);
  }
  .k.fn {
    color: var(--muted);
  }
  .k.op {
    background: color-mix(in srgb, var(--text) 12%, var(--surface2));
    font-size: 22px;
  }
  .k.eq {
    background: var(--text);
    color: var(--bg);
    font-size: 24px;
  }
  .hist {
    width: 240px;
    display: flex;
    flex-direction: column;
    padding: 14px;
    border-radius: 24px;
    background: var(--surface);
    border: 1px solid var(--line);
  }
  .hist h4 {
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 2px 4px 10px;
    font-size: 13px;
    color: var(--muted);
  }
  .hist h4 button {
    margin-left: auto;
    display: grid;
    place-items: center;
    width: 24px;
    height: 24px;
    border-radius: 7px;
    color: var(--faint);
  }
  .hist h4 button:hover {
    background: var(--hover);
    color: #ff8f8f;
  }
  .hl {
    flex: 1;
    overflow-y: auto;
    min-height: 0;
    max-height: 430px;
  }
  .hi {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    width: 100%;
    padding: 8px 10px;
    border-radius: 10px;
    font-variant-numeric: tabular-nums;
  }
  .hi:hover {
    background: var(--hover);
  }
  .hi span {
    color: var(--muted);
    font-size: 12.5px;
    word-break: break-all;
  }
  .hi b {
    font-size: 17px;
    font-weight: 550;
  }
  .hist p {
    margin: 8px 4px;
    color: var(--faint);
    font-size: 12.5px;
  }
  .conv {
    width: min(720px, 100%);
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .groups {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    justify-content: center;
  }
  .groups button {
    height: 32px;
    padding: 0 13px;
    border-radius: 99px;
    background: var(--surface);
    border: 1px solid var(--line);
    color: var(--muted);
    font-weight: 500;
    transition:
      background var(--t-fast),
      color var(--t-fast);
  }
  .groups button.on {
    background: var(--text);
    color: var(--bg);
  }
  .cbox {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 18px;
    border-radius: 24px;
    background: var(--surface);
    border: 1px solid var(--line);
  }
  .side {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .num {
    height: 64px;
    padding: 0 16px;
    border-radius: 14px;
    background: var(--bg);
    border: 1px solid var(--line);
    outline: none;
    font-size: 28px;
    font-weight: 350;
    font-variant-numeric: tabular-nums;
    display: flex;
    align-items: center;
    overflow: hidden;
    color: var(--text);
  }
  .num.out {
    color: var(--text);
  }
  select {
    height: 38px;
    padding: 0 10px;
    border-radius: 10px;
    background: var(--surface2);
    border: 1px solid var(--line);
    color: var(--text);
  }
  .swap {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    flex: none;
    border-radius: 50%;
    background: var(--surface2);
    border: 1px solid var(--line);
    transition: transform 380ms var(--spring);
  }
  .swap:hover {
    transform: rotate(180deg);
  }
</style>
