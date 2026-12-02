// Study: flashcard decks, kept with your account. Cards come back on a spaced-repetition schedule (a simple SM-2:
// the better you knew one, the longer until you see it again), and the assistant can write a deck for you.
import { syncedDoc } from './account.svelte.js';
import { complete } from './aiquick.js';

export const study = syncedDoc('study', { decks: [] });

const id = (p) => p + Math.random().toString(36).slice(2, 10);
const DAY = 86400000;

export function newDeck(name, cards = []) {
  const d = { id: id('d'), name: name.trim().slice(0, 100) || 'New deck', cards: cards.map(card), at: Date.now(), studied: 0 };
  study.data.decks = [d, ...study.data.decks];
  return d;
}
export const card = ({ q, a }) => ({ id: id('c'), q: String(q ?? '').trim(), a: String(a ?? '').trim(), due: 0, ivl: 0, ease: 2.5, reps: 0, lapses: 0 });
export function deleteDeck(did) {
  study.data.decks = study.data.decks.filter((d) => d.id !== did);
}
export const deckOf = (did) => study.data.decks.find((d) => d.id === did);

export const isDue = (c, now = Date.now()) => !c.due || c.due <= now;
export const dueIn = (d) => d.cards.filter((c) => isDue(c)).length;
// How well a deck is known: the share of cards you've seen that are on intervals of at least three weeks... gently
// scaled so that a few good reviews already show progress.
export function mastery(d) {
  if (!d.cards.length) return 0;
  return d.cards.reduce((n, c) => n + Math.min(1, c.ivl / 21), 0) / d.cards.length;
}

// 1 again, 2 hard, 3 good, 4 easy.
export function grade(c, g) {
  const now = Date.now();
  if (g === 1) {
    c.lapses++;
    c.reps = 0;
    c.ivl = 0;
    c.ease = Math.max(1.3, c.ease - 0.2);
    c.due = now + 60_000;
    return;
  }
  c.reps++;
  if (c.reps === 1) c.ivl = g === 4 ? 3 : g === 3 ? 1 : 0.5;
  else if (c.reps === 2) c.ivl = g === 4 ? 7 : g === 3 ? 3 : 1.5;
  else c.ivl = Math.max(1, c.ivl * (g === 2 ? 1.2 : g === 4 ? c.ease * 1.3 : c.ease));
  c.ease = Math.max(1.3, c.ease + (g === 2 ? -0.15 : g === 4 ? 0.15 : 0));
  c.due = now + c.ivl * DAY;
}
export function nextLabel(c, g) {
  if (g === 1) return '1 min';
  const copy = { ...c };
  grade(copy, g);
  const d = copy.ivl;
  return d < 1 ? `${Math.round(d * 24)} hr` : d < 30 ? `${Math.round(d)} d` : `${Math.round(d / 30)} mo`;
}

// A deck written by the assistant, from a topic or from notes. Cards stream in as they're written.
export async function generate({ topic = '', notes = '', count = 15 }, onCards, signal) {
  const ask = notes
    ? `Make about ${count} flashcards that cover these notes well:\n\n${notes.slice(0, 12000)}`
    : `Make ${count} flashcards for studying: ${topic}`;
  const text = await complete(
    {
      system:
        'You write excellent study flashcards. Each card tests one idea. Questions are clear and specific; answers are short (a few words to two sentences) and correct. Cover the most important ideas first. Reply with only a JSON array like [{"q":"question","a":"answer"}], nothing else.',
      messages: [{ role: 'user', content: ask }],
      effort: 'low',
    },
    (so) => onCards?.(parse(so)),
    signal,
  );
  return parse(text);
}
// The cards so far from a JSON array that may still be arriving.
function parse(text) {
  const out = [];
  const re = /\{\s*"q"\s*:\s*"((?:[^"\\]|\\.)*)"\s*,\s*"a"\s*:\s*"((?:[^"\\]|\\.)*)"\s*\}/g;
  let m;
  while ((m = re.exec(text))) {
    try {
      out.push({ q: JSON.parse(`"${m[1]}"`), a: JSON.parse(`"${m[2]}"`) });
    } catch {}
  }
  return out;
}

// For the quiz: three wrong answers for a card, from the deck's other answers.
export function choicesFor(d, c) {
  const others = [...new Set(d.cards.filter((x) => x.id !== c.id && x.a && x.a !== c.a).map((x) => x.a))];
  for (let i = others.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [others[i], others[j]] = [others[j], others[i]];
  }
  const opts = [c.a, ...others.slice(0, 3)];
  for (let i = opts.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [opts[i], opts[j]] = [opts[j], opts[i]];
  }
  return opts;
}
