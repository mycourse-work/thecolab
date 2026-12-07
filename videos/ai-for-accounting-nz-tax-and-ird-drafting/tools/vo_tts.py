#!/usr/bin/env python3
"""VO takes via `eleven` CLI. usage: [VOICE=<id>] vo_tts.py <take#> ID [ID...]
Adam 6 Nov 2026: eleven_v4 always, normal speed. No speed setting, no atempo: pace = short lines
+ silence between clips (lines.json lead/dur); a short video gets more narration, not a slower voice.
Writes vo/takes/<ID>_t<take>.mp3 + trimmed wav, logs chars to vo/chars.log, prints speech length vs window."""
import json, sys, subprocess, os, array, wave
J = os.getcwd()  # run from the job dir
VOICE = os.environ.get('VOICE', 'hp7ETPcMxGdsmsPtJd8I')
MODEL = 'eleven_v4'
take = sys.argv[1]; args = sys.argv[2:]
if not args: sys.exit(__doc__)
try:
    float(args[0]); sys.exit('speed is retired (Adam 6 Nov 2026): eleven_v4 at normal speed only; pace with pauses between lines')
except ValueError: pass
rows = {r['id']: r for r in json.load(open(f'{J}/vo/lines.json'))}

def speech_bounds(wav):
    w = wave.open(wav); n = w.getnframes(); sr = w.getframerate()
    a = array.array('h', w.readframes(n)); thr = 0.01 * 32768; win = sr // 100
    act = [max(abs(x) for x in a[i:i+win]) > thr for i in range(0, n, win)]
    s = act.index(True); e = len(act) - act[::-1].index(True)
    return s * win / sr, min(e * win / sr, n / sr), n / sr

for id in args:
    r = rows[id]
    vs = {'stability': 0.5, 'similarity_boost': 0.75}
    body = {'text': r['tts'], 'model_id': MODEL, 'voice_settings': vs}
    bp = f'{J}/vo/takes/{id}_t{take}.json'; json.dump(body, open(bp, 'w'))
    mp3 = f'{J}/vo/takes/{id}_t{take}.mp3'
    p = subprocess.run(['eleven', 'POST', f'/v1/text-to-speech/{VOICE}', '--json', '@' + bp, '--out', mp3], capture_output=True, text=True)
    os.remove(bp)
    if p.returncode or not os.path.exists(mp3) or os.path.getsize(mp3) < 2000:
        print(id, 'FAILED', p.stdout[-300:], p.stderr[-300:]); continue
    open(f'{J}/vo/chars.log', 'a').write(f'{id} t{take} {MODEL} {len(r["tts"])}\n')
    wav = mp3[:-4] + '.wav'
    subprocess.run([os.environ.get('FFMPEG', os.path.expanduser('~/.local/bin/ffmpeg')),'-threads','1', '-v', 'error', '-y', '-i', mp3, '-ac', '1', '-ar', '44100', wav], check=True)
    s, e, tot = speech_bounds(wav)
    win = r['dur'] - 0.7
    print(f'{id:4} t{take} speech {e-s:5.2f}s (lead {s:.2f} tail {tot-e:.2f}) window {win:.1f} {"OK" if e-s <= win else "LONG by %.2f" % (e-s-win)}', flush=True)
