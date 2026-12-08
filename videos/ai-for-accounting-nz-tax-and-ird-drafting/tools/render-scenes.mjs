import {spawnSync} from 'node:child_process';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {serve,launch} from './cdp.mjs';
const root=resolve(new URL('..',import.meta.url).pathname);
const plan=JSON.parse(await readFile(root+'/build/timing.json'));
const story=JSON.parse(await readFile(root+'/storyboard.json'));
const beats=JSON.parse(await readFile(root+'/vo/beats.json'));
const heroes=JSON.parse(await readFile(root+'/vo/hero-beats.json'));
const server=await serve(root),chrome=await launch();
const command=args=>{const p=spawnSync(process.env.FFMPEG || `${process.env.HOME}/.local/bin/ffmpeg`,['-hide_banner','-loglevel','error','-y',...args],{stdio:'inherit'});if(p.status!==0)throw Error('ffmpeg failed: '+JSON.stringify({status:p.status,signal:p.signal,error:p.error?.message}))};
function contrast(hex1,hex2){
 const l=h=>{const p=h.slice(1).match(/../g).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return p[0]*.2126+p[1]*.7152+p[2]*.0722};
 const a=l(hex1),b=l(hex2);return (Math.max(a,b)+.05)/(Math.min(a,b)+.05);
}
try{
 const page=await chrome.newPage(1920,1080);
 const request=process.argv.slice(2).map(Number);
 for(let i=0;i<plan.length;i++){
  if(request.length&&!request.includes(i+1))continue;
  const dir=root+'/build/scene-'+String(i+1).padStart(2,'0');await mkdir(dir,{recursive:true});
  await page.goto(server.url+'/scenes/scene.html?scene='+i);
  await page.eval('(async()=>{for(let i=0;i<2000&&!window.__ready;i++)await new Promise(r=>setTimeout(r,20));if(!window.__ready)throw Error("not ready");return true})()');
  const points=new Set([0,plan[i].frames-1]);
  for(const b of [heroes[i],...beats[i],...(story[i].detail?[story[i].detailBeat]:[])])for(let f=Math.round(b*30);f<=Math.round(b*30)+12;f++)if(f<plan[i].frames)points.add(f);
  const frames=[...points].sort((a,b)=>a-b);let list=[];
  for(let j=0;j<frames.length;j++){
   const f=frames[j],png=await page.frame(f/30);
   const boxes=await page.eval('window.__boxes');
   if(!boxes.some(b=>b.str===story[i].hero))throw Error('Missing banner at S'+(i+1)+' frame '+f);
   for(const b of boxes){if(contrast(b.color,b.bg)<4.5)throw Error('Low contrast '+JSON.stringify(b));if(b.x<95||b.x+b.w>1825||b.y<100||b.y+b.h>750||(b.maxW&&b.w>b.maxW)||b.h<48)throw Error('Text outside safe region '+JSON.stringify(b));}
   for(let a=0;a<boxes.length;a++)for(let b=a+1;b<boxes.length;b++){const x=boxes[a],y=boxes[b];if(Math.min(x.x+x.w,y.x+y.w)-Math.max(x.x,y.x)>2&&Math.min(x.y+x.h,y.y+y.h)-Math.max(x.y,y.y)>4)throw Error('Text overlap '+x.str+' / '+y.str);}
   const name='frame-'+String(f).padStart(4,'0')+'.png';
   await writeFile(dir+'/'+name,png);
   list.push("file '"+name+"'","duration "+((frames[j+1]??plan[i].frames)-f)/30);
  }
  list.push("file 'frame-"+String(frames.at(-1)).padStart(4,'0')+".png'");
  await writeFile(dir+'/frames.txt',list.join('\n')+'\n');
  command(['-f','concat','-safe','0','-i',dir+'/frames.txt','-vf','fps=30','-frames:v',String(plan[i].frames),'-c:v','libx264','-preset','fast','-crf','18','-pix_fmt','yuv420p','-threads','4',dir+'/scene.mp4']);
  console.log('Scene '+(i+1)+' safe text boxes, '+plan[i].duration.toFixed(2)+'s');
 }
}finally{await chrome.close();server.close()}
