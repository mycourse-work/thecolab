#!/usr/bin/env bash
# Rebuild this lesson video from source: timeline -> scenes -> join -> mix -> captions -> poster.
# Needs Python 3 + numpy, Node 22+, Playwright Chromium (tools/cdp.mjs finds it), ffmpeg/ffprobe on PATH.
# Uses the checked-in VO clips in vo/clips (ElevenLabs eleven_v4). To re-voice a line: edit vo/script.json and run
#   python3 tools/vo_gen.py --only <clipId>      (needs the `eleven` CLI with an authorised key)
# Usage: ./build.sh [scene ...]   (no args = all scenes; with args = re-render only those, then re-join)
# On the shared build host, prefix heavy steps: HEAVY=/home/kev/kev-data/cyber-courses/build/bin/heavy ./build.sh
set -euo pipefail
cd "$(dirname "$0")"
H=${HEAVY:-}
NAME=$(python3 -c 'import json;print(json.load(open("vo/script.json"))["name"])')
python3 tools/timeline.py
TOTAL=$(python3 -c 'import json;l=json.load(open("vo/lines.json"));print(round(l[-1]["start"]+l[-1]["dur"],3))')
SCENES=$(python3 -c 'import json;print(" ".join(s["id"] for s in json.load(open("vo/script.json"))["scenes"]))')
TODO=${*:-$SCENES}
[ "${SKIP_RENDER:-0}" = 1 ] || for s in $TODO; do $H node tools/render.mjs "$s"; done
[ -s music.wav ] && [ "${REMUSIC:-0}" = 0 ] || python3 tools/music.py "$TOTAL" music.wav
$H python3 tools/mix.py
mkdir -p out
list=out/concat.txt; : > "$list"; for s in $SCENES; do echo "file '$PWD/out/scenes/$s.mp4'" >> "$list"; done
$H ffmpeg -y -v error -f concat -safe 0 -i "$list" -c copy out/picture.mp4
$H ffmpeg -y -v error -i out/mix-pre.wav -af loudnorm=I=-16:TP=-1.5:LRA=11 -ar 48000 out/mix.wav
PD=$(ffprobe -v error -show_entries format=duration -of csv=p=0 out/picture.mp4)
$H ffmpeg -y -v error -i out/picture.mp4 -i out/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -t "$PD" -movflags +faststart "out/$NAME.mp4"
python3 tools/vtt.py "out/$NAME.vtt"
POSTER_AT=$(python3 -c 'import json;print(json.load(open("vo/script.json")).get("poster_at",4))')
$H ffmpeg -y -v error -ss "$POSTER_AT" -i "out/$NAME.mp4" -frames:v 1 -q:v 3 "out/$NAME-poster.jpg"
MOD="../../modules/$NAME/assets"
if [ -d "$MOD" ]; then cp "out/$NAME.mp4" "out/$NAME.vtt" "out/$NAME-poster.jpg" "$MOD/"; echo "copied to $MOD"; fi
ffprobe -v error -show_entries format=duration -of csv=p=0 "out/$NAME.mp4" | xargs printf "out/$NAME.mp4 %ss\n"
