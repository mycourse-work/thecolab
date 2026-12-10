#!/usr/bin/env python3
"""Generate VO clips with ElevenLabs eleven_v4 (normal speed, no speed setting, no atempo) via
/v1/text-to-speech/<voice>/with-timestamps, so every clip has character-level timings for captions.
Same voice and settings as the using-ai-safely-nz videos (voice hp7ETPcMxGdsmsPtJd8I, stability 0.5,
similarity_boost 0.75). Needs the `eleven` CLI (ElevenLabs key from its own config, never on the command line).
Run from the video dir:  python3 tools/vo_gen.py [--only id,id]   (default: only clips with no mp3 yet)
Reads vo/script.json; writes vo/clips/<id>.mp3, <id>.align.json, vo/clips/meta.json."""
import array, base64, json, os, pathlib, subprocess, sys, tempfile, wave

J = pathlib.Path.cwd()
CL = J / 'vo' / 'clips'; CL.mkdir(parents=True, exist_ok=True)
VOICE, MODEL = 'hp7ETPcMxGdsmsPtJd8I', 'eleven_v4'
FFMPEG = os.environ.get('FFMPEG', os.path.expanduser('~/.local/bin/ffmpeg'))
script = json.loads((J / 'vo' / 'script.json').read_text())
only = set(sys.argv[2].split(',')) if len(sys.argv) > 2 and sys.argv[1] == '--only' else None


def bounds(mp3):
    raw = subprocess.run([FFMPEG, '-v', 'error', '-i', str(mp3), '-ac', '1', '-ar', '44100', '-f', 's16le', '-'], capture_output=True, check=True).stdout
    a = array.array('h'); a.frombytes(raw); sr = 44100; win = sr // 100; thr = 0.01 * 32768
    act = [max(abs(x) for x in a[i:i + win]) > thr for i in range(0, len(a), win)]
    s = act.index(True); e = len(act) - act[::-1].index(True)
    return round(s * win / sr, 3), round(min(e * win / sr, len(a) / sr), 3), round(len(a) / sr, 3)


meta = []
for sc in script['scenes']:
    for c in sc['clips']:
        mp3 = CL / f"{c['id']}.mp3"; al = CL / f"{c['id']}.align.json"
        if (only is not None and c['id'] in only) or (only is None and not mp3.exists()):
            body = {'text': c['tts'], 'model_id': MODEL, 'voice_settings': {'stability': 0.5, 'similarity_boost': 0.75}}
            with tempfile.TemporaryDirectory() as td:
                bp = pathlib.Path(td) / 'b.json'; rp = pathlib.Path(td) / 'r.json'
                bp.write_text(json.dumps(body))
                subprocess.run(['eleven', 'POST', f'/v1/text-to-speech/{VOICE}/with-timestamps', '--json', '@' + str(bp), '--out', str(rp)], check=True, capture_output=True)
                resp = json.loads(rp.read_text())
            mp3.write_bytes(base64.b64decode(resp['audio_base64']))
            al.write_text(json.dumps({'text': c['tts'], 'alignment': resp['alignment']}))
            print('generated', c['id'], flush=True)
        s, e, tot = bounds(mp3)
        meta.append({'scene': sc['id'], 'id': c['id'], 'caption': c['caption'], 'tts': c['tts'], 'speech_start': s, 'speech_end': e, 'speech_dur': round(e - s, 3), 'file_dur': tot})
(CL / 'meta.json').write_text(json.dumps(meta, indent=1))
print('speech total', round(sum(m['speech_dur'] for m in meta), 2), 's over', len(meta), 'clips')
