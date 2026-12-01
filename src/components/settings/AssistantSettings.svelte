<script>
  import { settings } from '../../lib/state.svelte.js';
  import { reset, chat } from '../../lib/ai.svelte.js';
  import Group from '../ui/Group.svelte';
  import Row from '../ui/Row.svelte';
  import Switch from '../ui/Switch.svelte';
  import Segmented from '../ui/Segmented.svelte';
  import { Trash2, SlidersHorizontal } from '@lucide/svelte';
  import { openPage } from '../../lib/tabs.svelte.js';
  import { ui } from '../../lib/state.svelte.js';
</script>

<Group>
  <Row label="Thinking" desc="Quick answers fast; Deep reasons longer on harder questions.">
    <Segmented bind:value={settings.ai.effort} options={[{ value: 'low', label: 'Quick' }, { value: 'high', label: 'Deep' }]} />
  </Row>
  <Row label="Browser control" desc="Lets it open pages in your tabs, read them, click, type, and switch, close or bookmark tabs.">
    <Switch bind:checked={settings.ai.browse} />
  </Row>
  <Row label="Show thinking" desc="Its reasoning, folded up above each answer.">
    <Switch bind:checked={settings.ai.showThinking} />
  </Row>
  <Row label="Personalize" desc="Your name, how it should answer, and what it remembers.">
    <button class="btn" onclick={() => ((ui.drawer = null), openPage('shroud://ai'))}><SlidersHorizontal size={14} /> Open</button>
  </Row>
  <Row label="Conversation" desc={chat.items.length ? `${Math.ceil(chat.items.length / 2)} messages` : 'Nothing yet'}>
    <button class="btn" disabled={!chat.items.length} onclick={reset}><Trash2 size={14} /> Clear</button>
  </Row>
</Group>
