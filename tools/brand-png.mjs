// Renders brand/*.svg to PNG (the banner for GitHub's social preview, tiles and marks for anywhere that wants a
// picture) and records the animated mark as a GIF.  Run after tools/brand.py: node tools/brand-png.mjs
import { chromium } from 'playwright-core';
import { readFileSync, readdirSync, existsSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { homedir } from 'node:os';
import { execFileSync } from 'node:child_process';

const base = join(homedir(), '.cache/ms-playwright');
const dir = readdirSync(base).filter((d) => d.startsWith('chromium-')).sort().pop();
const exe = [join(base, dir, 'chrome-linux64/chrome'), join(base, dir, 'chrome-linux/chrome')].find(existsSync);
const B = new URL('../brand/', import.meta.url).pathname;
const browser = await chromium.launch({ executablePath: exe });

async function render(name, w, h, scale = 1, bg = 'transparent') {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale });
  const src = readFileSync(join(B, name), 'utf8').replace(/<svg ([^>]*?)width="[^"]*" height="[^"]*"/, '<svg $1width="100%" height="100%"');
  await page.setContent(`<html><body style="margin:0;background:${bg}">${src}</body></html>`);
  await page.screenshot({ path: join(B, name.replace('.svg', '.png')), omitBackground: bg === 'transparent' });
  await page.close();
}
await render('banner.svg', 1280, 640, 2, '#0b0b0c');
await render('banner-wide.svg', 1600, 400, 2, '#0b0b0c');
await render('tile-dark.svg', 512, 512);
await render('tile-light.svg', 512, 512);
await render('mark-white.svg', 256, 256, 2);
await render('mark-black.svg', 256, 256, 2);
await render('lockup-white.svg', 400, 100, 2);
await render('lockup-black.svg', 400, 100, 2);
await render('how-it-works.svg', 1280, 330, 2);

// The animated mark as a GIF: frames on Veil's dark background, put together by ImageMagick.
const tmp = join(B, '.frames');
mkdirSync(tmp, { recursive: true });
const page = await browser.newPage({ viewport: { width: 200, height: 200 } });
const anim = readFileSync(join(B, 'mark-animated-white.svg'), 'utf8').replace(/width="64" height="64"/, 'width="160" height="160"');
await page.setContent(`<html><body style="margin:0;display:grid;place-items:center;height:200px;background:#0b0b0c">${anim}</body></html>`);
const N = 120;
for (let i = 0; i < N; i++) {
  await page.evaluate((t) => document.getAnimations().forEach((a) => ((a.currentTime = t), a.pause())), (i * 4000) / N);
  await page.screenshot({ path: join(tmp, `f${String(i).padStart(3, '0')}.png`) });
}
// The animated banner as a GIF, from the frames tools/brand.py wrote (15 a second over its 12 second loop).
const FR = new URL('../build/banner-frames/', import.meta.url).pathname;
const bp = await browser.newPage({ viewport: { width: 1280, height: 640 } });
const btmp = join(B, '.bframes');
mkdirSync(btmp, { recursive: true });
for (const f of readdirSync(FR).filter((f) => f.endsWith('.svg')).sort()) {
  await bp.setContent(`<html><body style="margin:0">${readFileSync(join(FR, f), 'utf8')}</body></html>`);
  await bp.screenshot({ path: join(btmp, f.replace('.svg', '.png')) });
}
await browser.close();
execFileSync('magick', ['-delay', '6.67', '-loop', '0', join(btmp, 'f*.png'), '-resize', '960x480', '-dither', 'None', '-colors', '48', '-layers', 'Optimize', join(B, 'banner-animated.gif')]);
rmSync(btmp, { recursive: true });
execFileSync('magick', ['-delay', '3.33', '-loop', '0', join(tmp, 'f*.png'), '-layers', 'Optimize', join(B, 'mark-animated.gif')]);
rmSync(tmp, { recursive: true });

// A sheet of everything, for a look.
writeFileSync(join(B, '.sheet.html'), `<html><body style="margin:0;padding:30px;background:#18181b;display:flex;flex-wrap:wrap;gap:30px;align-items:center">${['banner.svg', 'banner-animated.svg', 'tile-dark.svg', 'tile-light.svg', 'mark-animated-white.svg', 'lockup-white.svg', 'lockup-stacked-white.svg', 'wordmark-white.svg']
  .map((f) => `<img src="${f}" style="max-width:${f.startsWith('banner') ? 560 : f.startsWith('tile') ? 160 : 260}px;${f.includes('mark-animated') ? 'width:140px' : ''}">`)
  .join('')}<div style="background:#fff;padding:20px;border-radius:12px;display:flex;gap:20px;align-items:center"><img src="lockup-black.svg" width="240"><img src="mark-black.svg" width="60"><img src="mark-animated-black.svg" width="80"></div></body></html>`);
console.log('rendered');
