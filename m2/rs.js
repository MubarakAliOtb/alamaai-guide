/* ================= «الرصد» في حقيبة الصف (#bag/rasd) =================
   آلية الرصد على ما في الجزء التاسع من الدليل: «أجمع، فأفسّر، فأقرّر، فأوثّق».
   - الكشف: درجات الفصل ببنودها الرسمية (الأعمال 30: المشاركة 8 والواجبات 8 والسلوك 6 والمشروع 8، والاختبار القصير 20، ونهاية الفصل 50؛ ش ص 116)،
     وتحت كل خانة شواهدها، وفحص «قبل الاعتماد». والرصد على قسمين اختياري (اللائحة الشاملة ص 116، 119)، ودرجة كل قسم من كل بند يحددها المعلم
     لأن اللائحة لم تفصّل توزيع البنود على القسمين.
   - الشواهد: ملاحظة المشاركة بسلّم المناقشة الشفهية، وسجل الواجبات، ووقائع السلوك من «سجل الوقائع»، وسلّم المشروع بمعايير اللائحة الخمسة (اللائحة الشاملة ص 118)،
     وحالة الغياب عن الاختبار القصير (اللائحة الشاملة ص 64). الشواهد تُعرض ولا تُحوَّل إلى درجة: الدرجة يكتبها المعلم.
   - التسميع: سجل مؤرّخ لمقاطع الحفظ من خطة التوزيع وللأحاديث المقررة، بالحالات الثلاث وسلّم التلاوة للتشخيص وموضع الخطأ ونوعه.
     السلّم لا يُحوَّل إلى درجة: درجة الاختبار الشفوي وتوزيعها للتوجيه الفني (اللائحة الشاملة ص 64).
   - نتيجة العام: (ف1 + ف2) ÷ 2، وشرطا 50 من 100 و12.5 من 50 لمعدل الامتحانين (اللائحة الشاملة ص 113، 121).
   البيانات في بيانات الشعبة نفسها (BG.data[cid].rs) فتدخل النسخة الاحتياطية، والدرجات في d.grades كما كانت؛ ودرجة القسمين تُكتب في h1 و h2
   ومجموعهما في خانة البند حين يكتملان. لا يُرسل شيء، ولا تسجيل صوتيًّا هنا: تسجيل الطالب لتلاوته يبقى معه في «دليل الطالب الألمعي». */
const RS=(()=>{
const W=['part','hw','beh','proj'];
const CM=Object.fromEntries(BG_COMP.map(c=>[c.k,c]));
const SUBS=[['kashf','الكشف'],['shawahid','الشواهد'],['tasmee','التسميع'],['aam','نتيجة العام']];
const EVK=[['part','المشاركة'],['hw','الواجبات'],['beh','السلوك'],['proj','المشروع'],['quiz','الاختبار القصير']];
/* سلّم تقدير المناقشة الشفهية (الجزء التاسع، ثامنًا): دليل لبند المشاركة لا درجة جديدة */
const DISC=[['ist','الاستدلال',['نص صحيح في موضعه، ويميّز الدليل من الرأي','نص صحيح في موضعه','نص صلته غير واضحة','رأي بلا دليل']],
 ['tal','التعليل',['يشرح وجه الدلالة ويجيب عن اعتراض','يشرح وجه الدلالة','نتيجة بلا تعليل','يكرر كلام غيره']],
 ['bin','البناء على الزملاء',['يلخّص رأي زميل بدقة ثم يضيف أو يعترض بدليل','يشير إلى رأي زميل ويبني عليه','يكرر ما قيل','لا يلتفت إلى ما قيل']],
 ['sua','السؤال',['سؤال يعمّق النقاش أو يكشف افتراضًا','سؤال استيضاح في موضعه','سؤال خارج الموضوع','لا يسأل']]];
const DLV=['4 · متميّز','3 · متقن','2 · نامٍ','1 · مبتدئ'];
/* سلّم تقدير التلاوة والحفظ للجلسة الفردية (الجزء الثامن، ثامنًا): للتشخيص لا لتوزيع الدرجات */
const TIL=[['hf','الحفظ',['المقطع كاملًا بلا توقف ولا تلقين','خطأ أو خطآن يصححهما بنفسه','تلقين في مواضع','تلقين متكرر']],
 ['tj','أحكام التجويد المقررة',['يطبق أحكام صفه كلها بمقاديرها','يطبق أغلبها، ويستدرك ما فاته عند الإشارة','يطبقها بعد التذكير','لا يطبقها بعد']],
 ['mk','المخارج والحركات',['كل حرف من مخرجه، والحركات سليمة','لحن خفي يسير في حرف متقارب','لحن جلي يصححه بعد التنبيه','لحن جلي يغيّر المعنى']],
 ['wq','الوقف والابتداء والطلاقة',['متصل مرتّل، يقف حيث يتم المعنى ويبتدئ بما يحسن','تردد قليل، ووقف مقبول','تقطّع وإعادة','وقف يقطع المعنى أو تعثّر ظاهر']]];
const TLV=['4 · متقن','3 · متمكّن','2 · نامٍ','1 · في البداية'];
const TAGQ=['الحركات','المخارج','أحكام النون الساكنة والتنوين','الوقف والابتداء'],TAGH=['حذف','إبدال','زيادة','تقديم وتأخير','تردد'];
const HOW={cls:'في الحصة',ind:'جلسة فردية',rec:'من تسجيل (تكويني)'};
/* الحالة وصف لصاحبها، فتتبع صيغة الدليل (مذكر/مؤنث) عند كل قراءة */
const ST3={get m(){return gzF('أتقن','أتقنت')},get r(){return gzF('يحتاج مراجعة','تحتاج مراجعة')},get x(){return gzF('لم يحفظ بعد','لم تحفظ بعد')}};
/* سلّم تقدير مشروع المادة (الجزء السادس): المعايير الخمسة من اللائحة، وتوزيع الدرجات الثماني عليها مقترح يعدّله القسم */
const PJ=[['الفهم',2,'يشرح الفكرة بعباراته ويربطها بالدليل'],['الدقة',2,'معلومات صحيحة، والنصوص الشرعية موثّقة'],['التنظيم',1.5,'تسلسل واضح، والمحطات في مواعيدها'],['العرض',1.5,'واضح، ويجيب عن الأسئلة، ويقرّ بما لا يعرف'],['الالتزام بالتعليمات',1,'التزم بالخطة والمواعيد والعمل الذاتي ودوره']];
const HWS={ok:'مكتمل في موعده',late:'متأخر',part:'ناقص',no:'لم يُسلَّم'};
/* عبارات السلالم تصف المتعلّم، فتُكتب للمتعلّمة بصيغتها. القائمة مضبوطة على عبارات هذه السلالم وحدها، ولا تمسّ ما فاعله «سؤال» أو «لحن» أو «وقف» */
const FZ=[['البناء على الزملاء','البناء على الزميلات'],['رأي زميل','رأي زميلة'],['كلام غيره','كلام غيرها'],['بنفسه','بنفسها'],['أحكام صفه','أحكام صفها'],['ما فاته','ما فاتها'],['بعباراته','بعباراتها'],['ودوره','ودورها'],['التزم ','التزمت '],['بما لا يعرف','بما لا تعرف'],
 ['ويميّز','وتميّز'],['ويجيب','وتجيب'],['ويبني','وتبني'],['ويستدرك','وتستدرك'],['ويبتدئ','وتبتدئ'],['ويربطها','وتربطها'],['ويقرّ','وتقرّ'],
 ['يشرح','تشرح'],['يكرر','تكرر'],['يلخّص','تلخّص'],['يضيف','تضيف'],['يعترض','تعترض'],['يشير','تشير'],['لا يلتفت','لا تلتفت'],['لا يسأل','لا تسأل'],['يصححهما','تصححهما'],['يصححه','تصححه'],['يطبق','تطبق'],['يقف حيث','تقف حيث']];
const RUB0=JSON.stringify([DISC,TIL,PJ]);let rubG='m';
function locz(){const g=gzF('m','f');if(g===rubG)return;rubG=g;const L=x=>Array.isArray(x)?x.map(L):(typeof x==='string'&&g==='f'?FZ.reduce((y,[a,b])=>y.split(a).join(b),x):x);
  JSON.parse(RUB0).forEach((S,i)=>{const T=[DISC,TIL,PJ][i];T.length=0;L(S).forEach(r=>T.push(r))})}
let sub=store.get('rs:sub','kashf'),half=0,evk='part',hwOpen='',tsF='';
const N=v=>String(Math.round((Number(v)||0)*100)/100);
const num=x=>typeof x==='number'&&!isNaN(x);
const cnt=(n,one,two,few,many)=>n===1?one:n===2?two:n+' '+(n<=10?few:(many||one));
const stuN=n=>cnt(n,gzF('طالب واحد','طالبة واحدة'),gzF('طالبان','طالبتان'),gzF('طلاب','طالبات'),gzF('طالبًا','طالبة'));
const ST=()=>gzF('الطالب','الطالبة');
const EN=s=>{try{return m2Digits(s)}catch(e){return String(s==null?'':s)}};
const dm=iso=>{const p=String(iso||'').split('-');return p.length===3?(+p[2])+'/'+(+p[1]):''};
const key=(sj=bgSubj,tm=bgTerm)=>sj+'_'+tm;
const sel=(name,opts,v,attr='')=>`<select class="b-in" data-rsin="${name}" ${attr}>${opts.map(o=>`<option value="${esc(o[0])}"${String(o[0])===String(v)?' selected':''}>${esc(o[1])}</option>`).join('')}</select>`;
function R(){const d=bgD();const r=d.rs=(d.rs&&typeof d.rs==='object')?d.rs:{};['obs','hw','tsm'].forEach(k=>{if(!Array.isArray(r[k]))r[k]=[]});['cfg','pj','qz','segs'].forEach(k=>{if(!r[k]||typeof r[k]!=='object'||Array.isArray(r[k]))r[k]={}});return r}
/* ما يخص طالبًا حُذف من الشعبة يُحذف معه */
function purge(){const d=bgD(),r=R(),ids=new Set(d.students.map(s=>s.id));const a=r.obs.length+r.tsm.length;r.obs=r.obs.filter(o=>ids.has(o.sid));r.tsm=r.tsm.filter(o=>ids.has(o.sid));
  let ch=a!==r.obs.length+r.tsm.length;r.hw.forEach(h=>Object.keys(h.st||{}).forEach(s=>{if(!ids.has(s)){delete h.st[s];ch=true}}));Object.values(r.pj).forEach(p=>Object.keys((p&&p.m)||{}).forEach(s=>{if(!ids.has(s)){delete p.m[s];ch=true}}));Object.values(r.qz).forEach(q=>Object.keys((q&&q.st)||{}).forEach(s=>{if(!ids.has(s)){delete q.st[s];ch=true}}));if(ch)bgSave()}
const cfg=(sj,tm)=>{const r=R(),k=key(sj,tm);return r.cfg[k]||(r.cfg[k]={})};
const hmax=(k,h,c)=>{const m=CM[k].max;const a=c.h1&&num(c.h1[k])?c.h1[k]:m/2;return h===1?a:m-a};
const TERM={t1:[(FD_PLAN[0]||['2026-09-13'])[0],'2027-02-01'],t2:['2027-02-01','2027-09-01']};
const midOf=(tm,c)=>c.mid||(tm==='t1'?(FD_PLAN[6]||FD_PLAN[FD_PLAN.length-1]||['2026-10-25'])[0]:'2027-03-21');
const halfOf=(date,tm,c)=>String(date)<midOf(tm,c)?1:2;
const curHalf=()=>halfOf(tkToday(),bgTerm,cfg());
const inT=o=>o.sj===bgSubj&&o.term===bgTerm;
function gOf(sid,mk,sj,tm){const d=bgD(),k=key(sj,tm);if(mk){d.grades[k]=d.grades[k]||{};return d.grades[k][sid]||(d.grades[k][sid]={})}return (d.grades[k]||{})[sid]||{}}
/* حساب الطالب: v الدرجات المكتملة، و p ما رُصد من قسم واحد، والمجموع لا يظهر إلا مكتملًا */
function calc(sid,sj=bgSubj,tm=bgTerm){const g=gOf(sid,0,sj,tm),c=cfg(sj,tm),hv=!!c.halves;const v={},p={};let got=0,max=0,miss=0,wg=0,wm=0,wmiss=0;
  BG_COMP.forEach(x=>{const isW=W.includes(x.k);const val=num(g[x.k])?g[x.k]:null;
    if(val==null&&hv&&isW){const a=(g.h1||{})[x.k],b=(g.h2||{})[x.k];if(num(a)||num(b))p[x.k]={got:(num(a)?a:0)+(num(b)?b:0),max:(num(a)?hmax(x.k,1,c):0)+(num(b)?hmax(x.k,2,c):0)}}
    if(val!=null){v[x.k]=val;got+=val;max+=x.max;if(isW){wg+=val;wm+=x.max}}else{miss++;if(isW)wmiss++;if(p[x.k]){got+=p[x.k].got;max+=p[x.k].max;wg+=p[x.k].got;wm+=p[x.k].max}}});
  const r1=x=>Math.round(x*10)/10;return {v,p,got:r1(got),max,total:miss===0?r1(got):null,miss,works:wmiss===0?r1(wg):null,wg:r1(wg),wm}}
function hsum(sid,h){const g=gOf(sid)['h'+h]||{};let s=0,n=0;W.forEach(k=>{if(num(g[k])){s+=g[k];n++}});return {s:Math.round(s*10)/10,full:n===W.length,n}}
const qz=()=>{const r=R(),k=key();return r.qz[k]||(r.qz[k]={})};
function setG(sid,k,h,raw){const c=cfg(),g=gOf(sid,1),mx=h?hmax(k,h,c):CM[k].max;raw=String(raw).trim().replace(/[٠-٩]/g,ch=>'٠١٢٣٤٥٦٧٨٩'.indexOf(ch)).replace(/[٫,]/,'.');
  let val=null;if(raw!==''){val=Number(raw);if(isNaN(val)||val<0||val>mx)return {err:mx};val=Math.round(val*2)/2}
  if(h){const hk='h'+h;g[hk]=g[hk]||{};if(val==null)delete g[hk][k];else g[hk][k]=val;const a=(g.h1||{})[k],b=(g.h2||{})[k];g.hd=g.hd||{};
    if(num(a)&&num(b)){g[k]=Math.round((a+b)*10)/10;g.hd[k]=1}else if(g.hd[k]){delete g[k];delete g.hd[k]}
    if(!Object.keys(g[hk]).length)delete g[hk];if(!Object.keys(g.hd).length)delete g.hd}
  else{if(val==null)delete g[k];else g[k]=val;if(g.hd){delete g.hd[k];if(!Object.keys(g.hd).length)delete g.hd}}
  if(k==='quiz'&&val!=null){const q=qz();if(q.st&&q.st[sid]){delete q.st[sid]}}
  bgSave();return {val}}
/* ---------- الشواهد: ما رُصد لكل طالب في كل بند ---------- */
const obsOf=(sid,h)=>{const c=cfg();return R().obs.filter(o=>o.sid===sid&&inT(o)&&(!h||halfOf(o.date,bgTerm,c)===h))};
function hwSum(sid,h){const c=cfg();const o={all:0,ok:0,late:0,part:0,no:0};R().hw.filter(a=>inT(a)&&(!h||halfOf(a.date,bgTerm,c)===h)).forEach(a=>{const s=(a.st||{})[sid];if(s&&o[s]!=null){o.all++;o[s]++}});return o}
function incOf(sid,h){try{lgLoad()}catch(e){return []}const c=cfg(),ck='b:'+bgCls().id,T=TERM[bgTerm];return LG.items.filter(x=>x.ck===ck&&x.sid===sid&&x.date>=T[0]&&x.date<T[1]&&(!h||halfOf(x.date,bgTerm,c)===h))}
/* عدّاد «خريطة الجلوس والمشاركة»: عدد المشاركات وأيامها (يحفظ آخر 60 يومًا)، عددٌ يكمل نوع المشاركة في الملاحظات */
function seatOf(sid,h){try{tkLoad();const T=((TK.seat||{}).T||{})['b:'+bgCls().id]||{},c=cfg(),Z=TERM[bgTerm];let n=0,d=0;Object.keys(T).forEach(day=>{if(day<Z[0]||day>=Z[1]||(h&&halfOf(day,bgTerm,c)!==h))return;const v=+(T[day]||{})[sid]||0;if(v){n+=v;d++}});return {n,d}}catch(e){return {n:0,d:0}}}
const pjOf=()=>{const r=R(),k=key();const p=r.pj[k]||(r.pj[k]={});if(!Array.isArray(p.c)||p.c.length!==PJ.length)p.c=PJ.map(x=>x[1]);p.m=p.m||{};return p};
function pjSum(sid){const p=pjOf(),m=p.m[sid];if(!m||!Array.isArray(m.v))return null;let s=0,n=0;m.v.forEach(x=>{if(num(x)){s+=x;n++}});return n?{s:Math.round(s*10)/10,full:n===PJ.length}:null}
function evText(sid,k,h){
  if(k==='part'){const n=obsOf(sid,h).length;return n?cnt(n,'ملاحظة','ملاحظتان','ملاحظات'):'لا ملاحظات'}
  if(k==='hw'){const s=hwSum(sid,h);return s.all?`${N(s.ok)} من ${N(s.all)} في موعده`:'لا واجبات'}
  if(k==='beh'){const n=incOf(sid,h).filter(x=>x.t==='fu'||x.fu).length;return n?cnt(n,'واقعة','واقعتان','وقائع')+' للمتابعة':'لا وقائع'}
  if(k==='proj'){const s=pjSum(sid);return s?`السلّم ${N(s.s)}${s.full?'':' (ناقص)'}`:'بلا سلّم'}
  if(k==='quiz'){const s=(qz().st||{})[sid];return s==='ex'?gzF('غائب بعذر','غائبة بعذر'):s==='ux'?gzF('غائب بلا عذر','غائبة بلا عذر'):''}
  return ''}
/* ---------- فحص «قبل الاعتماد»: من قواعد الجزء التاسع ---------- */
function checks(S){const c=cfg(),h=c.halves?(half||curHalf()):0;const out=[];const nm=a=>a.map(s=>esc(s.name)).join('، ');
  const missing=S.filter(s=>calc(s.id).miss>0);out.push({ok:!missing.length,t:'كل الخانات مرصودة',d:missing.length?`${stuN(missing.length)} بخانات ناقصة. تُعتمد الدرجات قبل الامتحانات (اللائحة الشاملة ص 64).`:''});
  const few=S.filter(s=>obsOf(s.id,h).length<2);out.push({ok:!few.length,t:gzF('المشاركة: كل طالب لوحظ أكثر من مرة','المشاركة: كل طالبة لوحظت أكثر من مرة')+(h?' في القسم':''),d:few.length?`دون ملاحظتين: ${nm(few)}.`:''});
  const beh=S.filter(s=>{const g=gOf(s.id);const v=h?(g['h'+h]||{}).beh:g.beh;const mx=h?hmax('beh',h,c):CM.beh.max;return num(v)&&v<mx&&!incOf(s.id,h).some(x=>x.t==='fu'||x.fu)});
  out.push({ok:!beh.length,t:'السلوك: لا نقص إلا بواقعة موثقة نُبّه إليها',d:beh.length?`نقص بلا واقعة في سجل الوقائع: ${nm(beh)}.`:''});
  if(!h){const q=qz().st||{};const nq=S.filter(s=>!num(gOf(s.id).quiz)&&!q[s.id]);out.push({ok:!nq.length,t:gzF('الاختبار القصير: درجة أو حالة غياب لكل طالب','الاختبار القصير: درجة أو حالة غياب لكل طالبة'),d:nq.length?`بلا درجة ولا حالة: ${nm(nq)}.`:''});
    const ex=S.filter(s=>q[s.id]==='ex'&&!num(gOf(s.id).quiz));if(ex.length)out.push({ok:false,t:gzF('اختبار بديل لمن غاب بعذر','اختبار بديل لمن غابت بعذر'),d:`بانتظار الاختبار البديل: ${nm(ex)} (اللائحة الشاملة ص 64).`})}
  const pj=S.filter(s=>{const g=gOf(s.id);return (num(g.proj)||num((g.h1||{}).proj)||num((g.h2||{}).proj))&&!pjSum(s.id)});out.push({ok:!pj.length,t:'المشروع: درجته على سلّم معلن',d:pj.length?`درجة بلا سلّم مسجَّل: ${nm(pj)}.`:''});
  return out}
/* ================= العرض ================= */
function view(){locz();const S=bgStu();
  if(!S.length)return bgHead('الرصد','')+`<div class="b-card"><p class="b-note">أضف طلاب الشعبة أولًا، ثم ابدأ الرصد.</p><a class="b-btn b-primary" href="#bag/students">${bgSvg('users')} افتح الطلاب</a></div>`;
  purge();if(!SUBS.some(x=>x[0]===sub))sub='kashf';
  return bgHead('الرصد','شواهد مؤرّخة، ثم درجة تقرّرها أنت، ثم كشف يُطبع. البيانات على هذا الجهاز وحده.',`<button class="b-btn" data-rs="xlsx">${bgSvg('export')} Excel</button>`)
   +`<div class="rs-top"><nav class="rs-nav" aria-label="أقسام الرصد">${SUBS.map(([k,t])=>`<a href="#bag/rasd/${k}" aria-current="${sub===k?'page':'false'}">${t}</a>`).join('')}</nav>${bgSubjChips()}</div>`
   +({kashf:vKashf,shawahid:vShaw,tasmee:vTas,aam:vAam})[sub](S)}
/* ---------- ١) الكشف ---------- */
const inp=(s,k,h,v,mx)=>`<input class="b-in-s" type="number" inputmode="decimal" min="0" max="${mx}" step="0.5" data-rsin="g" data-sid="${s.id}" data-k="${k}" data-h="${h}" value="${num(v)?v:''}" aria-label="${esc(s.name)}: ${CM[k].name}${h?' · القسم '+(h===1?'الأول':'الثاني'):''} من ${N(mx)}">`;
const evNone=/^(لا |بلا )/;
const evBtn=(s,k,h)=>{const t=evText(s.id,k,h);return t?`<button type="button" class="rs-ev${evNone.test(t)?' z':''}" data-rs="ev" data-sid="${s.id}" data-k="${k}">${evNone.test(t)?'لا شواهد':t}</button>`:''};
function rowCells(s){const c=cfg(),hv=!!c.halves,h=hv?half:0,r=calc(s.id),g=gOf(s.id);
  if(h){const hs=hsum(s.id,h),mx=W.reduce((a,k)=>a+hmax(k,h,c),0);return {sum:hs.n?`<b class="b-num">${N(hs.s)}</b>${hs.full?'':`<small class="rs-hp">من ${N(W.filter(k=>num((g['h'+h]||{})[k])).reduce((a,k)=>a+hmax(k,h,c),0))}</small>`}`:'—',mx}}
  const gr=r.total!=null?bgGrade(r.total):null;
  return {works:r.works!=null?`<b class="b-num">${N(r.works)}</b>`:(r.wm?`<span class="rs-part b-num">${N(r.wg)} من ${N(r.wm)}</span>`:'—'),
    tot:r.total!=null?`<b class="b-num">${N(r.total)}</b>`:(r.max?`<span class="rs-part b-num">${N(r.got)} من ${N(r.max)}</span>`:'—'),
    gr:gr?`<span class="rs-gr">${gr.code} · ${gr.label}</span>${r.total<90?'<small class="rs-u90">دون 90</small>':''}`:'—'}}
function vKashf(S){const c=cfg(),hv=!!c.halves,h=hv?half:0,qn=bgSubj==='quran';const cols=h?W:BG_COMP.map(x=>x.k);
  const th=k=>`<th scope="col">${k==='exam'&&qn?'الاختبار الشفوي':CM[k].name}<small>من ${N(h?hmax(k,h,c):CM[k].max)}</small></th>`;
  const head=`<tr><th scope="col">الطالب</th>${h?cols.map(th).join('')+`<th scope="col">أعمال القسم<small>من ${N(W.reduce((a,k)=>a+hmax(k,h,c),0))}</small></th>`:W.map(th).join('')+`<th scope="col">الأعمال<small>من 30</small></th>`+th('quiz')+th('exam')+`<th scope="col">المجموع<small>من 100</small></th><th scope="col">التقدير</th>`}</tr>`;
  const cell=(s,k)=>{const g=gOf(s.id),isW=W.includes(k);
    if(h)return `<td class="rs-c">${inp(s,k,h,(g['h'+h]||{})[k],hmax(k,h,c))}${evBtn(s,k,h)}</td>`;
    if(hv&&isW){const a=(g.h1||{})[k],b=(g.h2||{})[k];if(num(a)||num(b)||!num(g[k]))return `<td class="rs-c rs-ro"><b class="b-num">${num(g[k])?N(g[k]):'—'}</b><small class="rs-hp">ق1 ${num(a)?N(a):'—'} · ق2 ${num(b)?N(b):'—'}${num(g[k])&&!(num(a)&&num(b))?' · درجة الفصل كما كُتبت':''}</small>${evBtn(s,k,0)}</td>`}
    return `<td class="rs-c">${inp(s,k,0,g[k],CM[k].max)}${isW||k==='quiz'?evBtn(s,k,0):''}</td>`};
  const rows=S.map(s=>{const x=rowCells(s);return `<tr data-rs-row="${s.id}"><th scope="row" class="b-st">${esc(s.name)}</th>${h?cols.map(k=>cell(s,k)).join('')+`<td class="rs-sum" data-rs-o="sum">${x.sum}</td>`:W.map(k=>cell(s,k)).join('')+`<td class="rs-sum" data-rs-o="works">${x.works}</td>`+cell(s,'quiz')+cell(s,'exam')+`<td class="rs-sum" data-rs-o="tot">${x.tot}</td><td data-rs-o="gr">${x.gr}</td>`}</tr>`}).join('');
  const T=hv?`<div class="b-seg rs-seg" role="group" aria-label="القسم">${[[0,'الفصل كله'],[1,'القسم الأول'],[2,'القسم الثاني']].map(([v,t])=>`<button data-rs="half" data-v="${v}" aria-pressed="${half===v}">${t}</button>`).join('')}</div>`:'';
  const h1t=W.reduce((a,k)=>a+hmax(k,1,c),0);
  return `<div class="b-card rs-card"><div class="rs-bar"><div><h3>${h?`أعمال ${h===1?'القسم الأول':'القسم الثاني'}`:'كشف الدرجات'} · ${BG_SUBJ[bgSubj].name} · ${BG_TERMS[bgTerm]}</h3><p class="b-note">الأعمال 30 (المشاركة 8، والواجبات 8، والسلوك 6، والمشروع 8)، والاختبار القصير 20، ${qn?'والاختبار الشفوي':'وامتحان نهاية الفصل'} 50 (اللائحة الشاملة ص 115–116). ما تحت الخانة شواهدها: اضغطه لتراها.</p></div>
    <div class="rs-acts">${T}<button class="b-btn b-sm" data-rs="print" data-v="kashf">${bgSvg('print')} اطبع الكشف</button></div></div>
   <div class="b-tbl-wrap rs-tbl"><table><thead>${head}</thead><tbody>${rows}</tbody><tfoot id="rsAvg">${avgRow(S,h)}</tfoot></table></div>
   <p class="b-note rs-foot">سلّم التقديرات: اللائحة الشاملة ص 114. و«دون 90» تنبيه مبكر للمتابعة لا حكم؛ فالنسبة العامة تُحسب من المواد كلها، واستمرار القيد يُبتّ فيه آخر العام (المادتان 39 و40).</p>
   <details class="rs-set"${hv?' open':''}><summary>الرصد على قسمين</summary>
    <label class="rs-ck"><input type="checkbox" data-rsin="halves"${hv?' checked':''}> أرصد درجات الأعمال على قسمين: من أول الفصل إلى منتصفه، ثم ما بقي منه</label>
    ${hv?`<div class="rs-hcfg">${W.map(k=>`<label>${CM[k].name}<span><input class="b-in-s" type="number" min="0" max="${CM[k].max}" step="0.5" data-rsin="h1" data-k="${k}" value="${hmax(k,1,c)}" aria-label="${CM[k].name}: درجة القسم الأول"><small>+ ${N(hmax(k,2,c))} = ${N(CM[k].max)}</small></span></label>`).join('')}<label>بداية القسم الثاني<span><input class="b-in" type="date" data-rsin="mid" value="${esc(midOf(bgTerm,c))}"></span></label></div>
    ${h1t!==15?`<p class="b-note rs-flag">مجموع القسم الأول ${N(h1t)}، واللائحة تجعل القسمين متساويين (15 و15).</p>`:''}`:''}
    <p class="b-note">«تقسم درجات الأعمال في كل فصل دراسي إلى قسمين متساويين»، وتُرصد درجات القسم الأول عند منتصف الفصل (اللائحة الشاملة ص 116). وتوزيع البنود على القسمين لم تفصّله اللائحة: خذه من نشرة التوجيه الفني ورئيس الشعبة، وطابق الخانات على سجل الطالب.</p></details></div>
   <div class="b-card rs-chk" id="rsChk">${chkHTML(S)}</div>`}
function avgRow(S,h){const c=cfg();const av=k=>{const a=S.map(s=>{const g=gOf(s.id);return h?(g['h'+h]||{})[k]:g[k]}).filter(num);return a.length?N(Math.round(a.reduce((x,y)=>x+y,0)/a.length*10)/10):'—'};
  const mean=a=>a.length?N(Math.round(a.reduce((x,y)=>x+y,0)/a.length*10)/10):'—';
  const tots=S.map(s=>calc(s.id).total).filter(x=>x!=null),wk=h?S.map(s=>hsum(s.id,h)).filter(x=>x.full).map(x=>x.s):S.map(s=>calc(s.id).works).filter(x=>x!=null);
  /* متوسط «الأعمال» و«المجموع» ممن اكتملت خاناته فقط، حتى لا يُنزل المتوسطَ خانةٌ لم تُرصد بعد */
  return `<tr><th scope="row">متوسط الشعبة</th>${W.map(k=>`<td class="b-num">${av(k)}</td>`).join('')}<td class="b-num">${mean(wk)}</td>${h?'':`<td class="b-num">${av('quiz')}</td><td class="b-num">${av('exam')}</td><td class="b-num">${mean(tots)}</td><td></td>`}</tr>`}
function chkHTML(S){const L=checks(S),ok=L.filter(x=>x.ok).length;
  return `<div class="rs-chk-h"><h3>قبل الاعتماد</h3><span class="b-num">${N(ok)} من ${N(L.length)}</span></div><ul class="rs-chk-l">${L.map(x=>`<li class="${x.ok?'ok':'no'}"><i aria-hidden="true"></i><div><b>${x.t}</b>${x.d?`<span>${x.d}</span>`:''}</div></li>`).join('')}</ul><p class="b-note">الفحص تذكير بقواعد الرصد العادل، والقرار لك. والدرجة لا تتبع الرضا عن المتعلّم ولا الضيق منه.</p>`}
/* ---------- ٢) الشواهد ---------- */
function vShaw(S){if(!EVK.some(x=>x[0]===evk))evk='part';
  return `<div class="b-chips rs-evk" role="group" aria-label="البند">${EVK.map(([k,t])=>`<button class="b-chip" data-rs="evk" data-v="${k}" aria-pressed="${evk===k}">${t}</button>`).join('')}</div>`+({part:sPart,hw:sHw,beh:sBeh,proj:sProj,quiz:sQuiz})[evk](S)}
function sPart(S){const h=cfg().halves?curHalf():0;const list=S.map(s=>({s,n:obsOf(s.id,h).length,all:obsOf(s.id,0),seat:seatOf(s.id,h)})).sort((a,b)=>a.n-b.n);const next=new Set(list.slice(0,Math.min(4,list.length)).filter(x=>x.n===list[0].n||x.n<2).map(x=>x.s.id));
  const rec=newest(R().obs.filter(inT)).slice(0,30);const by=Object.fromEntries(S.map(s=>[s.id,s.name]));
  return `<div class="b-card"><h3>ملاحظة المشاركة</h3><p class="b-note">${gzF('تُرصد المشاركة بتعليل أو دليل أو بناء على رأي زميل، لا بسرعة رفع اليد. لاحظ أربعة في الحصة فيكتمل الصف في حصص قليلة، وأعطِ الهادئ قناة كتابية.','تُرصد المشاركة بتعليل أو دليل أو بناء على رأي زميلة، لا بسرعة رفع اليد. لاحظي أربعًا في الحصة فيكتمل الصف في حصص قليلة، وأعطي الهادئة قناة كتابية.')} السلّم دليل لبند المشاركة (8) لا درجة جديدة.</p>
    <div class="rs-pl">${list.map(x=>{const last=newest(x.all)[0];return `<button type="button" class="rs-pb${next.has(x.s.id)?' nx':''}" data-rs="obs" data-sid="${x.s.id}"><b>${esc(x.s.name)}</b><small>${x.n?cnt(x.n,'ملاحظة','ملاحظتان','ملاحظات')+(h?' في هذا القسم':''):'بلا ملاحظة بعد'}${last?' · آخرها '+dm(last.date):''}${x.seat.n?' · العدّاد '+N(x.seat.n):''}</small>${next.has(x.s.id)?`<em>${gzF('التالي','التالية')}</em>`:''}</button>`}).join('')}</div>
    <p class="b-note rs-foot">«العدّاد» عدد مشاركات الاسم في <a href="#tk/seat">خريطة الجلوس والمشاركة</a> في هذا ${h?'القسم':'الفصل'}: العدد هناك، ونوع المشاركة هنا.</p></div>
   <div class="b-card"><div class="rs-bar"><h3>سلّم تقدير المناقشة الشفهية</h3><button class="b-btn b-sm" data-rs="print" data-v="disc">${bgSvg('print')} اطبعه ${gzF('للطلبة','للطالبات')}</button></div><p class="b-note">يُسلَّم ${gzF('للطلبة','للطالبات')} قبل النقاش، ويُقوَّم فيه التفكير لا الرأي. وأدب الحوار (الاستئذان، والإنصات، ونقد الفكرة لا صاحبها) يُرصد في بند السلوك، فلا يُحتسب مرتين.</p>${discTable()}</div>
   ${rec.length?`<div class="b-card"><h3>آخر الملاحظات</h3><ul class="rs-log">${rec.map(o=>`<li><div><b>${esc(by[o.sid]||'')}</b><span>${dm(o.date)}${o.lt?' · '+esc(o.lt):''}</span></div><p>${DISC.filter(d=>o.lv&&o.lv[d[0]]).map(d=>`${d[1]}: ${DLV[4-o.lv[d[0]]]}`).join(' · ')}${o.note?' — '+esc(o.note):''}</p><button class="b-btn b-sm" data-rs="obsdel" data-id="${o.id}" aria-label="احذف الملاحظة">${bgSvg('trash')}</button></li>`).join('')}</ul></div>`:''}`}
const discTable=()=>`<div class="b-tbl-wrap rs-rub"><table><thead><tr><th scope="col">المعيار</th>${DLV.map(l=>`<th scope="col">${l}</th>`).join('')}</tr></thead><tbody>${DISC.map(d=>`<tr><th scope="row">${d[1]}</th>${d[2].map(t=>`<td>${t}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const hwLine=(a,S)=>{const st=a.st||{},n=S.filter(s=>st[s.id]).length,ok=S.filter(s=>st[s.id]==='ok').length;return `${dm(a.date)} · رُصد ${N(n)} من ${N(S.length)}${n?' · في موعده '+N(ok):''}`};
function sHw(S){const L=newest(R().hw.filter(inT));const o=L.find(a=>a.id===hwOpen)||null;
  return `<div class="b-card"><h3>سجل الواجبات</h3><p class="b-note">يُرصد في الواجب الاكتمال والصحة والتعليل والأصالة. واجبات نوعية قليلة خير من واجب النسخ: لا تعلّم فيه ولا كشف.</p>
    <div class="rs-new"><label>عنوان الواجب<input class="b-in" id="rsHwT" maxlength="90" placeholder="مثل: علّل حكمًا من الدرس بدليله"></label><label>موعد التسليم<input class="b-in" type="date" id="rsHwD" value="${tkToday()}"></label><button class="b-btn b-primary" data-rs="hwadd">${bgSvg('plus')} أضف الواجب</button></div>
    ${L.length?`<ul class="rs-hwl">${L.map(a=>`<li><button type="button" class="rs-hwb" data-rs="hwopen" data-id="${a.id}" aria-expanded="${hwOpen===a.id}"><b>${esc(a.t)}</b><small>${hwLine(a,S)}</small></button></li>`).join('')}</ul>`:'<p class="b-note">لا واجبات مسجّلة في هذا الفصل بعد.</p>'}</div>
   ${o?`<div class="b-card"><div class="rs-bar"><h3>${esc(o.t)}</h3><div class="rs-acts"><button class="b-btn b-sm" data-rs="hwall" data-id="${o.id}">الكل: مكتمل في موعده</button><button class="b-btn b-sm b-danger" data-rs="hwdel" data-id="${o.id}">${bgSvg('trash')} احذف الواجب</button></div></div>
     <div class="rs-st">${S.map(s=>`<div class="rs-sr"><b>${esc(s.name)}</b><div class="rs-opts" role="group" aria-label="${esc(s.name)}">${Object.entries(HWS).map(([k,t])=>`<button type="button" data-rs="hwst" data-id="${o.id}" data-sid="${s.id}" data-v="${k}" aria-pressed="${(o.st||{})[s.id]===k}">${t}</button>`).join('')}</div></div>`).join('')}</div></div>`:''}`}
function sBeh(S){const cid=bgCls().id;
  return `<div class="b-card"><h3>شواهد السلوك</h3><p class="b-note">يُقوَّم ما يُرى على قواعد معلنة: ${gzF('يستأذن قبل الكلام، وينصت لزميله حتى يتم، ويحضر مصحفه وكتابه، ويسلّم عمله في موعده، وينقد الفكرة لا صاحبها','تستأذن قبل الكلام، وتنصت لزميلتها حتى تتم، وتحضر مصحفها وكتابها، وتسلّم عملها في موعده، وتنقد الفكرة لا صاحبتها')}. ولا تُرصد درجة لما في القلوب، والسؤال الجريء ليس سوء سلوك. ولا نقص إلا بواقعة موثقة نُبّه إليها.</p>
    <ul class="rs-log">${S.map(s=>{const I=incOf(s.id,0),fu=I.filter(x=>x.t==='fu'||x.fu),pos=I.filter(x=>x.t==='pos');let names='';try{names=[...new Set(fu.map(x=>(LOG_CM[x.cat]||{}).n).filter(Boolean))].join('، ')}catch(e){}
      return `<li><div><b>${esc(s.name)}</b><span>${fu.length?cnt(fu.length,'واقعة','واقعتان','وقائع')+' للمتابعة':'لا وقائع للمتابعة'}${pos.length?' · إيجابي '+N(pos.length):''}</span></div>${names?`<p>${esc(names)}</p>`:''}</li>`}).join('')}</ul>
    <div class="rs-acts"><a class="b-btn b-primary" href="#tk/log">${bgSvg('edit')} سجّل واقعة</a></div><p class="b-note">الوقائع من «سجل الوقائع» لهذه الشعبة في ${BG_TERMS[bgTerm]}، وهي واحدة للمادتين.</p></div>`}
function sProj(S){const p=pjOf(),tot=p.c.reduce((a,b)=>a+(+b||0),0),hv=!!cfg().halves;
  return `<div class="b-card"><h3>سلّم المشروع</h3><p class="b-note">معايير اللائحة خمسة: الفهم، والدقة، والتنظيم، والعرض، والالتزام بالتعليمات؛ والإبداع للتحفيز والتشجيع وليس للتقييم (اللائحة الشاملة ص 118). واللائحة لم توزّع الدرجات الثماني على المعايير: التوزيع هنا مقترح، فعدّله بما يعتمده رئيس الشعبة.</p>
    <label class="rs-lb">عنوان المشروع<input class="b-in" data-rsin="pjt" maxlength="90" value="${esc(p.t||'')}" placeholder="مثل: آية في مخلوق"></label>
    <div class="rs-hcfg">${PJ.map((x,i)=>`<label>${x[0]}<span><input class="b-in-s" type="number" min="0" max="8" step="0.5" data-rsin="pjc" data-i="${i}" value="${p.c[i]}" aria-label="درجة معيار ${x[0]}"></span></label>`).join('')}</div>${tot!==8?`<p class="b-note rs-flag">مجموع المعايير ${N(tot)}، ودرجة المشروع 8.</p>`:''}
    <div class="b-tbl-wrap rs-tbl rs-pj"><table><thead><tr><th scope="col">الطالب</th>${PJ.map((x,i)=>`<th scope="col">${x[0]}<small>من ${N(p.c[i])}</small></th>`).join('')}<th scope="col">المجموع<small>من ${N(tot)}</small></th><th scope="col">الإبداع<small>بلا درجة</small></th></tr></thead>
     <tbody>${S.map(s=>{const m=p.m[s.id]||{};const sm=pjSum(s.id);return `<tr data-rs-row="${s.id}"><th scope="row" class="b-st">${esc(s.name)}</th>${PJ.map((x,i)=>`<td class="rs-c"><input class="b-in-s" type="number" inputmode="decimal" min="0" max="${p.c[i]}" step="0.5" data-rsin="pjv" data-sid="${s.id}" data-i="${i}" value="${m.v&&num(m.v[i])?m.v[i]:''}" aria-label="${esc(s.name)}: ${x[0]} من ${N(p.c[i])}"></td>`).join('')}<td class="rs-sum" data-rs-o="pj">${sm?`<b class="b-num">${N(sm.s)}</b>`:'—'}</td><td><input class="b-in rs-cr" data-rsin="pjcr" data-sid="${s.id}" maxlength="120" value="${esc(m.cr||'')}" aria-label="${esc(s.name)}: الإبداع" placeholder="يُكتب ويُشاد به"></td></tr>`}).join('')}</tbody></table></div>
    <div class="rs-acts">${hv?'<span class="b-note">الرصد على قسمين: اكتب درجة المشروع في خانة قسمه من الكشف.</span>':`<button class="b-btn b-primary" data-rs="pjadopt">${bgSvg('check')} اكتب المجاميع المكتملة في الكشف</button>`}<button class="b-btn b-sm" data-rs="print" data-v="proj">${bgSvg('print')} اطبع السلّم ${gzF('للطلبة','للطالبات')}</button></div>
    <p class="b-note">المعايير تُسلَّم مع المخطط قبل البدء. ${gzF('ودرجة كل عضو في المشروع الجماعي من دوره المكتوب ومناقشته في العرض','ودرجة كل عضوة في المشروع الجماعي من دورها المكتوب ومناقشتها في العرض')}.</p></div>`}
function sQuiz(S){const q=qz();q.st=q.st||{};
  return `<div class="b-card"><h3>الاختبار القصير</h3><p class="b-note">تُعتمد درجته كما هي. ${gzF('من غاب بعذر مقبول يؤدي اختبارًا بديلًا، ومن غاب بلا عذر يُرصد له صفر ولا يُعاد','من غابت بعذر مقبول تؤدي اختبارًا بديلًا، ومن غابت بلا عذر يُرصد لها صفر ولا يُعاد')} (اللائحة الشاملة ص 64). وتقدير العذر لمدير المدرسة (ص 119).</p>
    <label class="rs-lb">تاريخ الاختبار<input class="b-in" type="date" data-rsin="qzd" value="${esc(q.date||'')}"></label>
    <div class="rs-st">${S.map(s=>{const g=gOf(s.id),st=q.st[s.id]||'';return `<div class="rs-sr" data-rs-row="${s.id}"><b>${esc(s.name)}</b><div class="rs-opts"><span class="rs-c">${inp(s,'quiz',0,g.quiz,20)}</span><button type="button" data-rs="qzst" data-sid="${s.id}" data-v="ex" aria-pressed="${st==='ex'}">${gzF('غائب بعذر','غائبة بعذر')}</button><button type="button" data-rs="qzst" data-sid="${s.id}" data-v="ux" aria-pressed="${st==='ux'}">${gzF('غائب بلا عذر','غائبة بلا عذر')}</button></div></div>`}).join('')}</div>
    <div class="rs-acts"><a class="b-btn" href="#tk/quiz">${bgSvg('doc')} صانع الاختبار القصير</a><a class="b-btn" href="#tk/tana">${bgSvg('list')} محلّل نتائج الاختبار</a></div></div>`}
/* ---------- ٣) التسميع ---------- */
function segs(){const c=bgCls(),g=+c.grade,r=R(),k=key();const cus=(r.segs[k]||[]).map(x=>({id:x.id,t:x.t,k:bgSubj==='quran'?'q':'h',cus:1}));
  if(bgTerm!=='t1')return cus;
  if(bgSubj==='quran')return bgSegs().map(x=>({id:x.id,t:EN(x.t),k:'q'})).concat(cus);
  return ((typeof NB_HAD!=='undefined'&&NB_HAD[g])||[]).map((h,i)=>({id:'h'+g+'.'+i,t:h.l,s:h.s,k:'h'})).concat(cus)}
const newest=A=>A.map((o,i)=>[o,i]).sort((a,b)=>String(b[0].date).localeCompare(String(a[0].date))||((b[0].at||0)-(a[0].at||0))||(b[1]-a[1])).map(x=>x[0]);
const tsOf=(sid,id)=>newest(R().tsm.filter(o=>o.sid===sid&&o.seg===id));
function vTas(S){const d=bgD(),G=segs(),qn=bgSubj==='quran';
  if(!G.length)return `<div class="b-card"><h3>${qn?'مقاطع الحفظ':'الأحاديث المقررة'}</h3><p class="b-note">لا ${qn?'مقاطع حفظ':'أحاديث مقررة'} في بيانات هذا الفصل. أضف ما تتابعه:</p>${cusForm()}</div>`;
  const cell=(s,g)=>{const v=(d.hifz[s.id]||{})[g.id]||'';const n=tsOf(s.id,g.id).length;return `<td><button type="button" class="rs-tb s-${v||'0'}" data-rs="ts" data-sid="${s.id}" data-g="${esc(g.id)}" aria-label="${esc(s.name)} · ${esc(g.t)}: ${ST3[v]||'لم يُسمَّع'}">${ST3[v]||'—'}${n?`<small>${N(n)}</small>`:''}</button></td>`};
  const sum=g=>{const o={m:0,r:0,x:0,z:0};S.forEach(s=>{const v=(d.hifz[s.id]||{})[g.id];if(v&&o[v]!=null)o[v]++;else o.z++});return o};
  return `<div class="b-card rs-card"><div class="rs-bar"><div><h3>سجل التسميع · ${qn?'مقاطع الحفظ':'الأحاديث المقررة'}</h3><p class="b-note">اضغط الخانة لتسجّل تسميعًا: الحالة، ${qn?'ومعيار أو معياران من السلّم':'ومستوى الحفظ من السلّم'}، وموضع الخطأ ونوعه. الرقم الصغير عدد ما سُجّل. السلّم للتشخيص ولا يُحوَّل إلى درجة؛ ${qn?'ودرجة الاختبار الشفوي وتوزيعها للتوجيه الفني (اللائحة الشاملة ص 64).':'ودرجة حفظ الحديث حيث تضعها نشرة التوجيه الفني.'}</p></div>
    <div class="rs-acts"><button class="b-btn b-sm" data-rs="print" data-v="tasmee">${bgSvg('print')} اطبع الكشف</button></div></div>
   <div class="b-tbl-wrap rs-tbl rs-ts"><table><thead><tr><th scope="col">الطالب</th>${G.map(g=>`<th scope="col">${esc(g.t)}${g.s?`<small>${esc(g.s)}…</small>`:''}${g.cus?`<button type="button" class="rs-x" data-rs="segdel" data-id="${esc(g.id)}" aria-label="احذف ${esc(g.t)}">${bgSvg('trash')}</button>`:''}</th>`).join('')}<th scope="col">${ST3.m}</th></tr></thead>
    <tbody>${S.map(s=>{const hz=d.hifz[s.id]||{};return `<tr><th scope="row" class="b-st">${esc(s.name)}</th>${G.map(g=>cell(s,g)).join('')}<td><b class="b-num">${N(G.filter(g=>hz[g.id]==='m').length)} / ${N(G.length)}</b></td></tr>`}).join('')}</tbody>
    <tfoot><tr><th scope="row">لم يُسمَّع بعد</th>${G.map(g=>`<td class="b-num">${N(sum(g).z)}</td>`).join('')}<td></td></tr></tfoot></table></div>
   <details class="rs-set"><summary>أضف ${qn?'مقطعًا':'حديثًا'} من عندك</summary>${cusForm()}</details>
   <p class="b-note rs-foot">الانتقال إلى مقطع جديد عند «متمكّن» فأعلى في الحفظ والأداء. ${gzF('وتسجيل الطالب لتلاوته أداة تقويم ذاتي تبقى معه','وتسجيل الطالبة لتلاوتها أداة تقويم ذاتي تبقى معها')} في «دليل الطالب الألمعي»: يُقبل تسميعًا تكوينيًّا، لا بديلًا عن الجلسة التي تُرصد بها الدرجة، ولا يُحفظ هنا ولا يُرفع إلى حساب شخصي.</p></div>`}
const cusForm=()=>`<div class="rs-new"><label>${bgSubj==='quran'?'السورة والآيات':'عنوان الحديث'}<input class="b-in" id="rsSegT" maxlength="60" placeholder="${bgSubj==='quran'?'مثل: الملك 1–5':'مثل: من حسن إسلام المرء'}"></label><button class="b-btn b-primary" data-rs="segadd">${bgSvg('plus')} أضف</button></div>`;
function tsDlg(sid,gid){locz();const s=bgById(sid),g=segs().find(x=>x.id===gid);if(!s||!g)return;const d=bgD(),v=(d.hifz[sid]||{})[gid]||'',H=tsOf(sid,gid),isQ=g.k==='q',RUB=isQ?TIL:TIL.slice(0,1),TG=isQ?TAGQ:TAGH;
  bgDlg(`<div class="b-dlg-head"><h3>${esc(s.name)} · ${esc(g.t)}</h3><button class="b-x" data-bg="dlgx" aria-label="إغلاق">✕</button></div><div class="b-dlg-body rs-dlg" data-sid="${sid}" data-g="${esc(gid)}">
    <div class="rs-f"><span class="b-eyebrow">الحالة</span><div class="rs-opts" role="group" aria-label="الحالة">${Object.entries(ST3).map(([k,t])=>`<button type="button" data-rs="pick" data-f="st" data-v="${k}" aria-pressed="${v===k}">${t}</button>`).join('')}</div></div>
    <div class="rs-f"><span class="b-eyebrow">${isQ?'سلّم التلاوة والحفظ · قيّم معيارًا أو اثنين':'سلّم الحفظ'}</span>${RUB.map(c=>`<div class="rs-crit"><b>${c[1]}</b><div class="rs-opts rs-lv" role="group" aria-label="${c[1]}">${[4,3,2,1].map(l=>`<button type="button" data-rs="pick" data-f="lv.${c[0]}" data-v="${l}" aria-pressed="false" title="${esc(isQ||c[0]!=='hf'?c[2][4-l]:c[2][4-l].replace('المقطع','الحديث'))}">${TLV[4-l]}</button>`).join('')}</div><small class="rs-desc" data-d="${c[0]}"></small></div>`).join('')}</div>
    <div class="rs-f"><span class="b-eyebrow">موضع الخطأ ونوعه</span><div class="rs-opts rs-tags" role="group" aria-label="نوع الخطأ">${TG.map(t=>`<button type="button" data-rs="pick" data-f="tag" data-v="${esc(t)}" aria-pressed="false">${t}</button>`).join('')}</div><textarea class="b-in" id="rsTsN" rows="2" maxlength="300" placeholder="${isQ?'مثل: الآية 4، مدّ في غير موضعه':'مثل: سقطت الجملة الثانية ثم استدركها'}"></textarea></div>
    <div class="rs-f rs-two"><label>كيف سُمِّع<span>${sel('tshow',Object.entries(HOW),'cls','id="rsTsH"')}</span></label><label>التاريخ<span><input class="b-in" type="date" id="rsTsD" value="${tkToday()}"></span></label></div>
    ${H.length?`<div class="rs-f"><span class="b-eyebrow">ما سُجّل من قبل</span><ul class="rs-log">${H.map(o=>`<li><div><b>${ST3[o.st]||'—'}</b><span>${dm(o.date)} · ${HOW[o.how]||''}</span></div><p>${TIL.filter(c=>o.lv&&o.lv[c[0]]).map(c=>`${c[1]}: ${TLV[4-o.lv[c[0]]]}`).join(' · ')}${(o.tags||[]).length?(o.lv&&Object.keys(o.lv).length?' · ':'')+o.tags.map(esc).join('، '):''}${o.note?' — '+esc(o.note):''}</p><button class="b-btn b-sm" data-rs="tsdel" data-id="${o.id}" aria-label="احذف التسجيل">${bgSvg('trash')}</button></li>`).join('')}</ul></div>`:''}</div>
   <div class="b-dlg-foot"><button class="b-btn b-primary" data-rs="tssave">${bgSvg('check')} سجّل التسميع</button>${v?`<button class="b-btn" data-rs="tsclear">أزل الحالة</button>`:''}</div>`);
  dlgDesc()}
function dlgDesc(){const b=$('.rs-dlg');if(!b)return;const g=segs().find(x=>x.id===b.dataset.g),isQ=g&&g.k==='q';$$('.rs-desc',b).forEach(el=>{const c=TIL.find(x=>x[0]===el.dataset.d),on=b.querySelector(`[data-f="lv.${el.dataset.d}"][aria-pressed="true"]`);let t=on&&c?c[2][4-(+on.dataset.v)]:'';if(t&&!isQ)t=t.replace('المقطع','الحديث');el.textContent=t})}
/* ---------- ٤) نتيجة العام ---------- */
function vAam(S){return `<div class="b-card rs-card"><h3>نتيجة العام · ${BG_SUBJ[bgSubj].name}</h3><p class="b-note">نتيجة المادة مجموع نتيجتي الفصلين مقسومًا على 2 (اللائحة الشاملة ص 113). وللنجاح شرطان: 50 من 100 في المادة، و12.5 من 50 حدًّا أدنى لمعدل امتحانَي الفصلين (ص 121).</p>
   <div class="b-tbl-wrap rs-tbl"><table><thead><tr><th scope="col">الطالب</th><th scope="col">الفصل الأول<small>من 100</small></th><th scope="col">الفصل الثاني<small>من 100</small></th><th scope="col">نتيجة المادة<small>من 100</small></th><th scope="col">التقدير</th><th scope="col">معدل الامتحانين<small>من 50</small></th><th scope="col">الشرطان</th></tr></thead>
    <tbody>${S.map(s=>{const a=calc(s.id,bgSubj,'t1'),b=calc(s.id,bgSubj,'t2');const fin=a.total!=null&&b.total!=null?Math.round((a.total+b.total)/2*10)/10:null;const e1=a.v.exam,e2=b.v.exam,ex=num(e1)&&num(e2)?Math.round((e1+e2)/2*100)/100:null;const gr=fin!=null?bgGrade(fin):null;
      const cond=fin!=null&&ex!=null?[(fin>=50?'50 من 100: متحقق':'50 من 100: غير متحقق'),(ex>=12.5?'12.5 من 50: متحقق':'12.5 من 50: غير متحقق')].join(' · '):'—';const tc=r=>r.total!=null?`<b class="b-num">${N(r.total)}</b>`:(r.max?`<span class="rs-part b-num">${N(r.got)} من ${N(r.max)}</span>`:'—');
      return `<tr><th scope="row" class="b-st">${esc(s.name)}</th><td class="rs-sum">${tc(a)}</td><td class="rs-sum">${tc(b)}</td><td class="rs-sum">${fin!=null?`<b class="b-num">${N(fin)}</b>`:'—'}</td><td>${gr?`<span class="rs-gr">${gr.code} · ${gr.label}</span>`:'—'}</td><td class="rs-sum">${ex!=null?`<b class="b-num">${N(ex)}</b>`:'—'}</td><td class="rs-cond">${cond}</td></tr>`}).join('')}</tbody></table></div>
   <p class="b-note rs-foot">الحساب هنا للمتابعة؛ والمعادلات الرسمية تتم عبر سجل الطالب. والنسبة العامة (90٪) تُحسب من المواد كلها، فلا تُستنتج من مادة واحدة. ولا دور ثانٍ داخل مدارس الموهوبين (مادة 37): أحِل استفسارات القيد إلى الإدارة المدرسية.</p></div>`}
/* ================= نوافذ الشواهد ================= */
function obsDlg(sid){const s=bgById(sid);if(!s)return;const c=bgCls();let L=[];try{L=tkPeriods(+c.grade,tkWeek(),bgSubj).map(id=>[id,tkLesson(id).title])}catch(e){}
  bgDlg(`<div class="b-dlg-head"><h3>ملاحظة مشاركة · ${esc(s.name)}</h3><button class="b-x" data-bg="dlgx" aria-label="إغلاق">✕</button></div><div class="b-dlg-body rs-dlg" data-sid="${sid}">
    <div class="rs-f"><span class="b-eyebrow">ما لاحظته · معيار واحد يكفي</span>${DISC.map(d=>`<div class="rs-crit"><b>${d[1]}</b><div class="rs-opts rs-lv" role="group" aria-label="${d[1]}">${[4,3,2,1].map(l=>`<button type="button" data-rs="pick" data-f="lv.${d[0]}" data-v="${l}" aria-pressed="false">${DLV[4-l]}</button>`).join('')}</div><small class="rs-desc" data-o="${d[0]}"></small></div>`).join('')}</div>
    <div class="rs-f rs-two"><label>الدرس<span>${sel('obles',[['','بلا درس'],...L],L[0]?L[0][0]:'','id="rsObL"')}</span></label><label>التاريخ<span><input class="b-in" type="date" id="rsObD" value="${tkToday()}"></span></label></div>
    <div class="rs-f"><label class="b-eyebrow" for="rsObN">ملاحظة (اختيارية)</label><textarea class="b-in" id="rsObN" rows="2" maxlength="300" placeholder="اكتب الوصف لا الحكم: ما الذي قيل؟"></textarea></div></div>
   <div class="b-dlg-foot"><button class="b-btn b-primary" data-rs="obssave">${bgSvg('check')} سجّل الملاحظة</button></div>`)}
function evDlg(sid,k){const s=bgById(sid);if(!s)return;const by=newest;let body='',foot='';
  if(k==='part'){const O=by(obsOf(sid,0));body=O.length?`<ul class="rs-log">${O.map(o=>`<li><div><b>${dm(o.date)}</b><span>${o.lt?esc(o.lt):''}</span></div><p>${DISC.filter(d=>o.lv&&o.lv[d[0]]).map(d=>`${d[1]}: ${DLV[4-o.lv[d[0]]]}`).join(' · ')}${o.note?' — '+esc(o.note):''}</p></li>`).join('')}</ul>`:`<p class="b-note">لا ملاحظات مشاركة ${gzF('لهذا الطالب','لهذه الطالبة')} في هذا الفصل بعد.</p>`;{const st=seatOf(sid,0);if(st.n)body+=`<p class="b-note">في «خريطة الجلوس والمشاركة»: ${cnt(st.n,'مشاركة واحدة','مشاركتان','مشاركات','مشاركة')} في ${cnt(st.d,'يوم واحد','يومين','أيام','يومًا')}. العدد هناك، ونوع المشاركة هنا.</p>`}foot=`<button class="b-btn b-primary" data-rs="obs" data-sid="${sid}">${bgSvg('plus')} ملاحظة جديدة</button>`}
  else if(k==='hw'){const H=by(R().hw.filter(a=>inT(a)&&(a.st||{})[sid]));body=H.length?`<ul class="rs-log">${H.map(a=>`<li><div><b>${esc(a.t)}</b><span>${dm(a.date)}</span></div><p>${HWS[a.st[sid]]||''}</p></li>`).join('')}</ul>`:`<p class="b-note">لا واجبات مرصودة ${gzF('لهذا الطالب','لهذه الطالبة')} في هذا الفصل بعد.</p>`;foot=`<button class="b-btn b-primary" data-rs="goev" data-v="hw">افتح سجل الواجبات</button>`}
  else if(k==='beh'){const I=by(incOf(sid,0));let nm=x=>'';try{nm=x=>(LOG_CM[x.cat]||{}).n||''}catch(e){}body=I.length?`<ul class="rs-log">${I.map(x=>`<li><div><b>${esc(nm(x))}</b><span>${dm(x.date)}${x.les?' · '+esc(x.les):''}</span></div>${x.note?`<p>${esc(x.note)}</p>`:''}</li>`).join('')}</ul>`:`<p class="b-note">لا وقائع ${gzF('لهذا الطالب','لهذه الطالبة')} في سجل الوقائع في هذا الفصل. ولا نقص في السلوك إلا بواقعة موثقة سبق التنبيه إليها.</p>`;foot=`<a class="b-btn b-primary" href="#tk/log">${bgSvg('edit')} سجّل واقعة</a>`}
  else if(k==='proj'){const p=pjOf(),m=p.m[sid];body=m&&m.v?`<ul class="rs-log">${PJ.map((x,i)=>`<li><div><b>${x[0]}</b><span>${num(m.v[i])?N(m.v[i]):'—'} من ${N(p.c[i])}</span></div></li>`).join('')}${m.cr?`<li><div><b>الإبداع</b><span>بلا درجة</span></div><p>${esc(m.cr)}</p></li>`:''}</ul>`:`<p class="b-note">لم يُرصد مشروع ${gzF('هذا الطالب','هذه الطالبة')} على السلّم بعد.</p>`;foot=`<button class="b-btn b-primary" data-rs="goev" data-v="proj">افتح سلّم المشروع</button>`}
  else{const st=(qz().st||{})[sid];body=`<p class="b-note">${st==='ex'?'غياب بعذر مقبول: اختبار قصير بديل.':st==='ux'?'غياب بلا عذر مقبول: تُرصد الدرجة صفرًا في هذا التقييم، ولا يُعاد.':'تُعتمد درجة الاختبار القصير كما هي.'} (اللائحة الشاملة ص 64)</p>`;foot=`<button class="b-btn b-primary" data-rs="goev" data-v="quiz">افتح الاختبار القصير</button>`}
  bgDlg(`<div class="b-dlg-head"><h3>${CM[k].name} · ${esc(s.name)}</h3><button class="b-x" data-bg="dlgx" aria-label="إغلاق">✕</button></div><div class="b-dlg-body rs-dlg">${body}</div><div class="b-dlg-foot">${foot}</div>`)}
/* ================= الطباعة و Excel ================= */
const pHead=(t,sub)=>{const c=bgCls();return `<header class="rs-ph"><div><h1>${t}</h1><p>${esc(c.name)} · ${BG_SUBJ[bgSubj].name} · ${BG_TERMS[bgTerm]} · 2026 / 2027${sub?' · '+sub:''}</p></div><div class="rs-pm">${BG.school?`<span>${esc(BG.school)}</span>`:''}<span>تاريخ الطباعة: ${dm(tkToday())}/${tkToday().slice(0,4)}</span></div></header>`};
const pSign=()=>`<footer class="rs-pf"><span>${gzF('المعلم','المعلمة')}: ${esc(BG.teacher||'')}</span><span>رئيس الشعبة:</span><span>التوقيع:</span></footer>`;
function print(v){const S=bgStu(),c=cfg(),hv=!!c.halves,h=hv?half:0,qn=bgSubj==='quran';
  if(v==='kashf'){const cols=h?W:BG_COMP.map(x=>x.k);const qs=qz().st||{},QN={ex:gzF('غائب بعذر عن الاختبار القصير','غائبة بعذر عن الاختبار القصير'),ux:gzF('غائب بلا عذر عن الاختبار القصير','غائبة بلا عذر عن الاختبار القصير')};const hd=k=>`<th>${k==='exam'&&qn?'الاختبار الشفوي':CM[k].name}<br><small>${N(h?hmax(k,h,c):CM[k].max)}</small></th>`;
    const rows=S.map((s,i)=>{const g=gOf(s.id),r=calc(s.id),gr=r.total!=null?bgGrade(r.total):null;const val=k=>h?(g['h'+h]||{})[k]:g[k];const hs=h?hsum(s.id,h):null;
      return `<tr><td>${i+1}</td><th>${esc(s.name)}</th>${h?W.map(k=>`<td>${num(val(k))?N(val(k)):''}</td>`).join('')+`<td>${hs.full?N(hs.s):''}</td>`:W.map(k=>`<td>${num(val(k))?N(val(k)):''}</td>`).join('')+`<td>${r.works!=null?N(r.works):''}</td><td>${num(g.quiz)?N(g.quiz):''}</td><td>${num(g.exam)?N(g.exam):''}</td><td>${r.total!=null?N(r.total):''}</td><td>${gr?gr.code+' · '+gr.label:''}</td>`}<td>${h?'':(QN[qs[s.id]]||'')}</td></tr>`}).join('');
    return fdPrint(`<section class="ps land rs-p">${pHead(h?'كشف درجات الأعمال: '+(h===1?'القسم الأول':'القسم الثاني'):'كشف درجات الفصل')}<table class="ls-tbl rs-pt"><thead><tr><th>م</th><th>${ST()}</th>${h?W.map(hd).join('')+`<th>أعمال القسم<br><small>${N(W.reduce((a,k)=>a+hmax(k,h,c),0))}</small></th>`:W.map(hd).join('')+'<th>الأعمال<br><small>30</small></th>'+hd('quiz')+hd('exam')+'<th>المجموع<br><small>100</small></th><th>التقدير</th>'}<th>ملاحظات</th></tr></thead><tbody>${rows}</tbody></table>${pSign()}</section>`,true)}
  if(v==='tasmee'){const G=segs(),d=bgD();const notes=[];S.forEach(s=>G.forEach(g=>{const o=tsOf(s.id,g.id)[0];if(o&&(o.note||(o.tags||[]).length))notes.push(`<li><b>${esc(s.name)} · ${esc(g.t)}</b> (${dm(o.date)}): ${[(o.tags||[]).map(esc).join('، '),esc(o.note||'')].filter(Boolean).join(' — ')}</li>`)}));
    return fdPrint(`<section class="ps land rs-p">${pHead('كشف متابعة الحفظ',qn?'مقاطع الحفظ':'الأحاديث المقررة')}<table class="ls-tbl rs-pt"><thead><tr><th>م</th><th>${ST()}</th>${G.map(g=>`<th>${esc(g.t)}</th>`).join('')}</tr></thead><tbody>${S.map((s,i)=>`<tr><td>${i+1}</td><th>${esc(s.name)}</th>${G.map(g=>`<td>${ST3[(d.hifz[s.id]||{})[g.id]]||''}</td>`).join('')}</tr>`).join('')}</tbody></table>${notes.length?`<h2>موضع الخطأ ونوعه (آخر تسميع)</h2><ul class="rs-pn">${notes.join('')}</ul>`:''}<p class="rs-pc">الحالات للتشخيص والمتابعة، لا لتوزيع الدرجات.</p>${pSign()}</section>`,true)}
  if(v==='disc')return fdPrint(`<section class="ps land rs-p"><header class="rs-ph"><div><h1>سلّم تقدير المناقشة الشفهية</h1><p>${gzF('نقوّم التفكير لا الرأي: دليلك، وتعليلك، وبناؤك على كلام زميلك، وسؤالك.','نقوّم التفكير لا الرأي: دليلكِ، وتعليلكِ، وبناؤكِ على كلام زميلتكِ، وسؤالكِ.')}</p></div></header><table class="ls-tbl rs-pt rs-prub"><thead><tr><th>المعيار</th>${DLV.map(l=>`<th>${l}</th>`).join('')}</tr></thead><tbody>${DISC.map(d=>`<tr><th>${d[1]}</th>${d[2].map(t=>`<td>${t}</td>`).join('')}</tr>`).join('')}</tbody></table></section>`,true);
  if(v==='proj'){const p=pjOf();return fdPrint(`<section class="ps land rs-p"><header class="rs-ph"><div><h1>سلّم تقدير المشروع${p.t?': '+esc(p.t):''}</h1><p>${gzF('هذه معايير تقويم مشروعك: اقرأها قبل أن تبدأ.','هذه معايير تقويم مشروعكِ: اقرئيها قبل أن تبدئي.')} والإبداع يُشاد به ولا يدخل في الدرجة.</p></div></header><table class="ls-tbl rs-pt rs-prub"><thead><tr><th>المعيار</th><th>الدرجة</th><th>المتقن</th></tr></thead><tbody>${PJ.map((x,i)=>`<tr><th>${x[0]}</th><td>${N(p.c[i])}</td><td>${x[2]}</td></tr>`).join('')}<tr><th>الإبداع</th><td>بلا درجة</td><td>يُكتب في خانته ويُشاد به</td></tr></tbody></table></section>`,true)}}
async function xlsx(){const c=bgCls(),S=bgStu();let X;try{X=await fdLoadXlsx()}catch(e){toast('تعذّر تحميل أداة Excel. تحقّق من اتصال الإنترنت ثم أعد المحاولة.');return}const wb=X.utils.book_new();wb.Workbook={Views:[{RTL:true}]};const by=Object.fromEntries(S.map(s=>[s.id,s.name]));const sj0=bgSubj;
  const add=(aoa,name,w)=>{const ws=X.utils.aoa_to_sheet(aoa);if(w)ws['!cols']=w.map(x=>({wch:x}));X.utils.book_append_sheet(wb,ws,name.slice(0,31))};
  ['islamic','quran'].forEach(sj=>{bgSubj=sj;const cf=cfg(),hv=!!cf.halves;const a=[[`${BG_SUBJ[sj].name} · ${c.name} · ${BG_TERMS[bgTerm]}`],['م',ST(),...(hv?W.flatMap(k=>[CM[k].name+' ق1',CM[k].name+' ق2']):[]),...BG_COMP.map(x=>`${x.k==='exam'&&sj==='quran'?'الاختبار الشفوي':x.name} (${x.max})`),'الأعمال (30)','المجموع (100)','التقدير','ملاحظات']];const qs=qz().st||{},QX={ex:'غياب بعذر عن الاختبار القصير',ux:'غياب بلا عذر عن الاختبار القصير'};
    S.forEach((s,i)=>{const g=gOf(s.id),r=calc(s.id),gr=r.total!=null?bgGrade(r.total):null;a.push([i+1,s.name,...(hv?W.flatMap(k=>[num((g.h1||{})[k])?g.h1[k]:'',num((g.h2||{})[k])?g.h2[k]:'']):[]),...BG_COMP.map(x=>num(g[x.k])?g[x.k]:''),r.works!=null?r.works:'',r.total!=null?r.total:'',gr?gr.code+' '+gr.label:'',QX[qs[s.id]]||''])});add(a,'كشف '+BG_SUBJ[sj].short,[4,26]);
    const o=[['التاريخ',ST(),'الدرس',...DISC.map(d=>d[1]),'ملاحظة']];R().obs.filter(inT).forEach(x=>o.push([x.date,by[x.sid]||'',x.lt||'',...DISC.map(d=>(x.lv||{})[d[0]]||''),x.note||'']));if(o.length>1)add(o,'مشاركة '+BG_SUBJ[sj].short,[12,26,30,10,10,16,10,40]);
    const H=R().hw.filter(inT);if(H.length)add([[ST(),...H.map(x=>x.t+' ('+x.date+')')],...S.map(s=>[s.name,...H.map(x=>HWS[(x.st||{})[s.id]]||'')])],'واجبات '+BG_SUBJ[sj].short,[26]);
    const p=pjOf();if(Object.keys(p.m).length)add([[ST(),...PJ.map((x,i)=>`${x[0]} (${p.c[i]})`),'المجموع','الإبداع'],...S.map(s=>{const m=p.m[s.id]||{},sm=pjSum(s.id);return [s.name,...PJ.map((x,i)=>m.v&&num(m.v[i])?m.v[i]:''),sm?sm.s:'',m.cr||'']})],'مشروع '+BG_SUBJ[sj].short,[26]);
    const G=segs(),d=bgD();if(G.length){add([[ST(),...G.map(g=>g.t)],...S.map(s=>[s.name,...G.map(g=>ST3[(d.hifz[s.id]||{})[g.id]]||'')])],(sj==='quran'?'حفظ المقاطع':'حفظ الأحاديث'),[26]);
      const ids=new Set(G.map(g=>g.id)),T=[['التاريخ',ST(),sj==='quran'?'المقطع':'الحديث','الحالة',...TIL.map(x=>x[1]),'نوع الخطأ','موضع الخطأ','كيف سُمِّع']];R().tsm.filter(x=>ids.has(x.seg)).map((o,i)=>[o,i]).sort((a,b)=>String(a[0].date).localeCompare(String(b[0].date))||((a[0].at||0)-(b[0].at||0))||(a[1]-b[1])).map(x=>x[0]).forEach(x=>T.push([x.date,by[x.sid]||'',(G.find(g=>g.id===x.seg)||{}).t||'',ST3[x.st]||'',...TIL.map(t=>(x.lv||{})[t[0]]||''),(x.tags||[]).join('، '),x.note||'',HOW[x.how]||'']));if(T.length>1)add(T,(sj==='quran'?'تسميع القرآن':'تسميع الحديث'),[12,26,24,14,8,10,10,12,20,40,16])}});
  bgSubj=sj0;const out=X.write(wb,{bookType:'xlsx',type:'array'});fdSaveBlob(new Blob([out],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}),'الرصد_'+c.name.replace(/[\s/]+/g,'-')+'.xlsx','حُفظ ملف Excel')}
/* ================= الأحداث ================= */
function refreshRow(sid){const tr=document.querySelector(`#bagRoot [data-rs-row="${sid}"]`);if(!tr)return;const x=rowCells(bgById(sid));Object.keys(x).forEach(k=>{const td=tr.querySelector(`[data-rs-o="${k}"]`);if(td)td.innerHTML=x[k]});
  const hh=cfg().halves?half:0;tr.querySelectorAll('.rs-ev').forEach(b=>{const tx=evText(sid,b.dataset.k,hh);if(!tx){b.remove();return}const z=evNone.test(tx);b.textContent=z?'لا شواهد':tx;b.classList.toggle('z',z)});
  const S=bgStu();const a=$('#rsAvg');if(a)a.innerHTML=avgRow(S,cfg().halves?half:0);const ch=$('#rsChk');if(ch)ch.innerHTML=chkHTML(S)}
function saveTs(){const b=$('.rs-dlg');if(!b)return;const sid=b.dataset.sid,gid=b.dataset.g,g=segs().find(x=>x.id===gid);if(!g)return;const on=f=>[...b.querySelectorAll(`[data-f="${f}"][aria-pressed="true"]`)].map(x=>x.dataset.v);
  const st=on('st')[0]||'';if(!st){toast('اختر الحالة أولًا');return}const lv={};TIL.forEach(c=>{const v=on('lv.'+c[0])[0];if(v)lv[c[0]]=+v});
  const d=bgD(),r=R();const date=($('#rsTsD')||{}).value||tkToday();r.tsm.push({id:bgUid(),at:Date.now(),sid,seg:gid,k:g.k,t:g.t,date,st,lv,tags:on('tag'),note:(($('#rsTsN')||{}).value||'').trim().slice(0,300),how:($('#rsTsH')||{}).value||'cls'});if(r.tsm.length>4000)r.tsm=r.tsm.slice(-4000);
  d.hifz[sid]=d.hifz[sid]||{};d.hifz[sid][gid]=tsOf(sid,gid)[0].st;bgSave();bgDlgClose();toast('سُجّل التسميع');fdRender()}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-rs]');if(!t||!t.closest('#bagRoot'))return;const a=t.dataset.rs,d=bgD();if(!d)return;const r=R();
  if(a==='half'){half=+t.dataset.v;fdRender();return}
  if(a==='evk'){evk=t.dataset.v;fdRender();return}
  if(a==='goev'){evk=t.dataset.v;bgDlgClose();if(sub!=='shawahid')location.hash='#bag/rasd/shawahid';else fdRender();return}
  if(a==='ev'){evDlg(t.dataset.sid,t.dataset.k);return}
  if(a==='obs'){obsDlg(t.dataset.sid);return}
  if(a==='pick'){const f=t.dataset.f,box=t.closest('.rs-opts');const multi=f==='tag';const was=t.getAttribute('aria-pressed')==='true';if(f==='st'&&was)return;if(!multi)box.querySelectorAll('[data-rs="pick"]').forEach(x=>x.setAttribute('aria-pressed','false'));t.setAttribute('aria-pressed',String(!was));
    const dd=t.closest('.rs-crit');if(dd){const el=dd.querySelector('.rs-desc');if(el&&el.dataset.o){const c=DISC.find(x=>x[0]===el.dataset.o);el.textContent=!was&&c?c[2][4-(+t.dataset.v)]:''}else dlgDesc()}return}
  if(a==='obssave'){const b=$('.rs-dlg');if(!b)return;const lv={};DISC.forEach(c=>{const on=b.querySelector(`[data-f="lv.${c[0]}"][aria-pressed="true"]`);if(on)lv[c[0]]=+on.dataset.v});if(!Object.keys(lv).length){toast('اختر مستوى في معيار واحد على الأقل');return}
    const lid=($('#rsObL')||{}).value||'';let lt='';try{lt=lid?tkLesson(lid).title:''}catch(x){}r.obs.push({id:bgUid(),at:Date.now(),sj:bgSubj,term:bgTerm,sid:b.dataset.sid,date:($('#rsObD')||{}).value||tkToday(),lid,lt,lv,note:(($('#rsObN')||{}).value||'').trim().slice(0,300)});if(r.obs.length>6000)r.obs=r.obs.slice(-6000);bgSave();bgDlgClose();toast('سُجّلت الملاحظة');fdRender();return}
  if(a==='obsdel'){if(!tkSure(t,'اضغط ثانيةً للحذف'))return;r.obs=r.obs.filter(o=>o.id!==t.dataset.id);bgSave();fdRender();return}
  if(a==='hwadd'){const title=(($('#rsHwT')||{}).value||'').trim().slice(0,90);if(!title){toast('اكتب عنوان الواجب');return}const id=bgUid();r.hw.push({id,sj:bgSubj,term:bgTerm,t:title,date:($('#rsHwD')||{}).value||tkToday(),st:{}});hwOpen=id;bgSave();fdRender();return}
  if(a==='hwopen'){hwOpen=hwOpen===t.dataset.id?'':t.dataset.id;fdRender();return}
  if(a==='hwst'){const h=r.hw.find(x=>x.id===t.dataset.id);if(!h)return;h.st=h.st||{};if(h.st[t.dataset.sid]===t.dataset.v)delete h.st[t.dataset.sid];else h.st[t.dataset.sid]=t.dataset.v;bgSave();t.closest('.rs-opts').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(h.st[t.dataset.sid]===x.dataset.v)));const sm=document.querySelector(`#bagRoot .rs-hwb[data-id="${h.id}"] small`);if(sm)sm.textContent=hwLine(h,bgStu());return}
  if(a==='hwall'){const h=r.hw.find(x=>x.id===t.dataset.id);if(!h)return;h.st=h.st||{};bgStu().forEach(s=>{if(!h.st[s.id])h.st[s.id]='ok'});bgSave();fdRender();return}
  if(a==='hwdel'){if(!tkSure(t,'اضغط ثانيةً لحذف الواجب'))return;r.hw=r.hw.filter(x=>x.id!==t.dataset.id);hwOpen='';bgSave();fdRender();return}
  if(a==='pjadopt'){const p=pjOf();let n=0;bgStu().forEach(s=>{const sm=pjSum(s.id);if(sm&&sm.full&&sm.s<=CM.proj.max){gOf(s.id,1).proj=Math.round(sm.s*2)/2;n++}});bgSave();toast(n?`كُتبت درجة المشروع: ${stuN(n)}`:'لا مجاميع مكتملة بعد');return}
  if(a==='qzst'){const q=qz();q.st=q.st||{};const sid=t.dataset.sid,v=t.dataset.v,g=gOf(sid,1);
    if(q.st[sid]===v){delete q.st[sid];if(v==='ux'&&g.quiz===0)delete g.quiz}
    else{if(num(g.quiz)&&!(q.st[sid]==='ux'&&g.quiz===0)){toast(gzF('لهذا الطالب درجة مرصودة. امسحها أولًا إن كان غائبًا.','لهذه الطالبة درجة مرصودة. امسحيها أولًا إن كانت غائبة.'));return}q.st[sid]=v;if(v==='ux')g.quiz=0;else delete g.quiz}
    bgSave();fdRender();return}
  if(a==='ts'){tsDlg(t.dataset.sid,t.dataset.g);return}
  if(a==='tssave'){saveTs();return}
  if(a==='tsclear'){const b=$('.rs-dlg');if(!b)return;const h=d.hifz[b.dataset.sid];if(h){delete h[b.dataset.g];if(!Object.keys(h).length)delete d.hifz[b.dataset.sid]}bgSave();bgDlgClose();fdRender();return}
  if(a==='tsdel'){if(!tkSure(t,'اضغط ثانيةً للحذف'))return;const b=$('.rs-dlg');const o=r.tsm.find(x=>x.id===t.dataset.id);r.tsm=r.tsm.filter(x=>x.id!==t.dataset.id);if(o){const last=tsOf(o.sid,o.seg)[0],h=d.hifz[o.sid]=d.hifz[o.sid]||{};if(last)h[o.seg]=last.st;else delete h[o.seg];if(!Object.keys(h).length)delete d.hifz[o.sid]}bgSave();const bs=b&&b.dataset.sid,bg=b&&b.dataset.g;fdRender();if(bs)tsDlg(bs,bg);return}
  if(a==='segadd'){const tt=(($('#rsSegT')||{}).value||'').trim().slice(0,60);if(!tt){toast('اكتب العنوان');return}const k=key();r.segs[k]=r.segs[k]||[];if(r.segs[k].length>=20){toast('أقصى ما يُضاف عشرون');return}r.segs[k].push({id:'c'+bgUid(),t:tt});bgSave();fdRender();return}
  if(a==='segdel'){if(!tkSure(t,'ثانيةً للحذف'))return;const k=key(),id=t.dataset.id;r.segs[k]=(r.segs[k]||[]).filter(x=>x.id!==id);r.tsm=r.tsm.filter(x=>x.seg!==id);Object.values(d.hifz).forEach(h=>delete h[id]);bgSave();fdRender();return}
  if(a==='print'){print(t.dataset.v);return}
  if(a==='xlsx'){xlsx();return}},true);
document.addEventListener('change',e=>{const el=e.target;if(!el.closest||!el.closest('#bagRoot'))return;const k=el.dataset&&el.dataset.rsin;if(!k)return;const d=bgD();if(!d)return;
  if(k==='g'){const sid=el.dataset.sid,ck=el.dataset.k,h=+el.dataset.h||0;const o=setG(sid,ck,h,el.value);if(o.err!=null){toast(`الدرجة بين 0 و${N(o.err)}`);const g=gOf(sid);const cur=h?(g['h'+h]||{})[ck]:g[ck];el.value=num(cur)?cur:'';return}el.value=o.val==null?'':o.val;if(ck==='quiz'&&sub==='shawahid'){el.closest('.rs-sr').querySelectorAll('[data-rs="qzst"]').forEach(x=>x.setAttribute('aria-pressed','false'));return}refreshRow(sid);return}
  if(k==='halves'){const c=cfg();c.halves=el.checked;if(!c.halves)half=0;else bgStu().forEach(s=>{const g=gOf(s.id);W.forEach(w=>{const a=(g.h1||{})[w],b=(g.h2||{})[w];if(num(a)&&num(b)){g[w]=Math.round((a+b)*10)/10;g.hd=g.hd||{};g.hd[w]=1}})});bgSave();fdRender();return}
  if(k==='h1'){const c=cfg(),ck=el.dataset.k,mx=CM[ck].max;let v=Number(el.value);if(isNaN(v)||v<0||v>mx){toast(`بين 0 و${N(mx)}`);el.value=hmax(ck,1,c);return}c.h1=c.h1||{};c.h1[ck]=Math.round(v*2)/2;bgSave();fdRender();return}
  if(k==='mid'){const c=cfg();if(/^\d{4}-\d\d-\d\d$/.test(el.value))c.mid=el.value;else delete c.mid;bgSave();fdRender();return}
  if(k==='pjt'){pjOf().t=el.value.trim().slice(0,90);bgSave();return}
  if(k==='pjc'){const p=pjOf();let v=Number(el.value);if(isNaN(v)||v<0||v>8){el.value=p.c[+el.dataset.i];return}p.c[+el.dataset.i]=Math.round(v*2)/2;bgSave();fdRender();return}
  if(k==='pjv'){const p=pjOf(),i=+el.dataset.i,sid=el.dataset.sid;const m=p.m[sid]=p.m[sid]||{};m.v=Array.isArray(m.v)?m.v:PJ.map(()=>null);const raw=String(el.value).trim();if(raw==='')m.v[i]=null;else{let v=Number(raw);if(isNaN(v)||v<0||v>p.c[i]){toast(`الدرجة بين 0 و${N(p.c[i])}`);el.value=num(m.v[i])?m.v[i]:'';return}m.v[i]=Math.round(v*2)/2;el.value=m.v[i]}
    if(!m.v.some(num)&&!m.cr)delete p.m[sid];bgSave();const td=el.closest('tr').querySelector('[data-rs-o="pj"]');const sm=pjSum(sid);if(td)td.innerHTML=sm?`<b class="b-num">${N(sm.s)}</b>`:'—';return}
  if(k==='pjcr'){const p=pjOf(),sid=el.dataset.sid;const m=p.m[sid]=p.m[sid]||{};m.cr=el.value.trim().slice(0,120);if(!m.cr)delete m.cr;if(!(m.v||[]).some(num)&&!m.cr)delete p.m[sid];bgSave();return}
  if(k==='qzd'){const q=qz();if(el.value)q.date=el.value;else delete q.date;bgSave();return}},true);
/* Enter في خانة الدرجة ينقل إلى الطالب التالي في العمود نفسه */
document.addEventListener('keydown',e=>{if(e.key!=='Enter')return;const el=e.target;if(!el.dataset||!/^(g|pjv)$/.test(el.dataset.rsin||''))return;const tr=el.closest('tr');if(!tr)return;e.preventDefault();const q=el.dataset.rsin==='g'?`[data-rsin="g"][data-k="${el.dataset.k}"]`:`[data-rsin="pjv"][data-i="${el.dataset.i}"]`;let n=e.shiftKey?tr.previousElementSibling:tr.nextElementSibling;const nx=n&&n.querySelector(q);if(nx){nx.focus();try{nx.select()}catch(x){}}else el.blur()});
return {view,calc,setSub(s){if(SUBS.some(x=>x[0]===s)){sub=s;store.set('rs:sub',s)}},get sub(){return sub},tsDlg,segs,R,ST3};
})();
/* التوجيه: #bag/rasd و #bag/rasd/<قسم>. و«رصد الدرجات» و«الحفظ» في «الطلاب» ينتقلان إلى الرصد */
{const F0=fdBagHTML;fdBagHTML=function(){if(/^rasd(\/|$)/.test(bgView)){RS.setSub(bgView.slice(5)||RS.sub);bgView='rasd'}return F0.apply(this,arguments)}}
bgTGrades=function(){return `<div class="b-card"><h3>رصد الدرجات</h3><p class="b-note">صار للرصد قسمه: الكشف، والشواهد، والتسميع، ونتيجة العام. ودرجاتك السابقة فيه كما هي.</p><a class="b-btn b-primary" href="#bag/rasd/kashf">${bgSvg('list')} افتح الرصد</a></div>`};
bgTHifz=function(){return `<div class="b-card"><h3>متابعة الحفظ</h3><p class="b-note">متابعة الحفظ صارت في «التسميع» من الرصد، ومعها الأحاديث المقررة وسجل مؤرّخ لكل طالب. وما رصدته سابقًا فيه كما هو.</p><a class="b-btn b-primary" href="#bag/rasd/tasmee">${bgSvg('book')} افتح التسميع</a></div>`};

/* «مثبّت الحفظ»: لوحة التسميع للمقاطع وللأحاديث المقررة معًا، وما يُرصد فيها يدخل سجل التسميع بتاريخ اليوم */
{const HC0=hzCurrent;hzCurrent=function(){const c=HC0.apply(this,arguments);try{if(c&&c.kind==='h'&&!c.segId){const g=TK.hz.g,L=NB_HAD[g]||[];if(L.length)c.segId='h'+g+'.'+Math.max(0,Math.min(+TK.hz.id||0,L.length-1))}}catch(e){}return c}}
hzRecord=function(cur){const g=TK.hz.g;if(!cur||!cur.segId)return '';bgLoad();const C=BG.classes.filter(c=>+c.grade===g);const isH=cur.kind==='h';
  if(!C.length)return `<section class="tk-card hz-rec"><h3>${tkI('user')}التسميع</h3><p class="tk-tip">أضف صفك في <a href="#bag/export">حقيبة الصف</a> لتسجّل هنا حال كل طالب في هذا ${isH?'الحديث':'المقطع'}، فتظهر في «التسميع» من الرصد.</p></section>`;
  if(!C.some(c=>c.id===TK.hz.cls))TK.hz.cls=C[0].id;const d=tkBagD(TK.hz.cls);const S=tkStudents('b:'+TK.hz.cls);const seg=cur.segId;
  const cnt={m:0,r:0,x:0};S.forEach(s=>{const v=((d.hifz[s.id]||{})[seg])||'';if(cnt[v]!=null)cnt[v]++});
  return `<section class="tk-card hz-rec"><div class="tk-card-h"><h3>${tkI('user')}التسميع: ${esc(cur.title)}</h3>${C.length>1?tkSel('hzcls',C.map(c=>[c.id,c.name]),TK.hz.cls,'aria-label="الصف"'):''}</div>
   <p class="tk-tip">${gzF('اضغط اسم الطالب لتنتقل حاله','اضغطي اسم الطالبة لتنتقل حالها')}: ${RS.ST3.m} ← ${RS.ST3.r} ← ${RS.ST3.x}. يُحفظ بتاريخ اليوم في <a href="#bag/rasd/tasmee">سجل التسميع</a> من الرصد، وهناك تضيف المعيار وموضع الخطأ.</p>
   ${S.length?`<div class="hz-sum"><span class="hz-sm">${RS.ST3.m} ${bgN(cnt.m)}</span><span class="hz-sr">${RS.ST3.r} ${bgN(cnt.r)}</span><span class="hz-sx">${RS.ST3.x} ${bgN(cnt.x)}</span><button class="tk-btn sm" data-tk="pick">${tkI('shuffle')}من يسمّع الآن؟</button></div>
   <div class="hz-stu" id="hzStu">${S.map(s=>{const v=((d.hifz[s.id]||{})[seg])||'';return `<button class="hz-sb ${HZ_ST[v][0]}" data-tk="st" data-sid="${s.id}"><b>${esc(s.name)}</b><small>${v?RS.ST3[v]:HZ_ST[v][1]}</small></button>`}).join('')}</div>`:`<p class="tk-tip">لا أسماء في هذا الصف بعد. <a href="#bag/students">أضف طلابك</a>.</p>`}</section>`};
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('.hz-rec [data-tk="st"]');if(!t)return;
  try{const cur=hzCurrent();if(!cur||!cur.segId)return;const d=tkBagD(TK.hz.cls);if(!d)return;const sid=t.dataset.sid,v=(d.hifz[sid]||{})[cur.segId]||'';const r=d.rs=(d.rs&&typeof d.rs==='object')?d.rs:{};if(!Array.isArray(r.tsm))r.tsm=[];
    const day=tkToday(),i=r.tsm.findIndex(o=>o.sid===sid&&o.seg===cur.segId&&o.date===day&&o.src==='hz');
    if(!v){if(i>=0)r.tsm.splice(i,1)}else if(i>=0){r.tsm[i].st=v;r.tsm[i].at=Date.now()}else r.tsm.push({id:bgUid(),at:Date.now(),sid,seg:cur.segId,k:cur.kind,t:cur.title||'',date:day,st:v,lv:{},tags:[],note:'',how:'cls',src:'hz'});bgSave();
    if(gzF('','f')){const sm=t.querySelector('small');if(sm&&v)sm.textContent=RS.ST3[v];const S=tkStudents('b:'+TK.hz.cls),cn={m:0,r:0,x:0};S.forEach(s=>{const x=((d.hifz[s.id]||{})[cur.segId])||'';if(cn[x]!=null)cn[x]++});document.querySelectorAll('.hz-rec .hz-sum span').forEach((sp,i)=>{const k=['m','r','x'][i];if(k)sp.textContent=RS.ST3[k]+' '+bgN(cn[k])})}}catch(x){}});
