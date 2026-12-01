<script>
  // A display name in the user's chosen style.
  let { user, size = 14, weight = 650 } = $props();
  const p = $derived(user?.profile ?? {});
  const style = $derived(p.nameStyle || 'plain');
  const cols = $derived(p.nameColors?.length ? p.nameColors : [p.accent || '#e9e9f1', p.theme?.[1] || '#a9b2ff']);
</script>

<span
  class="nm {style}"
  style:font-size="{size}px"
  style:font-weight={weight}
  style:--n1={cols[0]}
  style:--n2={cols[1] ?? cols[0]}
  style:--n3={cols[2] ?? cols[0]}>{user?.display || user?.username || ''}</span
>

<style>
  .nm {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    letter-spacing: -0.005em;
  }
  .plain {
    color: var(--n1);
  }
  .gradient,
  .shimmer {
    background: linear-gradient(90deg, var(--n1), var(--n2), var(--n3));
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }
  .shimmer {
    background: linear-gradient(100deg, var(--n1) 0%, var(--n1) 40%, #fff 50%, var(--n2) 60%, var(--n2) 100%);
    background-size: 250% 100%;
    -webkit-background-clip: text;
    background-clip: text;
    animation: shimmer 3.2s linear infinite;
  }
  .glow {
    color: var(--n1);
    text-shadow:
      0 0 8px color-mix(in srgb, var(--n1) 70%, transparent),
      0 0 18px color-mix(in srgb, var(--n2) 45%, transparent);
  }
  .rainbow {
    background: linear-gradient(90deg, #ff6b6b, #ffd166, #6ee7a8, #6bc5ff, #b28dff, #ff6b6b);
    background-size: 200% 100%;
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    animation: shimmer 4s linear infinite;
  }
  @keyframes shimmer {
    from {
      background-position: 100% 0;
    }
    to {
      background-position: -150% 0;
    }
  }
</style>
