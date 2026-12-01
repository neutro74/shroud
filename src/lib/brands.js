// Logos for linked accounts (simple-icons, CC0). Xbox has no icon there, so it uses a plain controller glyph.
import { siSteam, siGithub, siReddit, siYoutube, siDiscord, siTwitch, siX, siInstagram, siTiktok, siSpotify, siRoblox, siEpicgames, siPlaystation, siBluesky } from 'simple-icons';

const XBOX = { path: 'M4.1 4.4C6.2 2.6 9 1.5 12 1.5s5.8 1.1 7.9 2.9C17.6 3.6 14.8 5 12 7.4 9.2 5 6.4 3.6 4.1 4.4zM2.9 5.7C1.4 7.5.5 9.7.5 12.1c0 2.9 1.2 5.6 3.2 7.5-1-2.5 1.6-8 5.7-11.7-2.4-1.9-4.7-2.7-6.5-2.2zm18.2 0c-1.8-.5-4.1.3-6.5 2.2 4.1 3.7 6.7 9.2 5.7 11.7 2-1.9 3.2-4.6 3.2-7.5 0-2.4-.9-4.6-2.4-6.4zM12 10.1c-3.6 3-6.9 8.1-5.9 10.6 1.7 1.2 3.7 1.8 5.9 1.8s4.2-.6 5.9-1.8c1-2.5-2.3-7.6-5.9-10.6z', hex: '107C10' };
const WEB = { path: 'M12 1.5a10.5 10.5 0 1 0 0 21 10.5 10.5 0 0 0 0-21zm6.9 6.4h-3a16 16 0 0 0-1.4-4.1 8.6 8.6 0 0 1 4.4 4.1zM12 3.4c.9 1.2 1.6 2.7 2 4.5h-4c.4-1.8 1.1-3.3 2-4.5zM3.6 13.9a8.7 8.7 0 0 1 0-3.8h3.3a17 17 0 0 0 0 3.8zm.9 1.9h3a16 16 0 0 0 1.4 4.1 8.6 8.6 0 0 1-4.4-4.1zm3-7.9h-3a8.6 8.6 0 0 1 4.4-4.1 16 16 0 0 0-1.4 4.1zm4.5 12.7c-.9-1.2-1.6-2.7-2-4.5h4c-.4 1.8-1.1 3.3-2 4.5zm2.3-6.4H8.8a15 15 0 0 1 0-3.8h4.5a15 15 0 0 1 0 3.8zm.3 6a16 16 0 0 0 1.4-4.1h3a8.6 8.6 0 0 1-4.4 4.1zm1.7-6a17 17 0 0 0 0-3.8h3.3a8.7 8.7 0 0 1 0 3.8z', hex: '9C9EB0' };

export const BRANDS = {
  steam: siSteam,
  github: siGithub,
  reddit: siReddit,
  youtube: siYoutube,
  discord: siDiscord,
  twitch: siTwitch,
  x: siX,
  instagram: siInstagram,
  tiktok: siTiktok,
  spotify: siSpotify,
  roblox: siRoblox,
  epic: siEpicgames,
  xbox: XBOX,
  playstation: siPlaystation,
  bluesky: siBluesky,
  website: WEB,
};

export const LINK_NAMES = {
  steam: 'Steam', github: 'GitHub', reddit: 'Reddit', youtube: 'YouTube', discord: 'Discord', twitch: 'Twitch', x: 'X', instagram: 'Instagram',
  tiktok: 'TikTok', spotify: 'Spotify', roblox: 'Roblox', epic: 'Epic Games', xbox: 'Xbox', playstation: 'PlayStation', bluesky: 'Bluesky', website: 'Website',
};

// Brand colours that are near-black read poorly on a dark card; those use the text colour instead.
export function brandColor(kind) {
  const hex = BRANDS[kind]?.hex ?? '9C9EB0';
  const n = parseInt(hex, 16);
  const lum = 0.2126 * (n >> 16) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255);
  return lum < 60 ? 'var(--text)' : '#' + hex;
}
