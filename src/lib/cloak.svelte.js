import { settings, ui, toast } from './state.svelte.js';
import { isInternal } from './pages.js';
import { activeTab } from './tabs.svelte.js';
import { HOME, displayUrl } from './url.js';
import { fileUrl } from './db.js';
import { asset } from './engines.js';
import { coverPage } from './covers.js';
import { piUrl } from './youtube.svelte.js';

// Titles are what the real sites show in a signed-in tab; icons are in src/assets/cloak, screenshots in server/covers.
export const PRESETS = [
  { id: 'classroom', name: 'Google Classroom', title: 'Home', url: 'https://classroom.google.com/' },
  { id: 'gmail', name: 'Gmail', title: 'Inbox - Gmail', url: 'https://mail.google.com/' },
  { id: 'google', name: 'Google', title: 'Google', url: 'https://www.google.com/' },
  { id: 'drive', name: 'Google Drive', title: 'My Drive - Google Drive', url: 'https://drive.google.com/' },
  { id: 'docs', name: 'Google Docs', title: 'Google Docs', url: 'https://docs.google.com/document/' },
  { id: 'slides', name: 'Google Slides', title: 'Google Slides', url: 'https://docs.google.com/presentation/' },
  { id: 'canvas', name: 'Canvas', title: 'Dashboard', url: 'https://canvas.instructure.com/' },
  { id: 'schoology', name: 'Schoology', title: 'Home | Schoology', url: 'https://app.schoology.com/home' },
  { id: 'clever', name: 'Clever', title: 'Clever | Portal', url: 'https://clever.com/' },
  { id: 'khan', name: 'Khan Academy', title: 'Khan Academy', url: 'https://www.khanacademy.org/' },
  { id: 'desmos', name: 'Desmos', title: 'Desmos | Graphing Calculator', url: 'https://www.desmos.com/calculator' },
  { id: 'wikipedia', name: 'Wikipedia', title: 'Wikipedia, the free encyclopedia', url: 'https://en.wikipedia.org/' },
];

// Real screenshots of the presets' sites, taken by tools/cloak-shots.mjs and served by the Pi.
const SHOTS = new Set(['classroom', 'gmail', 'google', 'drive', 'docs', 'slides', 'schoology', 'clever', 'khan', 'desmos', 'wikipedia']);
export const coverShot = (id) => (SHOTS.has(id) ? piUrl(`covers/${id}.webp`) : null);

// Built into the bundle (see engineIcon in url.js for why).
const PRESET_ICONS = import.meta.glob('../assets/cloak/*.png', { eager: true, query: '?inline', import: 'default' });
export function presetIcon(id) {
  return PRESET_ICONS[`../assets/cloak/${id}.png`] ?? '';
}


const LOGO = asset('favicon.svg');

export function currentPreset() {
  return PRESETS.find((p) => p.id === settings.cloak.preset) ?? null;
}

// The document that owns the browser tab: our own, or the about:blank wrapper we were opened inside.
function tabDocument() {
  try {
    if (window.top !== window && window.top.document) return window.top.document;
  } catch {}
  return document;
}

function setIcon(doc, href) {
  for (const l of doc.querySelectorAll('link[rel~="icon"]')) l.remove();
  const link = doc.createElement('link');
  link.rel = 'icon';
  link.href = href;
  doc.head.append(link);
}

let lastTitle = '';
let lastIcon = '';
function apply(title, icon) {
  const doc = tabDocument();
  if (title !== lastTitle || doc.title !== title) {
    doc.title = title;
    lastTitle = title;
  }
  if (icon !== lastIcon) {
    setIcon(doc, icon);
    if (doc !== document) setIcon(document, icon);
    lastIcon = icon;
  }
}

// The cover: a picture of your own (src), or the preset's cover page drawn live (html).
export const overlay = $state({ src: null, html: null });

let covered = false;
function cover() {
  const c = settings.cloak;
  if (!c.enabled || !c.overlay || !(overlay.src || overlay.html) || covered) return;
  covered = true;
  ui.cloakCovered = true;
}

function uncover() {
  if (!covered) return;
  covered = false;
  ui.cloakCovered = false;
}

function onBlur() {
  setTimeout(() => {
    if (!tabDocument().hasFocus()) cover();
  }, 0);
}

function leaveHandler(frameEl) {
  return (e) => {
    if (settings.cloak.overlayTrigger !== 'leave' || e.relatedTarget) return;
    const r = frameEl ? frameEl.getBoundingClientRect() : { left: 0, top: 0 };
    const x = r.left + e.clientX;
    const y = r.top + e.clientY;
    if (y <= 1 || x <= 1 || x >= window.innerWidth - 2 || y >= window.innerHeight - 2) cover();
  };
}

function onVisible() {
  if (document.hidden) cover();
}

function onKey(e) {
  const key = settings.cloak.panicKey;
  if (!key) return;
  const combo = comboOf(e);
  if (combo && combo === key) {
    e.preventDefault();
    panic();
  }
}

export function comboOf(e) {
  if (['Shift', 'Control', 'Alt', 'Meta'].includes(e.key)) return '';
  const parts = [];
  if (e.ctrlKey) parts.push('Ctrl');
  if (e.altKey) parts.push('Alt');
  if (e.shiftKey && e.key.length > 1) parts.push('Shift');
  if (e.metaKey) parts.push('Meta');
  parts.push(e.key.length === 1 ? e.key.toUpperCase() : e.key);
  return parts.join('+');
}

export function panic() {
  const url = settings.cloak.panicUrl || 'https://classroom.google.com/';
  try {
    window.top.location.replace(url);
  } catch {
    location.replace(url);
  }
}

// Hooks a window (ours or a proxied page's) so the overlay and panic key work wherever focus is.
export function watchWindow(win, frameEl = null) {
  try {
    win.addEventListener('keydown', onKey, true);
    win.addEventListener('blur', onBlur);
    win.document.addEventListener('mouseout', leaveHandler(frameEl));
    win.addEventListener('focus', uncover);
    win.document.addEventListener('pointerover', uncover, { passive: true });
  } catch {}
}

export function initCloak() {
  watchWindow(window);
  document.addEventListener('visibilitychange', onVisible);
  const top = tabDocument();
  if (top !== document) {
    top.defaultView.addEventListener('blur', onBlur);
    top.addEventListener('visibilitychange', () => top.hidden && cover());
  }

  $effect.root(() => {
    $effect(() => {
      const c = settings.cloak;
      const tab = activeTab();
      if (c.enabled) {
        const p = currentPreset();
        apply(c.title || p?.title || 'Google', c.icon || (p ? presetIcon(p.id) : LOGO));
      } else {
        // The page's title only while the Browser shows; elsewhere just Veil.
        const title = ui.space === 'browse' && tab && !isInternal(tab.url) ? tab.title?.trim() || displayUrl(tab.url) : '';
        const t = title && title !== 'Veil' ? `${title} - Veil` : 'Veil';
        apply(t, LOGO);
      }
    });

    $effect(() => {
      const c = settings.cloak;
      if (c.overlayImage?.startsWith('file:')) {
        overlay.html = null;
        fileUrl(c.overlayImage.slice(5)).then((u) => (overlay.src = u));
      } else if (c.overlayImage) {
        Object.assign(overlay, { src: c.overlayImage, html: null });
      } else {
        // A real screenshot of the site when there is one (from the Pi), the drawn page until it has loaded or if it
        // can't; it's loaded now so it shows the moment you look away.
        const id = c.preset;
        Object.assign(overlay, { src: null, html: id ? coverPage(id) : null });
        const url = coverShot(id);
        if (url) {
          const img = new Image();
          img.onload = () => settings.cloak.preset === id && !settings.cloak.overlayImage && Object.assign(overlay, { src: url, html: null });
          img.src = url;
        }
      }
    });

    $effect(() => {
      if (!settings.cloak.enabled || !settings.cloak.overlay) uncover();
    });

    $effect(() => {
      const top = tabDocument();
      if (!settings.cloak.confirmLeave) return;
      const h = (e) => {
        e.preventDefault();
        e.returnValue = '';
      };
      top.defaultView.addEventListener('beforeunload', h);
      return () => top.defaultView.removeEventListener('beforeunload', h);
    });
  });
}

export function toggleCloak() {
  settings.cloak.enabled = !settings.cloak.enabled;
  toast(settings.cloak.enabled ? `Cloaked as ${currentPreset()?.name ?? 'custom'}` : 'Cloak off', { icon: 'cloak' });
}

export function isEmbedded() {
  try {
    return window.top !== window && window.top.location.href === 'about:blank';
  } catch {
    return false;
  }
}

// Reopens Shroud inside an about:blank tab, so the address bar and history show nothing,
// then sends this tab to the panic page.
export function launchBlank() {
  const w = window.open('about:blank', '_blank');
  if (!w) {
    toast('Allow pop-ups for this site to use about:blank', { icon: 'alert', duration: 5000 });
    return false;
  }
  const d = w.document;
  d.title = lastTitle || 'Veil';
  setIcon(d, lastIcon || LOGO);
  const style = d.createElement('style');
  style.textContent = 'html,body{margin:0;height:100%;overflow:hidden;background:#000}iframe{border:0;width:100%;height:100%;display:block}';
  d.head.append(style);
  const f = d.createElement('iframe');
  const self = new URL(location.href);
  self.hash = '';
  self.searchParams.set('embedded', '1');
  f.src = self.href;
  f.allow = 'fullscreen; clipboard-read; clipboard-write; autoplay; camera; microphone; display-capture; geolocation; gamepad; screen-wake-lock';
  f.allowFullscreen = true;
  d.body.append(f);
  setTimeout(() => location.replace(settings.cloak.panicUrl || 'https://classroom.google.com/'), 150);
  return true;
}
