// Emoji, Steam emoticons, stickers and GIFs for Chat. Steam emoticons ship with Veil (public/emoticons, from
// tools/steam-emoticons.py) and are written :steamhappy: in a message. Stickers are Google's animated emoji, sent as
// a message of their own ([sticker:1f602]); GIFs are sent as their address. Both are drawn through the Pi.
import { asset } from './engines.js';
import { pic } from './youtube.svelte.js';

export const emo = $state({ steam: [], names: new Set(), recent: JSON.parse(localStorage.getItem('shroud:emoji-recent') || '[]') });
fetch(asset('emoticons/index.json'))
  .then((r) => r.json())
  .then((list) => {
    emo.steam = list;
    emo.names = new Set(list.map((x) => x.name.toLowerCase()));
  })
  .catch(() => {});
const byLower = () => new Map(emo.steam.map((x) => [x.name.toLowerCase(), x.name]));

export const emoticonUrl = (name) => asset(`emoticons/${encodeURIComponent(name)}.webp`);
export const STICKERS = '1f600 1f603 1f604 1f601 1f606 1f605 1f602 1f62d 1f60a 1f607 1f970 1f60d 1f929 1f618 1f61c 1f92a 1f911 1f917 1f92d 1f92b 1f914 1f928 1f610 1f611 1f644 1f60f 1f62c 1f925 1f60c 1f614 1f62a 1f924 1f634 1f637 1f912 1f922 1f92e 1f927 1f975 1f976 1f974 1f635 1f92f 1f920 1f973 1f60e 1f913 1f9d0 1f615 1f641 1f62e 1f62f 1f632 1f633 1f97a 1f628 1f630 1f622 1f631 1f616 1f61e 1f613 1f629 1f62b 1f971 1f624 1f621 1f620 1f92c 1f608 1f480 1f4a9 1f921 1f47b 1f47d 1f916 1f47e 1f63a 1f648 1f649 1f64a 2764_fe0f 1f494 1f525 1f4af 1f44d 1f44e 1f44f 1f64c 1f64f 1f4aa 1f440 1f441_fe0f 1f9e0 1f389 1f38a 2728 1f31f 26a1 1f4a5 1f44b 1f91d 1f91e 1f918 1f449 1f595 1f6a8 1f3c6 1f381 1f382 1f37f 1f355 2615 1f680 1f308 1f30a 1f40d 1f415 1f98b 1f422 1f427 1f984 1f981 1fae0 1fae1 1fae3 1f972 1f979 1fae8 1f60b 1f61b 1f61d 1f4b8 1f4f8 2705 274c 2753'.split(' ');
export const stickerUrl = (cp) => pic(`https://fonts.gstatic.com/s/e/notoemoji/latest/${cp}/512.webp`);
// A still, small version for the picker's grid (the animated ones are large).
export const stickerStill = (cp) => pic(`https://fonts.gstatic.com/s/e/notoemoji/latest/${cp}/emoji.svg`);
export const stickerChar = (cp) => String.fromCodePoint(...cp.split('_').map((h) => parseInt(h, 16)));

const STICKER = /^\[sticker:([0-9a-f_]{2,40})\]$/;
const GIF = /^https:\/\/(media\d*\.tenor\.com|static\d*\.klipy\.com)\/\S+$/;
export const stickerOf = (body) => STICKER.exec(body?.trim() ?? '')?.[1] ?? null;
export const gifOf = (body) => (GIF.test(body?.trim() ?? '') ? body.trim() : null);
export const sticker = (cp) => `[sticker:${cp}]`;

// In a message's HTML: :name: becomes the emoticon's picture, when there's one by that name.
export function emoticons(html) {
  if (!emo.names.size || !html.includes(':')) return html;
  const map = byLower();
  return html.replace(/:([A-Za-z0-9_]{2,40}):/g, (all, n) => {
    const real = map.get(n.toLowerCase());
    return real ? `<img class="emo" src="${emoticonUrl(real)}" alt=":${real}:" title=":${real}:" draggable="false">` : all;
  });
}
// Just emoji or emoticons, and a few of them: shown big.
export function jumbo(body) {
  const t = (body ?? '').trim();
  if (!t || t.length > 60) return false;
  const rest = t.replace(/:([A-Za-z0-9_]{2,40}):/g, (a, n) => (emo.names.has(n.toLowerCase()) ? '' : a)).replace(/\s+/g, '');
  const count = (t.match(/:([A-Za-z0-9_]{2,40}):/g) ?? []).length + [...rest.matchAll(/\p{Extended_Pictographic}/gu)].length;
  return count > 0 && count <= 6 && /^[\p{Extended_Pictographic}\p{Emoji_Component}‍️]*$/u.test(rest);
}

export function used(token) {
  emo.recent = [token, ...emo.recent.filter((x) => x !== token)].slice(0, 32);
  localStorage.setItem('shroud:emoji-recent', JSON.stringify(emo.recent));
}
