#!/usr/bin/env bash
# contact sheet of the settled (last) still of each scene: tools/sheet.sh out.jpg [cols]
cd "$(dirname "$0")/.."
out=$1; cols=${2:-3}; files=(); for n in $(ls scenes/s*.html | xargs -n1 basename | sed 's/.html//'); do f=$(ls out/stills/$n-t*.png | sort -t t -k2 -V | tail -1); files+=("$f"); done
args=(); fl=""; i=0; for f in "${files[@]}"; do args+=(-i "$f"); fl+="[$i]scale=640:360[v$i];"; i=$((i+1)); done
lay=""; for k in $(seq 0 $((i-1))); do lay+="$([ $k -gt 0 ] && echo '|')$(( (k % cols) * 640 ))_$(( (k / cols) * 360 ))"; done
ins=""; for k in $(seq 0 $((i-1))); do ins+="[v$k]"; done
/home/kev/kev-data/cyber-courses/build/bin/heavy ~/.local/bin/ffmpeg -v error -y "${args[@]}" -filter_complex "${fl}${ins}xstack=inputs=$i:layout=$lay:fill=white" -q:v 3 "$out"
