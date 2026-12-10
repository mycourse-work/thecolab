#!/usr/bin/env bash
# One build command for this video. Needs Python 3 (Pillow not needed), Node 22+, Playwright Chromium, FFmpeg.
# Uses the checked-in ElevenLabs takes (vo/clips/*.mp3 + *.align.json); no API key needed.
# Heavy steps run through HEAVY (a slot wrapper on the build host); set HEAVY=env to run directly.
set -euo pipefail
cd "$(dirname "$0")"
export HEAVY=${HEAVY:-/home/kev/kev-data/cyber-courses/build/bin/heavy}
[ -x "$HEAVY" ] || export HEAVY=env
for f in vo/clips/*.mp3; do w=${f%.mp3}.wav; [ -s "$w" ] || $HEAVY ffmpeg -v error -y -i "$f" -ac 1 -ar 44100 "$w"; done
python3 tools/build_timeline.py .
./render_all.sh
./tools/assemble.sh what-is-changing
module=../../modules/ai-cyber-wave-nz-what-is-changing/assets
if [ -d "$module" ]; then cp out/what-is-changing.mp4 out/what-is-changing.vtt out/what-is-changing-poster.jpg "$module/"; fi
echo "built out/what-is-changing.mp4"
