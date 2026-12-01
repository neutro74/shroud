<script module>
  // ANSI colours (SGR) to styled spans. Text is escaped; only colour and weight come through.
  const BASIC = ['#3b3d4f', '#ff6b7a', '#7ee0a8', '#ffd35c', '#7aa8ff', '#d08bff', '#6bd8e8', '#d7d9e6'];
  const BRIGHT = ['#6b6f86', '#ff8f9b', '#a5f0c4', '#ffe08a', '#a3c3ff', '#e2b3ff', '#9ce8f2', '#ffffff'];
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  function c256(n) {
    if (n < 8) return BASIC[n];
    if (n < 16) return BRIGHT[n - 8];
    if (n >= 232) {
      const v = 8 + (n - 232) * 10;
      return `rgb(${v},${v},${v})`;
    }
    n -= 16;
    const k = [0, 95, 135, 175, 215, 255];
    return `rgb(${k[Math.floor(n / 36)]},${k[Math.floor(n / 6) % 6]},${k[n % 6]})`;
  }
  export function ansi(text, state = {}) {
    let out = '';
    const style = () => {
      const s = [];
      if (state.fg) s.push(`color:${state.fg}`);
      if (state.bg) s.push(`background:${state.bg}`);
      if (state.bold) s.push('font-weight:700');
      if (state.dim) s.push('opacity:.65');
      if (state.italic) s.push('font-style:italic');
      if (state.under) s.push('text-decoration:underline');
      return s.join(';');
    };
    const parts = text.split(/\x1b\[([\d;]*)m/);
    for (let i = 0; i < parts.length; i++) {
      if (i % 2 === 0) {
        if (!parts[i]) continue;
        const st = style();
        out += st ? `<span style="${st}">${esc(parts[i])}</span>` : esc(parts[i]);
        continue;
      }
      const codes = parts[i] === '' ? [0] : parts[i].split(';').map(Number);
      for (let j = 0; j < codes.length; j++) {
        const c = codes[j];
        if (c === 0) for (const k of Object.keys(state)) delete state[k];
        else if (c === 1) state.bold = true;
        else if (c === 2) state.dim = true;
        else if (c === 3) state.italic = true;
        else if (c === 4) state.under = true;
        else if (c === 22) state.bold = state.dim = false;
        else if (c === 23) state.italic = false;
        else if (c === 24) state.under = false;
        else if (c >= 30 && c <= 37) state.fg = BASIC[c - 30];
        else if (c >= 90 && c <= 97) state.fg = BRIGHT[c - 90];
        else if (c === 39) delete state.fg;
        else if (c >= 40 && c <= 47) state.bg = BASIC[c - 40];
        else if (c >= 100 && c <= 107) state.bg = BRIGHT[c - 100];
        else if (c === 49) delete state.bg;
        else if ((c === 38 || c === 48) && codes[j + 1] === 5) {
          state[c === 38 ? 'fg' : 'bg'] = c256(codes[j + 2]);
          j += 2;
        } else if ((c === 38 || c === 48) && codes[j + 1] === 2) {
          state[c === 38 ? 'fg' : 'bg'] = `rgb(${codes[j + 2]},${codes[j + 3]},${codes[j + 4]})`;
          j += 4;
        }
      }
    }
    return out;
  }
</script>

<script>
  // A program's terminal: its output (stdout, stderr in red, images), and a line to type input while it runs.
  import { tick } from 'svelte';
  import { fly } from 'svelte/transition';
  import { CornerDownLeft } from '@lucide/svelte';

  let { chunks = [], running = false, oninput = null, placeholder = 'Type input and press Enter' } = $props();
  let box = $state();
  let line = $state('');
  let input = $state();

  // Rebuilt from chunks: carriage returns rewrite the current line, so progress bars animate in place.
  const rows = $derived.by(() => {
    const out = [];
    const st = { out: {}, err: {}, in: {} };
    let cur = { kind: 'text', parts: [] };
    out.push(cur);
    for (const c of chunks) {
      if (c.s === 'img' || c.s === 'note') {
        out.push({ kind: c.s, d: c.d });
        cur = { kind: 'text', parts: [] };
        out.push(cur);
        continue;
      }
      const lines = c.d.replace(/\x1b\[[\d;]*[ABCDGHJKf]/g, '').split('\n');
      lines.forEach((l, i) => {
        if (i > 0) {
          cur = { kind: 'text', parts: [] };
          out.push(cur);
        }
        if (l.includes('\r')) {
          const last = l.split('\r').filter(Boolean).pop() ?? '';
          cur.parts = [];
          l = last;
        }
        if (l) cur.parts.push({ s: c.s, html: ansi(l, st[c.s] ?? {}) });
      });
    }
    return out;
  });

  $effect(() => {
    rows.length;
    chunks.length;
    tick().then(() => box && (box.scrollTop = box.scrollHeight));
  });
  $effect(() => {
    if (running) tick().then(() => input?.focus());
  });

  function send(e) {
    e.preventDefault();
    oninput?.(line);
    line = '';
  }
</script>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
<div class="term" bind:this={box} onclick={() => running && window.getSelection()?.isCollapsed && input?.focus()}>
  {#each rows as r, i (i)}
    {#if r.kind === 'text'}
      <div class="ln">{#each r.parts as p}<span class={p.s}>{@html p.html}</span>{/each}{#if !r.parts.length}&#8203;{/if}</div>
    {:else if r.kind === 'img'}
      <img src="data:image/png;base64,{r.d}" alt="Plot" in:fly={{ y: 8, duration: 260 }} />
    {:else if r.kind === 'note'}
      <div class="note">{r.d}</div>
    {/if}
  {/each}
  {#if running && oninput}
    <form class="prompt" onsubmit={send}>
      <span class="caret">›</span>
      <input bind:this={input} bind:value={line} {placeholder} spellcheck="false" autocomplete="off" />
      <button aria-label="Send"><CornerDownLeft size={13} /></button>
    </form>
  {/if}
</div>

<style>
  .term {
    height: 100%;
    overflow: auto;
    padding: 10px 14px 14px;
    font-family: var(--mono);
    font-size: 12.8px;
    line-height: 1.55;
    color: var(--text);
    background: color-mix(in srgb, var(--bg) 70%, #000);
    cursor: text;
  }
  .ln {
    white-space: pre-wrap;
    word-break: break-word;
    min-height: 1.55em;
  }
  .err {
    color: #ff9da6;
  }
  .in {
    color: #8fd3ff;
  }
  .note {
    margin: 6px 0;
    color: var(--faint);
    font-size: 11.5px;
  }
  img {
    display: block;
    max-width: min(560px, 100%);
    margin: 8px 0;
    border-radius: 10px;
    background: #fff;
  }
  .prompt {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 4px;
  }
  .caret {
    color: #7ee0a8;
  }
  .prompt input {
    flex: 1;
    background: none;
    border: 0;
    outline: none;
    color: var(--text);
    font: inherit;
  }
  .prompt button {
    display: grid;
    place-items: center;
    width: 24px;
    height: 22px;
    border-radius: 6px;
    color: var(--faint);
  }
  .prompt button:hover {
    background: var(--hover);
    color: var(--text);
  }
</style>
