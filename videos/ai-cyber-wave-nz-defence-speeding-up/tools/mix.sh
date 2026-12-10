#!/usr/bin/env bash
# mix.sh <picture.mp4> <out.mp4>: lay build/vo.wav over music.wav (music ducked under the voice),
# loudness -14 LUFS / <= -1.5 dBTP (course SPEC, matches lessons 1-2), AAC 192k, picture stream-copied.
# loudnorm alone left +1.5 dBTP after AAC (measured 11 Dec), so: target -13.6 then a -2.6 dBFS limiter
# -> measured -14.2 LUFS / -1.9 dBTP on the final AAC.
set -euo pipefail
cd "$(dirname "$0")/.."
pic=$1; out=$2
ffmpeg -y -loglevel error -i "$pic" -i build/vo.wav -i music.wav -filter_complex \
 "[2:a]volume=0.17,aformat=channel_layouts=stereo[m];[1:a]aformat=channel_layouts=stereo,asplit=2[v1][v2];[m][v1]sidechaincompress=threshold=0.015:ratio=8:attack=40:release=500[md];[md][v2]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-13.6:TP=-1.5:LRA=11,aresample=48000,alimiter=limit=0.74:level=false:attack=2:release=50[a]" \
 -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -ar 48000 -shortest "$out"
