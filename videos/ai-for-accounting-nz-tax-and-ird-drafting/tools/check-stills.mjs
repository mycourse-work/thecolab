import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {resolve} from 'node:path';
import {serve,launch} from './cdp.mjs';
const root=resolve(new URL('..',import.meta.url).pathname),plan=JSON.parse(await readFile(root+'/build/timing.json'));
const server=await serve(root),chrome=await launch();await mkdir(root+'/build/stills',{recursive:true});
try {
 const page=await chrome.newPage(1920,1080);
 for(let i=0;i<plan.length;i++){
  await page.goto(server.url+'/scenes/scene.html?scene='+i);
  await page.eval('(async()=>{for(let i=0;i<1000&&!window.__ready;i++)await new Promise(r=>setTimeout(r,20));if(!window.__ready)throw Error("not ready");return true})()');
  for(const [name,t] of [['start',0],['mid',plan[i].duration/2],['end',plan[i].duration-.04]]){
   const b=await page.frame(t);await writeFile(root+'/build/stills/'+String(i+1).padStart(2,'0')+'-'+name+'.png',b);
   const boxes=await page.eval('window.__boxes');
   for(const b of boxes){if(b.x<95||b.x+b.w>1825||b.y<100||b.y+b.h>750||(b.maxW&&b.w>b.maxW)||b.h<48)throw Error('Text outside safe region '+JSON.stringify(b));}
   for(let a=0;a<boxes.length;a++)for(let b=a+1;b<boxes.length;b++){const x=boxes[a],y=boxes[b];if(Math.min(x.x+x.w,y.x+y.w)-Math.max(x.x,y.x)>2&&Math.min(x.y+x.h,y.y+y.h)-Math.max(x.y,y.y)>4)throw Error('Text overlap '+x.str+' / '+y.str);}
  }
  console.log('Still check scene',i+1,'OK')
 }
}finally{await chrome.close();server.close()}
