/* ================= هوية «سبورة ودفتر وقلم»: أدوات مشتركة (m2/mk.js) =================
   mkI(name,size): أيقونة مرسومة بالقلم من m2/mk/sprite.svg (تعبئة بلون القلم، لا تنزل عن 24px).
   MK_TI: أيقونة كل أداة في «أدواتي» والرئيسية. mkPen(name): أثر قلم بخط واحد (سهم، بريق، إشعاع، صح) يُخطّ حين يظهر.
   MK.watch(root): يضيف .in إلى .mk-draw و.mk-rise حين تدخل الشاشة، فيُخطّ أثر القلم وتستقر الصور؛ وبلا حركة لمن أوقفها. */
const MK_SPR=(typeof M2_BASE==='string'?M2_BASE:'')+'m2/mk/sprite.svg';
const mkI=(n,s)=>`<svg class="mk-i"${s?` style="--s:${s}px"`:''} aria-hidden="true" focusable="false"><use href="${MK_SPR}#${n}"/></svg>`;
const MK_TI={setup:'settings',today:'date',planner:'notebook',plan:'idea-to-plan',book:'book-marked',subs:'letter',quiz:'exit-ticket',final:'manuscript',custom:'checklist',spec:'summary',
  choice:'classify',lmap:'mind-map',think:'think',forms:'layout',rubric:'stairs',xw:'puzzle',qima:'seedling',rawi:'isnad',radio:'megaphone',prompt:'handwriting',kid:'solo',ask:'ask',check:'approved',
  run:'whistle',decks:'board',kit:'stopwatch',stations:'footsteps',seat:'desk-student',qabas:'lantern',probe:'question-answer',build:'blocks',cases:'scale',timeline:'road',hifzd:'memorize',tajw:'tajweed',
  live:'results',review:'read-page',jar:'treasure',proj:'binoculars',rasd:'done',log:'notepad',proof:'folder',folio:'award-shield',sfolio:'gem',wcard:'camera',tana:'bars',plans:'target',fbk:'comment',hifz:'mushaf',
  slog:'write',report:'document',parent:'send',backup:'download',cup:'trophy',manarat:'journey-map',student:'backpack',diwan:'discussion',feud:'podium',hive:'blocks',summit:'summit',pairs:'cards',arena:'flag',grid:'classify',
  duel:'pair',spot:'magnifier',meteor:'excellence',boat:'paper-boat',fort:'award-shield',tug:'teamwork',fgroup:'group',fbrain:'brain',friddle:'puzzle',
  bag:'backpack',nb:'bookshelf',vs:'eye',lxd:'journey-map',lessons:'book-open',tools:'backpack',guide:'bookmark',do:'idea'};
const mkToolI=(id,s)=>mkI(MK_TI[id]||'idea',s);
/* من رمز المحتوى الخطي في البيانات (#ai-<اسم>) إلى أيقونة القلم. رموز الواجهة الصغيرة (#i-سهم، بحث، إغلاق…) تبقى خطية. */
const MK_GL={anchor:'heart-faith',ask:'question-answer',board:'board',bolt:'warning',books:'bookshelf',box:'treasure',brain:'brain',bulb:'idea',cal5:'date',calendar:'calendar',camera:'camera',
  card:'approved',cards:'cards',chain:'idea-to-plan',chart:'bars',chat2:'chat',check2:'edit',chip:'qr',choice:'classify',clipboard:'folder',clock:'clock',compass:'journey-map',cup:'think',cycle:'footsteps',
  diwan:'discussion',doc:'document',dots:'puzzle',drop:'wudu',dual:'layout',eye:'eye',eyeoff:'focus',flame:'lantern',flask:'binoculars',flow:'stairs-flag',gauge:'magnifier',gear:'road',gem:'gem',
  globe:'dialogue',grid:'layout',guide:'bookmark',hand:'cooperate',heart2:'charity',hex:'blocks',home2:'home',jar:'treasure',key:'key',ladder:'summit',layers:'blocks',layout:'mind-map',leaf:'paper',
  lens:'read-page',lock:'lock',loop:'memorize',map6:'journey-map',merge:'shared-idea',mic:'recitation',mindmap:'mind-map',mushaf:'mushaf',network:'mind-map',note:'notebook',num:'bars',paths:'classify',
  peak:'summit',pen:'pencil',people:'group',percent:'done',proj:'teamwork',pulse:'exit-ticket',qbulb:'question',qmark:'ask',quote:'manuscript',reply:'comment',rocket:'send',role:'solo',
  route:'mountain-cave',scale:'scale',scale2:'scale',screen:'results',scroll:'isnad',seat:'desk-student',shield:'award-shield',sliders:'settings',spark:'celebrate',sprout:'seedling',star:'medal',
  stations:'footsteps',steps:'stairs',talk:'discussion',target:'target',tasks:'checklist',think:'think',toolbox:'backpack',tree:'classify',tri:'idea-tree',trophy:'trophy',type:'marker',wave:'tajweed',
  book:'book-open'};
const mkGlN=ic=>MK_GL[String(ic||'').replace(/^.*#/,'').replace(/^a?i-/,'')]||'';
/* آثار القلم بخط واحد (من جدول «آثار القلم للنسخ» في نظام التصميم): [اللوح، المسار، طوله التقريبي] */
const MK_PEN={arrow:['0 0 260 70','M252 38C190 30 120 44 14 34M42 14L12 34L40 56',330],curl:['0 0 270 120','M260 30C212 18 160 30 136 62C120 86 138 108 160 100C182 90 176 58 146 52C104 46 60 60 14 88M36 60L12 90L48 94',520],
  down:['0 0 130 190','M104 8C112 60 96 120 48 178M46 140L46 180L84 166',290],bend:['0 0 220 180','M210 12C214 88 150 146 18 148M44 126L14 148L46 168',420],
  spark:['0 0 84 100','M42 10C46 38 52 46 80 50C52 54 46 62 42 90C38 62 32 54 4 50C32 46 38 38 42 10Z',260],rays:['0 0 180 110','M18 74L44 92M46 24L66 62M96 8L94 50M146 26L122 64M168 78L138 94',200],
  tick:['0 0 96 84','M10 44C20 54 28 64 35 76C48 46 64 26 88 8',150],cross:['0 0 80 80','M68 10C48 30 30 50 10 70M12 12C32 28 52 50 70 70',180],
  brace:['0 0 520 66','M512 12C508 40 480 40 420 38C340 35 270 36 260 58C252 36 180 35 100 38C40 40 12 40 8 12',620]};
const mkPen=(n,w,cls)=>{const p=MK_PEN[n];if(!p)return '';return `<svg viewBox="${p[0]}" width="${w||60}" aria-hidden="true" focusable="false"${cls?` class="${cls}"`:''} style="overflow:visible"><path class="mk-pen" d="${p[1]}" style="--l:${p[2]}" vector-effect="non-scaling-stroke"/></svg>`};
const mkNote=(t,arrow,w)=>`<span class="mk-note">${esc(t)}${arrow?mkPen(arrow,w||62):''}</span>`;
/* يحيط الكلمة الأخيرة في العنوان بأثر القلم: خط تحتها (ul) أو دائرة (ring) */
const mkLast=(t,kind)=>{const s=String(t).trim(),i=s.lastIndexOf(' ');return i<0?`<span class="mk-${kind||'ul'}">${esc(s)}</span>`:esc(s.slice(0,i+1))+`<span class="mk-${kind||'ul'}">${esc(s.slice(i+1))}</span>`};
const MK=(()=>{
let io=null;const still=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
function watch(root){const R=root||document;const els=R.querySelectorAll?R.querySelectorAll('.mk-draw:not(.in),.mk-rise:not(.in)'):[];if(!els.length)return;
  if(still()||!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('in'));return}
  if(!io)io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.2,rootMargin:'0px 0px -6% 0px'});
  els.forEach(e=>io.observe(e))}
/* الأشرطة المقسّمة على الشاشة الضيقة (.seg.wrap و.tk-seg): يُقاس العرض الطبيعي لأزرارها؛ فإن وسعها سطر واحد أخذ كل زر
   عرض نصّه (mk-seg-1، فلا ينكسر النص الأطول داخل زرّه)، وإلا وُزّعت على صفوف متساوية (mk-seg-g: أربعة 2×2، خمسة 3+2،
   سبعة 4+3) بدل أن ينكسر آخرها وحده ويخرج عن استدارة الشريط. يُعاد الحساب حين يتغيّر عرض الشريط أو أزراره.
   وبلا هذا الحساب يبقى توزيع CSS (ثلاثة في السطر، وأربعة 2×2). */
const SEG_K=new WeakMap();
function segFit(root){let els;try{els=(root||document).querySelectorAll('.seg.wrap,.tk-seg')}catch(e){return}
  els.forEach(s=>{const cs=getComputedStyle(s);if(cs.display==='none'||!s.clientWidth)return;
    const kids=[...s.children].filter(c=>c.offsetWidth>0),n=kids.length,W=s.clientWidth,key=W+'|'+n+'|'+s.textContent.length;
    if(SEG_K.get(s)===key)return;SEG_K.set(s,key);
    s.classList.remove('mk-seg-g','mk-seg-1');s.style.removeProperty('--seg-c');
    if(cs.flexWrap!=='wrap'||n<2)return;
    const pad=(parseFloat(cs.paddingLeft)||0)+(parseFloat(cs.paddingRight)||0),gap=parseFloat(cs.columnGap)||2,avail=W-pad;
    /* العرض الطبيعي: الزر بلا تمدد ولا انكماش ولا انكسار */
    const w=kids.map(k=>{const st=k.style,f=st.flex,ws=st.whiteSpace;st.flex='none';st.whiteSpace='nowrap';const x=k.getBoundingClientRect().width;st.flex=f;st.whiteSpace=ws;return x});
    const sum=w.reduce((a,b)=>a+b,0)+gap*(n-1);
    if(sum<=avail+.5){s.classList.add('mk-seg-1');return}
    if(n<3)return;
    const mx=Math.max.apply(null,w),cmax=Math.max(1,Math.floor((avail+gap)/(mx+gap))),rows=Math.ceil(n/cmax),cols=Math.ceil(n/rows);
    s.style.setProperty('--seg-c',cols);s.classList.add('mk-seg-g')})}
/* تبديل الرمز الخطي داخل حاوية (رقاقة أيقونة) بأيقونة القلم: pick(معرّف الرمز، الحاوية) يعيد اسم الأيقونة أو فراغًا.
   الحاوية تُعلَّم data-mk فلا تُفحص مرتين، وتأخذ الصنف mk-chip فتسقط عنها الخلفية والإطار (إلا مع keep: الحاوية رابط بنصّه). */
function swap(root,sel,pick,size,keep){let els;try{els=(root||document).querySelectorAll(sel)}catch(e){return}
  els.forEach(box=>{if(box.dataset.mk)return;const u=box.querySelector('use'),id=u?(u.getAttribute('href')||u.getAttribute('xlink:href')||'').replace(/^.*#/,''):'';
    let n='';try{n=pick(id,box)||''}catch(e){}box.dataset.mk=n?'1':'0';if(!n)return;
    const t=document.createElement('template');t.innerHTML=mkI(n,size);const old=box.querySelector('svg');
    if(old)old.replaceWith(t.content.firstChild);else box.prepend(t.content.firstChild);if(!keep)box.classList.add('mk-chip')})}
/* خط اليد للسطر الصغير فوق العنوان: للنص القصير بلا أرقام ولا حروف لاتينية، ولا يُكتب به اسم الله ولا نص شرعي */
const HAND_NO=/[0-9\u0660-\u0669\u06F0-\u06F9A-Za-z]|\u0627\u0644\u0644\u0647|\u0644\u0644\u0647|\uFDFA|\uFD3E|\uFD3F|\u0642\u0627\u0644 /;
function hand(root,sel,max){let els;try{els=(root||document).querySelectorAll(sel)}catch(e){return}
  els.forEach(el=>{if(el.dataset.mkh)return;const t=(el.textContent||'').trim();const ok=t.length>1&&t.length<=(max||44)&&!HAND_NO.test(t);el.dataset.mkh=ok?'1':'0';if(ok)el.classList.add('mk-hand','mk-eb')})}
/* طبقات الصفحات تسجّل ما تريده بعد كل إعادة كتابة: MK.use(fn) */
const uses=[];function use(fn){uses.push(fn);kick()}
/* الصفحة تُعاد كتابتها عند كل تنقل: يُراقب ما أُضيف مرة في الإطار */
let sched=false;const kick=()=>{if(sched)return;sched=true;requestAnimationFrame(()=>{sched=false;uses.forEach(f=>{try{f(document)}catch(e){if(window.console)console.error(e)}});watch(document);segFit(document)})};
window.addEventListener('resize',kick);
try{new MutationObserver(kick).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}
document.addEventListener('DOMContentLoaded',kick);kick();
return {watch,still,segFit,swap,hand,use};
})();
window.ALM_MK={icon:mkI,toolIcon:mkToolI,pen:mkPen,glyph:mkGlN};
