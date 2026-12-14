#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
export TMPDIR="$PWD/profiles"
mkdir -p profiles assets/plates
ID=ai-for-kiwifruit-orchards-nz-records-and-reports
python3 - <<'PY'
from PIL import Image
from pathlib import Path
for name in ['records','reports','canopy']:
    path=Path('../../modules/ai-for-kiwifruit-orchards-nz-records-and-reports/assets')/(name+'.webp')
    Image.open(path).convert('RGB').save(Path('assets/plates')/(name+'.png'))
PY
/usr/bin/node build_lesson.mjs m1 "$@"
if [ "$#" -eq 0 ]; then
    cp out/"$ID".{mp4,vtt} out/"$ID"-poster.jpg ../../modules/"$ID"/assets/
    ffmpeg -loglevel error -y -i assets/plates/records.png -vf "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080" -frames:v 1 -q:v 2 ../../modules/"$ID"/assets/"$ID"-hero.jpg
fi
