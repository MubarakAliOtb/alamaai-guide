/* «دليل الطالب الألمعي» — الكلمات المتقاطعة (v161): شبكة مرقّمة الصفوف والأعمدة، ومربعاتها الداكنة، وتلميحات «أفقي» و«عمودي» بأرقامها،
   وأسهم اتجاه الكتابة، ولون مساعد، وتنقّل تلقائي، وأحرف عربية على الشاشة، وحجم المربع والخط، وبالون التلميح، ورقم اللغز والمساعدات والوقت.
   الكلمات وتلميحاتها من دروس صفّ الطالب نفسها (student/d/g*.json): فراغات «أكمل» وجملتها، والسؤال الذي جوابه كلمة واحدة، وخيار البنك الصحيح
   إن كان كلمة واحدة، ومفاهيم الدرس في جملة منه تُحذف منها الكلمة. ولا آية ولا حديث ولا نص منقول في كلمة ولا تلميح.
   يُحفظ الحلّ الجاري في جهاز الطالب وحده، فيكمل من حيث وقف. والحكم بقلم واحد: لا أخضر ولا أحمر. */
(function () {
  'use strict';
  const ST = window.ST, esc = ST.esc, rt = ST.rt, $ = ST.$, $$ = ST.$$, S = ST.S;
  const UTHQ = /[\u0671\u06E1\u06DF-\u06ED]/, SCR = /[\uFD3E\uFD3F\u00AB\u00BB"\u201C\u201D]/, HAR = /[\u064B-\u065F\u0670\u0640]/g;
  const OPTDEP = /مما يأتي|مما يلي|ممّا يأتي|ممّا يلي|من الآتي|فيما يأتي|فيما يلي|الآتية|التالية|ما عدا|جميع ما سبق|كل ما سبق|ليس من|ليست من|أي من|أيّ من/;
  const clean = s => String(s == null ? '' : s).replace(HAR, '').replace(/\u0671/g, 'ا').replace(/\s+/g, ' ').trim();
  const isWord = w => /^[\u0621-\u064A]{3,10}$/.test(w);
  const ALEF = /[اأإآ]/, same = (a, b) => a === b || (ALEF.test(a) && ALEF.test(b));   // تساهل في همزة الألف وحدها؛ ويُكتب الصواب عند الحل
  const KEYS = 'ا أ إ آ ء ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن ه ة و ؤ ي ى ئ'.split(' ');
  const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const shuf = (a, r) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const hms = s => { s = Math.max(0, Math.floor(s)); return Math.floor(s / 3600) + ':' + String(Math.floor(s / 60) % 60).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
  const CW = () => { const c = ST.sub('cw'); if (!c.o) c.o = { help: 1, auto: 1, kb: 1, cs: 0, fs: 0, tip: 'b' }; c.best = c.best || {}; return c; };

  /* ---------- الكلمات وتلميحاتها من جزء الدرس ---------- */
  const BL = '……';                                                     // موضع الكلمة في التلميح
  const INSTR = /^(?:أكمل|املأ|اكتب|ضع)[^:]{0,24}:\s*/;
  const TASK = /^(?:اذكر|عدد|قارن|بين|اكتب|صنف|استخرج|استنتج|وجه|سجل|ضع|احكم|علل|وضح|ارسم|صمم|ناقش|اقترح|املأ|أكمل|حدد|لخص|رتب|فسر|استدل|مثل|صف|حلل|اشرح|اقرأ|تأمل|ابحث)\s/;
  const REF = /\s*\([^()]*?(?:تقويم|النشاط|نشاط|الكتاب|ص\s?[٠-٩0-9])[^()]*\)/g;
  const cut = q => { const i = q.indexOf('؟'); return i > 0 && i < q.length - 1 ? q.slice(0, i + 1) : q; };
  function fromPart(l, p, D, out, used) {
    const add = (raw, clue, need) => {
      const w = clean(raw).replace(/^و(?=ال)/, '');
      clue = clean(clue).replace(REF, '').replace(/\s+([،.؛:؟])/g, '$1').trim();
      if (!isWord(w) || clue.length < 8 || clue.length > 170 || SCR.test(clue) || UTHQ.test(clue) || SCR.test(raw) || UTHQ.test(raw)) return;
      if (need && clue.indexOf(BL) < 0) return;
      if (clue.indexOf(w) >= 0) return;                                  // التلميح لا يحمل جوابه
      const k = w.replace(/^ال/, ''); if (out.some(x => x.w.replace(/^ال/, '') === k)) return;   // «الطهور» و«طهور» كلمة واحدة
      out.push({ w, c: clue, l: l.id, t: l.t });
    };
    const QA = (p.ex || []).concat(p.qs || []);
    QA.forEach(e => {                                 /* ١) فراغات «أكمل»: لكل فراغ جملته، ولا يكشف تلميحٌ جوابَ غيره */
      const q = clean(e.q); if (!/_{3,}/.test(q) || SCR.test(q)) return;
      const ans = clean(e.a).replace(REF, '').replace(/[.؛]+$/, '').split('·').map(x => x.trim()), k = (q.match(/_{3,}/g) || []).length; if (ans.length !== k) return;
      const instr = (q.match(INSTR) || [''])[0], body = q.slice(instr.length), mean = /معنى|معاني/.test(instr), segs = body.split(/\s·\s/);
      if (segs.length === k && segs.every(x => (x.match(/_{3,}/g) || []).length === 1)) {
        segs.forEach((x, i) => { if (/\s/.test(ans[i])) return; if (mean) add(ans[i], 'معنى كلمة: ' + x.replace(/_{3,}/, '').trim()); else add(ans[i], x.replace(/_{3,}/, BL), true); });
        return;
      }
      const parts = body.split(/_{3,}/);
      for (let i = 0; i < k; i++) { if (/\s/.test(ans[i])) continue; add(ans[i], parts.map((x, j) => x + (j < k ? (j === i ? BL : ans[j]) : '')).join(''), true); break; }
    });
    QA.forEach(e => {                                 /* ٢) سؤال جوابه كلمة واحدة لا غير، لا مهمة «اذكر/قارن/صنف» */
      const q = clean(e.q); if (/_{3,}/.test(q) || q.length > 140 || SCR.test(q)) return;
      const a = clean(e.a).replace(REF, '').replace(/\s*\([^)]*\)\s*$/, '').replace(/[.؛،:]+$/, '').trim(); if (!a || /\s/.test(a)) return;
      const term = /^اكتب المصطلح/.test(q); if (TASK.test(q) && !term) return;
      add(a, cut(term ? q.replace(/^اكتب المصطلح[^:]*:\s*/, '').replace(/\(\s*(?:…|\.){2,}\s*\)/g, BL) : q));
    });
    const seen = {};                                  /* ٣) بنك الأسئلة: الخيار الصحيح كلمة واحدة */
    l.parts.forEach(pp => { if (!pp.bk || seen[pp.bk] || !D.banks[pp.bk]) return; seen[pp.bk] = 1; D.banks[pp.bk].forEach(q => {
      if ((q.t !== 'mcq' && q.t !== 'fill') || q.qr || !Array.isArray(q.opts) || OPTDEP.test(q.q) || SCR.test(q.q) || UTHQ.test(q.q)) return;
      const a = q.opts[q.a]; if (!a || /\s/.test(clean(a))) return;
      let c = clean(q.q).replace(/…+|\.\.+|‥/g, BL); if (c.indexOf(BL) < 0 && /:$/.test(c)) c += ' ' + BL; add(a, c);
    }); });
    const sents = [];                                 /* ٤) مفاهيم الدرس: جملة منه تُحذف منها الكلمة، ولكل جملة كلمة واحدة */
    if (p.big) sents.push(p.big); (p.out || []).forEach(x => sents.push(x)); (p.ax || []).forEach(a => (a.pts || []).forEach(t => { if (t.t) sents.push(t.t); if (t.h) sents.push(t.h); }));
    const ss = sents.flatMap(x => String(x).split(/[.؛\n]/)).map(clean).filter(x => x.length >= 25 && x.length <= 150 && !SCR.test(x) && !UTHQ.test(x));
    (p.keys || []).forEach(k => { const w = clean(k); if (!isWord(w)) return; const re = new RegExp('(^|[^\\u0621-\\u064A])(' + w + ')(?=$|[^\\u0621-\\u064A])'); const s = ss.find(x => re.test(x) && !used.has(x)); if (s) { const n = out.length; add(w, s.replace(re, '$1' + BL), true); if (out.length > n) used.add(s); } });
  }
  function words(D, ls) { const out = [], used = new Set(); ls.forEach(l => l.parts.forEach(p => fromPart(l, p, D, out, used))); return out; }

  /* ---------- الشبكة: كلمات تتقاطع في أصغر مساحة، أفقيًّا من اليمين وعموديًّا من الأعلى ---------- */
  function layout(W, r, M) {
    const G = new Map(), K = (y, x) => y + ',' + x, P = [];
    let y0 = 0, y1 = 0, x0 = 0, x1 = 0;
    const fits = (w, y, x, d) => {
      const b = d ? K(y - 1, x) : K(y, x - 1), a = d ? K(y + w.length, x) : K(y, x + w.length); if (G.has(b) || G.has(a)) return -1;
      let cross = 0;
      for (let i = 0; i < w.length; i++) {
        const yy = y + (d ? i : 0), xx = x + (d ? 0 : i), v = G.get(K(yy, xx));
        if (v) { if (v.ch !== w[i] || v.d[d]) return -1; cross++; }
        else if (d ? (G.has(K(yy, xx - 1)) || G.has(K(yy, xx + 1))) : (G.has(K(yy - 1, xx)) || G.has(K(yy + 1, xx)))) return -1;
      }
      const ny0 = Math.min(y0, y), ny1 = Math.max(y1, y + (d ? w.length - 1 : 0)), nx0 = Math.min(x0, x), nx1 = Math.max(x1, x + (d ? 0 : w.length - 1));
      if (ny1 - ny0 + 1 > M || nx1 - nx0 + 1 > M) return -1;
      return cross + 1 / (1 + (ny1 - ny0 + 1) * (nx1 - nx0 + 1)) * 4;
    };
    const put = (o, y, x, d) => { for (let i = 0; i < o.w.length; i++) { const k = K(y + (d ? i : 0), x + (d ? 0 : i)), v = G.get(k) || { ch: o.w[i], d: [0, 0] }; v.d[d] = 1; G.set(k, v); } P.push(Object.assign({}, o, { y, x, d })); y0 = Math.min(y0, y); y1 = Math.max(y1, y + (d ? o.w.length - 1 : 0)); x0 = Math.min(x0, x); x1 = Math.max(x1, x + (d ? 0 : o.w.length - 1)); };
    put(W[0], 0, 0, 0);
    let rest = W.slice(1);
    for (let pass = 0; pass < 3 && rest.length; pass++) {
      const left = [];
      rest.forEach(o => {
        let best = null;
        P.forEach(p => { for (let i = 0; i < o.w.length; i++) for (let j = 0; j < p.w.length; j++) {
          if (o.w[i] !== p.w[j]) continue; const d = p.d ? 0 : 1, py = p.y + (p.d ? j : 0), px = p.x + (p.d ? 0 : j), y = d ? py - i : py, x = d ? px : px - i;
          const f = fits(o.w, y, x, d); if (f > 0 && (!best || f + r() * .3 > best.f)) best = { y, x, d, f };
        } });
        if (best) put(o, best.y, best.x, best.d); else left.push(o);
      });
      rest = left;
    }
    return { G, P, y0, y1, x0, x1 };
  }
  function build(pool, seed, M) {
    const r = rng(seed); let best = null;
    const base = [];                                  // لا تحمل كلمةٌ في تلميحها جوابَ كلمة أخرى في الشبكة نفسها
    for (const o of shuf(pool, r)) { if (base.length >= 22) break; if (!base.some(b => b.c.indexOf(o.w) >= 0 || o.c.indexOf(b.w) >= 0)) base.push(o); }
    for (let t = 0; t < 70; t++) {
      const W = shuf(base, r).slice(0, 13).sort((a, b) => b.w.length - a.w.length + (r() - .5) * 3);
      const L = layout(W, r, M); const n = L.P.length, area = (L.y1 - L.y0 + 1) * (L.x1 - L.x0 + 1), cells = L.G.size;
      const sc = n * 100 + cells / area * 60 - area / 12;
      if (!best || sc > best.sc) best = { sc, L };
    }
    const L = best.L, R = L.y1 - L.y0 + 1, C = L.x1 - L.x0 + 1;
    const ws = L.P.map((p, i) => ({ id: i, w: p.w, c: p.c, l: p.l, t: p.t, y: p.y - L.y0, x: p.x - L.x0, d: p.d }));
    const ans = Array.from({ length: R }, () => Array(C).fill(''));
    ws.forEach(o => { for (let i = 0; i < o.w.length; i++) ans[o.y + (o.d ? i : 0)][o.x + (o.d ? 0 : i)] = o.w[i]; });
    /* ترقيم الصحف: أفقي برقم الصف وكلماته من اليمين، وعمودي برقم العمود وكلماته من الأعلى */
    const A = {}, V = {}; ws.filter(o => !o.d).sort((a, b) => a.y - b.y || a.x - b.x).forEach(o => { (A[o.y] = A[o.y] || []).push(o); o.k = A[o.y].length; });
    ws.filter(o => o.d).sort((a, b) => a.x - b.x || a.y - b.y).forEach(o => { (V[o.x] = V[o.x] || []).push(o); o.k = V[o.x].length; });
    return { R, C, ans, ws, A, V, seed, M };
  }

  /* ---------- اللعبة ---------- */
  const X = {};      // الحالة الجارية
  const at = (y, x) => X.P && y >= 0 && x >= 0 && y < X.P.R && x < X.P.C && X.P.ans[y][x] ? true : false;
  const wordAt = (y, x, d) => X.P.ws.find(o => o.d === d && (d ? o.x === x && y >= o.y && y < o.y + o.w.length : o.y === y && x >= o.x && x < o.x + o.w.length));
  const cellsOf = o => Array.from({ length: o.w.length }, (_, i) => [o.y + (o.d ? i : 0), o.x + (o.d ? 0 : i)]);
  const STEP = { L: [0, 1], R: [0, -1], D: [1, 0], U: [-1, 0] };
  const TRI = r => '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" style="transform:rotate(' + r + 'deg)"><path d="M16.5 5L6.5 12l10 7z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg>';
  function start(root, g, sc, D, ls, fresh) {
    const C = CW(), pool = words(D, ls), key = S.g + ':' + sc;
    let cur = !fresh && C.cur && C.cur.key === key ? C.cur : null;
    const seed = cur ? cur.seed : 1000 + Math.floor(Math.random() * 9000), M = cur && cur.mx ? cur.mx : (window.innerWidth < 560 ? 10 : 13);
    const P = build(pool, seed, M);
    Object.assign(X, { root, g, sc, key, P, ent: cur ? cur.ent || {} : {}, rv: cur ? cur.rv || {} : {}, bad: {}, t: cur ? cur.t || 0 : 0, h: cur ? cur.h || 0 : 0, ck: cur ? cur.ck || 0 : 0, done: false, y: -1, x: -1, d: 0, dir: { 0: 'L', 1: 'D' }, last: Date.now(), tick: 0, resumed: !!cur, tw: null });
    C.cur = { key, seed, mx: M, ent: X.ent, rv: X.rv, t: X.t, h: X.h, ck: X.ck }; ST.save();
    X.picked = false; paint(); const f = X.P.ws.find(o => !o.d) || X.P.ws[0]; select(f.y, f.x, f.d, true);
    try { X.root.querySelector('#cw').scrollIntoView({ block: 'start' }); } catch (e) { }
    clearInterval(X.tick); X.tick = setInterval(() => { if (X.done || document.hidden || !document.getElementById('cw')) { if (!document.getElementById('cw')) clearInterval(X.tick); return; } if (Date.now() - X.last < 90000) { X.t++; const t = document.getElementById('cwT'); if (t) t.textContent = hms(X.t); if (X.t % 5 === 0) save(); } }, 1000);
    ST._leave = () => { clearInterval(X.tick); save(); };
  }
  function save() { const C = CW(); if (C.cur && C.cur.key === X.key) { Object.assign(C.cur, { ent: X.ent, rv: X.rv, t: X.t, h: X.h, ck: X.ck }); ST.save(); } }
  function opt() { return CW().o; }
  function sizes() {
    const o = opt(), box = X.root.querySelector('#gmBox'), W = Math.max(280, Math.min(box ? box.clientWidth : 360, window.innerWidth >= 900 ? 640 : 2000));
    const fit = Math.floor((W - 34) / X.P.C) - 1;
    const cs = o.cs ? o.cs : Math.max(22, Math.min(40, fit));
    const fs = o.fs || Math.round(cs * .56);
    return { cs, fs };
  }
  function paint() {
    const o = opt(), P = X.P, z = sizes();
    const cols = Array.from({ length: P.C }, (_, x) => '<i>' + (x + 1) + '</i>').join(''), nums = Array.from({ length: P.R }, (_, y) => '<i>' + (y + 1) + '</i>').join('');
    let rows = '';
    for (let y = 0; y < P.R; y++) for (let x = 0; x < P.C; x++) rows += P.ans[y][x] ? '<button type="button" class="cw-c" data-y="' + y + '" data-x="' + x + '" aria-label="الصف ' + (y + 1) + '، العمود ' + (x + 1) + '"><span></span></button>' : '<i class="cw-k" aria-hidden="true"></i>';
    const many = (X.ls || []).length > 1;
    const list = (M, d) => Object.keys(M).map(Number).sort((a, b) => a - b).map(n => '<li><b>' + (n + 1) + '.</b>' + M[n].map(w => '<button type="button" class="cw-cl" data-w="' + w.id + '"><span class="k">' + w.k + ')</span> ' + esc(w.c) + ' <small>(' + w.w.length + ')</small>' + (many ? '<span class="cw-src">من درس «' + esc(w.t) + '»</span>' : '') + '</button>').join('') + '</li>').join('');
    const KB = '<div class="cw-kb" id="cwKb"' + (o.kb ? '' : ' hidden') + '>' + KEYS.map(k => '<button type="button" data-key="' + k + '">' + k + '</button>').join('') + '<button type="button" class="wide" data-key="⌫" aria-label="أمحو الحرف">⌫</button><button type="button" class="wide" data-key="↺" aria-label="أبدّل بين أفقي وعمودي">أفقي/عمودي</button></div>' +
      '<div class="cw-acts"><button type="button" class="btn sec sm" data-cw="reveal">أكشف حرفًا</button><button type="button" class="btn sec sm" data-cw="check">أتحقق</button><button type="button" class="btn qt sm" data-cw="new">لغز جديد</button><button type="button" class="btn qt sm" data-cw="show">أعرض الحل</button></div>';
    const box = X.root.querySelector('#gmBox');
    box.innerHTML = '<div class="cw" id="cw" style="--cs:' + z.cs + 'px;--cf:' + z.fs + 'px;--cn:' + P.C + '">' +
      '<div class="cw-bar"><span class="cw-dirs" role="group" aria-label="اتجاه الكتابة"><small>اتجاه الكتابة</small>' + [['L', 0, 'أكتب أفقيًّا إلى اليسار'], ['R', 180, 'أكتب أفقيًّا إلى اليمين'], ['D', -90, 'أكتب عموديًّا إلى الأسفل'], ['U', 90, 'أكتب عموديًّا إلى الأعلى']].map(a => '<button type="button" class="cw-dir" data-dir="' + a[0] + '" aria-label="' + a[2] + '" title="' + a[2] + '">' + TRI(a[1]) + '</button>').join('') + '</span>' +
      '<span class="cw-meta"><span>الرقم <b>' + P.seed + '</b></span><span title="حروف كشفتُها + مرات التحقق">المساعدات <b id="cwH">' + X.h + ' + ' + X.ck + '</b></span><span><b id="cwT">' + hms(X.t) + '</b></span></span></div>' +
      (X.resumed ? '<p class="cw-res">أكمل شبكتي من حيث وقفتُ. <button type="button" class="btn qt sm" data-cw="new">لغز جديد</button></p>' : '') +
      '<p class="cw-cur" id="cwCur" aria-live="polite"></p>' +
      '<div class="cw-main"><div class="cw-play"><div class="cw-gw" id="cwGw"><div class="cw-sc" id="cwSc"><div class="cw-cn" aria-hidden="true">' + cols + '</div><div class="cw-body"><div class="cw-rn" aria-hidden="true">' + nums + '</div><div class="cw-g" id="cwG">' + rows + '</div></div></div><div class="cw-tip" id="cwTip" hidden></div>' +
      '<input class="cw-in" id="cwIn" type="text" inputmode="text" lang="ar" dir="rtl" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="أكتب الحرف"></div>' +
      KB + '</div>' +
      '<div class="cw-side"><div class="cw-tabs" role="tablist"><button type="button" role="tab" data-tab="a" aria-selected="true">أفقي</button><button type="button" role="tab" data-tab="d" aria-selected="false">عمودي</button></div>' +
      '<ol class="cw-list" id="cwLa" data-list="a">' + list(P.A, 0) + '</ol><ol class="cw-list" id="cwLd" data-list="d" hidden>' + list(P.V, 1) + '</ol></div></div>' +
      '<details class="cw-opts"><summary>إعدادات الشبكة</summary><div class="cw-ob">' +
      '<label><input type="checkbox" data-o="help"' + (o.help ? ' checked' : '') + '> لون مساعد</label><label><input type="checkbox" data-o="auto"' + (o.auto ? ' checked' : '') + '> تنقّل تلقائي</label><label><input type="checkbox" data-o="kb"' + (o.kb ? ' checked' : '') + '> أحرف عربية</label>' +
      '<label>حجم المربع <select data-o="cs"><option value="0">تلقائي</option>' + [24, 28, 32, 36, 40, 44].map(v => '<option value="' + v + '"' + (o.cs === v ? ' selected' : '') + '>' + v + '</option>').join('') + '</select></label>' +
      '<label>حجم الخط <select data-o="fs"><option value="0">تلقائي</option>' + [13, 15, 17, 19, 22, 25].map(v => '<option value="' + v + '"' + (o.fs === v ? ' selected' : '') + '>' + v + '</option>').join('') + '</select></label>' +
      '<label>مفاتيح الشبكة <select data-o="tip"><option value="b"' + (o.tip === 'b' ? ' selected' : '') + '>بالون نصي</option><option value="l"' + (o.tip === 'l' ? ' selected' : '') + '>سطر فوق الشبكة</option><option value="n"' + (o.tip === 'n' ? ' selected' : '') + '>بلا</option></select></label>' +
      '</div></details></div>';
    X.root.querySelector('#cw').classList.toggle('nohelp', !o.help);
    $$('.cw-c', box).forEach(b => paintCell(+b.dataset.y, +b.dataset.x));
    wire();
  }
  function paintCell(y, x) {
    const b = X.root.querySelector('.cw-c[data-y="' + y + '"][data-x="' + x + '"]'); if (!b) return; const k = y + ',' + x, v = X.ent[k] || '';
    b.firstChild.textContent = v; b.classList.toggle('rv', !!X.rv[k]); b.classList.toggle('no', !!X.bad[k] && !!v);
  }
  function select(y, x, d, quiet) {
    if (!at(y, x)) return;
    if (d == null) d = X.d; if (!wordAt(y, x, d)) d = 1 - d;
    X.y = y; X.x = x; X.d = d; const w = wordAt(y, x, d);
    const ae = document.activeElement; if (ae && ae.classList && ae.classList.contains('cw-c')) { const nb = X.root.querySelector('.cw-c[data-y="' + y + '"][data-x="' + x + '"]'); if (nb && nb !== ae) try { nb.focus({ preventScroll: true }); } catch (e) { } }
    $$('.cw-c', X.root).forEach(b => { const yy = +b.dataset.y, xx = +b.dataset.x; b.classList.toggle('a', yy === y && xx === x); b.classList.toggle('w', !!w && cellsOf(w).some(c => c[0] === yy && c[1] === xx)); b.setAttribute('aria-pressed', yy === y && xx === x); });
    $$('.cw-dir', X.root).forEach(b => b.setAttribute('aria-pressed', b.dataset.dir === X.dir[d]));
    $$('.cw-cl', X.root).forEach(b => b.classList.toggle('on', !!w && +b.dataset.w === w.id));
    if (w) {
      const tab = d ? 'd' : 'a'; tabTo(tab);
      const cl = X.root.querySelector('.cw-cl[data-w="' + w.id + '"]'), L = cl && cl.closest('.cw-list');
      if (cl && L && L.scrollHeight > L.clientHeight) { const lr = L.getBoundingClientRect(), cr = cl.getBoundingClientRect(); if (cr.top < lr.top || cr.bottom > lr.bottom) L.scrollTop += cr.top - lr.top - 8; }
      const txt = (d ? 'عمودي ' + (w.x + 1) : 'أفقي ' + (w.y + 1)) + ' · ' + w.k + ') ';
      const cur = X.root.querySelector('#cwCur'), o = opt(); cur.hidden = o.tip !== 'l'; cur.innerHTML = '<b>' + esc(txt) + '</b>' + esc(w.c) + ' <small>(' + w.w.length + ')</small>';
      X.tw = [w, txt]; tip(w, txt);
    }
  }
  function tip(w, txt) {
    const T = X.root.querySelector('#cwTip'), o = opt(); if (!T) return; if (o.tip !== 'b' || X.done) { T.hidden = true; return; }
    T.innerHTML = '<b>' + esc(txt) + '</b>' + esc(w.c) + ' <small>(' + w.w.length + ')</small>'; T.hidden = false;
    const Gw = X.root.querySelector('#cwGw'), b = X.root.querySelector('.cw-c[data-y="' + X.y + '"][data-x="' + X.x + '"]'); if (!b || !Gw) return;
    const gr = Gw.getBoundingClientRect(), br = b.getBoundingClientRect(), tw = Math.min(280, gr.width - 8);
    T.style.width = tw + 'px'; const left = Math.max(4, Math.min(gr.width - tw - 4, br.left - gr.left + br.width / 2 - tw / 2));
    const above = br.top - gr.top - T.offsetHeight - 8; T.style.left = left + 'px'; T.style.top = (above > 0 ? above : br.bottom - gr.top + 8) + 'px'; T.classList.toggle('down', above <= 0);
  }
  function tabTo(t) { $$('[data-tab]', X.root).forEach(b => b.setAttribute('aria-selected', b.dataset.tab === t)); $$('[data-list]', X.root).forEach(l => { l.hidden = l.dataset.list !== t; }); }
  function move(dir, back) { const s = STEP[dir], k = back ? -1 : 1, y = X.y + s[0] * k, x = X.x + s[1] * k; if (at(y, x)) { select(y, x, X.d, true); return true; } return false; }
  function type(ch) {
    if (X.done || X.y < 0) return; X.last = Date.now(); const k = X.y + ',' + X.x;
    if (ch === '⌫') { if (X.ent[k]) { delete X.ent[k]; delete X.bad[k]; paintCell(X.y, X.x); } else if (move(X.dir[X.d], true)) { const k2 = X.y + ',' + X.x; delete X.ent[k2]; delete X.bad[k2]; paintCell(X.y, X.x); } save(); return; }
    if (ch === '↺') { const o = wordAt(X.y, X.x, 1 - X.d); if (o) select(X.y, X.x, 1 - X.d); return; }
    if (KEYS.indexOf(ch) < 0) return;
    X.ent[k] = ch; delete X.bad[k]; paintCell(X.y, X.x);
    if (opt().auto) move(X.dir[X.d]);
    save(); check(true);
  }
  function solved() { const P = X.P; for (let y = 0; y < P.R; y++) for (let x = 0; x < P.C; x++) if (P.ans[y][x] && !same(X.ent[y + ',' + x] || '', P.ans[y][x])) return false; return true; }
  function check(silent) {
    if (solved()) return finish(true);
    if (silent) return; X.ck++; let n = 0;
    const P = X.P; for (let y = 0; y < P.R; y++) for (let x = 0; x < P.C; x++) { const k = y + ',' + x, v = X.ent[k]; if (P.ans[y][x] && v && !same(v, P.ans[y][x])) { X.bad[k] = 1; n++; } else delete X.bad[k]; paintCell(y, x); }
    hud(); save(); ST.toast(n ? (n === 1 ? 'حرف واحد ليس في مكانه؛ عليه علامة.' : n === 2 ? 'حرفان ليسا في مكانهما؛ عليهما علامة.' : n + (n <= 10 ? ' أحرف' : ' حرفًا') + ' ليست في مكانها؛ عليها علامة.') : 'ما كتبتُه حتى الآن في مكانه.');
  }
  function reveal() { if (X.done || X.y < 0) return; const k = X.y + ',' + X.x; X.ent[k] = X.P.ans[X.y][X.x]; X.rv[k] = 1; delete X.bad[k]; X.h++; paintCell(X.y, X.x); hud(); if (opt().auto) move(X.dir[X.d]); save(); check(true); }
  function hud() { const h = X.root.querySelector('#cwH'); if (h) h.textContent = X.h + ' + ' + X.ck; }
  function finish(ok) {
    if (X.done) return; X.done = true; clearInterval(X.tick);
    const P = X.P; for (let y = 0; y < P.R; y++) for (let x = 0; x < P.C; x++) if (P.ans[y][x]) { const k = y + ',' + x; if (!ok && !same(X.ent[k] || '', P.ans[y][x])) X.rv[k] = 1; X.ent[k] = P.ans[y][x]; delete X.bad[k]; paintCell(y, x); }
    const C = CW(), bk = X.g.id + ':' + X.key, b = C.best[bk]; let best = false;
    if (ok && (!b || X.h + X.ck < b.h || (X.h + X.ck === b.h && X.t < b.t))) { C.best[bk] = { t: X.t, h: X.h + X.ck }; best = true; }
    C.cur = null; ST.save();
    const T = X.root.querySelector('#cwTip'); if (T) T.hidden = true; X.tw = null;
    $$('.cw-c', X.root).forEach(b => { b.classList.remove('a', 'w'); b.removeAttribute('aria-pressed'); }); $$('.cw-cl.on', X.root).forEach(b => b.classList.remove('on'));
    const box = X.root.querySelector('#cw'); box.classList.add('done');
    const helps = X.h + X.ck, hs = helps === 0 ? 'بلا مساعدة' : helps === 1 ? 'بمساعدة واحدة' : helps === 2 ? 'بمساعدتين' : 'بـ' + helps + (helps <= 10 ? ' مساعدات' : ' مساعدة');
    box.insertAdjacentHTML('afterbegin', '<div class="card res gr cw-end" role="status"><p class="eyebrow">«' + esc(X.g.name) + '» · الرقم ' + P.seed + '</p>' +
      (ok ? '<p class="big2">' + hms(X.t) + '</p><p>حللتُ الشبكة ' + hs + '. ' + (best ? 'أفضل حلّ لي على هذه الدروس حتى الآن.' : '') + '</p>' : '<p class="big2" style="font-size:clamp(30px,6vw,44px)">الحل</p><p>كُتب الحل في الشبكة، والحروف التي كشفها الحل عليها نقطة.</p>') +
      '<div class="qacts" style="justify-content:center"><button class="btn pri" data-cw="new">لغز جديد</button><a class="btn qt" href="#/games">لعبة أخرى</a></div></div>');
    try { box.scrollIntoView({ block: 'start' }); } catch (e) { }
  }
  function arm(a, ask, fn) {
    if (a.dataset.arm) { clearTimeout(a._t); delete a.dataset.arm; a.textContent = a.dataset.lbl; return fn(); }
    a.dataset.lbl = a.textContent; a.dataset.arm = '1'; a.textContent = ask; a._t = setTimeout(() => { delete a.dataset.arm; a.textContent = a.dataset.lbl; }, 4000);
  }
  function wire() {
    const root = X.root.querySelector('#cw'), inp = X.root.querySelector('#cwIn'), scr = X.root.querySelector('#cwSc');
    root.addEventListener('pointerdown', () => { X.last = Date.now(); }, { passive: true });
    scr.addEventListener('scroll', () => { if (X.tw) tip(X.tw[0], X.tw[1]); }, { passive: true });
    const focusIn = () => { if (!opt().kb) { try { inp.focus({ preventScroll: true }); } catch (e) { } } };
    root.addEventListener('click', e => {
      const c = e.target.closest('.cw-c'); if (c) { if (X.done) return; const y = +c.dataset.y, x = +c.dataset.x; if (X.picked && y === X.y && x === X.x && wordAt(y, x, 1 - X.d)) select(y, x, 1 - X.d); else select(y, x); X.picked = true; focusIn(); return; }
      const dr = e.target.closest('[data-dir]'); if (dr) { if (X.done) return; const d = dr.dataset.dir === 'D' || dr.dataset.dir === 'U' ? 1 : 0; X.dir[d] = dr.dataset.dir; if (X.y >= 0) select(X.y, X.x, d); focusIn(); return; }
      const cl = e.target.closest('.cw-cl'); if (cl) { if (X.done) return; X.picked = true; const w = X.P.ws.find(o => o.id === +cl.dataset.w); const cs = cellsOf(w), first = cs.find(p => !X.ent[p[0] + ',' + p[1]]) || cs[0]; select(first[0], first[1], w.d); if (opt().kb) { const nb = X.root.querySelector('.cw-c.a'); if (nb) try { nb.focus({ preventScroll: true }); } catch (er) { } } else focusIn(); try { X.root.querySelector('#cwGw').scrollIntoView({ block: 'nearest' }); } catch (er) { } return; }
      const tb = e.target.closest('[data-tab]'); if (tb) return tabTo(tb.dataset.tab);
      const k = e.target.closest('[data-key]'); if (k) return type(k.dataset.key);
      const a = e.target.closest('[data-cw]'); if (a) { const v = a.dataset.cw, fresh = () => { CW().cur = null; ST.save(); start(X.root, X.g, X.sc, ST.D(), X.ls, true); };
        if (v === 'reveal') reveal(); else if (v === 'check') check(false);
        else if (v === 'show') arm(a, 'أؤكد: أعرض الحل', () => finish(false));
        else if (v === 'new') { if (!X.done && Object.keys(X.ent).length) arm(a, 'أؤكد: لغز جديد', fresh); else fresh(); }
        return; }
    });
    root.addEventListener('change', e => { const t = e.target.closest('[data-o]'); if (!t) return; const o = opt(); o[t.dataset.o] = t.type === 'checkbox' ? (t.checked ? 1 : 0) : t.dataset.o === 'tip' ? t.value : +t.value; ST.save();
      if (t.dataset.o === 'kb') { X.root.querySelector('#cwKb').hidden = !o.kb; if (!o.kb) focusIn(); else inp.blur(); return; }
      if (t.dataset.o === 'help') { root.classList.toggle('nohelp', !o.help); return; }
      if (t.dataset.o === 'tip') { if (X.y >= 0) select(X.y, X.x, X.d, true); return; }
      if (t.dataset.o === 'cs' || t.dataset.o === 'fs') { const z = sizes(); root.style.setProperty('--cs', z.cs + 'px'); root.style.setProperty('--cf', z.fs + 'px'); if (X.y >= 0) select(X.y, X.x, X.d, true); } });
    inp.addEventListener('input', () => { const v = inp.value.replace(HAR, '').replace(/\s/g, ''); inp.value = ''; for (const ch of v) type(ch === 'ٱ' ? 'ا' : ch); });
    inp.addEventListener('keydown', e => {
      if (e.key === 'Backspace') { e.preventDefault(); type('⌫'); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); select(X.y, X.x, 0, true); move('L'); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); select(X.y, X.x, 0, true); move('R'); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); select(X.y, X.x, 1, true); move('D'); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); select(X.y, X.x, 1, true); move('U'); }
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); type('↺'); }
    });
    if (X.rsz) return; X.rsz = 1;
    window.addEventListener('resize', () => { const r = document.getElementById('cw'); if (!r || opt().cs) return; const z = sizes(); r.style.setProperty('--cs', z.cs + 'px'); if (!opt().fs) r.style.setProperty('--cf', z.fs + 'px'); if (X.y >= 0) select(X.y, X.x, X.d, true); }, { passive: true });
    document.addEventListener('keydown', e => {
      const r = document.getElementById('cw'), t = e.target; if (!r || X.done || X.y < 0 || e.ctrlKey || e.metaKey || e.altKey) return;
      if (t !== document.body && !(t.closest && t.closest('#cw'))) return;
      if (t.closest && t.closest('input,select,textarea,summary')) return;            // الحقل المخفي يعالج نفسه
      X.last = Date.now(); const k = e.key === 'ٱ' ? 'ا' : e.key;
      if (KEYS.indexOf(k) >= 0) { e.preventDefault(); return type(k); }
      const onCell = t === document.body || t.classList.contains('cw-c');
      if ((k === 'Enter' || k === ' ') && !onCell) return;                         // «إدخال» على زر آخر يضغطه كعادته
      if (!onCell && !(t.closest && t.closest('.cw-cl,.cw-kb,.cw-dirs,.cw-gw'))) return;
      if (k === 'Backspace' || k === 'Delete') { e.preventDefault(); type('⌫'); }
      else if (k === 'ArrowLeft') { e.preventDefault(); select(X.y, X.x, 0, true); move('L'); }
      else if (k === 'ArrowRight') { e.preventDefault(); select(X.y, X.x, 0, true); move('R'); }
      else if (k === 'ArrowDown') { e.preventDefault(); select(X.y, X.x, 1, true); move('D'); }
      else if (k === 'ArrowUp') { e.preventDefault(); select(X.y, X.x, 1, true); move('U'); }
      else if (k === 'Enter' || k === ' ') { e.preventDefault(); type('↺'); }
    });
  }
  ST.cw = {
    words: (D, ls) => words(D, ls),
    start(root, g, sc, ls) { X.ls = ls; start(root, g, sc, ST.D(), ls, false); },
    best: (g, sc) => (CW().best[g.id + ':' + S.g + ':' + sc]) || null,
    hasCur: sc => { const c = CW().cur; return !!(c && c.key === S.g + ':' + sc); },
    hms,
    peek: () => X.P ? { ans: X.P.ans, ws: X.P.ws.map(o => ({ w: o.w, c: o.c, y: o.y, x: o.x, d: o.d })), done: X.done, M: X.P.M, R: X.P.R, C: X.P.C } : null
  };
})();
