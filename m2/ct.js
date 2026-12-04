/* ================= الشهادات الجديدة (المرحلة الأولى من الواجهة الجديدة) =================
   تحل محل شهادة حقيبة الصف القديمة: لا صورة ولا حروف أولى للطالب (يحل محلها ختم)، ولا اسم الدليل.
   أربعة قوالب (الإطار، الشريط، الملصق، الزخرفة) بثمانية ألوان، وفي الشهادة الواحدة ثلاثة ألوان لا أكثر:
   حبر النص، ولون القالب بدرجاته، ولون العلامة. كل نص يُحرَّر، ويُضغط على الشهادة فيُفتح حقله.
   التصدير: PNG وPDF للطالب، وPDF لشهادات الصف كله، وطباعتها. الإعدادات في BG.cert فتدخل في النسخة الاحتياطية.
   تُحقن بين علامتي ct في السكربت الرئيسي بعد حقيبة الصف، فتأخذ دوالها الثلاث مكان القديمة (bgVCerts وbgDrawCert وbgCertBlob). */
const CT=(()=>{
const W=2000,H=1414,F='"Alm Sans Arabic",Tahoma,sans-serif';
const ACC={
 violet:{n:'بنفسجي',m:'#6D28D9',t:'#EDE9FE',d:'#4C1D95',h:'#34D399',l:'#DDD6FE',k:'#1E1B4B',x:'#047857'},
 indigo:{n:'نيلي',m:'#1E1B4B',t:'#E7E5F2',d:'#1E1B4B',h:'#34D399',l:'#C9C6E8',k:'#1E1B4B',x:'#047857'},
 blue:{n:'أزرق',m:'#1F4FD6',t:'#DBEAFE',d:'#1E3A8A',h:'#38BDF8',l:'#BFDBFE',k:'#172554',x:'#1E3A8A'},
 teal:{n:'فيروزي',m:'#0F766E',t:'#CCFBF1',d:'#134E4A',h:'#34D399',l:'#99F6E4',k:'#042F2E',x:'#134E4A'},
 mint:{n:'زمردي',m:'#047857',t:'#D1FAE5',d:'#064E3B',h:'#34D399',l:'#A7F3D0',k:'#1E1B4B',x:'#064E3B'},
 gold:{n:'ذهبي',m:'#A16207',t:'#FEF3C7',d:'#713F12',h:'#E3B341',l:'#FDE68A',k:'#451A03',x:'#713F12'},
 maroon:{n:'عنابي',m:'#9F1239',t:'#FFE4E6',d:'#881337',h:'#E3B341',l:'#FECDD3',k:'#4C0519',x:'#881337'},
 slate:{n:'فحمي',m:'#334155',t:'#E2E8F0',d:'#1E293B',h:'#34D399',l:'#CBD5E1',k:'#0F172A',x:'#1E293B'}};
const TPL=[['frame','الإطار'],['band','الشريط'],['sticker','الملصق'],['star','الزخرفة']];
/* أشكال الملصقات السبعة (أسباب التشجيع) وختم النجمة */
const SH=['M32 4a28 28 0 1 1 0 56a28 28 0 0 1 0-56Z','M32 3l25 14.5v29L32 61 7 46.5v-29Z','M10 8h44a6 6 0 0 1 6 6v36a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6V14a6 6 0 0 1 6-6Z','M32 4L60 56H4Z',
 'M32 3l8 9 12-1 1 12 9 8-9 8-1 12-12-1-8 9-8-9-12 1-1-12-9-8 9-8 1-12 12 1Z','M12 6h40a4 4 0 0 1 4 4v50L32 50 8 60V10a4 4 0 0 1 4-4Z','M32 3C46 3 58 9 58 9V31C58 46 47 56 32 61C17 56 6 46 6 31V9C6 9 18 3 32 3Z'];
const BURST=SH[4],STAR='M12 3l2.4 5 5.6.6-4.2 3.8 1.2 5.6L12 15.2 7 18l1.2-5.6L4 8.6 9.6 8z';
const AYAH='﴿ وَقُل رَّبِّ زِدۡنِي عِلۡمٗا ﴾',AYAH_REF='[طه: 114]';
const AR_M=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const LBL={title:'العنوان',lead:'سطر التقديم',reason:'سبب المنح',dua:'سطر الدعاء',teacher:'اسم المعلم',school:'اسم المدرسة',date:'تاريخ المنح'};
const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
let INK,INK2,MINT,LINE,DEEP;

/* الإعدادات المحفوظة مع الحقيبة */
function C(){bgLoad();const c=BG.cert=Object.assign({tpl:'frame',accent:'violet',ayah:true,f:{}},BG.cert||{});c.f=c.f||{};
  if(!TPL.some(t=>t[0]===c.tpl))c.tpl='frame';if(!ACC[c.accent])c.accent='violet';return c}
const fmtDate=d=>`${d.getDate()} ${AR_M[d.getMonth()]} ${d.getFullYear()}`;
function fields(s,type){const c=C(),T=bgCT(type),f=c.f,cl=bgCls();
  const def=s?bgCertDef(s):T.def;
  return {title:f.title||T.title,lead:f.lead||T.lead,name:s?s.name:'اسم الطالب',reason:(s&&f['r:'+s.id])||def,
    dua:f.dua!=null&&f.dua!==''?f.dua:gzF('سائلين الله له التوفيق والسداد، وأن يجعل علمه نافعًا لدينه ووطنه','سائلين الله لها التوفيق والسداد، وأن يجعل علمها نافعًا لدينها ووطنها'),
    teacher:BG.teacher||'',school:BG.school||'',date:f.date||fmtDate(new Date()),tl:gzF('معلم المادة','معلمة المادة'),
    meta:`${BG_SUBJ[bgSubj].name}، الصف ${cl?FD_GRN[cl.grade]:''}، 2026 / 2027`}}

/* ---------- أدوات الرسم ---------- */
function wrap(ctx,t,w){const ws=String(t).split(/\s+/),L=[];let c='';for(const x of ws){const tt=c?c+' '+x:x;if(ctx.measureText(tt).width>w&&c){L.push(c);c=x}else c=tt}if(c)L.push(c);return L}
function text(ctx,hit,key,str,x,y,o){o=Object.assign({size:40,weight:400,color:INK,align:'center',max:1300,lh:1.5,lines:3},o);
  ctx.font=`${o.weight} ${o.size}px ${F}`;ctx.fillStyle=o.color;ctx.textAlign=o.align;ctx.textBaseline='alphabetic';ctx.direction='rtl';
  const L=wrap(ctx,str||' ',o.max).slice(0,o.lines);let mw=0;L.forEach((l,i)=>{ctx.fillText(l,x,y+i*o.size*o.lh);mw=Math.max(mw,ctx.measureText(l).width)});
  if(key){const x0=o.align==='center'?x-mw/2:o.align==='right'?x-mw:x;hit.push({key,x:x0-16,y:y-o.size-8,w:mw+32,h:o.size*o.lh*L.length+16})}return y+o.size*o.lh*(L.length-1)}
function rr(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
function shape(ctx,d,cx,cy,size,fill,rot){ctx.save();ctx.translate(cx,cy);if(rot)ctx.rotate(rot*Math.PI/180);const k=size/64;ctx.scale(k,k);ctx.translate(-32,-32);ctx.fillStyle=fill;ctx.fill(new Path2D(d));ctx.restore()}
function glyph(ctx,d,cx,cy,size,color){ctx.save();ctx.translate(cx,cy);const k=size/24;ctx.scale(k,k);ctx.translate(-12,-12);ctx.strokeStyle=color;ctx.lineWidth=1.9;ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke(new Path2D(d));ctx.restore()}
function ribbon(ctx,x,y,w,h,color){ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+w,y);ctx.lineTo(x+w,y+h);ctx.lineTo(x+w/2,y+h*.78);ctx.lineTo(x,y+h);ctx.closePath();ctx.fill()}
const badgeG=o=>{const b=o.type==='wisam'&&(BG_BMAP[o.badge]||BG_BADGES[0]);return b?b.g:STAR};
/* الختم: يحل محل صورة الطالب. شكل ملصق وفي وسطه رمز الوسام أو نجمة */
function seal(ctx,cx,cy,size,color,o){shape(ctx,BURST,cx,cy,size,color);ctx.beginPath();ctx.arc(cx,cy,size*.3,0,Math.PI*2);ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=size*.018;ctx.stroke();glyph(ctx,badgeG(o),cx,cy,size*.36,'#fff')}
function signs(ctx,hit,v,y,xr,xl){
  text(ctx,hit,null,v.tl,xr,y,{size:28,color:INK2,align:'right',lines:1});text(ctx,hit,'teacher',v.teacher||'........................',xr,y+56,{size:40,weight:700,align:'right',lines:1,max:700});
  text(ctx,hit,null,'تاريخ المنح',xl,y,{size:28,color:INK2,align:'left',lines:1});text(ctx,hit,'date',v.date,xl,y+56,{size:38,weight:700,align:'left',lines:1,max:600})}
function ayah(ctx,cx,y,align){ctx.direction='rtl';ctx.textAlign=align||'center';ctx.fillStyle=DEEP;ctx.font='48px Hafs, Sym, serif';ctx.fillText(AYAH,cx,y);ctx.fillStyle=INK2;ctx.font=`400 24px ${F}`;ctx.fillText(AYAH_REF,cx,y+42)}
function star8(ctx,cx,cy,R){const r=R*.7654;for(let i=0;i<16;i++){const an=i*Math.PI/8,q=i%2?r:R,x=cx+q*Math.cos(an),y=cy+q*Math.sin(an);if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y)}ctx.closePath()}
function lattice(ctx,x0,y0,w,h,g,color,alpha,lw){ctx.save();ctx.beginPath();ctx.rect(x0,y0,w,h);ctx.clip();ctx.globalAlpha=alpha;ctx.strokeStyle=color;ctx.fillStyle=color;ctx.lineWidth=lw;
  ctx.beginPath();for(let y=y0+g/2;y<y0+h+g/2;y+=g)for(let x=x0+g/2;x<x0+w+g/2;x+=g){star8(ctx,x,y,g/2);star8(ctx,x,y,g*.2)}ctx.stroke();
  ctx.beginPath();const q=g*.08;for(let y=y0;y<=y0+h+1;y+=g)for(let x=x0;x<=x0+w+1;x+=g){ctx.moveTo(x,y-q);ctx.lineTo(x+q,y);ctx.lineTo(x,y+q);ctx.lineTo(x-q,y);ctx.closePath()}ctx.fill();ctx.restore()}

/* ---------- القوالب ---------- */
const DRAW={
 frame(ctx,v,o,a,hit){ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H);rr(ctx,56,56,W-112,H-112,44);ctx.strokeStyle=INK;ctx.lineWidth=6;ctx.stroke();rr(ctx,84,84,W-168,H-168,28);ctx.strokeStyle=LINE;ctx.lineWidth=3;ctx.stroke();
  ribbon(ctx,210,56,84,250,MINT);
  if(v.school)text(ctx,hit,'school',v.school,W-170,190,{size:36,weight:700,color:a.m,align:'right',lines:1,max:900});text(ctx,hit,null,v.meta,W-170,v.school?238:200,{size:27,color:INK2,align:'right',lines:1,max:900});
  const cx=W/2;text(ctx,hit,'title',v.title,cx,430,{size:112,weight:700,lines:1,max:1500});ctx.fillStyle=MINT;rr(ctx,cx-100,468,200,12,6);ctx.fill();
  text(ctx,hit,'lead',v.lead,cx,566,{size:38,color:INK2,lines:2});text(ctx,hit,'name',v.name,cx,700,{size:94,weight:700,color:a.m,lines:1,max:1500});
  const y=text(ctx,hit,'reason',v.reason,cx,800,{size:42,max:1280,lines:3});text(ctx,hit,'dua',v.dua,cx,Math.max(y+86,960),{size:31,color:INK2,lines:1,max:1500});if(o.ayah)ayah(ctx,cx,1068);
  ctx.fillStyle=LINE;ctx.fillRect(170,1150,W-340,3);signs(ctx,hit,v,1214,W-170,170);seal(ctx,cx,1236,150,a.m,o)},
 band(ctx,v,o,a,hit){ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H);const bw=560,bx=W-bw;ctx.fillStyle=a.d;ctx.fillRect(bx,0,bw,H);
  ribbon(ctx,bx-84,0,84,270,MINT);seal(ctx,bx+bw/2,300,260,'rgba(255,255,255,.14)',o);
  const tw=v.title.split(/\s+/);text(ctx,hit,'title',tw[0],bx+bw/2,640,{size:124,weight:700,color:'#fff',lines:1,max:bw-80});if(tw.length>1)text(ctx,hit,null,tw.slice(1).join(' '),bx+bw/2,790,{size:124,weight:700,color:'#fff',lines:1,max:bw-80});
  ctx.fillStyle=MINT;rr(ctx,bx+bw/2-70,850,140,12,6);ctx.fill();
  if(v.school)text(ctx,hit,'school',v.school,bx+bw/2,1180,{size:34,weight:700,color:'#fff',lines:2,max:bw-90});text(ctx,hit,null,v.meta,bx+bw/2,v.school?1290:1220,{size:26,color:'rgba(255,255,255,.78)',lines:2,max:bw-90});
  const xr=bx-190;text(ctx,hit,'lead',v.lead,xr,330,{size:40,color:INK2,align:'right',max:1100,lines:2});text(ctx,hit,'name',v.name,xr,500,{size:104,weight:700,color:a.m,align:'right',lines:1,max:1150});
  ctx.fillStyle=LINE;ctx.fillRect(xr-1100,548,1100,3);
  const y=text(ctx,hit,'reason',v.reason,xr,650,{size:44,align:'right',max:1100,lines:3});text(ctx,hit,'dua',v.dua,xr,Math.max(y+96,870),{size:31,color:INK2,align:'right',lines:2,max:1100});
  if(o.ayah)ayah(ctx,xr,1040,'right');signs(ctx,hit,v,1220,xr,150)},
 sticker(ctx,v,o,a,hit){ctx.fillStyle=a.t;ctx.fillRect(0,0,W,H);
  const col=[a.m,INK,a.x,a.m,INK,a.x,a.m],P=[[150,170,150,-14],[1850,150,170,12],[130,1250,170,10],[1870,1260,150,-10],[640,104,92,6],[150,720,120,-8],[1856,700,128,14]];
  P.forEach((p,i)=>{shape(ctx,SH[i],p[0],p[1],p[2]+18,'#fff',p[3]);shape(ctx,SH[i],p[0],p[1],p[2],col[i],p[3])});
  rr(ctx,250,200,W-500,H-400,64);ctx.fillStyle='#fff';ctx.fill();ctx.strokeStyle=LINE;ctx.lineWidth=3;ctx.stroke();
  const cx=W/2;seal(ctx,cx,210,210,a.m,o);
  text(ctx,hit,'title',v.title,cx,430,{size:98,weight:700,lines:1,max:1300});text(ctx,hit,'lead',v.lead,cx,530,{size:36,color:INK2,lines:2,max:1200});
  text(ctx,hit,'name',v.name,cx,668,{size:92,weight:700,color:a.m,lines:1,max:1300});const y=text(ctx,hit,'reason',v.reason,cx,768,{size:42,max:1180,lines:3});
  if(o.ayah)ayah(ctx,cx,Math.max(y+110,960));else text(ctx,hit,'dua',v.dua,cx,Math.max(y+96,950),{size:31,color:INK2,lines:1,max:1300});
  signs(ctx,hit,v,1086,W-340,340);
  if(v.school)text(ctx,hit,'school',v.school,cx,1290,{size:30,weight:700,lines:1,max:1200});text(ctx,hit,null,v.meta,cx,v.school?1336:1300,{size:26,color:INK2,lines:1,max:1200})},
 star(ctx,v,o,a,hit){ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H);const cx=W/2,bh=250,fh=62.5,fy=H-fh;
  ctx.fillStyle=a.t;ctx.fillRect(0,0,W,bh);lattice(ctx,0,0,W,bh,125,a.m,.3,3.2);ctx.fillStyle=a.m;ctx.fillRect(0,bh,W,6);ctx.fillStyle=LINE;ctx.fillRect(0,bh+16,W,3);
  ctx.fillStyle=a.t;ctx.fillRect(0,fy,W,fh);lattice(ctx,0,fy,W,fh,fh,a.m,.3,2.2);ctx.fillStyle=a.m;ctx.fillRect(0,fy-6,W,6);
  ctx.beginPath();ctx.arc(cx,bh,134,0,Math.PI*2);ctx.fillStyle='#fff';ctx.fill();ctx.beginPath();star8(ctx,cx,bh,114);ctx.fillStyle=a.m;ctx.fill();
  ctx.beginPath();ctx.arc(cx,bh,66,0,Math.PI*2);ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=3.5;ctx.stroke();glyph(ctx,badgeG(o),cx,bh,84,'#fff');
  text(ctx,hit,'title',v.title,cx,502,{size:104,weight:700,lines:1,max:1500});ctx.fillStyle=MINT;rr(ctx,cx-100,538,200,12,6);ctx.fill();
  text(ctx,hit,'lead',v.lead,cx,628,{size:38,color:INK2,lines:2});text(ctx,hit,'name',v.name,cx,756,{size:94,weight:700,color:a.m,lines:1,max:1500});
  const y=text(ctx,hit,'reason',v.reason,cx,850,{size:42,max:1280,lines:3}),three=y>950;
  if(!(three&&o.ayah))text(ctx,hit,'dua',v.dua,cx,Math.max(y+78,996),{size:31,color:INK2,lines:1,max:1500});if(o.ayah)ayah(ctx,cx,three?1064:1078);
  ctx.fillStyle=LINE;ctx.fillRect(170,1148,W-340,3);signs(ctx,hit,v,1206,W-170,170);
  if(v.school)text(ctx,hit,'school',v.school,cx,1214,{size:32,weight:700,color:a.m,lines:1,max:720});text(ctx,hit,null,v.meta,cx,v.school?1262:1240,{size:26,color:INK2,lines:1,max:720})}
};
let fontsOk=null;
const fonts=()=>fontsOk||(fontsOk=Promise.all([document.fonts.load('700 40px "Alm Sans Arabic"','ابجد'),document.fonts.load('400 40px "Alm Sans Arabic"','ابجد 123'),document.fonts.load('40px Hafs','وَقُل'),document.fonts.load('40px Sym','﴿')]).catch(()=>{}));
/* يرسم الشهادة على لوحة أي مقاس (المعاينة والمصغرات والملف المصدَّر رسم واحد)، ويعيد مواضع النصوص للضغط */
function paint(cv,s,opt){opt=opt||{};const c=C(),o={type:opt.type||bgCert.type,badge:opt.badge||bgCert.badge,ayah:c.ayah},a=ACC[c.accent];
  INK=a.k;INK2=a.k==='#1E1B4B'?'#5B5880':mix(a.k,'#FFFFFF',.28);MINT=a.h;LINE=a.l;DEEP=a.d;
  const ctx=cv.getContext('2d'),hit=[];ctx.setTransform(cv.width/W,0,0,cv.height/H,0,0);ctx.clearRect(0,0,W,H);ctx.globalAlpha=1;
  DRAW[opt.tpl||c.tpl](ctx,fields(s,o.type),o,a,hit);return hit}
async function canvasFor(s,opt){await fonts();const cv=document.createElement('canvas');cv.width=W;cv.height=H;paint(cv,s,opt);return cv}
const blobOf=(cv,type,q)=>new Promise(r=>cv.toBlob(r,type,q));
/* PDF بصفحات A4 بالعرض، كل صفحة صورة الشهادة (بلا مكتبة خارجية) */
function pdf(jpgs){const enc=new TextEncoder(),parts=[],off=[];let pos=0;const push=x=>{const b=typeof x==='string'?enc.encode(x):x;parts.push(b);pos+=b.length};
  const obj=(n,fn)=>{off[n]=pos;push(n+' 0 obj\n');fn();push('\nendobj\n')};const PW=841.89,PH=595.28,N=jpgs.length;
  push('%PDF-1.4\n');push(new Uint8Array([0x25,0xE2,0xE3,0xCF,0xD3,0x0A]));
  obj(1,()=>push('<< /Type /Catalog /Pages 2 0 R >>'));obj(2,()=>push(`<< /Type /Pages /Count ${N} /Kids [${jpgs.map((_,i)=>(3+3*i)+' 0 R').join(' ')}] >>`));
  jpgs.forEach((j,i)=>{const p=3+3*i,ct=`q ${PW} 0 0 ${PH} 0 0 cm /Im0 Do Q`;
    obj(p,()=>push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PW} ${PH}] /Resources << /XObject << /Im0 ${p+2} 0 R >> >> /Contents ${p+1} 0 R >>`));
    obj(p+1,()=>push(`<< /Length ${ct.length} >>\nstream\n${ct}\nendstream`));
    obj(p+2,()=>{push(`<< /Type /XObject /Subtype /Image /Width ${j.w} /Height ${j.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${j.bytes.length} >>\nstream\n`);push(j.bytes);push('\nendstream')})});
  const xref=pos,cnt=3*N+3;push(`xref\n0 ${cnt}\n0000000000 65535 f \n`);for(let n=1;n<cnt;n++)push(String(off[n]).padStart(10,'0')+' 00000 n \n');
  push(`trailer\n<< /Size ${cnt} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);return new Blob(parts,{type:'application/pdf'})}
async function jpgOf(s){const cv=await canvasFor(s);const b=await blobOf(cv,'image/jpeg',.92);return {bytes:new Uint8Array(await b.arrayBuffer()),w:W,h:H}}
const safe=n=>String(n||'').trim().replace(/[\s/\\:*?"<>|]+/g,'-');

let hits=[],seq=0;
async function draw(){const cv=$('#bgCanvas');if(!cv)return;const my=++seq;await fonts();if(my!==seq||!cv.isConnected)return;const s=bgById(bgCert.sid);if(!s)return;hits=paint(cv,s);
  $$('#bagRoot .ct-th canvas').forEach(t=>paint(t,s,{tpl:t.dataset.tpl}))}

function view(){const S=bgStu();if(!S.length)return bgHead('الشهادات','')+bgAddForm();const c=C();
  if(!bgCert.sid||!bgById(bgCert.sid))bgCert.sid=S[0].id;const s=bgById(bgCert.sid);if(bgCert.type==='wisam'&&!bgCert.badge)bgCert.badge=(s.badges||[]).slice(-1)[0]||BG_BADGES[0].key;
  const v=fields(s,bgCert.type);
  const inp=(k,val,ph,max)=>`<div class="b-field"><label for="ct_${k}">${LBL[k]}</label><input class="b-in" id="ct_${k}" data-ct="${k}" value="${esc(val||'')}" placeholder="${esc(ph)}" maxlength="${max||80}"></div>`;
  return bgHead('الشهادات','اختر القالب ولونه، واضغط أي نص على الشهادة لتحرّره، ثم نزّلها صورة أو PDF.')+`<div class="ct">
   <div class="ct-stage"><div class="ct-paper"><canvas id="bgCanvas" width="${W}" height="${H}" role="img" aria-label="معاينة ${esc(v.title)} للطالب ${esc(v.name)}"></canvas></div>
    <div class="ct-x"><button type="button" class="b-btn b-primary" data-ctx="png">${bgSvg('export')} نزّل PNG</button><button type="button" class="b-btn" data-ctx="pdf">${bgSvg('export')} نزّل PDF</button><button type="button" class="b-btn" data-ctx="allpdf">${bgSvg('export')} شهادات الصف كله PDF</button><button type="button" class="b-btn" data-bg="certall">${bgSvg('print')} اطبع شهادات الصف</button></div></div>
   <div class="b-card ct-side">
    <fieldset class="ct-g"><legend>القالب</legend><div class="ct-ths">${TPL.map(t=>`<button type="button" class="ct-th" data-ctx="tpl" data-v="${t[0]}" aria-pressed="${c.tpl===t[0]}"><canvas width="300" height="212" data-tpl="${t[0]}" aria-hidden="true"></canvas><span>${t[1]}</span></button>`).join('')}</div>
     <p class="ct-accl" id="ctAccL">لون القالب: <b id="ctAccN">${ACC[c.accent].n}</b></p>
     <div class="ct-acc" role="group" aria-labelledby="ctAccL">${Object.entries(ACC).map(([k,a])=>`<button type="button" class="ct-sw" data-ctx="acc" data-v="${k}" aria-pressed="${c.accent===k}" aria-label="${a.n}" title="${a.n}"><i style="background:${a.m}"></i></button>`).join('')}</div></fieldset>
    <div class="ct-row"><div class="b-field"><label for="bgCs">الطالب</label><select class="b-in" id="bgCs" data-ct="sid">${S.map(x=>`<option value="${x.id}"${x.id===bgCert.sid?' selected':''}>${esc(x.name)}</option>`).join('')}</select></div>
     <div class="b-field"><label for="bgCt">نوع الشهادة</label><select class="b-in" id="bgCt" data-ct="type">${Object.entries(BG_CERT).map(([k,t])=>`<option value="${k}"${k===bgCert.type?' selected':''}>${bgCT(k).title}</option>`).join('')}</select></div></div>
    ${bgCert.type==='wisam'?`<div class="b-field"><label for="bgCb">الوسام</label><select class="b-in" id="bgCb" data-ct="badge">${BG_BADGES.map(b=>`<option value="${b.key}"${b.key===bgCert.badge?' selected':''}>${b.name}${(s.badges||[]).includes(b.key)?' (ممنوح)':''}</option>`).join('')}</select></div>`:''}
    <div class="b-field"><label for="ct_reason">${LBL.reason}</label><textarea class="b-in" id="ct_reason" data-ct="reason" maxlength="150" placeholder="${esc(bgCertDef(s))}">${esc(c.f['r:'+s.id]||'')}</textarea><small class="b-note">اتركه فارغًا ليُستعمل النص الظاهر. امدح الجهد والاستراتيجية.</small></div>
    <details class="ct-more"><summary>نصوص القالب</summary><div class="ct-mg">${inp('title',c.f.title,bgCT(bgCert.type).title,40)}${inp('lead',c.f.lead,bgCT(bgCert.type).lead,90)}${inp('dua',c.f.dua,v.dua,110)}${inp('date',c.f.date,fmtDate(new Date()),30)}</div></details>
    <div class="ct-row">${inp('teacher',BG.teacher,'أ. ...',60)}${inp('school',BG.school,'اسم المدرسة',80)}</div>
    <label class="ct-ck"><input type="checkbox" data-ct="ayah"${c.ayah?' checked':''}><span>الآية الكريمة في الشهادة</span></label>
   </div></div>`}

function set(el){const c=C(),k=el.dataset.ct;
  if(k==='sid'){bgCert.sid=el.value;bgCert.reason='';fdRender();return}
  if(k==='type'){bgCert.type=el.value;delete c.f.title;delete c.f.lead;bgSave();fdRender();return}
  if(k==='badge'){bgCert.badge=el.value;draw();return}
  if(k==='ayah'){c.ayah=el.checked;bgSave();draw();return}
  const v=el.value;
  if(k==='teacher')BG.teacher=v.trim().slice(0,60);else if(k==='school')BG.school=v.trim().slice(0,80);
  else if(k==='reason'){const s=bgById(bgCert.sid);if(s){if(v.trim())c.f['r:'+s.id]=v;else delete c.f['r:'+s.id];bgCert.reason=v}}
  else{if(v.trim())c.f[k]=v;else delete c.f[k]}
  bgSave();clearTimeout(set.t);set.t=setTimeout(draw,180)}
document.addEventListener('input',e=>{const el=e.target;if(el&&el.dataset&&el.dataset.ct&&el.closest('#bagRoot')&&el.tagName!=='SELECT'&&el.type!=='checkbox')set(el)});
document.addEventListener('change',e=>{const el=e.target;if(el&&el.dataset&&el.dataset.ct&&el.closest('#bagRoot')&&(el.tagName==='SELECT'||el.type==='checkbox'))set(el)});
document.addEventListener('click',async e=>{const t=e.target.closest&&e.target.closest('#bagRoot [data-ctx]');
  if(!t){const cv=e.target.closest&&e.target.closest('#bagRoot #bgCanvas');if(cv){const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*W,y=(e.clientY-r.top)/r.height*H;const h=hits.find(b=>x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h);if(!h)return;
      const el=h.key==='name'?$('#bgCs'):$('#ct_'+h.key);if(!el)return;const d=el.closest('details');if(d)d.open=true;el.focus();el.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}return}
  const a=t.dataset.ctx,c=C();
  if(a==='tpl'){c.tpl=t.dataset.v;bgSave();$$('#bagRoot .ct-th').forEach(b=>b.setAttribute('aria-pressed',b===t));draw();return}
  if(a==='acc'){c.accent=t.dataset.v;bgSave();$$('#bagRoot .ct-sw').forEach(b=>b.setAttribute('aria-pressed',b===t));const n=$('#ctAccN');if(n)n.textContent=ACC[c.accent].n;draw();return}
  const s=bgById(bgCert.sid);if(!s)return;
  if(a==='png'){const cv=await canvasFor(s);const b=await blobOf(cv,'image/png');if(b)fdSaveBlob(b,'شهادة_'+safe(s.name)+'.png','حُفظت الشهادة');return}
  if(a==='pdf'){fdSaveBlob(pdf([await jpgOf(s)]),'شهادة_'+safe(s.name)+'.pdf','حُفظت الشهادة');return}
  if(a==='allpdf'){const L=bgStu();if(!L.length)return;t.disabled=true;toast('جارٍ تجهيز شهادات الصف…');const out=[];for(const x of L)out.push(await jpgOf(x));t.disabled=false;
    const cl=bgCls();fdSaveBlob(pdf(out),'شهادات_'+safe(cl?cl.name:'الصف')+'.pdf','حُفظت شهادات الصف');return}
},true);
return {view,draw,canvasFor,paint,pdf,ACC,TPL};
})();
/* الدوال القديمة الثلاث تُستبدل (الإعلان الأخير في السكربت هو المعتمد) */
function bgVCerts(){return CT.view()}
function bgDrawCert(){return CT.draw()}
async function bgCertBlob(s,typ){return CT.canvasFor(s,typ?{type:typ}:null)}
