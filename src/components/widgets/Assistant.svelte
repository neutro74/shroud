<script>
  import { send } from '../../lib/ai.svelte.js';
  import { openApp } from '../../lib/shards.js';
  import { Sparkles, ArrowUp } from '@lucide/svelte';
  let { size } = $props();
  let text = $state('');
  function ask(e) {
    e.preventDefault();
    if (!text.trim()) return;
    const q = text;
    text = '';
    openApp('ai');
    send(q);
  }
</script>

<form class="aw" onsubmit={ask}>
  <div class="head"><Sparkles size={15} strokeWidth={1.7} /> Ask</div>
  <div class="box">
    <input bind:value={text} placeholder="Ask anything" />
    <button class:on={text.trim()} aria-label="Ask"><ArrowUp size={15} /></button>
  </div>
</form>

<style>
  .aw {
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 10px;
  }
  .head {
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 12.5px;
    font-weight: 600;
    color: var(--muted);
  }
  .box {
    display: flex;
    align-items: center;
    gap: 6px;
    height: 44px;
    padding: 0 6px 0 14px;
    border-radius: 14px;
    background: color-mix(in srgb, var(--bg) 60%, transparent);
    border: 1px solid var(--line);
  }
  .box:focus-within {
    border-color: color-mix(in srgb, var(--text) 25%, transparent);
  }
  input {
    flex: 1;
    min-width: 0;
    background: none;
    border: 0;
    outline: none;
    color: var(--text);
    font-size: 14px;
  }
  button {
    display: grid;
    place-items: center;
    width: 32px;
    height: 32px;
    border-radius: 10px;
    background: var(--surface2);
    color: var(--faint);
    transition:
      background var(--t),
      color var(--t);
  }
  button.on {
    background: var(--text);
    color: var(--bg);
  }
</style>
