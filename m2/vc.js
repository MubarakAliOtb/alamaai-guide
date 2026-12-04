/* ================= «وضع الحصة» وملصقات التشجيع (المرحلة الأولى من الواجهة الجديدة) =================
   شاشة كاملة للصف: لمسة على الطالب ثم لمسة على سبب التشجيع، مع تراجع. لكل سبب من الأسباب السبعة ملصق،
   وعلى بطاقة الطالب آخر ملصقات اليوم. اختيار عدة طلاب، واختيار عادل لمن لم يُختر بعد، وإظهار النقاط أو إخفاؤها.
   التشجيع يُسجَّل كما تسجله الحقيبة نفسها (النقاط والسجل ورحلة الصف عبر bqAward)، فلا بيانات جديدة.
   وفي ملف الطالب ألبوم ملصقاته. زر «ابدأ وضع الحصة» في رأس الحقيبة متى كان في الصف طلاب. */
const VC=(()=>{
const STK={
 'مشاركة فاعلة':{c:'#6D28D9',sh:'M32 4a28 28 0 1 1 0 56a28 28 0 0 1 0-56Z',g:'M24 40V28a3 3 0 0 1 6 0v8M30 34V22a3 3 0 0 1 6 0v12M36 34v-9a3 3 0 0 1 6 0v13c0 6-4 10-10 10s-8-3-8-8'},
 'سؤال عميق':{c:'#1E1B4B',sh:'M32 3l25 14.5v29L32 61 7 46.5v-29Z',g:'M26 27a6 6 0 1 1 9 5.2c-1.8 1-3 2.4-3 4.8M32 43v1'},
 'تعاون مع زميله':{c:'#047857',sh:'M10 8h44a6 6 0 0 1 6 6v36a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6V14a6 6 0 0 1 6-6Z',g:'M24 28a4.5 4.5 0 1 0 0-9a4.5 4.5 0 0 0 0 9ZM40 28a4.5 4.5 0 1 0 0-9a4.5 4.5 0 0 0 0 9ZM15 44a9 9 0 0 1 18 0M31 44a9 9 0 0 1 18 0'},
 'مثابرة على مهمة صعبة':{c:'#4C1D95',sh:'M32 4L60 56H4Z',g:'M19 48l8-12 5 6 4-5 8 11M27 36l3-6'},
 'استراتيجية حل ذكية':{c:'#6D28D9',sh:'M32 3l8 9 12-1 1 12 9 8-9 8-1 12-12-1-8 9-8-9-12 1-1-12-9-8 9-8 1-12 12 1Z',g:'M32 20a8 8 0 0 1 4.6 14.5V38h-9.2v-3.5A8 8 0 0 1 32 20ZM28.5 42h7M30 45.5h4'},
 'إتقان التلاوة':{c:'#047857',sh:'M12 6h40a4 4 0 0 1 4 4v50L32 50 8 60V10a4 4 0 0 1 4-4Z',g:'M21 20c4-2 7.5-2 11 0v18c-3.5-2-7-2-11 0ZM43 20c-4-2-7.5-2-11 0v18c3.5-2 7-2 11 0Z'},
 'مبادرة نافعة':{c:'#1E1B4B',sh:'M32 3C46 3 58 9 58 9V31C58 46 47 56 32 61C17 56 6 46 6 31V9C6 9 18 3 32 3Z',g:'M32 46V30M32 32c0-6-4-9-10-9c0 6 4 9 10 9ZM32 28c0-5 3.5-8 9-8c0 5-3.5 8-9 8Z'}};
function stk(r,off){const s=STK[r];if(!s)return '';
  return `<svg class="vc-stk${off?' off':''}" viewBox="-4 -4 72 72" aria-hidden="true">${off?`<path d="${s.sh}" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 5" stroke-linejoin="round"/>`:`<path d="${s.sh}" fill="#fff" stroke="#fff" stroke-width="8" stroke-linejoin="round"/><path d="${s.sh}" fill="${s.c}" stroke="${s.c}" stroke-width="2" stroke-linejoin="round"/>`}<path d="${s.g}" fill="none" stroke="${off?'currentColor':'#fff'}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`}
const IC={eye:'M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',eyeoff:'M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4M6.6 6.6A17 17 0 0 0 2 12s3.6 7 10 7a9.7 9.7 0 0 0 5.4-1.6M9.9 9.9a3 3 0 0 0 4.2 4.2',x:'M6 6l12 12M18 6L6 18'};
const ic=k=>`<svg class="b-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${IC[k]}"/></svg>`;
let multi=false,chosen=[],fair=null,undo=null,showPts=!!store.get('vcPts',false),seen={};
const today=()=>new Date().toISOString().slice(0,10);
const todayOf=sid=>{const d=bgD();return d?d.log.filter(l=>l.sid===sid&&l.d>0&&(l.date||'').slice(0,10)===today()&&STK[l.r]):[]};
const $o=()=>document.getElementById('vcOv');
function open(){const c=bgCls(),S=bgStu();if(!c||!S.length){toast('أضف صفك وطلابك أولًا');return}multi=false;chosen=[];fair=null;seen={};
  let o=$o();if(!o){o=document.createElement('div');o.id='vcOv';o.className='vc';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','وضع الحصة');document.body.appendChild(o)}
  document.body.classList.add('vc-on');document.body.style.overflow='hidden';draw();requestAnimationFrame(()=>o.classList.add('on'));const f=o.querySelector('.vct');f&&f.focus()}
function close(){const o=$o();if(!o)return;document.body.classList.remove('vc-on');document.body.style.overflow='';o.classList.remove('on');
  setTimeout(()=>{o.remove();try{fdRender()}catch(e){}},matchMedia('(prefers-reduced-motion: reduce)').matches?0:200)}
function draw(hit){const o=$o();if(!o)return;const c=bgCls(),S=bgStu(),J=typeof bqJr==='function'?bqJr():null,ch=bgCharter();
  const prog=J?`<span class="vc-p"><i class="vc-bar"><b style="width:${J.done?100:Math.round(J.into/J.per*100)}%"></b></i><span>${J.done?'عدنا بالدانة':'محطة «'+BQ_ST[J.st][0]+'»'}</span></span>`:'';
  const it=ch.items[ch.idx];
  o.innerHTML=`<header class="vc-h"><div class="vc-t"><b>${esc(c.name)}</b>${prog}</div>
    <button type="button" class="vc-ib" data-vc="pts" aria-pressed="${showPts}" title="${showPts?'أخفِ النقاط':'أظهر النقاط'}" aria-label="${showPts?'أخفِ النقاط':'أظهر النقاط'}">${ic(showPts?'eye':'eyeoff')}</button>
    <button type="button" class="vc-x" data-vc="x">إنهاء</button></header>
   ${it?`<p class="vc-ch">${bgSvg(it.icon||'respect')}<span>${esc(it.text)}</span></p>`:''}
   <div class="vc-grid${S.length<=6?' few':''}" style="--n:${S.length}">${S.map(s=>{const t=todayOf(s.id),on=chosen.includes(s.id);
     return `<button type="button" class="vct${on?' sel':''}${fair===s.id?' fair':''}${hit&&hit.includes(s.id)?' hit':''}" data-vc="tap" data-id="${s.id}" aria-pressed="${multi?on:'false'}">${fair===s.id?'<i class="vc-bm" aria-hidden="true"></i>':''}
      <span class="vc-av" aria-hidden="true">${esc(bgInit(s.name))}</span><b>${esc(bgFirst(s))}</b>
      <span class="vct-k">${t.slice(-4).map((l,i,a)=>`<i${hit&&hit.includes(s.id)&&i===a.length-1?' class="stamp"':''}>${stk(l.r)}</i>`).join('')}${showPts?`<em>${bgN(s.points||0)}</em>`:''}</span></button>`}).join('')}</div>
   <footer class="vc-f">${multi?`<button type="button" class="b-btn b-primary" data-vc="give"${chosen.length?'':' disabled'}>امنح المحددين (${bgN(chosen.length)})</button><button type="button" class="b-btn" data-vc="multi">إلغاء التحديد</button>`
     :`<button type="button" class="b-btn" data-vc="multi">عدة طلاب</button><button type="button" class="b-btn" data-vc="fair">اختيار عادل</button>`}</footer>
   <div class="vc-toast" role="status" aria-live="polite"></div>`}
function give(ids){const o=$o();if(!o)return;const names=ids.map(id=>bgFirst(bgById(id))).join('، ');
  const sh=document.createElement('div');sh.className='vc-sh';sh.innerHTML=`<div class="vc-shp" role="dialog" aria-label="سبب التشجيع"><div class="vc-shh"><b>تشجيع ${esc(names)}</b><button type="button" class="vc-ib" data-vc="shx" aria-label="أغلق">${ic('x')}</button></div>
   <div class="vc-gv">${BG_REASONS.map((r,i)=>`<button type="button" class="vc-gvb" data-vc="award" data-i="${i}" data-ids="${ids.join(',')}">${stk(r.t)}<b>${esc(r.t)}</b><span>+${bgN(r.d)}</span></button>`).join('')}</div>
   <p class="vc-n">امدح الجهد والاستراتيجية، لا الذكاء. والنقاط تشجيع فقط: لا خصم، ولا صلة لها بالدرجات.</p></div>`;
  o.appendChild(sh);requestAnimationFrame(()=>sh.classList.add('on'));const b=sh.querySelector('.vc-gvb');b&&b.focus()}
function shClose(){const s=document.querySelector('#vcOv .vc-sh');if(s)s.remove()}
function award(ids,i){const r=BG_REASONS[i],d=bgD();if(!r||!d)return;const made=[];
  ids.forEach(id=>{const s=bgById(id);if(!s)return;s.points=(s.points||0)+r.d;const e={sid:s.id,d:r.d,r:r.t,date:new Date().toISOString()};d.log.push(e);made.push([s,e])});
  if(d.log.length>3000)d.log=d.log.slice(-3000);bgSave();if(made.length)try{bqAward(made[made.length-1][0],r)}catch(e){}
  undo=made;shClose();multi=false;chosen=[];draw(ids);
  const t=document.querySelector('#vcOv .vc-toast');if(t){t.innerHTML=`${stk(r.t)}<span>+${bgN(r.d)} لـ ${esc(made.map(m=>bgFirst(m[0])).join('، '))}، ${esc(r.t)}</span><button type="button" data-vc="undo">تراجع</button>`;t.classList.add('show');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('show'),6000)}}
function revert(){if(!undo)return;const d=bgD();undo.forEach(([s,e])=>{s.points=Math.max(0,(s.points||0)-e.d);const k=d.log.lastIndexOf(e);if(k>=0)d.log.splice(k,1)});undo=null;bgSave();draw();
  const t=document.querySelector('#vcOv .vc-toast');if(t){t.innerHTML='<span>تراجعت عن التشجيع</span>';clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('show'),2500)}}
function pickFair(){const S=bgStu();const pool=S.filter(s=>!seen[s.id]);const L=pool.length?pool:S;if(!pool.length)seen={};const s=L[Math.floor(Math.random()*L.length)];seen[s.id]=1;fair=s.id;draw()}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('#vcOv [data-vc],#bagRoot [data-vc="open"],[data-vc="open"]');if(!t)return;const a=t.dataset.vc;
  if(a==='open'){e.preventDefault();open();return}
  if(a==='x')return close();
  if(a==='tap'){const id=t.dataset.id;if(multi){const k=chosen.indexOf(id);if(k>=0)chosen.splice(k,1);else chosen.push(id);draw()}else give([id]);return}
  if(a==='multi'){multi=!multi;chosen=[];draw();return}
  if(a==='give'){if(chosen.length)give(chosen.slice());return}
  if(a==='fair')return pickFair();
  if(a==='pts'){showPts=!showPts;store.set('vcPts',showPts);draw();return}
  if(a==='award')return award(t.dataset.ids.split(','),+t.dataset.i);
  if(a==='shx')return shClose();
  if(a==='undo')return revert()});
document.addEventListener('keydown',e=>{if(e.key!=='Escape'||!$o())return;if(document.querySelector('#vcOv .vc-sh'))shClose();else close()});
/* زر الدخول في رأس الحقيبة، وألبوم الملصقات في ملف الطالب */
function inject(){const R=document.getElementById('bagRoot');if(!R)return;const c=bgCls();
  const hd=R.querySelector('header');if(hd&&c&&bgStu().length&&!hd.querySelector('.vc-go')){const b=document.createElement('button');b.type='button';b.className='b-btn b-primary vc-go';b.dataset.vc='open';b.innerHTML=bgSvg('star')+' ابدأ وضع الحصة';const row=hd.querySelector('.b-tabs');hd.insertBefore(b,row||null)}}
function album(sid){const d=bgD();if(!d)return '';const L=d.log.filter(l=>l.sid===sid&&l.d>0);
  return `<div class="vc-alb"><span class="b-eyebrow">ألبوم الملصقات</span><ul>${BG_REASONS.map(r=>{const n=L.filter(l=>l.r===r.t).length;return `<li>${stk(r.t,!n)}<b>${esc(r.t)}</b><span>${n?bgN(n):'لم يُنل بعد'}</span></li>`}).join('')}</ul></div>`}
return {open,inject,album,stk};
})();
{const A0=fdBagAfter;fdBagAfter=function(){const r=A0.apply(this,arguments);try{VC.inject()}catch(e){}return r}}
{const D0=bgDlgStu;bgDlgStu=function(id){const r=D0.apply(this,arguments);try{const dl=document.querySelector('#bgDlg .b-quick');const box=dl&&dl.parentElement;if(box&&!document.querySelector('#bgDlg .vc-alb'))box.insertAdjacentHTML('afterend',VC.album(id))}catch(e){}return r}}
