// The notification center and friends, on the client. Notes come from the Pi (mentions, DMs, friend requests),
// pop up as a toast unless you're already looking at what they're about, and stay in the center until cleared.
import { api, account } from './account.svelte.js';
import { chat, listen, go as goChannel, isViewing, addUsers } from './chat.svelte.js';
import { toast, ui } from './state.svelte.js';
import { go } from './shards.js';

export const notes = $state({ list: [], loaded: false });
export const center = $state({ open: false });
export const friends = $state({ friends: [], incoming: [], outgoing: [], loaded: false });

export function describe(n) {
  const who = n.data.from?.display ?? 'Someone';
  switch (n.kind) {
    case 'dm':
      return { title: who, text: n.count > 1 ? `${n.data.text}  ·  ${n.count} messages` : n.data.text };
    case 'mention':
      return { title: `${who} ${n.data.reply ? 'replied' : 'mentioned you'} in ${n.data.forum ? '' : '#'}${n.data.where}`, text: n.data.text };
    case 'friend-request':
      return { title: who, text: 'Sent you a friend request' };
    case 'friend-accept':
      return { title: who, text: 'Accepted your friend request' };
    default:
      return { title: 'Veil', text: n.data.text ?? '' };
  }
}

export async function loadNotes() {
  try {
    notes.list = (await api('GET', '/notes')).notes;
    notes.loaded = true;
  } catch {}
}

export function openNote(n) {
  center.open = false;
  if (!n.read) markRead([n.id]);
  if (n.kind === 'dm' || n.kind === 'mention') {
    go('chat');
    if (n.data.forum) goChannel(n.data.forum, n.data.channel);
    else goChannel(n.data.channel);
  } else if (n.kind.startsWith('friend')) {
    go('chat');
    goChannel('@friends');
  }
}

export function markRead(ids = null) {
  for (const n of notes.list) if (!ids || ids.includes(n.id)) n.read = true;
  api('POST', '/notes/read', ids ? { ids } : {}).catch(() => {});
}
export function clearNote(id = null) {
  notes.list = id == null ? [] : notes.list.filter((n) => n.id !== id);
  api('POST', '/notes/clear', id == null ? {} : { id }).catch(() => {});
}

function popup(n) {
  if (n.data.channel && isViewing(n.data.channel)) return markRead([n.id]);
  if (center.open) return;
  const { title, text } = describe(n);
  // In another tab or window: a system notification, when allowed.
  if (document.visibilityState !== 'visible' && 'Notification' in window && Notification.permission === 'granted') {
    try {
      const sys = new Notification(title, { body: text, tag: 'veil-' + n.id, silent: false });
      sys.onclick = () => (window.focus(), openNote(n));
    } catch {}
    return;
  }
  const actions =
    n.kind === 'friend-request'
      ? [
          { label: 'Accept', run: () => acceptFriend(n.data.from.id) },
          { label: 'Decline', run: () => removeFriend(n.data.from.id) },
        ]
      : [];
  toast(text, { title, user: n.data.from, duration: 6000, onclick: () => openNote(n), actions, key: 'note-' + n.id });
}

listen('note', ({ note }) => {
  if (note.data.from) addUsers({ [note.data.from.id]: { ...chat.users[note.data.from.id], ...note.data.from } });
  const i = notes.list.findIndex((x) => x.id === note.id);
  if (i !== -1) notes.list.splice(i, 1);
  notes.list.unshift(note);
  popup(note);
});
listen('notes', (d) => {
  if (d.cleared) notes.list = [];
  if (d.removed) notes.list = notes.list.filter((n) => !d.removed.includes(n.id));
  for (const n of notes.list) if (d.allRead || d.read?.includes(n.id)) n.read = true;
});
listen('friends', () => loadFriends());

/* ---------- friends ---------- */

function setFriends(r) {
  addUsers(r.users);
  Object.assign(friends, { friends: r.friends, incoming: r.incoming, outgoing: r.outgoing, loaded: true });
}
export async function loadFriends() {
  try {
    setFriends(await api('GET', '/friends'));
  } catch {}
}
// { user: id } from a profile, or { username } from the Add friend box.
export async function addFriend(who) {
  setFriends(await api('POST', '/friends/add', who));
}
export const acceptFriend = async (id) => setFriends(await api('POST', '/friends/accept', { user: id }));
export const removeFriend = async (id) => setFriends(await api('POST', '/friends/remove', { user: id }));
export function relation(id) {
  if (friends.friends.some((f) => f.id === id)) return 'friends';
  if (friends.incoming.some((f) => f.id === id)) return 'incoming';
  if (friends.outgoing.some((f) => f.id === id)) return 'outgoing';
  return null;
}

export function startNotes() {
  if (!account.user) return;
  loadNotes();
  loadFriends();
}
export const toggleCenter = () => (center.open = !center.open);
