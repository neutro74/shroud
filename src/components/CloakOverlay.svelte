<script>
  import { ui } from '../lib/state.svelte.js';
  import { overlay } from '../lib/cloak.svelte.js';
</script>

<!-- Shown instantly when the tab loses attention so the browser's tab preview captures the disguise.
     A preset's cover is a page drawn at the window's own size; the frame takes no pointer events, so
     coming back over it still uncovers Veil. -->
{#if overlay.src || overlay.html}
  <div class="cover" class:on={ui.cloakCovered} aria-hidden="true">
    {#if overlay.src}
      <img src={overlay.src} alt="" draggable="false" />
    {:else}
      <iframe srcdoc={overlay.html} sandbox="" tabindex="-1" title=""></iframe>
    {/if}
  </div>
{/if}

<style>
  .cover {
    position: fixed;
    inset: 0;
    z-index: 2147483000;
    background: #fff;
    visibility: hidden;
    opacity: 0;
  }
  .cover.on {
    visibility: visible;
    opacity: 1;
    transition: none;
  }
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top left;
    display: block;
  }
  iframe {
    width: 100%;
    height: 100%;
    border: 0;
    display: block;
    pointer-events: none;
  }
</style>
