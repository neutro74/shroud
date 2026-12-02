<script>
  // The Home Shard: a greeting over your live background and a board of widgets you arrange yourself.
  import { fly, fade, scale } from 'svelte/transition';
  import { flip } from 'svelte/animate';
  import { cubicOut } from 'svelte/easing';
  import { settings } from '../../lib/state.svelte.js';
  import { account } from '../../lib/account.svelte.js';
  import { WIDGETS } from '../widgets/index.js';
  import Modal from '../ui/Modal.svelte';
  import { SlidersHorizontal, Check, Plus, X, Scaling, GripVertical } from '@lucide/svelte';

  let edit = $state(false);
  let adding = $state(false);
  let dragging = $state(null);

  // A board still on the first default layout moves to the current one (with the newer widgets).
  const FIRST = 'clock,weather,chat,assistant,tabs,calendar,notes';
  $effect(() => {
    if (settings.widgets.map((w) => w.type).join() !== FIRST) return;
    settings.widgets = [
      { id: 'w1', type: 'clock', size: 'm' },
      { id: 'w2', type: 'weather', size: 's' },
      { id: 'w3', type: 'chat', size: 's' },
      { id: 'w8', type: 'games', size: 'm' },
      { id: 'w4', type: 'assistant', size: 'm' },
      { id: 'w5', type: 'tabs', size: 'm' },
      { id: 'w9', type: 'friends', size: 's' },
      { id: 'w7', type: 'notes', size: 's' },
    ];
  });
  const list = $derived(settings.widgets.filter((w) => WIDGETS[w.type]));
  // A short window (not full screen, a small laptop) shrinks the whole board to fit, rather than cutting widgets off.
  let home = $state();
  let head = $state();
  let k = $state(1);
  function fitBoard() {
    if (!home || !head) return;
    const cs = getComputedStyle(home.firstElementChild);
    const avail = home.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - head.offsetHeight - parseFloat(getComputedStyle(head).marginBottom);
    const need = rows * 150 + (rows - 1) * 14;
    k = Math.max(0.5, Math.min(1, avail / need));
  }
  $effect(() => {
    rows;
    if (!home) return;
    const ro = new ResizeObserver(fitBoard);
    ro.observe(home);
    fitBoard();
    return () => ro.disconnect();
  });
  // How many rows the board needs, so they can share the screen's height instead of the page scrolling.
  const rows = $derived(Math.max(1, Math.ceil((list.reduce((n, w) => n + ({ s: 1, m: 2, l: 4 })[w.size], 0) + (edit ? 1 : 0)) / 4)));
  const hello = $derived.by(() => {
    const h = new Date().getHours();
    return h < 5 ? 'Up late' : h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
  });

  function cycle(w) {
    const sizes = WIDGETS[w.type].sizes;
    w.size = sizes[(sizes.indexOf(w.size) + 1) % sizes.length];
  }
  function remove(w) {
    settings.widgets = settings.widgets.filter((x) => x.id !== w.id);
  }
  function add(type) {
    const def = WIDGETS[type];
    settings.widgets = [...settings.widgets, { id: 'w' + Math.random().toString(36).slice(2, 8), type, size: def.sizes.includes('m') ? 'm' : def.sizes[0] }];
    adding = false;
  }
  // Dragging over another widget moves the dragged one into its place.
  function over(e, target) {
    e.preventDefault();
    if (!dragging || dragging === target.id) return;
    const arr = [...settings.widgets];
    const from = arr.findIndex((x) => x.id === dragging);
    const to = arr.findIndex((x) => x.id === target.id);
    if (from < 0 || to < 0) return;
    arr.splice(to, 0, arr.splice(from, 1)[0]);
    settings.widgets = arr;
  }
</script>

<div class="home" class:edit bind:this={home}>
  <div class="inner">
    <header bind:this={head} in:fly={{ y: 12, duration: 600, easing: cubicOut }}>
      <h1>{hello}{account.user ? `, ${account.user.display}` : ''}</h1>
      <p>{new Date().toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' })}</p>
    </header>

    <div class="board" style:--rows={rows} style:zoom={k < 1 ? k : null}>
      {#each list as w, i (w.id)}
        {@const def = WIDGETS[w.type]}
        <section
          class="w {w.size}"
          class:bare={def.bare}
          class:bleed={def.bleed}
          class:drag={dragging === w.id}
          style:--i={i}
          draggable={edit}
          ondragstart={(e) => ((dragging = w.id), e.dataTransfer.setData('text/plain', w.id))}
          ondragend={() => (dragging = null)}
          ondragover={(e) => edit && over(e, w)}
          animate:flip={{ duration: 320, easing: cubicOut }}
          role="group"
          aria-label={def.name}
        >
          <div class="content" inert={edit}><def.comp size={w.size} id={w.id} /></div>
          {#if edit}
            <div class="tools" transition:scale={{ start: 0.8, duration: 200 }}>
              <span class="grip"><GripVertical size={14} /></span>
              <span class="nm">{def.name}</span>
              {#if def.sizes.length > 1}<button onclick={() => cycle(w)} aria-label="Resize"><Scaling size={14} /></button>{/if}
              <button onclick={() => remove(w)} aria-label="Remove"><X size={14} /></button>
            </div>
          {/if}
        </section>
      {/each}
      {#if edit}
        <button class="w s add" onclick={() => (adding = true)} in:scale={{ start: 0.9, duration: 260 }}><Plus size={22} strokeWidth={1.6} /><span>Add widget</span></button>
      {/if}
    </div>
  </div>

  <button class="custom" class:on={edit} onclick={() => (edit = !edit)}>
    {#key edit}
      <span in:fade={{ duration: 160 }}>{#if edit}<Check size={15} /> Done{:else}<SlidersHorizontal size={15} /> Customize{/if}</span>
    {/key}
  </button>
</div>

{#if adding}
  <Modal onclose={() => (adding = false)} width={560} label="Add a widget">
    <div class="gallery">
      <h3>Add a widget</h3>
      <div class="gg">
        {#each Object.entries(WIDGETS) as [type, def], i (type)}
          <button class="gi" style:--i={i} onclick={() => add(type)}>
            <span class="gic"><def.icon size={22} strokeWidth={1.5} /></span>
            <b>{def.name}</b>
            <em>{def.sizes.map((s) => ({ s: 'Small', m: 'Wide', l: 'Large' })[s]).join(' · ')}</em>
          </button>
        {/each}
      </div>
    </div>
  </Modal>
{/if}

<style>
  .home {
    position: absolute;
    inset: 0;
    overflow-y: auto;
    scrollbar-width: none;
  }
  .inner {
    display: flex;
    flex-direction: column;
    justify-content: center;
    box-sizing: border-box;
    height: 100%;
    max-width: 1060px;
    margin: 0 auto;
    padding: clamp(24px, 6vh, 64px) 32px clamp(56px, 9vh, 90px);
  }
  header {
    flex-shrink: 0;
    margin-bottom: clamp(16px, 3.5vh, 30px);
  }
  h1 {
    margin: 0;
    font-size: 40px;
    font-weight: 700;
    letter-spacing: -0.03em;
  }
  header p {
    margin: 6px 0 0;
    color: var(--muted);
    font-size: 15px;
  }
  @media (max-height: 760px) {
    .inner {
      padding-top: 18px;
      padding-bottom: 46px;
    }
    h1 {
      font-size: 30px;
    }
    header {
      margin-bottom: 14px;
    }
    header p {
      margin-top: 2px;
      font-size: 13.5px;
    }
  }
  .board {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    flex: 1;
    min-height: 0;
    max-height: calc(var(--rows) * 236px + (var(--rows) - 1) * 14px);
    grid-auto-rows: minmax(150px, 1fr);
    grid-auto-flow: dense;
    gap: 14px;
  }
  @media (max-width: 760px) {
    .board {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
  /* Glass cards over the live background. */
  .w {
    position: relative;
    min-width: 0;
    padding: 18px;
    border-radius: 24px;
    background: color-mix(in srgb, var(--surface) 64%, transparent);
    box-shadow:
      inset 0 1px 0 color-mix(in srgb, var(--text) 7%, transparent),
      0 20px 50px -30px rgba(0, 0, 0, 0.8);
    backdrop-filter: blur(22px) saturate(1.2);
    overflow: hidden;
    animation: rise 560ms var(--ease) both;
    animation-delay: calc(var(--i) * 45ms);
    transition:
      transform 300ms var(--spring),
      box-shadow 300ms,
      opacity 200ms;
  }
  @keyframes rise {
    from {
      opacity: 0;
      transform: translateY(16px) scale(0.98);
    }
  }
  .w.m {
    grid-column: span 2;
  }
  .w.l {
    grid-column: span 2;
    grid-row: span 2;
  }
  .w.bleed {
    padding: 0;
  }
  .w.bare {
    padding: 10px 12px;
  }
  .content {
    position: relative;
    height: 100%;
  }
  .edit .w:not(.add) {
    cursor: grab;
    animation: wiggle 2.8s ease-in-out infinite;
    animation-delay: calc(var(--i) * -0.37s);
  }
  @keyframes wiggle {
    0%,
    100% {
      transform: rotate(-0.4deg);
    }
    50% {
      transform: rotate(0.4deg);
    }
  }
  .w.drag {
    opacity: 0.4;
  }
  .tools {
    position: absolute;
    left: 10px;
    right: 10px;
    top: 10px;
    z-index: 3;
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 4px 4px 4px 8px;
    border-radius: 12px;
    background: color-mix(in srgb, var(--raised) 92%, transparent);
    border: 1px solid var(--line);
    backdrop-filter: blur(10px);
  }
  .grip {
    display: grid;
    color: var(--faint);
  }
  .nm {
    flex: 1;
    font-size: 12px;
    font-weight: 600;
    color: var(--muted);
  }
  .tools button {
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    border-radius: 8px;
    color: var(--muted);
  }
  .tools button:hover {
    background: var(--hover);
    color: var(--text);
  }
  .add {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    color: var(--muted);
    border-style: dashed;
    background: color-mix(in srgb, var(--surface) 40%, transparent);
  }
  .add:hover {
    color: var(--text);
  }
  .custom {
    position: absolute;
    right: 22px;
    bottom: 26px;
    z-index: 4;
    display: grid;
    height: 38px;
    padding: 0 15px;
    border-radius: 12px;
    background: color-mix(in srgb, var(--surface) 75%, transparent);
    border: 1px solid var(--line);
    backdrop-filter: blur(14px);
    color: var(--muted);
    font-weight: 550;
    transition:
      background var(--t),
      color var(--t),
      transform 260ms var(--spring);
  }
  .custom span {
    display: flex;
    align-items: center;
    gap: 7px;
    grid-area: 1 / 1;
  }
  .custom:hover {
    color: var(--text);
  }
  .custom:active {
    transform: scale(0.95);
  }
  .custom.on {
    background: var(--text);
    color: var(--bg);
  }
  .gallery {
    padding: 22px;
  }
  .gallery h3 {
    margin: 0 0 16px;
    font-size: 17px;
  }
  .gg {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
  }
  .gi {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 2px;
    padding: 14px;
    border-radius: 16px;
    background: var(--surface2);
    border: 1px solid var(--line);
    text-align: left;
    animation: rise 400ms var(--ease) both;
    animation-delay: calc(var(--i) * 25ms);
    transition:
      transform 280ms var(--spring),
      border-color var(--t);
  }
  .gi:hover {
    transform: translateY(-2px);
    border-color: color-mix(in srgb, var(--text) 20%, transparent);
  }
  .gic {
    display: grid;
    place-items: center;
    width: 40px;
    height: 40px;
    margin-bottom: 8px;
    border-radius: 12px;
    background: var(--surface);
    border: 1px solid var(--line);
  }
  .gi b {
    font-size: 13.5px;
  }
  .gi em {
    font-style: normal;
    font-size: 11.5px;
    color: var(--faint);
  }
</style>
