#!/usr/bin/env bash
# Join scene videos in order, mix music.wav under them (AAC, picture stream-copied), write the 3 deliverables.
#   tools/join.sh out/final scene1 scene2 scene3 scene4      (names = out/scenes/<name>.mp4)
# Writes <prefix>.mp4, <prefix>-preview.gif (<2 MB, long side 640 px), <prefix>-stills.png (one mid frame per scene).
# No music.wav (or a bad one) -> silent video, and it says so.
set -euo pipefail
cd "$(dirname "$0")/.."
prefix=$1; shift
mkdir -p "$(dirname "$prefix")"
list=$(mktemp); trap 'rm -f "$list" "$prefix.picture.mp4"' EXIT
for n in "$@"; do echo "file '$PWD/out/scenes/$n.mp4'" >> "$list"; done
ffmpeg -y -loglevel error -f concat -safe 0 -i "$list" -c copy "$prefix.picture.mp4"
if [ -s music.wav ] && ffprobe -v error music.wav >/dev/null 2>&1; then
  # -t picture length, not -shortest: -shortest with -c:v copy cut the last ~4 video frames
  pd=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$prefix.picture.mp4")
  ffmpeg -y -loglevel error -i "$prefix.picture.mp4" -i music.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -t "$pd" "$prefix.mp4"
else
  echo "NO USABLE music.wav: shipping silent"; cp "$prefix.picture.mp4" "$prefix.mp4"
fi
dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$prefix.mp4")
# long side 640 px at 4..1 fps, then 400 px (busy 9:16 photo cuts need it to fit under 2 MB)
for spec in 4:640 3:640 2:640 1:640 2:400 1:400; do
  fps=${spec%:*}; px=${spec#*:}
  ffmpeg -y -loglevel error -i "$prefix.mp4" -vf "fps=$fps,scale='min($px,iw*$px/ih)':-2:flags=lanczos,split[a][b];[a]palettegen=max_colors=64:stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=3" "$prefix-preview.gif"
  [ "$(stat -c%s "$prefix-preview.gif")" -lt 2000000 ] && break
done
# contact sheet: the middle frame of each scene, 4 per row
i=0; t=0; tiles=()
for n in "$@"; do
  d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "out/scenes/$n.mp4")
  ffmpeg -y -loglevel error -ss "$(awk -v d="$d" 'BEGIN{printf "%.3f", d/2}')" -i "out/scenes/$n.mp4" -frames:v 1 -vf scale=640:-1 "$prefix.tile$i.png"; tiles+=("$prefix.tile$i.png"); i=$((i+1))
done
th=$(ffprobe -v error -select_streams v:0 -show_entries stream=height -of csv=p=0 "${tiles[0]}")  # tile height (360 for 16:9, 1138 for 9:16)
cols=$(( i < 4 ? i : 4 )); rows=$(( (i + cols - 1) / cols ))
ffmpeg -y -loglevel error $(for f in "${tiles[@]}"; do echo -i "$f"; done) -filter_complex "$(for k in $(seq 0 $((i-1))); do printf '[%d:v]' $k; done)xstack=inputs=$i:layout=$(for k in $(seq 0 $((i-1))); do printf '%s%d_%d' "$([ $k -gt 0 ] && echo '|')" $(( (k % cols) * 640 )) $(( (k / cols) * th )); done):fill=white" "$prefix-stills.png" 2>/dev/null || cp "${tiles[0]}" "$prefix-stills.png"
rm -f "${tiles[@]}"
echo "$prefix.mp4 ${dur}s | $(du -h "$prefix-preview.gif" | cut -f1) gif | $prefix-stills.png"
