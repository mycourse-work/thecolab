#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p assets/photos out
# Keep rendering reliable on a shared host.
export OMP_NUM_THREADS=1 OPENBLAS_NUM_THREADS=1 MKL_NUM_THREADS=1
if [ -z "${NODE_BIN:-}" ]; then
  if [ -x /usr/bin/node ]; then NODE_BIN=/usr/bin/node; else NODE_BIN=node; fi
fi
for f in site-review toolbox-talk incident-record check-sources; do
  ln -sf "../../../assets/$f.png" "assets/photos/$f.png"
done
python3 tools/timing.py
TIMES=$(python3 -c 'import json; r=json.load(open("vo/lines.json")); print(",".join(str(round(x["start"]+t,3)) for x in r for t in (.03, .82, x["dur"]-.1)))')
"$NODE_BIN" tools/render.mjs m3 --stills "$TIMES"
python3 tools/music-upbeat-chapters.py
python3 tools/mix.py
"$NODE_BIN" tools/render.mjs m3
ffmpeg -hide_banner -loglevel error -y -threads 2 -filter_threads 1 -i out/scenes/m3.mp4 -i out/mix-pre.wav -map 0:v -map 1:a -c:v copy -af 'loudnorm=I=-13.7:TP=-3:LRA=11,aresample=48000,alimiter=limit=0.66:level=false:latency=true' -ar 48000 -c:a aac -threads 2 -b:a 192k -movflags +faststart -shortest out/m3.mp4
ffmpeg -hide_banner -loglevel error -y -threads 2 -filter_threads 1 -ss 2 -i out/m3.mp4 -frames:v 1 -threads 2 -q:v 2 out/m3-poster.jpg
