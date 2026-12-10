#!/usr/bin/env python3
"""Layout-check helper: write scenes/timing.js from vo/script.json with ESTIMATED word times
(0.4 s/word), so scenes can be checked with render.mjs --stills before any VO exists.
timeline.py overwrites it with measured times."""
import json, pathlib
J = pathlib.Path.cwd(); S = json.loads((J / 'vo/script.json').read_text())
timing = {}; tot = 0
for sc in S['scenes']:
    t = 0.45; words = []; clips = {}
    for i, c in enumerate(sc['clips']):
        if i: t += 1.25
        on = t
        for w in c['caption'].split(): words.append([w, round(t, 2), round(t + 0.33, 2)]); t += 0.4
        clips[c['id']] = [on, t]
    d = round(t + 1.0, 2); timing[sc['id']] = {'dur': d, 'words': words, 'clips': clips}; tot += d
(J / 'scenes/timing.js').write_text('// ESTIMATED timings (fake_timing.py), for layout stills only\nexport const TIMING = ' + json.dumps(timing) + ';\nexport const TOTAL = ' + str(round(tot, 2)) + ';\n')
print('estimated total', round(tot, 1), {k: v['dur'] for k, v in timing.items()})
