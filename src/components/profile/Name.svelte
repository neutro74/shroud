<script>
  // A person's display name.
  let { user, size = 14, weight = 650 } = $props();
</script>

<span class="nm" style:font-size="{size}px" style:font-weight={weight}>{user?.display || user?.username || ''}</span>

<style>
  .nm {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: var(--text);
    letter-spacing: -0.005em;
  }
</style>
