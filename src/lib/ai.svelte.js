// The assistant's conversation. Answers stream in as parts (thinking, text, browser steps) so the panel can
// show them in order; tool calls loop until the model answers in words.
import { settings } from './state.svelte.js';
import { aiStream } from './engines.js';
import { TOOLS, runTool, describe, context } from './browse.js';
import { EVERYDAY, isEveryday, runEveryday, describeEveryday } from './aitools.js';

export const chat = $state({ items: [], busy: false });
let api = [];
let ctrl = null;
const MAX_ROUNDS = 16;

function system() {
  const now = new Date();
  return [
    "You are the assistant built into Shroud, a private web browser that runs inside a browser tab.",
    `Today is ${now.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}, ${now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}.`,
    context(),
    'Use your tools rather than guessing: calculate for any arithmetic, get_time for the time or date anywhere, convert_units, dates, random, timer, weather, currency, define, and read_url to fetch a page or API without touching the user’s tabs (for quick lookups or a search results page like https://html.duckduckgo.com/html/?q=...).',
    settings.ai.browse
      ? 'You can also use the browser with your tools: open pages, search, read the current page, click, type, scroll, go back and switch tabs. Call read_page before clicking or typing, to get element numbers. When the user asks about "this page", read it first. Work step by step and stop once you have what you need.'
      : 'You cannot control the user’s tabs in this conversation, but read_url still works.',
    'Answer concisely in Markdown. When you used web pages, name them with links.',
  ].join(' ');
}

export function stop() {
  ctrl?.abort();
}

export function reset() {
  stop();
  chat.items = [];
  api = [];
}

async function* readLines(stream, signal) {
  const reader = stream.pipeThrough(new TextDecoderStream()).getReader();
  signal.addEventListener('abort', () => reader.cancel().catch(() => {}), { once: true });
  let buf = '';
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    buf += value;
    let nl;
    while ((nl = buf.indexOf('\n')) >= 0) {
      const line = buf.slice(0, nl);
      buf = buf.slice(nl + 1);
      if (line.trim()) yield JSON.parse(line);
    }
  }
}

export async function send(text) {
  text = text.trim();
  if (!text || chat.busy) return;
  chat.items.push({ role: 'user', text });
  api.push({ role: 'user', content: text });
  chat.items.push({ role: 'assistant', parts: [], error: '', done: false, usage: null });
  const item = chat.items[chat.items.length - 1];
  chat.busy = true;
  ctrl = new AbortController();
  const signal = ctrl.signal;
  try {
    for (let round = 0; round < MAX_ROUNDS; round++) {
      const stream = await aiStream(
        { effort: settings.ai.effort, messages: [{ role: 'system', content: system() }, ...api], tools: settings.ai.browse ? [...EVERYDAY, ...TOOLS] : EVERYDAY },
        signal,
      );
      let reasoning = '';
      let answer = '';
      const calls = [];
      let think = null;
      let words = null;
      for await (const m of readLines(stream, signal)) {
        if (m.r) {
          if (!think) {
            item.parts.push({ kind: 'think', text: '', started: Date.now(), ms: 0, live: true });
            think = item.parts[item.parts.length - 1];
          }
          reasoning += m.r;
          think.text += m.r;
        }
        if (m.c) {
          if (think?.live) (think.live = false), (think.ms = Date.now() - think.started);
          if (!words) {
            item.parts.push({ kind: 'text', text: '' });
            words = item.parts[item.parts.length - 1];
          }
          answer += m.c;
          words.text += m.c;
        }
        if (m.t) {
          if (think?.live) (think.live = false), (think.ms = Date.now() - think.started);
          for (const f of m.t) {
            const c = (calls[f.i] ??= { id: '', name: '', args: '' });
            if (f.id) c.id = f.id;
            if (f.n) c.name += f.n;
            if (f.a) c.args += f.a;
          }
        }
        if (m.u) item.usage = { in: (item.usage?.in ?? 0) + m.u.in, out: (item.usage?.out ?? 0) + m.u.out };
      }
      if (think?.live) (think.live = false), (think.ms = Date.now() - think.started);
      if (signal.aborted) {
        api.push({ role: 'assistant', content: answer || '(stopped)' });
        break;
      }
      const real = calls.filter(Boolean);
      if (!real.length) {
        api.push({ role: 'assistant', content: answer });
        break;
      }
      api.push({
        role: 'assistant',
        content: answer,
        reasoning_content: reasoning,
        tool_calls: real.map((c) => ({ id: c.id, type: 'function', function: { name: c.name, arguments: c.args || '{}' } })),
      });
      for (const c of real) {
        let args = {};
        try {
          args = JSON.parse(c.args || '{}');
        } catch {}
        const everyday = isEveryday(c.name);
        item.parts.push({ kind: 'step', name: c.name, label: everyday ? describeEveryday(c.name, args) : describe(c.name, args), status: 'run' });
        const step = item.parts[item.parts.length - 1];
        const result = signal.aborted ? 'Stopped by the user.' : everyday ? await runEveryday(c.name, args, signal) : settings.ai.browse ? await runTool(c.name, args) : 'Browser control is turned off.';
        step.status = result.startsWith('Failed') ? 'err' : 'ok';
        api.push({ role: 'tool', tool_call_id: c.id, content: result.slice(0, 20000) });
      }
      if (signal.aborted) break;
    }
  } catch (e) {
    if (!signal.aborted) item.error = e.message || String(e);
    // A half-finished tool round would leave calls without results; end the turn cleanly instead.
    const last = api[api.length - 1];
    if (last?.role === 'assistant' && last.tool_calls) api.pop();
    if (api[api.length - 1]?.role === 'user') api.push({ role: 'assistant', content: item.parts.filter((p) => p.kind === 'text').map((p) => p.text).join('\n') || '(stopped)' });
  } finally {
    item.done = true;
    chat.busy = false;
    ctrl = null;
  }
}
