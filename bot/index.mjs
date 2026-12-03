// Veil's Discord bot. One server (GUILD_ID). It keeps the info messages (panels.mjs) in place, posts release notes
// when a new version of Veil goes out, welcomes people, gives out roles, answers common questions, runs
// looking-for-group posts and moderator applications, and helps moderate (warnings, timeouts, a mod log).
//
// Environment: DISCORD_TOKEN, GUILD_ID, VEIL_URL (the Veil server, e.g. http://127.0.0.1:8790), BOT_KEY (shared
// with the Veil server, for /verify), VEIL_LINK (optional: the link to open Veil; the permanent one by default),
// DATA_DIR (where bot.json is kept).
import {
  Client,
  GatewayIntentBits,
  Partials,
  Events,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  ModalBuilder,
  TextInputBuilder,
  TextInputStyle,
  SlashCommandBuilder,
  PermissionFlagsBits,
  ChannelType,
  ActivityType,
  MessageFlags,
  SystemChannelFlagsBitField,
  ChannelFlagsBitField,
} from 'discord.js';
import { readFileSync, writeFileSync, mkdirSync, renameSync } from 'node:fs';
import { join } from 'node:path';
import { panels, FAQ, COLOR, GITHUB, LINK } from './panels.mjs';
import { asks } from './answers.mjs';
import { mirrorTo } from './mirror.mjs';
const VEIL_LINK = process.env.VEIL_LINK || LINK;

const { DISCORD_TOKEN, GUILD_ID, BOT_KEY = '' } = process.env;
const VEIL_URL = (process.env.VEIL_URL || 'http://127.0.0.1:8790').replace(/\/$/, '');
const DATA_DIR = process.env.DATA_DIR || './data';
if (!DISCORD_TOKEN || !GUILD_ID) throw new Error('DISCORD_TOKEN and GUILD_ID are needed');

/* ---------- what the bot remembers ---------- */
mkdirSync(DATA_DIR, { recursive: true });
const FILE = join(DATA_DIR, 'bot.json');
let db = { panels: {}, warnings: {}, lfg: {}, apps: {}, access: {}, accessOpen: {}, lastVersion: null, lastCommit: null, migrated: false };
try {
  db = { ...db, ...JSON.parse(readFileSync(FILE, 'utf8')) };
} catch {}
let saveTimer;
const save = () => {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    writeFileSync(FILE + '.tmp', JSON.stringify(db, null, 1));
    renameSync(FILE + '.tmp', FILE);
  }, 300);
};

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent, GatewayIntentBits.GuildModeration],
  partials: [Partials.Message, Partials.Channel],
  allowedMentions: { parse: [] },
});
let guild;
const channel = (name) => guild?.channels.cache.find((c) => c.name === name);
const ch = (name) => (channel(name) ? `<#${channel(name).id}>` : `#${name}`);
const role = (name) => guild?.roles.cache.find((r) => r.name === name);
const embed = (title, text) => new EmbedBuilder().setColor(COLOR).setTitle(title).setDescription(text || null);
const ago = (ms) => {
  const s = Math.round(ms / 1000);
  return s < 90 ? `${s} s` : s < 5400 ? `${Math.round(s / 60)} min` : s < 129600 ? `${Math.round(s / 3600)} h` : `${Math.round(s / 86400)} days`;
};

async function log(title, text, fields = []) {
  const c = channel('mod-log');
  if (!c) return;
  await c.send({ embeds: [embed(title, text).addFields(fields).setTimestamp()] }).catch(() => {});
}

/* ---------- the info messages ---------- */
async function syncPanels() {
  const link = (name) => `https://discord.com/channels/${GUILD_ID}/${channel(name)?.id ?? ''}`;
  for (const p of panels({ ch, role, link })) {
    const body = { embeds: p.embeds, components: p.components ?? [] };
    if (p.forum) {
      await syncPost(p, body).catch((e) => console.error('post', p.key, e.message));
      continue;
    }
    const c = channel(p.channel);
    if (!c) continue;
    const id = db.panels[p.key];
    const old = id ? await c.messages.fetch(id).catch(() => null) : null;
    if (old) await old.edit(body).catch((e) => console.error('panel', p.key, e.message));
    else {
      const m = await c.send(body).catch((e) => console.error('panel', p.key, e.message));
      if (m) db.panels[p.key] = m.id;
    }
  }
  // Once: the welcome and rules were first posted by hand; the bot's own copies replace them.
  if (!db.migrated) {
    for (const name of ['welcome', 'rules']) {
      const c = channel(name);
      if (!c) continue;
      const msgs = await c.messages.fetch({ limit: 20 }).catch(() => null);
      for (const m of msgs?.values() ?? []) if (m.author.id !== client.user.id) await m.delete().catch(() => {});
    }
    // Applications now go through the form, so those channels are read-only.
    for (const name of ['discord-mod-apps', 'veil-mod-apps']) {
      const c = channel(name);
      if (c) await c.permissionOverwrites.edit(guild.roles.everyone, { SendMessages: false, SendMessagesInThreads: false, CreatePublicThreads: false }).catch(() => {});
    }
    db.migrated = true;
  }
  save();
}

// A forum post: made once, then its first message is kept matching panels.mjs. Pinned to the top and locked.
async function syncPost(p, body) {
  const forum = channel(p.forum);
  if (!forum || forum.type !== ChannelType.GuildForum) return;
  let t = db.panels[p.key] ? await guild.channels.fetch(db.panels[p.key]).catch(() => null) : null;
  if (t) {
    if (t.archived) await t.setArchived(false);
    const first = await t.fetchStarterMessage().catch(() => null);
    if (first) await first.edit(body);
    if (t.name !== p.title) await t.setName(p.title);
  } else {
    t = await forum.threads.create({ name: p.title, message: body });
    db.panels[p.key] = t.id;
  }
  if (!t.flags.has(ChannelFlagsBitField.Flags.Pinned)) await t.pin();
  if (!t.locked) await t.setLocked(true);
}

/* ---------- release notes ---------- */
async function checkRelease() {
  let latest;
  try {
    latest = await (await fetch(`${VEIL_URL}/wisp/latest`, { signal: AbortSignal.timeout(8000) })).json();
  } catch {
    return;
  }
  if (!latest?.version) return;
  client.user.setActivity(`Veil ${latest.version}`, { type: ActivityType.Watching });
  // The first time, just remember where things are; only versions after that are announced.
  if (!db.lastVersion) {
    db.lastVersion = latest.version;
    db.lastCommit = latest.commit ?? null;
    return save();
  }
  if (latest.version === db.lastVersion) return;
  const c = channel('updates');
  if (!c) return;
  const notes = (latest.notes ?? []).map((n) => `- ${n}`).join('\n') || 'Fixes and improvements.';
  const e = embed(`Veil ${latest.version}`, notes.slice(0, 3900)).setTimestamp(latest.at ?? Date.now());
  const buttons = [];
  if (VEIL_LINK) buttons.push(new ButtonBuilder().setStyle(ButtonStyle.Link).setLabel('Open Veil').setURL(VEIL_LINK));
  if (db.lastCommit && latest.commit) buttons.push(new ButtonBuilder().setStyle(ButtonStyle.Link).setLabel('Every change').setURL(`${GITHUB}/compare/${db.lastCommit}...${latest.commit}`));
  const r = role('Updates');
  const m = await c
    .send({ content: r ? `<@&${r.id}>` : undefined, embeds: [e], components: buttons.length ? [new ActionRowBuilder().addComponents(buttons)] : [], allowedMentions: { roles: r ? [r.id] : [] } })
    .catch((err) => console.error('release', err.message));
  if (m && c.type === ChannelType.GuildAnnouncement) await m.crosspost().catch(() => {});
  db.lastVersion = latest.version;
  db.lastCommit = latest.commit ?? db.lastCommit;
  save();
}

/* ---------- commands ---------- */
const MOD = PermissionFlagsBits.ModerateMembers;
const commands = [
  new SlashCommandBuilder().setName('help').setDescription('What the bot can do'),
  new SlashCommandBuilder().setName('veil').setDescription('What Veil is, and where to get it'),
  new SlashCommandBuilder().setName('status').setDescription("Is Veil's server up, and which version is out"),
  new SlashCommandBuilder()
    .setName('faq')
    .setDescription('Quick answers to common questions')
    .addStringOption((o) => o.setName('topic').setDescription('What about').setRequired(true).addChoices(...Object.entries(FAQ).map(([k, v]) => ({ name: v.title.slice(0, 100), value: k })))),
  new SlashCommandBuilder().setName('verify').setDescription('Get the Veil User role by linking your Veil account'),
  new SlashCommandBuilder()
    .setName('lfg')
    .setDescription('Find people to play with')
    .addStringOption((o) => o.setName('game').setDescription('What you want to play').setRequired(true).setMaxLength(80))
    .addIntegerOption((o) => o.setName('players').setDescription('How many people in total, you included').setMinValue(2).setMaxValue(32))
    .addStringOption((o) => o.setName('when').setDescription('When, e.g. "now" or "after school"').setMaxLength(60))
    .addStringOption((o) => o.setName('note').setDescription('Anything else').setMaxLength(200)),
  new SlashCommandBuilder().setName('solved').setDescription('Mark this help or bug post as done, and close it'),
  new SlashCommandBuilder()
    .setName('warn')
    .setDescription('Warn someone (they get a DM, it goes in the mod log)')
    .setDefaultMemberPermissions(MOD)
    .addUserOption((o) => o.setName('user').setDescription('Who').setRequired(true))
    .addStringOption((o) => o.setName('reason').setDescription('Why').setRequired(true).setMaxLength(400)),
  new SlashCommandBuilder()
    .setName('warnings')
    .setDescription("Someone's warnings")
    .setDefaultMemberPermissions(MOD)
    .addUserOption((o) => o.setName('user').setDescription('Who').setRequired(true)),
  new SlashCommandBuilder()
    .setName('clearwarnings')
    .setDescription("Clear someone's warnings")
    .setDefaultMemberPermissions(MOD)
    .addUserOption((o) => o.setName('user').setDescription('Who').setRequired(true)),
  new SlashCommandBuilder()
    .setName('timeout')
    .setDescription('Time someone out')
    .setDefaultMemberPermissions(MOD)
    .addUserOption((o) => o.setName('user').setDescription('Who').setRequired(true))
    .addIntegerOption((o) => o.setName('minutes').setDescription('How long').setRequired(true).setMinValue(1).setMaxValue(40320))
    .addStringOption((o) => o.setName('reason').setDescription('Why').setMaxLength(400)),
  new SlashCommandBuilder()
    .setName('untimeout')
    .setDescription('End a timeout early')
    .setDefaultMemberPermissions(MOD)
    .addUserOption((o) => o.setName('user').setDescription('Who').setRequired(true)),
  new SlashCommandBuilder()
    .setName('purge')
    .setDescription('Delete recent messages in this channel')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages)
    .addIntegerOption((o) => o.setName('count').setDescription('How many (up to 100)').setRequired(true).setMinValue(1).setMaxValue(100))
    .addUserOption((o) => o.setName('user').setDescription('Only messages from this person')),
  new SlashCommandBuilder()
    .setName('slowmode')
    .setDescription("Set this channel's slowmode")
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels)
    .addIntegerOption((o) => o.setName('seconds').setDescription('0 turns it off').setRequired(true).setMinValue(0).setMaxValue(21600)),
  new SlashCommandBuilder()
    .setName('announce')
    .setDescription('Post an announcement')
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
    .addStringOption((o) => o.setName('title').setDescription('Headline').setRequired(true).setMaxLength(200))
    .addStringOption((o) => o.setName('text').setDescription('The announcement (use \\n for new lines)').setRequired(true).setMaxLength(3500))
    .addStringOption((o) => o.setName('ping').setDescription('Who to ping').addChoices({ name: 'Nobody', value: 'none' }, { name: 'Updates role', value: 'Updates' }, { name: 'Events role', value: 'Events' }, { name: 'Everyone', value: 'everyone' })),
  new SlashCommandBuilder()
    .setName('token')
    .setDescription('Make a Veil access token (Veil admins only)')
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
    .addUserOption((o) => o.setName('for').setDescription('DM the token to this person'))
    .addIntegerOption((o) => o.setName('uses').setDescription('How many accounts it can make (default 1)').setMinValue(1).setMaxValue(100))
    .addIntegerOption((o) => o.setName('days').setDescription('Days until it expires (default 7)').setMinValue(1).setMaxValue(90))
    .addStringOption((o) => o.setName('note').setDescription('A note for the admin list, e.g. who it is for').setMaxLength(80)),
  new SlashCommandBuilder().setName('resync').setDescription('Re-post or update the info messages (welcome, rules, roles, applications)').setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
].map((c) => c.toJSON());

const isMod = (member) => member?.permissions.has(MOD);
const reply = (i, title, text, opts = {}) => i.reply({ embeds: [embed(title, text)], flags: opts.public ? undefined : MessageFlags.Ephemeral });

// Asks Veil's server for a member access token. It only makes one if `by` (a Discord user) is verified as a Veil
// admin's own account. Gives { status, code, uses, expires, by } or null if the server didn't answer.
async function makeToken(by, { uses = 1, days = 7, note = '' } = {}) {
  try {
    const res = await fetch(`${VEIL_URL}/wisp/internal/invite`, {
      method: 'POST',
      headers: { 'x-bot-key': BOT_KEY, 'content-type': 'application/json' },
      body: JSON.stringify({ discord: by, uses, days, note }),
      signal: AbortSignal.timeout(8000),
    });
    return { status: res.status, ...(await res.json().catch(() => ({}))) };
  } catch {
    return null;
  }
}
const NOT_ADMIN = 'Your Discord needs to be connected to a Veil admin account first: in Veil, **Settings**, then **Connections**, then **Connect** Discord.';
const masked = (code) => `${code.slice(0, 4)}-••••-••••`;
const expiry = (r) => (r.expires ? `<t:${Math.floor(r.expires / 1000)}:R>` : 'never');

// The token, DMed with how to use it. False if they don't take DMs.
function sendToken(user, r) {
  const terms = `Works for ${r.uses === 1 ? 'one account' : `${r.uses} accounts`}, expires ${expiry(r)}.`;
  const dm = embed('Your Veil access token', `\`\`\`${r.code}\`\`\`Open Veil, choose **Create account**, and enter this as the access token. ${terms}`);
  const row = new ActionRowBuilder().addComponents(new ButtonBuilder().setStyle(ButtonStyle.Link).setLabel('Open Veil').setURL(VEIL_LINK));
  return user.send({ embeds: [dm], components: [row] }).then(() => true).catch(() => false);
}

async function veilLookup(discordId) {
  if (!BOT_KEY) return null;
  try {
    const r = await fetch(`${VEIL_URL}/wisp/internal/discord/${discordId}`, { headers: { 'x-bot-key': BOT_KEY }, signal: AbortSignal.timeout(8000) });
    return r.ok ? await r.json() : null;
  } catch {
    return null;
  }
}

// Sends a post, edit or delete from #announcements or #updates to Veil's chat (mirror.mjs).
async function toVeil(payload) {
  if (!BOT_KEY) return;
  try {
    const r = await fetch(`${VEIL_URL}/wisp/internal/mirror`, {
      method: 'POST',
      headers: { 'x-bot-key': BOT_KEY, 'content-type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) console.error('mirror', payload.op, payload.ext, r.status, await r.text().catch(() => ''));
  } catch (e) {
    console.error('mirror', payload.op, payload.ext, e.message);
  }
}
let mirror = null;

const handlers = {
  async help(i) {
    const lines = [
      '`/veil` what Veil is and where to get it',
      '`/status` whether Veil is up, and the newest version',
      '`/faq` quick answers to common questions',
      '`/verify` get the Veil User role',
      '`/lfg` find people to play with',
      `\`/solved\` close your post in ${ch('help')} or ${ch('bugs')} once it's sorted`,
    ];
    if (isMod(i.member)) lines.push('', '**Staff**', '`/warn`, `/warnings`, `/clearwarnings`, `/timeout`, `/untimeout`, `/purge`, `/slowmode`, `/announce`, `/token`, `/resync`');
    return reply(i, 'What I can do', lines.join('\n'));
  },

  async veil(i) {
    const e = embed('Veil', "A private web browser and desktop that runs in a single browser tab. It browses through a proxy, so the network you're on only sees one site, and around that it has widgets, apps, chat with voice, games and an assistant.");
    const row = new ActionRowBuilder();
    if (VEIL_LINK) row.addComponents(new ButtonBuilder().setStyle(ButtonStyle.Link).setLabel('Open Veil').setURL(VEIL_LINK));
    row.addComponents(new ButtonBuilder().setStyle(ButtonStyle.Link).setLabel('GitHub').setURL(GITHUB));
    return i.reply({ embeds: [e], components: [row], flags: MessageFlags.Ephemeral });
  },

  async status(i) {
    await i.deferReply({ flags: MessageFlags.Ephemeral });
    const t0 = Date.now();
    let up = false;
    let latest = null;
    try {
      up = (await fetch(`${VEIL_URL}/health`, { signal: AbortSignal.timeout(8000) })).ok;
      latest = await (await fetch(`${VEIL_URL}/wisp/latest`, { signal: AbortSignal.timeout(8000) })).json();
    } catch {}
    const ms = Date.now() - t0;
    const e = embed('Status')
      .addFields(
        { name: 'Veil server', value: up ? `Up (answered in ${ms} ms)` : 'Not answering right now', inline: true },
        { name: 'Newest version', value: latest?.version ? `${latest.version}, out ${ago(Date.now() - latest.at)} ago` : 'Unknown', inline: true },
        { name: 'Bot', value: `Up for ${ago(process.uptime() * 1000)}, ${client.ws.ping} ms to Discord`, inline: true },
      )
      .setTimestamp();
    return i.editReply({ embeds: [e] });
  },

  async faq(i) {
    const f = FAQ[i.options.getString('topic')];
    const text = f.text.replace(/#(help|bugs|suggestions|general|get-access)\b/g, (m, n) => ch(n));
    return i.reply({ embeds: [embed(f.title, text)] });
  },

  async verify(i) {
    const r = role('Veil User');
    if (!r) return reply(i, 'Not set up', 'There is no Veil User role on this server.');
    if (i.member.roles.cache.has(r.id)) return reply(i, 'Already done', 'You already have the Veil User role.');
    await i.deferReply({ flags: MessageFlags.Ephemeral });
    const v = await veilLookup(i.user.id);
    const how = 'In Veil, open **Settings**, then **Connections**, and connect Discord (with **Connect**, so it signs you in to check). Then run `/verify` again.';
    if (!v) return i.editReply({ embeds: [embed('Can\'t check right now', "Veil's server didn't answer. Try again in a bit.")] });
    if (!v.linked) return i.editReply({ embeds: [embed('No Veil account found', how)] });
    if (!v.verified) return i.editReply({ embeds: [embed('Almost', `Your Discord is on **${v.display}**'s Veil profile, but it was added by hand, so it can't prove it's yours. ${how}`)] });
    await i.member.roles.add(r, `Veil account ${v.username}`);
    await log('Verified', `<@${i.user.id}> linked to Veil account **${v.username}**`);
    return i.editReply({ embeds: [embed('Verified', `You're **${v.display}** on Veil. You now have the Veil User role.`)] });
  },

  async lfg(i) {
    const c = channel('looking-for-group') ?? i.channel;
    const post = { host: i.user.id, game: i.options.getString('game'), max: i.options.getInteger('players') ?? null, when: i.options.getString('when') ?? '', note: i.options.getString('note') ?? '', members: [i.user.id], open: true, at: Date.now() };
    const m = await c.send(lfgMessage(post));
    db.lfg[m.id] = post;
    save();
    return reply(i, 'Posted', `Your group is up in ${c.id === i.channelId ? 'this channel' : `<#${c.id}>`}.`);
  },

  async solved(i) {
    const t = i.channel;
    const forum = t?.parent;
    if (!t?.isThread() || !forum || !['help', 'bugs'].includes(forum.name)) return reply(i, 'Not here', `Use this inside a post in ${ch('help')} or ${ch('bugs')}.`);
    if (t.ownerId !== i.user.id && !isMod(i.member)) return reply(i, 'Not yours', 'Only the person who made this post, or staff, can close it.');
    const tag = forum.availableTags.find((x) => x.name === (forum.name === 'help' ? 'Solved' : 'Fixed'));
    if (tag && !t.appliedTags.includes(tag.id)) await t.setAppliedTags([...t.appliedTags, tag.id].slice(0, 5)).catch(() => {});
    await i.reply({ embeds: [embed(forum.name === 'help' ? 'Solved' : 'Fixed', 'Closing this post. Make a new one if it comes back.')] });
    await t.setArchived(true, `closed by ${i.user.tag}`).catch(() => {});
  },

  async warn(i) {
    const u = i.options.getUser('user');
    const reason = i.options.getString('reason');
    (db.warnings[u.id] ??= []).push({ by: i.user.id, reason, at: Date.now() });
    save();
    const n = db.warnings[u.id].length;
    const dm = await u.send({ embeds: [embed(`A warning from ${guild.name}`, reason).setFooter({ text: `Warning ${n}` })] }).then(() => true).catch(() => false);
    await log('Warning', `<@${u.id}> by <@${i.user.id}>`, [{ name: 'Reason', value: reason }, { name: 'Total', value: String(n), inline: true }]);
    return reply(i, 'Warned', `<@${u.id}> has ${n} warning${n === 1 ? '' : 's'}.${dm ? '' : " They don't take DMs, so they weren't told directly."}`);
  },

  async warnings(i) {
    const u = i.options.getUser('user');
    const w = db.warnings[u.id] ?? [];
    return reply(i, `Warnings for ${u.username}`, w.length ? w.map((x, n) => `**${n + 1}.** ${x.reason} (by <@${x.by}>, <t:${Math.floor(x.at / 1000)}:R>)`).join('\n') : 'None.');
  },

  async clearwarnings(i) {
    const u = i.options.getUser('user');
    delete db.warnings[u.id];
    save();
    await log('Warnings cleared', `<@${u.id}> by <@${i.user.id}>`);
    return reply(i, 'Cleared', `<@${u.id}> has no warnings now.`);
  },

  async timeout(i) {
    const member = i.options.getMember('user');
    const minutes = i.options.getInteger('minutes');
    const reason = i.options.getString('reason') ?? 'No reason given';
    if (!member?.moderatable) return reply(i, "Can't do that", "I can't time that person out (they may be staff, or above me).");
    await member.timeout(minutes * 60_000, `${reason} (by ${i.user.tag})`);
    await log('Timeout', `<@${member.id}> for ${minutes} min by <@${i.user.id}>`, [{ name: 'Reason', value: reason }]);
    return reply(i, 'Timed out', `<@${member.id}> for ${minutes} minute${minutes === 1 ? '' : 's'}.`);
  },

  async untimeout(i) {
    const member = i.options.getMember('user');
    if (!member?.moderatable) return reply(i, "Can't do that", "I can't change that person's timeout.");
    await member.timeout(null, `ended by ${i.user.tag}`);
    await log('Timeout ended', `<@${member.id}> by <@${i.user.id}>`);
    return reply(i, 'Done', `<@${member.id}> can talk again.`);
  },

  async purge(i) {
    const count = i.options.getInteger('count');
    const who = i.options.getUser('user');
    let msgs = await i.channel.messages.fetch({ limit: 100 });
    if (who) msgs = msgs.filter((m) => m.author.id === who.id);
    const gone = await i.channel.bulkDelete([...msgs.values()].slice(0, count), true);
    await log('Purge', `${gone.size} message${gone.size === 1 ? '' : 's'} in <#${i.channelId}> by <@${i.user.id}>${who ? `, from <@${who.id}>` : ''}`);
    return reply(i, 'Deleted', `${gone.size} message${gone.size === 1 ? '' : 's'}. Messages older than two weeks can't be bulk deleted.`);
  },

  async slowmode(i) {
    const s = i.options.getInteger('seconds');
    await i.channel.setRateLimitPerUser(s, `by ${i.user.tag}`);
    return reply(i, 'Slowmode', s ? `One message every ${s} seconds here.` : 'Off.');
  },

  async announce(i) {
    const c = channel('announcements');
    if (!c) return reply(i, 'No channel', 'There is no #announcements channel.');
    const ping = i.options.getString('ping') ?? 'none';
    const r = ping !== 'none' && ping !== 'everyone' ? role(ping) : null;
    const content = ping === 'everyone' ? '@everyone' : r ? `<@&${r.id}>` : undefined;
    const e = embed(i.options.getString('title'), i.options.getString('text').replace(/\\n/g, '\n')).setFooter({ text: i.member.displayName, iconURL: i.user.displayAvatarURL() }).setTimestamp();
    const m = await c.send({ content, embeds: [e], allowedMentions: { parse: ping === 'everyone' ? ['everyone'] : [], roles: r ? [r.id] : [] } });
    if (c.type === ChannelType.GuildAnnouncement) await m.crosspost().catch(() => {});
    return reply(i, 'Posted', `In <#${c.id}>.`);
  },

  async token(i) {
    await i.deferReply({ flags: MessageFlags.Ephemeral });
    const to = i.options.getUser('for');
    const r = await makeToken(i.user.id, {
      uses: i.options.getInteger('uses') ?? 1,
      days: i.options.getInteger('days') ?? 7,
      note: i.options.getString('note') ?? (to ? `Discord: ${to.username}` : `Discord, by ${i.user.username}`),
    });
    if (!r) return i.editReply({ embeds: [embed("Can't make one right now", "Veil's server didn't answer. Try again in a bit.")] });
    if (r.status === 403) return i.editReply({ embeds: [embed('Veil admins only', NOT_ADMIN)] });
    if (!r.code) return i.editReply({ embeds: [embed('Something went wrong', "The token wasn't made. Try again.")] });
    let sent = '';
    if (to) sent = (await sendToken(to, r)) ? `\n\nSent to <@${to.id}> in a DM.` : `\n\n<@${to.id}> doesn't take DMs, so pass it on yourself.`;
    await log('Access token made', `By <@${i.user.id}> (Veil: ${r.by})${to ? ` for <@${to.id}>` : ''}`, [
      { name: 'Token', value: masked(r.code), inline: true },
      { name: 'Uses', value: String(r.uses), inline: true },
      { name: 'Expires', value: expiry(r), inline: true },
    ]);
    return i.editReply({ embeds: [embed('Access token', `\`\`\`${r.code}\`\`\`Works for ${r.uses === 1 ? 'one account' : `${r.uses} accounts`}, expires ${expiry(r)}.${sent}`)] });
  },

  async resync(i) {
    await i.deferReply({ flags: MessageFlags.Ephemeral });
    await syncPanels();
    return i.editReply({ embeds: [embed('Done', 'The info messages match the bot again.')] });
  },
};

/* ---------- looking for group ---------- */
function lfgMessage(p) {
  const full = p.max && p.members.length >= p.max;
  const lines = [p.when && `**When:** ${p.when}`, p.note, `**Players:** ${p.members.map((u) => `<@${u}>`).join(', ')}${p.max ? ` (${p.members.length}/${p.max})` : ''}`].filter(Boolean);
  const e = embed(`${p.open ? '' : '[Closed] '}${p.game}`, lines.join('\n')).setFooter({ text: p.open ? (full ? 'Full' : 'Click Join to play') : 'Closed' });
  const row = new ActionRowBuilder().addComponents(
    new ButtonBuilder().setCustomId('lfg:join').setStyle(ButtonStyle.Primary).setLabel('Join').setDisabled(!p.open || !!full),
    new ButtonBuilder().setCustomId('lfg:leave').setStyle(ButtonStyle.Secondary).setLabel('Leave').setDisabled(!p.open),
    new ButtonBuilder().setCustomId('lfg:close').setStyle(ButtonStyle.Secondary).setLabel('Close').setDisabled(!p.open),
  );
  return { embeds: [e], components: [row], allowedMentions: { parse: [] } };
}

/* ---------- buttons and forms ---------- */
async function onButton(i) {
  const [kind, arg] = i.customId.split(':');
  if (kind === 'role') {
    const r = role(arg);
    if (!r) return reply(i, 'Missing', `There is no ${arg} role.`);
    const has = i.member.roles.cache.has(r.id);
    await (has ? i.member.roles.remove(r) : i.member.roles.add(r));
    return reply(i, has ? `${arg} off` : `${arg} on`, has ? `You won't be pinged for ${arg.toLowerCase()} now.` : `You'll be pinged for ${arg.toLowerCase()}.`);
  }
  if (kind === 'lfg') {
    const p = db.lfg[i.message.id];
    if (!p || !p.open) return reply(i, 'Closed', 'This group is closed.');
    if (arg === 'join') {
      if (p.members.includes(i.user.id)) return reply(i, "You're in", 'You already joined.');
      if (p.max && p.members.length >= p.max) return reply(i, 'Full', 'This group is full.');
      p.members.push(i.user.id);
    } else if (arg === 'leave') {
      if (i.user.id === p.host) return reply(i, "It's yours", 'Use Close to end your own group.');
      p.members = p.members.filter((u) => u !== i.user.id);
    } else if (arg === 'close') {
      if (i.user.id !== p.host && !isMod(i.member)) return reply(i, 'Not yours', 'Only the person who made this group can close it.');
      p.open = false;
    }
    save();
    await i.update(lfgMessage(p));
    if (arg === 'join') await i.followUp({ content: `<@${p.host}>, <@${i.user.id}> joined your group.`, allowedMentions: { users: [p.host] } }).catch(() => {});
    return;
  }
  if (kind === 'access' && arg === 'request') {
    const vu = role('Veil User');
    if (vu && i.member.roles.cache.has(vu.id)) return reply(i, 'You already have an account', "You have the Veil User role, so you're already on Veil. Lost your password? Ask in the help forum.");
    const open = db.accessOpen[i.user.id];
    if (open && db.access[open] && !db.access[open].decided) return reply(i, 'Already asked', "Your request is with the admins. You'll get a DM when there's an answer.");
    const modal = new ModalBuilder()
      .setCustomId('accessform:new')
      .setTitle('Request access to Veil')
      .addComponents(
        ...[
          ['why', 'What do you want to use Veil for?', TextInputStyle.Paragraph, 500, true],
          ['found', 'How did you hear about Veil?', TextInputStyle.Short, 120, true],
        ].map(([id, label, style, max, req]) => new ActionRowBuilder().addComponents(new TextInputBuilder().setCustomId(id).setLabel(label).setStyle(style).setMaxLength(max).setRequired(req))),
      );
    return i.showModal(modal);
  }
  if (kind === 'acc') {
    const a = db.access[i.message.id];
    if (!a || a.decided) return reply(i, 'Already handled', 'Someone has dealt with this one.');
    if (arg === 'approve') {
      await i.deferReply({ flags: MessageFlags.Ephemeral });
      const user = await client.users.fetch(a.user).catch(() => null);
      const r = await makeToken(i.user.id, { uses: 1, days: 7, note: `Discord: ${user?.username ?? a.user}` });
      if (!r) return i.editReply({ embeds: [embed("Can't make one right now", "Veil's server didn't answer. Try again in a bit.")] });
      if (r.status === 403) return i.editReply({ embeds: [embed('Only Veil admins can approve', NOT_ADMIN)] });
      if (!r.code) return i.editReply({ embeds: [embed('Something went wrong', "The token wasn't made. Try again.")] });
      const sent = user ? await sendToken(user, r) : false;
      a.decided = 'approved';
      a.by = i.user.id;
      delete db.accessOpen[a.user];
      save();
      await i.message.edit({ embeds: [EmbedBuilder.from(i.message.embeds[0]).setFooter({ text: `Approved by ${i.member.displayName}${sent ? '' : ' (DMs closed)'}` })], components: [] });
      await log('Access approved', `<@${a.user}> by <@${i.user.id}>`, [{ name: 'Token', value: masked(r.code), inline: true }]);
      return i.editReply({ embeds: [embed('Approved', sent ? `The token is in <@${a.user}>'s DMs.` : `<@${a.user}> doesn't take DMs, so give them this yourself:\n\`\`\`${r.code}\`\`\``)] });
    }
    if (arg === 'deny') {
      if (!isMod(i.member)) return reply(i, 'Staff only', 'Only staff can turn down requests.');
      a.decided = 'denied';
      a.by = i.user.id;
      delete db.accessOpen[a.user];
      save();
      await i.update({ embeds: [EmbedBuilder.from(i.message.embeds[0]).setFooter({ text: `Turned down by ${i.member.displayName}` })], components: [] });
      const user = await client.users.fetch(a.user).catch(() => null);
      await user?.send({ embeds: [embed('About your Veil access request', "It's a no for now. You're welcome to ask again later.")] }).catch(() => {});
      return log('Access turned down', `<@${a.user}> by <@${i.user.id}>`);
    }
  }
  if (kind === 'apply') {
    const modal = new ModalBuilder()
      .setCustomId(`applyform:${arg}`)
      .setTitle(arg === 'veil' ? 'Moderate Veil' : 'Moderate this server')
      .addComponents(
        ...[
          ['age', 'How old are you?', TextInputStyle.Short, 3],
          ['tz', 'Your time zone, and when you are usually around', TextInputStyle.Short, 100],
          ['exp', 'Have you moderated anywhere before?', TextInputStyle.Paragraph, 600],
          ['why', 'Why do you want to?', TextInputStyle.Paragraph, 1000],
          ...(arg === 'veil' ? [['veil', 'Your Veil username', TextInputStyle.Short, 40]] : []),
        ].map(([id, label, style, max]) => new ActionRowBuilder().addComponents(new TextInputBuilder().setCustomId(id).setLabel(label).setStyle(style).setMaxLength(max).setRequired(true))),
      );
    return i.showModal(modal);
  }
  if (kind === 'app') {
    if (!isMod(i.member)) return reply(i, 'Staff only', 'Only staff can decide applications.');
    const a = db.apps[i.message.id];
    if (!a || a.decided) return reply(i, 'Already decided', 'This one has been handled.');
    a.decided = arg;
    a.by = i.user.id;
    save();
    const e = EmbedBuilder.from(i.message.embeds[0]).setFooter({ text: `${arg === 'accept' ? 'Accepted' : 'Declined'} by ${i.member.displayName}` });
    await i.update({ embeds: [e], components: [] });
    const user = await client.users.fetch(a.user).catch(() => null);
    const where = a.kind === 'veil' ? 'Veil' : guild.name;
    await user?.send({ embeds: [embed(arg === 'accept' ? 'Your application was accepted' : 'About your application', arg === 'accept' ? `Thanks for applying to moderate ${where}. Staff will be in touch about what comes next.` : `Thanks for applying to moderate ${where}. It's a no for now, but you're welcome to apply again later.`)] }).catch(() => {});
    return log('Application', `<@${a.user}> (${a.kind}) ${arg === 'accept' ? 'accepted' : 'declined'} by <@${i.user.id}>`);
  }
}

async function onModal(i) {
  const [kind, arg] = i.customId.split(':');
  if (kind === 'accessform') return onAccessForm(i);
  if (kind !== 'applyform') return;
  const staff = channel('staff');
  if (!staff) return reply(i, 'Not set up', 'There is nowhere to send applications yet.');
  const f = (id) => i.fields.getTextInputValue(id);
  const e = embed(`${arg === 'veil' ? 'Veil' : 'Server'} moderator application`, `From <@${i.user.id}> (${i.user.username})`)
    .setThumbnail(i.user.displayAvatarURL())
    .addFields(
      { name: 'Age', value: f('age'), inline: true },
      { name: 'Time zone', value: f('tz'), inline: true },
      ...(arg === 'veil' ? [{ name: 'Veil username', value: f('veil'), inline: true }] : []),
      { name: 'Experience', value: f('exp') },
      { name: 'Why', value: f('why') },
    )
    .setTimestamp();
  const row = new ActionRowBuilder().addComponents(
    new ButtonBuilder().setCustomId('app:accept').setStyle(ButtonStyle.Success).setLabel('Accept'),
    new ButtonBuilder().setCustomId('app:decline').setStyle(ButtonStyle.Danger).setLabel('Decline'),
  );
  const m = await staff.send({ embeds: [e], components: [row] });
  db.apps[m.id] = { user: i.user.id, kind: arg, at: Date.now() };
  save();
  return reply(i, 'Sent', "Thanks. Only staff can see your application; you'll get a DM when there's an answer.");
}

async function onAccessForm(i) {
  const c = channel('access-requests') ?? channel('staff');
  if (!c) return reply(i, 'Not set up', 'There is nowhere to send requests yet.');
  const f = (id) => i.fields.getTextInputValue(id);
  const days = Math.floor((Date.now() - i.user.createdTimestamp) / 864e5);
  const e = embed('Access request', `From <@${i.user.id}> (${i.user.username})`)
    .setThumbnail(i.user.displayAvatarURL())
    .addFields(
      { name: 'What for', value: f('why') },
      { name: 'Heard about it from', value: f('found') },
      { name: 'Discord account', value: `${days} day${days === 1 ? '' : 's'} old`, inline: true },
      { name: 'Joined the server', value: i.member.joinedTimestamp ? `<t:${Math.floor(i.member.joinedTimestamp / 1000)}:R>` : 'Unknown', inline: true },
    )
    .setTimestamp();
  const row = new ActionRowBuilder().addComponents(
    new ButtonBuilder().setCustomId('acc:approve').setStyle(ButtonStyle.Success).setLabel('Approve and send a token'),
    new ButtonBuilder().setCustomId('acc:deny').setStyle(ButtonStyle.Secondary).setLabel('Turn down'),
  );
  const m = await c.send({ embeds: [e], components: [row] });
  db.access[m.id] = { user: i.user.id, at: Date.now() };
  db.accessOpen[i.user.id] = m.id;
  save();
  return reply(i, 'Sent', "Thanks. An admin will look at it, and you'll get a DM with your token if it's a yes.");
}

/* ---------- answering "where is it" and "how do I get in" ---------- */
function answer(member, q) {
  const has = role('Veil User') && member?.roles.cache.has(role('Veil User').id);
  const lines = [];
  if (q.link) lines.push(`**Where Veil is:** use the **Open Veil** button below. That link always opens the newest version, so it's the one to bookmark. If it won't load, \`/status\` shows whether Veil is up.`);
  if (q.access && !has) lines.push(`**Getting in:** an account needs an access token. Ask for one in ${ch('get-access')}: fill in the short form, and the bot DMs you a token once an admin approves it.`);
  if (!lines.length) return null;
  const row = new ActionRowBuilder();
  if (q.link || has) row.addComponents(new ButtonBuilder().setStyle(ButtonStyle.Link).setLabel('Open Veil').setURL(VEIL_LINK));
  if (q.access && !has && channel('get-access')) row.addComponents(new ButtonBuilder().setStyle(ButtonStyle.Link).setLabel('Request access').setURL(`https://discord.com/channels/${GUILD_ID}/${channel('get-access').id}`));
  return { embeds: [embed(null, lines.join('\n\n'))], components: row.components.length ? [row] : [] };
}

// Not in staff channels, and not too often: once a minute per channel, once every ten minutes per person.
const quiet = { channel: new Map(), user: new Map() };
function mayAnswer(m) {
  const now = Date.now();
  const where = m.channel.isThread() ? m.channel.parent : m.channel;
  if (!where || where.parent?.name === 'Staff' || where.name === 'Staff') return false;
  if ((quiet.channel.get(m.channelId) ?? 0) > now || (quiet.user.get(m.author.id) ?? 0) > now) return false;
  quiet.channel.set(m.channelId, now + 60_000);
  quiet.user.set(m.author.id, now + 600_000);
  return true;
}

client.on(Events.MessageCreate, async (m) => {
  if (m.guildId === GUILD_ID) mirror?.created(m);
  if (m.guildId !== GUILD_ID || m.author.bot || !m.content) return;
  // A forum post's first message is answered with the post itself (ThreadCreate below).
  if (m.channel.isThread() && m.id === m.channelId) return;
  const q = asks(m.content);
  if (!q.link && !q.access) return;
  const body = answer(m.member, q);
  if (!body || !mayAnswer(m)) return;
  await m.reply({ ...body, allowedMentions: { repliedUser: false } }).catch(() => {});
});

/* ---------- events ---------- */
client.once(Events.ClientReady, async () => {
  guild = await client.guilds.fetch(GUILD_ID);
  await guild.channels.fetch();
  await guild.roles.fetch();
  await guild.commands.set(commands);
  // Join messages come from the bot (below), not Discord.
  await guild.setSystemChannelFlags(new SystemChannelFlagsBitField([SystemChannelFlagsBitField.Flags.SuppressJoinNotifications, SystemChannelFlagsBitField.Flags.SuppressJoinNotificationReplies])).catch(() => {});
  await syncPanels();
  mirror = mirrorTo(toVeil, guild);
  await mirror.catchUp();
  await checkRelease();
  setInterval(checkRelease, 60_000);
  console.log(`veil-bot ready as ${client.user.tag} in ${guild.name}`);
});

client.on(Events.InteractionCreate, async (i) => {
  if (i.guildId !== GUILD_ID) return;
  try {
    if (i.isChatInputCommand()) return await handlers[i.commandName]?.(i);
    if (i.isButton()) return await onButton(i);
    if (i.isModalSubmit()) return await onModal(i);
  } catch (e) {
    console.error(i.commandName ?? i.customId, e);
    const msg = { embeds: [embed('Something went wrong', 'That didn\'t work. Try again, or tell a moderator.')], flags: MessageFlags.Ephemeral };
    if (i.deferred || i.replied) await i.followUp(msg).catch(() => {});
    else await i.reply(msg).catch(() => {});
  }
});

client.on(Events.GuildMemberAdd, async (m) => {
  if (m.guild.id !== GUILD_ID || m.user.bot) return;
  const c = channel('general');
  if (c) {
    const e = embed(`Welcome, ${m.displayName}`, `Glad you're here. Start with ${ch('welcome')} and ${ch('rules')}, and ask anything in ${ch('help')}.`)
      .setThumbnail(m.user.displayAvatarURL())
      .setFooter({ text: `Member ${m.guild.memberCount}` });
    await c.send({ content: `<@${m.id}>`, embeds: [e], allowedMentions: { users: [m.id] } }).catch(() => {});
  }
  await log('Joined', `<@${m.id}> (${m.user.username}), account made <t:${Math.floor(m.user.createdTimestamp / 1000)}:R>`);
});

client.on(Events.GuildMemberRemove, (m) => m.guild.id === GUILD_ID && log('Left', `${m.user.username} (<@${m.id}>)`));
client.on(Events.GuildBanAdd, (b) => b.guild.id === GUILD_ID && log('Banned', `${b.user.username} (<@${b.user.id}>)${b.reason ? `: ${b.reason}` : ''}`));

client.on(Events.MessageDelete, (m) => m.guildId === GUILD_ID && mirror?.deleted(m));
client.on(Events.MessageUpdate, (_, m) => m.guildId === GUILD_ID && mirror?.edited(m));
client.on(Events.MessageDelete, (m) => {
  if (m.guildId !== GUILD_ID || m.author?.bot || !m.content) return;
  if (m.channel?.name === 'mod-log') return;
  log('Message deleted', `By <@${m.author.id}> in <#${m.channelId}>`, [{ name: 'Message', value: m.content.slice(0, 1000) }]);
});
client.on(Events.MessageUpdate, (a, b) => {
  if (b.guildId !== GUILD_ID || b.author?.bot || !a.content || a.content === b.content) return;
  log('Message edited', `By <@${b.author.id}> in <#${b.channelId}> ([jump](${b.url}))`, [
    { name: 'Before', value: a.content.slice(0, 1000) },
    { name: 'After', value: (b.content || '(empty)').slice(0, 1000) },
  ]);
});

// New forum posts: votes on suggestions, a nudge on help and bugs.
client.on(Events.ThreadCreate, async (t, isNew) => {
  if (!isNew || t.guildId !== GUILD_ID || !t.parent || t.ownerId === client.user.id) return;
  const forum = t.parent.name;
  if (!['suggestions', 'help', 'bugs'].includes(forum)) return;
  await new Promise((r) => setTimeout(r, 1500));
  const start = await t.fetchStarterMessage().catch(() => null);
  if (forum === 'suggestions' && start) {
    await start.react('👍').catch(() => {});
    await start.react('👎').catch(() => {});
  } else if (forum === 'help') {
    const owner = await t.guild.members.fetch(t.ownerId).catch(() => null);
    const body = answer(owner, asks(`${t.name}\n${start?.content ?? ''}`.slice(0, 300)));
    if (body) {
      body.embeds[0].setFooter({ text: "If that answers it, run /solved to close this. If not, someone will be along to help." });
      await t.send(body).catch(() => {});
    } else await t.send({ embeds: [embed(null, "Someone will be along to help. `/faq` might already have the answer. When it's sorted, run `/solved` to close this.")] }).catch(() => {});
  } else if (forum === 'bugs') {
    await t.send({ embeds: [embed(null, "Thanks for reporting this. If you haven't already, add what you did, what you expected, what happened, and your browser. A screenshot helps a lot. Staff will mark it with `/solved` once it's fixed.")] }).catch(() => {});
  }
});

process.on('unhandledRejection', (e) => console.error('unhandled', e));
client.login(DISCORD_TOKEN);
