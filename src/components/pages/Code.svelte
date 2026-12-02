<script>
  // shroud://code: write and run Python, JavaScript, C and C++. Code runs on the Pi in a sandbox
  // (server/code.mjs); output streams into the terminal and typed lines go to the program's input.
  import { fly, fade, slide } from 'svelte/transition';
  import { flip } from 'svelte/animate';
  import { cubicOut } from 'svelte/easing';
  import { api, syncedDoc } from '../../lib/account.svelte.js';
  import { listen, startLive } from '../../lib/chat.svelte.js';
  import { toast } from '../../lib/state.svelte.js';
  import { tip } from '../../lib/tooltip.js';
  import Editor from '../ui/Editor.svelte';
  import Terminal from '../ui/Terminal.svelte';
  import CodeAssist from '../ui/CodeAssist.svelte';
  import { codeFrom } from '../../lib/aiquick.js';
  import { Play, Square, Plus, Trash2, Pencil, FileCode2, Eraser, Download, PanelLeftClose, PanelLeft, Sparkles, BookOpen, Bug, MessageSquareCode, Gauge } from '@lucide/svelte';

  const LANGS = {
    python: { name: 'Python', ext: 'py', editor: 'python', start: 'name = input("What\'s your name? ")\nprint(f"Hello, {name}!")\n\n# numpy, pandas, matplotlib, scipy and sympy are installed.\nimport matplotlib.pyplot as plt\nplt.plot([1, 4, 2, 5, 3])\nplt.title("A plot")\nplt.show()\n' },
    javascript: { name: 'JavaScript', ext: 'js', editor: 'js', start: 'const readline = require("readline");\nconst rl = readline.createInterface({ input: process.stdin });\n\nconsole.log("Type something:");\nrl.on("line", (line) => {\n  console.log(`You said: ${line}`);\n  rl.close();\n});\n' },
    c: { name: 'C', ext: 'c', editor: 'cpp', start: '#include <stdio.h>\n\nint main(void) {\n    char name[64];\n    printf("Name? ");\n    fflush(stdout);\n    scanf("%63s", name);\n    printf("Hello, %s!\\n", name);\n    return 0;\n}\n' },
    cpp: { name: 'C++', ext: 'cpp', editor: 'cpp', start: '#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> v{3, 1, 2};\n    for (int x : v) std::cout << x * x << "\\n";\n}\n' },
  };

  const newFile = (lang, n = 1) => ({ id: crypto.randomUUID().slice(0, 8), name: `untitled${n > 1 ? n : ''}.${LANGS[lang].ext}`, lang, code: LANGS[lang].start, updated: Date.now() });
  const doc = syncedDoc('code', { files: [newFile('python')], current: null });
  const files = $derived(doc.data.files);
  const file = $derived(files.find((f) => f.id === doc.data.current) ?? files[0]);

  let chunks = $state([]);
  let runId = $state(null);
  let status = $state('');
  let result = $state(null);
  let side = $state(true);
  let split = $state(Number(localStorage.getItem('shroud:code-split')) || 0.58);
  let picking = $state(false);
  let renaming = $state(null);

  $effect(() => {
    startLive();
    return listen('code', (d) => {
      if (d.id !== runId) return;
      if (d.s === 'out' || d.s === 'err') chunks.push({ s: d.s, d: d.d });
      else if (d.s === 'img') chunks.push({ s: 'img', d: d.d });
      else if (d.s === 'status') status = d.d;
      else if (d.s === 'exit') {
        result = d.d;
        runId = null;
        status = '';
      }
    });
  });

  async function run() {
    if (runId) return stop();
    if (!file) return;
    chunks = [];
    result = null;
    status = 'Starting…';
    try {
      const r = await api('POST', '/code/run', { lang: file.lang, code: file.code });
      runId = r.id;
    } catch (e) {
      status = '';
      chunks = [{ s: 'err', d: e.message + '\n' }];
    }
  }
  async function stop() {
    const id = runId;
    if (id) await api('POST', '/code/stop', { id }).catch(() => {});
  }
  function send(text) {
    chunks.push({ s: 'in', d: text + '\n' });
    api('POST', '/code/input', { id: runId, text }).catch(() => {});
  }

  function add(lang) {
    picking = false;
    const n = files.filter((f) => f.lang === lang).length + 1;
    const f = newFile(lang, n);
    doc.data.files = [...files, f];
    doc.data.current = f.id;
  }
  function remove(f) {
    if (files.length === 1) return toast('Keep at least one file');
    doc.data.files = files.filter((x) => x.id !== f.id);
    if (doc.data.current === f.id) doc.data.current = doc.data.files[0].id;
  }
  function finishRename() {
    const r = renaming;
    renaming = null;
    const f = files.find((x) => x.id === r?.id);
    if (f && r.name.trim()) f.name = r.name.trim();
  }
  function setCode(v) {
    if (file && v !== file.code) {
      file.code = v;
      file.updated = Date.now();
    }
  }
  function download() {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([file.code], { type: 'text/plain' }));
    a.download = file.name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  let main = $state();
  function drag(e) {
    e.preventDefault();
    const r = main.getBoundingClientRect();
    const move = (ev) => (split = Math.min(0.85, Math.max(0.2, (ev.clientY - r.top) / r.height)));
    const up = () => {
      removeEventListener('pointermove', move);
      removeEventListener('pointerup', up);
      localStorage.setItem('shroud:code-split', String(split));
      document.body.classList.remove('resizing-v');
    };
    document.body.classList.add('resizing-v');
    addEventListener('pointermove', move);
    addEventListener('pointerup', up);
  }
  /* ----- the assistant ----- */
  let assist = $state(false);
  let helper = $state();
  const FENCE = { python: 'python', javascript: 'javascript', c: 'c', cpp: 'cpp' };
  const output = () => chunks.filter((c) => c.s !== 'img').map((c) => (c.s === 'in' ? '> ' + c.d : c.d)).join('').slice(-3000);
  const failed = $derived(!!result && result.code !== 0 && !result.timeout);
  const SYSTEM = `You are the coding assistant in Veil's Code app, where programs run in a sandbox with no internet access (Python has numpy, pandas, matplotlib, scipy, sympy and seaborn). Be brief and clear. When you change the code, explain the change in a sentence or two, then give the COMPLETE updated file in a single fenced code block tagged with its language. Never use emoji.`;
  function context() {
    if (!file) return '';
    const out = output();
    return `The open file is ${file.name} (${LANGS[file.lang].name}):
\`\`\`${FENCE[file.lang]}
${file.code}
\`\`\`` + (out ? `

The last run printed:
\`\`\`
${out}
\`\`\`` + (result ? `
It exited with code ${result.code}${result.compile ? ' (it did not compile)' : ''}.` : '') : '');
  }
  function apply(answer) {
    const code = codeFrom(answer, FENCE[file.lang]);
    if (!code.trim()) throw new Error('No code in that answer.');
    setCode(code.endsWith('\n') ? code : code + '\n');
    toast('Code updated', { icon: 'check' });
  }
  const ACTIONS = [
    { label: 'Explain this code', icon: BookOpen, prompt: () => 'Explain what this code does, step by step, for someone learning.' },
    { label: 'Fix the error', icon: Bug, prompt: () => 'Find and fix the bug or error in this code (use the last run\'s output if there is one).' },
    { label: 'Add comments', icon: MessageSquareCode, prompt: () => 'Add clear comments to this code without changing what it does.' },
    { label: 'Make it better', icon: Gauge, prompt: () => 'Improve this code: make it cleaner, clearer and more efficient, keeping what it does.' },
  ];
  async function fixWithAssist() {
    assist = true;
    await new Promise((r) => setTimeout(r, 50));
    helper?.ask('My program failed. Fix it.', { label: 'Fix the error' });
  }

  const secs = (ms) => (ms < 1000 ? `${ms} ms` : `${(ms / 1000).toFixed(2)} s`);
</script>

<svelte:window onpointerdown={(e) => picking && !e.target.closest?.('.pick, .addb') && (picking = false)} />

<div class="code">
  {#if side}
    <aside class="files" transition:fly={{ x: -20, duration: 260, easing: cubicOut }}>
      <div class="fh">
        <span>Files</span>
        <span class="addw">
          <button class="icon-btn addb" use:tip={'New file'} onclick={() => (picking = !picking)}><Plus size={16} /></button>
          {#if picking}
            <div class="pick" transition:fly={{ y: -4, duration: 160 }}>
              {#each Object.entries(LANGS) as [k, l] (k)}
                <button onclick={() => add(k)}>{l.name}<em>.{l.ext}</em></button>
              {/each}
            </div>
          {/if}
        </span>
        <button class="icon-btn" use:tip={'Hide files'} onclick={() => (side = false)}><PanelLeftClose size={15} /></button>
      </div>
      <div class="fl">
        {#each files as f (f.id)}
          <div class="fr" class:on={f.id === file?.id} animate:flip={{ duration: 220 }} transition:slide={{ duration: 180 }}>
            {#if renaming?.id === f.id}
              <!-- svelte-ignore a11y_autofocus -->
              <input class="ren" bind:value={renaming.name} autofocus onblur={finishRename} onkeydown={(e) => (e.key === 'Enter' ? finishRename() : e.key === 'Escape' && (renaming = null))} />
            {:else}
              <button class="fn" onclick={() => (doc.data.current = f.id)} ondblclick={() => (renaming = { id: f.id, name: f.name })}>
                <FileCode2 size={13} strokeWidth={1.7} />{f.name}
              </button>
              <span class="fa">
                <button use:tip={'Rename'} onclick={() => (renaming = { id: f.id, name: f.name })}><Pencil size={12} /></button>
                <button use:tip={'Delete'} onclick={() => remove(f)}><Trash2 size={12} /></button>
              </span>
            {/if}
          </div>
        {/each}
      </div>
    </aside>
  {/if}

  <section class="main" bind:this={main}>
    <header class="bar">
      {#if !side}<button class="icon-btn" use:tip={'Show files'} onclick={() => (side = true)}><PanelLeft size={15} /></button>{/if}
      <FileCode2 size={16} class="fi" />
      <span class="name">{file?.name}</span>
      <select bind:value={file.lang} class="lang">
        {#each Object.entries(LANGS) as [k, l] (k)}<option value={k}>{l.name}</option>{/each}
      </select>
      <span class="grow"></span>
      <button class="icon-btn" use:tip={'Download'} onclick={download}><Download size={15} /></button>
      <button class="aib" class:on={assist} onclick={() => (assist = !assist)}><Sparkles size={14} /> Assist</button>
      <button class="runb" class:stop={runId} onclick={run} use:tip={{ label: runId ? 'Stop' : 'Run', keys: 'Ctrl+Enter' }}>
        {#key !!runId}
          <span in:fly={{ y: 6, duration: 180 }}>{#if runId}<Square size={13} fill="currentColor" /> Stop{:else}<Play size={14} fill="currentColor" /> Run{/if}</span>
        {/key}
      </button>
    </header>

    <div class="ed" style:flex-basis="{split * 100}%">
      {#if file}
        {#key file.id}
          <Editor lang={LANGS[file.lang].editor} onrun={run} bind:value={() => file.code, setCode} />
        {/key}
      {/if}
    </div>
    <div class="div" onpointerdown={drag} role="separator" aria-orientation="horizontal"></div>
    <div class="out">
      <div class="oh">
        <span class="ot">Terminal</span>
        {#if status}<span class="st run" in:fade><span class="dot"></span>{status}</span>{/if}
        {#if result}
          <span class="st" class:bad={result.code !== 0} in:fade>
            {result.timeout ? 'Stopped after 3 minutes' : result.signal === 'SIGKILL' ? 'Stopped' : result.code === 137 ? 'Stopped: used 30 seconds of CPU' : result.compile ? 'Didn’t compile' : `Exited with ${result.code}`} · {secs(result.ms)}
          </span>
        {/if}
        <span class="grow"></span>
        {#if failed}<button class="fixb" onclick={fixWithAssist} in:fade><Sparkles size={13} /> Fix with assistant</button>{/if}
        <button class="icon-btn" use:tip={'Clear'} onclick={() => ((chunks = []), (result = null))}><Eraser size={14} /></button>
      </div>
      <div class="tb">
        {#if !chunks.length && !runId}
          <div class="hint">Press <kbd>Ctrl</kbd> <kbd>Enter</kbd> to run. Programs run on Veil's server with no internet access.</div>
        {:else}
          <Terminal {chunks} running={!!runId} oninput={send} />
        {/if}
      </div>
    </div>
  </section>
  {#if assist}
    <CodeAssist bind:this={helper} system={SYSTEM} {context} {apply} actions={ACTIONS} onclose={() => (assist = false)} />
  {/if}
</div>

<style>
  .code {
    position: absolute;
    inset: 0;
    display: flex;
    background: var(--bg);
  }
  :global(body.resizing-v) {
    cursor: row-resize;
    user-select: none;
  }
  .files {
    width: 220px;
    flex: none;
    display: flex;
    flex-direction: column;
    background: color-mix(in srgb, var(--text) 2.5%, transparent);
  }
  .fh {
    display: flex;
    align-items: center;
    gap: 2px;
    height: 48px;
    padding: 0 8px 0 14px;
    font-weight: 650;
  }
  .fh > span:first-child {
    flex: 1;
  }
  .addw {
    position: relative;
  }
  .pick {
    position: absolute;
    top: 34px;
    right: 0;
    z-index: 20;
    width: 160px;
    padding: 5px;
    border-radius: 12px;
    background: var(--surface);
    border: 1px solid var(--line);
    box-shadow: 0 14px 30px -10px rgba(0, 0, 0, 0.5);
  }
  .pick button {
    display: flex;
    align-items: center;
    gap: 9px;
    width: 100%;
    padding: 7px 9px;
    border-radius: 8px;
    text-align: left;
  }
  .pick button:hover {
    background: var(--hover);
  }
  .pick em {
    margin-left: auto;
    font-style: normal;
    font-family: var(--mono);
    font-size: 11.5px;
    color: var(--faint);
  }
  .fn :global(svg) {
    flex: none;
    color: var(--faint);
  }
  .fl {
    flex: 1;
    overflow-y: auto;
    padding: 0 8px 8px;
  }
  .fr {
    position: relative;
    display: flex;
    align-items: center;
    border-radius: 9px;
  }
  .fr:hover {
    background: var(--hover);
  }
  .fr.on {
    background: color-mix(in srgb, var(--text) 9%, transparent);
  }
  .fn {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    gap: 9px;
    height: 32px;
    padding: 0 9px;
    font-family: var(--mono);
    font-size: 12.5px;
    color: var(--muted);
    text-align: left;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .fr.on .fn {
    color: var(--text);
  }
  .fa {
    position: absolute;
    right: 4px;
    display: flex;
    gap: 1px;
    opacity: 0;
  }
  .fr:hover .fa {
    opacity: 1;
  }
  .fa button {
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    border-radius: 6px;
    background: var(--surface2);
    color: var(--muted);
  }
  .fa button:hover {
    color: var(--text);
  }
  .ren {
    flex: 1;
    height: 30px;
    padding: 0 8px;
    border-radius: 8px;
    background: var(--surface2);
    border: 1px solid var(--line);
    outline: none;
    font-family: var(--mono);
    font-size: 12.5px;
  }
  .main {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }
  .bar {
    display: flex;
    align-items: center;
    gap: 9px;
    height: 48px;
    flex: none;
    padding: 0 10px 0 14px;
    border-bottom: 1px solid var(--line);
  }
  .bar :global(.fi) {
    color: var(--faint);
  }
  .name {
    font-family: var(--mono);
    font-size: 13px;
  }
  .lang {
    height: 28px;
    padding: 0 6px;
    border-radius: 8px;
    background: var(--surface);
    border: 1px solid var(--line);
    font-size: 12px;
  }
  .grow {
    flex: 1;
  }
  .runb {
    display: grid;
    height: 32px;
    min-width: 84px;
    padding: 0 14px;
    border-radius: 10px;
    background: var(--text);
    color: var(--bg);
    font-weight: 600;
    overflow: hidden;
    transition:
      background var(--t),
      transform var(--t) var(--spring);
  }
  .runb span {
    grid-area: 1 / 1;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
  }
  .runb:active {
    transform: scale(0.95);
  }
  .runb.stop {
    background: var(--surface2);
    color: var(--text);
    box-shadow: inset 0 0 0 1px var(--line);
  }
  .ed {
    flex: 0 0 auto;
    min-height: 0;
    overflow: hidden;
  }
  .div {
    height: 6px;
    flex: none;
    cursor: row-resize;
    background: var(--line);
    background-clip: content-box;
    padding: 2.5px 0;
    transition: background-color var(--t-fast);
  }
  .div:hover {
    background-color: color-mix(in srgb, var(--text) 30%, transparent);
  }
  .out {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
  }
  .oh {
    display: flex;
    align-items: center;
    gap: 10px;
    height: 36px;
    flex: none;
    padding: 0 8px 0 14px;
    border-bottom: 1px solid var(--line);
    font-size: 12px;
  }
  .ot {
    font-weight: 650;
    color: var(--muted);
    text-transform: uppercase;
    letter-spacing: 0.05em;
    font-size: 11px;
  }
  .st {
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--text);
  }
  .st.bad {
    color: var(--muted);
  }
  .st.run {
    color: var(--muted);
  }
  .dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--text);
    animation: blink 1s ease-in-out infinite;
  }
  @keyframes blink {
    50% {
      opacity: 0.3;
    }
  }
  .tb {
    flex: 1;
    min-height: 0;
  }
  .hint {
    padding: 16px;
    color: var(--faint);
  }
  kbd {
    padding: 1px 6px;
    border-radius: 5px;
    background: var(--surface2);
    border: 1px solid var(--line);
    font-family: var(--mono);
    font-size: 11px;
  }
  .aib,
  .fixb {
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
  .fixb {
    height: 26px;
    padding: 0 10px;
    font-size: 12px;
    background: var(--text);
    color: var(--bg);
  }
</style>
