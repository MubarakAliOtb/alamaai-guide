/* ================= «سباق الإجابات»: لعبة على نظام Family Feud (#tk/feud) =================
   فريقان، وجولات تعداد من المنهج: لكل جولة سؤال «اذكر من…» وبنوده من كتاب الطالب مخفية على اللوحة.
   يقول الفريق بندًا، فيكشفه المعلم إن كان في القائمة، أو يضغط «خطأ». ثلاثة أخطاء تعطي الفريق الآخر فرصة سرقة واحدة.
   نقاط الجولة لمن فاز بها، والجولة الأخيرة مضاعفة. والمعلم يضيف جولاته لأي صف في «جولاتي».
   البيانات في dms:ff (الجولات الخاصة، والإعداد، واللعبة الجارية). */
const FF=(()=>{
const S=()=>{const d=store.get('ff',null)||{};if(!Array.isArray(d.mine))d.mine=[];if(!d.cfg||typeof d.cfg!=='object')d.cfg={};return d};
const save=d=>store.set('ff',d);
const uid=()=>Math.random().toString(36).slice(2,8);
const TC=['rgb(37,99,235)','rgb(234,88,12)'];
let tab=store.get('ffTab','play'),edit=null;
function ptsFor(n){const w=Array.from({length:n},(_,i)=>n-i),s=w.reduce((a,b)=>a+b,0),p=w.map(x=>Math.round(100*x/s));p[0]+=100-p.reduce((a,b)=>a+b,0);return p}
function grades(){return [6,7,8,9].filter(g=>FD_PLANS[g])}
function cfg(d){const c=d.cfg;if(!grades().includes(+c.g)){let g=8;try{g=dkS().g||fdGr()}catch(e){}c.g=grades().includes(+g)?+g:8}if(![3,5,7].includes(+c.n))c.n=5;if(!['now','all'].includes(c.sc))c.sc='now';if(!Array.isArray(c.tn))c.tn=['',''];return c}
const tn=(d,i)=>String((cfg(d).tn||[])[i]||'').trim()||(i?'الفريق البرتقالي':'الفريق الأزرق');
/* أسبوع الدرس في خطة الصف، ليُقصر النطاق على ما دُرس */
function weekOf(g,l){const P=FD_PLANS[g]||[];for(let w=0;w<P.length;w++)if(P[w].some(x=>String(x[2]||'').split('·')[0].trim()===l))return w;return -1}
function pool(d){const c=cfg(d),g=c.g,cur=(()=>{try{return tkWeek()}catch(e){return 99}})();
  const B=(FF_DATA[g]||[]).filter(r=>c.sc==='all'||weekOf(g,r.l)<0||weekOf(g,r.l)<=cur).map((r,i)=>({id:'b'+g+'.'+i,...r}));
  const M=d.mine.filter(r=>+r.g===g).map(r=>({...r,mine:1}));return B.concat(M)}
/* ---------- اللعب ---------- */
function newRun(d){const c=cfg(d),P=tkShuffle(pool(d));if(P.length<1)return null;const n=Math.min(c.n,P.length);
  return {rounds:P.slice(0,n).map(r=>({q:r.q,l:r.l||'',p:r.p||'',a:r.a.map(x=>[x[0],+x[1]||0]),open:[]})),k:0,sc:[0,0],team:0,x:0,steal:false,done:false,won:-1,over:false,tn:[tn(d,0),tn(d,1)]}}
const mult=R=>R.rounds.length>=5&&R.k===R.rounds.length-1?2:1;
const pot=(R,r)=>r.open.reduce((s,i)=>s+(r.a[i][1]||0),0)*mult(R);
function stage(R){if(R.over){const w=R.sc[0]===R.sc[1]?-1:R.sc[0]>R.sc[1]?0:1;
    return `<div class="ff-over"><p class="ff-k">انتهت الجولات</p><h2>${w<0?'تعادل!':`فاز ${esc(R.tn[w])}`}</h2><div class="ff-fs">${[0,1].map(i=>`<div style="--tc:${TC[i]}"><b>${bgN(R.sc[i])}</b><span>${esc(R.tn[i])}</span></div>`).join('')}</div><div class="ff-acts"><button type="button" class="ff-b pri" data-tk="ff-again">${tkI('reset')}العب مرة أخرى</button><button type="button" class="ff-b" data-tk="ff-quit">الإعداد</button></div></div>`}
  const r=R.rounds[R.k],m=mult(R),all=r.open.length===r.a.length,P=pot(R,r);
  const head=`<div class="ff-top">${[0,1].map(i=>`<button type="button" class="ff-team${R.team===i&&!R.done?' on':''}" style="--tc:${TC[i]}" data-tk="ff-team" data-v="${i}"${R.done?' disabled':''} aria-pressed="${R.team===i}"><span>${esc(R.tn[i])}${R.team===i&&!R.done?'<em>يجيب الآن</em>':''}</span><b>${bgN(R.sc[i])}</b></button>`).join('')}
    <div class="ff-mid"><span>الجولة ${bgN(R.k+1)} من ${bgN(R.rounds.length)}${m>1?' · <strong>نقاط مضاعفة</strong>':''}</span><b class="ff-pot">${bgN(P)}</b><small>نقاط الجولة</small></div></div>`;
  const tiles=r.a.map((x,i)=>{const o=r.open.includes(i)||R.done;return o?`<div class="ff-t open${r.open.includes(i)?'':' late'}"><span>${esc(x[0])}</span><b>${bgN(x[1]*m)}</b></div>`:`<button type="button" class="ff-t" data-tk="ff-open" data-i="${i}" aria-label="اكشف الإجابة ${i+1}"><i>${bgN(i+1)}</i></button>`}).join('');
  let ctl='';
  if(R.done)ctl=`<p class="ff-msg">${R.won>=0?`ذهبت ${bgN(P)} نقطة إلى ${esc(R.tn[R.won])}`:'لا نقاط في هذه الجولة'}</p><div class="ff-acts"><button type="button" class="ff-b pri" data-tk="ff-next">${R.k===R.rounds.length-1?'النتيجة':'الجولة التالية'}</button></div>`;
  else if(R.steal)ctl=`<p class="ff-msg">ثلاثة أخطاء! فرصة سرقة واحدة لـ <b style="color:${TC[1-R.team]}">${esc(R.tn[1-R.team])}</b>: يتشاورون ويقولون إجابة واحدة.</p><div class="ff-acts"><button type="button" class="ff-b ok" data-tk="ff-steal" data-v="1">أصابوا: سرقوا النقاط</button><button type="button" class="ff-b" data-tk="ff-steal" data-v="0">أخطؤوا: النقاط لـ ${esc(R.tn[R.team])}</button></div><p class="ff-hint">إن أصابوا فاكشف إجابتهم أولًا من اللوحة.</p>`;
  else ctl=`<div class="ff-x" aria-label="الأخطاء">${[0,1,2].map(i=>`<span class="${i<R.x?'on':''}">✕</span>`).join('')}</div><div class="ff-acts"><button type="button" class="ff-b bad" data-tk="ff-wrong">${tkI('close')}خطأ</button>${all?`<button type="button" class="ff-b pri" data-tk="ff-award">امنح النقاط لـ ${esc(R.tn[R.team])}</button>`:''}<button type="button" class="ff-b" data-tk="ff-full" aria-label="ملء الشاشة">${tkI('full')}</button></div><p class="ff-hint">إذا قال الفريق إجابة في القائمة فاضغط خانتها، وإلا فاضغط «خطأ».</p>`;
  return head+`<div class="ff-q"><h2>${esc(r.q)}</h2>${r.p?`<small>كتاب الطالب ص ${bgN(r.p)}${r.l?'، '+esc(r.l):''}</small>`:''}</div><div class="ff-g${r.a.length>5?' two':''}">${tiles}</div><div class="ff-ctl">${ctl}</div>`}
/* ---------- الإعداد ---------- */
function vSetup(d){const c=cfg(d),P=pool(d),R=d.run;
  return `${R&&!R.over?`<div class="ff-res"><span>لعبة لم تكتمل: الجولة ${bgN(R.k+1)} من ${bgN(R.rounds.length)}</span><button type="button" class="ff-b pri" data-tk="ff-resume">أكمل اللعبة</button></div>`:''}
   <section class="ff-card"><h3>الصف والنطاق</h3><div class="ff-row"><div class="ff-seg" role="group" aria-label="الصف">${grades().map(g=>`<button type="button" data-tk="ff-g" data-v="${g}" aria-pressed="${g===c.g}">${FD_GRN[g]}</button>`).join('')}</div>
     <div class="ff-seg" role="group" aria-label="النطاق"><button type="button" data-tk="ff-sc" data-v="now" aria-pressed="${c.sc==='now'}">ما دُرس حتى الآن</button><button type="button" data-tk="ff-sc" data-v="all" aria-pressed="${c.sc==='all'}">الفصل كله</button></div></div>
     <p class="ff-sub">${P.length?`${bgN(P.length)} جولة متاحة${d.mine.some(r=>+r.g===c.g)?'، منها جولاتك':''}.`:`لا جولات جاهزة لهذا الصف بعد. أضف جولاتك من «جولاتي».`}${FF_DATA[c.g]?'':' الجولات الجاهزة الآن للصف الثامن.'}</p></section>
   <section class="ff-card"><h3>اللعبة</h3><div class="ff-row"><span class="ff-lb">عدد الجولات</span><div class="ff-seg" role="group" aria-label="عدد الجولات">${[3,5,7].map(n=>`<button type="button" data-tk="ff-n" data-v="${n}" aria-pressed="${n===c.n}">${bgN(n)}</button>`).join('')}</div></div>
     <div class="ff-tn">${[0,1].map(i=>`<label style="--tc:${TC[i]}"><span>اسم الفريق ${i?'الثاني':'الأول'}</span><input data-tki="ff-tn" data-i="${i}" maxlength="24" value="${esc(c.tn[i]||'')}" placeholder="${i?'الفريق البرتقالي':'الفريق الأزرق'}"></label>`).join('')}</div>
     <ul class="ff-rules"><li>يقول الفريق بندًا، فتكشفه إن كان في القائمة، أو تضغط «خطأ».</li><li>ثلاثة أخطاء تعطي الفريق الآخر فرصة سرقة بإجابة واحدة.</li><li>تذهب نقاط الجولة كلها إلى من فاز بها${c.n>=5?'، والجولة الأخيرة مضاعفة':''}.</li></ul>
     <button type="button" class="ff-b pri big" data-tk="ff-start"${P.length?'':' disabled'}>${tkI('play')}ابدأ اللعبة</button></section>`}
function vMine(d){const c=cfg(d),L=d.mine.filter(r=>+r.g===c.g);
  const form=r=>{r=r||{q:'',a:[]};return `<form class="ff-form" data-id="${r.id||''}"><label><span>السؤال</span><input data-ff="q" maxlength="120" value="${esc(r.q||'')}" placeholder="مثل: اذكر من سنن الوضوء"></label>
    <label><span>الإجابات: إجابة في كل سطر، والأهم أولًا. ولك أن تكتب النقاط بعد «|»</span><textarea data-ff="a" rows="6" placeholder="المضمضة | 30&#10;الاستنشاق&#10;السواك">${esc((r.a||[]).map(x=>x[0]+(x[1]!=null?' | '+x[1]:'')).join('\n'))}</textarea></label>
    <label class="ff-pg"><span>صفحة الكتاب (اختياري)</span><input data-ff="p" maxlength="4" inputmode="numeric" value="${esc(r.p||'')}"></label>
    <p class="ff-hint">انقل البنود بنصها من كتاب الطالب. من ٣ إلى ٨ إجابات. إن تركت النقاط وُزّعت ١٠٠ نقطة بحسب الترتيب.</p>
    <div class="ff-acts"><button type="submit" class="ff-b pri">${tkI('check')}احفظ الجولة</button><button type="button" class="ff-b" data-tk="ff-cancel">ألغِ</button></div></form>`};
  return `<section class="ff-card"><h3>جولاتي للصف ${FD_GRN[c.g]}</h3><div class="ff-seg" role="group" aria-label="الصف">${grades().map(g=>`<button type="button" data-tk="ff-g" data-v="${g}" aria-pressed="${g===c.g}">${FD_GRN[g]}</button>`).join('')}</div>
   ${L.length?`<ul class="ff-ml">${L.map(r=>edit===r.id?`<li class="ed">${form(r)}</li>`:`<li><span><b>${esc(r.q)}</b><small>${bgN(r.a.length)} إجابات${r.p?'، ص '+bgN(r.p):''}</small></span><button type="button" class="ff-ib" data-tk="ff-edit" data-id="${r.id}" aria-label="عدّل الجولة">${tkI('edit')}</button><button type="button" class="ff-ib" data-tk="ff-del" data-id="${r.id}" aria-label="احذف الجولة">${tkI('trash')}</button></li>`).join('')}</ul>`:'<p class="ff-sub">لا جولات خاصة لهذا الصف بعد.</p>'}
   ${edit==='new'?form(null):`<button type="button" class="ff-b pri" data-tk="ff-new">${tkI('plus')}أضف جولة</button>`}</section>`}
function render(M){const d=S(),R=d.run;
  if(tab==='game'&&R){M.innerHTML=`<div class="ff-stage" id="ffStage" tabindex="-1">${stage(R)}</div>`;return}
  if(tab==='game')tab='play';
  M.innerHTML=`<div class="ff"><div class="ff-tabs" role="tablist" aria-label="سباق الإجابات">${[['play','اللعب'],['mine','جولاتي']].map(([k,n])=>`<button type="button" role="tab" data-tk="ff-tab" data-v="${k}" aria-selected="${tab===k}">${n}</button>`).join('')}</div>${tab==='mine'?vMine(d):vSetup(d)}</div>`;
  M.querySelectorAll('.ff-form').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();saveRound(f)}))}
function saveRound(f){const d=S(),q=f.querySelector('[data-ff=q]').value.trim(),lines=f.querySelector('[data-ff=a]').value.split('\n').map(x=>x.trim()).filter(Boolean).slice(0,8),pg=f.querySelector('[data-ff=p]').value.trim().replace(/[^0-9٠-٩]/g,'');
  if(!q){toast('اكتب السؤال');return}if(lines.length<3){toast('اكتب ثلاث إجابات على الأقل');return}
  const A=lines.map(l=>{const [t,p]=l.split('|').map(x=>x.trim());return [t.slice(0,80),p?+String(p).replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632):null]});
  if(A.some(x=>x[1]==null||!(x[1]>0))){const P=ptsFor(A.length);A.forEach((x,i)=>x[1]=P[i])}
  const r={q:q.slice(0,120),a:A,p:pg?+pg.replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632):'',g:cfg(d).g};const id=f.dataset.id;
  if(id){const i=d.mine.findIndex(x=>x.id===id);if(i>=0)d.mine[i]={...d.mine[i],...r}}else d.mine.push({id:'m'+uid(),...r});
  save(d);edit=null;toast('حُفظت الجولة');tkRe()}
const reG=()=>{const S0=document.getElementById('ffStage');if(S0){const d=S();S0.innerHTML=stage(d.run)}else tkRe()};
const snd=()=>{try{if(TK.gm&&TK.gm.snd)gmSnd(1)}catch(e){}};
function act(a,t){const d=S(),R=d.run,c=cfg(d);
  if(a==='ff-tab'){tab=t.dataset.v;store.set('ffTab',tab);edit=null;return tkRe()}
  if(a==='ff-g'){c.g=+t.dataset.v;save(d);edit=null;return tkRe()}
  if(a==='ff-sc'){c.sc=t.dataset.v;save(d);return tkRe()}
  if(a==='ff-n'){c.n=+t.dataset.v;save(d);return tkRe()}
  if(a==='ff-start'||a==='ff-again'){if(a==='ff-start'&&R&&!R.over&&!tkSure(t,'اضغط ثانيةً: تُحذف اللعبة غير المكتملة'))return;const N=newRun(d);if(!N){toast('لا جولات في هذا النطاق');return}d.run=N;save(d);tab='game';tkRe();window.scrollTo(0,0);return}
  if(a==='ff-resume'){tab='game';tkRe();window.scrollTo(0,0);return}
  if(a==='ff-quit'){tab='play';tkUnpresent();return tkRe()}
  if(a==='ff-full'){return tkPresent(document.getElementById('ffStage'))}
  if(!R)return;const r=R.rounds[R.k];
  if(a==='ff-team'){if(R.done)return;R.team=+t.dataset.v;save(d);return reG()}
  if(a==='ff-open'){const i=+t.dataset.i;if(r.open.includes(i))return;r.open.push(i);snd();
    if(R.steal){R.sc[1-R.team]+=pot(R,r);R.won=1-R.team;R.done=true;R.steal=false}
    save(d);return reG()}
  if(a==='ff-wrong'){R.x=Math.min(3,R.x+1);try{tkBeep(1)}catch(e){}if(R.x>=3)R.steal=true;save(d);return reG()}
  if(a==='ff-award'){R.sc[R.team]+=pot(R,r);R.won=R.team;R.done=true;save(d);return reG()}
  if(a==='ff-steal'){const w=t.dataset.v==='1'?1-R.team:R.team;R.sc[w]+=pot(R,r);R.won=w;R.steal=false;R.done=true;save(d);return reG()}
  if(a==='ff-next'){if(R.k>=R.rounds.length-1){R.over=true}else{R.k++;R.x=0;R.steal=false;R.done=false;R.won=-1;R.team=R.sc[0]<=R.sc[1]?0:1}save(d);return reG()}
  if(a==='ff-new'){edit='new';return tkRe()}
  if(a==='ff-edit'){edit=t.dataset.id;return tkRe()}
  if(a==='ff-cancel'){edit=null;return tkRe()}
  if(a==='ff-del'){if(!tkSure(t,'اضغط ثانيةً للحذف'))return;d.mine=d.mine.filter(x=>x.id!==t.dataset.id);save(d);return tkRe()}}
function input(n,t){if(n!=='ff-tn')return;const d=S(),c=cfg(d);c.tn[+t.dataset.i]=t.value.slice(0,24);save(d)}
return {render,act,input,leave(){}};
})();
TK_PAGES.feud=FF;
if(!TK_T.some(x=>x[0]==='feud')){const i=TK_T.findIndex(x=>x[0]==='diwan');TK_T.splice(i<0?TK_T.length:i+1,0,['feud','سباق الإجابات','ai-trophy','فريقان يتسابقان إلى بنود الدرس: سؤال «اذكر من…» وإجاباته مخفية على اللوحة، وثلاثة أخطاء تفتح فرصة السرقة','#tk/feud','g',2])}
