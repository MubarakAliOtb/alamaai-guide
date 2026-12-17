/* ================= حقيبة الصف: أربعة تبويبات بدل ثمانية =================
   صفّي (الطلاب وهو البداية، والرصد) · الحصص (خريطة الفصل والقائمة) · التحفيز (رحلة الصف والمسابقة والشهادات) · الميثاق.
   والتصدير زر في شريط الحقيبة العلوي. العروض نفسها لم تتغير، وروابطها القديمة (#bag/map، #bag/quest…) تعمل كما هي:
   كل رابط يفتح عرضه داخل تبويبه، مع شريط فرعي للتنقل بين عروض التبويب. */
const BT=(()=>{
const GR=[['me','صفّي','users',['students','rasd'],[['students','الطلاب'],['rasd','الرصد']]],
  ['ses','الحصص','list',['map','sessions'],[['map','خريطة الفصل'],['sessions','قائمة الحصص']]],
  ['mot','التحفيز','trophy',['quest','cup','certs'],[['quest','رحلة الصف'],['cup','المسابقة'],['certs','الشهادات']]],
  ['ch','الميثاق','shield',['charter'],[['charter','ميثاق الفصل']]]];
const grOf=v=>GR.find(g=>g[3].includes(v))||null;
function nav(v){const cur=grOf(v);return `<nav class="b-tabs bt-tabs" aria-label="أقسام الحقيبة">${GR.map(g=>{const last=store.get('bt:'+g[0],g[3][0]),to=g[3].includes(last)?last:g[3][0];return `<a class="b-tab" href="#bag/${to}" aria-current="${cur===g?'page':'false'}">${bgSvg(g[2])}${g[1]}</a>`}).join('')}</nav>`}
function sub(v){const g=grOf(v);if(!g||g[4].length<2)return '';return `<div class="bt-sub" role="group" aria-label="${g[1]}">${g[4].map(([k,n])=>`<a href="#bag/${k}" aria-current="${k===v?'page':'false'}">${n}</a>`).join('')}</div>`}
function wrap(h){const v=bgView;if(/^lesson\//.test(v))return h;
  const a=h.indexOf('<nav class="b-tabs"'),b=h.indexOf('</nav>',a);if(a<0||b<0)return h;
  let o=h.slice(0,a)+nav(v)+h.slice(b+6);
  if(v!=='export'&&bgCls()){const t=o.indexOf('<div class="b-top-tools">');if(t>=0){const at=t+'<div class="b-top-tools">'.length;o=o.slice(0,at)+`<a class="b-btn b-sm bt-exp" href="#bag/export">${bgSvg('export')}التصدير</a>`+o.slice(at)}}
  const s=sub(v);if(s){const m=o.indexOf('<div class="b-view">');if(m>=0){const at=m+'<div class="b-view">'.length;o=o.slice(0,at)+s+o.slice(at)}}
  if(v==='export'){const m=o.indexOf('<div class="b-view">');if(m>=0){const at=m+'<div class="b-view">'.length;o=o.slice(0,at)+`<a class="bt-back" href="#bag/students">عودة إلى صفّي</a>`+o.slice(at)}}
  const g=grOf(v);if(g)store.set('bt:'+g[0],v);return o}
return {wrap,grOf};
})();
{const BH0=fdBagHTML;fdBagHTML=function(){if(/^#bag\/?$/.test(location.hash||''))bgView='students';const h=BH0.apply(this,arguments);try{return BT.wrap(h)}catch(e){console.error(e);return h}}}
