<script>
  import { cubicOut } from 'svelte/easing';
  import { settings } from '../lib/state.svelte.js';

  let now = $state(new Date());
  $effect(() => {
    // Ticks on the second boundary so the seconds digit changes when it should.
    let timer;
    const tick = () => {
      now = new Date();
      timer = setTimeout(tick, 1000 - (Date.now() % 1000) + 5);
    };
    tick();
    return () => clearTimeout(timer);
  });

  const h24 = $derived(settings.home.h24);
  const hours = $derived.by(() => {
    const h = now.getHours();
    return String(h24 ? h : h % 12 || 12).padStart(h24 ? 2 : 1, '0');
  });
  const minutes = $derived(String(now.getMinutes()).padStart(2, '0'));
  const seconds = $derived(String(now.getSeconds()).padStart(2, '0'));
  const meridiem = $derived(now.getHours() < 12 ? 'AM' : 'PM');
  const date = $derived(now.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' }));
  const greeting = $derived.by(() => {
    const h = now.getHours();
    return h < 5 ? 'Good night' : h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
  });

  // A digit leaves upward while its replacement rises from below.
  const roll = (node, { dir }) => ({
    duration: 560,
    easing: cubicOut,
    css: (t, u) => `transform: translateY(${dir * u * 100}%); opacity: ${t}; filter: blur(${u * 2}px)`,
  });
</script>

{#snippet digits(text, small = false)}
  {#each text.split('') as d, i (i + ':' + text.length)}
    <span class="slot" class:small>
      <span class="ghost">0</span>
      {#key d}
        <span class="digit" in:roll={{ dir: 1 }} out:roll={{ dir: -1 }}>{d}</span>
      {/key}
    </span>
  {/each}
{/snippet}

<div class="clock">
  {#if settings.home.greeting}<div class="greet">{greeting}</div>{/if}
  <div class="time" aria-label="{hours}:{minutes}">
    {@render digits(hours)}
    <span class="colon">:</span>
    {@render digits(minutes)}
    {#if settings.home.seconds || !h24}
      <span class="side">
        {#if !h24}<span class="ampm">{meridiem}</span>{/if}
        {#if settings.home.seconds}<span class="secs">{@render digits(seconds, true)}</span>{/if}
      </span>
    {/if}
  </div>
  <div class="date">{date}</div>
</div>

<style>
  .clock {
    display: grid;
    justify-items: center;
    user-select: none;
  }
  .greet {
    margin-bottom: 6px;
    font-size: 14px;
    font-weight: 500;
    color: var(--muted);
  }
  .time {
    display: flex;
    align-items: center;
    padding: 0.06em 0.1em;
    font-size: clamp(68px, 9.5vw, 112px);
    font-weight: 680;
    letter-spacing: -0.045em;
    line-height: 1;
    font-variant-numeric: tabular-nums;
  }
  /* Extra room on every side (cancelled by negative margins) so bold glyphs are never trimmed; the
     fade at the top and bottom happens inside that room, away from the digits themselves. */
  .slot {
    position: relative;
    display: inline-block;
    padding: 0.22em 0.08em;
    margin: -0.22em -0.08em;
    overflow: hidden;
    mask-image: linear-gradient(transparent, #000 0.2em, #000 calc(100% - 0.2em), transparent);
  }
  .ghost {
    visibility: hidden;
  }
  .digit {
    position: absolute;
    left: 0.08em;
    right: 0.08em;
    top: 0.22em;
    text-align: center;
  }
  .colon {
    margin: 0 0.02em;
    padding-bottom: 0.09em;
    color: var(--faint);
    font-weight: 500;
  }
  .side {
    display: grid;
    align-self: stretch;
    align-content: space-between;
    justify-items: start;
    margin-left: 0.16em;
    padding: 0.1em 0 0.06em;
  }
  .ampm {
    font-size: 0.2em;
    font-weight: 600;
    letter-spacing: 0.04em;
    color: var(--muted);
  }
  .secs {
    display: flex;
    font-size: 0.3em;
    font-weight: 600;
    letter-spacing: -0.02em;
    color: var(--muted);
  }
  .date {
    margin-top: 12px;
    font-size: 15px;
    font-weight: 500;
    color: var(--muted);
  }
</style>
