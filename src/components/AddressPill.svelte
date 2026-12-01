<script>
  import { isInternal, pageOf } from '../lib/pages.js';
  import { fly } from 'svelte/transition';
  import { cubicOut } from 'svelte/easing';
  import { activeTab, activate, navigate, newTab, openPin, isBookmarked, toggleBookmark } from '../lib/tabs.svelte.js';
  import { HOME, displayUrl, searchQueryOf, searchEngines, engineIcon } from '../lib/url.js';
  import { settings, ui, toast } from '../lib/state.svelte.js';
  import { tip } from '../lib/tooltip.js';
  import { localResults, remoteSuggestions, primaryAction } from '../lib/suggest.js';
  import Favicon from './ui/Favicon.svelte';
  import { addressMenu } from '../lib/menus.js';
  import { Search, Lock, Globe, AppWindow, Pin, Bookmark, Clock, CornerDownLeft, Star, Link2 } from '@lucide/svelte';

  // The address bar edits in place, with suggestions dropping down under it.
  const tab = $derived(activeTab());
  const site = $derived(tab && !isInternal(tab.url));
  const shroudPage = $derived(tab && isInternal(tab.url) && tab.url !== HOME ? pageOf(tab.url) : null);
  const q0 = $derived(site ? searchQueryOf(tab.url) : null);
  const text = $derived(!site ? '' : q0 ? q0 : settings.fullUrl ? tab.url : displayUrl(tab.url));
  const host = $derived(site ? (text.match(/^(?:https?:\/\/)?[^/]+/)?.[0] ?? '') : '');
  const rest = $derived(site && !q0 ? text.slice(host.length) : '');

  const marked = $derived(site && isBookmarked(tab.url));
  let pop = $state(0);

  let editing = $state(false);
  let q = $state('');
  let remote = $state([]);
  let sel = $state(0);
  let input = $state();

  function begin() {
    if (editing) return;
    q = site ? tab.url : '';
    sel = 0;
    remote = [];
    editing = true;
    queueMicrotask(() => {
      if (document.activeElement !== input) input?.focus();
      input?.select();
    });
  }

  function end() {
    editing = false;
    remote = [];
  }

  let seenFocus = ui.focusAddress;
  $effect(() => {
    if (ui.focusAddress !== seenFocus) {
      seenFocus = ui.focusAddress;
      begin();
    }
  });

  const typed = $derived(editing && q.trim() && !(site && q === tab.url));
  const primary = $derived(typed ? primaryAction(q) : null);
  const rows = $derived.by(() => {
    if (!editing) return [];
    const out = [];
    if (primary) out.push({ kind: primary.isSearch ? 'search' : 'go', url: primary.url, label: primary.isSearch ? q.trim() : displayUrl(primary.url) });
    for (const r of localResults(typed ? q : '')) out.push(r);
    if (typed) for (const s of remote) if (s.toLowerCase() !== q.trim().toLowerCase()) out.push({ kind: 'suggest', label: s });
    return out.slice(0, 9);
  });

  $effect(() => {
    const t = q;
    sel = 0;
    if (!typed) {
      remote = [];
      return;
    }
    const timer = setTimeout(async () => {
      const r = await remoteSuggestions(t);
      if (q === t) remote = r;
    }, 110);
    return () => clearTimeout(timer);
  });

  function go(url, background) {
    if (background || !tab) newTab(url);
    else navigate(tab.id, url);
  }

  function choose(row, e) {
    const bg = e?.altKey || e?.shiftKey;
    end();
    input?.blur();
    if (row.kind === 'tab') return activate(row.id);
    if (row.kind === 'pin') return openPin(row);
    if (row.kind === 'suggest') return go(row.label, bg);
    if (row.kind === 'search') return go(q.trim(), bg);
    go(row.url, bg);
  }

  function onKey(e) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      sel = (sel + 1) % Math.max(rows.length, 1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      sel = (sel - 1 + rows.length) % Math.max(rows.length, 1);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (rows[sel]) choose(rows[sel], e);
      else if (q.trim()) {
        const v = q.trim();
        end();
        go(v, e.altKey || e.shiftKey);
      }
    } else if (e.key === 'Escape') {
      end();
      input?.blur();
    } else if (e.key === 'Tab' && rows[sel]?.kind === 'suggest') {
      e.preventDefault();
      q = rows[sel].label;
    }
  }

  const KIND = { tab: { icon: AppWindow, hint: 'Switch to tab' }, pin: { icon: Pin, hint: 'Pinned' }, bookmark: { icon: Bookmark, hint: 'Bookmark' }, history: { icon: Clock, hint: 'History' } };
</script>

<!-- One field in both states, styled like the start page search: focusing only brightens the frame. -->
<div class="bar" class:editing class:acts={site && !editing} oncontextmenu={(e) => !editing && addressMenu(e)} role="presentation">
  <div class="box">
    <span class="ico">
      {#if shroudPage && !editing}
        <shroudPage.icon size={14} strokeWidth={1.9} />
      {:else if editing || !site}
        {#key settings.search.engine}<img class="eicon" src={engineIcon(settings.search.engine)} alt="" width="16" height="16" />{/key}
      {:else if q0}
        <Search size={14} strokeWidth={2} />
      {:else}
        <Lock size={13} strokeWidth={2.1} />
      {/if}
    </span>
    <input
      bind:this={input}
      bind:value={q}
      class:hidden={!editing}
      onfocus={begin}
      onkeydown={onKey}
      onblur={() => setTimeout(end, 120)}
      placeholder="Search {searchEngines[settings.search.engine].name} or type a URL"
      spellcheck="false"
      autocomplete="off"
    />
    {#if !editing}
      <button class="pretty" onclick={begin} tabindex="-1">
        {#if site}
          {#key tab.url}
            <span class="text in">{#if q0}<span class="host">{q0}</span>{:else}<span class="host">{host}</span><span class="rest">{rest}</span>{/if}</span>
          {/key}
        {:else if shroudPage}
          {#key tab.url}<span class="text in"><span class="host">shroud://</span><span class="rest">{tab.url.slice(9)}</span></span>{/key}
        {:else}
          <span class="text placeholder">Search {searchEngines[settings.search.engine].name} or type a URL</span>
        {/if}
      </button>
      {#if site}
        <span class="actions">
          <button class="act" use:tip={'Copy link'} onclick={() => navigator.clipboard.writeText(tab.url).then(() => toast('Link copied', { icon: 'link' }))}>
            <Link2 size={14} strokeWidth={1.9} />
          </button>
          <button
            class="act star"
            class:on={marked}
            use:tip={marked ? 'Remove bookmark' : { label: 'Bookmark', keys: 'Alt+B' }}
            onclick={() => {
              pop++;
              toggleBookmark(tab);
            }}
          >
            {#key pop}<span class="s"><Star size={14} strokeWidth={1.9} fill={marked ? 'currentColor' : 'none'} /></span>{/key}
          </button>
        </span>
      {/if}
    {/if}
  </div>

  {#if editing && rows.length}
    <ul class="drop" transition:fly={{ y: -6, duration: 220, easing: cubicOut }}>
      {#each rows as row, i (row.kind + (row.id ?? row.url ?? row.label) + i)}
        <li style:--i={i}>
          <button class="row" class:sel={i === sel} onmouseenter={() => (sel = i)} onmousedown={(e) => (e.preventDefault(), choose(row, e))}>
            <span class="ri">
              {#if row.kind === 'search' || row.kind === 'suggest'}<Search size={14} strokeWidth={1.9} />
              {:else if row.kind === 'go'}<Globe size={14} strokeWidth={1.9} />
              {:else}<Favicon url={row.url} size={16} />{/if}
            </span>
            <span class="main">
              {#if row.kind === 'search'}
                <span class="t">{row.label}</span><span class="sub">— {searchEngines[settings.search.engine].name}</span>
              {:else if row.kind === 'go' || row.kind === 'suggest'}
                <span class="t">{row.label}</span>
              {:else}
                <span class="t">{row.title || displayUrl(row.url)}</span><span class="sub">{displayUrl(row.url)}</span>
              {/if}
            </span>
            {#if KIND[row.kind]}
              {@const K = KIND[row.kind]}
              <span class="tag"><K.icon size={12} strokeWidth={2} />{K.hint}</span>
            {/if}
            {#if i === sel}<span class="enter"><CornerDownLeft size={12} /></span>{/if}
          </button>
        </li>
      {/each}
    </ul>
  {/if}
</div>

<style>
  .bar {
    position: relative;
    width: 100%;
    max-width: 680px;
    height: 34px;
    z-index: 30;
  }
  .box {
    position: relative;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    gap: 9px;
    padding: 0 12px 0 10px;
    border-radius: 11px;
    background: var(--surface);
    border: 1px solid var(--line);
    color: var(--faint);
    transition:
      border-color var(--t),
      box-shadow var(--t),
      background var(--t);
  }
  .box:hover {
    border-color: color-mix(in srgb, var(--text) 16%, transparent);
  }
  .editing .box {
    border-color: color-mix(in srgb, var(--text) 26%, transparent);
    box-shadow: 0 0 0 4px color-mix(in srgb, var(--text) 6%, transparent);
  }
  .ico {
    display: grid;
    place-items: center;
    width: 18px;
    flex: none;
  }
  .eicon {
    display: block;
    border-radius: 4px;
    animation: swap 300ms var(--spring) both;
  }
  @keyframes swap {
    from {
      opacity: 0;
      transform: scale(0.6);
    }
  }
  input {
    flex: 1;
    min-width: 0;
    height: 100%;
    background: none;
    border: 0;
    outline: none;
    font-size: 13px;
    color: var(--text);
  }
  input::placeholder {
    color: var(--faint);
  }
  input.hidden {
    opacity: 0;
  }
  /* The formatted address sits over the idle input, in the same place the typed text will be. */
  .pretty {
    position: absolute;
    left: 37px;
    right: 12px;
    top: 0;
    bottom: 0;
    display: flex;
    align-items: center;
    text-align: left;
    cursor: text;
  }
  .acts .pretty {
    right: 66px;
  }
  .actions {
    position: absolute;
    right: 5px;
    top: 0;
    bottom: 0;
    display: flex;
    align-items: center;
    gap: 1px;
    animation: textin 260ms var(--ease) both;
  }
  .act {
    display: grid;
    place-items: center;
    width: 26px;
    height: 24px;
    border-radius: 7px;
    color: var(--faint);
    transition:
      background var(--t-fast),
      color var(--t-fast);
  }
  .act:hover {
    background: var(--hover);
    color: var(--text);
  }
  .act:active {
    background: var(--press);
  }
  .star.on {
    color: var(--accent);
  }
  .s {
    display: grid;
    animation: starpop 420ms var(--spring);
  }
  @keyframes starpop {
    40% {
      transform: scale(1.3) rotate(-12deg);
    }
  }
  .text {
    min-width: 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    font-size: 13px;
  }
  .text.in {
    animation: textin 320ms var(--ease) both;
  }
  @keyframes textin {
    from {
      opacity: 0;
      transform: translateY(3px);
    }
  }
  .host {
    color: var(--text);
  }
  .rest {
    color: var(--faint);
  }
  .drop {
    position: absolute;
    left: 0;
    right: 0;
    top: calc(100% + 6px);
    margin: 0;
    padding: 6px;
    list-style: none;
    border-radius: 14px;
    background: var(--surface);
    border: 1px solid var(--line);
    box-shadow: var(--shadow);
    z-index: 10;
  }
  li {
    animation: rowin 260ms var(--glide) both;
    animation-delay: calc(var(--i) * 16ms);
  }
  @keyframes rowin {
    from {
      opacity: 0;
      transform: translateY(-3px);
    }
  }
  .row {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 11px;
    height: 38px;
    padding: 0 12px;
    border-radius: 9px;
    text-align: left;
    transition: background var(--t-fast);
  }
  .row.sel {
    background: var(--hover);
  }
  .ri {
    width: 18px;
    display: grid;
    place-items: center;
    color: var(--faint);
    flex: none;
  }
  .main {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: baseline;
    gap: 8px;
    font-size: 13px;
  }
  .t {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 70%;
  }
  .sub {
    min-width: 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    color: var(--faint);
    font-size: 12px;
  }
  .tag {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 11px;
    color: var(--faint);
    flex: none;
  }
  .enter {
    display: grid;
    color: var(--muted);
  }
</style>
