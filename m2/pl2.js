/* ================= «مخطط حصتي»: كتابة أقل =================
   ١) «اقتراحات من بنك الأسئلة» تحت السؤال الأساسي والمهمتين وبطاقة الخروج: أسئلة الدرس نفسه بمستواها،
      تُضاف بلمسة إلى الحقل وتُحفظ كما لو كُتبت، ثم يعدّلها المعلم إن شاء.
   ٢) زر «مختصر / كامل»: المختصر يخفي التلميحات وحقول القالب الرسمي الاختيارية، فيبقى ما يُكتب فعلًا.
   التفضيل في dms:plLite. ولا يتغير شيء في الحفظ ولا في الطباعة. */
const PL2=(()=>{
const LV={q:['تحليل','تقويم','استنتاج','تذكر وتحليل'],task:['تطبيق','فهم'],up:['تقويم','إبداع','إثراء','استنتاج'],exitTx:['تذكر','فهم','تذكر وفهم']};
const MAX={q:3,task:3,up:3,exitTx:4};
function ids(key){const g=+String(key).split('.')[0];try{return Object.keys(lsCatOf(g)||{}).filter(id=>lsKeyOf(id)===key)}catch(e){return []}}
function chips(f,Q){if(!Q.length)return '';return `<div class="pl2-sug no-print" data-for="${f}"><small>${f==='exitTx'?'من أسئلة الدرس (تُضاف سطرًا سطرًا):':'اقتراحات من بنك أسئلة الدرس:'}</small>${Q.map(q=>`<button type="button" class="pl2-c" data-pl2="${f}" data-t="${esc(q.q)}"><span>${esc(q.q)}</span><em>${esc(q.level||'')}</em></button>`).join('')}</div>`}
function fill(root,key){const g=+String(key).split('.')[0],L=ids(key);if(!L.length)return;
  tkGrade(g,true).then(D=>{if(!D||!root.isConnected)return;const all=[];const seen=new Set();L.forEach(id=>((D[id]||{}).questions||[]).forEach(q=>{if(q&&q.q&&!seen.has(q.q)){seen.add(q.q);all.push(q)}}));if(!all.length)return;
    Object.keys(LV).forEach(f=>{const ta=root.querySelector(`[data-plf="${f}"]`);if(!ta||root.querySelector(`.pl2-sug[data-for="${f}"]`))return;
      const Q=all.filter(q=>LV[f].includes(q.level)&&String(q.q).length<=160).slice(0,MAX[f]);const h=chips(f,Q);if(h)ta.insertAdjacentHTML('afterend',h)})}).catch(()=>{})}
let bound=false;
function bind(){if(bound)return;bound=true;
  document.addEventListener('click',e=>{const b=e.target.closest('button[data-pl2]');if(b){const ta=document.querySelector(`#fdPlan [data-plf="${b.dataset.pl2}"]`);if(!ta)return;const t=b.dataset.t,cur=ta.value.trim();
      ta.value=b.dataset.pl2==='exitTx'?(cur?cur+'\n':'')+t:(cur&&!cur.includes(t)?cur+'\n'+t:t);ta.dispatchEvent(new Event('input',{bubbles:true}));b.classList.add('used');b.setAttribute('aria-pressed','true');return}
    const m=e.target.closest('[data-pl2mode]');if(m){store.set('plLite',m.dataset.pl2mode==='lite'?1:0);const P=document.getElementById('fdPlan');if(P)P.classList.toggle('pl2-lite',!!store.get('plLite',0));document.querySelectorAll('[data-pl2mode]').forEach(x=>x.setAttribute('aria-pressed',String((x.dataset.pl2mode==='lite')===!!store.get('plLite',0))))}},true)}
function after(){const P=document.getElementById('fdPlan');if(!P||P.dataset.pl2on)return;P.dataset.pl2on='1';bind();
  P.classList.toggle('pl2-lite',!!store.get('plLite',0));
  const top=P.querySelector('.plan-top');if(top)top.insertAdjacentHTML('beforeend',`<div class="pl2-mode no-print" role="group" aria-label="طريقة العرض"><button type="button" data-pl2mode="lite" aria-pressed="${!!store.get('plLite',0)}">مختصر</button><button type="button" data-pl2mode="full" aria-pressed="${!store.get('plLite',0)}">كامل</button></div>`);
  const sel=P.querySelector('[data-plsel]');const key=fdPlanKey||(sel&&sel.value);if(key)fill(P,key)}
return {after};
})();
{const PH0=fdPlanHTML;fdPlanHTML=function(){const h=PH0.apply(this,arguments);setTimeout(()=>{try{PL2.after()}catch(e){console.error(e)}},0);return h}}
