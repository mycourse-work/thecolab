#!/usr/bin/env bash
# tools/stills.sh [scene...]: stills at 30%, 65% and the settled end of each scene + layout report
cd "$(dirname "$0")/.."
scenes=${*:-$(ls scenes/s*.html | xargs -n1 basename | sed 's/.html//')}
for s in $scenes; do
  d=$(python3 -c "import json;print(json.load(open('build/timeline.json'))['scenes']['$s']['dur'])")
  ts=$(python3 -c "d=$d;print(','.join(f'{x:.2f}' for x in (d*0.3,d*0.65,d-0.15)))")
  node tools/render.mjs $s --stills $ts 2>&1 | grep -v "layout ok" | sed "s/^/  /"
done
