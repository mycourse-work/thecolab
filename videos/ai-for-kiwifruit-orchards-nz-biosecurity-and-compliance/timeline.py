#!/usr/bin/env python3
import json,pathlib,subprocess,math,re,textwrap
p=pathlib.Path(__file__).parent
beats=[];cues=[];cursor=0
scenes=json.loads((p/'storyboard.json').read_text())
def ts(x):
    x=round(x*1000);return f'{x//3600000:02d}:{x//60000%60:02d}:{x//1000%60:02d}.{x%1000:03d}'
for i,s in enumerate(scenes):
    f=p/'vo'/f'{i+1:02d}'
    a=json.loads(f.with_suffix('.json').read_text())['alignment']
    dur=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',str(f.with_suffix('.mp3'))],text=True))
    lead=0.30
    tail=0.42 if i!=len(scenes)-1 else 2.1
    beatlen=math.ceil((dur+lead+tail)*30)/30
    beats.append({'start':cursor,'dur':beatlen,'lead':lead,'audio':dur})
    # Word timed captions grouped by punctuation and line length.
    words=[];buf='';wstart=0;wend=0
    for c,st,en in zip(a['characters'],a['character_start_times_seconds'],a['character_end_times_seconds']):
        if c.isspace():
            if buf: words.append((buf,wstart,wend));buf=''
        else:
            if not buf:wstart=st
            buf+=c;wend=en
    if buf: words.append((buf,wstart,wend))
    # Combine spelled-out acronyms for readable captions without changing spoken audio.
    acronyms=[(['Chat','G','P','T'],'ChatGPT'),(['N','Z','G','A','P'],'NZGAP'),(['Global','G','A','P'],'GLOBALG.A.P.'),(['M','P','I'],'MPI'),(['G','A','P'],'GAP'),(['A','I'],'AI'),(['P','S','A'],'Psa'),(['N','Z'],'NZ')]
    out=[];j=0
    while j<len(words):
        for seq,label in acronyms:
            group=words[j:j+len(seq)]
            if len(group)==len(seq) and [w[0].rstrip('.,?!') for w in group]==seq:
                punct=group[-1][0][len(seq[-1]):]
                out.append((label+('' if label.endswith('.') and punct=='.' else punct),group[0][1],group[-1][2]));j+=len(seq);break
        else:
            out.append(words[j]);j+=1
    groups=[];g=[]
    for j,w in enumerate(out):
        if g and len(' '.join([x[0] for x in g]+[w[0]]))>70:
            groups.append(g);g=[]
        g.append(w)
        if re.search(r'[.?!]$',w[0]) and len(' '.join(x[0] for x in g))>22:
            groups.append(g);g=[]
    if g:
        if len(g)==1 and groups and len(' '.join(x[0] for x in groups[-1]+g))<=82: groups[-1].extend(g)
        else:groups.append(g)
    for j,g in enumerate(groups):
        st=cursor+lead+g[0][1]
        en=cursor+lead+g[-1][2]+.18
        if j+1<len(groups): en=min(en,cursor+lead+groups[j+1][0][1]-.025)
        txt=' '.join(w[0] for w in g).replace('NZGAP Global', 'NZGAP-Global')
        body='\n'.join(textwrap.wrap(txt,width=42,break_long_words=False,break_on_hyphens=False))
        if len(body.splitlines())>2:raise Exception(body)
        cues.append((st,en,body))
    cursor+=beatlen
d={'total':cursor,'beats':beats};(p/'out'/'timeline.json').write_text(json.dumps(d,indent=2))
with (p/'out'/'course.vtt').open('w') as f:
    f.write('WEBVTT\n\n')
    for st,en,body in cues:
        f.write(f'{ts(st)} --> {ts(en)} line:61%\n{body}\n\n')
vtt=p/'out'/'course.vtt'
vtt.write_text(vtt.read_text().rstrip()+'\n')
print('Duration',cursor,'seconds;',len(cues),'captions; natural VO',sum(b['audio'] for b in beats))
