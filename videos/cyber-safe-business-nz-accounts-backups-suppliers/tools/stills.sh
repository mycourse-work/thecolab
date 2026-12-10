#!/usr/bin/env bash
# stills for every scene at entry, middle and settled end: tools/stills.sh [s01 s02 ...]
cd "$(dirname "$0")/.."
H=${HEAVY:-/home/kev/kev-data/cyber-courses/build/bin/heavy}; [ -x "$H" ] || H=""
mkdir -p out/stills
if [ $# -gt 0 ]; then for n in "$@"; do rm -f out/stills/$n-t*.png; done; else rm -f out/stills/*.png; fi
names=${*:-$(ls scenes/s*.html | xargs -n1 basename | sed 's/.html//')}
for n in $names; do
  d=$(python3 -c "import re;s=open('scenes/timing.js').read();import json;print(json.loads(re.search(r'T = (\{.*\});',s).group(1))['$n']['dur'])")
  ts=$(python3 -c "d=$d;print(','.join(f'{x:.2f}' for x in (0.5, d*0.5, d-0.4)))")
  $H ${NODEBIN:-/usr/bin/node} tools/render.mjs $n --stills $ts 2>&1 | grep -v "^$"
done
