<script>
  import Modal from './Modal.svelte';

  let { title, fields, onsave, onclose, saveLabel = 'Save' } = $props();
  const values = $state(Object.fromEntries(fields.map((f) => [f.key, f.value ?? ''])));

  function submit(e) {
    e.preventDefault();
    onsave({ ...values });
  }
</script>

<Modal {onclose} width={360}>
  <form class="form" onsubmit={submit}>
    <h3>{title}</h3>
    {#each fields as f, i (f.key)}
      <label>
        <span>{f.label}</span>
        <!-- svelte-ignore a11y_autofocus -->
        <input class="field" bind:value={values[f.key]} autofocus={i === 0} placeholder={f.placeholder ?? ''} />
      </label>
    {/each}
    <div class="row">
      <button type="button" class="btn" onclick={onclose}>Cancel</button>
      <button type="submit" class="btn primary">{saveLabel}</button>
    </div>
  </form>
</Modal>

<style>
  .form {
    display: grid;
    gap: 12px;
    padding: 18px;
  }
  h3 {
    margin: 0 0 2px;
    font-size: 15px;
    font-weight: 600;
  }
  label {
    display: grid;
    gap: 6px;
    font-size: 12px;
    color: var(--muted);
  }
  .row {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 4px;
  }
</style>
