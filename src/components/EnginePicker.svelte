<script>
  import { settings } from '../lib/state.svelte.js';
  import { searchEngines, engineIcon } from '../lib/url.js';

  // A small vertical reel of search engines: hover opens it, the wheel or a click scrolls it.
  const ids = Object.keys(searchEngines);
  const n = ids.length;
  const ROW = 38;
  // The reel holds three copies so it can loop: the position lives in the middle copy and is moved back
  // there, without animation, after a scroll crosses into a neighbouring copy.
  const reel = [...ids, ...ids, ...ids];
  let pos = $state(n + Math.max(0, ids.indexOf(settings.search.engine)));
  let snap = $state(false);
  let open = $state(false);
  let lastWheel = 0;
  let settle;

  $effect(() => {
    const i = ids.indexOf(settings.search.engine);
    if (i !== -1 && ((pos % n) + n) % n !== i) pos = n + i;
  });

  function step(dir) {
    pos += dir;
    settings.search.engine = ids[((pos % n) + n) % n];
    clearTimeout(settle);
    settle = setTimeout(() => {
      if (pos >= n && pos < 2 * n) return;
      snap = true;
      pos = n + (((pos % n) + n) % n);
      requestAnimationFrame(() => requestAnimationFrame(() => (snap = false)));
    }, 440);
  }

  function onWheel(e) {
    e.preventDefault();
    const now = performance.now();
    if (now - lastWheel < 140 || Math.abs(e.deltaY) < 2) return;
    lastWheel = now;
    step(e.deltaY > 0 ? 1 : -1);
  }

  function onKey(e) {
    if (e.key === 'ArrowDown') (e.preventDefault(), step(1));
    else if (e.key === 'ArrowUp') (e.preventDefault(), step(-1));
  }
</script>

<div
  class="picker"
  class:open
  onpointerenter={() => (open = true)}
  onpointerleave={() => (open = false)}
  onwheel={onWheel}
  role="listbox"
  tabindex="0"
  aria-label="Search engine: {searchEngines[settings.search.engine].name}"
  onkeydown={onKey}
  onfocus={() => (open = true)}
  onblur={() => (open = false)}
>
  <div class="window">
    <div class="reel" class:snap style:transform="translateY({-pos * ROW}px)">
      {#each reel as id, i (i)}
        <button
          class="item"
          class:snap
          class:cur={i === pos}
          tabindex="-1"
          role="option"
          aria-selected={i === pos}
          onclick={() => step(i === pos ? 1 : i - pos)}
        >
          <img src={engineIcon(id)} alt={searchEngines[id].name} width="18" height="18" />
        </button>
      {/each}
    </div>
  </div>
</div>

<style>
  .picker {
    position: relative;
    width: 38px;
    height: 38px;
    flex: none;
    outline: none;
  }
  /* The visible window grows from one row to three when open, showing the neighbours above and below. */
  .window {
    position: absolute;
    left: 0;
    top: 50%;
    width: 38px;
    height: 38px;
    translate: 0 -50%;
    border-radius: 12px;
    overflow: hidden;
    z-index: 20;
    transition:
      height 380ms var(--glide),
      background var(--t),
      box-shadow var(--t);
  }
  .open .window {
    height: 114px;
    background: var(--surface);
    box-shadow:
      0 0 0 1px var(--line),
      0 12px 30px -10px rgba(0, 0, 0, 0.55);
    mask-image: linear-gradient(transparent, #000 30%, #000 70%, transparent);
  }
  .reel {
    position: absolute;
    left: 0;
    right: 0;
    top: calc(50% - 19px);
    transition: transform 420ms var(--glide);
  }
  .item {
    width: 38px;
    height: 38px;
    display: grid;
    place-items: center;
    opacity: 0.35;
    transform: scale(0.78);
    transition:
      opacity 300ms var(--ease),
      transform 420ms var(--glide);
  }
  .reel.snap,
  .item.snap {
    transition: none;
  }
  .item.cur {
    opacity: 1;
    transform: none;
  }
  .item img {
    display: block;
    border-radius: 4px;
  }
</style>
