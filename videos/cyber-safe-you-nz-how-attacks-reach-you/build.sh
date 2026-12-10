#!/usr/bin/env bash
# One-command rebuild of the "How attacks actually reach you" lesson video from the checked-in narration takes.
# Needs: python3 + numpy, Node 22+ with Playwright Chromium (tools/cdp.mjs finds it), ffmpeg/ffprobe on PATH.
set -euo pipefail
cd "$(dirname "$0")"
M=cyber-safe-you-nz-how-attacks-reach-you
FF=${FFMPEG:-ffmpeg}
for f in vo/clips/*.mp3; do "$FF" -v error -y -i "$f" -ac 1 -ar 44100 "${f%.mp3}.wav"; done
GAPS=$(cat vo/gaps.txt) python3 tools/timeline.py . | head -2
for s in $(python3 -c "import json;print(' '.join(x['id'] for x in json.load(open('vo/lines.json'))))"); do "${NODE_BIN:-node}" tools/render.mjs "$s"; done
POSTER_S=s02 POSTER_T=0.5 ./tools/assemble.sh . "$M"
cp "out/$M.mp4" "out/$M.vtt" "out/$M-poster.jpg" "../../modules/$M/assets/"
