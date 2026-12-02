<script>
  import { untrack } from 'svelte';
  import { settings } from '../lib/state.svelte.js';
  import { themeById, accentHex } from '../lib/themes.js';
  import { SCENES, scenePalette } from '../lib/backgrounds/index.js';
  import { fileUrl } from '../lib/db.js';
  import { mediaUrl } from '../lib/account.svelte.js';

  let { quiet = false } = $props();

  let canvas = $state();
  let scene;
  let customUrl = $state(null);

  const bg = $derived(settings.background);
  const theme = $derived(themeById(settings.theme));

  const palette = (kind) => scenePalette(kind, theme, accentHex(settings.accent));

  $effect(() => {
    const Scene = SCENES[bg.kind];
    if (!canvas || !Scene) return;
    scene = new Scene(canvas, untrack(() => palette(bg.kind)), { intensity: untrack(() => bg.intensity) });
    scene.start();
    return () => {
      scene.destroy();
      scene = null;
    };
  });

  $effect(() => {
    scene?.setPalette(palette(bg.kind));
  });

  $effect(() => {
    if (!scene) return;
    scene.intensity = bg.intensity;
    scene.fps = quiet ? 15 : settings.motion === 'none' ? 1 : 60;
  });

  $effect(() => {
    const id = bg.customId;
    const remote = bg.customMedia;
    if (bg.kind !== 'custom' || (!id && !remote)) {
      customUrl = null;
      return;
    }
    // This device's copy if it has one, else the copy on the account.
    (id ? fileUrl(id) : Promise.resolve(null)).then((u) => (customUrl = u ?? (remote ? mediaUrl(remote) : null)));
  });
</script>

<div class="bg" style:--dim={bg.dim} style:--blur="{bg.blur}px">
  {#if SCENES[bg.kind]}
    {#key bg.kind}
      <canvas bind:this={canvas} class="fade"></canvas>
    {/key}
  {:else if bg.kind === 'custom' && customUrl}
    {#if bg.customType?.startsWith('video/')}
      <video class="media fade" src={customUrl} autoplay muted loop playsinline style:object-fit={bg.fit}></video>
    {:else}
      <img class="media fade" src={customUrl} alt="" style:object-fit={bg.fit} />
    {/if}
    <div class="dim"></div>
  {:else}
    <div class="solid fade"></div>
  {/if}
</div>

<style>
  .bg {
    position: fixed;
    inset: 0;
    z-index: 0;
    background: var(--bg);
    overflow: hidden;
  }
  canvas,
  .media,
  .solid {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    display: block;
  }
  .media {
    filter: blur(var(--blur));
    transform: scale(calc(1 + var(--blur) / 400));
  }
  .dim {
    position: absolute;
    inset: 0;
    background: var(--bg);
    opacity: var(--dim);
  }
  .solid {
    background:
      radial-gradient(1200px 700px at 85% -10%, var(--accent-soft), transparent 60%),
      linear-gradient(180deg, var(--bg), var(--bg2));
  }
  .fade {
    animation: fade 700ms var(--ease) both;
  }
  @keyframes fade {
    from { opacity: 0; }
  }
</style>
