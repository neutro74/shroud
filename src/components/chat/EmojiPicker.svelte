<script>
  // A compact emoji picker for reactions and messages.
  import { scale } from 'svelte/transition';
  let { onpick, onclose } = $props();
  const SETS = {
    Smileys: '😀 😃 😄 😁 😆 😅 🤣 😂 🙂 😉 😊 😇 🥰 😍 🤩 😘 😋 😛 😜 🤪 😝 🤑 🤗 🤭 🤫 🤔 🤐 🤨 😐 😑 😶 😏 😒 🙄 😬 😮‍💨 🤥 😌 😔 😪 🤤 😴 😷 🤒 🤕 🤢 🤮 🥵 🥶 🥴 😵 🤯 🤠 🥳 😎 🤓 🧐 😕 😟 🙁 😮 😯 😲 😳 🥺 😦 😧 😨 😰 😥 😢 😭 😱 😖 😣 😞 😓 😩 😫 🥱 😤 😡 😠 🤬 😈 💀 ☠️ 💩 🤡 👻 👽 🤖',
    Gestures: '👍 👎 👌 🤌 🤏 ✌️ 🤞 🤟 🤘 🤙 👈 👉 👆 👇 ☝️ ✋ 🤚 🖐️ 🖖 👋 🤝 🙏 ✍️ 💪 🦾 👀 👁️ 🧠 🫶 👏 🙌 👐 🤲',
    Hearts: '❤️ 🧡 💛 💚 💙 💜 🖤 🤍 🤎 💔 ❣️ 💕 💞 💓 💗 💖 💘 💝 ✨ ⭐ 🌟 💫 🔥 💯 💢 💥 💦 💨 🎉 🎊',
    Things: '🎮 🕹️ 🎲 🧩 🏆 🥇 ⚽ 🏀 🏈 🎵 🎶 🎧 📱 💻 🖥️ ⌨️ 🖱️ 📷 🎬 📺 📚 ✏️ 📌 📎 🔒 🔑 💡 🔔 📢 ⏰ ☕ 🍕 🍔 🍟 🌮 🍩 🍪 🎂 🍿 🥤',
    Nature: '🐶 🐱 🐭 🐹 🐰 🦊 🐻 🐼 🐨 🐯 🦁 🐮 🐷 🐸 🐵 🐔 🐧 🐦 🦆 🦉 🐺 🐴 🦄 🐝 🦋 🐌 🐢 🐍 🐙 🦈 🐳 🌸 🌻 🌲 🌵 🍀 🍁 🌙 ☀️ ⛅ 🌧️ ❄️ 🌈 🌊',
  };
  let tab = $state('Smileys');
  let q = $state('');
  const list = $derived(SETS[tab].split(' '));
</script>

<svelte:window onkeydown={(e) => e.key === 'Escape' && onclose?.()} />

<div class="ep" transition:scale={{ start: 0.94, duration: 180 }} role="dialog" tabindex="-1" onpointerdown={(e) => e.stopPropagation()}>
  <div class="tabs">
    {#each Object.keys(SETS) as k (k)}
      <button class:on={tab === k} onclick={() => (tab = k)} title={k}>{SETS[k].split(' ')[0]}</button>
    {/each}
  </div>
  <div class="grid">
    {#each list as e, i (e + i)}
      <button class="e" onclick={() => onpick(e)}>{e}</button>
    {/each}
  </div>
</div>

<style>
  .ep {
    width: 300px;
    padding: 8px;
    border-radius: 14px;
    background: var(--surface);
    border: 1px solid var(--line);
    box-shadow: 0 18px 44px -12px rgba(0, 0, 0, 0.6);
  }
  .tabs {
    display: flex;
    gap: 2px;
    padding-bottom: 6px;
    margin-bottom: 6px;
    border-bottom: 1px solid var(--line);
  }
  .tabs button {
    flex: 1;
    height: 30px;
    border-radius: 8px;
    font-size: 16px;
    filter: grayscale(0.7);
    opacity: 0.7;
  }
  .tabs button.on,
  .tabs button:hover {
    background: var(--hover);
    filter: none;
    opacity: 1;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(8, 1fr);
    max-height: 220px;
    overflow-y: auto;
  }
  .e {
    height: 34px;
    border-radius: 8px;
    font-size: 20px;
    transition: transform var(--t) var(--spring);
  }
  .e:hover {
    background: var(--hover);
    transform: scale(1.18);
  }
</style>
