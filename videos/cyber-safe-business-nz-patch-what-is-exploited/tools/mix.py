#!/usr/bin/env python3
"""Narration + quiet music bed -> out/mix.wav (then loudness-normalised by build.sh).
usage: python3 tools/mix.py        (needs vo/timeline.json, vo/clips/*.mp3, out/music-bed.wav)
Music sits about 20 dB under the voice and ducks a further 8 dB while the voice plays."""
import json, pathlib, subprocess, wave, numpy as np
J = pathlib.Path(__file__).resolve().parent.parent
SR = 44100
def load(p, ch):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(p), "-ac", str(ch), "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, ch)
tl = json.load(open(J / "vo/timeline.json"))
N = int(round(tl["total"] * SR))
vo = np.zeros(N, np.float32)
cache = {}
# Clip joins (DECISIONS-R4 N; frame-QA r3 N2): the timeline splits a clip at its punctuation (midpoint between the
# aligned word times) to insert a pause. The alignment can be 15-45 ms late, so a split could cut into the next
# word's onset and click. Each internal split is moved to the quietest 10 ms in [cut - 100 ms, cut + 20 ms] (the
# segment's placement offset is kept, so only the silence before the pause moves), and every segment edge gets a
# 12 ms fade (a raised-cosine ramp), so no join clicks.
FADE = int(0.012 * SR)
WIN, HOP = int(0.010 * SR), int(0.0025 * SR)
def quiet_point(a, c):
    lo, hi = max(0, int((c - 0.100) * SR)), min(len(a) - WIN, int((c + 0.020) * SR))
    best, bi = None, int(c * SR)
    for i in range(lo, hi, HOP):
        e = float(np.sqrt(np.mean(a[i:i + WIN] ** 2)))
        if best is None or e < best - 1e-7: best, bi = e, i + WIN // 2
    return bi / SR, 20 * np.log10(best + 1e-9)
def rms_db(a, i0, i1):
    i0, i1 = max(0, i0), min(len(a), i1)
    return 20 * np.log10(float(np.sqrt(np.mean(a[i0:i1] ** 2))) + 1e-9) if i1 > i0 else -200
ramp = (0.5 - 0.5 * np.cos(np.linspace(0, np.pi, FADE))).astype(np.float32)
joins = []
for sc in tl["scenes"]:
    segs = [dict(sg) for sg in sc["segments"]]
    for k in range(len(segs) - 1):
        s0, s1 = segs[k], segs[k + 1]
        if s0["clip"] != s1["clip"] or abs(s0["src1"] - s1["src0"]) > 1e-6: continue
        a = cache.setdefault(s0["clip"], load(J / f"vo/clips/{s0['clip']}.mp3", 1)[:, 0])
        c = s0["src1"]; c2, q = quiet_point(a, c)
        joins.append((sc["id"], s0["clip"], round(sc["start"] + s0["dst0"] + (c - s0["src0"]), 2), round(c2 - c, 3),
                      round(rms_db(a, int(c * SR) - WIN, int(c * SR)), 1), round(rms_db(a, int(c2 * SR) - WIN, int(c2 * SR)), 1)))
        s0["src1"] = c2; s1["dst0"] += c2 - s1["src0"]; s1["src0"] = c2
    for sg in segs:
        a = cache.setdefault(sg["clip"], load(J / f"vo/clips/{sg['clip']}.mp3", 1)[:, 0])
        s0, s1 = int(sg["src0"] * SR), min(int(sg["src1"] * SR), len(a))
        d0 = int(round((sc["start"] + sg["dst0"]) * SR))
        seg = a[s0:s1].copy()
        f = min(FADE, len(seg) // 2)
        if f: seg[:f] *= ramp[:f] if f == FADE else np.linspace(0, 1, f); seg[-f:] *= (ramp[:f] if f == FADE else np.linspace(0, 1, f))[::-1]
        if d0 < 0: seg, d0 = seg[-d0:], 0
        n = min(len(seg), N - d0); vo[d0:d0 + n] += seg[:n]
with open(J / "out/joins.log", "w") as fh:
    fh.write("scene clip t(mix) moved_s rms_before_dB(10ms before old cut) rms_after_dB(10ms before new cut)\n")
    for j in joins: fh.write(" ".join(map(str, j)) + "\n")
music = load(J / "out/music-bed.wav", 2)[:N]
music = np.pad(music, ((0, N - len(music)), (0, 0)))
t = np.arange(N) / SR
g = np.ones(N, np.float32)
duck = 10 ** (-8 / 20)
for sc in tl["scenes"]:
    for c in sc["clips"]:
        a, b = sc["start"] + c["on"] - 0.3, sc["start"] + c["off"] + 0.3
        down = np.clip((t - (a - 0.3)) / 0.3, 0, 1); up = np.clip(((b + 0.6) - t) / 0.6, 0, 1)
        g = np.minimum(g, 1 - (1 - duck) * np.minimum(down, up))
bed = music * g[:, None] * 10 ** (-12 / 20)   # music.py peaks at 1/4 scale; this puts it ~20 dB under speech
mix = np.clip(bed + vo[:, None], -1, 1)
w = wave.open(str(J / "out/mix.wav"), "wb"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((mix * 32767).astype("<i2").tobytes()); w.close()
print("out/mix.wav", round(N / SR, 2), "s, peak", round(float(20 * np.log10(np.abs(mix).max() + 1e-9)), 1), "dBFS")
