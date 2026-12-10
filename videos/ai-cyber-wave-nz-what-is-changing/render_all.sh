#!/usr/bin/env bash
# Render every scene through the shared heavy-slot wrapper, 3 at a time.
cd "$(dirname "$0")"
H=${HEAVY:-/home/kev/kev-data/cyber-courses/build/bin/heavy}
ls scenes/s*.html | xargs -n1 basename | sed 's/.html//' | xargs -P 3 -I{} $H /usr/bin/node tools/render.mjs {}
