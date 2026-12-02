<p align="center"><img src="brand/banner-animated.svg" alt="Veil" width="100%"></p>

Veil is a private web browser and desktop that runs in a single browser tab. It browses through a proxy, so the network
you're on only ever sees one site, and around that it has the things you'd want on a computer: a home screen of widgets,
apps, a chat with voice, games, and an assistant.

It's a static web app (any CDN can host it) plus one small server that relays traffic and keeps accounts.

<p align="center"><img src="brand/screens/home.png" alt="Home" width="100%"></p>

## What's in it

Veil is split into Shards, which you switch between from the dots at the bottom of the screen (hover them and scroll to
flip through, or click for the menu).

- **Home**: widgets in small, medium and large sizes that fit together like a phone's home screen. Stack them and swipe
  through the stack, drag them around, add more from a gallery.
- **Browser**: tabs, tab groups, pins, bookmarks, history, search suggestions and the real Chrome DevTools, with two
  proxy engines (Scramjet and Ultraviolet).
- **Chat**: channels, forums, direct messages, friends and voice rooms, with emoji, Steam emoticons, GIFs and stickers.
- **Games**: a library of games that run in the browser, including Garry's Mod.
- **Apps**: Assistant, YouTube, Music, Draw, Notes, Clock, Translate, Calculator, Weather, Code, HTML and Discord.
- **Settings**: your profile, appearance, backgrounds, the proxy engine, the assistant, cloaking and data.

<table>
  <tr>
    <td><img src="brand/screens/browser.png" alt="Browser"></td>
    <td><img src="brand/screens/chat.png" alt="Chat"></td>
  </tr>
  <tr>
    <td><img src="brand/screens/music.png" alt="Music"></td>
    <td><img src="brand/screens/youtube.png" alt="YouTube"></td>
  </tr>
</table>

## Features worth knowing

- **Works on strict networks.** Traffic normally goes over a WebSocket. Where a filter stalls WebSockets, Veil falls back
  to plain HTTPS requests and carries WebSockets inside them, so live sites like Discord still connect.
- **The server can't read your pages.** TLS happens in your browser (libcurl compiled to WebAssembly). The relay moves
  encrypted bytes and only learns which hosts you reach.
- **YouTube and Music without YouTube.** Search, watch, download and listen through the server, so the network never sees
  YouTube. Your subscriptions, playlists and liked songs sync to your account.
- **An assistant that can use the browser.** It can open, read, search and click in your tabs, set timers, remember
  things you tell it, and answer right in a Home widget or the Shards menu.
- **Cloaking.** The tab can pose as Google Classroom, Docs, Canvas and others, with their real titles and icons. Look
  away and a screenshot of that site covers the page; a panic key works even inside proxied sites.
- **Everything follows you.** Settings, notes, playlists, chats and your home screen are kept with your account.
- **Looks like one thing.** One dark, monochrome design across every app, with fades and small animations throughout.

## How it works

```
your browser
  Veil (static files from a CDN)
    proxy engine (Scramjet or Ultraviolet) in a service worker
      TLS in the page (libcurl.js)
        Wisp over WebSocket  ──or──  scrambled HTTPS requests
                                 │
                         Veil server (Node)
                           relay to the sites you visit
                           accounts, chat, voice, assistant, YouTube, music
```

The app is plain files and can sit on any static host or CDN. The server does three jobs: it relays traffic (it refuses
private and local addresses), it serves Veil's own API (accounts, chat, sync, YouTube and the rest), and it holds the
keys for optional services so they never reach the page.

## Run it yourself

You need Node 22 or newer (for its built-in SQLite).

```
git clone https://github.com/neutro74/veil.git
cd veil
npm install
npm run build
RELAY_KEY=pick-a-long-secret npm start
```

Open http://127.0.0.1:8790, choose **Create account**, and use your `RELAY_KEY` as the access token. That first account
is an admin; from the Admin page you can make access tokens for other people.

### Optional extras

Add these to the server's environment to turn more on:

| Variable | What it does |
| --- | --- |
| `DEEPSEEK_API_KEY` | Turns on the assistant. |
| `TENOR_KEY` or `KLIPY_KEY` | Turns on GIF search in Chat. |
| `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` (and the same for `GOOGLE_`, `DISCORD_`, `REDDIT_`, `TWITCH_`) | Lets people verify linked accounts. Steam works without setup. |
| `PUBLIC_URL` | The server's public address, needed for account linking. |
| `DATA_DIR` | Where the database and uploads go (default `./data`). |
| `PORT`, `HOST` | Where it listens (default `127.0.0.1:8790`). |
| `ORIGINS` | Page origins allowed to use the server, comma-separated (empty allows any). |
| `STATIC=0` | Serve only the relay and API, not the app (when the app is on a CDN). |
| `TRUST_PROXY=1` | Read the client's address from `X-Forwarded-For` (behind a reverse proxy or Tailscale Funnel). |

### Putting it online

The server needs a public HTTPS address on port 443, since many networks block other ports. Any reverse proxy works;
with Tailscale Funnel you can mount just the server's path next to anything else:

```
sudo tailscale funnel --bg --set-path /wisp http://127.0.0.1:8790/wisp
```

`deploy/shroud.service` is a hardened systemd unit for it, and `tools/deploy-pi.sh` installs the server on a Raspberry
Pi. To host the app on StaticDelivr, `tools/release.sh v1.0` builds it with your server's address, tags it and checks
the CDN serves it. `tools/publish-launcher.sh` publishes a permanent link that always opens the newest version.

## Project layout

| Path | What's there |
| --- | --- |
| `src/` | The app (Svelte 5). `components/shards/` holds the Shards, `components/pages/` the apps, `lib/` the logic. |
| `server/` | The server: relay (`http-relay.mjs`, `http-sockets.mjs`), accounts, chat, voice, YouTube, music and the assistant. |
| `scripts/` | Copies the proxy engines into the build under unremarkable names and generates the service worker. |
| `tools/` | Release, deploy and test helpers, and the generators for brand files, cloak screenshots and emoticons. |
| `brand/` | Logos, banners and screenshots. |

## Brand

`brand/` has the mark, app tiles, wordmark and lockups in white and black, banners, and animated versions, as SVG with
PNG renders. Regenerate them with `python3 tools/brand.py` and `node tools/brand-png.mjs`.

<p>
  <img src="brand/tile-dark.png" alt="" width="96">
  <img src="brand/tile-light.png" alt="" width="96">
  <img src="brand/mark-animated.gif" alt="" width="96">
</p>

## License

AGPL-3.0, because Scramjet is AGPL-3.0.
