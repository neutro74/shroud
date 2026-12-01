<script>
  import { BRANDS, brandColor } from '../../lib/brands.js';
  let { kind, size = 16, color = true } = $props();
  const b = $derived(BRANDS[kind] ?? BRANDS.website);
</script>

<svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style:color={color ? brandColor(kind) : 'currentColor'}><path d={b.path} fill="currentColor" /></svg>

<style>
  svg {
    flex: none;
    display: block;
  }
</style>
