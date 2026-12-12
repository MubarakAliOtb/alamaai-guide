/* ================= «نداء المنارات» — البيانات والتقدّم (manarat/js/10-data.js) =================
   المنارات السبع ومجالاتها، وتحميل حزمة الصف والموسم، وحساب التقدّم والمستويات والمكافآت،
   وتركيب أسئلة كل تحدٍّ من بنك الدرس. لا ترتيب بين اللاعبين: التقدّم شخصي على الجهاز (ميثاق العمل: ثالثًا). */
(function () {
  'use strict';
  var MNR = window.MNR, T = MNR.T;

  /* المنارات: الزاوية من جهة الفرضة (الجنوب) باتجاه عقارب الساعة. المجال كما في خطة الصف */
  MNR.BEACONS = [
    { id: 'akhlaq', name: 'منارة المكارم', place: 'سوق المكارم', dom: 'التهذيب والثقافة الإسلامية', a: 48, color: 0xE2725B, css: '#E2725B', drone: 'وميض' },
    { id: 'hadith', name: 'منارة السند', place: 'دار الحديث', dom: 'الحديث الشريف', a: 92, color: 0xC99A3B, css: '#C99A3B', drone: 'سراج' },
    { id: 'sira', name: 'منارة السيرة', place: 'درب القوافل', dom: 'السيرة النبوية', a: 136, color: 0xE8A951, css: '#E8A951', drone: 'شعاع' },
    { id: 'aqida', name: 'منارة اليقين', place: 'مرصد اليقين', dom: 'العقيدة', a: 180, color: 0x58A6FF, css: '#58A6FF', drone: 'ضياء' },
    { id: 'tadabbur', name: 'منارة التدبر', place: 'واحة التدبر', dom: 'حفظ القرآن الكريم وتدبره', a: 224, color: 0x2EC4B6, css: '#2EC4B6', drone: 'صفاء' },
    { id: 'fiqh', name: 'منارة الفقه', place: 'ساحة الجامع', dom: 'الفقه', a: 268, color: 0x3DBE7B, css: '#3DBE7B', drone: 'سنا' },
    { id: 'tartil', name: 'منارة الترتيل', place: 'مدرسة الترتيل', dom: 'التلاوة والتجويد وعلوم القرآن', a: 312, color: 0x9B7BF0, css: '#9B7BF0', drone: 'بيان' }
  ];
  MNR.beacon = function (id) { return MNR.BEACONS.filter(function (b) { return b.id === id; })[0]; };
  MNR.GRADES = { 6: 'السادس', 7: 'السابع', 8: 'الثامن', 9: 'التاسع' };
  /* الموسم الثاني معلن ولم يُفتح: يُفتح تلقائيًّا حين تظهر حزمه في manifest.json */
  MNR.SEASON2 = { n: 2, name: 'ما وراء الأفق', term: 'الفصل الدراسي الثاني', line: 'نور جديد يلوح خلف الأفق… ورحلة لم تبدأ بعد.' };
  MNR.ORD = { 1: 'الأول', 2: 'الثاني', 3: 'الثالث', 4: 'الرابع' };
  MNR.seasonTitle = function (n) { return 'الموسم ' + (MNR.ORD[n] || n); };
  /* بيانات الموسم من manifest.json؛ والموسم الثاني قبل فتحه من الإعلان */
  MNR.seasonInfo = function (n) { var m = MNR.data && MNR.data.manifest, s = m && m.seasons.filter(function (x) { return x.n === n; })[0]; return s || (n === 2 ? MNR.SEASON2 : null); };

  /* ---------- تحميل الحزم ---------- */
  var data = MNR.data = {
    manifest: null, pack: null, qabas: null,
    loadManifest: function () {
      return fetch('data/manifest.json').then(function (r) { if (!r.ok) throw new Error('manifest'); return r.json(); }).then(function (m) { data.manifest = m; return m; });
    },
    has: function (season, grade) { return !!(data.manifest && data.manifest.packs.some(function (p) { return p.season === season && p.grade === grade; })); },
    seasonOpen: function (season) { return !!(data.manifest && data.manifest.packs.some(function (p) { return p.season === season; })); },
    loadPack: function (season, grade) {
      return fetch('data/s' + season + '-g' + grade + '.json').then(function (r) { if (!r.ok) throw new Error('pack'); return r.json(); }).then(function (p) {
        p.byId = {}; p.lessons.forEach(function (L) { p.byId[L.id] = L; });
        p.byBeacon = {}; MNR.BEACONS.forEach(function (b) { p.byBeacon[b.id] = p.lessons.filter(function (L) { return L.beacon === b.id; }); });
        data.pack = p; return p;
      });
    },
    loadQabas: function () {
      if (data.qabas) return Promise.resolve(data.qabas);
      return fetch('data/qabas.json').then(function (r) { return r.json(); }).then(function (q) { data.qabas = q; return q; }).catch(function () { data.qabas = []; return []; });
    }
  };

  /* ---------- التقدّم ---------- */
  var prog = MNR.prog = {
    P: function () { return MNR.store.player(); },
    rec: function (L) { var P = prog.P(); return (P && P.ls[L.id]) || { s: 0, b: 0, n: 0, t: 0 }; },
    passed: function (L) { return prog.rec(L).s > 0; },
    /* في كل منارة تُفتح المحطات بترتيب الخطة؛ والمعلم يفتحها كلها من لوحته */
    unlocked: function (L) {
      if (MNR.store.data.open) return true;
      var list = data.pack.byBeacon[L.beacon], i = list.indexOf(L);
      return i <= 0 || prog.passed(list[i - 1]);
    },
    beacon: function (id) {
      var list = data.pack.byBeacon[id] || [], done = list.filter(prog.passed).length;
      return { n: list.length, done: done, lit: list.length > 0 && done === list.length };
    },
    lit: function () { return MNR.BEACONS.filter(function (b) { return prog.beacon(b.id).lit; }).length; },
    litOf: function () { return MNR.BEACONS.filter(function (b) { return (data.pack.byBeacon[b.id] || []).length > 0; }).length; },
    allLit: function () { return MNR.BEACONS.every(function (b) { var x = prog.beacon(b.id); return x.n === 0 || x.lit; }); },
    /* المهمة الرئيسية: أول درس لم يُجتز بترتيب أسابيع الخطة */
    nextMain: function () { var Ls = data.pack.lessons; for (var i = 0; i < Ls.length; i++) if (!prog.passed(Ls[i])) return Ls[i]; return null; },
    stars: function () { var P = prog.P(), s = 0; for (var k in P.ls) s += P.ls[k].s || 0; return s; },
    maxStars: function () { return data.pack.lessons.length * 3; },
    passedN: function () { return data.pack.lessons.filter(prog.passed).length; },
    count: function (o) { var n = 0; for (var k in o) if (o[k]) n++; return n; }
  };

  /* ---------- المستوى: كل مستوى يحتاج أكثر قليلًا مما قبله ---------- */
  MNR.need = function (lv) { return 100 + 20 * lv; };
  MNR.level = function (xp) { var lv = 1, rest = xp; while (rest >= MNR.need(lv)) { rest -= MNR.need(lv); lv++; } return { lv: lv, into: rest, need: MNR.need(lv) }; };
  MNR.titleOf = function (lv) {
    var Tt = [[20, 'ألمعي', 'ألمعيّة'], [16, 'مبتكر', 'مبتكرة'], [12, 'محلّل', 'محلّلة'], [8, 'مستكشف', 'مستكشفة'], [4, 'باحث', 'باحثة'], [1, 'رائد مبتدئ', 'رائدة مبتدئة']];
    for (var i = 0; i < Tt.length; i++) if (lv >= Tt[i][0]) return T(Tt[i][1], Tt[i][2]);
    return '';
  };

  /* ---------- الشخصيات والمقتنيات (المتجر) ----------
     «الطالب» بقميص أبيض وبنطال رمادي للمتعلم وحده (only:'m')؛ والفراشة والوردة والأرنب واللؤلؤة للمتعلمة وحدها (only:'f')؛
     والشخصيات الرمزية الباقية للجميع. لا شخصية بهيئة امرأة.
     كل قطعة تُنال بواحد مما يلي: free مجانية، cost لآلئ تُشترى بها من المتجر، lv مستوى، cond إنجاز. */
  MNR.ACCENTS = ['#34D399', '#6D28D9', '#2563EB', '#E2725B', '#C99A3B', '#0EA5A4', '#1E1B4B', '#B4533A'];
  MNR.ACCENTS_F = ['#F472B6', '#C084FC', '#FB7185', '#FDBA74', '#2DD4BF', '#7DD3FC', '#A78BFA', '#FDE047'];
  MNR.SKINS = ['#F3D2B3', '#E0B48C', '#C68E63', '#8D5B3C'];
  MNR.ITEMS = [
    { id: 'student', cat: 'char', name: 'الطالب', d: 'قميص أبيض وبنطال رمادي', only: 'm', free: 1, head: 1, back: 1 },
    { id: 'bfly', cat: 'char', name: 'الفراشة', d: 'ترفرف بجناحين ملوّنين', only: 'f', free: 1, acc: 1, pal: 'f' },
    { id: 'rose', cat: 'char', name: 'الوردة', d: 'وردة في أصيصها تقفز', only: 'f', free: 1, acc: 1, pal: 'f' },
    { id: 'bunny', cat: 'char', name: 'الأرنب', d: 'أذنان طويلتان وقفز خفيف', only: 'f', cost: 40, acc: 1, pal: 'f' },
    { id: 'pearl', cat: 'char', name: 'اللؤلؤة', d: 'تضيء في محارتها', only: 'f', cost: 60, acc: 1, pal: 'f' },
    { id: 'robot', cat: 'char', name: 'الآلي', d: 'رجل آلي بشاشة وهوائي', free: 1, back: 1 },
    { id: 'astro', cat: 'char', name: 'بدلة الفضاء', d: 'بدلة كاملة وخوذة', free: 1 },
    { id: 'pen', cat: 'char', name: 'القلم', d: 'قلم يمشي: رمز العلم', lv: 4 },
    { id: 'lantern', cat: 'char', name: 'الفانوس', d: 'فانوس يضيء الدرب', cost: 60 },
    { id: 'hover', cat: 'char', name: 'الطوّاف', d: 'آلي كروي يحلّق قرب الأرض', lv: 10 },
    { id: 'guard', cat: 'char', name: 'حارس المنارات', d: 'درع ووشاح', cond: 'final' },
    /* غطاء رأس الطالب */
    { id: 'hair', cat: 'head', name: 'بلا غطاء', free: 1 },
    { id: 'gahfiya', cat: 'head', name: 'قحفية', free: 1 },
    { id: 'cap', cat: 'head', name: 'قبعة', cost: 15 },
    { id: 'helmet', cat: 'head', name: 'خوذة المستكشف', cost: 30 },
    { id: 'gradcap', cat: 'head', name: 'قبعة التخرّج', cond: 'final' },
    /* زينة شخصيات المتعلمة */
    { id: 'a_none', cat: 'acc', name: 'بلا زينة', only: 'f', free: 1 },
    { id: 'bow', cat: 'acc', name: 'فيونكة', only: 'f', free: 1 },
    { id: 'wreath', cat: 'acc', name: 'إكليل ورد', only: 'f', cost: 20 },
    { id: 'tiara', cat: 'acc', name: 'تاج اللؤلؤ', only: 'f', cond: 'final' },
    /* الظهر (للطالب والآلي) */
    { id: 'none', cat: 'back', name: 'بلا شيء', free: 1 },
    { id: 'bag', cat: 'back', name: 'حقيبة المدرسة', free: 1 },
    { id: 'satchel', cat: 'back', name: 'جراب المخطوطات', cost: 20 },
    { id: 'kite', cat: 'back', name: 'طائرة ورقية', cost: 45 },
    { id: 'lamp', cat: 'back', name: 'فانوس الرحلة', lv: 6 },
    { id: 'cape', cat: 'back', name: 'وشاح المنارات', lv: 14 },
    { id: 'pcape', cat: 'back', name: 'وشاح الروّاد', cond: 'pioneer' },
    /* أثر الخطى */
    { id: 't_none', cat: 'trail', name: 'بلا أثر', free: 1 },
    { id: 't_mint', cat: 'trail', name: 'شرر النعناع', lv: 5, color: 0x34D399 },
    { id: 't_gold', cat: 'trail', name: 'غبار الذهب', lv: 12, color: 0xE9C46A },
    { id: 't_star', cat: 'trail', name: 'درب النجوم', lv: 18, color: 0xC4B5FD },
    { id: 't_petal', cat: 'trail', name: 'بتلات الورد', cost: 15, color: 0xF9A8D4 },
    { id: 't_bubble', cat: 'trail', name: 'فقاعات البحر', cost: 15, color: 0x9BE7FF },
    /* ألوان مميزة تُشترى (تُضاف إلى ألوان الشخصية المجانية) */
    { id: 'c_gold', cat: 'color', name: 'ذهبي', hex: '#E9C46A', cost: 25 },
    { id: 'c_pearl', cat: 'color', name: 'لؤلؤي', hex: '#EFEAFB', cost: 25 },
    /* لون الرفيق «نبراس» */
    { id: 'b_mint', cat: 'buddy', name: 'نبراس', d: 'لونه الأول', hex: '#34D399', free: 1 },
    { id: 'b_violet', cat: 'buddy', name: 'نبراس البنفسجي', hex: '#A78BFA', cost: 80 },
    { id: 'b_gold', cat: 'buddy', name: 'نبراس الذهبي', hex: '#E9C46A', cost: 120 },
    /* لوح التنقل: يُفتح بإيقاد أول منارة */
    { id: 'board', cat: 'ride', name: 'لوح المنارات', cond: 'beacon1' }
  ];
  /* الشخصية الابتدائية: الطالب للمتعلم، والفراشة للمتعلمة */
  MNR.defaultAvatar = function (g) { return g === 'f' ? { kind: 'bfly', c: '#F472B6', skin: 1, head: 'hair', back: 'none', trail: 't_none', acc: 'bow' } : { kind: 'student', c: '#34D399', skin: 1, head: 'hair', back: 'bag', trail: 't_none' }; };
  /* هل تناسب الشخصيةُ صيغةَ المخاطبة؟ */
  MNR.fits = function (kind, g) { var it = MNR.item(kind); return !!it && (!it.only || it.only === g); };
  MNR.item = function (id) { return MNR.ITEMS.filter(function (x) { return x.id === id; })[0]; };
  MNR.owns = function (it) {
    var P = prog.P(); if (it.only && it.only !== MNR.G) return false;
    if (!P) return !!it.free;
    if (it.free || P.inv[it.id]) return true;
    if (it.lv) return MNR.level(P.xp).lv >= it.lv;
    if (it.cond === 'final') return !!(P.fin && P.fin.passed);
    if (it.cond === 'beacon1') return prog.lit() >= 1;
    if (it.cond === 'pioneer') return !!P.bd.pioneer;
    return false;
  };
  MNR.lockWhy = function (it) {
    if (it.cost) return it.cost + ' لؤلؤة';
    if (it.lv) return 'المستوى ' + it.lv;
    if (it.cond === 'final') return 'بعد ساحة التحدي الكبرى';
    if (it.cond === 'beacon1') return 'أوقد أول منارة';
    if (it.cond === 'pioneer') return 'هدية من حجز مقعده قبل الموسم الثاني';
    return '';
  };
  /* مسار الموسم: مكافأة عند كل مستوى مذكور (تُكسب باللعب وحده) */
  MNR.PASS = [
    { lv: 2, t: 'pearls', n: 15 }, { lv: 3, t: 'arcade' }, { lv: 4, t: 'item', id: 'pen' }, { lv: 5, t: 'item', id: 't_mint' },
    { lv: 6, t: 'item', id: 'lamp' }, { lv: 7, t: 'hint', n: 2 }, { lv: 8, t: 'pearls', n: 30 }, { lv: 10, t: 'item', id: 'hover' }, { lv: 12, t: 'item', id: 't_gold' },
    { lv: 14, t: 'item', id: 'cape' }, { lv: 16, t: 'pearls', n: 50 }, { lv: 18, t: 'item', id: 't_star' }, { lv: 20, t: 'pearls', n: 80 }
  ];
  MNR.passLabel = function (r) {
    if (r.t === 'pearls') return r.n + ' لؤلؤة';
    if (r.t === 'hint') return 'بوصلتان';
    if (r.t === 'arcade') return 'صالة الألعاب';
    var it = MNR.item(r.id); return it ? (it.cat === 'char' ? 'شخصية ' : '') + it.name : '';
  };

  /* ---------- الأوسمة ---------- */
  MNR.BADGES = [
    { id: 'first', name: 'أول الغيث', d: 'أول تحدٍّ مُجتاز', ic: 'flag' },
    { id: 'star15', name: 'إتقان', d: 'خمس محطات بثلاث نجوم', ic: 'star' },
    { id: 'combo6', name: 'سلسلة ذهبية', d: 'ست إجابات صحيحة متتالية', ic: 'bolt' },
    { id: 'beacon1', name: 'موقد المنارة', d: 'أول منارة موقدة', ic: 'tower' },
    { id: 'beacon7', name: 'فجر الجزيرة', d: 'المنارات كلها موقدة', ic: 'spark' },
    { id: 'pearl50', name: 'غوّاص', d: '50 لؤلؤة من دروب الجزيرة', ic: 'pearl' },
    { id: 'pearlAll', name: 'نوخذة اللؤلؤ', d: 'كل لآلئ الجزيرة', ic: 'pearl' },
    { id: 'scrolls', name: 'جامع القبسات', d: 'المخطوطات الثماني', ic: 'scroll' },
    { id: 'chests', name: 'حلّال المشكلات', d: 'صناديق الحكمة كلها', ic: 'chest' },
    { id: 'hots10', name: 'مفكّر عميق', d: 'عشرة أسئلة ارتقاء', ic: 'eye' },
    { id: 'task5', name: 'أثر خارج الشاشة', d: 'خمس مهام ميدانية منجزة', ic: 'hand' },
    { id: 'race', name: 'سبّاق البوابات', d: 'مضمار البوابات بلا خطأ', ic: 'run' },
    { id: 'daily5', name: 'مثابر', d: 'تحدي اليوم في خمسة أيام', ic: 'clock' },
    { id: 'final', name: 'ألمعي الساحة', d: 'ساحة التحدي الكبرى', ic: 'trophy' },
    { id: 'pioneer', name: 'من الروّاد', d: 'مقعد محجوز قبل انطلاق الموسم الثاني', ic: 'flag' }
  ];
  MNR.award = function (id) {
    var P = prog.P(); if (!P || P.bd[id]) return false;
    var b = MNR.BADGES.filter(function (x) { return x.id === id; })[0]; if (!b) return false;
    P.bd[id] = Date.now(); MNR.store.save(); MNR.emit('badge', b); return true;
  };

  /* ---------- النقاط واللآلئ ---------- */
  MNR.addXP = function (n) {
    var P = prog.P(); if (!P || !n) return;
    var a = MNR.level(P.xp).lv; P.xp += n; var b = MNR.level(P.xp).lv;
    if (b > a) {
      for (var lv = a + 1; lv <= b; lv++) MNR.PASS.forEach(function (r) {
        if (r.lv !== lv) return;
        if (r.t === 'pearls') P.pearls += r.n; else if (r.t === 'hint') P.hint += r.n;
      });
      MNR.emit('level', b);
    }
    MNR.emit('hud');
  };
  MNR.addPearls = function (n) { var P = prog.P(); if (!P) return; P.pearls += n; MNR.emit('hud'); };

  /* ---------- تركيب التحدي من بنك الدرس ---------- */
  var QUOTE = /[﴿﴾«»]/, ALLDEP = /جميع ما سبق|كل ما سبق|لا شيء مما سبق|جميع ما ذكر|كل ما ذكر|ما عدا|ليس من/;
  function typeRank(q) { return { tf: 0, mcq: 1, fill: 2, match: 3, order: 4 }[q.t] || 1; }
  MNR.compose = function (L) {
    var P = prog.P(), miss = (P.miss[L.id] || []);
    var hasTl = L.tl && L.tl.length, hasCase = L.cases && L.cases.length;
    var want = (hasTl || hasCase) ? 5 : 6;
    var idx = MNR.shuffle(L.q.map(function (q, i) { return i; }));
    idx.sort(function (a, b) { return (miss.indexOf(b) >= 0 ? 1 : 0) - (miss.indexOf(a) >= 0 ? 1 : 0); });   // ما أُخطئ فيه سابقًا يعود أولًا
    var cap = { match: 1, order: hasTl ? 0 : 1, fill: 2 }, used = { match: 0, order: 0, fill: 0 }, out = [];
    idx.forEach(function (i) {
      if (out.length >= want) return; var q = L.q[i];
      if (cap[q.t] != null) { if (used[q.t] >= cap[q.t]) return; used[q.t]++; }
      out.push({ k: 'q', i: i, q: q });
    });
    idx.forEach(function (i) { if (out.length < want && !out.some(function (x) { return x.i === i; })) out.push({ k: 'q', i: i, q: L.q[i] }); });
    out.sort(function (a, b) { return typeRank(a.q) - typeRank(b.q); });
    if (hasTl) out.push({ k: 'tl', tl: MNR.pick(L.tl) });
    if (hasCase) out.push({ k: 'case', c: MNR.pick(L.cases) });
    return out;
  };
  function quick(q) { return q.t === 'mcq' || q.t === 'tf' || q.t === 'fill'; }
  /* ساحة التحدي الكبرى: سؤالان من كل منارة، من درسين مختلفين */
  MNR.composeFinal = function () {
    var out = [];
    MNR.BEACONS.forEach(function (b) {
      var Ls = MNR.shuffle(data.pack.byBeacon[b.id] || []).slice(0, 2);
      if (Ls.length === 1) Ls.push(Ls[0]);
      Ls.forEach(function (L) { var qs = L.q.filter(quick); if (qs.length) out.push({ k: 'q', q: MNR.pick(qs), from: L.title }); });
    });
    return MNR.shuffle(out);
  };
  MNR.composeDaily = function () {
    var Ls = data.pack.lessons.filter(prog.passed), out = [];
    MNR.shuffle(Ls).slice(0, 3).forEach(function (L) { var qs = L.q.filter(quick); if (qs.length) out.push({ k: 'q', q: MNR.pick(qs), from: L.title }); });
    return out;
  };
  /* مضمار البوابات: أسئلة قصيرة مما اجتازه اللاعب، بلا نص شرعي ولا نص منقول (لا يتحرك نص قرآني ولا حديث، ولا يُعبر عليه).
     وزيادةً على ضابط ألعاب الدليل: لا يوضع على بوابة لفظ الجلالة ولا ذكر مأثور ولا اسم نبي أو ملَك أو صحابي بصيغة الترضي،
     ولا خيارات سؤال عن آية أو حديث. أسئلة الصواب والخطأ بواباتها «صواب» و«خطأ» وحدهما. */
  var SACRED = /الله|لله|ﷺ|﷽|عليه السلام|عليها السلام|عليهما السلام|عليهم السلام|رضي|سبحان|الحمد|أكبر|أشهد|آمين|بسم|حي على|حيّ على|قد قامت|الصلاة خير|القرآن|سورة|آية|الآية|جبريل|ميكائيل|إسرافيل|النبي|الرسول|رسول/,
    QSRC = /الآية|الآيات|آية|قوله|قال تعالى|الحديث|حديث|قال ﷺ|قال رسول|السورة|سورة/;
  MNR.composeRace = function (n) {
    var pool = [];
    data.pack.lessons.filter(prog.passed).forEach(function (L) {
      L.q.forEach(function (q) {
        if (q.qr || QUOTE.test(q.q) || ALLDEP.test(q.q)) return;
        if (q.t === 'tf') { if (q.q.length <= 90) pool.push({ q: q.q, o: [{ t: 'صواب', ok: q.a === true }, { t: 'خطأ', ok: q.a === false }], why: q.why, from: L.title }); }
        else if (q.t === 'mcq') {
          if (q.q.length > 90 || QSRC.test(q.q) || q.opts.some(function (o) { o = String(o); return o.length > 34 || QUOTE.test(o) || ALLDEP.test(o) || SACRED.test(o); })) return;
          var right = { t: q.opts[q.a], ok: true }, wrong = MNR.shuffle(q.opts.filter(function (o, j) { return j !== q.a; })).slice(0, 2).map(function (o) { return { t: o, ok: false }; });
          pool.push({ q: q.q, o: MNR.shuffle([right].concat(wrong)), why: q.why, from: L.title });
        }
      });
    });
    return MNR.shuffle(pool).slice(0, n || 6);
  };

  /* ---------- رمز الشهادة: يتحقق منه المعلم من لوحته ---------- */
  function norm(t) { return String(t).replace(/[٠-٩]/g, function (x) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(x); }).replace(/[ً-ٟـ]/g, '').replace(/\s+/g, ' ').trim(); }
  MNR.certCode = function (name, grade, season, stars, date) {
    var h = MNR.hashStr(norm(name) + '|' + grade + '|' + season + '|' + stars + '|' + norm(date) + '|MNR-ALM-1');
    return h.toString(36).toUpperCase().padStart(7, '0').slice(-6);
  };
})();
