<script>
  // shroud://apps: everything Shroud has besides browsing.
  import { fly } from 'svelte/transition';
  import { cubicOut } from 'svelte/easing';
  import { openPage } from '../../lib/tabs.svelte.js';
  import { PAGES } from '../../lib/pages.js';
  import { account, isAdmin } from '../../lib/account.svelte.js';
  import { chat } from '../../lib/chat.svelte.js';
  import { Search } from '@lucide/svelte';

  const APPS = [
    ['ai', 'Your assistant, with saved chats and memory', ['#8b7bff', '#c08bff']],
    ['chat', 'Channels, forums, messages and voice', ['#4f8bff', '#6bd0ff']],
    ['games', 'Play something', ['#ff7a59', '#ffb347']],
    ['youtube', 'Watch, save and download videos', ['#ff4d5e', '#ff8a7a']],
    ['calculator', 'Scientific calculator and converter', ['#2fb36a', '#7ee0a8']],
    ['weather', 'Forecasts anywhere', ['#3aa0ff', '#8fd3ff']],
    ['code', 'Write and run JavaScript and Python', ['#f0b232', '#ffd97a']],
    ['html', 'Build web pages with a live preview', ['#ff6bb5', '#ffa6d6']],
    ['account', 'Your profile, connections and sync', ['#7a7f99', '#b6b9cc']],
    ['admin', 'Access tokens, people and the server', ['#5d6178', '#9da1b8'], true],
  ];
  let q = $state('');
  const features = $derived(account.features ?? {});
  const FEATURE = { ai: 'assistant', chat: 'chat', games: 'games', youtube: 'youtube' };
  const shown = $derived(
    APPS.filter(([id, , , admin]) => (!admin || isAdmin()) && features[FEATURE[id]] !== false).filter(([id, desc]) => !q || (PAGES[id].title + ' ' + desc).toLowerCase().includes(q.toLowerCase())),
  );
  const badge = (id) => (id === 'chat' ? Object.entries(chat.unread).filter(([cid, u]) => u.mention || cid.startsWith('d_')).length : 0);
  const hello = $derived.by(() => {
    const h = new Date().getHours();
    return h < 5 ? 'Up late' : h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
  });
</script>

<div class="apps">
  <div class="inner">
    <header in:fly={{ y: 10, duration: 360, easing: cubicOut }}>
      <div>
        <p class="hi">{hello}, {account.user?.display}</p>
        <h1>Apps</h1>
      </div>
      <label class="srch"><Search size={16} /><input bind:value={q} placeholder="Find an app" /></label>
    </header>
    <div class="grid">
      {#each shown as [id, desc, colors], i (id)}
        {@const P = PAGES[id]}
        <button class="tile" style:--a={colors[0]} style:--b={colors[1]} style:--i={i} onclick={() => openPage(`shroud://${id}`)}>
          <span class="glow"></span>
          <span class="ic"><P.icon size={26} strokeWidth={1.7} /></span>
          <span class="tx">
            <b>{P.title}</b>
            <em>{desc}</em>
          </span>
          {#if badge(id)}<span class="badge">{badge(id)}</span>{/if}
        </button>
      {/each}
    </div>
  </div>
</div>

<style>
  .apps {
    position: absolute;
    inset: 0;
    overflow-y: auto;
    background: var(--bg);
  }
  .inner {
    max-width: 980px;
    margin: 0 auto;
    padding: 48px 32px 60px;
  }
  header {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 20px;
    margin-bottom: 28px;
  }
  .hi {
    margin: 0 0 2px;
    color: var(--muted);
  }
  h1 {
    margin: 0;
    font-size: 30px;
    font-weight: 750;
    letter-spacing: -0.02em;
  }
  .srch {
    display: flex;
    align-items: center;
    gap: 9px;
    width: 260px;
    height: 40px;
    padding: 0 13px;
    border-radius: 12px;
    background: var(--surface);
    border: 1px solid var(--line);
    color: var(--faint);
  }
  .srch:focus-within {
    border-color: color-mix(in srgb, var(--text) 22%, transparent);
  }
  .srch input {
    flex: 1;
    min-width: 0;
    background: none;
    border: 0;
    outline: none;
    color: var(--text);
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 12px;
  }
  .tile {
    position: relative;
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 18px;
    border-radius: 18px;
    background: var(--surface);
    border: 1px solid var(--line);
    text-align: left;
    overflow: hidden;
    isolation: isolate;
    animation: rise 520ms var(--ease) both;
    animation-delay: calc(var(--i) * 40ms);
    transition:
      transform 320ms var(--spring),
      border-color var(--t),
      box-shadow var(--t);
  }
  @keyframes rise {
    from {
      opacity: 0;
      transform: translateY(14px) scale(0.98);
    }
  }
  .tile:hover {
    transform: translateY(-3px);
    border-color: color-mix(in srgb, var(--a) 40%, var(--line));
    box-shadow: 0 18px 40px -20px color-mix(in srgb, var(--a) 70%, transparent);
  }
  .tile:active {
    transform: scale(0.98);
  }
  .glow {
    position: absolute;
    inset: -40% 40% 40% -30%;
    z-index: -1;
    background: radial-gradient(closest-side, color-mix(in srgb, var(--a) 22%, transparent), transparent);
    opacity: 0;
    transition: opacity 400ms var(--ease);
  }
  .tile:hover .glow {
    opacity: 1;
  }
  .ic {
    display: grid;
    place-items: center;
    width: 54px;
    height: 54px;
    flex: none;
    border-radius: 16px;
    background: linear-gradient(140deg, var(--a), var(--b));
    color: #fff;
    box-shadow:
      0 8px 20px -8px color-mix(in srgb, var(--a) 80%, transparent),
      inset 0 1px 0 rgba(255, 255, 255, 0.25);
    transition: transform 380ms var(--spring);
  }
  .tile:hover .ic {
    transform: rotate(-6deg) scale(1.06);
  }
  .tx {
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .tx b {
    font-size: 15px;
    font-weight: 650;
  }
  .tx em {
    font-style: normal;
    color: var(--muted);
    font-size: 12.5px;
  }
  .badge {
    position: absolute;
    top: 12px;
    right: 12px;
    min-width: 20px;
    height: 20px;
    padding: 0 6px;
    display: grid;
    place-items: center;
    border-radius: 99px;
    background: #f0475a;
    color: #fff;
    font-size: 11px;
    font-weight: 700;
  }
</style>
