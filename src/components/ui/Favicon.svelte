<script>
  import { hostOf } from '../../lib/url.js';
  import { iconUrl } from '../../lib/icons.js';
  import { Globe } from '@lucide/svelte';

  let { url = '', src = '', size = 16 } = $props();
  let loaded = $state('');
  let failed = $state(false);

  $effect(() => {
    failed = false;
    if (src) {
      loaded = src;
      return;
    }
    const host = hostOf(url);
    let live = true;
    loaded = '';
    iconUrl(host).then((u) => live && (loaded = u));
    return () => (live = false);
  });

</script>

{#if loaded && !failed}
  <img class="fav" src={loaded} alt="" width={size} height={size} style:width="{size}px" style:height="{size}px" onerror={() => (failed = true)} draggable="false" />
{:else}
  <!-- No icon (or not yet): a plain globe, like a browser's default favicon. -->
  <span class="blank" style:width="{size}px" style:height="{size}px"><Globe size={Math.round(size * 0.94)} strokeWidth={size <= 16 ? 1.9 : 1.6} /></span>
{/if}

<style>
  .fav {
    display: block;
    flex: none;
    border-radius: 4px;
    object-fit: contain;
    animation: in 220ms var(--ease) both;
  }
  @keyframes in {
    from {
      opacity: 0;
      transform: scale(0.8);
    }
  }
  .blank {
    display: grid;
    place-items: center;
    flex: none;
    color: var(--muted);
  }
</style>
