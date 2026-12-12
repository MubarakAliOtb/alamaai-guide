/* ================= «نداء المنارات» — الأساس (manarat/js/00-core.js) =================
   لعبة مغامرات ثلاثية الأبعاد للمتعلم والمتعلمة من الصف السادس إلى التاسع، ضمن «دليل المعلم الألمعي».
   محتواها كله من مصادر الدليل (خطط الصفوف وبنك الأسئلة وجلسات الدروس) عبر m2/manarat_data.py.
   هذا الملف: الأدوات العامة، والتخزين على الجهاز وحده (mnr.v1)، والصوت (نغمات قصيرة بلا موسيقى)،
   وصيغتا المخاطبة (متعلم/متعلمة). الشيفرة بمستوى ES2018 كبقية الدليل. */
(function () {
  'use strict';
  var MNR = window.MNR = { VERSION: '1.0.0', NAME: 'نداء المنارات', KEY: 'mnr.v1', G: 'm' };

  /* ---------- أدوات ---------- */
  MNR.clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  MNR.lerp = function (a, b, t) { return a + (b - a) * t; };
  MNR.smooth = function (a, b, x) { var t = MNR.clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  MNR.hashStr = function (s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  /* مولّد عشوائي ببذرة (mulberry32): العالم يُبنى بالشكل نفسه في كل جهاز */
  MNR.rng = function (seed) {
    var s = (seed >>> 0) || 1;
    return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  };
  MNR.shuffle = function (a, rnd) { a = a.slice(); rnd = rnd || Math.random; for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  MNR.pick = function (a, rnd) { return a[Math.floor((rnd || Math.random)() * a.length)]; };
  MNR.esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  MNR.$ = function (sel, root) { return (root || document).querySelector(sel); };
  MNR.$$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  MNR.today = function () { var d = new Date(), z = function (v) { return String(v).padStart(2, '0'); }; return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()); };
  /* النص الشرعي: ما بين ﴿﴾ يُعرض بخط المصحف، ولا يُمسّ حرفه */
  MNR.rich = function (t) { return MNR.esc(t).replace(/﴿[^﴾]*﴾/g, function (m) { return '<span class="q-ay">' + m + '</span>'; }).replace(/\n/g, '<br>'); };
  /* كسر عددي يُعرض من اليسار إلى اليمين داخل النص العربي: 3 / 7 */
  MNR.frac = function (a, b) { return '<bdi dir="ltr">' + a + ' / ' + b + '</bdi>'; };
  /* التاريخ سنة/شهر/يوم داخل نص عربي: لا ينعكس ترتيبه */
  MNR.dateTxt = function (d) { return '<bdi dir="ltr">' + MNR.esc(String(d).replace(/-/g, '/')) + '</bdi>'; };
  /* الصفحة داخل إطار (معاينة مضمَّنة): لا تنزيل ولا طباعة، ورابطها ليس رابط اللعبة */
  MNR.FRAMED = (function () { try { return window.self !== window.top; } catch (e) { return true; } })();
  /* صيغتا المخاطبة: T('اختر','اختاري') */
  MNR.T = function (m, f) { return MNR.G === 'f' ? f : m; };

  /* ---------- أحداث ---------- */
  var subs = {};
  MNR.on = function (ev, fn) { (subs[ev] = subs[ev] || []).push(fn); };
  MNR.emit = function (ev, a, b) { (subs[ev] || []).forEach(function (fn) { try { fn(a, b); } catch (e) { console.error(e); } }); };

  /* ---------- التخزين: على هذا الجهاز وحده، ولا يُرسل شيء ---------- */
  var DEF = { v: 1, cur: null, players: {}, set: { snd: true, amb: true, q: 'auto', follow: true }, pre: {}, open: false };
  var store = MNR.store = {
    data: JSON.parse(JSON.stringify(DEF)), ok: true,
    load: function () {
      try {
        var s = JSON.parse(localStorage.getItem(MNR.KEY) || 'null');
        if (s && s.v === 1) { store.data = Object.assign(JSON.parse(JSON.stringify(DEF)), s); store.data.set = Object.assign({}, DEF.set, s.set || {}); }
        localStorage.setItem(MNR.KEY + '.t', '1'); localStorage.removeItem(MNR.KEY + '.t');   // هل يسمح المتصفح بالحفظ؟
      } catch (e) { store.ok = false; }
      return store.data;
    },
    save: function () { try { localStorage.setItem(MNR.KEY, JSON.stringify(store.data)); } catch (e) { store.ok = false; } },
    player: function () { var d = store.data; return d.cur && d.players[d.cur] ? d.players[d.cur] : null; },
    list: function () { var d = store.data; return Object.keys(d.players).map(function (k) { return d.players[k]; }).sort(function (a, b) { return (b.last || 0) - (a.last || 0); }); },
    create: function (o) {
      var id = 'p' + Date.now().toString(36) + Math.floor(Math.random() * 1e4).toString(36);
      var P = {
        id: id, name: o.name, g: o.g, grade: o.grade, season: o.season, av: o.av,
        xp: 0, pearls: 0, inv: {}, ls: {}, miss: {}, pg: {}, sc: {}, ch: {}, bd: {}, tk: {}, bc: {},
        fin: null, cert: null, t: 0, daily: null, flags: {}, hint: 3, pos: null, created: Date.now(), last: Date.now()
      };
      store.data.players[id] = P; store.data.cur = id; store.save(); return P;
    },
    remove: function (id) { delete store.data.players[id]; if (store.data.cur === id) store.data.cur = null; store.save(); }
  };

  /* ---------- الصوت: نغمات قصيرة مولَّدة (بلا موسيقى ولا ملفات)، ويُكتم من الإعدادات ---------- */
  var AC = null;
  /* سياق الصوت المشترك (للنغمات ولأصوات البيئة)؛ يُنشأ بعد أول لمسة من المتعلم */
  MNR.ac = function () { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); } catch (e) { AC = null; } return AC; };
  function tone(f, at, d, type, vol, f2) {
    var t0 = AC.currentTime + at, o = AC.createOscillator(), g = AC.createGain();
    o.type = type || 'sine'; o.frequency.setValueAtTime(f, t0);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t0 + d);
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol || 0.2, t0 + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
    o.connect(g).connect(AC.destination); o.start(t0); o.stop(t0 + d + 0.03);
  }
  MNR.snd = function (k) {
    if (!store.data.set.snd) return;
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      if (AC.state === 'suspended') AC.resume();
      if (k === 'pearl') tone(1175, 0, 0.09, 'sine', 0.14, 1760);
      else if (k === 'ok') { tone(784, 0, 0.12); tone(1047, 0.11, 0.2); }
      else if (k === 'no') tone(220, 0, 0.26, 'triangle', 0.16, 170);
      else if (k === 'tap') tone(620, 0, 0.05, 'sine', 0.08);
      else if (k === 'level') { tone(660, 0, 0.14); tone(880, 0.13, 0.14); tone(1175, 0.26, 0.3); }
      else if (k === 'beacon') { tone(330, 0, 0.9, 'sine', 0.18, 990); tone(660, 0.5, 0.7, 'sine', 0.12, 1320); }
      else if (k === 'chest') { tone(523, 0, 0.1); tone(784, 0.09, 0.1); tone(1047, 0.18, 0.24); }
      else if (k === 'jump') tone(300, 0, 0.12, 'sine', 0.07, 520);
      else if (k === 'gate') tone(900, 0, 0.1, 'sine', 0.12, 1400);
      else if (k === 'place') tone(520, 0, 0.07, 'triangle', 0.13, 600);
      else if (k === 'perfect') { tone(880, 0, 0.08, 'sine', 0.13); tone(1320, 0.07, 0.14, 'sine', 0.12); }
      else if (k === 'drop') tone(300, 0, 0.32, 'triangle', 0.14, 110);
      else if (k === 'zap') tone(190, 0, 0.18, 'sawtooth', 0.07, 120);
      else if (k === 'eat') tone(660, 0, 0.06, 'square', 0.05, 880);
      else if (k === 'over') { tone(440, 0, 0.16, 'triangle', 0.13, 330); tone(330, 0.15, 0.3, 'triangle', 0.11, 220); }
    } catch (e) { /* الصوت غير متاح: اللعبة تعمل بدونه */ }
  };

  /* ---------- إشعار قصير ---------- */
  var toastT = null;
  MNR.toast = function (html, ms) {
    var el = MNR.$('#toast'); if (!el) return;
    el.innerHTML = html; el.hidden = false; el.classList.remove('in'); void el.offsetWidth; el.classList.add('in');
    clearTimeout(toastT); toastT = setTimeout(function () { el.hidden = true; }, ms || 2600);
  };

  /* ---------- أيقونات خطية (بلا رموز تعبيرية) ---------- */
  var IC = {
    map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/>',
    book: '<path d="M4 19V6a2 2 0 0 1 2-2h5v15H6a2 2 0 0 0-2 2z"/><path d="M20 19V6a2 2 0 0 0-2-2h-5v15h5a2 2 0 0 1 2 2z"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1"/>',
    pearl: '<circle cx="12" cy="12" r="7"/><path d="M9.5 9.5a3.5 3.5 0 0 1 3-1.5"/>',
    tower: '<path d="M9 21l1.5-13h3L15 21zM8 21h8M10 8l-.5-3h5L14 8M12 2v3M5 6l3 1M19 6l-3 1"/>',
    shirt: '<path d="M8 3 3 6l2 4 2-1v11h10V9l2 1 2-4-5-3a4 4 0 0 1-8 0z"/>',
    list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
    flag: '<path d="M5 21V4"/><path d="M5 4h12l-2 4 2 4H5"/>',
    play: '<path d="M7 5v14l12-7z"/>',
    pause: '<path d="M8 5v14M16 5v14"/>',
    sound: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
    mute: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l5 6M22 9l-5 6"/>',
    arrow: '<path d="M15 6l-6 6 6 6"/>',
    next: '<path d="M9 6l6 6-6 6"/>',
    up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
    hand: '<path d="M8 12V5.5a1.5 1.5 0 0 1 3 0V11M11 10V4.5a1.5 1.5 0 0 1 3 0V11M14 10.5V6a1.5 1.5 0 0 1 3 0v8a6 6 0 0 1-6 6h-.5a5.5 5.5 0 0 1-4.6-2.5L4 13.5a1.5 1.5 0 0 1 2.5-1.6L8 13.5"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    scroll: '<path d="M6 4h11a2 2 0 0 1 2 2v12a2 2 0 0 0 2 2H9a2 2 0 0 1-2-2V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2h4"/><path d="M11 9h5M11 13h5"/>',
    chest: '<path d="M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v9H4z"/><path d="M4 12h16M12 11v3"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    cert: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M7 9h10M7 12.5h6M15 17l1.5 4 1.5-1.5L19.5 21 21 17"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>',
    home: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4"/><path d="M12 13v4M8 20h8M10 17h4"/>',
    run: '<circle cx="14" cy="4.5" r="2"/><path d="M6 21l3-6 3 2v4M9 10l3-2 3 3 3 1M12 8l-1 6"/>',
    board: '<path d="M3 15c3-2 15-2 18 0l-1.5 3h-15z"/><path d="M8 20h.01M16 20h.01"/>',
    bag: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
    joy: '<rect x="3" y="8" width="18" height="10" rx="5"/><path d="M8 11v4M6 13h4"/><path d="M15.5 12h.01M17.5 14h.01"/>',
    gift: '<rect x="3" y="9" width="18" height="12" rx="1.5"/><path d="M3 13h18M12 9v12M12 9C9.5 9 7.5 8 7.5 6s3-2.5 4.5 3c1.5-5.5 4.5-5 4.5-3s-2 3-4.5 3z"/>',
    spark: '<path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    key: '<circle cx="8" cy="14" r="4"/><path d="M11 11l9-9M16 4l2 2M13 7l2 2"/>'
  };
  MNR.ic = function (k, w) { return '<svg class="ic" viewBox="0 0 24 24" width="' + (w || 20) + '" height="' + (w || 20) + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (IC[k] || '') + '</svg>'; };
  MNR.stars = function (n, cls) { var h = ''; for (var i = 0; i < 3; i++) h += '<svg viewBox="0 0 24 24" class="st' + (i < n ? ' on' : '') + '" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>'; return '<span class="stars ' + (cls || '') + '" role="img" aria-label="' + n + ' من 3 نجوم">' + h + '</span>'; };
})();
