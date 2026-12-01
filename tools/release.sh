#!/bin/sh
# Publishes a new version of Shroud and points the permanent link at it:
#   builds for StaticDelivr, pushes the build with a tag, waits until the CDN serves it, then records it on
#   the Pi (/wisp/latest), which the permanent link and open copies of Shroud read.
# usage: sh tools/release.sh v0.17
set -e
TAG=${1:?usage: release.sh vX.Y}
HOST=${PI_HOST:-homelab.local}
REPO=${REPO:-neutro74/shroud}
WISP=${WISP:-wss://homelab.tail40e4e3.ts.net/wisp/}
cd "$(dirname "$0")/.."
node tools/deploy-cdn.mjs --repo "$REPO" --wisp "$WISP" --tag "$TAG" >/dev/null
(cd build/cdn && git push -q origin cdn && git push -q -f origin "$TAG")
URL="https://cdn.staticdelivr.com/gh/$REPO/$TAG/index.html"
for i in $(seq 1 40); do
  [ "$(curl -s -o /dev/null -w '%{http_code}' "$URL")" = 200 ] && break
  sleep 3
done
JSON=$(printf '{"version":"%s","url":"%s","at":%s000}' "$TAG" "$URL" "$(date +%s)")
ssh "$HOST" "printf '%s' '$JSON' | sudo tee /var/lib/shroud/data/latest.json >/dev/null && sudo chown shroud:shroud /var/lib/shroud/data/latest.json && sudo chmod 600 /var/lib/shroud/data/latest.json"
echo "released $TAG: $URL"
