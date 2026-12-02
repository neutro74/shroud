<script>
  // The Home Shard: widget blocks over your live background, iPhone-style. Hold anywhere (or right-click) to edit:
  // blocks jiggle, drag one to move it, drop it on another of the same size to stack them, tap one to change its size
  // or what's in its stack, and add more from the gallery. The board sizes itself so it always fits the window.
  import { flip } from 'svelte/animate';
  import { fade, scale, fly } from 'svelte/transition';
  import { cubicOut } from 'svelte/easing';
  import { tick as nextTick } from 'svelte';
  import { board, block, pack, fitSize, sizesFor, KINDS, SIZE_NAME, available } from '../../lib/home.svelte.js';
  import Block from '../home/Block.svelte';
  import Gallery from '../home/Gallery.svelte';
  import Logo from '../Logo.svelte';
  import { account } from '../../lib/account.svelte.js';
  import { tick } from '../../lib/ticker.svelte.js';
  import { Plus, Minus, X, Check, Layers } from '@lucide/svelte';

  const b = board();
  const hour = $derived(new Date(Math.floor(tick.t / 60000) * 60000).getHours());
  const greeting = $derived(hour >= 5 && hour < 12 ? 'Good morning' : hour >= 12 && hour < 17 ? 'Good afternoon' : hour >= 17 && hour < 22 ? 'Good evening' : 'Good night');
  const blocks = $derived(b.blocks);

  /* ---------- fitting the board to the window ---------- */
  let box = $state();
  let W = $state(1200);
  let H = $state(800);
  $effect(() => {
    if (!box) return;
    const ro = new ResizeObserver(() => ((W = box.clientWidth), (H = box.clientHeight)));
    ro.observe(box);
    return () => ro.disconnect();
  });
  // The widths the widgets are designed at; the board picks how many columns (an even number) gives the biggest
  // cells that still fit everything, between these bounds.
  const BASE = 170;
  const MAXCELL = 236;
  const GAP0 = 18;
  const PAD = $derived(Math.max(20, Math.min(56, W * 0.04)));
  const plan = $derived.by(() => {
    let best = null;
    for (let cols = 2; cols <= 10; cols += 2) {
      const { place, rows } = pack(blocks, cols);
      const r = Math.max(1, rows);
      const byW = (W - 2 * PAD - (cols - 1) * GAP0) / cols;
      const byH = (H - 128 - (r - 1) * GAP0) / r;
      const cell = Math.min(MAXCELL, byW, byH);
      // Prefer bigger cells; a wider board only when it's clearly bigger.
      if (!best || cell > best.cell * 1.04) best = { cols, place, rows: r, cell };
    }
    return best;
  });
  const cols = $derived(plan.cols);
  const layout = $derived({ place: plan.place, rows: plan.rows });
  const fit = $derived.by(() => {
    const cell = Math.max(96, plan.cell);
    const k = cell / BASE;
    return { cell, gap: GAP0 * k, k, rows: plan.rows };
  });

  /* ---------- editing ---------- */
  let edit = $state(false);
  let adding = $state(false);
  let editing = $state(null);
  let holdTimer;
  let holdAt = null;
  function holdStart(e) {
    if (edit || e.button !== 0) return;
    holdAt = { x: e.clientX, y: e.clientY };
    clearTimeout(holdTimer);
    holdTimer = setTimeout(() => {
      edit = true;
      navigator.vibrate?.(10);
    }, 560);
  }
  function holdMove(e) {
    if (holdAt && Math.hypot(e.clientX - holdAt.x, e.clientY - holdAt.y) > 8) holdCancel();
  }
  const holdCancel = () => (clearTimeout(holdTimer), (holdAt = null));
  function remove(id) {
    b.blocks = b.blocks.filter((x) => x.id !== id);
    if (editing?.id === id) editing = null;
  }
  function add(kind, size) {
    b.blocks = [...b.blocks, block(size, kind)];
    adding = false;
    edit = true;
  }

  /* ---------- dragging (in edit mode) ---------- */
  let drag = $state(null);
  let stackOn = $state(null);
  let stackTimer;
  let lastMove = 0;
  function dragDown(e, blk) {
    if (!edit || e.button !== 0 || e.target.closest('.minus')) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag = { id: blk.id, sx: e.clientX, sy: e.clientY, dx: 0, dy: 0, moved: false };
  }
  function dragMove(e) {
    if (!drag) return;
    drag.dx = e.clientX - drag.sx;
    drag.dy = e.clientY - drag.sy;
    if (!drag.moved && Math.hypot(drag.dx, drag.dy) < 6) return;
    drag.moved = true;
    const me = b.blocks.find((x) => x.id === drag.id);
    let target = null;
    for (const el of box.querySelectorAll('[data-block]')) {
      if (el.dataset.block === drag.id) continue;
      const r = el.getBoundingClientRect();
      if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) target = { r, blk: b.blocks.find((x) => x.id === el.dataset.block) };
    }
    if (!target?.blk) {
      clearTimeout(stackTimer);
      stackOn = null;
      return;
    }
    // Over the middle of a block the same size: after a moment, dropping stacks them. Elsewhere: take its place.
    const { r, blk } = target;
    const inMiddle = Math.abs(e.clientX - (r.left + r.width / 2)) < r.width * 0.28 && Math.abs(e.clientY - (r.top + r.height / 2)) < r.height * 0.28;
    if (blk.size === me.size && inMiddle) {
      if (stackOn !== blk.id) {
        clearTimeout(stackTimer);
        stackTimer = setTimeout(() => (stackOn = blk.id), 380);
      }
      return;
    }
    clearTimeout(stackTimer);
    stackOn = null;
    if (Date.now() - lastMove < 200) return;
    const list = [...b.blocks];
    const from = list.findIndex((x) => x.id === drag.id);
    const to = list.findIndex((x) => x.id === blk.id);
    if (from < 0 || to < 0 || from === to) return;
    // Keep the dragged block under the pointer while the board moves under it.
    const el = box.querySelector(`[data-block="${drag.id}"]`);
    const before = el?.getBoundingClientRect();
    const px = e.clientX;
    const py = e.clientY;
    list.splice(to, 0, list.splice(from, 1)[0]);
    b.blocks = list;
    lastMove = Date.now();
    nextTick(() => {
      if (!drag || !el || !before) return;
      el.style.transform = '';
      const after = el.getBoundingClientRect();
      drag.sx += after.left - (before.left - drag.dx);
      drag.sy += after.top - (before.top - drag.dy);
      drag.dx = px - drag.sx;
      drag.dy = py - drag.sy;
    });
  }
  function dragUp() {
    if (!drag) return;
    const d = drag;
    drag = null;
    clearTimeout(stackTimer);
    if (!d.moved) {
      const blk = b.blocks.find((x) => x.id === d.id);
      if (blk) editing = blk;
      return;
    }
    if (stackOn) {
      const into = b.blocks.find((x) => x.id === stackOn);
      const me = b.blocks.find((x) => x.id === d.id);
      if (into && me) {
        into.stack = [...new Set([...into.stack, ...me.stack])];
        into.at = into.stack.length - 1;
        b.blocks = b.blocks.filter((x) => x.id !== me.id);
      }
      stackOn = null;
    }
  }

  /* ---------- the block editor ---------- */
  const edited = $derived(editing ? b.blocks.find((x) => x.id === editing.id) : null);
  const canAdd = $derived(edited ? Object.keys(KINDS).filter((k) => available(k) && !edited.stack.includes(k) && KINDS[k].sizes.includes(edited.size)) : []);
  let addingTo = $state(false);
  function unstack(i) {
    const k = edited.stack[i];
    const id = edited.id;
    edited.stack = edited.stack.filter((_, j) => j !== i);
    edited.at = 0;
    if (!edited.stack.length) return remove(id);
    // What leaves a stack becomes its own block, right after it.
    const idx = b.blocks.findIndex((x) => x.id === id);
    const nb = fitSize(block(edited.size, k));
    b.blocks = [...b.blocks.slice(0, idx + 1), nb, ...b.blocks.slice(idx + 1)];
  }
  function addToStack(k) {
    edited.stack = [...edited.stack, k];
    edited.at = edited.stack.length - 1;
    addingTo = false;
  }
  const closeEditor = () => ((editing = null), (addingTo = false));
  function onKey(e) {
    if (e.key !== 'Escape') return;
    if (editing) closeEditor();
    else if (edit) edit = false;
  }
</script>

<svelte:window onkeydown={onKey} />

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
  class="home"
  class:edit
  bind:this={box}
  style:--k={fit.k}
  onpointerdown={holdStart}
  onpointermove={holdMove}
  onpointerup={holdCancel}
  onpointerleave={holdCancel}
  oncontextmenu={(e) => (e.preventDefault(), (edit = true))}
>
  <div class="board" style:grid-template-columns="repeat({cols}, {fit.cell}px)" style:grid-template-rows="repeat({fit.rows}, {fit.cell}px)" style:gap="{fit.gap}px">
    {#each blocks as blk, i (blk.id)}
      {@const p = layout.place[blk.id]}
      <!-- svelte-ignore a11y_no_static_element_interactions -->
      <div
        class="cell {blk.size}"
        class:dragging={drag?.id === blk.id && drag.moved}
        class:target={stackOn === blk.id}
        data-block={blk.id}
        style:grid-column="{(p?.c ?? 0) + 1} / span {p?.w ?? 1}"
        style:grid-row="{(p?.r ?? 0) + 1} / span {p?.h ?? 1}"
        style:--i={i}
        style:transform={drag?.id === blk.id && drag.moved ? `translate(${drag.dx}px, ${drag.dy}px) scale(1.04)` : null}
        animate:flip={{ duration: 420, easing: cubicOut }}
        in:scale={{ start: 0.86, duration: 460, delay: Math.min(i, 10) * 40, easing: cubicOut }}
        out:scale={{ start: 0.8, duration: 240 }}
        onpointerdown={(e) => dragDown(e, blk)}
        onpointermove={dragMove}
        onpointerup={dragUp}
      >
        <div class="glass" inert={edit}><Block block={blk} {edit} /></div>
        {#if edit}
          <button class="minus" onclick={() => remove(blk.id)} aria-label="Remove" transition:scale={{ duration: 200 }}><Minus size={14} strokeWidth={3} /></button>
          {#if blk.stack.length > 1}<span class="stk" transition:scale={{ duration: 200 }}><Layers size={11} /> {blk.stack.length}</span>{/if}
        {/if}
      </div>
    {/each}
  </div>

  {#if !edit}
    <header class="hello" in:fly={{ x: -12, duration: 500, easing: cubicOut }} out:fade={{ duration: 160 }}>
      <span class="mark"><Logo size={22} /></span>
      <h1>{greeting}{account.user ? `, ${account.user.display}` : ''}</h1>
    </header>
  {/if}

  {#if edit}
    <div class="ebar" transition:fly={{ y: -16, duration: 300, easing: cubicOut }}>
      <button class="pill" onclick={() => (adding = true)}><Plus size={16} strokeWidth={2.2} /> Add widget</button>
      <span class="hint">Drag to move · drop on one the same size to stack · tap to change</span>
      <button class="pill done" onclick={() => ((edit = false), closeEditor())}><Check size={16} strokeWidth={2.2} /> Done</button>
    </div>
  {:else}
    <button class="editb" onclick={() => (edit = true)} transition:fade={{ duration: 200 }}>Edit</button>
  {/if}
</div>

{#if edited}
  <div class="escrim" transition:fade={{ duration: 200 }} onpointerdown={closeEditor} role="presentation"></div>
  <div class="editor" transition:fly={{ y: 24, duration: 320, easing: cubicOut }} role="dialog" aria-label="Edit widget">
    <div class="eh">
      <h3>{edited.stack.length > 1 ? 'Stack' : KINDS[edited.stack[0]]?.name}</h3>
      <button class="x" onclick={closeEditor} aria-label="Close"><X size={16} /></button>
    </div>
    <div class="lbl">Size</div>
    <div class="seg">
      {#each ['s', 'm', 'l'] as s (s)}
        <button class:on={edited.size === s} disabled={!sizesFor(edited).includes(s)} onclick={() => (edited.size = s)}>{SIZE_NAME[s]}</button>
      {/each}
    </div>
    <div class="lbl">{edited.stack.length > 1 ? 'In this stack' : 'Widget'}</div>
    <div class="stack">
      {#each edited.stack as k, i (k)}
        {@const I = KINDS[k].icon}
        <div class="si" class:cur={i === (edited.at ?? 0)}>
          <span class="ki"><I size={15} /></span>
          <button class="sn" onclick={() => (edited.at = i)}>{KINDS[k].name}</button>
          <button class="rm" onclick={() => unstack(i)} aria-label={edited.stack.length > 1 ? 'Take out of the stack' : 'Remove'}>{#if edited.stack.length > 1}<X size={14} />{:else}<Minus size={14} />{/if}</button>
        </div>
      {/each}
    </div>
    {#if addingTo}
      <div class="addlist" transition:fly={{ y: 6, duration: 200 }}>
        {#each canAdd as k (k)}
          {@const I = KINDS[k].icon}
          <button onclick={() => addToStack(k)}><I size={15} /> {KINDS[k].name}</button>
        {:else}
          <p>Nothing else comes in this size.</p>
        {/each}
      </div>
    {:else}
      <button class="pill wide" onclick={() => (addingTo = true)}><Layers size={15} /> Add to this stack</button>
    {/if}
  </div>
{/if}

{#if adding}<Gallery onadd={add} onclose={() => (adding = false)} />{/if}

<style>
  .home {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    overflow: auto;
    scrollbar-width: none;
    user-select: none;
    -webkit-user-select: none;
  }
  .board {
    display: grid;
    padding: 64px 0;
  }
  .cell {
    position: relative;
    z-index: 1;
    border-radius: calc(var(--k) * 30px);
    transition:
      transform 300ms var(--spring),
      filter 300ms;
  }
  .home:not(.edit) .cell:hover {
    transform: translateY(-3px);
  }
  .home:not(.edit) .cell:active {
    transform: scale(0.98);
  }
  .glass {
    position: absolute;
    inset: 0;
    border-radius: inherit;
    overflow: hidden;
    background: color-mix(in srgb, var(--surface) 62%, transparent);
    backdrop-filter: blur(26px) saturate(1.5);
    box-shadow:
      inset 0 1px 0 color-mix(in srgb, var(--text) 10%, transparent),
      inset 0 0 0 1px color-mix(in srgb, var(--text) 4%, transparent),
      0 24px 50px -28px rgba(0, 0, 0, 0.85);
    transition: box-shadow 250ms var(--ease);
  }
  .edit .cell {
    cursor: grab;
    animation: jiggle 0.3s ease-in-out infinite alternate;
    animation-delay: calc(var(--i) * -0.07s);
  }
  .edit .cell:nth-child(even) {
    animation-direction: alternate-reverse;
  }
  @keyframes jiggle {
    from {
      rotate: -0.8deg;
    }
    to {
      rotate: 0.8deg;
    }
  }
  .cell.dragging {
    z-index: 20;
    cursor: grabbing;
    animation: none;
    transition: none;
    filter: drop-shadow(0 30px 40px rgba(0, 0, 0, 0.55));
  }
  .cell.target {
    transform: scale(1.05);
  }
  .cell.target .glass {
    box-shadow:
      0 0 0 3px var(--text),
      0 24px 50px -28px rgba(0, 0, 0, 0.85);
  }
  .minus {
    position: absolute;
    top: -8px;
    left: -8px;
    z-index: 3;
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    border-radius: 50%;
    background: color-mix(in srgb, var(--text) 82%, #000);
    color: var(--bg);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
    transition: transform 200ms var(--spring);
  }
  .minus:hover {
    transform: scale(1.12);
  }
  .stk {
    position: absolute;
    top: -8px;
    right: -8px;
    z-index: 3;
    display: flex;
    align-items: center;
    gap: 3px;
    height: 22px;
    padding: 0 8px;
    border-radius: 99px;
    background: var(--surface);
    box-shadow: 0 0 0 1px var(--line);
    font-size: 11px;
    font-weight: 650;
  }
  .hello {
    position: absolute;
    top: 18px;
    left: 22px;
    z-index: 5;
    display: flex;
    align-items: center;
    gap: 12px;
    pointer-events: none;
  }
  .mark {
    display: grid;
    place-items: center;
    width: 38px;
    height: 38px;
    border-radius: 12px;
    background: color-mix(in srgb, var(--surface) 62%, transparent);
    backdrop-filter: blur(16px);
    box-shadow:
      inset 0 1px 0 color-mix(in srgb, var(--text) 10%, transparent),
      0 0 0 1px color-mix(in srgb, var(--text) 5%, transparent);
  }
  .hello h1 {
    margin: 0;
    font-size: 20px;
    font-weight: 650;
    letter-spacing: -0.015em;
    text-shadow: 0 1px 12px rgba(0, 0, 0, 0.5);
  }
  .ebar {
    position: absolute;
    top: 14px;
    left: 18px;
    right: 18px;
    z-index: 30;
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .hint {
    flex: 1;
    text-align: center;
    font-size: 12.5px;
    color: var(--muted);
    text-shadow: 0 1px 8px rgba(0, 0, 0, 0.6);
  }
  .pill {
    display: flex;
    align-items: center;
    gap: 7px;
    height: 38px;
    padding: 0 16px;
    border-radius: 99px;
    background: color-mix(in srgb, var(--surface) 80%, transparent);
    backdrop-filter: blur(16px);
    box-shadow: 0 0 0 1px var(--line);
    font-weight: 650;
    transition: transform 200ms var(--spring);
  }
  .pill:active {
    transform: scale(0.95);
  }
  .pill.done {
    background: var(--text);
    color: var(--bg);
  }
  .editb {
    position: absolute;
    right: 22px;
    bottom: 24px;
    height: 34px;
    padding: 0 16px;
    border-radius: 99px;
    background: color-mix(in srgb, var(--surface) 60%, transparent);
    backdrop-filter: blur(14px);
    box-shadow: 0 0 0 1px var(--line);
    color: var(--muted);
    font-size: 13px;
    font-weight: 600;
    transition: color var(--t-fast);
  }
  .editb:hover {
    color: var(--text);
  }
  .escrim {
    position: fixed;
    inset: 0;
    z-index: 880;
    background: rgba(0, 0, 0, 0.35);
  }
  .editor {
    position: fixed;
    left: 50%;
    bottom: 40px;
    translate: -50% 0;
    z-index: 881;
    width: min(380px, calc(100vw - 40px));
    padding: 18px;
    border-radius: 24px;
    background: var(--surface);
    box-shadow:
      0 0 0 1px var(--line),
      0 30px 80px -24px rgba(0, 0, 0, 0.85);
  }
  .eh {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .eh h3 {
    margin: 0;
    font-size: 17px;
  }
  .x {
    display: grid;
    place-items: center;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    color: var(--muted);
    background: color-mix(in srgb, var(--text) 6%, transparent);
  }
  .lbl {
    margin: 16px 2px 8px;
    font-size: 12px;
    font-weight: 650;
    color: var(--faint);
  }
  .seg {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 4px;
    padding: 4px;
    border-radius: 14px;
    background: color-mix(in srgb, var(--text) 6%, transparent);
  }
  .seg button {
    height: 34px;
    border-radius: 10px;
    color: var(--muted);
    font-weight: 600;
    transition:
      background var(--t-fast),
      color var(--t-fast);
  }
  .seg button.on {
    background: var(--text);
    color: var(--bg);
  }
  .seg button:disabled {
    opacity: 0.3;
    cursor: default;
  }
  .stack {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .si {
    display: flex;
    align-items: center;
    gap: 10px;
    height: 42px;
    padding: 0 6px 0 8px;
    border-radius: 12px;
    background: color-mix(in srgb, var(--text) 4%, transparent);
  }
  .si.cur {
    background: color-mix(in srgb, var(--text) 9%, transparent);
  }
  .ki {
    display: grid;
    place-items: center;
    width: 28px;
    height: 28px;
    border-radius: 8px;
    background: color-mix(in srgb, var(--text) 8%, transparent);
  }
  .sn {
    flex: 1;
    text-align: left;
    font-weight: 550;
  }
  .rm {
    display: grid;
    place-items: center;
    width: 28px;
    height: 28px;
    border-radius: 50%;
    color: var(--muted);
  }
  .rm:hover {
    background: var(--hover);
    color: var(--text);
  }
  .pill.wide {
    width: 100%;
    justify-content: center;
    margin-top: 12px;
    backdrop-filter: none;
    background: color-mix(in srgb, var(--text) 7%, transparent);
    box-shadow: none;
  }
  .addlist {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4px;
    margin-top: 12px;
    max-height: 200px;
    overflow-y: auto;
  }
  .addlist button {
    display: flex;
    align-items: center;
    gap: 8px;
    height: 38px;
    padding: 0 10px;
    border-radius: 10px;
    background: color-mix(in srgb, var(--text) 5%, transparent);
    font-size: 13px;
    text-align: left;
  }
  .addlist button:hover {
    background: color-mix(in srgb, var(--text) 10%, transparent);
  }
  .addlist p {
    grid-column: 1 / -1;
    margin: 4px;
    color: var(--muted);
    font-size: 13px;
  }
</style>
