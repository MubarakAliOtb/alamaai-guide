/* ================= هوية «سبورة ودفتر وقلم»: أدوات مشتركة (m2/mk.js) =================
   mkI(name,size): أيقونة مرسومة بالقلم من m2/mk/sprite.svg (تعبئة بلون القلم، لا تنزل عن 24px).
   MK_TI: أيقونة كل أداة في «أدواتي» والرئيسية. mkPen(name): أثر قلم بخط واحد (سهم، بريق، إشعاع، صح) يُخطّ حين يظهر.
   MK.watch(root): يضيف .in إلى .mk-draw و.mk-rise حين تدخل الشاشة، فيُخطّ أثر القلم وتستقر الصور؛ وبلا حركة لمن أوقفها. */
const MK_SPR='m2/mk/sprite.svg';
const mkI=(n,s)=>`<svg class="mk-i"${s?` style="--s:${s}px"`:''} aria-hidden="true" focusable="false"><use href="${MK_SPR}#${n}"/></svg>`;
const MK_TI={setup:'settings',today:'date',planner:'notebook',plan:'idea-to-plan',book:'book-marked',subs:'letter',quiz:'exit-ticket',final:'manuscript',custom:'checklist',spec:'summary',
  choice:'classify',lmap:'mind-map',think:'think',forms:'layout',rubric:'stairs',xw:'puzzle',qima:'seedling',rawi:'isnad',radio:'megaphone',prompt:'handwriting',kid:'solo',ask:'ask',check:'approved',
  run:'whistle',decks:'board',kit:'stopwatch',stations:'footsteps',seat:'desk-student',qabas:'lantern',probe:'question-answer',build:'blocks',cases:'scale',timeline:'road',hifzd:'memorize',tajw:'tajweed',
  live:'results',review:'read-page',jar:'treasure',proj:'binoculars',rasd:'done',log:'notepad',proof:'folder',folio:'award-shield',sfolio:'gem',wcard:'camera',tana:'bars',plans:'target',fbk:'comment',hifz:'mushaf',
  slog:'write',report:'document',parent:'send',backup:'download',cup:'trophy',manarat:'journey-map',student:'backpack',diwan:'discussion',feud:'podium',hive:'blocks',summit:'summit',pairs:'cards',arena:'flag',grid:'classify',
  duel:'pair',spot:'magnifier',meteor:'excellence',boat:'paper-boat',fort:'award-shield',tug:'teamwork',fgroup:'group',fbrain:'brain',friddle:'puzzle',
  bag:'backpack',nb:'bookshelf',vs:'eye',lxd:'journey-map',lessons:'book-open',tools:'backpack',guide:'bookmark',do:'idea'};
const mkToolI=(id,s)=>mkI(MK_TI[id]||'idea',s);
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
/* الصفحة تُعاد كتابتها عند كل تنقل: يُراقب ما أُضيف مرة في الإطار */
let sched=false;const kick=()=>{if(sched)return;sched=true;requestAnimationFrame(()=>{sched=false;watch(document)})};
try{new MutationObserver(kick).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}
document.addEventListener('DOMContentLoaded',kick);kick();
return {watch,still};
})();
window.ALM_MK={icon:mkI,toolIcon:mkToolI,pen:mkPen};
