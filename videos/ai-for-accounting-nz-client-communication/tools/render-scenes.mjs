import { spawnSync } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { serve, launch } from './cdp.mjs';
const root=resolve(new URL('..',import.meta.url).pathname);
const plan=JSON.parse(await readFile(root+'/build/timing.json'));
const story=JSON.parse(await readFile(root+'/storyboard.json'));
const server=await serve(root), chrome=await launch();
const command=(args)=>{const p=spawnSync('ffmpeg',['-hide_banner','-loglevel','error','-y',...args],{stdio:'inherit'});if(p.status!==0)throw Error('ffmpeg failed');};
const encoding=['-c:v','libx264','-preset','fast','-crf','19','-pix_fmt','yuv420p','-threads','4'];
try {
  const page=await chrome.newPage(1920,1080);
  const requested=process.argv.slice(2).filter(x=>x!=='--stills').map(Number);
  const stills=process.argv.includes('--stills');
  async function check(){
    const boxes=await page.eval('window.__boxes');
    for(const b of boxes)if(b.x<95||b.x+b.w>1825||b.y<20||b.y+b.h>750||(b.maxW&&b.w>b.maxW))throw Error('Text outside safe region: '+JSON.stringify(b));
    for(let j=0;j<boxes.length;j++)for(let k=j+1;k<boxes.length;k++){
      const a=boxes[j],b=boxes[k];if(Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x)>2&&Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y)>4)throw Error('Text overlap: '+a.str+' / '+b.str);
    }
  }
  for(let i=0;i<plan.length;i++){
    if(requested.length&&!requested.includes(i+1))continue;
    const dir=root+'/build/scene-'+String(i+1).padStart(2,'0');await mkdir(dir,{recursive:true});
    await page.goto(server.url+'/scenes/scene.html?scene='+i);
    await page.eval('(async()=>{for(let i=0;i<3000&&!window.__ready;i++)await new Promise(r=>setTimeout(r,20));if(!window.__ready)throw Error("not ready");return true})()');
    // Render the 1.2s entrance, then hold until the first spoken check.
    const ticks=(story[i].tickAt||[]).map(t=>Math.ceil(t*30));
    const firstHold=ticks[0]??plan[i].frames;
    if(firstHold<37)throw Error('Tick starts before entrance finishes');
    for(const f of stills?[0,18,36]:Array.from({length:37},(_,f)=>f)){
      const png=await page.frame(f/30);
      if(f===0||f===18||f===36){await check();await writeFile(dir+'/phone-qa-'+f+'.png',png);}
      if(!stills)await writeFile(dir+'/phone-intro-'+String(f).padStart(3,'0')+'.png',png);
    }
    if(!stills)command(['-framerate','30','-i',dir+'/phone-intro-%03d.png','-vf','tpad=stop_mode=clone:stop_duration='+plan[i].duration,'-frames:v',String(firstHold),...encoding,dir+'/phone-intro.mp4']);
    const list=["file 'phone-intro.mp4'"];
    // Each narration-aligned tick gets a fresh encoded state; no freeze-frame
    // shortcut can make the final checkmarks appear during the entrance.
    for(let j=0;j<ticks.length;j++){
      const f=ticks[j],next=ticks[j+1]??plan[i].frames;
      if(next<=f||next>plan[i].frames)throw Error('Invalid tick timing');
      const png=await page.frame(f/30);await check();
      const name='phone-tick-'+j;await writeFile(dir+'/'+name+'.png',png);
      if(!stills){
        command(['-loop','1','-framerate','30','-i',dir+'/'+name+'.png','-frames:v',String(next-f),...encoding,dir+'/'+name+'.mp4']);
        list.push("file '"+name+".mp4'");
      }
    }
    if(!stills){
      await writeFile(dir+'/phone-list.txt',list.join('\n')+'\n');
      command(['-f','concat','-safe','0','-i',dir+'/phone-list.txt','-c','copy',dir+'/scene.mp4']);
    }
    console.log('Scene '+(i+1)+' layout OK, '+plan[i].duration+'s, '+ticks.length+' timed ticks');
  }
}finally{await chrome.close();server.close();}
