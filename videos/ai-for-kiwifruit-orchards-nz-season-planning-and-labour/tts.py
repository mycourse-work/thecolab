#!/usr/bin/env python3
"""Record VO beats for the season planning and labour video using ElevenLabs Paul (eleven_v4, normal speed).
Usage: python3 tts.py <season|all>
"""
import base64, hashlib, json, os, subprocess, sys

ROOT = os.path.dirname(os.path.abspath(__file__))
VOICE = 'hp7ETPcMxGdsmsPtJd8I'
MODEL = 'eleven_v4'
SETTINGS = {'stability': 0.35, 'similarity_boost': 0.75, 'style': 0.35, 'use_speaker_boost': True}

targets = ['season'] if (len(sys.argv) < 2 or sys.argv[1] == 'all') else sys.argv[1:]

for lid in targets:
    script_path = os.path.join(ROOT, 'vo', lid, 'script.json')
    d = json.load(open(script_path))
    out_dir = os.path.dirname(script_path)
    tmp_body = os.path.join(ROOT, 'build', lid, 'tts_body.json')
    os.makedirs(os.path.dirname(tmp_body), exist_ok=True)
    spoken = [b.get('tts', b['say']) for b in d['beats']]
    for i, text in enumerate(spoken):
        base = os.path.join(out_dir, f'{i:02d}')
        h = hashlib.sha1(json.dumps([text, SETTINGS, MODEL]).encode()).hexdigest()[:12]
        if os.path.exists(base + '.json') and json.load(open(base + '.json')).get('hash') == h:
            dur = json.load(open(base + '.json'))['alignment']['character_end_times_seconds'][-1]
            print(f'{lid} beat {i:02d}: cached ({dur:.2f}s)')
            continue
        body = {
            'text': text,
            'model_id': MODEL,
            'voice_settings': SETTINGS,
            'previous_text': spoken[i - 1] if i else None,
            'next_text': spoken[i + 1] if i + 1 < len(spoken) else None,
        }
        body = {k: v for k, v in body.items() if v is not None}
        json.dump(body, open(tmp_body, 'w'))
        r = subprocess.run(
            ['eleven', 'POST', f'/v1/text-to-speech/{VOICE}/with-timestamps', '--json', '@' + tmp_body],
            capture_output=True, text=True
        )
        if os.path.exists(tmp_body):
            os.remove(tmp_body)
        if '{' not in r.stdout:
            sys.exit(f'{lid} beat {i:02d}: no audio: {r.stdout[-300:]} {r.stderr[-300:]}')
        j = json.loads(r.stdout[r.stdout.index('{'):])
        if 'audio_base64' not in j:
            sys.exit(f'{lid} beat {i:02d}: {str(j)[:300]}')
        open(base + '.mp3', 'wb').write(base64.b64decode(j['audio_base64']))
        json.dump({'hash': h, 'text': text, 'alignment': j['alignment']}, open(base + '.json', 'w'))
        dur = j['alignment']['character_end_times_seconds'][-1]
        print(f'{lid} beat {i:02d}: {len(text)} chars -> {dur:.2f}s', flush=True)
