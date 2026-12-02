<script>
  // Study: decks of flashcards. Type what you're studying (or pick one of your Notes, or paste some) and the assistant
  // writes a deck; study it with cards that come back when you're about to forget them, or test yourself with a quiz.
  import { fade, fly, scale, slide } from 'svelte/transition';
  import { flip } from 'svelte/animate';
  import { cubicOut } from 'svelte/easing';
  import { study, newDeck, deleteDeck, deckOf, card, dueIn, isDue, mastery, grade, nextLabel, generate, choicesFor } from '../../lib/study.svelte.js';
  import { notesDoc, sorted, titleOf } from '../../lib/notes-app.svelte.js';
  import { complete } from '../../lib/aiquick.js';
  import { markdown } from '../../lib/markdown.js';
  import { toast } from '../../lib/state.svelte.js';
  import { tip } from '../../lib/tooltip.js';
  import { GraduationCap, Sparkles, ArrowLeft, Plus, Trash2, Layers, ListChecks, NotebookPen, ClipboardPaste, X, Check, RotateCcw, ArrowRight, Pencil } from '@lucide/svelte';

  let view = $state({ name: 'home' });
  const deck = $derived(view.id ? deckOf(view.id) : null);
  const totalDue = $derived(study.data.decks.reduce((n, d) => n + dueIn(d), 0));

  /* ----- making a deck ----- */
  let topic = $state('');
  let making = $state(null);
  let picker = $state(null);
  let pasted = $state('');
  async function make({ topic: t = topic, notes = '', name = '' } = {}) {
    if (!t.trim() && !notes.trim()) return;
    const d = newDeck(name || t.trim() || 'New deck');
    view = { name: 'deck', id: d.id };
    topic = '';
    picker = null;
    const ctrl = new AbortController();
    making = { id: d.id, ctrl };
    try {
      const add = (cards) => {
        for (const c of cards.slice(d.cards.length)) d.cards.push(card(c));
      };
      add(await generate({ topic: t, notes }, add, ctrl.signal));
      if (!d.cards.length) toast('The assistant didn’t write any cards. Try again?', { icon: 'alert' });
    } catch (e) {
      if (!ctrl.signal.aborted) toast(e.message, { icon: 'alert' });
    } finally {
      making = null;
    }
  }
  async function more(d) {
    const ctrl = new AbortController();
    making = { id: d.id, ctrl };
    const start = d.cards.length;
    try {
      const have = d.cards.map((c) => c.q).join('\n');
      const add = (cards) => {
        for (const c of cards.slice(d.cards.length - start)) if (!d.cards.some((x) => x.q === c.q)) d.cards.push(card(c));
      };
      add(await generate({ topic: `${d.name}. Different from these existing cards:\n${have}`, count: 10 }, add, ctrl.signal));
    } catch (e) {
      if (!ctrl.signal.aborted) toast(e.message, { icon: 'alert' });
    } finally {
      making = null;
    }
  }
  function blank() {
    const d = newDeck(topic.trim() || 'New deck');
    topic = '';
    view = { name: 'deck', id: d.id };
    editing = 'new';
  }

  /* ----- editing cards ----- */
  let editing = $state(null);
  let nq = $state('');
  let na = $state('');
  function addCard() {
    if (!nq.trim() || !na.trim()) return;
    deck.cards.push(card({ q: nq, a: na }));
    nq = na = '';
    document.querySelector('.addq')?.focus();
  }
  function renameDeck() {
    const n = prompt('Rename the deck', deck.name);
    if (n?.trim()) deck.name = n.trim().slice(0, 100);
  }

  /* ----- flashcards ----- */
  let run = $state(null);
  function startCards(cards) {
    const due = cards ?? deck.cards.filter((c) => isDue(c));
    const list = (due.length ? due : deck.cards).map((c) => c.id);
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    run = { queue: list, done: 0, total: list.length, flipped: false, right: 0, wrong: 0 };
    view = { name: 'cards', id: deck.id };
  }
  const cur = $derived(run && deck ? deck.cards.find((c) => c.id === run.queue[0]) : null);
  function rate(g) {
    if (!run.flipped || !cur) return;
    grade(cur, g);
    const [first, ...rest] = run.queue;
    if (g === 1) {
      rest.splice(Math.min(3, rest.length), 0, first);
      run.wrong++;
    } else {
      run.done++;
      if (g >= 3) run.right++;
    }
    run.queue = rest;
    run.flipped = false;
    deck.studied = Date.now();
  }

  /* ----- quiz ----- */
  let quiz = $state(null);
  function startQuiz() {
    const pool = [...deck.cards].sort(() => Math.random() - 0.5).slice(0, 10);
    quiz = { items: pool.map((c) => ({ id: c.id, opts: choicesFor(deck, c), picked: null })), i: 0, explain: null };
    view = { name: 'quiz', id: deck.id };
  }
  const qi = $derived(quiz?.items[quiz.i]);
  const qc = $derived(qi && deck ? deck.cards.find((c) => c.id === qi.id) : null);
  const score = $derived(quiz ? quiz.items.filter((x) => x.picked != null && deck?.cards.find((c) => c.id === x.id)?.a === x.picked).length : 0);
  function pick(o) {
    if (qi.picked != null) return;
    qi.picked = o;
    if (o === qc.a) setTimeout(() => qi === quiz?.items[quiz.i] && nextQ(), 900);
  }
  function nextQ() {
    quiz.explain = null;
    quiz.i++;
  }
  async function explain() {
    quiz.explain = '';
    try {
      await complete(
        { system: 'You are a patient tutor. In two or three short sentences, explain why the right answer is right and, if it helps, why the chosen one is not. Plain words.', messages: [{ role: 'user', content: `Question: ${qc.q}\nRight answer: ${qc.a}\nI chose: ${qi.picked}` }] },
        (t) => quiz && (quiz.explain = t),
      );
    } catch (e) {
      if (quiz) quiz.explain = e.message;
    }
  }
  const missed = $derived(quiz ? quiz.items.filter((x) => x.picked != null && x.picked !== deck?.cards.find((c) => c.id === x.id)?.a).map((x) => deck.cards.find((c) => c.id === x.id)).filter(Boolean) : []);

  function onKey(e) {
    if (e.target.closest?.('input, textarea')) return;
    if (view.name === 'cards' && cur) {
      if (e.code === 'Space' || e.key === 'Enter') {
        e.preventDefault();
        run.flipped = !run.flipped;
      } else if (run.flipped && /^[1-4]$/.test(e.key)) rate(Number(e.key));
    }
    if (view.name === 'quiz' && qi && qc) {
      if (/^[1-4]$/.test(e.key) && qi.opts[e.key - 1] != null) pick(qi.opts[e.key - 1]);
      else if ((e.key === 'Enter' || e.code === 'ArrowRight') && qi.picked != null) nextQ();
    }
  }
  const pct = (n) => Math.round(n * 100);
</script>

<svelte:window onkeydown={onKey} />

<div class="st">
  {#key view.name + (view.id ?? '')}
    <div class="inner" in:fly={{ y: 10, duration: 320, easing: cubicOut }}>
      {#if view.name === 'home'}
        <header class="hd">
          <span class="ic"><GraduationCap size={22} strokeWidth={1.7} /></span>
          <div>
            <h1>Study</h1>
            <p>{study.data.decks.length ? (totalDue ? `${totalDue} ${totalDue === 1 ? 'card' : 'cards'} to review today` : 'You’re all caught up') : 'Flashcards that come back right before you’d forget them'}</p>
          </div>
        </header>

        <form class="maker" onsubmit={(e) => (e.preventDefault(), make())}>
          <Sparkles size={18} />
          <input bind:value={topic} placeholder="What are you studying? The French Revolution, cell organelles, Spanish verbs…" />
          <button class="go" disabled={!topic.trim()}>Make cards</button>
        </form>
        <div class="alt">
          <button onclick={() => (picker = picker === 'notes' ? null : 'notes')} class:on={picker === 'notes'}><NotebookPen size={15} /> From my notes</button>
          <button onclick={() => (picker = picker === 'paste' ? null : 'paste')} class:on={picker === 'paste'}><ClipboardPaste size={15} /> Paste notes</button>
          <button onclick={blank}><Plus size={15} /> Write my own</button>
        </div>
        {#if picker === 'notes'}
          <div class="pick" transition:slide={{ duration: 220 }}>
            {#each sorted(notesDoc.data.notes).filter((n) => n.body.trim()) as n (n.id)}
              <button onclick={() => make({ topic: titleOf(n), notes: `${n.title}\n${n.body}`, name: titleOf(n) })}><NotebookPen size={14} /><span>{titleOf(n)}</span></button>
            {:else}
              <p class="none">Nothing in Notes yet.</p>
            {/each}
          </div>
        {:else if picker === 'paste'}
          <div class="pick paste" transition:slide={{ duration: 220 }}>
            <textarea bind:value={pasted} placeholder="Paste your class notes, a study guide or a chapter"></textarea>
            <button class="go" disabled={!pasted.trim()} onclick={() => (make({ topic: pasted.split('\n')[0].slice(0, 60), notes: pasted, name: pasted.trim().split('\n')[0].slice(0, 60) }), (pasted = ''))}>Make cards</button>
          </div>
        {/if}

        {#if study.data.decks.length}
          <h2>Your decks</h2>
          <div class="decks">
            {#each study.data.decks as d, i (d.id)}
              <button class="dk" style:--i={i} onclick={() => (view = { name: 'deck', id: d.id })} animate:flip={{ duration: 300 }}>
                <span class="stack"><i></i><i></i><b><Layers size={18} /></b></span>
                <strong>{d.name}</strong>
                <span class="meta">{d.cards.length} {d.cards.length === 1 ? 'card' : 'cards'}{dueIn(d) && d.cards.length ? ` · ${dueIn(d)} due` : ''}</span>
                <span class="bar"><i style:width="{pct(mastery(d))}%"></i></span>
              </button>
            {/each}
          </div>
        {/if}
      {:else if view.name === 'deck' && deck}
        <div class="top">
          <button class="back" onclick={() => (view = { name: 'home' })}><ArrowLeft size={17} /> Decks</button>
        </div>
        <header class="dh">
          <div>
            <h1>{deck.name} <button class="pen" onclick={renameDeck} use:tip={'Rename'}><Pencil size={15} /></button></h1>
            <p>{deck.cards.length} {deck.cards.length === 1 ? 'card' : 'cards'} · {dueIn(deck)} due · {pct(mastery(deck))}% learned</p>
          </div>
          <div class="acts">
            <button class="big" disabled={!deck.cards.length || making?.id === deck.id} onclick={() => startCards()}><Layers size={17} /> {dueIn(deck) ? `Study ${dueIn(deck)}` : 'Practice'}</button>
            <button class="pill" disabled={deck.cards.length < 4 || making?.id === deck.id} onclick={startQuiz} use:tip={deck.cards.length < 4 ? 'A quiz needs four cards' : 'Multiple choice'}><ListChecks size={16} /> Quiz</button>
            <button class="pill" disabled={!!making} onclick={() => more(deck)}><Sparkles size={15} /> More cards</button>
            <button class="pill icon" onclick={() => confirm(`Delete ${deck.name}?`) && (deleteDeck(deck.id), (view = { name: 'home' }))} use:tip={'Delete deck'}><Trash2 size={15} /></button>
          </div>
        </header>
        {#if making?.id === deck.id}
          <div class="writing" transition:slide={{ duration: 200 }}><span class="dots"><i></i><i></i><i></i></span> Writing cards… <button onclick={() => making?.ctrl.abort()}>Stop</button></div>
        {/if}
        <div class="cards">
          {#each deck.cards as c, i (c.id)}
            <div class="cr" in:fly={{ y: 8, duration: 260 }} animate:flip={{ duration: 260 }}>
              <span class="n">{i + 1}</span>
              {#if editing === c.id}
                <textarea bind:value={c.q} rows="2"></textarea>
                <textarea bind:value={c.a} rows="2"></textarea>
                <button class="ok" onclick={() => (editing = null)} use:tip={'Done'}><Check size={15} /></button>
              {:else}
                <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
                <div class="q" onclick={() => (editing = c.id)}>{c.q}</div>
                <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
                <div class="a" onclick={() => (editing = c.id)}>{c.a}</div>
                <button class="del" onclick={() => (deck.cards = deck.cards.filter((x) => x.id !== c.id))} use:tip={'Delete card'}><X size={15} /></button>
              {/if}
            </div>
          {/each}
          <form class="cr new" onsubmit={(e) => (e.preventDefault(), addCard())}>
            <span class="n"><Plus size={14} /></span>
            <textarea class="addq" bind:value={nq} rows="2" placeholder="Question" onkeydown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), document.querySelector('.adda')?.focus())}></textarea>
            <textarea class="adda" bind:value={na} rows="2" placeholder="Answer" onkeydown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), addCard())}></textarea>
            <button class="ok" disabled={!nq.trim() || !na.trim()} use:tip={'Add card'}><Check size={15} /></button>
          </form>
        </div>
      {:else if view.name === 'cards' && deck && run}
        <div class="sess">
          <div class="sbar">
            <button class="back" onclick={() => (view = { name: 'deck', id: deck.id })}><X size={17} /></button>
            <span class="prog"><i style:width="{(run.done / run.total) * 100}%"></i></span>
            <span class="cnt">{run.done} / {run.total}</span>
          </div>
          {#if cur}
            {#key cur.id + ':' + run.queue.length}
              <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
              <div class="flash" class:flipped={run.flipped} onclick={() => (run.flipped = !run.flipped)} in:scale={{ start: 0.95, duration: 280, easing: cubicOut }}>
                <div class="face front"><em>Question</em><div class="tx">{cur.q}</div><span class="hint">Click or press Space to see the answer</span></div>
                <div class="face rear"><em>Answer</em><div class="tx">{cur.a}</div><span class="hint q2">{cur.q}</span></div>
              </div>
            {/key}
            <div class="rate" class:on={run.flipped}>
              {#each [[1, 'Again'], [2, 'Hard'], [3, 'Good'], [4, 'Easy']] as [g, label] (g)}
                <button onclick={() => rate(g)} disabled={!run.flipped}><b>{label}</b><em>{nextLabel(cur, g)}</em><kbd>{g}</kbd></button>
              {/each}
            </div>
          {:else}
            <div class="done" in:scale={{ start: 0.9, duration: 360, easing: cubicOut }}>
              <span class="ring" style:--p={run.total ? run.right / run.total : 0}><b>{run.total ? Math.round((run.right / run.total) * 100) : 0}%</b></span>
              <h2>Done for now</h2>
              <p>{run.total} {run.total === 1 ? 'card' : 'cards'}, {run.right} you knew well{run.wrong ? `, ${run.wrong} to see again soon` : ''}.</p>
              <div class="acts">
                <button class="big" onclick={() => (view = { name: 'deck', id: deck.id })}>Back to the deck</button>
                <button class="pill" onclick={() => startCards(deck.cards)}><RotateCcw size={15} /> Go through all again</button>
              </div>
            </div>
          {/if}
        </div>
      {:else if view.name === 'quiz' && deck && quiz}
        <div class="sess">
          <div class="sbar">
            <button class="back" onclick={() => (view = { name: 'deck', id: deck.id })}><X size={17} /></button>
            <span class="prog"><i style:width="{(quiz.i / quiz.items.length) * 100}%"></i></span>
            <span class="cnt">{Math.min(quiz.i + 1, quiz.items.length)} / {quiz.items.length}</span>
          </div>
          {#if qi && qc}
            {#key quiz.i}
              <div class="qz" in:fly={{ x: 30, duration: 300, easing: cubicOut }}>
                <h2 class="qq">{qc.q}</h2>
                <div class="opts">
                  {#each qi.opts as o, k (o)}
                    <button class="opt" class:right={qi.picked != null && o === qc.a} class:wrong={qi.picked === o && o !== qc.a} class:dim={qi.picked != null && o !== qc.a && qi.picked !== o} onclick={() => pick(o)}>
                      <kbd>{k + 1}</kbd><span>{o}</span>
                      {#if qi.picked != null && o === qc.a}<Check size={17} />{:else if qi.picked === o}<X size={17} />{/if}
                    </button>
                  {/each}
                </div>
                {#if qi.picked != null && qi.picked !== qc.a}
                  <div class="after" in:fade>
                    {#if quiz.explain == null}<button class="pill" onclick={explain}><Sparkles size={14} /> Why?</button>{/if}
                    <button class="big" onclick={nextQ}>Next <ArrowRight size={16} /></button>
                  </div>
                  {#if quiz.explain != null}<div class="why md" in:slide>{@html markdown(quiz.explain || '…')}</div>{/if}
                {/if}
              </div>
            {/key}
          {:else}
            <div class="done" in:scale={{ start: 0.9, duration: 360, easing: cubicOut }}>
              <span class="ring" style:--p={score / quiz.items.length}><b>{score}/{quiz.items.length}</b></span>
              <h2>{score === quiz.items.length ? 'Perfect' : score >= quiz.items.length * 0.7 ? 'Nice work' : 'Keep at it'}</h2>
              <p>{missed.length ? `You missed ${missed.length}. They’re the best ones to study next.` : 'You got every one.'}</p>
              <div class="acts">
                {#if missed.length}<button class="big" onclick={() => startCards(missed)}><Layers size={16} /> Study the ones I missed</button>{/if}
                <button class="pill" onclick={startQuiz}><RotateCcw size={15} /> Another quiz</button>
                <button class="pill" onclick={() => (view = { name: 'deck', id: deck.id })}>Back to the deck</button>
              </div>
            </div>
          {/if}
        </div>
      {:else}
        <div class="none">That deck is gone. <button onclick={() => (view = { name: 'home' })}>Back to your decks</button></div>
      {/if}
    </div>
  {/key}
</div>

<style>
  .st {
    position: absolute;
    inset: 0;
    overflow-y: auto;
    background: var(--bg);
  }
  .inner {
    max-width: 920px;
    margin: 0 auto;
    padding: 7vh 32px 80px;
  }
  .hd {
    display: flex;
    align-items: center;
    gap: 16px;
    margin-bottom: 28px;
  }
  .ic {
    display: grid;
    place-items: center;
    width: 52px;
    height: 52px;
    border-radius: 17px;
    background: color-mix(in srgb, var(--text) 7%, transparent);
  }
  h1 {
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0;
    font-size: 30px;
    font-weight: 750;
    letter-spacing: -0.025em;
  }
  .hd p,
  .dh p {
    margin: 4px 0 0;
    color: var(--muted);
    font-size: 14px;
  }
  .maker {
    display: flex;
    align-items: center;
    gap: 12px;
    height: 60px;
    padding: 0 8px 0 20px;
    border-radius: 20px;
    background: color-mix(in srgb, var(--text) 6%, transparent);
    color: var(--muted);
    transition: box-shadow var(--t);
  }
  .maker:focus-within {
    box-shadow: 0 0 0 1px color-mix(in srgb, var(--text) 18%, transparent);
  }
  .maker input {
    flex: 1;
    min-width: 0;
    border: 0;
    outline: none;
    background: none;
    color: var(--text);
    font: 15.5px var(--font);
  }
  .go {
    height: 44px;
    padding: 0 20px;
    border-radius: 14px;
    background: var(--text);
    color: var(--bg);
    font-weight: 650;
    transition:
      opacity var(--t),
      transform 200ms var(--spring);
  }
  .go:disabled {
    opacity: 0.3;
  }
  .go:not(:disabled):active {
    transform: scale(0.96);
  }
  .alt {
    display: flex;
    gap: 8px;
    margin: 12px 0 0;
  }
  .alt button {
    display: flex;
    align-items: center;
    gap: 7px;
    height: 34px;
    padding: 0 14px;
    border-radius: 99px;
    color: var(--muted);
    font-size: 13px;
    font-weight: 550;
    background: color-mix(in srgb, var(--text) 4%, transparent);
  }
  .alt button:hover,
  .alt button.on {
    color: var(--text);
    background: color-mix(in srgb, var(--text) 9%, transparent);
  }
  .pick {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 6px;
    margin-top: 12px;
    padding: 10px;
    border-radius: 18px;
    background: color-mix(in srgb, var(--text) 3.5%, transparent);
  }
  .pick button {
    display: flex;
    align-items: center;
    gap: 10px;
    height: 40px;
    padding: 0 12px;
    border-radius: 11px;
    color: var(--text);
    font-size: 13.5px;
    text-align: left;
  }
  .pick button span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .pick button:hover {
    background: var(--hover);
  }
  .pick.paste {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 10px;
  }
  .pick textarea {
    width: 100%;
    min-height: 160px;
    padding: 12px;
    border: 0;
    border-radius: 12px;
    outline: none;
    resize: vertical;
    background: color-mix(in srgb, var(--text) 4%, transparent);
    color: var(--text);
    font: 14px/1.5 var(--font);
  }
  .none {
    color: var(--faint);
    font-size: 13.5px;
  }
  .none button {
    color: var(--text);
    text-decoration: underline;
  }
  h2 {
    margin: 40px 0 14px;
    font-size: 18px;
    font-weight: 700;
  }
  .decks {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 12px;
  }
  .dk {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
    padding: 18px;
    border-radius: 20px;
    background: color-mix(in srgb, var(--text) 4.5%, transparent);
    text-align: left;
    animation: rise 420ms var(--ease) both;
    animation-delay: calc(var(--i) * 35ms);
    transition:
      background var(--t),
      transform 260ms var(--spring);
  }
  .dk:hover {
    background: color-mix(in srgb, var(--text) 7.5%, transparent);
    transform: translateY(-2px);
  }
  @keyframes rise {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
  }
  .stack {
    position: relative;
    width: 46px;
    height: 40px;
    margin-bottom: 14px;
  }
  .stack i,
  .stack b {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    border-radius: 10px;
    background: color-mix(in srgb, var(--text) 9%, var(--bg));
  }
  .stack i:nth-child(1) {
    transform: rotate(-9deg) translate(-3px, 2px);
    opacity: 0.5;
  }
  .stack i:nth-child(2) {
    transform: rotate(5deg) translate(3px, 1px);
    opacity: 0.75;
  }
  .stack b {
    background: color-mix(in srgb, var(--text) 14%, var(--bg));
    transition: transform 300ms var(--spring);
  }
  .dk:hover .stack b {
    transform: translateY(-3px) rotate(-3deg);
  }
  .dk strong {
    font-size: 15px;
    font-weight: 650;
  }
  .meta {
    font-size: 12.5px;
    color: var(--muted);
  }
  .bar {
    width: 100%;
    height: 4px;
    margin-top: 12px;
    border-radius: 99px;
    background: color-mix(in srgb, var(--text) 10%, transparent);
    overflow: hidden;
  }
  .bar i {
    display: block;
    height: 100%;
    border-radius: 99px;
    background: var(--text);
    transition: width 600ms var(--ease);
  }
  .top {
    margin-bottom: 18px;
  }
  .back {
    display: flex;
    align-items: center;
    gap: 7px;
    height: 34px;
    padding: 0 12px 0 8px;
    border-radius: 99px;
    color: var(--muted);
    font-size: 13.5px;
    font-weight: 550;
  }
  .back:hover {
    color: var(--text);
    background: var(--hover);
  }
  .dh {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 20px;
    flex-wrap: wrap;
    margin-bottom: 22px;
  }
  .pen {
    display: grid;
    place-items: center;
    width: 30px;
    height: 30px;
    border-radius: 9px;
    color: var(--faint);
  }
  .pen:hover {
    color: var(--text);
    background: var(--hover);
  }
  .acts {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .big {
    display: flex;
    align-items: center;
    gap: 8px;
    height: 42px;
    padding: 0 20px;
    border-radius: 99px;
    background: var(--text);
    color: var(--bg);
    font-weight: 650;
    transition:
      transform 220ms var(--spring),
      opacity var(--t);
  }
  .big:hover:not(:disabled) {
    transform: scale(1.03);
  }
  .big:disabled,
  .pill:disabled {
    opacity: 0.35;
  }
  .pill {
    display: flex;
    align-items: center;
    gap: 7px;
    height: 42px;
    padding: 0 16px;
    border-radius: 99px;
    background: color-mix(in srgb, var(--text) 7%, transparent);
    color: var(--text);
    font-size: 13.5px;
    font-weight: 600;
  }
  .pill:hover:not(:disabled) {
    background: color-mix(in srgb, var(--text) 12%, transparent);
  }
  .pill.icon {
    width: 42px;
    padding: 0;
    justify-content: center;
  }
  .writing {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 14px;
    font-size: 13.5px;
    color: var(--muted);
  }
  .writing button {
    color: var(--text);
    text-decoration: underline;
  }
  .dots {
    display: flex;
    gap: 4px;
  }
  .dots i {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--muted);
    animation: blink 1s ease-in-out infinite;
  }
  .dots i:nth-child(2) {
    animation-delay: 0.15s;
  }
  .dots i:nth-child(3) {
    animation-delay: 0.3s;
  }
  @keyframes blink {
    50% {
      opacity: 0.25;
    }
  }
  .cards {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .cr {
    display: grid;
    grid-template-columns: 28px minmax(0, 1fr) minmax(0, 1fr) 34px;
    gap: 12px;
    align-items: start;
    padding: 14px 10px 14px 14px;
    border-radius: 16px;
    background: color-mix(in srgb, var(--text) 3.5%, transparent);
  }
  .cr .n {
    display: grid;
    place-items: center;
    height: 22px;
    font-size: 12px;
    color: var(--faint);
    font-variant-numeric: tabular-nums;
  }
  .q,
  .a {
    font-size: 14.5px;
    line-height: 1.5;
    cursor: text;
    white-space: pre-wrap;
    word-break: break-word;
  }
  .q {
    font-weight: 600;
  }
  .a {
    color: var(--muted);
  }
  .cr textarea {
    width: 100%;
    padding: 8px 10px;
    border: 0;
    border-radius: 10px;
    outline: none;
    resize: vertical;
    background: color-mix(in srgb, var(--text) 6%, transparent);
    color: var(--text);
    font: 14.5px/1.5 var(--font);
  }
  .cr textarea:focus {
    box-shadow: 0 0 0 1px color-mix(in srgb, var(--text) 18%, transparent);
  }
  .del,
  .ok {
    display: grid;
    place-items: center;
    width: 30px;
    height: 30px;
    border-radius: 9px;
    color: var(--faint);
  }
  .del {
    opacity: 0;
  }
  .cr:hover .del {
    opacity: 1;
  }
  .del:hover,
  .ok:hover:not(:disabled) {
    color: var(--text);
    background: var(--hover);
  }
  .ok:disabled {
    opacity: 0.3;
  }
  .cr.new {
    background: none;
    outline: 1px dashed color-mix(in srgb, var(--text) 14%, transparent);
    outline-offset: -1px;
  }
  .sess {
    display: flex;
    flex-direction: column;
    align-items: center;
    min-height: 72vh;
  }
  .sbar {
    display: flex;
    align-items: center;
    gap: 14px;
    width: 100%;
    margin-bottom: 6vh;
  }
  .sbar .back {
    width: 36px;
    padding: 0;
    justify-content: center;
  }
  .prog {
    flex: 1;
    height: 6px;
    border-radius: 99px;
    background: color-mix(in srgb, var(--text) 9%, transparent);
    overflow: hidden;
  }
  .prog i {
    display: block;
    height: 100%;
    border-radius: 99px;
    background: var(--text);
    transition: width 500ms var(--ease);
  }
  .cnt {
    font-size: 13px;
    color: var(--muted);
    font-variant-numeric: tabular-nums;
  }
  .flash {
    position: relative;
    width: min(640px, 100%);
    height: 340px;
    perspective: 1400px;
    cursor: pointer;
    transform-style: preserve-3d;
  }
  .face {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 14px;
    padding: 34px 40px;
    border-radius: 28px;
    background: color-mix(in srgb, var(--text) 6%, var(--bg));
    box-shadow:
      inset 0 1px 0 color-mix(in srgb, var(--text) 7%, transparent),
      0 40px 80px -40px rgba(0, 0, 0, 0.9);
    backface-visibility: hidden;
    transition: transform 560ms cubic-bezier(0.3, 1.3, 0.5, 1);
    text-align: center;
  }
  .face.rear {
    transform: rotateY(180deg);
    background: color-mix(in srgb, var(--text) 10%, var(--bg));
  }
  .flipped .front {
    transform: rotateY(-180deg);
  }
  .flipped .face.rear {
    transform: rotateY(0);
  }
  .face em {
    font-style: normal;
    font-size: 11.5px;
    font-weight: 650;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--faint);
  }
  .face .tx {
    max-height: 210px;
    overflow-y: auto;
    font-size: clamp(18px, 2.4vw, 26px);
    font-weight: 650;
    line-height: 1.35;
    white-space: pre-wrap;
  }
  .hint {
    position: absolute;
    bottom: 18px;
    font-size: 12px;
    color: var(--faint);
  }
  .hint.q2 {
    left: 40px;
    right: 40px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .rate {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;
    width: min(640px, 100%);
    margin-top: 22px;
    opacity: 0;
    transform: translateY(8px);
    transition:
      opacity 280ms var(--ease),
      transform 320ms var(--ease);
  }
  .rate.on {
    opacity: 1;
    transform: none;
  }
  .rate button {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
    padding: 12px 0;
    border-radius: 16px;
    background: color-mix(in srgb, var(--text) 6%, transparent);
    transition:
      background var(--t-fast),
      transform 200ms var(--spring);
  }
  .rate button:hover {
    background: color-mix(in srgb, var(--text) 11%, transparent);
  }
  .rate button:active {
    transform: scale(0.96);
  }
  .rate b {
    font-size: 14px;
  }
  .rate em {
    font-style: normal;
    font-size: 12px;
    color: var(--muted);
  }
  kbd {
    font: 600 10.5px var(--mono, monospace);
    color: var(--faint);
  }
  .rate kbd {
    position: absolute;
    top: 7px;
    right: 9px;
  }
  .done {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    margin-top: 4vh;
    text-align: center;
  }
  .ring {
    position: relative;
    display: grid;
    place-items: center;
    width: 140px;
    height: 140px;
    margin-bottom: 10px;
  }
  .ring::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background: conic-gradient(var(--text) calc(var(--p) * 360deg), color-mix(in srgb, var(--text) 10%, transparent) 0);
    mask: radial-gradient(circle, transparent 58px, #000 59px);
    -webkit-mask: radial-gradient(circle, transparent 58px, #000 59px);
    animation: fillin 900ms var(--ease) both;
  }
  @keyframes fillin {
    from {
      transform: rotate(-90deg) scale(0.8);
      opacity: 0;
    }
  }
  .ring b {
    position: absolute;
    font-size: 26px;
    font-weight: 750;
  }
  .done h2 {
    margin: 10px 0 0;
    font-size: 24px;
  }
  .done p {
    margin: 4px 0 20px;
    color: var(--muted);
  }
  .qz {
    width: min(680px, 100%);
  }
  .qq {
    margin: 0 0 24px;
    font-size: clamp(20px, 2.6vw, 28px);
    line-height: 1.3;
    font-weight: 700;
  }
  .opts {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .opt {
    display: flex;
    align-items: center;
    gap: 14px;
    min-height: 56px;
    padding: 12px 18px;
    border-radius: 16px;
    background: color-mix(in srgb, var(--text) 5%, transparent);
    text-align: left;
    font-size: 15px;
    transition:
      background var(--t-fast),
      opacity var(--t),
      transform 200ms var(--spring);
  }
  .opt span {
    flex: 1;
  }
  .opt:hover {
    background: color-mix(in srgb, var(--text) 9%, transparent);
  }
  .opt:active {
    transform: scale(0.99);
  }
  .opt.right {
    background: var(--text);
    color: var(--bg);
  }
  .opt.right kbd {
    color: inherit;
    opacity: 0.6;
  }
  .opt.wrong {
    background: color-mix(in srgb, #ff6b6b 18%, transparent);
    color: #ffb0b0;
    animation: shake 380ms;
  }
  @keyframes shake {
    25% {
      transform: translateX(-6px);
    }
    75% {
      transform: translateX(6px);
    }
  }
  .opt.dim {
    opacity: 0.45;
  }
  .after {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 18px;
  }
  .why {
    margin-top: 14px;
    padding: 16px 18px;
    border-radius: 16px;
    background: color-mix(in srgb, var(--text) 4%, transparent);
    font-size: 14px;
    line-height: 1.6;
    color: var(--muted);
  }
  .why :global(p) {
    margin: 0;
  }
</style>
