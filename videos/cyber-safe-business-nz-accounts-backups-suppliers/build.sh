#!/usr/bin/env bash
# Full rebuild from the checked-in narration takes (no API key needed): render every scene, then assemble.
# Needs Python 3 (numpy for the mix), Node 22+, Playwright Chromium, FFmpeg on PATH.
set -euo pipefail
cd "$(dirname "$0")"
ID=$(python3 -c "import json;print(json.load(open('storyboard.json'))['moduleId'])")
for f in ../../modules/$ID/assets/*.jpg; do case "$f" in *-poster.jpg) ;; *) cp "$f" assets/ ;; esac; done
python3 tools/vo.py timeline | head -1
tools/render-all.sh
tools/assemble.sh
