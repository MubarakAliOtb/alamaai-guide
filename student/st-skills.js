/* «دليل الطالب الألمعي» — المهارات الدراسية والاستعداد للاختبار (v163). يضيف إلى البوصلة (st-compass.js):
   - نصائح وإرشادات لمحطات مهارات التعلّم الست الأولى.
   - أربع محطات لمهارات المذاكرة، ولكل واحدة تمرينها: «أركّز» (جلسة بمؤقّت)، و«أقرأ بسؤال» (أسئلتي على محاور الدرس)،
     و«أسأل: لماذا؟» (أعلّل معلومات من الدرس)، و«أعرف ما أعرف» (أقدّر ثقتي ثم أتحقق).
   - مسار «أستعدّ للاختبار» بست محطات: خطة المراجعة بتاريخ الاختبار، والاختبار التجريبي، وطريقة كل نوع من الأسئلة،
     وليلة الاختبار وصباحه، وفي قاعة الاختبار (توزيع الوقت والتنفّس الهادئ)، وبعد الاختبار (تصنيف الأخطاء).
   المحتوى مما ثبت نفعه في أبحاث التعلّم: مهمة واحدة في الجلسة، والقراءة بسؤال، والتعليل، ومعايرة الثقة بالاختبار،
   والمراجعة الموزعة، واختبار النفس، والنوم الكافي، وتحليل الأخطاء. لا ذكر لأنماط التعلّم ولا لما شاع بلا دليل.
   الأسئلة كلها من دروس الصف (st-q.js)، ولا يُكتب هنا نص شرعي: لا آية ولا حديث ولا دعاء بلفظه.
   كل ما يكتبه الطالب ويعلّمه يبقى في جهازه وحده، ولا نقاط ولا ترتيب بين أحد. */
(function () {
  'use strict';
  const ST = window.ST, esc = ST.esc, rt = ST.rt, $ = ST.$, $$ = ST.$$, S = ST.S, STN = ST.STATIONS, K = ST.SK = ST.SK || {};
  if (!STN) return;
  const Q = () => ST.Q, still = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const whyOK = q => Q().memOK(q) && String(q.why || '').trim().length >= 25;
  const part = (D, p, l) => (D.banks[p.bk] || []).map(q => Object.assign({ _l: l.id, _t: l.t, k: q.t }, q));

  /* ---------- نصائح وإرشادات للمحطات الست الأولى ---------- */
  const TIPS = {
    recall: ['أسترجع بالكتابة أو بصوتي، لا في نفسي فقط؛ ففي النفس أظن أني أعرف.', 'ما أخطئ فيه ثم أصحّحه يثبت؛ فالخطأ في أثناء الاسترجاع جزء من التعلّم.', 'صعوبة الاسترجاع علامة أن ذاكرتي تعمل، لا علامة ضعف.'],
    space: ['أراجع الدرس قبل أن يغيب عني، لا بعد أن أنساه كله.', 'عشر دقائق اليوم وعشر بعد يومين خير من ساعة واحدة متصلة.', 'ليلة الاختبار للمراجعة الخفيفة، لا للبداية.'],
    notes: ['ملاحظة قصيرة بكلماتي خير من صفحة منقولة.', 'أترك فراغًا في الورقة لأضيف ما أفهمه لاحقًا.', 'أراجع ورقتي في اليوم نفسه، ولو خمس دقائق.'],
    symbol: ['رمز بسيط أرسمه بيدي خير من صورة جميلة لا تذكّرني بشيء.', 'رمز واحد للمحور يكفي؛ كثرة الرموز تشتّت.', 'أسأل نفسي: لماذا اخترتُ هذا الرمز لهذا المحور؟'],
    explain: ['إن لم أجد من أشرح له شرحتُ لنفسي بصوت مسموع.', 'أضرب مثالًا من حياتي؛ فالمثال يكشف هل فهمتُ.', 'ما لا أستطيع شرحه ببساطة أعود إليه في كتابي.'],
    plan: ['أبدأ بخطة صغيرة أنجح فيها، ثم أزيد.', 'أربط المذاكرة بوقت ثابت في يومي، كما بعد صلاة العصر.', 'إن فاتتني جلسة عدتُ في التي بعدها، ولم أترك الخطة.']
  };
  STN.forEach(s => { if (TIPS[s.id]) s.tips = TIPS[s.id]; });

  /* ---------- أربع محطات لمهارات المذاكرة ---------- */
  const MORE = [
    { id: 'focus', tr: 'g', t: 'أركّز', ic: 'focus', sub: 'مهمة واحدة في الجلسة', nosel: true, kind: 'focus',
      one: 'أذاكر مهمة واحدة في جلسة قصيرة، وأُبعد ما يشتّتني قبل أن أبدأ.',
      why: 'الانتقال بين المذاكرة والهاتف يقطع التفكير، والعودة إلى التركيز بعد كل انقطاع تأخذ وقتًا وجهدًا. جلسة قصيرة بلا انقطاع تنجز أكثر من ساعة مشتّتة.',
      how: ['أجهّز مكاني: كتابي ودفتري وقلمي وماء، ولا شيء غيرها.', 'أضع الهاتف في غرفة أخرى، أو أغلق إشعاراته.', 'أكتب مهمة واحدة واضحة لهذه الجلسة.', 'أذاكر عشرين دقيقة، ثم أستريح خمس دقائق بعيدًا عن الشاشة.'],
      tips: ['إن شرد ذهني أعدتُه بهدوء إلى المهمة، وكتبتُ ما خطر لي في ورقة جانبية أعود إليها بعد الجلسة.', 'أبدأ بالأصعب وأنا في أول نشاطي.', 'الراحة القصيرة جزء من المذاكرة: أقوم وأتحرك وأشرب ماء.'],
      habit: 'قبل كل جلسة: الهاتف بعيد، والمهمة مكتوبة.', tryT: 'جلسة تركيز بمؤقّت' },
    { id: 'read', tr: 'g', t: 'أقرأ بسؤال', ic: 'read-page', sub: 'أسأل قبل أن أقرأ', kind: 'read', need: p => (p.ax || []).length >= 2,
      one: 'قبل أن أقرأ الدرس أتصفّح عناوينه وأحوّل كل عنوان إلى سؤال، ثم أقرأ لأجد جوابه.',
      why: 'من يقرأ وهو يبحث عن جواب ينتبه أكثر ويتذكر أكثر ممن يمرّ بعينه على السطور.',
      how: ['أتصفّح الدرس: عناوينه، ونصوصه الشرعية، وما كُتب بخط بارز، والأسئلة في آخره.', 'أحوّل كل عنوان إلى سؤال: ما؟ ولماذا؟ وكيف؟ وما الدليل؟', 'أقرأ فقرة فقرة لأجيب عن سؤالي.', 'أغلق الكتاب وأجيب عن أسئلتي بعبارتي، ثم أراجع ما تعثّرتُ فيه.'],
      tips: ['أسئلة آخر الدرس خريطة لما يهمّ فيه: أقرؤها أولًا.', 'لا أظلّل في القراءة الأولى؛ أظلّل بعد أن أفهم، وأقلّل.', 'إن لم أستطع الجواب بعبارتي فأنا لم أفهم بعد.'],
      habit: 'لا أقرأ درسًا قبل أن أكتب أسئلتي عليه.', tryT: 'أكتب أسئلتي على محاور درس' },
    { id: 'why', tr: 'g', t: 'أسأل: لماذا؟', ic: 'question', sub: 'أربط الجديد بما أعرف', kind: 'why', need: (p, l, D) => part(D, p, l).filter(whyOK).length >= 2,
      one: 'لا أكتفي بحفظ المعلومة، بل أسأل: لماذا كانت كذلك؟ وكيف ترتبط بما أعرفه؟',
      why: 'المعلومة التي أعرف سببها وأربطها بغيرها تثبت أطول من التي أحفظها مفردة.',
      how: ['أقرأ معلومة أو حكمًا من الدرس.', 'أسأل: لماذا؟ وما الحكمة؟ وما الدليل؟', 'أجيب بعبارتي أولًا، ثم أتحقق من كتابي.', 'أربطها بما سبق: تشبه ماذا؟ وتختلف عن ماذا؟'],
      tips: ['ما كان سببه نصًّا شرعيًّا أذكره من كتابي، ولا أعلّل الأحكام برأيي.', 'سؤال «علّل» في الاختبار هو هذه المهارة نفسها.', 'إن لم أجد السبب في كتابي سألتُ معلمي.'],
      habit: 'مع كل معلومة جديدة: لماذا؟', tryT: 'أعلّل معلومات من درس' },
    { id: 'calib', tr: 'g', t: 'أعرف ما أعرف', ic: 'glasses', sub: 'أقدّر ثم أتحقق', kind: 'calib', need: (p, l, D) => part(D, p, l).filter(Q().closedOK).length >= 5,
      one: 'قبل أن أجيب أقدّر: هل أنا متأكد؟ ثم أتحقق، فأعرف أين أحتاج المراجعة حقًّا.',
      why: 'الشعور بأني «فاهم» يخدع كثيرًا، خاصة بعد قراءة الدرس مباشرة. من يختبر تقديره يوجّه وقته إلى ما يحتاجه فعلًا.',
      how: ['أقرأ السؤال بلا كتاب.', 'أقدّر ثقتي: متأكد، أو متردد، أو أخمّن.', 'أجيب، ثم أتحقق من الجواب.', 'ما كنتُ متأكدًا منه وأخطأتُ فيه أبدأ به مراجعتي.'],
      tips: ['«قرأتُه فأعرفه» ليست دليلًا؛ الدليل أن أجيب بلا كتاب.', 'أراجع بحسب نتيجتي، لا بحسب شعوري.', 'ما أصبتُ فيه وأنا أخمّن يحتاج مراجعة أيضًا.'],
      habit: 'قبل أن أقول «أعرفه»: أختبر نفسي.', tryT: 'أقدّر ثقتي ثم أتحقق' }
  ];
  /* ---------- مسار «أستعدّ للاختبار» ---------- */
  const EXAM = [
    { id: 'xplan', tr: 'x', t: 'أبني خطة مراجعتي', ic: 'date', sub: 'من اليوم إلى يوم الاختبار', nosel: true, kind: 'xplan',
      one: 'أوزّع دروس الاختبار على الأيام الباقية، وأعود إلى كل درس أكثر من مرة قبل يوم الاختبار.',
      why: 'المراجعة الموزعة على أيام أثبت من مذاكرة ليلة واحدة، والخطة المكتوبة تريحني من سؤال «بماذا أبدأ؟» كل يوم.',
      how: ['أعرف من معلمي موعد الاختبار والدروس الداخلة فيه.', 'أوزّع الدروس على الأيام، وأبدأ بما أجده أصعب.', 'أجعل لكل درس عودة ثانية بعد أيام من مراجعته الأولى.', 'أترك اليوم الأخير لمراجعة خفيفة، ثم أنام مبكرًا.'],
      tips: ['أراجع بالاسترجاع والأسئلة، لا بإعادة القراءة.', 'خطة أستطيع تنفيذها خير من خطة مثالية أتركها: جلسات قصيرة كل يوم.', 'إن فاتني يوم نقلتُ مهامه إلى أقرب يوم، ولم أترك الخطة.'],
      habit: 'أفتح خطتي كل يوم، وأعلّم ما أنجزتُه.', tryT: 'أبني خطتي بتاريخ اختباري' },
    { id: 'xmock', tr: 'x', t: 'أختبر نفسي أولًا', ic: 'stopwatch', sub: 'اختبار تجريبي قبل الحقيقي', nosel: true, kind: 'xmock',
      one: 'قبل الاختبار بأيام أحلّ اختبارًا تجريبيًّا بلا كتاب، ثم أراجع ما أخطأتُ فيه.',
      why: 'اختبار النفس يثبّت ما أعرفه، ويكشف ما لا أعرفه وأنا ما زلت أملك وقتًا لإصلاحه. وهو يعوّدني جوّ الاختبار فيقلّ توتري.',
      how: ['أختار دروس الاختبار كلها، وأخلط مستويات الأسئلة.', 'أغلق الكتاب، وأجيب كأني في القاعة.', 'أصحّح، وأكتب قائمة بما أخطأتُ فيه.', 'أراجع قائمتي، ثم أعيد الاختبار بعد يومين.'],
      tips: ['نتيجة التجريبي ليست حكمًا عليّ؛ هي خريطة لما بقي.', 'أخلط الدروس: الاختبار لا يرتّب أسئلته على ترتيب الكتاب.', 'أسئلة «علّل» و«استدل» أجيب عنها كتابةً، لا في نفسي.'],
      habit: 'قبل كل اختبار: تجريبي واحد على الأقل.', tryT: 'أجهّز اختباري التجريبي' },
    { id: 'xtypes', tr: 'x', t: 'أعرف كيف أجيب', ic: 'question-answer', sub: 'لكل نوع من الأسئلة طريقته', nosel: true, kind: 'xtypes',
      one: 'أقرأ السؤال كاملًا وأعرف ماذا يطلب بالضبط، ثم أجيب بطريقة نوعه.',
      why: 'درجات كثيرة تضيع في أسئلة يعرف الطالب جوابها، لأنه لم يقرأ المطلوب جيدًا، أو أجاب عن غير ما سُئل.',
      how: ['أقرأ السؤال كله قبل أن أكتب، وأضع خطًّا تحت فعل الطلب: اذكر، علّل، قارن، استدل.', 'أنتبه لكلمات النفي والاستثناء: «ليس»، و«ما عدا»، و«لا».', 'أجيب عن المطلوب فقط، وبعدده: إن طُلب اثنان كتبتُ اثنين.', 'أراجع إجابتي قبل أن أنتقل.'],
      tips: ['الدليل أضبط لفظه من كتابي في مراجعتي، حتى لا أتردد فيه يوم الاختبار.', 'لا أترك سؤالًا بلا جواب: أكتب ما أعرفه منه.', 'خطي الواضح وترتيب إجابتي يُظهران ما أعرف.'],
      habit: 'خط تحت فعل الطلب في كل سؤال.', tryT: 'أتدرّب على نوع من الأسئلة' },
    { id: 'xnight', tr: 'x', t: 'ليلة الاختبار وصباحه', ic: 'sunrise', sub: 'نوم كافٍ وبداية هادئة', nosel: true, kind: 'xnight',
      one: 'ليلة الاختبار للمراجعة الخفيفة والنوم، لا لمذاكرة ما لم أذاكره.',
      why: 'النوم الكافي يثبّت ما ذاكرتُه ويصفّي ذهني، والسهر ليلة الاختبار يضعف التركيز والتذكر في الغد.',
      how: ['أراجع ملخصاتي وقائمة ما أخطأتُ فيه مراجعة خفيفة، ولا أبدأ درسًا جديدًا.', 'أجهّز أدواتي من الليل.', 'أنام مبكرًا نومًا كافيًا.', 'في الصباح: أصلي الفجر، وأفطر، وأصل مبكرًا بلا استعجال.'],
      tips: ['لا أقارن ما ذاكرتُه بما ذاكره زملائي قبل الدخول؛ ذلك يزيد التوتر ولا يزيد العلم.', 'أدعو الله وأتوكل عليه، وقد أخذتُ بالأسباب.', 'قليل من التوتر طبيعي، ويعين على الانتباه.'],
      habit: 'ليلة الاختبار: مراجعة خفيفة، ثم نوم مبكر.', tryT: 'قائمتي لليلة والصباح' },
    { id: 'xroom', tr: 'x', t: 'في قاعة الاختبار', ic: 'desk-student', sub: 'أتصفّح ثم أوزّع وقتي ثم أراجع', nosel: true, kind: 'xroom',
      one: 'أبدأ بهدوء: أقرأ التعليمات، وأمرّ على الورقة كلها، وأوزّع وقتي، ثم أبدأ بما أعرفه.',
      why: 'دقيقتان للتصفح توفّران أكثر منهما: أعرف حجم الورقة، فلا يسرقني سؤال واحد، ولا يفاجئني آخرها.',
      how: ['أسمّي الله، وأكتب بياناتي، وأقرأ التعليمات.', 'أتصفّح الورقة كلها: كم سؤالًا؟ وما درجة كل سؤال؟', 'أبدأ بما أعرفه، وأضع علامة عند ما يحتاج تفكيرًا لأعود إليه.', 'أترك آخر الوقت للمراجعة: هل أجبتُ عن كل سؤال، وعن كل مطلوب فيه؟'],
      tips: ['إن توقّف ذهني: أتنفّس بهدوء، وأنتقل إلى سؤال آخر ثم أعود.', 'أغيّر جوابي إذا وجدتُ سببًا واضحًا لخطئه، ولا أغيّره لمجرد القلق.', 'لا أخرج قبل أن أراجع، ولو بقي وقت طويل.'],
      habit: 'أتصفّح الورقة كلها قبل أن أكتب أول جواب.', tryT: 'أوزّع وقت اختباري، وأتدرّب على التنفّس الهادئ' },
    { id: 'xafter', tr: 'x', t: 'بعد الاختبار', ic: 'results', sub: 'أخطائي تدلّني على طريقي', nosel: true, kind: 'xafter',
      one: 'حين تعود ورقتي أصنّف أخطائي: لماذا أخطأتُ في كل واحد منها؟ ثم أغيّر طريقتي بحسب الجواب.',
      why: 'الدرجة تخبرني أين وصلت، وتحليل الأخطاء يخبرني ماذا أغيّر. من يكتفي بالنظر إلى الدرجة يكرر أخطاءه نفسها.',
      how: ['أصحّح كل خطأ، وأكتب صوابه.', 'أصنّف سبب كل خطأ: لم أذاكره، أو ذاكرتُه ونسيتُه، أو لم أفهم المطلوب، أو تسرّعت.', 'أعدّ أخطاء كل صنف.', 'أغيّر عادة واحدة بحسب أكثر الأصناف.'],
      tips: ['الخطأ معلومة عن طريقة مذاكرتي، لا حكم على قدرتي.', 'ما لم أفهم سبب خطئي فيه أسأل عنه معلمي.', 'ما أخطأتُ فيه اليوم قد يعود في اختبار قادم: أضيفه إلى مراجعتي.'],
      habit: 'بعد كل اختبار: ورقة «لماذا أخطأت؟».', tryT: 'أصنّف أخطاء آخر اختبار' }
  ];
  const at = STN.findIndex(s => s.id === 'plan');
  if (!STN.some(s => s.id === 'focus')) { STN.splice(at + 1, 0, ...MORE); EXAM.forEach(s => STN.push(s)); }

  /* ---------- أدوات مشتركة ---------- */
  const fdate = d => ST.dayName(d) + ' ' + +d.slice(8) + '/' + +d.slice(5, 7);
  const dd = (a, b) => Math.round((Date.parse(a + 'T12:00:00') - Date.parse(b + 'T12:00:00')) / 864e5);
  const inDays = n => n <= 0 ? 'اليوم' : n === 1 ? 'غدًا' : n === 2 ? 'بعد يومين' : 'بعد ' + ST.cnt(n, 'يوم', 'يومين', 'أيام', 'يومًا');
  const ck = (attr, v, on, t) => '<button type="button" class="sk-c" ' + attr + '="' + v + '" aria-pressed="' + !!on + '"><i aria-hidden="true"></i><span>' + t + '</span></button>';
  const chips = (attr, list, cur, lbl) => '<div class="chips" role="radiogroup" aria-label="' + lbl + '">' + list.map(x => '<button type="button" class="chip" role="radio" aria-checked="' + (cur === x[0]) + '" aria-pressed="' + (cur === x[0]) + '" ' + attr + '="' + x[0] + '">' + x[1] + '</button>').join('') + '</div>';
  const pick = (root, attr, b) => $$('[' + attr + ']', root).forEach(c => { c.setAttribute('aria-checked', c === b); c.setAttribute('aria-pressed', c === b); });
  const paper = (x, html) => { x.tp.hidden = false; x.tp.innerHTML = '<div class="card sk-p">' + html + '</div>'; try { x.tp.scrollIntoView({ block: 'nearest' }); } catch (e) { } };

  /* ================= أركّز: قائمة تجهيز، ثم جلسة بمؤقّت أعدّ فيها كم مرة أعدتُ ذهني ================= */
  const FCK = ['الهاتف في غرفة أخرى أو صامت', 'أمامي كتابي ودفتري وقلمي فقط', 'عندي ماء', 'أعرف مهمتي في هذه الجلسة'];
  K.focus = x => {
    const F = ST.sub('fx'); let min = [10, 15, 20].includes(F.m) ? F.m : 15, timer = 0;
    const setup = () => { x.tb.innerHTML = '<p>أجهّز مكاني أولًا، ثم أبدأ جلسة واحدة لمهمة واحدة.</p><div class="sk-ck" role="group" aria-label="قبل أن أبدأ">' + FCK.map((t, i) => ck('data-xck', i, 0, t)).join('') + '</div>' +
      '<label class="lb" for="fxT" style="margin-top:14px">مهمتي في هذه الجلسة</label><input class="field" id="fxT" maxlength="90" value="' + esc(F.t || '') + '" placeholder="أراجع محاور درس … بالاسترجاع">' +
      '<p class="lb" style="margin-top:14px">مدة الجلسة</p>' + chips('data-xm', [[10, '10 دقائق'], [15, '15 دقيقة'], [20, '20 دقيقة']], min, 'مدة الجلسة') +
      '<p style="margin-top:16px"><button type="button" class="btn pri" data-xgo>' + ST.ic('focus') + 'أبدأ الجلسة</button></p>' + (F.n ? '<p style="margin-top:8px">أتممتُ حتى الآن ' + ST.cnt(F.n, 'جلسة تركيز واحدة', 'جلستي تركيز', 'جلسات تركيز', 'جلسة تركيز') + '.</p>' : ''); };
    const run = () => { const total = Math.round(((ST._dbg && ST._dbg.min) || min) * 60000), t0 = Date.now(), C = 2 * Math.PI * 52; let back = 0, done = false;
      const task = (F.t || '').trim();
      x.tb.innerHTML = '<div class="sk-tm"><svg viewBox="0 0 120 120" role="img" aria-label="المؤقّت"><circle cx="60" cy="60" r="52" class="bg"/><circle cx="60" cy="60" r="52" class="fg" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="0" transform="rotate(-90 60 60)"/><text x="60" y="61" text-anchor="middle" dominant-baseline="middle" id="fxC"></text></svg>' +
        '<div class="sk-tx"><p class="sk-task">' + (task ? 'مهمتي: <b>' + esc(task) + '</b>' : 'مهمة واحدة حتى ينتهي الوقت.') + '</p><p>كلما شرد ذهني أعدتُه إلى المهمة، وضغطتُ الزر.</p>' +
        '<p class="sk-acts"><button type="button" class="btn sec" data-xbk>شرد ذهني فأعدتُه · <b id="fxB">0</b></button><button type="button" class="btn qt" data-xend>أنهي الجلسة</button></p></div></div>';
      const tick = () => { const left = Math.max(0, total - (Date.now() - t0)), s = Math.ceil(left / 1000); $('#fxC', x.tb).textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); $('.fg', x.tb).setAttribute('stroke-dashoffset', (C * (1 - left / total)).toFixed(1)); if (left <= 0) end(true); };
      const end = full => { if (done) return; done = true; clearInterval(timer); const mins = Math.max(1, Math.round(Math.min(total, Date.now() - t0) / 60000));
        if (full) { F.n = (F.n || 0) + 1; F.last = Date.now(); ST.save(); x.stamp(); }
        x.tb.innerHTML = '<div class="out"><b>' + (full ? 'أتممتُ جلسة ' + ST.cnt(min, 'دقيقة', 'دقيقتين', 'دقائق', 'دقيقة') + '.' : 'أنهيتُ الجلسة بعد ' + ST.cnt(mins, 'دقيقة', 'دقيقتين', 'دقائق', 'دقيقة') + ' من ' + min + '.') + '</b><br>' +
          (back ? 'أعدتُ ذهني إلى المهمة ' + ST.cnt(back, 'مرة واحدة', 'مرتين', 'مرات', 'مرة') + '. إعادة الذهن هي تمرين التركيز نفسه.' : 'لم أسجّل شرودًا في هذه الجلسة.') + (full ? ' أستريح الآن خمس دقائق بعيدًا عن الشاشة.' : ' في المرة القادمة أجرّب جلسة أقصر وأتمّها.') + '</div><p style="margin-top:12px"><button type="button" class="btn sec" data-xnew>جلسة أخرى</button></p>'; };
      timer = setInterval(tick, 250); tick(); x.onLeave(() => clearInterval(timer));
      x.tb.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.xbk != null) { back++; $('#fxB', x.tb).textContent = back; } else if (b.dataset.xend != null) end(false); else if (b.dataset.xnew != null) { setup(); bind(); } };
    };
    const bind = () => { x.tb.oninput = e => { if (e.target.id === 'fxT') { F.t = e.target.value; ST.save(); } };
      x.tb.onclick = e => { const b = e.target.closest('button'); if (!b) return;
        if (b.dataset.xck != null) return b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
        if (b.dataset.xm) { min = +b.dataset.xm; F.m = min; ST.save(); return pick(x.tb, 'data-xm', b); }
        if (b.dataset.xgo != null) run(); }; };
    setup(); bind();
  };

  /* ================= أقرأ بسؤال: سؤال على كل محور قبل القراءة، ثم مفاتيح المحاور للمقارنة ================= */
  K.read = x => {
    const o = x.cur(), N = ST.sub('notes'), key = 'rq:' + o.p.id, V = N[key] || {};
    const pts = a => (a.pts || []).slice(0, 3).map(p => '<li>' + rt(p.t || p.h || '') + '</li>').join('');
    x.tb.innerHTML = '<p>هذه عناوين محاور الدرس. قبل أن أقرأ أكتب سؤالًا على كل محور، ثم أكشف مفاتيحها وأقارن.</p>' +
      o.p.ax.map((a, k) => '<div class="sk-ax"><label class="lb" for="rq' + k + '"><b>' + (k + 1) + '. ' + esc(a.n) + '</b></label><input class="field" id="rq' + k + '" data-xq="' + k + '" maxlength="140" value="' + esc(V[k] || '') + '" placeholder="سؤالي: ما…؟ لماذا…؟ كيف…؟ ما الدليل…؟"><div class="out" data-xo="' + k + '" hidden>' + (a.key ? 'مفتاح المحور: <b>' + esc(a.key) + '</b>' : '') + '<ul>' + pts(a) + '</ul></div></div>').join('') +
      '<p style="margin-top:14px"><button type="button" class="btn pri" data-xrev>أكشف مفاتيح المحاور وأقارن</button> <a class="btn sec" href="#/bag/' + o.l.id + '/sum/' + (o.i + 1) + '">أقرأ خلاصة الدرس</a></p><div id="skO"></div>';
    x.tb.oninput = e => { const i = e.target.dataset.xq; if (i == null) return; (N[key] = N[key] || {})[i] = e.target.value; ST.save(); };
    x.tb.onclick = e => { if (!e.target.closest('[data-xrev]')) return; const n = $$('[data-xq]', x.tb).filter(i => i.value.trim().length > 4).length;
      if (!n) { $('#skO', x.tb).innerHTML = '<div class="out">أكتب سؤالًا واحدًا على الأقل قبل أن أكشف.</div>'; return; }
      $$('[data-xo]', x.tb).forEach(d => { d.hidden = false; }); $('#skO', x.tb).innerHTML = '<div class="out"><b>أقارن:</b> هل يجيب كل محور عن سؤالي؟ ما لم يُجب عنه أبحث عنه في كتابي، أو أسأل عنه معلمي.</div>'; if (n >= 2) x.stamp(); };
  };

  /* ================= أسأل: لماذا؟ — معلومة من الدرس أعلّلها، ثم أكشف الشرح وأقارن ================= */
  K.why = x => {
    const o = x.cur(), items = Q().shuffle(part(x.D, o.p, o.l).filter(whyOK)).slice(0, 3); let i = 0, got = 0;
    const fact = q => { const a = String(q.opts[q.a]).replace(/[.؛،]\s*$/, ''); return q.q.replace(/\s+$/, '') + ' ' + a + '.'; };
    x.tb.innerHTML = '<p>' + ST.cnt(items.length, 'معلومة واحدة', 'معلومتان', 'معلومات', 'معلومة') + ' من الدرس. أعلّل كل واحدة بعبارتي، ثم أكشف شرحها وأقارن.</p><p style="margin-top:10px"><button type="button" class="btn pri" data-xgo>أبدأ</button></p><div id="skO"></div>';
    const show = () => { const q = items[i];
      paper(x, '<p class="pq-h"><span class="lv">' + (i + 1) + ' من ' + items.length + '</span>من درس: ' + esc(o.l.t) + '</p><div class="sk-q"></div><div class="qacts"><span></span><button type="button" class="btn pri" data-xnx hidden></button></div>');
      Q().ask($('.sk-q', x.tp), { k: 'open', q: fact(q), a: q.why }, { label: 'لماذا؟ أعلّل بعبارتي', rev: 'أكشف الشرح', revT: 'الشرح كما في درسي', rateQ: 'هل أصبتُ السبب؟', rates: [['أصبتُه', 1], ['قاربتُه', .5], ['لم أعرفه', 0]],
        done(r) { got += r.ok; const b = $('[data-xnx]', x.tp); b.hidden = false; b.textContent = i + 1 >= items.length ? 'أنتهي' : 'المعلومة التالية'; } }); };
    x.tb.onclick = e => { if (e.target.closest('[data-xgo]')) { i = 0; got = 0; show(); } };
    x.tp.onclick = e => { if (!e.target.closest('[data-xnx]')) return; i++; if (i < items.length) return show();
      x.tp.hidden = true; x.tp.innerHTML = ''; x.stamp(); $('#skO', x.tb).innerHTML = '<div class="out"><b>علّلتُ ' + (Number.isInteger(got) ? got : got.toFixed(1).replace('.', ',')) + ' من ' + items.length + '.</b> ما لم أعرف سببه أعود إليه في كتابي: المعلومة التي أعرف سببها لا أنساها بسهولة.</div>'; try { x.tb.scrollIntoView({ block: 'nearest' }); } catch (er) { } };
  };

  /* ================= أعرف ما أعرف: أقدّر ثقتي قبل كل جواب، ثم أقارن تقديري بنتيجتي ================= */
  const CONF = [[2, 'متأكد'], [1, 'متردد'], [0, 'أخمّن']];
  K.calib = x => {
    const o = x.cur(), B = Q().shuffle(part(x.D, o.p, o.l).filter(Q().closedOK)).slice(0, 5); let i = 0, R = [];
    x.tb.innerHTML = '<p>خمسة أسئلة من الدرس. قبل كل جواب أقدّر ثقتي، ثم أرى: هل كان تقديري في محله؟</p><p style="margin-top:10px"><button type="button" class="btn pri" data-xgo>أبدأ</button></p><div id="skO"></div>';
    const show = () => { const it = B[i]; let conf = null;
      paper(x, '<p class="pq-h"><span class="lv">' + (i + 1) + ' من ' + B.length + '</span>أقرأ السؤال، ثم أقدّر ثقتي قبل أن أجيب</p><div class="sk-cf"><p class="sk-cq" id="skC">ثقتي في جواب هذا السؤال:</p>' + chips('data-xcf', CONF, null, 'ثقتي في جوابي') + '</div><div class="sk-q"></div><div class="qacts"><span></span><button type="button" class="btn pri" data-xnx hidden></button></div>');
      const host = $('.sk-q', x.tp); Q().ask(host, it, { done(r) { R.push({ c: conf, ok: r.ok === 1 }); Q().note(it, r.ok === 1); ST.save(); const b = $('[data-xnx]', x.tp); b.hidden = false; b.textContent = i + 1 >= B.length ? 'أرى تقديري' : 'التالي'; } });
      /* لا يُقبل الجواب قبل تقدير الثقة */
      host.addEventListener('click', e => { if (conf == null && e.target.closest('[data-o]')) { e.stopPropagation(); const c = $('#skC', x.tp); c.textContent = 'أقدّر ثقتي أولًا، ثم أجيب:'; c.classList.add('on'); try { c.scrollIntoView({ block: 'center' }); } catch (er) { } } }, true);
      x.tp.onclick = e => { const c = e.target.closest('[data-xcf]'); if (c) { if (conf != null) return; conf = +c.dataset.xcf; pick(x.tp, 'data-xcf', c); $$('[data-xcf]', x.tp).forEach(b => { b.disabled = true; }); const q = $('#skC', x.tp); q.textContent = 'قدّرتُ ثقتي، وأجيب الآن.'; q.classList.remove('on'); return; }
        if (e.target.closest('[data-xnx]')) { i++; if (i < B.length) return show(); fin(); } };
    };
    const fin = () => { x.tp.hidden = true; x.tp.innerHTML = ''; x.stamp();
      const n = (sure, ok) => R.filter(r => (r.c === 2) === sure && r.ok === ok).length, row = (v, t, d) => v ? '<li><b>' + v + '</b> <span>' + t + '</span><small>' + d + '</small></li>' : '';
      const bad = n(true, false);
      $('#skO', x.tb).innerHTML = '<div class="out"><b>تقديري ونتيجتي في ' + ST.cnt(R.length, 'سؤال واحد', 'سؤالين', 'أسئلة', 'سؤالًا') + ':</b><ul class="sk-cal">' +
        row(n(true, true), 'متأكد وأصبت', 'معرفة ثابتة.') + row(bad, 'متأكد وأخطأت', 'أبدأ به مراجعتي: ظننتُ أني أعرفه.') + row(n(false, true), 'غير متأكد وأصبت', 'أعرفه ولا أثق به بعد: يحتاج استرجاعًا آخر ليثبت.') + row(n(false, false), 'غير متأكد وأخطأت', 'تقديري في محله: يحتاج مذاكرة.') +
        '</ul>' + (bad ? 'ما أخطأتُ فيه يعود إليّ أولًا في «أتدرّب» من حقيبة الدرس.' : 'لم أخطئ في شيء كنتُ متأكدًا منه: تقديري قريب من الواقع في هذا الدرس.') + '</div><p style="margin-top:12px"><a class="btn sec" href="#/bag/' + o.l.id + '/tree/' + (o.i + 1) + '/quiz">أتدرّب على هذا الدرس</a></p>'; try { x.tb.scrollIntoView({ block: 'nearest' }); } catch (er) { } };
    x.tb.onclick = e => { if (e.target.closest('[data-xgo]')) { i = 0; R = []; show(); } };
  };

  /* ================= أبني خطة مراجعتي: توزيع دروس الاختبار على الأيام، مرور أول ثم عودة ثانية ================= */
  const week = D => { const t = Date.parse(D.start); if (isNaN(t)) return 0; const w = Math.floor((Date.now() - t) / 6048e5) + 1; return w >= 1 && w < (D.weeks || []).length ? w : 0; };
  const examLessons = (D, sub, sc) => { const w = week(D); return D.lessons.filter(l => l.s === sub && !/مراجعة/.test(l.dom) && (sc !== 'wk' || !w || l.wk <= w)); };
  function days(xp, D) {
    const L = (xp.order || []).map(id => D.byId[id]).filter(Boolean), ds = []; let d = xp.start; while (d < xp.date && ds.length < 60) { ds.push(d); d = ST.addDays(1, d); } if (!ds.length) ds.push(xp.start);
    const n = ds.length, T = ds.map(() => []), light = n >= 3 ? n - 1 : -1, W = light >= 0 ? n - 1 : n, f = W >= 4 ? Math.ceil(W * .6) : W;
    L.forEach((l, i) => T[Math.min(f - 1, Math.floor(i * f / L.length))].push({ k: 'a', l }));
    if (W > f) { const s = W - f; L.forEach((l, i) => T[f + Math.min(s - 1, Math.floor(i * s / L.length))].push({ k: 'b', l })); }
    if (W >= 2) T[W - 1].push({ k: 'm' });
    if (light >= 0) T[light].push({ k: 'z' });
    return ds.map((d, i) => ({ d, t: T[i].map(t => Object.assign({ id: d + ':' + t.k + ':' + (t.l ? t.l.id : '') }, t)) }));
  }
  const TASK = { a: ['مراجعة أولى', 'شجيرته، ثم أتدرّب بلا كتاب'], b: ['عودة ثانية', 'أتدرّب، وأراجع ما أخطأتُ فيه'], m: ['اختبار تجريبي على دروس الاختبار كلها', 'ثم قائمة بما أخطأتُ فيه'], z: ['مراجعة خفيفة، ثم نوم مبكر', 'ملخصاتي وقائمة ما أخطأتُ فيه، ولا درس جديد'] };
  const taskHref = t => t.k === 'm' ? '#/compass/xmock' : t.k === 'z' ? '#/compass/xnight' : '#/bag/' + t.l.id;
  /* مهام اليوم من الخطة القائمة، لقسم «يومي» في الرئيسية */
  ST.xplan = { today() { const xp = S.xp, D = ST.D(); if (!xp || !D || xp.g !== S.g || !xp.date || xp.date < ST.day()) return null; const td = ST.day(), day = days(xp, D).find(x => x.d === td), done = xp.done || {};
    return { left: dd(xp.date, td), sub: xp.sub, all: day ? day.t.length : 0, todo: day ? day.t.filter(t => !done[t.id]).length : 0 }; } };
  K.xplan = x => {
    const D = x.D, td = ST.day(), subs = ['i', 'q'].filter(s => D.lessons.some(l => l.s === s)); let xp = S.xp && S.xp.g === S.g ? S.xp : null, edit = !xp;
    const form = () => { const sub = (xp && xp.sub) || subs[0], sc = (xp && xp.sc) || (week(D) ? 'wk' : 'all');
      return '<div class="sk-f"><div><label class="lb" for="xpD">موعد اختباري</label><input class="field" type="date" id="xpD" min="' + td + '" value="' + (xp && xp.date >= td ? xp.date : '') + '"></div>' +
        (subs.length > 1 ? '<div><p class="lb">المادة</p>' + chips('data-xs', subs.map(s => [s, ST.subName(s)]), sub, 'المادة') + '</div>' : '') +
        '<div><p class="lb">الدروس الداخلة في الاختبار</p>' + chips('data-xc', (week(D) ? [['wk', 'ما درستُه حتى هذا الأسبوع']] : []).concat([['all', 'كل دروس الفصل']]), sc, 'الدروس الداخلة') + '</div>' +
        '<p><button type="button" class="btn pri" data-xmk>' + ST.ic('date') + 'أبني خطتي</button>' + (xp ? ' <button type="button" class="btn qt" data-xcancel>أترك خطتي كما هي</button>' : '') + '</p><div id="skO"></div><p>أسأل معلمي عن الدروس الداخلة في الاختبار؛ فإن اختلفت عن هذه القائمة راجعتُ بحسب ما حدّده.</p></div>'; };
    const plan = () => { const P = days(xp, D), done = xp.done || {}, left = dd(xp.date, td), nL = (xp.order || []).length, over = xp.date < td, all = P.reduce((a, d) => a + d.t.length, 0), nd = P.reduce((a, d) => a + d.t.filter(t => done[t.id]).length, 0), heavy = P.some(d => d.t.filter(t => t.k === 'a').length > 4);
      return '<div class="xp-h"><p><b>اختباري في ' + esc(ST.subName(xp.sub)) + ': ' + fdate(xp.date) + '</b><br>' + (over ? 'مضى موعد هذه الخطة.' : inDays(left) + ' · ' + ST.cnt(nL, 'درس واحد', 'درسان', 'دروس', 'درسًا') + ' · أنجزتُ ' + nd + ' من ' + all) + '</p><button type="button" class="btn qt sm" data-xedit>' + (over ? 'خطة جديدة' : 'أعدّل') + '</button></div>' +
        (over ? '<p><a class="btn sec" href="#/compass/xafter">أصنّف أخطاء اختباري</a></p>' : '') + (heavy && !over ? '<p>الأيام قليلة والدروس كثيرة: أكتفي في كل درس بشجيرته وأسئلته، وأبدأ بما أخطأتُ فيه.</p>' : '') +
        '<ol class="xp">' + P.map(d => '<li class="xp-d' + (d.d === td ? ' now' : d.d < td ? ' past' : '') + '"><h4>' + (d.d === td ? 'اليوم · ' : '') + fdate(d.d) + '</h4>' + (d.t.length ? '<ul>' + d.t.map(t => '<li><button type="button" class="sk-c" data-xt="' + t.id + '" aria-pressed="' + !!done[t.id] + '" aria-label="أنجزتُها"><i aria-hidden="true"></i></button><a href="' + taskHref(t) + '"><b>' + TASK[t.k][0] + (t.l ? ': ' + esc(t.l.t) : '') + '</b><small>' + TASK[t.k][1] + '</small></a></li>').join('') + '</ul>' : '<p>راحة.</p>') + '</li>').join('') +
        '<li class="xp-d exam"><h4>' + fdate(xp.date) + '</h4><p><b>يوم الاختبار.</b> <a href="#/compass/xroom">في قاعة الاختبار</a></p></li></ol>'; };
    const draw = () => { x.tb.innerHTML = edit ? form() : plan(); };
    x.tb.onclick = e => { const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.xs) return pick(x.tb, 'data-xs', b); if (b.dataset.xc) return pick(x.tb, 'data-xc', b);
      if (b.dataset.xedit != null) { edit = true; return draw(); } if (b.dataset.xcancel != null) { edit = false; return draw(); }
      if (b.dataset.xt) { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); xp.done = xp.done || {}; if (on) xp.done[b.dataset.xt] = 1; else delete xp.done[b.dataset.xt]; ST.save(); if (on) x.stamp(); return; }
      if (b.dataset.xmk != null) { const date = $('#xpD', x.tb).value, sb = $('[data-xs][aria-checked="true"]', x.tb), sub = sb ? sb.dataset.xs : subs[0], sc = ($('[data-xc][aria-checked="true"]', x.tb) || {}).dataset.xc;
        if (!date || date < td) { $('#skO', x.tb).innerHTML = '<div class="out">أختار موعد الاختبار أولًا: اليوم أو يومًا بعده.</div>'; return; }
        const M = S.quiz || {}, L = examLessons(D, sub, sc).map((l, i) => ({ l, i, m: ((M[l.id] || {}).miss || []).length })).sort((a, b) => b.m - a.m || a.i - b.i);
        if (!L.length) { $('#skO', x.tb).innerHTML = '<div class="out">لا دروس في هذا الاختيار. أجرّب «كل دروس الفصل».</div>'; return; }
        xp = S.xp = { g: S.g, date, sub, sc, start: td, order: L.map(v => v.l.id), done: {} }; ST.save(); edit = false; x.stamp(); draw(); ST.toast('بنيتُ خطة مراجعتي'); } };
    draw();
  };

  /* ================= أختبر نفسي أولًا: يجهّز «اختبر نفسك» كأنه الاختبار ================= */
  K.xmock = x => {
    const D = x.D, subs = ['i', 'q'].filter(s => D.lessons.some(l => l.s === s)); let sub = S.xp && S.xp.g === S.g && subs.includes(S.xp.sub) ? S.xp.sub : subs[0];
    x.tb.innerHTML = '<p>اختبار من عشرين سؤالًا متدرّجة المستوى، تتنوع صياغتها، والتصويب في آخره كما في القاعة.</p>' + (subs.length > 1 ? '<p class="lb" style="margin-top:12px">المادة</p>' + chips('data-xs', subs.map(s => [s, ST.subName(s)]), sub, 'المادة') : '') +
      '<p style="margin-top:16px"><button type="button" class="btn pri" data-xgo>' + ST.ic('stopwatch') + 'أفتح اختباري التجريبي</button></p><p style="margin-top:8px">قبل أن أبدأ: أغلق كتابي، وأُبعد هاتفي، وأجيب عن الأسئلة المفتوحة كتابةً.</p>';
    x.tb.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.xs) { sub = b.dataset.xs; return pick(x.tb, 'data-xs', b); }
      if (b.dataset.xgo != null) { const t = ST.sub('test'); t.o = t.o || {}; t.o.sel = t.o.sel || {}; t.o.sel[S.g] = { m: subs.length > 1 ? sub : 'all' }; t.o.lv = 'mix'; t.o.n = 20; t.o.fb = 'end'; ST.save(); x.stamp(); location.hash = '#/test'; } };
  };

  /* ================= أعرف كيف أجيب: طريقة كل نوع من الأسئلة، ثم سؤال من دروسي أتدرّب عليه ================= */
  const TYPES = [
    { id: 'mcq', t: 'اختيار من متعدد', how: ['أقرأ رأس السؤال، وأجيب في نفسي قبل أن أنظر في الخيارات.', 'أقرأ الخيارات كلها، وأستبعد ما أعلم خطأه.', 'أنتبه لـ«ليس» و«ما عدا» و«جميع ما سبق»: تقلب المطلوب.'] },
    { id: 'tf', t: 'صواب وخطأ', how: ['العبارة صحيحة إذا صحّت كلها؛ جزء خاطئ واحد يجعلها خاطئة.', 'أنتبه لكلمات التعميم: كل، ودائمًا، ولا… أبدًا.', 'إن طُلب التصويب صوّبتُ الجزء الخاطئ وحده.'] },
    { id: 'fill', t: 'أكمل', how: ['أقرأ الجملة كلها قبل أن أكمل.', 'أكتب الكلمة المحددة، لا شرحها.', 'أعيد قراءة الجملة بعد الإكمال: هل استقام معناها؟'] },
    { id: 'order', t: 'رتّب', how: ['أحدد الأول والأخير أولًا.', 'أرتّب ما بينهما خطوة خطوة.', 'أقرأ الترتيب كله من أوله لأتحقق.'] },
    { id: 'match', t: 'صِل', how: ['أبدأ بما أنا متأكد منه.', 'أعلّم ما استعملتُه، فيقلّ الباقي.', 'ما بقي أحسمه بالاستبعاد.'] },
    { id: 'why', t: 'علّل', rx: /^(?:علّل|علل|لماذا|ما الحكمة|ما سبب|بمَ تعلّل|بم تعلل)/, how: ['أبدأ جوابي بـ«لأنّ».', 'أذكر السبب، ولا أعيد صياغة السؤال.', 'إن كان السبب دليلًا من كتابي ذكرتُه.'] },
    { id: 'dal', t: 'استدل', rx: /استدل|استدلّ|ما الدليل|اذكر دليل|دليلًا|دلّل/, how: ['أكتب الدليل كما حفظتُه من كتابي.', 'أذكر مصدره كما في كتابي: السورة، أو راوي الحديث.', 'أبيّن في جملة: كيف يدل النص على المطلوب؟'] },
    { id: 'list', t: 'اذكر وعدّد', rx: /^(?:اذكر|عدّد|عدد|سمِّ|سمّ)\s|^ما (?:أنواع|أقسام|شروط|أركان|آداب|فوائد|ثمرات|أسباب|صفات|مظاهر)/, how: ['أكتب بالعدد المطلوب: لا أقل ولا أكثر.', 'كل بند في سطر، قصيرًا واضحًا.', 'أبدأ بما أنا متأكد منه.'] },
    { id: 'cmp', t: 'قارن', rx: /قارن|ما الفرق|فرّق بين|الفرق بين/, how: ['أرسم جدولًا: الطرفان في عمودين، ووجه المقارنة بينهما.', 'أذكر الوجه نفسه للطرفين معًا.', 'لا أكتب عن طرف واحد وأترك الآخر.'] }
  ];
  K.xtypes = x => {
    const D = x.D, B = [], ops = Q().opens(D, D.lessons); D.lessons.forEach(l => Q().bank(D, l).forEach(q => B.push(q)));
    const pool = ty => ty.rx ? ops.filter(q => ty.rx.test(q.q)) : B.filter(q => q.t === ty.id && (ty.id === 'order' ? Array.isArray(q.items) && q.items.length > 2 : ty.id === 'match' ? Array.isArray(q.pairs) && q.pairs.length > 1 : Q().closedOK(q)));
    /* في التدريب على طريقة النوع يُقدَّم ما ليس نصًّا قرآنيًّا متى وُجد منه ما يكفي */
    const plain = P => { const a = P.filter(q => !q.qr && !Q().UTHQ.test(q.q)); return a.length >= 3 ? a : P; };
    const T = TYPES.map(ty => ({ ty, P: plain(pool(ty)) })); let cur = null, n = 0;
    x.tb.innerHTML = '<p>أختار نوعًا، فأرى طريقة الإجابة عنه، ثم أتدرّب على سؤال منه من دروسي.</p>' + chips('data-xty', T.map(v => [v.ty.id, v.ty.t]), null, 'نوع السؤال') + '<div id="skO"></div>';
    const ask = () => { if (!cur.P.length) { x.tp.hidden = true; return; } const it = Q().shuffle(cur.P)[0];
      paper(x, '<p class="pq-h"><span class="lv">' + esc(cur.ty.t) + '</span>من درس: ' + esc(it._t || '') + '</p><div class="sk-q"></div><div class="qacts"><span></span><button type="button" class="btn sec" data-xnx hidden>سؤال آخر من هذا النوع</button></div>');
      Q().ask($('.sk-q', x.tp), it, { done(r) { n++; if (it.k !== 'open') { Q().note(it, r.ok === 1); ST.save(); } $('[data-xnx]', x.tp).hidden = false; x.stamp(); } }); };
    x.tb.onclick = e => { const b = e.target.closest('[data-xty]'); if (!b) return; pick(x.tb, 'data-xty', b); cur = T.find(v => v.ty.id === b.dataset.xty);
      $('#skO', x.tb).innerHTML = '<div class="out"><b>طريقة «' + esc(cur.ty.t) + '»</b><ol class="sk-how">' + cur.ty.how.map(h => '<li>' + esc(h) + '</li>').join('') + '</ol>' + (cur.P.length ? '' : 'لا سؤال من هذا النوع في دروسي الآن؛ أحفظ طريقته لأول اختبار.') + '</div>'; ask(); };
    x.tp.onclick = e => { if (e.target.closest('[data-xnx]')) ask(); };
  };

  /* ================= ليلة الاختبار وصباحه: قائمتان أعلّم بنودهما ================= */
  const NIGHT = [['الليلة', ['راجعتُ ملخصاتي مراجعة خفيفة', 'راجعتُ قائمة ما أخطأتُ فيه', 'جهّزتُ أقلامي وأدواتي', 'عرفتُ موعد الاختبار ومكانه', 'ضبطتُ المنبّه، ونمتُ مبكرًا']], ['الصباح', ['صلّيتُ الفجر', 'أفطرتُ', 'معي أدواتي وماء', 'وصلتُ مبكرًا', 'دعوتُ الله وتوكلتُ عليه']]];
  K.xnight = x => {
    const N = ST.sub('xn');
    const draw = () => { x.tb.innerHTML = '<p>أعلّم كل بند حين أنجزه. القائمة تبقى في جهازي، وأمسحها قبل كل اختبار جديد.</p><div class="sk-two">' + NIGHT.map((g, a) => '<div><h4 class="sk-h">' + g[0] + '</h4><div class="sk-ck" role="group" aria-label="' + g[0] + '">' + g[1].map((t, i) => ck('data-xn', a + '.' + i, N[a + '.' + i], t)).join('') + '</div></div>').join('') + '</div><p style="margin-top:14px"><a class="btn sec" href="#/sums">أفتح ملخصاتي</a> <button type="button" class="btn qt" data-xreset>أمسح القائمة لاختبار جديد</button></p>'; };
    x.tb.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.xreset != null) { Object.keys(N).forEach(k => delete N[k]); ST.save(); return draw(); }
      if (b.dataset.xn) { const on = b.getAttribute('aria-pressed') !== 'true'; if (on) N[b.dataset.xn] = 1; else delete N[b.dataset.xn]; ST.save(); b.setAttribute('aria-pressed', on); if (Object.keys(N).length >= 3) x.stamp(); } };
    draw();
  };

  /* ================= في قاعة الاختبار: توزيع الوقت، وتمرين التنفّس الهادئ ================= */
  K.xroom = x => {
    const R = ST.sub('xr'); let T = [40, 60, 90, 120].includes(R.t) ? R.t : 60, timer = 0;
    const mn = n => ST.cnt(n, 'دقيقة واحدة', 'دقيقتان', 'دقائق', 'دقيقة');
    const split = () => { const scan = T <= 45 ? 2 : T <= 90 ? 3 : 5, rev = Math.round(T * .12), ans = T - scan - rev, q = +R.q || 0, h = q > 0 ? Math.round(ans / q * 2) / 2 : 0, w = Math.floor(h);
      const per = !q ? '' : '<small>نحو ' + (w ? ST.cnt(w, 'دقيقة', 'دقيقتين', 'دقائق', 'دقيقة') + (h % 1 ? ' ونصف' : '') : 'نصف دقيقة') + ' للسؤال في المتوسط</small>';
      return '<ul class="sk-time"><li><span>التصفح وقراءة التعليمات</span><b>' + mn(scan) + '</b></li><li><span>الإجابة' + per + '</span><b>' + mn(ans) + '</b></li><li><span>المراجعة في آخر الوقت</span><b>' + mn(rev) + '</b></li></ul><p>السؤال الأعلى درجة يستحق وقتًا أكثر، وما يحتاج تفكيرًا أعود إليه بعد أن أنهي ما أعرفه.</p>'; };
    const draw = () => { x.tb.innerHTML = '<h4 class="sk-h">أوزّع وقتي</h4><p class="lb">زمن الاختبار</p>' + chips('data-xtm', [[40, '40 دقيقة'], [60, 'ساعة'], [90, 'ساعة ونصف'], [120, 'ساعتان']], T, 'زمن الاختبار') +
      '<label class="lb" for="xrQ" style="margin-top:12px">عدد الأسئلة إن عرفتُه</label><input class="field" id="xrQ" type="number" inputmode="numeric" min="1" max="99" value="' + (R.q || '') + '" style="max-width:140px">' +
      '<div class="out" id="xrO">' + split() + '</div><h4 class="sk-h" style="margin-top:22px">أتنفّس بهدوء</h4><p>إن توتّرتُ أو توقّف ذهني: خمسة أنفاس هادئة، الزفير فيها أطول من الشهيق.</p><div id="xrB"><p style="margin-top:10px"><button type="button" class="btn sec" data-xbr>أتدرّب دقيقة واحدة</button></p></div>'; };
    const breathe = () => { const box = $('#xrB', x.tb), IN = 4, OUT = 6, N = 5; let c = 0, ph = 'in', left = IN; clearInterval(timer);
      box.innerHTML = '<div class="sk-br' + (still() ? ' st' : '') + '" role="status" aria-live="polite"><i aria-hidden="true"></i><p><b id="brT"></b><span id="brN"></span></p><small id="brC"></small></div>';
      const el = $('.sk-br', box), paint = () => { $('#brT', box).textContent = ph === 'in' ? 'شهيق' : 'زفير'; $('#brN', box).textContent = left; $('#brC', box).textContent = 'النفَس ' + (c + 1) + ' من ' + N; el.classList.toggle('in', ph === 'in'); el.classList.toggle('out', ph === 'out'); };
      const fin = () => { clearInterval(timer); R.b = (R.b || 0) + 1; ST.save(); x.stamp(); box.innerHTML = '<div class="out"><b>أتممتُ خمسة أنفاس.</b> في القاعة أفعلها وأنا جالس، بلا صوت، ثم أعود إلى سؤالي.</div><p style="margin-top:10px"><button type="button" class="btn qt" data-xbr>أعيد التمرين</button></p>'; };
      paint(); requestAnimationFrame(() => el.classList.add('go'));
      timer = setInterval(() => { left--; if (left <= 0) { if (ph === 'in') { ph = 'out'; left = OUT; } else { c++; if (c >= N) return fin(); ph = 'in'; left = IN; } } paint(); }, (ST._dbg && ST._dbg.sec) || 1000); x.onLeave(() => clearInterval(timer)); };
    x.tb.oninput = e => { if (e.target.id !== 'xrQ') return; const v = Math.max(0, Math.min(99, Math.floor(+e.target.value || 0))); R.q = v || 0; ST.save(); $('#xrO', x.tb).innerHTML = split(); if (v) x.stamp(); };
    x.tb.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.xtm) { T = +b.dataset.xtm; R.t = T; ST.save(); pick(x.tb, 'data-xtm', b); $('#xrO', x.tb).innerHTML = split(); return x.stamp(); } if (b.dataset.xbr != null) breathe(); };
    draw();
  };

  /* ================= بعد الاختبار: أعدّ أخطائي بحسب سببها، فأعرف العادة التي أغيّرها ================= */
  const ERR = [['لم أذاكره', 'خطتي لم تبلغ كل الدروس. في المرة القادمة أبني خطتي أبكر، وأعلّم فيها كل درس.', 'xplan', 'أبني خطة مراجعتي'], ['ذاكرتُه ونسيتُه', 'ذاكرتُ بالقراءة، أو في يوم واحد. أراجع بالاسترجاع بلا كتاب، وأوزّع مراجعتي على أيام.', 'recall', 'أسترجع'],
    ['لم أفهم المطلوب', 'أتدرّب على أنواع الأسئلة، وأضع خطًّا تحت فعل الطلب قبل أن أجيب.', 'xtypes', 'أعرف كيف أجيب'], ['تسرّعتُ أو سهوت', 'أقرأ السؤال مرتين، وأترك آخر الوقت للمراجعة ولا أخرج قبلها.', 'xroom', 'في قاعة الاختبار']];
  K.xafter = x => {
    const E = ST.sub('xe'); if (!Array.isArray(E.c) || E.c.length !== 4) E.c = [0, 0, 0, 0];
    const draw = () => { const c = E.c, tot = c.reduce((a, b) => a + b, 0), mx = Math.max.apply(null, c), top = c.map((v, i) => i).filter(i => c[i] === mx && mx > 0);
      x.tb.innerHTML = '<p>أمرّ على أخطائي في ورقة الاختبار واحدًا واحدًا، وأزيد عدّاد سببه.</p><div class="sk-err">' + ERR.map((r, i) => '<div class="sk-er"><span>' + r[0] + '</span><div><button type="button" class="sk-pm" data-xe="' + i + '" data-d="-1" aria-label="أنقص ' + r[0] + '"' + (c[i] ? '' : ' disabled') + '>−</button><b aria-live="polite">' + c[i] + '</b><button type="button" class="sk-pm" data-xe="' + i + '" data-d="1" aria-label="أزيد ' + r[0] + '">+</button></div></div>').join('') + '</div>' +
        (tot ? '<div class="out"><b>' + ST.cnt(tot, 'خطأ واحد', 'خطآن', 'أخطاء', 'خطأً') + '، وأكثرها: ' + top.map(i => '«' + ERR[i][0] + '»').join(' و') + '.</b>' + top.map(i => '<p>' + ERR[i][1] + ' <a href="#/compass/' + ERR[i][2] + '" style="white-space:nowrap">محطة «' + ERR[i][3] + '» ←</a></p>').join('') + '</div><p style="margin-top:12px"><button type="button" class="btn qt" data-xreset>أمسح العدّادات لاختبار جديد</button></p>' : '<p style="margin-top:10px">لم أُدخل أخطاء بعد.</p>'); };
    x.tb.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.xreset != null) { E.c = [0, 0, 0, 0]; ST.save(); return draw(); }
      if (b.dataset.xe) { const i = +b.dataset.xe; E.c[i] = Math.max(0, Math.min(99, E.c[i] + +b.dataset.d)); ST.save(); draw(); if (E.c.some(v => v)) x.stamp(); const f = $('[data-xe="' + i + '"][data-d="' + b.dataset.d + '"]', x.tb); if (f && !f.disabled) try { f.focus({ preventScroll: true }); } catch (er) { } } };
    draw();
  };
})();
