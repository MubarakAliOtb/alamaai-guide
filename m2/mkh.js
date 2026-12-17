/* ================= الرئيسية بهوية «سبورة ودفتر وقلم» (m2/mkh.js) =================
   تلفّ alTodayHTML بعد رأس الرئيسية (hm.js): الرأس كما هو بوظيفته، وما بعده أقسام بعرض الصفحة تتناوب بين الدفتر والسبورة:
   عنوان كبير خفيف، وكلمة واحدة عليها أثر القلم، وصورة مطبوعة ملقاة بحافتها البيضاء، وخطوط شعرية مكان البطاقات.
   البيانات والمعالجات كما هي: data-n5set و#alCard وdata-alsit وdata-alirt وdata-open-search و.al-count و.fd-hello.
   إن تعذّر شيء عادت الصفحة إلى صيغتها السابقة. */
const MKH=(()=>{
const img=(n,big,small,sizes,cap,r)=>`<figure class="mk-photo mk-rise" style="--r:${r}deg">${alImg(n,big,small,sizes,true)}<figcaption>${cap}</figcaption></figure>`;
function sits(){return AL_SITS.map(id=>FD_DO.find(x=>x.id===id)).filter(Boolean).map((x,i)=>`<div role="listitem"><button type="button" class="al-sit mkh-sit" data-alsit="${x.id}"><i class="mk-num" aria-hidden="true">${i+1}</i><span><b>${esc(x.t)}</b><small>${esc((FD_DOC.find(c=>c[0]===x.c)||[])[1]||'')}</small></span></button></div>`).join('')}
function quick(){const all=TK_T.map(tkTool);const ids=tkPins().slice(0,6);AL_TOOLS0.forEach(id=>{if(ids.length<6&&!ids.includes(id))ids.push(id)});
  return ids.map(id=>all.find(t=>t.id===id)).filter(Boolean).map(t=>`<a class="al-qt mkh-qt" href="${t.href}">${mkToolI(t.id,44)}<span>${esc(t.name)}</span></a>`).join('')}
function hero(h){/* رأس hm.js: تحية بخط اليد، وخط القلم تحت آخر كلمة في العنوان */
  return h.replace('<p class="al-hi">','<p class="al-hi mk-hand">').replace(/(<h1 id="alH1">)([^<]+)(<\/h1>)/,(m,a,t,z)=>a+mkLast(t,'ul')+z)
    .replace(/<p class="al-wel">([^<]*)<\/p>/,(m,t)=>`<p class="al-wel mkh-wel">${mkNote('اختر صفك مرة واحدة','down',26)}</p>`)}
function html(h){const S='<section class="al-hero2"',i0=h.indexOf(S);if(i0<0)return h;const i1=h.indexOf('</section>',i0);if(i1<0)return h;
  const head=h.slice(0,i0).replace('class="al no-m2','class="al no-m2 mkh'),H=hero(h.slice(i0,i1+10));
  const N=alLsN(),T=TK_T.length;let lab=0;try{lab=SCEN.length}catch(e){}
  const D=TOC.doors.filter(d=>d.label!=='الملاحق'),nD=D.length,nP=D.reduce((n,d)=>n+d.parts.length,0);
  const W='(min-width:900px) 30vw, 86vw';
  return head+`<div class="mk-draw mkh-hero">${H}</div>
  <section class="mkh-band al-bleed al-rv mk-draw"><div class="al-wrap mkh-bg">
    <div class="mkh-btx"><h2>في الحصة، كل ما تحتاجه على بعد <span class="mk-ring">لمسة</span></h2><p>حلول المواقف بخطواتها العملية، وأدواتك المثبّتة، دون مغادرة هذه الصفحة.</p></div>
    ${img('classroom',1800,900,'(min-width:900px) 38vw, 86vw','قبل أن يدخل الطلاب',-2.4)}</div></section>
  <div class="al-wrap al-sec mkh-duo">
    <section class="al-rv" aria-labelledby="alSitH"><div class="mkh-sh"><h2 id="alSitH">مسعف المواقف</h2><a href="#do">كل المواقف ←</a></div><div class="mkh-sits" role="list">${sits()}</div></section>
    <section class="al-rv" style="--d:.08s" aria-labelledby="alQtH"><div class="mkh-sh"><h2 id="alQtH">أدواتي السريعة</h2><a href="#tools">كل الأدوات ←</a></div><div class="mkh-qts">${quick()}</div></section>
  </div>
  <div class="al-wrap al-nag">${tkBkNagHTML()}</div>
  <div class="al-wrap al-most"><div class="fd-hello"></div></div>
  <div class="al-wrap al-sec"><div class="mkh-sh al-rv"><h2>عوالم الدليل</h2></div><div class="mkh-worlds">
    <a class="mkh-world" href="#lessons">${img('lessons',1800,900,W,'مقعد وسبورة',-1.3)}<h3>دروسي</h3><p>${N} ${alN(N,'حصة','حصة','حصص')} بعروضها للصفوف من السادس إلى التاسع</p><span>افتح دروسي ←</span></a>
    <a class="mkh-world" href="#tools">${img('tools',1800,900,W,'عُدّة المعلم',1.2)}<h3>أدواتي</h3><p>${T} ${alN(T,'أداة','أداة','أدوات')} قبل الحصة وفيها وبعدها، وألعاب تفاعلية</p><span>افتح أدواتي ←</span></a>
    <a class="mkh-world" href="#guide">${img('glow',1200,700,W,'يُفتح عند الحاجة',-.7)}<h3>الدليل</h3><p>${nD} ${alN(nD,'بابًا','باب','أبواب')} في ${nP} ${alN(nP,'جزءًا','جزء','أجزاء')}، يُفتح عند الحاجة</p><span>افتح الدليل ←</span></a></div></div>
  <div class="al-wrap al-sec"><div class="mkh-stats">
    <div class="al-rv"><b class="al-count mk-num" data-n="${N}">${N}</b><span>${alN(N,'حصة','حصة','حصص')} بعروضها</span></div>
    <div class="al-rv" style="--d:.06s"><b class="al-count mk-num" data-n="${T}">${T}</b><span>${alN(T,'أداة','أداة','أدوات')} صفية</span></div>
    <div class="al-rv" style="--d:.12s"><b class="al-count mk-num" data-n="${nP}">${nP}</b><span>${alN(nP,'جزءًا','جزء','أجزاء')} في ${nD} ${alN(nD,'بابًا','باب','أبواب')}</span></div>
    ${lab?`<div class="al-rv" style="--d:.18s"><b class="al-count mk-num" data-n="${lab}">${lab}</b><span>${alN(lab,'موقفًا','موقف','مواقف')} للتدرّب</span></div>`:''}</div></div>
  <div class="al-wrap al-sec"><div class="mkh-stu al-rv"><a class="mkh-stu-a" href="student/index.html">${mkI('backpack',58)}<span><b>دليل الطالب الألمعي</b><small>صفحة لطلابك برابط مباشر: بوصلة لمهارات التعلّم، وحقيبة لكل درس، وشجيرات وملخصات تُحمَّل، وألعاب على دروسهم. بلا اسم ولا حساب.</small></span><span class="mkh-stu-go">${gzF('افتح دليل الطالب','افتحي دليل الطالب')} ←</span></a><button type="button" class="al-lk mkh-stu-c" data-stucopy>${gzF('انسخ رابطه لطلابك','انسخي رابطه لطلابك')}</button></div></div>
  <section class="mkh-band al-bleed al-rv mk-draw"><div class="al-wrap mkh-bg mkh-flip">
    <div class="mkh-btx"><h2><span class="mk-ul">ارتقاء</span>: مهمة لكل موهوب في كل حصة</h2><p>لكل حصة في «دروسي» مهمة ارتقاء جاهزة، بنصّها والسمة التي تخدمها في الموهوب.</p><button type="button" class="mkh-btn" data-alirt="">مهمة الحصة المختارة ←</button></div>
    ${img('rocket',1800,900,'(min-width:900px) 34vw, 86vw','صاروخ من أقلام',1.6)}</div></section>
  <div class="al-wrap al-sec"><section class="mkh-flash al-rv" aria-labelledby="alFlH"><div class="mkh-fb"><h2 class="mkh-lab" id="alFlH"><span class="mk-tag">ومضة اليوم</span></h2>${fdTodayHTML()}<a class="al-lk" href="#feed">كل البطاقات ←</a></div>${img('reading',900,600,'(min-width:760px) 280px, 70vw','ركن القراءة',-1.3)}</section></div>
  <section class="mkh-band al-bleed al-rv mk-draw"><div class="al-wrap mkh-bg">
    <div class="mkh-btx"><h2>مرجع يُفتح عند <span class="mk-ring">الحاجة</span>، لا كتاب يُقرأ من أوله</h2><p>ابدأ من سؤال الغد، وسيأخذك الدليل إلى الصفحة التي تحلّه.</p><button type="button" class="mkh-btn" data-open-search>${tkIc('i-search')}<span>ابحث في الدليل والبطاقات</span></button></div>
    ${img('flying',1600,900,'(min-width:900px) 30vw, 80vw','صفحات تطير',-2.4)}</div></section>
  <div class="al-wrap al-foot"><a class="al-fbk" href="${FD_FORM}">${mkI('send',40)}<span><b>إرسال ملاحظة</b><small>رأيك يصل إلى بريد معدّ الدليل برسالة جاهزة من بريدك</small></span></a></div>
</div>`}
return {html};
})();
{const AL1=alTodayHTML;alTodayHTML=function(){const h=AL1.apply(this,arguments);try{return MKH.html(h)}catch(e){return h}}}
/* «دليل الطالب الألمعي» (كان «ركن الطالب»): نسخ رابطه المباشر */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-stucopy]');if(!b)return;const u=new URL('student/',location.href.split('#')[0]).href,ok=()=>{const t=b.textContent;b.textContent='نُسخ الرابط';setTimeout(()=>{b.textContent=t},1800)};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(u).then(ok,()=>{prompt('رابط دليل الطالب الألمعي',u)});else prompt('رابط دليل الطالب الألمعي',u)});
