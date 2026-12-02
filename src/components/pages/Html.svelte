<script>
  // shroud://html: build a web page with HTML, CSS and JavaScript and watch it update as you type. The
  // preview is a sandboxed frame with no access to Shroud; its console shows below it.
  import { fly, fade, slide, scale } from 'svelte/transition';
  import { flip } from 'svelte/animate';
  import { cubicOut } from 'svelte/easing';
  import { syncedDoc } from '../../lib/account.svelte.js';
  import { toast } from '../../lib/state.svelte.js';
  import { tip } from '../../lib/tooltip.js';
  import Editor from '../ui/Editor.svelte';
  import CodeAssist from '../ui/CodeAssist.svelte';
  import { Sparkles, Wand2, Bug, Palette, BookOpen } from '@lucide/svelte';
  import { Plus, Trash2, Pencil, RotateCw, ExternalLink, Download, Columns2, Rows2, Maximize2, Minimize2, Terminal as TermIcon, X, PanelLeftClose, PanelLeft, ChevronDown } from '@lucide/svelte';

  // Plain starters: a dark page and readable text, nothing more.
  const BASE_CSS = `body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  background: #0c0d12;
  color: #e9e9f1;
  font: 16px/1.6 system-ui, sans-serif;
}
`;
  const TEMPLATES = {
    blank: {
      name: 'Blank',
      html: '<main>\n  <h1>Hello</h1>\n  <p>Start building here.</p>\n</main>\n',
      css: BASE_CSS + `h1 {
  margin: 0;
  font-size: 32px;
  font-weight: 600;
  letter-spacing: -0.02em;
}
p {
  margin: 6px 0 0;
  color: #9c9eb0;
}
`,
      js: '',
    },
    landing: {
      name: 'Landing page',
      html: '<main>\n  <h1>Something new</h1>\n  <p>One line about what it is.</p>\n  <button id="go">Get started</button>\n</main>\n',
      css: BASE_CSS + `main {
  max-width: 480px;
  padding: 24px;
  text-align: center;
}
h1 {
  margin: 0;
  font-size: 44px;
  font-weight: 650;
  letter-spacing: -0.03em;
}
p {
  margin: 10px 0 28px;
  color: #9c9eb0;
}
button {
  padding: 12px 22px;
  border: 0;
  border-radius: 12px;
  background: #e9e9f1;
  color: #0c0d12;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}
`,
      js: `document.getElementById("go").addEventListener("click", () => {
  console.log("Clicked");
});
`,
    },
    canvas: {
      name: 'Canvas',
      html: '<canvas id="c"></canvas>\n',
      css: `html, body {
  margin: 0;
  height: 100%;
  background: #0c0d12;
}
canvas {
  display: block;
  width: 100%;
  height: 100%;
}
`,
      js: `const c = document.getElementById("c");
const x = c.getContext("2d");

function frame(t) {
  c.width = innerWidth;
  c.height = innerHeight;
  x.fillStyle = "#e9e9f1";
  x.beginPath();
  x.arc(innerWidth / 2 + Math.cos(t / 600) * 80, innerHeight / 2 + Math.sin(t / 600) * 80, 6, 0, Math.PI * 2);
  x.fill();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
`,
    },
  };
  const make = (t = 'blank', n = 1) => ({ id: crypto.randomUUID().slice(0, 8), name: n > 1 ? `Project ${n}` : TEMPLATES[t].name === 'Blank' ? 'My page' : TEMPLATES[t].name, html: TEMPLATES[t].html, css: TEMPLATES[t].css, js: TEMPLATES[t].js, updated: Date.now() });

  const doc = syncedDoc('html', { projects: [make('blank')], current: null });
  // A project still holding one of the old starter pages, untouched, becomes the new blank one.
  const OLD = ['<main>\n  <div class="mark">', '<main>\n  <h1>Something <span>new</span></h1>', '<main class="card">\n  <h1>Hello</h1>', '<h1>Hello!</h1>'];
  $effect(() => {
    if (!doc.ready) return;
    for (const x of doc.data.projects) {
      if (OLD.some((o) => x.html.startsWith(o))) Object.assign(x, { name: x.name === 'Landing page' ? 'My page' : x.name, html: TEMPLATES.blank.html, css: TEMPLATES.blank.css, js: '' });
    }
  });
  const projects = $derived(doc.data.projects);
  const p = $derived(projects.find((x) => x.id === doc.data.current) ?? projects[0]);

  let tab = $state('html');
  let layout = $state(localStorage.getItem('shroud:html-layout') || 'side');
  let full = $state(false);
  let auto = $state(true);
  let side = $state(false);
  let consoleOpen = $state(false);
  let logs = $state([]);

  /* ----- the assistant: it sees all three files and the console, and can rewrite any of them ----- */
  let assist = $state(false);
  let helper = $state();
  const SYSTEM = `You are the assistant in Veil's HTML app, where someone builds a web page from three files (HTML, CSS, JS) with a live preview. The preview has no access to the network except normal web requests. Be brief. When you change the page, explain it in a sentence or two, then give the COMPLETE new contents of every file you changed, each in its own fenced block tagged html, css or js (the HTML file is only what goes inside <body>; the CSS and JS are separate files, so don't put <style> or <script> tags in the HTML). Leave out files you didn't change. Never use emoji.`;
  function context() {
    if (!p) return '';
    const errs = logs.filter((l) => l.l === 'error' || l.l === 'warn').slice(-15).map((l) => `${l.l}: ${l.t}`).join('\n');
    const fence = (k, v) => '```' + k + '\n' + v + '\n```';
    return `The project "${p.name}":\n\n${fence('html', p.html)}\n\n${fence('css', p.css)}\n\n${fence('js', p.js)}` + (errs ? `\n\nThe preview's console shows:\n${errs}` : '');
  }
  function apply(answer) {
    const re = /```(html|css|js|javascript)\n([\s\S]*?)```/g;
    let m;
    let n = 0;
    while ((m = re.exec(answer))) {
      const k = m[1] === 'javascript' ? 'js' : m[1];
      p[k] = m[2].replace(/\n?$/, '\n');
      n++;
    }
    if (!n) throw new Error('No HTML, CSS or JS in that answer.');
    p.updated = Date.now();
    rerun();
    toast(`Updated ${n} file${n > 1 ? 's' : ''}`, { icon: 'check' });
  }
  const ACTIONS = [
    { label: 'Build a page from a description', icon: Wand2, prompt: () => 'Ask me (in one short question) what page I want built.' },
    { label: 'Fix the errors', icon: Bug, prompt: () => 'Fix the errors in this page (see the console), and anything else broken.' },
    { label: 'Make it look better', icon: Palette, prompt: () => 'Restyle this page so it looks polished and modern, keeping the content and behaviour.' },
    { label: 'Explain how it works', icon: BookOpen, prompt: () => 'Explain how this page works, file by file, for someone learning.' },
  ];
  let picking = $state(false);
  let renaming = $state(null);
  let srcdoc = $state('');
  let frameKey = $state(0);
  $effect(() => localStorage.setItem('shroud:html-layout', layout));

  // Caught console calls and errors come back from the frame by postMessage.
  const PROBE = `<script>(function(){var send=function(l,a){try{parent.postMessage({__shroudHtml:1,l:l,a:[].map.call(a,function(v){try{return typeof v==='object'?JSON.stringify(v,null,1):String(v)}catch(e){return String(v)}})},'*')}catch(e){}};['log','info','warn','error','debug'].forEach(function(k){var o=console[k];console[k]=function(){send(k,arguments);o.apply(console,arguments)}});addEventListener('error',function(e){send('error',[e.message+(e.lineno?' (line '+e.lineno+')':'')])});addEventListener('unhandledrejection',function(e){send('error',['Unhandled promise: '+(e.reason&&e.reason.message||e.reason)])})})()<\/script>`;
  // Errors report lines in the whole page; this many lines come before the JS tab's first line.
  let jsOffset = 0;
  const build = (x) => {
    const before = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${PROBE}<style>${x.css}</style></head><body>${x.html}<script>`;
    jsOffset = before.split('\n').length - 1;
    return before + `${x.js.replace(/<\/script/gi, '<\\/script')}<\/script></body></html>`;
  };

  $effect(() => {
    if (!p) return;
    const html = build(p);
    if (!auto && srcdoc) return;
    const t = setTimeout(() => {
      logs = [];
      srcdoc = html;
    }, 350);
    return () => clearTimeout(t);
  });
  function rerun() {
    logs = [];
    srcdoc = build(p);
    frameKey++;
  }

  $effect(() => {
    const on = (e) => {
      if (!e.data?.__shroudHtml) return;
      logs.push({ l: e.data.l, t: e.data.a.join(' ').replace(/\(line (\d+)\)$/, (_, n) => (n - jsOffset > 0 ? `(JS line ${n - jsOffset})` : `(line ${n})`)) });
      if (logs.length > 500) logs.splice(0, logs.length - 500);
      if (e.data.l === 'error') consoleOpen = true;
    };
    addEventListener('message', on);
    return () => removeEventListener('message', on);
  });

  function add(t) {
    picking = false;
    const x = make(t, projects.length + 1);
    x.name = TEMPLATES[t].name === 'Blank' ? `Project ${projects.length + 1}` : TEMPLATES[t].name;
    doc.data.projects = [...projects, x];
    doc.data.current = x.id;
  }
  function remove(x) {
    if (projects.length === 1) return toast('Keep at least one project');
    doc.data.projects = projects.filter((y) => y.id !== x.id);
    if (doc.data.current === x.id) doc.data.current = doc.data.projects[0].id;
  }
  function finishRename() {
    const r = renaming;
    renaming = null;
    const x = projects.find((y) => y.id === r?.id);
    if (x && r.name.trim()) x.name = r.name.trim();
  }
  const setField = (k) => (v) => {
    if (p && p[k] !== v) {
      p[k] = v;
      p.updated = Date.now();
    }
  };
  const fileName = () => (p.name.replace(/[^\w-]+/g, '-').toLowerCase() || 'page') + '.html';
  function download() {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([build(p).replace(PROBE, '')], { type: 'text/html' }));
    a.download = fileName();
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  function openWindow() {
    const url = URL.createObjectURL(new Blob([build(p).replace(PROBE, '')], { type: 'text/html' }));
    window.open(url, '_blank', 'noopener');
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
  }
  const errors = $derived(logs.filter((l) => l.l === 'error').length);
</script>

<svelte:window onpointerdown={(e) => picking && !e.target.closest?.('.pick, .addb') && (picking = false)} onkeydown={(e) => e.key === 'Escape' && full && (full = false)} />

<div class="hp">
  {#if side}
    <aside class="projects" transition:fly={{ x: -20, duration: 260, easing: cubicOut }}>
      <div class="ph">
        <span>Projects</span>
        <span class="addw">
          <button class="icon-btn addb" use:tip={'New project'} onclick={() => (picking = !picking)}><Plus size={16} /></button>
          {#if picking}
            <div class="pick" transition:fly={{ y: -4, duration: 160 }}>
              {#each Object.entries(TEMPLATES) as [k, t] (k)}<button onclick={() => add(k)}>{t.name}</button>{/each}
            </div>
          {/if}
        </span>
        <button class="icon-btn" use:tip={'Hide projects'} onclick={() => (side = false)}><PanelLeftClose size={15} /></button>
      </div>
      <div class="pl">
        {#each projects as x (x.id)}
          <div class="pr" class:on={x.id === p?.id} animate:flip={{ duration: 220 }} transition:slide={{ duration: 180 }}>
            {#if renaming?.id === x.id}
              <!-- svelte-ignore a11y_autofocus -->
              <input class="ren" bind:value={renaming.name} autofocus onblur={finishRename} onkeydown={(e) => (e.key === 'Enter' ? finishRename() : e.key === 'Escape' && (renaming = null))} />
            {:else}
              <button class="pn" onclick={() => (doc.data.current = x.id)} ondblclick={() => (renaming = { id: x.id, name: x.name })}>{x.name}</button>
              <span class="pa">
                <button use:tip={'Rename'} onclick={() => (renaming = { id: x.id, name: x.name })}><Pencil size={12} /></button>
                <button use:tip={'Delete'} onclick={() => remove(x)}><Trash2 size={12} /></button>
              </span>
            {/if}
          </div>
        {/each}
      </div>
    </aside>
  {/if}

  <section class="work">
    <header class="bar">
      {#if !side}<button class="icon-btn" use:tip={'Projects'} onclick={() => (side = true)}><PanelLeft size={15} /></button>{/if}
      <span class="pname">{p?.name}</span>
      <span class="grow"></span>
      <label class="auto"><input type="checkbox" bind:checked={auto} /> Live</label>
      <button class="icon-btn" use:tip={'Run again'} onclick={rerun}><RotateCw size={15} /></button>
      <span class="sep"></span>
      <button class="icon-btn" class:on={layout === 'side'} use:tip={'Side by side'} onclick={() => (layout = 'side')}><Columns2 size={15} /></button>
      <button class="icon-btn" class:on={layout === 'stack'} use:tip={'Stacked'} onclick={() => (layout = 'stack')}><Rows2 size={15} /></button>
      <span class="sep"></span>
      <button class="icon-btn" use:tip={'Open in a new window'} onclick={openWindow}><ExternalLink size={15} /></button>
      <button class="icon-btn" use:tip={'Download'} onclick={download}><Download size={15} /></button>
      <button class="aib" class:on={assist} onclick={() => (assist = !assist)}><Sparkles size={14} /> Assist</button>
    </header>

    <div class="panes" class:stack={layout === 'stack'}>
      <div class="edpane">
        <div class="tabs">
          {#each [['html', 'HTML'], ['css', 'CSS'], ['js', 'JS']] as [k, label] (k)}
            <button class:on={tab === k} onclick={() => (tab = k)}>{label}</button>
          {/each}
        </div>
        <div class="edbox">
          {#if p}
            {#key p.id + tab}
              <Editor lang={tab} bind:value={() => p[tab], setField(tab)} onrun={rerun} />
            {/key}
          {/if}
        </div>
      </div>
      <div class="viewpane" class:full>
        <div class="vh">
          <span class="vt">Preview</span>
          <button class="icon-btn" use:tip={full ? 'Exit full screen' : 'Full screen'} onclick={() => (full = !full)}>{#if full}<Minimize2 size={14} />{:else}<Maximize2 size={14} />{/if}</button>
        </div>
        {#key frameKey}
          <iframe title="Preview" {srcdoc} sandbox="allow-scripts allow-modals allow-forms allow-popups allow-pointer-lock" in:fade={{ duration: 200 }}></iframe>
        {/key}
        <div class="console" class:open={consoleOpen}>
          <button class="ch" onclick={() => (consoleOpen = !consoleOpen)}>
            <TermIcon size={13} /> Console
            {#if logs.length}<em class:bad={errors}>{errors ? `${errors} error${errors > 1 ? 's' : ''}` : logs.length}</em>{/if}
            <ChevronDown size={13} class={consoleOpen ? 'cv' : 'cv up'} />
          </button>
          {#if consoleOpen}
            <div class="cl" transition:slide={{ duration: 200 }}>
              {#each logs as l, i (i)}
                <div class="ll {l.l}">{l.t}</div>
              {:else}
                <div class="ll empty">Nothing logged.</div>
              {/each}
            </div>
          {/if}
        </div>
      </div>
    </div>
  </section>
  {#if assist}
    <CodeAssist bind:this={helper} system={SYSTEM} {context} {apply} actions={ACTIONS} placeholder="Describe a page, or a change to this one" onclose={() => (assist = false)} />
  {/if}
</div>

<style>
  .hp {
    position: absolute;
    inset: 0;
    display: flex;
    background: var(--bg);
  }
  .projects {
    width: 210px;
    flex: none;
    display: flex;
    flex-direction: column;
    background: var(--chrome-solid);
    border-right: 1px solid var(--line);
  }
  .ph {
    display: flex;
    align-items: center;
    gap: 2px;
    height: 48px;
    padding: 0 8px 0 14px;
    font-weight: 650;
  }
  .ph > span:first-child {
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
    width: 170px;
    padding: 5px;
    border-radius: 12px;
    background: var(--surface);
    border: 1px solid var(--line);
    box-shadow: 0 14px 30px -10px rgba(0, 0, 0, 0.5);
  }
  .pick button {
    display: block;
    width: 100%;
    padding: 7px 9px;
    border-radius: 8px;
    text-align: left;
  }
  .pick button:hover {
    background: var(--hover);
  }
  .pl {
    flex: 1;
    overflow-y: auto;
    padding: 0 8px 8px;
  }
  .pr {
    position: relative;
    display: flex;
    align-items: center;
    border-radius: 9px;
  }
  .pr:hover {
    background: var(--hover);
  }
  .pr.on {
    background: color-mix(in srgb, var(--text) 9%, transparent);
  }
  .pn {
    flex: 1;
    min-width: 0;
    height: 32px;
    padding: 0 10px;
    text-align: left;
    color: var(--muted);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .pr.on .pn {
    color: var(--text);
  }
  .pa {
    position: absolute;
    right: 4px;
    display: flex;
    gap: 1px;
    opacity: 0;
  }
  .pr:hover .pa {
    opacity: 1;
  }
  .pa button {
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    border-radius: 6px;
    background: var(--surface2);
    color: var(--muted);
  }
  .ren {
    flex: 1;
    height: 30px;
    padding: 0 8px;
    border-radius: 8px;
    background: var(--surface2);
    border: 1px solid var(--line);
    outline: none;
  }
  .work {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }
  .bar {
    display: flex;
    align-items: center;
    gap: 4px;
    height: 48px;
    flex: none;
    padding: 0 10px 0 14px;
    border-bottom: 1px solid var(--line);
  }
  .pname {
    font-weight: 600;
    margin-left: 4px;
  }
  .grow {
    flex: 1;
  }
  .sep {
    width: 1px;
    height: 18px;
    margin: 0 4px;
    background: var(--line);
  }
  .auto {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-right: 6px;
    font-size: 12.5px;
    color: var(--muted);
  }
  .auto input {
    accent-color: var(--text);
  }
  .panes {
    flex: 1;
    min-height: 0;
    display: flex;
  }
  .panes.stack {
    flex-direction: column;
  }
  .edpane,
  .viewpane {
    flex: 1;
    min-width: 0;
    min-height: 0;
    display: flex;
    flex-direction: column;
  }
  .edpane {
    border-right: 1px solid var(--line);
  }
  .stack .edpane {
    border-right: 0;
    border-bottom: 1px solid var(--line);
  }
  .tabs {
    display: flex;
    gap: 2px;
    padding: 6px 8px 0;
    flex: none;
  }
  .tabs button {
    display: flex;
    align-items: center;
    gap: 7px;
    height: 32px;
    padding: 0 14px;
    border-radius: 9px 9px 0 0;
    color: var(--muted);
    font-family: var(--mono);
    font-size: 12px;
    font-weight: 600;
    transition: background var(--t-fast), color var(--t-fast);
  }
  .tabs button.on {
    background: var(--surface);
    color: var(--text);
  }
  .tabs i {
    width: 7px;
    height: 7px;
    border-radius: 50%;
  }
  .edbox {
    flex: 1;
    min-height: 0;
    background: var(--surface);
  }
  .viewpane {
    position: relative;
    background: var(--surface);
  }
  .viewpane.full {
    position: absolute;
    inset: 0;
    z-index: 50;
    animation: grow 300ms var(--ease);
  }
  @keyframes grow {
    from {
      transform: scale(0.96);
      opacity: 0;
    }
  }
  .vh {
    display: flex;
    align-items: center;
    gap: 10px;
    height: 38px;
    flex: none;
    padding: 0 8px 0 12px;
    border-bottom: 1px solid var(--line);
  }
  .dots {
    display: flex;
    gap: 5px;
  }
  .dots i {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: var(--raised);
  }
  .vt {
    flex: 1;
    font-size: 12px;
    color: var(--muted);
  }
  iframe {
    flex: 1;
    min-height: 0;
    width: 100%;
    border: 0;
    background: #fff;
  }
  .console {
    flex: none;
    border-top: 1px solid var(--line);
    background: var(--bg);
  }
  .ch {
    display: flex;
    align-items: center;
    gap: 7px;
    width: 100%;
    height: 32px;
    padding: 0 12px;
    font-size: 12px;
    color: var(--muted);
  }
  .ch em {
    font-style: normal;
    font-size: 11px;
    padding: 1px 7px;
    border-radius: 99px;
    background: var(--surface2);
  }
  .ch em.bad {
    background: color-mix(in srgb, #ff6b6b 22%, transparent);
    color: #ffb1b7;
  }
  .ch :global(.cv) {
    margin-left: auto;
    transition: transform var(--t) var(--spring);
  }
  .ch :global(.cv.up) {
    transform: rotate(180deg);
  }
  .cl {
    max-height: 180px;
    overflow-y: auto;
    padding: 0 0 6px;
    font-family: var(--mono);
    font-size: 12px;
  }
  .ll {
    padding: 3px 12px;
    white-space: pre-wrap;
    word-break: break-word;
    border-top: 1px solid color-mix(in srgb, var(--line) 60%, transparent);
  }
  .ll.warn {
    color: #ffd97a;
    background: color-mix(in srgb, #ffd35c 6%, transparent);
  }
  .ll.error {
    color: #ff9da6;
    background: color-mix(in srgb, #ff6b6b 7%, transparent);
  }
  .ll.empty {
    color: var(--faint);
  }
  .aib {
    display: flex;
    align-items: center;
    gap: 7px;
    height: 32px;
    margin-left: 6px;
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
</style>
