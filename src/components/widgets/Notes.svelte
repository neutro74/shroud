<script>
  import { syncedDoc } from '../../lib/account.svelte.js';
  let { size, id } = $props();
  const doc = syncedDoc('notes', {});
</script>

<textarea class="notes" placeholder="Write something…" value={doc.data[id] ?? ''} oninput={(e) => (doc.data = { ...doc.data, [id]: e.currentTarget.value })} spellcheck="true"></textarea>

<style>
  .notes {
    width: 100%;
    height: 100%;
    background: none;
    border: 0;
    outline: none;
    resize: none;
    color: var(--text);
    font: inherit;
    font-size: 14px;
    line-height: 1.55;
  }
  .notes::placeholder {
    color: var(--faint);
  }
</style>
