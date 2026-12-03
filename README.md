<p align="center"><img src="brand/banner-animated.svg" alt="Veil" width="100%"></p>

<p align="center">
  <a href="https://cdn.staticdelivr.com/gh/neutro74/veil/go/index.html"><b>Open Veil</b></a> ·
  <a href="https://discord.gg/BQ9UysgJbr">Discord</a> ·
  <a href="#run-it-yourself">Run it yourself</a> ·
  <a href="LICENSE">AGPL-3.0</a>
</p>

Veil is a private web browser and desktop that runs in a single browser tab. It browses through a proxy, so the
network you're on only ever sees one site. Around the browser it has apps, chat with voice, games and an assistant.

To use it, open **[Veil](https://cdn.staticdelivr.com/gh/neutro74/veil/go/index.html)**. That link always has the newest version, so it's the one to bookmark.

<p align="center"><img src="brand/screens/home.png" alt="Veil" width="100%"></p>

## What's in it

- **Browser** with tabs, bookmarks, history and the real Chrome DevTools, on two proxy engines.
- **Chat** with channels, direct messages, friends and voice rooms.
- **Games** that run in the browser, including Garry's Mod.
- **Apps**: an assistant, YouTube, Music, Notes, Draw, Code, Discord and more.
- **Home**, a screen of widgets you arrange yourself.

## Features

- **Works on strict networks.** If a filter blocks the usual connection, Veil switches to plain HTTPS without you
  noticing, and live sites like Discord keep working.
- **Private by design.** Encryption happens in your browser. The server passes traffic along without being able to read
  it, and the network only sees you talking to one site.
- **YouTube and music without YouTube.** Search, watch, download and listen with your own subscriptions and playlists,
  while the network never sees YouTube.
- **An assistant that can use the browser.** It can open pages, read them, search and click for you, and remembers
  what you tell it.
- **Cloaking.** The tab can look like Google Classroom, Docs or Canvas, with their titles and icons, and a panic key
  hides everything at once.
- **One account for everything.** Settings, notes, playlists and chats follow you to any computer.

## How it works

<p align="center"><img src="brand/how-it-works.svg" alt="Your browser connects to the Veil server, which connects to the web. Traffic is encrypted end to end." width="100%"></p>

The app is static files that any host or CDN can serve. The server relays traffic and runs Veil's accounts, chat,
voice, YouTube, music and assistant.

## Run it yourself

You need Node 22 or newer.

```
git clone https://github.com/neutro74/veil.git
cd veil
npm install
npm run build
RELAY_KEY=pick-a-long-secret npm start
```

Open http://127.0.0.1:8790, choose **Create account**, and enter your `RELAY_KEY` as the access token. That first
account is an admin and can invite others.

### Optional settings

| Variable | What it does |
| --- | --- |
| `DEEPSEEK_API_KEY` | Turns on the assistant. |
| `TENOR_KEY` or `KLIPY_KEY` | Turns on GIF search in chat. |
| `PUBLIC_URL` | The server's public address, for linking accounts like GitHub or Discord. |
| `DATA_DIR` | Where data is stored (default `./data`). |
| `PORT`, `HOST` | Where the server listens (default `127.0.0.1:8790`). |

### Putting it online

The server needs a public HTTPS address on port 443. Any reverse proxy works; with Tailscale Funnel it's one command:

```
sudo tailscale funnel --bg --set-path /wisp http://127.0.0.1:8790/wisp
```

`deploy/` has a systemd service for it, and `tools/release.sh` publishes the app to a CDN. `bot/` is the bot that runs
the Discord server: release notes, roles, help and moderation.

## Brand

Logos, banners and an animated mark are in [`brand/`](brand), in white and black, as SVG and PNG, with GIFs of the
animated banner and mark.

<p>
  <img src="brand/tile-dark.png" alt="" width="88">
  <img src="brand/tile-light.png" alt="" width="88">
  <img src="brand/mark-animated.gif" alt="" width="88">
</p>

## License

AGPL-3.0, because Scramjet, one of the proxy engines, is AGPL-3.0.
