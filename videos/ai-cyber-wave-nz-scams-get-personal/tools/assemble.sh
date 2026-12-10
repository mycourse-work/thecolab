#!/usr/bin/env bash
# assemble.sh <name> : join rendered scenes, mix VO + quiet music bed, write out/<name>.mp4, .vtt, -poster.jpg
# Every ffmpeg runs through the shared heavy-slot wrapper (HEAVY, default the cyber-courses one).
set -euo pipefail
cd "$(dirname "$0")/.."
name=$1
H=${HEAVY:-/home/kev/kev-data/cyber-courses/build/bin/heavy}
FF=${FFMPEG:-ffmpeg}
mkdir -p out
list=out/concat.txt; : > "$list"
for f in scenes/s*.html; do n=$(basename "$f" .html); echo "file '$PWD/out/scenes/$n.mp4'" >> "$list"; done
$H $FF -y -loglevel error -f concat -safe 0 -i "$list" -c copy out/picture.mp4
pd=$(ffprobe -v error -show_entries format=duration -of csv=p=0 out/picture.mp4)
python3 tools/music.py "$pd" out/music.wav > /dev/null
# music ~17 dB under the voice before ducking, ducked further by the voice (sidechain), master -14 LUFS, true-peak ceiling -2.0 dBTP (single-pass loudnorm overshot -1.5 to -1.3 in v1; spec is <= -1.5)
$H $FF -y -loglevel error -i out/picture.mp4 -i vo/vo.wav -i out/music.wav -filter_complex \
 "[1:a]aformat=sample_rates=44100:channel_layouts=stereo,asplit=2[v][sc];[2:a]volume=0.16[m];[m][sc]sidechaincompress=threshold=0.03:ratio=5:attack=30:release=500[md];[v][md]amix=inputs=2:normalize=0[mx];[mx]loudnorm=I=-14:TP=-2.0:LRA=11,aresample=44100[a]" \
 -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -t "$pd" -movflags +faststart "out/$name.mp4"
python3 tools/build_vtt.py . "out/$name.vtt"
# poster: settled frame of scene 3 (the title card in this lesson; scene 2 in lesson 1)
pt=$(python3 -c "import json;L=json.load(open('vo/lines.json'));s=L[2];print(round(s['start']+s['dur']-0.5,2))")
$H $FF -y -loglevel error -ss "$pt" -i "out/$name.mp4" -frames:v 1 -q:v 3 "out/$name-poster.jpg"
d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "out/$name.mp4")
echo "out/$name.mp4 ${d}s"
