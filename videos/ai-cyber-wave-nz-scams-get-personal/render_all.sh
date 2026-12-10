#!/usr/bin/env bash
# Render every scene through the shared heavy-slot wrapper, 3 at a time.
# r5: every scene except the last gets XF (0.4 s) extra frames; assemble.sh cross-fades the next scene in over them,
# so every scene change is a fade and the timeline (VO sync) is unchanged.
cd "$(dirname "$0")"
H=${HEAVY:-/home/kev/kev-data/cyber-courses/build/bin/heavy}
XF=${XF:-0.4}
last=$(ls scenes/s*.html | tail -1 | xargs basename | sed 's/.html//')
ls scenes/s*.html | xargs -n1 basename | sed 's/.html//' | xargs -P 3 -I{} sh -c 't=$2; [ "$1" = "$3" ] && t=0; exec $0 /usr/bin/node tools/render.mjs "$1" --tail "$t"' "$H" {} "$XF" "$last"
