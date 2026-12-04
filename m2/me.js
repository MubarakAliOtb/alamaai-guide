/* ================= «ملفي» (المرحلة الأولى من الواجهة الجديدة) =================
   يضيف إلى رأس صفحة «ملفي» (#me): الاسم والمدرسة كما يظهران في الشهادات والكشوف (BG.teacher وBG.school)،
   وموجز عمل من بيانات المعلم نفسها (دفتري والحقيبة)، و«ما أحتاجه»، و«إعداداتي» (المخاطبة والنسخة الاحتياطية).
   ما كان في الصفحة من تقدّم القراءة والأوسمة والمتابعة يبقى تحته كما هو. */
const ME=(()=>{
const chev=`<svg class="ic me2-ch" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>`;
function stats(){let taught=0,total=0,given=0,kids=0,steps=0;
  try{const P=store.get('pl',null)||{};taught=Object.values(P.st||{}).filter(s=>s&&s.done).length;(P.goals||[]).forEach(g=>(g.steps||[]).forEach(s=>{if(s.done)steps++}))}catch(e){}
  try{tkGrades().forEach(g=>FD_PLAN.forEach((x,w)=>{total+=tkPeriods(g,w).length}))}catch(e){}
  try{bgLoad();const wk=Date.now()-7*864e5;(BG.classes||[]).forEach(c=>{const d=BG.data[c.id]||{};kids+=(d.students||[]).length;(d.log||[]).forEach(l=>{if(l.d>0&&new Date(l.date).getTime()>wk)given++})})}catch(e){}
  return {taught,total,given,kids,steps}}
function html(){bgLoad();const S=stats(),f=gzIsF(),nm=BG.teacher||'';
  const st=(n,l,s)=>`<li><b>${bgN(n)}</b><span>${l}</span>${s?`<small>${s}</small>`:''}</li>`;
  const row=(href,ic,t,s)=>`<li><a class="me2-r" href="${href}"><span class="me2-ic">${tkIc(ic)}</span><span><b>${t}</b><small>${s}</small></span>${chev}</a></li>`;
  return `<section class="me2" aria-labelledby="me2H"><h2 id="me2H" class="me2-vh">ملفي</h2>
   <div class="me2-h"><span class="me2-av" aria-hidden="true">${nm?esc(nm.replace(/^(أ\.|أ\/|الأستاذة?)\s*/,'').charAt(0)):'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>'}</span>
    <div class="me2-f"><label><span>اسمي كما يظهر في الشهادات والكشوف</span><input data-mex="teacher" value="${esc(nm)}" maxlength="60" autocomplete="name" placeholder="أ. ..."></label>
     <label><span>مدرستي</span><input data-mex="school" value="${esc(BG.school||'')}" maxlength="80" autocomplete="organization" placeholder="اسم المدرسة"></label></div></div>
   <ul class="me2-st" aria-label="موجز عملي">${st(S.taught,'حصة أعطيتها',S.total?'من '+bgN(S.total)+' في الفصل':'')}${st(S.given,'تشجيع منحته','في سبعة أيام')}${st(S.kids,f?'طالبة في صفوفي':'طالب في صفوفي','')}${st(S.steps,'خطوة من أهدافي','')}</ul>
   <div class="me2-two"><div><h3>ما أحتاجه</h3><ul class="me2-rs">
     ${row('#bag','ai-toolbox','حقيبة الصف',f?'طالباتي ورحلتهن ورصدهن':'طلابي ورحلتهم ورصدهم')}${row('#tk/planner','ai-calendar','دفتري','يومي وأسبوعي وشهري وفصلي')}${row('#bag/certs','ai-scroll','الشهادات','قوالب تُحرَّر وتُصدَّر')}
     ${row('#tk/folio','ai-books','سجل إنجازي','صفحة لكل إنجاز، ويخرج ملف PDF')}${row('#tk/proof','ai-clipboard','ملف أدلة الأداء','أدلتك على البنود قبل زيارة الموجّه')}${row('#feedback','i-msg','أرسل ملاحظتك','اقتراح أو خطأ أو تجربة من صفك')}</ul></div>
    <div><h3>إعداداتي</h3><div class="me2-set">
     <div class="me2-sr"><span><b>المخاطبة</b><small>تتغير بها صيغ الدليل كله</small></span><div class="me2-seg" role="group" aria-label="المخاطبة"><button type="button" data-mex="g" data-v="m" aria-pressed="${!f}">معلم</button><button type="button" data-mex="g" data-v="f" aria-pressed="${f}">معلمة</button></div></div>
     <div class="me2-sr"><span><b>نسختي الاحتياطية</b><small>${BG.backupAt?'آخر نسخة للحقيبة: '+esc(String(BG.backupAt).slice(0,10)):'الحقيبة والدفتر والأدوات في ملف واحد'}</small></span><a class="me2-b" href="#tk/backup">نزّل نسخة</a></div>
    </div></div></div></section>`}
let bound=false;
function bind(){if(bound)return;bound=true;
  document.addEventListener('change',e=>{const t=e.target.closest('.me2 input[data-mex]');if(!t)return;bgLoad();const k=t.dataset.mex,v=t.value.trim();
    if(k==='teacher')BG.teacher=v.slice(0,60);else if(k==='school')BG.school=v.slice(0,80);else return;bgSave();toast('حُفظ');
    if(k==='teacher'){const a=document.querySelector('.me2-av');if(a)a.textContent=(v.replace(/^(أ\.|أ\/|الأستاذة?)\s*/,'').charAt(0))||''}});
  document.addEventListener('click',e=>{const t=e.target.closest('.me2 [data-mex="g"]');if(!t)return;gzSet(t.dataset.v);fdRender()})}
return {html,bind};
})();
{const ME0=fdMeHTML;fdMeHTML=function(){let h=ME0.apply(this,arguments);try{ME.bind();
  h=h.replace(/<div class="me-card"><h2>[\s\S]*?<\/h2><p>تقدّمك في الدليل<\/p>/,'<div class="me-card"><h2>تقدّمك في الدليل</h2>');
  h=h.replace(/<h2 class="a9-h3 me-sec">ملاحظاتك<\/h2><a class="fd-fb"[\s\S]*?<\/a>/,'');
  return ME.html()+h}catch(e){console.error(e);return h}}}
