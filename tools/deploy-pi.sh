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
  # Shroud runs on its own Node 22 (for SQLite), leaving the system Node alone.
  if [ ! -x /opt/shroud-node/bin/node ]; then
    V=v22.23.1; F=node-$V-linux-arm64.tar.xz
    cd /tmp && curl -fsSLO https://nodejs.org/dist/$V/$F && curl -fsSL https://nodejs.org/dist/$V/SHASUMS256.txt | grep " $F\$" | sha256sum -c -
    sudo mkdir -p /opt/shroud-node && sudo tar -xJf $F -C /opt/shroud-node --strip-components=1 && rm $F && cd
  fi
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
