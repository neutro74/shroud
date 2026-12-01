#!/bin/sh
# Publishes the permanent link once: launcher/index.html on its own branch, tagged `go`, so it is served
# forever at https://cdn.staticdelivr.com/gh/<repo>/go/index.html. Re-running moves the tag; CDNs may keep
# the old copy, so the launcher is written to never need changing.
# usage: sh tools/publish-launcher.sh v0.16   (the version to open if the Pi can't be reached)
set -e
FALLBACK_TAG=${1:?usage: publish-launcher.sh vX.Y}
REPO=${REPO:-neutro74/shroud}
cd "$(dirname "$0")/.."
DIR=build/launcher
rm -rf "$DIR" && mkdir -p "$DIR"
sed "s#__FALLBACK__#https://cdn.staticdelivr.com/gh/$REPO/$FALLBACK_TAG/index.html#" launcher/index.html > "$DIR/index.html"
cd "$DIR"
git init -q -b launcher
git config user.name "$(git -C ../.. config user.name)"
git config user.email "$(git -C ../.. config user.email)"
git add index.html
git commit -q -m "Permanent link to the newest Shroud"
git tag go
git remote add origin "$(git -C ../.. remote get-url origin)"
git push -q -f origin launcher go
echo "permanent link: https://cdn.staticdelivr.com/gh/$REPO/go/index.html"
