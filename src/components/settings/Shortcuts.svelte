<script>
  import { SHORTCUTS } from '../../lib/keys.svelte.js';
  import { settings } from '../../lib/state.svelte.js';
  import Group from '../ui/Group.svelte';
  import Row from '../ui/Row.svelte';

  const all = $derived(settings.cloak.panicKey ? [...SHORTCUTS, { keys: settings.cloak.panicKey, label: 'Panic' }] : SHORTCUTS);
</script>

<Group>
  {#each all as s (s.label + s.keys)}
    <Row label={s.label}>
      <span class="keys">{#each s.keys.split('+') as k, i (i)}<span class="kbd">{k}</span>{/each}</span>
    </Row>
  {/each}
</Group>
<p class="note">They use Alt because the browser keeps Ctrl+T and Ctrl+W for itself. They also work inside sites.</p>

<style>
  .keys {
    display: flex;
    gap: 4px;
  }
  .kbd {
    font-size: 11px;
    padding: 2px 7px;
  }
  .note {
    margin: 8px 4px 0;
    color: var(--faint);
    font-size: 11.8px;
  }
</style>
