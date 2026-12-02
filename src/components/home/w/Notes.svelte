<script>
  // Notes: your newest note (small), or a few of them; a tap opens it in Notes.
  import { notesDoc, newNote, sorted, titleOf, preview, notesUi } from '../../../lib/notes-app.svelte.js';
  import { openApp } from '../../../lib/shards.js';
  import { NotebookPen, Plus, Pin } from '@lucide/svelte';

  let { size } = $props();
  const all = $derived(sorted(notesDoc.data.notes));
  const shown = $derived(all.slice(0, size === 'l' ? 6 : size === 'm' ? 3 : 1));
  const open = (n) => ((notesUi.open = n.id), openApp('notes'));
  const add = () => open(newNote());
  const when = (t) => {
    const d = new Date(t);
    return d.toDateString() === new Date().toDateString() ? d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) : d.toLocaleDateString([], { month: 'short', day: 'numeric' });
  };
</script>

<div class="wg nt {size}">
  <div class="hd">
    <span class="ttl"><NotebookPen size="1.05em" /> Notes</span>
    <button class="add" onclick={add} aria-label="New note"><Plus size="1.1em" /></button>
  </div>
  {#if !all.length}
    <button class="empty" onclick={add}>Tap to write a note</button>
  {:else if size === 's'}
    {@const n = shown[0]}
    <button class="one" onclick={() => open(n)}>
      <b>{titleOf(n)}</b>
      <span>{preview(n) || 'No more text'}</span>
      <em>{when(n.updated)}</em>
    </button>
  {:else}
    <div class="list">
      {#each shown as n, i (n.id)}
        <button class="it" style:--i={i} onclick={() => open(n)}>
          <span class="l1"><b>{titleOf(n)}</b>{#if n.pinned}<Pin size="0.85em" />{/if}</span>
          <span class="l2"><em>{when(n.updated)}</em> {preview(n) || 'No more text'}</span>
        </button>
      {/each}
    </div>
  {/if}
</div>

<style>
  .nt {
    font-size: calc(var(--k) * 13px);
  }
  .hd {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: calc(var(--k) * 6px);
  }
  .ttl {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: calc(var(--k) * 12px);
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--muted);
  }
  .add {
    display: grid;
    place-items: center;
    width: calc(var(--k) * 26px);
    height: calc(var(--k) * 26px);
    border-radius: 50%;
    color: var(--muted);
    background: color-mix(in srgb, var(--text) 8%, transparent);
  }
  .add:hover {
    color: var(--text);
  }
  .empty {
    flex: 1;
    color: var(--muted);
    text-align: left;
  }
  .one {
    flex: 1;
    display: flex;
    flex-direction: column;
    min-height: 0;
    text-align: left;
  }
  .one b {
    font-size: calc(var(--k) * 15px);
    font-weight: 650;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .one span {
    margin-top: 3px;
    color: var(--muted);
    line-height: 1.4;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .one em {
    margin-top: auto;
    font-style: normal;
    font-size: calc(var(--k) * 11.5px);
    color: var(--faint);
  }
  .list {
    flex: 1;
    display: flex;
    flex-direction: column;
    min-height: 0;
  }
  .it {
    display: flex;
    flex-direction: column;
    gap: 1px;
    padding: calc(var(--k) * 6px) 0;
    text-align: left;
    border-top: 1px solid color-mix(in srgb, var(--text) 8%, transparent);
    animation: rise 420ms var(--ease) both;
    animation-delay: calc(var(--i) * 40ms);
  }
  .it:first-child {
    border-top: 0;
  }
  .l1 {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .l1 b,
  .l2 {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .l1 b {
    font-weight: 600;
  }
  .l2 {
    color: var(--muted);
  }
  .l2 em {
    font-style: normal;
    color: var(--text);
    opacity: 0.7;
  }
  .it:hover b {
    text-decoration: underline;
  }
  @keyframes rise {
    from {
      opacity: 0;
      transform: translateY(5px);
    }
  }
</style>
