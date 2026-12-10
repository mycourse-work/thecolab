#!/usr/bin/env bash
# One build command: ./build.sh            (rebuild everything from the checked-in narration clips)
#                    ./build.sh s04 s05    (re-render only these scenes, then re-join and re-mix)
# Needs Python 3 + numpy, Node 22+ (/usr/bin/node), Playwright Chromium, FFmpeg. No API key needed unless
# the narration changes: then run `python3 tools/vo_gen.py <clip ids>` first (ElevenLabs eleven_v4, normal speed).
# On the shared build machine, prefix heavy steps with the slot queue: HEAVY=/home/kev/kev-data/cyber-courses/build/bin/heavy ./build.sh
set -euo pipefail
cd "$(dirname "$0")"
NAME=$(basename "$PWD")
MOD=../../modules/$NAME/assets
NODEBIN=${NODEBIN:-/usr/bin/node}
HEAVY=${HEAVY:-}
mkdir -p build out/scenes
cp "$MOD"/*.png assets/ 2>/dev/null || true          # lesson images are kept once, in the module
python3 tools/timeline.py > build/timeline.txt
SCENES=$(python3 -c "import json;print(' '.join(s['id'] for s in json.load(open('build/timeline.json'))['scenes']))")
TOTAL=$(python3 -c "import json;print(json.load(open('build/timeline.json'))['summary']['total'])")
TODO=${*:-$SCENES}
[ "${1:-}" = "--mix-only" ] && TODO=""          # ./build.sh --mix-only: re-join + re-mix only, no scene renders
for s in $TODO; do $HEAVY "$NODEBIN" tools/render.mjs "$s"; done
# picture: concat scene renders (all H.264 30 fps 1920x1080)
: > build/concat.txt; for s in $SCENES; do echo "file '$PWD/out/scenes/$s.mp4'" >> build/concat.txt; done
$HEAVY ffmpeg -y -v error -f concat -safe 0 -i build/concat.txt -c copy build/picture.mp4
# music bed (stdlib synth, exact length) at -22 LUFS, then narration on top with 9 dB ducking, master -14 LUFS / -1 dBTP
python3 tools/music.py "$TOTAL" build/music-raw.wav
$HEAVY ffmpeg -y -v error -i build/music-raw.wav -af loudnorm=I=-22:TP=-3:LRA=11 -ar 48000 build/music.wav
python3 tools/mix.py
# master: 2-pass LINEAR loudnorm (I -14 LUFS, TP -2 dBTP): pass 1 measures, pass 2 applies one fixed gain (no dynamic pumping)
LN="I=-14:TP=-2.0:LRA=11"
# speech peaks sit ~18 dB above the programme loudness, so a fixed +4 dB gain would push them past -2 dBTP and loudnorm
# would fall back to dynamic mode. A look-ahead peak limiter at -6.5 dBFS first (catches only short peaks), then the linear pass.
$HEAVY ffmpeg -y -v error -i build/mix-pre.wav -af "aresample=192000,alimiter=limit=0.473:attack=5:release=60:level=false,aresample=48000" -c:a pcm_s24le build/mix-lim.wav
$HEAVY ffmpeg -hide_banner -nostats -i build/mix-lim.wav -af "loudnorm=$LN:print_format=json" -f null - 2> build/loudnorm-pass1.txt
MEAS=$(python3 -c "import json,re;t=open('build/loudnorm-pass1.txt').read();j=json.loads(t[t.rindex('{'):t.rindex('}')+1]);print('measured_I=%s:measured_TP=%s:measured_LRA=%s:measured_thresh=%s:offset=%s'%(j['input_i'],j['input_tp'],j['input_lra'],j['input_thresh'],j['target_offset']))")
$HEAVY ffmpeg -y -hide_banner -nostats -i build/mix-lim.wav -af "loudnorm=$LN:$MEAS:linear=true:print_format=json" -ar 48000 build/mix.wav 2> build/loudnorm-pass2.txt
grep -o '"normalization_type" : "[a-z]*"' build/loudnorm-pass2.txt || true
$HEAVY ffmpeg -y -v error -i build/picture.mp4 -i build/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -t "$TOTAL" -movflags +faststart "build/$NAME.mp4"
python3 tools/vtt.py "build/$NAME.vtt"
POSTER_T=$(python3 -c "import json;tl=json.load(open('build/timeline.json'));s=[x for x in tl['scenes'] if x['id']=='s03'][0];print(s['start']+s['dur']-0.5)")
$HEAVY ffmpeg -y -v error -ss "$POSTER_T" -i "build/$NAME.mp4" -frames:v 1 -q:v 3 "build/$NAME-poster.jpg"
cp "build/$NAME.mp4" "build/$NAME.vtt" "build/$NAME-poster.jpg" "$MOD/"
ffprobe -v error -show_entries format=duration -of csv=p=0 "build/$NAME.mp4"
cat build/timeline.txt | head -1
