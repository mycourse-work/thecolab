#!/usr/bin/env python3
"""Lay the narration clips out in time and write the timing every other step uses.
usage: python3 tools/timeline.py        (run after tools/vo_gen.py; no network)

Pace (Adam, 6 Nov 2026): eleven_v4 at normal speed, no atempo. Teaching pace comes from silence:
each clip is split at its own punctuation (from the ElevenLabs character timings) and a short pause
is added there, plus gaps between clips and scenes. No gap is longer than 1.5 s.

Writes vo/timeline.json (scenes, audio segments, caption words with times) and
scenes/timing.js (per-scene duration + word times, and at(scene, phrase) for card cues)."""
import difflib, json, pathlib, re
J = pathlib.Path(__file__).resolve().parent.parent
FPS = 30
LEAD, INTRA, TAIL = 0.5, 1.4, 0.95         # scene start, between clips, scene end (scene-to-scene gap <= 1.5 s after frame rounding)
PAUSE = {".": 0.6, "?": 0.6, "!": 0.6, ":": 0.5, ",": 0.35, ";": 0.35}  # extra silence inserted inside a clip
TAIL_OVERRIDE = {}                          # scene id -> tail seconds (last scene gets a longer hold below)
LAST_TAIL = 3.0

norm = lambda w: re.sub(r"^[^\w$]+|[^\w$]+$", "", w.lower().replace("’", "'"))

def tts_words(al):
    ch, st, en = al["characters"], al["character_start_times_seconds"], al["character_end_times_seconds"]
    out, cur, ws, we = [], [], None, None
    for c, s, e in zip(ch, st, en):
        if c.isspace():
            if cur: out.append(["".join(cur), ws, we]); cur = []
        else:
            if not cur: ws = s
            cur.append(c); we = e
    if cur: out.append(["".join(cur), ws, we])
    return out

def map_caption(cap, tw):
    """caption tokens -> (s, e) from the spoken tokens (difflib; replaced runs share their span)."""
    ct = cap.split()
    a, b = [norm(w) for w in ct], [norm(w[0]) for w in tw]
    res = [None] * len(ct)
    for op, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
        if op == "equal":
            for k in range(i2 - i1): res[i1 + k] = (tw[j1 + k][1], tw[j1 + k][2], j1 + k)
        elif op == "replace":
            s, e = tw[j1][1], tw[j2 - 1][2]; n = i2 - i1
            for k in range(n):
                res[i1 + k] = (s + (e - s) * k / n, s + (e - s) * (k + 1) / n, j1 + (j2 - j1) * k // n)
        elif op == "insert":
            pass
        elif op == "delete":
            raise SystemExit(f"caption words with no speech: {ct[i1:i2]} in {cap!r}")
    assert all(r is not None for r in res), cap
    return ct, res

def main():
    meta = {m["id"]: m for m in json.load(open(J / "vo/clips/meta.json"))}
    script = json.load(open(J / "vo/script.json"))
    order = []
    for sc, cid, cap in script:
        if not order or order[-1][0] != sc: order.append([sc, []])
        order[-1][1].append(cid)
    scenes, t0 = [], 0.0
    for si, (sid, cids) in enumerate(order):
        pos, segs, words, clips = LEAD, [], [], []
        for ci, cid in enumerate(cids):
            m = meta[cid]
            if ci: pos += INTRA
            tw = tts_words(json.load(open(J / f"vo/clips/{cid}.align.json"))["alignment"])
            # cut points inside the clip, at punctuation on spoken words
            cuts = []
            for k in range(len(tw) - 1):
                p = tw[k][0][-1]
                if p in PAUSE: cuts.append(((tw[k][2] + tw[k + 1][1]) / 2, PAUSE[p], k))
            shift = pos - m["speech_start"]            # file time -> scene time for the first segment
            src0, extra, seg_shift = 0.0, 0.0, []
            for (c, add, k) in cuts:
                segs.append({"clip": cid, "src0": round(src0, 4), "src1": round(c, 4), "dst0": round(src0 + shift + extra, 4)})
                seg_shift.append((src0, c, shift + extra)); extra += add; src0 = c
            segs.append({"clip": cid, "src0": round(src0, 4), "src1": round(m["file_dur"], 4), "dst0": round(src0 + shift + extra, 4)})
            seg_shift.append((src0, 1e9, shift + extra))
            to_scene = lambda x: next(sh for a, b, sh in seg_shift if a <= x < b) + x
            ct, res = map_caption(m["caption"], tw)
            cw = [{"w": w, "s": round(to_scene(s), 3), "e": round(to_scene(min(e, m["speech_end"])), 3), "clip": cid} for w, (s, e, _) in zip(ct, res)]
            words += cw
            end = to_scene(m["speech_end"] - 1e-4)
            clips.append({"id": cid, "on": round(pos, 3), "off": round(end, 3), "caption": m["caption"]})
            pos = end
        tail = LAST_TAIL if si == len(order) - 1 else TAIL_OVERRIDE.get(sid, TAIL)
        dur = round(round((pos + tail) * FPS) / FPS, 4)
        scenes.append({"id": sid, "start": round(t0, 4), "dur": dur, "clips": clips, "segments": segs, "words": words})
        t0 = round(t0 + dur, 4)
    # checks: gaps between speech never over 1.5 s
    spans = [(s["start"] + c["on"], s["start"] + c["off"], c["id"]) for s in scenes for c in s["clips"]]
    gaps = [(spans[i + 1][0] - spans[i][1], spans[i][2], spans[i + 1][2]) for i in range(len(spans) - 1)]
    mg = max(gaps)
    nwords = sum(len(s["words"]) for s in scenes)
    json.dump({"total": t0, "words": nwords, "wpm": round(nwords / t0 * 60, 1), "max_gap": round(mg[0], 3), "scenes": scenes},
              open(J / "vo/timeline.json", "w"), indent=1, ensure_ascii=False)
    js = {s["id"]: {"dur": s["dur"], "words": [[w["w"], w["s"], w["e"]] for w in s["words"]]} for s in scenes}
    (J / "scenes/timing.js").write_text(
        "// Generated by tools/timeline.py from the measured narration. Do not edit by hand.\n"
        f"export const TIMING = {json.dumps(js, ensure_ascii=False)};\n"
        f"export const TOTAL = {t0};\n"
        "const n = (w) => w.toLowerCase().replace(/’/g, \"'\").replace(/^[^\\w$]+|[^\\w$]+$/g, '');\n"
        "// at('s03', 'firewalls') -> scene-local start time of that phrase (k-th match). Throws if missing.\n"
        "export function at(id, phrase, k = 0) {\n"
        "  const ws = TIMING[id].words, p = phrase.split(/\\s+/).map(n);\n"
        "  for (let i = 0; i + p.length <= ws.length; i++) if (p.every((x, j) => n(ws[i + j][0]) === x) && k-- === 0) return ws[i][1];\n"
        "  throw new Error(`cue not found: ${id} ${phrase}`);\n"
        "}\n"
        "// end time of a phrase\n"
        "export function endOf(id, phrase, k = 0) { const s = at(id, phrase, k), ws = TIMING[id].words, i = ws.findIndex((w) => w[1] === s); return ws[i + phrase.split(/\\s+/).length - 1][2]; }\n")
    print(f"TOTAL {t0:.1f}s ({int(t0 // 60)}m{t0 % 60:04.1f}s), {nwords} words, {nwords / t0 * 60:.1f} wpm, max speech gap {mg[0]:.2f}s ({mg[1]}->{mg[2]})")
    for s in scenes: print(f"  {s['id']} start {s['start']:7.2f} dur {s['dur']:6.2f}")
    assert mg[0] <= 1.5 + 1e-6

if __name__ == "__main__":
    main()
