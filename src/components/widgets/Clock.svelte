<script>
  let { size } = $props();
  let now = $state(new Date());
  $effect(() => {
    const t = setInterval(() => (now = new Date()), 1000);
    return () => clearInterval(t);
  });
  const hh = $derived(now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }).replace(/\s?[AP]M$/i, ''));
  const ampm = $derived(/[AP]M/i.exec(now.toLocaleTimeString([], { hour: 'numeric' }))?.[0] ?? '');
  const date = $derived(now.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' }));
  // Hand angles for the small analogue face.
  const sec = $derived(now.getSeconds() * 6);
  const min = $derived(now.getMinutes() * 6 + now.getSeconds() * 0.1);
  const hr = $derived((now.getHours() % 12) * 30 + now.getMinutes() * 0.5);
</script>

<div class="clock {size}">
  {#if size === 's'}
    <svg viewBox="0 0 100 100" class="face">
      <circle cx="50" cy="50" r="46" />
      {#each Array(12) as _, i (i)}<line x1="50" y1="9" x2="50" y2={i % 3 ? 13 : 16} transform="rotate({i * 30} 50 50)" />{/each}
      <line class="h" x1="50" y1="50" x2="50" y2="27" transform="rotate({hr} 50 50)" />
      <line class="m" x1="50" y1="50" x2="50" y2="17" transform="rotate({min} 50 50)" />
      <line class="s" x1="50" y1="56" x2="50" y2="14" transform="rotate({sec} 50 50)" />
      <circle class="c" cx="50" cy="50" r="2.5" />
    </svg>
  {:else}
    <div class="time">{hh}<span>{ampm}</span></div>
    <div class="date">{date}</div>
  {/if}
</div>

<style>
  .clock {
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 4px 6px;
  }
  .clock.s {
    align-items: center;
  }
  .time {
    font-size: 64px;
    font-weight: 250;
    letter-spacing: -0.04em;
    line-height: 1;
    font-variant-numeric: tabular-nums;
  }
  .l .time {
    font-size: 92px;
  }
  .time span {
    margin-left: 6px;
    font-size: 18px;
    font-weight: 500;
    letter-spacing: 0;
    color: var(--muted);
  }
  .date {
    margin-top: 8px;
    color: var(--muted);
    font-size: 14px;
  }
  .face {
    width: 100%;
    max-width: 130px;
  }
  .face circle:first-child {
    fill: none;
    stroke: var(--line);
    stroke-width: 1.5;
  }
  .face line {
    stroke: var(--faint);
    stroke-width: 1.5;
    stroke-linecap: round;
  }
  .face .h {
    stroke: var(--text);
    stroke-width: 3.5;
  }
  .face .m {
    stroke: var(--text);
    stroke-width: 2.5;
  }
  .face .s {
    stroke: var(--muted);
    stroke-width: 1;
    transition: transform 200ms cubic-bezier(0.34, 1.6, 0.6, 1);
  }
  .face .c {
    fill: var(--text);
  }
</style>
