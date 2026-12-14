#!/usr/bin/env python3
import json,pathlib,subprocess,numpy as np,wave
p=pathlib.Path(__file__).parent
sr=44100
tl=json.loads((p/'out'/'timeline.json').read_text());n=round(tl['total']*sr)
vo=np.zeros(n,np.float32);duck=np.ones(n,np.float32)
for i,b in enumerate(tl['beats']):
    a=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',str(p/'vo'/f'{i+1:02d}.mp3'),'-ac','1','-ar',str(sr),'-f','f32le','-']),np.float32)
    start=round((b['start']+b['lead'])*sr)
    if start+len(a)>len(vo): raise Exception('VO longer than timeline')
    vo[start:start+len(a)] = a
    # Duck 9 dB while speaking, with short ramps on either side.
    d=10**(-9/20);e=start+len(a)
    duck[start:e]=np.minimum(duck[start:e],d)
    s=max(0,start-round(.2*sr));t=min(n,e+round(.3*sr))
    duck[s:start]=np.minimum(duck[s:start],np.linspace(1,d,start-s))
    duck[e:t]=np.minimum(duck[e:t],np.linspace(d,1,t-e))
music=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',str(p/'out'/'music.wav'),'-ac','2','-ar',str(sr),'-f','f32le','-']),np.float32).reshape(-1,2)
music=music[:n]
assert len(music)==n
mix=vo[:,None]+music*duck[:,None]*0.20
assert abs(mix).max()<=1.0
for filename,x in [('voice.wav',np.repeat(vo[:,None],2,1)),('mix.wav',mix)]:
    with wave.open(str(p/'out'/filename),'wb') as w:
        w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((x*32767).astype('<i2').tobytes())
print(f'Music RMS during voice: {20*np.log10(np.sqrt(np.mean((music*duck[:,None]*.20)**2))):.1f} dBFS; VO RMS: {20*np.log10(np.sqrt(np.mean(vo**2))):.1f} dBFS; mix peak: {20*np.log10(abs(mix).max()):.1f} dBFS')
