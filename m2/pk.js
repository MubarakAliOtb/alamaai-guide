/* ================= طبقة الصفحات بهوية «سبورة ودفتر وقلم» (m2/pk.js) =================
   ما لم يُعَد بناؤه صفحةً صفحة يأخذ الهوية من هنا بعد كل إعادة كتابة (MK.use): أيقونة القلم في رأس كل أداة وصفحة
   مكان الرمز الخطي في صندوقه الملوّن، وأيقونة الأداة في رأس صفحات النماذج (.plan-top)، وخط اليد للسطر الصغير فوق العنوان
   حين يكون نصًّا قصيرًا بلا أرقام ولا نص شرعي. العناوين نفسها بلا أثر قلم: منها ما يحمل اسم سورة أو عنوان درس. */
const PK_PG={lab:'question-answer',challenge:'stairs-flag',review:'comment',feedback:'letter',map:'journey-map',brief:'summary',about:'bookmark',refs:'bookshelf',me:'solo',paths:'road',feed:'cards'};
const PK_ME={guide:'bookmark',brief:'summary',map:'journey-map',lab:'question-answer',tools:'backpack',plan:'idea-to-plan',about:'idea',refs:'bookshelf',challenge:'stairs-flag'};
MK.use(root=>{
  /* رأس صفحة الأداة: أيقونتها في «أدواتي» نفسها */
  MK.swap(root,'.tk-hero-ic',(id,box)=>{const t=box.closest('.tk'),m=t&&/(?:^|\s)tk-p-([\w-]+)/.exec(t.className);return (m&&MK_TI[m[1]])||mkGlN(id)},56);
  MK.swap(root,'.nb-hero-ic',()=>MK_TI.nb,56);
  MK.swap(root,'.bag .b-mark-glyph',()=>MK_TI.bag,52);
  MK.swap(root,'.tg-hero-ic',id=>mkGlN(id),48);
  /* بطاقات الدليل: أيقونة الغلاف، ومصباح «تشبيه»، وروابط بطاقات الجزء والقسم */
  MK.swap(root,'#kb .kb-ic',id=>mkGlN(id),64);
  MK.swap(root,'#kb .kb-bulb',()=>'idea',52);
  MK.swap(root,'.kb-strip a, a.kb-secl',id=>mkGlN(id),30,true);
  /* رأس صفحات النماذج والأدوات القديمة (.plan-top): أيقونة الأداة قبل العنوان */
  let hs;try{hs=root.querySelectorAll('.plan-top')}catch(e){hs=[]}
  hs.forEach(h=>{if(h.dataset.mk)return;h.dataset.mk='1';const k=(location.hash||'').slice(1).split('/')[0],n=MK_TI[k];if(!n)return;
    h.insertAdjacentHTML('afterbegin',`<span class="pk-ic" aria-hidden="true">${mkI(n,56)}</span>`);h.classList.add('pk-has')});
  /* «ملفي»: الشارات وروابط «أدوات الدليل» */
  MK.swap(root,'.bd-grid .bd>span',id=>mkGlN(id),44);
  MK.swap(root,'.me-tools a',(id,a)=>PK_ME[(a.getAttribute('href')||'').slice(1)]||mkGlN(id),32,true);
  /* السطر الصغير فوق العنوان بخط اليد */
  MK.hand(root,'.lab-top .eyebrow, section.ch>.eyebrow, section.rv>.eyebrow, .bf-eye, .part-hero .eyebrow, #kb .kbc-cover .kb-k',44);
});
