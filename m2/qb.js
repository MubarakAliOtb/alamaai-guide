/* ================= «قَبَس»: بطاقات الحوار والتدبّر (#tk/qabas) =================
   ثلاثة تبويبات: «اسحب» للشاشة الذكية، و«بطاقاتي» لتحرير البطاقات وإضافة فئات خاصة، و«طريقة اللعب».
   البطاقات بنظام تصميم «قَبَس» نفسه (ألوان الفئات، والزوايا غير المتماثلة، وغُص أعمق)، والخط خط الدليل، والآيات بخط المصحف.
   تعديلات المعلم في dms:qb، فلا تُمس البيانات الأصلية، ويمكن استعادة أي بطاقة. */
const QB=(()=>{
const NAVY='#0D1B3D',ICE='#EEF4FF';
const ICONS={star:'<path d="M12 3.2l2.6 5.5 6 .7-4.4 4.1 1.1 5.9L12 16.5l-5.3 2.9 1.1-5.9-4.4-4.1 6-.7z"/>',bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',leaf:'<path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14z"/><path d="M5 19l7-7"/>',chat:'<path d="M4 5h16v11H9l-5 4z"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>'};
const PAL=['#2563EB','#14B8A6','#FF7A1A','#0D1B3D','#E11D48','#16A34A','#7C3AED','#CA8A04'];
const S=()=>{const d=store.get('qb',null)||{};['ed','hide','add'].forEach(k=>{if(!d[k]||typeof d[k]!=='object')d[k]={}});if(!Array.isArray(d.cats))d.cats=[];return d};
const save=d=>store.set('qb',d);
const uid=()=>Math.random().toString(36).slice(2,8);
const lum=h=>{const m=/^#([0-9a-f]{6})$/i.exec(h||'');if(!m)return 0;const n=parseInt(m[1],16),f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(n>>16)+.7152*f(n>>8&255)+.0722*f(n&255)};
const onCol=h=>lum(h)>.38?NAVY:'#FFFFFF';
/* ألوان البطاقات تُكتب rgb() لأن طبقة التصميم تحوّل بعض الألوان السداسية إلى لون الدليل */
const RGB=str=>String(str).replace(/#([0-9a-f]{6})\b/gi,(m,h)=>{const n=parseInt(h,16);return `rgb(${n>>16},${n>>8&255},${n&255})`});
const QFIX={'\u08f0':'\u0657','\u08f1':'\u065e','\u08f2':'\u0656','\u06cc':'\u064a'};const qfix=t=>String(t||'').replace(/[\u08f0-\u08f2\u06cc]/g,c=>QFIX[c]);
/* الفئات كلها: الأصلية ثم الخاصة */
function cats(d){return [...QB_DATA.filter(c=>c.k!=='lens').map(c=>({...c,orig:true})),...d.cats.map(c=>({k:c.k,n:c.n,sub:c.sub,bg:c.col,fg:onCol(c.col),ic:ICONS[c.ic]||ICONS.star,ico:c.ic,dom:'فئة خاصة',where:c.where||'',tip:'',custom:true,cards:c.cards||[]})),{...QB_DATA.find(c=>c.k==='lens'),orig:true}]}
const catOf=(d,k)=>cats(d).find(c=>c.k===k);
/* بطاقات فئة بعد التعديل: [{id, ...حقول البطاقة, mod, hid}] */
function list(d,c,all){const out=[];
  if(c.custom)(c.cards||[]).forEach(x=>out.push({...x,id:x.id}));
  else{c.cards.forEach((x,i)=>{const id=c.k+'.'+(i+1),e=d.ed[id];out.push({...x,...(e||{}),id,mod:!!e,hid:!!d.hide[id],orig:x})});(d.add[c.k]||[]).forEach(x=>out.push({...x,added:true}))}
  return all?out:out.filter(x=>!x.hid)}
/* ---------- رسم البطاقة ---------- */
const disc=(c,sz)=>RGB(`<span class="qbc-disc" style="background:${c.k==='khy'?'linear-gradient(90deg,#14B8A6 50%,#2563EB 50%)':c.bg}"><svg viewBox="0 0 24 24" width="${sz}" height="${sz}" fill="none" stroke="${c.k==='khy'?'#FFFFFF':c.fg}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${c.ic}</svg></span>`);
function face(c,x,n,o){o=o||{};const deep=o.deep!==false,isL=c.k==='lens';
  const body=isL?`<p class="qbc-ln">${esc(x.q||'')}</p>${x.tag?`<span class="qbc-tag">${esc(x.tag)}</span>`:''}<p class="qbc-lt">${esc(x.t||'')}</p>`
   :(x.a||x.b)?`<p class="qbc-ask">أيّهما تختار؟ ولماذا؟</p><div class="qbc-opt a"><span>أ</span><p>${esc(x.a||'')}</p></div><span class="qbc-or">أم</span><div class="qbc-opt b"><span>ب</span><p>${esc(x.b||'')}</p></div>`
   :`${x.ay?`<div class="qbc-ay"><p>${esc(x.ay)}</p>${x.ref?`<span>${esc(x.ref)}</span>`:''}</div>`:''}<p class="qbc-q">${esc(x.q||'')}</p>`;
  return `<article class="no-m2 qbc qbc-f${o.big?' big':''}" ><header>${disc(c,o.big?22:16)}<span class="qbc-cat"><b>${esc(c.n)}</b><small>${esc(c.sub||'')}</small></span>${n!=null?`<span class="qbc-num">${bgN(n)}</span>`:''}</header>
   <div class="qbc-mid">${body}</div>${x.dp?`<footer class="qbc-dp${deep?'':' shut'}"><span>${isL?'ثم':'غُص أعمق'}</span><p>${esc(x.dp)}</p></footer>`:''}</article>`}
function back(c,count){const bg=c.k==='khy'?'linear-gradient(90deg,#14B8A6 50%,#2563EB 50%)':c.bg;
  return RGB(`<span class="no-m2 qbc qbc-b" style="background:${bg}"><i class="qbc-r1"></i><i class="qbc-r2"></i><span class="qbc-badge"><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="${c.k==='khy'?'#2563EB':c.bg==='#DCE7FF'?NAVY:c.bg}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${c.ic}</svg><b>${esc(c.n)}</b><small>${esc(c.sub||'')}</small></span>${count!=null?`<span class="qbc-cnt">${bgN(count)} بطاقة</span>`:''}</span>`)}
/* ---------- الحالة في الذاكرة ---------- */
let tab=store.get('qbTab','draw'),cur=null,lens=null,deep=false,used={},edCat='tad',editing=null,tmr=null,left=0,newCat=false;
function pick(d,k){const c=catOf(d,k);if(!c)return null;const L=list(d,c);if(!L.length)return null;used[k]=used[k]||[];if(used[k].length>=L.length)used[k]=[];
  const pool=L.map((x,i)=>i).filter(i=>!used[k].includes(L[i].id));const i=pool[Math.floor(Math.random()*pool.length)];used[k].push(L[i].id);return {k,id:L[i].id,n:i+1}}
function stopT(){clearInterval(tmr);tmr=null}
/* ---------- اسحب ---------- */
function vDraw(d){const C=cats(d).filter(c=>c.k!=='lens'),Ls=catOf(d,'lens');
  const tiles=C.map(c=>{const n=list(d,c).length;return `<button type="button" class="qb-tile${cur&&cur.k===c.k?' on':''}" data-tk="qb-draw" data-k="${c.k}"${n?'':' disabled'} aria-label="اسحب من ${esc(c.n)}">${back(c,n)}</button>`}).join('');
  let stage='<div class="qb-empty"><p>اختر فئة لتسحب منها بطاقة، أو اسحب عشوائيًّا.</p></div>';
  if(cur){const c=catOf(d,cur.k),x=list(d,c).find(y=>y.id===cur.id);if(x){const lc=lens!=null?list(d,Ls)[lens]:null;
    stage=`<div class="qb-cards${lc?' two':''}">${face(c,x,cur.n,{big:true,deep})}${lc?face(Ls,lc,lens+1,{big:true}):''}</div>
     <div class="qb-acts">${x.dp?`<button type="button" class="qb-b" data-tk="qb-deep" aria-pressed="${deep}">${tkI('down')}${deep?'أخفِ «غُص أعمق»':'غُص أعمق'}</button>`:''}
      <button type="button" class="qb-b" data-tk="qb-lens" aria-pressed="${lens!=null}">${tkIc('ai-lens')}${lens!=null?'عدسة أخرى':'أضف عدسة'}</button>
      <button type="button" class="qb-b qb-t${tmr?' run':''}" data-tk="qb-timer">${tkI(tmr?'pause':'play')}<span id="qbT">${tmr?bgN(left):'60'}</span> ثانية</button>
      <button type="button" class="qb-b pri" data-tk="qb-draw" data-k="${cur.k}">${tkI('shuffle')}بطاقة أخرى</button>
      <button type="button" class="qb-b" data-tk="qb-full" aria-label="ملء الشاشة">${tkI('full')}</button></div>`}}
  return `<div class="qb-deck">${tiles}<button type="button" class="qb-tile rnd" data-tk="qb-draw" data-k="*"><span class="no-m2 qbc qbc-b qbc-rnd">${tkI('shuffle')}<b>عشوائي</b><small>من كل الفئات</small></span></button></div><section class="qb-stage" id="qbStage" aria-live="polite">${stage}</section>`}
/* ---------- بطاقاتي ---------- */
const fld=(k,l,v,ph,area)=>`<label class="qb-fl"><span>${l}</span>${area?`<textarea data-qbf="${k}" maxlength="240" rows="2" placeholder="${ph||''}">${esc(v||'')}</textarea>`:`<input data-qbf="${k}" maxlength="${k==='ay'?160:120}" value="${esc(v||'')}" placeholder="${ph||''}">`}</label>`;
function form(c,x){const isL=c.k==='lens',two=c.k==='khy'||(x&&(x.a||x.b));x=x||{};
  return `<form class="qb-form" data-cat="${c.k}" data-id="${x.id||''}">${isL?fld('q','اسم العدسة',x.q)+fld('tag','بُعدها',x.tag)+fld('t','التعليمة',x.t,'',1):two?fld('a','الخيار الأول',x.a,'أن …')+fld('b','الخيار الثاني',x.b,'أن …'):fld('q','السؤال',x.q,'سؤال مفتوح بلغة الطالب','1')+`<details class="qb-ayd"${x.ay?' open':''}><summary>آية في رأس البطاقة (اختياري)</summary>${fld('ay','نص الآية',x.ay,'انسخه من مصحف موثوق برواية حفص')}${fld('ref','موضعها',x.ref,'(السورة: رقم الآية)')}<p class="qb-note">انسخ الآية من مصحف رقمي موثوق، ولا تكتبها من الذاكرة.</p></details>`}
   ${fld('dp',isL?'ثم':'غُص أعمق',x.dp,isL?'خطوة تالية':'سؤال أعمق لمن يريد التحدي',1)}
   <div class="qb-fa"><button type="submit" class="qb-b pri">${tkI('check')}احفظ البطاقة</button><button type="button" class="qb-b" data-tk="qb-cancel">ألغِ</button></div></form>`}
function catForm(d,c){c=c||{n:'',sub:'',col:PAL[6],ic:'star'};const cus=d.cats.find(x=>x.k===c.k)||c;
  return `<form class="qb-cform" data-k="${c.k||''}"><div class="qb-row2">${fld('n','اسم الفئة',cus.n,'مثل: سؤال الأسبوع')}${fld('sub','وصف قصير',cus.sub,'مثل: من درس اليوم')}</div>
   <fieldset class="qb-pal"><legend>لون الفئة</legend>${PAL.map(p=>`<label class="qb-sw" style="--sw:${RGB(p)}"><input type="radio" name="qbcol" value="${p}"${cus.col===p?' checked':''}><span aria-hidden="true"></span><i class="vh">${p}</i></label>`).join('')}<label class="qb-sw qb-cus" title="لون آخر"><input type="color" data-qbf="col" value="${esc(PAL.includes(cus.col)?'#7C3AED':cus.col)}" aria-label="لون آخر"></label></fieldset>
   <fieldset class="qb-pal"><legend>أيقونتها</legend>${Object.keys(ICONS).map(k=>`<label class="qb-ic"><input type="radio" name="qbic" value="${k}"${cus.ic===k?' checked':''}><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k]}</svg></label>`).join('')}</fieldset>
   ${fld('where','متى تستعملها (اختياري)',cus.where,'مثل: بطاقة خروج بعد درس الحديث')}
   <div class="qb-fa"><button type="submit" class="qb-b pri">${tkI('check')}${c.k?'احفظ الفئة':'أنشئ الفئة'}</button><button type="button" class="qb-b" data-tk="qb-ccancel">ألغِ</button>${c.k?`<button type="button" class="qb-b del" data-tk="qb-cdel" data-k="${c.k}">${tkI('trash')}احذف الفئة</button>`:''}</div></form>`}
function vEdit(d){const C=cats(d);let c=catOf(d,edCat);if(!c){edCat='tad';c=catOf(d,'tad')}
  const L=list(d,c,true),ex=L.find(x=>!x.hid);
  const chips=C.map(x=>`<button type="button" class="qb-chip" data-tk="qb-ecat" data-k="${x.k}" aria-pressed="${x.k===edCat}"><i style="background:${RGB(x.k==='khy'?'linear-gradient(90deg,#14B8A6 50%,#2563EB 50%)':x.bg)}"></i>${esc(x.n)}</button>`).join('')+(d.cats.length<4?`<button type="button" class="qb-chip add" data-tk="qb-cnew">${tkI('plus')}فئة خاصة</button>`:'');
  if(newCat)return `<div class="qb-chips">${chips}</div><section class="qb-pane"><h3>فئة خاصة جديدة</h3><p class="qb-sub">اختر اسمها ولونها، ثم أضف بطاقاتها.</p>${catForm(d,null)}</section>`;
  const rows=L.map((x,i)=>editing===x.id?`<li class="qb-li ed">${form(c,x)}</li>`:`<li class="qb-li${x.hid?' hid':''}"><span class="qb-n">${bgN(i+1)}</span><span class="qb-tx"><b>${esc(x.a?x.a+' / '+x.b:x.q||'')}</b>${x.mod?'<em>معدّلة</em>':''}${x.added?'<em>أضفتها</em>':''}${x.hid?'<em>مخفية</em>':''}</span>
    <span class="qb-la"><button type="button" class="qb-ib" data-tk="qb-edit" data-id="${x.id}" aria-label="عدّل البطاقة ${i+1}">${tkI('edit')}</button>${c.orig&&!x.added?`<button type="button" class="qb-ib" data-tk="qb-hide" data-id="${x.id}" aria-label="${x.hid?'أظهر':'أخفِ'} البطاقة ${i+1}">${tkIc(x.hid?'ai-eye':'ai-eyeoff')}</button>`:`<button type="button" class="qb-ib" data-tk="qb-del" data-id="${x.id}" aria-label="احذف البطاقة ${i+1}">${tkI('trash')}</button>`}${x.mod?`<button type="button" class="qb-ib" data-tk="qb-reset" data-id="${x.id}" aria-label="استعد الأصل">${tkI('reset')}</button>`:''}</span></li>`).join('');
  return `<div class="qb-chips">${chips}</div><section class="qb-pane"><div class="qb-ph"><div><h3>${esc(c.n)}&nbsp; <small>${esc(c.sub||'')}</small></h3><p class="qb-sub">${bgN(L.filter(x=>!x.hid).length)} بطاقة ظاهرة${c.custom?'':' من '+bgN(L.length)}</p></div>${c.custom?`<button type="button" class="qb-b" data-tk="qb-cedit" data-k="${c.k}">${tkI('edit')}الاسم واللون</button>`:''}</div>
   ${editing==='cat'?catForm(d,c):''}
   <div class="qb-guide"><div class="qb-howto"><dl>${c.dom?`<dt>المجال</dt><dd>${esc(c.dom)}</dd>`:''}${c.where?`<dt>متى تُستعمل</dt><dd>${esc(c.where)}</dd>`:''}${c.tip?`<dt>كيف تكتب بطاقة لها</dt><dd>${esc(c.tip)}</dd>`:''}</dl>${c.custom&&!L.length?'<p class="qb-sub">لا بطاقات بعد. أضف أول بطاقة من الزر أدناه.</p>':''}</div>${ex?`<div class="qb-ex"><small>مثال من الفئة</small>${face(c,ex,1)}</div>`:''}</div>
   <ol class="qb-ls">${rows}${editing==='new'?`<li class="qb-li ed">${form(c,null)}</li>`:''}</ol>
   ${editing==='new'?'':`<button type="button" class="qb-b pri" data-tk="qb-new">${tkI('plus')}أضف بطاقة إلى «${esc(c.n)}»</button>`}</section>`}
/* ---------- طريقة اللعب ---------- */
function vHow(){const ol=a=>`<ol class="qb-steps">${a.map(x=>`<li>${x}</li>`).join('')}</ol>`;
  return `<div class="qb-how"><section class="qb-pane"><h3>طريقة اللعب</h3>${ol(['اختر فئة، أو اسحب بطاقة عشوائية.','اقرأ السؤال بصوت مسموع.','أجب بصدق، ثم أصغِ لإجابات الآخرين.','تريد المزيد؟ انتقل إلى «غُص أعمق».','أضف «عدسة تفكير» لتغيّر زاوية النظر.'])}<p class="qb-sub">فرديًّا، أو ثنائيات، أو مجموعات. وتصلح البطاقات محفّزاتٍ لدفتر التأمل.</p></section>
   <section class="qb-pane"><h3>أنماط اللعب</h3>${ol(['<b>الدائرة:</b> بطاقة واحدة للجميع، وكل إجابة تضيف فكرة جديدة لا تكرارًا.','<b>الثنائيات:</b> اسأل زميلك، ثم اعرض إجابته هو لا إجابتك.','<b>دقيقة واحدة:</b> أجب في ستين ثانية بالضبط.','<b>المناظرة المصغّرة:</b> في «بين خيرين» ينقسم الصف فريقين، ثم يتبادلان المواقع.','<b>دفتر التأمل:</b> اختر بطاقة واكتب عنها في دفترك.'])}</section>
   <section class="qb-pane"><h3>للمعلم: في الحصة</h3>${ol(['<b>شرارة البداية:</b> بطاقة واحدة في أول ثلاث دقائق من الحصة.','<b>بطاقة الخروج:</b> سؤال «غُص أعمق» يُكتب في آخر الحصة.','<b>اربط بالدرس:</b> «تدبّر» للقرآن، و«لو كنتَ هناك» للسيرة، و«بين خيرين» للفقه.','<b>مجلس الحوار:</b> عشر دقائق أسبوعيًّا مع عدسة تفكير.','<b>ملف الإنجاز:</b> أعمق إجابة مكتوبة تدخل ملف الطالب.'])}</section>
   <section class="qb-pane"><h3>آداب المجلس</h3>${ol(['أصغِ حتى يُتمّ صاحبك كلامه.','انقد الفكرة، واحترم صاحبها.','«لا أعلم» إجابة محترمة.','ما يُقال في الحلقة يبقى فيها.','لك أن تقول «أمرّر» مرة واحدة.'])}<p class="qb-sub">أسئلة «مِرآة» و«غَوص» قد تفتح شأنًا خاصًّا أو سؤالًا عقديًّا حساسًا: لا يُجبر أحد على الإجابة، وما يحتاج متابعة يُنقل إلى لقاء فردي. والمسائل الفقهية والعقدية تُجاب بما في الكتاب المدرسي، وما لا نصّ فيه يُقال فيه: الله أعلم.</p><a class="qb-lnk" href="#part-27">الملحق كاملًا في الدليل</a></section></div>`}
/* ---------- اطبع: تسع بطاقات ٦٣×٨٨ مم في ورقة A4، والظهور في ورقة تليها معكوسة للقلب على الحافة الطويلة ---------- */
let psel=null,pback=true,pblank=false;
function selOf(d){const C=cats(d);if(!psel)psel=C.filter(c=>!c.custom).map(c=>c.k);psel=psel.filter(k=>C.some(c=>c.k===k));return psel}
function items(d){const out=[];cats(d).forEach(c=>{if(!selOf(d).includes(c.k))return;list(d,c).forEach((x,i)=>out.push({c,x,n:i+1}))});
  if(pblank){while(out.length%9)out.push(null);for(let i=0;i<9;i++)out.push({blank:true})}return out}
function blankFace(){return `<article class="no-m2 qbc qbc-f qbc-blank"><header><span class="qbc-disc" style="background:rgb(13,27,61)"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="rgb(255,122,26)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS.pen||'<path d="M4 20h4L19 9l-4-4L4 16z"/>'}</svg></span><span class="qbc-cat"><b>بطاقتك أنت</b><small>اكتب سؤالًا جديدًا</small></span></header>
  <div class="qbc-mid"><p class="qbc-bl">الفئة:</p><i></i><p class="qbc-bl">سؤالي:</p><i></i><i></i><i></i></div><footer class="qbc-dp"><span>غُص أعمق</span><i></i></footer></article>`}
const blankBack=()=>back({k:'blank',n:'بطاقتك أنت',sub:'سؤال جديد',bg:NAVY,ic:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/>'});
function sheets(d){const I=items(d),out=[];
  const marks=()=>{let m='';[10.5,73.5,136.5,199.5].forEach(x=>{m+=`<i class="qbp-m v" style="left:${x}mm;top:11.5mm"></i><i class="qbp-m v" style="left:${x}mm;top:281.5mm"></i>`});[16.5,104.5,192.5,280.5].forEach(y=>{m+=`<i class="qbp-m h" style="top:${y}mm;left:5.5mm"></i><i class="qbp-m h" style="top:${y}mm;left:200.5mm"></i>`});return m};
  for(let i=0;i<I.length;i+=9){const ch=I.slice(i,i+9);while(ch.length<9)ch.push(null);
    out.push(`<section class="qbp">${marks()}<div class="qbp-g">${ch.map(t=>`<div class="qbp-c">${!t?'':t.blank?blankFace():face(t.c,t.x,t.n)}</div>`).join('')}</div></section>`);
    if(pback){const bk=[];for(let r=0;r<3;r++)for(let col=0;col<3;col++)bk.push(ch[r*3+(2-col)]);
      out.push(`<section class="qbp">${marks()}<div class="qbp-g">${bk.map(t=>`<div class="qbp-c">${!t?'':t.blank?blankBack():back(t.c)}</div>`).join('')}</div></section>`)}}
  return {html:out.join(''),n:I.filter(Boolean).length,pages:out.length}}
function doPrint(d){const P=sheets(d);if(!P.n){toast('اختر فئة واحدة على الأقل');return}
  let el=document.getElementById('qbPrint');if(!el){el=document.createElement('div');el.id='qbPrint';document.body.appendChild(el)}el.className='no-m2';el.innerHTML=P.html;
  let st=document.getElementById('qbPgSz');if(!st){st=document.createElement('style');st.id='qbPgSz';document.head.appendChild(st)}st.textContent='@page{size:A4 portrait;margin:0!important}';
  document.body.classList.add('qb-printing');let gone=false;const done=()=>{if(gone)return;gone=true;document.body.classList.remove('qb-printing');el.innerHTML='';st.textContent='';window.removeEventListener('afterprint',done)};window.addEventListener('afterprint',done);
  const go=()=>{almPrintWith('قبس - بطاقات الحوار والتدبر',()=>window.print());setTimeout(done,2500)};(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(()=>setTimeout(go,120))}
function vPrint(d){const C=cats(d),sel=selOf(d),P=sheets(d);
  return `<section class="qb-pane"><h3>اطبع البطاقات</h3><p class="qb-sub">بمقاس بطاقة اللعب (63 × 88 مم)، تسع بطاقات في ورقة A4 بعلامات قص. وتعديلاتك وفئاتك الخاصة تُطبع كما هي.</p>
   <fieldset class="qb-pc"><legend>الفئات</legend>${C.map(c=>{const n=list(d,c).length;return `<label class="qb-chk"><input type="checkbox" data-tk="qb-pcat" data-k="${c.k}"${sel.includes(c.k)?' checked':''}${n?'':' disabled'}><i style="background:${RGB(c.k==='khy'?'linear-gradient(90deg,#14B8A6 50%,#2563EB 50%)':c.bg)}"></i><span>${esc(c.n)}</span><small>${bgN(n)}</small></label>`}).join('')}</fieldset>
   <div class="qb-opts"><label class="qb-chk"><input type="checkbox" data-tk="qb-pback"${pback?' checked':''}><span>اطبع الظهور (لون كل فئة)</span></label><label class="qb-chk"><input type="checkbox" data-tk="qb-pblank"${pblank?' checked':''}><span>أضف ورقة «بطاقتك أنت» فارغة يكتبها الطلبة</span></label></div>
   <div class="qb-psum"><b>${bgN(P.n)} بطاقة في ${bgN(P.pages)} ورقة</b><button type="button" class="qb-b pri" data-tk="qb-print"${P.n?'':' disabled'}>${tkI('print')}اطبع أو احفظ PDF</button></div>
   <ul class="qb-tips"><li>اطبع على الوجهين مع القلب على <b>الحافة الطويلة</b>، وبالحجم الفعلي 100٪.</li><li>ورق مقوّى 300 غرام، ثم قُصّ عند العلامات، ويمكن تدوير الزوايا بقاطعة زوايا.</li><li>لملف PDF اختر «حفظ بتنسيق PDF» في نافذة الطباعة.</li></ul></section>`}
const TABS=[['draw','اسحب'],['edit','بطاقاتي'],['print','اطبع'],['how','طريقة اللعب']];
function render(M){const d=S();
  M.innerHTML=`<div class="qb"><div class="qb-tabs" role="tablist" aria-label="قبس">${TABS.map(([k,n])=>`<button type="button" role="tab" data-tk="qb-tab" data-v="${k}" aria-selected="${tab===k}">${n}</button>`).join('')}</div>${tab==='edit'?vEdit(d):tab==='how'?vHow():tab==='print'?vPrint(d):vDraw(d)}</div>`;
  M.querySelectorAll('.qb-form').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();saveCard(f)}));
  M.querySelectorAll('.qb-cform').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();saveCat(f)}));
  const f=M.querySelector('.qb-form input,.qb-form textarea,.qb-cform input');if(f&&(editing||newCat))setTimeout(()=>f.focus(),30)}
function vals(f){const o={};f.querySelectorAll('[data-qbf]').forEach(n=>{const v=n.value.trim();if(v)o[n.dataset.qbf]=v});return o}
function saveCard(f){const d=S(),k=f.dataset.cat,id=f.dataset.id,v=vals(f),c=catOf(d,k);
  if(!(v.q||v.a||v.b)){toast('اكتب نص البطاقة أولًا');return}
  if(v.ay)v.ay=qfix(v.ay);
  if(c.custom){const C=d.cats.find(x=>x.k===k);if(id){const i=C.cards.findIndex(x=>x.id===id);if(i>=0)C.cards[i]={id,...v}}else C.cards.push({id:'u'+uid(),...v})}
  else if(id&&!id.startsWith(k+'.a')){const o=c.cards[+id.split('.')[1]-1]||{};const same=['q','a','b','ay','ref','dp','tag','t'].every(x=>(o[x]||'')===(v[x]||''));if(same)delete d.ed[id];else d.ed[id]=v}
  else{const A=d.add[k]=d.add[k]||[];if(id){const i=A.findIndex(x=>x.id===id);if(i>=0)A[i]={id,...v}}else A.push({id:k+'.a'+uid(),...v})}
  save(d);editing=null;toast('حُفظت البطاقة');tkRe()}
function saveCat(f){const d=S(),k=f.dataset.k,v=vals(f);const r=f.querySelector('[name=qbcol]:checked'),ic=f.querySelector('[name=qbic]:checked');
  if(!v.n){toast('اكتب اسم الفئة');return}
  const col=r?r.value:(v.col||PAL[6]),o={n:v.n.slice(0,24),sub:(v.sub||'').slice(0,40),col:/^#[0-9a-f]{6}$/i.test(col)?col:PAL[6],ic:ic?ic.value:'star',where:(v.where||'').slice(0,120)};
  if(k){const C=d.cats.find(x=>x.k===k);Object.assign(C,o)}else{const nk='c'+uid();d.cats.push({k:nk,...o,cards:[]});edCat=nk}
  save(d);newCat=false;editing=null;tkRe()}
function tick(){left--;const n=document.getElementById('qbT');if(n)n.textContent=bgN(Math.max(0,left));if(left<=0){stopT();try{tkBeep(3)}catch(e){}tkRe()}}
function act(a,t){const d=S();
  if(a==='qb-tab'){tab=t.dataset.v;store.set('qbTab',tab);editing=null;newCat=false;return tkRe()}
  if(a==='qb-draw'){stopT();let k=t.dataset.k;if(k==='*'){const C=cats(d).filter(c=>c.k!=='lens'&&list(d,c).length);if(!C.length)return;k=C[Math.floor(Math.random()*C.length)].k}
    cur=pick(d,k);deep=false;lens=null;tkRe();const s=document.getElementById('qbStage');if(s&&window.innerWidth<900)s.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});return}
  if(a==='qb-pcat'){const k=t.dataset.k,S0=selOf(d);psel=t.checked?[...new Set([...S0,k])]:S0.filter(x=>x!==k);return tkRe()}
  if(a==='qb-pback'){pback=t.checked;return tkRe()}
  if(a==='qb-pblank'){pblank=t.checked;return tkRe()}
  if(a==='qb-print'){return doPrint(d)}
  if(a==='qb-deep'){deep=!deep;return tkRe()}
  if(a==='qb-lens'){const L=list(d,catOf(d,'lens'));if(!L.length)return;let n;do{n=Math.floor(Math.random()*L.length)}while(L.length>1&&n===lens);lens=n;return tkRe()}
  if(a==='qb-timer'){if(tmr){stopT();return tkRe()}left=60;tmr=setInterval(tick,1000);return tkRe()}
  if(a==='qb-full'){return tkPresent(document.getElementById('qbStage'))}
  if(a==='qb-ecat'){edCat=t.dataset.k;editing=null;newCat=false;return tkRe()}
  if(a==='qb-cnew'){newCat=true;editing=null;return tkRe()}
  if(a==='qb-ccancel'){newCat=false;editing=null;return tkRe()}
  if(a==='qb-cedit'){editing='cat';return tkRe()}
  if(a==='qb-cdel'){if(!tkSure(t,'اضغط ثانيةً لحذف الفئة وبطاقاتها'))return;d.cats=d.cats.filter(x=>x.k!==t.dataset.k);save(d);edCat='tad';editing=null;if(cur&&cur.k===t.dataset.k)cur=null;return tkRe()}
  if(a==='qb-new'){editing='new';return tkRe()}
  if(a==='qb-edit'){editing=t.dataset.id;return tkRe()}
  if(a==='qb-cancel'){editing=null;return tkRe()}
  if(a==='qb-hide'){const id=t.dataset.id;if(d.hide[id])delete d.hide[id];else d.hide[id]=1;save(d);return tkRe()}
  if(a==='qb-reset'){delete d.ed[t.dataset.id];save(d);toast('عادت البطاقة كما في الأصل');return tkRe()}
  if(a==='qb-del'){if(!tkSure(t,'اضغط ثانيةً للحذف'))return;const id=t.dataset.id;const C=d.cats.find(x=>x.k===edCat);if(C)C.cards=C.cards.filter(x=>x.id!==id);else if(d.add[edCat])d.add[edCat]=d.add[edCat].filter(x=>x.id!==id);save(d);return tkRe()}}
return {render,act,leave(){stopT()},face,back,cats:()=>cats(S())};
})();
TK_PAGES.qabas=QB;
if(!TK_T.some(x=>x[0]==='qabas')){const i=TK_T.findIndex(x=>x[5]==='d');TK_T.splice(i<0?TK_T.length:i,0,['qabas','قَبَس: بطاقات الحوار والتدبّر','ai-flame','اسحب بطاقة حوار أو تدبّر على الشاشة، وأضف عدسة تفكير ومؤقتًا. وعدّل البطاقات، وأضف فئتك الخاصة بلونها','#tk/qabas','d',2])}
