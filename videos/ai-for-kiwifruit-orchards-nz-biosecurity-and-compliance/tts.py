#!/usr/bin/env python3
"""Record scene audio using eleven_v4 at normal speed, with alignment."""
import base64,json,subprocess,pathlib,hashlib,sys
p=pathlib.Path(__file__).parent
voice='hp7ETPcMxGdsmsPtJd8I'
scenes=json.loads((p/'storyboard.json').read_text())
for i,s in enumerate(scenes):
    f=p/'vo'/f'{i+1:02d}'
    if f.with_suffix('.mp3').exists() and f.with_suffix('.json').exists(): continue
    body={'text':s['say'],'model_id':'eleven_v4','voice_settings':{'stability':0.35,'similarity_boost':0.75,'style':0.35,'use_speaker_boost':True}}
    bp=f.with_suffix('.request.json');bp.write_text(json.dumps(body))
    r=subprocess.run(['eleven','POST',f'/v1/text-to-speech/{voice}/with-timestamps','--json','@'+str(bp)],text=True,capture_output=True)
    bp.unlink()
    if r.returncode or '{' not in r.stdout: sys.exit(f'Scene {i+1}: TTS failed: {r.stdout[-300:]} {r.stderr[-300:]}')
    j=json.loads(r.stdout[r.stdout.index('{'):])
    if 'audio_base64' not in j: sys.exit(f'Scene {i+1}: {str(j)[:300]}')
    f.with_suffix('.mp3').write_bytes(base64.b64decode(j['audio_base64']))
    f.with_suffix('.json').write_text(json.dumps({'text':s['say'],'alignment':j['alignment']},indent=1))
    print(f'Scene {i+1}: {j["alignment"]["character_end_times_seconds"][-1]:.2f}s',flush=True)
