<script>
  import { settings } from '../../lib/state.svelte.js';
  import { reset, chat } from '../../lib/ai.svelte.js';
  import Group from '../ui/Group.svelte';
  import Row from '../ui/Row.svelte';
  import Switch from '../ui/Switch.svelte';
  import Segmented from '../ui/Segmented.svelte';
  import { Trash2 } from '@lucide/svelte';
</script>

<Group>
  <Row label="Model" desc="Flash is quick; Pro is slower and better at harder questions.">
    <Segmented bind:value={settings.ai.model} options={[{ value: 'flash', label: 'Flash' }, { value: 'pro', label: 'Pro' }]} />
  </Row>
  <Row label="Thinking" desc="How long it reasons before answering.">
    <Segmented bind:value={settings.ai.effort} options={[{ value: 'low', label: 'Quick' }, { value: 'high', label: 'Deep' }, { value: 'max', label: 'Max' }]} />
  </Row>
  <Row label="Browser control" desc="Lets it open pages, read them, click, type and switch tabs.">
    <Switch bind:checked={settings.ai.browse} />
  </Row>
  <Row label="Show thinking" desc="Its reasoning, folded up above each answer.">
    <Switch bind:checked={settings.ai.showThinking} />
  </Row>
  <Row label="Conversation" desc={chat.items.length ? `${Math.ceil(chat.items.length / 2)} messages` : 'Nothing yet'}>
    <button class="btn" disabled={!chat.items.length} onclick={reset}><Trash2 size={14} /> Clear</button>
  </Row>
</Group>
