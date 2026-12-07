import {spawnSync} from 'node:child_process';
import {mkdir,readFile,writeFile,link,rm} from 'node:fs/promises';
import {resolve} from 'node:path';
import {serve,launch} from './cdp.mjs';
const root=resolve(new URL('..',import.meta.url).pathname);
const plan=JSON.parse(await readFile(root+'/build/timing.json'));
const story=JSON.parse(await readFile(root+'/storyboard.json'));
const server=await serve(root),chrome=await launch();
const command=(args)=>{const p=spawnSync(process.env.FFMPEG || process.env.HOME+'/.local/bin/ffmpeg',['-hide_banner','-loglevel','error','-y',...args],{stdio:'inherit'});if(p.status!==0)throw Error('ffmpeg failed');};
try{
 const page=await chrome.newPage(1920,1080);
 const requested=process.argv.slice(2).map(Number);
 for(let i=0;i<plan.length;i++){
  if(requested.length&&!requested.includes(i+1))continue;
  const dir=root+'/build/scene-'+String(i+1).padStart(2,'0');
  await rm(dir,{recursive:true,force:true});await mkdir(dir,{recursive:true});
  await page.goto(server.url+'/scenes/scene.html?scene='+i);
  await page.eval('(async()=>{for(let i=0;i<3000&&!window.__ready;i++)await new Promise(r=>setTimeout(r,20));if(!window.__ready)throw Error("not ready");return true})()');
  const reveals=story[i].reveals.filter(t=>t>0);
  if(reveals.some(t=>plan[i].duration-t-.55<2))throw Error('Reveal hold too short scene '+(i+1));
  let last;
  const check=(boxes)=>{
    for(const b of boxes)if(b.x<95||b.x+b.w>1825||b.y<40||b.y+b.h>750||(b.maxW&&b.w>b.maxW))throw Error('Text outside safe region: '+JSON.stringify(b));
    for(let j=0;j<boxes.length;j++)for(let k=j+1;k<boxes.length;k++){
      const a=boxes[j],b=boxes[k];if(Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x)>2&&Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y)>4)throw Error('Text overlap: '+a.str+' / '+b.str);
    }
  };
  for(let f=0;f<plan[i].frames;f++){
    const t=f/30,path=dir+'/frame-'+String(f).padStart(4,'0')+'.png';
    const changing=f===0||reveals.some(r=>t>=r&&t<=r+.55+1/30);
    if(changing){const png=await page.frame(t);check(await page.eval('window.__boxes'));await writeFile(path,png);last=path;}
    else await link(last,path);
  }
  await writeFile(dir+'/qa-settled.png',await page.frame(plan[i].duration-1/30));check(await page.eval('window.__boxes'));
  command(['-framerate','30','-i',dir+'/frame-%04d.png','-frames:v',String(plan[i].frames),'-c:v','libx264','-preset','fast','-crf','19','-pix_fmt','yuv420p','-threads','4',dir+'/scene.mp4']);
  console.log('Scene '+(i+1)+' layout and reveal holds OK, '+plan[i].duration+'s');
 }
}finally{await chrome.close();server.close();}
