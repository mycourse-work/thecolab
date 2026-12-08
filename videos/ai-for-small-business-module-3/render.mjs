import {serve,launch} from './tools/cdp.mjs';
import {writeFile,mkdir,readFile} from 'node:fs/promises';
import {spawn} from 'node:child_process';
import {resolve} from 'node:path';
const dir=resolve(new URL('.',import.meta.url).pathname);
const root=resolve(dir,'../..');
const timeline=JSON.parse(await readFile(dir+'/out/timeline.json','utf8'));
const srv=await serve(root), chrome=await launch();
const page=await chrome.newPage(1920,1080);
const path='videos/ai-for-small-business-module-3';
let ff;
try{
 await page.goto(srv.url+'/'+path+'/index.html');
 await page.eval('(async()=>{for(let i=0;i<500&&!window.__ready;i++)await new Promise(r=>setTimeout(r,50));if(!window.__ready)throw Error("not ready");return true})()');
 await mkdir(dir+'/out/stills',{recursive:true});
 const frames=Math.round(timeline.duration*30);
 const stillMode=process.argv.includes('--stills');
 if(stillMode){
   for(const [i,s] of timeline.scenes.entries()){
     for(const [j,t] of [s.start+.02,s.times[0]+.55,s.times[1]+.55,Math.min(s.end-.05,s.times[1]+1.8)].entries()){
       await writeFile(dir+'/out/stills/'+String(i).padStart(2,'0')+'-'+j+'.png',await page.frame(t));
       const b=await page.eval('window.__boxes');
       for(const x of b){if(x.x<100||x.x+x.w>1820||x.y<90||x.y+x.h>805||x.maxW&&x.w>x.maxW+1)throw Error('layout '+JSON.stringify(x));}
       for(let k=0;k<b.length;k++)for(let l=k+1;l<b.length;l++){const a=b[k],c=b[l];if(Math.min(a.x+a.w,c.x+c.w)-Math.max(a.x,c.x)>2&&Math.min(a.y+a.h,c.y+c.h)-Math.max(a.y,c.y)>4)throw Error('overlap '+a.str+' '+c.str);}
     }
   }
   console.log('56 stills: layout bounds and overlap OK');
 }else{
   ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-c:v','png','-i','-','-c:v','libx264','-preset','fast','-crf','19','-pix_fmt','yuv420p',dir+'/out/picture.mp4'],{stdio:['pipe','inherit','inherit']});
   let key='',png;
   for(let n=0;n<frames;n++){
     const t=n/30,i=Math.max(0,timeline.scenes.findLastIndex(s=>s.start<=t)),s=timeline.scenes[i];
     let k=i+':'+s.times.map(x=>t<=x?'off':t>=x+.48?'on':n).join(':');
     if(k!==key){png=await page.frame(t);key=k}
     if(!ff.stdin.write(png))await new Promise(r=>ff.stdin.once('drain',r));
     if(n%600===0)console.log(n+'/'+frames);
   }
   ff.stdin.end();const rc=await new Promise(r=>ff.on('close',r));if(rc!==0)throw Error('ffmpeg '+rc);
 }
}finally{await chrome.close();srv.close();}
