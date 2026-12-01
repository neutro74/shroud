<script>
  // Section list for a page, with a highlight that glides to the chosen item.
  let { items, value = $bindable(), title = '', children = null } = $props();
  let nav = $state();
  let y = $state(0);
  let h = $state(0);
  $effect(() => {
    value;
    const el = nav?.querySelector(`[data-id="${value}"]`);
    if (el) (y = el.offsetTop), (h = el.offsetHeight);
  });
</script>

<nav class="sn" bind:this={nav}>
  {#if title}<h2>{title}</h2>{/if}
  <span class="hl" style:transform="translateY({y}px)" style:height="{h}px"></span>
  {#each items as it (it.id)}
    {#if it.heading}
      <span class="hd">{it.heading}</span>
    {:else}
      <button data-id={it.id} class:on={value === it.id} onclick={() => (value = it.id)}>
        {#if it.icon}<it.icon size={16} strokeWidth={1.8} />{/if}
        <span>{it.label}</span>
        {#if it.badge}<em>{it.badge}</em>{/if}
      </button>
    {/if}
  {/each}
  {#if children}<div class="foot">{@render children()}</div>{/if}
</nav>

<style>
  .sn {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 2px;
    width: 210px;
    flex: none;
    position: sticky;
    top: 0;
    align-self: flex-start;
  }
  h2 {
    margin: 0 10px 12px;
    font-size: 20px;
    font-weight: 700;
    letter-spacing: -0.015em;
  }
  .hd {
    margin: 14px 10px 4px;
    font-size: 11px;
    font-weight: 650;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: var(--faint);
  }
  .hl {
    position: absolute;
    left: 0;
    right: 0;
    top: 0;
    border-radius: 10px;
    background: var(--hover);
    box-shadow: 0 0 0 1px var(--line) inset;
    transition:
      transform 340ms var(--glide),
      height 340ms var(--glide);
    pointer-events: none;
  }
  button {
    position: relative;
    display: flex;
    align-items: center;
    gap: 10px;
    height: 36px;
    padding: 0 10px;
    border-radius: 10px;
    color: var(--muted);
    text-align: left;
    font-weight: 500;
    transition: color var(--t-fast);
  }
  button:hover,
  button.on {
    color: var(--text);
  }
  button span {
    flex: 1;
  }
  em {
    font-style: normal;
    font-size: 11px;
    padding: 1px 7px;
    border-radius: 99px;
    background: var(--raised);
    color: var(--muted);
  }
  .foot {
    margin-top: 14px;
    padding-top: 12px;
    border-top: 1px solid var(--line);
  }
</style>
