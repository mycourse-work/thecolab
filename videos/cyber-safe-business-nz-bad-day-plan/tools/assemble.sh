#!/usr/bin/env bash
# Join rendered scenes, build the music bed, mix narration, mux, captions, poster, copy into the module.
# Needs out/scenes/<id>.mp4 for every scene (tools/render-all.sh). FFmpeg work goes through the shared heavy queue.
set -euo pipefail
cd "$(dirname "$0")/.."
H=${HEAVY:-/home/kev/kev-data/cyber-courses/build/bin/heavy}; [ -x "$H" ] || H=""
ID=$(python3 -c "import json;print(json.load(open('storyboard.json'))['moduleId'])")
MOD=../../modules/$ID/assets
POSTER_AT=${POSTER_AT:-$(python3 -c "import json;print(json.load(open('storyboard.json')).get('posterAt','s01:-0.5'))")}
python3 tools/vo.py timeline | head -1
TOTAL=$(python3 -c "import json;s=json.load(open('vo/lines.json'));print(round(s[-1]['start']+s[-1]['dur'],3))")
python3 tools/music.py "$TOTAL" music.wav >/dev/null
$H python3 tools/vo.py mix
list=out/concat.txt; : > $list
for n in $(python3 -c "import json;print(' '.join(s['id'] for s in json.load(open('storyboard.json'))['scenes']))"); do echo "file '$PWD/out/scenes/$n.mp4'" >> $list; done
$H ffmpeg -v error -y -f concat -safe 0 -i $list -c copy out/picture.mp4
PD=$($H ffprobe -v error -show_entries format=duration -of csv=p=0 out/picture.mp4)
$H ffmpeg -v error -y -i out/picture.mp4 -i out/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -t "$PD" -movflags +faststart out/$ID.mp4
python3 tools/vo.py vtt out/$ID.vtt
SC=${POSTER_AT%%:*}; OFF=${POSTER_AT##*:}
PT=$(python3 -c "import json;s={x['id']:x for x in json.load(open('vo/lines.json'))};o=float('$OFF');x=s['$SC'];print(x['start']+(x['dur']+o if o<0 else o))")
$H ffmpeg -v error -y -ss "$PT" -i out/$ID.mp4 -frames:v 1 -q:v 3 out/$ID-poster.jpg
cp out/$ID.mp4 out/$ID.vtt out/$ID-poster.jpg "$MOD/"
echo "$ID: picture ${PD}s, total $TOTAL s -> $MOD"
