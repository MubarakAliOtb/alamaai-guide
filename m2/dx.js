/* ================= «حلول المواقف» بهوية «سبورة ودفتر وقلم» (m2/dx.js) =================
   يحلّ محل fdDoHTML (المعرّفات والمعالجات كما هي: #fdDoQ و data-doc و details.do-it#do-<id>):
   رأس ورقي بعنوان خفيف وخط قلم وصورة مطبوعة، بحث بخط واحد، تبويبات تحتها خط القلم، والمواقف صفوف بخطوط شعرية وأيقونة
   مرسومة بحسب مجموعتها؛ والحل: خطوات بأرقام القلم، و«قل» بخط اليد للعنوان وحده (الجملة بخط المتن لأنها قد تحمل نصًّا شرعيًّا)،
   و«تجنّب» بعلامة القلم لا بلون أحمر. الصفحة تُعاد كتابتها مع كل حرف في البحث، فلا تُعاد حركة الدخول بعد أول مرة. */
const DX_IC={class:'desk-student',talk:'question-answer',kids:'hand-raise',quran:'mushaf',other:'home'};
let dxSeen=false;
fdDoHTML=function(){const qn=fdNorm(fdDoQ.trim());const list=FD_DO.filter(d=>(!fdDoC||d.c===fdDoC)&&(!qn||n5DoMatch(fdNorm(d.t+' '+d.st.join(' ')+' '+d.say+' '+(d.kw||'')),qn)));
  const inn=dxSeen?' in':'';dxSeen=true;
  return `<div class="dx mk-draw${inn}"><div class="do-head dx-head"><div class="dx-top"><div class="dx-ht"><p class="dx-k"><span class="mk-hand mk-tilt">موقف يتكرر، وحلّ مجرَّب</span></p><h2>حلول <span class="mk-ul">المواقف</span></h2><p>اختر الموقف الذي تمر به: ثلاث خطوات، وجملة تقولها، وما تتجنبه، والبطاقات التي يقوم عليها الحل.</p></div>
    <figure class="mk-photo mk-rise${inn} dx-ph" style="--r:1.6deg"><img decoding="async" src="m2/img/do.webp" alt=""><figcaption>في الحصة، الآن</figcaption></figure></div>
  <label class="do-q"><svg class="ic" aria-hidden="true"><use href="#i-search"/></svg><input id="fdDoQ" type="search" aria-label="البحث في «حلول المواقف»" autocomplete="off" placeholder="صف موقفك بكلمة: سؤال، حفظ، وقت…" value="${esc(fdDoQ)}"></label>
  <div class="fd-cols do-cats dx-tabs"><button class="${fdDoC?'':'on'}" data-doc="" aria-pressed="${!fdDoC}">الكل<small class="mk-num">${ar(FD_DO.length)}</small></button>${FD_DOC.map(([k,n])=>`<button class="${fdDoC===k?'on':''}" data-doc="${k}" aria-pressed="${fdDoC===k}">${n}<small class="mk-num">${ar(FD_DO.filter(d=>d.c===k).length)}</small></button>`).join('')}</div></div>
  <div class="do-list dx-list">${list.length?list.map(d=>`<details class="do-it dx-it" id="do-${d.id}"><summary>${mkI(DX_IC[d.c]||'idea',44)}<span class="dx-st"><span class="do-cat">${FD_DOC.find(x=>x[0]===d.c)[1]}</span><b>${esc(d.t)}</b></span></summary>
    <div class="dx-body"><ol class="do-steps dx-steps">${d.st.map((x,i)=>`<li><i class="mk-num" aria-hidden="true">${i+1}</i><span>${esc(x)}</span></li>`).join('')}</ol>
    <div class="do-say dx-say"><b class="mk-hand">قل</b><p>${esc(d.say)}</p></div><div class="do-no dx-no"><b><i class="dx-x" aria-hidden="true"></i>تجنّب</b><p>${esc(d.no)}</p></div>
    ${d.wk?`<p class="do-wk">${mkI('calendar',28)}ابدأ من درسك: <a href="#plan">مخطط حصتي</a> يبني لك هيكل الحصة.</p>`:''}
    <div class="do-src dx-src"><b>يقوم هذا الحل على</b>${d.ps.filter(i=>FD_P[i]).map(i=>{const p=FD_P[i];return `<a href="#feed/${i}"><span>${esc(FD_A[p.a].n)}</span>${esc(p.k==='quote'?String(p.t).replace(/<[^>]+>/g,'').slice(0,60):p.t)}</a>`}).join('')}<a class="do-sec" href="#${d.sec}">اقرأ القسم في الدليل ←</a></div></div></details>`).join(''):'<div class="fd-empty"><h3>لا موقف مطابق</h3><p>جرّب كلمة أخرى، أو ابحث في الدليل كله.</p><button class="btn sm" data-open-search>ابحث في الدليل</button></div>'}</div>
  <a class="do-lab dx-lab" href="#lab">${mkI('question-answer',44)}<span><b>التدرّب على مواقف تفاعلية</b><small>في «التدرّب على المواقف»: اختر قرارك وشاهد عاقبته.</small></span><svg class="ic" aria-hidden="true"><use href="#i-arrow"/></svg></a></div>`};
