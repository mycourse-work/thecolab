#!/usr/bin/env python3
"""Assemble the film from normal-speed voice takes and measured caption cues."""
import array,json,math,os,pathlib,subprocess,sys,wave,re,textwrap
root=pathlib.Path(__file__).resolve().parent.parent
build=root/'build'; build.mkdir(exist_ok=True)
story=json.loads((root/'storyboard.json').read_text())
def ff(*args):
    subprocess.run([os.environ.get('FFMPEG',str(pathlib.Path.home()/'.local/bin/ffmpeg')),'-hide_banner','-loglevel','error','-nostdin','-y','-threads','2','-filter_threads','2','-filter_complex_threads','2',*map(str,args)],check=True,timeout=900)
def ts(t):
    ms=round(t*1000);return f'{ms//3600000:02d}:{ms//60000%60:02d}:{ms//1000%60:02d}.{ms%1000:03d}'
timing=[]; absolute=0; voice=[]
for i,s in enumerate(story,1):
    take=root/f"vo/takes/{s['id']}_t1.mp3"; wav=build/f'vo-{i:02}.wav'
    ff('-i',take,'-ac','1','-ar','44100',wav)
    with wave.open(str(wav),'rb') as f:
        rate=f.getframerate(); a=array.array('h',f.readframes(f.getnframes()))
    chunk=rate//100; active=[j for j in range(0,len(a),chunk) if max(abs(v) for v in a[j:j+chunk])>327]
    start=max(0,active[0]/rate-.04); end=min(len(a)/rate,(active[-1]+chunk)/rate+.10)
    length=end-start; lead=.22
    frames=math.ceil((length+lead+.45)*30); duration=frames/30
    timing.append(dict(id=s['id'],duration=duration,frames=frames,start=absolute,narration=length))
    clip=build/f'clip-{i:02}.wav'
    ff('-i',wav,'-af',f'atrim=start={start}:end={end},asetpts=PTS-STARTPTS,adelay={round(lead*1000)}:all=1,apad','-t',duration,clip)
    voice.append(f"file '{clip.name}'"); absolute+=duration
(build/'timing.json').write_text(json.dumps(timing,indent=2)+'\n')
(build/'voice-list.txt').write_text('\n'.join(voice)+'\n')
ff('-f','concat','-safe','0','-i',build/'voice-list.txt','-c','copy',build/'voice.wav')
print(f'{len(timing)} scenes, {absolute:.2f}s, {sum(x["narration"] for x in timing):.2f}s narration')
if '--timing-only' in sys.argv:sys.exit()
# The fixed takes have a reviewed, timestamped speech-recognition transcript.
def secs(s):
    h,m,v=s.split(':');return int(h)*3600+int(m)*60+float(v)
caps=['WEBVTT',''];last=0
for line in (root/'vo/aligned-transcript.txt').read_text().splitlines():
    m=re.fullmatch(r'\[([0-9:.]+) -> ([0-9:.]+)\] (.+)',line)
    if not m: raise ValueError(line)
    a,b=map(secs,m.group(1,2));words=m.group(3).split()
    # split by natural phrases if possible, one short line for native phone captions.
    parts=[]
    while words:
        valid=[k for k in range(1,len(words)+1) if len(' '.join(words[:k]))<=40]
        k=max(valid)
        if k<len(words):
            natural=[j for j in valid if j>=k-3 and words[j-1].endswith((',', '.', '?', ';'))]
            if natural:k=max(natural)
        parts.append(' '.join(words[:k]));words=words[k:]
    weights=[len(p.replace(' ','')) for p in parts]; total=sum(weights); elapsed=0
    for part,w in zip(parts,weights):
        t0=a+(b-a)*elapsed/total; elapsed+=w; t1=a+(b-a)*elapsed/total
        t0=max(t0,last);t1=min(t1,absolute)
        if t1<=t0:raise ValueError(f'Caption timing {part}')
        caps.extend([f'{ts(t0)} --> {ts(t1)}',part,'']);last=t1
(build/'before-you-paste.vtt').write_text('\n'.join(caps).rstrip()+'\n')
(build/'video-list.txt').write_text('\n'.join(f"file 'scene-{i:02}/scene.mp4'" for i in range(1,len(story)+1))+'\n')
subprocess.run([sys.executable,str(root/'tools/music.py'),str(math.ceil(absolute)),str(build/'music.wav')],check=True)
ff('-f','concat','-safe','0','-i',build/'video-list.txt','-c','copy',build/'picture.mp4')
ff('-i',build/'picture.mp4','-i',build/'voice.wav','-i',build/'music.wav','-filter_complex','[1:a]volume=1.0[v];[2:a]volume=0.070[m];[v][m]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11,volume=-0.5dB[a]','-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','192k','-t',absolute,'-movflags','+faststart',build/'before-you-paste.mp4')
ff('-ss','0.8','-i',build/'before-you-paste.mp4','-frames:v','1','-q:v','3',build/'before-you-paste-poster.jpg')
