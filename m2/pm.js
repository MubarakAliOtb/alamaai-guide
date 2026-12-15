/* ================= «صانع الأوامر» (#tk/prompt) =================
   أمر لأداة الذكاء الاصطناعي بالإطار الخماسي في الجزء العاشر (ص 404): الدور، فالمهمة، فالسياق، فالقيود، فالصيغة.
   السياق من بيانات الدرس في الدليل (العنوان والمجال والصف والمعيار والمؤشرات ومواضع الأدلة)، وفي كل أمر القاعدتان
   اللتان لا استثناء فيهما: لا نص شرعي من الأداة، ولا بيانات شخصية للمتعلّم (مادة 50؛ التعميم، بند 18).
   الأنواع: الأوامر العشرة الجاهزة في الجزء العاشر بصياغتها، و«ورقة العمل» من قالب الأمر في الجزء الثالث عشر (ص 505)،
   و«مخطط حصة» مقترح على الإطار نفسه. ثلاثة مستويات: مختصر (فقرة كأوامر الدليل)، ومفصّل (الأجزاء الخمسة بعناوينها، ومعها
   المعيار والمؤشرات ومواضع الأدلة)، وخبير (يضيف الفكرة الكبرى وناتج الارتقاء، ويطلب من الأداة أن تسأل قبل أن تبدأ وأن تفحص ناتجها).
   ما يخاطب الأداة يُكتب بصيغة المعلم أو المعلمة بحسب «المخاطبة» ({مذكر|مؤنث})، والأرقام 0–9. والمعاينة data-gz="0" فلا يمسها المحوّل.
   الفاحص قواعد ثابتة في المتصفح: لا ذكاء اصطناعي في الصفحة، ولا يُرسل منها شيء. والأسماء تُطابق على أسماء طلاب المعلم في جهازه.
   البيانات في dms:pm: الاختيار، والأوامر المحفوظة، والتعليمات الدائمة. */
const PM=(()=>{
const KEY='pm',DATA={};
let lsOpen=false,editing=false,ticks={},fixed='',chkRes=null;
const isF=()=>{try{return gzIsF()}catch(e){return false}};
const gz=s=>String(s==null?'':s).replace(/\{([^{}|]*)\|([^{}]*)\}/g,(m,a,b)=>isF()?b:a);
const EN=s=>String(s).replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[۰-۹]/g,c=>String(c.charCodeAt(0)-1776));
const NW={3:'ثلاثة',4:'أربعة',5:'خمسة',6:'ستة',7:'سبعة',8:'ثمانية',9:'تسعة',10:'عشرة'};
const nw=n=>NW[n]||String(n);
const uid=()=>Math.random().toString(36).slice(2,8);
const cut=s=>String(s==null?'':s).replace(/[.。]\s*$/,'').trim();
const end=s=>{s=String(s).trim();return !s||/[.؟!:]$/.test(s)?s:s+'.'};
const GN=g=>FD_GRN[g]||'';
const MIN=n=>`${n} ${+n<=10?'دقائق':'دقيقة'}`;
const LRN=n=>{n=+n||16;const f=isF();if(n>=3&&n<=10)return `${n} ${f?'متعلّمات موهوبات':'متعلّمين موهوبين'}`;if(n>=11)return `${n} ${f?'متعلّمة موهوبة':'متعلّمًا موهوبًا'}`;return n===1?(f?'متعلّمة موهوبة واحدة':'متعلّم موهوب واحد'):(f?'متعلّمتين موهوبتين':'متعلّمَين موهوبَين')};
const SBJ=s=>s==='quran'?'القرآن الكريم':'التربية الإسلامية';

/* ---------- سياق الدرس من بيانات الدليل ---------- */
function need(g){if(DATA[g]!==undefined)return;DATA[g]=null;tkGrade(g).then(D=>{DATA[g]=D||{};if(!D)DATA[g].__bad=1;if(tkCur==='prompt')tkRe()})}
function size0(g){try{const cs=tkClasses().filter(c=>c.g===g);for(const c of cs){const n=tkStudents(c.k).length;if(n>0)return n}}catch(e){}return 16}
function ctx(d){
  if(!d.L)return {none:true,g:+d.g,gn:GN(+d.g),subj:d.subj,inds:[],all:[],on:[],refs:[],had:0,hp:[],keys:[],stages:[],D:null};
  const id=d.L,L=tkLesson(id)||{},g=L.g,D=(DATA[g]&&DATA[g][id])||null,Cat=(lsCatOf(g)||{})[id]||[];
  let title=String(L.title||''),part='',seg='';const pm=/\s*\(([^()]+?)\s+من\s+([^()]+)\)\s*$/.exec(title);if(pm){part=`${pm[1]} من ${pm[2]}`;title=title.slice(0,pm.index)}
  if(title.includes(' · ')){const p=title.split(' · ');title=p[0];seg=p.slice(1).join(' · ')}
  const real=!!(D&&D.quran&&D.quran.type&&D.quran.type!=='—');if(!seg&&real&&D.hifzLabel&&!/لا حفظ/.test(D.hifzLabel))seg=D.hifzLabel;
  const all=D&&Array.isArray(D.indicators)?D.indicators.map(x=>cut(x.text)).filter(Boolean):[];
  const on=d.ind&&d.ind.id===id&&Array.isArray(d.ind.on)?d.ind.on.filter(i=>i>=0&&i<all.length):all.map((x,i)=>i);
  const refs=[];if(D)(D.verses||[]).forEach(v=>{const lb=String(v.label||''),m=/\[[^\]]+\]/.exec(lb),r=m?m[0]:lb.split(' — ')[0].trim();if(r&&!refs.includes(r))refs.push(r)});
  const H=D?(D.hadiths||[]):[];const hp=[];H.forEach(h=>{const m=/ص\s?[٠-٩0-9]+/.exec(h.source||'');if(m&&!hp.includes(m[0]))hp.push(m[0].replace(/\s/g,''))});
  const hw=D&&/^«([^»]{2,60})»/.exec(D.homework||'');
  return {none:false,id,g,gn:GN(g),subj:L.subj||'islamic',dom:L.dom||'',title:title.trim(),part,seg:seg.trim(),pages:(D&&D.pages)||Cat[5]||'',key:L.key||'',D,all,on,inds:on.map(i=>all[i]),refs,had:H.length,hp,
    std:(D&&D.standard)||'',big:(D&&D.bigIdea)||'',keys:D?(D.keys||[]).map(k=>k.name).filter(Boolean):[],val:(D&&D.value)||null,irq:(D&&D.irtiqa)||null,
    out:cut(D&&(D.outcomes||[])[0]||''),prod:hw?hw[1]:'',stages:D?(D.stages||[]).filter(s=>s.id!=='s0').map(s=>String(s.name||'').trim()).filter(Boolean):[],quran:real?D.quran:null,
    hifz:L.subj==='quran'&&(/حفظ/.test(L.dom||'')||real),loading:!D&&!DATA[g]}}
const LES=C=>C.none?`[عنوان الدرس، المجال، الصف ${C.gn}]`:`[${C.title}، ${C.seg||C.dom}، الصف ${C.gn}]`;
const INDQ=C=>C.inds.length?C.inds.map(x=>`[${x}]`).join(' و'):'[مؤشر الأداء بنصه]';
const INDL=C=>(C.inds.length>1?'ومؤشراته: ':'ومؤشره: ')+INDQ(C);
const verbF=s=>isF()?String(s).replace(/^ي/,'ت'):String(s);
function EVID(C){if(C.subj==='quran'&&C.quran&&C.quran.sura){const q=C.quran;return `سورة ${q.sura}، ${q.range||C.seg}${q.type?`؛ والسورة ${q.type}`:''}${q.count?`، وآياتها ${q.count}`:''}`}
  const a=C.refs.slice();if(C.had)a.push(`[${C.had>1?'أحاديث':'حديث'} الدرس في الكتاب المدرسي${C.hp.length?' '+C.hp.join('، '):''}]`);return a.join('، ')}
function SH(C,lv){if(C.subj==='quran')return lv<2?'{يرجع المتعلّم إلى مصحفه|ترجع المتعلّمة إلى مصحفها}، بلا نص للآيات في الناتج':'لا نص للآيات ولا للأحاديث في الناتج؛ {يرجع المتعلّم إلى مصحفه|ترجع المتعلّمة إلى مصحفها}، ويُكتب مكان أي دليل موضعه بين قوسين';
  const ex=C.refs&&C.refs[0]&&/^\[/.test(C.refs[0])?C.refs[0]:'[البقرة: 136]';
  return lv<2?'بلا نص آية ولا حديث؛ يُكتب موضع الدليل وحده':`لا نص آية ولا حديث في الناتج؛ يُكتب مكان الدليل موضعه بين قوسين، مثل ${ex} أو [حديث الدرس في الكتاب المدرسي]، وأنا أنقل النص من مصدره`}
const FIQH='ولا حكم شرعي من غير الكتاب المدرسي؛ ما يحتاج حكمًا يُكتب مكانه [من الكتاب المدرسي]';

/* ---------- الأنواع: الأوامر العشرة في الجزء العاشر بصياغتها، وورقة العمل من الجزء الثالث عشر، ومخطط الحصة مقترح ---------- */
const TASKS=[
 {id:'plan',grp:'c',n:'مخطط حصة',ic:'ai-flow',src:0,about:'مخطط حصة من 40 دقيقة: تمهيد بسؤال قبلي، ومحور لكل مؤشر، والقيمة في موضعها، وبطاقة خروج.',
  make(C,o,lv){const hz=C.hifz,pt=lv<2&&C.part;return {task:`{اقترح|اقترحي} مخططًا لحصة واحدة من 40 دقيقة${pt?`، هي الحصة ${C.part}`:''}`,c1:`${pt?'من درس':'لدرس'} ${LES(C)}، ${INDL(C)}`,
    lim:hz?['{التزم|التزمي} بأقسام حصة الحفظ وأزمنتها: الدعاء والتمهيد 3 دقائق، ثم الاستماع والقراءة النشطة 5، ثم شرح المفردات وأحكام التجويد الواردة 5، ثم المعنى الإجمالي ومقاصد الآيات 5، ثم التلاوة التفاعلية والحفظ والاستظهار 22، والمجموع 40 دقيقة','وتُستخرج القيمة ومظهراها السلوكيان في ختام القسم الثالث']
     :['تبدأ الحصة بالدعاء والتمهيد في 5 دقائق أو أقل، وفيه سؤال قبلي يكشف ما {يعرفه المتعلّمون|تعرفه المتعلّمات}','ثم محور لكل مؤشر، ولكل محور نشاط يُختم باستخلاص الحقيقة','وتُستخرج القيمة ومظهراها السلوكيان بفعل مضارع للمتكلم في ختام المحور الأخير قبل التقويم النهائي','ثم بطاقة خروج من ثلاثة أسئلة متدرجة، ومجموع الأزمنة 40 دقيقة بالضبط'],
    form:lv<2?'جدول: المرحلة، والزمن، والاستراتيجية، ودور {المعلم|المعلمة}، ودور {المتعلّم|المتعلّمة}':'جدول: المرحلة، والزمن، والاستراتيجية، ودور {المعلم|المعلمة}، ودور {المتعلّم|المتعلّمة}، ونوع العمل (فردي أو ثنائي أو جماعي)، وبُعد الموهبة (العمق أو التعقيد أو التجريد أو الأصالة)؛ ثم بطاقة الخروج بإجاباتها النموذجية',
    x2:lv>=2&&C.val&&C.val.name?[`القيمة في الدليل: «${cut(C.val.name)}»${(C.val.behaviors||[]).length?`، ومظهراها: ${C.val.behaviors.slice(0,2).map(b=>`«${cut(b)}»`).join(' و')}`:''}`]:[]}},
  chk:C=>[C.hifz?'أن الأزمنة 40 دقيقة بأقسام حصة الحفظ':'أن مجموع الأزمنة 40 دقيقة، وأن لكل مؤشر محورًا بلا تكرار',C.hifz?'أن القيمة في ختام القسم الثالث':'أن القيمة في ختام المحور الأخير قبل التقويم النهائي','أن الاستراتيجيات تناسب عدد طلابك وقاعتك']},
 {id:'act',grp:'c',n:'أنشطة متمايزة',ic:'ai-layers',src:2,def:{min:20,tools:1},about:'ثلاثة أنشطة للدرس نفسه: أساسي ومتقدم وإثرائي، لكل نشاط ناتجه وزمنه.',
  f:[['min','seg','زمن كل نشاط',[[10,'10 دقائق'],[15,'15 دقيقة'],[20,'20 دقيقة']]],['tools','chk','بلا أدوات خاصة']],
  make(C,o,lv){return {task:'{اقترح|اقترحي} ثلاثة أنشطة: أساسي ومتقدم وإثرائي',c1:`، لدرس ${LES(C)}${lv<2?'':`، ${INDL(C)}`}`,
    lim:[`لا يتجاوز كل منها ${MIN(o.min)}${+o.tools?'، بلا أدوات خاصة':''}${lv<2?`، في قاعة من ${LRN(o.size)}`:''}`,lv>=2?'والإثرائي أعمق لا أطول':''].filter(Boolean),
    form:lv<2?'لكل نشاط: الناتج والزمن':'لكل نشاط: الناتج، والزمن، والخطوات، ودور {المعلم|المعلمة}، ودور {المتعلّم|المتعلّمة}، ونوع العمل (فردي أو ثنائي أو جماعي)، وبُعد الموهبة الذي يخدمه (العمق أو التعقيد أو التجريد أو الأصالة)'}},
  chk:['واقعية الزمن والأدوات، وأن الإثرائي أعمق لا أطول']},
 {id:'sit',grp:'c',n:'مواقف للنقاش',ic:'ai-talk',src:4,def:{n:4},about:'مواقف قصيرة من حياة الطالب يناقشها الصف في مجموعات، وينتهي كل موقف بسؤال.',
  f:[['n','seg','عدد المواقف',[[3,'3'],[4,'4'],[5,'5'],[6,'6']]]],
  make(C,o,lv){return {task:`{اكتب|اكتبي} ${nw(+o.n)} مواقف من ثلاثة أسطر {يعيشها طالب|تعيشها طالبة} في الصف ${C.gn} في {حياته|حياتها} اليومية بالكويت`,c1:`، لدرس ${LES(C)}، ${INDL(C)}`,
    lim:['{لا تكتب|لا تكتبي} آيات ولا أحاديث ولا أحكامًا فقهية؛ {ضع|ضعي} مكان الدليل: [من الكتاب المدرسي]','لا أسماء حقيقية، وينتهي كل موقف بسؤال'],form:'جدول: الموقف، وسؤال النقاش، والمهارة التي ينمّيها',sh:0,fiqh:0}},
  chk:['لياقة المواقف وواقعيتها، وأن الحكم يأتي من الكتاب المدرسي']},
 {id:'dil',grp:'c',n:'معضلة سلوكية',ic:'ai-scale',src:7,about:'معضلة بين قيمتين متزاحمتين يواجهها طالب، تنتهي بسؤالين: ماذا تفعل؟ ولماذا؟',
  f:[['val','text','القيمتان المتزاحمتان','مثل: الصدق وحفظ سر صديق']],
  make(C,o,lv){const v=String(o.val||'').trim();return {task:`{اكتب|اكتبي} معضلة من خمسة أسطر {يواجهها طالب|تواجهها طالبة} في الصف ${C.gn} بين قيمتين متزاحمتين [${v||'القيمتان المتزاحمتان'}]`,c1:`، لدرس ${LES(C)}، ${INDL(C)}`,
    lim:['لا حكم شرعي ولا آية ولا حديث؛ {ضع|ضعي} مكان الدليل [من الكتاب المدرسي]','لا أسماء حقيقية'],form:'تنتهي بسؤالين: {ماذا تفعل؟|ماذا تفعلين؟} ولماذا؟',sh:0,fiqh:0}},
  chk:['أن المعضلة في السلوك والأولويات لا في حكم مقطوع به، ولياقتها، وأن الدليل يُنقل من الكتاب']},
 {id:'qs',grp:'q',n:'أسئلة متدرجة',ic:'ai-steps',src:1,def:{n:6,top:'التقويم'},about:'أسئلة تتدرج من التذكّر إلى التقويم أو الإبداع، لكل سؤال مستواه.',
  f:[['n','seg','عدد الأسئلة',[[4,'4'],[6,'6'],[8,'8']]],['top','seg','حتى مستوى',[['التقويم','التقويم'],['الإبداع','الإبداع']]]],
  make(C,o,lv){return {task:`{اكتب|اكتبي} ${nw(+o.n)} أسئلة متدرجة من التذكّر إلى ${o.top==='الإبداع'?'الإبداع':'التقويم'}`,c1:`لدرس ${LES(C)}، ${INDL(C)}`,lim:[],
    form:lv<2?'جدول: السؤال، المستوى':'جدول: السؤال، والمستوى، والمؤشر الذي يخدمه، والإجابة النموذجية مختصرة'}},
  chk:['مطابقة الأسئلة للمؤشر، وصحة تصنيف المستويات','الإجابات النموذجية على الكتاب المدرسي']},
 {id:'card',grp:'q',n:'بطاقة الدخول والخروج',ic:'ai-card',src:10,about:'بطاقة دخول من سؤالين، وبطاقة خروج من ثلاثة: تذكّر، وتطبيق، وتساؤل مفتوح.',
  make(C,o,lv){return {task:'{اكتب|اكتبي} بطاقة دخول من سؤالين تكشف ما {يعرفه المتعلّم|تعرفه المتعلّمة} قبل الدرس، وبطاقة خروج من ثلاثة أسئلة متدرجة: تذكّر، وتطبيق، وتساؤل مفتوح',cs:'؛ ',c1:`لدرس ${LES(C)}، ${INDL(C)}`,
    lim:[C.subj==='quran'?'بلا نص للآيات؛ {أشر|أشيري} إليها بموضعها في المصحف':'بلا نص آية ولا حديث؛ {أشر|أشيري} إليه بـ[حديث الدرس في الكتاب المدرسي]'],form:lv<2?'قائمة مرقمة، وكل سؤال في سطر':'قائمة مرقمة، وكل سؤال في سطر، وبعده إجابته النموذجية مختصرة',sh:0}},
  chk:['مطابقة الأسئلة للمؤشر، وأن سؤال التطبيق يحتاج تفكيرًا لا استدعاء']},
 {id:'rub',grp:'q',n:'سلّم تقدير',ic:'ai-ladder',src:6,def:{lvls:3,crit:'الفهم، والدقة، والتنظيم، والعرض، والالتزام بالتعليمات'},about:'سلّم تقدير تحليلي لمشروع أو مهمة أدائية، بمعايير اللائحة.',
  f:[['prod','text','المشروع أو المهمة','مثل: رسالة محفوظة'],['lvls','seg','عدد المستويات',[[3,'3'],[4,'4']]],['crit','text','المعايير','']],
  make(C,o,lv){const p=String(o.prod||'').trim()||C.prod||'عنوان المشروع';return {task:`{صمّم|صمّمي} سلّم تقدير تحليليًا ${+o.lvls===4?'بأربعة':'بثلاثة'} مستويات لمشروع [${p}]`,c1:`في درس ${LES(C)}`,
    lim:[`بالمعايير: ${cut(o.crit)||'الفهم، والدقة، والتنظيم، والعرض، والالتزام بالتعليمات'}`,lv>=2?'ويوصف كل مستوى بسلوك يُرى في عمل {المتعلّم|المتعلّمة}، لا بصفة عامة':''].filter(Boolean),form:lv<2?'جدول':'جدول: المعيار، ثم وصف كل مستوى، والدرجة'}},
  chk:['مطابقة المعايير لنص اللائحة (ش ص 118)، ووضوح الفرق بين المستويات']},
 {id:'choice',grp:'q',n:'لوحة اختيار',ic:'ai-choice',src:8,def:{min:20},about:'لوحة اختيار من ست مهام لناتج واحد، تختلف في العمق لا في الكم.',
  f:[['out','area','الناتج بنصه',''],['min','seg','زمن كل مهمة',[[15,'15 دقيقة'],[20,'20 دقيقة']]]],
  make(C,o,lv){const out=cut(String(o.out||'').trim()||C.out)||'الناتج بنصه';return {task:`{اقترح|اقترحي} لوحة اختيار من ست مهام لناتج واحد هو [${out}]`,c1:`في درس ${LES(C)}`,
    lim:[`تتنوع في المنتج: كتابة ومخطط وعرض شفهي، وفي العمق لا في الكم، وتُنجز كل مهمة في ${MIN(o.min)} داخل القاعة بلا أدوات خاصة${C.subj==='quran'?'، {ويرجع المتعلّم إلى مصحفه|وترجع المتعلّمة إلى مصحفها} ولا نص للآيات في الناتج':''}`].concat(C.subj==='quran'?[]:['بلا نص آية ولا حديث؛ يُكتب موضع الدليل وحده']),form:'جدول: المهمة، المنتج، مستوى التفكير',sh:0}},
  chk:['أن المهام الست تخدم الناتج نفسه، وأن الاختلاف في العمق لا في الطول']},
 {id:'slide',grp:'m',n:'تخطيط شريحة',ic:'ai-screen',src:3,about:'تخطيط شريحة 16:9: عنوان-رسالة، وعنصر بصري واحد، وثلاث كلمات مفتاحية، بلا صور لأشخاص.',
  f:[['axis','axis','المحور الذي تخدمه الشريحة']],
  make(C,o,lv){const ax=o.axis&&C.stages.includes(o.axis)?o.axis.replace(/^المحور\s+\S+:\s*/,''):'';return {task:'{صف|صفي} تخطيطًا لشريحة 16:9 فيها عنوان-رسالة، وعنصر بصري واحد، وثلاث كلمات مفتاحية',c1:`، لدرس ${LES(C)}${ax?`، ومحورها: [${ax}]`:''}`,
    lim:['لا صور لأشخاص؛ خريطة أو أيقونات','{لا تكتب|لا تكتبي} معلومات تاريخية'],form:lv<2?'ثم سطر لمكان كل عنصر في الشريحة':'جدول: العنصر، ونصه أو وصفه، ومكانه في الشريحة، وسبب اختياره'}},
  chk:['خلوّه من تصوير الصحابة، ومطابقة أي معلومة للكتاب المدرسي']},
 {id:'sheet',grp:'m',n:'ورقة عمل',ic:'ai-doc',src:'p13',about:'ورقة عمل من ثلاثة أسئلة متدرجة على قالب الأمر في الجزء الثالث عشر، بضوابط العبء المعرفي.',
  f:[['txt','area','نص الدرس من كتاب الطالب (اختياري)','الصقه هنا، أو أرفقه مع الأمر في الأداة']],
  make(C,o,lv){const goal=C.inds[0]?verbF(C.inds[0]):'[ما يجب أن {يفعله الطالب|تفعله الطالبة} بعد الوسيلة، بفعل واحد]',t=String(o.txt||'').trim();
    const lvl=`مستوى {الطلبة|الطالبات}: {موهوبون يتقنون|موهوبات يتقنّ} الأساس بسرعة، والمطلوب في سؤال التحدي حالة جديدة أو خطأ يُطلب تصحيحه`,src=`والنص الذي نعمل عليه من كتاب الطالب ${t?'أدناه':'المرفق'}، لا من الذاكرة`;
    return {role:`{تصرّف|تصرّفي} {كخبير|كخبيرة} تصميم بصري {لمعلم|لمعلمة} ${C.subj==='quran'?'قرآن كريم':'تربية إسلامية'} في المرحلة المتوسطة في دولة الكويت`,
     task:lv<2?`أريد من {الطالب|الطالبة} أن ${goal}. المطلوب: ورقة عمل من ثلاثة أسئلة متدرجة: سؤال لبناء الثقة، ثم سؤال لممارسة المهارة، ثم سؤال للتحدي`:'ورقة عمل من ثلاثة أسئلة متدرجة: سؤال لبناء الثقة، ثم سؤال لممارسة المهارة، ثم سؤال للتحدي',
     cs:'. ',c1:`الدرس ${LES(C)}. ${lvl}. ${src}${t?`: «${t}»`:''}`,
     c2:[`المادة: درس ${LES(C)}${C.pages?`، في كتاب الطالب ${C.pages}`:''}`,`الهدف: أن ${goal}`,lvl,src,...(t?[`نص الكتاب: «${t}»`]:[])],
     lim:[lv<2?'القيود: فصحى بسيطة، ومن الكتاب المرفق، بلا إطالة ولا رموز تعبيرية':'فصحى بسيطة، ومن الكتاب المرفق، بلا إطالة ولا رموز تعبيرية','ضوابط العبء المعرفي: فكرة واحدة لكل سؤال، وتعليمة تبدأ بفعل أمر، ومساحة إجابة تناسب السؤال','ولا صور لأشخاص'],
     form:lv<2?'شكل الإجابة: جدول، ثم نقاط، ثم قائمة فحص':'جدول، ثم نقاط، ثم قائمة فحص'}},
  chk:['الدقة: النص الشرعي والمعلومة والتاريخ، كلٌّ على مصدره','المواءمة: يخدم المؤشر المكتوب في الطلب لا موضوعًا قريبًا منه','المستوى: يناسب الموهوب تحديًا لا طولًا، ولا يهبط إلى التبسيط المخل','التحيز: لا تعميم عن فئة أو بلد أو مذهب، ولا ترجيح في خلاف','الأصالة: ليس نسخًا من مادة لها حقوق، ويُفصح عن الأداة','الخصوصية: لم يدخل الأمر بيانات متعلّم، ولم يخرج المخرج بها']},
 {id:'simp',grp:'m',n:'تبسيط لغة',ic:'ai-type',src:5,noL:'g',noSize:1,about:'إعادة صياغة فقرة كتبتها بجمل أقصر، دون تغيير معناها ولا إضافة معلومة.',
  f:[['txt','area','الفقرة التي كتبتها','الصق فقرتك هنا']],
  make(C,o,lv){const t=String(o.txt||'').trim();return {task:`{أعد|أعيدي} صياغة الفقرة الآتية التي كتبتُها {لطلبة|لطالبات} الصف ${C.gn} بجمل أقصر، دون تغيير معناها، ودون إضافة معلومة أو دليل`,c1:t?`: «${t}»`:': [الفقرة]',
    c2:[t?`الفقرة: «${t}»`:'الفقرة: [الفقرة]'],lim:lv<2?[]:['تبقى المصطلحات الشرعية كما هي، ولا يُحذف شرط ولا قيد','وإن كان في الفقرة آية أو حديث فلا يُنقل نصه؛ يُكتب مكانه [النص كما في الكتاب] وأنا أعيده'],
    form:lv<2?'':'الفقرة المبسّطة، ثم جدول صغير: الجملة الأصلية، وصيغتها الجديدة',sh:0,fiqh:0}},
  chk:['أن المعنى والحكم لم يتغيّرا، وأنه لم يُضف شيء']},
 {id:'sum',grp:'m',n:'تلخيص نص تربوي',ic:'ai-scroll',src:9,noL:1,noSize:1,def:{src:'نشرة التوجيه الفني'},about:'خمس نقاط إجرائية من نشرة أو دليل أو لائحة، دون إضافة ما ليس فيه.',
  f:[['src','sel','مصدر النص',[['نشرة التوجيه الفني','نشرة التوجيه الفني'],['دليل المعلّم','دليل المعلّم'],['اللائحة','اللائحة'],['بحث تربوي','بحث تربوي']]],['txt','area','النص','الصق النص هنا']],
  make(C,o,lv){const t=String(o.txt||'').trim(),no='دون إضافة معلومة ليست فيه، ودون أمثلة من عندك';return {role:'أنت {مختص|مختصة} في التصميم التعليمي',task:`{لخّص|لخّصي} النص الآتي، وهو من [${o.src}]، في خمس نقاط إجرائية {يستطيع معلّم أن يطبّقها|تستطيع معلّمة أن تطبّقها} في حصة من 40 دقيقة${lv<2?'، '+no:''}`,
    c1:t?`: «${t}»`:': [النص]',c2:[t?`النص: «${t}»`:'النص: [النص]'],lim:lv<2?[]:[no],form:lv<2?'':'قائمة مرقمة، وبعد كل نقطة موضعها من النص بين قوسين',sh:0,fiqh:0}},
  chk:['أن النقاط الخمس كلها في النص الأصلي، ولم يُضف حكم ولا مثال ولا مرجع']}
];
const GRP=[['c','للحصة'],['q','للأسئلة والتقويم'],['m','للوسائل والنصوص']];
const LV=[[1,'مختصر','فقرة واحدة كأوامر الدليل العشرة؛ أسرع ما يكون.'],[2,'مفصّل','الأجزاء الخمسة بعناوينها، ومعها المعيار والمؤشرات ومواضع الأدلة.'],[3,'خبير','يضيف الفكرة الكبرى وناتج الارتقاء، ويطلب من الأداة أن تسأل قبل أن تبدأ وأن تفحص ناتجها.']];
const TASK=id=>TASKS.find(t=>t.id===id)||TASKS[4];
const srcTag=T=>T.src==='p13'?'من قالب الأمر في الجزء الثالث عشر':T.src?`الأمر ${T.src} من أوامر الدليل العشرة`:'مقترح على الإطار نفسه';
const AIS=[['ChatGPT','https://chatgpt.com/'],['Claude','https://claude.ai/new'],['Copilot','https://copilot.cloud.microsoft/'],['Gemini','https://gemini.google.com/app']];
const IC_EXT='M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5';
const GATES=[['النص الشرعي','كل آية من مصدر موثّق، وكل حديث بمصدره ودرجته، وكل حكم على الكتاب المدرسي','ما لم يثبت يُحذف'],['الحقيقة والمصدر','كل اسم وتاريخ ورقم يُطابق، وكل مرجع يُفتح فعلًا','ما لم يُعثر عليه يُحذف'],['التربية والتصميم','هل يخدم ممارسة في المصفوفة؟ يناسب السن والقيم؟ يطابق مواصفات الوسيلة؟','ما لا يخدم يُعدَّل']];

/* ---------- الحالة ---------- */
function S(){const d=store.get(KEY,null)||{};
  if(!['make','check','mine','asst'].includes(d.tab))d.tab='make';if(!TASKS.some(t=>t.id===d.t))d.t='qs';if(![1,2,3].includes(+d.lv))d.lv=2;
  if(!d.o||typeof d.o!=='object')d.o={};if(!Array.isArray(d.saved))d.saved=[];if(!d.asst||typeof d.asst!=='object')d.asst={};
  if(typeof d.L!=='string'||(d.L&&!LS_BUILT.has(d.L)))d.L='';
  if(![6,7,8,9].includes(+d.g)){let g=8;try{g=tkGrades()[0]||fdGr()}catch(e){}d.g=d.L?lsG(d.L):([6,7,8,9].includes(+g)?+g:8)}
  if(!['islamic','quran'].includes(d.subj))d.subj='islamic';if(typeof d.chk!=='string')d.chk='';return d}
const save=d=>store.set(KEY,d);
const TO=(d,t)=>(d.o[t]=d.o[t]&&typeof d.o[t]==='object'?d.o[t]:{});
function opts(d,T,C){const a=TO(d,T.id),s=TO(d,'_'),o=Object.assign({},T.def||{});Object.keys(a).forEach(k=>{if(a[k]!==''&&a[k]!=null)o[k]=a[k]});
  o.size=+s.size>0?+s.size:size0(C.g);o.stu=String(s.stu||'').trim();return o}

/* ---------- تركيب الأمر ---------- */
function ctx2(C,o,T,lv){const a=[];if(T.noL==='g')return [`{الطلبة|الطالبات}: الصف ${C.gn}`];
  a.push(`درس ${LES(C)}${C.pages?`، في كتاب الطالب ${C.pages}`:''}${C.part?`، الحصة ${C.part}`:''}`);
  if(C.std)a.push(`المعيار: «${cut(C.std)}»`);
  a.push(`${C.inds.length>1?'مؤشرات الأداء':'مؤشر الأداء'}: ${INDQ(C)}`);
  const ev=EVID(C);if(ev)a.push(`${C.subj==='quran'&&C.quran?'الآيات المقررة':'مواضع الأدلة في الدرس'}: ${ev}`);
  if(C.keys.length)a.push(`المفاهيم المفتاحية: ${C.keys.join('، ')}`);
  if(lv>=3&&C.big)a.push(`الفكرة الكبرى: ${cut(C.big)}`);
  if(lv>=3&&C.irq&&C.irq.text)a.push(`ناتج الارتقاء للموهوبين: «${cut(C.irq.text)}»${C.irq.trait?` (${cut(C.irq.trait)})`:''}`);
  if(!T.noSize)a.push(`القاعة: ${LRN(o.size)} في الصف ${C.gn}، والحصة 40 دقيقة`);
  return a}
function build(d){const T=TASK(d.t),C=ctx(d),o=opts(d,T,C),lv=+d.lv,P=T.make(C,o,lv);
  const role=P.role||(lv<2?`أنت {معلّم|معلّمة} ${C.subj==='quran'?'قرآن كريم':'تربية إسلامية'} {للموهوبين|للموهوبات}`:`أنت {معلّم|معلّمة} ${C.subj==='quran'?'قرآن كريم':'تربية إسلامية'} {خبير|خبيرة} بتعليم {الموهوبين|الموهوبات} في المرحلة المتوسطة بدولة الكويت`);
  const lims=(P.lim||[]).slice();if(P.sh!==0)lims.push(SH(C,lv));
  if(lv>=2){if(P.fiqh!==0)lims.push(FIQH);lims.push('ولا مرجع ولا تاريخ ولا رقم ليس في هذا الأمر');if(!T.noL)lims.push('وكل عنصر يخدم المؤشر المكتوب هنا، لا موضوعًا قريبًا منه')}
  if(lv>=3){lims.push('وإن نقصتك معلومة جوهرية {فاسألني|فاسأليني} قبل أن {تبدأ|تبدئي}');lims.push('ويُفحص الناتج قبل تسليمه بستة بنود: الدقة، والمواءمة، والمستوى، والتحيز، والأصالة، والخصوصية')}
  let form=P.form||'';if(lv>=3)form=(form?(/[؟?]$/.test(form)?form+' ':cut(form)+'، '):'')+'ثم قائمة «ما يحتاج تحققًا»: كل معلومة أو تاريخ أو حكم أو مرجع في الناتج، لأطابقه على الكتاب المدرسي';
  const segs=[];
  if(lv<2){segs.push({n:1,lab:'الدور',txt:end(role)+' '});const c1=P.c1||'';
    if(c1){segs.push({n:2,lab:'المهمة',txt:P.task});segs.push({n:3,lab:'السياق',txt:(P.cs||(/^[:،؛]/.test(c1)?'':' '))+end(c1)+' '})}else segs.push({n:2,lab:'المهمة',txt:end(P.task)+' '});
    if(lims.length)segs.push({n:4,lab:'القيود',txt:lims.map(end).join(' ')+(form?' ':'')});
    if(form)segs.push({n:5,lab:'الصيغة',txt:end(form)})}
  else{const c2=(P.c2||ctx2(C,o,T,lv)).concat(P.x2||[]);if(o.stu&&!T.noL)c2.push(`{وصفهم|وصفهن} العام بلا أسماء: ${o.stu}`);
    segs.push({n:1,lab:'الدور',txt:'الدور: '+end(role)+'\n'});segs.push({n:2,lab:'المهمة',txt:'المهمة: '+end(P.task)+'\n'});
    if(c2.length)segs.push({n:3,lab:'السياق',txt:'السياق: '+c2.map(cut).filter(Boolean).join('. ')+'.\n'});
    segs.push({n:4,lab:'القيود',txt:'القيود: '+lims.map(cut).filter(Boolean).join('. ')+'.'+(form?'\n':'')});
    if(form)segs.push({n:5,lab:'الصيغة',txt:'الصيغة: '+end(form)})}
  segs.forEach(s=>{s.txt=EN(gz(s.txt))});
  const text=segs.map(s=>s.txt).join('').trim();
  return {T,C,o,lv,segs,text,chk:(typeof T.chk==='function'?T.chk(C):T.chk)||[]}}

/* ---------- الفاحص: الأجزاء الخمسة، والقاعدتان، وما يُمنع ---------- */
const NORM=s=>String(s||'').replace(/[ً-ٰٟـ]/g,'').replace(/[أإآٱ]/g,'ا');
const FR={role:/(^|[\s«"(:])(انت|انتي|بصفتك|بوصفك|تصرف|تصرفي|تقمص|تقمصي|كن|كوني)\s/,
 task:/(^|[\s«"(:،؛.])(اكتب|اكتبي|صمم|صممي|اقترح|اقترحي|اعد|اعدي|اعيدي|انشئ|انشئي|لخص|لخصي|صف|صفي|حلل|حللي|رتب|رتبي|قارن|قارني|ولد|ولدي|اصنع|اصنعي|حول|حولي|ضع|ضعي|اذكر|اذكري|حضر|حضري|جهز|جهزي|ابن|ابني|اعطني|اعطيني|اريد|اريدك|ساعدني|احتاج|فسر|فسري|بسط|بسطي|نظم|نظمي|قدم|قدمي|حدد|حددي|استخرج|استخرجي|اشرح|اشرحي|اختر|اختاري|اجب|اجيبي|بين|بيني|عرف|عرفي|علل|عللي|لون|ارسم|ارسمي)(?=[\s.،؛:!؟?]|$)/,
 ctx:/(الصف|لصف|درس|الدرس|المجال|المرحله|المرحلة|طلاب|طلبه|طلبة|طالبات|المتعلم|متعلم|موهوب|الوحده|الوحدة|كتاب الطالب|الحصه|الحصة|سوره|سورة|المؤشر|المعيار)/,
 lim:/(^|[\s«(،؛.:])(و?لا|بلا|دون|بدون|تجنب|تجنبي|التزم|التزمي|فقط|ممنوع|يمنع|بحد|اقصي|اقصى|حدود|يتجاوز|تتجاوز|تزيد|يزيد)(?=[\s.،؛:!؟?]|$)/,
 form:/(جدول|قائمه|قائمة|نقاط|مرقم|مرقمه|مرقمة|بصيغه|بصيغة|في شكل|علي شكل|على شكل|فقره واحده|فقرة واحدة|اعمده|اعمدة|عمود|عناوين|في سطر|كل سطر)/};
const SHW=/(^|[^\u0621-\u064A])[وفبكل]?(ال)?(ايه|اية|ايات|اياتها|حديث|حديثا|احاديث|دليل|دليلا|ادله|ادلة)(ها|هم|ين|ان)?(?=[^\u0621-\u064A]|$)|نص قراني|نصوص شرعي/;
const PARTS=[['role','الدور','من تخاطب؟ «أنت {معلّم|معلّمة} تربية إسلامية {خبير|خبيرة} بتعليم {الموهوبين|الموهوبات}».'],['task','المهمة','ماذا تريد بفعل واحد وعدد: «اكتب ستة أسئلة…».'],['ctx','السياق','الدرس والمجال والصف والمؤشر بنصه، وعدد المتعلمين.'],['lim','القيود','ما يُمنع والحدود: «بلا نص آية ولا حديث، ولا أسماء حقيقية».'],['form','الصيغة','شكل الجواب: «جدول: السؤال، المستوى».']];
let rosterC=null;
function roster(){if(rosterC)return rosterC;const out=[];try{tkClasses().forEach(c=>tkStudents(c.k).forEach(s=>{const raw=String(s.name||'').trim().split(/\s+/).filter(Boolean),w=raw.map(x=>NORM(x));if(w.length<2)return;const key=w.slice(0,2).join(' ');if(key.length>=6&&!out.some(x=>x.full===w.join(' ')))out.push({key,full:w.join(' '),w,disp:raw.slice(0,2).join(' ')})}))}catch(e){}return rosterC=out}
function pii(text){const s=EN(String(text||'')),n=NORM(s),hits=[];const add=(k,m,w)=>{if(m&&!hits.some(h=>h.s===m))hits.push({k,s:m,w})};
  const scan=(re,k)=>{let m;re.lastIndex=0;while((m=re.exec(s)))add(k,m[2])};
  scan(/(^|[^0-9])([0-9]{12})(?![0-9])/g,'id');
  scan(/(^|[^0-9+])((?:\+?965[\s-]?)?[124569][0-9]{7})(?![0-9])/g,'tel');
  (s.match(/[\w.+-]+@[\w-]+\.[\w.]+/g)||[]).forEach(m=>add('mail',m));
  roster().forEach(r=>{if(n.includes(r.full))add('name',r.disp,r.w);else if(n.includes(r.key))add('name',r.disp,r.w.slice(0,2))});
  const KW=/(اسم الطالب|اسم الطالبه|اسمه|اسمها|الرقم المدني|رقمه المدني|رقم هاتف|ولي امره|ولية امرها|درجته|درجتها|درجاتهم|درجات الطلاب|حصل علي\s*[0-9]+|حصلت علي\s*[0-9]+|تشخيص|مشخص|حالته الصحيه|حالته الصحية)/g;let k;
  while((k=KW.exec(n))){if(!/(^|[\s،؛:(«])و?(لا|لن|بلا|دون|بدون)\s+(\S+\s+){0,3}$/.test(n.slice(Math.max(0,k.index-40),k.index))){add('kw',k[0]);break}}
  return hits}
const PII_T={name:'اسم من أسماء طلابك',id:'رقم من اثني عشر رقمًا يشبه الرقم المدني',tel:'رقم يشبه رقم هاتف',mail:'بريد إلكتروني',kw:'ما يشبه بيانات متعلّم'};
function analyze(text){const s=String(text||''),n=NORM(s),parts={};Object.keys(FR).forEach(k=>parts[k]=FR[k].test(n));const iss=[];
  pii(s).forEach(h=>iss.push({lvl:h.k==='kw'||h.k==='tel'?'warn':'bad',k:'pii',t:`فيه ${PII_T[h.k]}: «${h.s}». لا بيانات شخصية للمتعلّم في أداة خارجية: لا اسم ولا درجة ولا حالة ولا صورة؛ والوصف العام يكفي.`}));
  const sen=n.split(/[.!؟?\n؛]/);
  if(sen.some(x=>SHW.test(x)&&!/(^|[\s،:(])(و?لا|لن|بلا|دون|بدون)\s|موضع|مكان|اشر|اشيري|رقم الايه|رقم الاية|من الكتاب المدرسي|من كتاب الطالب|المصحف/.test(x)))
    iss.push({lvl:'bad',k:'sh',t:'قد تكتب الأداة نص آية أو حديث، والنص الشرعي لا يؤخذ منها ولو بدا صحيحًا. أضف: «بلا نص آية ولا حديث؛ يُكتب موضع الدليل وحده».'});
  if(sen.some(x=>/(صور|صوره|صورة|ارسم|ارسمي|رسم|رسمه|رسمة|شخصيه|شخصية|كرتون|انمي|تجسيد|مجسم)/.test(x)&&/(النبي|نبي|الانبياء|الرسول|صحابي|الصحابه|الصحابة|الصحابيات|الملائكه|الملائكة|ملاك|جبريل|الغيب|الجنه|الجنة|النار)/.test(x)))
    iss.push({lvl:'bad',k:'img',t:'يطلب صورة أو رسمًا لنبي أو صحابي أو ملَك أو للغيب، وذلك لا يُصوَّر أبدًا. اطلب خريطة أو أيقونات.'});
  if(/(ما حكم|افتني|افتيني|فتوي|فتوى|هل يجوز|حلال ام حرام)/.test(n))iss.push({lvl:'warn',k:'fiqh',t:'يطلب حكمًا شرعيًا. الحكم من الكتاب المدرسي والتوجيه الفني؛ اطلب من الأداة الموضع لا الحكم.'});
  if(/(لا يكتشف|لا يكتشفه|يتجاوز كاشف|كاشف الذكاء|كواشف|يبدو بشري|بشريا|انسنه|انسنة|كانه من كتابتي|كانه بقلمي)/.test(n))iss.push({lvl:'bad',k:'hum',t:'يطلب نصًا لا يُعرف أنه من الأداة. هذا يخالف الأمانة العلمية، ولا تكتب الأداة العمل عن المتعلّم (ش ص 118).'});
  const words=s.split(/\s+/).filter(Boolean).length;
  if(words&&words<15)iss.push({lvl:'tip',k:'short',t:'الأمر من سطر واحد يحتاج تحققًا أكثر من الأمر المكتمل؛ أكمل أجزاءه الخمسة.'});
  return {parts,iss,words,n:Object.keys(parts).filter(k=>parts[k]).length}}
function redact(s){let out=String(s);pii(out).forEach(h=>{if(h.k==='name'){const w=h.w;const re=new RegExp(w.map(x=>x.split('').map(c=>(c==='ا'?'[اأإآٱ]':c.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'))+'[\\u064B-\\u065F\\u0670\\u0640]*').join('')).join('\\s+'),'g');out=out.replace(re,'[وصف عام بلا اسم]')}else if(h.k!=='kw')out=out.split(h.s).join('[حُذف]')});return out}
function complete(text,A,d){const C={none:true,subj:'islamic',refs:[],gn:''};let s=redact(String(text).trim());const pre=[],post=[];
  if(!A.parts.role)pre.push(gz('أنت {معلّم|معلّمة} تربية إسلامية {خبير|خبيرة} بتعليم {الموهوبين|الموهوبات} في المرحلة المتوسطة بدولة الكويت.'));
  if(!A.parts.ctx)post.push('السياق: درس [عنوان الدرس، المجال، الصف]، ومؤشره: [مؤشر الأداء بنصه]، والقاعة [عدد المتعلمين].');
  const L=[];if(!A.parts.lim||A.iss.some(i=>i.k==='sh'))L.push(SH(C,2));if(A.iss.some(i=>i.k==='fiqh'))L.push(FIQH);if(A.iss.some(i=>i.k==='img'))L.push('ولا صور لأشخاص ولا تصوير لنبي ولا صحابي ولا ملَك ولا للغيب؛ خريطة أو أيقونات');if(!A.parts.lim)L.push('ولا أسماء حقيقية');
  if(L.length)post.push('القيود: '+L.map(cut).join('. ')+'.');
  if(!A.parts.form)post.push('الصيغة: جدول أو قائمة مرقمة، وكل عنصر في سطر.');
  return EN(gz((pre.length?pre.join('\n')+'\n':'')+s+(post.length?'\n'+post.join('\n'):'')))}

/* ---------- التعليمات الدائمة، وصيغ الطلاب ---------- */
function asstText(d){const A=d.asst,sub=Array.isArray(A.subj)&&A.subj.length?A.subj:['islamic','quran'];let gr=Array.isArray(A.gr)&&A.gr.length?A.gr.map(Number):[];if(!gr.length){try{gr=tkGrades().slice()}catch(e){gr=[8]}}gr=gr.filter(g=>FD_GRN[g]).sort();
  const size=+A.size>0?+A.size:size0(gr[0]||8),x=String(A.extra||'').trim();
  const L=[`أنا {معلّم|معلّمة} ${sub.length>1?'التربية الإسلامية والقرآن الكريم':SBJ(sub[0])} في مدرسة {للموهوبين|للموهوبات} بالمرحلة المتوسطة في دولة الكويت، وأدرّس ${gr.length>1?'الصفوف':'الصف'}: ${gr.map(g=>FD_GRN[g]).join('، ')}. المنهج الوطني القائم على المعايير، والحصة 40 دقيقة، والقاعة ${LRN(size)}.`,
   `{طلابي|طالباتي} {موهوبون|موهوبات}: {سريعو|سريعات} التعلّم، {يسألون|يسألن} عن «لماذا»، {ويحتاجون|ويحتجن} تحديًا في العمق والتعقيد لا في الكم.`,'',
   'التزم في كل ما تكتبه لي بما يأتي:',
   '1. لا تكتب نص آية ولا حديث ولو طلبتُه؛ اكتب موضعه بين قوسين، مثل [البقرة: 136] أو [حديث الدرس في الكتاب المدرسي]، وأنا أنقل النص من المصحف وكتاب الطالب.',
   '2. لا تُصدر حكمًا شرعيًا ولا فتوى؛ ما يحتاج حكمًا ضع مكانه [من الكتاب المدرسي]، وفي المسائل الخلافية لا ترجّح.',
   '3. لا تذكر مرجعًا ولا تاريخًا ولا رقمًا لست متيقنًا منه، واجمع في آخر ردك قائمة «ما يحتاج تحققًا».',
   '4. لا تقترح تصوير الأنبياء ولا الصحابة ولا الملائكة ولا الغيب؛ الخرائط والأيقونات بديل.',
   '5. لن أعطيك اسم متعلّم ولا درجته ولا حالته، فلا تطلبها؛ الوصف العام يكفي، مثل: «{متعلّم يتقن|متعلّمة تتقن} الحفظ {ويحتاج|وتحتاج} دعمًا في التدبر».',
   '6. اكتب بالعربية الفصحى الواضحة، بإيجاز، وبجداول حين تنفع، والأرقام 0–9.',
   '7. الأنشطة بلا أدوات خاصة ما لم أذكرها، وزمنها داخل الحصة.',
   '8. إن نقصتك معلومة جوهرية فاسألني قبل أن تبدأ.',
   '9. افحص ما تكتبه للمتعلمين قبل أن تسلّمه: الدقة، والمواءمة للمؤشر، والمستوى، والتحيز، والأصالة، والخصوصية.'];
  if(x)L.push(`10. ${cut(x)}.`);return EN(gz(L.join('\n')))}
const STU=[['لمّح لي','هذه محاولتي في [السؤال]: [محاولتي]. لا تحلّها عني؛ أعطني تلميحًا واحدًا فقط يدلني على موضع الخطأ.'],['اسألني','اسألني خمسة أسئلة عن درس [عنوان الدرس] من النص الذي ألصقته من كتابي، سؤالًا بعد سؤال، وصحّح إجابتي بعد كل سؤال.'],['صحّح محاولتي','هذه إجابتي: [إجابتي]. بيّن أين أخطأت ولماذا، ولا تكتب الإجابة الكاملة.']];

/* ---------- الواجهة ---------- */
const BR=s=>esc(s).replace(/\[[^\]\n]{1,200}\]/g,m=>`<span class="pm-b">${m}</span>`);
function segsHTML(B){return B.segs.map(s=>{let t=s.txt;const nl=t.endsWith('\n');if(nl)t=t.slice(0,-1);
  if(B.lv>=2){const i=t.indexOf(': ');return `<span class="pm-sg"><i class="pm-p" aria-hidden="true">${s.n}</i><b>${esc(t.slice(0,i+1))}</b>${BR(t.slice(i+1))}</span>${nl?'\n':''}`}
  return `<span class="pm-sg"><i class="pm-p">${s.n} ${s.lab}</i>${BR(t)}</span>`}).join('')}
function warnBox(P){return `<div class="pm-warn" role="alert">${tkIc('ai-lock')}<div><b>في الأمر ما يشبه بيانات شخصية</b><span>${P.map(h=>`${PII_T[h.k]}: «${esc(h.s)}»`).join('، ')}. احذفه قبل النسخ: لا بيانات شخصية للمتعلّم في أداة خارجية.</span></div></div>`}
function curText(d,B){B=B||build(d);return d.ed&&d.ed.base===B.text?d.ed.txt:B.text}
function outInner(d){const B=build(d),ed=d.ed&&d.ed.base===B.text?d.ed.txt:null,text=ed!=null?ed:B.text,P=pii(text),w=text.split(/\s+/).filter(Boolean).length;
  return `<div class="pm-oh"><h3>أمرك جاهز</h3><small>${esc(B.T.n)} · ${LV[B.lv-1][1]} · ${w} كلمة</small></div>
   ${P.length?warnBox(P):''}
   ${editing?`<textarea class="tk-in pm-edta" data-tki="pm-ed" data-gz="0" rows="14" aria-label="نص الأمر" dir="rtl">${esc(text)}</textarea>`:`<div class="pm-pv" data-gz="0" tabindex="0" aria-label="نص الأمر">${ed!=null?BR(ed):segsHTML(B)}</div>`}
   ${ed!=null&&!editing?`<p class="pm-edn">عدّلت الأمر بيدك. <button type="button" class="pm-lnk" data-tk="pm-unedit">أعده كما صُنع</button></p>`:''}
   <div class="tk-row-btns"><button type="button" class="tk-btn pri" data-tk="pm-copy">${tkI('copy')}انسخ الأمر</button><button type="button" class="tk-btn" data-tk="pm-save">${tkI('star')}احفظه في أوامري</button><button type="button" class="tk-btn ghost" data-tk="pm-edit" aria-pressed="${editing}">${editing?tkI('check')+'انتهيت':tkI('edit')+'عدّل النص'}</button></div>
   <div class="pm-open"><span>انسخه وافتح:</span>${AIS.map(([n,u])=>`<a class="pm-ai" href="${u}" target="_blank" rel="noopener" data-tk="pm-open">${n}${tkSvg(IC_EXT)}</a>`).join('')}</div>
   <p class="tk-tip">استعمل الأداة التي تعتمدها مدرستك، وبحساب العمل لا الحساب الشخصي (الجزء الثالث عشر).</p>`}
function afterHTML(d){const B=build(d),items=B.chk.concat(GATES.map(g=>`${g[0]}: ${g[1]}`)),sig=B.T.id+'|'+B.lv;if(ticks.sig!==sig)ticks={sig,on:{}};const n=items.filter((x,i)=>ticks.on[i]).length;
  return `<section class="pm-card pm-after pm-a-aft"><div class="pm-oh"><h3>بعد أن تجيب الأداة</h3><small id="pmTk">${n} من ${items.length}</small></div>
   <p class="pm-sub">ناتج الأداة مسودة تشبه الصواب بثقة واحدة في الحالين. مرّره على هذه البنود قبل أن يبلغ ${isF()?'طالباتك':'طلابك'}.</p>
   <ul class="pm-cks">${B.chk.map((x,i)=>`<li><label class="pm-ck"><input type="checkbox" data-tki="pm-tick" data-i="${i}"${ticks.on[i]?' checked':''}><span>${/^[^:،]{2,12}: /.test(x)?`<b>${esc(x.split(': ')[0])}:</b> ${esc(x.slice(x.indexOf(': ')+2))}`:`<b>أتحقق من:</b> ${esc(x)}`}</span></label></li>`).join('')}</ul>
   <ol class="pm-gates">${GATES.map((g,k)=>{const i=B.chk.length+k;return `<li><label class="pm-ck"><input type="checkbox" data-tki="pm-tick" data-i="${i}"${ticks.on[i]?' checked':''}><span><b>البوابة ${k+1}: ${g[0]}</b> ${esc(g[1])}<small>${esc(g[2])}</small></span></label></li>`}).join('')}</ol>
   <div class="pm-dis"><span><b>أفصح</b> في هامش الوسيلة أو المشروع عن استعمال الأداة:</span><span class="pm-q" id="pmDis">«${esc(DIS())}»</span><button type="button" class="tk-btn sm" data-tk="pm-dis">${tkI('copy')}انسخ سطر الإفصاح</button></div></section>`}
const DIS=()=>'أُعدّت مسودة هذه الوسيلة بمساعدة أداة ذكاء اصطناعي، ثم روجعت نصوصها ومعلوماتها على الكتاب المدرسي.';
function field(T,o,C,f){const [k,ty,lab,x]=f,v=o[k]!=null?o[k]:'';
  if(ty==='seg')return `<div class="pm-f"><span>${lab}</span><div class="tk-seg" role="group" aria-label="${esc(lab)}">${x.map(([val,l])=>`<button type="button" data-tk="pm-o" data-k="${k}" data-v="${esc(val)}" aria-pressed="${String(val)===String(v)}">${esc(l)}</button>`).join('')}</div></div>`;
  if(ty==='chk')return `<label class="pm-ck pm-ck1"><input type="checkbox" data-tki="pm-fc" data-k="${k}"${+v?' checked':''}><span>${lab}</span></label>`;
  if(ty==='sel')return `<label class="pm-f"><span>${lab}</span><select class="tk-in" data-tki="pm-fs" data-k="${k}">${x.map(([val,l])=>`<option value="${esc(val)}"${String(val)===String(v)?' selected':''}>${esc(l)}</option>`).join('')}</select></label>`;
  if(ty==='axis'){if(!C.stages.length)return '';return `<label class="pm-f"><span>${lab}</span><select class="tk-in" data-tki="pm-fs" data-k="${k}"><option value="">الدرس كله</option>${C.stages.map(s=>`<option value="${esc(s)}"${s===v?' selected':''}>${esc(s)}</option>`).join('')}</select></label>`}
  const ph=k==='out'?C.out:k==='prod'?C.prod:'';const val=k==='out'&&!v?C.out:v;
  const inp=ty==='area'?`<textarea class="tk-in pm-ta" data-tki="pm-f" data-k="${k}" rows="${k==='txt'?6:3}" placeholder="${esc(x||ph||'')}">${esc(val)}</textarea>`:`<input class="tk-in" data-tki="pm-f" data-k="${k}" value="${esc(val)}" placeholder="${esc(x||ph||'')}" maxlength="${k==='crit'?160:90}">`;
  return `<label class="pm-f"><span>${lab}</span>${inp}<span class="pm-fw" data-fw="${k}" aria-live="polite"></span></label>`}
function vLesson(d,T,C){if(T.noL===1)return '';
  const head=`<h3><i class="pm-n">2</i>${T.noL==='g'?'لأي صف؟':'على أي درس؟'}</h3>`,gseg=`<div class="tk-seg" role="group" aria-label="الصف">${[6,7,8,9].map(g=>`<button type="button" data-tk="pm-g" data-v="${g}" aria-pressed="${g===+d.g}">${FD_GRN[g]}</button>`).join('')}</div>`;
  if(T.noL==='g')return `<section class="pm-card pm-a-les">${head}${gseg}<p class="tk-tip">يكفي هذا الأمرَ الصفُّ الذي كتبت له الفقرة.</p></section>`;
  let body='';
  if(lsOpen){const g=+d.g,Cat=lsCatOf(g)||{},w=tkWeek(),ids=Object.keys(Cat).filter(id=>LS_BUILT.has(id)).sort((a,b)=>Cat[a][4]-Cat[b][4]||a.localeCompare(b)),cur=tkPeriods(g,w).filter(id=>ids.includes(id));
    const weeks=[...new Set(ids.filter(id=>!cur.includes(id)).map(id=>Cat[id][4]))];
    body=`<div class="pm-pick">${gseg}<select class="tk-in" data-tki="pm-lsel" aria-label="الدرس"><option value="">اختر درسًا…</option>${cur.length?`<optgroup label="هذا الأسبوع">${cur.map(id=>`<option value="${id}"${id===d.L?' selected':''}>${esc(tkLesson(id).title)}</option>`).join('')}</optgroup>`:''}${weeks.map(k=>`<optgroup label="الأسبوع ${FD_WK[k-1]||k}">${ids.filter(id=>Cat[id][4]===k&&!cur.includes(id)).map(id=>`<option value="${id}"${id===d.L?' selected':''}>${esc(tkLesson(id).title)}</option>`).join('')}</optgroup>`).join('')}</select>
     <div class="tk-row-btns"><button type="button" class="tk-btn sm ghost" data-tk="pm-lsx">إلغاء</button>${d.L?`<button type="button" class="tk-btn sm ghost" data-tk="pm-none">بلا درس</button>`:''}</div></div>`}
  else if(C.none)body=`<div class="pm-les none"><b>بلا درس</b><span>يبقى ما بين القوسين لتملأه بنفسك.</span></div><div class="pm-row">${gseg}<div class="tk-seg" role="group" aria-label="المادة">${['islamic','quran'].map(s=>`<button type="button" data-tk="pm-subj" data-v="${s}" aria-pressed="${s===d.subj}">${SBJ(s)}</button>`).join('')}</div></div><div class="tk-row-btns"><button type="button" class="tk-btn sm pri" data-tk="pm-ls">${tkI('search')}اختر درسًا</button></div>`;
  else body=`<div class="pm-les"><small>الصف ${esc(C.gn)} · ${SBJ(C.subj)}${C.dom?' · '+esc(C.dom):''}</small><b>${esc(C.title)}${C.seg&&C.subj==='quran'?` · ${esc(C.seg)}`:''}</b><small>${C.pages?'كتاب الطالب '+esc(C.pages):''}${C.part?`${C.pages?' · ':''}الحصة ${esc(C.part)}`:''}</small></div>
    <div class="tk-row-btns"><button type="button" class="tk-btn sm" data-tk="pm-ls">${tkI('edit')}غيّر الدرس</button><button type="button" class="tk-btn sm ghost" data-tk="pm-none">بلا درس</button>${LS_BUILT.has(C.id)?`<a class="tk-btn sm ghost" href="#bag/lesson/${C.id}">صفحة الدرس</a>`:''}</div>
    ${C.loading?'<p class="tk-tip">تُحمَّل بيانات الدرس…</p>':C.all.length&&T.id!=='simp'?`<fieldset class="pm-inds"><legend>المؤشرات التي يخدمها الأمر</legend>${C.all.map((x,i)=>`<label class="pm-ck"><input type="checkbox" data-tki="pm-ind" data-i="${i}"${C.on.includes(i)?' checked':''}><span>${esc(x)}</span></label>`).join('')}</fieldset>`:''}`;
  return `<section class="pm-card pm-a-les">${head}${body}</section>`}
function vOpts(d,T,C){const o=opts(d,T,C),lv=+d.lv;const fs=(T.f||[]).map(f=>field(T,o,C,f)).filter(Boolean);const s=TO(d,'_');
  const room=!T.noSize?`<label class="pm-f pm-num"><span>عدد ${isF()?'طالبات':'طلاب'} القاعة</span><input class="tk-in" type="number" inputmode="numeric" min="1" max="40" data-tki="pm-sz" value="${esc(+s.size>0?s.size:'')}" placeholder="${o.size}"></label>`:'';
  const stu=lv>=2&&T.noL!==1&&T.noL!=='g'?`<label class="pm-f"><span>وصف عام ل${isF()?'طالباتك':'طلابك'}، بلا أسماء (اختياري)</span><input class="tk-in" data-tki="pm-stu" maxlength="160" value="${esc(s.stu||'')}" placeholder="مثل: يتقنون الحفظ ويحتاجون دعمًا في التدبر"><span class="pm-fw" data-fw="stu" aria-live="polite"></span></label>`:'';
  return `<section class="pm-card pm-a-opt"><h3><i class="pm-n">${T.noL===1?2:3}</i>اضبط الأمر</h3>
   <div class="pm-f"><span>التفصيل</span><div class="tk-seg" role="group" aria-label="التفصيل">${LV.map(([v,l])=>`<button type="button" data-tk="pm-lv" data-v="${v}" aria-pressed="${v===lv}">${l}</button>`).join('')}</div><small class="pm-hint">${LV[lv-1][2]}</small></div>
   ${fs.join('')}${room||stu?`<div class="pm-two">${room}${stu}</div>`:''}</section>`}
function vMake(d){const T=TASK(d.t),C=ctx(d);
  return `<div class="pm-grid pm-mk">
   <section class="pm-card pm-a-task"><h3><i class="pm-n">1</i>ماذا تريد من الأداة؟</h3>${GRP.map(([g,h])=>`<div class="pm-gr"><span class="pm-gl">${h}</span><div class="pm-ts">${TASKS.filter(t=>t.grp===g).map(t=>`<button type="button" class="pm-t" data-tk="pm-t" data-v="${t.id}" aria-pressed="${t.id===T.id}">${tkIc(t.ic)}<span>${t.n}</span></button>`).join('')}</div></div>`).join('')}
    <p class="pm-about">${esc(T.about)} <span class="pm-tag">${srcTag(T)}</span></p></section>
   ${vLesson(d,T,C)}${vOpts(d,T,C)}<section class="pm-card pm-outc pm-a-out" id="pmOut">${outInner(d)}</section>${afterHTML(d)}</div>`}
function chkHTML(d){const t=d.chk||'';if(!t.trim())return `<p class="tk-tip">الصق أمرًا كتبته أنت أو أخذته من موقع آخر، فيُفحص هنا بالأجزاء الخمسة والقاعدتين، ثم تُكمل ما ينقصه بضغطة.</p>`;
  const A=analyze(t),pc=Math.round(A.n/5*100);
  return `<div class="pm-score"><b>${A.n} من 5</b><span>أجزاء الإطار الخماسي</span><i class="pm-meter" aria-hidden="true"><i style="width:${pc}%"></i></i></div>
   <ul class="pm-parts">${PARTS.map(([k,n,h])=>`<li class="${A.parts[k]?'ok':'no'}">${A.parts[k]?tkI('check'):tkI('close')}<span><b>${n}</b>${A.parts[k]?'موجود':esc(gz(h))}</span></li>`).join('')}</ul>
   ${A.iss.length?`<ul class="pm-iss">${A.iss.map(i=>`<li class="${i.lvl}">${tkIc(i.lvl==='tip'?'ai-bulb':'ai-shield')}<span>${esc(i.t)}</span></li>`).join('')}</ul>`:`<p class="pm-okline">${tkIc('ai-check2')}<span>لم يظهر في الأمر ما يخالف القاعدتين.</span></p>`}
   <p class="tk-tip">فحص آلي تقريبي بالكلمات؛ يدلك على الناقص ولا يغني عن قراءتك.</p>
   ${A.n<5||A.iss.some(i=>i.lvl!=='tip')?`<div class="tk-row-btns"><button type="button" class="tk-btn pri" data-tk="pm-fix">${tkIc('ai-spark')}أكمل ما ينقصه</button></div>`:''}
   ${fixed?`<div class="pm-fixed"><div class="pm-oh"><h3>الأمر بعد الإكمال</h3><small>غيّر ما بين القوسين</small></div>${A.iss.some(i=>/^(sh|img|hum|fiqh)$/.test(i.k))?`<p class="pm-sub">الإكمال يضيف القيود ولا يحذف من طلبك شيئًا؛ فاحذف منه بيدك ما نبّه إليه الفحص: ${A.iss.filter(i=>/^(sh|img|hum|fiqh)$/.test(i.k)).map(i=>({sh:'طلب نص آية أو حديث',img:'طلب الصورة',hum:'طلب إخفاء الأداة',fiqh:'طلب الحكم'})[i.k]).join('، ')}.</p>`:''}<div class="pm-pv" data-gz="0" tabindex="0">${BR(fixed)}</div><div class="tk-row-btns"><button type="button" class="tk-btn pri" data-tk="pm-fixcopy">${tkI('copy')}انسخه</button><button type="button" class="tk-btn" data-tk="pm-fixuse">افحصه مرة أخرى</button></div></div>`:''}`}
function vCheck(d){return `<div class="pm-grid pm-chkg"><section class="pm-card pm-chk"><h3>افحص أمرًا</h3><label class="pm-f"><span>الأمر</span><textarea class="tk-in pm-ta" data-tki="pm-chk" data-gz="0" rows="9" placeholder="مثل: اصنع لي أسئلة عن صلاة العيد">${esc(d.chk||'')}</textarea></label>
   <div class="tk-row-btns"><button type="button" class="tk-btn ghost sm" data-tk="pm-clr"${d.chk?'':' disabled'}>${tkI('reset')}امسح</button><button type="button" class="tk-btn ghost sm" data-tk="pm-mine2chk"${d.saved.length?'':' hidden'}>آخر أمر حفظته</button></div></section>
   <section class="pm-card pm-side" id="pmChk" aria-live="polite">${chkHTML(d)}</section></div>`}
function vMine(d){const L=d.saved.slice().sort((a,b)=>(b.at||'').localeCompare(a.at||''));
  if(!L.length)return `<section class="pm-card pm-empty"><b>لا أوامر محفوظة بعد</b><span>اصنع أمرًا واضغط «احفظه في أوامري» ليبقى هنا على جهازك.</span><button type="button" class="tk-btn pri" data-tk="pm-tab" data-v="make">اصنع أمرًا</button></section>`;
  return `<section class="pm-card"><div class="pm-oh"><h3>أوامري</h3><small>${L.length} أمر · على هذا الجهاز</small></div><ul class="pm-ml">${L.map(x=>`<li><div class="pm-mh"><span><b>${esc(x.ttl)}</b><small>${esc(x.day||'')}</small></span>
    <button type="button" class="pm-ib" data-tk="pm-mcopy" data-id="${x.id}" aria-label="انسخ الأمر">${tkI('copy')}</button><button type="button" class="pm-ib" data-tk="pm-mload" data-id="${x.id}" aria-label="افتحه في الصانع">${tkI('edit')}</button><button type="button" class="pm-ib" data-tk="pm-mdel" data-id="${x.id}" aria-label="احذف الأمر">${tkI('trash')}</button></div>
    <details><summary>اعرض النص</summary><div class="pm-pv sm" data-gz="0">${BR(x.txt)}</div></details></li>`).join('')}</ul></section>`}
function vAsst(d){const A=d.asst,sub=Array.isArray(A.subj)&&A.subj.length?A.subj:['islamic','quran'];let gr=Array.isArray(A.gr)&&A.gr.length?A.gr.map(Number):[];if(!gr.length){try{gr=tkGrades()}catch(e){gr=[8]}}
  return `<div class="pm-grid"><div class="pm-col"><section class="pm-card"><h3>تعليمات دائمة لمساعدك</h3>
   <p class="pm-sub">ضعها مرة واحدة في مكان التعليمات الدائمة في أداتك: «التعليمات المخصّصة» في ChatGPT، و«تعليمات المشروع» في Claude، و«Gem» في Gemini. فلا تعيد كتابة القيود في كل أمر.</p>
   <div class="pm-f"><span>المادة</span><div class="tk-seg" role="group" aria-label="المادة">${['islamic','quran'].map(s=>`<button type="button" data-tk="pm-as" data-k="subj" data-v="${s}" aria-pressed="${sub.includes(s)}">${SBJ(s)}</button>`).join('')}</div></div>
   <div class="pm-f"><span>صفوفك</span><div class="tk-seg" role="group" aria-label="صفوفك">${[6,7,8,9].map(g=>`<button type="button" data-tk="pm-as" data-k="gr" data-v="${g}" aria-pressed="${gr.includes(g)}">${FD_GRN[g]}</button>`).join('')}</div></div>
   <div class="pm-two"><label class="pm-f pm-num"><span>عدد ${isF()?'طالبات':'طلاب'} القاعة</span><input class="tk-in" type="number" inputmode="numeric" min="1" max="40" data-tki="pm-asz" value="${esc(+A.size>0?A.size:'')}" placeholder="${size0(gr[0]||8)}"></label>
   <label class="pm-f"><span>ما تضيفه من عندك (اختياري)</span><input class="tk-in" data-tki="pm-ax" maxlength="200" value="${esc(A.extra||'')}" placeholder="مثل: اجعل الأمثلة من البيئة الكويتية"><span class="pm-fw" data-fw="ax" aria-live="polite"></span></label></div></section>
   <section class="pm-card"><h3>لطلابك: ثلاث صيغ تقوّيهم ولا تكتب عنهم</h3><p class="pm-sub">أداة تعطي الجواب يتقدم صاحبها ما دامت معه، ثم يتراجع حين تُسحب. فعلّمهم أن يطلبوا تلميحًا أو سؤالًا أو تصحيحًا لمحاولتهم.</p>
    <ul class="pm-stu">${STU.map(([h,t],i)=>`<li><b>${h}</b><span class="pm-q" data-gz="0">«${esc(t)}»</span><button type="button" class="pm-ib" data-tk="pm-stc" data-i="${i}" aria-label="انسخ صيغة ${esc(h)}">${tkI('copy')}</button></li>`).join('')}</ul>
    <p class="tk-tip"><b>وقاعدة لهم:</b> الآية من المصحف، والحديث من الكتاب بتخريجه، لا من الأداة.</p>
    <table class="pm-pol"><caption>استعمال الطالب في المشروع (ش ص 118)</caption><tbody><tr><th>غير مسموح</th><td>أن تكتب الأداة العمل عنه؛ فالمشروع «اعتمادا على جهده الشخصي».</td></tr><tr><th>بإفصاح</th><td>يكتب أين استعملها وكيف تحقق من ناتجها، ويحتفظ بمسوداته.</td></tr><tr><th>مسموح</th><td>توليد الأفكار أو تنظيم المسودة، إن أعلنه المعلّم في المهمة.</td></tr></tbody></table></section></div>
   <div class="pm-col pm-side"><section class="pm-card pm-outc" id="pmAs">${asInner(d)}</section></div></div>`}
function asInner(d){const tx=asstText(d),P=pii(d.asst.extra||'');return `<div class="pm-oh"><h3>التعليمات</h3><small>${tx.split(/\s+/).length} كلمة</small></div>${P.length?warnBox(P):''}<div class="pm-pv" data-gz="0" tabindex="0">${BR(tx)}</div>
   <div class="tk-row-btns"><button type="button" class="tk-btn pri" data-tk="pm-acopy">${tkI('copy')}انسخ التعليمات</button></div>`}
const tabs=d=>`<div class="pm-tabs" role="tablist" aria-label="صانع الأوامر">${[['make','اصنع أمرًا'],['check','افحص أمرًا'],['mine','أوامري'],['asst','تعليماتي']].map(([k,n])=>`<button type="button" role="tab" data-tk="pm-tab" data-v="${k}" aria-selected="${d.tab===k}">${n}${k==='mine'&&d.saved.length?`<i>${d.saved.length}</i>`:''}</button>`).join('')}</div>`;
const foot=()=>`<p class="pm-foot">${tkIc('ai-lock')}<span>يُصنع الأمر ويُفحص في متصفحك، ولا يرسل الدليل شيئًا إلى أي أداة. والأصل في الدليل: <a href="#p11-s13">الذكاء الاصطناعي مساعدَ تصميم</a> في الجزء العاشر، و<a href="#p14-s6">الذكاء الاصطناعي في التصميم البصري</a> في الجزء الثالث عشر.</span></p>`;
function render(M){const d=S();const dl=tkTakeLesson();if(dl&&dl!==d.L){d.L=dl;d.g=lsG(dl);d.ind=null;lsOpen=false;resetL(d)}rosterC=null;
  if(d.L){const g=lsG(d.L);if(DATA[g]===undefined)need(g)}save(d);
  lastOut='';lastAft='';M.innerHTML=`<div class="pm">${tabs(d)}<div class="pm-body">${d.tab==='check'?vCheck(d):d.tab==='mine'?vMine(d):d.tab==='asst'?vAsst(d):vMake(d)}</div>${foot()}</div>`;paintFw(d)}
function resetL(d){['choice','rub','slide'].forEach(t=>{const a=TO(d,t);delete a.out;delete a.prod;delete a.axis});d.ed=null;editing=false}
let lastOut='',lastAft='';
function paintOut(d){const b=document.getElementById('pmOut');if(b&&!editing){const h=outInner(d);if(h!==lastOut||!b.childElementCount){b.innerHTML=h;lastOut=h}}
  const a=document.querySelector('.pm-after');if(a){const h=afterHTML(d);if(h!==lastAft){const n=document.createElement('div');n.innerHTML=h;a.replaceWith(n.firstElementChild);lastAft=h}}}
function paintFw(d){const msg=v=>{const P=pii(v);return P.length?`${tkIc('ai-lock')}فيه ${P.map(h=>PII_T[h.k]).join('، ')}. احذفه: لا بيانات شخصية للمتعلّم في أداة خارجية.`:''};
  document.querySelectorAll('#tkMain [data-fw]').forEach(el=>{const k=el.dataset.fw;let v='';if(k==='stu')v=TO(d,'_').stu||'';else if(k==='ax')v=d.asst.extra||'';else v=(TO(d,d.t)[k])||'';const m=msg(v);el.innerHTML=m;el.classList.toggle('on',!!m)})}
function copyOut(t,e,text,ok){const P=pii(text);if(P.length&&!tkSure(t,'اضغط ثانيةً: في الأمر ما يشبه بيانات شخصية')){if(e)e.preventDefault();return false}
  copyText(text).then(r=>toast(r?ok:'تعذّر النسخ؛ حدّد النص وانسخه يدويًا'));return true}
function act(a,t,e){const d=S();
  if(a==='pm-tab'){d.tab=t.dataset.v;editing=false;save(d);tkRe();window.scrollTo({top:0});return}
  if(a==='pm-t'){d.t=t.dataset.v;editing=false;save(d);tkRe();return}
  if(a==='pm-lv'){d.lv=+t.dataset.v;editing=false;save(d);tkRe();return}
  if(a==='pm-o'){const o=TO(d,d.t);const v=t.dataset.v;o[t.dataset.k]=/^\d+$/.test(v)?+v:v;save(d);tkRe();return}
  if(a==='pm-g'){d.g=+t.dataset.v;if(!lsOpen&&d.L&&lsG(d.L)!==d.g){d.L='';resetL(d)}save(d);tkRe();return}
  if(a==='pm-subj'){d.subj=t.dataset.v;save(d);tkRe();return}
  if(a==='pm-ls'){lsOpen=true;if(d.L)d.g=lsG(d.L);tkRe();return}
  if(a==='pm-lsx'){lsOpen=false;tkRe();return}
  if(a==='pm-none'){d.L='';lsOpen=false;resetL(d);save(d);tkRe();return}
  if(a==='pm-edit'){if(editing){editing=false;save(d);tkRe();return}editing=true;const b=document.getElementById('pmOut');if(b){b.innerHTML=outInner(d);const ta=b.querySelector('textarea');try{ta.focus()}catch(x){}}return}
  if(a==='pm-unedit'){d.ed=null;save(d);tkRe();return}
  if(a==='pm-copy'){const B=build(d);copyOut(t,e,curText(d,B),'نُسخ الأمر. الصقه في أداتك');return}
  if(a==='pm-open'){const B=build(d);copyOut(t,e,curText(d,B),'نُسخ الأمر. الصقه في الأداة التي فُتحت');return}
  if(a==='pm-save'){const B=build(d),tx=curText(d,B);if(d.saved.some(x=>x.txt===tx)){toast('هذا الأمر محفوظ في أوامري');return}
    const now=new Date();d.saved.push({id:uid(),ttl:`${B.T.n} · ${B.C.none?(B.T.noL===1?'بلا درس':'الصف '+B.C.gn):B.C.title}`,txt:tx,t:d.t,L:d.L,g:d.g,lv:d.lv,o:JSON.parse(JSON.stringify(d.o[d.t]||{})),at:now.toISOString(),day:EN(tkFmtShort(tkISO(now)))});
    if(d.saved.length>60)d.saved=d.saved.slice(-60);save(d);toast('حُفظ في أوامري');const tb=document.querySelector('.pm-tabs [data-v="mine"]');if(tb)tb.innerHTML=`أوامري<i>${d.saved.length}</i>`;return}
  if(a==='pm-dis'){copyText(DIS()).then(r=>toast(r?'نُسخ سطر الإفصاح':'تعذّر النسخ'));return}
  if(a==='pm-mcopy'){const x=d.saved.find(s=>s.id===t.dataset.id);if(x)copyOut(t,e,x.txt,'نُسخ الأمر');return}
  if(a==='pm-mload'){const x=d.saved.find(s=>s.id===t.dataset.id);if(!x)return;d.t=x.t;d.L=x.L&&LS_BUILT.has(x.L)?x.L:'';d.g=x.g||d.g;d.lv=x.lv||2;d.o[x.t]=Object.assign({},x.o||{});d.ed=null;d.tab='make';
    save(d);const B=build(d);if(B.text!==x.txt)d.ed={base:B.text,txt:x.txt};save(d);tkRe();window.scrollTo({top:0});return}
  if(a==='pm-mdel'){if(!tkSure(t,'اضغط ثانيةً للحذف'))return;d.saved=d.saved.filter(s=>s.id!==t.dataset.id);save(d);tkRe();return}
  if(a==='pm-fix'){fixed=complete(d.chk,analyze(d.chk),d);const b=document.getElementById('pmChk');if(b)b.innerHTML=chkHTML(d);const f=document.querySelector('.pm-fixed');if(f)f.scrollIntoView({block:'nearest',behavior:'smooth'});return}
  if(a==='pm-fixcopy'){copyOut(t,e,fixed,'نُسخ الأمر بعد الإكمال');return}
  if(a==='pm-fixuse'){d.chk=fixed;fixed='';save(d);tkRe();return}
  if(a==='pm-clr'){d.chk='';fixed='';save(d);tkRe();return}
  if(a==='pm-mine2chk'){const x=d.saved.slice().sort((p,q)=>(q.at||'').localeCompare(p.at||''))[0];if(x){d.chk=x.txt;fixed='';save(d);tkRe()}return}
  if(a==='pm-as'){const A=d.asst,k=t.dataset.k;if(k==='subj'){let s=Array.isArray(A.subj)&&A.subj.length?A.subj.slice():['islamic','quran'];const v=t.dataset.v;s=s.includes(v)?s.filter(x=>x!==v):s.concat(v);A.subj=s.length?s:[v]}
    else{let g=Array.isArray(A.gr)&&A.gr.length?A.gr.map(Number):(()=>{try{return tkGrades().slice()}catch(x){return [8]}})();const v=+t.dataset.v;g=g.includes(v)?g.filter(x=>x!==v):g.concat(v);A.gr=g.length?g:[v]}
    save(d);tkRe();return}
  if(a==='pm-acopy'){copyOut(t,e,asstText(d),'نُسخت التعليمات. الصقها في مكان التعليمات الدائمة في أداتك');return}
  if(a==='pm-stc'){const x=STU[+t.dataset.i];if(x)copyText(x[1]).then(r=>toast(r?'نُسخت الصيغة':'تعذّر النسخ'));return}}
let chkT=0;
function input(n,t,e){if(e&&e.type==='change'&&/^pm-(f|stu|sz|ax|asz|chk|ed)$/.test(n))return;const d=S();
  if(n==='pm-lsel'){if(e&&e.type!=='change')return;const v=t.value;if(!v||!LS_BUILT.has(v))return;d.L=v;d.g=lsG(v);d.ind=null;lsOpen=false;resetL(d);save(d);tkRe();return}
  if(n==='pm-fs'){if(e&&e.type!=='change')return;TO(d,d.t)[t.dataset.k]=t.value;save(d);paintOut(d);return}
  if(n==='pm-ind'){const C=ctx(d);const on=new Set(C.on);const i=+t.dataset.i;if(t.checked)on.add(i);else on.delete(i);d.ind={id:d.L,on:[...on].sort((x,y)=>x-y)};save(d);paintOut(d);return}
  if(n==='pm-fc'){TO(d,d.t)[t.dataset.k]=t.checked?1:0;save(d);paintOut(d);return}
  if(n==='pm-f'){TO(d,d.t)[t.dataset.k]=t.value.slice(0,t.dataset.k==='txt'?6000:400);save(d);paintOut(d);paintFw(d);return}
  if(n==='pm-sz'){const v=parseInt(EN(t.value),10);TO(d,'_').size=v>0&&v<=40?v:0;save(d);paintOut(d);return}
  if(n==='pm-stu'){TO(d,'_').stu=t.value.slice(0,160);save(d);paintOut(d);paintFw(d);return}
  if(n==='pm-ed'){const B=build(d);d.ed={base:B.text,txt:t.value};save(d);return}
  if(n==='pm-tick'){ticks.on[+t.dataset.i]=t.checked;const b=document.getElementById('pmTk');if(b){const tot=document.querySelectorAll('.pm-after [data-tki="pm-tick"]').length,on=document.querySelectorAll('.pm-after [data-tki="pm-tick"]:checked').length;b.textContent=`${on} من ${tot}`}return}
  if(n==='pm-chk'){d.chk=t.value.slice(0,8000);fixed='';save(d);clearTimeout(chkT);chkT=setTimeout(()=>{const b=document.getElementById('pmChk');if(b)b.innerHTML=chkHTML(S());const c=document.querySelector('[data-tk="pm-clr"]');if(c)c.disabled=!S().chk},250);return}
  if(n==='pm-asz'){const v=parseInt(EN(t.value),10);d.asst.size=v>0&&v<=40?v:0;save(d);const b=document.getElementById('pmAs');if(b)b.innerHTML=asInner(d);return}
  if(n==='pm-ax'){d.asst.extra=t.value.slice(0,200);save(d);const b=document.getElementById('pmAs');if(b)b.innerHTML=asInner(d);paintFw(d);return}}
return {render,act,input,leave(){editing=false;lsOpen=false},build:d=>build(d||S()),analyze,complete:t=>complete(t,analyze(t),S()),pii,asst:()=>asstText(S()),TASKS};
})();
TK_PAGES.prompt=PM;window.ALM_PM=PM;
if(typeof TKX_L!=='undefined'&&!TKX_L.includes('prompt'))TKX_L.push('prompt');
if(!TK_T.some(x=>x[0]==='prompt')){const i=TK_T.findIndex(x=>x[0]==='xw');TK_T.splice(i<0?TK_T.findIndex(x=>x[5]==='d'):i+1,0,['prompt','صانع الأوامر','ai-chip','أمر جاهز لأداة الذكاء الاصطناعي بالإطار الخماسي: سياق درسك من الدليل، والقاعدتان في كل أمر، وما تتحقق منه بعد الجواب','#tk/prompt','b',2])}
