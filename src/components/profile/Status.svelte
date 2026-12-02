<script>
  // A status mark drawn in the surrounding text colour (so it turns dark on a light chip): online a dot,
  // idle a crescent, busy a dot with a bar, offline and invisible a ring. ring: a cut-out around it.
  let { status = 'offline', size = 10, ring = null, floating = false } = $props();
  const id = 'm' + Math.random().toString(36).slice(2, 8);
</script>

<svg class="st" class:floating width={size} height={size} viewBox="0 0 12 12" aria-label={status === 'dnd' ? 'Busy' : status} role="img">
  {#if ring}<circle cx="6" cy="6" r="6" fill={ring} />{/if}
  {#if status === 'online'}
    <circle cx="6" cy="6" r={ring ? 3.6 : 5} fill="currentColor" />
  {:else if status === 'idle'}
    <mask id={id}><rect width="12" height="12" fill="#fff" /><circle cx={ring ? 4.2 : 3.4} cy={ring ? 4.2 : 3.4} r={ring ? 2.6 : 3.4} fill="#000" /></mask>
    <circle cx="6" cy="6" r={ring ? 3.6 : 5} fill="currentColor" mask="url(#{id})" />
  {:else if status === 'dnd'}
    <mask id={id}><rect width="12" height="12" fill="#fff" /><rect x={ring ? 3.8 : 3} y="5.1" width={ring ? 4.4 : 6} height="1.8" rx="0.9" fill="#000" /></mask>
    <circle cx="6" cy="6" r={ring ? 3.6 : 5} fill="currentColor" mask="url(#{id})" />
  {:else}
    <circle cx="6" cy="6" r={ring ? 2.9 : 4.2} fill="none" stroke="currentColor" stroke-width={ring ? 1.5 : 1.6} opacity="0.75" />
  {/if}
</svg>

<style>
  .st {
    display: inline-block;
    flex: none;
    vertical-align: middle;
  }
  .floating {
    position: absolute;
    right: -1px;
    bottom: -1px;
    color: var(--text);
  }
</style>
