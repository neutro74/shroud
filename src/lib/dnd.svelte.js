// Tab drag and drop shared by the sidebar and the top bar.
import { session, ui } from './state.svelte.js';
import { moveTab, pinFromTab } from './tabs.svelte.js';

export const drop = $state({ id: null, where: null, group: null });

export function dragStart(e, tab) {
  ui.dragging = tab.id;
  e.dataTransfer.effectAllowed = 'move';
  e.dataTransfer.setData('text/plain', tab.url);
}

export function dragEnd() {
  ui.dragging = null;
  drop.id = drop.where = drop.group = null;
}

// Over a tab: before or after it, depending on which half the pointer is in.
export function overTab(e, tab, horizontal = false) {
  if (!ui.dragging || ui.dragging === tab.id) return;
  e.preventDefault();
  const r = e.currentTarget.getBoundingClientRect();
  const after = horizontal ? e.clientX > r.left + r.width / 2 : e.clientY > r.top + r.height / 2;
  drop.id = tab.id;
  drop.where = after ? 'after' : 'before';
  drop.group = null;
}

export function overGroup(e, groupId) {
  if (!ui.dragging) return;
  e.preventDefault();
  drop.id = null;
  drop.group = groupId;
  drop.where = 'into';
}

export function overPins(e) {
  if (!ui.dragging) return;
  e.preventDefault();
  drop.id = null;
  drop.group = null;
  drop.where = 'pin';
}

export function overLoose(e) {
  if (!ui.dragging) return;
  e.preventDefault();
  if (e.target !== e.currentTarget) return;
  drop.id = null;
  drop.group = null;
  drop.where = 'loose';
}

export function finish(e) {
  e.preventDefault();
  const id = ui.dragging;
  const tab = session.tabs.find((t) => t.id === id);
  if (tab) {
    if (drop.where === 'pin') {
      if (!tab.pinId) pinFromTab(id);
    } else if (drop.where === 'into') {
      tab.pinId = null;
      const last = session.tabs.findLastIndex((t) => t.groupId === drop.group);
      moveTab(id, last === -1 ? session.tabs.length : last + 1, drop.group);
    } else if (drop.where === 'loose') {
      tab.pinId = null;
      moveTab(id, session.tabs.length, null);
    } else if (drop.id) {
      const target = session.tabs.find((t) => t.id === drop.id);
      if (target) {
        tab.pinId = null;
        const i = session.tabs.indexOf(target) + (drop.where === 'after' ? 1 : 0);
        moveTab(id, i, target.groupId);
      }
    }
  }
  dragEnd();
}
