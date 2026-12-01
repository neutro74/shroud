#!/bin/sh
# Installs Shroud's Wisp relay on the Pi (default host homelab.local) as the `shroud` systemd service.
# The app itself is static and goes to StaticDelivr (tools/deploy-cdn.mjs).
set -e
HOST=${PI_HOST:-homelab.local}
cd "$(dirname "$0")/.."
STAGE=$(mktemp -d "${TMPDIR:-/tmp}/shroud-stage.XXXXXX")
trap 'rm -rf "$STAGE"' EXIT
cp -r server package.json package-lock.json deploy "$STAGE/"
(cd "$STAGE" && npm ci --omit=dev --ignore-scripts --no-audit --no-fund >/dev/null)
rsync -a --delete "$STAGE/" "$HOST:shroud-stage/"
ssh "$HOST" 'set -e
  id shroud >/dev/null 2>&1 || sudo useradd --system --no-create-home --shell /usr/sbin/nologin shroud
  sudo mkdir -p /opt/shroud
  sudo rsync -a --delete --chown=root:root --chmod=Du=rwx,Dgo=rx,Fu=rw,Fgo=r ~/shroud-stage/ /opt/shroud/
  sudo install -m 644 /opt/shroud/deploy/shroud.service /etc/systemd/system/shroud.service
  sudo systemctl daemon-reload
  sudo systemctl enable shroud >/dev/null 2>&1
  sudo systemctl restart shroud
  sleep 2
  systemctl is-active shroud
  curl -sf http://127.0.0.1:8790/health'
echo
echo "deployed to $HOST"
