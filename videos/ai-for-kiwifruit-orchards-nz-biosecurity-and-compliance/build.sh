#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
export TMPDIR="${TMPDIR:-$(cd ../.. && pwd)}"
mkdir -p profiles out assets/plates
SLUG=ai-for-kiwifruit-orchards-nz-biosecurity-and-compliance
MOD="../../modules/$SLUG/assets"
# Scratch build can supply a separate module assets location.
if [ -n "${MODULE_ASSETS:-}" ]; then MOD="$MODULE_ASSETS"; fi
for file in orchard office audit; do
  cp "$MOD/$file.webp" "assets/plates/$file.webp"
done
python3 timeline.py
/usr/bin/node render.mjs
total=$(python3 -c 'import json;print(json.load(open("out/timeline.json"))["total"])')
python3 tools/music.py "$total" out/music.wav
python3 mix.py
ffmpeg -y -v error -i out/picture.mp4 -i out/mix.wav -c:v copy -af loudnorm=I=-14:TP=-3:LRA=11 -ar 48000 -c:a aac -b:a 192k -movflags +faststart -shortest "out/$SLUG.mp4"
ffmpeg -y -v error -ss 1.3 -i "out/$SLUG.mp4" -frames:v 1 -q:v 3 "out/$SLUG-poster.jpg"
python3 - <<'PY'
from PIL import Image,ImageOps
from pathlib import Path
slug='ai-for-kiwifruit-orchards-nz-biosecurity-and-compliance'
im=Image.open('assets/plates/orchard.webp').convert('RGB')
ImageOps.fit(im,(1536,864),centering=(.5,.5)).save(Path('out')/(slug+'-hero.jpg'),quality=91)
PY
cp "out/$SLUG.mp4" "out/$SLUG-poster.jpg" "out/$SLUG-hero.jpg" "$MOD/"
cp out/course.vtt "$MOD/$SLUG.vtt"
ffprobe -v error -show_entries format=duration,size:stream=codec_name,width,height,r_frame_rate -of json "out/$SLUG.mp4"
