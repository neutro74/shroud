// Two neutral palettes (dark and light, or follow the system) and an optional accent colour.
// The backgrounds derive their colours from the same values (backgrounds/index.js).
export const MODES = {
  dark: {
    id: 'dark', dark: true,
    c: { bg: '#0a0a0a', bg2: '#111111', surface: '#141414', surface2: '#1b1b1b', raised: '#232323', line: 'rgba(255,255,255,0.08)', text: '#ededed', muted: '#9b9b9b', faint: '#5e5e5e', accent: '#ededed', onAccent: '#0a0a0a' },
  },
  light: {
    id: 'light', dark: false,
    c: { bg: '#f4f4f5', bg2: '#ececee', surface: '#ffffff', surface2: '#f4f4f5', raised: '#ffffff', line: 'rgba(0,0,0,0.09)', text: '#111113', muted: '#6b6b72', faint: '#a1a1aa', accent: '#111113', onAccent: '#ffffff' },
  },
};

export const ACCENTS = [
  { id: 'mono', name: 'Mono', hex: null },
  { id: 'blue', name: 'Blue', hex: '#5b8cff' },
  { id: 'violet', name: 'Violet', hex: '#9b87ff' },
  { id: 'teal', name: 'Teal', hex: '#36bfc6' },
  { id: 'green', name: 'Green', hex: '#45c07f' },
  { id: 'amber', name: 'Amber', hex: '#eba23a' },
  { id: 'red', name: 'Red', hex: '#ef6b6b' },
  { id: 'pink', name: 'Pink', hex: '#ef79a8' },
];

const media = typeof matchMedia === 'function' ? matchMedia('(prefers-color-scheme: dark)') : null;

export function themeById(mode) {
  if (mode === 'light') return MODES.light;
  if (mode === 'system') return media && !media.matches ? MODES.light : MODES.dark;
  return MODES.dark;
}

export function onSystemChange(fn) {
  media?.addEventListener('change', fn);
  return () => media?.removeEventListener('change', fn);
}

export function accentHex(id) {
  if (typeof id === 'string' && id.startsWith('#')) return id;
  return ACCENTS.find((a) => a.id === id)?.hex ?? null;
}

function hexToRgb(hex) {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((x) => x + x).join('') : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function rgba(hex, a) {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r},${g},${b},${a})`;
}

// Picks dark or light text for a custom accent.
export function readableOn(hex) {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.45 ? '#0b0b10' : '#ffffff';
}

export function applyTheme(theme, accent) {
  const s = document.documentElement.style;
  const c = { ...theme.c };
  if (accent) {
    c.accent = accent;
    c.onAccent = readableOn(accent);
  }
  for (const [k, v] of Object.entries(c)) s.setProperty(`--${k}`, v);
  s.setProperty('--accent-soft', rgba(c.accent, theme.dark ? 0.16 : 0.12));
  s.setProperty('--accent-ring', rgba(c.accent, 0.45));
  s.setProperty('--hover', theme.dark ? 'rgba(255,255,255,0.055)' : 'rgba(0,0,0,0.045)');
  s.setProperty('--press', theme.dark ? 'rgba(255,255,255,0.09)' : 'rgba(0,0,0,0.075)');
  s.setProperty('--glass', rgba(c.surface, theme.dark ? 0.72 : 0.78));
  s.setProperty('--chrome', c.bg2);
  s.setProperty('--chrome-solid', c.bg2);
  s.setProperty('--shadow', theme.dark ? '0 18px 50px -12px rgba(0,0,0,0.6), 0 2px 8px rgba(0,0,0,0.3)' : '0 18px 50px -14px rgba(20,20,30,0.18), 0 2px 8px rgba(20,20,30,0.06)');
  document.documentElement.dataset.scheme = theme.dark ? 'dark' : 'light';
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', c.bg);
  return c;
}
