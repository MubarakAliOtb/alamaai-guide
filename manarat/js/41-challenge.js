/* ================= «نداء المنارات» — التحديات (manarat/js/41-challenge.js) =================
   تحدي المحطة: أسئلة من بنك الدرس بأنواعها (اختيار، صواب وخطأ، إكمال، وصل، ترتيب)، ثم خط زمني وموقف من الحياة إن وُجدا،
   فالنجوم والخلاصة، ثم سؤال الارتقاء (تفكير عليا بتقويم ذاتي) ومهمة خارج الشاشة. والنص الشرعي يُعرض ساكنًا بخط المصحف.
   وفيه ساحة التحدي الكبرى وتحدي اليوم. */
(function () {
  'use strict';
  var MNR = window.MNR, T = MNR.T, $ = MNR.$, esc = MNR.esc, ic = MNR.ic, G = MNR.game, W = MNR.W, prog = MNR.prog, store = MNR.store, UI = MNR.ui, acts = UI.acts, rich = MNR.rich;
  var CH = MNR.ch = {}, R = null, KEYS = ['أ', 'ب', 'ج', 'د', 'هـ'];
  var KIND = { mcq: 'اختر الإجابة الصحيحة', fill: 'أكمل', tf: 'صواب أم خطأ؟', match: 'صِل كل عنصر بما يناسبه', order: 'رتّب' };
  CH.peek = function () { return R; };      // للفحص الآلي: الحالة الجارية وحدها
  function ay(t, qr, pre) { return qr ? '<span class="q-ay">' + (pre || '') + esc(t) + '</span>' : rich(t); }

  /* ---------- بداية تحدي المحطة ---------- */
  CH.start = function (S) {
    var L = S.L, b = S.b, rec = prog.rec(L), P = store.player(), n = MNR.compose(L).length;
    UI.open(UI.sheet(esc(L.title), (L.sub ? '<p class="hint" style="font-size:15px">' + esc(L.sub) + '</p>' : '') +
      '<div class="rows" style="margin-top:10px"><div class="row">' + ic('list') + '<div class="grow"><b>' + n + ' تحديات</b><small>أسئلة من الدرس' + (L.tl.length ? '، وترتيب أحداث' : '') + (L.cases.length ? '، وموقف من الحياة' : '') + '. بعد كل إجابة تعليلها.</small></div></div>' +
      '<div class="row">' + ic('star') + '<div class="grow"><b>النجوم</b><small>بلا خطأ: 3 نجوم · خطأ واحد: نجمتان · خطآن: نجمة · أكثر: ' + T('أعد', 'أعيدي') + ' المحاولة.</small></div>' + (rec.s ? MNR.stars(rec.s) : '') + '</div>' +
      '<div class="row">' + ic('compass') + '<div class="grow"><b>البوصلة: ' + P.hint + '</b><small>تحذف خيارًا خاطئًا. تُكسب من صناديق الحكمة ومسار الموسم.</small></div></div></div>' +
      '<div class="sh-foot"><button class="btn pri lg" data-act="chGo" data-focus>' + ic('play') + ' ' + T('ابدأ', 'ابدئي') + '</button><button class="btn" data-act="close">ليس الآن</button></div>', { kicker: '<span style="color:' + b.css + '">●</span> ' + b.place + ' · ' + esc(L.domain) }));
    R = { mode: 'lesson', S: S, L: L, b: b };
  };
  acts.chGo = function () { MNR.snd('tap'); begin(R.mode === 'lesson' ? MNR.compose(R.L) : R.items); };
  /* الإعادة لمحطة مجتازة مراجعة نافعة، لكن خبرتها أقل ولآلئها لما يزيد من النجوم: فلا يُرفع المستوى بتكرار محطة واحدة */
  function begin(items) {
    var P = store.player(), rep = R.mode === 'lesson' ? prog.passed(R.L) : (R.mode === 'final' ? !!(P.fin && P.fin.passed) : false);
    Object.assign(R, { items: items, k: 0, ok: 0, wrong: 0, combo: 0, best: 0, xp: 0, pearls: 0, missed: [], why: [], rep: rep }); show();
  }

  /* ---------- عرض تحدٍّ واحد ---------- */
  function show() {
    var it = R.items[R.k], q = it.q, n = R.items.length, P = store.player(), body = '', kind = '', title = '';
    R.cur = { done: false, mist: 0, hinted: false };
    if (it.k === 'q') {
      kind = KIND[q.t] || ''; title = rich(q.q);
      if (q.t === 'mcq' || q.t === 'fill' || q.t === 'tf') {
        var opts = q.t === 'tf' ? [{ t: 'صواب', ok: q.a === true }, { t: 'خطأ', ok: q.a === false }] : MNR.shuffle(q.opts.map(function (o, j) { return { t: o, ok: j === q.a }; }));
        R.cur.opts = opts;
        body = '<div class="opts' + (q.t === 'tf' ? ' tf' : '') + '">' + opts.map(function (o, j) { return '<button class="opt" data-act="chOpt" data-j="' + j + '">' + (q.t === 'tf' ? '' : '<span class="k">' + KEYS[j] + '</span>') + '<span>' + (q.t === 'tf' ? o.t : ay(o.t, q.qr, q.t === 'fill' ? '… ' : '')) + '</span></button>'; }).join('') + '</div>';
      } else if (q.t === 'match') {
        var Ls = MNR.shuffle(q.pairs.map(function (x, j) { return { t: x[0], j: j }; })), Rs = MNR.shuffle(q.pairs.map(function (x, j) { return { t: x[1], j: j }; }));
        R.cur.left = q.pairs.length; R.cur.sel = null;
        body = '<div class="match">' + Ls.map(function (x, i) { return '<button class="opt" data-act="chM" data-side="l" data-j="' + x.j + '">' + ay(x.t, false) + '</button><button class="opt" data-act="chM" data-side="r" data-j="' + Rs[i].j + '">' + ay(Rs[i].t, false) + '</button>'; }).join('') + '</div><p class="hint" style="margin-top:8px">' + T('اضغط', 'اضغطي') + ' عنصرًا من العمود الأول، ثم ما يناسبه من الثاني.</p>';
      } else if (q.t === 'order') body = orderHTML(q.items.map(function (t) { return ay(t, q.qr); }));
    } else if (it.k === 'tl') { kind = 'رتّب الأحداث'; title = esc(it.tl.t); body = orderHTML(it.tl.items.map(function (x) { return esc(x[0]); })); }
    else if (it.k === 'case') {
      kind = 'موقف من الحياة'; title = esc(it.c.t);
      var co = MNR.shuffle(it.c.o.map(function (o, j) { return { t: o, ok: j === it.c.a }; })); R.cur.opts = co;
      body = '<div class="ch-x">' + rich(it.c.x) + '</div><div class="opts">' + co.map(function (o, j) { return '<button class="opt" data-act="chOpt" data-j="' + j + '"><span class="k">' + KEYS[j] + '</span><span>' + rich(o.t) + '</span></button>'; }).join('') + '</div>';
    }
    var canHint = R.cur.opts && R.cur.opts.length >= 3 && P.hint > 0;
    var head = R.mode === 'final' ? 'ساحة التحدي الكبرى' : (R.mode === 'daily' ? 'تحدي اليوم' : esc(R.L.title));
    UI.open('<div class="sheet mid" role="dialog" aria-modal="true" aria-label="' + head + '"><div class="ch-top"><span>' + MNR.frac(R.k + 1, n) + '</span><div class="bar"><i style="width:' + Math.round(100 * R.k / n) + '%"></i></div>' +
      (R.combo >= 2 ? '<span class="chip acc">' + ic('bolt', 14) + ' سلسلة ' + R.combo + '</span>' : '') +
      (canHint ? '<button class="btn sm" data-act="chHint" title="تحذف خيارًا خاطئًا">' + ic('compass', 16) + ' ' + P.hint + '</button>' : '') +
      '<button class="sh-x" data-act="chQuit" aria-label="خروج من التحدي">' + ic('x', 18) + '</button></div>' +
      '<span class="ch-kind">' + kind + (it.from ? ' · ' + esc(it.from) : '') + '</span><h2 class="ch-q">' + title + '</h2>' + body +
      '<div id="chFeed" aria-live="polite"></div><div class="sh-foot"><span class="sp"></span><button class="btn pri" data-act="chCheck" id="chCheck" hidden>تحقق</button><button class="btn pri" data-act="chNext" id="chNext" hidden>' + (R.k < n - 1 ? 'التالي' : 'النتيجة') + ' ' + ic('arrow', 18) + '</button></div></div>');
  }
  function orderHTML(items) {
    var idx = MNR.shuffle(items.map(function (t, j) { return j; })); if (idx.every(function (v, i) { return v === i; })) idx.reverse();
    R.cur.n = items.length;
    return '<div class="seq" id="chSeq" data-empty="' + T('اضغط العناصر بالترتيب الصحيح', 'اضغطي العناصر بالترتيب الصحيح') + '"></div><div class="pool" id="chPool">' + idx.map(function (j) { return '<button class="opt" data-act="chIt" data-j="' + j + '"><span class="k"></span><span>' + items[j] + '</span></button>'; }).join('') + '</div>';
  }
  /* مكسب الخبرة يُكتب في صندوق التعليل نفسه (لا أثرًا عابرًا فوق اللوحة): فلا يمرّ شيء فوق السؤال وخياراته */
  function settle(ok, why) {
    var it = R.items[R.k], P = store.player(); R.cur.done = true;
    if (ok) { R.ok++; R.combo++; R.best = Math.max(R.best, R.combo); var xp = Math.round((10 + Math.min(R.combo - 1, 5) * 2) * (R.rep ? 0.4 : 1)); R.xp += xp; if (!R.rep) R.pearls++; MNR.snd('ok'); G.burst(G.player.x, G.player.y + 1.9, G.player.z, '#FFB627', 10, 2, 3); if (R.combo === 6) MNR.award('combo6'); }
    else { R.wrong++; R.combo = 0; MNR.snd('no'); if (it.k === 'q' && it.i != null) R.missed.push(it.i); R.why.push(why); }
    $('#chFeed').innerHTML = '<div class="feed' + (ok ? '' : ' no') + '"><b>' + (ok ? MNR.pick([T('أحسنتَ.', 'أحسنتِ.'), 'إجابة صحيحة.', T('بارك الله فيك.', 'بارك الله فيكِ.'), 'أصبت.']) + ' <span class="gain">+' + xp + ' خبرة</span>' : MNR.pick(['ليست هذه.', T('راجع التعليل.', 'راجعي التعليل.'), 'تحتاج مراجعة.'])) + '</b>' + (why ? rich(why) : '') + '</div>';
    var hb = UI.el().querySelector('[data-act="chHint"]'); if (hb) hb.hidden = true; $('#chCheck').hidden = true;
    var nx = $('#chNext'); nx.hidden = false; if (!G.touch) nx.focus(); nx.scrollIntoView({ block: 'nearest' });
  }
  acts.chOpt = function (b) {
    if (R.cur.done) return; var it = R.items[R.k], o = R.cur.opts[+b.dataset.j];
    MNR.$$('.opt', UI.el()).forEach(function (x) { x.disabled = true; var oo = R.cur.opts[+x.dataset.j]; if (oo.ok) x.classList.add('ok'); });
    if (!o.ok) b.classList.add('no');
    /* علامة القلم بجوار الجواب، إلا إذا حمل الخيار نصًّا شرعيًّا (آية أو نصًّا بين علامتي تنصيص): فحدّه يكفي */
    MNR.$$('.opt.ok,.opt.no', UI.el()).forEach(function (x) { if (!x.querySelector('.q-ay') && !/[«﴿]/.test(x.textContent)) x.classList.add('mk'); });
    settle(o.ok, it.k === 'case' ? it.c.r : it.q.why);
  };
  acts.chHint = function (b) {
    var P = store.player(); if (R.cur.done || R.cur.hinted || P.hint < 1) return;
    var wrong = MNR.$$('.opt', UI.el()).filter(function (x) { return !R.cur.opts[+x.dataset.j].ok && !x.disabled; }); if (wrong.length < 2) return;
    var w = MNR.pick(wrong); w.disabled = true; w.classList.add('off'); R.cur.hinted = true; P.hint--; b.hidden = true; MNR.snd('gate');
  };
  acts.chM = function (b) {
    if (R.cur.done || b.disabled) return; var side = b.dataset.side;
    if (side === 'l') { MNR.$$('.match .sel', UI.el()).forEach(function (x) { x.classList.remove('sel'); }); b.classList.add('sel'); R.cur.sel = b; return; }
    var s = R.cur.sel; if (!s) { MNR.toast(T('اختر أولًا عنصرًا من العمود الأول', 'اختاري أولًا عنصرًا من العمود الأول'), 1600); return; }
    if (s.dataset.j === b.dataset.j) { [s, b].forEach(function (x) { x.classList.remove('sel'); x.classList.add('ok'); x.disabled = true; }); R.cur.sel = null; R.cur.left--; MNR.snd('tap'); if (!R.cur.left) settle(R.cur.mist <= (R.items[R.k].q.pairs.length >= 4 ? 1 : 0), R.items[R.k].q.why); }
    else { R.cur.mist++; [s, b].forEach(function (x) { x.classList.remove('shake'); void x.offsetWidth; x.classList.add('shake'); }); MNR.snd('no'); }
  };
  acts.chIt = function (b) {
    if (R.cur.done) return; var seq = $('#chSeq'), pool = $('#chPool');
    if (b.parentNode === pool) seq.appendChild(b); else pool.appendChild(b);
    MNR.snd('tap'); $('#chCheck').hidden = pool.children.length > 0;
  };
  acts.chCheck = function () {
    if (R.cur.done) return; var it = R.items[R.k], got = MNR.$$('#chSeq .opt').map(function (x) { return +x.dataset.j; }), ok = got.every(function (v, i) { return v === i; });
    MNR.$$('#chSeq .opt').forEach(function (x, i) { x.disabled = true; x.classList.add(+x.dataset.j === i ? 'ok' : 'no'); });
    var why;
    if (it.k === 'tl') why = 'الترتيب: ' + it.tl.items.map(function (x, i) { return (i + 1) + '. ' + x[0] + (x[1] ? ' (' + x[1] + ')' : ''); }).join(' ← ') + (it.tl.note ? '\n' + it.tl.note : '') + (it.tl.pg ? '\n' + it.tl.pg : '');
    else why = it.q.why;
    settle(ok, why);
  };
  acts.chNext = function () { if (!R.cur.done) return; R.k++; if (R.k < R.items.length) show(); else finish(); };
  acts.chQuit = function (b) {
    if (!b.dataset.sure) { b.dataset.sure = 1; MNR.toast(T('اضغط الخروج ثانية لتترك التحدي: لن يُحسب.', 'اضغطي الخروج ثانية لتتركي التحدي: لن يُحسب.'), 2600); return; }
    R = null; UI.close();
  };
  document.addEventListener('keydown', function (e) {
    if (!R || !R.cur || !UI.isOpen()) return; var el = UI.el(); if (!el || !el.querySelector('.ch-q')) return;
    if (/^Digit[1-5]$/.test(e.code) && !R.cur.done) { var o = MNR.$$('.opts .opt', el)[+e.code.slice(5) - 1]; if (o && !o.disabled) o.click(); }
  });

  /* ---------- النتيجة ---------- */
  function finish() {
    var P = store.player(), n = R.items.length;
    if (R.mode === 'final') return finishFinal();
    if (R.mode === 'daily') { P.daily = { d: MNR.today(), n: ((P.daily && P.daily.n) || 0) + 1 }; MNR.addXP(R.xp); MNR.addPearls(10); if (P.daily.n >= 5) MNR.award('daily5'); store.save(); UI.hud(); UI.open(UI.sheet('تحدي اليوم', '<div class="res"><div class="big">' + MNR.frac(R.ok, n) + '</div><div class="chips"><span class="chip">+' + R.xp + ' خبرة</span><span class="chip acc">+10 لآلئ</span></div><p class="hint">أيام تحدي اليوم: ' + P.daily.n + '. المراجعة المتباعدة تثبّت الحفظ.</p></div><div class="sh-foot"><button class="btn pri" data-act="close" data-focus>تم</button></div>')); R = null; return; }
    var L = R.L, old = prog.rec(L), stars = R.wrong === 0 ? 3 : (R.wrong === 1 ? 2 : (R.wrong === 2 ? 1 : 0)), first = !old.s && stars > 0, gain = Math.max(0, stars - (old.s || 0));
    var rec = P.ls[L.id] = { s: Math.max(old.s || 0, stars), b: Math.max(old.b || 0, R.ok), n: n, t: (old.t || 0) + 1, h: old.h || 0 };
    P.miss[L.id] = R.missed.slice(0, 8);
    var xp = R.xp + (stars && !R.rep ? 20 : 0) + gain * 15 + (stars === 3 && gain ? 10 : 0), pearls = R.pearls + gain * 3;
    MNR.addXP(xp); MNR.addPearls(pearls);
    if (first) MNR.award('first'); var s3 = 0; for (var k in P.ls) if (P.ls[k].s === 3) s3++; if (s3 >= 5) MNR.award('star15');
    store.save(); W.refresh(); UI.hud(); UI.quest();
    R.res = { stars: stars, first: first, xp: xp, pearls: pearls };
    if (stars) { G.cheer(); MNR.snd('level'); G.burst(R.S.x, R.S.y + 2.2, R.S.z, R.b.css, 30, 4, 5); }
    var hotsLeft = L.hots.length && !rec.h, body;
    if (stars) {
      body = '<div class="res">' + MNR.stars(stars, 'xl') + '<h2>' + (stars === 3 ? T('إتقان كامل', 'إتقان كامل') : (first ? 'اجتزت المحطة' : 'نتيجة المحاولة')) + '</h2><p class="hint">' + R.ok + ' صحيحة من ' + n + (R.best >= 3 ? ' · أطول سلسلة: ' + R.best : '') + '</p>' +
        '<div class="chips"><span class="chip">+' + xp + ' خبرة</span>' + (pearls ? '<span class="chip acc">' + ic('pearl', 14) + ' +' + pearls + '</span>' : '') + (R.rep && !gain ? '<span class="chip">مراجعة</span>' : '') + (gain ? '<span class="chip">' + ic('star', 14) + ' +' + gain + '</span>' : '') + '</div></div>' +
        (L.idea ? '<p class="note acc idea"><b>خلاصة الدرس: </b>' + rich(L.idea) + '</p>' : '') + (L.value ? '<p class="hint" style="margin-top:8px">قيمة الدرس: ' + esc(L.value) + '</p>' : '') +
        '<div class="sh-foot">' + (hotsLeft ? '<button class="btn pri" data-act="hots" data-focus>' + ic('eye') + ' سؤال الارتقاء · +15</button><button class="btn" data-act="chDone">تابع</button>' : '<button class="btn pri" data-act="chDone" data-focus>تابع</button>') +
        (stars < 3 ? '<button class="btn" data-act="chRetry">' + T('أعد', 'أعيدي') + ' لثلاث نجوم</button>' : '') + '</div>';
    } else {
      body = '<div class="res"><h2>تحتاج المحطة محاولة أخرى</h2><p class="hint">' + R.ok + ' صحيحة من ' + n + '. ثلاثة أخطاء أو أكثر لا تفتح المحطة التالية.</p></div>' +
        '<p class="lbl" style="margin-top:8px">ما تحتاج مراجعته</p><div class="rows" style="margin-top:6px">' + R.why.filter(Boolean).slice(0, 4).map(function (w) { return '<div class="row"><div class="grow" style="font-size:15px">' + rich(w) + '</div></div>'; }).join('') + '</div>' +
        '<div class="sh-foot"><button class="btn pri" data-act="chRetry" data-focus>' + T('أعد المحاولة', 'أعيدي المحاولة') + '</button><button class="btn" data-act="chDone">لاحقًا</button><span class="hint">الأسئلة تتبدل، وما أخطأت فيه يعود أولًا.</span></div>';
    }
    UI.open(UI.sheet(esc(L.title), body, { kicker: R.b.place, noX: true, size: 'mid' }));
  }
  acts.chRetry = function () { MNR.snd('tap'); begin(MNR.compose(R.L)); };
  acts.chDone = function () { MNR.snd('tap'); after(); };

  /* ما بعد النتيجة: مهمة خارج الشاشة، ثم إيقاد المنارة إن اكتملت محطاتها */
  function after() {
    var P = store.player(), L = R.L, b = R.b, res = R.res || {};
    if (res.stars && L.task && P.tk[L.id] == null) {
      UI.open(UI.sheet('مهمة خارج الشاشة', '<p class="ch-x">' + rich(L.task) + '</p><p class="hint">' + T('نفّذها في بيتك أو مدرستك، ثم علّم عليها في دفترك لتنال 10 نقاط خبرة.', 'نفّذيها في بيتك أو مدرستك، ثم علّمي عليها في دفترك لتنالي 10 نقاط خبرة.') + '</p>' +
        '<div class="sh-foot"><button class="btn pri" data-act="tkAdd" data-focus>' + ic('hand') + ' ' + T('أضفها إلى دفتري', 'أضيفيها إلى دفتري') + '</button><button class="btn" data-act="tkSkip">ليس الآن</button></div>', { kicker: esc(L.title), noX: true }));
      return;
    }
    UI.close(true);
    var x = prog.beacon(b.id);
    if (x.lit && !P.bc[b.id]) return light(b);
    R = null;
  }
  acts.tkAdd = function () { store.player().tk[R.L.id] = 1; store.save(); MNR.toast('أُضيفت إلى دفترك'); UI.hud(); after(); };
  acts.tkSkip = function () { store.player().tk[R.L.id] = 0; store.save(); after(); };

  /* ---------- إيقاد المنارة ---------- */
  function light(b) {
    var P = store.player(), fx = W.beaconFx[b.id]; P.bc[b.id] = Date.now(); store.save(); R = null;
    $('#hud').hidden = true; MNR.snd('beacon'); W.refresh();
    var t = 0, iv = setInterval(function () { t++; G.burst(fx.x, fx.y + 2, fx.z, b.css, 18, 7, 9); if (t > 7) clearInterval(iv); }, 420);
    G.cinematic(fx.x, fx.y - 16.4, fx.z, { r: 42, h: 10, ly: 15 }, function () {
      $('#hud').hidden = false; var lit = prog.lit(), all = prog.allLit();
      MNR.addXP(100); MNR.addPearls(20); MNR.award('beacon1'); if (all) MNR.award('beacon7'); store.save(); UI.hud(); UI.quest();
      var L = ['أُوقدت ' + b.name + '! نورها يُرى من أطراف الجزيرة.', 'المنارات الموقدة: ' + lit + ' من ' + prog.litOf() + '. اقترب الفجر خطوة. (+100 خبرة، +20 لؤلؤة)'];
      if (lit === 1) L.push('وهذه هديتي: «لوح المنارات». ' + (G.touch ? T('اضغط', 'اضغطي') + ' زر اللوح' : T('اضغط', 'اضغطي') + ' الحرف R') + ' لتطوف الجزيرة أسرع.');
      if (all) L.push('أضاءت المنارات كلها، وأشرقت الجزيرة. بوابة ساحة التحدي الكبرى مفتوحة الآن في وسطها.');
      UI.say(b.drone, b.css, L);
    });
  }

  /* ---------- سؤال الارتقاء: تفكير عليا بتقويم ذاتي ---------- */
  acts.hots = function () {
    var L = R.L, strong = L.hots.filter(function (h) { return /تقويم|إبداع/.test(h.level); }), h = MNR.pick(strong.length ? strong : L.hots); R.h = h;
    UI.open(UI.sheet('سؤال الارتقاء', '<h3 class="ch-q">' + rich(h.q) + '</h3>' +
      '<textarea id="hotsT" placeholder="' + T('اكتب أفكارك هنا إن شئت. لا تُحفظ ولا تُرسل: هي لك وحدك.', 'اكتبي أفكارك هنا إن شئتِ. لا تُحفظ ولا تُرسل: هي لكِ وحدك.') + '"></textarea>' +
      '<div id="hotsA"></div><div class="sh-foot" id="hotsF"><button class="btn pri" data-act="hotsShow">' + T('فكّرتُ، اكشف الإجابة النموذجية', 'فكّرتُ، اكشفي الإجابة النموذجية') + '</button><span class="hint">' + T('فكّر دقيقة قبل الكشف.', 'فكّري دقيقة قبل الكشف.') + '</span></div>', { kicker: ic('eye', 14) + ' ' + esc(L.title) + ' · مستوى ' + esc(h.level), noX: true, size: 'mid' }));
  };
  acts.hotsShow = function () {
    $('#hotsA').innerHTML = '<div class="feed"><b>الإجابة النموذجية</b>' + rich(R.h.a) + '</div><p class="lbl" style="margin-top:12px">' + T('قوّم إجابتك بصدق', 'قوّمي إجابتك بصدق') + '</p>';
    $('#hotsF').innerHTML = [['أصبتُ الفكرة', 3], ['اقتربتُ منها', 2], ['أحتاج مراجعة', 1]].map(function (x) { return '<button class="btn" data-act="hotsRate" data-v="' + x[1] + '">' + x[0] + '</button>'; }).join('');
  };
  acts.hotsRate = function () {
    var P = store.player(), rec = P.ls[R.L.id]; if (rec && !rec.h) { rec.h = 1; P.flags.hots = (P.flags.hots || 0) + 1; MNR.addXP(15); UI.fly('+15 خبرة'); if (P.flags.hots >= 10) MNR.award('hots10'); store.save(); }
    MNR.toast('الصدق مع النفس أول العلم.', 2200); after();
  };

  /* ---------- ساحة التحدي الكبرى ---------- */
  CH.final = function () {
    var P = store.player(), items = MNR.composeFinal(), need = Math.ceil(items.length * 0.78);
    R = { mode: 'final', items: items, need: need, b: { css: '#FFB627', place: 'الساحة الكبرى' } };
    UI.open(UI.sheet('ساحة التحدي الكبرى', '<p>' + items.length + ' سؤالًا من المنارات السبع كلها. ' + T('تحتاج', 'تحتاجين') + ' ' + need + ' إجابة صحيحة لتنال شهادة الموسم.</p>' +
      (P.fin && P.fin.passed ? '<p class="note acc" style="margin-top:10px">اجتزتها من قبل (' + P.fin.ok + ' من ' + P.fin.n + '). يمكنك تحسين نتيجتك.</p>' : '<p class="note" style="margin-top:10px">الأسئلة تتبدل في كل محاولة، ولا عقوبة على الإعادة.</p>') +
      '<div class="sh-foot"><button class="btn pri lg" data-act="chGo" data-focus>' + ic('play') + ' ' + T('ادخل الساحة', 'ادخلي الساحة') + '</button><button class="btn" data-act="close">ليس الآن</button></div>', { kicker: 'ختام الموسم الأول' }));
  };
  function finishFinal() {
    var P = store.player(), n = R.items.length, pass = R.ok >= R.need, was = P.fin && P.fin.passed;
    MNR.addXP(R.xp);
    if (pass) {
      if (!was || R.ok > P.fin.ok) P.fin = { passed: true, ok: R.ok, n: n, date: was ? P.fin.date : MNR.today() };
      if (!was) { MNR.addXP(300); MNR.addPearls(50); } MNR.award('final'); store.save(); W.refresh(); UI.hud(); UI.quest();
      G.cheer(); MNR.snd('beacon'); var t = 0, iv = setInterval(function () { t++; G.burst(G.player.x + (Math.random() - 0.5) * 6, G.player.y + 3, G.player.z + (Math.random() - 0.5) * 6, MNR.pick(['#FFB627', '#9DB0FF', '#F3EFE6']), 22, 5, 7); if (t > 9) clearInterval(iv); }, 300);
      UI.open(UI.sheet(T('مبارك! أنت ألمعي الساحة', 'مبارك! أنتِ ألمعيّة الساحة'), '<div class="res"><div class="big">' + MNR.frac(R.ok, n) + '</div><p>اجتزت ساحة التحدي الكبرى، وأتممت ' + MNR.seasonTitle(P.season) + '.</p>' +
        '<div class="chips">' + (was ? '' : '<span class="chip">+300 خبرة</span><span class="chip acc">' + ic('pearl', 14) + ' +50</span><span class="chip">شخصية حارس المنارات</span>') + '</div></div>' +
        '<div class="sh-foot"><button class="btn pri lg" data-act="cert" data-focus>' + ic('cert') + ' ' + T('استلم شهادتك', 'استلمي شهادتك') + '</button></div>', { noX: true, kicker: 'ختام ' + MNR.seasonTitle(P.season) }));
    } else {
      UI.open(UI.sheet('اقتربت من الشهادة', '<div class="res"><div class="big">' + MNR.frac(R.ok, n) + '</div><p class="hint">' + T('تحتاج', 'تحتاجين') + ' ' + R.need + ' إجابة صحيحة. ' + T('راجع', 'راجعي') + ' ما فاتك ثم ' + T('عُد', 'عودي') + '.</p></div>' +
        '<div class="rows">' + R.why.filter(Boolean).slice(0, 4).map(function (w) { return '<div class="row"><div class="grow" style="font-size:15px">' + rich(w) + '</div></div>'; }).join('') + '</div>' +
        '<div class="sh-foot"><button class="btn pri" data-act="finalAgain" data-focus>' + T('أعد المحاولة', 'أعيدي المحاولة') + '</button><button class="btn" data-act="close">لاحقًا</button></div>', { noX: true }));
    }
    R = null;
  }
  acts.finalAgain = function () { UI.close(true); CH.final(); };

  /* ---------- تحدي اليوم ---------- */
  CH.daily = function () { var items = MNR.composeDaily(); if (!items.length) { MNR.toast('اجتز محطتين أولًا'); return; } R = { mode: 'daily', items: items, b: { css: '#FFB627' } }; begin(items); };
})();
