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
# r5: every scene change is a 0.4 s cross-fade (no hard cut). Each outgoing scene is held on its settled last frame for
# 0.4 s (tpad clone) and the next scene starts at its own timeline start (xfade offset = cumulative start), so the
# picture stays in step with the VO and the total length is unchanged; the fade uses the incoming scene's 0.3 s lead.
# r6 (lesson 2's join fix): never two text layers at once. Over the 0.4 s join the outgoing scene fades fully to the page
# colour #F4F1EA in the first half (6 frames), then the incoming scene fades in from it (6 frames). Custom xfade in planar
# RGB (gbrp planes: G, B, R); P runs 1 -> 0 over the join. No st()/ld() in the expression: it runs in slice threads that
# share those variables, which gave lesson 2 coloured fringes.
XF=${XFADE:-0.4}
python3 - "$XF" > out/xfade.args <<'PY'
import json, sys
xf = float(sys.argv[1]); L = json.load(open('vo/lines.json'))
BG = 'if(eq(PLANE,0),241,if(eq(PLANE,1),234,244))'
EXPR = f'if(gt(P,0.5),{BG}+(A-{BG})*(2*P-1),{BG}+(B-{BG})*(1-2*P))'
ins, fc = [], []
for i, s in enumerate(L):
    ins += ['-i', f'out/scenes/{s["id"]}.mp4']
    pad = f',tpad=stop_mode=clone:stop_duration={xf}' if i < len(L) - 1 else ''
    fc.append(f'[{i}:v]settb=1/30,setpts=PTS-STARTPTS{pad},format=gbrp[v{i}]')
prev = 'v0'
for i in range(1, len(L)):
    off = round(L[i]['start'] * 30) / 30
    out = f'x{i}' if i < len(L) - 1 else 'vrgb'
    fc.append(f"[{prev}][v{i}]xfade=transition=custom:expr='{EXPR}':duration={xf}:offset={off:.6f}[{out}]")
    prev = out
fc.append('[vrgb]format=yuv420p[vout]')
print('\n'.join(ins + ['-filter_complex', ';'.join(fc), '-map', '[vout]']))
PY
mapfile -t XARGS < out/xfade.args
$H $FF -y -loglevel error "${XARGS[@]}" -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -r 30 out/picture.mp4
pd=$($H ffprobe -v error -show_entries format=duration -of csv=p=0 out/picture.mp4)
python3 tools/music.py "$pd" out/music.wav > /dev/null
# music ~17 dB under the voice before ducking, ducked further by the voice (sidechain); master -14 LUFS, true peak <= -1 dBTP.
# r5: after the r5 VO changes single-pass loudnorm overshot to -0.6 dBTP, so loudnorm is followed by a true-peak safety
# limiter (alimiter run at 4x oversampling, ceiling -2.5 dBFS) before the AAC encode; AAC at 256k (at 192k the encoder
# itself overshot one transient in s03a to -0.7 dBTP; 256k measures -2.5 on the same 6 s).
$H $FF -y -loglevel error -i vo/vo.wav -i out/music.wav -filter_complex \
 "[0:a]aformat=sample_rates=44100:channel_layouts=stereo,asplit=2[v][sc];[1:a]volume=0.16[m];[m][sc]sidechaincompress=threshold=0.03:ratio=5:attack=30:release=500[md];[v][md]amix=inputs=2:normalize=0[mx]" \
 -map "[mx]" -t "$pd" -c:a pcm_s16le out/premix.wav
$H $FF -y -loglevel error -i out/picture.mp4 -i out/premix.wav -filter_complex \
 "[1:a]loudnorm=I=-14:TP=-2.0:LRA=11,aresample=176400,alimiter=limit=0.75:attack=2:release=60:level=false,aresample=44100[a]" \
 -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 256k -t "$pd" -movflags +faststart "out/$name.mp4"
python3 tools/build_vtt.py . "out/$name.vtt"
# poster = the first frame (r5: the title card is scene 1 and complete at full opacity on frame 0)
$H $FF -y -loglevel error -i "out/$name.mp4" -frames:v 1 -q:v 3 "out/$name-poster.jpg"
d=$($H ffprobe -v error -show_entries format=duration -of csv=p=0 "out/$name.mp4")
echo "out/$name.mp4 ${d}s"
