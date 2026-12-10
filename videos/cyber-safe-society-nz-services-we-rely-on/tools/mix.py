#!/usr/bin/env python3
"""Lay each narration clip at its timeline position over music.wav, duck the music 9 dB under speech,
then master with 2-pass loudnorm to -14 LUFS / -2.5 dBTP (AAC adds ~0.5 dB). Writes build/audio.wav. Run from the video folder."""
import json, pathlib, subprocess, wave, numpy as np, re
SR = 48000; root = pathlib.Path.cwd(); (root / "build").mkdir(exist_ok=True)
L = json.loads((root / "vo/lines.json").read_text()); total = L["total"]; N = int(round(total * SR))
def load(p, ch):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(p), "-ac", str(ch), "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, ch)
music = load(root / "music.wav", 2)[:N]
if len(music) < N: music = np.vstack([music, np.zeros((N - len(music), 2), np.float32)])
rms = float(np.sqrt(np.mean(music ** 2)) + 1e-9); music = music * (10 ** (-31 / 20) / rms)  # quiet bed: -31 dBFS RMS before ducking
vo = np.zeros(N, np.float32); spans = []
for sid, sc in L["scenes"].items():
    for c in sc["clips"]:
        a = load(root / f"vo/clips/{c['id']}.mp3", 1)[:, 0]
        i = int(round((sc["start"] + c["mp3_at"]) * SR))
        if i < 0: a = a[-i:]; i = 0
        a = a[: max(0, N - i)]; vo[i:i + len(a)] += a
        spans.append((sc["start"] + c["on"], sc["start"] + c["off"]))
t = np.arange(N) / SR; g = np.ones(N, np.float32); DUCK = 10 ** (-9 / 20)
for on, off in spans:
    down = np.clip((t - (on - 0.6)) / 0.3, 0, 1); up = np.clip(((off + 0.9) - t) / 0.6, 0, 1)
    g = np.minimum(g, 1 - (1 - DUCK) * np.minimum(down, up))
mix = np.clip(music * g[:, None] + vo[:, None], -1, 1)
pre = root / "build/mix-pre.wav"
w = wave.open(str(pre), "wb"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype("<i2").tobytes()); w.close()
r = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(pre), "-af", "loudnorm=I=-14:TP=-2.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
m = json.loads(r[r.rindex("{", 0, r.index('"input_i"')):r.index("}", r.index('"input_i"')) + 1])
af = f"loudnorm=I=-14:TP=-2.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(pre), "-af", af, "-ar", str(SR), str(root / "build/audio.wav")], check=True)
print("mixed", round(total, 2), "s; input", m["input_i"], "LUFS")
