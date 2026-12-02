<script>
  import { TvMinimalPlay } from '@lucide/svelte';
</script>

<div class="soon">
  <span class="ic"><TvMinimalPlay size={30} strokeWidth={1.5} /></span>
  <h3>YouTube</h3>
  <p>Coming next.</p>
</div>

<style>
  .soon {
    position: absolute;
    inset: 0;
    display: grid;
    place-content: center;
    justify-items: center;
    gap: 4px;
    color: var(--muted);
  }
  .ic {
    display: grid;
    place-items: center;
    width: 64px;
    height: 64px;
    margin-bottom: 8px;
    border-radius: 18px;
    background: var(--surface);
    border: 1px solid var(--line);
    color: var(--text);
  }
  h3 {
    margin: 0;
    color: var(--text);
  }
  p {
    margin: 0;
  }
</style>
