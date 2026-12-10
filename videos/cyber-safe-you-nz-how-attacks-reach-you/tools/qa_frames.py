#!/usr/bin/env python3
"""QA frames for one cut: a frame every 2 s + each scene's settled frame (end - 0.3 s), full size,
plus 390 px phone-width copies and contact sheets. usage: qa_frames.py <video-build-dir> <mp4> <out-dir>"""
import json, pathlib, subprocess, sys
J, MP4, O = pathlib.Path(sys.argv[1]), sys.argv[2], pathlib.Path(sys.argv[3])
FF = str(pathlib.Path.home() / '.local/bin/ffmpeg')
for d in ('every-2s', 'settled', 'phone-390'):
    (O / d).mkdir(parents=True, exist_ok=True)
    for f in (O / d).glob('*'): f.unlink()
subprocess.run([FF, '-v', 'error', '-y', '-i', MP4, '-vf', 'fps=0.5', '-q:v', '3', str(O / 'every-2s' / 't%03d.jpg')], check=True)
for f in sorted((O / 'every-2s').glob('t*.jpg')):  # rename to seconds
    n = int(f.stem[1:]); f.rename(O / 'every-2s' / f"t{(n - 1) * 2:03d}s.jpg")
for sc in json.load(open(J / 'vo/lines.json')):
    ts = sc['start'] + sc['dur'] - 0.3
    subprocess.run([FF, '-v', 'error', '-y', '-ss', f"{ts:.3f}", '-i', MP4, '-frames:v', '1', str(O / 'settled' / f"{sc['id']}.png")], check=True)
    subprocess.run([FF, '-v', 'error', '-y', '-i', str(O / 'settled' / f"{sc['id']}.png"), '-vf', 'scale=390:-2:flags=lanczos', str(O / 'phone-390' / f"{sc['id']}.png")], check=True)
def sheet(files, out, cols, w):
    h = w * 9 // 16
    ins = sum([['-i', str(f)] for f in files], [])
    fc = ''.join(f'[{i}:v]scale={w}:{h}[v{i}];' for i in range(len(files))) + ''.join(f'[v{i}]' for i in range(len(files)))
    fc += f"xstack=inputs={len(files)}:layout=" + '|'.join(f"{(i % cols) * w}_{(i // cols) * h}" for i in range(len(files))) + ':fill=white'
    subprocess.run([FF, '-v', 'error', '-y', *ins, '-filter_complex', fc, str(out)], check=True)
ev = sorted((O / 'every-2s').glob('*.jpg'))
for k in range(0, len(ev), 30):
    sheet(ev[k:k + 30], O / f"sheet-2s-{k // 30 + 1}.png", 5, 384)
st = sorted((O / 'settled').glob('*.png'))
sheet(st, O / 'sheet-phone-390.png', 4, 390)
print(len(ev), 'every-2s frames,', len(st), 'settled frames ->', O)
