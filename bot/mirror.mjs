// Copies Discord's #announcements and #updates into Veil's chat channels of the same names: new posts, edits
// and deletes as they happen, and on start the latest posts, in case any came while the bot was down. Veil's
// server keeps each copy keyed by Discord's message id, so sending one twice changes nothing.
export const MIRRORED = ['announcements', 'updates'];

const date = (unix) => new Date(unix * 1000).toLocaleDateString('en-US', { dateStyle: 'medium', timeZone: 'UTC' });

// Discord's markup as chat text: people and channels by name, role pings and @everyone dropped (Veil has its
// own unread marks), custom emoji as :name:, timestamps as dates.
function plain(s, guild) {
  return (s ?? '')
    .replace(/<@!?(\d+)>/g, (_, id) => `@${guild.members.cache.get(id)?.displayName ?? 'someone'}`)
    .replace(/<@&\d+>/g, '')
    .replace(/@(everyone|here)\b/g, '')
    .replace(/<#(\d+)>/g, (_, id) => `#${guild.channels.cache.get(id)?.name ?? 'channel'}`)
    .replace(/<a?:(\w+):\d+>/g, ':$1:')
    .replace(/<t:(\d+)(?::\w)?>/g, (_, t) => date(Number(t)))
    .replace(/[ \t]+\n/g, '\n')
    .trim();
}

// The whole message as one text: what was typed, each embed's title, text and fields, and the link buttons.
export function toText(m, guild) {
  const parts = [plain(m.content, guild)];
  for (const e of m.embeds ?? []) {
    if (e.title) parts.push(e.url ? `**[${plain(e.title, guild)}](${e.url})**` : `**${plain(e.title, guild)}**`);
    if (e.description) parts.push(plain(e.description, guild));
    for (const f of e.fields ?? []) parts.push(`**${plain(f.name, guild)}**\n${plain(f.value, guild)}`);
  }
  const links = (m.components ?? []).flatMap((row) => row.components ?? []).filter((b) => b.url && b.label);
  if (links.length) parts.push(links.map((b) => `[${b.label}](${b.url})`).join(' · '));
  for (const a of m.attachments?.values() ?? []) if (!isMedia(a)) parts.push(`[${a.name}](${a.url})`);
  return parts.filter(Boolean).join('\n\n');
}

const isMedia = (a) => /^(image\/(png|jpeg|gif|webp)|video\/(mp4|webm))/.test(a.contentType ?? '');

// The message's pictures and clips, which Veil's server copies (Discord's links expire, and school networks block
// its CDN): attachments, then embeds' images.
export function mediaOf(m) {
  const urls = [...(m.attachments?.values() ?? [])].filter(isMedia).map((a) => a.url);
  for (const e of m.embeds ?? []) if (e.image?.proxyURL || e.image?.url) urls.push(e.image.proxyURL || e.image.url);
  return urls.slice(0, 10);
}

export function mirrorTo(send, guild) {
  const which = (c) => (c && !c.isThread?.() && MIRRORED.includes(c.name) ? c.name : null);
  const post = (m, op = 'post') =>
    send({
      op,
      channel: which(m.channel),
      ext: m.id,
      body: toText(m, guild),
      media: mediaOf(m),
      created: m.createdTimestamp,
      discord: m.author?.id,
      name: m.member?.displayName ?? m.author?.displayName ?? m.author?.username,
    });
  return {
    async created(m) {
      if (which(m.channel)) await post(m);
    },
    async edited(m) {
      if (!which(m.channel)) return;
      if (m.partial) m = await m.fetch().catch(() => null);
      if (m) await post(m, 'edit');
    },
    async deleted(m) {
      if (which(m.channel)) await send({ op: 'delete', channel: which(m.channel), ext: m.id });
    },
    // The newest posts of each channel, oldest first.
    async catchUp(limit = 25) {
      for (const name of MIRRORED) {
        const c = guild.channels.cache.find((c) => c.name === name && c.isTextBased?.());
        if (!c) continue;
        const msgs = await c.messages.fetch({ limit }).catch(() => null);
        for (const m of [...(msgs?.values() ?? [])].reverse()) await post(m);
      }
    },
  };
}
