// The assistant's hands: tools that read and drive the pages in Shroud's tabs. Pages are proxied onto
// Shroud's own origin, so their documents are reachable directly.
import { session, settings } from './state.svelte.js';
import { activeTab, peekLive, navigate, newTab, activate, closeTab, isBookmarked, toggleBookmark } from './tabs.svelte.js';
import { frames, frameAction } from './frames.js';
import { HOME, resolveInput, displayUrl } from './url.js';
import { isInternal } from './pages.js';

export const TOOLS = [
  {
    name: 'open',
    description: 'Open a web address in the current tab (or a new tab). Waits for the page to load.',
    parameters: { url: { type: 'string', description: 'Full URL or domain' }, new_tab: { type: 'boolean' } },
    required: ['url'],
  },
  {
    name: 'search',
    description: "Search the web with the user's search engine in the current tab.",
    parameters: { query: { type: 'string' } },
    required: ['query'],
  },
  {
    name: 'read_page',
    description:
      'Read the current page as text. Links, buttons and fields are numbered like [12]; use those numbers with click and type. Long pages come in parts: pass part to read further.',
    parameters: { part: { type: 'integer', description: 'Part number, from 1' } },
  },
  {
    name: 'click',
    description: 'Click a numbered element from the latest read_page.',
    parameters: { element: { type: 'integer' } },
    required: ['element'],
  },
  {
    name: 'type',
    description: 'Type text into a numbered field from the latest read_page, replacing what is there. Set submit to press Enter afterwards.',
    parameters: { element: { type: 'integer' }, text: { type: 'string' }, submit: { type: 'boolean' } },
    required: ['element', 'text'],
  },
  {
    name: 'scroll',
    description: 'Scroll the current page.',
    parameters: { direction: { type: 'string', enum: ['up', 'down', 'top', 'bottom'] } },
    required: ['direction'],
  },
  { name: 'back', description: 'Go back to the previous page in the current tab.', parameters: {} },
  { name: 'list_tabs', description: 'List the open tabs with their numbers, titles and addresses.', parameters: {} },
  {
    name: 'switch_tab',
    description: 'Switch to a tab by its number from list_tabs.',
    parameters: { tab: { type: 'integer' } },
    required: ['tab'],
  },
  {
    name: 'close_tab',
    description: 'Close a tab by its number from list_tabs, or the current tab if no number is given.',
    parameters: { tab: { type: 'integer' } },
  },
  { name: 'bookmark_page', description: "Add the current page to the user's bookmarks.", parameters: {} },
].map((t) => ({
  type: 'function',
  function: { name: t.name, description: t.description, parameters: { type: 'object', properties: t.parameters, required: t.required ?? [] } },
}));

// What the step shows in the chat while it runs.
export function describe(name, a = {}) {
  switch (name) {
    case 'open':
      return `Opening ${displayUrl(resolveInput(String(a.url ?? '')) ?? String(a.url ?? ''))}`;
    case 'search':
      return `Searching for “${a.query}”`;
    case 'read_page':
      return a.part > 1 ? `Reading the page (part ${a.part})` : 'Reading the page';
    case 'click':
      return `Clicking ${labels.get(a.element) ? `“${labels.get(a.element)}”` : `element ${a.element}`}`;
    case 'type':
      return `Typing “${String(a.text ?? '').slice(0, 40)}”`;
    case 'scroll':
      return `Scrolling ${a.direction}`;
    case 'back':
      return 'Going back';
    case 'list_tabs':
      return 'Looking at your tabs';
    case 'switch_tab':
      return `Switching to tab ${a.tab}`;
    case 'close_tab':
      return a.tab ? `Closing tab ${a.tab}` : 'Closing the tab';
    case 'bookmark_page':
      return 'Bookmarking the page';
    default:
      return name;
  }
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function waitForPage(id, timeout = 25000) {
  const t0 = Date.now();
  await sleep(350);
  while (Date.now() - t0 < timeout) {
    const l = peekLive(id);
    if (l.error) return;
    if (!l.loading && l.painted) break;
    await sleep(200);
  }
  await sleep(400);
}

function current() {
  const tab = activeTab();
  if (!tab || isInternal(tab.url)) return { tab, doc: null };
  const f = frames.get(tab.id);
  let doc = null;
  try {
    doc = f?.iframe.contentDocument ?? null;
  } catch {}
  return { tab, frame: f, doc };
}

function where() {
  const tab = activeTab();
  if (!tab || tab.url === HOME) return 'Now on the new tab page.';
  if (isInternal(tab.url)) return `Now on Shroud's ${tab.title} page.`;
  const l = peekLive(tab.id);
  if (l.error) return `The page did not load: ${l.error === 'blocked' ? 'the network blocked it' : l.error}`;
  return `Now on “${tab.title || displayUrl(tab.url)}” (${tab.url}).`;
}

// The page as text, with interactive elements numbered and tagged so click/type can find them again.
const SKIP = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE', 'SVG', 'CANVAS', 'IFRAME', 'OBJECT', 'HEAD']);
const BLOCK = /^(P|DIV|SECTION|ARTICLE|MAIN|HEADER|FOOTER|NAV|ASIDE|LI|UL|OL|TR|TABLE|FORM|H[1-6]|BR|HR|BLOCKQUOTE|PRE|FIGURE|DL|DT|DD)$/;
const labels = new Map();
let pages = [];

function interactive(el) {
  const tag = el.tagName;
  if (tag === 'A' && el.hasAttribute('href')) return 'link';
  if (tag === 'BUTTON' || (tag === 'INPUT' && /^(button|submit|reset|image)$/i.test(el.type))) return 'button';
  if (tag === 'INPUT') return el.type === 'checkbox' || el.type === 'radio' ? el.type : el.type === 'hidden' ? null : 'field';
  if (tag === 'TEXTAREA') return 'field';
  if (tag === 'SELECT') return 'select';
  if (tag === 'SUMMARY') return 'button';
  const role = el.getAttribute('role');
  if (role === 'button' || role === 'link' || role === 'tab' || role === 'menuitem' || role === 'checkbox' || role === 'option') return role;
  if (el.isContentEditable && !el.parentElement?.isContentEditable) return 'field';
  return null;
}

function labelOf(el, frame) {
  const t = (s) => String(s || '').replace(/\s+/g, ' ').trim();
  let label = t(el.getAttribute('aria-label')) || t(el.innerText) || t(el.value) || t(el.placeholder) || t(el.title) || t(el.querySelector?.('img')?.alt) || t(el.name);
  if (label.length > 80) label = label.slice(0, 77) + '…';
  if (el.tagName === 'A') {
    const to = frame?.decode(el.href);
    if (to && /^https?:/.test(to)) label += ` → ${displayUrl(to).slice(0, 70)}`;
  }
  return label;
}

function snapshot(doc, frame) {
  for (const el of doc.querySelectorAll('[data-shroud-ai]')) el.removeAttribute('data-shroud-ai');
  labels.clear();
  let n = 0;
  let out = '';
  const nl = () => {
    if (out && !out.endsWith('\n')) out += '\n';
  };
  const walk = (node) => {
    if (out.length > 200_000) return;
    if (node.nodeType === 3) {
      const text = node.data.replace(/\s+/g, ' ');
      if (text.trim()) out += out.endsWith('\n') ? text.trimStart() : text;
      return;
    }
    if (node.nodeType !== 1) return;
    const el = node;
    if (SKIP.has(el.tagName.toUpperCase())) return;
    if (el.checkVisibility && !el.checkVisibility({ visibilityProperty: true, opacityProperty: false })) return;
    const kind = interactive(el);
    if (kind) {
      n++;
      el.setAttribute('data-shroud-ai', String(n));
      const label = labelOf(el, frame);
      labels.set(n, label.split(' → ')[0]);
      let extra = '';
      if (kind === 'field' && el.value) extra = ` = "${String(el.value).slice(0, 60)}"`;
      if ((kind === 'checkbox' || kind === 'radio') && el.checked) extra = ' (checked)';
      if (kind === 'select') extra = ` = "${el.selectedOptions?.[0]?.text ?? ''}"`;
      out += ` [${n}] ${kind}: ${label}${extra} `;
      return;
    }
    const block = BLOCK.test(el.tagName);
    if (block) nl();
    if (/^H[1-6]$/.test(el.tagName)) out += '#'.repeat(+el.tagName[1]) + ' ';
    if (el.tagName === 'LI') out += '- ';
    if (el.tagName === 'IMG' && el.alt) out += `[image: ${el.alt}] `;
    for (const c of el.childNodes) walk(c);
    if (el.shadowRoot) for (const c of el.shadowRoot.childNodes) walk(c);
    if (block) nl();
  };
  walk(doc.body);
  const text = out.replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim();
  const SIZE = 9000;
  pages = [];
  for (let i = 0; i < text.length; i += SIZE) pages.push(text.slice(i, i + SIZE));
  return pages;
}

function setValue(el, value) {
  const win = el.ownerDocument.defaultView;
  if (el.isContentEditable) {
    el.focus();
    el.ownerDocument.execCommand('selectAll');
    el.ownerDocument.execCommand('insertText', false, value);
    return;
  }
  const proto = el.tagName === 'TEXTAREA' ? win.HTMLTextAreaElement.prototype : el.tagName === 'SELECT' ? win.HTMLSelectElement.prototype : win.HTMLInputElement.prototype;
  const setter = Object.getOwnPropertyDescriptor(proto, 'value')?.set;
  el.focus();
  if (el.tagName === 'SELECT') {
    const opt = [...el.options].find((o) => o.text.trim().toLowerCase() === value.toLowerCase() || o.value === value);
    if (opt) setter.call(el, opt.value);
  } else setter ? setter.call(el, value) : (el.value = value);
  el.dispatchEvent(new win.Event('input', { bubbles: true }));
  el.dispatchEvent(new win.Event('change', { bubbles: true }));
}

function find(doc, n) {
  const el = doc?.querySelector(`[data-shroud-ai="${Number(n)}"]`);
  if (!el) throw new Error(`There is no element ${n} on the page now. Call read_page again.`);
  return el;
}

// Runs one tool call; always resolves to text for the model.
export async function runTool(name, a = {}) {
  try {
    switch (name) {
      case 'open': {
        const url = resolveInput(String(a.url ?? ''));
        if (!url) return 'That is not a web address.';
        if (a.new_tab || !activeTab()) newTab(url);
        else navigate(session.activeId, url);
        await waitForPage(session.activeId);
        return where();
      }
      case 'search': {
        const url = resolveInput(String(a.query ?? ''), settings.search.engine);
        if (!activeTab()) newTab(url);
        else navigate(session.activeId, url);
        await waitForPage(session.activeId);
        return where();
      }
      case 'read_page': {
        const { tab, doc, frame } = current();
        if (!doc?.body) return tab ? 'The current tab is the new tab page; open a site first.' : 'No tab is open.';
        const part = Math.max(1, Number(a.part) || 1);
        if (part === 1 || !pages.length) snapshot(doc, frame);
        if (!pages.length) return `${where()}\nThe page has no readable text.`;
        const body = pages[part - 1];
        if (!body) return `The page has only ${pages.length} part(s).`;
        return `${where()}\nPart ${part} of ${pages.length}.\n\n${body}`;
      }
      case 'click': {
        const { doc } = current();
        const el = find(doc, a.element);
        el.scrollIntoView({ block: 'center', behavior: 'instant' });
        const before = activeTab()?.url;
        el.focus?.();
        el.click();
        await sleep(700);
        if (peekLive(session.activeId).loading || activeTab()?.url !== before) await waitForPage(session.activeId);
        return `Clicked. ${where()}`;
      }
      case 'type': {
        const { doc } = current();
        const el = find(doc, a.element);
        el.scrollIntoView({ block: 'center', behavior: 'instant' });
        setValue(el, String(a.text ?? ''));
        if (a.submit) {
          const win = el.ownerDocument.defaultView;
          const opts = { key: 'Enter', code: 'Enter', keyCode: 13, which: 13, bubbles: true, cancelable: true };
          const go = el.dispatchEvent(new win.KeyboardEvent('keydown', opts));
          el.dispatchEvent(new win.KeyboardEvent('keypress', opts));
          el.dispatchEvent(new win.KeyboardEvent('keyup', opts));
          if (go && el.form) el.form.requestSubmit ? el.form.requestSubmit() : el.form.submit();
          await sleep(700);
          await waitForPage(session.activeId);
        }
        return `Typed. ${where()}`;
      }
      case 'scroll': {
        const { doc } = current();
        if (!doc) return 'Nothing to scroll.';
        const win = doc.defaultView;
        const h = win.innerHeight * 0.85;
        const by = { up: -h, down: h }[a.direction];
        if (by) win.scrollBy({ top: by, behavior: 'smooth' });
        else win.scrollTo({ top: a.direction === 'top' ? 0 : doc.documentElement.scrollHeight, behavior: 'smooth' });
        await sleep(500);
        return `Scrolled ${a.direction}.`;
      }
      case 'back':
        frameAction('back');
        await waitForPage(session.activeId);
        return where();
      case 'list_tabs':
        return session.tabs.map((t, i) => `${i + 1}. ${t.id === session.activeId ? '(current) ' : ''}${t.url === HOME ? 'New tab' : `${t.title || ''} — ${t.url}`}`).join('\n') || 'No tabs.';
      case 'switch_tab': {
        const t = session.tabs[Number(a.tab) - 1];
        if (!t) return 'No tab with that number.';
        activate(t.id);
        await sleep(300);
        return where();
      }
      case 'close_tab': {
        const t = a.tab ? session.tabs[Number(a.tab) - 1] : activeTab();
        if (!t) return 'No tab with that number.';
        closeTab(t.id);
        await sleep(200);
        return `Closed “${t.title || displayUrl(t.url)}”. ${where()}`;
      }
      case 'bookmark_page': {
        const t = activeTab();
        if (!t || isInternal(t.url)) return 'The current tab has no page to bookmark.';
        if (isBookmarked(t.url)) return 'That page is already bookmarked.';
        toggleBookmark(t);
        return `Bookmarked “${t.title || displayUrl(t.url)}”.`;
      }
      default:
        return `Unknown tool ${name}.`;
    }
  } catch (e) {
    return `Failed: ${e.message || e}`;
  }
}

// One line about where the user is, for the assistant's instructions.
export function context() {
  const tab = activeTab();
  if (!tab || tab.url === HOME) return 'The user is on the new tab page.';
  return `The user is looking at “${tab.title || displayUrl(tab.url)}” (${tab.url}).`;
}
