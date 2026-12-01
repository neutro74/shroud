<script>
  // A user's picture with their chosen decoration and, optionally, a status dot.
  import { mediaUrl } from '../../lib/account.svelte.js';
  let { user, size = 40, status = false, decoration = true, ring = 'var(--surface)' } = $props();

  const p = $derived(user?.profile ?? {});
  const src = $derived(p.avatar ? mediaUrl(p.avatar) : '');
  const deco = $derived(decoration ? p.decoration || 'none' : 'none');
  const theme = $derived(p.theme?.length ? p.theme : [p.accent || '#8b93ff', p.accent || '#c38bff']);

  // A steady colour per account for the initial when there is no picture.
  const hue = $derived.by(() => {
    let h = 0;
    for (const c of user?.id ?? '') h = (h * 31 + c.charCodeAt(0)) >>> 0;
    return h % 360;
  });
  const initial = $derived((user?.display || user?.username || '?').trim()[0]?.toUpperCase() ?? '?');
  const st = $derived(user?.status ?? (p.status === 'invisible' ? 'offline' : p.status) ?? 'offline');
  const dot = $derived(Math.max(8, Math.round(size * 0.26)));
</script>

<span class="av deco-{deco}" style:--s="{size}px" style:--c1={theme[0]} style:--c2={theme[1]} style:--ring={ring}>
  {#if src}
    <img src={src} alt="" draggable="false" loading="lazy" />
  {:else}
    <span class="ini" style:background="hsl({hue} 45% 42%)" style:font-size="{Math.round(size * 0.42)}px">{initial}</span>
  {/if}
  {#if deco === 'orbit'}<i class="orb"></i>{/if}
  {#if status}
    <span class="st {st}" style:--d="{dot}px" title={st}></span>
  {/if}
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
  .ini {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    object-fit: cover;
    display: grid;
    place-items: center;
    color: #fff;
    font-weight: 650;
    user-select: none;
  }
  /* Decorations */
  .deco-ring::before,
  .deco-flame::before,
  .deco-halo::before,
  .deco-glow::before,
  .deco-pulse::before {
    content: '';
    position: absolute;
    inset: calc(var(--s) * -0.07);
    border-radius: 50%;
    pointer-events: none;
  }
  .deco-ring::before {
    padding: 2px;
    background: linear-gradient(135deg, var(--c1), var(--c2));
    -webkit-mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0);
    mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0);
  }
  .deco-flame::before {
    padding: 2.5px;
    background: conic-gradient(from 0deg, var(--c1), var(--c2), #ffb347, var(--c1));
    -webkit-mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0);
    mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0);
    animation: spin 3s linear infinite;
    filter: blur(0.3px) drop-shadow(0 0 4px var(--c2));
  }
  .deco-halo::before {
    inset: calc(var(--s) * -0.1);
    border: 1.5px solid color-mix(in srgb, var(--c1) 70%, transparent);
    box-shadow:
      0 0 calc(var(--s) * 0.18) color-mix(in srgb, var(--c1) 45%, transparent),
      inset 0 0 calc(var(--s) * 0.1) color-mix(in srgb, var(--c2) 35%, transparent);
  }
  .deco-glow::before {
    inset: 0;
    box-shadow: 0 0 calc(var(--s) * 0.28) color-mix(in srgb, var(--c1) 70%, transparent);
    animation: glow 2.6s ease-in-out infinite;
  }
  .deco-pulse::before {
    inset: 0;
    border: 2px solid var(--c1);
    animation: pulse 2.2s cubic-bezier(0.2, 0.7, 0.3, 1) infinite;
  }
  .orb {
    position: absolute;
    inset: calc(var(--s) * -0.09);
    border-radius: 50%;
    border: 1px dashed color-mix(in srgb, var(--c1) 45%, transparent);
    animation: spin 6s linear infinite;
    pointer-events: none;
  }
  .orb::after {
    content: '';
    position: absolute;
    top: -3px;
    left: 50%;
    width: 6px;
    height: 6px;
    margin-left: -3px;
    border-radius: 50%;
    background: var(--c2);
    box-shadow: 0 0 8px var(--c2);
  }
  @keyframes spin {
    to {
      transform: rotate(1turn);
    }
  }
  @keyframes glow {
    50% {
      box-shadow: 0 0 calc(var(--s) * 0.42) color-mix(in srgb, var(--c2) 75%, transparent);
    }
  }
  @keyframes pulse {
    from {
      transform: scale(1);
      opacity: 0.9;
    }
    to {
      transform: scale(1.35);
      opacity: 0;
    }
  }
  /* Status */
  .st {
    position: absolute;
    right: calc(var(--d) * -0.1);
    bottom: calc(var(--d) * -0.1);
    width: var(--d);
    height: var(--d);
    border-radius: 50%;
    border: max(2px, calc(var(--d) * 0.2)) solid var(--ring);
    background: #6b6d80;
    box-sizing: content-box;
    transition: background var(--t);
  }
  .st.online {
    background: #3ecf7a;
  }
  .st.idle {
    background: radial-gradient(circle at 30% 30%, var(--ring) 0 32%, #f0b232 33%);
  }
  .st.dnd {
    background: linear-gradient(var(--ring), var(--ring)) center / 55% 22% no-repeat, #f0475a;
  }
  .st.offline {
    background: radial-gradient(circle, var(--ring) 0 36%, #6b6d80 37%);
  }
</style>
