// Spotting the two questions everyone asks: where Veil is, and how to get in. Kept narrow on purpose, so "how do I
// link my Steam" or "my account logged out" don't set it off.
const ASKING = /\?|\b(how|where|what|whats|what's|wheres|where's|anyone|any1|can i|can someone|could|do i|is there|pls|plz|please|need|want)\b/i;

const LINK = [
  /\b(site|website|web site|url|domain|webpage)\b/i,
  /\b(the|veil'?s?|a|got|have|send|drop|dm|share|whats|what's|what is|wheres|where's|where is) (the )?link\b/i,
  /\blink (to|for) (veil|the site|it|this)\b/i,
  /^\s*link\s*\??\s*$/i,
  /\bwhere\b.{0,20}\b(is|do i find|can i find|can i get|do i get|do you get|is it|to find|to get)\b.{0,12}\bveil\b/i,
  /\bhow (do|can|would) (i|you|we) (open|use|get to|go to|find|get on|get onto|play on) (veil|it|the site)\b/i,
];

const ACCESS = [
  /\b(access token|invite code|invite token|signup code|sign up code|access code)s?\b/i,
  /\btokens?\b/i,
  /\b(get|need|request|want|have|give me|got) (an? )?(access|invite)\b/i,
  /\b(sign ?up|signup|register)\b/i,
  /\b(get|make|create|need|want|have) (an? |my )?(veil )?account\b/i,
  /\bhow (do|can) (i|you) (get in|join veil|get on veil)\b/i,
];

export function asks(text) {
  const t = String(text || '').slice(0, 400);
  if (!t || t.length > 300 || !ASKING.test(t)) return { link: false, access: false };
  return { link: LINK.some((r) => r.test(t)), access: ACCESS.some((r) => r.test(t)) };
}
