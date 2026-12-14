// Word-aligned instructional scenes. Content is confined to the upper canvas:
// the native caption cue line and player controls have a clean, empty region.
import {C,W,H,IMG,getCtx,T,card,wrapLines,rv} from '../lib/engine.js';
export const PLATES = ['records','reports','canopy'];
const chapters=['01 / Orchard records','02 / Grower & packhouse','03 / Photo notes','04 / Review'];
const plates=['records','reports','canopy','records'];
const amber='#713B08';
const amberFill='#FFF0DB';
const blue='#035C88';
const green='#155E3B';
const red='#93251A';
const norm=s=>String(s).toLowerCase().replace(/[^a-z0-9]/g,'');
function startAt(beat,phrase,copy){
  if(!phrase) return 0;
  const words=phrase.split(/\s+/).map(norm).filter(Boolean), local=beat.localWords;
  const i=local.findIndex((_,j)=>words.every((w,k)=>local[j+k]&&norm(local[j+k].w)===w));
  if(i<0)throw new Error('Missing speech cue: '+phrase+' in beat '+beat.idx);
  // Preserve the minimum full-opacity reading hold if the cue arrives late.
  const count=copy.trim().split(/\s+/).length;
  const hold=Math.max(2,.3*count);
  return Math.max(0,Math.min(local[i].s-.15,beat.dur-hold-.38));
}
function reveal(beat,t,phrase,copy){
  const at=startAt(beat,phrase,copy);
  return at===0?1:rv(t,at,.38);
}
function paper(chapter){
 const ctx=getCtx();ctx.fillStyle=C.bg;ctx.fillRect(0,0,W,H);
 // A restrained accent at the top tracks the chapter without a player-like progress bar.
 ctx.fillStyle=C.acc;ctx.fillRect(120,32,152,8);
 T(chapters[chapter],120,100,{px:54,w:700,color:blue});
}
function heading(title,chapter,{maxW=1680,px=100}={}){
 paper(chapter);
 const lines=Array.isArray(title)?title:wrapLines(title,maxW,px,500,'P');
 lines.forEach((line,i)=>T(line,120,205+i*px*1.08,{px,w:500,fam:'P'}));
}
function palette(mode){
 if(mode==='warn')return [amber,amberFill];
 if(mode==='good')return [green,C.goodSoft];
 if(mode==='bad')return [red,C.badSoft];
 return [blue,C.surf];
}
function platePhoto(chapter){
 const ctx=getCtx(), im=IMG[plates[chapter]], w=810,h=w*im.naturalHeight/im.naturalWidth;
 const x=990,y=48+(552-h)/2;
 ctx.drawImage(im,x,y,w,h); // full frame, no crop
}
function plateScene(chapter,title,items){
 return (b,t)=>{
  heading(title,chapter,{maxW:820,px:86});platePhoto(chapter);
  let y=Array.isArray(title)?342:276;
  for(const [label,phrase] of items){
   const a=reveal(b,t,phrase,label),ctx=getCtx();
   if(a>.01){
    const dy=(1-a)*11;
    ctx.globalAlpha=a;ctx.fillStyle=blue;ctx.fillRect(120,y+dy+21,16,16);ctx.globalAlpha=1;
    T(label,159,y+dy+34,{px:58,w:600,alpha:a});
   }
   y+=76;
  }
 };
}
function row(b,t,x,y,w,label,value,mode,phrase,{h=90,px=56}={}){
 const a=reveal(b,t,phrase,label+' '+value);if(a<=.01)return;
 const dy=(1-a)*12,[col,fill]=palette(mode);
 card(x,y+dy,w,h,{fill,railColor:col,shadow:false,alpha:a,r:13});
 T(label,x+38,y+dy+h/2,{px,baseline:'middle',w:600,alpha:a,bg:fill});
 if(value)T(value,x+w-38,y+dy+h/2,{px,align:'right',baseline:'middle',w:700,alpha:a,bg:fill,color:col});
}
function table(chapter,title,rows){
 return (b,t)=>{
  heading(title,chapter);
  const h=rows.length===4?72:90,g=rows.length===4?7:9;
  rows.forEach((r,i)=>row(b,t,120,246+i*(h+g),1680,...r,{h,px:rows.length===4?53:58}));
 };
}
function block(b,t,v,x,y,w,h){
 const copy=v.label+' '+v.lines.join(' '),a=reveal(b,t,v.phrase,copy);
 if(a<=.01)return;
 const yy=y+(1-a)*14,[col,fill]=palette(v.mode);
 card(x,yy,w,h,{alpha:a,fill,railColor:col,r:18,shadow:false});
 T(v.label,x+35,yy+66,{px:56,w:700,color:col,alpha:a,bg:fill});
 v.lines.forEach((s,j)=>T(s,x+35,yy+145+j*69,{px:60,w:550,alpha:a,bg:fill}));
}
function columns(chapter,title,left,right){
 return (b,t)=>{
  heading(title,chapter);block(b,t,left,120,259,815,285);block(b,t,right,985,259,815,285);
 };
}
function flow(chapter,title,steps){
 return (b,t)=>{
  heading(title,chapter);
  steps.forEach((r,i)=>block(b,t,{label:r[0],lines:r.slice(1,-1),phrase:r.at(-1)},120+i*568,259,543,285));
 };
}
function notebook(b,t){
 heading('Practice: from a notebook',0);
 const n=reveal(b,t,'practice note','Original note Block A checked ties Repair booked for later');
 if(n>.01){
  const y=259+(1-n)*14;
  card(120,y,815,285,{alpha:n,fill:C.surf,railColor:blue,r:18,shadow:false});
  T('Original note',155,y+66,{px:56,w:700,color:blue,bg:C.surf,alpha:n});
  T('Block A: checked ties',155,y+145,{px:60,w:550,bg:C.surf,alpha:reveal(b,t,'block A','Block A checked ties')});
  T('Repair booked for later',155,y+214,{px:60,w:550,bg:C.surf,alpha:reveal(b,t,'repair booked','Repair booked for later')});
 }
 const a=reveal(b,t,'tidy record','Block A Structured record Ties checked Done Repair booked Planned');
 if(a>.01){
  const yy=259+(1-a)*14;
  card(985,yy,815,285,{alpha:a,fill:C.surf,railColor:blue,r:18,shadow:false});
  T('Block A / structured record',1020,yy+66,{px:50,w:700,color:blue,alpha:a,bg:C.surf});
  const row1=reveal(b,t,'keep each action','Ties checked Done');
  const row2=reveal(b,t,'including the work','Repair booked Planned');
  // The parent card remains; the actual records arrive in time with the explanation.
  const draw=(label,status,y,mode,a)=>{
   if(a<=.01)return;
   const [col,fill]=palette(mode);
   card(1018,y,750,66,{alpha:a,fill,shadow:false,r:8,stroke:'none'});
   T(label,1040,y+33,{px:52,w:600,baseline:'middle',bg:fill,alpha:a});
   T(status,1746,y+33,{px:52,w:700,baseline:'middle',align:'right',bg:fill,color:col,alpha:a});
  };
  draw('Ties checked','Done',yy+101,'good',row1);
  draw('Repair booked','Planned',yy+183,'warn',row2);
 }
}
function correction(b,t){
 heading('Planned stays planned',0);
 block(b,t,{label:'Wrong draft',lines:['Repairs completed'],mode:'bad'},120,259,815,285);
 block(b,t,{label:'Corrected record',lines:['Repair booked','Status: planned'],mode:'good',phrase:'change that row'},985,259,815,285);
}
function sprayRule(b,t){
 heading('Check the source',0);
 const [col,fill]=palette('warn');
 card(120,246,1680,137,{fill,railColor:col,r:16,shadow:false});
 T('Never ask AI for:',158,302,{px:58,w:700,color:col,bg:fill});
 T('Spray rates, withholding periods or label rules',158,363,{px:58,w:650,color:col,bg:fill});
 const checks=[
  {label:['Actual label'],phrase:'actual label'},
  {label:['Orchard spray plan'],phrase:'spray plan'},
  {label:['Approved source','Responsible person'],phrase:'approved source'}
 ];
 checks.forEach((v,i)=>{
  const a=reveal(b,t,v.phrase,v.label.join(' '));if(a<=.01)return;
  const x=120+i*568,y=399+(1-a)*12;
  card(x,y,543,145,{alpha:a,fill:C.surf,railColor:blue,r:14,shadow:false});
  const baseline=v.label.length===1?y+73:y+45;
  v.label.forEach((line,j)=>T(line,x+272,baseline+j*55,{px:51,w:700,color:blue,bg:C.surf,baseline:'middle',align:'center',alpha:a}));
 });
}
function tools(b,t){
 heading('Organise. Then check.',0);
 // Vendor names are equally-sized examples, as required by the course.
 const a=reveal(b,t,'chatgpt','ChatGPT, Claude, Microsoft Copilot');
 T('ChatGPT  •  Claude  •  Microsoft Copilot',120,282,{px:58,w:650,color:blue,alpha:a});
 const left={label:'Organise',lines:['Put the material','in order'],phrase:'organise the material'};
 const right={label:'Check',lines:['Compare every draft','with the evidence'],phrase:'compare every draft'};
 [left,right].forEach((v,i)=>{
  const a=reveal(b,t,v.phrase,v.label+' '+v.lines.join(' '));if(a<=.01)return;
  const x=120+i*865,y=322+(1-a)*12;
  card(x,y,815,222,{alpha:a,fill:C.surf,railColor:blue,shadow:false,r:16});
  T(v.label,x+35,y+56,{px:54,w:700,color:blue,bg:C.surf,alpha:a});
  v.lines.forEach((line,j)=>T(line,x+35,y+128+j*57,{px:55,w:600,bg:C.surf,alpha:a}));
 });
}
function recap(b,t){
 heading('Make the evidence easy to find',3);
 const steps=[
  ['Keep','Save the','source','save the source'],
  ['Mark','Show what','is missing','mark whats missing'],
  ['Check','Every line','with your team','check every line']
 ];
 steps.forEach((r,i)=>block(b,t,{label:r[0],lines:r.slice(1,-1),phrase:r.at(-1)},120+i*568,259,543,285));
}
export const SCENES=[
 plateScene(0,'Where do you begin?',[['Notes in your pocket','notes in your pocket'],['Photos on your phone','photos on your phone'],['A report in your inbox','a report in your inbox']]),
 tools,
 notebook,
 table(0,'Ask for a table',[['Use the source','Make a table','neutral',null],['Keep words and dates','As supplied','neutral','keep your words'],['Separate the work','Done or planned','neutral','separate completed work'],['Flag uncertain details','Check needed','warn','flag anything']]),
 correction,
 table(0,'Practice spray diary draft',[['Block','Block A','neutral',null],['Date','Not recorded','warn','field is blank'],['Weather note','Check needed','warn','mark it for checking']]),
 sprayRule,
 flow(0,'Keep a traceable record',[['Source','Original','notes',null],['Draft','Corrected','entries','transfer the corrected entries'],['Record','Your usual','orchard log','orchards usual record']]),
 plateScene(1,'Start with the report',[['Make a reading list','reading list'],['Keep the report open','report open beside']]),
 table(1,'Ask for source-linked notes',[['Issue date','Page or section','neutral','issue date'],['Result, units and limits','Keep context','neutral','reported result'],['Flag unseen pages','Not seen','warn','tell the tool']]),
 columns(1,'One word changes the meaning',{label:'Practice report',lines:['Provisional result','Final report to come'],phrase:'provisional result'},{label:'Wrong summary',lines:['Final result'],mode:'bad',phrase:'the tool writes'}),
 table(1,'Check each reported result',[['Read the cited page','Find the result','neutral','read each cited page'],['Block, period and units','Check against page','neutral','check the block'],['Provisional result','Label provisional','neutral','keep provisional results'],['Missing information','Not supplied','warn','if information is missing']]),
 columns(1,'Share less with AI',{label:'Keep private',lines:['Names and business','details, sensitive figures'],mode:'warn',phrase:'look for names'},{label:'Practice material',lines:['Public report','Clean sample'],mode:'good',phrase:'practise on public'}),
 plateScene(2,['Turn a photo','into a note'],[['What can you see?','photographed a vine canopy'],['What is unclear?','what belongs']]),
 table(2,'Give the photo its context',[['Date and location','From your notes','neutral','your own date'],['Visible details','Describe, do not infer','neutral','visible details'],['Questions for follow-up','List questions','neutral','questions for follow-up'],['Unclear detail','Mark uncertainty','warn','it should say']]),
 columns(2,'Describe, do not diagnose',{label:'Visible',lines:['Leaves and gaps','Shoot below canopy'],mode:'good',phrase:'show leaves and gaps'},{label:'Not established',lines:['Cause or diagnosis','Treatment'],mode:'warn',phrase:'diagnosis'}),
 table(2,'Review the photo note',[['Compare words with photo','Check for accuracy','neutral','compare the words'],['Keep the dated original','Keep private','neutral','keep the dated original'],['Remove unsupported claims','Edit the draft','warn','remove unsupported claims'],['Uncertain observations','Ask the right person','warn','send uncertain observations']]),
 recap
];
