<script>
  // An app starting up: its icon, as on the launcher, over a thin bar that sweeps while it loads. After a while, the
  // `slow` snippet (what to do about it) fades in under it.
  import { fade } from 'svelte/transition';
  let { icon: Icon, label = '', slow = null, after = 25000 } = $props();
  let late = $state(false);
  $effect(() => {
    const t = setTimeout(() => (late = true), after);
    return () => clearTimeout(t);
  });
</script>

<div class="ld" out:fade={{ duration: 380 }}>
  <span class="ic"><Icon size={34} strokeWidth={1.5} /></span>
  <span class="track"><i></i></span>
  {#if label}<p>{label}</p>{/if}
  {#if late && slow}<div class="slow" in:fade={{ duration: 300 }}>{@render slow()}</div>{/if}
</div>

<style>
  .ld {
    position: absolute;
    inset: 0;
    z-index: 5;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 18px;
    background: var(--bg);
  }
  .ic {
    display: grid;
    place-items: center;
    width: 76px;
    height: 76px;
    border-radius: 24px;
    color: var(--text);
    background:
      radial-gradient(120% 90% at 30% 0%, color-mix(in srgb, var(--text) 16%, transparent), transparent 60%),
      color-mix(in srgb, var(--text) 7%, var(--bg));
    box-shadow:
      inset 0 1px 0 color-mix(in srgb, var(--text) 14%, transparent),
      0 10px 30px -14px rgba(0, 0, 0, 0.8);
    animation: in 520ms var(--spring) both;
  }
  @keyframes in {
    from {
      opacity: 0;
      transform: scale(0.86);
    }
  }
  .track {
    position: relative;
    width: 120px;
    height: 3px;
    border-radius: 99px;
    overflow: hidden;
    background: color-mix(in srgb, var(--text) 10%, transparent);
  }
  .track i {
    position: absolute;
    top: 0;
    bottom: 0;
    width: 40%;
    border-radius: 99px;
    background: var(--text);
    animation: sweep 1.25s cubic-bezier(0.45, 0, 0.55, 1) infinite;
  }
  @keyframes sweep {
    from {
      left: -40%;
    }
    to {
      left: 100%;
    }
  }
  p {
    margin: -4px 0 0;
    font-size: 13px;
    color: var(--faint);
  }
  .slow {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    gap: 8px;
    max-width: 420px;
    font-size: 13px;
    color: var(--muted);
    text-align: center;
  }
  .slow :global(button) {
    display: flex;
    align-items: center;
    gap: 6px;
    height: 32px;
    padding: 0 13px;
    border-radius: 99px;
    background: color-mix(in srgb, var(--text) 7%, transparent);
    color: var(--text);
    font-size: 13px;
  }
  .slow :global(button:hover) {
    background: color-mix(in srgb, var(--text) 12%, transparent);
  }
</style>
