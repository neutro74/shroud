<script>
  // Notes: a list (pinned first, then newest) and the note open beside it. Kept with your account.
  // The assistant can tidy, shorten, continue or summarise the open note.
  import { fly, fade, slide } from 'svelte/transition';
  import { flip } from 'svelte/animate';
  import { cubicOut } from 'svelte/easing';
  import { tick } from 'svelte';
  import { tip } from '../../lib/tooltip.js';
  import { toast } from '../../lib/state.svelte.js';
  import { notesDoc, newNote, sorted, titleOf, preview } from '../../lib/notes-app.svelte.js';
  import { complete } from '../../lib/aiquick.js';
  import { Plus, Search, Pin, PinOff, Trash2, Sparkles, X, StickyNote, Check } from '@lucide/svelte';

  let q = $state('');
  let currentId = $state(null);
  let body = $state();
  const all = $derived(sorted(notesDoc.data.notes));
  const shown = $derived(q.trim() ? all.filter((n) => (n.title + ' ' + n.body).toLowerCase().includes(q.trim().toLowerCase())) : all);
  const current = $derived(notesDoc.data.notes.find((n) => n.id === currentId) ?? null);
  $effect(() => {
    if (!current && all.length && !currentId) currentId = all[0].id;
  });

  async function create() {
    const n = newNote();
    currentId = n.id;
    q = '';
    await tick();
    document.querySelector('.ttl')?.focus();
  }
  function remove(n) {
    const i = all.findIndex((x) => x.id === n.id);
    notesDoc.data.notes = notesDoc.data.notes.filter((x) => x.id !== n.id);
    currentId = all.filter((x) => x.id !== n.id)[Math.max(0, i - 1)]?.id ?? null;
    toast('Note deleted', { icon: 'trash', action: { label: 'Undo', run: () => ((notesDoc.data.notes = [n, ...notesDoc.data.notes]), (currentId = n.id)) } });
  }
  const touch = (n) => (n.updated = Date.now());
  function grow() {
    if (!body) return;
    body.style.height = 'auto';
    body.style.height = body.scrollHeight + 'px';
  }
  $effect(() => {
    current?.body;
    tick().then(grow);
  });

  function when(t) {
    const d = new Date(t);
    const today = new Date().toDateString() === d.toDateString();
    return today ? d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) : d.toLocaleDateString([], { month: 'short', day: 'numeric' });
  }
  const words = $derived(current ? (current.body.trim().match(/\S+/g) ?? []).length : 0);

  /* ----- the assistant ----- */
  const ACTIONS = [
    ['tidy', 'Tidy up', 'Fix spelling, grammar and formatting. Keep the meaning and the voice.'],
    ['shorter', 'Make it shorter', 'Make it shorter and clearer, keeping every important point.'],
    ['continue', 'Keep writing', 'Continue the note naturally from where it ends. Answer with only the new text to add.'],
    ['summary', 'Summarise', 'Summarise it as a few short bullet points.'],
    ['study', 'Study questions', 'Write 5 short study questions (with answers) to test someone on this note.'],
  ];
  let ai = $state(null);
  let ctrl = null;
  async function run([kind, label, ask]) {
    if (!current?.body.trim()) return toast('Write something first', { icon: 'alert' });
    const n = current;
    ai = { kind, label, text: '', busy: true };
    ctrl = new AbortController();
    try {
      await complete(
        {
          system: 'You help with someone\'s notes in Veil. Answer with only the resulting text, in plain text or simple Markdown (no preamble, no code fences, never emoji).',
          messages: [{ role: 'user', content: `${ask}\n\nTitle: ${n.title || '(none)'}\n\n${n.body}` }],
        },
        (t) => ai && (ai.text = t),
        ctrl.signal,
      );
      if (ai) ai.busy = false;
    } catch (e) {
      if (ai && !ctrl.signal.aborted) toast(e.message, { icon: 'alert' });
      ai = null;
    }
  }
  function apply(mode) {
    if (!ai || !current) return;
    const t = ai.text.trim();
    if (mode === 'replace') current.body = t;
    else if (ai.kind === 'continue') current.body = current.body.replace(/\s*$/, '') + (/\n$/.test(current.body) ? '' : ' ') + t;
    else current.body = current.body.replace(/\s*$/, '') + '\n\n' + t;
    touch(current);
    ai = null;
  }
  function closeAi() {
    ctrl?.abort();
    ai = null;
  }
</script>

<div class="notes">
  <aside class="list">
    <div class="lt">
      <h2>Notes</h2>
      <button class="icon-btn" use:tip={'New note'} onclick={create}><Plus size={18} /></button>
    </div>
    <label class="srch"><Search size={14} /><input bind:value={q} placeholder="Search notes" spellcheck="false" /></label>
    <div class="scroll">
      {#each shown as n (n.id)}
        <button class="it" class:on={n.id === currentId} onclick={() => (currentId = n.id)} animate:flip={{ duration: 260, easing: cubicOut }} in:fly={{ y: -6, duration: 240 }}>
          <span class="it1"><b>{titleOf(n)}</b>{#if n.pinned}<Pin size={11} />{/if}</span>
          <span class="it2"><time>{when(n.updated)}</time>{preview(n) || 'No more text'}</span>
        </button>
      {:else}
        <p class="none">{q ? 'No notes match.' : 'No notes yet.'}</p>
      {/each}
    </div>
  </aside>

  <main class="ed">
    {#if current}
      {#key current.id}
        <div class="page" in:fade={{ duration: 220 }}>
          <div class="tools">
            <span class="meta">{when(current.updated)} · {words} {words === 1 ? 'word' : 'words'}</span>
            <span class="grow"></span>
            <div class="aiw">
              <button class="aib" class:on={ai} use:tip={'Ask the assistant'} onclick={() => (ai ? closeAi() : (ai = { pick: true }))}><Sparkles size={15} /> Assist</button>
            </div>
            <button class="icon-btn" use:tip={current.pinned ? 'Unpin' : 'Pin to top'} onclick={() => ((current.pinned = !current.pinned), touch(current))}>{#if current.pinned}<PinOff size={16} />{:else}<Pin size={16} />{/if}</button>
            <button class="icon-btn" use:tip={'Delete note'} onclick={() => remove(current)}><Trash2 size={16} /></button>
          </div>
          {#if ai}
            <div class="ai" transition:slide={{ duration: 240 }}>
              {#if ai.pick}
                <div class="acts">
                  {#each ACTIONS as a (a[0])}<button onclick={() => run(a)}>{a[1]}</button>{/each}
                </div>
              {:else}
                <div class="ah"><Sparkles size={14} /> {ai.label}{#if ai.busy}<span class="dots"><i></i><i></i><i></i></span>{/if}<span class="grow"></span><button onclick={closeAi} aria-label="Close"><X size={14} /></button></div>
                <div class="at">{ai.text}</div>
                {#if !ai.busy}
                  <div class="ab" in:fade>
                    {#if ai.kind === 'tidy' || ai.kind === 'shorter'}<button class="pri" onclick={() => apply('replace')}><Check size={14} /> Replace note</button>{:else}<button class="pri" onclick={() => apply('add')}><Plus size={14} /> Add to note</button>{/if}
                    <button onclick={closeAi}>Discard</button>
                  </div>
                {/if}
              {/if}
            </div>
          {/if}
          <input class="ttl" bind:value={current.title} oninput={() => touch(current)} placeholder="Title" spellcheck="true" />
          <textarea bind:this={body} bind:value={current.body} oninput={() => (touch(current), grow())} placeholder="Start writing…" spellcheck="true"></textarea>
        </div>
      {/key}
    {:else}
      <div class="empty" in:fade>
        <span class="ei"><StickyNote size={26} strokeWidth={1.5} /></span>
        <b>No note open</b>
        <button class="pri" onclick={create}><Plus size={15} /> New note</button>
      </div>
    {/if}
  </main>
</div>

<style>
  .notes {
    position: absolute;
    inset: 0;
    display: flex;
    background: var(--bg);
  }
  .list {
    width: 300px;
    flex: none;
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 22px 12px 12px 18px;
    background: color-mix(in srgb, var(--text) 2.5%, transparent);
  }
  .lt {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 4px 0 8px;
  }
  h2 {
    margin: 0;
    font-size: 20px;
    font-weight: 700;
    letter-spacing: -0.015em;
  }
  .srch {
    display: flex;
    align-items: center;
    gap: 9px;
    height: 36px;
    padding: 0 12px;
    border-radius: 11px;
    background: color-mix(in srgb, var(--text) 5%, transparent);
    color: var(--faint);
  }
  .srch input {
    flex: 1;
    min-width: 0;
    background: none;
    border: 0;
    outline: none;
    color: var(--text);
  }
  .scroll {
    flex: 1;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .it {
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 11px 12px;
    border-radius: 13px;
    text-align: left;
    transition: background var(--t);
  }
  .it:hover {
    background: var(--hover);
  }
  .it.on {
    background: color-mix(in srgb, var(--text) 9%, transparent);
  }
  .it1 {
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--faint);
  }
  .it1 b {
    flex: 1;
    min-width: 0;
    font-weight: 600;
    color: var(--text);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .it2 {
    font-size: 12.5px;
    color: var(--muted);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .it2 time {
    color: var(--text);
    opacity: 0.7;
    margin-right: 8px;
  }
  .none {
    margin: 20px 10px;
    color: var(--faint);
    font-size: 13px;
    text-align: center;
  }
  .ed {
    position: relative;
    flex: 1;
    min-width: 0;
    overflow-y: auto;
  }
  .page {
    max-width: 760px;
    margin: 0 auto;
    padding: 20px 48px 120px;
  }
  .tools {
    position: sticky;
    top: 0;
    z-index: 2;
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 8px 0 14px;
    background: linear-gradient(var(--bg) 70%, transparent);
  }
  .meta {
    font-size: 12.5px;
    color: var(--faint);
  }
  .grow {
    flex: 1;
  }
  .aib {
    display: flex;
    align-items: center;
    gap: 7px;
    height: 32px;
    padding: 0 12px;
    border-radius: 10px;
    color: var(--muted);
    font-weight: 550;
    transition:
      background var(--t),
      color var(--t);
  }
  .aib:hover,
  .aib.on {
    background: var(--hover);
    color: var(--text);
  }
  .ai {
    margin-bottom: 18px;
    padding: 14px;
    border-radius: 18px;
    background: color-mix(in srgb, var(--text) 5%, transparent);
  }
  .acts {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .acts button,
  .ab button {
    display: flex;
    align-items: center;
    gap: 6px;
    height: 32px;
    padding: 0 13px;
    border-radius: 10px;
    background: color-mix(in srgb, var(--text) 7%, transparent);
    font-weight: 550;
    font-size: 13px;
    transition: background var(--t);
  }
  .acts button:hover,
  .ab button:hover {
    background: color-mix(in srgb, var(--text) 13%, transparent);
  }
  .ab button.pri,
  .pri {
    background: var(--text);
    color: var(--bg);
  }
  .ah {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 12.5px;
    font-weight: 600;
    color: var(--muted);
  }
  .ah button {
    display: grid;
    place-items: center;
    width: 24px;
    height: 24px;
    border-radius: 7px;
    color: var(--faint);
  }
  .at {
    margin: 10px 0 0;
    max-height: 300px;
    overflow-y: auto;
    white-space: pre-wrap;
    line-height: 1.6;
  }
  .ab {
    display: flex;
    gap: 6px;
    margin-top: 12px;
  }
  .dots {
    display: inline-flex;
    gap: 3px;
  }
  .dots i {
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: currentColor;
    animation: blink 1s infinite;
  }
  .dots i:nth-child(2) {
    animation-delay: 0.15s;
  }
  .dots i:nth-child(3) {
    animation-delay: 0.3s;
  }
  @keyframes blink {
    50% {
      opacity: 0.2;
    }
  }
  .ttl {
    width: 100%;
    margin: 6px 0 10px;
    border: 0;
    outline: none;
    background: none;
    color: var(--text);
    font: 700 32px/1.2 var(--font);
    letter-spacing: -0.02em;
  }
  .ttl::placeholder,
  textarea::placeholder {
    color: var(--faint);
  }
  textarea {
    width: 100%;
    min-height: 50vh;
    resize: none;
    border: 0;
    outline: none;
    background: none;
    color: var(--text);
    font: 16px/1.75 var(--font);
    overflow: hidden;
  }
  .empty {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 12px;
    color: var(--muted);
  }
  .ei {
    display: grid;
    place-items: center;
    width: 60px;
    height: 60px;
    border-radius: 20px;
    background: color-mix(in srgb, var(--text) 6%, transparent);
    color: var(--text);
  }
  .empty b {
    color: var(--text);
    font-size: 15px;
  }
  .empty .pri {
    display: flex;
    align-items: center;
    gap: 7px;
    height: 36px;
    padding: 0 16px;
    border-radius: 11px;
    font-weight: 600;
  }
</style>
