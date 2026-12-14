#!/usr/bin/env python3
# REFERENCE (Farm Commons 3 min, 4 Nov 2026): upbeat 116 BPM numpy bed with per-chapter sections + card swells.
# Copy to tools/ in a job, then edit J, DUR/N and CHAPTERS for that video. Not stdlib-only (numpy).
"""Synthetic chaptered music bed at 116 BPM; chapter times follow the recorded narration. Adapted from the Explainer Kit. No external audio samples."""
import subprocess, wave, time, json, os, numpy as np

T0 = time.time()
J = os.getcwd()
OUT = f'{J}/music.wav'
rows = json.load(open("vo/lines.json"))
SR = 44100; DUR = rows[-1]["start"] + rows[-1]["dur"]; N = round(DUR*SR)
assert N == int(round(DUR * SR))
BPM = 116; BEAT = 60.0 / BPM; BAR = 4 * BEAT; S16 = BEAT / 4
CTA = DUR - 9.0
TARGET_LUFS = -22.0
rng = np.random.default_rng(7)

def f(m): return 440.0 * 2 ** ((m - 69) / 12)

# C major. (bass root midi, chord tones for arpeggio/stabs)
CH = {
    'I':  (36, [60, 64, 67]),
    'V':  (43, [59, 62, 67]),
    'vi': (45, [57, 60, 64]),
    'IV': (41, [57, 60, 65]),
}
CHAPTERS = [
    dict(start=0.0, end=rows[5]['start'], prog=['I','V','vi','IV'], lvl=1),
    dict(start=rows[5]['start'], end=rows[10]['start'], prog=['vi','IV','I','V'], lvl=2),
    dict(start=rows[10]['start'], end=rows[12]['start'], prog=['I','vi','IV','V'], lvl=3),
    dict(start=rows[12]['start'], end=DUR, prog=['IV','I','V','vi'], lvl=4),
]
FILL = 2 * BEAT   # fill length before each chapter boundary

L = np.zeros(N, np.float64); R = np.zeros(N, np.float64); VERB = np.zeros(N, np.float64)

def add(t, x, gl, gr, send=0.0):
    i = int(round(t * SR))
    if i >= N or i < 0: return
    x = x[:N - i]
    L[i:i + len(x)] += x * gl; R[i:i + len(x)] += x * gr
    if send: VERB[i:i + len(x)] += x * send

def env(n, a, d):  # attack a s, exponential decay time-constant d s
    t = np.arange(n) / SR
    return np.minimum(t / a, 1.0) * np.exp(-t / d)

def hp(x, k=0.85):  # crude one-pole high-pass (for noise)
    y = np.empty_like(x)
    out = x - np.concatenate(([0.0], x[:-1]))   # differentiate, then leaky-integrate
    y[0] = out[0]
    for i in range(1, len(x)): y[i] = k * y[i - 1] + out[i]
    return y

# ---------- one-shot instruments (cached) ----------
CACHE = {}
def marimba(m, vel=1.0):
    key = ('mar', m)
    if key not in CACHE:
        n = int(0.9 * SR); t = np.arange(n) / SR; fr = f(m)
        x = (np.sin(2 * np.pi * fr * t) * np.exp(-t / 0.32)
             + 0.30 * np.sin(2 * np.pi * fr * 3.93 * t) * np.exp(-t / 0.05)
             + 0.10 * np.sin(2 * np.pi * fr * 9.2 * t) * np.exp(-t / 0.015))
        x *= np.minimum(t / 0.002, 1)
        CACHE[key] = x
    return CACHE[key] * vel

def bass(m, length):
    n = int(min(length, 0.6) * SR); t = np.arange(n) / SR; fr = f(m)
    # plucky: saw-ish partials with a closing "filter" (higher partials decay faster)
    x = np.zeros(n)
    for k in range(1, 7):
        x += np.sin(2 * np.pi * fr * k * t) / k * np.exp(-t * (3 + 9 * (k - 1)))
    x *= np.minimum(t / 0.004, 1) * np.clip((length - t) / 0.02, 0, 1)
    return x

def kick():
    if 'kick' not in CACHE:
        n = int(0.35 * SR); t = np.arange(n) / SR
        fr = 48 + 90 * np.exp(-t / 0.035)
        ph = 2 * np.pi * np.cumsum(fr) / SR
        x = np.sin(ph) * np.exp(-t / 0.13) + 0.15 * rng.standard_normal(n) * np.exp(-t / 0.004)
        CACHE['kick'] = x
    return CACHE['kick']

def clap():
    if 'clap' not in CACHE:
        n = int(0.25 * SR); t = np.arange(n) / SR
        nz = hp(rng.standard_normal(n), 0.6)
        e = np.zeros(n)
        for d in (0.0, 0.011, 0.022):  # three quick hits = clap
            e += np.where(t >= d, np.exp(-(t - d) / (0.012 if d < 0.02 else 0.09)), 0)
        CACHE['clap'] = nz * e * 0.5
    return CACHE['clap']

def hat(open_=False):
    key = ('hat', open_)
    if key not in CACHE:
        n = int((0.18 if open_ else 0.06) * SR); t = np.arange(n) / SR
        nz = hp(hp(rng.standard_normal(n), 0.3), 0.3)
        CACHE[key] = nz * np.exp(-t / (0.05 if open_ else 0.012)) * 0.35
    return CACHE[key]

def crash():
    if 'crash' not in CACHE:
        n = int(2.2 * SR); t = np.arange(n) / SR
        nz = hp(hp(rng.standard_normal(n), 0.5), 0.5)
        CACHE['crash'] = nz * np.minimum(t / 0.005, 1) * np.exp(-t / 0.7) * 0.25
    return CACHE['crash']

def stab(tones):
    n = int(0.28 * SR); t = np.arange(n) / SR; x = np.zeros(n)
    for m in tones:
        fr = f(m + 12)
        for k, a in ((1, 1.0), (2, 0.35), (3, 0.18), (4, 0.08)):
            x += a * np.sin(2 * np.pi * fr * k * t + k)
    return x * np.minimum(t / 0.003, 1) * np.exp(-t / 0.08) / len(tones)

def riser(length):
    n = int(length * SR); t = np.arange(n) / SR
    nz = hp(rng.standard_normal(n), 0.2)
    return nz * (t / length) ** 2 * 0.18

# ---------- arrangement ----------
ARP8 = [0, 1, 2, 3, 2, 1, 2, 3]
ARP16 = [0, 2, 1, 3, 2, 4, 3, 1, 0, 2, 1, 3, 2, 4, 3, 5]

def arp_notes(tones, octave_up=0):
    t3 = sorted(tones); base = [m + 12 + octave_up for m in t3]
    return base + [base[0] + 12, base[1] + 12, base[2] + 12]   # 6 notes across ~2 octaves

for ci, ch in enumerate(CHAPTERS):
    s, e, lvl = ch['start'], ch['end'], ch['lvl']
    last = ci == len(CHAPTERS) - 1
    groove_end = CTA if last else e - FILL       # drums stop here (fill / CTA takes over)
    nbars = int(np.ceil((e - s) / BAR))
    for b in range(nbars):
        t_bar = s + b * BAR
        if t_bar >= e: break
        cname = ch['prog'][b % 4]; root, tones = CH[cname]
        hi = (lvl >= 4 and (b % 8) >= 4)
        notes = arp_notes(tones, 12 if hi else 0)
        # --- marimba arpeggio
        if lvl >= 3:
            for k in range(16):
                t = t_bar + k * S16
                if t >= (CTA if last else e): break
                vel = (0.55 if k % 4 == 0 else 0.38 if k % 2 == 0 else 0.28)
                pan = 0.35 if k % 2 else -0.35
                add(t, marimba(notes[ARP16[k] % 6], vel), 1 - pan / 2, 1 + pan / 2, 0.25)
        else:
            for k in range(8):
                t = t_bar + k * BEAT / 2
                if t >= (CTA if last else e): break
                vel = 0.55 if k % 2 == 0 else 0.4
                pan = 0.3 if k % 2 else -0.3
                add(t, marimba(notes[ARP8[k]], vel), 1 - pan / 2, 1 + pan / 2, 0.25)
        # --- bass
        steps = 4 if lvl == 1 else 8
        for k in range(steps):
            t = t_bar + k * BAR / steps
            if t >= (CTA if last else e): break
            m = root + (12 if (steps == 8 and k % 2 == 1 and lvl >= 3) else 0)
            add(t, bass(m, BAR / steps * 0.85) * (0.75 if k % 2 == 0 else 0.6), 1, 1)
        # --- offbeat chord stabs
        if lvl >= 4:
            for k in range(4):
                t = t_bar + k * BEAT + BEAT / 2
                if t >= groove_end: break
                add(t, stab(tones) * 0.22, 0.8, 1.0, 0.35)
                add(t + 0.012, stab(tones) * 0.22, 1.0, 0.0)   # tiny Haas widen on the left
        # --- drums
        for k in range(4):
            t = t_bar + k * BEAT
            if t >= groove_end: break
            if lvl >= 2 or k in (0, 2):
                add(t, kick() * (0.85 if lvl >= 2 else 0.7), 1, 1)
            if lvl >= 2 and k in (1, 3):
                add(t, clap() * 0.55, 0.95, 1.0, 0.3)
        for k in range(16 if lvl >= 3 else 8):
            step = BAR / (16 if lvl >= 3 else 8)
            t = t_bar + k * step
            if t >= groove_end: break
            off = (k % 2 == 1) if lvl < 3 else (k % 4 == 2)
            v = (0.55 if off else 0.3)
            if lvl >= 5 and k % 4 == 2:
                add(t, hat(True) * 0.45, 0.6, 1.0)
            else:
                add(t, hat() * v, 0.55, 1.0)
    # --- fill + riser into the next chapter, crash on the card downbeat
    if not last:
        nxt = e
        add(nxt - FILL, riser(FILL), 0.9, 1.0, 0.2)
        n16 = int(round(FILL / S16))
        for k in range(n16):
            t = nxt - FILL + k * S16
            add(t, clap() * (0.18 + 0.4 * k / n16), 0.9, 1.0, 0.2)
        add(nxt - FILL, kick() * 0.7, 1, 1)
    if ci > 0:
        add(s, crash(), 0.85, 1.0, 0.4)

# ---------- ending under the CTA ----------
# Last chapter: drums out at CTA; a gentle arpeggio of the I chord for 2 bars, then a held
# C chord (marimba roll) ringing out to silence at 181.5 s.
root, tones = CH['I']; notes = arp_notes(tones)
for k in range(16):
    t = CTA + k * BEAT / 2
    add(t, marimba(notes[ARP8[k % 8]], 0.42 - 0.012 * k), 0.95, 1.0, 0.35)
add(CTA, bass(root, BAR * 0.9) * 0.6, 1, 1)
add(CTA + BAR, bass(root, BAR * 0.9) * 0.5, 1, 1)
t_end = CTA + 2 * BAR
for k, m in enumerate([60, 64, 67, 72, 76, 79, 84]):
    add(t_end + k * 0.035, marimba(m, 0.45), 1 - (k - 3) * 0.08, 1 + (k - 3) * 0.08, 0.6)
add(t_end, bass(root, 0.6) * 0.6, 1, 1)
add(t_end, crash() * 0.6, 0.9, 1.0, 0.5)

# ---------- reverb (FFT convolution with a decaying stereo noise IR) ----------
nir = int(1.4 * SR); tir = np.arange(nir) / SR
irs = [rng.standard_normal(nir) * np.exp(-tir / 0.32) * np.minimum(tir / 0.01, 1) for _ in range(2)]
irs = [hp(ir, 0.7) for ir in irs]   # keep the reverb out of the low end
nfft = 1 << int(np.ceil(np.log2(N + nir)))
V = np.fft.rfft(VERB, nfft)
for out, ir in ((L, irs[0]), (R, irs[1])):
    w = np.fft.irfft(V * np.fft.rfft(ir / np.sqrt((ir ** 2).sum()), nfft), nfft)[:N]
    out += 0.35 * w
del V

# ---------- master: gentle fade-in, fade-out to silence at the end ----------
t = np.arange(N) / SR
g = np.minimum(t / 0.05, 1) * np.clip((DUR - t) / 3.0, 0, 1) ** 1.5
L *= g; R *= g
x = np.stack([L, R], 1)
# soft saturation keeps peaks round, then normalise to TARGET_LUFS
x = np.tanh(x / np.abs(x).max() * 1.2) / np.tanh(1.2)

def lufs(arr):
    pcm = (np.clip(arr, -1, 1) * 32767).astype('<i2').tobytes()
    r = subprocess.run(['ffmpeg', '-nostats', '-f', 's16le', '-ar', str(SR), '-ac', '2', '-i', '-',
                        '-af', 'ebur128=peak=true', '-f', 'null', '-'], input=pcm, capture_output=True)
    txt = r.stderr.decode()
    tail = txt[txt.rfind('Summary'):]
    i = float(tail.split('I:')[1].split('LUFS')[0])
    pk = float(tail.split('Peak:')[1].split('dBFS')[0])
    return i, pk

i0, _ = lufs(x * 0.5)
x *= 0.5 * 10 ** ((TARGET_LUFS - i0) / 20)
i1, pk = lufs(x)
assert np.abs(x).max() < 0.98, 'clip'
with wave.open(OUT, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((x * 32767).astype('<i2').tobytes())
print(f'wrote {OUT}: {N} frames {N/SR:.3f} s, {i1:.1f} LUFS, true peak {pk:.1f} dBFS, '
      f'sample peak {20*np.log10(np.abs(x).max()):.1f} dB, {time.time()-T0:.0f} s')
