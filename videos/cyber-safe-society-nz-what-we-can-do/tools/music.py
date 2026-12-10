#!/usr/bin/env python3
"""Calm background music: D major, I-V-vi-IV, 80 BPM, stdlib only.
Usage: python3 tools/music.py <seconds> [out.wav]   (exact length, 44.1 kHz stereo, peak 1/4 scale)"""
import math, wave, random, sys
from array import array

SR = 44100
DUR = float(sys.argv[1]) if len(sys.argv) > 1 else 40.0
N = round(DUR * 44100)
OUT = sys.argv[2] if len(sys.argv) > 2 else "music.wav"
BPM = 100
BEAT = 60.0 / BPM
BAR = 4 * BEAT
CHORD_LEN = 2 * BAR  # 6 s
random.seed(7)

def f(m): return 440.0 * 2 ** ((m - 69) / 12)

# D major: D A Bm G
CHORDS = [
    (50, [62, 66, 69, 74]),   # D: D F# A D
    (45, [61, 64, 69, 73]),   # A: C# E A C#
    (47, [62, 66, 71, 74]),   # Bm: D F# B D
    (43, [62, 67, 71, 74]),   # G: D G B D
]
SCALE = [62, 66, 69, 74]
TWO_PI = 2 * math.pi
L = [0.0] * N
R = [0.0] * N

def tri(ph):
    x = ph - math.floor(ph)
    return 4 * abs(x - 0.5) - 1


# Pads
ncol = int(math.ceil(DUR / CHORD_LEN))
for c in range(ncol):
    root, tones = CHORDS[c % 4]
    t0 = c * CHORD_LEN
    att, rel = 1.5, 1.8
    seg_len = CHORD_LEN + rel  # overlap with next
    i0 = int(t0 * SR)
    n = int(seg_len * SR)
    voices = []
    for m in tones:
        base = f(m)
        voices.append((base * 0.9965, base * 1.0035))  # L, R detuned
    for k in range(n):
        i = i0 + k
        if i >= N: break
        t = k / SR
        if t < att: env = 0.5 - 0.5 * math.cos(math.pi * t / att)
        elif t > CHORD_LEN: env = 0.5 + 0.5 * math.cos(math.pi * (t - CHORD_LEN) / rel)
        else: env = 1.0
        sl = sr = 0.0
        for fl, fr in voices:
            sl += math.sin(TWO_PI * fl * t) + 0.25 * math.sin(TWO_PI * 2 * fl * t)
            sr += math.sin(TWO_PI * fr * t) + 0.25 * math.sin(TWO_PI * 2 * fr * t)
        L[i] += 0.07 * env * sl
        R[i] += 0.07 * env * sr
    # Bass: sine on root, one note per bar
    for b in range(2):
        bs = t0 + b * BAR
        bl = BAR + 0.3
        bi = int(bs * SR)
        bn = int(bl * SR)
        fb = f(root)
        for k in range(bn):
            i = bi + k
            if i >= N: break
            t = k / SR
            env = min(1.0, t / 0.08) * (math.exp(-0.25 * t)) * (1.0 if t < BAR else max(0.0, 1 - (t - BAR) / 0.3))
            s = math.sin(TWO_PI * fb * t) + 0.2 * math.sin(TWO_PI * 2 * fb * t)
            L[i] += 0.16 * env * s
            R[i] += 0.16 * env * s

# Pulse: soft plucked triangle on each beat, arpeggiating chord tones, gently panned
nb = int(DUR / BEAT) + 1
for b in range(nb):
    t0 = b * BEAT
    chord = CHORDS[int(t0 // CHORD_LEN) % 4][1]
    pattern = [0, 2, 1, 3]  # note index per beat in bar
    m = chord[pattern[b % 4]] + 12
    fr_ = f(m)
    pan = 0.35 + 0.3 * ((b % 4) / 3.0)
    i0 = int(t0 * SR)
    n = int(0.6 * SR)
    amp = 0.05 if b % 4 else 0.07
    for k in range(n):
        i = i0 + k
        if i >= N: break
        t = k / SR
        env = min(1.0, t / 0.004) * math.exp(-9.0 * t)
        s = amp * env * (0.7 * math.sin(TWO_PI * fr_ * t) + 0.3 * tri(fr_ * t))
        L[i] += s * (1 - pan) * 1.4
        R[i] += s * pan * 1.4

# Fades
fi, fo = int(1.0 * SR), int(2.0 * SR)
for i in range(fi):
    g = math.sin(0.5 * math.pi * i / fi) ** 2
    L[i] *= g; R[i] *= g
for k in range(fo):
    i = N - fo + k
    g = math.cos(0.5 * math.pi * k / fo) ** 2
    L[i] *= g; R[i] *= g
L[N - 1] = R[N - 1] = 0.0

peak = max(max(map(abs, L)), max(map(abs, R)))
scale = 8192.0 / peak
out = array('h', [0]) * (2 * N)
out[0::2] = array('h', [int(round(x * scale)) for x in L])
out[1::2] = array('h', [int(round(x * scale)) for x in R])

with wave.open(OUT, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes(out.tobytes())
