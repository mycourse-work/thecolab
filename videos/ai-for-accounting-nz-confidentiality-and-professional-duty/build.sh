#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p build
# Chromium's Unix socket paths are limited to 108 bytes. Keep the temporary
# directory at the checkout root, not the deeply nested video build folder.
repo="$(cd ../.. && pwd)"
export TMPDIR="$(mktemp -d "$repo/.video-XXXXXX")"
trap 'rm -rf "$TMPDIR"' EXIT
module=../../modules/ai-for-accounting-nz-confidentiality-and-professional-duty/assets
cp "$module"/{records-and-drafts.png,policy-review.png} assets/
timeout 900 python3 tools/assemble.py --timing-only
timeout 900 "${NODE_BIN:-/usr/bin/node}" tools/render-scenes.mjs
timeout 900 python3 tools/assemble.py
cp build/before-you-paste.{mp4,vtt} build/before-you-paste-poster.jpg "$module/"
