<script>
  // A person's picture (an image, GIF or short video), or Veil's ghost when they haven't set one, with an
  // optional status mark.
  import { mediaUrl } from '../../lib/account.svelte.js';
  import { SHROUD_BODY, SHROUD_EYES } from '../Logo.svelte';
  import Status from './Status.svelte';
  let { user, size = 40, status = false, ring = 'var(--surface)', decoration = false } = $props();
  void decoration;

  const p = $derived(user?.profile ?? {});
  const src = $derived(p.avatar ? mediaUrl(p.avatar) : '');
  // A steady, slightly different shade of grey per account for the default ghost.
  const shade = $derived.by(() => {
    let h = 0;
    for (const c of user?.id ?? '') h = (h * 31 + c.charCodeAt(0)) >>> 0;
    return 14 + (h % 9);
  });
  const st = $derived(user?.status ?? (p.status === 'invisible' ? 'offline' : p.status) ?? 'offline');
  // A small mark at the corner: about a fifth of the picture, with a cut-out ring.
  const dot = $derived(Math.max(9, Math.round(size * 0.24)));
</script>

<span class="av" style:--s="{size}px" style:--ring={ring}>
  {#if src && p.avatarVideo}
    <video src={src} autoplay muted loop playsinline disablepictureinpicture></video>
  {:else if src}
    <img src={src} alt="" draggable="false" loading="lazy" />
  {:else}
    <span class="ghost" style:background="linear-gradient(160deg, hsl(235 8% {shade + 8}%), hsl(235 10% {shade}%))">
      <svg viewBox="0 0 32 32" aria-hidden="true"><path d="{SHROUD_BODY}{SHROUD_EYES}" fill-rule="evenodd" /></svg>
    </span>
  {/if}
  {#if status}<Status status={st} size={dot} {ring} floating />{/if}
</span>

<style>
  .av {
    position: relative;
    display: inline-block;
    vertical-align: middle;
    flex: none;
    width: var(--s);
    height: var(--s);
    border-radius: 50%;
  }
  img,
  video,
  .ghost {
    display: block;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    object-fit: cover;
    user-select: none;
  }
  .ghost {
    display: grid;
    place-items: center;
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.06);
  }
  .ghost svg {
    width: 56%;
    height: 56%;
    fill: rgba(233, 233, 241, 0.86);
    transform: translateY(4%);
  }
</style>
