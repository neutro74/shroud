<script>
  // Photo: a picture of yours, filling the widget. It's kept with the block (and your account).
  import { toast } from '../../../lib/state.svelte.js';
  import { uploadImage, mediaUrl } from '../../../lib/account.svelte.js';
  import { ImagePlus } from '@lucide/svelte';

  let { size, block } = $props();
  let busy = $state(false);
  function pick(e) {
    e?.stopPropagation();
    const i = document.createElement('input');
    i.type = 'file';
    i.accept = 'image/*';
    i.onchange = async () => {
      if (!i.files?.[0]) return;
      busy = true;
      try {
        block.image = await uploadImage(i.files[0], { width: 1200, height: 1200, fit: true });
      } catch (err) {
        toast(err.message, { icon: 'alert' });
      } finally {
        busy = false;
      }
    };
    i.click();
  }
</script>

<div class="wg ph {size}">
  {#if block?.image}
    <img src={mediaUrl(block.image)} alt="" />
    <button class="chg" onclick={pick} aria-label="Change photo"><ImagePlus size="1em" /></button>
  {:else}
    <button class="add" onclick={pick} disabled={busy}><ImagePlus size="1.6em" strokeWidth={1.5} /><span>{busy ? 'Uploading…' : 'Add a photo'}</span></button>
  {/if}
</div>

<style>
  .ph {
    padding: 0 !important;
    overflow: hidden;
    font-size: calc(var(--k) * 13px);
  }
  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    animation: kb 30s ease-in-out infinite alternate;
  }
  @keyframes kb {
    to {
      transform: scale(1.1) translate(-2%, -1%);
    }
  }
  .chg {
    position: absolute;
    right: calc(var(--k) * 10px);
    bottom: calc(var(--k) * 10px);
    display: grid;
    place-items: center;
    width: calc(var(--k) * 30px);
    height: calc(var(--k) * 30px);
    border-radius: 50%;
    background: rgba(0, 0, 0, 0.45);
    color: #fff;
    opacity: 0;
    transition: opacity var(--t);
  }
  .ph:hover .chg {
    opacity: 1;
  }
  .add {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    color: var(--muted);
  }
  .add:hover {
    color: var(--text);
  }
</style>
