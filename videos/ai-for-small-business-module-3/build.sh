#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
python3 timeline.py
node render.mjs
duration=$(python3 -c 'import json;print(json.load(open("out/timeline.json"))["duration"])')
python3 tools/music.py "$duration" out/music.wav
# quiet original score, voice at original speed; master for web playback
ffmpeg -v error -y -i out/picture.mp4 -i out/narration.wav -i out/music.wav \
  -filter_complex '[1:a]volume=1.0[vo];[2:a]volume=0.13[bed];[vo][bed]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[a]' \
  -map 0:v -map '[a]' -c:v copy -c:a aac -b:a 192k -ar 48000 -movflags +faststart -shortest out/final.mp4
m=../../modules/ai-for-small-business-customers-and-marketing/assets
cp out/final.mp4 "$m/ai-for-small-business-module-3.mp4"
cp out/captions.vtt "$m/ai-for-small-business-module-3.vtt"
ffmpeg -v error -y -ss 9 -i out/final.mp4 -frames:v 1 -q:v 2 "$m/ai-for-small-business-module-3-poster.jpg"
