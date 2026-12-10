#!/usr/bin/env bash
# render scenes to out/scenes/<id>.mp4 through the shared heavy queue, 4 at a time: tools/render-all.sh [s01 ...]
cd "$(dirname "$0")/.."
H=${HEAVY:-/home/kev/kev-data/cyber-courses/build/bin/heavy}; [ -x "$H" ] || H=""
names=${*:-$(ls scenes/s*.html | xargs -n1 basename | sed 's/.html//')}
printf '%s\n' $names | xargs -P 4 -I{} sh -c "$H ${NODEBIN:-/usr/bin/node} tools/render.mjs {} > out/render-{}.log 2>&1 && tail -n1 out/render-{}.log || (echo FAIL {}; tail -n5 out/render-{}.log)"
