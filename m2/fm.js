/* ================= النماذج الصفية بحسب الصف والمجال =================
   في تبويب «منظمات أوراق تُفكِّر» من «تصميم النماذج الصفية» (#forms):
   يختار المعلم صفه (السادس إلى التاسع) فتظهر دروس الأسبوع من خطة توزيع ذلك الصف؛ والضغط على درس يضع عنوانه أعلى الورقة،
   ويختار مجاله، فتتقدّم المنظّمات المناسبة لذلك المجال بوسم «يناسب هذا المجال». ويمكن تصفية المنظّمات بالمجال مباشرة.
   الحالة في fdPrefs.og (q, g, w, dom) فتُحفظ مع تفضيلات الدليل. التبويبان الآخران كما هما. */
const FM=(()=>{
const DOMS=[['quran','القرآن الكريم'],['aqida','العقيدة'],['hadith','الحديث'],['sira','السيرة'],['fiqh','الفقه'],['akhlaq','التهذيب والقيم']];
const DOM_OF={'التلاوة':'quran','الحفظ والتدبر':'quran','التجويد':'quran','علوم القرآن':'quran','العقيدة':'aqida','الثقافة الإسلامية':'aqida','الحديث':'hadith','السيرة':'sira','الفقه':'fiqh','التهذيب':'akhlaq'};
/* لكل منظّم مجالاته (رقم النموذج في «أوراق تُفكِّر»)؛ و'*' يصلح لكل مجال */
const TAGS={1:['quran'],27:['quran','hadith','aqida'],31:['fiqh'],39:['fiqh','aqida','akhlaq'],41:['aqida','akhlaq','hadith'],51:['sira'],52:['sira','quran'],53:['sira'],61:['akhlaq'],71:['akhlaq','hadith'],81:['fiqh','akhlaq'],86:['akhlaq','fiqh'],87:['akhlaq'],91:['*'],93:['*']};
const fits=(o,dom)=>!dom||(TAGS[o[0]]||['*']).some(t=>t==='*'||t===dom);
const S=()=>fdPrefs.og||(fdPrefs.og={});
function grades(){return [6,7,8,9].filter(g=>FD_PLANS[g])}
function curG(){const o=S();if(grades().includes(+o.g))return +o.g;let g=8;try{g=dkS().g||fdGr()}catch(e){try{g=fdGr()}catch(e2){}}return grades().includes(+g)?+g:8}
function curW(){const o=S(),n=(FD_PLANS[curG()]||[]).length;if(o.w!=null&&o.w>=0&&o.w<n)return +o.w;let w=0;try{w=tkWeek()}catch(e){}return Math.max(0,Math.min(n-1,w))}
function lessonsHTML(){const g=curG(),w=curW(),W=(FD_PLANS[g]||[])[w]||[],o=S();
  return `<div class="fm2-ls">${W.map((x,i)=>{const d=DOM_OF[x[1]]||'',t=String(x[2]||'').split('·')[0].trim();return `<button type="button" class="fm2-l" data-fmx="lesson" data-i="${i}" aria-pressed="${o.q===t}"><b>${esc(t)}</b><small>${x[0]==='قرآن'?'القرآن الكريم':'التربية الإسلامية'}، ${esc(x[1])}</small></button>`}).join('')||'<p class="fm2-none">لا دروس لهذا الأسبوع في الخطة.</p>'}</div>`}
function orgHTML(){const o=S(),dom=o.dom||'',g=curG(),w=curW(),n=(FD_PLANS[g]||[]).length;
  const L=FD_ORG.filter(x=>fits(x,dom)),rest=dom?FD_ORG.filter(x=>!fits(x,dom)):[];
  if(!L.concat(rest).some(x=>x[0]===fdOrgSel))fdOrgSel=(L[0]||FD_ORG[0])[0];
  const card=(x,fit)=>`<button class="og-c${x[0]===fdOrgSel?' on':''}${fit?'':' fm2-dim'}" data-ogs="${x[0]}"><b>${x[1]}</b><small>${x[2]}</small>${fit&&dom?`<em class="fm2-fit">يناسب هذا المجال</em>`:''}</button>`;
  return `<section class="fm2" aria-label="درسك">
    <div class="fm2-row"><span class="fm2-lb">الصف</span><div class="fm2-seg" role="group" aria-label="الصف">${grades().map(x=>`<button type="button" data-fmx="g" data-v="${x}" aria-pressed="${x===g}">${FD_GRN[x]}</button>`).join('')}</div>
     <span class="fm2-wk"><button type="button" class="fm2-ib" data-fmx="w" data-v="-1"${w<=0?' disabled':''} aria-label="الأسبوع السابق">${tkI('back')}</button><b>الأسبوع ${FD_WK[w]||''}</b><button type="button" class="fm2-ib" data-fmx="w" data-v="1"${w>=n-1?' disabled':''} aria-label="الأسبوع التالي">${tkI('next')}</button></span></div>
    <p class="fm2-hint">اختر درسًا، فيوضع عنوانه أعلى الورقة وتتقدّم المنظّمات المناسبة لمجاله.</p>${lessonsHTML()}
    <div class="fm2-row"><span class="fm2-lb">المجال</span><div class="fm2-chips">${[['','كل المجالات'],...DOMS].map(([k,n])=>`<button type="button" class="fm2-chip" data-fmx="dom" data-v="${k}" aria-pressed="${dom===k}">${n}</button>`).join('')}</div></div></section>
   <div class="og-pick">${L.map(x=>card(x,true)).join('')}${rest.map(x=>card(x,false)).join('')}</div>
   <label class="plan-pick">سؤال الدرس أو موضوعه (يظهر أعلى الورقة)<input class="fd-note-in" data-ogq value="${esc(o.q||'')}" placeholder="مثل: لماذا شُرعت صلاة العيد في المصلّى؟"></label>
   <div class="ps-prev">${fdOrgSheet(FD_ORG.find(x=>x[0]===fdOrgSel)||FD_ORG[0],o.q)}</div><div class="plan-acts"><button class="btn accent sm" data-ogprint>اطبع المنظّم</button></div>`}
let bound=false;
function bind(){if(bound)return;bound=true;document.addEventListener('click',e=>{const t=e.target.closest('[data-fmx]');if(!t)return;const o=S(),k=t.dataset.fmx;
  if(k==='g'){o.g=+t.dataset.v;o.w=null;try{o.w=tkWeek()}catch(e2){}}
  else if(k==='w'){o.w=Math.max(0,curW()+(+t.dataset.v))}
  else if(k==='dom'){o.dom=t.dataset.v}
  else if(k==='lesson'){const x=((FD_PLANS[curG()]||[])[curW()]||[])[+t.dataset.i];if(!x)return;o.q=String(x[2]||'').split('·')[0].trim();o.dom=DOM_OF[x[1]]||''}
  else return;o.g=curG();fdSave();fdRender()})}
return {orgHTML,bind,fits,TAGS};
})();
{const FF0=fdFormsHTML;fdFormsHTML=function(){if(fdFmTab!=='org')return FF0.apply(this,arguments);try{FM.bind();const h=FF0.apply(this,arguments);
  const a=h.indexOf('<p class="plan-tip">'),b=h.indexOf('</article>',a);if(a<0||b<0)return h;
  return h.slice(0,a)+'<p class="plan-tip">خمسة عشر منظّمًا من «أوراق تُفكِّر»، تتقدّم منها ما يناسب درسك. اختر صفك ودرسك، ثم المنظّم، ثم اطبع.</p>'+FM.orgHTML()+h.slice(b)}catch(e){console.error(e);return FF0.apply(this,arguments)}}}
