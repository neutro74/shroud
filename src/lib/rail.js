import { ui } from './state.svelte.js';

export function toggleDrawer(kind) {
  ui.drawer = ui.drawer === kind ? null : kind;
}

export function openSettings(section = null) {
  ui.drawer = 'settings';
  ui.settingsJump = section;
}
