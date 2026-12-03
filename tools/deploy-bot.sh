#!/bin/sh
# Installs the Discord bot (bot/) on the Pi as veil-bot.service, beside Veil's server.
# The first time, it also writes /etc/veil-bot.env from ~/discord-bot-token.txt and ~/veil-bot-key.txt (never shown),
# gives Veil's server the same BOT_KEY (for /verify), and carries over run/botdata/bot.json if there is one, so the
# bot keeps the info messages it already posted instead of posting them again.
# usage: sh tools/deploy-bot.sh
set -e
HOST=${PI_HOST:-homelab.local}
GUILD=${GUILD_ID:-1577783904889475313}
cd "$(dirname "$0")/.."
STAGE=$(mktemp -d "${TMPDIR:-/tmp}/veil-bot.XXXXXX")
trap 'rm -rf "$STAGE"' EXIT
cp bot/index.mjs bot/panels.mjs bot/package.json bot/package-lock.json deploy/veil-bot.service "$STAGE/"
(cd "$STAGE" && npm ci --omit=dev --ignore-scripts --no-audit --no-fund >/dev/null)
# Only which messages it posted; versions seen by a local test copy mean nothing on the Pi.
[ -f run/botdata/bot.json ] && python3 -c 'import json,sys; d=json.load(open(sys.argv[1])); d.pop("lastVersion",None); d.pop("lastCommit",None); json.dump(d,open(sys.argv[2],"w"))' run/botdata/bot.json "$STAGE/seed.json"
rsync -a --delete "$STAGE/" "$HOST:veil-bot-stage/"
# The secrets go over ssh's input, straight into root-only files.
{ printf 'DISCORD_TOKEN=%s\nGUILD_ID=%s\nBOT_KEY=%s\n' "$(tr -d '[:space:]' < ~/discord-bot-token.txt)" "$GUILD" "$(cat ~/veil-bot-key.txt)"; } | ssh "$HOST" 'set -e
  id veilbot >/dev/null 2>&1 || sudo useradd --system --no-create-home --shell /usr/sbin/nologin veilbot
  tmp=$(mktemp); cat > "$tmp"
  if [ ! -f /etc/veil-bot.env ]; then sudo install -m 600 -o root -g root "$tmp" /etc/veil-bot.env; fi
  key=$(grep "^BOT_KEY=" "$tmp" | cut -d= -f2-); rm -f "$tmp"
  if ! sudo grep -q "^BOT_KEY=" /etc/shroud.env 2>/dev/null; then printf "BOT_KEY=%s\n" "$key" | sudo tee -a /etc/shroud.env >/dev/null; sudo systemctl restart shroud; fi
  sudo mkdir -p /opt/veil-bot /var/lib/veil-bot
  sudo rsync -a --delete --exclude seed.json --chown=root:root --chmod=Du=rwx,Dgo=rx,Fu=rw,Fgo=r ~/veil-bot-stage/ /opt/veil-bot/
  if [ -f ~/veil-bot-stage/seed.json ] && ! sudo test -f /var/lib/veil-bot/bot.json; then sudo install -m 600 -o veilbot -g veilbot ~/veil-bot-stage/seed.json /var/lib/veil-bot/bot.json; fi
  sudo chown -R veilbot:veilbot /var/lib/veil-bot
  sudo install -m 644 /opt/veil-bot/veil-bot.service /etc/systemd/system/veil-bot.service
  sudo systemctl daemon-reload
  sudo systemctl enable veil-bot >/dev/null 2>&1
  sudo systemctl restart veil-bot
  sleep 6
  systemctl is-active veil-bot
  sudo journalctl -u veil-bot -n 5 --no-pager -o cat'
echo "deployed the bot to $HOST"
