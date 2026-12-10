#!/usr/bin/env bash
# mix.sh <picture.mp4> <out.mp4>: lay build/vo.wav over music.wav (music ducked under the voice),
# loudness -14 LUFS (loudnorm) then a -3 dBFS sample-peak limiter so the AAC file stays under -1.5 dBTP; AAC 192k, picture stream-copied.
set -euo pipefail
cd "$(dirname "$0")/.."
pic=$1; out=$2
ffmpeg -y -loglevel error -i "$pic" -i build/vo.wav -i music.wav -filter_complex \
 "[2:a]volume=0.17,aformat=channel_layouts=stereo[m];[1:a]aformat=channel_layouts=stereo,asplit=2[v1][v2];[m][v1]sidechaincompress=threshold=0.015:ratio=8:attack=40:release=500[md];[md][v2]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000,alimiter=limit=0.708:attack=5:release=60:level=0[a]" \
 -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -ar 48000 -shortest "$out"
