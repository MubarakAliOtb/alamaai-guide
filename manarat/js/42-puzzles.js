/* ================= «نداء المنارات» — صناديق الحكمة (manarat/js/42-puzzles.js) =================
   ثمانية ألغاز منطقية تفاعلية، في كل صندوق لغز: تفكير ناقد وحل مشكلات بلا حظ ولا رهان.
   بعد الحل تظهر مهارة التفكير التي استُعملت، ليسمّيها المتعلم ويعيد استعمالها. */
(function () {
  'use strict';
  var MNR = window.MNR, T = MNR.T, $ = MNR.$, ic = MNR.ic, G = MNR.game, W = MNR.W, store = MNR.store, UI = MNR.ui, acts = UI.acts;
  var PZ = MNR.puzzles = {}, cur = null, timers = [];
  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
  function stop() { timers.forEach(clearTimeout); timers = []; }
  var AB = 'ابتثجحخدذرزسشصضطظعغفقكلمنهوي';
  function shift(t, k) { return t.split('').map(function (c) { var i = AB.indexOf(c); return i < 0 ? c : AB[(i + k + 28 * 3) % 28]; }).join(''); }

  var DEF = {
    /* مكيال النوخذة: 4 لترات بإناءين (5 و3) */
    ch_harbor: {
      t: 'مكيال النوخذة', s: 'عند النوخذة إناءان بلا علامات: يسع الأول 5 لترات والثاني 3. كِل له 4 لترات بالضبط في الإناء الكبير.',
      skill: 'التفكير بالخطوات: كل صبّة تغيّر الحالة، فتتبّع الحالات حتى تبلغ الهدف.', hint: 'املأ الكبير وصبّ منه في الصغير: يبقى فيه 2. أفرغ الصغير وانقل إليه الاثنين… ثم أكمل.',
      init: function () { return { a: 0, b: 0, n: 0 }; },
      html: function (s) {
        function jug(v, cap, name) { var u = ''; for (var i = 0; i < cap; i++) u += '<i style="' + (i < v ? '' : 'background:none;border-color:transparent') + '"></i>'; return '<div class="jug"><div class="glass" style="height:' + cap * 26 + 'px">' + u + '</div><b>' + name + '</b><span class="hint">فيه ' + v + ' من ' + cap + '</span></div>'; }
        return '<div class="jugs">' + jug(s.a, 5, 'الكبير') + jug(s.b, 3, 'الصغير') + '</div><div class="pzb">' + [['fa', 'املأ الكبير'], ['fb', 'املأ الصغير'], ['ab', 'صُبّ الكبير في الصغير'], ['ba', 'صُبّ الصغير في الكبير'], ['ea', 'أفرغ الكبير'], ['eb', 'أفرغ الصغير']].map(function (x) { return '<button class="btn sm" data-act="pz" data-v="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div><span class="hint">الخطوات: ' + s.n + '</span>';
      },
      on: function (s, d) {
        var v = d.v, m; s.n++;
        if (v === 'fa') s.a = 5; else if (v === 'fb') s.b = 3; else if (v === 'ea') s.a = 0; else if (v === 'eb') s.b = 0;
        else if (v === 'ab') { m = Math.min(s.a, 3 - s.b); s.a -= m; s.b += m; } else if (v === 'ba') { m = Math.min(s.b, 5 - s.a); s.b -= m; s.a += m; }
        return s.a === 4;
      }
    },
    /* ميزان السوق: تسع لآلئ إحداها أثقل، ووزنتان */
    ch_akhlaq: {
      t: 'ميزان السوق', s: 'تسع لآلئ متشابهة، إحداها أثقل قليلًا. معك ميزان بكفّتين ووزنتان فقط. أيّها الثقيلة؟',
      skill: 'التقسيم الذكي: ثلاث مجموعات متساوية، وكل وزنة تستبعد ثلثي الاحتمالات.', hint: 'لا تضع كل اللآلئ على الميزان. ضع ثلاثًا في كل كفة واترك ثلاثًا: أين تكون الثقيلة في كل نتيجة؟',
      init: function () { return { heavy: Math.floor(Math.random() * 9), L: [], R: [], n: 0, sel: 'R', log: [] }; },
      html: function (s) {
        function pan(k, name) { return '<button class="pan' + (s.sel === k ? ' sel' : '') + '" data-act="pz" data-v="pan" data-k="' + k + '"><h4>' + name + '</h4>' + s[k].map(function (i) { return '<span class="prl" style="display:grid;place-items:center">' + (i + 1) + '</span>'; }).join('') + '</button>'; }
        var prl = ''; for (var i = 0; i < 9; i++) { var used = s.L.indexOf(i) >= 0 || s.R.indexOf(i) >= 0; prl += '<button class="prl' + (used ? ' out' : '') + '" data-act="pz" data-v="p" data-i="' + i + '" aria-label="اللؤلؤة ' + (i + 1) + '">' + (i + 1) + '</button>'; }
        return '<div class="scale">' + pan('R', 'الكفة اليمنى') + pan('L', 'الكفة اليسرى') + '</div><div class="pzb">' + prl + '</div>' +
          '<div class="pzb"><button class="btn sm pri" data-act="pz" data-v="w"' + (s.n >= 2 || !s.L.length || !s.R.length ? ' disabled' : '') + '>زِن (' + (2 - s.n) + ')</button><button class="btn sm" data-act="pz" data-v="clr">أفرغ الكفتين</button><button class="btn sm' + (s.sel === 'G' ? ' pri' : '') + '" data-act="pz" data-v="guess">أعرف الثقيلة</button></div>' +
          (s.log.length ? '<div class="rows" style="justify-self:stretch">' + s.log.map(function (l, i) { return '<div class="row"><div class="grow"><b>الوزنة ' + (i + 1) + ': ' + l.r + '</b><small>اليمنى: ' + l.R + ' · اليسرى: ' + l.L + '</small></div></div>'; }).join('') + '</div>' : '') +
          '<span class="hint">' + (s.sel === 'G' ? 'اضغط اللؤلؤة التي تراها الثقيلة.' : 'اختر كفة ثم اضغط اللآلئ لتضعها فيها.') + '</span>';
      },
      on: function (s, d) {
        var v = d.v, i = +d.i;
        if (v === 'pan') s.sel = d.k; else if (v === 'clr') { s.L = []; s.R = []; } else if (v === 'guess') s.sel = s.sel === 'G' ? 'R' : 'G';
        else if (v === 'p') {
          if (s.sel === 'G') { if (i === s.heavy) return true; s.msg = 'ليست هذه. وُضعت لؤلؤة ثقيلة جديدة: ابدأ من جديد، وفكّر في التقسيم.'; Object.assign(s, DEF.ch_akhlaq.init(), { msg: s.msg }); return false; }
          var o = s.sel === 'L' ? 'R' : 'L', a = s[s.sel].indexOf(i); s[o] = s[o].filter(function (x) { return x !== i; }); if (a >= 0) s[s.sel].splice(a, 1); else s[s.sel].push(i);
        } else if (v === 'w') {
          var wl = s.L.length + (s.L.indexOf(s.heavy) >= 0 ? 0.5 : 0), wr = s.R.length + (s.R.indexOf(s.heavy) >= 0 ? 0.5 : 0); s.n++;
          s.log.push({ r: wl === wr ? 'تعادلت الكفتان' : (wr > wl ? 'رجحت اليمنى' : 'رجحت اليسرى'), L: s.L.map(function (x) { return x + 1; }).join('، '), R: s.R.map(function (x) { return x + 1; }).join('، ') }); s.L = []; s.R = [];
        }
        return false;
      }
    },
    /* شيفرة المخطوطة: إزاحة الحروف */
    ch_hadith: {
      t: 'شيفرة المخطوطة', s: 'حكمة مكتوبة بشيفرة: كل حرف أُزيح في ترتيب الحروف الهجائية عددًا ثابتًا من الخانات. أعِد الحروف إلى مواضعها لتقرأها.',
      skill: 'التجريب المنظّم والبحث عن نمط مألوف: حرفا «ال» في أول الكلمة يكشفان الإزاحة.', hint: 'جرّب الإزاحات واحدة واحدة، وراقب أول الكلمة: كثير من الكلمات يبدأ بـ«ال».',
      init: function () { var p = MNR.pick(['العلم نور', 'من جد وجد', 'الوقت كالسيف']), k = 3 + Math.floor(Math.random() * 20); return { plain: p, k: k, c: shift(p, k), try: 0 }; },
      html: function (s) {
        return '<div class="ciph">' + s.c + '</div><div class="pzb"><button class="btn sm" data-act="pz" data-v="-">' + ic('next', 16) + ' أرجِع حرفًا</button><span class="chip">الإزاحة: ' + s.try + '</span><button class="btn sm" data-act="pz" data-v="+">قدّم حرفًا ' + ic('arrow', 16) + '</button></div>' +
          '<div class="ciph" style="border-color:var(--pri-t)">' + shift(s.c, -s.try) + '</div><button class="btn pri" data-act="pz" data-v="ok">هذه هي الحكمة</button>';
      },
      on: function (s, d) { if (d.v === '+') s.try = (s.try + 1) % 28; else if (d.v === '-') s.try = (s.try + 27) % 28; else if (d.v === 'ok') { if (shift(s.c, -s.try) === s.plain) return true; s.msg = 'لم تُقرأ بعد. واصل تحريك الحروف.'; } return false; }
    },
    /* أحمال القافلة: نقل الأحمال الثلاثة (أبراج هانوي) */
    ch_sira: {
      t: 'أحمال القافلة', s: 'انقل الأحمال الثلاثة إلى المحطة الثالثة: حملٌ واحد في كل مرة، ولا يوضع حمل كبير فوق أصغر منه.',
      skill: 'تجزئة المشكلة: لتنقل ثلاثة، انقل اثنين أولًا. الحل الكبير مبنيّ على حل أصغر منه.', hint: 'أقل عدد من النقلات 7. ابدأ بنقل الحمل الأصغر إلى المحطة الثالثة.',
      init: function () { return { p: [[3, 2, 1], [], []], sel: -1, n: 0 }; },
      html: function (s) {
        var C = ['', '#34D399', '#A78BFA', '#E9C46A'];
        return '<div class="pegs">' + s.p.map(function (pg, i) { return '<button class="peg' + (s.sel === i ? ' sel' : '') + '" data-act="pz" data-v="' + i + '" aria-label="المحطة ' + (i + 1) + '">' + pg.map(function (d) { return '<span class="disk" style="width:' + (30 + d * 22) + '%;background:' + C[d] + '"></span>'; }).join('') + '</button>'; }).join('') + '</div><span class="hint">النقلات: ' + s.n + ' · اضغط محطة لترفع أعلى حمل فيها، ثم المحطة التي تضعه عليها.</span>';
      },
      on: function (s, d) {
        var i = +d.v;
        if (s.sel < 0) { if (s.p[i].length) s.sel = i; return false; }
        if (i !== s.sel) { var a = s.p[s.sel], b = s.p[i], x = a[a.length - 1]; if (!b.length || b[b.length - 1] > x) { b.push(a.pop()); s.n++; } else s.msg = 'لا يوضع حمل كبير فوق أصغر منه.'; }
        s.sel = -1; return s.p[2].length === 3;
      }
    },
    /* نمط النجوم: ثلاث متتاليات */
    ch_aqida: {
      t: 'نمط النجوم', s: 'رصد الفلكيون أعدادًا تتكرر بنظام. اكتشف قاعدة كل متتالية واختر العدد التالي. ثلاث متتاليات تفتح الصندوق.',
      skill: 'اكتشاف النمط: احسب الفروق بين الحدود المتتالية، فإن لم تتساوَ فانظر في فروق الفروق.', hint: 'اكتب الفرق بين كل عددين متتاليين. هل الفروق نفسها تتبع نمطًا؟',
      Q: [{ q: '2 ، 6 ، 12 ، 20 ، 30 ، ؟', o: [36, 40, 42, 44], a: 42, w: 'الفروق 4 ، 6 ، 8 ، 10 فالتالي 12، و30 + 12 = 42.' }, { q: '1 ، 1 ، 2 ، 3 ، 5 ، 8 ، ؟', o: [11, 12, 13, 15], a: 13, w: 'كل عدد مجموع العددين قبله: 5 + 8 = 13.' }, { q: '3 ، 6 ، 11 ، 18 ، 27 ، ؟', o: [34, 36, 38, 40], a: 38, w: 'الفروق 3 ، 5 ، 7 ، 9 فالتالي 11، و27 + 11 = 38.' }],
      init: function () { return { k: 0 }; },
      html: function (s) { var q = DEF.ch_aqida.Q[s.k]; return '<span class="chip">' + (s.k + 1) + ' من 3</span><div class="ciph" style="font-size:22px">' + q.q + '</div><div class="pzb">' + q.o.map(function (o) { return '<button class="btn" data-act="pz" data-v="' + o + '">' + o + '</button>'; }).join('') + '</div>'; },
      on: function (s, d) { var q = DEF.ch_aqida.Q[s.k]; if (+d.v === q.a) { s.msg = 'صحيح: ' + q.w; s.k++; MNR.snd('ok'); if (s.k >= 3) return true; } else s.msg = 'ليس هذا. ' + T('احسب', 'احسبي') + ' الفروق بين الأعداد المتتالية.'; return false; }
    },
    /* مربع الأعداد: مجموع كل صف وعمود وقطر 15 */
    ch_tadabbur: {
      t: 'مربع الأعداد', s: 'ضع الأعداد من 1 إلى 9، كل عدد مرة واحدة، حتى يكون مجموع كل صف وكل عمود وكل قطر 15.',
      skill: 'البدء بأشد القيود: الخانات التي لم يبقَ لها إلا احتمال واحد تُملأ أولًا، فتفتح ما بعدها.', hint: 'الصف الأول فيه 2 و6: كم ينقصه ليبلغ 15؟ ثم انتقل إلى العمود الذي صار فيه عددان.',
      init: function () { return { g: [2, 0, 6, 0, 5, 0, 0, 0, 8], fix: [1, 0, 1, 0, 1, 0, 0, 0, 1], sel: -1 }; },
      html: function (s) {
        var used = s.g.filter(Boolean);
        return '<div class="grid3">' + s.g.map(function (v, i) { return '<button class="cell' + (s.fix[i] ? ' fix' : '') + (s.sel === i ? ' sel' : '') + '" data-act="pz" data-v="c" data-i="' + i + '"' + (s.fix[i] ? ' disabled' : '') + '>' + (v || '') + '</button>'; }).join('') + '</div>' +
          '<div class="pzb" style="direction:ltr">' + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (n) { return '<button class="btn sm" data-act="pz" data-v="n" data-i="' + n + '"' + (used.indexOf(n) >= 0 ? ' disabled' : '') + '>' + n + '</button>'; }).join('') + '<button class="btn sm" data-act="pz" data-v="n" data-i="0">امسح</button></div><span class="hint">اضغط خانة ثم العدد.</span>';
      },
      on: function (s, d) {
        if (d.v === 'c') { s.sel = +d.i; return false; }
        if (s.sel < 0) { s.msg = 'اختر خانة أولًا.'; return false; } s.g[s.sel] = +d.i;
        if (s.g.every(Boolean)) { var g = s.g, L = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]]; if (L.every(function (l) { return g[l[0]] + g[l[1]] + g[l[2]] === 15; })) return true; s.msg = 'امتلأ المربع، وبعض المجاميع ليس 15. راجع الصفوف والأعمدة.'; }
        return false;
      }
    },
    /* أنوار الساحة: كل مصباح يبدّل جيرانه */
    ch_fiqh: {
      t: 'أنوار الساحة', s: 'مصابيح الساحة تسعة. إذا ضغطت مصباحًا تبدّل حاله وحال جيرانه (فوقه وتحته ويمينه ويساره). أضئها كلها.',
      skill: 'توقّع الأثر قبل الفعل: كل قرار يغيّر ما حوله، فاحسب أثر الضغطة قبل أن تضغط.', hint: 'ترتيب الضغطات لا يهم، وضغط المصباح مرتين يلغي أثره. فكّر: أي مصابيح تحتاج ضغطة واحدة؟',
      init: function () { var g = [1, 1, 1, 1, 1, 1, 1, 1, 1], picks = MNR.shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8]).slice(0, 3 + Math.floor(Math.random() * 2)); picks.forEach(function (i) { tog(g, i); }); return { g: g, n: 0 }; },
      html: function (s) { return '<div class="grid3">' + s.g.map(function (v, i) { return '<button class="cell' + (v ? ' on' : '') + '" data-act="pz" data-v="' + i + '" aria-label="مصباح ' + (i + 1) + (v ? ' مضاء' : ' مطفأ') + '"></button>'; }).join('') + '</div><span class="hint">الضغطات: ' + s.n + '</span>'; },
      on: function (s, d) { tog(s.g, +d.v); s.n++; return s.g.every(Boolean); }
    },
    /* صدى الإيقاع: تسلسل يُحفظ ويُعاد */
    ch_tartil: {
      t: 'صدى الإيقاع', s: 'تضيء اللوحات الأربع بتسلسل. انتظر حتى ينتهي ثم أعِده كما هو. يطول التسلسل من 3 إلى 6.',
      skill: 'التجزئة للحفظ: قسّم التسلسل الطويل مقاطع قصيرة، كما تُحفظ الآيات مقطعًا مقطعًا.', hint: 'ردّد التسلسل في نفسك مقاطع: اثنتين اثنتين.',
      init: function () { return { len: 3, seq: [], at: 0, play: false, started: false }; },
      html: function (s) { var C = ['#34D399', '#A78BFA', '#E9C46A', '#58A6FF']; return '<span class="chip">الطول: ' + s.len + ' من 6</span><div class="pads">' + C.map(function (c, i) { return '<button class="pad" style="--c:' + c + '" data-act="pz" data-v="' + i + '" id="pad' + i + '" aria-label="لوحة ' + (i + 1) + '"></button>'; }).join('') + '</div><button class="btn pri" data-act="pz" data-v="go"' + (s.play ? ' disabled' : '') + '>' + (s.started ? 'أعد العرض' : 'ابدأ العرض') + '</button>'; },
      keep: true,
      on: function (s, d) {
        function flash(i, ms) { var el = $('#pad' + i); if (!el) return; el.classList.add('lit'); MNR.snd(['tap', 'gate', 'ok', 'pearl'][i]); later(function () { el.classList.remove('lit'); }, ms); }
        function playSeq() { s.play = true; s.at = 0; s.started = true; s.seq.forEach(function (p, k) { later(function () { flash(p, 420); }, 500 + k * 640); }); later(function () { s.play = false; var b = UI.el() && UI.el().querySelector('[data-v="go"]'); if (b) { b.disabled = false; b.textContent = 'أعد العرض'; } }, 600 + s.seq.length * 640); }
        if (d.v === 'go') { if (s.play) return false; if (s.seq.length !== s.len) { s.seq = []; for (var i = 0; i < s.len; i++) s.seq.push(Math.floor(Math.random() * 4)); } var b = UI.el().querySelector('[data-v="go"]'); b.disabled = true; playSeq(); return false; }
        if (s.play || !s.started) return false; var p = +d.v; flash(p, 200);
        if (p !== s.seq[s.at]) { s.at = 0; s.msg = 'اختلف التسلسل. شاهده ثانية ثم أعِده.'; MNR.snd('no'); s.keepOff = true; return false; }
        s.at++; if (s.at >= s.seq.length) { if (s.len >= 6) return true; s.len++; s.seq = []; s.started = false; s.msg = 'أحسنت! التسلسل التالي أطول.'; s.keepOff = true; }
        return false;
      }
    }
  };
  function tog(g, i) { var r = Math.floor(i / 3), c = i % 3; [[r, c], [r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]].forEach(function (p) { if (p[0] >= 0 && p[0] < 3 && p[1] >= 0 && p[1] < 3) g[p[0] * 3 + p[1]] ^= 1; }); }

  function draw() {
    var d = cur.d, s = cur.s, msg = s.msg || ''; s.msg = '';
    UI.open(UI.sheet(d.t, '<div class="pz"><p class="lead">' + d.s + '</p>' + d.html(s) + '</div><p id="pzMsg" class="note" ' + (msg ? '' : 'hidden') + ' aria-live="polite">' + msg + '</p>' +
      '<div class="sh-foot flow" style="padding-bottom:12px"><button class="btn sm" data-act="pzReset">ابدأ من جديد</button><button class="link" data-act="pzHint">' + ic('info', 16) + ' تلميح</button></div>', { kicker: ic('chest', 14) + ' صندوق الحكمة', size: 'mid' }), { onClose: stop });
  }
  PZ.open = function (C) { var d = DEF[C.id]; if (!d) return; stop(); cur = { C: C, d: d, s: d.init() }; draw(); };
  acts.pzReset = function () { stop(); cur.s = cur.d.init(); draw(); };
  acts.pzHint = function () { var m = $('#pzMsg'); m.hidden = false; m.textContent = cur.d.hint; };
  acts.pz = function (b) {
    if (!cur) return; var s = cur.s, won = cur.d.on(s, b.dataset, b);
    if (won) return win();
    if (cur.d.keep && !s.keepOff) { if (s.msg) { var m = $('#pzMsg'); m.hidden = false; m.textContent = s.msg; s.msg = ''; } return; }
    s.keepOff = false; MNR.snd('tap'); draw();
  };
  function win() {
    var P = store.player(), C = cur.C, d = cur.d; stop(); P.ch[C.id] = 1; P.hint++; MNR.addXP(40); MNR.addPearls(25); MNR.snd('chest'); G.cheer(); G.burst(C.x, C.y + 1, C.z, '#E9C46A', 34, 4, 6);
    W.refresh(); if (MNR.prog.count(P.ch) >= W.chests.length) MNR.award('chests'); store.save(); UI.hud();
    UI.open(UI.sheet('فُتح الصندوق', '<div class="res"><div class="chips"><span class="chip">+40 خبرة</span><span class="chip acc">' + ic('pearl', 14) + ' +25</span><span class="chip">' + ic('compass', 14) + ' بوصلة</span></div></div><p class="note acc"><b>مهارة التفكير: </b>' + d.skill + '</p>' +
      '<p class="hint" style="margin-top:10px">' + T('أين تستعمل هذه المهارة في دراستك هذا الأسبوع؟', 'أين تستعملين هذه المهارة في دراستك هذا الأسبوع؟') + '</p><div class="sh-foot"><button class="btn pri" data-act="close" data-focus>تابع</button></div>', { kicker: d.t }));
    cur = null;
  }
})();
