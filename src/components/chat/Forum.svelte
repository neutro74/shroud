<script>
  // A forum channel: posts as cards, newest activity first; opening one shows its thread.
  import { fly, slide, scale } from 'svelte/transition';
  import { flip } from 'svelte/animate';
  import { cubicOut } from 'svelte/easing';
  import { chat, userOf, loadPosts, go } from '../../lib/chat.svelte.js';
  import { api, mediaUrl, account } from '../../lib/account.svelte.js';
  import { toast } from '../../lib/state.svelte.js';
  import Avatar from '../profile/Avatar.svelte';
  import Messages from './Messages.svelte';
  import { MessagesSquare, Plus, ArrowLeft, Search, Trash2 } from '@lucide/svelte';

  let { channel, canModerate = false, onuser } = $props();
  const posts = $derived(chat.posts[channel.id] ?? null);
  const post = $derived(chat.view.post ? posts?.find((p) => p.id === chat.view.post) ?? chat.messages[chat.view.post]?.post : null);
  let q = $state('');
  let composing = $state(false);
  let title = $state('');
  let body = $state('');
  let busy = $state(false);

  $effect(() => {
    loadPosts(channel.id).catch((e) => toast(e.message, { icon: 'alert' }));
  });

  const shown = $derived((posts ?? []).filter((p) => !q || p.title.toLowerCase().includes(q.toLowerCase())));
  const ago = (id) => {
    const s = (Date.now() - id / 1000) / 1000;
    if (s < 60) return 'now';
    if (s < 3600) return `${Math.round(s / 60)}m`;
    if (s < 86400) return `${Math.round(s / 3600)}h`;
    return `${Math.round(s / 86400)}d`;
  };

  async function create() {
    if (!title.trim()) return;
    busy = true;
    try {
      const r = await api('POST', '/chat/posts', { forum: channel.id, title, body });
      title = '';
      body = '';
      composing = false;
      await loadPosts(channel.id);
      go(channel.id, r.post.id);
    } catch (e) {
      toast(e.message, { icon: 'alert' });
    } finally {
      busy = false;
    }
  }
  async function removePost(p) {
    await api('POST', '/chat/posts/delete', { id: p.id });
    go(channel.id);
  }
</script>

{#if chat.view.post}
  <div class="thread" in:fly={{ x: 20, duration: 300, easing: cubicOut }}>
    <div class="th-head">
      <button class="icon-btn" onclick={() => go(channel.id)} aria-label="Back"><ArrowLeft size={17} /></button>
      <h3>{post?.title ?? ''}</h3>
      {#if post && (canModerate || post.author === account.user?.id)}
        <button class="icon-btn" onclick={() => removePost(post)} aria-label="Delete post"><Trash2 size={16} /></button>
      {/if}
    </div>
    {#key chat.view.post}
      <Messages channel={chat.view.post} placeholder="Reply to this post" {canModerate} {onuser} />
    {/key}
  </div>
{:else}
  <div class="forum" in:fade_in>
    <div class="bar">
      <label class="search"><Search size={15} /><input placeholder="Search posts" bind:value={q} /></label>
      <button class="btn primary" onclick={() => (composing = !composing)}><Plus size={15} /> New post</button>
    </div>
    {#if composing}
      <div class="new" transition:slide={{ duration: 240 }}>
        <input class="title" placeholder="Title" maxlength="100" bind:value={title} />
        <textarea placeholder="What's on your mind?" rows="3" bind:value={body}></textarea>
        <div class="acts">
          <button class="btn" onclick={() => (composing = false)}>Cancel</button>
          <button class="btn primary" disabled={!title.trim() || busy} onclick={create}>Post</button>
        </div>
      </div>
    {/if}
    <div class="grid">
      {#if posts === null}
        {#each Array(4) as _, i (i)}<div class="card sk"></div>{/each}
      {:else if !shown.length}
        <div class="empty">
          <MessagesSquare size={28} strokeWidth={1.5} />
          <p>{q ? 'No posts match.' : 'No posts yet. Start the first one.'}</p>
        </div>
      {/if}
      {#each shown as p (p.id)}
        {@const a = userOf(p.author)}
        <button class="card" class:unread={chat.unread[p.id]} onclick={() => go(channel.id, p.id)} animate:flip={{ duration: 260 }} in:scale={{ start: 0.96, duration: 240 }}>
          <div class="ct">
            <h4>{p.title}</h4>
            {#if p.first?.body}<p>{p.first.body}</p>{/if}
            <div class="meta">
              <Avatar user={a} size={18} decoration={false} />
              <span>{a?.display ?? 'Someone'}</span>
              <span class="dot">·</span>
              <MessagesSquare size={12} />
              <span>{Math.max(0, p.count - 1)}</span>
              <span class="dot">·</span>
              <span>{ago(p.last)}</span>
            </div>
          </div>
          {#if p.first?.image}<img src={mediaUrl(p.first.image)} alt="" />{/if}
        </button>
      {/each}
    </div>
  </div>
{/if}

<script module>
  function fade_in(node) {
    return { duration: 220, css: (t) => `opacity:${t}` };
  }
</script>

<style>
  .forum,
  .thread {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
  }
  .forum {
    overflow-y: auto;
    padding: 18px 20px 30px;
  }
  .bar {
    display: flex;
    gap: 10px;
    margin-bottom: 14px;
  }
  .search {
    flex: 1;
    display: flex;
    align-items: center;
    gap: 8px;
    height: 38px;
    padding: 0 12px;
    border-radius: 11px;
    background: var(--surface);
    border: 1px solid var(--line);
    color: var(--faint);
  }
  .search input {
    flex: 1;
    background: none;
    border: 0;
    outline: none;
  }
  .btn.primary {
    height: 38px;
    border-radius: 11px;
  }
  .new {
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 14px;
    margin-bottom: 14px;
    border-radius: 14px;
    background: var(--surface);
    border: 1px solid var(--line);
  }
  .new input,
  .new textarea {
    background: var(--surface2);
    border: 1px solid var(--line);
    border-radius: 10px;
    padding: 9px 11px;
    outline: none;
    resize: vertical;
  }
  .new .title {
    font-size: 15px;
    font-weight: 600;
  }
  .acts {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
  }
  .grid {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .card {
    display: flex;
    gap: 14px;
    padding: 14px 16px;
    border-radius: 14px;
    background: var(--surface);
    border: 1px solid var(--line);
    text-align: left;
    transition:
      transform var(--t) var(--spring),
      background var(--t-fast),
      border-color var(--t-fast);
  }
  .card:hover {
    transform: translateY(-2px);
    background: var(--surface2);
  }
  .card.unread {
    border-color: color-mix(in srgb, var(--text) 25%, transparent);
  }
  .card.unread h4::before {
    content: '';
    display: inline-block;
    width: 7px;
    height: 7px;
    margin: 0 7px 2px 0;
    border-radius: 50%;
    background: var(--text);
  }
  .card.sk {
    height: 92px;
    animation: pulse 1.3s ease-in-out infinite;
  }
  @keyframes pulse {
    50% {
      opacity: 0.5;
    }
  }
  .ct {
    flex: 1;
    min-width: 0;
  }
  h4 {
    margin: 0 0 4px;
    font-size: 15px;
    font-weight: 650;
  }
  .ct p {
    margin: 0 0 8px;
    color: var(--muted);
    display: -webkit-box;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .meta {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 12px;
    color: var(--muted);
  }
  .dot {
    color: var(--faint);
  }
  .card img {
    width: 84px;
    height: 84px;
    border-radius: 10px;
    object-fit: cover;
    flex: none;
  }
  .empty {
    display: grid;
    justify-items: center;
    gap: 8px;
    padding: 50px 0;
    color: var(--faint);
  }
  .empty p {
    margin: 0;
  }
  .th-head {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 12px 14px 0;
  }
  .th-head h3 {
    flex: 1;
    margin: 0;
    font-size: 17px;
    font-weight: 650;
  }
</style>
