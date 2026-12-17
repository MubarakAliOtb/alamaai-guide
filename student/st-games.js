/* «دليل الطالب الألمعي» — الألعاب: علبة أقراص تقف فيها الألعاب بكعوبها، والمختارة تخرج بغلافها وتحدّيها (v163؛ كانت رفّ أغلفة في v161).
   - الأغلفة مرسومة في st-covers.js. و«نداء المنارات» لعبة مستقلة في manarat/، و«ألعاب جماعية» و«ألعاب ذهنية» و«ألغاز ذهنية» من «متعة صفية» (أ. عمر خالد العتيبي) في fun/،
     وتُفتح بوضع الطالب (?st=1) فتعود روابطها إلى هذا الدليل.
   - هنا: شُهُب المعرفة، ورحلة البوم، وحصن اليقين، وبطاقات الذاكرة. والكلمات المتقاطعة في st-cw.js.
   - ألعاب دليل المعلم المنقولة (الكأس، والقمة، والديوانية، والخلية، والميدان، والشبكة، واكتشف الخطأ، وسباق الإجابات) في st-play.js، والمبارزة وشدّ الحبل في st-vs.js.
   كل الأسئلة من بنك دروس الصف (student/d/g*.json)، فلا يُكتب هنا سؤال ولا جواب.
   الضوابط كما في ألعاب الدليل: لا آية ولا حديث ولا نص منقول يتحرك أو يُلمس ليُفنَّد (تُستبعد أسئلة النص القرآني، وما في خياراته نص بين علامتين،
   وإكمال النص المنقول، وما يتوقف على خياراته كلها)، ولا يُزرع خطأ في عبارة فيها نص منقول، ولا حظّ ولا رهان، ولا ترتيب بين أحد:
   أفضل نتيجة للطالب نفسه تبقى في جهازه. والحكم بقلم واحد: صحّ وخطأ، بلا أخضر ولا أحمر.
   ما أخطأ فيه يظهر جوابه وسببه في الحال، ويعود إليه أولًا في «أتدرّب» من حقيبة درسه (سجل الأخطاء نفسه). */
(function () {
  'use strict';
  const ST = window.ST, esc = ST.esc, rt = ST.rt, $ = ST.$, $$ = ST.$$, S = ST.S;
  const UTHQ = /[\u0671\u06E1\u06DF-\u06ED]/, SCR = /[\uFD3E\uFD3F\u00AB\u00BB"\u201C\u201D]/, GAP = /\u2026|\.\.|\u2025/;
  const OPTDEP = /مما يأتي|مما يلي|ممّا يأتي|ممّا يلي|من الآتي|فيما يأتي|فيما يلي|الآتية|التالية|ما عدا|عدا واحد|جميع ما سبق|كل ما سبق|أيٌّ من|أيّ من|أي من|واحدة مما|واحد مما|ليس من|ليست من/;
  const ALLX = /جميع ما سبق|كل ما سبق|لا شيء مما سبق|جميع ما ذكر|كل ما ذكر/;
  /* الدالة نفسها في حقيبة الدرس: ما أخطأ فيه الطالب هنا يعود أولًا في «أتدرّب» */
  const hash = s => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const still = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const play = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg>';
  const nPts = n => n % 100 >= 3 && n % 100 <= 10 ? 'نقاط' : 'نقطة', nTry = n => n === 1 ? 'محاولة واحدة' : n === 2 ? 'محاولتان' : n + (n % 100 >= 3 && n % 100 <= 10 ? ' محاولات' : ' محاولة');
  const GM = () => { const g = ST.sub('gm'); g.best = g.best || {}; g.sc = g.sc || {}; g.np = g.np || {}; g.go = g.go || {}; if (![1, 2, 3].includes(+g.sp)) g.sp = 1; return g; };

  /* ---------- الألعاب ---------- */
  /* لكل لعبة: hook سطر التحدي على العلبة، و pl من يلعبها (1 وحدي، 2 مع زميل)، و kind محرّكها:
     motion/fort/pairs/cw في هذا الملف وst-cw.js، و play في st-play.js وst-vs.js (need أقل عدد من الأسئلة أو الفئات)، وبلا kind رابط خارجي. */
  const one = b => b + ' ' + nPts(b);
  const GAMES = [
    { id: 'manarat', name: 'نداء المنارات', tags: ['مغامرة ثلاثية الأبعاد'], pl: [1], cb: '#0A1226', href: '../manarat/', go: 'أفتح اللعبة',
      hook: 'سبع منارات مطفأة تنتظرني. هل أوقدها كلها؟',
      desc: 'مغامرة أجتاز فيها تحديات دروس صفّي فأوقد المنارات واحدة بعد واحدة، وفي ختامها شهادة أعرضها على معلمي.' },
    { id: 'cup', name: 'مسابقة الكأس', tags: ['مسابقة مراحل'], pl: [1], cb: '#101A4A', kind: 'play', need: 3, scope: false, go2: 'أفتح الخريطة',
      hook: 'كل درس مرحلة، وخلف البوابة الأخيرة كأس. كم نجمة أجمع في طريقي؟',
      desc: 'أتدرّج على دروس صفّي مرحلةً مرحلة: 80٪ تفتح المرحلة التالية، والإجابة الكاملة بثلاث نجوم. وتقدّمي محفوظ في جهازي.',
      how: ['كل درس مرحلة من عشرة أسئلة، وأبدأ من الأولى.', 'أفتح المرحلة التالية إذا أصبتُ 80٪ فأكثر، وأعيد أي مرحلة لأكمل نجومها.', 'بعد المراحل كلها: البوابة الأخيرة من 12 سؤالًا، والعبور بعشرة فأكثر.'] },
    { id: 'summit', name: 'سلّم القمة', tags: ['سلّم أسئلة'], pl: [1], cb: '#12208F', kind: 'play', need: 12, fmt: b => b >= 100 ? 'بلغتُ القمة' : 'الدرجة ' + Math.floor(b / 10),
      hook: 'عشر درجات بيني وبين القمة، ومعي حبلان فقط. هل أرفع الراية؟',
      desc: 'لكل درجة سؤال. الصواب يرفعني درجة، والخطأ يُنزلني إلى آخر مخيم ويأخذ حبل أمان. ومعي ثلاث وسائل مساعدة، كل واحدة مرة.',
      how: ['في الدرجتين الثالثة والسادسة مخيمان: من بلغ مخيمًا لم ينزل دونه.', 'الخطأ يستهلك حبل أمان، ومعي حبلان. والخطأ بعد نفادهما ينهي الصعود.', 'وسائلي ثلاث، كل واحدة مرة: أحذف من الخيارات، وفرصة ثانية، وأبدّل السؤال.'] },
    { id: 'diwan', name: 'ديوانية الأسئلة', tags: ['مسابقة فئات'], pl: [1, 2], cb: '#7A1D17', kind: 'play', need: 3, fmt: one,
      hook: 'ست فئات، وأغلى سؤال بستمئة. هل أجمع اللوحة كلها؟',
      desc: 'لوحة من مجالات منهجي: في كل فئة أسئلة بمئتين وأربعمئة وستمئة، وكلما ارتفعت القيمة ارتقى السؤال. ألعبها وحدي، أو أتحدى زميلي على الجهاز نفسه.',
      how: ['أختار فئة وقيمة، فيظهر سؤالها.', '200 بالخيارات، و400 ترتيب أو توصيل أو فراغات أو اكتشاف خطأ، و600 سؤال مفتوح يُحكم فيه بالإجابة النموذجية.', 'وحدي: معي ثلاث وسائل مساعدة. ومع زميلي: من أخطأ انتقل سؤاله إلى الآخر فرصةً واحدة.'] },
    { id: 'hive', name: 'خلية المعرفة', tags: ['وصل الخلايا'], pl: [1, 2], cb: '#8A5A00', kind: 'play', need: 8, fmt: b => b ? 'وصلتُ الجانبين وأُغلقت ' + b : 'وصلتُ الجانبين بلا خطأ',
      opt: [{ k: 'n', t: 'حجم اللوحة', v: [[4, '4×4 · سريعة'], [5, '5×5']] }],
      hook: 'كل خطأ يغلق خلية في طريقي. هل أصل الجانبين قبل أن ينقطع الطريق؟',
      desc: 'لوحة من خلايا سداسية، ولكل خلية سؤال. أصل يمين اللوحة بيسارها بخلايا متجاورة: الفوز بالمعرفة وحسن اختيار الطريق معًا.',
      how: ['أختار خلية فيظهر سؤالها، والجواب الصحيح يلوّنها بلوني.', 'وحدي: الخطأ يغلق الخلية، فإن انقطع كل طريق انتهت اللعبة.', 'مع زميلي: الأزرق يصل اليمين باليسار، والذهبي يصل الأعلى بالأسفل، ومن أخطأ انتقل سؤاله إلى الآخر.'] },
    { id: 'cw', name: 'الكلمات المتقاطعة', tags: ['كلمات متقاطعة'], pl: [1], cb: '#101A4A', kind: 'cw',
      hook: 'شبكة من كلمات دروسي تنتظر حروفها. في كم دقيقة أملؤها بلا مساعدة؟',
      desc: 'شبكة من كلمات دروسي: أقرأ التلميح أفقيًّا أو عموديًّا، وأكتب الكلمة حرفًا حرفًا حتى تمتلئ الشبكة.',
      how: ['ألمس مربعًا أبيض، فيظهر تلميح كلمته وتتلوّن مربعاتها.', 'أكتب الحروف من «الأحرف العربية» أسفل الشبكة، أو من لوحة جهازي.', 'أبدّل الاتجاه بالأسهم، أو بلمسة ثانية على المربع نفسه.'] },
    { id: 'meteor', name: 'شُهُب المعرفة', tags: ['آركيد'], pl: [1], cb: '#070B1C', kind: 'motion',
      hook: 'الشُّهُب تهبط، وواحد منها فقط يحمل الصواب. كم ألتقط قبل أن تبلغ الأرض؟',
      desc: 'خيارات السؤال تهبط شُهُبًا: ألمس الصحيح قبل أن يبلغ الأرض. لي ثلاث محاولات، وسلسلة الإصابات تزيد نقاطي.',
      how: ['أقرأ السؤال أعلى الساحة.', 'ألمس الخيار الصحيح قبل أن يبلغ الأرض.', 'إن فاتني جواب رأيتُ الصحيح وسببه، ثم أتابع.'] },
    { id: 'boat', name: 'رحلة البوم', tags: ['آركيد', 'من تراث الغوص'], pl: [1], cb: '#0E3E63', kind: 'motion',
      hook: 'البوم يشقّ الموج والبوابات تقترب. هل أوجّهه إلى الصواب في كل مرة؟',
      desc: 'بوابات بخيارات السؤال تقترب من البوم: أوجّهه إلى بوابة الجواب الصحيح قبل أن يبلغها، وأجمع اللآلئ.',
      how: ['أقرأ السؤال أعلى الساحة.', 'ألمس البوابة الصحيحة أو جهتها فيتجه البوم إليها، أو أستعمل الأسهم.', 'أغيّر وجهتي ما دامت البوابة لم تصل.'] },
    { id: 'fort', name: 'حصن اليقين', tags: ['تفكير ناقد'], pl: [1], cb: '#5C3A12', kind: 'fort',
      hook: 'عبارات تقترب من السور، وبينها خاطئة متخفّية. هل أكشفها كلها قبل أن تثبت؟',
      desc: 'عبارات من دروسي تقترب من السور: أفنّد الخاطئة بلمسة، وأترك الصحيحة تبلغه فتثبت فيه لبنة.',
      how: ['أقرأ العبارة وأحكم عليها قبل أن تبلغ السور.', 'الخاطئة ألمسها فأفنّدها.', 'الصحيحة أتركها تصل فتثبت لبنة في السور.'] },
    { id: 'tug', name: 'شدّ الحبل', tags: ['آركيد'], pl: [1, 2], cb: '#15161C', kind: 'play', need: 8, sp: true, fmt: b => 'شددتُه في ' + b + ' ثانية',
      hook: 'الآلي لا يتعب ولا يتوقف. هل أشدّ الحبل أسرع منه؟',
      desc: 'كل جواب صحيح يشدّ الحبل خطوة نحوي، والخطأ يوقفني ثانيتين. أتحدى الآلي وحدي، أو أتحدى زميلي: لكل واحد نصف الشاشة وأسئلته.',
      how: ['أجيب بأسرع ما أستطيع: كل صواب خطوة، وخمس خطوات تحسم الشدّ.', 'الخطأ يوقفني ثانيتين وأرى الصواب.', 'مع زميلي: نجلس متجاورين والجهاز أمامنا، ولكل واحد نصف الشاشة بلونه.'] },
    { id: 'duel', name: 'مبارزة السبورة', tags: ['مبارزة'], pl: [2], cb: '#12208F', kind: 'play', need: 7,
      hook: 'السؤال نفسه أمامي وأمام زميلي. من يلمس الصواب أولًا؟',
      desc: 'سبع جولات على شاشة واحدة: من لمس الجواب الصحيح أولًا أخذ الجولة، ومن أخطأ أُقفل نصفه فيها. فالسرعة وحدها لا تكفي.',
      how: ['نجلس متجاورين والجهاز أمامنا، ولكل واحد نصف الشاشة بلونه.', 'السؤال نفسه في النصفين: من لمس الصواب أولًا أخذ الجولة.', 'من لمس جوابًا خطأ أُقفل نصفه في هذه الجولة، وبقيت الفرصة لزميله.'] },
    { id: 'spot', name: 'اكتشف الخطأ', tags: ['تفكير ناقد'], pl: [1], cb: '#15161C', kind: 'play', need: 6, fmt: one,
      hook: 'جواب معروض أمامي: صحيح هو أم فيه خطأ؟ هل تخدعني عبارة تشبه الصواب؟',
      desc: 'عشرة بنود: أحكم على الجواب المعروض، وإن كان فيه خطأ صوّبتُه. نقطة للحكم الصائب، ونقطة للتصويب.',
      how: ['يظهر سؤال من دروسي ومعه جواب معروض.', 'أحكم: «الجواب صحيح» أم «فيه خطأ».', 'إن كشفتُ الخطأ اخترتُ الصواب من الخيارات.'] },
    { id: 'grid', name: 'شبكة الاستدعاء', tags: ['خمس دقائق'], pl: [1], cb: '#2D303B', kind: 'play', need: 6, fmt: one,
      hook: 'ست بطاقات، وأغلاها بلا خيارات ومع التعليل. ماذا بقي في ذاكرتي من الدرس؟',
      desc: 'مراجعة في خمس دقائق: بطاقة 100 بالخيارات، و200 من الذاكرة بلا خيارات، و300 من الذاكرة مع التعليل. ومن أخطأ لا يخسر شيئًا.',
      how: ['أختار بطاقة من الست.', 'في بطاقتي 200 و300 أجيب في نفسي، ثم أكشف الجواب وأحكم على نفسي.', 'ما فاتني يعود إليّ في مراجعتي القادمة.'] },
    { id: 'arena', name: 'ميدان التحدي', tags: ['أسئلة مفتوحة'], pl: [1, 2], cb: '#12208F', kind: 'play', need: 1, fmt: one,
      hook: 'أسئلة بلا خيارات، ودرجاتها ترتقي حتى التقويم والإبداع. إلى أي درجة يبلغ تفكيري؟',
      desc: 'لوحة أسئلة مفتوحة من دروسي بدرجات من 100 إلى 500. أجيب، ثم أكشف الإجابة النموذجية وأحكم على جوابي، أو يحكم زميلي.',
      how: ['لكل درس صف من الأسئلة، وكلما ارتفعت الدرجة ارتقى مستوى التفكير.', 'أجيب في نفسي أو كتابةً، ثم أكشف الإجابة النموذجية.', 'الحكم بالمعنى والدليل: الدرجة كاملة، أو نصفها لإجابة ناقصة.'] },
    { id: 'pairs', name: 'بطاقات الذاكرة', tags: ['ذاكرة ومطابقة'], pl: [1], cb: '#0C3532', kind: 'pairs',
      hook: 'البطاقات مقلوبة وذاكرتي هي الدليل. في كم محاولة أكشفها كلها؟',
      desc: 'أقلب بطاقتين فأطابق الكلمة بمعناها، حتى تنكشف البطاقات كلها بأقل عدد من المحاولات.',
      how: ['أقلب بطاقة، ثم بطاقة ثانية.', 'إن كانتا كلمة ومعناها بقيتا مكشوفتين.', 'وإلا انقلبتا، فأتذكر مكانهما.'] },
    { id: 'feud', name: 'سباق الإجابات', tags: ['تعداد من الذاكرة'], pl: [1], cb: '#0B3B36', kind: 'play', need: 3, fmt: one, has: D => (D.ff || []).length >= 3,
      hook: 'قائمة كاملة مخفية خلف السؤال. كم بندًا أستحضر قبل أن أكشفها؟',
      desc: 'سؤال «اذكر» أو «عدّد» من كتابي، وبنوده مخفية. أعدّدها من ذاكرتي، ثم أكشفها وأحتسب ما ذكرتُه.',
      how: ['أقرأ السؤال، وأعدّد بنوده في نفسي أو كتابةً.', 'أكشف البنود، وأضغط كل بند ذكرتُه بمعناه.', 'لكل بند نقاطه، وأجمع نقاط ما ذكرتُه في كل جولة.'] },
    { id: 'fgroup', name: 'ألعاب جماعية', tags: ['مع الأصدقاء والأهل', 'مجموعة'], cb: '#4E1436', href: '../fun/index.html?st=1#games', go: 'أفتح الألعاب', by: 'أ. عمر خالد العتيبي',
      hook: 'أكثر من مئة لعبة تجمعنا، بجهاز واحد أو بلا جهاز. بأيّها نبدأ جلستنا؟',
      desc: 'ألعاب كلامية وحركية وتمثيل ورسم وألعاب ورقية، ألعبها مع أصدقائي أو أهلي. ومعها بطاقات جاهزة للعرض، ومؤقت، ولوحة نقاط للفرق.' },
    { id: 'fbrain', name: 'ألعاب ذهنية', tags: ['ألعاب قصيرة'], pl: [1], cb: '#2A1E5C', href: '../fun/index.html?st=1#brain', go: 'أفتح الألعاب', by: 'أ. عمر خالد العتيبي',
      hook: 'أربع عشرة لعبة للذاكرة والانتباه والسرعة والمنطق. أيّها أُتقن أولًا؟',
      desc: 'ألعاب قصيرة تُلعب على الشاشة: ذاكرة وانتباه وسرعة ومنطق. استراحة تنشّط الذهن بين درس ودرس.' },
    { id: 'friddle', name: 'ألغاز ذهنية', tags: ['ألغاز'], pl: [1], cb: '#5A2A0E', href: '../fun/index.html?st=1#riddles', go: 'أفتح الألغاز', by: 'أ. عمر خالد العتيبي',
      hook: 'مئة لغز، ولكل لغز تلميح واحد. كم لغزًا أحلّ قبل أن أطلبه؟',
      desc: 'مئة لغز بالعربية بمستوياتها: كلمات ومنطق وأرقام وتفكير جانبي، ولكل لغز تلميح وإجابة.' }
  ];
  const list = D => GAMES.filter(g => !g.has || (D && g.has(D)));
  const byId = id => GAMES.find(g => g.id === id);
  const SPEED = [[1, 'هادئة'], [2, 'متوسطة'], [3, 'سريعة']];
  const cover = g => ST.cover ? ST.cover(g.id) : '';

  /* ---------- الأسئلة: من بنك كل درس، بالضوابط ---------- */
  const short = t => String(t).length <= 56;
  const cleanOpts = o => o.every(t => !SCR.test(t) && !UTHQ.test(t) && !ALLX.test(t) && short(t));
  function motionOK(q) {
    if (q.qr || UTHQ.test(q.q)) return false;
    if (q.t === 'tf') return !SCR.test(q.q);
    if ((q.t !== 'mcq' && q.t !== 'fill') || !Array.isArray(q.opts) || q.opts.length < 2) return false;
    if (SCR.test(q.q) && GAP.test(q.q)) return false;
    return !OPTDEP.test(q.q) && cleanOpts(q.opts);
  }
  const fortOK = q => motionOK(q) && !SCR.test(q.q) && !GAP.test(q.q);
  const pairOK = q => q.t === 'match' && !q.qr && Array.isArray(q.pairs) && q.pairs.length >= 3 && q.pairs.every(p => !UTHQ.test(p[0] + p[1]) && !SCR.test(p[0] + p[1]) && String(p[0]).length <= 30 && String(p[1]).length <= 58);
  function bank(D, l) { const seen = {}, out = []; l.parts.forEach(p => { if (p.bk && !seen[p.bk] && D.banks[p.bk]) { seen[p.bk] = 1; D.banks[p.bk].forEach(q => out.push(Object.assign({ _l: l.id, _t: l.t }, q))); } }); return out; }
  function lessonsOf(D, sc) { if (sc === 'all') return D.lessons; if (sc === 'i' || sc === 'q') return D.lessons.filter(l => l.s === sc); const l = D.byId[sc]; return l ? [l] : D.lessons; }
  function poolOf(kind, D, ls) {
    const all = []; ls.forEach(l => bank(D, l).forEach(q => all.push(q)));
    if (kind === 'cw') return ST.cw ? ST.cw.words(D, ls) : [];
    return all.filter(kind === 'pairs' ? pairOK : kind === 'fort' ? fortOK : motionOK);
  }
  const NEED = { motion: 4, fort: 6, pairs: 1, cw: 6 };
  /* ما أخطأ فيه الطالب من قبل يأتي أولًا */
  function ordered(pool) { const Q = S.quiz || {}, miss = new Set(); pool.forEach(q => ((Q[q._l] || {}).miss || []).forEach(h => miss.add(h))); const a = shuffle(pool); a.sort((x, y) => (miss.has(hash(y.q)) ? 1 : 0) - (miss.has(hash(x.q)) ? 1 : 0)); return a; }
  /* خيارات السؤال في الساحة: الصحيح وخياران خاطئان على الأكثر، و«صحيح/خطأ» لعبارة الصواب والخطأ */
  function optsOf(q) {
    if (q.t === 'tf') return shuffle([{ t: 'صحيح', ok: !!q.a }, { t: 'خطأ', ok: !q.a }]);
    const w = shuffle(q.opts.map((t, i) => ({ t, ok: i === q.a })).filter(o => !o.ok)).slice(0, 2);
    return shuffle([{ t: q.opts[q.a], ok: true }].concat(w));
  }
  const rightText = q => q.t === 'tf' ? (q.a ? 'العبارة صحيحة' : 'العبارة خاطئة') : q.opts[q.a];

  /* ---------- علبة الأقراص: الألعاب واقفة بكعوبها، والمختارة تخرج بغلافها ---------- */
  ST.views.games = a => a[0] ? gameView(a[0]) : shelfView();
  const plTag = g => !g.pl ? [] : [g.pl.length > 1 ? 'لاعب أو لاعبان' : g.pl[0] === 2 ? 'لاعبان' : 'لاعب واحد'];
  const npOf = g => { const G = GM(); return g.pl && g.pl.includes(G.np[g.id]) ? G.np[g.id] : (g.pl || [1])[0]; };
  function bestText(g, sc, D) {
    const G = GM(), on = ' على ' + scName(D, sc);
    if (g.id === 'cup') { const c = (S.cup || {})[S.g], n = c ? Object.keys(c.st || {}).reduce((a, k) => a + c.st[k][0], 0) : 0; return c && c.gate ? ['الكأس لي، ومعي ', n + ' نجمة'] : n ? ['جمعتُ ', n + ' نجمة'] : ['لم أبدأ المسابقة بعد.', '']; }
    if (g.kind === 'cw') { const c = ST.cw && ST.cw.best(g, sc); return c ? ['أسرع حلّ لي' + on + ': ', ST.cw.hms(c.t) + (c.h ? ' بمساعدة' : ' بلا مساعدة')] : ['لم أحلّها بعد' + on + '.', '']; }
    if (g.kind === 'play' && npOf(g) === 2) return ['لعبة لاثنين على جهاز واحد: لا تُحفظ فيها نتيجة.', ''];
    const b = G.best[keyOf(g, sc)], fast = g.kind === 'motion' || g.kind === 'fort' ? ' بهذه السرعة' : '';
    if (b == null) return ['لم ألعبها بعد' + on + fast + '.', ''];
    return ['أفضل نتيجة لي' + on + fast + ': ', g.kind === 'pairs' ? nTry(b) : g.fmt ? g.fmt(b) : b + ' ' + nPts(b)];
  }
  function bestLine(g) { if (!g.kind) return ''; const D = ST.D(), sc = g.scope === false ? 'all' : GM().sc[g.id] || 'all', t = bestText(g, sc, D); return '<p class="gs-best">' + esc(t[0]) + (t[1] ? '<b>' + esc(t[1]) + '</b>' : '') + '</p>'; }
  function info(g) {
    return (g.hook ? '<p class="rk-hook">' + esc(g.hook) + '</p>' : '') + '<p class="gs-tags">' + g.tags.concat(plTag(g)).map(t => '<span>' + esc(t) + '</span>').join('') + '</p><h2 class="gs-title">' + esc(g.name) + '</h2><p class="gs-desc">' + esc(g.desc) + '</p>' +
      (g.by ? '<p class="gs-best">من «متعة صفية»، إعداد وتطوير: <b>' + esc(g.by) + '</b></p>' : bestLine(g)) +
      '<div class="gs-acts"><a class="gs-play" href="' + (g.href || '#/games/' + g.id) + '">' + play + '<span>' + (g.go || 'ألعب الآن') + '</span></a></div>';
  }
  const caseHTML = (g, on) => '<button type="button" class="rk-c" role="option" data-gsid="' + g.id + '" aria-selected="' + on + '" tabindex="' + (on ? 0 : -1) + '" aria-label="' + esc(g.name) + '" style="--cb:' + g.cb + '"><span class="rk-sp" aria-hidden="true"><i>' + ST.ic('book-open', 18) + '</i><b>' + esc(g.name) + '</b></span><span class="rk-fr" aria-hidden="true"><span class="rk-st">' + ST.ic('book-open', 16) + '<b>دليل الطالب الألمعي</b></span><span class="rk-art">' + cover(g) + '</span></span></button>';
  const fit = root => { if (!ST.coverFit) return; ST.coverFit(root); if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ST.coverFit(root)); };
  function shelfView() {
    const G = GM(), D = ST.D(), L = list(D); let cur = L.some(g => g.id === G.cur) ? G.cur : L[0].id;
    return {
      title: 'الألعاب',
      html: '<section class="sec"><div class="wrap"><p class="eyebrow">الصف ' + ST.GR[S.g] + ' · الفصل الدراسي الأول</p><h1 class="h1" style="font-size:clamp(32px,6vw,54px)">ألعاب <span class="ul">دروسي</span></h1>' +
        '<p class="lead">أسحب لعبة من العلبة فأرى غلافها وتحدّيها. ألعب وحدي أو مع زميلي على الجهاز نفسه، وأفضل نتيجة لي تبقى في جهازي، ولا ترتيب بيني وبين أحد.</p>' +
        '<div class="rk" data-rk><div class="gs-top"><b>علبة ألعابي</b><span>على دروس الصف ' + ST.GR[S.g] + '</span><i>' + L.length + '</i></div>' +
        '<div class="rk-sc"><div class="rk-in"><div class="rk-row" role="listbox" aria-label="الألعاب" aria-orientation="horizontal">' + L.map(g => caseHTML(g, g.id === cur)).join('') + '</div><div class="rk-base" aria-hidden="true"><span>ألعاب دروسي</span></div></div></div>' +
        '<div class="gs-info" aria-live="polite">' + info(byId(cur)) + '</div></div>' +
        '<p class="priv" style="margin-top:22px">' + ST.ic('lock') + '<span>لا اسم ولا حساب في الألعاب. نتائجي تبقى في جهازي وحده.</span></p></div></section>',
      init(root) {
        const show = b => { try { b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: still() ? 'auto' : 'smooth' }); } catch (e) { } };
        const pick = (id, focus) => { const g = byId(id); if (!g) return; cur = id; G.cur = id; ST.save();
          $$('.rk-c', root).forEach(b => { const on = b.dataset.gsid === id; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; if (on) { if (focus) b.focus({ preventScroll: true }); setTimeout(() => show(b), still() ? 0 : 330); } });
          $('.gs-info', root).innerHTML = info(g); };
        root.addEventListener('click', e => { const b = e.target.closest('.rk-c'); if (!b) return; const id = b.dataset.gsid;
          if (id === cur && b.dataset.armed) { const p = $('.gs-play', root); if (p) p.click(); return; }
          pick(id, false); $$('.rk-c', root).forEach(x => delete x.dataset.armed); b.dataset.armed = '1'; });
        root.addEventListener('keydown', e => { const b = e.target.closest('.rk-c'); if (!b) return; const all = $$('.rk-c', root), i = all.indexOf(b); let j = -1;
          if (e.key === 'ArrowLeft') j = i + 1; else if (e.key === 'ArrowRight') j = i - 1; else if (e.key === 'Home') j = 0; else if (e.key === 'End') j = all.length - 1;
          else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); const p = $('.gs-play', root); if (p) p.click(); return; }
          if (j >= 0 && j < all.length) { e.preventDefault(); pick(all[j].dataset.gsid, true); } });
        fit(root); const sel = $('.rk-c[aria-selected="true"]', root); if (sel) { sel.dataset.armed = '1'; try { sel.scrollIntoView({ block: 'nearest', inline: 'center' }); } catch (e) { } }
      }
    };
  }

  /* ---------- صفحة اللعبة: الإعداد، ثم الساحة، ثم النتيجة ---------- */
  function scName(D, sc) { if (sc === 'all') return 'كل دروس الفصل'; if (sc === 'i') return 'دروس التربية الإسلامية'; if (sc === 'q') return 'دروس القرآن الكريم'; const l = D && D.byId[sc]; return l ? 'درس «' + l.t + '»' : 'كل دروس الفصل'; }
  const keyOf = (g, sc) => { const G = GM(); if (g.kind === 'play') { const o = G.go[g.id] || {}; return g.id + ':' + S.g + ':' + (g.scope === false ? 'all' : sc) + (npOf(g) === 2 ? ':2' : '') + (g.id === 'hive' ? ':' + (o.n || 4) : '') + (g.sp ? ':' + G.sp : ''); } return g.id + ':' + S.g + ':' + sc + (g.kind !== 'pairs' ? ':' + G.sp : ''); };
  function gameView(id) {
    const g = byId(id);
    if (!g || !g.kind || (g.has && !g.has(ST.D()))) { location.hash = '#/games'; return { title: 'الألعاب', html: '' }; }
    return {
      title: g.name,
      html: '<section class="sec gm-sec"><div class="wrap gm-w' + (g.kind === 'cw' ? ' gm-wide' : '') + '">' + ST.back('#/games', 'الألعاب') +
        '<div class="gm-head"><span class="gm-cv" style="--cb:' + g.cb + '">' + cover(g) + '</span><div><p class="eyebrow">' + g.tags.concat(plTag(g)).map(esc).join(' · ') + '</p><h1 class="h2">' + esc(g.name) + '</h1></div></div>' +
        '<div id="gmBox"></div></div></section>',
      init(root) { setup(root, g); fit(root); ST._leave = () => { stop(); E.R = null; }; }
    };
  }
  function setup(root, g) {
    stop(); E.R = null;
    const D = ST.D(), G = GM(), PL = g.kind === 'play' ? ST.play[g.id] : null, need = PL ? g.need : NEED[g.kind], free = g.scope !== false; let sc = free ? G.sc[g.id] || 'all' : 'all', np = npOf(g);
    const ok = s => (PL ? PL.pool(D, lessonsOf(D, s)) : poolOf(g.kind, D, lessonsOf(D, s))).length >= need;
    if (!ok(sc)) sc = 'all'; const can = ok(sc);
    const opts = [['all', 'كل دروس الفصل'], ['i', 'دروس التربية الإسلامية'], ['q', 'دروس القرآن الكريم']].filter(x => ok(x[0])), les = free ? D.lessons.filter(l => ok(l.id)) : [];
    const GO = G.go[g.id] = G.go[g.id] || {}; (g.opt || []).forEach(o => { if (!o.v.some(v => v[0] === GO[o.k])) GO[o.k] = o.v[0][0]; });
    const fast = () => g.kind === 'motion' || g.kind === 'fort' || (!!g.sp && np === 1), chips = (attr, list, cur, lbl) => '<div class="chips" role="radiogroup" aria-label="' + lbl + '">' + list.map(x => '<button type="button" class="chip" role="radio" aria-checked="' + (cur === x[0]) + '" ' + attr + '="' + x[0] + '">' + x[1] + '</button>').join('') + '</div>';
    const box = $('#gmBox', root);
    box.innerHTML = '<div class="card gm-set">' + (g.hook ? '<p class="gm-hook">' + esc(g.hook) + '</p>' : '') + '<p class="gm-desc">' + esc(g.desc) + '</p>' +
      '<ol class="gm-how">' + g.how.map((h, i) => '<li><span class="n">' + (i + 1) + '</span><span>' + esc(h) + '</span></li>').join('') + '</ol>' +
      (!can ? '<p class="gm-best">لا أسئلة كافية لهذه اللعبة في دروس صفّي بعد.</p>' : (free ? '<label class="gm-lbl" for="gmSc">ألعب على</label><select class="field" id="gmSc">' + opts.map(x => '<option value="' + x[0] + '"' + (sc === x[0] ? ' selected' : '') + '>' + x[1] + '</option>').join('') +
        (les.length ? '<optgroup label="درس واحد">' + les.map(l => '<option value="' + l.id + '"' + (sc === l.id ? ' selected' : '') + '>' + esc(l.t) + '</option>').join('') + '</optgroup>' : '') + '</select>' : '') +
      (g.pl && g.pl.length > 1 ? '<p class="gm-lbl">من يلعب؟</p>' + chips('data-np', [[1, 'ألعب وحدي'], [2, 'مع زميلي على الجهاز نفسه']], np, 'من يلعب؟') : '') +
      (g.opt || []).map(o => '<p class="gm-lbl">' + o.t + '</p>' + chips('data-opt="' + o.k + '" data-v', o.v, GO[o.k], o.t)).join('') +
      '<div id="gmSpB"' + (fast() ? '' : ' hidden') + '><p class="gm-lbl">' + (g.sp ? 'سرعة الآلي' : 'السرعة') + '</p>' + chips('data-sp', SPEED, G.sp, 'السرعة') + '</div>' +
      '<p class="gm-best" id="gmBest"></p><div class="qacts" style="justify-content:flex-start"><button type="button" class="btn pri" id="gmGo">' + play.replace('<svg', '<svg class="gm-pl"') + '<span>' + (g.go2 || 'ألعب') + '</span></button></div>') + '</div>';
    if (!can) { box.onclick = null; return; }
    const paintBest = () => { const t = bestText(g, sc, D); $('#gmBest', box).textContent = t[0] + t[1] + (t[1] ? '.' : ''); if (g.kind === 'cw' && ST.cw) $('#gmGo span', box).textContent = ST.cw.hasCur(sc) ? 'أكمل شبكتي' : 'ألعب'; };
    paintBest(); const sel = $('#gmSc', box); if (sel) sel.onchange = e => { sc = e.target.value; G.sc[g.id] = sc; ST.save(); paintBest(); };
    box.onkeydown = null;
    box.onclick = e => { const b = e.target.closest('button'); if (!b) return; const mark = a => $$('[' + a + ']', box).forEach(x => x.setAttribute('aria-checked', x === b));
      if (b.dataset.sp) { G.sp = +b.dataset.sp; ST.save(); mark('data-sp'); return paintBest(); }
      if (b.dataset.np) { np = +b.dataset.np; G.np[g.id] = np; ST.save(); mark('data-np'); $('#gmSpB', box).hidden = !fast(); return paintBest(); }
      if (b.dataset.opt) { const o = g.opt.find(x => x.k === b.dataset.opt), v = o.v.find(x => String(x[0]) === b.dataset.v); GO[o.k] = v[0]; ST.save(); $$('[data-opt="' + o.k + '"]', box).forEach(x => x.setAttribute('aria-checked', x === b)); return paintBest(); }
      if (b.id === 'gmGo') { if (free) G.sc[g.id] = sc; ST.save(); begin(root, g, sc); } };
  }

  /* ---------- المحرك المشترك للألعاب المتحركة ---------- */
  const E = { raf: 0, last: 0, R: null, game: null, ro: null };
  function loop(ts) {
    const R = E.R; if (!R || R.over || !document.getElementById('gaA')) { E.raf = 0; return; }
    const dt = Math.min(0.05, E.last ? (ts - E.last) / 1000 : 0); E.last = ts;
    if (!R.paused && !R.hold) { if (R.cd > 0) { R.cd -= dt; cdPaint(R); } else E.game.tick(R, dt); }
    E.raf = requestAnimationFrame(loop);
  }
  function run() { E.last = 0; if (!E.raf) E.raf = requestAnimationFrame(loop); }
  function stop() { if (E.raf) cancelAnimationFrame(E.raf); E.raf = 0; if (E.ro) { E.ro.disconnect(); E.ro = null; } }
  function cdPaint(R) { const el = document.getElementById('gaCd'); if (!el) return; if (R.cd <= 0) { el.hidden = true; return; } el.hidden = false; const n = String(Math.ceil(R.cd)); if (el.textContent !== n) { el.textContent = n; el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); } }
  function size(R) { const A = document.getElementById('gaA'); if (!A) return; const b = A.getBoundingClientRect(); R.W = b.width || 360; R.H = b.height || 520; }
  function topOf(R) { const Q = document.getElementById('gaQ'); R.top = Q && R.H ? Math.min(.5, (Q.offsetTop + Q.offsetHeight + 12) / R.H) : .25; }
  const pts = R => 10 + 5 * Math.min(R.combo, 4);
  function hud(R) {
    const s = document.getElementById('gaSc'); if (s) s.textContent = R.sc;
    const l = document.getElementById('gaLv'); if (l) l.innerHTML = [0, 1, 2].map(i => '<i class="' + (i < R.lives ? 'on' : '') + '"></i>').join('') + '<span class="sr">المحاولات الباقية: ' + R.lives + '</span>';
    const c = document.getElementById('gaCb'); if (c) { c.hidden = R.combo < 2; c.textContent = 'سلسلة ×' + R.combo; }
    const k = document.getElementById('gaK'); if (k) k.textContent = Math.min(R.k, R.n) + ' من ' + R.n;
  }
  function right(R) { const p = pts(R); R.combo++; R.maxc = Math.max(R.maxc, R.combo); R.ok++; R.sc += p; hud(R); return p; }
  function wrong(R, q) { R.combo = 0; R.bad++; if (!R.miss.includes(q)) R.miss.push(q); R.lives = Math.max(0, R.lives - 1); hud(R); }
  function toast(html, cls) { const A = document.getElementById('gaA'); if (!A) return; let t = A.querySelector('.ga-toast'); if (!t) { t = document.createElement('div'); t.className = 'ga-toast'; t.setAttribute('aria-hidden', 'true'); A.appendChild(t); } t.className = 'ga-toast ' + (cls || ''); t.innerHTML = html; clearTimeout(t._t); t._t = setTimeout(() => { t.classList.add('out'); }, 900); }
  function say(m) { const l = document.getElementById('gaLive'); if (l) l.textContent = m; }
  /* بطاقة التصويب: الجواب الصحيح وسببه، والساحة متوقفة حتى «أتابع» */
  function fix(R, q, head, ans, then) {
    R.hold = true; const F = document.getElementById('gaF'); if (!F) return;
    const last = R.lives <= 0;
    F.innerHTML = '<div class="ga-fc" role="alertdialog" aria-modal="false" aria-labelledby="gaFh" aria-describedby="gaFd"><p class="ga-fh" id="gaFh"><span class="cross" style="--s:24px"></span>' + esc(head) + '</p>' +
      '<div id="gaFd">' + (ans ? '<p class="ga-fa"><span>الصواب</span>' + rt(ans) + '</p>' : '') + (q.why ? '<p class="ga-fw">' + rt(q.why) + '</p>' : '') + '</div>' +
      '<button class="btn pri" data-gf>' + (last ? 'أرى نتيجتي' : 'أتابع') + '</button></div>';
    F.hidden = false; R.fixThen = then; const b = $('[data-gf]', F); if (b) b.focus({ preventScroll: true });
  }
  function unfix(R) { const F = document.getElementById('gaF'); if (F) { F.hidden = true; F.innerHTML = ''; } R.hold = false; const t = R.fixThen; R.fixThen = null; if (R.lives <= 0) return end(R); if (t) t(); const A = document.getElementById('gaA'); if (A) A.focus({ preventScroll: true }); }
  function pause(R, on) { if (!R || R.over || R.kind === 'pairs') return; R.paused = on == null ? !R.paused : on; const P = document.getElementById('gaP'); if (P) P.hidden = !R.paused; const b = document.getElementById('gaPb'); if (b) { b.setAttribute('aria-pressed', R.paused); b.setAttribute('aria-label', R.paused ? 'أتابع' : 'أوقف مؤقتًا'); } const A = document.getElementById('gaA'); if (A) A.classList.toggle('paused', R.paused); }

  function begin(root, g, sc) {
    const D = ST.D();
    $('#gmBox', root).onclick = null;
    if (g.kind === 'cw') { stop(); E.R = null; return ST.cw.start(root, g, sc, lessonsOf(D, sc)); }
    if (g.kind === 'play') { stop(); E.R = null; const G = GM(), box = $('#gmBox', root); ST._leave = () => { stop(); E.R = null; };
      return ST.play[g.id].start({ root, box, g, sc, D, ls: lessonsOf(D, sc), np: npOf(g), o: Object.assign({ sp: G.sp }, G.go[g.id]), key: keyOf(g, sc), again: () => begin(root, g, sc), exit: () => { setup(root, g); try { box.scrollIntoView({ block: 'start' }); } catch (e) { } } }); }
    const pool = ordered(poolOf(g.kind, D, lessonsOf(D, sc))), sp = GM().sp;
    const R = { g, scope: sc, kind: g.kind, sp, sc: 0, lives: 3, combo: 0, maxc: 0, ok: 0, bad: 0, miss: [], over: false, paused: false, hold: false, cd: still() ? 0 : 3.2, k: 0, still: still() };
    if (g.kind === 'pairs') return PAIRS.start(root, R, pool);
    if (g.kind === 'fort') { R.items = FORT.items(pool, 12); R.n = R.items.length; }
    else { R.qs = pool.slice(0, 10); R.n = R.qs.length; }
    E.R = R; E.game = g.id === 'meteor' ? METEOR : g.id === 'boat' ? BOAT : FORT;
    const box = $('#gmBox', root);
    box.innerHTML = '<div class="ga" id="ga"><div class="ga-bar"><span class="ga-sc"><small>رصيدي</small><b id="gaSc">0</b></span><span class="ga-lv" id="gaLv"></span><span class="ga-cb" id="gaCb" hidden></span><span class="ga-k" id="gaK"></span>' +
      '<span class="ga-tools"><button type="button" class="ga-ib" id="gaPb" aria-pressed="false" aria-label="أوقف مؤقتًا"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14"/></svg></button><button type="button" class="ga-ib" id="gaX" aria-label="أنهي اللعبة"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></span></div>' +
      '<div class="ga-arena ' + E.game.cls + (R.still ? ' still' : '') + '" id="gaA" tabindex="-1" aria-label="ساحة اللعبة">' + E.game.scene(R) + '<div class="ga-q" id="gaQ"></div><div class="ga-l" id="gaL"></div>' +
      '<div class="ga-cd" id="gaCd" hidden aria-hidden="true"></div><div class="ga-pause" id="gaP" hidden><b>اللعبة متوقفة</b><div class="qacts" style="justify-content:center"><button class="btn pri" data-gp>أتابع</button><button class="btn sec" data-gx>أنهي اللعبة</button></div></div><div class="ga-fix" id="gaF" hidden></div></div>' +
      '<p class="sr" id="gaLive" aria-live="polite"></p></div>';
    hud(R); size(R);
    const A = $('#gaA', box);
    A.addEventListener('click', e => {
      if (e.target.closest('[data-gf]')) return unfix(R);
      if (e.target.closest('[data-gp]')) return pause(R, false);
      if (e.target.closest('[data-gx]')) return end(R);
      if (R.over || R.paused || R.hold || R.cd > 0) return;
      E.game.click(R, e);
    });
    $('#gaPb', box).addEventListener('click', () => pause(R));
    $('#gaX', box).addEventListener('click', () => end(R));
    if ('ResizeObserver' in window) { E.ro = new ResizeObserver(() => { size(R); E.game.layout && E.game.layout(R); }); E.ro.observe(A); }
    E.game.start(R);
    const ga = $('#ga', box); try { ga.scrollIntoView({ block: 'start', behavior: 'auto' }); } catch (e) { }
    A.focus({ preventScroll: true }); cdPaint(R); run();
  }
  function next(R) { if (R.over) return; if (R.lives <= 0 || R.k >= R.n) return end(R); E.game.next(R); }

  /* ---------- ١) شُهُب المعرفة ---------- */
  const FALL = { 1: 13, 2: 9.5, 3: 7 };
  function paintQ(R, q, extra) {
    const Q = document.getElementById('gaQ'); if (!Q) return;
    Q.innerHTML = '<small>السؤال ' + R.k + ' من ' + R.n + (q._t && R.scope !== q._l ? ' · ' + esc(q._t) : '') + '</small><p>' + rt(q.q) + '</p>' + (R.still ? '<i class="ga-tb"><b id="gaTb"></b></i>' : '') + (extra || '');
    say((R.k > 1 ? 'سؤال جديد. ' : '') + q.q);
  }
  const METEOR = {
    cls: 'ga-meteor',
    scene: () => '<div class="ga-sky"></div><div class="ga-ground"></div>',
    start(R) { R.k = 0; this.next(R); },
    next(R) {
      R.k++; R.q = R.qs[R.k - 1]; R.ans = false; hud(R); paintQ(R, R.q);
      R.drops = optsOf(R.q).map((o, i) => ({ o, i, p: 0, d: i * .5, st: '' }));
      const L = document.getElementById('gaL'); L.style.setProperty('--n', R.drops.length);
      L.innerHTML = R.drops.map((d, i) => '<button type="button" class="ga-drop" data-d="' + i + '">' + esc(d.o.t) + '</button>').join('');
      R.drops.forEach((d, i) => { d.el = L.children[i]; }); this.layout(R);
    },
    layout(R) { topOf(R); R.gnd = .91; (R.drops || []).forEach(d => { d.h = d.el ? d.el.offsetHeight : 56; this.pos(R, d); }); },
    pos(R, d) {
      if (!d.el) return; const n = R.drops.length, h = d.h || 56, x = (d.i + .5) / n * R.W;
      const y0 = R.top * R.H, y1 = R.gnd * R.H - h - 4, y = R.still ? y0 + (y1 - y0) * .4 : y0 + (y1 - y0) * Math.min(1, Math.max(0, d.p));
      d.el.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) translateX(-50%)';
    },
    tick(R, dt) {
      if (R.ans) return; const T = FALL[R.sp] || 13; let land = null;
      R.drops.forEach(d => { if (d.st) return; if (d.d > 0) { d.d -= dt; return; } d.p += dt / T; if (d.p >= 1) { if (d.o.ok) land = d; else { d.st = 'gone'; d.el.classList.add('gone'); } } this.pos(R, d); });
      if (R.still) { const c = R.drops.find(d => d.o.ok), b = document.getElementById('gaTb'); if (b && c) b.style.transform = 'scaleX(' + Math.max(0, 1 - c.p).toFixed(3) + ')'; }
      if (land) { R.ans = true; this.show(R); wrong(R, R.q); fix(R, R.q, 'فاتني الجواب', rightText(R.q), () => next(R)); }
    },
    show(R) { R.drops.forEach(d => { if (d.o.ok) d.el.classList.add('show'); else if (!d.st) d.el.classList.add('gone'); }); },
    click(R, e) {
      const b = e.target.closest('[data-d]'); if (!b || R.ans) return; const d = R.drops[+b.dataset.d]; if (!d || d.st) return;
      R.ans = true;
      if (d.o.ok) { d.st = 'hit'; b.classList.add('hit'); R.drops.forEach(x => { if (x !== d) x.el.classList.add('gone'); }); const p = right(R); toast('<span class="tick"></span>+' + p, 'ok'); say('صحيح.'); setTimeout(() => next(R), 700); }
      else { d.st = 'bad'; b.classList.add('bad'); this.show(R); wrong(R, R.q); fix(R, R.q, 'ليس هذا', rightText(R.q), () => next(R)); }
    },
    peek(R) { return R.drops ? R.drops.findIndex(d => d.o.ok) : -1; }
  };

  /* ---------- ٢) رحلة البوم ---------- */
  const SAIL = { 1: 11, 2: 8, 3: 6 };
  const DHOW = '<svg viewBox="0 0 120 90" aria-hidden="true"><path d="M8 58h104l-14 20H24z" fill="rgb(255,255,255)"/><path d="M14 58h92" stroke="rgb(21,22,28)" stroke-width="3"/><path d="M60 8v50" stroke="rgb(255,255,255)" stroke-width="4"/><path d="M62 12q34 18 30 42H62z" fill="rgb(255,182,39)"/><path d="M58 18q-26 14-24 36h24z" fill="rgb(228,228,237)"/><circle cx="40" cy="68" r="3" fill="rgb(30,51,216)"/><circle cx="60" cy="68" r="3" fill="rgb(30,51,216)"/><circle cx="80" cy="68" r="3" fill="rgb(30,51,216)"/></svg>';
  const BOAT = {
    cls: 'ga-boat',
    scene: () => '<div class="ga-sea" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="ga-dhow" id="gaB">' + DHOW + '</div><div class="ga-pearls" id="gaPl" aria-label="اللآلئ">0</div>',
    start(R) { R.k = 0; R.x = .5; R.pearls = 0; this.next(R); },
    next(R) {
      R.k++; R.q = R.qs[R.k - 1]; R.ans = false; R.p = 0; hud(R); paintQ(R, R.q);
      R.opts = optsOf(R.q); R.lane = Math.floor((R.opts.length - 1) / 2);
      const L = document.getElementById('gaL'); L.innerHTML = '<div class="ga-gate" id="gaG" style="--n:' + R.opts.length + '">' + R.opts.map((o, j) => '<button type="button" class="ga-buoy" data-b="' + j + '"><span>' + esc(o.t) + '</span></button>').join('') + '</div>';
      this.layout(R); this.steer(R, R.lane, true);
    },
    layout(R) { topOf(R); R.line = .6; this.pos(R); },
    cx(R, j) { const n = R.opts.length, w = R.W * .92; return (R.W * .04 + w * (j + .5) / n) / R.W; },
    pos(R) {
      const B = document.getElementById('gaB'), G = document.getElementById('gaG');
      if (B) B.style.transform = 'translate(' + (R.x * R.W).toFixed(1) + 'px,0) translateX(-50%)';
      if (G) { const y = R.still ? R.top + (R.line - R.top) * .35 : R.top + (R.line - R.top) * Math.min(1, R.p); G.style.transform = 'translateY(' + (y * R.H).toFixed(1) + 'px)'; }
    },
    steer(R, j, now) { if (j < 0 || j >= R.opts.length) return; R.lane = j; $$('.ga-buoy', document.getElementById('gaA')).forEach((b, k) => b.setAttribute('aria-pressed', k === j)); if (now || R.still) { R.x = this.cx(R, j); this.pos(R); } },
    tick(R, dt) {
      if (R.ans) return; const T = SAIL[R.sp] || 11; R.p += dt / T;
      const tx = this.cx(R, R.lane); R.x += (tx - R.x) * Math.min(1, dt * 9); this.pos(R);
      if (R.still) { const b = document.getElementById('gaTb'); if (b) b.style.transform = 'scaleX(' + Math.max(0, 1 - R.p).toFixed(3) + ')'; }
      if (R.p >= 1) this.arrive(R);
    },
    arrive(R) {
      R.ans = true; R.x = this.cx(R, R.lane); this.pos(R); const o = R.opts[R.lane], bs = $$('.ga-buoy', document.getElementById('gaA'));
      if (o && o.ok) { bs[R.lane].classList.add('ok'); R.pearls++; const P = document.getElementById('gaPl'); if (P) { P.textContent = R.pearls; P.classList.remove('pop'); void P.offsetWidth; P.classList.add('pop'); } const p = right(R); toast('<span class="tick"></span>+' + p, 'ok'); say('صحيح.'); setTimeout(() => next(R), 750); }
      else { if (bs[R.lane]) bs[R.lane].classList.add('bad'); const c = R.opts.findIndex(x => x.ok); if (bs[c]) bs[c].classList.add('show'); const B = document.getElementById('gaB'); if (B) { B.classList.remove('rock'); void B.offsetWidth; B.classList.add('rock'); } wrong(R, R.q); fix(R, R.q, 'عبرتُ البوابة الخطأ', rightText(R.q), () => next(R)); }
    },
    click(R, e) {
      if (R.ans) return; const b = e.target.closest('[data-b]'); if (b) return this.steer(R, +b.dataset.b);
      const A = document.getElementById('gaA'), r = A.getBoundingClientRect(), x = (e.clientX - r.left) / r.width; if (!(x >= 0 && x <= 1)) return;
      this.steer(R, Math.max(0, Math.min(R.opts.length - 1, Math.floor((x - .04) / .92 * R.opts.length))));
    },
    key(R, k) { if (R.ans) return; if (k === 'ArrowLeft') this.steer(R, R.lane - 1); else if (k === 'ArrowRight') this.steer(R, R.lane + 1); },
    peek(R) { return R.opts ? R.opts.findIndex(o => o.ok) : -1; }
  };

  /* ---------- ٣) حصن اليقين ---------- */
  const MARCH = { 1: 13, 2: 10, 3: 7.5 };
  const FORT = {
    cls: 'ga-fort',
    /* العبارة: صواب وخطأ من البنك كما هي، أو سؤال وجواب معروض (الصحيح، أو خيار خاطئ من خياراته). لا نص منقول في عبارة تتحرك */
    items(pool, n) {
      const A = pool.slice(0, n), half = Math.round(A.length / 2); let k = 0;
      return shuffle(A.map(q => {
        if (q.t === 'tf') return { q, ask: '', t: q.q, ok: !!q.a };
        const keep = k++ < half, w = q.opts.map((t, i) => i).filter(i => i !== q.a), i = keep ? q.a : w[Math.floor(Math.random() * w.length)];
        return { q, ask: q.q, t: q.opts[i], ok: i === q.a };
      }));
    },
    scene: () => '<div class="ga-fsky" aria-hidden="true"></div><div class="ga-wall" id="gaW" aria-hidden="true">' + '<i></i>'.repeat(12) + '</div>',
    start(R) {
      R.k = 0; R.live = []; R.nx = 0; R.wall = 0; R.spawn = 0; R.col = 0;
      const Q = document.getElementById('gaQ'); Q.classList.add('lead'); Q.innerHTML = '<b>ألمس العبارة الخاطئة لأفنّدها</b><small>وأترك الصحيحة تبلغ السور فتثبت فيه</small>';
      this.layout(R);
    },
    next() { },
    wide: R => R.W >= 640,
    layout(R) { topOf(R); R.wl = .85; (R.live || []).forEach(c => { if (c.el) c.h = c.el.offsetHeight; this.pos(R, c); }); },
    pos(R, c) {
      if (!c.el) return; const h = c.h || 90, x = this.wide(R) ? (c.col ? .73 : .27) : .5;
      const y0 = R.top * R.H, y1 = R.wl * R.H - h, y = R.still ? y0 + (y1 - y0) * .25 : y0 + (y1 - y0) * Math.min(1, c.p);
      c.el.style.transform = 'translate(' + (x * R.W).toFixed(1) + 'px,' + y.toFixed(1) + 'px) translateX(-50%)';
    },
    el(c, R) { const b = document.createElement('button'); b.type = 'button'; b.className = 'ga-claim'; b.innerHTML = (c.it.ask ? '<small>' + rt(c.it.ask) + '</small><span class="ga-ct">' + esc(c.it.t) + '</span>' : '<span class="ga-ct">' + esc(c.it.t) + '</span>') + (R.still ? '<i class="ga-tb"><b></b></i>' : ''); return b; },
    tick(R, dt) {
      const T = MARCH[R.sp] || 17, busy = R.live.filter(c => !c.st).length, cap = R.still ? 1 : 2;
      R.spawn -= dt;
      if (R.spawn <= 0 && busy < cap && R.nx < R.items.length) {
        const it = R.items[R.nx++]; R.col = 1 - R.col; const c = { it, col: R.col, p: 0, st: '' }; R.live.push(c);
        c.el = this.el(c, R); document.getElementById('gaL').appendChild(c.el); c.h = c.el.offsetHeight; R.spawn = T * (this.wide(R) ? .5 : .56); R.k = R.nx; hud(R); say(c.it.ask ? c.it.ask + ' ' + c.it.t : c.it.t);
      }
      R.live.forEach(c => { if (c.st) return; c.p += dt / T; this.pos(R, c); if (R.still) { const b = c.el.querySelector('.ga-tb b'); if (b) b.style.transform = 'scaleX(' + Math.max(0, 1 - c.p).toFixed(3) + ')'; } if (c.p >= 1) this.arrive(R, c); });
      if (!R.ending && R.nx >= R.items.length && !R.live.some(c => !c.st) && !R.hold) { R.ending = true; setTimeout(() => end(R), 700); }
    },
    gone(c, cls) { c.st = cls; c.el.classList.add(cls); c.el.disabled = true; setTimeout(() => { if (c.el && c.el.parentNode) c.el.remove(); }, 1150); },
    arrive(R, c) {
      if (c.it.ok) { this.gone(c, 'kept'); R.wall = Math.min(12, R.wall + 1); const W = document.getElementById('gaW'); if (W && W.children[R.wall - 1]) W.children[R.wall - 1].classList.add('on'); const p = right(R); toast('<span class="tick"></span>ثبتت في السور +' + p, 'ok'); }
      else { this.gone(c, 'breach'); wrong(R, c.it.q); fix(R, c.it.q, 'كانت خاطئة فتركتُها تصل', rightText(c.it.q), null); }
    },
    click(R, e) {
      const b = e.target.closest('.ga-claim'); if (!b) return; const c = R.live.find(x => x.el === b); if (!c || c.st) return;
      if (!c.it.ok) { this.gone(c, 'refuted'); const p = right(R); toast('<span class="tick"></span>فنّدتُها +' + p, 'ok'); say('صحيح، كانت خاطئة.'); }
      else { this.gone(c, 'wrongly'); wrong(R, c.it.q); fix(R, c.it.q, 'كانت صحيحة ففنّدتُها', rightText(c.it.q), null); }
    },
    peek(R) { const c = (R.live || []).find(x => !x.st); return c ? (c.it.ok ? 'keep' : 'refute') : ''; }
  };

  /* ---------- ٤) بطاقات الذاكرة ---------- */
  const PAIRS = {
    start(root, R, pool) {
      const sets = [], seen = new Set(); let n = 0;
      for (const q of pool) { if (n >= 6) break; const ps = q.pairs.filter(p => !seen.has(p[0]) && !seen.has(p[1])); if (ps.length < 2) continue; const take = ps.slice(0, 6 - n); take.forEach(p => { seen.add(p[0]); seen.add(p[1]); }); sets.push({ q, ps: take }); n += take.length; }
      const cards = []; let id = 0; sets.forEach(s => s.ps.forEach(p => { cards.push({ id, k: 't', t: p[0], q: s.q }); cards.push({ id, k: 'm', t: p[1], q: s.q }); id++; }));
      Object.assign(R, { sets, cards: shuffle(cards), up: [], done: new Set(), moves: 0, n: id, lock: false });
      E.R = R; E.game = null;
      const box = $('#gmBox', root);
      box.innerHTML = '<div class="ga" id="ga"><div class="ga-bar"><span class="ga-sc"><small>المحاولات</small><b id="gaMv">0</b></span><span class="ga-k" id="gaPr">0 من ' + R.n + '</span><span class="ga-tools"><button type="button" class="ga-ib" id="gaX" aria-label="أنهي اللعبة"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></span></div>' +
        '<div class="gp" id="gaA" tabindex="-1" style="--c:' + (R.cards.length > 8 ? 3 : 2) + '">' + R.cards.map((c, i) => '<button type="button" class="gp-c" data-c="' + i + '" aria-label="بطاقة ' + (i + 1) + ' مقلوبة"><span class="gp-in"><span class="gp-b" aria-hidden="true"></span><span class="gp-f' + (c.k === 't' ? ' t' : c.t.length > 30 ? ' sm' : '') + '"><span>' + esc(c.t) + '</span></span></span></button>').join('') + '</div>' +
        '<p class="sr" id="gaLive" aria-live="polite"></p></div>';
      const A = $('#gaA', box);
      A.addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (b) this.flip(R, +b.dataset.c, b); });
      $('#gaX', box).addEventListener('click', () => end(R));
      try { $('#ga', box).scrollIntoView({ block: 'start', behavior: 'auto' }); } catch (e) { }
    },
    flip(R, i, b) {
      if (R.lock || R.over || R.done.has(R.cards[i].id) || R.up.includes(i)) return;
      R.up.push(i); b.classList.add('up'); b.setAttribute('aria-label', R.cards[i].t); say(R.cards[i].t);
      if (R.up.length < 2) return;
      R.moves++; const mv = document.getElementById('gaMv'); if (mv) mv.textContent = R.moves;
      const [a, c] = R.up.map(x => R.cards[x]), bs = R.up.map(x => document.querySelector('[data-c="' + x + '"]'));
      if (a.id === c.id && a.k !== c.k) {
        R.done.add(a.id); bs.forEach(x => { x.classList.add('ok'); x.disabled = true; x.insertAdjacentHTML('beforeend', '<span class="tick gp-tk" aria-hidden="true"></span>'); }); R.up = [];
        const pr = document.getElementById('gaPr'); if (pr) pr.textContent = R.done.size + ' من ' + R.n; say('تطابقتا.');
        if (R.done.size >= R.n) setTimeout(() => end(R), 700);
      } else {
        R.lock = true; setTimeout(() => { bs.forEach((x, j) => { x.classList.remove('up'); x.setAttribute('aria-label', 'بطاقة ' + (R.up[j] + 1) + ' مقلوبة'); }); R.up = []; R.lock = false; }, still() ? 1400 : 1000);
      }
    }
  };

  /* ---------- النهاية والنتيجة ---------- */
  function end(R) {
    if (!R || R.over) return; R.over = true; stop();
    const g = R.g, G = GM(), k = keyOf(g, R.scope), box = document.getElementById('gmBox'); if (!box) return;
    let best = false;
    if (g.kind === 'pairs') { if (R.done.size >= R.n && (G.best[k] == null || R.moves < G.best[k])) { G.best[k] = R.moves; best = true; } }
    else if (R.sc > 0 && (G.best[k] == null || R.sc > G.best[k])) { G.best[k] = R.sc; best = true; }
    /* ما أخطأ فيه يعود أولًا في «أتدرّب» من حقيبة درسه */
    if (R.miss && R.miss.length) { const Q = ST.sub('quiz'); R.miss.forEach(q => { const r = Q[q._l] || (Q[q._l] = {}), m = new Set(r.miss || []); m.add(hash(q.q)); r.miss = Array.from(m); }); }
    ST.save();
    const D = ST.D(), one = D.byId[R.scope];
    let head, stats;
    if (g.kind === 'pairs') {
      const full = R.done.size >= R.n;
      head = full ? '<p class="big2">' + R.moves + ' <span>' + (R.moves % 100 >= 3 && R.moves % 100 <= 10 ? 'محاولات' : 'محاولة') + '</span></p><p>' + (best ? 'أقل عدد من المحاولات حتى الآن.' : 'أفضل نتيجة لي: ' + nTry(G.best[k]) + '.') + ' كل محاولة زائدة تذكير بمكان بطاقة.</p>' : '<p class="big2">' + R.done.size + ' <span>من ' + R.n + '</span></p><p>أنهيتُ قبل أن تنكشف البطاقات كلها.</p>';
      stats = '<div class="gr-list"><h3>الكلمة ومعناها</h3><ul>' + R.sets.map(s => s.ps.map(p => '<li><b>' + esc(p[0]) + '</b><span>' + rt(p[1]) + '</span></li>').join('') + (s.q.why ? '<li class="w">' + rt(s.q.why) + '</li>' : '')).join('') + '</ul></div>';
    } else {
      const done = R.ok + R.bad;
      head = '<p class="big2">' + R.sc + ' <span>' + nPts(R.sc) + '</span></p><p>' + (best ? 'أفضل نتيجة لي حتى الآن.' : G.best[k] != null ? 'أفضل نتيجة لي: ' + G.best[k] + ' ' + nPts(G.best[k]) + '.' : '') + '</p>' +
        '<div class="gr-st"><span><b>' + R.ok + ' من ' + done + '</b>أصبتُ</span><span><b>' + R.maxc + '</b>أطول سلسلة</span><span><b>' + R.miss.length + '</b>فاتني</span></div>';
      stats = R.miss.length ? '<div class="gr-list"><h3>ما فاتني وصوابه</h3><ul>' + R.miss.map(q => '<li><p class="q1">' + rt(q.q) + '</p><p class="a1"><span class="tick" style="--s:18px"></span>' + rt(rightText(q)) + '</p>' + (q.why ? '<p class="w1">' + rt(q.why) + '</p>' : '') + '</li>').join('') + '</ul><p class="sub">يعود إليّ أولًا في «أتدرّب» من حقيبة درسه.</p></div>' : '<p class="gr-all">' + (R.ok ? 'لم يفتني جواب. أعود إليها بعد أيام لأثبّت ما عرفت.' : '') + '</p>';
    }
    box.innerHTML = '<div class="card res gr" role="status"><p class="eyebrow">نتيجتي في «' + esc(g.name) + '» · ' + esc(scName(D, R.scope)) + '</p>' + head + stats +
      '<div class="qacts" style="justify-content:center"><button class="btn pri" data-again>ألعب مرة أخرى</button>' + (one ? '<a class="btn sec" href="#/bag/' + one.id + '/prac">أتدرّب على الدرس</a>' : '') + '<a class="btn qt" href="#/games">لعبة أخرى</a></div></div>';
    const again = $('[data-again]', box); if (again) again.addEventListener('click', () => { const root = box.closest('.gm-sec') || document; begin(root, g, R.scope); });
    try { box.scrollIntoView({ block: 'start', behavior: 'auto' }); } catch (e) { }
    const b2 = $('.big2', box); if (b2) { b2.tabIndex = -1; b2.focus({ preventScroll: true }); }
  }

  /* المسافة توقف وتتابع، والأسهم توجّه البوم، وEnter يتابع بعد التصويب */
  document.addEventListener('keydown', e => {
    const R = E.R; if (!R || R.over || !document.getElementById('gaA') || R.kind === 'pairs') return;
    const tg = e.target; if (tg && /^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName)) return;
    if (e.key === ' ') { if ((tg && tg.tagName === 'BUTTON') || R.hold) return; e.preventDefault(); pause(R); return; }
    if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && E.game && E.game.key && !R.paused && !R.hold) { e.preventDefault(); E.game.key(R, e.key); }
  });
  document.addEventListener('visibilitychange', () => { const R = E.R; if (document.hidden && R && !R.over && R.kind !== 'pairs' && !R.hold) pause(R, true); });

  /* مقبض للفحص الآلي: الحالة الجارية وحدها (لا بيانات للطالب) */
  ST.games = { list: GAMES, count: () => list(ST.D()).length, mini: () => '<span class="mrk">' + ['summit', 'cup', 'diwan'].map(id => '<span class="mrk-c">' + cover(byId(id)) + '</span>').join('') + '</span>', fit, peek: () => { const R = E.R; if (!R || R.over) return null; if (R.kind === 'pairs') return R.cards.map(c => c.id); return { k: R.k, n: R.n, lives: R.lives, sc: R.sc, hold: R.hold, cd: R.cd, ans: E.game && E.game.peek ? E.game.peek(R) : null }; } };
})();
