/* ================= «نداء المنارات» — الواجهات (manarat/js/40-ui.js) =================
   شاشة البداية، وإعداد اللاعب (المخاطبة والصف والموسم والاسم والشخصية)، وواجهة اللعب، والحوار،
   والخريطة، والدفتر (المهام ومسار الموسم والأوسمة)، والمتجر، والإعدادات، ولوحة المعلم، وإعلان الموسم الثاني. */
(function () {
  'use strict';
  var MNR = window.MNR, T = MNR.T, $ = MNR.$, esc = MNR.esc, ic = MNR.ic, G = MNR.game, W = MNR.W, prog = MNR.prog, store = MNR.store;
  var UI = MNR.ui = {}, acts = UI.acts = {}, root, cur = null;

  /* ---------- اللوحات ---------- */
  UI.open = function (html, opt) {
    UI.close(true); opt = opt || {};
    var w = document.createElement('div'); w.className = opt.cls == null ? 'wrap' : opt.cls; w.innerHTML = html; root.appendChild(w);
    cur = { el: w, opt: opt }; G.locked = 1;
    MNR.$$('.fly').forEach(function (f) { flyPlace(f, true); });
    if (!G.touch) { var f = w.querySelector('[data-focus]') || w.querySelector('.btn.pri') || w.querySelector('button'); if (f) try { f.focus({ preventScroll: true }); } catch (e) { } }
    return w;
  };
  UI.close = function (silent) { if (!cur) return; var c = cur; cur = null; c.el.remove(); G.locked = 0; if (c.opt.onClose && !silent) c.opt.onClose(); };
  UI.isOpen = function () { return !!cur; };
  UI.el = function () { return cur && cur.el; };
  function sheet(title, body, o) {
    o = o || {};
    return '<div class="sheet ' + (o.size || '') + '" role="dialog" aria-modal="true" aria-label="' + esc(title) + '"><div class="sh-head"><div>' + (o.kicker ? '<span class="kicker">' + o.kicker + '</span>' : '') + '<h2>' + title + '</h2></div>' +
      (o.noX ? '' : '<button class="sh-x" data-act="close" aria-label="إغلاق">' + ic('x', 18) + '</button>') + '</div>' + body + '</div>';
  }
  UI.sheet = sheet;
  /* أثر المكافأة العابر. واللوحة مفتوحة يظهر فوق حافتها العليا ويصعد عنها، فلا يعبر فوق نصّها (وقد يكون فيه آية أو حديث)؛
     وإن لم يبقَ فوقها متسع (هاتف بالعرض) صار إشعارًا قصيرًا في أعلى الشاشة إن لم يكن فيها إشعار. وفي المضمار يبقى تحت لوحة السؤال.
     يُحسب موضعه ثانية بعد اكتمال رسم اللوحة، وعند فتح لوحة والأثر ما زال ظاهرًا (live). */
  function flyPlace(el, live) {
    if (!el.parentNode) return;
    var sh = cur && cur.el.querySelector('.sheet'), rq = !sh && document.getElementById('raceQ'), r, t;
    if (sh) {
      r = sh.getBoundingClientRect(); if (!live) el.classList.add('up');
      if (r.top < 24) { t = $('#toast'); if (t && t.hidden) MNR.toast(esc(el.textContent), 1200); el.remove(); return; }
      el.style.top = Math.max(0, r.top - (el.classList.contains('up') ? 40 : 54)) + 'px';
    } else if (rq) { r = rq.getBoundingClientRect(); el.style.top = Math.max(window.innerHeight * 0.38, r.bottom + 54) + 'px'; }
  }
  UI.fly = function (text) {
    var el = document.createElement('div'); el.className = 'fly'; el.textContent = text;
    document.body.appendChild(el); flyPlace(el); requestAnimationFrame(function () { flyPlace(el, true); }); setTimeout(function () { el.remove(); }, 1150);
  };
  function bar(a, b) { return '<div class="bar"><i style="width:' + Math.round(100 * a / Math.max(1, b)) + '%"></i></div>'; }

  /* ---------- شاشة البداية ---------- */
  UI.title = function () {
    UI.close(true); G.mode = 'title'; G.avatar.group.visible = false; G.buddy.visible = false; G.setTarget(null); $('#hud').hidden = true; W.setDawn(0.16, true);
    var P = store.player(), list = store.list(), s1 = MNR.seasonInfo(P ? P.season : 1) || MNR.seasonInfo(1), booked = store.data.pre.s2, lv = P ? MNR.level(P.xp).lv : 0, s2open = MNR.data.seasonOpen(2);
    MNR.G = P ? P.g : 'm';
    var old = $('#title'); if (old) old.remove();
    var el = document.createElement('div'); el.className = 'screen'; el.id = 'title';
    el.innerHTML = '<div class="t-top"><div class="grp">' + (/\/manarat\//.test(location.pathname) ? '<a class="link" href="../index.html#tools">' + ic('next', 16) + ' أدواتي في الدليل</a>' : '') + '</div>' +
      '<div class="grp"><button class="icon-btn" data-act="snd" aria-label="الصوت" aria-pressed="' + !!store.data.set.snd + '">' + ic(store.data.set.snd ? 'sound' : 'mute') + '</button><button class="btn sm" data-act="teacher">للمعلم</button></div></div>' +
      '<div class="t-main"><span class="t-season">' + MNR.seasonTitle(s1.n) + ' · ' + esc(s1.name) + '</span><h1>' + MNR.NAME + '</h1>' +
      '<p>سبع منارات خفت نورها، وجزيرة تنتظر من يوقدها بعلمه. اجتز تحديات دروسك محطةً محطة، ثم اعبر إلى ساحة التحدي الكبرى.</p>' +
      '<div class="t-acts">' + (P ? '<button class="btn pri lg" data-act="continue">' + ic('play') + ' تابع الرحلة</button><span class="hint">' + esc(P.name) + ' · الصف ' + MNR.GRADES[P.grade] + ' · المستوى ' + lv + '</span>' : '<button class="btn pri lg" data-act="new">' + ic('play') + ' ابدأ الرحلة</button>') +
      (list.length ? '<button class="link" data-act="players">' + (P ? 'لاعب آخر' : 'اللاعبون على هذا الجهاز') + ' ' + ic('arrow', 16) + '</button>' : '') + '</div>' +
      (MNR.data.manifest.note ? '<p class="hint" style="margin-top:10px">' + esc(MNR.data.manifest.note) + '</p>' : '') +
      (store.ok ? '' : '<p class="hint" style="margin-top:10px;color:var(--acc-ink)">هذا المتصفح لا يحفظ التقدّم (التصفح الخاص أو التخزين مغلق): ما تنجزه يضيع عند إغلاق الصفحة.</p>') +
      (s2open ? (P && P.season >= 2 ? '' : '<div class="t-side"><span class="kicker">الموسم الثاني · ' + MNR.seasonInfo(2).term + '</span><b>' + esc(MNR.seasonInfo(2).name) + '</b><p>انطلق الموسم الثاني: محطات ' + MNR.seasonInfo(2).term + ' مفتوحة الآن.</p><button class="btn sm" data-act="s2go">' + ic('flag', 16) + ' ابدأ الموسم الثاني</button></div>') :
      '<div class="t-side"><span class="kicker">الموسم الثاني · ' + MNR.SEASON2.term + '</span><b>' + MNR.SEASON2.name + '</b><p>' + MNR.SEASON2.line + '</p>' +
      (booked ? '<span class="chip acc">' + ic('check', 14) + ' مقعدك محجوز</span> <button class="link" data-act="teaser">التفاصيل</button>' : '<button class="btn sm" data-act="teaser">' + ic('flag', 16) + ' قريبًا · احجز مقعدك</button>') + '</div>') + '</div>';
    root.appendChild(el);
  };
  function hideTitle() { var t = $('#title'); if (t) t.remove(); }
  acts.snd = function (b) { store.data.set.snd = !store.data.set.snd; store.save(); MNR.snd('tap'); if (MNR.amb) MNR.amb.sync(); if ($('#title')) UI.title(); else UI.settings(); };
  acts.close = function () { MNR.snd('tap'); UI.close(); };
  acts.continue = function () { MNR.snd('tap'); hideTitle(); UI.enter(store.player()); };
  acts.new = function () { MNR.snd('tap'); hideTitle(); UI.setup(); };
  acts.players = function () {
    var rows = store.list().map(function (p) {
      var lv = MNR.level(p.xp).lv, st = 0; for (var k in p.ls) st += p.ls[k].s || 0;
      return '<div class="row"><div class="grow"><b>' + esc(p.name) + '</b><small>الصف ' + MNR.GRADES[p.grade] + ' · الموسم ' + p.season + ' · المستوى ' + lv + ' · ' + st + ' نجمة</small></div><button class="btn sm pri" data-act="pick" data-id="' + p.id + '">تابع</button><button class="btn sm" data-act="delp" data-id="' + p.id + '" aria-label="حذف ' + esc(p.name) + '">حذف</button></div>';
    }).join('');
    UI.open(sheet('اللاعبون على هذا الجهاز', '<div class="rows">' + rows + '</div><div class="sh-foot"><button class="btn" data-act="newFromList">' + ic('user') + ' لاعب جديد</button><span class="hint">التقدّم محفوظ على هذا الجهاز وحده.</span></div>'));
  };
  acts.pick = function (b) { store.data.cur = b.dataset.id; store.save(); UI.close(); hideTitle(); UI.enter(store.player()); };
  acts.delp = function (b) {
    if (b.dataset.sure) { store.remove(b.dataset.id); UI.close(); UI.title(); if (store.list().length) acts.players(); return; }
    b.dataset.sure = 1; b.textContent = 'تأكيد الحذف'; b.classList.add('pri');
  };
  acts.newFromList = function () { UI.close(); hideTitle(); UI.setup(); };
  /* الموسم الثاني حين يُفتح: لاعب جديد بالاسم والصف نفسيهما، وتقدّم الموسم الأول يبقى محفوظًا */
  acts.s2go = function () { var P = store.player(); MNR.snd('tap'); draft = { g: P ? P.g : 'm', grade: P ? P.grade : 8, season: 2, name: P ? P.name : '', av: MNR.defaultAvatar(P ? P.g : 'm') }; hideTitle(); UI.setup(); };

  /* ---------- إعلان الموسم الثاني والحجز المسبق ---------- */
  UI.teaser = function () {
    var booked = store.data.pre.s2, P = store.player();
    UI.open(sheet(MNR.SEASON2.name, '<p>' + MNR.SEASON2.line + ' تنطلق مع ' + MNR.SEASON2.term + '.</p>' +
      '<div class="rows" style="margin-top:12px"><div class="row">' + ic('book') + '<div class="grow"><b>دروس الفصل الثاني</b><small>لكل صف من السادس إلى التاسع، بمحطات جديدة توقد المنارات من جديد.</small></div></div>' +
      '<div class="row">' + ic('bolt') + '<div class="grow"><b>تحديات جديدة</b><small>أسئلة ومواقف وأسئلة ارتقاء من دروس الفصل الثاني، وساحة كبرى جديدة وشهادة ثانية.</small></div></div>' +
      '<div class="row">' + ic('gift') + '<div class="grow"><b>هدية الروّاد</b><small>من يحجز مقعده الآن يجد في الموسم الثاني شارة «من الروّاد» ووشاحًا خاصًّا.</small></div></div></div>' +
      (booked ? '<p class="note acc" style="margin-top:14px">' + ic('check', 16) + ' مقعدك محجوز منذ ' + MNR.dateTxt(booked) + '. هدية الروّاد بانتظارك عند انطلاق الموسم.</p>' : '') +
      '<div class="sh-foot">' + (booked ? '' : '<button class="btn pri" data-act="book" data-focus>' + ic('flag') + ' ' + T('احجز مقعدي', 'احجزي مقعدي') + '</button>') + '<span class="hint">الحجز مجاني، ويُحفظ على هذا الجهاز.</span></div>', { kicker: 'الموسم الثاني · ' + MNR.SEASON2.term + ' · قريبًا' }));
  };
  acts.teaser = function () { MNR.snd('tap'); UI.teaser(); };
  acts.book = function () { store.data.pre.s2 = MNR.today(); store.save(); MNR.snd('level'); UI.teaser(); if ($('#title')) { UI.close(true); UI.title(); UI.teaser(); } };

  /* ---------- إعداد اللاعب: المخاطبة والصف والموسم والاسم، ثم الشخصية ---------- */
  var draft = null;
  UI.setup = function (step) {
    if (!draft) draft = { g: 'm', grade: 8, season: 1, name: '', av: MNR.defaultAvatar('m') };
    if (!MNR.data.has(draft.season, draft.grade)) { var okG = [8, 6, 7, 9].filter(function (g) { return MNR.data.has(draft.season, g); })[0]; if (okG) draft.grade = okG; else draft.season = 1; }
    MNR.G = draft.g; G.mode = 'creator'; G.creatorYaw = Math.PI - 0.35; G.avatar.build(draft.av); G.avatar.group.visible = true; G.buddy.visible = true; $('#hud').hidden = true; W.setDawn(0.62, true);
    if (step === 2) return creator(true);
    var s2 = MNR.data.seasonOpen(2);
    var h = '<div class="side" role="dialog" aria-label="لاعب جديد"><div class="sh-head"><div><span class="kicker">الخطوة 1 من 2</span><h2>من يبدأ الرحلة؟</h2></div><button class="sh-x" data-act="setupX" aria-label="رجوع">' + ic('x', 18) + '</button></div>' +
      '<div class="field"><span class="lbl">أخاطبك بصيغة</span><div class="seg" role="group">' + [['m', 'متعلم'], ['f', 'متعلمة']].map(function (x) { return '<button data-act="sg" data-v="' + x[0] + '" aria-pressed="' + (draft.g === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div></div>' +
      '<div class="field"><span class="lbl">الصف</span><div class="seg" role="group">' + [6, 7, 8, 9].map(function (g) { return '<button data-act="sgr" data-v="' + g + '" aria-pressed="' + (draft.grade === g) + '"' + (MNR.data.has(draft.season, g) ? '' : ' disabled title="لم تُضف دروسه في هذا الموسم بعد"') + '>' + MNR.GRADES[g] + '</button>'; }).join('') + '</div></div>' +
      '<div class="field"><span class="lbl">الموسم</span><div class="seg" role="group"><button data-act="sse" data-v="1" aria-pressed="' + (draft.season === 1) + '">الموسم الأول<small>الفصل الدراسي الأول</small></button>' +
      (s2 ? '<button data-act="sse" data-v="2" aria-pressed="' + (draft.season === 2) + '">الموسم الثاني<small>' + MNR.SEASON2.term + '</small></button>' : '<button data-act="teaser">الموسم الثاني<small>قريبًا · احجز مقعدك</small></button>') + '</div></div>' +
      '<div class="field"><label for="pname">' + T('اسمك', 'اسمكِ') + '</label><input type="text" id="pname" maxlength="28" autocomplete="off" value="' + esc(draft.name) + '" placeholder="' + T('اكتب اسمك كما تريده في شهادتك', 'اكتبي اسمكِ كما تريدينه في شهادتكِ') + '"><span class="hint">يظهر الاسم في الشهادة، ويبقى على هذا الجهاز وحده.</span></div>' +
      '<div class="sh-foot"><button class="btn pri" data-act="toChar">' + T('اختر شخصيتك', 'اختاري شخصيتكِ') + ' ' + ic('arrow', 18) + '</button></div></div>';
    UI.open(h, { cls: 'host' });
  };
  function keepName() { var i = $('#pname'); if (i) draft.name = i.value.trim(); }
  acts.setupX = function () { draft = null; UI.close(true); UI.title(); };
  acts.sg = function (b) { keepName(); draft.g = b.dataset.v; if (!draft.touched || !MNR.fits(draft.av.kind, draft.g)) { draft.av = MNR.defaultAvatar(draft.g); draft.touched = 0; } UI.setup(); };
  acts.sgr = function (b) { keepName(); draft.grade = +b.dataset.v; UI.setup(); };
  acts.sse = function (b) { keepName(); draft.season = +b.dataset.v; UI.setup(); };
  acts.toChar = function () {
    keepName(); var i = $('#pname');
    if (draft.name.length < 2) { MNR.toast(T('اكتب اسمك أولًا (حرفان على الأقل)', 'اكتبي اسمكِ أولًا (حرفان على الأقل)')); if (i) i.focus(); return; }
    MNR.snd('tap'); UI.setup(2);
  };

  /* المتجر: الشخصيات والألوان والزينة ولون «نبراس». تُجرَّب القطعة على الشخصية قبل شرائها باللآلئ.
     وعند إنشاء اللاعب: اختيار الشخصية المجانية وحده. */
  var wtab = 'char', trial = null;     // trial: {it, av} قطعة تُجرَّب على نسخة من الشخصية ولا تُحفظ
  var TABS = { char: 'الشخصيات', color: 'الألوان', head: 'الرأس', acc: 'الزينة', back: 'الظهر', trail: 'الأثر', buddy: 'نبراس' };
  function avNow() { return UI._new ? draft.av : store.player().av; }
  function avShown() { return trial ? trial.av : avNow(); }
  function apply(av, it) {
    if (it.cat === 'char') { av.kind = it.id; if (it.acc && !av.acc) av.acc = 'bow'; }
    else if (it.cat === 'head') av.head = it.id; else if (it.cat === 'back') av.back = it.id; else if (it.cat === 'trail') av.trail = it.id;
    else if (it.cat === 'acc') av.acc = it.id; else if (it.cat === 'color') av.c = it.hex; else if (it.cat === 'buddy') av.bud = it.id;
  }
  function budHex(av) { var b = av && MNR.item(av.bud || 'b_mint'); return b && b.hex ? b.hex : '#34D399'; }
  function show(av) { G.avatar.build(av); G.setBuddy(budHex(av)); }
  function creator(isNew) {
    UI._new = isNew;
    var P = isNew ? null : store.player(), av = avShown(), cat = MNR.item(av.kind) || MNR.item('robot');
    function state(it) { return isNew ? (it.free ? 'own' : 'lock') : (MNR.owns(it) ? 'own' : (it.cost ? 'buy' : 'lock')); }
    function worn(it) {
      var a = avNow(); if (it.cat === 'char') return a.kind === it.id; if (it.cat === 'color') return a.c === it.hex; if (it.cat === 'buddy') return (a.bud || 'b_mint') === it.id;
      if (it.cat === 'trail') return (a.trail || 't_none') === it.id; if (it.cat === 'acc') return (a.acc || 'a_none') === it.id; return a[it.cat] === it.id;
    }
    function tile(it) {
      var st = state(it), on = worn(it), tr = trial && trial.it.id === it.id, sub, chip = it.hex ? '<i class="cdot" style="--c:' + it.hex + '"></i>' : '';
      if (tr) sub = ic('eye', 12) + ' تجربة';
      else if (on) sub = ic('check', 12) + ' ' + (it.cat === 'char' ? (isNew ? 'مختارة' : 'شخصيتك') : 'مختار');
      else if (st === 'own') sub = esc(it.d || 'لك');
      else if (st === 'buy') sub = ic('pearl', 12) + ' <bdi>' + it.cost + '</bdi>';
      else sub = ic('lock', 12) + ' ' + (isNew ? 'تُفتح باللعب' : MNR.lockWhy(it));
      return '<button class="tile ' + st + (st === 'buy' && P && P.pearls >= it.cost ? ' can' : '') + '" data-act="wear" data-id="' + it.id + '" aria-pressed="' + (on || tr) + '"><b>' + chip + esc(it.name) + '</b><small>' + sub + '</small></button>';
    }
    function list(c) { return MNR.ITEMS.filter(function (it) { return it.cat === c && (!it.only || it.only === MNR.G); }); }
    function tiles(c) { return '<div class="tiles">' + list(c).map(tile).join('') + '</div>'; }
    var tabs = ['char', 'color']; if (cat.head) tabs.push('head'); if (cat.acc) tabs.push('acc'); if (cat.back) tabs.push('back'); if (!isNew) tabs.push('trail', 'buddy');
    if (tabs.indexOf(wtab) < 0) wtab = 'char';
    var body;
    if (wtab === 'color') {
      var pal = cat.pal === 'f' ? MNR.ACCENTS_F : MNR.ACCENTS;
      body = '<span class="lbl">ألوان مجانية</span><div class="sws" style="margin-block:8px 14px">' + pal.map(function (c) { return '<button class="sw" style="--c:' + c + '" data-act="col" data-v="' + c + '" aria-pressed="' + (avNow().c === c && !trial) + '" aria-label="لون"></button>'; }).join('') + '</div>' +
        (isNew ? '' : '<span class="lbl">ألوان مميزة</span>' + tiles('color')) +
        (av.kind === 'student' ? '<span class="lbl" style="display:block;margin-top:14px">لون البشرة</span><div class="sws" style="margin-top:8px">' + MNR.SKINS.map(function (c, i) { return '<button class="sw" style="--c:' + c + '" data-act="skin" data-v="' + i + '" aria-pressed="' + (avNow().skin === i) + '" aria-label="لون البشرة"></button>'; }).join('') + '</div>' : '');
    } else body = tiles(wtab);
    var foot;
    if (isNew) foot = '<button class="btn pri lg" data-act="begin">' + ic('play') + ' ' + T('ابدأ المغامرة', 'ابدئي المغامرة') + '</button>';
    else if (trial) {
      var it = trial.it, need = it.cost ? it.cost - P.pearls : 0;
      foot = '<div class="buy"><span><b>' + esc(it.name) + '</b><small>' + (it.cost ? (need > 0 ? 'ينقصك <bdi>' + need + '</bdi> لؤلؤة: تُجمع من المحطات ودروب الجزيرة' : 'السعر <bdi>' + it.cost + '</bdi> لؤلؤة، ومعك <bdi>' + P.pearls + '</bdi>') : 'تُفتح بـ: ' + MNR.lockWhy(it)) + '</small></span>' +
        (it.cost ? '<button class="btn pri" data-act="buy"' + (need > 0 ? ' disabled' : '') + ' data-focus>' + ic('pearl', 18) + ' ' + T('اشترِ', 'اشتري') + ' بـ <bdi>' + it.cost + '</bdi></button>' : '') + '<button class="btn" data-act="untry">تراجع</button></div>';
    } else foot = '<button class="btn pri" data-act="wardDone">تم</button>';
    var h = '<div class="side shop" role="dialog" aria-label="' + (isNew ? 'اختيار الشخصية' : 'المتجر') + '"><div class="sh-head"><div><span class="kicker">' + (isNew ? 'الخطوة 2 من 2' : ic('pearl', 14) + ' معك <bdi>' + P.pearls + '</bdi> لؤلؤة') + '</span><h2>' + (isNew ? T('اختر شخصيتك', 'اختاري شخصيتكِ') : 'المتجر') + '</h2></div>' +
      '<button class="sh-x" data-act="' + (isNew ? 'backSetup' : 'wardDone') + '" aria-label="' + (isNew ? 'رجوع' : 'إغلاق') + '">' + ic(isNew ? 'next' : 'x', 18) + '</button></div>' +
      '<div class="tabs" role="tablist">' + tabs.map(function (t) { return '<button role="tab" data-act="wtab" data-v="' + t + '" aria-selected="' + (wtab === t) + '">' + TABS[t] + '</button>'; }).join('') + '</div>' + body +
      '<p class="hint" style="margin-top:12px">' + (isNew ? 'اسحب على الشخصية لتديرها. وفي المتجر شخصيات وزينة تُشترى باللآلئ.' : T('اضغط أي قطعة لتجرّبها على شخصيتك قبل شرائها. واسحب على الشخصية لتديرها.', 'اضغطي أي قطعة لتجرّبيها على شخصيتكِ قبل شرائها. واسحبي على الشخصية لتديريها.')) + '</p>' +
      '<div class="sh-foot">' + foot + '</div></div>';
    UI.open(h, { cls: 'host' }); UI._new = isNew;
  }
  acts.wtab = function (b) { wtab = b.dataset.v; creator(UI._new); };
  acts.backSetup = function () { UI.setup(); };
  function rebuild() { show(avShown()); if (!UI._new) store.save(); creator(UI._new); }
  function untry() { trial = null; }
  acts.col = function (b) { untry(); avNow().c = b.dataset.v; if (UI._new) draft.touched = 1; rebuild(); };
  acts.skin = function (b) { untry(); avNow().skin = +b.dataset.v; rebuild(); };
  acts.wear = function (b) {
    var it = MNR.item(b.dataset.id), own = UI._new ? !!it.free : MNR.owns(it);
    if (UI._new && !own) { MNR.toast('تُفتح باللعب: تجدها في المتجر داخل الجزيرة'); return; }
    if (!own) { var a = JSON.parse(JSON.stringify(avNow())); apply(a, it); trial = { it: it, av: a }; MNR.snd('tap'); rebuild(); return; }
    untry(); apply(avNow(), it); if (UI._new && it.cat === 'char') draft.touched = 1;
    MNR.snd('tap'); rebuild();
  };
  acts.untry = function () { untry(); MNR.snd('tap'); rebuild(); };
  acts.buy = function () {
    var P = store.player(), it = trial && trial.it; if (!it || !it.cost) return;
    if (P.pearls < it.cost) { MNR.toast('ينقصك ' + (it.cost - P.pearls) + ' لؤلؤة'); return; }
    P.pearls -= it.cost; P.inv[it.id] = 1; apply(P.av, it); untry(); store.save(); MNR.emit('hud');
    var s = W.spawn; MNR.snd('chest'); G.cheer(); G.burst(s.x, W.H(s.x, s.z) + 1.4, s.z, '#E9C46A', 10, 1.1, 1.6);
    MNR.toast(ic('bag', 18) + ' صار لك «' + esc(it.name) + '»', 2800); rebuild();
  };
  acts.begin = function () {
    var P = store.create({ name: draft.name, g: draft.g, grade: draft.grade, season: draft.season, av: draft.av }); draft = null; MNR.snd('level'); UI.close(true); UI.enter(P);
  };
  acts.wardDone = function () { if (trial) { untry(); show(avNow()); } UI.close(true); G.mode = 'play'; G.avatar.group.rotation.y = G.player.yaw; $('#hud').hidden = false; W.refresh(true); UI.hud(); };
  UI.wardrobe = function () { wtab = 'char'; trial = null; G.mode = 'creator'; G.creatorYaw = Math.PI - 0.35; $('#hud').hidden = true; creator(false); };

  /* ---------- دخول العالم ---------- */
  UI.enter = function (P) {
    MNR.G = P.g; store.data.cur = P.id; P.last = Date.now(); store.save();
    MNR.toast('تُجهَّز جزيرة الصف ' + MNR.GRADES[P.grade] + '…', 1500);
    MNR.data.loadPack(P.season, P.grade).then(function () {
      W.setPack(MNR.data.pack); W.refresh(true); G.spawn(P); G.mode = 'play'; $('#hud').hidden = false; UI.hud(); UI.quest(); if (MNR.amb) MNR.amb.start();
      if (P.season >= 2 && store.data.pre.s2) MNR.award('pioneer');
      if (!P.flags.intro) intro(P); else if (!P.cert && P.fin && P.fin.passed) MNR.cert.offer();
    }).catch(function () { MNR.toast('تعذّر تحميل دروس هذا الصف. تحقق من الاتصال ثم أعد المحاولة.', 5000); UI.title(); });
  };
  function intro(P) {
    var L = [
      'السلام عليكم يا ' + P.name + '! أنا «نبراس»، رفيقك في جزيرة المنارات.',
      'كانت سبع منارات تضيء دروب الجزيرة بالعلم. ثم هُجرت الدروس، فخفت نورها منارةً بعد منارة، وطال الليل.',
      'في كل منطقة محطات تحدٍّ من دروس صفك. ' + T('اجتزها توقد', 'اجتازيها توقدي') + ' منارتها، ويقترب الفجر خطوة.',
      'وحين تضيء المنارات كلها تُفتح ساحة التحدي الكبرى… وهناك شهادة تنتظر ' + T('صاحبها', 'صاحبتها') + '.',
      G.touch ? T('حرّك', 'حرّكي') + ' العصا في يسار الشاشة لتمشي، و' + T('اسحب', 'اسحبي') + ' في يمينها لتدير النظر. والزر الأخضر يدلّك على مهمتك.' : T('تحرّك', 'تحرّكي') + ' بالأسهم أو WASD، و' + T('اقفز', 'اقفزي') + ' بالمسافة، و' + T('اسحب', 'اسحبي') + ' بالفأرة لتدير النظر. السهم الأخضر يدلّك على مهمتك.'
    ];
    if (P.season >= 2) { var si = MNR.seasonInfo(P.season) || {}; L[1] = 'عادت السفن من وراء الأفق بدروس ' + (si.term || 'فصل جديد') + '، فخفت نور المنارات من جديد إلى أن تُجتاز محطاتها.'; }
    UI.say('نبراس', '#34D399', L, function () { P.flags.intro = 1; store.save(); UI.quest(); });
  }

  /* ---------- الحوار ---------- */
  UI.say = function (name, color, lines, done) {
    var i = 0;
    function show() {
      UI.open('<div class="dlg" role="dialog" aria-label="' + esc(name) + '"><span class="who-n" style="--c:' + color + '"><i></i>' + esc(name) + '</span><p>' + MNR.rich(lines[i]) + '</p><div class="sh-foot"><button class="btn pri" data-act="sayNext" data-focus>' + (i < lines.length - 1 ? 'التالي' : 'حسنًا') + '</button>' +
        (lines.length > 1 ? '<span class="hint">' + MNR.frac(i + 1, lines.length) + '</span><span class="sp"></span><button class="link" data-act="saySkip">تخطَّ</button>' : '') + '</div></div>', { cls: 'host' });
    }
    acts.sayNext = function () { MNR.snd('tap'); i++; if (i < lines.length) show(); else { UI.close(true); if (done) done(); } };
    acts.saySkip = function () { UI.close(true); if (done) done(); };
    show();
  };

  /* ---------- واجهة اللعب ---------- */
  UI.hud = function () {
    var P = store.player(); if (!P || !MNR.data.pack) return;
    var L = MNR.level(P.xp);
    $('#hLv').textContent = L.lv; $('#hName').textContent = P.name; $('#hTitle').textContent = MNR.titleOf(L.lv); $('#hXp').style.width = Math.round(100 * L.into / L.need) + '%';
    $('#hPearl').textContent = P.pearls; $('#hLit').innerHTML = MNR.frac(prog.lit(), prog.litOf()); $('#hStar').textContent = prog.stars();
    var ride = $('#bRide'), has = MNR.owns(MNR.item('board')); ride.hidden = !has; ride.setAttribute('aria-pressed', !!G.ride);
    var tk = 0; for (var k in P.tk) if (P.tk[k] === 1) tk++;
    $('#jDot').hidden = !(tk || canDaily(P));
  };
  UI.quest = function () {
    var P = store.player(), q = $('#quest'); if (!P || !MNR.data.pack) return;
    var L = prog.nextMain(), h;
    if (L) { var S = W.stations.filter(function (s) { return s.L === L; })[0], b = MNR.beacon(L.beacon); G.setTarget(S); h = '<span class="kicker">المهمة الحالية</span><b>' + esc(L.title) + '</b><small>' + b.place + (L.sub ? ' · ' + esc(L.sub) : '') + '</small>'; }
    else if (!(P.fin && P.fin.passed)) { G.setTarget({ x: 0, y: 0.45, z: 2.6 }); h = '<span class="kicker">المهمة الحالية</span><b>ساحة التحدي الكبرى</b><small>المنارات كلها موقدة. البوابة مفتوحة في وسط الجزيرة.</small>'; }
    else { G.setTarget(null); var ns = P.season + 1; h = '<span class="kicker">أتممت ' + MNR.seasonTitle(P.season) + '</span><b>شهادتك في دفترك</b><small>' + (MNR.data.seasonOpen(ns) ? MNR.seasonTitle(ns) + ' مفتوح: ابدأه من شاشة البداية.' : (ns === 2 ? 'الموسم الثاني قريب.' : 'موسم جديد قريب.')) + '</small>'; }
    q.innerHTML = h;
  };
  MNR.on('hud', UI.hud);
  MNR.on('near', function (pt) {
    var b = $('#prompt'); if (!pt) { b.hidden = true; return; }
    b.hidden = false; b.innerHTML = MNR.act.label(pt) + ' <kbd>E</kbd>';
  });
  MNR.on('interact', function () { if (G.near && !UI.isOpen() && G.mode === 'play') MNR.act.run(G.near); });
  acts.interact = function () { MNR.emit('interact'); };
  MNR.on('stick', function (s, d) { var el = $('#stick'); if (!s) { el.hidden = true; return; } el.hidden = false; el.style.left = s.x + 'px'; el.style.top = s.y + 'px'; el.firstElementChild.style.transform = 'translate(' + d.x + 'px,' + d.y + 'px)'; });
  MNR.on('esc', function () { if (UI.isOpen()) { var c = cur; if (c && c.el.querySelector('[data-act="close"]')) UI.close(); } else if (G.mode === 'play') UI.settings(); });
  MNR.on('key', function (k) { if (UI.isOpen() || G.mode !== 'play') return; if (k === 'map') UI.map(); else UI.journal(); });
  MNR.on('pearl', function () {
    var P = store.player(); P.pearls++; MNR.addXP(2); var n = prog.count(P.pg);
    if (n === 50) MNR.award('pearl50'); if (n === W.pearls.length) MNR.award('pearlAll'); UI.hud();
  });
  MNR.on('level', function (lv) {
    var r = MNR.PASS.filter(function (x) { return x.lv === lv; })[0]; MNR.snd('level'); G.cheer(); G.burst(G.player.x, G.player.y + 1.6, G.player.z, '#9DB0FF', 26, 3.4, 4);
    MNR.toast('المستوى ' + lv + (r ? ' · مكافأة: ' + MNR.passLabel(r) : '') + ' · ' + MNR.titleOf(lv), 3600); UI.hud();
  });
  MNR.on('badge', function (b) { setTimeout(function () { MNR.toast(ic(b.ic, 18) + ' وسام جديد: ' + b.name, 3200); MNR.snd('chest'); }, 900); });
  MNR.on('tick', function () { var P = store.player(); if (P && !UI._rest && P.t > 0 && G.time > 45 * 60) { UI._rest = 1; MNR.toast('مرّت 45 دقيقة من اللعب. خذ استراحة وحرّك جسمك قليلًا.', 6000); } });

  /* ---------- التفاعل مع نقاط العالم ---------- */
  MNR.act = {
    can: function (pt) { var P = store.player(); if (pt.kind === 'chest') return !P.ch[pt.C.id]; return true; },
    label: function (pt) {
      if (pt.kind === 'station') { var st = pt.S.state; return st === 'lock' ? ic('lock', 18) + ' محطة مغلقة' : (st === 'done' ? 'أعد التحدي' : T('ابدأ التحدي', 'ابدئي التحدي')); }
      if (pt.kind === 'drone') return T('تحدّث مع ', 'تحدّثي مع ') + pt.b.drone;
      if (pt.kind === 'chest') return T('افتح صندوق الحكمة', 'افتحي صندوق الحكمة');
      if (pt.kind === 'scroll') return T('اقرأ المخطوطة', 'اقرئي المخطوطة');
      if (pt.kind === 'shop') return 'المتجر';
      if (pt.kind === 'arcade') return (MNR.arcade.open_(store.player()) ? '' : ic('lock', 18) + ' ') + 'صالة الألعاب';
      if (pt.kind === 'scope') return T('انظر عبر المنظار', 'انظري عبر المنظار');
      if (pt.kind === 'gate') return W.gate.open ? T('ادخل ساحة التحدي الكبرى', 'ادخلي ساحة التحدي الكبرى') : ic('lock', 18) + ' البوابة مغلقة';
      if (pt.kind === 'race') return 'مضمار البوابات';
      return 'تفاعل';
    },
    run: function (pt) {
      var P = store.player(); MNR.snd('tap');
      if (pt.kind === 'station') {
        if (pt.S.state === 'lock') { var list = MNR.data.pack.byBeacon[pt.S.L.beacon], prev = list[list.indexOf(pt.S.L) - 1]; MNR.toast('تُفتح هذه المحطة بعد «' + prev.title + '»'); return; }
        MNR.ch.start(pt.S);
      } else if (pt.kind === 'drone') talk(pt.b);
      else if (pt.kind === 'chest') MNR.puzzles.open(pt.C);
      else if (pt.kind === 'scroll') UI.scroll(pt.S);
      else if (pt.kind === 'shop') UI.wardrobe();
      else if (pt.kind === 'arcade') MNR.arcade.open();
      else if (pt.kind === 'scope') { if (MNR.data.seasonOpen(2)) MNR.toast(P.season >= 2 ? 'هذه رحلة الموسم الثاني: أوقد مناراتها من جديد.' : 'انطلق الموسم الثاني: ابدأه من شاشة البداية.', 3200); else UI.teaser(); }
      else if (pt.kind === 'gate') { if (!W.gate.open) { MNR.toast('تُفتح البوابة حين تضيء المنارات كلها (' + prog.lit() + ' من ' + prog.litOf() + ')'); return; } MNR.ch.final(); }
      else if (pt.kind === 'race') MNR.race.intro();
    }
  };
  var TIP = {
    akhlaq: 'في السوق صندوق حكمة قرب بيت البادكير، ومخطوطة لمن يدور خلفه.', hadith: 'اصعد درج الكتب العملاقة: في أعلاه مخطوطة. وصندوق الحكمة تحت المظلة.',
    sira: 'عند البئر صندوق حكمة، وعلى الكثيب البعيد مخطوطة لمن يصبر على الرمل.', aqida: 'عند ذات الحلق صندوق حكمة، وخلف قبة المرصد مخطوطة.',
    tadabbur: 'في الجوسق صندوق حكمة، وعلى جسر البركة مخطوطة. الماء لا يُمشى عليه: اعبر من الجسر.', fiqh: 'قرب الميضأة صندوق حكمة، وخلف الجامع مخطوطة.',
    tartil: 'في فناء المدرسة صندوق حكمة، وفي آخر نفق الحلقات مخطوطة.'
  };
  function talk(b) {
    var P = store.player(), x = prog.beacon(b.id); P.flags['v_' + b.id] = 1; store.save();
    var L = ['أنا «' + b.drone + '»، حارس ' + b.name + '. هذه ' + b.place + '، ومجالها: ' + b.dom + '.'];
    if (x.lit) L.push('منارتنا موقدة بفضل الله ثم بجهدك. ' + T('عُد', 'عودي') + ' إلى أي محطة لتزيد نجومها.');
    else L.push('في المنطقة ' + x.n + ' محطات، اجتزت منها ' + x.done + '. المحطة المضيئة بلون المنارة مفتوحة، والرمادية تُفتح بعد سابقتها.');
    L.push(TIP[b.id]);
    UI.say(b.drone, b.css, L);
  }

  /* ---------- مخطوطات «قبس»: بطاقة حوار وتدبر ---------- */
  UI.scroll = function (S) {
    var P = store.player();
    MNR.data.loadQabas().then(function (Q) {
      var cat = Q.filter(function (c) { return c.k === S.cat; })[0]; if (!cat) { MNR.toast('تعذّر فتح المخطوطة الآن'); return; }
      var first = !P.sc[S.id], day = Math.floor(Date.now() / 864e5), c = cat.cards[(MNR.hashStr(S.id) + day) % cat.cards.length], body = '';
      if (c.ay) body += '<div class="ch-x"><span class="q-ay">﴿' + esc(c.ay) + '﴾</span> <small class="hint">' + esc(c.ref || '') + '</small></div>';
      if (c.a && c.b) body += '<p class="ch-q" style="margin-bottom:8px">أيهما تقدّم، ولماذا؟</p><div class="rows"><div class="row"><div class="grow">' + MNR.rich(c.a) + '</div></div><div class="row"><div class="grow">' + MNR.rich(c.b) + '</div></div></div>';
      else body += (c.tag ? '<span class="chip">' + esc(c.tag) + '</span>' : '') + '<p class="ch-q">' + MNR.rich(c.q) + '</p>' + (c.t ? '<p>' + MNR.rich(c.t) + '</p>' : '');
      if (c.dp) body += '<p class="note" style="margin-top:12px"><b>تعمّق: </b>' + MNR.rich(c.dp) + '</p>';
      body += '<div class="sh-foot"><button class="btn pri" data-act="close" data-focus>' + T('فكّرتُ فيها', 'فكّرتُ فيها') + '</button><span class="hint">في المخطوطة بطاقة جديدة كل يوم. ' + T('ناقشها', 'ناقشيها') + ' مع زميل أو مع معلمك.</span></div>';
      UI.open(sheet(cat.n, body, { kicker: ic('scroll', 14) + ' قبس · ' + esc(cat.sub) }));
      if (first) { P.sc[S.id] = 1; MNR.addXP(25); MNR.addPearls(5); UI.fly('+25 خبرة · +5 لآلئ'); W.refresh(); if (prog.count(P.sc) >= W.scrolls.length) MNR.award('scrolls'); store.save(); }
    });
  };

  /* ---------- الخريطة ---------- */
  UI.map = function () {
    var P = store.player();
    var rows = MNR.BEACONS.map(function (b) {
      var x = prog.beacon(b.id), seen = P.flags['v_' + b.id];
      return '<div class="row" style="--c:' + b.css + '"><span class="dotc"></span><div class="grow"><b>' + b.place + '</b><small>' + b.dom + ' · ' + MNR.frac(x.done, x.n) + (x.lit ? ' · موقدة' : '') + '</small>' + bar(x.done, x.n) + '</div>' +
        (seen ? '<button class="btn sm" data-act="go" data-id="' + b.id + '">انتقل</button>' : '<span class="hint">' + T('زُرها أولًا', 'زوريها أولًا') + '</span>') + '</div>';
    }).join('');
    UI.open(sheet('خريطة جزيرة المنارات', '<div class="mapgrid"><canvas id="bigmap" width="620" height="620" aria-label="خريطة الجزيرة"></canvas><div class="rows">' + rows +
      '<div class="row"><span class="dotc" style="--c:#CFC8BB"></span><div class="grow"><b>الفرضة</b><small>البداية، والمتجر، وصالة الألعاب، ومنظار الموسم الثاني</small></div><button class="btn sm" data-act="go" data-id="harbor">انتقل</button></div>' +
      '<div class="row"><span class="dotc" style="--c:#9C97B8"></span><div class="grow"><b>الساحة الكبرى</b><small>بوابة ساحة التحدي ومضمار البوابات</small></div><button class="btn sm" data-act="go" data-id="center">انتقل</button></div></div></div>' +
      '<p class="hint" style="margin-top:10px">الانتقال السريع متاح إلى كل منطقة ' + T('حدّثتَ', 'حدّثتِ') + ' حارسها.</p>', { size: 'wide' }));
    G.drawMap($('#bigmap'), true);
  };
  acts.map = function () { MNR.snd('tap'); UI.map(); };
  acts.go = function (b) {
    var id = b.dataset.id, p;
    if (id === 'harbor') p = { x: 0, z: 166, yaw: Math.PI }; else if (id === 'center') p = { x: 0, z: 34, yaw: Math.PI };
    else { var bc = MNR.beacon(id), q = W.P(bc.a, 86); p = { x: q.x, z: q.z, yaw: bc.ry }; }
    UI.close(); G.teleport(p.x, p.z, p.yaw); G.ride = false; MNR.snd('gate'); G.burst(p.x, G.player.y + 1, p.z, '#9DB0FF', 24, 3, 3);
  };

  /* ---------- الدفتر: المهام، ومسار الموسم، والأوسمة ---------- */
  var jtab = 'tasks';
  function canDaily(P) { return prog.passedN() >= 2 && !(P.daily && P.daily.d === MNR.today()); }
  UI.journal = function (tab) {
    if (tab) jtab = tab; var P = store.player(), L = MNR.level(P.xp), body = '';
    if (jtab === 'tasks') {
      var nx = prog.nextMain(), tk = Object.keys(P.tk).map(function (id) { return { L: MNR.data.pack.byId[id], s: P.tk[id] }; }).filter(function (x) { return x.L; });
      body = '<div class="rows"><div class="row">' + ic('flag') + '<div class="grow"><b>' + (nx ? esc(nx.title) : (P.fin && P.fin.passed ? 'أتممت ' + MNR.seasonTitle(P.season) : 'ساحة التحدي الكبرى')) + '</b><small>المهمة الرئيسية · ' + prog.passedN() + ' من ' + MNR.data.pack.lessons.length + ' محطة · ' + prog.lit() + ' من ' + prog.litOf() + ' منارات</small>' + bar(prog.passedN(), MNR.data.pack.lessons.length) + '</div></div>' +
        '<div class="row">' + ic('clock') + '<div class="grow"><b>تحدي اليوم</b><small>' + (prog.passedN() < 2 ? 'يُفتح بعد اجتياز محطتين.' : (canDaily(P) ? 'ثلاثة أسئلة مما اجتزت، ومكافأتها 10 لآلئ.' : 'أنجزته اليوم. موعدنا غدًا.')) + ' أيامك: ' + ((P.daily && P.daily.n) || 0) + '</small></div>' + (canDaily(P) ? '<button class="btn sm pri" data-act="daily">ابدأ</button>' : '') + '</div>' +
        '<div class="row">' + ic('pearl') + '<div class="grow"><b>لآلئ الجزيرة</b><small>' + prog.count(P.pg) + ' من ' + W.pearls.length + '</small>' + bar(prog.count(P.pg), W.pearls.length) + '</div></div>' +
        '<div class="row">' + ic('scroll') + '<div class="grow"><b>مخطوطات «قبس»</b><small>' + prog.count(P.sc) + ' من ' + W.scrolls.length + ' · مخطوطة في كل منطقة وفي الفرضة</small></div></div>' +
        '<div class="row">' + ic('chest') + '<div class="grow"><b>صناديق الحكمة</b><small>' + prog.count(P.ch) + ' من ' + W.chests.length + ' · لغز منطقي في كل صندوق</small></div></div>' +
        '<div class="row">' + ic('run') + '<div class="grow"><b>مضمار البوابات</b><small>' + (P.flags.race ? 'أفضل نتيجة: ' + P.flags.race + ' من ' + (P.flags.raceN || 6) : 'عند الساحة الكبرى: مراجعة سريعة بالجري بين البوابات.') + '</small></div></div></div>';
      if (tk.length) body += '<h3 style="font-size:16px;margin-block:16px 8px">مهامي خارج الشاشة</h3><div class="rows">' + tk.map(function (x) { return '<label class="row task"><input type="checkbox" data-act="tkDone" data-id="' + x.L.id + '"' + (x.s === 2 ? ' checked disabled' : '') + '><div class="grow"><b>' + esc(x.L.title) + '</b><small>' + MNR.rich(x.L.task) + '</small></div></label>'; }).join('') + '</div><p class="hint" style="margin-top:8px">' + T('أنجزها ثم علّم عليها بصدق؛ ومعلمك يسألك عنها.', 'أنجزيها ثم علّمي عليها بصدق؛ ومعلمتك تسألك عنها.') + '</p>';
    } else if (jtab === 'pass') {
      body = '<div class="row" style="margin-bottom:10px"><div class="lvb" style="width:44px;height:44px;border-radius:10px;background:var(--pri);display:grid;place-items:center;font-weight:700">' + L.lv + '</div><div class="grow"><b>' + MNR.titleOf(L.lv) + '</b><small>' + MNR.frac(L.into, L.need) + ' خبرة إلى المستوى ' + (L.lv + 1) + '</small>' + bar(L.into, L.need) + '</div></div><div class="pass">' +
        MNR.PASS.map(function (r) { var got = L.lv >= r.lv; return '<div class="row' + (got ? ' got' : '') + '"><span class="lvb">' + r.lv + '</span><div class="grow"><b>' + MNR.passLabel(r) + '</b><small>' + (got ? T('نلتَها', 'نلتِها') : 'عند المستوى ' + r.lv) + '</small></div>' + (got ? ic('check') : ic('lock', 16)) + '</div>'; }).join('') +
        '<div class="row' + (P.fin && P.fin.passed ? ' got' : '') + '"><span class="lvb">' + ic('trophy', 18) + '</span><div class="grow"><b>شخصية حارس المنارات</b><small>لمن يجتاز ساحة التحدي الكبرى</small></div></div></div>';
    } else if (jtab === 'badges') {
      body = '<div class="bdgs">' + MNR.BADGES.map(function (b) { return '<div class="bdg' + (P.bd[b.id] ? ' got' : '') + '">' + ic(b.ic, 24) + '<b>' + b.name + '</b><small>' + b.d + '</small></div>'; }).join('') + '</div>';
    }
    UI.open(sheet('دفتر ' + esc(P.name), '<div class="tabs" role="tablist">' + [['tasks', 'المهام'], ['pass', 'مسار الموسم'], ['badges', 'الأوسمة (' + prog.count(P.bd) + ')']].map(function (t) { return '<button role="tab" data-act="jtab" data-v="' + t[0] + '" aria-selected="' + (jtab === t[0]) + '">' + t[1] + '</button>'; }).join('') + '</div>' + body +
      (P.fin && P.fin.passed ? '<div class="sh-foot"><button class="btn pri" data-act="cert">' + ic('cert') + ' شهادتي</button></div>' : ''), { size: 'mid', kicker: 'الصف ' + MNR.GRADES[P.grade] + ' · ' + MNR.seasonTitle(P.season) }));
  };
  acts.journal = function () { MNR.snd('tap'); UI.journal(); };
  acts.jtab = function (b) { UI.journal(b.dataset.v); };
  acts.tkDone = function (b) { var P = store.player(); if (P.tk[b.dataset.id] === 2) return; P.tk[b.dataset.id] = 2; b.disabled = true; MNR.addXP(10); MNR.snd('ok'); UI.fly('+10 خبرة'); var n = 0; for (var k in P.tk) if (P.tk[k] === 2) n++; if (n >= 5) MNR.award('task5'); store.save(); UI.hud(); };
  acts.daily = function () { UI.close(true); MNR.ch.daily(); };
  acts.cert = function () { MNR.cert.show(); };
  acts.wardrobe = function () { MNR.snd('tap'); UI.wardrobe(); };
  acts.ride = function () { G.toggleRide(); };
  acts.jump = function () { G.input.jump = true; };

  /* ---------- الإعدادات ---------- */
  UI.settings = function () {
    var s = store.data.set, P = store.player();
    UI.open(sheet('استراحة', '<div class="rows">' +
      '<div class="row">' + ic(s.snd ? 'sound' : 'mute') + '<div class="grow"><b>المؤثرات الصوتية</b><small>نغمات قصيرة عند الجمع والإجابة. لا موسيقى في اللعبة.</small></div><button class="btn sm" data-act="snd" aria-pressed="' + !!s.snd + '">' + (s.snd ? 'تعمل' : 'مكتومة') + '</button></div>' +
      '<div class="row">' + ic('spark') + '<div class="grow"><b>أصوات البيئة</b><small>موج ونوارس وريح وعصافير وصرصار الليل، تتبع المكان والفجر.</small></div><button class="btn sm" data-act="amb" aria-pressed="' + !!(s.snd && s.amb !== false) + '"' + (s.snd ? '' : ' disabled') + '>' + (s.snd && s.amb !== false ? 'تعمل' : 'متوقفة') + '</button></div>' +
      '<div class="row">' + ic('eye') + '<div class="grow"><b>الكاميرا تتبع الاتجاه</b><small>تدور خلف الشخصية أثناء الحركة.</small></div><button class="btn sm" data-act="follow" aria-pressed="' + !!s.follow + '">' + (s.follow ? 'تعمل' : 'متوقفة') + '</button></div>' +
      '<div class="row wrapr">' + ic('bolt') + '<div class="grow"><b>جودة الرسم</b><small>اختر «خفيفة» إن ثقلت الحركة. يُعاد تحميل اللعبة.</small></div><div class="seg">' + [['auto', 'تلقائية'], ['high', 'عالية'], ['med', 'متوسطة'], ['low', 'خفيفة']].map(function (q) { return '<button data-act="qual" data-v="' + q[0] + '" aria-pressed="' + (s.q === q[0]) + '">' + q[1] + '</button>'; }).join('') + '</div></div></div>' +
      '<p class="note" style="margin-top:12px">' + (G.touch ? 'العصا في يسار الشاشة للحركة، والسحب في يمينها للنظر، وزر القفز في الزاوية.' : 'الحركة: الأسهم أو WASD · الجري: Shift · القفز: المسافة · التفاعل: E · اللوح: R · الخريطة: M · الدفتر: J') + '</p>' +
      '<p class="note acc" style="margin-top:8px">إذا حضرت الصلاة فأوقف اللعب: الصلاة أولًا.</p>' +
      '<div class="sh-foot"><button class="btn pri" data-act="close" data-focus>' + ic('play') + ' عودة إلى اللعب</button><button class="btn" data-act="toTitle">شاشة البداية</button><span class="sp"></span><button class="link" data-act="teacher">للمعلم</button></div>', { kicker: P ? esc(P.name) + ' · ' + T('لعبتَ ', 'لعبتِ ') + Math.round(P.t / 60) + ' دقيقة' : '' }));
  };
  acts.settings = function () { MNR.snd('tap'); UI.settings(); };
  acts.amb = function () { var s = store.data.set; s.amb = s.amb === false; store.save(); if (MNR.amb) MNR.amb.sync(); UI.settings(); };
  acts.follow = function () { store.data.set.follow = !store.data.set.follow; store.save(); UI.settings(); };
  acts.qual = function (b) { store.data.set.q = b.dataset.v; store.save(); var P = store.player(); if (P) { P.pos = [+G.player.x.toFixed(1), +G.player.z.toFixed(1)]; store.save(); } location.reload(); };
  acts.toTitle = function () { var P = store.player(); if (P) { P.pos = [+G.player.x.toFixed(1), +G.player.z.toFixed(1)]; store.save(); } UI.close(true); UI.title(); };

  /* ---------- لوحة المعلم: التحقق من رمز الشهادة، وفتح المحطات، وطريقة الاستعمال ---------- */
  UI.teacher = function (res) {
    var P = store.player(), open = store.data.open;
    UI.open(sheet('لوحة المعلم', '<p class="note">المحتوى من بنك أسئلة الدليل وخطط الصفوف نفسها. التقدّم يُحفظ على جهاز المتعلم وحده، ولا ترتيب بين اللاعبين.</p>' +
      '<h3 style="font-size:16px;margin-block:14px 6px">التحقق من شهادة</h3><p class="hint">اكتب ما في شهادة المتعلم كما هو، فيُحسب الرمز ويُطابق.</p>' +
      '<div class="field"><label for="vName">الاسم في الشهادة</label><input type="text" id="vName" autocomplete="off"></div>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:10px"><div class="field" style="margin:0"><label for="vGrade">الصف</label><select id="vGrade">' + [6, 7, 8, 9].map(function (g) { return '<option value="' + g + '"' + (g === 8 ? ' selected' : '') + '>' + MNR.GRADES[g] + '</option>'; }).join('') + '</select></div><div class="field" style="margin:0"><label for="vStars">النجوم</label><input type="text" id="vStars" inputmode="numeric" placeholder="93" style="direction:ltr;text-align:end"></div><div class="field" style="margin:0"><label for="vDate">التاريخ</label><input type="text" id="vDate" placeholder="2026/12/11" style="direction:ltr;text-align:end"></div><div class="field" style="margin:0"><label for="vCode">الرمز</label><input type="text" id="vCode" autocomplete="off" style="direction:ltr;text-transform:uppercase"></div></div>' +
      '<div class="sh-foot" style="margin-top:10px"><button class="btn pri" data-act="verify">تحقق</button>' + (res ? '<span class="chip' + (res === 'ok' ? ' acc' : '') + '">' + (res === 'ok' ? ic('check', 14) + ' الرمز صحيح' : 'الرمز لا يطابق البيانات') + '</span>' : '') + '</div>' +
      '<h3 style="font-size:16px;margin-block:16px 6px">للعرض في الصف</h3><div class="rows"><div class="row"><div class="grow"><b>فتح المحطات كلها</b><small>للشرح أمام الصف أو للمراجعة الحرة، على هذا الجهاز.</small></div><button class="btn sm" data-act="openAll" aria-pressed="' + !!open + '">' + (open ? 'مفتوحة' : 'بالترتيب') + '</button></div>' +
      (gameUrl() ? '<div class="row"><div class="grow"><b>رابط اللعبة لطلابك</b><small><bdi dir="ltr">' + esc(gameUrl()) + '</bdi></small></div><button class="btn sm" data-act="copyUrl">انسخ</button></div>' : '') + '</div>' +
      '<p class="hint" style="margin-top:10px">في نهاية اللعبة تظهر للمتعلم شهادة فيها «هديتك بانتظارك من معلمك»: جهّز هدية رمزية لمن يعرضها عليك.</p>', { size: 'mid' }));
  };
  acts.teacher = function () { MNR.snd('tap'); UI.teacher(); };
  acts.verify = function () {
    var lat = function (t) { return String(t).replace(/[٠-٩]/g, function (x) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(x); }); };
    var n = $('#vName').value, g = $('#vGrade').value, st = $('#vStars').value, d = $('#vDate').value, c = lat($('#vCode').value).replace(/\s+/g, '').toUpperCase();
    var keep = { n: n, g: g, st: st, d: d, c: c }, ok = false; g = +g; st = +((lat(st).match(/\d+/) || [''])[0]);   // «93 / 93» تُقرأ 93
    var dg = lat(d).match(/\d+/g) || [], iso = dg.length === 3 ? (dg[0].length === 4 ? [dg[0], dg[1], dg[2]] : [dg[2], dg[1], dg[0]]).map(function (v, i) { return i ? ('0' + v).slice(-2) : v; }).join('-') : d;
    [1, 2].forEach(function (se) { if (MNR.certCode(n, g, se, st, iso) === c) ok = true; });
    UI.teacher(ok ? 'ok' : 'no'); $('#vName').value = keep.n; $('#vGrade').value = keep.g; $('#vStars').value = keep.st; $('#vDate').value = keep.d; $('#vCode').value = keep.c;
  };
  /* رابط اللعبة كما يُرسل إلى الطلاب (لا يظهر داخل إطار المعاينة ولا من ملف محلي) */
  function gameUrl() { return !MNR.FRAMED && /^https?:$/.test(location.protocol) ? location.origin + location.pathname.replace(/index\.html$/, '') : ''; }
  acts.copyUrl = function (b) {
    var u = gameUrl(), no = function () { MNR.toast('تعذّر النسخ: انسخ الرابط من شريط العنوان'); };
    try { navigator.clipboard.writeText(u).then(function () { b.textContent = 'نُسخ'; MNR.snd('tap'); }, no); } catch (e) { no(); }
  };
  acts.openAll = function () { store.data.open = !store.data.open; store.save(); if (MNR.data.pack && store.player()) W.refresh(); UI.teacher(); };

  /* ---------- الربط العام ---------- */
  UI.init = function () {
    root = $('#ui');
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-act]'); if (!b || b.disabled) return;
      var fn = acts[b.dataset.act]; if (fn) { if (b.tagName !== 'INPUT') e.preventDefault(); fn(b, e); }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target && e.target.id === 'pname') acts.toChar(); });
    var j = $('#bJump'); j.addEventListener('pointerdown', function (e) { e.preventDefault(); G.input.jump = true; });
    document.body.classList.toggle('touch', !!G.touch);
  };
})();
