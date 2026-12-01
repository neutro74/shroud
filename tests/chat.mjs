// Opens chat as the test admin while a second account (bob, over the API) talks, posts and joins voice.
import { api } from '../tools/api-client.mjs';

export default async ({ page, context, BASE }) => {
  const shot = (n) => page.screenshot({ path: `run/shots/chat-${n}.png` });
  await context.grantPermissions(['microphone']);
  // bob
  const admin = (await api('pub', 'POST', '/auth/login', { username: 'tester', password: 'password1' })).session;
  let bob = (await api('pub', 'POST', '/auth/login', { username: 'bob', password: 'password1' })).session;
  if (!bob) {
    const code = (await api(admin, 'POST', '/admin/invites', { maxUses: 1 })).invite.code;
    bob = (await api('pub', 'POST', '/auth/signup', { token: code, username: 'bob', display: 'Bob', password: 'password1' })).session;
    await api(bob, 'PATCH', '/me', { profile: { theme: ['#14324a', '#1f6f8b'], bio: 'Just Bob.', nameStyle: 'glow', customStatus: 'vibing', emoji: '🎧' } });
  }
  await page.goto(BASE);
  await page.waitForTimeout(2000);
  await page.keyboard.press('Control+k'); await page.keyboard.type('shroud://chat'); await page.keyboard.press('Enter');
  await page.waitForTimeout(2500);
  await shot('1-open');
  const st = await api(bob, 'GET', '/chat/state');
  const general = st.channels.find((c) => c.name === 'general').id;
  await api(bob, 'POST', '/chat/messages', { channel: general, body: 'hey @tester, welcome! check **this** out: https://example.com' });
  await api(bob, 'POST', '/chat/messages', { channel: general, body: 'second message in a row' });
  await page.waitForTimeout(1500);
  await page.locator('.composer textarea').fill('Hello everyone! :)');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(800);
  await page.locator('.composer textarea').fill('Testing @bo');
  await page.waitForTimeout(400);
  await shot('2-mention');
  await page.keyboard.press('Enter');
  await page.keyboard.type('and a list:');
  await page.keyboard.press('Shift+Enter'); await page.keyboard.type('- one');
  await page.keyboard.press('Shift+Enter'); await page.keyboard.type('- two');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(800);
  await page.locator('.msg').nth(1).hover();
  await page.waitForTimeout(300);
  await shot('3-messages');
  await page.locator('.msg').nth(1).locator('.tools button').first().click();
  await page.waitForTimeout(300);
  await page.locator('.ep .e').nth(3).click();
  await page.waitForTimeout(600);
  // forum
  await page.locator('.ch', { hasText: 'ideas' }).click();
  await page.waitForTimeout(600);
  const ideas = st.channels.find((c) => c.name === 'ideas').id;
  await api(bob, 'POST', '/chat/posts', { forum: ideas, title: 'Add a dark theme for the games page', body: 'It would look so much better with the rest of Shroud.' });
  await page.waitForTimeout(1200);
  await shot('4-forum');
  await page.locator('.card').first().click();
  await page.waitForTimeout(1000);
  await shot('5-post');
  // voice
  const lounge = st.channels.find((c) => c.name === 'Lounge').id;
  await api(bob, 'POST', '/chat/voice/join', { channel: lounge });
  await page.locator('.ch', { hasText: 'Lounge' }).click();
  await page.waitForTimeout(3000);
  console.log('voice:', JSON.stringify(await page.evaluate(() => [...document.querySelectorAll('.tile')].map((t) => t.innerText.trim()))));
  await shot('6-voice');
  // DM from bob
  const me = (await api(admin, 'GET', '/auth/me')).user.id;
  const dm = (await api(bob, 'POST', '/chat/dm', { user: me })).dm;
  await api(bob, 'POST', '/chat/messages', { channel: dm.id, body: 'psst, DM test' });
  await page.waitForTimeout(1500);
  await shot('7-dm-badge');
  await page.locator('.dm').first().click();
  await page.waitForTimeout(1000);
  await shot('8-dm');
  await page.locator('.ch', { hasText: 'general' }).click();
  await page.waitForTimeout(800);
  await page.locator('.mem', { hasText: 'Bob' }).click();
  await page.waitForTimeout(700);
  await shot('9-profile');
  console.log('link:', await page.evaluate(() => document.querySelector('.link')?.outerHTML.slice(0, 80)));
};
