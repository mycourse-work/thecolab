# Generate normal-speed timestamped ElevenLabs audio. Requires the configured eleven CLI.
import base64,json,subprocess,pathlib,concurrent.futures
P=pathlib.Path(__file__).resolve().parent
clips=P/'clips'; clips.mkdir(exist_ok=True)
scenes=json.loads((P/'storyboard.json').read_text())
def record(job):
    i,j,k,text=job
    name=f'{i:02d}-{j}' if k is None else f'{i:02d}-{j}-{k}'
    dest=clips/f'{name}.mp3'; align=clips/f'{name}.json'
    if dest.exists() and align.exists(): return name
    req=clips/f'{name}.request.json'; resp=clips/f'{name}.response.json'
    req.write_text(json.dumps({'text':text,'model_id':'eleven_v4','voice_settings':{'stability':0.5,'similarity_boost':0.75}}))
    subprocess.run(['eleven','POST','/v1/text-to-speech/hp7ETPcMxGdsmsPtJd8I/with-timestamps','--json','@'+str(req),'--out',str(resp)],check=True,stdout=subprocess.DEVNULL)
    data=json.loads(resp.read_text()); dest.write_bytes(base64.b64decode(data['audio_base64']))
    align.write_text(json.dumps(data['alignment']))
    req.unlink(); resp.unlink()
    print(name,flush=True)
    return name
with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool:
    list(pool.map(record,[(i,j,k if len(b[2])>1 else None,t) for i,s in enumerate(scenes) for j,b in enumerate(s['beats']) for k,t in enumerate(b[2])]))
