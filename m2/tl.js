/* ================= صفحة «أدواتي» الجديدة (المرحلة الأولى من الواجهة الجديدة) =================
   تحل محل tkToolsHTML: أربع مساحات في الأعلى (حقيبة الصف، دفتر المعلم، الحلول البصرية، هندسة تجربة التعلّم)،
   ثم شريط ثابت بتبويبات لحظات اليوم وبحث، ثم المثبَّتة شرائح، ثم الأدوات صفوفًا مقروءة بلا شارات «جديد».
   البيانات كما هي: TK_T وtkTool وtkPins، والتثبيت بمعالج الصفحة نفسه (data-tkpin) فيعيد رسم الصفحة،
   والتبويب والبحث يبقيان بعد إعادة الرسم. البحث يشمل الأدوات كلها مهما كان التبويب. */
const TL=(()=>{
let tab=store.get('tlTab','b'),q='';
const SP=[['#bag/map','ai-toolbox','حقيبة الصف','طلابك ونقاطهم ودرجاتهم وشهاداتهم'],['#nb','ai-books','دفتر المعلم','الأنظمة والخطط والمهام والقوائم'],['#vs','ai-layout','الحلول البصرية','وسائل تعمل نشاطًا على شاشة الحصة'],['lxd/index.html','ai-peak','هندسة تجربة التعلّم','صمّم الحصة وشغّلها وقِس أثرها']];
const norm=x=>fdNorm(x||'');
function row(t,pins){const on=pins.includes(t.id);
  return `<li class="tl-r" data-m="${t.m}" data-q="${esc(norm(t.name+' '+t.desc+' '+(t.by||'')))}"><a class="tl-a" href="${t.href}"${t.id==='book'?' data-book':''}><span class="tl-ic">${tkIc(t.ic)}</span><span class="tl-t"><b>${esc(t.name)}</b><small>${esc(t.desc)}</small>${t.by?`<small class="tl-by">${esc(TK_FUN.name)}، إعداد وتطوير: <bdi>${esc(t.by)}</bdi></small>`:''}</span></a>
   <button type="button" class="tl-pin" data-tkpin="${t.id}" aria-pressed="${on}" aria-label="${on?'ألغِ تثبيت':'ثبّت'} ${esc(t.name)}" title="${on?'ألغِ التثبيت':'ثبّت في الأعلى'}">${tkSvg(TK_P.star)}</button></li>`}
function html(){const pins=tkPins(),all=TK_T.map(tkTool);if(!TK_M.some(m=>m[0]===tab))tab='b';
  const top=(typeof tkBkNagHTML==='function'?tkBkNagHTML():'')+(typeof tkSetupCta==='function'?tkSetupCta():'')+(typeof tkCtxBarHTML==='function'?tkCtxBarHTML():'');
  const pinned=pins.map(id=>all.find(t=>t.id===id)).filter(Boolean);
  return `<div class="tl">
   <div class="do-head"><h2>أدواتي</h2><p>${bgN(all.length)} أداة ولعبة مرتبة بلحظات يومك. ثبّت ما تستعمله كثيرًا بالنجمة، وابحث بكلمة من اسمها أو عملها.</p></div>${top}
   <nav class="tl-sps" aria-label="مساحات العمل">${SP.map(s=>`<a class="tl-sp" href="${s[0]}"><span class="tl-ic">${tkIc(s[1])}</span><span><b>${s[2]}</b><small>${s[3]}</small></span></a>`).join('')}</nav>
   <div class="tl-bar"><div class="tl-tabs" role="tablist" aria-label="لحظات اليوم">${TK_M.map(([m,h])=>`<button type="button" role="tab" data-tltab="${m}" aria-selected="${m===tab}">${h}<i>${bgN(all.filter(t=>t.m===m).length)}</i></button>`).join('')}</div>
    <label class="tl-find">${tkI('search')}<input type="search" data-tlq value="${esc(q)}" placeholder="ابحث عن أداة أو لعبة" aria-label="ابحث في الأدوات والألعاب" autocomplete="off" enterkeyhint="search"></label></div>
   ${pinned.length?`<div class="tl-pins" aria-label="أدواتك المثبتة"><b>المثبتة</b>${pinned.map(t=>`<a class="tl-chip" href="${t.href}">${tkIc(t.ic)}<span>${esc(t.name)}</span></a>`).join('')}</div>`:`<p class="tl-hint">${tkSvg(TK_P.star)}<span>اضغط النجمة على أي أداة لتثبيتها هنا.</span></p>`}
   ${TK_M.map(([m,h,s])=>`<section class="tl-sec" data-tlsec="${m}"${m===tab?'':' hidden'}><h3 class="tl-h">${h}<small>${s}</small></h3>${m==='g'?`<p class="tl-fun"><a href="${TK_FUN.href}">${TK_FUN.go}</a></p>`:''}<ul class="tl-list">${all.filter(t=>t.m===m).map(t=>row(t,pins)).join('')}</ul></section>`).join('')}
   <div class="tk-empty tl-none" hidden><b>لا أداة بهذا الاسم</b><span>جرّب كلمة أخرى، مثل: اختبار، حفظ، لعبة، مجموعات، مقاعد.</span></div></div>`}
/* البحث: كل الأقسام ظاهرة بما يطابق، وبلا بحث يظهر قسم التبويب وحده */
function apply(){const R=document.querySelector('.tl');if(!R)return;const n=norm(q.trim());let hits=0;
  R.querySelectorAll('.tl-sec').forEach(sec=>{let k=0;sec.querySelectorAll('.tl-r').forEach(r=>{const ok=!n||r.dataset.q.includes(n);r.hidden=!ok;if(ok)k++});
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
