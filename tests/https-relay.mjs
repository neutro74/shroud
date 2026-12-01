// Stalls every WebSocket, as some school filters do, and checks that Auto falls back to the HTTPS relay.
// Run against a server started with RELAY_KEY=testkey.
import engines from './engines.mjs';

export default async (ctx) => {
  const { page, context, BASE } = ctx;
  // OPEN=1 leaves WebSockets alone, to check that Auto then keeps the faster WebSocket transport.
  if (!process.env.OPEN) await context.routeWebSocket(/./, () => {});
  let posts = 0;
  context.on('request', (r) => r.url().endsWith('/h') && r.method() === 'POST' && posts++);
  await page.goto(BASE);
  await page.evaluate(() => {
    const s = JSON.parse(localStorage.getItem('shroud:settings') || '{}');
    Object.assign(s, { wispKey: 'testkey', transport: 'auto' });
    localStorage.setItem('shroud:settings', JSON.stringify(s));
  });
  await engines(ctx);
  console.log('HTTPS relay requests seen by the page:', posts);
};
