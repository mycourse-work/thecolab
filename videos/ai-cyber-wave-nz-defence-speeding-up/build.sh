#!/usr/bin/env bash
# Rebuild this lesson video from the checked-in VO clips: timeline + captions, music, scenes, join, mix,
# poster, then copy mp4/vtt/poster into the module. Needs Python 3, Node 22+, Chromium, FFmpeg.
# On the shared build host wrap heavy steps: HEAVY=/home/kev/kev-data/cyber-courses/build/bin/heavy ./build.sh
#   ./build.sh            full build
#   ./build.sh s05 s07    re-render only these scenes, then re-join and re-mix
set -euo pipefail
cd "$(dirname "$0")"
source ./video.env            # NAME (asset base name) and MODULE (module id)
H=${HEAVY:-}
mkdir -p build out/scenes
$H python3 tools/timeline.py "$NAME"
TOTAL=$(python3 -c "import json;print(json.load(open('build/timeline.json'))['total'])")
[ -s music.wav ] && [ "$(python3 -c "import wave;w=wave.open('music.wav');print(round(w.getnframes()/w.getframerate(),1))")" = "$(python3 -c "print(round($TOTAL,1))")" ] || python3 tools/music.py "$TOTAL" music.wav
SCENES=$(python3 -c "import json;print(' '.join(json.load(open('build/timeline.json'))['scenes']))")
TODO=${*:-$SCENES}
for s in $TODO; do $H ${NODE:-node} tools/render.mjs "$s"; done  # NODE=/usr/bin/node on hosts where node is a bun shim
list=build/concat.txt; : > $list
for s in $SCENES; do echo "file '$PWD/out/scenes/$s.mp4'" >> $list; done
$H ffmpeg -y -loglevel error -f concat -safe 0 -i $list -c copy build/picture.mp4
$H tools/mix.sh build/picture.mp4 "build/$NAME.mp4"
$H ffmpeg -y -loglevel error -ss "$(python3 -c "import json;print(json.load(open('build/timeline.json'))['scenes']['s01']['dur']-0.3)")" -i "build/$NAME.mp4" -frames:v 1 -q:v 3 "build/$NAME-poster.jpg"
dest=../../modules/$MODULE/assets
cp "build/$NAME.mp4" "build/$NAME.vtt" "build/$NAME-poster.jpg" "$dest/"
ffprobe -v error -show_entries format=duration -of csv=p=0 "build/$NAME.mp4" | xargs -I{} echo "built $NAME.mp4 {}s -> $dest"
