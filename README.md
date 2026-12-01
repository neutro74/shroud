# Shroud

A web proxy that works like a browser: a toolbar across the top, tabs, tab groups, pins, bookmarks and history in a
sidebar (or a top tab strip), the page beside them, and a cloak for the browser tab it runs in.

- **Engines:** Scramjet and Ultraviolet. Both rewrite pages inside your browser; switching engines reloads open tabs on
  the same page in the other engine.
- **Interface:** dark, light or follow the system, with an optional accent colour; Constellation and Waves
  backgrounds (shown on the start page), a gradient, or your own image, GIF or video. The address bar edits in place
  with suggestions (Ctrl+K). A rail on the right opens Bookmarks, History, DevTools and Settings in a drawer.
- **Menus and groups:** right-click menus on tabs, groups, pins, the tab area, address bar, toolbar, rail icons, the
  start page, shortcuts, history and inside proxied pages (Shift+right-click for the browser's own). Tab groups can be
  created, coloured, collapsed, reordered, bookmarked and closed from them; a collapsed tab bar becomes a strip of icons.
- **DevTools:** the real Chrome DevTools frontend (Elements, Console, Sources, Network, Application), in the right
  drawer (Alt+I). Console input runs through the engine's rewriter, so it sees the real site.
- **Cloaking:** twelve presets (Classroom, Gmail, Google, Drive, Docs, Slides, Canvas, Schoology, Clever, Khan Academy,
  Desmos, Wikipedia) with their real favicons and titles, custom title and icon, a cover picture when the pointer leaves
  the window or the tab is switched, about:blank mode, and a panic key that also works inside proxied sites.

## How it is hosted

The app is static and is served from StaticDelivr, like PWNED and Garry's Web. The only server it needs is a **Wisp
relay**: a WebSocket that carries TCP for the page. The page does its own TLS (libcurl.js or Epoxy) inside it, so the
relay moves encrypted bytes and sees only which hosts are reached. Search suggestions and site icons also go through the
relay, so the browser only ever talks to the CDN and the relay.

```
cdn.staticdelivr.com/gh/<user>/shroud/<tag>/   index.html, sw.js, vendor/ (engines), cloak/ …
            │
            └── wss://<relay>/wisp/?k=<key>   server/index.mjs on the Pi (shroud.service)
```

### Publishing the app

```
node tools/deploy-cdn.mjs --repo USER/shroud --wisp wss://RELAY/wisp/ --tag v2
```

This builds with the relay address baked in, copies the build into `build/cdn` (its own git repo, branch `cdn`), commits
and tags it, and prints the push commands and the link. Nothing is pushed for you. Use a new tag per release: StaticDelivr
caches branch names for days, tags are immutable. The relay key is not baked in; each visitor enters it once in
Settings > Engine > Relay key.

All paths are relative and the build is one script file, so it works from any subfolder.

### The relay on the Pi

```
tools/deploy-pi.sh     # installs server/ to /opt/shroud and restarts shroud.service
```

- `deploy/shroud.service`: user `shroud`, `127.0.0.1:8790`, `STATIC=0` (relay only), `ORIGINS=https://cdn.staticdelivr.com`,
  `MemoryMax=512M`. Keys live in `/etc/shroud.env` (`RELAY_KEY=...`, `DEEPSEEK_API_KEY=...`, root only).
- Two ways in: Wisp over WebSocket at `/wisp/<key>/`, and the HTTPS relay at `/wisp/<key>/h` (`server/http-relay.mjs`) for
  networks that stall WebSockets. The HTTPS relay scrambles each request and reply with a key stream from the relay key,
  passes compressed bodies through for the page to unpack, and gzips plain text itself. The Auto transport picks one.
- The relay refuses loopback, LAN, link-local and tailnet (100.64/10, fd7a:) addresses after DNS (wisp-js), UDP, and
  ports below 1024 other than 80 and 443.
- The Pi has Node but no npm, so the script installs dependencies locally and copies them over, like the hub.
- It still needs a public address on port 443, since school and office networks often drop other ports. With Funnel,
  mount just the relay's path next to anything else on 443 (`sudo tailscale funnel --bg --set-path /wisp
  http://127.0.0.1:8790/wisp`, relay at `wss://<machine>.<tailnet>.ts.net/wisp/`), or use any other Wisp server.

| Variable | Meaning |
| --- | --- |
| `PORT`, `HOST` | Listen address (default `127.0.0.1:8790`). |
| `RELAY_KEY` | Required on the relay URL, as `/wisp/<key>/`. |
| `DEEPSEEK_API_KEY` | Turns on the assistant (`server/ai.mjs`). The key stays on the relay; pages reach it through the HTTPS relay with the relay key. |
| `ORIGINS` | Comma-separated page origins allowed to open the relay (empty: any). |
| `STATIC=0` | Relay only; otherwise `dist/` is served too (local use). |
| `BASE_PATH` | Serve `dist/` under a subfolder, to test CDN-style hosting locally. |
| `TRUST_PROXY=1` | Behind Funnel: take the client address from `X-Forwarded-For`. |

## Running it locally

```
npm install
npm run build          # copies engine files into public/vendor, then builds dist/
npm start              # app and relay on http://127.0.0.1:8790/
```

`tools/restart.sh` restarts it in the background (log in `run/server.log`; `BASE_PATH=/gh/x/shroud/cdn` to mimic the CDN).

## How the app fits together

```
Shroud page ── one iframe per tab
   ├─ Scramjet: page-side controller (scramjet-controller) ⇄ sw.js relay ⇄ libcurl/Epoxy ⇄ Wisp
   └─ Ultraviolet: sw.js (UV) ⇄ bare-mux SharedWorker ⇄ transport adapter ⇄ libcurl/Epoxy ⇄ Wisp
```

- Engine files ship under content-hash names in `a/` (school filters block well-known paths such as `uv.bundle.js`).
  `scripts/vendor.mjs` copies them, generates `sw.js`, Ultraviolet's config and the bare-mux adapter from
  `scripts/templates/`, and writes `src/lib/assets.gen.js` for the app.
- `sw.js` is the one service worker for both engines (`~/q/` for Scramjet and `~/p/` for Ultraviolet under the app's folder).
- libcurl is the default transport; Epoxy's HTTP/2 client fails on YouTube. the bare-mux adapter (`scripts/templates/baremux-adapter.js`) lets
  bare-mux drive the newer transports, which take `[name, value]` header lists instead of objects.
- URLs are XOR-encoded in both engines, so frame URLs do not show the real address.
- The app tracks each tab's real URL by decoding the frame's location, so engine switches, history, bookmarks and pins
  never depend on an engine's URL format.
- StaticDelivr serves every site from one origin, so storage is shared with other sites there. "Clear cookies" only
  deletes the engines' own cookie stores (`__scramjet_controller`, `__op`); Shroud's settings use `shroud:` keys and
  the `shroud` IndexedDB.

| Path | Role |
| --- | --- |
| `src/App.svelte` | The layout: toolbar, tab column (glides open and shut) or strip, the page, the drawer and the rail. |
| `src/components/Rail.svelte`, `Drawer.svelte` | Right rail of panel icons and the drawer they open (Library, DevTools, Settings). |
| `src/components/settings/` | The settings panel: one scrolling list of grouped cards with search and section chips. |
| `src/lib/state.svelte.js` | Settings, session (tabs, groups), library (pins, bookmarks), history; saved to localStorage. |
| `src/lib/tabs.svelte.js` | Tab, group, pin and bookmark actions; idle tabs fall asleep after the configured time. |
| `src/lib/engines.js` | Service worker, transport, engines, per-frame `go()`/`decode()`, `relayFetch()`. |
| `src/lib/icons.js` | Site icons through the relay, cached in IndexedDB. |
| `src/lib/ai.svelte.js`, `browse.js`, `markdown.js` | The assistant: streaming chat, browser tools (open, search, read, click, type, scroll, tabs) and a safe Markdown renderer. |
| `scripts/templates/cache-transport.js` | Page cache in front of either transport, shared by both engines. |
| `src/lib/cloak.svelte.js` | Presets, title and icon swap, cover picture, about:blank, panic key. |
| `src/lib/backgrounds/` | Constellation, Waves, Aurora, Stars and Dots; colours come from the theme. |
| `src/lib/devtools.js` | Loads chobitsu into the active tab's page and bridges it to the DevTools frontend (`public/vendor/devtools`, from Chii). |
| `src/lib/menus.js` | Every right-click menu. |
| `src/lib/tooltip.js` | Themed tooltips (`use:tip`) in place of native ones. |
| `src/lib/themes.js` | Theme palettes, used for CSS variables and the backgrounds. |
| `public/cloak/`, `public/search/` | Real preset favicons and captures (`tools/cloak-assets.mjs`), search engine icons. |

## Checks

`tools/browse.mjs <script>` drives the app in Playwright's Chromium (`SHROUD_URL` to point it elsewhere). In `tests/`:
`engines.mjs` (sites in each engine; `WISP=` for a separate relay), `one.mjs`, `cloak-swap.mjs`, `relay-extras.mjs`
(suggestions, icons), `layouts.mjs`, `backgrounds.mjs`, `links.mjs`, `ui-tour.mjs`. Screenshots go to `run/shots/`.

## Known limits

- Google Search often answers proxied traffic with its "unusual traffic" check.
- Pop-up windows opened by script (some sign-in pop-ups) open as real browser windows, not Shroud tabs.

## License

AGPL-3.0, because Scramjet is AGPL-3.0.
