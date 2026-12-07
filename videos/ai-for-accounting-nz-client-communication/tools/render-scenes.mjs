import { spawnSync } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { serve, launch } from './cdp.mjs';
const root=resolve(new URL('..',import.meta.url).pathname);
const plan=JSON.parse(await readFile(root+'/build/timing.json'));
const server=await serve(root), chrome=await launch();
const command=(args)=>{const p=spawnSync('ffmpeg',['-hide_banner','-loglevel','error','-y',...args],{stdio:'inherit'});if(p.status!==0)throw Error('ffmpeg failed');};
try {
  const page=await chrome.newPage(1920,1080);
  const requested=process.argv.slice(2).map(Number);
  for(let i=0;i<plan.length;i++){
    if(requested.length&&!requested.includes(i+1))continue;
    const dir=root+'/build/scene-'+String(i+1).padStart(2,'0');await mkdir(dir,{recursive:true});
    await page.goto(server.url+'/scenes/scene.html?scene='+i);
    await page.eval('(async()=>{for(let i=0;i<3000&&!window.__ready;i++)await new Promise(r=>setTimeout(r,20));if(!window.__ready)throw Error("not ready");return true})()');
    // Render 1.2 s of animated entrances at 30 fps; nothing moves after that.
    for(let f=0;f<=36;f++){
      const png=await page.frame(f/30);
      if(f===0||f===18||f===36){
        const boxes=await page.eval('window.__boxes');
        for(const b of boxes)if(b.x<192-1||b.x+b.w>1728+1||b.y<100||b.y+b.h>490||(b.maxW&&b.w>b.maxW))throw Error('Text outside safe region: '+JSON.stringify(b));
        for(let j=0;j<boxes.length;j++)for(let k=j+1;k<boxes.length;k++){
          const a=boxes[j],b=boxes[k];if(Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x)>2&&Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y)>4)throw Error('Text overlap: '+a.str+' / '+b.str);
        }
        await writeFile(dir+'/qa-'+f+'.png',png);
      }
      await writeFile(dir+'/frame-'+String(f).padStart(3,'0')+'.png',png);
    }
    command(['-framerate','30','-i',dir+'/frame-%03d.png','-vf','tpad=stop_mode=clone:stop_duration='+plan[i].duration,'-frames:v',String(plan[i].frames),'-c:v','libx264','-preset','fast','-crf','19','-pix_fmt','yuv420p','-threads','4',dir+'/scene.mp4']);
    console.log('Scene '+(i+1)+' layout OK, '+plan[i].duration+'s');
  }
}finally{await chrome.close();server.close();}
