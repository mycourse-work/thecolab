#!/usr/bin/env python3
"""Deterministic soft-key and bass score. No samples, no external assets.
Usage: python3 music.py OUT.wav DURATION CHAPTER_2 CHAPTER_3 RECAP
"""
import math
import subprocess
import sys
import wave
import numpy as np

out=sys.argv[1]
duration=float(sys.argv[2])
starts=[0.0]+[float(s) for s in sys.argv[3:]]
ends=starts[1:]+[duration]
sr=44100
n=round(duration*sr)
x=np.zeros((n,2),dtype=np.float32)
bpm=96
bar=240/bpm
chords={
 'I':(36,[60,64,67]),'V':(43,[55,59,62]),
 'vi':(45,[57,60,64]),'IV':(41,[53,57,60]),
}
progressions=[['I','V','vi','IV'],['vi','IV','I','V'],['I','vi','IV','V'],['IV','I','V','I']]
final_start=duration-3.0

def add(start,length,midi,volume,pan=0,kind='key'):
    i=round(start*sr)
    count=min(round(length*sr),n-i)
    if count<=0:return
    t=np.arange(count,dtype=np.float32)/sr
    f=440*2**((midi-69)/12)
    if kind=='bass':
        signal=np.sin(2*math.pi*f*t)+.12*np.sin(4*math.pi*f*t)
        envelope=np.minimum(t/.09,1)*np.exp(-t/1.8)*np.minimum((length-t)/.20,1)
    elif kind=='held':
        signal=np.sin(2*math.pi*f*t)+.17*np.sin(4*math.pi*f*t+.5)
        envelope=np.minimum(t/.30,1)*np.minimum((length-t)/.40,1)
    else:
        signal=np.sin(2*math.pi*f*t)+.14*np.sin(4*math.pi*f*t+.3)+.035*np.sin(6*math.pi*f*t)
        envelope=np.minimum(t/.045,1)*np.exp(-t/1.2)*np.minimum((length-t)/.16,1)
    y=volume*signal*np.clip(envelope,0,1)
    x[i:i+count,0]+=y*math.sqrt((1-pan)/2)
    x[i:i+count,1]+=y*math.sqrt((1+pan)/2)

for ci,(start,end) in enumerate(zip(starts,ends)):
    end=min(end,final_start)
    for j in range(max(0,math.ceil((end-start)/bar))):
        at=start+j*bar
        time_left=min(bar,end-at)
        if time_left<=0:break
        root,tones=chords[progressions[ci%4][j%4]]
        add(at,min(2.2,time_left),root,.15,kind='bass')
        # A gentle chord has a little movement, rather than a continuous arpeggio.
        for k,m in enumerate(tones):
            offset=.05+.08*k
            add(at+offset,max(0,min(2.0,time_left-offset)),m,.075,pan=(k-1)*.28,kind='held')
        if j%2==0:
            offset=bar*.56
            note=tones[(j//2+ci)%3]+12
            add(at+offset,max(0,min(.9,time_left-offset)),note,.035,pan=.25,kind='key')
        elif ci in (1,2):
            offset=bar*.66
            add(at+offset,max(0,min(.75,time_left-offset)),tones[1],.045,pan=-.18,kind='key')

# Warm sustained tonic remains audible as the voice finishes, then fades gently.
for k,m in enumerate([48,60,64,67]):
    add(final_start,3.0,m,.11 if k else .14,pan=(k-1.5)*.22,kind='held')
t=np.arange(n,dtype=np.float32)/sr
gain=np.minimum(t/1.0,1)*np.minimum((duration-t)/.80,1)
x*=gain[:,None]

def pcm(a):return (np.clip(a,-1,1)*32767).astype('<i2').tobytes()
def loudness(a):
    r=subprocess.run(['ffmpeg','-nostats','-f','s16le','-ar',str(sr),'-ac','2','-i','-','-af','ebur128=peak=true','-f','null','-'],input=pcm(a),capture_output=True,check=True)
    s=r.stderr.decode();s=s[s.rfind('Summary:'):]
    return float(s.split('I:')[1].split('LUFS')[0]),float(s.split('Peak:')[1].split('dBFS')[0])

level,_=loudness(x)
x*=10**((-22-level)/20)
level,peak=loudness(x)
assert np.max(np.abs(x))<.98
with wave.open(out,'wb') as w:
    w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes(pcm(x))
print(f'wrote {out}: {n} frames, {duration:.3f}s, {level:.1f} LUFS, {peak:.1f} dBFS peak')
