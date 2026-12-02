<script>
  // shroud://chat: Shroud's community. Channels and DMs on the left, the conversation in the middle, people
  // on the right.
  import { fly, fade, slide, scale } from 'svelte/transition';
  import { flip } from 'svelte/animate';
  import { cubicOut } from 'svelte/easing';
  import { chat, channelOf, dmPeer, userOf, go, ensureView, openDm, addChannel, updateChannel, deleteChannel, setModerator, loadState, startLive, setChatVisible, markRead } from '../../lib/chat.svelte.js';
  import { voice, leaveVoice, setMuted, setDeaf, joinVoice } from '../../lib/voice.svelte.js';
  import { account, api } from '../../lib/account.svelte.js';
  import { openSettings } from '../../lib/shards.js';
  import { toast, ui } from '../../lib/state.svelte.js';
  import { tip } from '../../lib/tooltip.js';
  import Messages from '../chat/Messages.svelte';
  import Forum from '../chat/Forum.svelte';
  import VoiceRoom from '../chat/VoiceRoom.svelte';
  import Members from '../chat/Members.svelte';
  import Friends from '../chat/Friends.svelte';
  import { friends } from '../../lib/notes.svelte.js';
  import UserPop from '../chat/UserPop.svelte';
  import Avatar from '../profile/Avatar.svelte';
  import Name from '../profile/Name.svelte';
  import Modal from '../ui/Modal.svelte';
  import AppShell from '../ui/AppShell.svelte';
  import { Hash, Megaphone, MessagesSquare, Volume2, Plus, ChevronDown, Users, Pin, Settings2, Mic, MicOff, Headphones, HeadphoneOff, PhoneOff, Settings, Search, AtSign, Wifi, Signal, Trash2, X } from '@lucide/svelte';

  const ICON = { text: Hash, announce: Megaphone, forum: MessagesSquare, voice: Volume2 };

  $effect(() => {
    startLive();
    return () => setChatVisible(false);
  });
  // Chat stays loaded behind other Shards: it only counts as being read while it's the Shard on screen.
  $effect(() => {
    const here = ui.space === 'chat';
    setChatVisible(here);
    const at = chat.view.post ?? chat.view.channel;
    if (here && at) markRead(at);
  });
  $effect(() => {
    if (chat.ready) ensureView();
  });

  const current = $derived(chat.view.channel ? channelOf(chat.view.channel) : null);
  const categories = $derived.by(() => {
    const out = [];
    for (const c of chat.channels) {
      let g = out.find((x) => x.name === c.category);
      if (!g) out.push((g = { name: c.category, items: [] }));
      g.items.push(c);
    }
    return out;
  });
  let closed = $state(JSON.parse(localStorage.getItem('shroud:chat-closed') || '[]'));
  const toggleCat = (n) => {
    closed = closed.includes(n) ? closed.filter((x) => x !== n) : [...closed, n];
    localStorage.setItem('shroud:chat-closed', JSON.stringify(closed));
  };
  let showMembers = $state(localStorage.getItem('shroud:chat-members') !== '0');
  $effect(() => localStorage.setItem('shroud:chat-members', showMembers ? '1' : '0'));

  /* ----- popovers and dialogs ----- */
  let pop = $state(null);
  function onuser(u, e, role = null) {
    if (!u) return;
    const r = e.currentTarget.getBoundingClientRect();
    pop = { user: u, x: r.right + 10, y: r.top - 20, role: role ?? chat.members?.find((m) => m.id === u.id)?.role };
  }

  let editing = $state(null);
  function newChannel(category = '') {
    editing = { id: null, name: '', kind: 'text', topic: '', category };
  }
  async function saveChannel() {
    try {
      if (editing.id) await updateChannel({ id: editing.id, name: editing.name, topic: editing.topic, category: editing.category });
      else await addChannel(editing);
      editing = null;
    } catch (e) {
      toast(e.message, { icon: 'alert' });
    }
  }
  async function removeChannel() {
    if (!confirm(`Delete #${editing.name} and everything in it?`)) return;
    await deleteChannel(editing.id).catch((e) => toast(e.message, { icon: 'alert' }));
    editing = null;
  }

  let finding = $state(false);
  let who = $state('');
  let people = $state([]);
  $effect(() => {
    if (!finding) return;
    const term = who;
    const t = setTimeout(async () => {
      try {
        const r = await api('GET', `/chat/people?q=${encodeURIComponent(term)}`);
        Object.assign(chat.users, r.users);
        people = Object.values(r.users);
      } catch {}
    }, 150);
    return () => clearTimeout(t);
  });

  let pins = $state(null);
  async function showPins() {
    if (pins) return (pins = null);
    const r = await api('GET', `/chat/pins?channel=${encodeURIComponent(current.id)}`);
    Object.assign(chat.users, r.users);
    pins = r.messages;
  }
  $effect(() => {
    chat.view.channel;
    pins = null;
  });

  const heading = $derived(chat.view.channel === '@friends' ? 'Friends' : !current ? 'Chat' : current.kind === 'dm' ? (dmPeer(current)?.display ?? 'Direct message') : current.kind === 'voice' ? current.name : '#' + current.name);
  const unreadDms = $derived(chat.dms.filter((d) => chat.unread[d.id]).length);
  const voiceChannel = $derived(voice.channel ? channelOf(voice.channel) : null);
  const myStatus = $derived(account.user?.profile?.status === 'invisible' ? 'offline' : account.user?.profile?.status || 'online');
</script>

<AppShell id="chat" title={heading} icon={MessagesSquare}>
  {#snippet side()}
    <button class="s-item" class:on={chat.view.channel === '@friends'} onclick={() => go('@friends')}>
      <Users size={16} strokeWidth={1.8} /><span>Friends</span>
      {#if friends.incoming.length}<em class="s-badge" in:scale>{friends.incoming.length}</em>{/if}
    </button>
    <div class="s-scroll" class:ready={chat.ready}>
      {#each categories as g (g.name)}
        {#if g.name}
          <div class="s-label cat">
            <button class="ct" onclick={() => toggleCat(g.name)}><ChevronDown size={12} class={closed.includes(g.name) ? 'chev shut' : 'chev'} /><span>{g.name}</span></button>
            {#if chat.canManage}<button class="add" onclick={() => newChannel(g.name)} use:tip={'Add channel'}><Plus size={13} /></button>{/if}
          </div>
        {/if}
        {#if !closed.includes(g.name)}
          <div class="grp" transition:slide={{ duration: 200 }}>
            {#each g.items as c (c.id)}
              {@const I = ICON[c.kind] ?? Hash}
              {@const u = chat.unread[c.id]}
              <div class="s-item" class:on={chat.view.channel === c.id} class:unread={u}>
                <button class="s-text cb" onclick={() => (c.kind === 'voice' && voice.channel !== c.id && !voice.joining ? (go(c.id), joinVoice(c.id, null, account.user.id)) : go(c.id))}>
                  <I size={16} strokeWidth={1.8} /><span>{c.name}</span>
                </button>
                {#if u?.mention}<em class="s-badge" in:scale>@</em>{:else if u}<i class="dotu"></i>{/if}
                {#if chat.canManage}
                  <span class="s-acts"><button onclick={() => (editing = { ...c })} use:tip={'Edit channel'}><Settings2 size={13} /></button></span>
                {/if}
              </div>
              {#if c.kind === 'voice' && chat.voice[c.id]?.length}
                <div class="vus" transition:slide={{ duration: 200 }}>
                  {#each chat.voice[c.id] as p (p.id)}
                    {@const pu = userOf(p.id)}
                    <button class="vu" class:talk={voice.speaking[p.id]} onclick={(e) => onuser(pu, e)} in:fly={{ x: -6, duration: 200 }}>
                      <Avatar user={pu} size={20} decoration={false} />
                      <span>{pu?.display ?? '…'}</span>
                      {#if p.muted}<MicOff size={12} class="vm" />{/if}
                      {#if p.deaf}<HeadphoneOff size={12} class="vm" />{/if}
                    </button>
                  {/each}
                </div>
              {/if}
            {/each}
          </div>
        {/if}
      {/each}

      <div class="s-label cat">
        <button class="ct" onclick={() => toggleCat('__dm')}><ChevronDown size={12} class={closed.includes('__dm') ? 'chev shut' : 'chev'} /><span>Direct messages</span></button>
        {#if unreadDms}<em class="s-badge">{unreadDms}</em>{/if}
        <button class="add" onclick={() => (finding = true)} use:tip={'New message'}><Plus size={13} /></button>
      </div>
      {#if !closed.includes('__dm')}
        <div class="grp" transition:slide={{ duration: 200 }}>
          {#each chat.dms as d (d.id)}
            {@const p = dmPeer(d)}
            <button class="s-item dm" class:on={chat.view.channel === d.id} class:unread={chat.unread[d.id]} onclick={() => go(d.id)} animate:flip={{ duration: 260 }}>
              <Avatar user={p} size={24} status decoration={false} ring="var(--chrome-solid)" />
              <span>{p?.display ?? 'Someone'}</span>
              {#if chat.unread[d.id]}<em class="s-badge" in:scale>{chat.unread[d.id].n}</em>{/if}
            </button>
          {:else}
            <p class="none">No conversations yet.</p>
          {/each}
        </div>
      {/if}
    </div>

    <div class="s-foot">
      {#if voiceChannel}
        <div class="vc" transition:slide={{ duration: 240 }}>
          <div class="vct">
            <span class="live">Voice connected</span>
            <button class="vcn" onclick={() => go(voiceChannel.id)}>{voiceChannel.name}</button>
          </div>
          <button class="icon-btn leave" use:tip={'Disconnect'} onclick={() => leaveVoice()}><PhoneOff size={15} /></button>
        </div>
      {/if}
      <div class="s-div"></div>
      <div class="me">
        <button class="mea" onclick={(e) => onuser(account.user, e)}>
          <Avatar user={{ ...account.user, status: myStatus }} size={30} status ring="var(--chrome-solid)" decoration={false} />
          <span class="men">
            <Name user={account.user} size={13} />
            <span>{account.user.profile?.customStatus || '@' + account.user.username}</span>
          </span>
        </button>
        <button class="icon-btn" class:bad={voice.muted} use:tip={voice.muted ? 'Unmute' : 'Mute'} onclick={() => setMuted(!voice.muted)}>
          {#if voice.muted}<MicOff size={15} />{:else}<Mic size={15} />{/if}
        </button>
        <button class="icon-btn" class:bad={voice.deaf} use:tip={voice.deaf ? 'Undeafen' : 'Deafen'} onclick={() => setDeaf(!voice.deaf)}>
          {#if voice.deaf}<HeadphoneOff size={15} />{:else}<Headphones size={15} />{/if}
        </button>
      </div>
    </div>
  {/snippet}
  {#snippet lead()}
    {#if current?.kind !== 'dm' && current?.topic}<span class="topic">{current.topic}</span>{/if}
  {/snippet}
  {#snippet trail()}
    <span class="link" use:tip={chat.link === 'ws' ? 'Live over WebSocket' : chat.link === 'poll' ? 'Live over HTTPS' : 'Connecting…'}>
      {#if chat.link === 'ws'}<Wifi size={14} />{:else if chat.link === 'poll'}<Signal size={14} />{:else}<span class="spin"></span>{/if}
    </span>
    {#if current && current.kind !== 'voice' && current.kind !== 'forum'}
      <div class="pinwrap">
        <button class="icon-btn" class:on={pins} use:tip={'Pinned messages'} onclick={showPins}><Pin size={16} /></button>
        {#if pins}
          <div class="pins" transition:scale={{ start: 0.96, duration: 200 }}>
            <h4>Pinned messages</h4>
            {#each pins as m (m.id)}
              <div class="pm">
                <Avatar user={userOf(m.author)} size={22} decoration={false} />
                <div><b>{userOf(m.author)?.display}</b><p>{m.body}</p></div>
              </div>
            {:else}
              <p class="none">Nothing pinned here yet.</p>
            {/each}
          </div>
        {/if}
      </div>
    {/if}
    {#if current && current.kind !== 'dm'}
      <button class="icon-btn" class:on={showMembers} use:tip={showMembers ? 'Hide people' : 'Show people'} onclick={() => (showMembers = !showMembers)}><Users size={16} /></button>
    {/if}
    {#if chat.canManage}<button class="icon-btn" use:tip={'Add channel'} onclick={() => newChannel()}><Plus size={16} /></button>{/if}
  {/snippet}
  <main class="main">
    {#if chat.view.channel === '@friends'}
      <div class="fview" in:fade={{ duration: 260, delay: 60 }}><Friends {onuser} /></div>
    {:else if current}
      {@const I = current.kind === 'dm' ? AtSign : (ICON[current.kind] ?? Hash)}
      <div class="body">
        {#key current.id}
          <div class="view" in:fade={{ duration: 260, delay: 60 }} out:fade={{ duration: 140 }}>
            {#if current.kind === 'forum'}
              <Forum channel={current} canModerate={chat.canManage} {onuser} />
            {:else if current.kind === 'voice'}
              <VoiceRoom channel={current} />
            {:else}
              <Messages channel={current.id} placeholder={current.kind === 'dm' ? `Message @${dmPeer(current)?.username ?? ''}` : `Message #${current.name}`} canModerate={chat.canManage} readOnly={current.kind === 'announce' && !chat.canManage} {onuser}>
                {#snippet intro()}
                  <div class="hello">
                    {#if current.kind === 'dm'}
                      {@const p = dmPeer(current)}
                      <Avatar user={p} size={72} />
                      <h3><Name user={p} size={24} weight={700} /></h3>
                      <p>This is the start of your conversation with <b>{p?.display}</b>.</p>
                    {:else}
                      <span class="big"><I size={30} strokeWidth={1.7} /></span>
                      <h3>Welcome to #{current.name}</h3>
                      <p>{current.topic || `This is the start of #${current.name}.`}</p>
                    {/if}
                  </div>
                {/snippet}
              </Messages>
            {/if}
          </div>
        {/key}
        <div class="mwrap" class:shut={!showMembers || current.kind === 'dm'} inert={!showMembers || current.kind === 'dm'}>
          <Members {onuser} />
        </div>
      </div>
    {:else if chat.ready}
      <div class="empty" in:fade>
        <MessagesSquare size={34} strokeWidth={1.4} />
        <p>Pick a channel.</p>
      </div>
    {/if}
  </main>
</AppShell>

{#if pop}
  {#key pop.user.id}<UserPop user={pop.user} role={pop.role} onclose={() => (pop = null)}>
    {#snippet extra()}
      {#if account.user.role === 'admin' && pop.user.id !== account.user.id && pop.role !== 'admin'}
        <button class="btn modbtn" onclick={() => setModerator(pop.user.id, pop.role !== 'mod').then(() => ((pop.role = pop.role === 'mod' ? 'member' : 'mod'), toast(pop.role === 'mod' ? 'Now a moderator' : 'No longer a moderator')))}>
          {pop.role === 'mod' ? 'Remove mod' : 'Make mod'}
        </button>
      {/if}
    {/snippet}
  </UserPop>{/key}
{/if}

{#if editing}
  <Modal onclose={() => (editing = null)} width={420} label="Channel">
    <div class="dlg">
      <h3>{editing.id ? 'Edit channel' : 'New channel'}</h3>
      {#if !editing.id}
        <div class="kinds">
          {#each [['text', 'Text', 'Messages and images'], ['forum', 'Forum', 'Posts with their own threads'], ['voice', 'Voice', 'Talk together'], ['announce', 'Announcements', 'Only moderators post']] as [k, l, d] (k)}
            {@const I = ICON[k]}
            <button class="kind" class:on={editing.kind === k} onclick={() => (editing.kind = k)}>
              <I size={18} /><span><b>{l}</b><em>{d}</em></span>
            </button>
          {/each}
        </div>
      {/if}
      <label>Name<input class="field" bind:value={editing.name} maxlength="40" placeholder={editing.kind === 'voice' ? 'Lounge' : 'new-channel'} /></label>
      {#if editing.kind !== 'voice'}<label>Topic<input class="field" bind:value={editing.topic} maxlength="300" placeholder="What it's for" /></label>{/if}
      <label>Category<input class="field" bind:value={editing.category} maxlength="30" placeholder="Talk" /></label>
      <div class="acts">
        {#if editing.id}<button class="btn danger" onclick={removeChannel}><Trash2 size={14} /> Delete</button>{/if}
        <span class="grow"></span>
        <button class="btn" onclick={() => (editing = null)}>Cancel</button>
        <button class="btn primary" disabled={!editing.name.trim()} onclick={saveChannel}>{editing.id ? 'Save' : 'Create'}</button>
      </div>
    </div>
  </Modal>
{/if}

{#if finding}
  <Modal onclose={() => (finding = false)} width={400} label="New message">
    <div class="dlg">
      <h3>New message</h3>
      <label class="srch"><Search size={15} /><input bind:value={who} placeholder="Find someone" /></label>
      <div class="ppl">
        {#each people as p (p.id)}
          <button class="pp" onclick={() => ((finding = false), openDm(p.id))} in:fly={{ y: 4, duration: 180 }}>
            <Avatar user={p} size={32} status decoration={false} />
            <span><Name user={p} size={13.5} /><em>@{p.username}</em></span>
          </button>
        {:else}
          <p class="none">No one found.</p>
        {/each}
      </div>
    </div>
  </Modal>
{/if}

<style>
  .link {
    display: grid;
    place-items: center;
    width: 30px;
    height: 30px;
    color: var(--faint);
  }
  .s-scroll {
    opacity: 0;
    transition: opacity 300ms var(--ease);
  }
  .s-scroll.ready {
    opacity: 1;
  }
  .cat {
    padding-left: 4px;
    padding-right: 4px;
  }
  .cat .ct {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    gap: 6px;
    height: 100%;
    color: inherit;
    font: inherit;
    text-align: left;
  }
  .cat .ct:hover {
    color: var(--muted);
  }
  .cat :global(.chev) {
    transition: transform var(--t) var(--spring);
  }
  .cat :global(.chev.shut) {
    transform: rotate(-90deg);
  }
  .cat .add {
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    border-radius: 6px;
    color: var(--faint);
    opacity: 0;
    transition: opacity var(--t-fast);
  }
  .cat:hover .add {
    opacity: 1;
  }
  .cat .add:hover {
    background: var(--hover);
    color: var(--text);
  }
  .grp {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .cb {
    display: flex;
    align-items: center;
    gap: 10px;
    height: 36px;
    color: inherit;
    text-align: left;
  }
  .cb span {
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .s-item.unread {
    color: var(--text);
    font-weight: 600;
  }
  .dm {
    padding-left: 8px;
  }
  .s-item em {
    flex: none;
    font-style: normal;
  }
  .dotu {
    flex: none;
    width: 6px;
    height: 6px;
    margin-right: 4px;
    border-radius: 50%;
    background: var(--text);
  }
  .fview {
    position: absolute;
    inset: 0;
    overflow-y: auto;
  }
  .vus {
    display: flex;
    flex-direction: column;
    gap: 1px;
    padding: 0 0 4px 30px;
  }
  .vu {
    display: flex;
    align-items: center;
    gap: 9px;
    height: 30px;
    padding: 0 8px;
    border-radius: 8px;
    color: var(--muted);
    font-size: 13px;
    text-align: left;
    transition:
      background var(--t-fast),
      color 160ms;
  }
  .vu:hover {
    background: var(--hover);
  }
  .vu.talk {
    color: var(--text);
  }
  .vu span {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .vu :global(.vm) {
    flex: none;
    color: var(--faint);
  }
  .none {
    margin: 4px 11px;
    font-size: 12.5px;
    color: var(--faint);
  }
  .vc {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 4px 6px 11px;
  }
  .vct {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }
  .live {
    font-size: 12px;
    font-weight: 650;
    color: var(--text);
  }
  .vcn {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: var(--muted);
    font-size: 12px;
    text-align: left;
  }
  .vcn:hover {
    color: var(--text);
    text-decoration: underline;
  }
  .leave:hover {
    color: #ff8f8f;
  }
  .me {
    display: flex;
    align-items: center;
    gap: 2px;
    padding: 2px 0 0;
  }
  .mea {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    gap: 9px;
    padding: 4px 6px;
    border-radius: var(--r-md);
    text-align: left;
  }
  .mea:hover {
    background: var(--hover);
  }
  .men {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }
  .men > span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 11.5px;
    color: var(--faint);
  }
  .icon-btn.bad {
    color: #ff8f8f;
  }
  .topic {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    margin-left: 8px;
    font-size: 13px;
    color: var(--faint);
  }
  .main {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
  }
  .body {
    flex: 1;
    min-height: 0;
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-rows: minmax(0, 1fr);
  }
  .view {
    grid-row: 1;
    grid-column: 1;
    min-width: 0;
    min-height: 0;
    display: flex;
    flex-direction: column;
  }
  /* The people panel opens and closes by width, so the conversation glides over instead of jumping. */
  .mwrap {
    grid-row: 1;
    grid-column: 2;
    width: 240px;
    overflow: hidden;
    background: color-mix(in srgb, var(--text) 2%, transparent);
    transition: width 460ms var(--glide);
  }
  .mwrap > :global(.members) {
    width: 240px;
    height: 100%;
    border-left: 0;
    transition:
      opacity 300ms var(--ease),
      transform 460ms var(--glide);
  }
  .mwrap.shut {
    width: 0;
  }
  .mwrap.shut > :global(.members) {
    opacity: 0;
    transform: translateX(24px);
  }
  .hello {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 10px 0 14px;
    border-bottom: 1px solid var(--line);
  }
  .hello h3 {
    margin: 6px 0 0;
    font-size: 24px;
    font-weight: 700;
  }
  .hello p {
    margin: 0;
    color: var(--muted);
  }
  .big {
    display: grid;
    place-items: center;
    width: 64px;
    height: 64px;
    border-radius: 50%;
    background: var(--surface2);
  }
  .empty {
    flex: 1;
    display: grid;
    place-content: center;
    justify-items: center;
    gap: 8px;
    color: var(--faint);
  }
  .pinwrap {
    position: relative;
  }
  .pins {
    position: absolute;
    right: 0;
    top: 38px;
    z-index: 40;
    width: 340px;
    max-height: 420px;
    overflow: auto;
    padding: 12px;
    border-radius: 14px;
    background: var(--surface);
    border: 1px solid var(--line);
    box-shadow: 0 18px 40px -12px rgba(0, 0, 0, 0.6);
    transform-origin: top right;
  }
  .pins h4 {
    margin: 0 0 10px;
    font-size: 13px;
  }
  .pm {
    display: flex;
    gap: 9px;
    padding: 8px;
    border-radius: 10px;
    background: var(--surface2);
    margin-bottom: 6px;
  }
  .pm p {
    margin: 2px 0 0;
    font-size: 13px;
    word-break: break-word;
  }
  .modbtn {
    height: 34px;
    flex: none;
  }
  .dlg {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 20px;
  }
  .dlg h3 {
    margin: 0 0 4px;
    font-size: 17px;
  }
  .dlg label {
    display: flex;
    flex-direction: column;
    gap: 6px;
    font-size: 12px;
    font-weight: 600;
    color: var(--muted);
  }
  .dlg .field {
    height: 38px;
    border-radius: 10px;
    color: var(--text);
    font-weight: 450;
    font-size: 13.5px;
  }
  .kinds {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6px;
  }
  .kind {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px;
    border-radius: 11px;
    background: var(--surface2);
    border: 1px solid var(--line);
    text-align: left;
    color: var(--muted);
    transition: border-color var(--t-fast);
  }
  .kind span {
    display: flex;
    flex-direction: column;
  }
  .kind b {
    color: var(--text);
    font-size: 13px;
  }
  .kind em {
    font-style: normal;
    font-size: 11.5px;
  }
  .kind.on {
    border-color: color-mix(in srgb, var(--text) 55%, transparent);
    color: var(--text);
  }
  .acts {
    display: flex;
    gap: 8px;
    margin-top: 4px;
  }
  .btn:disabled {
    opacity: 0.45;
    pointer-events: none;
  }
  .srch {
    flex-direction: row !important;
    align-items: center;
    gap: 8px !important;
    height: 38px;
    padding: 0 12px;
    border-radius: 10px;
    background: var(--surface2);
    border: 1px solid var(--line);
  }
  .srch input {
    flex: 1;
    background: none;
    border: 0;
    outline: none;
    color: var(--text);
    font-size: 13.5px;
  }
  .ppl {
    max-height: 320px;
    overflow: auto;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .pp {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 6px 8px;
    border-radius: 10px;
    text-align: left;
  }
  .pp:hover {
    background: var(--hover);
  }
  .pp span {
    display: flex;
    flex-direction: column;
  }
  .pp em {
    font-style: normal;
    font-size: 12px;
    color: var(--faint);
  }
  .spin {
    width: 11px;
    height: 11px;
    border-radius: 50%;
    border: 1.5px solid var(--line);
    border-top-color: var(--text);
    animation: spin 700ms linear infinite;
  }
  @keyframes spin {
    to {
      transform: rotate(1turn);
    }
  }
</style>
