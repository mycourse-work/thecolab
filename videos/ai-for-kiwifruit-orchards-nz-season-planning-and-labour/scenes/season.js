// Code-drawn orchard planning panels using the FAC canvas engine.
import {W,H,C,T,drawWrapped,wrapLines,card,paper,getCtx,drawPlateCover,IMG,rv} from '../lib/engine.js';
const spec = await fetch('./scenes/spec.json').then(r=>r.json());
export const PLATES = ['weather','roster','induction'];
const chapter = i => i < 7 ? 'WEATHER & ORCHARD WORK' : i < 12 ? 'SEASONAL STAFF' : i < 15 ? 'INDUCTION & SAFETY' : 'SEASON PLANNING & LABOUR';
function draw(s,i,lt,D){
  paper(lt,false);
  const c=getCtx(), photo=s.plate;
  const x=110, right=photo?1020:1810;
  if(photo){
    // Restore the original plate ratio with a cover crop. Native captions have a clear lower area.
    drawPlateCover(IMG[photo],photo==='induction'?0.25:0,0,photo==='induction'?0.75:1,1,1045,0,875,H);
  } else {
    c.fillStyle=C.paperWarm;c.fillRect(1045,580,875,500);
    c.fillStyle=C.line;c.fillRect(1110,645,700,5);
    c.fillRect(1110,715,500,5);
    c.fillRect(1110,785,600,5);
  }
  T(chapter(i),x,92,{px:44,w:700,color:C.acc,bg:C.bg});
  c.fillStyle=C.sky;c.fillRect(x,118,Math.max(10,180*rv(lt,0,.55)),8);
  const head=wrapLines(s.heading,right-x,80,500,'P');
  head.forEach((line,j)=>T(line,x,218+j*86,{px:80,w:500,fam:'P',color:C.ink,bg:C.bg}));
  const top=235+(head.length-1)*86;
  // The text is static and entirely within title-safe space; the rail animates.
  const cards=s.cards||[[s.label,s.body]];
  const gapX=32;
  const cardW=(right-x-(cards.length-1)*gapX)/cards.length;
  cards.forEach(([label,body],j)=>{
    const box={x:x+j*(cardW+gapX),y:top+20,w:cardW,h:550-top-35};
    const wrong=/changed rule/i.test(label);
    const gap=/missing|uncovered|not confirmed/i.test(body);
    const ac=wrong?C.bad:gap?C.warn:C.acc;
    const fill=wrong?C.badSoft:gap?C.warnSoft:C.surf;
    card(box.x,box.y,box.w,box.h,{fill,stroke:wrong?C.bad:gap?C.warn:C.line2,railColor:ac,railW:12,lw:3});
    c.fillStyle=ac;
    c.fillRect(box.x+12,box.y+12,Math.min(box.w-24,(box.w-24)*rv(lt,.3+j*.22,.65)),5);
    T(label,box.x+38,box.y+66,{px:48,w:700,color:ac,bg:fill,container:box});
    drawWrapped(body,box.x+38,box.y+138,box.w-76,{px:54,lh:62,w:500,color:C.ink,bg:fill,container:box});
  });
  // A soft rule under the teaching panel marks the current chapter without hiding controls.
  if(!photo){
    // Separate the status from the manager action, with an evolving document mark.
    c.fillStyle=C.acc;c.fillRect(x,575,Math.max(8,(right-x)*rv(lt,.2,.65)),7);
  }
}
export const SCENES=spec.map((s,i)=>(beat,lt,D)=>draw(s,i,lt,D));
