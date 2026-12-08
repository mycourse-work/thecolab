// Native Canvas scenes in the FAC visual language. No external assets or SVG.
// Reserve the lower half for native phone captions + controls, including when paused.
import {W,H,C,T,drawWrapped,wrapLines,drawSceneHeading,paper,card,
  lessonTag,drawSplitPlate,drawPlateCover,IMG,badgeCircle,rv,getCtx} from '../lib/engine.js';

const color = (label) => /wrong|not supported|stiff|keep out|missing|unsure/i.test(label) ? C.bad : C.acc;
const fill = (label) => /wrong|not supported|keep out|missing|unsure/i.test(label) ? C.badSoft : C.surf;
function heading(s,lt,spec,o={}) {
  if(o.split) T('AI FOR KIWIFRUIT · MODULE '+spec.lesson,o.x,58,{px:44,w:700,color:C.muted,bg:C.bg});
  else T('AI FOR KIWIFRUIT · MODULE '+spec.lesson,100,58,{px:44,w:700,color:C.muted,bg:C.bg});
  return drawSceneHeading(s.heading,lt,{x:o.x??100,y:142,px:o.px??72,maxW:o.maxW??1720});
}
function block(item,x,y,w,h,lt,at=0) {
  const [label,body]=item;
  const active=lt>=at;
  const bg=active?fill(label):C.surf2;
  const box={x,y,w,h};
  card(x,y,w,h,{fill:bg,stroke:active?color(label):C.line2,railColor:color(label),railW:12,lw:active?4:2.5});
  T(label,x+42,y+60,{px:50,w:700,color:color(label),bg,container:box});
  drawWrapped(body,x+42,y+111,w-84,{px:54,lh:60,w:500,color:C.ink,bg,container:box});
}
function paperScene(s,lt,D,spec) {
  paper(lt,false);const top=heading(s,lt,spec)+6;
  const n=s.items.length;
  if(n===2) {
    s.items.forEach((it,i)=>block(it,160,top+i*181,1600,165,lt,i?D*.43:0));
  } else {
    s.items.forEach((it,i)=>{
      const y=top+i*122,b={x:160,y,w:1600,h:107};
      const active=lt>=i*D/3;
      card(b.x,b.y,b.w,b.h,{fill:C.surf,stroke:active?C.acc:C.line2,railColor:C.acc,lw:active?4:2.5});
      badgeCircle(238,y+53,32,active?'tick':'doc',C.acc,0.86+0.14*rv(lt,i*D/3,0.4));
      T(it[0],310,y+70,{px:52,w:700,color:C.acc,bg:C.surf,container:b});
      T(it[1],680,y+70,{px:54,w:500,color:C.ink,bg:C.surf,container:b});
    });
  }
}
function compareScene(s,lt,D,spec) {
  paper(lt,false);const top=heading(s,lt,spec)+6;
  s.items.forEach((it,i)=>{
    const x=100+i*880,y=top,w=840,h=365,b={x,y,w,h};
    const active=i===0||lt>D*.32;
    const bad=/wrong|not supported|stiff|keep out/i.test(it[0]);
    const c=bad?C.bad:C.acc, bg=bad?C.badSoft:C.surf;
    card(x,y,w,h,{fill:bg,stroke:active?c:C.line2,lw:active?4:2.5,railColor:c,railW:14});
    T(it[0],x+48,y+85,{px:60,fam:'P',w:500,color:c,bg,container:b});
    const k=0.80+0.2*rv(lt,i?D*.32:0,0.55);
    drawWrapped(it[1],x+48,y+172,w-96,{px:60,lh:72,w:500,color:C.ink,bg,container:b,alpha:k});
  });
}
function docScene(s,lt,D,spec) {
  paper(lt,false);const top=heading(s,lt,spec)+6;
  const b={x:150,y:top,w:1620,h:362};
  card(b.x,b.y,b.w,b.h,{fill:C.surf,stroke:C.line,lw:3,r:16});
  const c=getCtx();
  s.items.forEach((it,i)=>{
    const y=top+10+i*172, active=lt>=i*D*.35;
    T(it[0],208,y+52,{px:50,w:700,color:C.acc,bg:C.surf,container:b});
    drawWrapped(it[1],208,y+128,1504,{px:54,lh:60,color:C.ink,bg:C.surf,container:b});
    c.save();c.fillStyle=active?C.sky:C.line2;c.fillRect(208,y+72,active?240*rv(lt,i*D*.35,0.5):160,5);c.restore();
    if(!i){c.save();c.fillStyle=C.line2;c.fillRect(208,y+156,1504,3);c.restore();}
  });
}
function splitScene(s,lt,D,spec) {
  paper(lt,false);
  const iw=drawSplitPlate(s.plate || spec.plate,s.crop ?? (spec.lesson===5?[0.02,0,0.62,1]:spec.lesson===3?[0.01,0,0.80,1]:[0,0,1,1]),lt,D,0.37);
  const x=iw+64,w=W-x-100,top=heading(s,lt,spec,{x,px:68,maxW:w,split:true})+6;
  s.items.forEach((it,i)=>block(it,x,top+i*200,w,190,lt,i?D*.38:0));
}
function endScene(s,lt,D,spec) {
  paper(lt,false); const top=heading(s,lt,spec)+6;
  s.items.forEach((it,i)=>{
    const y=top+i*122,b={x:160,y,w:1600,h:107},active=lt>=i*D*.2;
    card(b.x,b.y,b.w,b.h,{fill:C.surf,stroke:active?C.acc:C.line2,railColor:C.acc,lw:active?4:2.5});
    badgeCircle(238,y+53,32,active&&!/missing|unsure/i.test(it[0])?'tick':'doc',C.acc,0.88+0.12*rv(lt,i*D*.2,0.4));
    T(it[0],310,y+70,{px:52,w:700,color:C.acc,bg:C.surf,container:b});
    T(it[1],680,y+70,{px:54,w:500,color:C.ink,bg:C.surf,container:b});
  });
}
function heroScene(spec,lt,D) {
  const c=getCtx(); c.fillStyle=C.dark;c.fillRect(0,0,W,H);
  // Split plate keeps faces away from overlaid teaching copy even with captions on.
  const crop=spec.lesson===5?[.02,0,.7,1]:[0,0,1,1];
  const z=1+0.03*rv(lt,0,D),[sx,sy,sw,sh]=crop;
  drawPlateCover(IMG[spec.plate],sx+(sw-sw/z)/2,sy+(sh-sh/z)/2,sw/z,sh/z,1000,0,920,H);
  T('AI FOR KIWIFRUIT · MODULE '+spec.lesson,100,110,{px:44,w:700,color:C.accLine,bg:C.dark});
  c.fillStyle=C.sky;c.fillRect(100,140,165*rv(lt,0,.45),8);
  const lines=wrapLines(spec.title,840,86,500,'P');
  lines.forEach((line,i)=>T(line,100,265+i*97,{px:86,w:500,fam:'P',color:'#FFFFFF',bg:C.dark}));
  const y=265+(lines.length-1)*97+105;
  drawWrapped(spec.subtitle,100,y,835,{px:54,lh:65,color:'#E4F4FD',bg:C.dark});
}
export function makeScenes(spec) {
  const kinds={paper:paperScene,compare:compareScene,doc:docScene,split:splitScene,end:endScene};
  return spec.scenes.map((s)=>(beat,lt,D)=>{
    if(s.kind==='hero') heroScene(spec,lt,D);
    else kinds[s.kind](s,lt,D,spec);
  });
}
