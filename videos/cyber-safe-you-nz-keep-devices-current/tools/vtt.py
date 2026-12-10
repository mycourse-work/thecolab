#!/usr/bin/env python3
"""Build the WebVTT captions from vo/lines.json (word times from the eleven_v4 alignment).
Run from the video dir: python3 tools/vtt.py out/<name>.vtt
Captions are the narration word for word; cues <= 2 lines x 42 chars, split at punctuation where possible,
never inside a protected phrase (script.json "keep"), each cue >= 1.0 s, timed from the spoken words."""
import json, pathlib, sys

J = pathlib.Path.cwd()
S = json.loads((J / 'vo/script.json').read_text())
KEEP = S.get('keep', []) + ['New Zealand']
lines = json.loads((J / 'vo/lines.json').read_text())
MAXL = 42
MAXDUR = 7.0


def splits_keep(words, k):
    a, b = ' '.join(words[:k]), ' '.join(words[k:])
    return any(p in a + ' ' + b and p not in a and p not in b for p in KEEP)


def wrap2(words):
    t = ' '.join(words)
    if len(t) <= MAXL: return [t]
    best = None
    for k in range(1, len(words)):
        a, b = ' '.join(words[:k]), ' '.join(words[k:])
        if len(a) > MAXL or len(b) > MAXL or splits_keep(words, k): continue
        sc = abs(len(a) - len(b)) - (12 if a[-1] in ',;:.?!' else 0) + (25 if k == 1 or k == len(words) - 1 else 0)
        if best is None or sc < best[0]: best = (sc, [a, b])
    return best[1] if best else None


cues = []
for sc in lines:
    end_scene = sc['start'] + sc['dur']
    for c in sc['clips']:
        ws = c['words']; i = 0
        while i < len(ws):
            j = i + 1; fit = i + 1
            while j <= len(ws):
                if wrap2([w['word'] for w in ws[i:j]]) is not None: fit = j
                elif len(' '.join(w['word'] for w in ws[i:j])) > 2 * MAXL: break
                j += 1
            k = fit
            if fit < len(ws):
                # prefer a break after punctuation, if it leaves a reasonable cue
                # sentence ends first (polish: "...from The Colab." / "Lesson 3: ..."), then commas and colons
                for marks in ('.?!', ',;:'):
                    hit = next((b for b in range(fit, i, -1) if ws[b - 1]['word'][-1] in marks and b - i >= 3 and not splits_keep([w['word'] for w in ws], b)), None)
                    if hit: k = hit; break
                while k > i + 1 and splits_keep([w['word'] for w in ws], k): k -= 1
            # SPEC-POLISH D8: no cue longer than 7.0 s; split on a word boundary, after punctuation where possible
            if ws[k - 1]['e'] - ws[i]['s'] > MAXDUR:
                ok = [b for b in range(i + 1, k) if ws[b - 1]['e'] - ws[i]['s'] <= MAXDUR and not splits_keep([w['word'] for w in ws], b)]
                punct = [b for b in ok if ws[b - 1]['word'][-1] in ',;:.?!']
                if punct or ok: k = (punct or ok)[-1]
            chunk = ws[i:k]
            cues.append({'s': chunk[0]['s'], 'e': chunk[-1]['e'], 'w': [w['word'] for w in chunk], 'clip': c['id'], 'last': k == len(ws), 'cap': end_scene - 0.05})
            i = k
for n, q in enumerate(cues):
    nxt = cues[n + 1]['s'] if n + 1 < len(cues) else q['cap'] + 10
    e = q['e'] + (0.12 if q['last'] else 0)
    if q['e'] - q['s'] < 1.0: e = max(e, q['s'] + 1.0)
    q['e'] = round(min(e, nxt - 0.001), 3)
    if not q['last'] and nxt - q['e'] <= 0.25: q['e'] = round(nxt - 0.001, 3)
def ts(x):
    ms = int(round(x * 1000)); return f'{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d}.{ms % 1000:03d}'
out = ['WEBVTT', '']
for n, q in enumerate(cues, 1):
    ln = wrap2(q['w']); assert ln, q
    out += [str(n), f"{ts(q['s'])} --> {ts(q['e'])}", *ln, '']
pathlib.Path(sys.argv[1]).write_text('\n'.join(out))
allw = [w['word'] for sc in lines for c in sc['clips'] for w in c['words']]
assert [w for q in cues for w in q['w']] == allw
short = [q for q in cues if q['e'] - q['s'] < 1.0]
long_ = [q for q in cues if q['e'] - q['s'] > MAXDUR]
print(f"longest cue {max(q['e'] - q['s'] for q in cues):.2f} s; cues over {MAXDUR} s: {len(long_)}")
print(f"{sys.argv[1]}: {len(cues)} cues, {len(allw)} words; cues under 1.0 s: {len(short)} {[' '.join(q['w']) for q in short]}")
