export default async ({ page, BASE }) => {
  await page.goto(BASE);
  await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('shroud:settings') || '{}'); s.engine = 'uv'; localStorage.setItem('shroud:settings', JSON.stringify(s)); });
  await page.reload();
  await page.waitForTimeout(2500);
  const sw = await page.context().serviceWorkers();
  for (const w of sw) w.on('console', (m) => console.log('[sw]', m.text().slice(0, 400)));
  page.context().on('serviceworker', (w) => w.on('console', (m) => console.log('[sw]', m.text().slice(0, 400))));
  await page.keyboard.press('Control+k');
  await page.keyboard.type('https://example.com/');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(5000);
  const t = await page.evaluate(() => document.querySelector('iframe.active')?.contentDocument?.body?.innerText);
  console.log(t);
};
