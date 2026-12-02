<script>
  // Discord's mark in the current colour, sized like the line icons beside it.
  import Brand from '../profile/Brand.svelte';
  let { size = 24 } = $props();
</script>

<Brand kind="discord" size={Math.round(size * 0.9)} color={false} />
