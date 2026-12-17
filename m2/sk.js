/* ================= هوية «سبورة ودفتر وقلم» في الصفحتين التابعتين (m2/sk.js) =================
   تدخل بعد mk.js داخل الغلاف نفسه. أيقونات القلم مكان الرموز الخطية في روابط الانتقال وبطاقات الأدوات وأبواب الرئيسية،
   وخط اليد للسطر الصغير فوق العنوان حين يصح (MK.hand: نص قصير بلا أرقام ولا نص شرعي). */
const SK_GI={palette:'marker',brain:'brain',bulb:'idea',cap:'excellence',chart:'bars',check:'done',clip:'paperclip',compass:'journey-map',contrast:'glasses',eye:'eye',film:'camera',flag:'flag',
  flask:'binoculars',folder:'folder',grid:'layout',home:'home',image:'camera',inbox:'letter',info:'ask',layers:'blocks',link:'share',map:'journey-map',palette2:'marker',pencil:'pencil',pin:'tag',
  play:'board',q:'question',rows:'summary',ruler:'edit',scissors:'eraser',seat:'desk-student',shield:'award-shield',shuffle:'cards',star:'medal',steth:'magnifier',sun:'sun',target:'target',
  timer:'stopwatch',type:'handwriting',wall:'board',wand:'celebrate',book:'book-open',search:'magnifier'};
const SK_HREF={class:'board',builder:'pencil',lab:'idea-to-plan',guides:'bookshelf',gallery:'layout',library:'bookshelf',desk:'letter',consult:'magnifier',about:'ask',refs:'bookshelf',
  basics:'marker',brain:'brain',sol:'summary',env:'school'};
const SK_D={'d-interview':'board','d-skill':'pencil','d-curriculum':'bookshelf','d-student':'excellence'};
const skPick=(id,box)=>{const a=box.closest('a[href^="#"]'),h=a?(a.getAttribute('href')||'').slice(1):'';return SK_GI[String(id).replace(/^i-/,'')]||SK_HREF[h]||''};
MK.use(root=>{
  MK.swap(root,'.go .gi, .tcard .gi',skPick,44);
  /* أبواب الرئيسية: رسمها الملوّن يصير أيقونة قلم */
  let ds;try{ds=root.querySelectorAll('.vx-door:not([data-mk])')}catch(e){ds=[]}
  ds.forEach(a=>{a.dataset.mk='1';const s=a.querySelector('svg.vx-dic');if(!s)return;const u=s.querySelector('use'),id=u?(u.getAttribute('href')||'').replace(/^.*#/,''):'';
    const h=(a.getAttribute('href')||'').slice(1),n=SK_D[id]||SK_HREF[h]||'idea';const t=document.createElement('template');t.innerHTML=mkI(n,56);s.replaceWith(t.content.firstChild)});
  MK.hand(root,'.vh .kicker, .bnd .bnd-k, .lb-head .eyebrow, .part-hero .eyebrow',46);
  /* وسوم البطاقات والعناوين الصغيرة: بخط اليد حين تخلو من الأرقام والنص الشرعي فقط */
  MK.hand(root,'.card .tag, .solc .tag, .duo .gcard .chip, .abox-k, .min h2, .rail-box h4',28);
});
