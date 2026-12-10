#!/usr/bin/env python3
"""Lay the narration pieces from build/timeline.json over build/music.wav, duck the music 9 dB under
speech, and write build/mix-pre.wav (loudness is set afterwards by build.sh with ffmpeg loudnorm).
Run from this video's folder: python3 tools/mix.py   (needs numpy and ffmpeg)"""
import json, pathlib, subprocess, wave
import numpy as np

HERE = pathlib.Path(__file__).resolve().parent.parent
SR = 48000


def load(path, ch):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-ac", str(ch), "-ar", str(SR), "-f", "f32le", "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, ch)


def main():
    tl = json.loads((HERE / "build/timeline.json").read_text())
    total = tl["summary"]["total"]; N = int(round(total * SR))
    music = load(HERE / "build/music.wav", 2)
    if len(music) < N: music = np.pad(music, ((0, N - len(music)), (0, 0)))
    music = music[:N]
    vo = np.zeros(N, np.float32); spans = []
    cache = {}
    for sg in tl["segments"]:
        a = cache.setdefault(sg["clip"], load(HERE / "vo/clips" / f"{sg['clip']}.mp3", 1)[:, 0])
        i0, i1 = int(sg["src_in"] * SR), min(len(a), int(sg["src_out"] * SR))
        piece = a[i0:i1].copy(); f = min(len(piece) // 2, int(0.015 * SR))
        if f > 0:
            piece[:f] *= np.linspace(0, 1, f); piece[-f:] *= np.linspace(1, 0, f)
        o = int(round(sg["at"] * SR)); piece = piece[: max(0, N - o)]
        vo[o:o + len(piece)] += piece
        spans.append((sg["at"], sg["at"] + len(piece) / SR))
    DUCK = 10 ** (-9 / 20); t = np.arange(N) / SR; g = np.ones(N, np.float32)
    for on, off in spans:
        a, b = on - 0.3, off + 0.3
        down = np.clip((t - (a - 0.3)) / 0.3, 0, 1); up = np.clip(((b + 0.6) - t) / 0.6, 0, 1)
        g = np.minimum(g, 1 - (1 - DUCK) * np.minimum(down, up))
    mix = np.clip(music * g[:, None] + vo[:, None], -1, 1)
    w = wave.open(str(HERE / "build/mix-pre.wav"), "wb"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((mix * 32767).astype("<i2").tobytes()); w.close()
    w = wave.open(str(HERE / "build/vo-only.wav"), "wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(vo, -1, 1) * 32767).astype("<i2").tobytes()); w.close()
    print("mix", round(total, 3), "s, peak dB", round(20 * np.log10(np.abs(mix).max() + 1e-9), 2))


if __name__ == "__main__":
    main()
