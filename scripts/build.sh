#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DIST="$ROOT/dist"
VERSION="$(node -p "require('$ROOT/manifest.json').version" 2>/dev/null || python3 -c "import json; print(json.load(open('$ROOT/manifest.json'))['version'])")"

rm -rf "$DIST"
mkdir -p "$DIST/chrome" "$DIST/firefox"

copy_shared() {
  local target="$1"
  cp "$ROOT/background.js" "$ROOT/content.js" "$ROOT/popup.html" "$ROOT/popup.js" "$ROOT/popup.css" "$target/"
  cp -R "$ROOT/icons" "$target/"
}

copy_shared "$DIST/chrome"
cp "$ROOT/manifest.json" "$DIST/chrome/manifest.json"

copy_shared "$DIST/firefox"
cp "$ROOT/manifest-firefox.json" "$DIST/firefox/manifest.json"

(
  cd "$DIST/chrome"
  zip -r -q "$DIST/skippynet-chrome-v${VERSION}.zip" .
)

(
  cd "$DIST/firefox"
  zip -r -q "$DIST/skippynet-firefox-v${VERSION}.zip" .
)

echo "Built:"
echo "  $DIST/skippynet-chrome-v${VERSION}.zip"
echo "  $DIST/skippynet-firefox-v${VERSION}.zip"
