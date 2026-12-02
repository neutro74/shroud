// The games in the Games Shard: GameBox's packed games, which run in Veil's own player (public/play/) with
// their engines and packs loaded from the neutro74/gb-build repository, and Garry's Web, which runs on its
// own engine (with its addons, workshop and servers) under the same player. Art comes from Steam through the Pi.
import { wispUrl, BASE, asset } from './engines.js';
import { ASSETS } from './assets.gen.js';
import { account } from './account.svelte.js';

export const GAMEBOX = { repo: 'neutro74/gb-build', ref: 'main' };
export const GARRYS_WEB_ROOT = 'https://cdn.staticdelivr.com/gh/neutro74/garrys-web/v59/';
export const GARRYS_WEB = GARRYS_WEB_ROOT + 'web/index.html';

export const GAMES = [
  { id: 'hl2', title: 'Half-Life 2', appid: 220, year: 2004, kind: 'Shooter', about: 'Gordon Freeman returns to a City 17 under alien rule. The physics, the gravity gun, the ride.' },
  { id: 'gmod', title: "Garry's Mod", appid: 4000, year: 2006, kind: 'Sandbox', about: 'Build anything with the Source engine’s props and tools, with friends. Runs on Garry’s Web, with its addons, workshop and servers.', gweb: true },
  { id: 'portal', title: 'Portal', appid: 400, year: 2007, kind: 'Puzzle', about: 'Think with portals through Aperture Science’s test chambers, with GLaDOS watching.' },
  { id: 'ep1', title: 'Half-Life 2: Episode One', appid: 380, year: 2006, kind: 'Shooter', about: 'Escape City 17 with Alyx as the Citadel’s core falls apart.' },
  { id: 'ep2', title: 'Half-Life 2: Episode Two', appid: 420, year: 2007, kind: 'Shooter', about: 'Out into the countryside, racing the Combine to the White Forest base.' },
  { id: 'lostcoast', title: 'Half-Life 2: Lost Coast', appid: 340, year: 2005, kind: 'Shooter', about: 'A short cliffside level made to show off HDR lighting.' },
  { id: 'hl1', title: 'Half-Life', appid: 70, year: 1998, kind: 'Shooter', about: 'The Black Mesa incident, from the tram ride in.' },
  { id: 'opfor', title: 'Half-Life: Opposing Force', appid: 50, year: 1999, kind: 'Shooter', about: 'Black Mesa again, as a marine sent to clean it up.' },
  { id: 'bshift', title: 'Half-Life: Blue Shift', appid: 130, year: 2001, kind: 'Shooter', about: 'Black Mesa through the eyes of security guard Barney Calhoun.' },
  { id: 'terraria', title: 'Terraria', appid: 105600, year: 2011, kind: 'Sandbox', about: 'Dig, build, fight and explore a 2D world full of bosses and loot.' },
  { id: 'deltarune', title: 'Deltarune', appid: 1671210, year: 2018, kind: 'RPG', about: 'Toby Fox’s RPG of a dark world under the school, where nobody has to die.' },
];

// Steam art, fetched and kept by the Pi.
export function artBase(appid) {
  const u = new URL(wispUrl(''));
  u.protocol = u.protocol === 'ws:' ? 'http:' : 'https:';
  return new URL(`art/${appid}`, u).href;
}
export const art = (appid, file) => `${artBase(appid)}/${file}`;

export function playUrl(g) {
  const u = new URL('play/', BASE);
  const p = { game: g.id, name: g.title, art: artBase(g.appid) };
  if (g.gweb) {
    // Garry's Web plays under the player's Veil name, and as their Steam account when one is linked and verified.
    const me = account.user;
    Object.assign(p, { gweb: GARRYS_WEB_ROOT, player: me?.display || me?.username || '' });
    // Its hub's WebSocket goes over the relay's HTTPS when the network stalls WebSockets (play/index.html).
    Object.assign(p, { relay: wispUrl(''), wst: asset(ASSETS.httpTransport) });
    const steam = me?.links?.find((l) => l.kind === 'steam' && l.verified);
    if (steam && /^\d{17}$/.test(steam.id)) p.steam = String(BigInt(steam.id) - 76561197960265728n);
  } else Object.assign(p, { repo: GAMEBOX.repo, ref: GAMEBOX.ref });
  u.search = new URLSearchParams(p).toString();
  return u.href;
}

// Download sizes, from GameBox's pack list.
let sizes = null;
export async function packSizes() {
  sizes ??= fetch(`https://cdn.staticdelivr.com/gh/${GAMEBOX.repo}/${GAMEBOX.ref}/packs/index.json`)
    .then((r) => r.json())
    .then((idx) => Object.fromEntries(Object.entries(idx).map(([k, v]) => [k, v.bytes])))
    .catch(() => ({}));
  return sizes;
}
export const formatBytes = (n) => (n > 1e9 ? `${(n / 1e9).toFixed(1)} GB` : `${Math.round(n / 1e6)} MB`);
