<script>
  let { size } = $props();
  const now = new Date();
  let offset = $state(0);
  const view = $derived(new Date(now.getFullYear(), now.getMonth() + offset, 1));
  const days = $derived.by(() => {
    const first = (view.getDay() + 6) % 7;
    const n = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
    return [...Array(first).fill(null), ...Array.from({ length: n }, (_, i) => i + 1)];
  });
  const isToday = (d) => offset === 0 && d === now.getDate();
</script>

<div class="cal">
  <div class="head">
    <button onclick={() => offset--} aria-label="Previous month">‹</button>
    <span>{view.toLocaleDateString([], { month: 'long', ...(size !== 's' ? { year: 'numeric' } : {}) })}</span>
    <button onclick={() => offset++} aria-label="Next month">›</button>
  </div>
  <div class="grid">
    {#each ['M', 'T', 'W', 'T', 'F', 'S', 'S'] as d, i (i)}<span class="wd">{d}</span>{/each}
    {#each days as d, i (i)}<span class:today={isToday(d)}>{d ?? ''}</span>{/each}
  </div>
</div>

<style>
  .cal {
    height: 100%;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-weight: 600;
    font-size: 13px;
  }
  .head button {
    width: 22px;
    height: 22px;
    border-radius: 6px;
    color: var(--muted);
    font-size: 16px;
  }
  .head button:hover {
    background: var(--hover);
    color: var(--text);
  }
  .grid {
    flex: 1;
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    align-content: space-around;
    text-align: center;
    font-size: 11px;
    font-variant-numeric: tabular-nums;
  }
  .wd {
    color: var(--faint);
    font-weight: 600;
  }
  .grid span {
    padding: 2px 0;
    border-radius: 6px;
  }
  .today {
    background: var(--text);
    color: var(--bg);
    font-weight: 700;
  }
</style>
