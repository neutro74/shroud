<script module>
  export const SHROUD_BODY =
    'M16 3.5C21.25 3.5 25 7.9 25 13.4V22.5C25 24.6 25.4 26.4 26.2 28.2C24.4 29.3 22 28.6 20.8 26.6C19.6 28.4 18 29.2 16 29.2C14 29.2 12.4 28.4 11.2 26.6C10 28.6 7.6 29.3 5.8 28.2C6.6 26.4 7 24.6 7 22.5V13.4C7 7.9 10.75 3.5 16 3.5Z';
  export const SHROUD_SLIT = 'M12.4 12.6H19.6A1.4 1.4 0 0 1 19.6 15.4H12.4A1.4 1.4 0 0 1 12.4 12.6Z';
</script>

<script>
  let { size = 24, variant = 'mark', live = false } = $props();
  const gid = 'lg' + Math.random().toString(36).slice(2, 7);
</script>

{#if variant === 'tile'}
  <svg class="logo" class:live width={size} height={size} viewBox="0 0 32 32" aria-label="Shroud">
    <defs>
      <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="var(--accent)" />
        <stop offset="1" stop-color="color-mix(in oklab, var(--accent) 55%, #000)" />
      </linearGradient>
    </defs>
    <rect width="32" height="32" rx="9" fill="url(#{gid})" />
    <g transform="translate(4.8 4.6) scale(0.7)">
      <path class="body" d="{SHROUD_BODY}{SHROUD_SLIT}" fill-rule="evenodd" fill="var(--onAccent)" />
    </g>
  </svg>
{:else}
  <svg class="logo" class:live width={size} height={size} viewBox="0 0 32 32" aria-label="Shroud">
    <path class="body" d="{SHROUD_BODY}{SHROUD_SLIT}" fill-rule="evenodd" fill="currentColor" />
  </svg>
{/if}

<style>
  .logo {
    display: block;
    flex: none;
    overflow: visible;
  }
  .body {
    transform-origin: 16px 29px;
    transition: transform 0.5s var(--spring);
  }
  .live:hover .body {
    animation: sway 1.6s ease-in-out infinite;
  }
  @keyframes sway {
    0%, 100% { transform: skewX(0deg) translateY(0); }
    30% { transform: skewX(-3deg) translateY(-0.6px); }
    70% { transform: skewX(3deg) translateY(-0.3px); }
  }
</style>
