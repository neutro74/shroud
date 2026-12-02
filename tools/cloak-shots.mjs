// Takes the cloak's cover pictures: real screenshots of each preset's site in a fresh, signed-out browser, saved as
// WebP in server/covers/ (the Pi serves them; StaticDelivr serves no pictures). Pages behind an account are taken at
// their sign-in page, which is what anyone sees there without one.  Run: node tools/cloak-shots.mjs [id ...]
import { chromium } from 'playwright-core';
import { readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { homedir } from 'node:os';
import { execFileSync } from 'node:child_process';

const base = join(homedir(), '.cache/ms-playwright');
const dir = readdirSync(base).filter((d) => d.startsWith('chromium-')).sort().pop();
const exe = [join(base, dir, 'chrome-linux64/chrome'), join(base, dir, 'chrome-linux/chrome')].find(existsSync);
const OUT = new URL('../server/covers/', import.meta.url).pathname;

const SHOTS = {
  // Google's search results answer automated browsers with a robot check, so its home page.
  google: { url: 'https://www.google.com/?hl=en&gl=us' },
  wikipedia: {
    url: 'https://en.wikipedia.org/wiki/Photosynthesis',
    run: async (page) => {
      await page.addStyleTag({ content: '#centralNotice, .cn-fundraising, .frb, [id^="frb-"], .cookie-banner { display: none !important }' });
    },
  },
  khan: {
    url: 'https://www.khanacademy.org/science/biology/photosynthesis-in-plants/the-light-dependent-reactions-of-photosynthesis/a/light-dependent-reactions',
    wait: 6000,
    run: async (page) => {
      await page.getByRole('button', { name: /accept all cookies/i }).first().click({ timeout: 3000 }).catch(() => {});
      await page.keyboard.press('Escape');
      await page.getByRole('button', { name: /close/i }).first().click({ timeout: 3000 }).catch(() => {});
      await page.waitForTimeout(800);
    },
  },
  desmos: {
    url: 'https://www.desmos.com/calculator',
    wait: 5000,
    run: async (page) => {
      for (const e of ['y=x^2-4x+3', 'y=2\\sin(x)', 'y=-0.5x+2']) {
        await page.keyboard.type(e, { delay: 20 });
        await page.keyboard.press('Enter');
      }
      await page.mouse.click(1200, 700);
    },
  },
  classroom: { url: 'https://classroom.google.com/', wait: 5000 },
  gmail: { url: 'https://accounts.google.com/ServiceLogin?service=mail&continue=https://mail.google.com/mail/&hl=en' },
  drive: { url: 'https://accounts.google.com/ServiceLogin?service=wise&continue=https://drive.google.com/drive/my-drive&hl=en' },
  docs: { url: 'https://accounts.google.com/ServiceLogin?service=wise&continue=https://docs.google.com/document/&hl=en' },
  slides: { url: 'https://accounts.google.com/ServiceLogin?service=wise&continue=https://docs.google.com/presentation/&hl=en' },
  schoology: { url: 'https://app.schoology.com/login' },
  clever: { url: 'https://clever.com/oauth/authorize?channel=clever&client_id=4c63c1cf623dce82caac&confirmed=true&redirect_uri=https%3A%2F%2Fclever.com%2Fin%2Fauth_callback&response_type=code', wait: 5000 },
};

const only = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: exe, headless: true });
const ctx = await browser.newContext({ viewport: { width: 1536, height: 864 }, deviceScaleFactor: 1.25, locale: 'en-US', userAgent: 'Mozilla/5.0 (X11; CrOS x86_64 14541.0.0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36' });
for (const [id, s] of Object.entries(SHOTS)) {
  if (only.length && !only.includes(id)) continue;
  const page = await ctx.newPage();
  try {
    await page.goto(s.url, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
    await page.waitForTimeout(s.wait ?? 3000);
    // Cookie and consent banners, where a site shows one.
    for (const label of ['Accept all', 'Accept', 'I agree', 'Got it', 'Allow all']) {
      const b = page.getByRole('button', { name: label, exact: true });
      if (await b.count()) await b.first().click({ timeout: 2000 }).catch(() => {});
    }
    if (s.run) await s.run(page);
    await page.waitForTimeout(800);
    const png = `${OUT}${id}.png`;
    await page.screenshot({ path: png });
    execFileSync('python3', ['-c', `from PIL import Image; import os; im=Image.open('${png}').convert('RGB'); im.save('${OUT}${id}.webp','WEBP',quality=80,method=6); os.remove('${png}')`]);
    console.log('took', id, page.url().slice(0, 90));
  } catch (e) {
    console.log('failed', id, e.message.split('\n')[0]);
  }
  await page.close();
}
await browser.close();
