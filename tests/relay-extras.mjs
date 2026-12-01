// Search suggestions and site icons arrive through the relay (no API server on a CDN).
export default async ({ page, BASE }) => {
  if (process.env.WISP) await page.addInitScript((w) => {
    const s = JSON.parse(localStorage.getItem('shroud:settings') || '{}');
    s.wisp = w;
    localStorage.setItem('shroud:settings', JSON.stringify(s));
  }, process.env.WISP);
  await page.goto(BASE);
  await page.waitForTimeout(2500);
  await page.locator('.home .search input').fill('fog');
  await page.waitForTimeout(2500);
  console.log('suggestions:', JSON.stringify(await page.locator('.sugg li').allTextContents()));
  await page.keyboard.press('Escape');
  await page.keyboard.press('Control+k'); await page.keyboard.type('github.com'); await page.keyboard.press('Enter');
  await page.waitForTimeout(4000);
  console.log('tab icon:', await page.locator('.sidebar .tab .fav').first().getAttribute('src'));
  await page.keyboard.press('Alt+Comma');
  await page.locator('.sheet nav button', { hasText: 'Cloaking' }).click();
  await page.waitForTimeout(500);
  console.log('preset icons loaded:', await page.evaluate(() => [...document.querySelectorAll('.preset img')].filter((i) => i.naturalWidth > 0).length));
  await page.screenshot({ path: 'run/shots/relay-extras.png' });
};
