<script>
  import { ui } from '../lib/state.svelte.js';
  import { overlay } from '../lib/cloak.svelte.js';
</script>

<!-- Shown instantly when the tab loses attention so the browser's tab preview captures the disguise. -->
{#if overlay.src}
  <div class="cover" class:on={ui.cloakCovered} aria-hidden="true">
    <img src={overlay.src} alt="" draggable="false" />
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
    transition:
      opacity 200ms ease,
      visibility 0s linear 200ms;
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
</style>
