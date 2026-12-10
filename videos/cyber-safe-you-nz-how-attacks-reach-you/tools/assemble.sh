#!/usr/bin/env bash
# assemble.sh <video-build-dir> <moduleId> : timeline -> music -> mix -> loudnorm -> join picture -> mp4 + vtt + poster
# Run every step through the shared heavy wrapper when called from the lane (see BUILD.md).
set -euo pipefail
D=$(cd "$1" && pwd); M=$2; T=$(cd "$(dirname "$0")" && pwd)
FF=${FFMPEG:-ffmpeg}; FP=${FFPROBE:-ffprobe}
cd "$D"
GAPS=$(cat vo/gaps.txt) python3 "$T/timeline.py" . | head -2
TOT=$(python3 -c "import json;print(sum(s['dur'] for s in json.load(open('vo/lines.json'))))")
python3 "$T/music.py" "$TOT" music.wav
python3 "$T/mix.py" .
# 2-pass loudnorm to -14 LUFS / -1 dBTP
J=$($FF -hide_banner -i out/mix-pre.wav -af loudnorm=I=-14:TP=-1:LRA=11:print_format=json -f null - 2>&1 | sed -n '/{/,/}/p')
g(){ echo "$J" | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
$FF -v error -y -i out/mix-pre.wav -af "loudnorm=I=-14:TP=-1:LRA=11:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true,alimiter=limit=0.79:level=false" -ar 44100 out/mix-master.wav
ls out/scenes/*.mp4 >/dev/null
python3 -c "import json;[print(f\"file '$D/out/scenes/{s['id']}.mp4'\") for s in json.load(open('vo/lines.json'))]" > out/concat.txt
$FF -v error -y -f concat -safe 0 -i out/concat.txt -c copy out/picture.mp4
PD=$($FP -v error -show_entries format=duration -of csv=p=0 out/picture.mp4)
$FF -v error -y -i out/picture.mp4 -i out/mix-master.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -t "$PD" -movflags +faststart "out/$M.mp4"
python3 "$T/vtt.py" . "out/$M.vtt"
$FF -v error -y -ss ${POSTER_T:-12} -i out/scenes/${POSTER_S:-s02}.mp4 -frames:v 1 -q:v 3 "out/$M-poster.jpg" 2>/dev/null || true
echo "out/$M.mp4 $($FP -v error -show_entries format=duration -of csv=p=0 out/$M.mp4)s"
