<script>
  // Opening the Discord app: the frame itself lives in the Apps Shard so it stays loaded (DiscordFrame.svelte).
  import { discord } from '../../lib/discord.svelte.js';
  discord.opened = true;
</script>
