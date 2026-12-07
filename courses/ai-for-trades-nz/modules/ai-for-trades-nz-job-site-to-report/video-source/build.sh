#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p assets/photos out
for f in site-notes cabinet-detail handover-folder client-update; do
  ln -sf "../../../assets/$f.png" "assets/photos/$f.png"
done
python3 tools/timing.py
TIMES=$(python3 -c 'import json; r=json.load(open("vo/lines.json")); print(",".join(str(round(x["start"]+t,3)) for x in r for t in (.03, .82, x["dur"]-.1)))')
"${NODE:-node}" tools/render.mjs m2 --stills "$TIMES"
python3 tools/music-upbeat-chapters.py
python3 tools/mix.py
"${NODE:-node}" tools/render.mjs m2
ffmpeg -hide_banner -loglevel error -y -i out/scenes/m2.mp4 -i out/mix-pre.wav -map 0:v -map 1:a -c:v copy -af 'loudnorm=I=-13.7:TP=-3:LRA=11,aresample=48000,alimiter=limit=0.66:level=false:latency=true' -ar 48000 -c:a aac -b:a 192k -movflags +faststart -shortest out/m2.mp4
ffmpeg -hide_banner -loglevel error -y -ss 2 -i out/m2.mp4 -frames:v 1 -q:v 2 out/m2-poster.jpg
