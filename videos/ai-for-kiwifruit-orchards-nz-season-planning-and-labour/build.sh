#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
export TMPDIR="$PWD/profiles"
mkdir -p "$TMPDIR" assets/plates
python3 - <<'PY'
from PIL import Image
from pathlib import Path
for n in ['weather','roster','induction']:
 Image.open(Path('../../modules/ai-for-kiwifruit-orchards-nz-season-planning-and-labour/assets')/(n+'.webp')).save('assets/plates/'+n+'.png')
PY
/usr/bin/node build_lesson.mjs season "$@"
if [[ "${1:-}" != "--check-only" ]]; then
 m=ai-for-kiwifruit-orchards-nz-season-planning-and-labour
 cp out/"$m".{mp4,vtt} out/"$m"-poster.jpg ../../modules/"$m"/assets/
fi
