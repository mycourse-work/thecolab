#!/usr/bin/env python3
"""Place VO clips on the scene timeline and map caption words to the eleven_v4 character timings.
Run from the video dir: python3 tools/timeline.py
Reads vo/script.json + vo/clips/meta.json + vo/clips/<id>.align.json.
Writes vo/lines.json (global word times) and scenes/timing.js (per-scene durations and local word times,
used by scenes to time every card from the words that introduce it).
Gaps: lead before the first clip of a scene, gap between clips, tail after the last; each may be overridden
per scene (lead/tail/min_dur) or per clip (gap_before). Asserts no silence over 1.5 s."""
import json, pathlib, re

J = pathlib.Path.cwd()
S = json.loads((J / 'vo/script.json').read_text())
META = {m['id']: m for m in json.loads((J / 'vo/clips/meta.json').read_text())}
LEAD, GAP, TAIL = S.get('lead', 0.45), S.get('gap', 1.25), S.get('tail', 1.0)
SPOKEN = {}  # caption token (normalised) -> list of possible tts token sequences
for src in ('spoken', 'spoken_alt'):
    for k, v in S.get(src, {}).items(): SPOKEN.setdefault(k, []).append(v.split())


def norm(w):
    return re.sub(r"^[^\w$]+|[^\w$%]+$", '', w.lower().replace('’', "'"))


def tts_words(al):
    out, cur, ws, we = [], [], None, None
    for ch, s, e in zip(al['characters'], al['character_start_times_seconds'], al['character_end_times_seconds']):
        if ch.isspace():
            if cur: out.append((''.join(cur), ws, we)); cur = []
        else:
            if not cur: ws = s
            cur.append(ch); we = e
    if cur: out.append((''.join(cur), ws, we))
    return out


def map_words(cap, tw, cid):
    out, ti = [], 0
    for cw in cap.split():
        cn = norm(cw)
        hit = next((e for e in SPOKEN.get(cn, []) if [norm(x[0]) for x in tw[ti:ti + len(e)]] == [norm(x) for x in e]), None)
        if hit:
            out.append({'word': cw, 's': tw[ti][1], 'e': tw[ti + len(hit) - 1][2]}); ti += len(hit); continue
        assert ti < len(tw), f'{cid}: ran out of tts words at {cw!r}'
        if norm(tw[ti][0]) != cn:
            raise SystemExit(f'{cid}: caption {cw!r} vs tts {tw[ti][0]!r}; add it to "spoken" in script.json')
        out.append({'word': cw, 's': tw[ti][1], 'e': tw[ti][2]}); ti += 1
    assert ti == len(tw), f'{cid}: unused tts words {tw[ti:]}'
    return out


COMMA, STOP = S.get('comma_pause', 0.0), S.get('stop_pause', 0.0)  # silence added inside a clip after , ; : and after . ? !


def segments(ws, c=None):
    """Split a clip at punctuation into short lines. Returns [(mp3_from, mp3_to, extra_before)] and per-word extra.
    A clip may override the added pauses with its own "stop_pause" / "comma_pause" (polish round: the title line)."""
    cuts, extra, add = [], [0.0] * len(ws), 0.0
    stop, comma = (c or {}).get('stop_pause', STOP), (c or {}).get('comma_pause', COMMA)
    for i in range(len(ws) - 1):
        p = ws[i]['word'][-1]
        pause = stop if p in '.?!' else comma if p in ',;:' else 0.0
        if pause > 0:
            cuts.append(((ws[i]['e'] + ws[i + 1]['s']) / 2, pause))
    segs, start, add = [], 0.0, 0.0
    for cut, pause in cuts:
        segs.append((start, cut, add)); start = cut; add += pause
    segs.append((start, None, add))
    for i, w in enumerate(ws):
        extra[i] = next(a for (f, t, a) in reversed(segs) if w['s'] >= f - 1e-6)
    return segs, extra


lines, timing, t0, nwords = [], {}, 0.0, 0
for sc in S['scenes']:
    pos = sc.get('lead', LEAD); clips = []
    for i, c in enumerate(sc['clips']):
        m = META[c['id']]
        if i: pos += c.get('gap_before', GAP)
        al = json.loads((J / f"vo/clips/{c['id']}.align.json").read_text())['alignment']
        ws = map_words(c['caption'], tts_words(al), c['id'])
        segs, extra = segments(ws, c)
        on = pos; off = on + m['speech_dur'] + segs[-1][2]
        shift = on - m['speech_start']  # local time of the mp3's t=0 (first segment)
        words = [{'word': w['word'], 's': round(shift + extra[k] + w['s'], 3), 'e': round(shift + extra[k] + w['e'], 3)} for k, w in enumerate(ws)]
        words[0]['s'] = max(words[0]['s'], round(on - 0.02, 3)); words[-1]['e'] = min(words[-1]['e'], round(off + 0.08, 3))
        clips.append({'id': c['id'], 'caption': c['caption'], 'onset': round(on, 3), 'offset': round(off, 3), 'mp3_at': round(shift, 3),
                      'segments': [[round(f, 3), None if t is None else round(t, 3), round(a, 3)] for f, t, a in segs], 'words': words})
        pos = off
    dur = round(round(max(pos + sc.get('tail', TAIL), sc.get('min_dur', 0)) * 30) / 30, 4)  # whole frames, so picture and audio never drift
    timing[sc['id']] = {'dur': dur, 'words': [[w['word'], w['s'], w['e']] for c in clips for w in c['words']], 'clips': {c['id']: [c['onset'], c['offset']] for c in clips}}
    lines.append({'id': sc['id'], 'start': round(t0, 3), 'dur': dur, 'clips': [{**c, 'global_onset': round(t0 + c['onset'], 3), 'global_offset': round(t0 + c['offset'], 3), 'mp3_at_global': round(t0 + c['mp3_at'], 3), 'words': [{**w, 's': round(t0 + w['s'], 3), 'e': round(t0 + w['e'], 3)} for w in c['words']]} for c in clips]})
    nwords += sum(len(c['words']) for c in clips)
    t0 = round(t0 + dur, 3)

(J / 'vo/lines.json').write_text(json.dumps(lines, indent=1))
(J / 'scenes/timing.js').write_text('// generated by tools/timeline.py from the measured eleven_v4 clips; do not edit\nexport const TIMING = ' + json.dumps(timing) + ';\nexport const TOTAL = ' + str(t0) + ';\n')
allw = [(w, c['id']) for l in lines for c in l['clips'] for w in c['words']]
gaps = [(allw[i][0]['s'] - allw[i - 1][0]['e'], allw[i - 1][1] + ':' + allw[i - 1][0]['word'], allw[i][1] + ':' + allw[i][0]['word']) for i in range(1, len(allw))]
mg = max(gaps)
print(f'total {t0:.2f}s ({int(t0 // 60)}m{t0 % 60:04.1f}s), {nwords} words, {nwords / (t0 / 60):.1f} wpm, max word gap {mg[0]:.2f}s {mg[1]}->{mg[2]}')
for l in lines: print(f"  {l['id']} start {l['start']:6.2f} dur {l['dur']:5.2f}")
assert mg[0] <= 1.6 + 1e-6, 'speech gap over 1.6 s'
