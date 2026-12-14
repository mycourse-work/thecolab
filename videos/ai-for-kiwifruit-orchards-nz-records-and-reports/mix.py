#!/usr/bin/env python3
"""Mix a lesson's voice beats over code-made music (music.py), ducking music under speech.

Levels follow Module 1 & motion-design skill:
- Voice normalised to -17 LUFS
- Music bed at -22 LUFS trimmed -8 dB (-30 LUFS base), ducked an extra -10 dB (-40 LUFS, ~23 dB below voice) during speech (0.3s down, 0.6s up)
- Final two-pass linear EBU R128 loudnorm to -14 LUFS, true peak <= -1.5 dBTP, alimiter at 0.75 (-2.5 dBFS)
"""
import json, os, subprocess, sys, numpy as np

CONTINUOUS = '--continuous' in sys.argv
ARGV = [a for a in sys.argv[1:] if a != '--continuous']
tl_path, vo_dir, out = ARGV[0:3]
TL = json.load(open(tl_path))
SR = 44100
MUSIC_TRIM_DB = -8.0
N = int(round(TL['total'] * SR))
here = os.path.dirname(os.path.abspath(__file__))
tmp = os.path.dirname(os.path.abspath(out))


def decode(path, ch=1, audio_filter=None):
    raw = subprocess.run(
        ['ffmpeg', '-loglevel', 'error', '-i', path, '-ac', str(ch), '-ar', str(SR)] + (['-af', audio_filter] if audio_filter else []) + ['-f', 'f32le', '-'],
        capture_output=True, check=True
    ).stdout
    a = np.frombuffer(raw, np.float32).astype(np.float64)
    return a.reshape(-1, ch) if ch > 1 else a


def lufs(x):
    pcm = (np.clip(x, -1, 1) * 32767).astype('<i2').tobytes()
    ch = 2 if x.ndim == 2 else 1
    r = subprocess.run(
        ['ffmpeg', '-nostats', '-f', 's16le', '-ar', str(SR), '-ac', str(ch), '-i', '-', '-af', 'ebur128', '-f', 'null', '-'],
        input=pcm, capture_output=True
    )
    t = r.stderr.decode()
    return float(t[t.rfind('Summary'):].split('I:')[1].split('LUFS')[0])


vo = np.zeros(N)
speak = np.zeros(N, bool)
for i, b in enumerate(TL['beats']):
    a = decode(os.path.join(vo_dir, f'{i:02d}.mp3'))
    s = int(round(b['voAt'] * SR))
    a = a[:max(0, N - s)]
    vo[s:s + len(a)] += a
    for w in b['words']:
        speak[int(w['s'] * SR):int(w['e'] * SR)] = True

vo *= 10 ** ((-17.0 - lufs(vo)) / 20)

starts = [b['start'] for b in TL['beats']]
mpath = os.path.join(tmp, 'music.wav')
# Musical variations follow the actual chapter cards, not arbitrary quarters.
chap = [starts[i] for i in (8, 13, 17)]
subprocess.run(['python3', os.path.join(here, 'music.py'), mpath, f"{TL['total']:.3f}"] + [f'{c:.3f}' for c in chap], check=True)
# Cut competing upper-mid frequencies in the music, leaving the voice untouched.
mus = decode(mpath, 2, 'equalizer=f=2400:t=o:w=1.4:g=-3')[:N] * 10 ** (MUSIC_TRIM_DB / 20)
if len(mus) < N:
    mus = np.vstack([mus, np.zeros((N - len(mus), 2))])

# Bridge short speech gaps so ducking breathes smoothly without pumping at scene cuts
duck = speak.copy()
gap = int(1.20 * SR)
idx = np.flatnonzero(np.diff(duck.astype(np.int8)) == -1)
for e in idx:
    nxt = np.argmax(duck[e + 1:e + 1 + gap]) if e + 1 < N else 0
    if duck[e + 1:e + 1 + gap].any():
        duck[e:e + 1 + nxt + 1] = True

lo = 10 ** (-10.0 / 20)
target = np.where(duck, lo, 1.0)
CR = 200
tc = target[::SR // CR]
gc = np.empty(len(tc))
down, up = (1.0 - lo) / (0.3 * CR), (1.0 - lo) / (0.6 * CR)
cur = 1.0
for k, tg in enumerate(tc):
    cur = max(tg, cur - down) if cur > tg else min(tg, cur + up)
    gc[k] = cur
g = np.interp(np.arange(N), np.arange(len(tc)) * (SR // CR), gc)

mix = mus * g[:, None] + vo[:, None]
pre = os.path.join(tmp, 'mix-pre.wav')
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', pre],
               input=mix.astype('<f4').tobytes(), check=True)

r = subprocess.run(
    ['ffmpeg', '-nostats', '-i', pre, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'],
    capture_output=True, text=True
)
m, _ = json.JSONDecoder().raw_decode(r.stderr[r.stderr.rindex('{'):])
af = (
    f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}"
    f":measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true,alimiter=limit=0.75:level=false"
)
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', pre, '-af', af, '-ar', str(SR), out], check=True)
os.remove(pre)
print(f"mix {out}: {TL['total']:.2f}s, chapters {[round(c, 1) for c in chap]}, in {m['input_i']} LUFS -> -14 LUFS")
