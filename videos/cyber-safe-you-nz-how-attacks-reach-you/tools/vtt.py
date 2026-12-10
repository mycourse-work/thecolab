#!/usr/bin/env python3
"""WebVTT captions from the narration word timings (vo/lines.json, built from the eleven_v4 alignment).
usage: vtt.py <video-build-dir> <out.vtt>
Cues break at pauses (> 0.45 s), sentence ends and the 2 x 42 character limit; cue times come from word timings."""
import json, sys, pathlib
J = pathlib.Path(sys.argv[1]); OUT = pathlib.Path(sys.argv[2])
MAXL = 42
PROTECT = ['New Zealand', 'New Zealanders', 'The Colab', 'Own Your Online', 'National Cyber Security Centre', 'two-factor authentication',
           'password manager', 'Inland Revenue', 'data breaches', 'phone provider', 'tech company', 'check-back rule', '$5.9 million', 'scams and fraud']
words = [w for sc in json.load(open(J / 'vo/lines.json')) for w in sc['words']]
def fits(ws):
    return len(wrap([w['w'] for w in ws])) <= 2
def broken(l1, l2):
    j = l1 + ' ' + l2
    return any(p in j and p not in l1 and p not in l2 for p in PROTECT)
def wrap(tokens):
    s = ' '.join(tokens)
    if len(s) <= MAXL: return [s]
    best, bs = None, 1e9
    for k in range(1, len(tokens)):
        a, b = ' '.join(tokens[:k]), ' '.join(tokens[k:])
        if len(a) > MAXL or len(b) > MAXL or broken(a, b): continue
        sc = abs(len(a) - len(b)) - (10 if a[-1] in ',.:;?' else 0) + (25 if k == 1 or len(tokens) - k == 1 else 0)
        if sc < bs: bs, best = sc, [a, b]
    return best or [s, '', '']
chunks, cur = [], []
for i, w in enumerate(words):
    if cur:
        gap = w['gs'] - cur[-1]['ge']
        endp = cur[-1]['w'][-1] in '.?!:'
        if gap > 0.45 or (endp and len(cur) >= 3) or not fits(cur + [w]):
            # don't leave a 1-word orphan when the split is only for length
            chunks.append(cur); cur = []
    cur.append(w)
if cur: chunks.append(cur)
cues = []
for i, ch in enumerate(chunks):
    s = ch[0]['gs']; e = ch[-1]['ge'] + 0.15
    nxt = chunks[i + 1][0]['gs'] if i + 1 < len(chunks) else e + 5
    e = min(max(e, s + 1.0), nxt - 0.02)
    cues.append((s, e, wrap([w['w'] for w in ch])))
def ts(x):
    ms = int(round(x * 1000)); return f"{ms//3600000:02d}:{ms//60000%60:02d}:{ms//1000%60:02d}.{ms%1000:03d}"
out = ['WEBVTT', '']
for k, (s, e, lines) in enumerate(cues, 1):
    assert len(lines) <= 2 and all(len(l) <= MAXL for l in lines), lines
    out += [str(k), f"{ts(s)} --> {ts(e)}", *lines, '']
OUT.write_text('\n'.join(out))
emitted = ' '.join(' '.join(l) for _, _, l in cues).split()
assert emitted == [w['w'] for w in words], 'caption words differ from narration'
short = [round(e - s, 2) for s, e, _ in cues if e - s < 1.0]
print(f"{OUT.name}: {len(cues)} cues, {len(words)} words exact, min dur {min(e - s for s, e, _ in cues):.2f}s, short<1s: {short}")
