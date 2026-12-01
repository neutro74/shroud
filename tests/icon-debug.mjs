export default async ({ page, BASE }) => {
  await page.goto(BASE);
  await page.waitForTimeout(3000);
  const r = await page.evaluate(async () => {
    const m = await import(document.querySelector('script[type=module]').src);
    return 'loaded';
  }).catch((e) => 'ERR ' + e.message);
  console.log(r);
};
