#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
export TMPDIR="$PWD/profiles"
mkdir -p "$TMPDIR" assets/plates
python3 - <<'PY'
from PIL import Image
from pathlib import Path
m=Path('../../modules/ai-for-kiwifruit-orchards-nz-numbers-and-safe-use/assets')
for name in ('checking-figures','orchard-policy','packing-trays'):
    Image.open(m/(name+'.webp')).save(Path('assets/plates')/(name+'.png'))
PY
/usr/bin/node build_lesson.mjs m4 "$@"
if [[ " ${*} " != *" --check-only "* ]]; then
  m=ai-for-kiwifruit-orchards-nz-numbers-and-safe-use
  dst="../../modules/$m/assets"
  cp "out/$m.mp4" "out/$m.vtt" "out/$m-poster.jpg" "$dst/"
  python3 - <<'PY'
from PIL import Image, ImageOps
from pathlib import Path
m='ai-for-kiwifruit-orchards-nz-numbers-and-safe-use'
d=Path('../../modules')/m/'assets'
im=Image.open(d/'checking-figures.webp').convert('RGB')
ImageOps.fit(im,(1536,864),method=Image.Resampling.LANCZOS,centering=(0.5,0.5)).save(d/(m+'-hero.jpg'),quality=91)
PY
fi
