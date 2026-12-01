// Shroud's own pages, opened in tabs at shroud://<name> like a browser's internal pages.
import { Sparkle, CircleUser, ShieldCheck, LayoutGrid, Gamepad2, MessagesSquare, Sparkles, Calculator, CloudSun, Code, FileCode, TvMinimalPlay } from '@lucide/svelte';

export const PAGES = {
  home: { title: 'Home', icon: Sparkle },
  account: { title: 'Account', icon: CircleUser },
  admin: { title: 'Admin', icon: ShieldCheck, admin: true },
  apps: { title: 'Apps', icon: LayoutGrid },
  games: { title: 'Games', icon: Gamepad2 },
  chat: { title: 'Chat', icon: MessagesSquare },
  ai: { title: 'Assistant', icon: Sparkles },
  calculator: { title: 'Calculator', icon: Calculator },
  weather: { title: 'Weather', icon: CloudSun },
  code: { title: 'Code', icon: Code },
  html: { title: 'HTML', icon: FileCode },
  youtube: { title: 'YouTube', icon: TvMinimalPlay },
};

export const isInternal = (url) => typeof url === 'string' && url.startsWith('shroud://');
// 'shroud://account/links' → { name: 'account', rest: 'links' }
export function pageOf(url) {
  if (!isInternal(url)) return null;
  const [name, ...rest] = url.slice(9).split('/');
  return PAGES[name] ? { name, rest: rest.join('/'), ...PAGES[name] } : { name: 'home', rest: '', ...PAGES.home };
}
export const pageUrl = (name, rest = '') => `shroud://${name}${rest ? '/' + rest : ''}`;
