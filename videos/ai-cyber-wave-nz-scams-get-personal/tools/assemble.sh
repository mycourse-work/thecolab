#!/usr/bin/env bash
# assemble.sh <name> : join rendered scenes, mix VO + quiet music bed, write out/<name>.mp4, .vtt, -poster.jpg
# Every ffmpeg runs through the shared heavy-slot wrapper (HEAVY, default the cyber-courses one).
set -euo pipefail
cd "$(dirname "$0")/.."
name=$1
H=${HEAVY:-/home/kev/kev-data/cyber-courses/build/bin/heavy}
FF=${FFMPEG:-ffmpeg}
mkdir -p out
# r5: every scene change is a 0.4 s cross-fade. Scenes 1..n-1 are rendered XF s longer (render_all.sh --tail);
# scene k+1 fades in from its own start time, over the extra frames of scene k, so the total length and VO sync are unchanged.
XF=${XF:-0.4}
fc=$(python3 - "$XF" <<'PY'
import json, sys
xf = float(sys.argv[1]); L = json.load(open('vo/lines.json'))
ins = " ".join(f"-i out/scenes/{s['id']}.mp4" for s in L)
# r6: no two text layers at once: the outgoing scene fades fully to the page colour (#F4F1EA) over the first half of the
# 0.4 s join (6 frames), then the incoming scene fades in from it (6 frames). Custom xfade in planar RGB (gbrp: G, B, R);
# P runs 1 -> 0 over the join.
# (no st()/ld(): the expression runs in slice threads that share its variables, which gave coloured fringes)
BG = "if(eq(PLANE,0),241,if(eq(PLANE,1),234,244))"
EXPR = f"if(gt(P,0.5),{BG}+(A-{BG})*(2*P-1),{BG}+(B-{BG})*(1-2*P))"
parts = [f"[{i}:v]fps=30,format=gbrp,settb=1/30[v{i}]" for i in range(len(L))]
prev = "v0"
for i in range(1, len(L)):
    off = round(L[i]["start"] * 30) / 30
    out = "vout" if i == len(L) - 1 else f"x{i}"
    parts.append(f"[{prev}][v{i}]xfade=transition=custom:expr='{EXPR}':duration={xf}:offset={off:.4f}[{out}]")
    prev = out
parts[-1] = parts[-1].replace("[vout]", "[vrgb]"); parts.append("[vrgb]format=yuv420p[vout]")
print(ins + "|" + ";".join(parts))
PY
)
$H $FF -y -loglevel error ${fc%%|*} -filter_complex "${fc#*|}" -map "[vout]" -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -r 30 out/picture.mp4
pd=$($H ffprobe -v error -show_entries format=duration -of csv=p=0 out/picture.mp4)
python3 tools/music.py "$pd" out/music.wav > /dev/null
# music ~17 dB under the voice before ducking, ducked further by the voice (sidechain), master -14 LUFS, true-peak ceiling -2.8 dBTP (r5: with -2.0 the AAC output measured -1.0 dBTP; single-pass loudnorm + AAC overshoot)
$H $FF -y -loglevel error -i out/picture.mp4 -i vo/vo.wav -i out/music.wav -filter_complex \
 "[1:a]aformat=sample_rates=44100:channel_layouts=stereo,asplit=2[v][sc];[2:a]volume=0.16[m];[m][sc]sidechaincompress=threshold=0.03:ratio=5:attack=30:release=500[md];[v][md]amix=inputs=2:normalize=0[mx];[mx]loudnorm=I=-14:TP=-2.8:LRA=11,aresample=44100[a]" \
 -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -t "$pd" -movflags +faststart "out/$name.mp4"
python3 tools/build_vtt.py . "out/$name.vtt"
# poster: frame 0 = the complete title card (r5: scene 1 is the title card, fully drawn on frame 0)
pt=0
$H $FF -y -loglevel error -ss "$pt" -i "out/$name.mp4" -frames:v 1 -q:v 3 "out/$name-poster.jpg"
d=$($H ffprobe -v error -show_entries format=duration -of csv=p=0 "out/$name.mp4")
echo "out/$name.mp4 ${d}s"
