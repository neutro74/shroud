<script>
  import { tip } from '../lib/tooltip.js';
  import { fly, scale } from 'svelte/transition';
  import { flip } from 'svelte/animate';
  import { cubicOut } from 'svelte/easing';
  import { settings, library, uid, toast, ui } from '../lib/state.svelte.js';
  import { activeTab, navigate, openPin } from '../lib/tabs.svelte.js';
  import { searchEngines, resolveInput, hostOf } from '../lib/url.js';
  import { remoteSuggestions } from '../lib/suggest.js';
  import { Search, Plus, X, ArrowRight } from '@lucide/svelte';
  import Favicon from './ui/Favicon.svelte';
  import Clock from './Clock.svelte';
  import EditDialog from './ui/EditDialog.svelte';
  import { homeMenu, shortcutMenu } from '../lib/menus.js';
  import EnginePicker from './EnginePicker.svelte';

  let q = $state('');
  let focused = $state(false);
  let suggestions = $state([]);
  let sel = $state(-1);
  let input;

  // Asked for a new tab while this blank one is open.
  let seenFocus = ui.focusHome;
  $effect(() => {
    if (ui.focusHome !== seenFocus) {
      seenFocus = ui.focusHome;
      input?.focus();
    }
  });

  // "/" jumps into the search box from anywhere on the page.
  function onWindowKey(e) {
    if (e.key !== '/' || e.ctrlKey || e.altKey || e.metaKey) return;
    const t = document.activeElement;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
    e.preventDefault();
    input?.focus();
  }

  $effect(() => {
    const text = q;
    if (!text.trim()) {
      suggestions = [];
      return;
    }
    const t = setTimeout(async () => {
      const r = await remoteSuggestions(text);
      if (text === q) suggestions = r;
    }, 120);
    return () => clearTimeout(t);
  });

  function submit(value = q) {
    const tab = activeTab();
    if (!tab || !value.trim()) return;
    navigate(tab.id, value);
    q = '';
    suggestions = [];
  }

  function onKey(e) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      sel = Math.min(sel + 1, suggestions.length - 1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      sel = Math.max(sel - 1, -1);
    } else if (e.key === 'Enter') {
      submit(sel >= 0 ? suggestions[sel] : q);
    } else if (e.key === 'Escape') {
      q = '';
      input.blur();
    }
  }

  const shortcuts = $derived([...library.pins, ...library.bookmarks.filter((b) => !library.pins.some((p) => p.url === b.url))].slice(0, 8));

  let editing = $state(null);
  let adding = $state(false);
  let addUrl = $state('');
  let addTitle = $state('');
  function addShortcut(e) {
    e.preventDefault();
    const url = resolveInput(addUrl);
    if (!url) return;
    library.pins.push({ id: uid(), url, title: addTitle.trim() || hostOf(url) });
    adding = false;
    addUrl = addTitle = '';
    toast('Shortcut added', { icon: 'pin' });
  }

  function open(item) {
    if (library.pins.includes(item)) openPin(item);
    else navigate(activeTab().id, item.url);
  }

  const engine = $derived(searchEngines[settings.search.engine]);
  const enter = (i) => ({ y: 12, duration: 600, delay: 40 + i * 70, easing: cubicOut });
</script>

<svelte:window onkeydown={onWindowKey} />

<div class="home" oncontextmenu={(e) => (e.target === e.currentTarget || e.target.classList?.contains('center')) && homeMenu(e)} role="presentation">
  <div class="center">
    {#if settings.home.clock}
      <div in:fly|global={enter(0)}><Clock /></div>
    {/if}

    <div class="search" class:focused class:open={focused && suggestions.length} in:fly|global={enter(1)}>
      <EnginePicker />
      <input
        bind:this={input}
        bind:value={q}
        onfocus={() => (focused = true)}
        onblur={() => setTimeout(() => (focused = false), 120)}
        onkeydown={onKey}
        oninput={() => (sel = -1)}
        placeholder="Search {engine.name} or type a URL"
        spellcheck="false"
        autocomplete="off"
      />
      {#if q.trim()}
        <button class="go" onclick={() => submit()} transition:scale={{ start: 0.5, duration: 220, easing: cubicOut }} aria-label="Go"><ArrowRight size={16} strokeWidth={2} /></button>
      {/if}
      {#if focused && suggestions.length}
        <ul class="sugg" transition:fly={{ y: -4, duration: 160 }}>
          {#each suggestions as s, i (s)}
            <li>
              <button class:sel={i === sel} onmousedown={() => submit(s)} onmouseenter={() => (sel = i)}>
                <Search size={13} strokeWidth={2} />
                <span>{s}</span>
              </button>
            </li>
          {/each}
        </ul>
      {/if}
    </div>

    {#if settings.home.shortcuts}
      <div class="shortcuts" in:fly|global={enter(2)}>
        {#each shortcuts as s (s.id)}
          <button class="tile" onclick={() => open(s)} oncontextmenu={(e) => shortcutMenu(e, s, { isPin: library.pins.includes(s), edit: () => (editing = s) })} animate:flip={{ duration: 300 }} use:tip={{ label: s.url, delay: 900 }}>
            <span class="ico"><Favicon url={s.url} size={22} /></span>
            <span class="label">{s.title || hostOf(s.url)}</span>
          </button>
        {/each}
        {#if shortcuts.length < 8}
          <div class="add-wrap">
            <button class="tile add" onclick={() => (adding = !adding)} use:tip={'Add a shortcut'}>
              <span class="ico"><Plus size={18} strokeWidth={1.8} /></span>
              <span class="label">{shortcuts.length ? '' : 'Add shortcut'}</span>
            </button>
            {#if adding}
              <form class="pop" onsubmit={addShortcut} transition:scale={{ start: 0.95, duration: 180 }}>
                <div class="pop-head">
                  <span>New shortcut</span>
                  <button type="button" class="icon-btn" onclick={() => (adding = false)} aria-label="Close"><X size={14} /></button>
                </div>
                <input class="field" placeholder="Name" bind:value={addTitle} />
                <input class="field" placeholder="URL" bind:value={addUrl} required />
                <button class="btn primary" type="submit">Add</button>
              </form>
            {/if}
          </div>
        {/if}
      </div>
    {/if}
  </div>
</div>

{#if editing}
  <EditDialog
    title="Edit shortcut"
    fields={[
      { key: 'title', label: 'Name', value: editing.title || hostOf(editing.url) },
      { key: 'url', label: 'URL', value: editing.url },
    ]}
    onsave={(v) => {
      editing.title = v.title;
      editing.url = resolveInput(v.url) ?? editing.url;
      editing = null;
    }}
    onclose={() => (editing = null)}
  />
{/if}

<style>
  .home {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    overflow: auto;
  }
  .center {
    width: min(600px, 88%);
    display: grid;
    justify-items: center;
    gap: 34px;
    margin-top: -8vh;
  }
  .search {
    position: relative;
    width: 100%;
    height: 54px;
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 0 10px 0 8px;
    border-radius: 18px;
    background: var(--chrome);
    border: 1px solid var(--line);
    box-shadow: 0 10px 40px -16px rgba(0, 0, 0, 0.6);
    transition:
      border-color var(--t),
      box-shadow var(--t),
      transform var(--t-slow) var(--glide),
      border-radius var(--t) var(--ease);
  }
  .search:hover {
    border-color: color-mix(in srgb, var(--text) 16%, transparent);
  }
  .search.focused {
    border-color: color-mix(in srgb, var(--text) 26%, transparent);
    box-shadow:
      0 0 0 4px color-mix(in srgb, var(--text) 6%, transparent),
      0 18px 50px -18px rgba(0, 0, 0, 0.7);
    transform: translateY(-2px);
  }
  .search.open {
    border-radius: 18px 18px 12px 12px;
  }
  .search input {
    flex: 1;
    min-width: 0;
    height: 100%;
    background: none;
    border: 0;
    outline: none;
    font-size: 15.5px;
    color: var(--text);
  }
  .search input::placeholder {
    color: var(--faint);
  }
  .go {
    display: grid;
    place-items: center;
    width: 36px;
    height: 36px;
    border-radius: 12px;
    background: var(--text);
    color: var(--bg);
    transition: transform var(--t) var(--spring);
  }
  .go:active {
    transform: scale(0.92);
  }
  .sugg {
    position: absolute;
    left: -1px;
    right: -1px;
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
  .sugg button {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 12px;
    height: 38px;
    padding: 0 12px;
    border-radius: 9px;
    text-align: left;
    color: var(--text);
  }
  .sugg button :global(svg) {
    color: var(--faint);
  }
  .sugg button.sel {
    background: var(--hover);
  }
  .shortcuts {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    max-width: 400px;
    gap: 10px 14px;
  }
  .tile {
    width: 86px;
    display: grid;
    justify-items: center;
    gap: 8px;
    padding: 6px 2px;
    border-radius: 16px;
    transition: transform var(--t-slow) var(--glide);
  }
  .tile:hover {
    transform: translateY(-3px);
  }
  .tile:active {
    transform: scale(0.95);
  }
  .ico {
    width: 58px;
    height: 58px;
    display: grid;
    place-items: center;
    border-radius: 18px;
    background: var(--chrome);
    border: 1px solid var(--line);
    color: var(--muted);
    transition:
      border-color var(--t),
      background var(--t);
  }
  .tile:hover .ico {
    border-color: color-mix(in srgb, var(--text) 18%, transparent);
  }
  .add .ico {
    background: transparent;
    border-style: dashed;
    color: var(--faint);
  }
  .label {
    max-width: 100%;
    min-height: 15px;
    font-size: 11.5px;
    color: var(--muted);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .add-wrap {
    position: relative;
  }
  .pop {
    position: absolute;
    top: calc(100% + 4px);
    left: 50%;
    translate: -50% 0;
    width: 240px;
    display: grid;
    gap: 8px;
    padding: 12px;
    border-radius: var(--radius);
    background: var(--surface);
    border: 1px solid var(--line);
    box-shadow: var(--shadow);
    z-index: 20;
  }
  .pop-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-weight: 550;
  }
  .pop-head .icon-btn {
    width: 24px;
    height: 24px;
  }
</style>
