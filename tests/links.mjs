export default async ({ page, BASE }) => {
  await page.goto(BASE);
  await page.waitForTimeout(1500);
  await page.keyboard.press('Control+k'); await page.keyboard.type('https://en.wikipedia.org/wiki/Fog'); await page.keyboard.press('Enter');
  await page.waitForTimeout(4000);
  const frame = page.frameLocator('iframe.active');
  const n = await frame.locator('a').count(); console.log('anchors', n); await frame.locator('#mw-content-text a').nth(5).click({ modifiers: ['Control'], timeout: 5000 });
  await page.waitForTimeout(1500);
  console.log(await page.evaluate(() => JSON.parse(localStorage.getItem('shroud:session')).tabs.map((t) => t.url)));
  console.log('browser pages:', page.context().pages().length);
};
