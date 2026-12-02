<script>
  // An analog clock face. The second hand sweeps; the others move with it. zone: an IANA time zone (default: here).
  import { tick } from '../../lib/ticker.svelte.js';
  let { zone = null, seconds = true, label = '' } = $props();

  const parts = $derived.by(() => {
    const d = new Date(tick.t);
    if (!zone) return { h: d.getHours(), m: d.getMinutes(), s: d.getSeconds() + d.getMilliseconds() / 1000 };
    const p = new Intl.DateTimeFormat('en-US', { timeZone: zone, hour: 'numeric', minute: 'numeric', second: 'numeric', hourCycle: 'h23' }).formatToParts(d);
    const g = (t) => Number(p.find((x) => x.type === t)?.value ?? 0);
    return { h: g('hour'), m: g('minute'), s: g('second') + d.getMilliseconds() / 1000 };
  });
  const sec = $derived(parts.s * 6);
  const min = $derived(parts.m * 6 + parts.s / 10);
  const hr = $derived((parts.h % 12) * 30 + parts.m / 2);
  const night = $derived(parts.h < 6 || parts.h >= 19);
</script>

<svg class="an" class:night viewBox="0 0 100 100" aria-label={label}>
  <circle class="face" cx="50" cy="50" r="49" />
  {#each Array(60) as _, i (i)}
    {#if i % 5 === 0}
      <line class="tk big" x1="50" y1="4.5" x2="50" y2="11" transform="rotate({i * 6} 50 50)" />
    {:else}
      <line class="tk" x1="50" y1="4.5" x2="50" y2="7.5" transform="rotate({i * 6} 50 50)" />
    {/if}
  {/each}
  {#each [12, 3, 6, 9] as n (n)}
    {@const a = ((n % 12) * 30 * Math.PI) / 180}
    <text class="num" x={50 + Math.sin(a) * 33} y={50 - Math.cos(a) * 33}>{n}</text>
  {/each}
  <line class="hand h" x1="50" y1="54" x2="50" y2="27" transform="rotate({hr} 50 50)" />
  <line class="hand m" x1="50" y1="56" x2="50" y2="13" transform="rotate({min} 50 50)" />
  {#if seconds}
    <g transform="rotate({sec} 50 50)">
      <line class="hand s" x1="50" y1="60" x2="50" y2="9" />
    </g>
  {/if}
  <circle class="pin" cx="50" cy="50" r="2.2" />
</svg>

<style>
  .an {
    display: block;
    width: 100%;
    height: 100%;
    overflow: visible;
  }
  .face {
    fill: color-mix(in srgb, var(--text) 92%, transparent);
  }
  .night .face {
    fill: color-mix(in srgb, var(--text) 10%, #000);
  }
  .tk {
    stroke: color-mix(in srgb, var(--bg) 45%, transparent);
    stroke-width: 0.8;
    stroke-linecap: round;
  }
  .tk.big {
    stroke: var(--bg);
    stroke-width: 1.4;
  }
  .night .tk {
    stroke: color-mix(in srgb, var(--text) 30%, transparent);
  }
  .night .tk.big {
    stroke: var(--text);
  }
  .num {
    fill: var(--bg);
    font: 700 10px var(--font);
    text-anchor: middle;
    dominant-baseline: central;
  }
  .night .num {
    fill: var(--text);
  }
  .hand {
    stroke-linecap: round;
    stroke: var(--bg);
  }
  .night .hand {
    stroke: var(--text);
  }
  .hand.h {
    stroke-width: 3.4;
  }
  .hand.m {
    stroke-width: 2.4;
  }
  .hand.s {
    stroke: #ff5c5c;
    stroke-width: 0.9;
  }
  .pin {
    fill: #ff5c5c;
  }
</style>
