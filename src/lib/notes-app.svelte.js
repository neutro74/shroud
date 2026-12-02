// Notes, kept with your account: the Notes app edits them and the Note widget shows one.
import { syncedDoc } from './account.svelte.js';

export const notesDoc = syncedDoc('notebook', { notes: [] });

export const newId = () => 'n' + Math.random().toString(36).slice(2, 10);
export function newNote(fields = {}) {
  const n = { id: newId(), title: '', body: '', pinned: false, updated: Date.now(), ...fields };
  notesDoc.data.notes = [n, ...notesDoc.data.notes];
  return n;
}
export const sorted = (list) => [...list].sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || b.updated - a.updated);
export const titleOf = (n) => n.title.trim() || n.body.trim().split('\n')[0].slice(0, 60) || 'New note';
export const preview = (n) => (n.title.trim() ? n.body : n.body.split('\n').slice(1).join(' ')).replace(/\s+/g, ' ').trim().slice(0, 120);

// Widget notes from before the Notes app become notes, once.
const old = syncedDoc('notes', {});
$effect.root(() => {
  $effect(() => {
    if (!old.ready || !notesDoc.ready) return;
    const texts = Object.values(old.data ?? {}).filter((t) => typeof t === 'string' && t.trim());
    if (!texts.length) return;
    for (const t of texts) if (!notesDoc.data.notes.some((n) => n.body === t)) newNote({ body: t });
    old.data = {};
  });
});

// Asks the Notes app to show a note (Home's widget sets it; the app picks it up and clears it).
export const notesUi = $state({ open: null });
