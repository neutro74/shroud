export default async ({ page, BASE }) => {
  await page.goto(BASE);
  await page.waitForTimeout(1500);
  await page.keyboard.press('Control+k'); await page.keyboard.type('en.wikipedia.org/wiki/Fog'); await page.keyboard.press('Enter');
  await page.waitForTimeout(4000);
  const href = () => page.evaluate(() => document.querySelector('iframe.active').contentWindow.location.pathname.slice(0, 40));
  console.log('scramjet frame:', await href(), '| title:', await page.title());

  // Swap engines from the command palette.
  await page.keyboard.press('Control+k'); await page.keyboard.type('>ultra'); await page.keyboard.press('Enter');
  await page.waitForTimeout(4000);
  console.log('after swap to UV:', await href(), await page.evaluate(() => document.querySelector('iframe.active').contentDocument.title));
  await page.keyboard.press('Control+k'); await page.keyboard.type('>scram'); await page.keyboard.press('Enter');
  await page.waitForTimeout(4000);
  console.log('back to Scramjet:', await href(), await page.evaluate(() => document.querySelector('iframe.active').contentDocument.title));

  // Cloak.
  await page.keyboard.press('Alt+KeyC');
  await page.waitForTimeout(300);
  const icon = () => page.evaluate(() => document.querySelector('link[rel~=icon]').getAttribute('href'));
  console.log('cloaked:', await page.title(), await icon());
  await page.evaluate(() => {
    const s = JSON.parse(localStorage.getItem('shroud:settings'));
  });
  await page.keyboard.press('Alt+Comma');
  await page.locator('.sheet nav button', { hasText: 'Cloaking' }).click();
  await page.locator('.preset', { hasText: 'Canvas' }).click();
  await page.waitForTimeout(200);
  console.log('canvas preset:', await page.title(), await icon());
  await page.locator('.row', { hasText: 'Cover the page' }).locator('.switch').click();
  await page.locator('.rec').click();
  await page.keyboard.press('Alt+KeyX');
  await page.waitForTimeout(200);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(400);
  await page.mouse.move(700, 400);
  await page.mouse.move(700, 0, { steps: 5 });
  await page.mouse.move(700, -5);
  await page.evaluate(() => document.dispatchEvent(new MouseEvent('mouseout', { clientX: 700, clientY: 0, relatedTarget: null, bubbles: true })));
  await page.waitForTimeout(100);
  console.log('covered after leave:', await page.evaluate(() => !!document.querySelector('.cover.on')));
  await page.screenshot({ path: 'run/shots/cloak-cover.png' });
  await page.mouse.move(700, 400);
  await page.waitForTimeout(300);
  console.log('covered after return:', await page.evaluate(() => !!document.querySelector('.cover.on')));
  // Panic from inside the proxied page.
  await page.locator('iframe.active').click({ position: { x: 400, y: 400 } });
  await page.keyboard.press('Alt+KeyX');
  await page.waitForTimeout(1500);
  console.log('after panic:', page.url());
};
