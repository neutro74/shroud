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

  const letter = $derived((hostOf(url) || '?')[0].toUpperCase());
</script>

{#if loaded && !failed}
  <img class="fav" src={loaded} alt="" width={size} height={size} style:width="{size}px" style:height="{size}px" onerror={() => (failed = true)} draggable="false" />
{:else if url}
  <span class="letter" style:width="{size}px" style:height="{size}px" style:font-size="{size * 0.62}px">{letter}</span>
{:else}
  <Globe size={size} strokeWidth={1.6} />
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
  .letter {
    display: grid;
    place-items: center;
    flex: none;
    border-radius: 5px;
    background: var(--accent-soft);
    color: var(--accent);
    font-weight: 650;
  }
</style>
