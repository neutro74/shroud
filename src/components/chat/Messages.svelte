<script>
  // A channel's (or forum post's, or DM's) messages and the box to write in.
  import { fly, fade, slide } from 'svelte/transition';
  import { tick } from 'svelte';
  import { chat, userOf, loadMessages, send, typing, markRead } from '../../lib/chat.svelte.js';
  import { account, uploadImage, mediaUrl } from '../../lib/account.svelte.js';
  import { toast } from '../../lib/state.svelte.js';
  import Message from './Message.svelte';
  import EmojiPicker from './EmojiPicker.svelte';
  import Avatar from '../profile/Avatar.svelte';
  import { Plus, Smile, SendHorizontal, X, Hash, AtSign, ImageUp } from '@lucide/svelte';

  let { channel, placeholder = 'Message', canModerate = false, readOnly = false, intro = null, onuser } = $props();

  const box = $derived(chat.messages[channel]);
  const items = $derived(box?.items ?? []);
  let scroller = $state();
  let input = $state();
  let text = $state('');
  let reply = $state(null);
  let files = $state([]);
  let picking = $state(false);
  let sending = $state(false);
  let stick = true;
  let flash = $state(null);

  $effect(() => {
    const c = channel;
    reply = null;
    files = [];
    text = localStorage.getItem('shroud:draft:' + c) ?? '';
    stick = true;
    if (!chat.messages[c]?.loaded) loadMessages(c).then(() => scrollDown(true));
    else tick().then(() => scrollDown(true));
    markRead(c);
  });
  $effect(() => {
    localStorage.setItem('shroud:draft:' + channel, text);
  });

  // New messages keep the view at the bottom if it was there.
  $effect(() => {
    items.length;
    if (stick) tick().then(() => scrollDown());
  });

  function scrollDown(instant = false) {
    if (!scroller) return;
    scroller.scrollTo({ top: scroller.scrollHeight, behavior: instant ? 'instant' : 'smooth' });
  }

  async function onScroll() {
    const s = scroller;
    stick = s.scrollHeight - s.scrollTop - s.clientHeight < 60;
    if (stick) markRead(channel);
    if (s.scrollTop < 200 && box?.more && !box.loading) {
      const before = s.scrollHeight;
      await loadMessages(channel, { older: true });
      await tick();
      s.scrollTop += s.scrollHeight - before;
    }
  }

  const grouped = (m, i) => {
    const p = items[i - 1];
    return !!p && p.kind === 'msg' && m.kind === 'msg' && p.author === m.author && m.created - p.created < 5 * 60_000 && !m.reply;
  };
  const newDay = (m, i) => {
    const p = items[i - 1];
    return !p || new Date(p.created).toDateString() !== new Date(m.created).toDateString();
  };

  /* ----- @mentions ----- */
  let mention = $state(null);
  const candidates = $derived.by(() => {
    if (!mention) return [];
    const q = mention.q.toLowerCase();
    return Object.values(chat.users)
      .filter((u) => u.id !== account.user?.id && (u.username.includes(q) || u.display.toLowerCase().includes(q)))
      .slice(0, 6);
  });
  let pick = $state(0);
  function onInput() {
    grow();
    if (text.trim()) typing(channel);
    const upto = text.slice(0, input.selectionStart);
    const m = /(?:^|\s)@([a-z0-9_.]{0,32})$/i.exec(upto);
    mention = m ? { q: m[1], at: upto.length - m[1].length - 1 } : null;
    pick = 0;
  }
  function choose(u) {
    const end = mention.at + 1 + mention.q.length;
    text = text.slice(0, mention.at) + '@' + u.username + ' ' + text.slice(end);
    mention = null;
    tick().then(() => input.focus());
  }

  function grow() {
    if (!input) return;
    input.style.height = 'auto';
    input.style.height = Math.min(input.scrollHeight, 220) + 'px';
  }

  async function submit() {
    if (sending || (!text.trim() && !files.length)) return;
    if (files.some((f) => !f.id)) return toast('Wait for images to finish uploading');
    sending = true;
    const body = text;
    const r = reply;
    const f = files.map((x) => x.id);
    text = '';
    reply = null;
    files = [];
    tick().then(grow);
    try {
      stick = true;
      await send(channel, body, { reply: r?.id, files: f });
    } catch (e) {
      text = body;
      toast(e.message, { icon: 'alert' });
    } finally {
      sending = false;
    }
  }

  function onKey(e) {
    if (mention && candidates.length) {
      if (e.key === 'ArrowDown') return (e.preventDefault(), (pick = (pick + 1) % candidates.length));
      if (e.key === 'ArrowUp') return (e.preventDefault(), (pick = (pick - 1 + candidates.length) % candidates.length));
      if (e.key === 'Enter' || e.key === 'Tab') return (e.preventDefault(), choose(candidates[pick]));
      if (e.key === 'Escape') return (mention = null);
    }
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
    if (e.key === 'Escape' && reply) reply = null;
  }

  async function addFiles(list) {
    for (const file of [...list].filter((f) => f.type.startsWith('image/')).slice(0, 10 - files.length)) {
      const entry = { name: file.name, preview: URL.createObjectURL(file), id: null };
      files.push(entry);
      const i = files.length - 1;
      try {
        const id = await uploadImage(file, { width: 1600, height: 1600, fit: true });
        files[i] = { ...files[i], id };
      } catch (e) {
        toast(e.message, { icon: 'alert' });
        files = files.filter((x) => x !== files[i]);
      }
    }
  }
  function pickFiles() {
    const i = document.createElement('input');
    i.type = 'file';
    i.accept = 'image/*';
    i.multiple = true;
    i.onchange = () => addFiles(i.files);
    i.click();
  }

  const typers = $derived(Object.entries(chat.typing[channel] ?? {}).filter(([u, t]) => t > Date.now() && u !== account.user?.id).map(([u]) => userOf(u)?.display ?? 'Someone'));

  export function jump(id) {
    const el = scroller?.querySelector(`[data-id="${id}"]`);
    if (!el) return;
    el.scrollIntoView({ block: 'center', behavior: 'smooth' });
    flash = id;
    setTimeout(() => (flash = null), 1700);
  }
</script>

<div class="msgs">
  <div class="scroll" bind:this={scroller} onscroll={onScroll}>
    {#if box?.loaded && !box.more}
      <div class="intro" in:fade>
        {#if intro}{@render intro()}{/if}
      </div>
    {/if}
    {#if box?.loading && !box.loaded}
      <div class="skel">
        {#each Array(6) as _, i (i)}
          <div class="sk" style:animation-delay="{i * 80}ms"><i></i><div><b style:width="{90 + ((i * 37) % 80)}px"></b><span style:width="{40 + ((i * 53) % 50)}%"></span></div></div>
        {/each}
      </div>
    {/if}
    {#each items as m, i (m.id)}
      {#if newDay(m, i)}
        <div class="day"><span>{new Date(m.created).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</span></div>
      {/if}
      <Message {m} grouped={grouped(m, i) && !newDay(m, i)} {canModerate} highlight={flash === m.id} onreply={(x) => ((reply = x), input?.focus())} {onuser} />
    {/each}
    <div class="end"></div>
  </div>

  <div class="typing">
    {#if typers.length}
      <span class="dots" transition:fade={{ duration: 150 }}><i></i><i></i><i></i></span>
      <span transition:fade={{ duration: 150 }}><b>{typers.slice(0, 3).join(', ')}</b> {typers.length === 1 ? 'is' : 'are'} typing…</span>
    {/if}
  </div>

  {#if readOnly}
    <div class="ro">Only moderators can post in this channel.</div>
  {:else}
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div
      class="composer"
      ondragover={(e) => e.preventDefault()}
      ondrop={(e) => {
        e.preventDefault();
        addFiles(e.dataTransfer.files);
      }}
    >
      {#if reply}
        <div class="rbar" transition:slide={{ duration: 180 }}>
          <span>Replying to <b>{userOf(reply.author)?.display}</b></span>
          <button onclick={() => (reply = null)} aria-label="Cancel reply"><X size={14} /></button>
        </div>
      {/if}
      {#if files.length}
        <div class="thumbs" transition:slide={{ duration: 180 }}>
          {#each files as f, i (f.preview)}
            <div class="th" in:fly={{ y: 6, duration: 200 }}>
              <img src={f.preview} alt="" />
              {#if !f.id}<span class="up"></span>{/if}
              <button onclick={() => (files = files.filter((_, j) => j !== i))} aria-label="Remove"><X size={12} /></button>
            </div>
          {/each}
        </div>
      {/if}
      <div class="inrow">
        <button class="ib" onclick={pickFiles} aria-label="Add image"><Plus size={18} /></button>
        <textarea
          bind:this={input}
          bind:value={text}
          rows="1"
          {placeholder}
          oninput={onInput}
          onkeydown={onKey}
          onpaste={(e) => e.clipboardData?.files?.length && (e.preventDefault(), addFiles(e.clipboardData.files))}
        ></textarea>
        <div class="emo">
          <button class="ib" onclick={(e) => (e.stopPropagation(), (picking = !picking))} aria-label="Emoji"><Smile size={18} /></button>
          {#if picking}
            <div class="ep">
              <EmojiPicker
                onpick={(e) => {
                  text += e;
                  picking = false;
                  input.focus();
                }}
                onclose={() => (picking = false)}
              />
            </div>
          {/if}
        </div>
        <button class="sendb" class:on={text.trim() || files.length} onclick={submit} aria-label="Send"><SendHorizontal size={17} /></button>
      </div>
      {#if mention && candidates.length}
        <div class="mentions" transition:fly={{ y: 6, duration: 160 }}>
          {#each candidates as u, i (u.id)}
            <button class:on={i === pick} onpointerdown={(e) => (e.preventDefault(), choose(u))}>
              <Avatar user={u} size={22} decoration={false} />
              <span>{u.display}</span>
              <em>@{u.username}</em>
            </button>
          {/each}
        </div>
      {/if}
    </div>
  {/if}
</div>

<svelte:window onpointerdown={() => picking && (picking = false)} />

<style>
  .msgs {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
  }
  .scroll {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    overflow-x: hidden;
    padding-top: 16px;
  }
  .end {
    height: 10px;
  }
  .intro {
    padding: 20px 18px 6px;
  }
  .day {
    display: flex;
    align-items: center;
    gap: 10px;
    margin: 20px 18px 4px;
    font-size: 11.5px;
    font-weight: 600;
    color: var(--faint);
  }
  .day::before,
  .day::after {
    content: '';
    flex: 1;
    height: 1px;
    background: var(--line);
  }
  .skel {
    padding: 10px 18px;
  }
  .sk {
    display: flex;
    gap: 14px;
    margin-bottom: 20px;
    animation: pulse 1.3s ease-in-out infinite;
  }
  .sk i {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    background: var(--surface2);
    flex: none;
  }
  .sk div {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding-top: 4px;
  }
  .sk b,
  .sk span {
    display: block;
    height: 10px;
    border-radius: 5px;
    background: var(--surface2);
  }
  @keyframes pulse {
    50% {
      opacity: 0.5;
    }
  }
  .typing {
    height: 22px;
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 0 20px;
    font-size: 12px;
    color: var(--muted);
  }
  .typing b {
    color: var(--text);
    font-weight: 600;
  }
  .dots {
    display: inline-flex;
    gap: 3px;
  }
  .dots i {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: var(--muted);
    animation: bob 1.1s ease-in-out infinite;
  }
  .dots i:nth-child(2) {
    animation-delay: 0.15s;
  }
  .dots i:nth-child(3) {
    animation-delay: 0.3s;
  }
  @keyframes bob {
    0%,
    60%,
    100% {
      transform: none;
      opacity: 0.5;
    }
    30% {
      transform: translateY(-3px);
      opacity: 1;
    }
  }
  .ro {
    margin: 0 16px 16px;
    padding: 14px;
    border-radius: 12px;
    background: var(--surface);
    color: var(--muted);
    text-align: center;
  }
  .composer {
    position: relative;
    margin: 0 16px 16px;
    border-radius: 14px;
    background: var(--surface);
    border: 1px solid var(--line);
    transition:
      border-color var(--t-fast),
      box-shadow var(--t-fast);
  }
  .composer:focus-within {
    border-color: color-mix(in srgb, var(--text) 18%, transparent);
    box-shadow: 0 0 0 4px color-mix(in srgb, var(--text) 4%, transparent);
  }
  .rbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 7px 10px 7px 14px;
    border-bottom: 1px solid var(--line);
    font-size: 12.5px;
    color: var(--muted);
  }
  .rbar b {
    color: var(--text);
  }
  .rbar button {
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    border-radius: 6px;
  }
  .rbar button:hover {
    background: var(--hover);
  }
  .thumbs {
    display: flex;
    gap: 8px;
    padding: 10px 12px 0;
    flex-wrap: wrap;
  }
  .th {
    position: relative;
    width: 74px;
    height: 74px;
    border-radius: 10px;
    overflow: hidden;
    border: 1px solid var(--line);
  }
  .th img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .th .up {
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.45);
  }
  .th .up::after {
    content: '';
    position: absolute;
    left: 50%;
    top: 50%;
    width: 18px;
    height: 18px;
    margin: -9px;
    border-radius: 50%;
    border: 2px solid rgba(255, 255, 255, 0.3);
    border-top-color: #fff;
    animation: spin 700ms linear infinite;
  }
  @keyframes spin {
    to {
      transform: rotate(1turn);
    }
  }
  .th button {
    position: absolute;
    top: 4px;
    right: 4px;
    display: grid;
    place-items: center;
    width: 20px;
    height: 20px;
    border-radius: 6px;
    background: rgba(0, 0, 0, 0.6);
    color: #fff;
  }
  .inrow {
    display: flex;
    align-items: flex-end;
    gap: 4px;
    padding: 6px;
  }
  textarea {
    flex: 1;
    min-height: 34px;
    max-height: 220px;
    padding: 7px 4px;
    background: none;
    border: 0;
    outline: none;
    resize: none;
    font-size: 14px;
    line-height: 1.45;
  }
  .ib {
    display: grid;
    place-items: center;
    width: 34px;
    height: 34px;
    flex: none;
    border-radius: 10px;
    color: var(--muted);
    transition:
      background var(--t-fast),
      color var(--t-fast),
      transform var(--t) var(--spring);
  }
  .ib:hover {
    background: var(--hover);
    color: var(--text);
  }
  .ib:active {
    transform: scale(0.9);
  }
  .emo {
    position: relative;
  }
  .ep {
    position: absolute;
    right: 0;
    bottom: 44px;
    z-index: 30;
  }
  .sendb {
    display: grid;
    place-items: center;
    width: 34px;
    height: 34px;
    flex: none;
    border-radius: 10px;
    background: var(--surface2);
    color: var(--faint);
    transition:
      background var(--t),
      color var(--t),
      transform var(--t) var(--spring);
  }
  .sendb.on {
    background: var(--text);
    color: var(--bg);
  }
  .sendb.on:active {
    transform: scale(0.9);
  }
  .mentions {
    position: absolute;
    left: 8px;
    right: 8px;
    bottom: calc(100% + 6px);
    padding: 5px;
    border-radius: 12px;
    background: var(--surface);
    border: 1px solid var(--line);
    box-shadow: 0 12px 30px -10px rgba(0, 0, 0, 0.5);
  }
  .mentions button {
    display: flex;
    align-items: center;
    gap: 9px;
    width: 100%;
    height: 34px;
    padding: 0 8px;
    border-radius: 8px;
    text-align: left;
  }
  .mentions button.on {
    background: var(--hover);
  }
  .mentions em {
    font-style: normal;
    color: var(--faint);
    font-size: 12px;
  }
</style>
