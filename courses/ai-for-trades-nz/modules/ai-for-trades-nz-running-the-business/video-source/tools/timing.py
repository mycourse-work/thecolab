"""Derive scene/caption timing from the recorded voice at normal speed."""
import json, math, subprocess, pathlib
P=pathlib.Path('.')
rows=json.loads((P/'vo/lines.json').read_text())
start=0
def dur(p):
    return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',str(p)]))
for n,r in enumerate(rows):
    speech=dur(P/'vo'/f"{r['id']}.mp3")
    frames=math.ceil((speech+.65+(1.5 if n==len(rows)-1 else 0))*30)
    r.update(start=start/30,dur=frames/30)
    start+=frames
(P/'vo/lines.json').write_text(json.dumps(rows,indent=2)+'\n')
print(f'{start/30:.2f} seconds, {start} frames')
