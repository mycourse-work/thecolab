#!/usr/bin/env python3
"""Quiet music bed for a VO-led lesson: warm pad + soft plucked arpeggio, 84 BPM, D major I-vi-IV-V,
exact length, 1.5 s fade in, 3 s fade out. numpy only, no samples. usage: music.py <seconds> <out.wav>"""
import sys, wave, numpy as np
DUR = float(sys.argv[1]); OUT = sys.argv[2]
SR = 44100; N = int(round(DUR * SR)); t = np.arange(N) / SR
BPM = 84; BEAT = 60 / BPM; BAR = 4 * BEAT
f = lambda m: 440 * 2 ** ((m - 69) / 12)
PROG = [(50, [62, 66, 69]), (47, [59, 62, 66]), (43, [55, 59, 62]), (45, [57, 61, 64])]  # D Bm G A
L = np.zeros(N); R = np.zeros(N)
rng = np.random.default_rng(3)
nbars = int(DUR / BAR) + 2
for b in range(nbars):
    root, tones = PROG[b % 4]
    s0 = b * BAR
    i0 = int(s0 * SR); i1 = min(N, int((s0 + BAR + 1.5) * SR))
    if i0 >= N: break
    tt = t[i0:i1] - s0
    env = np.minimum(1, tt / 0.8) * np.exp(-np.maximum(0, tt - BAR) / 0.6)
    pad = sum(np.sin(2 * np.pi * f(m) * tt + k) * (0.5 if k else 0.6) for k, m in enumerate(tones))
    pad += 0.5 * np.sin(2 * np.pi * f(root) * tt)
    det = sum(np.sin(2 * np.pi * f(m) * 1.003 * tt) for m in tones) * 0.25
    L[i0:i1] += (pad + det * 0.6) * env * 0.06
    R[i0:i1] += (pad * 0.9 + det) * env * 0.06
    # soft pluck arpeggio on 8ths
    for k in range(8):
        n0 = s0 + k * BEAT / 2
        j0 = int(n0 * SR); j1 = min(N, j0 + int(1.2 * SR))
        if j0 >= N: break
        m = tones[[0, 1, 2, 1, 2, 0, 1, 2][k]] + 12
        u = t[j0:j1] - n0
        pl = (np.sin(2 * np.pi * f(m) * u) + 0.3 * np.sin(4 * np.pi * f(m) * u)) * np.exp(-u * 3.2) * np.minimum(1, u / 0.01)
        pan = 0.5 + 0.3 * np.sin(k)
        L[j0:j1] += pl * 0.035 * (1 - pan) * 2; R[j0:j1] += pl * 0.035 * pan * 2
fade = np.minimum(1, t / 1.5) * np.minimum(1, (DUR - t) / 3.0)
x = np.stack([L, R], 1) * fade[:, None]
x = x / np.max(np.abs(x)) * 0.25
w = wave.open(OUT, 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((x * 32767).astype('<i2').tobytes()); w.close()
print(f"{OUT} {DUR:.2f}s")
