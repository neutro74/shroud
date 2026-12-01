<script>
  import { library, history, toast, exportData, importData, resetSettings } from '../../lib/state.svelte.js';
  import Group from '../ui/Group.svelte';
  import Row from '../ui/Row.svelte';
  import { Download, Upload, Trash2, RotateCcw } from '@lucide/svelte';

  function download() {
    const blob = new Blob([exportData()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `shroud-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  async function upload(e) {
    const file = e.currentTarget.files?.[0];
    if (!file) return;
    try {
      importData(await file.text());
      toast('Backup restored', { icon: 'check' });
    } catch (err) {
      toast(err.message, { icon: 'alert' });
    }
  }

  let confirmReset = $state(false);
</script>

<Group title="Backup">
  <Row label="Export" desc="Settings, pins, bookmarks and tab groups as one file.">
    <button class="btn" onclick={download}><Download size={14} /> Export</button>
  </Row>
  <Row label="Import" desc="Restore from a Shroud backup file.">
    <label class="btn"><Upload size={14} /> Import<input class="hidden" type="file" accept="application/json,.json" onchange={upload} /></label>
  </Row>
</Group>

<Group title="Library">
  <Row label="History" desc="{history.items.length} pages">
    <button class="btn" onclick={() => ((history.items = []), toast('History cleared', { icon: 'trash' }))}><Trash2 size={14} /> Clear</button>
  </Row>
  <Row label="Bookmarks" desc="{library.bookmarks.length} saved">
    <button class="btn" onclick={() => ((library.bookmarks = []), toast('Bookmarks deleted', { icon: 'trash' }))}><Trash2 size={14} /> Delete</button>
  </Row>
  <Row label="Pins" desc="{library.pins.length} pinned">
    <button class="btn" onclick={() => ((library.pins = []), toast('Pins removed', { icon: 'trash' }))}><Trash2 size={14} /> Remove</button>
  </Row>
</Group>

<Group>
  <Row label="Reset settings" desc="Everything here goes back to defaults. Tabs and bookmarks stay.">
    {#if confirmReset}
      <button class="btn" onclick={() => (confirmReset = false)}>Cancel</button>
      <button class="btn danger" onclick={() => { resetSettings(); confirmReset = false; toast('Settings reset', { icon: 'check' }); }}>Reset</button>
    {:else}
      <button class="btn" onclick={() => (confirmReset = true)}><RotateCcw size={14} /> Reset</button>
    {/if}
  </Row>
</Group>

<style>
  label.btn {
    position: relative;
    cursor: pointer;
  }
  .hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    opacity: 0;
  }
</style>
