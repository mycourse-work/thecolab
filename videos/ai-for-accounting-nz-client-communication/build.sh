#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p build
export TMPDIR="${TMPDIR:-$PWD/build}"
module=../../modules/ai-for-accounting-nz-client-communication/assets
cp "$module"/{separate-source.png,check-report.png} assets/
python3 tools/assemble.py --timing-only
"${NODE_BIN:-node}" tools/render-scenes.mjs
python3 tools/assemble.py
cp build/client-communication.{mp4,vtt} build/client-communication-poster.jpg "$module/"
