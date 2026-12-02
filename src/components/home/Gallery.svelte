<script>
  // Adding a widget: pick one on the left, see it live in each size it comes in, add the one you want.
  import { fly, fade } from 'svelte/transition';
  import { cubicOut } from 'svelte/easing';
  import { KINDS, SIZE_NAME, SPAN, available } from '../../lib/home.svelte.js';
  import Block from './Block.svelte';
  import { Plus, X } from '@lucide/svelte';

  let { onadd, onclose } = $props();
  const kinds = Object.keys(KINDS).filter(available);
  let pick = $state(kinds[0]);
  const meta = $derived(KINDS[pick]);
  const K = 0.62;
  const CELL = 170 * K;
  const GAP = 14 * K;
  const dims = (s) => [SPAN[s][0] * CELL + (SPAN[s][0] - 1) * GAP, SPAN[s][1] * CELL + (SPAN[s][1] - 1) * GAP];
</script>

<svelte:window onkeydown={(e) => e.key === 'Escape' && onclose()} />

<div class="scrim" transition:fade={{ duration: 220 }} onpointerdown={onclose} role="presentation"></div>
<div class="sheet" transition:fly={{ y: 40, duration: 380, easing: cubicOut }} role="dialog" aria-label="Add a widget">
  <aside>
    <h3>Widgets</h3>
    <div class="kinds">
      {#each kinds as k (k)}
        {@const I = KINDS[k].icon}
        <button class:on={pick === k} onclick={() => (pick = k)}><span class="ki"><I size={16} strokeWidth={1.8} /></span>{KINDS[k].name}</button>
      {/each}
    </div>
  </aside>
  <section>
    <button class="x" onclick={onclose} aria-label="Close"><X size={17} /></button>
    {#key pick}
      <div class="head" in:fade={{ duration: 200 }}>
        <h2>{meta.name}</h2>
        <p>{meta.about}</p>
      </div>
      <div class="sizes" in:fly={{ y: 12, duration: 360, easing: cubicOut }}>
        {#each meta.sizes as s (s)}
          {@const [w, h] = dims(s)}
          <div class="opt">
            <div class="prev" style:width="{w}px" style:height="{h}px" style:--k={K} inert>
              <Block block={{ id: 'p-' + pick + s, size: s, stack: [pick], at: 0 }} />
            </div>
            <div class="foot">
              <span>{SIZE_NAME[s]}</span>
              <button onclick={() => onadd(pick, s)}><Plus size={14} /> Add</button>
            </div>
          </div>
        {/each}
      </div>
    {/key}
  </section>
</div>

<style>
  .scrim {
    position: fixed;
    inset: 0;
    z-index: 900;
    background: rgba(0, 0, 0, 0.45);
    backdrop-filter: blur(6px);
  }
  .sheet {
    position: fixed;
    left: 50%;
    top: 50%;
    translate: -50% -50%;
    z-index: 901;
    display: flex;
    width: min(920px, calc(100vw - 48px));
    height: min(600px, calc(100vh - 80px));
    border-radius: 28px;
    overflow: hidden;
    background: var(--surface);
    box-shadow:
      0 0 0 1px var(--line),
      0 40px 100px -30px rgba(0, 0, 0, 0.9);
  }
  aside {
    width: 230px;
    flex: none;
    display: flex;
    flex-direction: column;
    padding: 20px 12px;
    background: color-mix(in srgb, var(--text) 3%, transparent);
  }
  h3 {
    margin: 0 10px 12px;
    font-size: 17px;
  }
  .kinds {
    flex: 1;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .kinds button {
    display: flex;
    align-items: center;
    gap: 11px;
    height: 40px;
    padding: 0 10px;
    border-radius: 12px;
    color: var(--muted);
    font-size: 13.5px;
    font-weight: 550;
    text-align: left;
    transition:
      background var(--t-fast),
      color var(--t-fast);
  }
  .kinds button:hover {
    background: var(--hover);
    color: var(--text);
  }
  .kinds button.on {
    background: color-mix(in srgb, var(--text) 9%, transparent);
    color: var(--text);
  }
  .ki {
    display: grid;
    place-items: center;
    width: 28px;
    height: 28px;
    border-radius: 8px;
    background: color-mix(in srgb, var(--text) 8%, transparent);
  }
  section {
    position: relative;
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    padding: 28px 32px;
    overflow-y: auto;
  }
  .x {
    position: absolute;
    top: 16px;
    right: 16px;
    display: grid;
    place-items: center;
    width: 34px;
    height: 34px;
    border-radius: 50%;
    color: var(--muted);
    background: color-mix(in srgb, var(--text) 6%, transparent);
  }
  .x:hover {
    color: var(--text);
  }
  h2 {
    margin: 0;
    font-size: 26px;
    font-weight: 750;
    letter-spacing: -0.02em;
  }
  .head p {
    margin: 4px 0 0;
    color: var(--muted);
  }
  .sizes {
    flex: 1;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 28px;
    padding: 24px 0;
  }
  .opt {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
  }
  .prev {
    position: relative;
    border-radius: calc(var(--k) * 26px);
    overflow: hidden;
    background: color-mix(in srgb, var(--text) 7%, var(--bg));
    box-shadow:
      inset 0 1px 0 color-mix(in srgb, var(--text) 10%, transparent),
      0 20px 40px -20px rgba(0, 0, 0, 0.8);
  }
  .foot {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 13px;
    color: var(--muted);
  }
  .foot button {
    display: flex;
    align-items: center;
    gap: 5px;
    height: 30px;
    padding: 0 13px;
    border-radius: 99px;
    background: var(--text);
    color: var(--bg);
    font-weight: 650;
    transition: transform 200ms var(--spring);
  }
  .foot button:active {
    transform: scale(0.94);
  }
</style>
