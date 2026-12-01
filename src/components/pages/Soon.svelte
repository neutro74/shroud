<script>
  let { page } = $props();
</script>

<div class="soon">
  <span class="ic"><page.icon size={30} strokeWidth={1.5} /></span>
  <h3>{page.title}</h3>
  <p>Coming soon.</p>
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
