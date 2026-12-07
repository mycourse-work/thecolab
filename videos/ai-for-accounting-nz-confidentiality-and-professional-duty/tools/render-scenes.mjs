import { spawnSync } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { serve, launch } from './cdp.mjs';
const root=resolve(new URL('..',import.meta.url).pathname);
const plan=JSON.parse(await readFile(root+'/build/timing.json'));
const story=JSON.parse(await readFile(root+'/storyboard.json'));
const server=await serve(root),chrome=await launch();
const run=(args)=>{const p=spawnSync(process.env.FFMPEG||process.env.HOME+'/.local/bin/ffmpeg',['-hide_banner','-loglevel','error','-nostdin','-y','-threads','2','-filter_threads','2',...args],{stdio:'inherit',timeout:900000});if(p.status!==0)throw Error('ffmpeg failed')};
function contrast(a,b){
 const L=c=>{let h=c.replace('#','');if(h.length===3)h=[...h].map(x=>x+x).join('');let rgb=h.match(/../g).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2]};return (Math.max(L(a),L(b))+.05)/(Math.min(L(a),L(b))+.05)
}
try {
 const page=await chrome.newPage(1920,1080);
 const stills=process.argv.includes("--stills");
 const requested=process.argv.slice(2).filter(x=>x!=="--stills").map(Number);
 for(let i=0;i<plan.length;i++){
  if(requested.length&&!requested.includes(i+1))continue;
  const dir=root+'/build/scene-'+String(i+1).padStart(2,'0');await mkdir(dir,{recursive:true});
  await page.goto(server.url+'/scenes/scene.html?scene='+i);
  await page.eval('(async()=>{for(let i=0;i<3000&&!window.__ready;i++)await new Promise(r=>setTimeout(r,20));if(!window.__ready)throw Error("not ready");return true})()');
  const last=plan[i].frames;
  const indices=new Set([0,last-1]);
  for(let f=0;f<=18;f++)indices.add(f);
  if(['stack','traffic'].includes(story[i].mode)){
    for(const mark of story[i].marks||[]){const f=Math.ceil(mark*30);for(let j=0;j<=11;j++)if(f+j<last)indices.add(f+j)}
  }
  const frames=stills?[0,Math.floor(last/2),last-1]:[...indices].sort((a,b)=>a-b), list=[];
  for(let j=0;j<frames.length;j++){
   const f=frames[j],png=await page.frame(f/30);
   const boxes=await page.eval('window.__boxes');
   for(const b of boxes){
    if(b.x<191||b.x+b.w>1729||b.y<87||b.y+b.h>746||(b.maxW&&b.w>b.maxW))throw Error('Text outside safe region: '+JSON.stringify(b));
    if(contrast(b.color,b.bg)<4.5)throw Error('Low contrast: '+JSON.stringify(b));
   }
   for(let a=0;a<boxes.length;a++)for(let b=a+1;b<boxes.length;b++){
    const x=boxes[a],y=boxes[b];if(Math.min(x.x+x.w,y.x+y.w)-Math.max(x.x,y.x)>2&&Math.min(x.y+x.h,y.y+y.h)-Math.max(x.y,y.y)>4)throw Error('Text overlap: '+x.str+' / '+y.str);
   }
   const name='frame-'+String(f).padStart(5,'0')+'.png';await writeFile(dir+'/'+name,png);
   list.push("file '"+name+"'","duration "+((frames[j+1]??last)-f)/30);
  }
  if(stills){console.log("Scene "+(i+1)+" stills OK");continue;}
  list.push(list[list.length-2]);await writeFile(dir+'/list.txt',list.join('\n')+'\n');
  // PNG demuxer defaults to 25 fps; specify the time base per image for accurate 30 fps durations.
  const concat=list.map(l=>l.startsWith("file ")?l+'\noption framerate 30':l).join('\n')+'\n';
  await writeFile(dir+'/list.txt',concat);
  run(['-f','concat','-safe','0','-i',dir+'/list.txt','-vf','fps=30','-frames:v',String(last),'-c:v','libx264','-preset','fast','-crf','19','-pix_fmt','yuv420p','-threads','4',dir+'/scene.mp4']);
  console.log('Scene '+(i+1)+' layout OK: '+plan[i].duration+'s');
 }
} finally{await chrome.close();server.close()}
