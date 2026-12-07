#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p build
export TMPDIR="${TMPDIR:-$PWD/build}"
module=../../modules/ai-for-accounting-nz-tax-and-ird-drafting/assets
cp "$module"/{source-check.png,review-draft.png} assets/
python3 tools/assemble.py --timing-only
"${NODE_BIN:-/usr/bin/node}" tools/render-scenes.mjs
python3 tools/assemble.py
cp build/tax-and-ird-drafting.{mp4,vtt} build/tax-and-ird-drafting-poster.jpg "$module/"
