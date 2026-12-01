// ENGINE=... URL=... : open one page and dump what the frame shows.
export default async ({ page, BASE }) => {
  page.on('framenavigated', (f) => process.env.V && console.log('[nav]', f.url().slice(0, 160)));
  if (process.env.WISP) await page.addInitScript((w) => (window.__wisp = w), process.env.WISP);
  await page.goto(BASE);
  await page.evaluate(([e, t]) => { const s = JSON.parse(localStorage.getItem('shroud:settings') || '{}'); s.engine = e; if (t) s.transport = t; if (window.__wisp) s.wisp = window.__wisp; localStorage.setItem('shroud:settings', JSON.stringify(s)); }, [process.env.ENGINE || 'scramjet', process.env.T || '']);
  await page.reload();
  await page.waitForTimeout(2000);
  await page.keyboard.press('Control+k');
  await page.keyboard.type(process.env.URL);
  await page.keyboard.press('Enter');
  await page.waitForTimeout(Number(process.env.WAIT || 8000));
  for (const f of page.frames()) console.log('[frame]', f.url().slice(0, 200));
  const t = await page.evaluate(() => { try { return document.querySelector('iframe.active')?.contentDocument?.body?.innerText.slice(0, 1500); } catch (e) { return 'ERR ' + e.message; } });
  console.log(t);
  await page.screenshot({ path: `run/shots/one-${process.env.ENGINE}.png` });
};
