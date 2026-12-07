#!/usr/bin/env python3
"""Make frame-accurate timings, captions and final narration from the normal-speed takes."""
import json, pathlib, subprocess, math, re, wave, array, sys, os
root=pathlib.Path(__file__).resolve().parent.parent
build=root/'build';build.mkdir(exist_ok=True)
story=json.loads((root/'storyboard.json').read_text())
def run(*args):
    subprocess.run(args,check=True)
def ff(*args):
    run(os.environ.get("FFMPEG", str(pathlib.Path.home()/".local/bin/ffmpeg")),"-hide_banner","-loglevel","error","-y","-threads","1","-filter_threads","1","-filter_complex_threads","1",*map(str,args))
def ts(t):
    ms=round(t*1000);return f"{ms//3600000:02d}:{ms//60000%60:02d}:{ms//1000%60:02d}.{ms%1000:03d}"
timings=[];absolute=0;captions=['WEBVTT',''];voice=[]
for i,s in enumerate(story,1):
    take=root/f'vo/takes/{s["take"]}_t1.mp3'; wav=build/f'vo-{i:02d}.wav'
    ff('-i',take,'-ac','1','-ar','44100',wav)
    with wave.open(str(wav),'rb') as f:
        rate=f.getframerate();a=array.array('h',f.readframes(f.getnframes()))
    chunk=rate//100;active=[j for j in range(0,len(a),chunk) if max(abs(v) for v in a[j:j+chunk])>327]
    start=max(0,active[0]/rate-.04);end=min(len(a)/rate,(active[-1]+chunk)/rate+.10)
    length=end-start;lead=.22
    frames=math.ceil((length+lead+(.95 if i==len(story) else .45))*30);duration=frames/30
    timings.append({'duration':duration,'frames':frames,'start':absolute,'narration':length})
    clip=build/f'clip-{i:02d}.wav'
    ff('-i',wav,'-af',f'atrim=start={start}:end={end},asetpts=PTS-STARTPTS,adelay={round(lead*1000)}:all=1,apad','-t',duration,clip)
    voice.append(f"file '{clip.name}'")
    absolute+=duration
(build/'timing.json').write_text(json.dumps(timings,indent=2))
(build/'voice-list.txt').write_text('\n'.join(voice)+'\n')
ff('-f','concat','-safe','0','-i',build/'voice-list.txt','-c','copy',build/'voice.wav')
if '--voice-only' in sys.argv:
    print(f'Storyboard: {len(timings)} scenes, {absolute:.2f}s')
    sys.exit()
# Verified segment timings from transcription of the fixed voice takes.
def secs(s):
    h,m,v=s.split(':');return int(h)*3600+int(m)*60+float(v)
for line in (root/'vo/aligned-transcript.txt').read_text().splitlines():
    match=re.fullmatch(r"\[([0-9:.]+) -> ([0-9:.]+)\] (.+)",line)
    if not match:raise ValueError(line)
    a0,a1=map(secs,match.group(1,2));words=match.group(3).split()
    cue=match.group(3)
    if len(cue)>42 or a1-a0<1.199:
        raise ValueError('Cue exceeds native single-line limit or is too brief: '+line)
    captions.extend([f'{ts(a0)} --> {ts(a1)}',cue,''])
(build/'tax-and-ird-drafting.vtt').write_text('\n'.join(captions).rstrip()+'\n')
print(f'Storyboard: {len(timings)} scenes, {absolute:.2f}s, {sum(x["narration"] for x in timings):.2f}s speech')
if '--timing-only' in sys.argv:sys.exit()
(build/'video-list.txt').write_text('\n'.join(f"file 'scene-{i:02d}/scene.mp4'" for i in range(1,len(story)+1))+'\n')
run(sys.executable,str(root/'tools/music.py'),str(absolute),str(build/'music.wav'))
ff('-f','concat','-safe','0','-i',build/'video-list.txt','-c','copy',build/'picture.mp4')
ff('-i',build/'picture.mp4','-i',build/'voice.wav','-i',build/'music.wav','-filter_complex','[1:a]volume=1.0[v];[2:a]volume=0.085[m];[v][m]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11,volume=-0.5dB[a]','-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','192k','-t',absolute,'-movflags','+faststart',build/'tax-and-ird-drafting.mp4')
ff('-ss',str(timings[0]['duration']-.15),'-i',build/'tax-and-ird-drafting.mp4','-frames:v','1','-q:v','3',build/'tax-and-ird-drafting-poster.jpg')
