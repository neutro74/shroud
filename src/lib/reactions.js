// Chat reactions: a small set of icons rather than emoji. Stored by name; older emoji reactions still show.
import { ThumbsUp, Heart, Laugh, Flame, Zap, Frown, Check, Eye } from '@lucide/svelte';

export const REACTIONS = {
  like: { icon: ThumbsUp, label: 'Like' },
  love: { icon: Heart, label: 'Love' },
  laugh: { icon: Laugh, label: 'Funny' },
  fire: { icon: Flame, label: 'Fire' },
  zap: { icon: Zap, label: 'Sharp' },
  sad: { icon: Frown, label: 'Sad' },
  check: { icon: Check, label: 'Done' },
  eyes: { icon: Eye, label: 'Seen' },
};
