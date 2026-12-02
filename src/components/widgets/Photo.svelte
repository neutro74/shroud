<script>
  import { settings, toast } from '../../lib/state.svelte.js';
  import { uploadImage, mediaUrl } from '../../lib/account.svelte.js';
  import { ImagePlus } from '@lucide/svelte';
  let { size, id } = $props();
  const w = $derived(settings.widgets.find((x) => x.id === id));
  let busy = $state(false);
  function pick() {
    const i = document.createElement('input');
    i.type = 'file';
    i.accept = 'image/*';
    i.onchange = async () => {
      if (!i.files?.[0]) return;
      busy = true;
      try {
        w.image = await uploadImage(i.files[0], { width: 1200, height: 1200, fit: true });
      } catch (e) {
        toast(e.message, { icon: 'alert' });
      } finally {
        busy = false;
      }
    };
    i.click();
  }
</script>

{#if w?.image}
  <button class="ph" onclick={pick} aria-label="Change photo"><img src={mediaUrl(w.image)} alt="" /></button>
{:else}
  <button class="empty" onclick={pick}><ImagePlus size={22} strokeWidth={1.5} />{busy ? 'Uploading…' : 'Add a photo'}</button>
{/if}

<style>
  .ph {
    position: absolute;
    inset: 0;
  }
  .ph img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 600ms var(--ease);
  }
  .ph:hover img {
    transform: scale(1.04);
  }
  .empty {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    color: var(--faint);
    font-size: 12.5px;
  }
  .empty:hover {
    color: var(--muted);
  }
</style>
