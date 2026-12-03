<script>
  // One chat message: author (unless it continues the previous one), text, images, reactions, a reply quote,
  // and actions on hover.
  import { fly, scale } from 'svelte/transition';
  import { markdown } from '../../lib/markdown.js';
  import { emoticons, jumbo, stickerOf, gifOf, stickerUrl, stickerChar } from '../../lib/emoji.svelte.js';
  import { mediaUrl, account } from '../../lib/account.svelte.js';
  import { userOf, react, editMessage, deleteMessage, pinMessage } from '../../lib/chat.svelte.js';
  import { newTab } from '../../lib/tabs.svelte.js';
  import { openOutside, opensOutside } from '../../lib/url.js';
  import { openVideo, thumb, pic, ytimg } from '../../lib/youtube.svelte.js';
  import { go as goShard } from '../../lib/shards.js';
  import { tip } from '../../lib/tooltip.js';
  import Avatar from '../profile/Avatar.svelte';
  import Name from '../profile/Name.svelte';
  import { REACTIONS } from '../../lib/reactions.js';
  import { SmilePlus, Reply, Pencil, Trash2, Pin, CornerUpRight, LogIn, Play } from '@lucide/svelte';

  let { m, grouped = false, canModerate = false, onreply, onuser, highlight = false } = $props();
  // A message copied from Discord whose author has no linked Veil account carries only their Discord name.
  const author = $derived(userOf(m.author) ?? (m.source ? { id: 'ext:' + m.source.name, display: m.source.name, profile: {} } : null));
  const mine = $derived(m.author === account.user?.id);
  const openAuthor = (e) => (m.author || !m.source) && onuser?.(author, e);
  // YouTube links play in the YouTube app: a card with the picture under the message.
  const videos = $derived([...new Set([...(m.body ?? '').matchAll(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:[^ ]*&)?v=|shorts\/))([\w-]{11})/g)].map((x) => x[1]))].slice(0, 3));
  const watch = (id) => (goShard('apps'), openVideo(id));
  const mentioned = $derived(account.user && new RegExp(`@${account.user.username}\\b`, 'i').test(m.body));
  let picking = $state(false);
  let editing = $state(false);
  let draft = $state('');

  const time = (t) => new Date(t).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  const day = (t) => {
    const d = new Date(t);
    const today = new Date();
    const y = new Date(Date.now() - 864e5);
    const label = d.toDateString() === today.toDateString() ? 'Today' : d.toDateString() === y.toDateString() ? 'Yesterday' : d.toLocaleDateString();
    return `${label} at ${time(t)}`;
  };
  // Markdown, then @mentions picked out.
  const stk = $derived(stickerOf(m.body));
  const gif = $derived(stk ? null : gifOf(m.body));
  const big = $derived(!stk && !gif && jumbo(m.body));
  const html = $derived(
    emoticons(markdown(m.body)).replace(/(^|[\s>(])@([a-z0-9_.]{2,32})\b/gi, (all, pre, name) => `${pre}<span class="mention${name.toLowerCase() === account.user?.username ? ' me' : ''}">@${name}</span>`),
  );
  const replyAuthor = $derived(m.reply?.author ? userOf(m.reply.author) : null);

  function startEdit() {
    draft = m.body;
    editing = true;
  }
  async function saveEdit() {
    editing = false;
    if (draft.trim() && draft !== m.body) await editMessage(m.id, draft);
  }
  function clickLink(e) {
    const a = e.target.closest('a[data-link]');
    if (a) {
      e.preventDefault();
      if (opensOutside(a.dataset.link)) openOutside(a.dataset.link);
      else newTab(a.dataset.link);
    }
  }
</script>

{#if m.kind === 'join'}
  <div class="sys" in:fly={{ y: 6, duration: 240 }}>
    <LogIn size={14} />
    <button class="who" onclick={(e) => openAuthor(e)}>{author?.display ?? 'Someone'}</button> joined.
    <span class="t">{day(m.created)}</span>
  </div>
{:else}
  <div class="msg" class:grouped class:mention={mentioned} class:hl={highlight} class:active={picking} data-id={m.id} in:fly={{ y: 8, duration: 260, opacity: 0 }}>
    {#if m.reply}
      <div class="rq">
        <CornerUpRight size={12} class="ri" />
        {#if m.reply.gone}
          <span class="dim">Original message was deleted</span>
        {:else}
          <Avatar user={replyAuthor} size={16} decoration={false} />
          <button class="rn" onclick={(e) => onuser?.(replyAuthor, e)}>{replyAuthor?.display ?? 'Someone'}</button>
          <span class="rb">{m.reply.body || (m.reply.files ? 'Image' : '')}</span>
        {/if}
      </div>
    {/if}
    <div class="row">
      <div class="gut">
        {#if grouped && !m.reply}
          <span class="ht">{time(m.created)}</span>
        {:else}
          <button class="avb" onclick={(e) => openAuthor(e)}><Avatar user={author} size={38} /></button>
        {/if}
      </div>
      <div class="content">
        {#if !grouped || m.reply}
          <div class="head">
            <button class="nb" onclick={(e) => openAuthor(e)}><Name user={author} size={14} /></button>
            {#if m.source}<span class="src" use:tip={`Posted in ${m.source.from}`}>{m.source.from}</span>{/if}
            <span class="t">{day(m.created)}</span>
            {#if m.pinned}<span class="pin" use:tip={'Pinned'}><Pin size={11} /></span>{/if}
          </div>
        {/if}
        {#if editing}
          <textarea
            class="edit"
            bind:value={draft}
            rows="2"
            onkeydown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) (e.preventDefault(), saveEdit());
              if (e.key === 'Escape') editing = false;
            }}
          ></textarea>
          <span class="eh">Enter to save · Esc to cancel</span>
        {:else if m.body}
          <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
          {#if stk}
            <img class="stk" use:ytimg src={stickerUrl(stk)} alt={stickerChar(stk)} />
          {:else if gif}
            <img class="gif" use:ytimg src={pic(gif)} alt="GIF" />
          {:else}
            <div class="body md" class:big onclick={clickLink}>{@html html}{#if m.edited}<span class="ed" use:tip={day(m.edited)}>(edited)</span>{/if}</div>
          {/if}
        {/if}
        {#each videos as id (id)}
          <button class="ytc" onclick={() => watch(id)}>
            <img src={thumb(id)} alt="" loading="lazy" />
            <span class="ytp"><Play size={20} fill="currentColor" /></span>
            <span class="ytl">Watch in YouTube</span>
          </button>
        {/each}
        {#if m.files?.length}
          <div class="files">
            {#each m.files as f (f.id)}
              {#if f.type?.startsWith('video/')}
                <!-- svelte-ignore a11y_media_has_caption -->
                <video class="img" src={mediaUrl(f.id)} controls preload="metadata"></video>
              {:else}
                <a href={mediaUrl(f.id)} target="_blank" rel="noreferrer" class="img"><img src={mediaUrl(f.id)} alt="" loading="lazy" /></a>
              {/if}
            {/each}
          </div>
        {/if}
        {#if Object.keys(m.reactions ?? {}).length}
          <div class="reacts">
            {#each Object.entries(m.reactions) as [e, who] (e)}
              {@const R = REACTIONS[e]}
              <button class="re" class:mine={who.includes(account.user?.id)} onclick={() => react(m, e)} use:tip={`${R?.label ?? e} · ${who.map((u) => userOf(u)?.display ?? 'someone').join(', ')}`} in:scale={{ start: 0.6, duration: 220 }}>
                {#if R}<R.icon size={14} strokeWidth={1.9} />{:else}<span>{e}</span>{/if}<b>{who.length}</b>
              </button>
            {/each}
          </div>
        {/if}
      </div>
    </div>

    {#if !editing}
      <div class="tools" class:open={picking}>
        {#if picking}
          <span class="rx">
            {#each Object.entries(REACTIONS) as [k, R], i (k)}
              <button style:--i={i} use:tip={R.label} onclick={() => ((picking = false), react(m, k))}><R.icon size={15} strokeWidth={1.8} /></button>
            {/each}
          </span>
          <span class="sep"></span>
        {/if}
        <button use:tip={'React'} class:on={picking} onclick={(e) => (e.stopPropagation(), (picking = !picking))}><SmilePlus size={16} /></button>
        <button use:tip={'Reply'} onclick={() => onreply?.(m)}><Reply size={16} /></button>
        {#if mine}<button use:tip={'Edit'} onclick={startEdit}><Pencil size={15} /></button>{/if}
        {#if canModerate}<button use:tip={m.pinned ? 'Unpin' : 'Pin'} onclick={() => pinMessage(m.id, !m.pinned)}><Pin size={15} /></button>{/if}
        {#if mine || canModerate}<button class="bad" use:tip={'Delete'} onclick={() => deleteMessage(m.id)}><Trash2 size={15} /></button>{/if}
      </div>
    {/if}
  </div>
{/if}

<svelte:window onpointerdown={(e) => picking && !e.target.closest?.('.tools') && (picking = false)} />

<style>

  .body :global(img.emo) {
    width: 22px;
    height: 22px;
    margin: -3px 1px;
    vertical-align: middle;
    object-fit: contain;
  }
  .body.big {
    font-size: 40px;
    line-height: 1.2;
  }
  .body.big :global(img.emo) {
    width: 48px;
    height: 48px;
    margin: 2px;
  }
  .stk {
    display: block;
    width: 140px;
    height: 140px;
    margin: 4px 0;
  }
  .gif {
    display: block;
    max-width: min(320px, 100%);
    max-height: 260px;
    margin: 4px 0;
    border-radius: 12px;
  }
  .msg {
    position: relative;
    padding: 2px 18px 2px 14px;
    margin-top: 14px;
    border-left: 2px solid transparent;
    transition: background var(--t-fast);
  }
  .msg.grouped {
    margin-top: 0;
  }
  .msg:hover,
  .msg.active {
    background: color-mix(in srgb, var(--text) 3.5%, transparent);
  }
  .msg.mention {
    background: color-mix(in srgb, var(--text) 5%, transparent);
    border-left-color: var(--text);
  }
  .msg.hl {
    animation: hl 1.6s var(--ease);
  }
  @keyframes hl {
    0%,
    40% {
      background: color-mix(in srgb, var(--text) 9%, transparent);
    }
  }
  .row {
    display: flex;
    gap: 14px;
  }
  .gut {
    width: 40px;
    flex: none;
    display: flex;
    justify-content: center;
  }
  .avb {
    height: 40px;
    border-radius: 50%;
    transition: transform var(--t) var(--spring);
  }
  .avb:active {
    transform: scale(0.94);
  }
  .ht {
    font-size: 10.5px;
    color: var(--faint);
    opacity: 0;
    padding-top: 3px;
    font-variant-numeric: tabular-nums;
  }
  .msg:hover .ht {
    opacity: 1;
  }
  .content {
    flex: 1;
    min-width: 0;
  }
  .head {
    display: flex;
    align-items: baseline;
    gap: 8px;
  }
  .nb {
    min-width: 0;
    max-width: 60%;
    display: flex;
  }
  .nb:hover :global(.nm) {
    text-decoration: underline;
  }
  .t {
    font-size: 11.5px;
    color: var(--faint);
  }
  .src {
    align-self: center;
    padding: 1px 6px;
    border-radius: 5px;
    background: var(--hover);
    color: var(--muted);
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.02em;
  }
  .pin {
    color: var(--faint);
    display: inline-grid;
  }
  .body {
    line-height: 1.45;
    word-break: break-word;
    font-size: 14px;
  }
  .body :global(p) {
    margin: 0;
  }
  .body :global(p + p),
  .body :global(ul),
  .body :global(ol),
  .body :global(pre),
  .body :global(blockquote) {
    margin: 4px 0 0;
  }
  .body :global(ul),
  .body :global(ol) {
    padding-left: 20px;
  }
  .body :global(a) {
    color: var(--text);
    text-decoration: underline;
    text-decoration-color: var(--faint);
    text-underline-offset: 2px;
  }
  .body :global(a:hover) {
    text-decoration-color: var(--text);
  }
  .body :global(code) {
    font-family: var(--mono);
    font-size: 12.5px;
    padding: 1px 5px;
    border-radius: 5px;
    background: var(--surface2);
  }
  .body :global(pre) {
    padding: 9px 11px;
    border-radius: 9px;
    background: var(--surface2);
    overflow-x: auto;
  }
  .body :global(pre code) {
    background: none;
    padding: 0;
  }
  .body :global(blockquote) {
    padding-left: 10px;
    border-left: 3px solid var(--line);
    color: var(--muted);
  }
  .body :global(.mention) {
    padding: 0 3px;
    border-radius: 4px;
    background: color-mix(in srgb, var(--text) 12%, transparent);
    color: var(--text);
    font-weight: 550;
  }
  .ed {
    margin-left: 5px;
    font-size: 11px;
    color: var(--faint);
  }
  .edit {
    width: 100%;
    margin-top: 2px;
    padding: 8px 10px;
    border-radius: 10px;
    background: var(--surface2);
    border: 1px solid var(--line);
    outline: none;
    resize: none;
    font-size: 14px;
  }
  .eh {
    font-size: 11px;
    color: var(--faint);
  }
  .files {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-top: 6px;
  }
  .img img {
    display: block;
    max-width: min(380px, 100%);
    max-height: 300px;
    border-radius: 10px;
    border: 1px solid var(--line);
    object-fit: cover;
    transition: transform var(--t) var(--spring);
  }
  .img:hover img {
    transform: scale(1.01);
  }
  video.img {
    display: block;
    max-width: min(380px, 100%);
    max-height: 300px;
    border-radius: 10px;
    border: 1px solid var(--line);
    background: #000;
  }
  .reacts {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    margin-top: 5px;
  }
  .re {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    height: 26px;
    padding: 0 8px;
    border-radius: 8px;
    background: var(--surface2);
    border: 1px solid var(--line);
    font-size: 13px;
    transition:
      transform var(--t) var(--spring),
      border-color var(--t-fast),
      background var(--t-fast);
  }
  .re:hover {
    transform: translateY(-1px);
  }
  .re:active {
    transform: scale(0.92);
  }
  .re b {
    font-size: 12px;
    font-weight: 600;
    color: var(--muted);
  }
  .re.mine {
    background: color-mix(in srgb, var(--text) 12%, var(--surface2));
    border-color: color-mix(in srgb, var(--text) 40%, transparent);
  }
  .re.mine b {
    color: var(--text);
  }
  .rq {
    display: flex;
    align-items: center;
    gap: 6px;
    margin: 0 0 2px 22px;
    font-size: 12.5px;
    color: var(--muted);
    min-width: 0;
  }
  .rq :global(.ri) {
    color: var(--faint);
    flex: none;
  }
  .rn {
    font-weight: 600;
    color: var(--text);
    flex: none;
  }
  .rb {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .dim {
    font-style: italic;
  }
  .tools {
    position: absolute;
    top: -14px;
    right: 16px;
    display: flex;
    gap: 1px;
    padding: 2px;
    border-radius: 10px;
    background: var(--surface);
    border: 1px solid var(--line);
    box-shadow: 0 6px 16px -6px rgba(0, 0, 0, 0.5);
    opacity: 0;
    transform: translateY(4px) scale(0.96);
    pointer-events: none;
    transition:
      opacity var(--t-fast),
      transform var(--t) var(--spring);
  }
  .msg:hover .tools,
  .msg.active .tools {
    opacity: 1;
    transform: none;
    pointer-events: auto;
  }
  .tools button {
    display: grid;
    place-items: center;
    width: 30px;
    height: 28px;
    border-radius: 8px;
    color: var(--muted);
  }
  .tools button:hover {
    background: var(--hover);
    color: var(--text);
  }
  .tools .bad:hover {
    color: #ff8f8f;
  }
  .tools button.on {
    background: var(--hover);
    color: var(--text);
  }
  .rx {
    display: flex;
    gap: 1px;
  }
  .rx button {
    animation: pop 260ms var(--spring) both;
    animation-delay: calc(var(--i) * 18ms);
  }
  @keyframes pop {
    from {
      opacity: 0;
      transform: scale(0.6);
    }
  }
  .sep {
    width: 1px;
    margin: 5px 3px;
    background: var(--line);
  }
  .sys {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 14px;
    padding: 2px 18px 2px 26px;
    color: var(--muted);
    font-size: 13px;
  }
  .sys :global(svg) {
    color: var(--faint);
  }
  .who {
    font-weight: 600;
    color: var(--text);
  }
  .ytc {
    position: relative;
    display: block;
    width: min(360px, 100%);
    aspect-ratio: 16 / 9;
    margin-top: 6px;
    border-radius: 14px;
    overflow: hidden;
    background: color-mix(in srgb, var(--text) 6%, transparent);
  }
  .ytc img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 400ms var(--ease);
  }
  .ytc:hover img {
    transform: scale(1.04);
  }
  .ytp {
    position: absolute;
    left: 50%;
    top: 50%;
    translate: -50% -50%;
    display: grid;
    place-items: center;
    width: 54px;
    height: 54px;
    border-radius: 50%;
    background: rgba(0, 0, 0, 0.6);
    backdrop-filter: blur(8px);
    color: #fff;
    transition: transform 240ms var(--spring);
  }
  .ytc:hover .ytp {
    transform: scale(1.08);
  }
  .ytl {
    position: absolute;
    left: 10px;
    bottom: 10px;
    padding: 3px 9px;
    border-radius: 8px;
    background: rgba(0, 0, 0, 0.7);
    color: #fff;
    font-size: 12px;
    font-weight: 600;
  }
</style>
