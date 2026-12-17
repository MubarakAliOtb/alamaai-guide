/* «دليل الطالب الألمعي» — البوصلة: رحلة محطات في ثلاثة مسارات: مهارات التعلّم عامة، ومهارات تعلّم المادتين، والاستعداد للاختبار.
   هنا المحطات الاثنتا عشرة الأولى (ست لمهارات التعلّم وست لمهارات المادتين) والخريطة وصفحة المحطة؛
   ومحطات المهارات الدراسية الأخرى ومسار «أستعدّ للاختبار» بتمارينها في st-skills.js (v163).
   كل محطة: ما المهارة، ولماذا تنفع، وكيف أفعلها، ونصائح وإرشادات، ثم «أجرّبها الآن» على درس من دروسي، ثم عادة آخذها معي.
   المهارات مما ثبت نفعه في أبحاث التعلّم (الاسترجاع، والتباعد، والترميز بالكلمة والصورة، والشرح للغير، والخطة المحددة)،
   ومن طرق الحفظ والتدبر في دليل المعلم. لا ذكر فيها لأنماط التعلّم ولا لما شاع بلا دليل.
   لا قفل على المحطات: البوصلة تقترح التالية، والطالب يختار. ولا ترتيب بين الطلبة ولا نقاط. */
(function () {
  'use strict';
  const ST = window.ST, esc = ST.esc, rt = ST.rt, $ = ST.$, $$ = ST.$$, S = ST.S;
  const STN = ST.STATIONS = [
    { id: 'recall', tr: 'g', t: 'أسترجع', ic: 'brain', sub: 'بدل أن أعيد القراءة', one: 'أغلق الكتاب وأستخرج المعلومة من ذاكرتي، بدل أن أعيد قراءتها.', why: 'استدعاء المحفوظ يثبّته أكثر من إعادة قراءته. القراءة المتكررة تُشعرني بأني أعرف، والاسترجاع يُريني ما أعرفه حقًّا.', how: ['أقرأ الدرس أو المقطع مرة أو مرتين.', 'أغلق الكتاب، وأقول أو أكتب كل ما أتذكره.', 'أفتح وأصحّح، وأعلّم ما فاتني.', 'أعيد استرجاع ما فاتني وحده.'], habit: 'بعد كل مذاكرة: دقيقتان أسترجع فيهما بلا كتاب.', tryT: 'أختبر نفسي في شجيرة درس', kind: 'quiz' },
    { id: 'space', tr: 'g', t: 'أوزّع مراجعتي', ic: 'calendar', sub: 'قليل متباعد خير من كثير مكدّس', one: 'أراجع الدرس مرات قصيرة متباعدة، بدل مرة واحدة طويلة ليلة الاختبار.', why: 'المراجعة الموزعة على أيام أبقى في الذاكرة من التكرار المكدّس في يوم واحد.', how: ['الجديد: أراجعه كل يوم بالاسترجاع.', 'القريب، وهو دروس الأسابيع الأخيرة: كل يومين أو ثلاثة.', 'البعيد، وهو ما سبق من المقرر: مرة في الأسبوع على الأقل.', 'ما يضعف عندي أسرع، أقرّب موعد مراجعته.'], habit: 'أفتح «يومي» كل يوم، وأسقي ما حان موعده.', tryT: 'أجدول مراجعة درس', kind: 'space' },
    { id: 'notes', tr: 'g', t: 'أدوّن بعبارتي', ic: 'notebook', sub: 'مفاتيح وملاحظات وخلاصة', one: 'أكتب ملاحظاتي بكلماتي: مفاتيح في عمود، وشرحها في عمود، وخلاصة في آخر الورقة.', why: 'حين أصوغ المعنى بعبارتي أفهمه، وحين أنقل الكلام كما هو أحفظ شكله وقد يفوتني معناه.', how: ['أقسم الورقة: عمود ضيق للمفاتيح والأسئلة، وعمود واسع للملاحظات.', 'أكتب بعبارتي، ولا أنقل حرفيًّا إلا النص الشرعي.', 'بعد الدرس أضع سؤالًا أمام كل ملاحظة.', 'أغطّي الملاحظات وأجيب عن الأسئلة، ثم أكتب خلاصة في ثلاثة أسطر.'], habit: 'ورقة واحدة لكل درس، وخلاصتها ثلاثة أسطر.', tryT: 'أطبع ورقة ملاحظاتي لدرس', kind: 'cornell' },
    { id: 'symbol', tr: 'g', t: 'أرمز للمعنى', ic: 'idea', sub: 'كلمة ومعها صورة', one: 'أقرن كل محور برمز بسيط أختاره، فيصير له في ذهني طريقان: كلمة وصورة.', why: 'المعلومة التي أحفظها باللفظ والصورة معًا أسهل استدعاءً من التي أحفظها لفظًا فقط.', how: ['أحدد محاور الدرس.', 'أختار لكل محور رمزًا يذكّرني به.', 'الرمز تذكير بالمعنى، لا تصوير للآيات ولا للغيب ولا للأشخاص.', 'أراجع بالنظر إلى الرموز وحدها، وأستحضر ما وراءها.'], habit: 'لكل درس جديد: رمز لكل محور.', tryT: 'أختار رموزي لمحاور درس', kind: 'icons' },
    { id: 'explain', tr: 'g', t: 'أشرح لغيري', ic: 'chat', sub: 'من يشرح يراجع مرتين', one: 'أشرح الدرس بجملة بسيطة، كأني أعلّمه أخي الأصغر.', why: 'من يشرح لغيره يراجع مرتين، ويكتشف في أثناء الشرح ما لم يفهمه بعد.', how: ['أختار فكرة الدرس الكبرى.', 'أشرحها بصوتي أو كتابةً، بلا مصطلح صعب.', 'حيث أتعثر في الشرح، هناك ما أحتاج أن أراجعه.', 'أقارن شرحي بكتابي وأصحّح.'], habit: 'أشرح درس اليوم لأحد أفراد أسرتي في دقيقة.', tryT: 'أشرح فكرة درس بعبارتي', kind: 'explain' },
    { id: 'plan', tr: 'g', t: 'أخطّط لوقتي', ic: 'idea-to-plan', sub: 'إذا… فسوف…', one: 'أحدد متى وأين وماذا سأذاكر، في جملة واحدة: إذا… فسوف….', why: 'الخطة المحددة بوقت ومكان تتحول إلى فعل أكثر من النية العامة.', how: ['أربط المذاكرة بشيء أفعله كل يوم.', 'أحدد المكان والدرس.', 'أجعل الجلسة قصيرة: عشرون دقيقة ثم راحة.', 'أكتب خطتي وأضعها حيث أراها.'], habit: 'جملة واحدة: إذا… فسوف… في….', tryT: 'أكتب خطتي', kind: 'plan' },
    { id: 'hifz', tr: 's', t: 'أحفظ المقطع', ic: 'memorize', sub: 'سلّم من أربع درجات', one: 'أحفظ بسلّم من أربع درجات: أقرأ، ثم أغلق وأتلو، ثم أصحّح، ثم أعيد ما تعثّرتُ فيه.', why: 'تقسيم المقطع إلى وحدات معنى، والتلاوة من الذاكرة ثم التصحيح، أثبت من التكرار والمصحف مفتوح.', how: ['أقسم المقطع حيث يتغيّر المعنى: آيتان إلى أربع في الوحدة.', 'أقرأ الوحدة مرتين متابعًا القارئ.', 'أغلق المصحف وأتلو، ثم أفتح وأصحّح.', 'أمحو تدريجيًّا حتى أتلو المقطع كله من ذاكرتي.'], habit: 'لا أنتقل إلى مقطع جديد حتى أتقن الذي قبله.', tryT: 'أحفظ مقطعًا بالمحو التدريجي', kind: 'hifz', need: 'q' },
    { id: 'tajweed', tr: 's', t: 'أجوّد تلاوتي', ic: 'tajweed', sub: 'أستمع ثم أقلّد ثم أقدّر', one: 'أستمع إلى قارئ متقن، ثم أقلّده، ثم أسمع تلاوتي وأقدّرها.', why: 'أسمع خطئي في التسجيل أوضح مما أسمعه وأنا أتلو، فأعرف ما أصلحه.', how: ['أستمع إلى التلاوة النموذجية من رمز QR في كتابي، وأتابع بعيني.', 'أقلّد آية آية، وأنتبه لحكم التجويد المقرر.', 'أسجّل تسميعي وأستمع إليه.', 'أقدّر نفسي في أربعة: الحفظ، والتجويد، والمخارج، والوقف.'], habit: 'تسجيل واحد في الأسبوع، أسمعه وأقدّره.', tryT: 'أسمّع مقطعًا وأقدّر نفسي', kind: 'hifz', need: 'q', tip: 'في صفحة «أحفظ»: أختار «أسمّع»، ثم أسجّل وأقدّر نفسي.' },
    { id: 'tadabbur', tr: 's', t: 'أتدبّر', ic: 'lantern', sub: 'ثلاثة أسئلة للآيات', one: 'أسأل الآيات ثلاثة أسئلة: ماذا تقول؟ ولماذا قيلت هكذا؟ وماذا تطلب مني؟', why: 'ما أفهمه أثبت مما أحفظه بلا فهم، والتدبر هو الطريق من المعنى إلى العمل.', how: ['ماذا تقول الآيات؟ المعنى الإجمالي من كتابي ومن التفسير المعتمد.', 'لماذا قيلت هكذا؟ كلمة استوقفتني، أو صلة البداية بالخاتمة.', 'ماذا تطلب مني؟ عمل واحد أبدأ به هذا الأسبوع.', 'ما لا أعرف معناه أرجع فيه إلى التفسير، ولا أفسّر برأيي.'], habit: 'مع كل مقطع أحفظه: ثلاثة أسطر في دفتر التدبر.', tryT: 'أكتب تدبّري لمقطع', kind: 'hifz', need: 'q', tip: 'في آخر صفحة «أحفظ»: «أتدبّر» بأسئلته الثلاثة.' },
    { id: 'hadith', tr: 's', t: 'أحفظ الحديث وأفهمه', ic: 'manuscript', sub: 'لفظه وراويه وما يرشد إليه', one: 'أقرأ الحديث مضبوطًا، وأفهم مفرداته، وأعرف راويه، ثم أحفظ لفظه وما يرشد إليه.', why: 'لفظ الحديث يُحفظ كما ورد، وفهم معناه يحفظه من النسيان ومن الخطأ في الاستشهاد به.', how: ['أقرأ الحديث من كتابي بضبط حروفه.', 'أحدد في كتابي كلمة تحتاج شرحًا، وأخمّن معناها من السياق ثم أتحقق.', 'أذكر الراوي ومنقبة له.', 'أغطّي اللفظ وأقوله من ذاكرتي، ثم أذكر ما يرشد إليه.'], habit: 'حديث الأسبوع: أحفظ لفظه، وأعرف راويه، وأعمل بواحدة من فوائده.', tryT: 'أحفظ حديثًا بتغطية لفظه', kind: 'hifz', need: 'h' },
    { id: 'evidence', tr: 's', t: 'أستدل', ic: 'scale', sub: 'قول ودليل ووجه دلالة', one: 'لا أكتفي بالحكم، بل أذكر دليله وأبيّن كيف يدل عليه.', why: 'الجواب الذي معه دليله ووجه دلالته أقوى في الاختبار وأثبت في الذهن.', how: ['القول: ما الحكم أو الفكرة؟', 'الدليل: آية أو حديث من كتابي بلفظه.', 'وجه الدلالة: كيف يدل هذا النص على هذا القول؟', 'أسأل نفسي دائمًا: ما دليلي؟ وكيف يدل على قولي؟'], habit: 'مع كل حكم أحفظه: دليل ووجه دلالة.', tryT: 'أملأ بطاقة دليل', kind: 'evidence', need: 'e' },
    { id: 'act', tr: 's', t: 'أعمل بما علمت', ic: 'footsteps', sub: 'عمل واحد كل أسبوع', one: 'أختار من الدرس عملًا واحدًا صغيرًا أبدأ به هذا الأسبوع.', why: 'العمل الصغير المحدد يُنجَز، والكبير المبهم يُؤجَّل؛ وما أعمل به لا أنساه.', how: ['أقرأ قيمة الدرس ومظاهرها.', 'أختار مظهرًا واحدًا يناسب يومي.', 'أحدد متى أفعله أول مرة.', 'في آخر الأسبوع أسأل نفسي: هل فعلت؟ وما الذي أعانني؟'], habit: 'عمل واحد كل أسبوع، أتابعه في «يومي».', tryT: 'أختار عملي لهذا الأسبوع', kind: 'act' }
  ];
  const TR = ST.TRACKS = { g: 'مهارات التعلّم', s: 'مهارات المادتين', x: 'أستعدّ للاختبار' };
  const tracks = () => Object.keys(TR).filter(t => STN.some(s => s.tr === t));
  const NUM = ['', 'واحدة', 'اثنتان', 'ثلاث', 'أربع', 'خمس', 'ست', 'سبع', 'ثمانٍ', 'تسع', 'عشر', 'إحدى عشرة', 'اثنتا عشرة'];
  const nSt = n => NUM[n] || String(n);
  const done = id => !!(S.st && S.st[id]);
  const nextId = () => { const n = STN.find(s => !done(s.id)); return n ? n.id : null; };

  /* ---------- الخريطة ---------- */
  function roadHTML(list, W, nx) {
    const cols = W >= 940 ? 6 : W >= 540 ? 3 : 2, rows = Math.ceil(list.length / cols), rowH = cols === 6 ? 210 : 176, H = rows * rowH + (cols === 6 ? 0 : 10), pts = [];
    list.forEach((s, i) => { const r = Math.floor(i / cols), c = i % cols, cc = r % 2 === 0 ? c : cols - 1 - c; const x = W - (cc + .5) * (W / cols), y = r * rowH + 58 + (cols === 6 ? (i % 2 ? 34 : 0) : 0); pts.push([x, y]); });
    let d = 'M' + pts[0][0] + ' ' + pts[0][1]; for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i]; if (Math.abs(a[1] - b[1]) > 60) d += 'C' + (a[0] + (a[0] < W / 2 ? -90 : 90)) + ' ' + a[1] + ' ' + (b[0] + (b[0] < W / 2 ? -90 : 90)) + ' ' + b[1] + ' ' + b[0] + ' ' + b[1]; else d += 'Q' + (a[0] + b[0]) / 2 + ' ' + (Math.min(a[1], b[1]) + (i % 2 ? 46 : -22)) + ' ' + b[0] + ' ' + b[1]; }
    return '<div class="map" style="height:' + H + 'px"><svg class="road" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" aria-hidden="true"><path class="rd" d="' + d + '"/></svg>' +
      list.map((s, i) => '<a class="stn' + (s.id === nx ? ' next' : '') + '" href="#/compass/' + s.id + '" style="right:' + (W - pts[i][0]) + 'px;top:' + (pts[i][1] + 34) + 'px" data-x="' + pts[i][0] + '" data-y="' + pts[i][1] + '"><span class="pin">' + ST.ic(s.ic) + (done(s.id) ? '<span class="tick"></span>' : '') + '</span><b>' + esc(s.t) + '</b><small>' + esc(s.sub) + '</small>' + (done(s.id) ? '<span class="sr">أتممتُها</span>' : s.id === nx ? '<span class="sr">المحطة المقترحة</span>' : '') + '</a>').join('') + '</div>';
  }
  const rose = '<svg class="rose" viewBox="0 0 132 132" aria-hidden="true"><circle cx="66" cy="66" r="58" fill="none" stroke="var(--pen)" stroke-width="2.5"/><circle cx="66" cy="66" r="47" fill="none" stroke="var(--line2)" stroke-width="1.2" stroke-dasharray="2 7"/><path d="M66 4v13M66 115v13M4 66h13M115 66h13" stroke="var(--pen)" stroke-width="2.5" stroke-linecap="round"/><g class="ndl"><path d="M66 22L76 66H56Z" fill="var(--amber)" stroke="var(--pen)" stroke-width="2" stroke-linejoin="round"/><path d="M66 110L76 66H56Z" fill="var(--paper)" stroke="var(--pen)" stroke-width="2" stroke-linejoin="round"/></g><circle cx="66" cy="66" r="5" fill="var(--pen)"/></svg>';
  ST.views.compass = a => {
    if (a[0] && !TR[a[0]]) return station(a[0]);
    const n = STN.filter(s => done(s.id)).length, nx = nextId(), goTr = a[0], T = tracks();
    const leadT = (STN.length <= 12 ? nSt(STN.length) + ' محطة' : STN.length + ' محطة') + ' في ' + (T.length === 3 ? 'ثلاثة مسارات' : 'مسارين') + ': ' + T.map(t => nSt(STN.filter(s => s.tr === t).length) + (t === 'g' ? ' لمهارات التعلّم' : t === 's' ? ' لمهارات المادتين' : ' للاستعداد للاختبار')).join('، و') + '.';
    return {
      title: 'البوصلة',
      html: '<section class="sec"><div class="wrap"><div class="maph"><div><p class="eyebrow">رحلة مهارات التعلّم</p><h1 class="h1" style="font-size:clamp(32px,6vw,54px)"><span class="ul">البوصلة</span></h1><p class="lead">' + leadT + ' في كل محطة مهارة ونصائحها، وتمرين أجرّبه على دروسي.</p><p style="margin-top:10px;color:var(--ink2)" role="status">' + (n ? 'أتممتُ ' + n + ' من ' + STN.length + '.' : 'لم أبدأ بعد.') + (nx ? ' البوصلة تشير إلى «' + esc(STN.find(s => s.id === nx).t) + '»، وأختار ما أشاء.' : ' أتممتُ الرحلة كلها؛ أعود إلى أي محطة متى احتجت.') + '</p></div>' + rose + '</div><div id="maps"></div></div></section>',
      init(root) {
        const box = $('#maps', root), ndl = $('.ndl', root), roseEl = $('.rose', root);
        const point = el => { if (!el) return; const r = roseEl.getBoundingClientRect(), p = $('.pin', el).getBoundingClientRect(); const ang = Math.atan2((p.left + p.width / 2) - (r.left + r.width / 2), -((p.top + p.height / 2) - (r.top + r.height / 2))) * 180 / Math.PI; ndl.style.transform = 'rotate(' + ang.toFixed(1) + 'deg)'; };
        let W0 = 0;
        const draw = () => { const W = Math.round(box.clientWidth); if (!W || Math.abs(W - W0) < 8) return; const first = !W0; W0 = W; box.innerHTML = T.map(t => '<h2 class="trail" id="trail-' + t + '">' + TR[t] + '</h2>' + roadHTML(STN.filter(s => s.tr === t), W, nx)).join(''); setTimeout(() => point($('.stn.next', box) || $('.stn', box)), 60);
          if (first && goTr) { const h = $('#trail-' + goTr, box); if (h) setTimeout(() => { try { window.scrollTo(0, h.getBoundingClientRect().top + window.scrollY - 86); } catch (e) { } }, 30); } };
        draw(); let rt0 = 0; const ro = new ResizeObserver(() => { clearTimeout(rt0); rt0 = setTimeout(draw, 140); }); ro.observe(box); ST._leave = () => ro.disconnect();
        box.addEventListener('pointerover', e => { const s = e.target.closest('.stn'); if (s) point(s); });
        box.addEventListener('focusin', e => { const s = e.target.closest('.stn'); if (s) point(s); });
        box.addEventListener('pointerleave', () => point($('.stn.next', box)));
      }
    };
  };

  /* ---------- المحطة ---------- */
  const PICKS = ['key', 'idea', 'lantern', 'target', 'flag', 'gem', 'heart-faith', 'scale', 'book-open', 'mushaf', 'clock', 'hourglass', 'treasure', 'seedling', 'palm', 'sun', 'crescent', 'mosque', 'prayer-rug', 'dua', 'charity', 'checklist', 'magnifier', 'footsteps', 'summit', 'lock', 'bell', 'puzzle', 'warning', 'award-shield', 'chat', 'cooperate'];
  function lessonSelect(need) {
    const D = ST.D(), opts = [];
    D.lessons.forEach(l => l.parts.forEach((p, i) => {
      const hasQ = (p.v || []).some(v => v.m && v.ay), hasH = (p.h || []).some(h => /«[^»]{12,}»/.test(h.t)), hasE = (p.v || []).length + (p.h || []).length > 0;
      if ((need === 'q' && !hasQ) || (need === 'h' && !hasH) || (need === 'e' && !hasE)) return;
      if (typeof need === 'function' && !need(p, l, D)) return;
      opts.push('<option value="' + p.id + '"' + (S.last === l.id && i === 0 ? ' selected' : '') + '>' + esc(l.t) + esc(ST.partLabel(l, i)) + (need === 'q' && p.hz ? ' · ' + esc(p.hz.l) : '') + '</option>');
    }));
    return opts.length ? '<label class="lb" for="stL">أختار درسًا</label><select class="field" id="stL">' + opts.join('') + '</select>' : '';
  }
  function station(id) {
    const s = STN.find(x => x.id === id); if (!s) return { title: 'البوصلة', html: '<div class="wrap sec"><h1 class="h2">لم أجد هذه المحطة</h1><p><a href="#/compass">أعود إلى البوصلة</a></p></div>' };
    const idx = STN.indexOf(s), nx = STN[idx + 1], sel = s.nosel ? '' : lessonSelect(s.need), mine = STN.filter(x => x.tr === s.tr);
    return {
      title: s.t,
      html: '<section class="sec"><div class="wrap" style="max-width:820px">' + ST.back('#/compass', 'البوصلة') + '<p class="eyebrow">' + TR[s.tr] + ' · المحطة ' + (mine.indexOf(s) + 1) + ' من ' + mine.length + '</p><h1 class="h2" style="display:flex;align-items:center;gap:14px;margin:4px 0 14px">' + ST.ic(s.ic, 46) + '<span>' + esc(s.t) + '</span></h1>' +
        '<div class="stp"><p class="big" style="font-size:clamp(20px,2.8vw,25px)">' + esc(s.one) + '</p><div><span class="note" style="--r:-2deg">لماذا تنفع؟</span><p class="why">' + esc(s.why) + '</p></div>' +
        '<div><h2 class="h3" style="margin-bottom:4px">كيف أفعلها؟</h2><ol class="how">' + s.how.map(h => '<li><span>' + esc(h) + '</span></li>').join('') + '</ol></div>' +
        (s.tips && s.tips.length ? '<div class="tips"><h2 class="h3">نصائح وإرشادات</h2><ul>' + s.tips.map(t => '<li>' + esc(t) + '</li>').join('') + '</ul></div>' : '') +
        '<div class="try" id="try"><h3>' + ST.ic('target') + 'أجرّبها الآن: ' + esc(s.tryT) + '</h3>' + (s.tip ? '<p>' + esc(s.tip) + '</p>' : '') + (s.kind === 'plan' || s.nosel ? '' : sel || '<p>لا درس في صفي يناسب هذه المحطة الآن.</p>') + '<div id="tryB" style="margin-top:14px"></div></div><div id="tryP" class="tryp" hidden></div>' +
        '<p><span class="tagA">عادتي</span> <b style="margin-inline-start:10px">' + esc(s.habit) + '</b></p>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;border-top:1px solid var(--line);padding-top:18px"><button class="btn ' + (done(id) ? 'sec' : 'pri') + '" id="stDone" aria-pressed="' + done(id) + '">' + (done(id) ? '<span class="tick"></span>أتممتُها' : 'جرّبتُها وأتممتُ المحطة') + '</button>' + (nx ? '<a class="btn qt" href="#/compass/' + nx.id + '">المحطة التالية: ' + esc(nx.t) + ' ←</a>' : '<a class="btn qt" href="#/compass">أعود إلى الخريطة ←</a>') + '</div></div></div></section>',
      init(root) {
        const D = ST.D(), tb = $('#tryB', root), selEl = $('#stL', root), cur = () => selEl ? D.part[selEl.value] : null;
        const stamp = () => { ST.sub('st')[id] = Date.now(); ST.save(); const b = $('#stDone', root); b.className = 'btn sec'; b.setAttribute('aria-pressed', 'true'); b.innerHTML = '<span class="tick"></span>أتممتُها'; };
        $('#stDone', root).onclick = () => { if (done(id)) { delete S.st[id]; ST.save(); ST.route(); } else { stamp(); ST.toast('أتممتُ محطة «' + s.t + '»'); } };
        const K = {
          quiz() { const o = cur(); tb.innerHTML = '<a class="btn pri" href="#/bag/' + o.l.id + '/tree/' + (o.i + 1) + '/quiz">' + ST.ic('brain') + 'أختبر نفسي في شجيرته</a>'; },
          hifz() { const o = cur(); if (!o) return; tb.innerHTML = '<a class="btn pri" href="#/bag/' + o.l.id + '/hifz/' + (o.i + 1) + '">' + ST.ic(s.ic) + 'أفتح «أحفظ» لهذا الدرس</a>'; },
          cornell() { tb.innerHTML = '<button class="btn pri" data-go>' + ST.ic('print') + 'أطبع ورقة ملاحظاتي</button>'; },
          space() {
            const o = cur(), R = S.rev || {}, r = R[o.p.id], f = d => ST.dayName(d) + ' ' + d.slice(5).split('-').reverse().join('/');
            tb.innerHTML = (r ? '<div class="out">موعد مراجعته القادم: <b>' + f(r.due) + '</b>. تظهر في «يومي» حين يحين.</div>' : '<button class="btn pri" data-go>' + ST.ic('calendar') + 'أجدول مراجعته</button><p style="margin-top:10px">مواعيده المقترحة: بعد يومين (' + f(ST.addDays(2)) + ')، ثم بعد أسبوع، ثم بعد ثلاثة أسابيع. كلما أنضجتُ شجيرته انتقل إلى الموعد التالي.</p>');
          },
          icons() {
            const o = cur(), U = (S.ic || {})[o.p.id] || {};
            tb.innerHTML = o.p.ax.map((a, k) => '<div style="margin-top:12px"><p style="color:var(--chalk)"><b>' + (k + 1) + '. ' + esc(a.n) + '</b></p><div class="icpick" role="radiogroup" aria-label="رمز المحور ' + (k + 1) + '">' + [a.ic].concat(PICKS.filter(x => x !== a.ic)).slice(0, 16).map(n => '<button role="radio" data-k="' + k + '" data-ic="' + n + '" aria-checked="' + ((U[k] || a.ic) === n) + '" aria-pressed="' + ((U[k] || a.ic) === n) + '" aria-label="رمز">' + ST.ic(n) + '</button>').join('') + '</div></div>').join('') + '<p style="margin-top:14px"><a class="btn sec" href="#/bag/' + o.l.id + '/tree/' + (o.i + 1) + '">أرى شجيرتي برموزي</a></p>';
          },
          explain() {
            const o = cur(), key = 'ex:' + o.p.id, v = (S.notes || {})[key] || '';
            tb.innerHTML = '<label class="lb" for="exT">أشرح فكرة هذا الدرس في جملة أو جملتين</label><textarea class="field" id="exT" data-note="' + key + '" placeholder="بعبارتي، كأني أشرح لأخي الأصغر">' + esc(v) + '</textarea><p style="margin-top:10px"><button class="btn pri" data-go>أقارن بفكرة الدرس</button></p><div id="exO"></div>';
          },
          plan() {
            const p = S.plan || {};
            tb.innerHTML = '<div style="display:grid;gap:12px;max-width:520px"><div><label class="lb" for="plW">إذا</label><input class="field" id="plW" value="' + esc(p.when || '') + '" placeholder="صلّيتُ العصر"></div><div><label class="lb" for="plA">فسوف</label><input class="field" id="plA" value="' + esc(p.what || '') + '" placeholder="أراجع درس اليوم بالاسترجاع عشرين دقيقة"></div><div><label class="lb" for="plP">في</label><input class="field" id="plP" value="' + esc(p.where || '') + '" placeholder="غرفتي"></div><p><button class="btn pri" data-go>أحفظ خطتي</button></p></div><div id="plO"></div>';
          },
          evidence() {
            const o = cur(), key = 'ev:' + o.p.id, n = (S.notes || {})[key] || {}, refs = (o.p.v || []).map(v => v.l).concat((o.p.h || []).map(h => h.s));
            tb.innerHTML = '<div style="display:grid;gap:12px"><div><label class="lb" for="evC">القول: حكم أو فكرة من الدرس</label><input class="field" id="evC" value="' + esc(n.c || '') + '" placeholder="أكتبه بعبارتي"></div><div><label class="lb" for="evR">الدليل من نصوص الدرس</label><select class="field" id="evR">' + refs.map((r, i) => '<option value="' + i + '"' + (n.r === i ? ' selected' : '') + '>' + esc(r) + '</option>').join('') + '</select></div><div id="evT"></div><div><label class="lb" for="evW">وجه الدلالة: كيف يدل النص على القول؟</label><textarea class="field" id="evW" placeholder="لأن النص…">' + esc(n.w || '') + '</textarea></div><p><button class="btn pri" data-go>أحفظ بطاقتي</button> <a class="btn sec" href="#/bag/' + o.l.id + '/sum/' + (o.i + 1) + '">أقارن بخلاصة الدرس</a></p></div>';
            const show = () => { const i = +$('#evR', tb).value, v = (o.p.v || [])[i], h = (o.p.h || [])[i - (o.p.v || []).length]; $('#evT', tb).innerHTML = '<div class="out">' + (v ? '<span class="q">' + esc(v.t) + '</span>' : h ? esc(h.t) : '') + '</div>'; };
            $('#evR', tb).onchange = show; show();
          },
          act() {
            const o = cur(), a = S.act || {}, v = o.p.val;
            tb.innerHTML = v && v.b.length ? '<p>قيمة الدرس: <b style="color:var(--chalk)">' + esc(v.n) + '</b></p><div class="chips" role="radiogroup" aria-label="عمل هذا الأسبوع" style="flex-direction:column;align-items:flex-start;margin-top:8px">' + v.b.map(b => '<button class="chip" role="radio" style="text-align:start;height:auto" data-act="' + esc(b) + '" aria-checked="' + (a.t === b) + '" aria-pressed="' + (a.t === b) + '">' + esc(b) + '</button>').join('') + '</div>' + (a.t ? '<p style="margin-top:14px"><button class="btn sec" data-done aria-pressed="' + !!a.done + '">' + (a.done ? 'تمّ هذا الأسبوع' : 'فعلتُه هذا الأسبوع') + '</button></p>' : '') : '<p>لا قيمة مسجلة لهذا الدرس. أختار درسًا آخر.</p>';
          }
        };
        /* تمارين المحطات الجديدة (st-skills.js): تُرسم في السبورة tb، وأسئلتها في الورقة tp تحتها */
        const tp = $('#tryP', root), leaves = [], X = { s, id, tb, tp, root, D, cur, stamp, onLeave: f => leaves.push(f) };
        ST._leave = () => { leaves.splice(0).forEach(f => { try { f(); } catch (e) { } }); };
        const paint = () => { leaves.splice(0).forEach(f => { try { f(); } catch (e) { } }); tb.onclick = tb.oninput = tb.onchange = null; tp.hidden = true; tp.innerHTML = '';
          if (s.kind !== 'plan' && !s.nosel && !cur()) { tb.innerHTML = ''; return; } if (K[s.kind]) K[s.kind](); else if (ST.SK && ST.SK[s.kind]) ST.SK[s.kind](X); };
        if (selEl) selEl.onchange = paint; paint();
        tb.addEventListener('input', e => { const n = e.target.closest('[data-note]'); if (n) { ST.sub('notes')[n.dataset.note] = n.value; ST.save(); } });
        tb.addEventListener('click', e => {
          const t = e.target, o = cur(); if (!K[s.kind]) return;
          const ib = t.closest('[data-ic]'); if (ib) { const I = ST.sub('ic'), u = I[o.p.id] || (I[o.p.id] = {}); u[+ib.dataset.k] = ib.dataset.ic; ST.save(); $$('[data-k="' + ib.dataset.k + '"]', tb).forEach(x => { x.setAttribute('aria-checked', x === ib); x.setAttribute('aria-pressed', x === ib); }); stamp(); return; }
          const ab = t.closest('[data-act]'); if (ab) { S.act = { t: ab.dataset.act, l: o.l.id, done: false, ts: Date.now() }; ST.save(); stamp(); return paint(); }
          if (t.closest('[data-done]')) { S.act.done = !S.act.done; ST.save(); return paint(); }
          if (!t.closest('[data-go]')) return;
          if (s.kind === 'cornell') { ST.print(ST.bag.printable.cornell(o)); stamp(); }
          else if (s.kind === 'space') { const R = ST.sub('rev'); o.l.parts.forEach(p => { if (!R[p.id]) R[p.id] = { step: -1, due: ST.addDays(2) }; }); ST.save(); stamp(); paint(); }
          else if (s.kind === 'explain') { $('#exO', tb).innerHTML = '<div class="out"><b>فكرة الدرس كما في خلاصته:</b><br>' + rt(o.p.big) + '</div><p style="margin-top:8px">أقارن: هل أصبتُ المعنى؟ وما الذي نقصني؟ ثم أعدّل شرحي.</p>'; if (($('#exT', tb).value || '').trim().length > 8) stamp(); }
          else if (s.kind === 'plan') { const w = $('#plW', tb).value.trim(), a2 = $('#plA', tb).value.trim(), p2 = $('#plP', tb).value.trim(); if (!w || !a2) { $('#plO', tb).innerHTML = '<div class="out">أكتب «إذا» و«فسوف» أولًا.</div>'; return; } S.plan = { when: w, what: a2, where: p2 }; ST.save(); $('#plO', tb).innerHTML = '<div class="out"><b>خطتي:</b> إذا ' + esc(w) + ' فسوف ' + esc(a2) + (p2 ? ' في ' + esc(p2) : '') + '. أجدها في «يومي».</div>'; stamp(); }
          else if (s.kind === 'evidence') { ST.sub('notes')['ev:' + o.p.id] = { c: $('#evC', tb).value, r: +$('#evR', tb).value, w: $('#evW', tb).value }; ST.save(); ST.toast('حفظتُ بطاقة الدليل في جهازي'); if ($('#evW', tb).value.trim().length > 5) stamp(); }
        });
      }
    };
  }
})();
