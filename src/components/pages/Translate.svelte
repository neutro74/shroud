<script>
  // Translate: type on the left, read it in another language on the right. The assistant's model translates,
  // as you type (it waits for a pause), keeping tone and formatting.
  import { fade, fly } from 'svelte/transition';
  import { cubicOut } from 'svelte/easing';
  import { complete } from '../../lib/aiquick.js';
  import { tip } from '../../lib/tooltip.js';
  import { toast } from '../../lib/state.svelte.js';
  import { ArrowLeftRight, Copy, X, Languages } from '@lucide/svelte';

  const LANGS = ['English', 'Spanish', 'French', 'German', 'Italian', 'Portuguese', 'Dutch', 'Russian', 'Ukrainian', 'Polish', 'Turkish', 'Arabic', 'Hebrew', 'Hindi', 'Bengali', 'Urdu', 'Chinese (Simplified)', 'Chinese (Traditional)', 'Japanese', 'Korean', 'Vietnamese', 'Thai', 'Indonesian', 'Filipino', 'Swedish', 'Norwegian', 'Danish', 'Finnish', 'Greek', 'Czech', 'Romanian', 'Hungarian', 'Latin'];
  let from = $state(localStorage.getItem('shroud:tr-from') || 'auto');
  let to = $state(localStorage.getItem('shroud:tr-to') || (navigator.language.startsWith('es') ? 'English' : 'Spanish'));
  let text = $state('');
  let out = $state('');
  let detected = $state('');
  let busy = $state(false);
  let ctrl = null;
  $effect(() => {
    localStorage.setItem('shroud:tr-from', from);
    localStorage.setItem('shroud:tr-to', to);
  });

  $effect(() => {
    const src = text;
    const a = from;
    const b = to;
    if (!src.trim()) {
      out = '';
      detected = '';
      return;
    }
    const t = setTimeout(() => run(src, a, b), 650);
    return () => clearTimeout(t);
  });
  async function run(src, a, b) {
    ctrl?.abort();
    ctrl = new AbortController();
    busy = true;
    try {
      const res = await complete(
        {
          system: `You are a translator. Translate the user's text ${a === 'auto' ? 'from whatever language it is in' : `from ${a}`} into ${b}. Keep the meaning, tone, line breaks and formatting. ${a === 'auto' ? 'Start your answer with the source language name in square brackets, like [French], then a new line, then only the translation.' : 'Answer with only the translation.'} Never explain or add anything else.`,
          messages: [{ role: 'user', content: src }],
        },
        (t) => {
          const m = a === 'auto' ? t.match(/^\[([^\]\n]{2,30})\]\n?/) : null;
          if (m) detected = m[1];
          out = m ? t.slice(m[0].length) : a === 'auto' && t.startsWith('[') ? '' : t;
        },
        ctrl.signal,
      );
      if (!res) out = '';
    } catch (e) {
      if (!ctrl.signal.aborted) toast(e.message, { icon: 'alert' });
    } finally {
      busy = false;
    }
  }
  function swap() {
    const src = from === 'auto' ? detected || 'English' : from;
    from = to;
    to = src;
    text = out;
  }
  const copy = () => navigator.clipboard.writeText(out).then(() => toast('Copied', { icon: 'check' }));
</script>

<div class="tr">
  <div class="inner" in:fly={{ y: 10, duration: 360, easing: cubicOut }}>
    <header>
      <span class="ic"><Languages size={20} strokeWidth={1.7} /></span>
      <h1>Translate</h1>
    </header>
    <div class="langs">
      <select bind:value={from}>
        <option value="auto">{detected && from === 'auto' ? `Detect: ${detected}` : 'Detect language'}</option>
        {#each LANGS as l (l)}<option>{l}</option>{/each}
      </select>
      <button class="swap" onclick={swap} use:tip={'Swap'}><ArrowLeftRight size={17} /></button>
      <select bind:value={to}>{#each LANGS as l (l)}<option>{l}</option>{/each}</select>
    </div>
    <div class="panes">
      <div class="pane">
        <textarea bind:value={text} placeholder="Type or paste text" spellcheck="true"></textarea>
        <div class="foot">
          <span>{text.length.toLocaleString()} / 5,000</span>
          {#if text}<button use:tip={'Clear'} onclick={() => (text = '')} transition:fade={{ duration: 120 }}><X size={15} /></button>{/if}
        </div>
      </div>
      <div class="pane out" class:busy>
        <div class="res">{#if out}{out}{:else}<span class="ph">{busy ? 'Translating…' : 'Translation'}</span>{/if}</div>
        <div class="foot">
          <span>{to}</span>
          {#if out && !busy}<button use:tip={'Copy'} onclick={copy} transition:fade={{ duration: 120 }}><Copy size={15} /></button>{/if}
        </div>
      </div>
    </div>
  </div>
</div>

<style>
  .tr {
    position: absolute;
    inset: 0;
    overflow-y: auto;
    background: var(--bg);
  }
  .inner {
    max-width: 1100px;
    margin: 0 auto;
    padding: 6vh 32px 60px;
  }
  header {
    display: flex;
    align-items: center;
    gap: 14px;
    margin-bottom: 26px;
  }
  .ic {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    border-radius: 14px;
    background: color-mix(in srgb, var(--text) 7%, transparent);
  }
  h1 {
    margin: 0;
    font-size: 26px;
    font-weight: 700;
    letter-spacing: -0.02em;
  }
  .langs {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    gap: 10px;
    align-items: center;
    margin-bottom: 12px;
  }
  select {
    height: 42px;
    padding: 0 14px;
    border: 0;
    border-radius: 13px;
    background: color-mix(in srgb, var(--text) 6%, transparent);
    color: var(--text);
    font: 550 14px var(--font);
  }
  .swap {
    display: grid;
    place-items: center;
    width: 42px;
    height: 42px;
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
  .panes {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }
  @media (max-width: 800px) {
    .panes {
      grid-template-columns: 1fr;
    }
  }
  .pane {
    display: flex;
    flex-direction: column;
    min-height: 340px;
    border-radius: 22px;
    background: color-mix(in srgb, var(--text) 4%, transparent);
    transition: box-shadow var(--t);
  }
  .pane:focus-within {
    box-shadow: 0 0 0 1px color-mix(in srgb, var(--text) 16%, transparent);
  }
  .pane.out {
    background: color-mix(in srgb, var(--text) 7%, transparent);
  }
  textarea,
  .res {
    flex: 1;
    padding: 22px 24px;
    font: 20px/1.55 var(--font);
    color: var(--text);
  }
  textarea {
    resize: none;
    border: 0;
    outline: none;
    background: none;
  }
  textarea::placeholder,
  .ph {
    color: var(--faint);
  }
  .res {
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    transition: opacity var(--t);
  }
  .busy .res {
    opacity: 0.75;
  }
  .foot {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 48px;
    padding: 0 12px 0 24px;
    font-size: 12.5px;
    color: var(--faint);
  }
  .foot button {
    display: grid;
    place-items: center;
    width: 32px;
    height: 32px;
    border-radius: 10px;
    color: var(--muted);
  }
  .foot button:hover {
    background: var(--hover);
    color: var(--text);
  }
</style>
