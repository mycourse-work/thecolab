#!/usr/bin/env python3
"""Narration + quiet music bed -> out/mix.wav (then loudness-normalised by build.sh).
usage: python3 tools/mix.py        (needs vo/timeline.json, vo/clips/*.wav, out/music-bed.wav)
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
for sc in tl["scenes"]:
    for sg in sc["segments"]:
        a = cache.setdefault(sg["clip"], load(J / f"vo/clips/{sg['clip']}.mp3", 1)[:, 0])
        s0, s1 = int(sg["src0"] * SR), min(int(sg["src1"] * SR), len(a))
        d0 = int(round((sc["start"] + sg["dst0"]) * SR))
        seg = a[s0:s1]
        fade = min(64, len(seg) // 2)  # tiny fades so cuts in silence never click
        if fade: seg = seg.copy(); seg[:fade] *= np.linspace(0, 1, fade); seg[-fade:] *= np.linspace(1, 0, fade)
        if d0 < 0: seg, d0 = seg[-d0:], 0
        n = min(len(seg), N - d0); vo[d0:d0 + n] += seg[:n]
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
