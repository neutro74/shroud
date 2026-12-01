<script>
  // shroud://ai: the assistant with its saved conversations, memories and personalization. The rail panel
  // shares the same conversation, so a chat can move between the two.
  import { fly, fade, slide, scale } from 'svelte/transition';
  import { flip } from 'svelte/animate';
  import { cubicOut } from 'svelte/easing';
  import { settings, toast } from '../../lib/state.svelte.js';
  import { chat, library, loadLibrary, loadMemories, openChat, reset, renameChat, pinChat, deleteChat, addMemory, removeMemory } from '../../lib/ai.svelte.js';
  import { tip } from '../../lib/tooltip.js';
  import Assistant from '../Assistant.svelte';
  import Modal from '../ui/Modal.svelte';
  import Switch from '../ui/Switch.svelte';
  import { SquarePen, Search, Pin, PinOff, Pencil, Trash2, SlidersHorizontal, Brain, Sparkles, X, Plus, PanelLeftClose, PanelLeft } from '@lucide/svelte';

  let q = $state('');
  let renaming = $state(null);
  let personal = $state(false);
  let side = $state(localStorage.getItem('shroud:ai-side') !== '0');
  $effect(() => localStorage.setItem('shroud:ai-side', side ? '1' : '0'));
  $effect(() => {
    if (!library.loaded) loadLibrary();
    if (!library.memLoaded) loadMemories();
  });

  const groups = $derived.by(() => {
    const list = library.chats.filter((c) => !q || c.title.toLowerCase().includes(q.toLowerCase()));
    const day = 864e5;
    const start = new Date().setHours(0, 0, 0, 0);
    const out = [
      ['Pinned', list.filter((c) => c.pinned)],
      ['Today', list.filter((c) => !c.pinned && c.updated >= start)],
      ['Previous 7 days', list.filter((c) => !c.pinned && c.updated < start && c.updated >= start - 7 * day)],
      ['Previous 30 days', list.filter((c) => !c.pinned && c.updated < start - 7 * day && c.updated >= start - 30 * day)],
      ['Older', list.filter((c) => !c.pinned && c.updated < start - 30 * day)],
    ];
    return out.filter(([, items]) => items.length);
  });

  async function finishRename() {
    const r = renaming;
    renaming = null;
    if (r && r.title.trim()) await renameChat(r.id, r.title.trim()).catch((e) => toast(e.message, { icon: 'alert' }));
  }

  let memText = $state('');
  async function saveMemory() {
    if (!memText.trim()) return;
    try {
      await addMemory(memText.trim());
      memText = '';
    } catch (e) {
      toast(e.message, { icon: 'alert' });
    }
  }
  const TONES = [
    ['default', 'Default'],
    ['concise', 'Concise'],
    ['friendly', 'Friendly'],
    ['professional', 'Professional'],
    ['playful', 'Playful'],
    ['teacher', 'Teacher'],
  ];
</script>

<div class="aip">
  {#if side}
    <aside class="list" transition:fly={{ x: -24, duration: 280, easing: cubicOut }}>
      <div class="top">
        <button class="newb" onclick={reset}><SquarePen size={15} /> New chat</button>
        <button class="icon-btn" use:tip={'Hide chats'} onclick={() => (side = false)}><PanelLeftClose size={16} /></button>
      </div>
      <label class="srch"><Search size={14} /><input bind:value={q} placeholder="Search chats" /></label>
      <div class="scroll">
        {#if !library.loaded}
          {#each Array(6) as _, i (i)}<div class="sk" style:width="{55 + ((i * 31) % 35)}%"></div>{/each}
        {/if}
        {#each groups as [label, items] (label)}
          <h5>{label}</h5>
          {#each items as c (c.id)}
            <div class="row" class:on={c.id === chat.id} animate:flip={{ duration: 240 }} transition:slide={{ duration: 180 }}>
              {#if renaming?.id === c.id}
                <!-- svelte-ignore a11y_autofocus -->
                <input class="ren" bind:value={renaming.title} autofocus onblur={finishRename} onkeydown={(e) => (e.key === 'Enter' ? finishRename() : e.key === 'Escape' && (renaming = null))} />
              {:else}
                <button class="ct" onclick={() => openChat(c.id).catch((e) => toast(e.message, { icon: 'alert' }))}>{c.title}</button>
                <span class="acts">
                  <button use:tip={c.pinned ? 'Unpin' : 'Pin'} onclick={() => pinChat(c.id, !c.pinned)}>{#if c.pinned}<PinOff size={13} />{:else}<Pin size={13} />{/if}</button>
                  <button use:tip={'Rename'} onclick={() => (renaming = { id: c.id, title: c.title })}><Pencil size={13} /></button>
                  <button class="bad" use:tip={'Delete'} onclick={() => deleteChat(c.id)}><Trash2 size={13} /></button>
                </span>
              {/if}
            </div>
          {/each}
        {:else}
          {#if library.loaded}<p class="none">{q ? 'No chats match.' : 'Your chats will be saved here.'}</p>{/if}
        {/each}
      </div>
      <button class="pers" onclick={() => (personal = true)}>
        <SlidersHorizontal size={15} />
        <span>Personalize</span>
        {#if library.memories.length}<em><Brain size={12} /> {library.memories.length}</em>{/if}
      </button>
    </aside>
  {/if}

  <section class="main">
    <header class="bar">
      {#if !side}<button class="icon-btn" use:tip={'Show chats'} onclick={() => (side = true)} in:fade><PanelLeft size={16} /></button>{/if}
      {#key chat.id}
        <h2 in:fly={{ y: 4, duration: 220 }}>{chat.title || 'New chat'}</h2>
      {/key}
      <span class="grow"></span>
      <div class="seg">
        <span class="thumb" class:right={settings.ai.effort === 'high'}></span>
        <button class:on={settings.ai.effort !== 'high'} onclick={() => (settings.ai.effort = 'low')}>Quick</button>
        <button class:on={settings.ai.effort === 'high'} onclick={() => (settings.ai.effort = 'high')}>Deep</button>
      </div>
      {#if !side}<button class="icon-btn" use:tip={'New chat'} onclick={reset}><SquarePen size={16} /></button>{/if}
    </header>
    <div class="thread"><Assistant page /></div>
  </section>
</div>

{#if personal}
  <Modal onclose={() => (personal = false)} width={520} label="Personalize">
    <div class="dlg">
      <div class="dh">
        <span class="orb"><Sparkles size={18} /></span>
        <div>
          <h3>Personalize the assistant</h3>
          <p>These go into every conversation, here and in the side panel.</p>
        </div>
      </div>

      <label>What should it call you?<input class="field" bind:value={settings.ai.persona.name} maxlength="40" placeholder="Your name or nickname" /></label>
      <label>About you<textarea class="field" rows="2" bind:value={settings.ai.persona.about} maxlength="600" placeholder="Interests, what you do, what you're learning…"></textarea></label>
      <div class="lab">How should it respond?</div>
      <div class="tones">
        {#each TONES as [v, l] (v)}
          <button class="tone" class:on={settings.ai.persona.tone === v} onclick={() => (settings.ai.persona.tone = v)}>{l}</button>
        {/each}
      </div>
      <label>Custom instructions<textarea class="field" rows="3" bind:value={settings.ai.persona.custom} maxlength="1500" placeholder="Anything else: format, language, things to avoid…"></textarea></label>

      <div class="sw">
        <div><b>Browser control</b><span>Lets it open, read and click pages in your tabs.</span></div>
        <Switch bind:checked={settings.ai.browse} />
      </div>
      <div class="sw">
        <div><b>Memory</b><span>It remembers things you tell it, across conversations.</span></div>
        <Switch bind:checked={settings.ai.memory} />
      </div>
      {#if settings.ai.memory}
        <div class="mems" transition:slide={{ duration: 220 }}>
          {#each library.memories as m (m.id)}
            <div class="mem" transition:slide={{ duration: 180 }}>
              <Brain size={13} />
              <span>{m.text}</span>
              <button use:tip={'Forget'} onclick={() => removeMemory(m.id)}><X size={13} /></button>
            </div>
          {:else}
            <p class="none">Nothing yet. Tell it “remember that…” in a chat, or add something here.</p>
          {/each}
          <div class="addm">
            <input class="field" bind:value={memText} placeholder="Add a memory" onkeydown={(e) => e.key === 'Enter' && saveMemory()} />
            <button class="btn" disabled={!memText.trim()} onclick={saveMemory}><Plus size={14} /></button>
          </div>
          {#if library.memories.length}<button class="clear" onclick={() => removeMemory('all')}>Forget everything</button>{/if}
        </div>
      {/if}
      <div class="end"><button class="btn primary" onclick={() => (personal = false)}>Done</button></div>
    </div>
  </Modal>
{/if}

<style>
  .aip {
    position: absolute;
    inset: 0;
    display: flex;
    background: var(--bg);
  }
  .list {
    width: 264px;
    flex: none;
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 12px 10px 10px;
    background: var(--chrome-solid);
    border-right: 1px solid var(--line);
  }
  .top {
    display: flex;
    gap: 6px;
  }
  .newb {
    flex: 1;
    display: flex;
    align-items: center;
    gap: 9px;
    height: 38px;
    padding: 0 12px;
    border-radius: 11px;
    background: var(--surface);
    border: 1px solid var(--line);
    font-weight: 550;
    transition:
      background var(--t-fast),
      transform var(--t) var(--spring);
  }
  .newb:hover {
    background: var(--surface2);
  }
  .newb:active {
    transform: scale(0.97);
  }
  .srch {
    display: flex;
    align-items: center;
    gap: 8px;
    height: 34px;
    padding: 0 10px;
    border-radius: 10px;
    color: var(--faint);
  }
  .srch:focus-within {
    background: var(--surface);
  }
  .srch input {
    flex: 1;
    min-width: 0;
    background: none;
    border: 0;
    outline: none;
  }
  .scroll {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    margin: 0 -4px;
    padding: 0 4px;
  }
  .sk {
    height: 12px;
    margin: 14px 8px;
    border-radius: 6px;
    background: var(--surface2);
    animation: pulse 1.3s ease-in-out infinite;
  }
  @keyframes pulse {
    50% {
      opacity: 0.5;
    }
  }
  h5 {
    margin: 14px 8px 4px;
    font-size: 11px;
    font-weight: 650;
    color: var(--faint);
  }
  .row {
    position: relative;
    display: flex;
    align-items: center;
    border-radius: 9px;
    transition: background var(--t-fast);
  }
  .row:hover {
    background: var(--hover);
  }
  .row.on {
    background: color-mix(in srgb, var(--text) 9%, transparent);
  }
  .ct {
    flex: 1;
    min-width: 0;
    height: 34px;
    padding: 0 9px;
    text-align: left;
    color: var(--muted);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    mask-image: linear-gradient(90deg, #000 80%, transparent);
  }
  .row.on .ct,
  .row:hover .ct {
    color: var(--text);
  }
  .acts {
    position: absolute;
    right: 4px;
    display: flex;
    gap: 1px;
    opacity: 0;
    transition: opacity var(--t-fast);
  }
  .row:hover .acts {
    opacity: 1;
  }
  .acts button {
    display: grid;
    place-items: center;
    width: 24px;
    height: 24px;
    border-radius: 6px;
    background: var(--surface2);
    color: var(--muted);
  }
  .acts button:hover {
    color: var(--text);
  }
  .acts .bad:hover {
    color: #ff8f8f;
  }
  .ren {
    flex: 1;
    height: 32px;
    padding: 0 8px;
    border-radius: 8px;
    background: var(--surface2);
    border: 1px solid var(--line);
    outline: none;
  }
  .none {
    margin: 12px 8px;
    color: var(--faint);
    font-size: 12.5px;
  }
  .pers {
    display: flex;
    align-items: center;
    gap: 9px;
    height: 38px;
    padding: 0 10px;
    border-radius: 10px;
    color: var(--muted);
  }
  .pers:hover {
    background: var(--hover);
    color: var(--text);
  }
  .pers span {
    flex: 1;
    text-align: left;
  }
  .pers em {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-style: normal;
    font-size: 11px;
    padding: 2px 7px;
    border-radius: 99px;
    background: var(--surface2);
  }
  .main {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }
  .bar {
    display: flex;
    align-items: center;
    gap: 10px;
    height: 52px;
    flex: none;
    padding: 0 14px 0 18px;
  }
  .bar h2 {
    margin: 0;
    min-width: 0;
    font-size: 15px;
    font-weight: 600;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .grow {
    flex: 1;
  }
  .seg {
    position: relative;
    display: grid;
    grid-template-columns: 1fr 1fr;
    padding: 3px;
    border-radius: 10px;
    background: var(--surface);
    border: 1px solid var(--line);
  }
  .seg button {
    position: relative;
    z-index: 1;
    height: 26px;
    padding: 0 14px;
    border-radius: 7px;
    color: var(--muted);
    font-size: 12.5px;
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
    border-radius: 7px;
    background: var(--raised);
    transition: transform 320ms var(--glide);
  }
  .thumb.right {
    transform: translateX(100%);
  }
  .thread {
    flex: 1;
    min-height: 0;
  }
  .dlg {
    display: flex;
    flex-direction: column;
    gap: 13px;
    padding: 22px;
  }
  .dh {
    display: flex;
    gap: 12px;
    align-items: center;
    margin-bottom: 4px;
  }
  .dh h3 {
    margin: 0;
    font-size: 17px;
  }
  .dh p {
    margin: 2px 0 0;
    color: var(--muted);
  }
  .orb {
    display: grid;
    place-items: center;
    width: 40px;
    height: 40px;
    flex: none;
    border-radius: 12px;
    background: var(--surface2);
    border: 1px solid var(--line);
  }
  .dlg label,
  .lab {
    display: flex;
    flex-direction: column;
    gap: 6px;
    font-size: 12px;
    font-weight: 600;
    color: var(--muted);
  }
  .dlg .field {
    height: auto;
    min-height: 38px;
    padding: 9px 11px;
    border-radius: 10px;
    color: var(--text);
    font-weight: 450;
    font-size: 13.5px;
    resize: vertical;
  }
  .tones {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-top: -6px;
  }
  .tone {
    height: 30px;
    padding: 0 12px;
    border-radius: 99px;
    background: var(--surface2);
    border: 1px solid var(--line);
    color: var(--muted);
    font-weight: 500;
    transition:
      background var(--t-fast),
      color var(--t-fast),
      transform var(--t) var(--spring);
  }
  .tone:active {
    transform: scale(0.95);
  }
  .tone.on {
    background: var(--text);
    color: var(--bg);
  }
  .sw {
    display: flex;
    align-items: center;
    gap: 12px;
    padding-top: 12px;
    border-top: 1px solid var(--line);
  }
  .sw div {
    flex: 1;
    display: flex;
    flex-direction: column;
  }
  .sw span {
    color: var(--muted);
    font-size: 12.5px;
  }
  .mems {
    display: flex;
    flex-direction: column;
    gap: 5px;
  }
  .mem {
    display: flex;
    align-items: flex-start;
    gap: 9px;
    padding: 8px 10px;
    border-radius: 10px;
    background: var(--surface2);
    font-size: 13px;
    color: var(--text);
  }
  .mem :global(svg:first-child) {
    margin-top: 2px;
    color: var(--faint);
    flex: none;
  }
  .mem span {
    flex: 1;
  }
  .mem button {
    display: grid;
    place-items: center;
    width: 20px;
    height: 20px;
    border-radius: 6px;
    color: var(--faint);
  }
  .mem button:hover {
    background: var(--hover);
    color: #ff8f8f;
  }
  .addm {
    display: flex;
    gap: 6px;
  }
  .addm .field {
    flex: 1;
  }
  .btn:disabled {
    opacity: 0.45;
    pointer-events: none;
  }
  .clear {
    align-self: flex-start;
    font-size: 12px;
    color: var(--faint);
  }
  .clear:hover {
    color: #ff8f8f;
  }
  .end {
    display: flex;
    justify-content: flex-end;
  }
</style>
