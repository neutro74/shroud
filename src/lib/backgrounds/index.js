import { Constellation } from './constellation.js';
import { Waves } from './waves.js';
import { Aurora } from './aurora.js';
import { Stars } from './stars.js';
import { Dots } from './dots.js';
import { mix } from './base.js';

export const SCENES = { constellation: Constellation, waves: Waves, aurora: Aurora, stars: Stars, dots: Dots };
export const SCENE_NAMES = { constellation: 'Constellation', waves: 'Waves', aurora: 'Aurora', stars: 'Stars', dots: 'Dots' };

// Colours for a scene, taken from the theme so backgrounds always match it.
export function scenePalette(kind, theme, accent) {
  const c = theme.c;
  const tint = accent || c.accent;
  if (kind === 'waves') {
    const steps = theme.dark ? [0.04, 0.07, 0.1, 0.135, 0.17] : [0.06, 0.1, 0.15, 0.2, 0.26];
    return { sky: [c.bg, c.bg2], layers: steps.map((k) => mix(c.bg2, tint, k)) };
  }
  if (kind === 'aurora') {
    const k = theme.dark ? 1 : 0.6;
    return { dark: theme.dark, sky: [c.bg, c.bg2], ribbons: [mix(c.bg2, tint, 0.45 * k), mix(c.bg2, c.text, 0.3 * k), mix(c.bg2, tint, 0.6 * k)] };
  }
  return { sky: [c.bg, c.bg2], point: mix(c.text, tint, 0.3), line: mix(c.text, tint, 0.5) };
}
