#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p build
export TMPDIR="$(mktemp -d "$(cd ../.. && pwd)/.r.XXXXXX")"
trap 'rm -rf "$TMPDIR"' EXIT
module=../../modules/ai-for-accounting-nz-month-end-and-reconciliation/assets
cp "$module"/{minimal-export.png,compare-reports.png} assets/
python3 tools/assemble.py --timing-only
"${NODE_BIN:-node}" tools/render-scenes.mjs
python3 tools/assemble.py
cp build/month-end.{mp4,vtt} build/month-end-poster.jpg "$module/"
