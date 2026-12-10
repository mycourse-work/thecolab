#!/usr/bin/env python3
"""Frame QA set: a frame every 2 s, each scene's settled frame (0.25 s before its end), phone-width (390 px)
copies of the settled frames, and contact sheets. Run from the video dir:
  python3 tools/qa_frames.py <out_dir>"""
import json, pathlib, subprocess, sys
J = pathlib.Path.cwd(); OUT = pathlib.Path(sys.argv[1]); OUT.mkdir(parents=True, exist_ok=True)
name = json.loads((J / 'vo/script.json').read_text())['name']; MP4 = J / f'out/{name}.mp4'
lines = json.loads((J / 'vo/lines.json').read_text())
for d in ('every-2s', 'settled', 'phone-390'):
    (OUT / d).mkdir(exist_ok=True)
    for f in (OUT / d).glob('*.png'): f.unlink()
ff = lambda *a: subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *a], check=True)
ff('-i', str(MP4), '-vf', 'fps=0.5', str(OUT / 'every-2s/t%03d.png'))
for i, f in enumerate(sorted((OUT / 'every-2s').glob('t*.png'))):
    f.rename(OUT / f'every-2s/t{i * 2:03d}s.png')
for sc in lines:
    t = sc['start'] + sc['dur'] - 0.25
    ff('-ss', f'{t:.3f}', '-i', str(MP4), '-frames:v', '1', str(OUT / f"settled/{sc['id']}.png"))
    ff('-i', str(OUT / f"settled/{sc['id']}.png"), '-vf', 'scale=390:-2:flags=lanczos', str(OUT / f"phone-390/{sc['id']}.png"))
def sheet(files, tile_w, cols, out):
    n = len(files); th = tile_w * 9 // 16; rows = (n + cols - 1) // cols
    inputs = sum((['-i', str(f)] for f in files), [])
    fc = ''.join(f'[{i}]scale={tile_w}:{th}[v{i}];' for i in range(n)) + ''.join(f'[v{i}]' for i in range(n))
    fc += f"xstack=inputs={n}:layout=" + '|'.join(f'{(i % cols) * tile_w}_{(i // cols) * th}' for i in range(n)) + ':fill=white'
    ff(*inputs, '-filter_complex', fc, str(out))
ev = sorted((OUT / 'every-2s').glob('*.png'))
for k in range(0, len(ev), 30):
    sheet(ev[k:k + 30], 384, 6, OUT / f'sheet-2s-{k // 30 + 1}.png')
st = sorted((OUT / 'settled').glob('*.png'))
sheet(st, 960, 2, OUT / 'sheet-settled.png')
sheet(sorted((OUT / 'phone-390').glob('*.png')), 390, 4, OUT / 'sheet-phone-390.png')
print(OUT, len(ev), 'every-2s frames,', len(st), 'settled')
