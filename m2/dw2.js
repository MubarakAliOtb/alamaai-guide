/* ================= «ديوانية الأسئلة»: قسم «التفكير العليا وحل المشكلات» =================
   يُضاف بعد أقسام الفئات الأصلية، من أسئلة النطاق المختار نفسها (بنك الأسئلة وأسئلة صفحات الدروس):
   علّل وفسّر، وطبّق على موقف، وحلّل واستنتج، واحكم وقوّم؛ ومعها «رجّح بين خيرين» من بطاقات «قَبَس»،
   وهي أسئلة ترجيح لا جواب واحد لها: يُقبل أي ترجيح يُستدل له، والجواب المعروض توجيه للمعلم.
   لا تظهر فئة إلا إذا كان فيها ستة أسئلة مختلفة، كبقية الفئات. */
{const DC0=dwCatGet;dwCatGet=function(G){const C=DC0.apply(this,arguments);if(!C||C.hot)return C;C.hot=1;
  try{const seen=new Set(),every=[];Object.values(C.by).forEach(c=>(c.Q||[]).forEach(q=>{if(!seen.has(q.h)){seen.add(q.h);every.push(q)}}));
    const sec={id:'hot',t:'التفكير العليا وحل المشكلات',cats:[]};
    const add=(id,t,sub,scene,Q)=>{const s=new Set(),P=Q.filter(q=>{if(s.has(q.h))return false;s.add(q.h);return true});if(P.length<6)return;const c={id,sec:'hot',t,sub:sub+'، '+dwNQ(P.length),scene,Q:P};sec.cats.push(c);C.by[id]=c};
    const lv=(q,L)=>q.k==='o'&&L.includes(q.lv);
    const WHY=/^\s*(علّل|علل|لماذا|لمَ|ما الحكمة|ما الحكمه|فسّر|فسر|ما سبب|ما العلة)/;
    add('h:why','علّل وفسّر','الحكمة والسبب قبل الحكم','lantern',every.filter(q=>WHY.test(q.q||'')));
    add('h:apply','طبّق على موقف','نقل الحكم والقيمة إلى موقف جديد','scales',every.filter(q=>lv(q,['تطبيق'])));
    add('h:analyze','حلّل واستنتج','العلاقات والأنماط والدلالات','lighthouse',every.filter(q=>lv(q,['تحليل','استنتاج','تذكر وتحليل'])));
    add('h:judge','احكم وقوّم','الموازنة والحكم بدليل','eclipse',every.filter(q=>lv(q,['تقويم'])));
    if(typeof QB_DATA!=='undefined'){const K=QB_DATA.find(c=>c.k==='khy');if(K){const Q=K.cards.map(x=>{const q={k:'o',q:`أيّهما تختار؟ ولماذا؟ ${x.a}، أم ${x.b}؟`,a:'لا جواب واحد: يُقبل أي ترجيح يُستدل له بآية أو حديث أو قاعدة أو مصلحة معتبرة. ولمن يريد التعمق: '+x.dp,lv:'تقويم',src:'قَبَس: بين خيرين',d:3.6,x:''};q.h=tkHash('o|'+q.q);return q});
      add('h:khayr','رجّح بين خيرين','فقه الأولويات من بطاقات «قَبَس»','ascend',Q)}}
    if(sec.cats.length){const at=C.secs.findIndex(s=>s.id==='les');C.secs.splice(at<0?C.secs.length:at,0,sec)}}catch(e){console.error(e)}
  return C}}
