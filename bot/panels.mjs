// The messages the bot keeps in the server's info channels: the welcome, the rules, the role picker, the access
// request panel and the two application panels. On start the bot posts any that are missing and edits the rest to match this file, so changing
// a word here and restarting the bot updates the message in place.
import { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } from 'discord.js';

export const COLOR = 0xe4e4e7;
export const GITHUB = 'https://github.com/neutro74/veil';
// The permanent link: always opens the newest version.
export const LINK = 'https://cdn.staticdelivr.com/gh/neutro74/veil/go/index.html';

// ch(name) gives a channel mention for a channel by its name, link(name) a link to it.
export function panels({ ch, role, link }) {
  return [
    {
      key: 'welcome',
      channel: 'welcome',
      embeds: [
        new EmbedBuilder()
          .setColor(COLOR)
          .setTitle('Welcome to Veil')
          .setDescription(
            "Veil is a private web browser and desktop that runs in a single browser tab. It browses through a proxy, so the network you're on only sees one site, and around that it has a home screen of widgets, apps, chat with voice, games and an assistant.",
          )
          .addFields(
            { name: 'Getting started', value: `Veil needs an access token to make an account: ask for one in ${ch('get-access')}. Then open Veil with the button below (bookmark it; it always has the newest version), read the rules in ${ch('rules')}, and say hi in ${ch('general')}.` },
            {
              name: 'Where things go',
              value: [`${ch('help')} for questions about using Veil`, `${ch('bugs')} when something is broken`, `${ch('suggestions')} for ideas`, `${ch('showcase')} to show off your setup`, `${ch('updates')} for release notes`].join('\n'),
            },
            {
              name: 'Boosting',
              value: `Boosters get a name color and their own spot in the member list, images, embeds, outside emojis and stickers everywhere, priority in voice, and ${ch('boosters')}. The bar at the top of the channel list shows how close the server is to its next level.`,
            },
            { name: 'Creators', value: `Make videos about Veil or stream it? Ask a moderator for the Creator role and post your work in ${ch('creators')}.` },
            { name: 'The bot', value: 'Type `/` to see what it can do: `/faq` for quick answers, `/status` to see if Veil is up, `/lfg` to find people to play with.' },
          ),
      ],
      components: [
        new ActionRowBuilder().addComponents(
          new ButtonBuilder().setStyle(ButtonStyle.Link).setLabel('Open Veil').setURL(LINK),
          new ButtonBuilder().setStyle(ButtonStyle.Link).setLabel('Code and how to run your own').setURL(GITHUB),
        ),
      ],
    },
    {
      key: 'roles',
      channel: 'welcome',
      embeds: [
        new EmbedBuilder()
          .setColor(COLOR)
          .setTitle('Pick your pings')
          .setDescription(`Choose what you want to be pinged for. Click again to turn one off.\n\n**Updates**: a ping in ${ch('updates')} when a new version of Veil comes out.\n**Events**: game nights and other things happening here.`),
      ],
      components: [
        new ActionRowBuilder().addComponents(
          new ButtonBuilder().setCustomId('role:Updates').setStyle(ButtonStyle.Secondary).setLabel('Updates'),
          new ButtonBuilder().setCustomId('role:Events').setStyle(ButtonStyle.Secondary).setLabel('Events'),
        ),
      ],
    },
    {
      key: 'rules',
      channel: 'rules',
      embeds: [
        new EmbedBuilder()
          .setColor(COLOR)
          .setTitle('Rules')
          .setDescription(
            [
              '**1. Be decent.** No harassment, hate speech, slurs or personal attacks. Disagree with ideas, not people.',
              '**2. Keep it safe.** Nothing sexual, gory or shocking. Nothing that puts anyone in danger.',
              '**3. No spam.** No flooding, mass pings, or posting the same thing in several channels.',
              '**4. No advertising.** No server invites or self-promotion without asking a moderator first.',
              "**5. Protect privacy.** Do not share anyone's personal information, including your own.",
              `**6. Use the right channel.** Questions in ${ch('help')}, bugs in ${ch('bugs')}, ideas in ${ch('suggestions')}.`,
              "**7. Follow Discord's rules.** The Discord Terms of Service and Community Guidelines apply here.",
              '**8. Staff have the final say.** If a moderator asks you to stop, stop. Ask in DMs if you think they got it wrong.',
            ].join('\n\n'),
          )
          .setFooter({ text: 'Breaking these can get your messages removed, a timeout, or a ban, depending on how serious it is.' }),
      ],
      components: [
        new ActionRowBuilder().addComponents(
          new ButtonBuilder().setStyle(ButtonStyle.Link).setLabel('Discord Terms of Service').setURL('https://discord.com/terms'),
          new ButtonBuilder().setStyle(ButtonStyle.Link).setLabel('Community Guidelines').setURL('https://discord.com/guidelines'),
        ),
      ],
    },
    {
      key: 'access',
      channel: 'get-access',
      embeds: [
        new EmbedBuilder()
          .setColor(COLOR)
          .setTitle('Get access to Veil')
          .setDescription("Making a Veil account takes an access token. Click **Request access** and answer two quick questions. An admin will look at it, and if it's a yes, the bot DMs you a token, so keep your DMs open for this server.\n\nOnce you have one: open Veil, choose **Create account**, and enter it as the access token."),
      ],
      components: [new ActionRowBuilder().addComponents(new ButtonBuilder().setCustomId('access:request').setStyle(ButtonStyle.Primary).setLabel('Request access'))],
    },
    {
      // A post pinned to the top of the help forum, locked so it stays tidy.
      key: 'help-start',
      forum: 'help',
      title: 'Start here: where is Veil, and how do I get access?',
      embeds: [
        new EmbedBuilder()
          .setColor(COLOR)
          .setTitle('Where is Veil, and how do I get access?')
          .addFields(
            { name: 'Where Veil is', value: "Use the **Open Veil** button below. That link always opens the newest version, so it's the one to bookmark. If it won't load, `/status` shows whether Veil is up." },
            { name: 'Getting an account', value: `Accounts need an access token. Ask for one in ${ch('get-access')}: fill in the short form, and the bot DMs you a token once an admin approves it. Then open Veil, choose **Create account**, and enter the token.` },
            { name: "Pages won't load on a school or work network", value: 'Open Settings, then Engine, and set the connection to **Auto**, or **HTTPS** if Auto still struggles.' },
            { name: 'Anything else', value: 'Make a new post here with what you tried and what happened. `/faq` has quick answers to the common questions.' },
          ),
      ],
      components: [
        new ActionRowBuilder().addComponents(
          new ButtonBuilder().setStyle(ButtonStyle.Link).setLabel('Open Veil').setURL(LINK),
          new ButtonBuilder().setStyle(ButtonStyle.Link).setLabel('Request access').setURL(link('get-access')),
        ),
      ],
    },
    {
      key: 'apply-discord',
      channel: 'discord-mod-apps',
      embeds: [
        new EmbedBuilder()
          .setColor(COLOR)
          .setTitle('Moderate this server')
          .setDescription(`Help keep this server friendly and on topic. Click **Apply** and fill in the form; only staff see it, and you'll hear back in a DM.\n\nYou should know the ${ch('rules')} well, be around most days, and be calm when people aren't.`),
      ],
      components: [new ActionRowBuilder().addComponents(new ButtonBuilder().setCustomId('apply:discord').setStyle(ButtonStyle.Primary).setLabel('Apply'))],
    },
    {
      key: 'apply-veil',
      channel: 'veil-mod-apps',
      embeds: [
        new EmbedBuilder()
          .setColor(COLOR)
          .setTitle('Moderate Veil')
          .setDescription("Help look after Veil itself: its chat, and the people with accounts. Click **Apply** and fill in the form; only staff see it, and you'll hear back in a DM.\n\nYou'll need a Veil account and some time to spend in its chat."),
      ],
      components: [new ActionRowBuilder().addComponents(new ButtonBuilder().setCustomId('apply:veil').setStyle(ButtonStyle.Primary).setLabel('Apply'))],
    },
  ];
}

// Quick answers for /faq.
export const FAQ = {
  network: {
    title: 'Pages won\'t load on my school or work network',
    text: 'Open Settings, then Engine, and set the connection to **Auto** (or **HTTPS** if Auto still struggles). HTTPS is a little slower but gets through filters that block WebSockets, and live sites like Discord still work over it.',
  },
  account: {
    title: 'How do I get an account?',
    text: 'Accounts need an access token. Ask for one in #get-access: fill in the short form, and the bot DMs you a token once an admin approves it.',
  },
  blank: {
    title: 'A site shows a blank or broken page',
    text: 'Reload it first. If it stays broken, try the other engine (Settings, then Engine). A few sites with heavy bot protection refuse every proxy; post them in #bugs so they can be looked at.',
  },
  slow: {
    title: 'Veil is slow',
    text: 'The first visit to a site is the slowest; pages are cached after that. On HTTPS mode everything takes a little longer than over a WebSocket. Closing tabs you are not using helps too.',
  },
  games: {
    title: 'Games won\'t start',
    text: "Games run in the Games Shard. The bigger ones, like Garry's Mod, download a lot the first time and need a reasonably fast computer; Chrome works best.",
  },
  youtube: {
    title: 'Watching YouTube or listening to music',
    text: 'Open the YouTube or Music app. Both play through Veil\'s server, so the network never sees YouTube, and your subscriptions and playlists stay with your account.',
  },
  cloak: {
    title: 'Hiding Veil (cloaking)',
    text: 'Settings, then Cloaking: pick a site to look like, turn on the cover for when you look away, and set a panic key that jumps somewhere safe.',
  },
  bug: {
    title: 'Reporting a bug',
    text: 'Make a post in #bugs with what you did, what you expected, what happened instead, your browser, and a screenshot if you can.',
  },
};
