#!/usr/bin/env bash
# Rebuild this lesson video from source: timeline -> music -> scenes -> picture -> mix -> mp4 + vtt + poster.
# Needs Python 3 with numpy, Node 22+, Playwright Chromium (via tools/cdp.mjs) and FFmpeg on PATH.
# Narration clips are checked in (vo/clips); to remake them run python3 tools/vo_gen.py (needs ElevenLabs access).
#   ./build.sh   full build;   ./build.sh s04 s07   re-render only those scenes, then re-join;   ./build.sh join   re-join only
# On a shared machine, prefix heavy steps: HEAVY=/path/to/heavy ./build.sh
set -euo pipefail
cd "$(dirname "$0")"
NAME=$(basename "$PWD")
MOD=../../modules/$NAME/assets
H=${HEAVY:-}
mkdir -p build out/scenes assets/img
cp "$MOD"/*.jpg assets/img/ 2>/dev/null || true
python3 tools/timeline.py
TOTAL=$(python3 -c "import json;print(json.load(open('vo/lines.json'))['total'])")
python3 tools/music.py "$TOTAL" music.wav >/dev/null
SCENES=$(ls scenes/s[0-9]*.html | xargs -n1 basename | sed 's/.html//' | sort)
TODO=${*:-$SCENES}
[ "${1:-}" = join ] && TODO=""
for s in $TODO; do $H node tools/render.mjs "$s"; done
: > build/concat.txt
for s in $SCENES; do echo "file '$PWD/out/scenes/$s.mp4'" >> build/concat.txt; done
$H ffmpeg -v error -y -f concat -safe 0 -i build/concat.txt -c copy build/picture.mp4
$H python3 tools/mix.py
$H ffmpeg -v error -y -i build/picture.mp4 -i build/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -t "$TOTAL" -movflags +faststart "build/$NAME.mp4"
python3 tools/vtt.py "build/$NAME.vtt"
$H ffmpeg -v error -y -ss "${POSTER_AT:-3}" -i "build/$NAME.mp4" -frames:v 1 -q:v 3 "build/$NAME-poster.jpg"
cp "build/$NAME.mp4" "build/$NAME.vtt" "build/$NAME-poster.jpg" "$MOD/"
ffprobe -v error -show_entries format=duration -of csv=p=0 "build/$NAME.mp4"
