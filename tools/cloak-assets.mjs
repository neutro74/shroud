// Fetches each cloak preset's real favicon and a capture of its public page into public/cloak.
// Run: node tools/cloak-assets.mjs [id ...]
import { chromium } from 'playwright-core';
import { mkdirSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { homedir, tmpdir } from 'node:os';

const PRESETS = {
  classroom: 'https://classroom.google.com/',
  gmail: 'https://mail.google.com/',
  google: 'https://www.google.com/',
  drive: 'https://drive.google.com/',
  docs: 'https://docs.google.com/document/',
  slides: 'https://docs.google.com/presentation/',
  canvas: 'https://canvas.instructure.com/login/canvas',
  schoology: 'https://app.schoology.com/login',
  clever: 'https://clever.com/oauth/sis/login',
  khan: 'https://www.khanacademy.org/',
  desmos: 'https://www.desmos.com/calculator',
  wikipedia: 'https://en.wikipedia.org/wiki/Main_Page',
};
// Sites whose public page icon differs from the signed-in app's.
const ICON_OVERRIDE = {
  classroom: 'https://ssl.gstatic.com/classroom/favicon.png',
  gmail: 'https://ssl.gstatic.com/ui/v1/icons/mail/rfr/gmail.ico',
  drive: 'https://ssl.gstatic.com/images/branding/product/2x/drive_2020q4_48dp.png',
  docs: 'https://ssl.gstatic.com/docs/documents/images/kix-favicon-2023q4.ico',
  slides: 'https://ssl.gstatic.com/docs/presentations/images/favicon-2023q4.ico',
};

const out = join(process.cwd(), 'public/cloak');
const work = join(process.env.SCRATCH || tmpdir(), 'shroud-cloak-dl');
mkdirSync(out, { recursive: true });
mkdirSync(work, { recursive: true });

const base = join(homedir(), '.cache/ms-playwright');
const dir = readdirSync(base).filter((d) => d.startsWith('chromium-')).sort().pop();
const browser = await chromium.launch({ executablePath: join(base, dir, 'chrome-linux64/chrome') });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'en-US' });
const only = process.argv.slice(2);

for (const [id, url] of Object.entries(PRESETS)) {
  if (only.length && !only.includes(id)) continue;
  const page = await ctx.newPage();
  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 }).catch(() => {});
    await page.waitForTimeout(1500);
    const icons = await page.evaluate(() =>
      [...document.querySelectorAll('link[rel~="icon"], link[rel="shortcut icon"], link[rel="apple-touch-icon"]')].map((l) => ({
        href: l.href,
        sizes: l.getAttribute('sizes') || '',
        rel: l.rel,
      })),
    );
    const pick =
      ICON_OVERRIDE[id] ??
      icons.filter((i) => i.rel.includes('icon') && !i.rel.includes('apple')).sort((a, b) => (parseInt(b.sizes) || 16) - (parseInt(a.sizes) || 16))[0]?.href ??
      new URL('/favicon.ico', page.url()).href;
    const res = await ctx.request.get(pick);
    const raw = join(work, id + '.icon');
    writeFileSync(raw, await res.body());
    execFileSync('python3', ['-I', '-c', 'import sys\nfrom PIL import Image\nim=Image.open(sys.argv[1])\nif hasattr(im,"ico"):\n  im=im.ico.getimage(max(im.ico.sizes()))\nim=im.convert("RGBA").resize((64,64),Image.LANCZOS)\nim.save(sys.argv[2])', raw, join(out, id + '.png')]);
    const shot = join(work, id + '.png');
    await page.screenshot({ path: shot });
    execFileSync('magick', [shot, '-quality', '72', join(out, id + '.webp')]);
    console.log(id.padEnd(10), res.status(), pick.slice(0, 90), '|', await page.title(), '|', page.url().slice(0, 70));
  } catch (e) {
    console.log(id, 'FAILED', e.message);
  }
  await page.close();
}
await browser.close();
