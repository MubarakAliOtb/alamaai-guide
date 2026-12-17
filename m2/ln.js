/* ================= «دروسي» بهوية «سبورة ودفتر وقلم» (m2/ln.js) =================
   يحلّ محل n5LessonsHTML و n5Week و n5Row (البيانات والمعالجات كما هي: data-n5g و data-n5set و data-ls="play"):
   رأس ورقي بعنوان خفيف وخط قلم وصورة مطبوعة، واختيار الصف أربعة أسماء قصيرة في سطر واحد والمختار تحيطه دائرة القلم
   (بلا شريط مقسّم ينكسر على الهاتف)، والأسبوع عنوان خفيف، والحصص صفوف بخطوط شعرية وأيقونة مرسومة بحسب المجال. */
const LN_DOM=[['عقيد','heart-faith'],['حديث','isnad'],['فقه','wudu'],['سير','mountain-cave'],['تهذيب','cooperate'],['ثقاف','dialogue'],['تجويد','tajweed'],['تلاو','recitation'],['حفظ','memorize'],
  ['تفسير','read-page'],['تدبر','lantern'],['علوم','bookshelf'],['مراجع','checklist'],['اختبار','exit-ticket'],['تقويم','exit-ticket']];
const lnIc=(L,s)=>{const d=String(L.dom||'');const hit=LN_DOM.find(x=>d.indexOf(x[0])>-1);return mkI(hit?hit[1]:(L.subj==='quran'?'mushaf':'book-open'),s||44)};
const lnGrades=(G,g,attr)=>`<div class="ln-gr" role="group" aria-label="الصف"><span class="ln-gl" aria-hidden="true">الصف</span>${G.map(x=>`<button type="button" ${attr}="${x}"${attr==='data-n5g'?` aria-pressed="${x===g}"`:''} aria-label="الصف ${FD_GRN[x]}"><span>${FD_GRN[x]}</span></button>`).join('')}</div>`;
n5Row=function(id){const L=tkLesson(id);if(!L)return '';const q=L.subj==='quran';
  return `<li class="n5-row ln-row"><span class="ln-ic" aria-hidden="true">${lnIc(L,44)}</span><div class="n5-tt"><b>${esc(L.title)}</b><small>${q?'القرآن الكريم':'التربية الإسلامية'}${L.dom?' · '+esc(L.dom):''}</small></div>
    <div class="n5-acts">${L.built?`<button type="button" class="tk-btn pri sm" data-ls="play" data-id="${id}">${tkI('play')}بدء العرض</button><a class="ln-go" href="#bag/lesson/${id}">صفحة الدرس${typeof kbIc==='function'?kbIc('i-arrow'):''}</a>`:(L.key?`<a class="tk-btn sm" href="#plan/${L.key}">حضّر الدرس</a>`:'<span class="n5-none">لم تُبنَ بعد</span>')}</div></li>`};
n5Week=function(g,w,open,lab){const ids=tkPeriods(g,w);if(!ids.length)return '';const st=FD_PLAN[w]?FD_PLAN[w][0]:'';
  return `<section class="n5-wk ln-wk${open?' now':''}" aria-labelledby="n5w${w}"><header class="ln-wh">${lab?`<span class="mk-tag">${lab}</span>`:''}<h${open?2:3} id="n5w${w}">الأسبوع ${FD_WK[w]||bgN(w+1)}</h${open?2:3}>${st?`<small>يبدأ ${esc(tkFmtDate(st))}</small>`:''}</header><ul class="n5-rows">${ids.map(n5Row).join('')}</ul></section>`};
n5LessonsHTML=function(){tkLoad();const D=dkS();const g=D.g;const P=FD_PLANS[g]||[];const n=P.length;
  let w=fdWeekIdx(),note='';if(w<0){const before=tkKW()<FD_PLAN[0][0];w=before?0:n-1;note=before?'لم تبدأ أسابيع الخطة بعد: هذا أولها.':'انتهت أسابيع خطة الفصل الأول: هذا آخرها، والدروس كلها باقية للمراجعة.'}
  const G=[6,7,8,9].filter(x=>FD_PLANS[x]);const asked=n5Asked();
  const next=[],prev=[];for(let i=w+1;i<n;i++)next.push(i);for(let i=w-1;i>=0;i--)prev.push(i);
  const fold=(arr,t,cls)=>arr.length?`<details class="n5-fold ln-fold ${cls}"><summary><b>${t}</b><small>${lxCnt(arr.length,'أسبوع واحد','أسبوعان','أسابيع','أسبوعًا')}</small></summary>${arr.map(i=>n5Week(g,i,false,'')).join('')}</details>`:'';
  return `<div class="wrap n5-ls ln mk-draw" id="n5Ls"><header class="n5-lsh ln-head"><div class="ln-ht"><p class="ln-k"><span class="mk-hand mk-tilt">خطة التوزيع بأسابيعها</span></p><h1><span class="mk-ul">دروسي</span></h1><p>هذا الأسبوع أولًا، ولكل حصة عرضها على الشاشة الذكية وصفحة درسها.</p></div>
      <figure class="mk-photo mk-rise ln-ph" style="--r:-1.6deg">${alImg('lessons',1800,900,'(min-width:900px) 34vw, 70vw')}<figcaption>حصة اليوم جاهزة</figcaption></figure></header>
    ${asked?`<div class="ln-bar">${lnGrades(G,g,'data-n5g')}${note?`<p class="ln-note">${note}</p>`:''}</div>`
      :`<div class="n5-ask ln-ask"><b id="n5AskQ">صفك الدراسي</b><span>يُختار الصف مرة واحدة فيتذكّره الدليل هنا وفي الرئيسية و«أدواتي»، ويمكن تغييره في أي وقت.</span>${lnGrades(G,null,'data-n5set')}</div><p class="n5-for">دروس الصف <b>${FD_GRN[g]}</b>${note?' · '+note:''}</p>`}
    ${n5Week(g,w,true,fdWeekIdx()<0?'':'هذا الأسبوع')}
    ${fold(next,'الأسابيع القادمة','nx')}${fold(prev,'أسابيع سابقة','pv')}
    <p class="n5-more-l"><a href="#tk/setup">أدخل جدولك</a> لتظهر «حصتي الآن» في الرئيسية، أو افتح <a href="#tools">أدواتي</a> لأدوات الحصة.</p></div>`};
