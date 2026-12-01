// Shared canvas plumbing: sizing, frame pacing, pausing when the tab is hidden.
export class Scene {
  constructor(canvas, palette, opts = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: false });
    this.palette = palette;
    this.intensity = opts.intensity ?? 1;
    this.fps = opts.fps ?? 60;
    this.running = false;
    this.time = 0;
    this.last = 0;
    this.acc = 0;
    this.onResize = () => this.resize();
    this.onVis = () => (document.hidden ? this.pause() : this.resume());
    this.loop = (now) => {
      if (!this.running) return;
      this.raf = requestAnimationFrame(this.loop);
      const dt = Math.min(0.05, (now - (this.last || now)) / 1000);
      this.last = now;
      this.acc += dt;
      if (this.acc < (1 / this.fps) * 0.92) return;
      const frameDt = this.acc;
      this.acc = 0;
      this.time += frameDt;
      this.frame(frameDt);
    };
  }

  start() {
    this.resize();
    window.addEventListener('resize', this.onResize);
    document.addEventListener('visibilitychange', this.onVis);
    this.resume();
  }

  resume() {
    if (this.running || document.hidden) return;
    this.running = true;
    this.last = 0;
    this.raf = requestAnimationFrame(this.loop);
  }

  pause() {
    this.running = false;
    cancelAnimationFrame(this.raf);
  }

  destroy() {
    this.pause();
    window.removeEventListener('resize', this.onResize);
    document.removeEventListener('visibilitychange', this.onVis);
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = this.canvas.clientWidth || window.innerWidth;
    const h = this.canvas.clientHeight || window.innerHeight;
    this.w = w;
    this.h = h;
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.layout?.();
    if (!this.running) this.frame(0);
  }

  setPalette(p) {
    this.palette = p;
    this.paletteChanged?.();
    if (!this.running) this.frame(0);
  }

  frame() {}
}

export function hexRgb(hex) {
  const n = parseInt(hex.replace('#', ''), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function rgba(hex, a) {
  const [r, g, b] = hexRgb(hex);
  return `rgba(${r},${g},${b},${a})`;
}

export function mix(a, b, t) {
  const A = hexRgb(a);
  const B = hexRgb(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('');
}

// Smooth 2D value noise (quintic interpolation), roughly in [-1, 1].
const PERM = new Uint8Array(512);
{
  const p = Array.from({ length: 256 }, (_, i) => i);
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [p[i], p[j]] = [p[j], p[i]];
  }
  for (let i = 0; i < 512; i++) PERM[i] = p[i & 255];
}
const VAL = Float32Array.from({ length: 256 }, () => Math.random() * 2 - 1);
const fade = (t) => t * t * t * (t * (t * 6 - 15) + 10);
export function noise2(x, y) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const X = xi & 255;
  const Y = yi & 255;
  const v = (i, j) => VAL[PERM[PERM[X + i] + Y + j]];
  const u = fade(xf);
  const w = fade(yf);
  const a = v(0, 0) + (v(1, 0) - v(0, 0)) * u;
  const b = v(0, 1) + (v(1, 1) - v(0, 1)) * u;
  return a + (b - a) * w;
}
