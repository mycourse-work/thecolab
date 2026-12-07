"""Mix unchanged-speed narration with a quiet synthetic chaptered bed."""
import json, subprocess, wave, numpy as np
from pathlib import Path
SR=44100
rows=json.loads(Path('vo/lines.json').read_text())
n=round((rows[-1]['start']+rows[-1]['dur'])*SR)
def load(p,ch):
    b=subprocess.check_output(['ffmpeg','-v','error','-threads','2','-filter_threads','1','-i',str(p),'-ar',str(SR),'-ac',str(ch),'-threads','2','-f','f32le','-'])
    return np.frombuffer(b,np.float32).reshape(-1,ch)
voice=np.zeros(n,np.float32)
for r in rows:
    a=load('vo/'+r['id']+'.mp3',1)[:,0]
    onset=round((r['start']+7/30)*SR)
    peak=np.max(np.abs(a))
    rms=np.sqrt(np.mean(a*a))
    gain=min(.85/peak,.135/rms)
    assert onset+len(a)<=round((r['start']+r['dur'])*SR),r['id']
    voice[onset:onset+len(a)]=a*gain
def write(p,a):
    a=np.asarray(a); a=a.reshape(len(a),-1)
    with wave.open(str(p),'wb') as f:
        f.setnchannels(a.shape[1]); f.setsampwidth(2); f.setframerate(SR)
        f.writeframes((np.clip(a,-1,1)*32767).astype('<i2').tobytes())
music=load('music.wav',2)[:n]
if len(music)<n: music=np.pad(music,((0,n-len(music)),(0,0)))
# A restrained music bed with chapters under the spoken track.
mix=voice[:,None]+music*.16
write('out/vo-only.wav',voice)
write('out/mix-pre.wav',mix)
