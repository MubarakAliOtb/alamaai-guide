/* ================= «دفتري»: تخطيط المعلم (المرحلة الأولى من الواجهة الجديدة) =================
   أداة في «أدواتي» (#tk/planner) بخمسة تبويبات: الأسبوع، والشهر، والفصل، وأهدافي، واليوم.
   الدروس من خطة التوزيع لصف المعلم (tkPeriods)، وأيامها من جدول «إعدادي» إن وُجد.
   لكل حصة: «حضّرتها» و«أعطيتها» وملاحظة قصيرة. ولكل يوم مواعيد، ولكل أسبوع تركيز، وللمعلم أهداف بخطوات.
   المهام هي مهام «لوحة يومي» نفسها (TK.todo). والبيانات في dms:pl فتدخل في النسخة الاحتياطية الشاملة. */
/* «أعطيتها» و«درّستُه» حالة واحدة: تُقرأ وتُكتب في مكانها الأصلي في الموقع.
   شعب الحقيبة لصف الدرس: d.taught[مفتاح الدرس] لكل شعبة. وبلا شعبة في الحقيبة: TK.done['g:<الصف>|<الدرس>'] كما في «لوحة يومي». */
const plSecs=g=>{bgLoad();return (BG.classes||[]).filter(c=>+c.grade===+g)};
const plSecOn=(c,L)=>{const d=tkBagD(c.id);return !!(d&&L.key&&d.taught[L.key])};
const plTkOn=L=>{tkLoad();return Object.keys(TK.done).some(k=>TK.done[k]&&k.endsWith('|'+L.id))};
function plGiven(L){if(!L)return false;return plSecs(L.g).some(c=>plSecOn(c,L))||plTkOn(L)}
function plSetGiven(L,cid,on){const today=new Date().toISOString().slice(0,10);tkLoad();
  if(cid){const d=tkBagD(cid);if(d&&L.key){if(on)d.taught[L.key]=d.taught[L.key]||today;else delete d.taught[L.key];bgSave()}}
  else{const S=plSecs(L.g);if(on){if(S.length&&L.key){S.forEach(c=>{const d=tkBagD(c.id);d.taught[L.key]=d.taught[L.key]||today});bgSave()}else TK.done['g:'+L.g+'|'+L.id]=1}
    else{S.forEach(c=>{const d=tkBagD(c.id);if(d&&L.key)delete d.taught[L.key]});bgSave()}}
  if(!on)Object.keys(TK.done).forEach(k=>{if(k.endsWith('|'+L.id))delete TK.done[k]});tkSave()}
const PL=(()=>{
const DAYS=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس'],MON=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const P=()=>{const d=store.get('pl',null)||{};['st','ev','focus','goals'].forEach(k=>{if(!d[k]||typeof d[k]!=='object')d[k]=k==='goals'?[]:{}});if(!Array.isArray(d.goals))d.goals=[];
  if(!d.mig){d.mig=1;Object.keys(d.st).forEach(id=>{const x=d.st[id];if(x&&x.done){try{const L=tkLesson(id);if(L&&!plGiven(L))plSetGiven(L,'',true)}catch(e){}delete x.done}});store.set('pl',d)}
  return d};
const save=d=>store.set('pl',d);
let tab=store.get('plTab','week'),wSel=null,mOff=0,g=null;
const iso=d=>d.toISOString().slice(0,10);
const addD=(s,n)=>{const d=new Date(s+'T00:00:00Z');d.setUTCDate(d.getUTCDate()+n);return iso(d)};
const fmt=s=>{const d=new Date(s+'T00:00:00Z');return d.getUTCDate()+' '+MON[d.getUTCMonth()]};
const uid=()=>Math.random().toString(36).slice(2,9);
function grade(){const G=tkGrades();if(!g||!G.includes(g))g=G.includes(dkS().g)?dkS().g:G[0];return g}
function lessons(w){return tkPeriods(grade(),w).map(tkLesson).filter(Boolean)}
/* أيام الحصص من الجدول: {lessonId: day} */
function dayMap(w){const m={};try{if(!tdHasTT())return m;for(let d=0;d<5;d++)for(let p=0;p<7;p++){const x=tdLessonFor(d,p,w);if(x&&+x.g===grade()&&x.L&&m[x.L.id]==null)m[x.L.id]=d}}catch(e){}return m}
const st=(d,id)=>d.st[id]||{};
function lsRow(d,L){const s=st(d,L.id),q=L.subj==='quran',S=plSecs(L.g),on=plGiven(L);
  const give=S.length>1?S.map(c=>`<button type="button" class="pl-b" data-tk="pl-give" data-id="${L.id}" data-sec="${c.id}" aria-pressed="${plSecOn(c,L)}">${tkI('check')}أعطيتها: ${esc(c.name)}</button>`).join('')
    :`<button type="button" class="pl-b" data-tk="pl-give" data-id="${L.id}" data-sec="${S[0]?S[0].id:''}" aria-pressed="${on}">${tkI('check')}أعطيتها</button>`;
  return `<li class="pl-l${on?' done':''}"><span class="pl-dot ${q?'q':'i'}" aria-hidden="true"></span><div class="pl-lt"><b>${esc(L.title)}</b><small>${q?'القرآن الكريم':'التربية الإسلامية'}${L.dom?'، '+esc(L.dom):''}</small>
   <input class="pl-note" data-tki="note" data-id="${L.id}" value="${esc(s.note||'')}" maxlength="120" placeholder="ملاحظة قصيرة: ما الذي أغيّره؟" aria-label="ملاحظة على ${esc(L.title)}"></div>
   <div class="pl-ck"><button type="button" class="pl-b" data-tk="pl-st" data-f="prep" data-id="${L.id}" aria-pressed="${!!s.prep}">${tkI('check')}حضّرتها</button>${give}
   ${L.built?`<a class="pl-b" href="#bag/lesson/${L.id}">صفحة الدرس</a>`:''}</div></li>`}
function evList(d,date){const E=d.ev[date]||[];return E.map(e=>`<li class="pl-ev">${esc(e.t)}<button type="button" data-tk="pl-evx" data-date="${date}" data-id="${e.id}" aria-label="احذف ${esc(e.t)}">${tkI('close')}</button></li>`).join('')}
function vWeek(d){const w=wSel==null?tkWeek():wSel,L=lessons(w),dm=dayMap(w),start=tkWStart(w),done=L.filter(plGiven).length;
  const has=Object.keys(dm).length>0;
  const days=DAYS.map((n,i)=>{const date=start?addD(start,i):'',ls=L.filter(x=>dm[x.id]===i);
    return `<section class="pl-day${date===tkToday()?' on':''}"><h3>${n}&nbsp; <small>${date?fmt(date):''}</small></h3>${has?(ls.length?`<ul class="pl-ls">${ls.map(x=>lsRow(d,x)).join('')}</ul>`:'<p class="pl-none">لا حصص لهذا الصف</p>'):''}
     <ul class="pl-evs">${date?evList(d,date):''}</ul>${date?`<form class="pl-add" data-date="${date}"><input data-tki="ev" maxlength="60" placeholder="أضف موعدًا" aria-label="موعد يوم ${n}"><button type="submit" class="pl-b" aria-label="أضف">${tkI('plus')}</button></form>`:''}</section>`}).join('');
  return `<div class="pl-wh"><button type="button" class="pl-ib" data-tk="pl-w" data-v="-1"${w<=0?' disabled':''} aria-label="الأسبوع السابق">${tkI('back')}</button><div><b>الأسبوع ${FD_WK[w]||''}</b><small>${tkWRange(w)} · أعطيت ${bgN(done)} من ${bgN(L.length)}</small></div><button type="button" class="pl-ib" data-tk="pl-w" data-v="1"${w>=FD_PLAN.length-1?' disabled':''} aria-label="الأسبوع التالي">${tkI('next')}</button>${w!==tkWeek()?`<button type="button" class="pl-b" data-tk="pl-w" data-v="0">هذا الأسبوع</button>`:''}</div>
   <label class="pl-focus"><b>تركيزي هذا الأسبوع</b><input data-tki="focus" data-w="${w}" value="${esc(d.focus[w]||'')}" maxlength="120" placeholder="جملة واحدة: ما الذي أريد أن يتغير في صفي هذا الأسبوع؟"></label>
   ${has?'':`<section class="pl-card"><h3>حصص الأسبوع<small>أدخل جدولك في «إعدادي» لتظهر كل حصة في يومها</small></h3><ul class="pl-ls">${L.map(x=>lsRow(d,x)).join('')}</ul><a class="pl-lnk" href="#tk/setup">أدخل جدولك</a></section>`}
   <div class="pl-days">${days}</div>`}
function vMonth(d){const t=new Date(),base=new Date(Date.UTC(t.getFullYear(),t.getMonth()+mOff,1)),y=base.getUTCFullYear(),m=base.getUTCMonth();
  const first=new Date(Date.UTC(y,m,1)),lead=first.getUTCDay(),n=new Date(Date.UTC(y,m+1,0)).getUTCDate(),cells=[];
  for(let i=0;i<lead;i++)cells.push('<div class="pl-mc off"></div>');
  for(let k=1;k<=n;k++){const s=iso(new Date(Date.UTC(y,m,k))),E=d.ev[s]||[],wi=FD_PLAN.findIndex(x=>x[0]===s),dw=new Date(s+'T00:00:00Z').getUTCDay();
    cells.push(`<div class="pl-mc${s===tkToday()?' on':''}${dw>4?' we':''}"><b>${k}</b>${wi>=0?`<i class="pl-wk">الأسبوع ${FD_WK[wi]}</i>`:''}${E.slice(0,3).map(e=>`<span>${esc(e.t)}</span>`).join('')}${E.length>3?`<span>+${E.length-3}</span>`:''}</div>`)}
  return `<div class="pl-wh"><button type="button" class="pl-ib" data-tk="pl-m" data-v="-1" aria-label="الشهر السابق">${tkI('back')}</button><div><b>${MON[m]} ${y}</b><small>المواعيد التي أضفتها في الأسبوع</small></div><button type="button" class="pl-ib" data-tk="pl-m" data-v="1" aria-label="الشهر التالي">${tkI('next')}</button>${mOff?'<button type="button" class="pl-b" data-tk="pl-m" data-v="0">هذا الشهر</button>':''}</div>
   <div class="pl-mg"><div class="pl-mh">${['ح','ن','ث','ر','خ','ج','س'].map(x=>`<span>${x}</span>`).join('')}</div><div class="pl-mb">${cells.join('')}</div></div>`}
function vTerm(d){const cur=tkWeek();
  return `<p class="pl-sub">خطة التوزيع للصف ${FD_GRN[grade()]}: ما أعطيته من كل أسبوع. اضغط الأسبوع لتفتحه.</p><ol class="pl-tm">${FD_PLAN.map((x,w)=>{const L=lessons(w),dn=L.filter(plGiven).length,pc=L.length?Math.round(dn/L.length*100):0;
    return `<li class="${w===cur?'on':''}${pc===100?' full':''}"><button type="button" data-tk="pl-open" data-w="${w}"><b>الأسبوع ${FD_WK[w]}</b><small>${tkWRange(w)}</small><span class="pl-bar"><i style="width:${pc}%"></i></span><em>${bgN(dn)} / ${bgN(L.length)}</em></button></li>`}).join('')}</ol>`}
function vGoals(d){const sug=['أجرّب استراتيجية حوار جديدة في الأسابيع القادمة','أسمع كل طالب يتلو آية كل أسبوع','أوثّق ملاحظة عن موهبة طالب كل أسبوع'];
  return `<p class="pl-sub">أهدافك المهنية بخطوات صغيرة. تبقى على جهازك.</p>
   <form class="pl-add pl-gadd"><input data-tki="goal" maxlength="100" placeholder="هدف جديد، ثم Enter" aria-label="هدف جديد"><button type="submit" class="pl-b">${tkI('plus')}أضف</button></form>
   ${d.goals.length?'':`<div class="pl-sug"><small>أمثلة تبدأ بها:</small>${sug.map(s=>`<button type="button" class="pl-b" data-tk="pl-gsug" data-t="${esc(s)}">${esc(s)}</button>`).join('')}</div>`}
   <ul class="pl-gls">${d.goals.map(G=>{const n=G.steps.filter(s=>s.done).length;return `<li class="pl-gl"><div class="pl-glh"><b>${esc(G.t)}</b><span>${bgN(n)} / ${bgN(G.steps.length)}</span><button type="button" class="pl-ib" data-tk="pl-gx" data-id="${G.id}" aria-label="احذف الهدف">${tkI('trash')}</button></div>
     <ul>${G.steps.map(s=>`<li><button type="button" class="pl-sck" data-tk="pl-gst" data-id="${G.id}" data-s="${s.id}" aria-pressed="${!!s.done}">${tkI('check')}</button><span${s.done?' class="dn"':''}>${esc(s.t)}</span></li>`).join('')}</ul>
     <form class="pl-add" data-goal="${G.id}"><input data-tki="step" maxlength="100" placeholder="خطوة تالية" aria-label="خطوة للهدف"><button type="submit" class="pl-b" aria-label="أضف الخطوة">${tkI('plus')}</button></form></li>`}).join('')}</ul>`}
function vDay(d){const now=new Date(Date.now()+3*3600e3),dow=now.getUTCDay(),date=tkToday(),w=tkWeek(),dm=dayMap(w),L=dow<=4?lessons(w).filter(x=>dm[x.id]===dow):[];
  tkLoad();const T=TK.todo.filter(x=>!x.done||x.day===date);
  return `<p class="pl-sub">${DAYS[dow]||(dow===5?'الجمعة':'السبت')} ${fmt(date)}</p>
   <section class="pl-card"><h3>حصص اليوم</h3>${L.length?`<ul class="pl-ls">${L.map(x=>lsRow(d,x)).join('')}</ul>`:`<p class="pl-none">${Object.keys(dm).length?'لا حصص لهذا الصف اليوم':'أدخل جدولك في «إعدادي» لتظهر حصص اليوم هنا.'}</p>`}</section>
   <section class="pl-card"><h3>مواعيد اليوم</h3><ul class="pl-evs">${evList(d,date)}</ul><form class="pl-add" data-date="${date}"><input data-tki="ev" maxlength="60" placeholder="أضف موعدًا" aria-label="موعد اليوم"><button type="submit" class="pl-b" aria-label="أضف">${tkI('plus')}</button></form></section>
   <section class="pl-card"><h3>مهامي<small>هي مهام «لوحة يومي»</small></h3><ul class="pl-tds">${T.map(x=>`<li><button type="button" class="pl-sck" data-tk="pl-td" data-id="${x.id}" aria-pressed="${!!x.done}">${tkI('check')}</button><span${x.done?' class="dn"':''}>${esc(x.t)}</span></li>`).join('')}</ul>
    <form class="pl-add pl-tadd"><input data-tki="todo" maxlength="140" placeholder="مهمة جديدة" aria-label="مهمة جديدة"><button type="submit" class="pl-b" aria-label="أضف">${tkI('plus')}</button></form></section>`}
const TABS=[['week','الأسبوع'],['month','الشهر'],['term','الفصل'],['goals','أهدافي'],['day','اليوم']];
function render(M){const d=P();grade();const G=tkGrades();
  M.innerHTML=`<div class="pl">${G.length>1?`<div class="pl-gr" role="group" aria-label="الصف">${G.map(x=>`<button type="button" class="pl-b" data-tk="pl-g" data-v="${x}" aria-pressed="${x===g}">الصف ${FD_GRN[x]}</button>`).join('')}</div>`:''}
   <div class="pl-tabs" role="tablist" aria-label="دفتري">${TABS.map(([k,n])=>`<button type="button" role="tab" data-tk="pl-tab" data-v="${k}" aria-selected="${tab===k}">${n}</button>`).join('')}</div>
   <div class="pl-body">${tab==='month'?vMonth(d):tab==='term'?vTerm(d):tab==='goals'?vGoals(d):tab==='day'?vDay(d):vWeek(d)}</div></div>`;
  M.querySelectorAll('form.pl-add').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();submit(f)}))}
function submit(f){const inp=f.querySelector('input'),v=(inp.value||'').trim();if(!v){inp.focus();return}const d=P(),k=inp.dataset.tki;
  if(k==='ev'){const dt=f.dataset.date;(d.ev[dt]=d.ev[dt]||[]).push({id:uid(),t:v.slice(0,60)})}
  else if(k==='goal')d.goals.push({id:uid(),t:v.slice(0,100),steps:[]});
  else if(k==='step'){const G=d.goals.find(x=>x.id===f.dataset.goal);if(G)G.steps.push({id:uid(),t:v.slice(0,100),done:false})}
  else if(k==='todo'){tkLoad();TK.todo.push({id:tkUid(),t:v.slice(0,140),day:tkToday(),done:false});tkSave()}
  save(d);tkRe();setTimeout(()=>{const n=document.querySelector(`#tkMain [data-tki="${k}"]`);n&&n.focus()},30)}
function act(a,t){const d=P();
  if(a==='pl-tab'){tab=t.dataset.v;store.set('plTab',tab);return tkRe()}
  if(a==='pl-g'){g=+t.dataset.v;return tkRe()}
  if(a==='pl-w'){const v=+t.dataset.v,w=wSel==null?tkWeek():wSel;wSel=v===0?null:Math.max(0,Math.min(FD_PLAN.length-1,w+v));return tkRe()}
  if(a==='pl-m'){const v=+t.dataset.v;mOff=v===0?0:mOff+v;return tkRe()}
  if(a==='pl-open'){wSel=+t.dataset.w;tab='week';store.set('plTab',tab);return tkRe()}
  if(a==='pl-st'){const s=d.st[t.dataset.id]=d.st[t.dataset.id]||{};s[t.dataset.f]=!s[t.dataset.f];save(d);return tkRe()}
  if(a==='pl-give'){const L=tkLesson(t.dataset.id);if(!L)return;const on=t.getAttribute('aria-pressed')!=='true';plSetGiven(L,t.dataset.sec,on);if(on){const s=d.st[L.id]=d.st[L.id]||{};s.prep=true;save(d)}return tkRe()}
  if(a==='pl-evx'){const E=d.ev[t.dataset.date]||[];d.ev[t.dataset.date]=E.filter(x=>x.id!==t.dataset.id);if(!d.ev[t.dataset.date].length)delete d.ev[t.dataset.date];save(d);return tkRe()}
  if(a==='pl-gsug'){d.goals.push({id:uid(),t:t.dataset.t,steps:[]});save(d);return tkRe()}
  if(a==='pl-gx'){if(!tkSure(t,'اضغط ثانيةً لحذف الهدف'))return;d.goals=d.goals.filter(x=>x.id!==t.dataset.id);save(d);return tkRe()}
  if(a==='pl-gst'){const G=d.goals.find(x=>x.id===t.dataset.id),s=G&&G.steps.find(x=>x.id===t.dataset.s);if(s)s.done=!s.done;save(d);return tkRe()}
  if(a==='pl-td'){tkLoad();const x=TK.todo.find(x=>x.id===t.dataset.id);if(x){x.done=!x.done;x.day=tkToday()}tkSave();return tkRe()}}
function input(n,t,e){const d=P();
  if(n==='note'){const s=d.st[t.dataset.id]=d.st[t.dataset.id]||{};s.note=t.value.slice(0,120);save(d)}
  if(n==='focus'){d.focus[t.dataset.w]=t.value.slice(0,120);save(d)}}
return {render,act,input};
})();
TK_PAGES.planner=PL;
if(!TK_T.some(x=>x[0]==='planner'))TK_T.splice(2,0,['planner','دفتري: يومي وأسبوعي وشهري','ai-calendar','خطّط أسبوعك وشهرك وفصلك في مكان واحد: لكل حصة «حضّرتها» و«أعطيتها» وملاحظة، ومواعيدك، وتركيز الأسبوع، وأهدافك المهنية بخطوات','#tk/planner','b',2]);
