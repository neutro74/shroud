<script module>
  export const SHROUD_BODY =
    'M16 3.5C21.25 3.5 25 7.9 25 13.4V22.5C25 24.6 25.4 26.4 26.2 28.2C24.4 29.3 22 28.6 20.8 26.6C19.6 28.4 18 29.2 16 29.2C14 29.2 12.4 28.4 11.2 26.6C10 28.6 7.6 29.3 5.8 28.2C6.6 26.4 7 24.6 7 22.5V13.4C7 7.9 10.75 3.5 16 3.5Z';
  export const SHROUD_EYES = 'M10.8 14.4A1.7 2.3 0 1 0 14.2 14.4A1.7 2.3 0 1 0 10.8 14.4ZM17.8 14.4A1.7 2.3 0 1 0 21.2 14.4A1.7 2.3 0 1 0 17.8 14.4Z';
</script>

<script>
  let { size = 24, variant = 'mark', live = false } = $props();
  const gid = 'lg' + Math.random().toString(36).slice(2, 7);
</script>

{#if variant === 'tile'}
  <svg class="logo" class:live width={size} height={size} viewBox="0 0 32 32" aria-label="Veil">
    <defs>
      <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="var(--accent)" />
        <stop offset="1" stop-color="color-mix(in oklab, var(--accent) 55%, #000)" />
      </linearGradient>
    </defs>
    <rect width="32" height="32" rx="9" fill="url(#{gid})" />
    <g transform="translate(4.8 4.6) scale(0.7)">
      <g class="body">
        <mask id="{gid}m"><path d={SHROUD_BODY} fill="#fff" /><path class="eyes" d={SHROUD_EYES} fill="#000" /></mask>
        <rect width="32" height="32" fill="var(--onAccent)" mask="url(#{gid}m)" />
      </g>
    </g>
  </svg>
{:else}
  <svg class="logo" class:live width={size} height={size} viewBox="0 0 32 32" aria-label="Veil">
    <g class="body">
      <mask id="{gid}m"><path d={SHROUD_BODY} fill="#fff" /><path class="eyes" d={SHROUD_EYES} fill="#000" /></mask>
      <rect width="32" height="32" fill="currentColor" mask="url(#{gid}m)" />
    </g>
  </svg>
{/if}

<style>
  .logo {
    display: block;
    flex: none;
    overflow: visible;
  }
  .body {
    transition: transform 0.5s var(--spring);
  }
  .eyes {
    transform-origin: 16px 14.4px;
  }
  .live:hover .body {
    animation: float 2.4s ease-in-out infinite;
  }
  .live:hover .eyes {
    animation: blink 2.4s ease-in-out infinite;
  }
  @keyframes float {
    50% { transform: translateY(-1.4px); }
  }
  @keyframes blink {
    0%, 40%, 50%, 100% { transform: scaleY(1); }
    45% { transform: scaleY(0.1); }
  }
</style>
