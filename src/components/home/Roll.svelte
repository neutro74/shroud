<script>
  // Text whose characters roll: each one that changes slides up out of view as its new value slides in.
  import { cubicOut } from 'svelte/easing';
  let { text = '' } = $props();
  const chars = $derived([...String(text)]);
  const up = (node, { out = false } = {}) => ({
    duration: 420,
    easing: cubicOut,
    css: (t, u) => `transform: translateY(${out ? -u * 100 : u * 100}%); opacity: ${t}`,
  });
</script>

<span class="roll" aria-label={text}>
  {#each chars as c, i (i)}
    <span class="cell" class:narrow={c === ':' || c === ' '}>
      {#key c}<span class="ch" in:up out:up={{ out: true }}>{c}</span>{/key}
    </span>
  {/each}
</span>

<style>
  .roll {
    display: inline-flex;
    font-variant-numeric: tabular-nums;
  }
  .cell {
    position: relative;
    display: inline-grid;
    overflow: hidden;
  }
  .ch {
    grid-area: 1 / 1;
  }
  .narrow {
    margin: 0 -0.02em;
  }
</style>
