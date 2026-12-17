/* ================= صفحة «أدواتي» (m2/tl.js) — بهوية «سبورة ودفتر وقلم» =================
   تحل محل tkToolsHTML: عنوان كبير خفيف وشريط مسطّر بعدد الأدوات، ثم أربع مساحات (حقيبة الصف، دفتر المعلم، الحلول البصرية،
   هندسة تجربة التعلّم) بأيقونة مرسومة لكل منها، ثم تبويبات لحظات اليوم وبحث في شريط ثابت، ثم المثبَّتة.
   الأوضح في العرض: أدوات كل لحظة مجموعات بحسب ما يريده المعلم («أبدأ يومي»، «أُعدّ الاختبار»…)، لكل أداة أيقونة بالقلم
   واسمها وسطر عملها بين خطوط شعرية. وتبويب الألعاب رفّ أغلفة (m2/gs.js).
   البيانات كما هي: TK_T وtkTool وtkPins، والتثبيت بمعالج الصفحة نفسه (data-tkpin) فيعيد رسم الصفحة،
   والتبويب والبحث يبقيان بعد إعادة الرسم. البحث يشمل الأدوات والألعاب كلها مهما كان التبويب. */
const TL=(()=>{
let tab=store.get('tlTab','b'),q='';
const SP=[['#bag/map','bag','حقيبة الصف','طلابك ونقاطهم ودرجاتهم وشهاداتهم'],['#nb','nb','دفتر المعلم','الأنظمة والخطط والمهام والقوائم'],['#vs','vs','الحلول البصرية','وسائل تعمل نشاطًا على شاشة الحصة'],['lxd/index.html','lxd','هندسة تجربة التعلّم','صمّم الحصة وشغّلها وقِس أثرها']];
/* مجموعات كل لحظة: [العنوان، معرّفات الأدوات]. ما لم يُذكر هنا يظهر في مجموعة «أدوات أخرى» آخر القسم */
const GR={b:[['أبدأ يومي',['setup','today','planner','plan','book','subs']],['أُعدّ الاختبار',['quiz','final','custom','spec']],['أجهّز أوراقي ووسائلي',['choice','lmap','think','forms','rubric','xw']],['أُثري الدرس',['qima','rawi','radio','prompt']],['أستعين',['kid','ask','check']]],
  d:[['أعرض وأدير',['run','decks','kit','stations','seat']],['أحاور وأفكّر',['qabas','probe','build','cases','timeline']],['أحفّظ وأتلو',['hifzd','tajw']],['أقوّم وأحفّز',['live','review','jar','proj']]],
  a:[['أوثّق',['rasd','log','proof','folio','sfolio','wcard']],['أحلّل وأعالج',['tana','plans','fbk','hifz','slog']],['أتواصل وأحفظ',['report','parent','backup']],['لطلابي',['student']]]};
const norm=x=>fdNorm(x||'');
function row(t,pins){const on=pins.includes(t.id);
  return `<li class="tl-r" data-m="${t.m}" data-q="${esc(norm(t.name+' '+t.desc+' '+(t.by||'')))}"><a class="tl-a" href="${t.href}"${t.id==='book'?' data-book':''}>${mkToolI(t.id,44)}<span class="tl-t"><b>${esc(t.name)}</b><small>${esc(t.desc)}</small>${t.by?`<small class="tl-by">${esc(TK_FUN.name)}، إعداد وتطوير: <bdi>${esc(t.by)}</bdi></small>`:''}</span></a>
   <button type="button" class="tl-pin" data-tkpin="${t.id}" aria-pressed="${on}" aria-label="${on?'ألغِ تثبيت':'ثبّت'} ${esc(t.name)}" title="${on?'ألغِ التثبيت':'ثبّت في الأعلى'}">${tkSvg(TK_P.star)}</button></li>`}
function groups(m,list,pins){const used=new Set(),out=[];(GR[m]||[]).forEach(([h,ids],i)=>{const ts=ids.map(id=>list.find(t=>t.id===id)).filter(Boolean);ts.forEach(t=>used.add(t.id));
    if(ts.length)out.push(`<div class="tl-g"><h4 class="tl-gh"><i class="mk-num" aria-hidden="true">${i+1}</i>${h}</h4><ul class="tl-list">${ts.map(t=>row(t,pins)).join('')}</ul></div>`)});
  const rest=list.filter(t=>!used.has(t.id));if(rest.length)out.push(`<div class="tl-g"><h4 class="tl-gh"><i class="mk-num" aria-hidden="true">${out.length+1}</i>أدوات أخرى</h4><ul class="tl-list">${rest.map(t=>row(t,pins)).join('')}</ul></div>`);
  return out.join('')}
function html(){const pins=tkPins(),all=TK_T.map(tkTool);if(!TK_M.some(m=>m[0]===tab))tab='b';
  const top=(typeof tkBkNagHTML==='function'?tkBkNagHTML():'')+(typeof tkSetupCta==='function'?tkSetupCta():'')+(typeof tkCtxBarHTML==='function'?tkCtxBarHTML():'');
  const pinned=pins.map(id=>all.find(t=>t.id===id)).filter(Boolean),nG=all.filter(t=>t.m==='g').length;
  return `<div class="tl mk-draw">
   <div class="do-head tl-head"><h2><span class="mk-ul">أدواتي</span></h2><p>مرتبة بلحظات يومك، وفي كل لحظة مجموعات بحسب الغاية. ثبّت ما يتكرر استعماله بالنجمة، وابحث بكلمة من اسم الأداة أو عملها.</p>
    <div class="mk-bar"><span><b>أدواتي</b>قبل الحصة وفيها وبعدها</span><span class="mk-num">${bgN(all.length-nG)} أداة · ${bgN(nG)} لعبة</span></div></div>${top}
   <nav class="tl-sps" aria-label="مساحات العمل">${SP.map(s=>`<a class="tl-sp" href="${s[0]}">${mkToolI(s[1],56)}<span><b>${s[2]}</b><small>${s[3]}</small></span></a>`).join('')}</nav>
   <div class="tl-bar"><div class="tl-tabs" role="tablist" aria-label="لحظات اليوم">${TK_M.map(([m,h])=>`<button type="button" role="tab" data-tltab="${m}" aria-selected="${m===tab}">${h}<i class="mk-num">${bgN(all.filter(t=>t.m===m).length)}</i></button>`).join('')}</div>
    <label class="tl-find">${tkI('search')}<input type="search" data-tlq value="${esc(q)}" placeholder="ابحث عن أداة أو لعبة" aria-label="ابحث في الأدوات والألعاب" autocomplete="off" enterkeyhint="search"></label></div>
   ${pinned.length?`<div class="tl-pins" aria-label="أدواتك المثبتة"><b>المثبتة</b>${pinned.map(t=>`<a class="tl-chip" href="${t.href}">${mkToolI(t.id,26)}<span>${esc(t.name)}</span></a>`).join('')}</div>`:`<p class="tl-hint">${mkNote('اضغط النجمة فتثبت الأداة هنا','curl',54)}</p>`}
   ${TK_M.map(([m,h,s])=>{const list=all.filter(t=>t.m===m);return `<section class="tl-sec" data-tlsec="${m}"${m===tab?'':' hidden'}><h3 class="tl-h">${h}<small>${s}</small></h3>${m==='g'?GS.html(list,pins):groups(m,list,pins)}</section>`}).join('')}
   <div class="tk-empty tl-none" hidden><b>لا أداة بهذا الاسم</b><span>جرّب كلمة أخرى، مثل: اختبار، حفظ، لعبة، مجموعات، مقاعد.</span></div></div>`}
/* البحث: كل الأقسام ظاهرة بما يطابق، وبلا بحث يظهر قسم التبويب وحده */
function apply(){const R=document.querySelector('.tl');if(!R)return;const n=norm(q.trim());let hits=0;
  R.querySelectorAll('.tl-sec').forEach(sec=>{let k=0;sec.querySelectorAll('.tl-g').forEach(g=>{let kg=0;g.querySelectorAll('.tl-r').forEach(r=>{const ok=!n||r.dataset.q.includes(n);r.hidden=!ok;if(ok)kg++});g.hidden=!kg;k+=kg});
    if(sec.dataset.tlsec==='g')k+=GS.filter(n);
    sec.hidden=n?k===0:sec.dataset.tlsec!==tab;hits+=k});
  R.classList.toggle('tl-q',!!n);const none=R.querySelector('.tl-none');if(none)none.hidden=!n||hits>0;
  R.querySelectorAll('[data-tltab]').forEach(b=>b.setAttribute('aria-selected',!n&&b.dataset.tltab===tab))}
document.addEventListener('input',e=>{const el=e.target;if(el&&el.matches&&el.matches('[data-tlq]')){q=el.value;apply()}});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-tltab]');if(!b)return;tab=b.dataset.tltab;store.set('tlTab',tab);
  const inp=document.querySelector('[data-tlq]');if(inp&&inp.value){inp.value='';q=''}apply();
  const bar=document.querySelector('.tl-bar');if(bar){const y=bar.getBoundingClientRect().top;if(y<0)bar.scrollIntoView({block:'start'})}});
return {html,apply};
})();
{const T0=tkToolsHTML;tkToolsHTML=function(){setTimeout(TL.apply,0);try{return TL.html()}catch(e){return T0.apply(this,arguments)}}}
