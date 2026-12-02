<script>
  // A note from the Notes app, editable here: the one you pinned to this widget, or the newest.
  import { notesDoc, newNote, sorted, titleOf } from '../../lib/notes-app.svelte.js';
  import { openApp } from '../../lib/shards.js';
  import { settings } from '../../lib/state.svelte.js';
  import { NotebookPen, Plus, ArrowUpRight, ChevronLeft, ChevronRight } from '@lucide/svelte';

  let { size, id } = $props();
  const all = $derived(sorted(notesDoc.data.notes));
  const cfg = $derived(settings.widgets.find((w) => w.id === id));
  const note = $derived(all.find((n) => n.id === cfg?.note) ?? all[0] ?? null);
  function step(d) {
    if (!all.length || !cfg) return;
    const i = Math.max(0, all.findIndex((n) => n.id === note?.id));
    cfg.note = all[(i + d + all.length) % all.length].id;
  }
  function add() {
    const n = newNote();
    if (cfg) cfg.note = n.id;
  }
</script>

<div class="nw">
  <div class="head">
    <NotebookPen size={15} strokeWidth={1.7} />
    <span class="t">{note ? titleOf(note) : 'Note'}</span>
    {#if all.length > 1 && size !== 's'}
      <button onclick={() => step(-1)} aria-label="Previous note"><ChevronLeft size={14} /></button>
      <button onclick={() => step(1)} aria-label="Next note"><ChevronRight size={14} /></button>
    {/if}
    <button onclick={add} aria-label="New note"><Plus size={14} /></button>
    <button onclick={() => openApp('notes')} aria-label="Open Notes"><ArrowUpRight size={14} /></button>
  </div>
  {#if note}
    <textarea bind:value={note.body} oninput={() => (note.updated = Date.now())} placeholder="Write something…" spellcheck="true"></textarea>
  {:else}
    <button class="first" onclick={add}>Start a note</button>
  {/if}
</div>

<style>
  .nw {
    display: flex;
    flex-direction: column;
    height: 100%;
  }
  .head {
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--muted);
    font-size: 12.5px;
    font-weight: 600;
  }
  .t {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .head button {
    display: grid;
    place-items: center;
    width: 24px;
    height: 24px;
    border-radius: 7px;
    color: var(--faint);
    opacity: 0;
    transition:
      opacity var(--t),
      background var(--t);
  }
  .nw:hover .head button {
    opacity: 1;
  }
  .head button:hover {
    background: var(--hover);
    color: var(--text);
  }
  textarea {
    flex: 1;
    margin-top: 10px;
    resize: none;
    border: 0;
    outline: none;
    background: none;
    color: var(--text);
    font: 14px/1.6 var(--font);
  }
  textarea::placeholder {
    color: var(--faint);
  }
  .first {
    flex: 1;
    color: var(--muted);
    font-size: 13px;
  }
  .first:hover {
    color: var(--text);
  }
</style>
