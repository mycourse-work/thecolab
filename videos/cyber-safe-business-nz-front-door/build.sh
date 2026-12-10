#!/usr/bin/env bash
# One-command rebuild of this lesson video from the checked-in source (no API key needed:
# the narration clips in vo/clips are committed). Needs Python 3 + numpy, Node 22+, Playwright
# Chromium (via tools/cdp.mjs) and ffmpeg on PATH.
#   ./build.sh            full build: timeline, all scenes, music, mix, join, captions, poster
#   ./build.sh s05        re-render one scene, then re-join (see BUILD.md)
#   ./build.sh --join     re-join only (scenes already rendered in out/scenes)
# On the shared build machine set HEAVY=/home/kev/kev-data/cyber-courses/build/bin/heavy so every
# render/ffmpeg command queues for a shared slot.
set -euo pipefail
cd "$(dirname "$0")"
H=${HEAVY:-}
NAME=$(basename "$PWD")
MOD=../../modules/$NAME/assets
mkdir -p out
python3 tools/timeline.py > out/timeline.log
SCENES=$(python3 -c "import json;print(' '.join(s['id'] for s in json.load(open('vo/timeline.json'))['scenes']))")
TOTAL=$(python3 -c "import json;print(json.load(open('vo/timeline.json'))['total'])")
if [ "${1:-}" = "--join" ]; then TODO=""; elif [ $# -gt 0 ]; then TODO="$*"; else TODO=$SCENES; fi
for s in $TODO; do $H node tools/render.mjs "$s"; done
$H python3 tools/music.py "$TOTAL" out/music-bed.wav > /dev/null
$H python3 tools/mix.py
# two-pass loudness: -14 LUFS integrated, true peak target -1.5 dBTP (course decision 10: -14 LUFS, TP <= -1.0)
J=$($H ffmpeg -hide_banner -nostats -i out/mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
g() { echo "$J" | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
$H ffmpeg -v error -y -i out/mix.wav -af "loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true" -ar 44100 music.wav
$H bash tools/join.sh "out/$NAME" $SCENES
python3 tools/vtt.py "out/$NAME.vtt"
$H ffmpeg -v error -y -ss 12 -i "out/$NAME.mp4" -frames:v 1 -q:v 3 "out/$NAME-poster.jpg"
mkdir -p "$MOD" && cp "out/$NAME.mp4" "out/$NAME.vtt" "out/$NAME-poster.jpg" "$MOD/"
echo "built $NAME: $(ffprobe -v error -show_entries format=duration -of csv=p=0 "out/$NAME.mp4") s"
