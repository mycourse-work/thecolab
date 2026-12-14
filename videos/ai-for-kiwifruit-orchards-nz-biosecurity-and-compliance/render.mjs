import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {spawn} from 'node:child_process'
import {resolve} from 'node:path'
import {serve,launch} from './tools/cdp.mjs'
const root=resolve(new URL('.',import.meta.url).pathname);
const tl=JSON.parse(readFileSync(root+'/out/timeline.json','utf8'));
const out=root+'/out';
const srv=await serve(root);const chrome=await launch();
let ff;
function issue(b){
  const errs=[];
  for(let i=0;i<b.length;i++){
    let x=b[i];
    if(x.x<120 || x.x+x.w>1830 || x.y<72 || x.y+x.h>505)errs.push('unsafe '+x.str);
    if(x.maxW && x.w>x.maxW)errs.push('wide '+x.str+': '+x.w);
    for(let j=0;j<i;j++){
      const y=b[j];
      const ox=Math.min(x.x+x.w,y.x+y.w)-Math.max(x.x,y.x),oy=Math.min(x.y+x.h,y.y+y.h)-Math.max(x.y,y.y);
      if(ox>4&&oy>4)errs.push('overlap '+x.str+' / '+y.str)
    }
  }
  return errs;
}
try {
  const page=await chrome.newPage(1920,1080);await page.goto(srv.url+'/stage.html');
  await page.eval('(async()=>{for(let i=0;i<3000&&!window.__ready;i++)await new Promise(r=>setTimeout(r,20));if(!window.__ready)throw Error("scene loading failed");return true})()');
  await page.eval('window.setTimeline('+JSON.stringify(tl)+')');
  mkdirSync(out+'/stills',{recursive:true});
  let faults=[];
  for(let i=0;i<tl.beats.length;i++){
    const b=tl.beats[i];
    for(let [label,lt] of [['start',0.03],['mid',b.dur/2],['settled',b.dur-0.12]]){
      let t=b.start+lt;
      let jpg=await page.eval('window.getFrame('+t+')');
      writeFileSync(out+'/stills/'+String(i+1).padStart(2,'0')+'-'+label+'.jpg',Buffer.from(jpg,'base64'));
      const boxes=await page.eval('window.__boxes');
      faults.push(...issue(boxes).map(v=>'Scene '+(i+1)+' '+label+' '+v));
    }
  }
  console.log(faults.length?faults.join('\n'):'Layout OK at 45 start/mid/settled frames');
  if(faults.length)throw Error('layout check failed');
  if(!process.argv.includes('--stills')){
    ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-threads','4','-preset','veryfast','-crf','21','-pix_fmt','yuv420p','-movflags','+faststart',out+'/picture.mp4'],{stdio:['pipe','inherit','inherit']})
    const closed=new Promise((ok,no)=>{ff.on('exit',c=>c?no(Error('ffmpeg exit '+c)):ok());ff.stdin.on('error',no)});
    const n=Math.round(30*tl.total);
    // The first 1.2 s of each scene are animated. The settled layout holds while progress rail advances.
    for(let i=0;i<tl.beats.length;i++){
      const b=tl.beats[i];
      const count=Math.round(30*b.dur);
      let jpg;
      for(let j=0;j<count;j++){
        if(j<=36) jpg=Buffer.from(await page.eval('window.getFrame('+(b.start+j/30+1e-6)+')'),'base64');
        if(!ff.stdin.write(jpg))await new Promise(r=>ff.stdin.once('drain',r));
      }
      console.log('Scene '+(i+1)+' / '+tl.beats.length+' rendered');
    }
    ff.stdin.end();await closed;
  }
}finally{
  if(ff&&ff.exitCode===null)ff.kill();
  await chrome.close();srv.close();
}
