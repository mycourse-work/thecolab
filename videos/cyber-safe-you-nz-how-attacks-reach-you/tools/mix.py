#!/usr/bin/env python3
"""Mix narration over the music bed with ducking. usage: mix.py <video-build-dir>
in: out/vo-only.wav (timeline.py), music.wav ; out: out/mix-pre.wav (then loudnorm in assemble.sh)"""
import json, sys, wave, pathlib, numpy as np
J = pathlib.Path(sys.argv[1]); SR = 44100
def rd(p):
    w = wave.open(str(p)); a = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    return a.reshape(-1, w.getnchannels())
vo = rd(J / 'out/vo-only.wav')[:, 0]; mu = rd(J / 'music.wav')
N = min(len(vo), len(mu)); vo, mu = vo[:N], mu[:N]
t = np.arange(N) / SR; g = np.ones(N, np.float32); D = 10 ** (-9 / 20)
for sc in json.load(open(J / 'vo/lines.json')):
    ws = sc['words']
    if not ws: continue
    a, b = ws[0]['gs'] - 0.3, ws[-1]['ge'] + 0.3
    down = np.clip((t - (a - 0.3)) / 0.3, 0, 1); up = np.clip(((b + 0.6) - t) / 0.6, 0, 1)
    g = np.minimum(g, 1 - (1 - D) * np.minimum(down, up))
MUSIC_GAIN = 10 ** (-12 / 20)   # bed sits well under the voice
x = mu * (g * MUSIC_GAIN)[:, None] + vo[:, None]
x = np.clip(x, -1, 1)
w = wave.open(str(J / 'out/mix-pre.wav'), 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((x * 32767).astype('<i2').tobytes()); w.close(); print('mix ok', N / SR)
