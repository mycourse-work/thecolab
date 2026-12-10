#!/usr/bin/env python3
"""Lay every VO clip at its place from vo/lines.json over music.wav, duck the music 9 dB under speech,
write out/mix-pre.wav. Loudness is set afterwards in build.sh (two-pass ffmpeg loudnorm to -14 LUFS, true peak <= -1.5 dBTP).
Run from the video dir: python3 tools/mix.py"""
import json, os, pathlib, subprocess, numpy as np
J = pathlib.Path.cwd(); SR = 44100
FFMPEG = os.environ.get('FFMPEG', os.path.expanduser('~/.local/bin/ffmpeg'))
def load(p, ch):
    raw = subprocess.run([FFMPEG, '-v', 'error', '-i', str(p), '-ac', str(ch), '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, ch)
lines = json.loads((J / 'vo/lines.json').read_text())
total = lines[-1]['start'] + lines[-1]['dur']; N = int(round(total * SR))
music = load(J / 'music.wav', 2)[:N]
if len(music) < N: music = np.pad(music, ((0, N - len(music)), (0, 0)))
music = music * float(os.environ.get('MUSIC_GAIN', '0.55'))
vo = np.zeros(N, np.float32); spans = []
for sc in lines:
    for c in sc['clips']:
        a = load(J / f"vo/clips/{c['id']}.mp3", 1)[:, 0]
        for f, to, extra in c.get('segments', [[0, None, 0]]):
            seg = a[int(round(f * SR)): (len(a) if to is None else int(round(to * SR)))].copy()
            r = min(len(seg) // 2, int(0.008 * SR))  # 8 ms fades at cut points, no clicks
            if r and f > 0: seg[:r] *= np.linspace(0, 1, r)
            if r and to is not None: seg[-r:] *= np.linspace(1, 0, r)
            i = int(round((c['mp3_at_global'] + extra + f) * SR)); s0 = max(0, -i); d0 = max(0, i); n = min(len(seg) - s0, N - d0)
            vo[d0:d0 + n] += seg[s0:s0 + n]
        spans.append((c['global_onset'], c['global_offset']))
t = np.arange(N) / SR; g = np.ones(N, np.float32); D = 10 ** (-9 / 20)
for on, off in spans:
    a, b = on - 0.25, off + 0.25
    g = np.minimum(g, 1 - (1 - D) * np.minimum(np.clip((t - (a - 0.25)) / 0.25, 0, 1), np.clip(((b + 0.55) - t) / 0.55, 0, 1)))
mix = music * g[:, None] + vo[:, None]
peak = np.abs(mix).max(); mix = mix / peak * 0.89 if peak > 0.89 else mix
(J / 'out').mkdir(exist_ok=True)
subprocess.run([FFMPEG, '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', str(J / 'out/mix-pre.wav')], input=mix.astype(np.float32).tobytes(), check=True)
print(f'out/mix-pre.wav {total:.2f}s, {len(spans)} clips')
