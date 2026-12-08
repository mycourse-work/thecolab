"""Build narration, caption and visual cue timeline from the stored normal-speed audio."""
import json,pathlib,subprocess,wave,array,math,textwrap,re
P=pathlib.Path(__file__).resolve().parent
O=P/'out'; O.mkdir(exist_ok=True)
S=json.loads((P/'storyboard.json').read_text())
SR=44100; FPS=30
tracks=[]
ASR=json.loads((P/'word-timings.json').read_text())
def norm(t):return re.sub(r'[^a-z0-9]', '',t.lower().replace('incentivized','incentivised').replace('inquiry','enquiry'))
# Enter each card on the relevant spoken phrase, not earlier.
triggers=[["fully","draft"],["Friday","offer"],["lunchtime","diary"],["approved","Save"],["delay","contact"],["Acknowledge","Check"],["examples","tone"],["Edit","confirmed"],["website","social"],["Saturday","public"],["Record","hours"],["Fair","reasonable"],["Fake","genuine"],["draft","Review"]]
def bounds(a):
    N=SR//100
    active=[max(abs(x) for x in a[i:i+N])>275 for i in range(0,len(a),N)]
    return active.index(True)*N,min(len(a),(len(active)-active[::-1].index(True))*N)
def words(al):
    chars=al['characters']; st=al['character_start_times_seconds']; en=al['character_end_times_seconds']
    result=[]
    for m in re.finditer(r'\S+',''.join(chars)):
        result.append((m.group(),st[m.start()],en[m.end()-1]))
    return result
for i,s in enumerate(S):
    for j,b in enumerate(s['beats']):
        for k,t in enumerate(b[2]):
            name=f'{i:02d}-{j}'+(f'-{k}' if len(b[2])>1 else '')
            audio=array.array('h',subprocess.check_output(['ffmpeg','-v','error','-i',str(P/'clips'/f'{name}.mp3'),'-f','s16le','-ac','1','-ar',str(SR),'-']))
            al=json.loads((P/'clips'/f'{name}.json').read_text())
            assert ''.join(al['characters'])==t, (name,t)
            start,end=bounds(audio)
            ws=words(al)
            # Independently transcribed words from the final audio clip.
            # Normalise case, punctuation and US/NZ spelling to verify the script.
            recognized=ASR[name]
            assert norm(''.join(w['word'] for w in recognized))==norm(t), (name,t,recognized)
            ws=[(w['word'].strip(),w['start'],w['end']) for w in recognized]
            # Alignment from the API is local to the original clip.
            # Preserve timing, clipping only any trailing padding beyond decoded media.
            tracks.append(dict(i=i,j=j,k=k,name=name,text=t,audio=audio,start=start,end=end,words=ws))
active=sum((x['end']-x['start'])/SR for x in tracks)
word_count=sum(len(t['text'].split()) for t in tracks)
# Set a natural phrase pause up to 1.43s; no audio time stretching.
gap=min(1.43,max(.30,(word_count*60/96-active-2.15)/(len(tracks)-1)))
print(f'active speech: {active:.2f}s; phrase pause {gap:.3f}s; {word_count} spoken tokens')
def fmt(t):
    ms=round(t*1000); h,ms=divmod(ms,3600000); m,ms=divmod(ms,60000); sec,ms=divmod(ms,1000)
    return f'{h:02d}:{m:02d}:{sec:02d}.{ms:03d}'
def wrap(text):
    # no split in protected phrase
    protected=['New Zealand\'s','Fair Trading Act','A I','Google review']
    t=text
    for p in protected: t=t.replace(p,p.replace(' ','\u00a0'))
    lines=textwrap.wrap(t,42,break_long_words=False,break_on_hyphens=False)
    assert len(lines)<=2,lines
    return '\n'.join(l.replace('\u00a0',' ') for l in lines)
pcm=array.array('h',[0]*int(.25*SR)); cues=[]
actual=[]; matched=set()
for n,x in enumerate(tracks):
    # keep 30 ms leading/trailing audio; gaps measured between voice boundaries
    a=x['audio']; st=max(0,x['start']-int(.03*SR)); en=min(len(a),x['end']+int(.03*SR))
    off=(len(pcm)-st)/SR
    onset=(len(pcm)+x['start']-st)/SR
    if n==0 or tracks[n-1]['i']!=x['i']:
        S[x['i']]['start']=round(onset-.20,3)
    pcm.extend(a[st:en]); speech_end=(len(pcm)-(en-x['end']))/SR
    actual.append((onset,speech_end))
    timings=[(w,max(onset-.05,off+s),min(speech_end+.1,off+e)) for w,s,e in x['words']]
    if x['k']==0: S[x['i']].setdefault('times',[None,None])[x['j']]=round(onset,3)
    trigger=triggers[x['i']][x['j']].lower()
    for w,a0,b0 in timings:
        if w.lower().strip('.,?!')==trigger and (x['i'],x['j']) not in matched:
            S[x['i']]['times'][x['j']]=round(a0,3)
            matched.add((x['i'],x['j']))
            break
    # Some alignments contain estimated trailing times beyond PCM, cap to real audio.
    s0=max(0,timings[0][1]); e0=max(s0+.5,timings[-1][2]); e0=min(e0,speech_end+.14)
    cap=x['text'].replace('A I','AI')
    cues.append((s0,e0,wrap(cap)))
    tail=2.1 if n==len(tracks)-1 else gap
    pad=max(0,round(tail*SR)-(en-x['end']))
    # next clip includes 30ms leading: subtract from gap
    if n<len(tracks)-1: pad=max(0,pad-int(.03*SR))
    pcm.extend(array.array('h',[0]*pad))
duration=math.ceil((len(pcm)/SR)*FPS)/FPS
pcm.extend(array.array('h',[0]*max(0,round(duration*SR)-len(pcm))))
for i,s in enumerate(S): s['end']=S[i+1]['start'] if i+1<len(S) else duration
S[0]['start']=0
with wave.open(str(O/'narration.wav'),'wb') as f: f.setnchannels(1);f.setsampwidth(2);f.setframerate(SR);f.writeframes(pcm.tobytes())
(O/'timeline.json').write_text(json.dumps({'duration':duration,'scenes':S},indent=2))
vtt=['WEBVTT','']
for i,(a,b,t) in enumerate(cues):
    if i+1<len(cues): b=min(b,cues[i+1][0])
    assert b>a
    vtt.extend([f'{fmt(a)} --> {fmt(b)}',t,''])
(O/'captions.vtt').write_text('\n'.join(vtt).rstrip()+'\n')
print(f'duration {duration:.2f}s; overall {word_count*60/duration:.1f} wpm; longest internal speech gap {max(y[0]-x[1] for x,y in zip(actual,actual[1:])):.2f}s')
for z in S: print(z['title'],z['start'],z['times'],z['end'])
