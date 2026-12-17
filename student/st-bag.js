/* «دليل الطالب الألمعي» — حقيبة الدرس: الخلاصة، والشجيرة، والتمارين، والحفظ، والأوراق التي تُطبع، والأفكار والمشاريع.
   كل ما فيها من بيانات الدرس نفسها؛ والنص القرآني والحديث يُعرضان كما هما بمصدرهما، ولا يمرّ عليهما أثر قلم.
   في «أحفظ» يُغطّى اللفظ ولا يُغيَّر (المحو التدريجي من طرق الحفظ في دليل المعلم)، والتسجيل الصوتي يبقى في الصفحة ولا يُرسل منها، وللطالب أن ينزّله ليسلّمه لمعلمه.
   الحكم على الجواب بقلم واحد: علامة صح أو علامة خطأ، بلا أخضر ولا أحمر. */
(function () {
  'use strict';
  const ST = window.ST, esc = ST.esc, rt = ST.rt, $ = ST.$, $$ = ST.$$, S = ST.S, B = ST.bag = {};
  const TABS = [['sum', 'الخلاصة'], ['tree', 'الشجيرة'], ['prac', 'أتدرّب'], ['hifz', 'أحفظ'], ['sheets', 'أوراقي'], ['ideas', 'أفكار ومشاريع']];
  const UTHQ = /[\u0671\u06E1\u06DF-\u06ED]/;
  const hash = s => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const LET = ['أ', 'ب', 'ج', 'د', 'هـ', 'و'];
  const ayahHTML = v => '<div class="ayah"><p>' + esc(v.t) + '</p><span class="src">' + esc(v.l) + '</span></div>';
  const hadithHTML = h => '<div class="hadith"><p>' + esc(h.t) + '</p><span class="src">' + esc(h.s) + '</span></div>';
  const hifzSrc = p => { const out = []; (p.v || []).forEach(v => { if (v.m && v.ay) out.push({ k: 'q', l: v.l, ay: v.ay }); }); (p.h || []).forEach((h, i) => { if (/«[^»]{12,}»/.test(h.t)) out.push({ k: 'h', l: (p.h.length > 1 ? 'الحديث ' + (i + 1) : 'الحديث'), t: h.t, s: h.s }); }); return out; };
  const bankOf = l => { const D = ST.D(), seen = {}, out = []; l.parts.forEach(p => { if (p.bk && !seen[p.bk] && D.banks[p.bk]) { seen[p.bk] = 1; D.banks[p.bk].forEach(q => out.push(q)); } }); return out; };

  ST.views.bag = a => {
    const D = ST.D(), l = D.byId[a[0]];
    if (!l) return { title: 'الحقائب', html: '<div class="wrap sec"><h1 class="h2">لم أجد هذا الدرس</h1><p class="lead">ربما تغيّر الصف. ' + '<a href="#/bags">أعود إلى الحقائب</a></p></div>' };
    const pi = Math.min(l.parts.length, Math.max(1, +a[2] || 1)) - 1, p = l.parts[pi], o = { l, p, i: pi };
    let tab = a[1] || 'sum'; const hs = hifzSrc(p); if (!TABS.some(t => t[0] === tab) || (tab === 'hifz' && !hs.length)) tab = 'sum';
    S.last = l.id; ST.save();
    const href = (t, n) => '#/bag/' + l.id + '/' + t + '/' + (n || pi + 1);
    const parts = l.parts.length > 1 ? '<div class="parts chips" role="group" aria-label="أجزاء الدرس">' + l.parts.map((x, i) => '<a class="chip" href="' + href(tab, i + 1) + '" aria-current="' + (i === pi ? 'true' : 'false') + '" aria-pressed="' + (i === pi) + '">الجزء ' + (i + 1) + '</a>').join('') + '</div>' : '';
    return {
      title: l.t,
      html: '<div class="wrap bagh">' + ST.back('#/bags', 'الحقائب') + '<p class="eyebrow">' + esc(ST.subName(l.s)) + ' · ' + esc(l.dom) + ' · الأسبوع ' + esc(D.weeks[l.wk - 1] || l.wk) + '</p><h1 class="h2">' + esc(l.t) + '</h1><div class="meta">' + (p.pg ? '<span>كتاب الطالب ' + esc(p.pg) + '</span>' : '') + (p.hz ? '<span>' + esc(p.hz.l) + '</span>' : '') + '</div>' + parts + '</div>' +
        '<div class="tabs"><div class="wrap" role="tablist" aria-label="محتويات الحقيبة">' + TABS.filter(t => t[0] !== 'hifz' || hs.length).map(t => '<a class="tab" role="tab" href="' + href(t[0]) + '" aria-selected="' + (t[0] === tab) + '"' + (t[0] === tab ? ' aria-current="page"' : '') + '>' + t[1] + '</a>').join('') + '</div></div><div class="wrap pane" id="pane" role="tabpanel"></div>',
      init(root) {
        const pane = $('#pane', root);
        if (tab === 'tree') ST.tree.mount(pane, o, a[3]); else if (tab === 'sum') ST.sum.mount(pane, o); else B[tab](pane, o, a[3]);
        const cur = $('.tab[aria-selected="true"]', root); if (cur && cur.scrollIntoView) cur.scrollIntoView({ block: 'nearest', inline: 'center' });
      }
    };
  };

  /* ---------- الخلاصة نصًّا (والورقة المرسومة في st-sum.js) ---------- */
  B.sumText = (pane, o) => {
    const p = o.p, l = o.l, uic = (S.ic || {})[p.id] || {};
    pane.innerHTML = (p.big ? '<p class="eyebrow">الفكرة الكبرى</p><p class="big">' + rt(p.big) + '</p>' : '') +
      '<div class="blk"><div class="sech" style="margin-bottom:6px"><h3 style="display:flex;gap:10px;align-items:center;font-size:19px">' + ST.ic('classify') + 'محاور الدرس</h3><button class="btn qt sm" id="axAll" aria-pressed="false">أفتح الكل</button></div><div>' +
      p.ax.map((a, k) => '<div class="ax"><button aria-expanded="false" aria-controls="axb' + k + '">' + ST.ic(uic[k] || a.ic) + '<b>' + esc(a.n) + '</b><small>' + (a.key ? 'المفتاح: ' + esc(a.key) : 'محور ' + (k + 1)) + '</small><svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button><div class="axb" id="axb' + k + '" hidden>' + ST.tree.pointsHTML(a) + '</div></div>').join('') + '</div></div>' +
      ((p.v && p.v.length) || (p.h && p.h.length) ? '<div class="blk"><h3>' + ST.ic('mushaf-stand') + 'الدليل</h3>' + (p.v || []).map(ayahHTML).join('') + (p.h || []).map(hadithHTML).join('') + '</div>' : '') +
      (p.val ? '<div class="blk"><h3>' + ST.ic('gem') + 'القيمة: ' + esc(p.val.n) + '</h3><ul class="val">' + p.val.b.map(b => '<li><span class="tick"></span><span>' + esc(b) + '</span></li>').join('') + '</ul></div>' : '') +
      '<div class="blk" style="display:flex;flex-wrap:wrap;gap:10px"><a class="btn pri" href="#/bag/' + l.id + '/tree/' + (o.i + 1) + '">' + ST.ic('idea-tree') + 'أفتح الشجيرة</a><a class="btn sec" href="#/bag/' + l.id + '/prac/' + (o.i + 1) + '">أتدرّب</a></div>';
    pane.onclick = e => {
      const b = e.target.closest('.ax>button'); if (b) { const on = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', on); $('#' + b.getAttribute('aria-controls'), pane).hidden = !on; return; }
      const all = e.target.closest('#axAll'); if (all) { const on = all.getAttribute('aria-pressed') !== 'true'; all.setAttribute('aria-pressed', on); all.textContent = on ? 'أطوي الكل' : 'أفتح الكل'; $$('.ax>button', pane).forEach(x => { x.setAttribute('aria-expanded', on); $('#' + x.getAttribute('aria-controls'), pane).hidden = !on; }); }
    };
  };

  /* ---------- محرّك الاختبار السريع ---------- */
  B.quiz = function (root, pool, opt) {
    opt = opt || {}; const N = Math.min(opt.n || 8, pool.length); let qs, st;
    const Q = ST.sub('quiz'), rec = () => Q[opt.key] || {};
    function pick() { const miss = new Set(rec().miss || []); const a = shuffle(pool); a.sort((x, y) => (miss.has(hash(y.q)) ? 1 : 0) - (miss.has(hash(x.q)) ? 1 : 0)); if (opt.mix) return opt.mix(a, N); return shuffle(a.slice(0, N)); }
    function intro() {
      const r = rec();
      root.innerHTML = '<div class="card"><div class="pred"><p><b>' + ST.cnt(N, 'سؤال واحد', 'سؤالان', 'أسئلة', 'سؤالًا') + '</b>' + (opt.sub ? ' · ' + esc(opt.sub) : '') + (r.of ? ' · أفضل نتيجة لي ' + r.best + ' من ' + r.of : '') + '</p><p id="prl">أتوقّع قبل أن أبدأ: كم سؤالًا سأصيب؟</p><div class="steps" role="group" aria-labelledby="prl">' + Array.from({ length: N + 1 }, (x, i) => '<button data-p="' + i + '" aria-pressed="false">' + i + '</button>').join('') + '</div><button class="btn pri" data-start>أبدأ</button></div></div>';
      st = { i: 0, ok: 0, pred: null, miss: [] };
    }
    function head() { return '<div class="quizh"><span>السؤال ' + (st.i + 1) + ' من ' + N + '</span><div class="prog" aria-hidden="true"><i style="width:' + Math.round(st.i / N * 100) + '%"></i></div></div>' + (qs[st.i]._from ? '<p class="eyebrow" style="margin-bottom:4px">من درس: ' + esc(qs[st.i]._from) + '</p>' : ''); }
    function fb(ok, why, extra) { st.ok += ok ? 1 : 0; if (!ok) st.miss.push(hash(qs[st.i].q)); $('#qfb', root).innerHTML = '<div class="fb" role="status"><b><span class="' + (ok ? 'tick' : 'cross') + '"></span>' + (ok ? 'صحيح' : 'ليس بعد') + '</b>' + (why ? '<p>' + rt(why) + '</p>' : '') + (extra || '') + '</div>'; const nx = $('#qnx', root); nx.hidden = false; nx.textContent = st.i + 1 >= N ? 'أرى نتيجتي' : 'التالي'; nx.focus({ preventScroll: true }); const c = $('#qchk', root); if (c) c.hidden = true; }
    const optBtn = (t, i, qr, n) => '<button class="o' + (qr ? ' qr' : '') + '" data-o="' + i + '"><span class="n">' + n + '</span><span>' + (qr ? esc(t) : rt(t)) + '</span></button>';
    function show() {
      const q = qs[st.i]; let body = '';
      if (q.t === 'mcq' || q.t === 'fill') { st.ord = shuffle(q.opts.map((t, i) => i)); body = '<div class="opts" role="group" aria-label="الاختيارات">' + st.ord.map((i, n) => optBtn(q.opts[i], i, q.qr || UTHQ.test(q.opts[i]), LET[n])).join('') + '</div>'; }
      else if (q.t === 'tf') body = '<div class="opts" role="group" aria-label="الاختيارات">' + optBtn('صحيح', 1, 0, 'ص') + optBtn('خطأ', 0, 0, 'خ') + '</div>';
      else if (q.t === 'order') { st.ord = shuffle(q.items.map((t, i) => i)); st.seq = []; body = '<p class="eyebrow">أضغط العناصر بترتيبها الصحيح؛ يظهر الرقم ولا يتحرك النص.</p><div class="opts" role="group" aria-label="العناصر">' + st.ord.map(i => optBtn(q.items[i], i, UTHQ.test(q.items[i]), '')).join('') + '</div>'; }
      else if (q.t === 'match') { st.ord = shuffle(q.pairs.map((t, i) => i)); st.map = {}; st.act = null; body = '<p class="eyebrow">أضغط كلمة من العمود الأول ثم معناها من الثاني.</p><div class="match"><div class="opts" role="group" aria-label="الكلمات">' + q.pairs.map((pr, i) => '<button class="o' + (UTHQ.test(pr[0]) ? ' qr' : '') + '" data-l="' + i + '" aria-pressed="false"><span class="n"></span><span>' + esc(pr[0]) + '</span></button>').join('') + '</div><div class="opts" role="group" aria-label="المعاني">' + st.ord.map(i => '<button class="o" data-r="' + i + '"><span class="n"></span><span>' + rt(q.pairs[i][1]) + '</span></button>').join('') + '</div></div>'; }
      root.innerHTML = '<div class="card">' + head() + '<p class="qq" id="qq" tabindex="-1">' + rt(q.q) + '</p>' + body + '<div id="qfb"></div><div class="qacts"><button class="btn qt sm" data-quit>أنهي الاختبار</button><span style="display:flex;gap:8px">' + (q.t === 'order' || q.t === 'match' ? '<button class="btn sec" id="qchk" disabled>أتحقق</button>' : '') + '<button class="btn pri" id="qnx" hidden>التالي</button></span></div></div>';
      if (st.i) $('#qq', root).focus({ preventScroll: true });
    }
    function lock() { $$('.o', root).forEach(b => { b.disabled = true; }); }
    function mark(b, ok) { b.classList.add(ok ? 'ok' : 'no'); b.insertAdjacentHTML('beforeend', '<span class="mk ' + (ok ? 'tick' : 'cross') + '"></span>'); }
    function done() {
      const r = rec(), best = Math.max(r.best && r.of === N ? r.best : 0, st.ok); Q[opt.key] = { best, of: N, last: Date.now(), miss: st.miss }; ST.save();
      let cal = '';
      if (st.pred != null) { const d = st.pred - st.ok; cal = '<p>توقّعتُ ' + st.pred + ' وأصبتُ ' + st.ok + '. ' + (Math.abs(d) <= 1 ? 'تقديري لنفسي قريب من الواقع.' : d > 1 ? 'ظننتُ أني أعرف أكثر؛ ما أظنه محفوظًا يحتاج اختبارًا لا إعادة قراءة.' : 'أعرف أكثر مما ظننت؛ أثق بما أتقنته وأركّز على ما فاتني.') + '</p>'; }
      root.innerHTML = '<div class="card res" role="status"><p class="eyebrow">نتيجتي</p><p class="big2">' + st.ok + ' <span style="font-size:.45em;color:var(--ink2)">من ' + N + '</span></p>' + cal + (st.miss.length ? '<p>ما فاتني يعود إليّ أولًا في المرة القادمة.</p>' : '<p>أصبتُ الأسئلة كلها. أعود إليها بعد أيام لأثبّتها.</p>') + '<div class="qacts" style="justify-content:center"><button class="btn pri" data-again>أعيد بأسئلة أخرى</button>' + (opt.back ? '<a class="btn sec" href="' + opt.back[0] + '">' + opt.back[1] + '</a>' : '') + '</div></div>';
      if (opt.onDone) opt.onDone(st.ok, N);
    }
    root.addEventListener('click', e => {
      const t = e.target, q = qs && qs[st.i];
      const pb = t.closest('[data-p]'); if (pb) { st.pred = +pb.dataset.p; $$('[data-p]', root).forEach(x => x.setAttribute('aria-pressed', x === pb)); return; }
      if (t.closest('[data-start]') || t.closest('[data-again]')) { const pr = t.closest('[data-start]') ? st.pred : null; qs = pick(); st = { i: 0, ok: 0, pred: pr, miss: [] }; if (t.closest('[data-again]')) return intro(); return show(); }
      if (t.closest('[data-quit]')) return intro();
      if (t.closest('#qnx')) { st.i++; return st.i >= N ? done() : show(); }
      if (!q) return;
      const ob = t.closest('[data-o]');
      if (ob && !ob.disabled && (q.t === 'mcq' || q.t === 'fill' || q.t === 'tf')) {
        const v = +ob.dataset.o, right = q.t === 'tf' ? (q.a ? 1 : 0) : q.a, ok = v === right; lock(); mark(ob, ok); if (!ok) { const rb = $('[data-o="' + right + '"]', root); if (rb) mark(rb, true); }
        return fb(ok, q.why);
      }
      if (ob && !ob.disabled && q.t === 'order') {
        const v = +ob.dataset.o, at = st.seq.indexOf(v); if (at >= 0) st.seq.length = at; else st.seq.push(v);
        $$('[data-o]', root).forEach(b => { const k = st.seq.indexOf(+b.dataset.o); $('.n', b).textContent = k >= 0 ? k + 1 : ''; b.setAttribute('aria-pressed', k >= 0); });
        $('#qchk', root).disabled = st.seq.length !== q.items.length; return;
      }
      if (t.closest('#qchk') && q.t === 'order') { const ok = st.seq.every((v, i) => v === i); lock(); $$('[data-o]', root).forEach(b => mark(b, st.seq.indexOf(+b.dataset.o) === +b.dataset.o)); return fb(ok, ok ? '' : 'الترتيب الصحيح:', ok ? '' : '<ol style="list-style:decimal;padding-inline-start:26px;margin-top:6px">' + q.items.map(x => '<li>' + (UTHQ.test(x) ? '<span class="q">' + esc(x) + '</span>' : rt(x)) + '</li>').join('') + '</ol>'); }
      const lb = t.closest('[data-l]'), rb = t.closest('[data-r]');
      if (q.t === 'match' && lb && !lb.disabled) { const i = +lb.dataset.l; if (st.map[i] != null) { delete st.map[i]; } st.act = i; return paintMatch(q); }
      if (q.t === 'match' && rb && !rb.disabled && st.act != null) { const r = +rb.dataset.r; Object.keys(st.map).forEach(k => { if (st.map[k] === r) delete st.map[k]; }); st.map[st.act] = r; st.act = null; return paintMatch(q); }
      if (t.closest('#qchk') && q.t === 'match') { let ok = true; lock(); q.pairs.forEach((pr, i) => { const good = st.map[i] === i; if (!good) ok = false; mark($('[data-l="' + i + '"]', root), good); }); return fb(ok, q.why, ok ? '' : '<ul style="margin-top:6px">' + q.pairs.map(pr => '<li><b>' + esc(pr[0]) + '</b>: ' + rt(pr[1]) + '</li>').join('') + '</ul>'); }
    });
    function paintMatch(q) {
      const num = {}; Object.keys(st.map).sort((a, b) => a - b).forEach((k, n) => { num[k] = n + 1; });
      $$('[data-l]', root).forEach(b => { const i = +b.dataset.l; $('.n', b).textContent = num[i] || ''; b.setAttribute('aria-pressed', st.act === i); });
      $$('[data-r]', root).forEach(b => { const r = +b.dataset.r, k = Object.keys(st.map).find(x => st.map[x] === r); $('.n', b).textContent = k != null ? num[k] : ''; });
      $('#qchk', root).disabled = Object.keys(st.map).length !== q.pairs.length;
    }
    intro();
  };

  /* ---------- أتدرّب ---------- */
  B.prac = (pane, o) => {
    const p = o.p, l = o.l, bank = bankOf(l), OQ = ST.sub('oq');
    const oqHTML = (arr, pre) => arr.map((q, i) => { const k = p.id + ':' + pre + i, r = OQ[k]; return '<div class="oq" data-k="' + k + '"><p>' + (q.l ? '<span class="lv">' + esc(q.l) + '</span>' : '') + rt(q.q) + '</p><div class="row"><button class="btn sec sm" data-show aria-expanded="false">أكشف الإجابة</button></div><div class="ans" hidden><p>' + rt(q.a) + '</p><div class="row" role="group" aria-label="كيف كان جوابي؟"><span style="font-size:14px;color:var(--ink2)">جوابي:</span>' + [[2, 'أصبت'], [1, 'قاربت'], [0, 'أراجعه']].map(x => '<button class="chip" data-rate="' + x[0] + '" aria-pressed="' + (r === x[0]) + '">' + x[1] + '</button>').join('') + '</div></div></div>'; }).join('');
    pane.innerHTML = (bank.length ? '<div class="blk" style="margin-top:0"><h3>' + ST.ic('target') + 'اختبار سريع</h3><div id="qz"></div></div>' : '') +
      (p.qs.length ? '<div class="blk"' + (bank.length ? '' : ' style="margin-top:0"') + '><h3>' + ST.ic('stairs') + 'أسئلة تتدرّج في التفكير</h3><p style="color:var(--ink2);margin-bottom:6px">أجيب في نفسي أو على ورقة، ثم أكشف وأقارن.</p>' + oqHTML(p.qs, 'q') + '</div>' : '') +
      (p.ex.length ? '<div class="blk"><h3>' + ST.ic('done') + 'بطاقة الخروج</h3>' + oqHTML(p.ex, 'x') + '</div>' : '') +
      (p.th.length ? '<div class="blk"><h3>' + ST.ic('idea') + 'أفكّر ثم أكشف</h3>' + p.th.map((t, i) => '<div class="oq"><p><span class="lv">' + (t.k === 'd' ? 'معضلة' : 'تحدٍّ') + '</span><b>' + rt(t.ti) + '</b></p><p style="margin-top:6px">' + rt(t.tx) + '</p>' + (t.o ? '<div class="row chips" role="group" aria-label="رأيي">' + t.o.map(x => '<button class="chip" data-vote aria-pressed="false">' + esc(x) + '</button>').join('') + '</div>' : '') + '<div class="row"><button class="btn sec sm" data-show aria-expanded="false">' + (t.o ? 'أختار ثم أكشف' : 'أكشف') + '</button></div><div class="ans" hidden><p>' + rt(t.r) + '</p></div></div>').join('') + '</div>' : '');
    if (bank.length) B.quiz($('#qz', pane), bank, { key: l.id, n: 8, sub: 'من بنك أسئلة الدرس' });
    pane.addEventListener('click', e => {
      const sh = e.target.closest('[data-show]'); if (sh) { const a = $('.ans', sh.closest('.oq')); a.hidden = false; sh.setAttribute('aria-expanded', 'true'); sh.hidden = true; return; }
      const v = e.target.closest('[data-vote]'); if (v) { $$('[data-vote]', v.parentNode).forEach(x => x.setAttribute('aria-pressed', x === v)); return; }
      const r = e.target.closest('[data-rate]'); if (r) { const k = r.closest('.oq').dataset.k; OQ[k] = +r.dataset.rate; ST.save(); $$('[data-rate]', r.parentNode).forEach(x => x.setAttribute('aria-pressed', x === r)); }
    });
  };

  /* ---------- مراجعة مخلوطة: أسئلة من دروس متفرقة (التداخل) ---------- */
  ST.views.review = () => ({
    title: 'مراجعة مخلوطة',
    html: '<section class="sec"><div class="wrap" style="max-width:780px">' + ST.back('#/', 'الرئيسية') + '<h1 class="h2" style="margin:6px 0 4px">مراجعة <span class="ul">مخلوطة</span></h1><p class="lead" style="margin-bottom:18px">أسئلة من دروس متفرقة في جلسة واحدة. الخلط أصعب قليلًا من مراجعة درس واحد، وأثبت للحفظ.</p><div id="qz"></div></div></section>',
    init(root) {
      const D = ST.D(), pool = [], seen = {};
      D.lessons.forEach(l => l.parts.forEach(p => { if (p.bk && !seen[p.bk] && D.banks[p.bk]) { seen[p.bk] = 1; D.banks[p.bk].forEach(q => pool.push(Object.assign({ _from: l.t }, q))); } }));
      if (!pool.length) { $('#qz', root).innerHTML = '<p class="empty">لا أسئلة موضوعية لهذا الصف بعد.</p>'; return; }
      B.quiz($('#qz', root), pool, { key: 'mix' + S.g, n: 10, sub: 'من دروس الصف كلها', back: ['#/', 'الرئيسية'], mix: (a, n) => { const by = {}, out = []; a.forEach(q => (by[q._from] = by[q._from] || []).push(q)); const ks = shuffle(Object.keys(by)); let i = 0; while (out.length < n && ks.some(k => by[k].length)) { const k = ks[i++ % ks.length]; if (by[k].length) out.push(by[k].shift()); } return out; } });
    }
  });

  /* ---------- أحفظ: سلّم الحفظ، والمحو التدريجي، والتسميع، وتقدير النفس ---------- */
  const LVL = [['أقرأ', 0], ['أمحو قليلًا', .25], ['أمحو أكثر', .5], ['أمحو أغلبه', .75], ['أسمّع', 1]];
  const RATE = [['الحفظ', ['أتلو المقطع كاملًا بلا توقف ولا تلقين', 'أخطئ خطأ أو خطأين وأصحّحهما بنفسي', 'أحتاج تلقينًا في مواضع', 'أحتاج تلقينًا متكررًا']],
  ['أحكام التجويد المقررة', ['أطبّق أحكام صفي كلها بمقاديرها', 'أطبّق أغلبها وأستدرك ما فاتني', 'أطبّقها بعد التذكير', 'لا أطبّقها بعد']],
  ['المخارج والحركات', ['كل حرف من مخرجه والحركات سليمة', 'لحن خفي يسير في حرف متقارب', 'لحن جليّ أصحّحه بعد التنبيه', 'لحن جليّ يغيّر المعنى']],
  ['الوقف والابتداء والطلاقة', ['تلاوة متصلة، أقف حيث يتم المعنى', 'تردد قليل ووقف مقبول', 'تقطّع وإعادة', 'وقف يقطع المعنى أو تعثّر ظاهر']]];
  const RLV = ['4 · متقن', '3 · متمكّن', '2 · نامٍ', '1 · في البداية'];
  const WAQF = /^[\u06D6-\u06ED\u0615-\u061A]+$/;
  B.hifz = (pane, o) => {
    const p = o.p, src = hifzSrc(p), H = ST.sub('hz'); let si = 0, lvl = 0, peeks = 0, recd = null, url = null, stream = null;
    function words(text, base) {        // كلمات قابلة للتغطية؛ علامة الوقف المنفردة تتبع ما قبلها
      const tk = text.split(/\s+/).filter(Boolean), out = []; tk.forEach(t => { if (WAQF.test(t) && out.length) out[out.length - 1] += ' ' + t; else out.push(t); });
      return out.map((w, i) => ({ w, id: base + i, first: i === 0 }));
    }
    function build() {
      const s = src[si]; let all = [], html = '';
      if (s.k === 'q') { s.ay.forEach((a, n) => { const ws = words(a[1], n * 1000); all = all.concat(ws); html += ws.map(x => '<span class="w" data-w="' + x.id + '">' + esc(x.w) + '</span>').join(' ') + (a[0] ? ' <span aria-hidden="true">' + esc(a[0]) + '</span><span class="sr">آية ' + esc(a[0]) + '</span> ' : ' '); }); }
      else { s.t.split(/(«[^»]*»)/).forEach((seg, n) => { if (/^«/.test(seg)) { const ws = words(seg.slice(1, -1), n * 1000); all = all.concat(ws); html += '«' + ws.map(x => '<span class="w" data-w="' + x.id + '">' + esc(x.w) + '</span>').join(' ') + '»'; } else html += esc(seg); }); }
      /* ترتيب المحو ثابت لكل مقطع، وكل درجة تزيد على التي قبلها */
      let seed = 0; for (const c of p.id + si) seed = (seed * 31 + c.charCodeAt(0)) | 0; const rnd = () => { seed = (seed * 1664525 + 1013904223) | 0; return (seed >>> 0) / 4294967296; };
      const ord = all.map(x => x.id); for (let i = ord.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1));[ord[i], ord[j]] = [ord[j], ord[i]]; }
      return { html, all, ord };
    }
    let cur = null;
    function mask() {
      const f = LVL[lvl][1], hide = new Set(); if (f >= 1) cur.all.forEach(x => { if (!x.first) hide.add(x.id); }); else cur.ord.slice(0, Math.ceil(cur.ord.length * f)).forEach(id => hide.add(id));
      $$('.hz .w', pane).forEach(w => { const m = hide.has(+w.dataset.w); w.classList.toggle('m', m); if (m) { w.tabIndex = 0; w.setAttribute('role', 'button'); w.setAttribute('aria-label', 'كلمة مغطّاة، أضغط لأكشفها'); } else { w.removeAttribute('tabindex'); w.removeAttribute('role'); w.removeAttribute('aria-label'); } });
      peeks = 0; $('#hzPeek', pane).textContent = lvl ? 'أتلو من ذاكرتي، وأضغط الكلمة التي تعثّرتُ فيها لأكشفها.' : 'أقرأ مرتين متابعًا القارئ، ثم أبدأ المحو.';
      $$('[data-lv]', pane).forEach(b => b.setAttribute('aria-pressed', +b.dataset.lv === lvl));
      $('#hzRate', pane).hidden = lvl < 4;
    }
    function render() {
      const s = src[si]; cur = build(); const saved = (H[p.id + ':' + si] || {}).r || [];
      pane.innerHTML = (src.length > 1 ? '<div class="chips" role="group" aria-label="ما أحفظه" style="margin-bottom:12px">' + src.map((x, i) => '<button class="chip" data-src="' + i + '" aria-pressed="' + (i === si) + '">' + esc(x.k === 'q' ? x.l : x.l) + '</button>').join('') + '</div>' : '') +
        '<div class="hzbar chips" role="group" aria-label="درجة المحو">' + LVL.map((x, i) => '<button class="chip" data-lv="' + i + '" aria-pressed="' + (i === lvl) + '">' + x[0] + '</button>').join('') + '</div>' +
        '<div class="hz' + (s.k === 'h' ? ' hd' : '') + '"><p' + (s.k === 'q' ? ' lang="ar"' : '') + '>' + cur.html + '</p><span class="src">' + esc(s.k === 'q' ? s.l : s.s) + '</span></div><p id="hzPeek" role="status" style="color:var(--ink2);font-size:15px;margin-top:8px"></p>' +
        '<div id="hzRate" hidden><div class="blk"><h3>' + ST.ic('checklist') + 'أقدّر تسميعي</h3><p style="color:var(--ink2)">تقدير أشخّص به نفسي؛ ودرجة الاختبار يحددها معلمي.</p><div class="rate">' + RATE.slice(0, s.k === 'q' ? 4 : 1).map((c, ci) => '<fieldset><legend>' + c[0] + '</legend><div class="lv4">' + c[1].map((d, di) => '<label><input type="radio" name="r' + ci + '" value="' + (4 - di) + '"' + (saved[ci] === 4 - di ? ' checked' : '') + '><b>' + RLV[di] + '</b>' + (s.k === 'h' && ci === 0 ? d.replace('المقطع', 'الحديث') : d) + '</label>').join('') + '</div></fieldset>').join('') + '</div><p id="hzAdv" role="status" style="margin-top:10px"></p></div>' +
        (navigator.mediaDevices && window.MediaRecorder ? '<div class="blk"><h3>' + ST.ic('microphone') + 'أسمع تلاوتي</h3><p style="color:var(--ink2)">أسجّل تسميعي وأستمع إليه لأقدّره، وأقارنه بتلاوة القارئ آية آية. التسجيل يبقى في هذه الصفحة ولا يُرسل منها؛ وإن طلبه معلمي أنزّله وأسلّمه له في المنصة التي يحددها.</p><div class="rec" id="hzRec"><button class="btn sec sm" data-rec>أسجّل</button></div></div>' : '') + '</div>' +
        '<div class="blk"><h3>' + ST.ic('stairs') + (s.k === 'q' ? 'سلّم الحفظ' : 'خطوات حفظ الحديث') + '</h3><ol class="ladder">' + (s.k === 'q' ? ['أقرأ المقطع مرتين متابعًا القارئ.', 'أغلق المصحف وأتلو ما أستطيع.', 'أفتح وأصحّح.', 'أسترجع ما تعثّرتُ فيه وحده، ثم أعيد المقطع كله.'] : ['أقرأ الحديث من كتابي مضبوطًا بالشكل.', 'أخمّن معنى الكلمة الغريبة من سياقها، ثم أتحقق من كتابي.', 'أغطّي لفظ الحديث وأقوله من ذاكرتي، ثم أصحّح.', 'أذكر راويه وما يرشد إليه.']).map(t => '<li><span>' + t + '</span></li>').join('') + '</ol></div>' +
        (s.k === 'q' ? '<div class="blk"><h3>' + ST.ic('idea') + 'أتدبّر</h3><p style="color:var(--ink2)">المعنى من كتابي ومن التفسير المعتمد، وسؤال التدبر يبني عليه. ما أكتبه يبقى في جهازي.</p>' + [['ماذا تقول الآيات؟', 'المعنى الإجمالي في جملتين من كتابي'], ['لماذا قيلت هكذا؟', 'كلمة استوقفتني، أو صلة البداية بالخاتمة'], ['ماذا تطلب مني؟', 'عمل واحد أبدأ به هذا الأسبوع']].map((x, i) => '<div style="margin-top:12px"><label class="lb" for="td' + i + '">' + x[0] + '</label><textarea class="field" id="td' + i + '" data-note="td:' + p.id + ':' + i + '" placeholder="' + x[1] + '">' + esc((S.notes || {})['td:' + p.id + ':' + i] || '') + '</textarea></div>').join('') + '</div>' : '');
      mask();
    }
    function advice() {
      const v = $$('#hzRate fieldset', pane).map((f, i) => { const c = $('input:checked', f); return c ? +c.value : 0; }); H[p.id + ':' + si] = { r: v, ts: Date.now() }; ST.save();
      if (v.some(x => !x)) return; const min = Math.min.apply(null, v), weak = RATE[v.indexOf(min)][0];
      $('#hzAdv', pane).innerHTML = min >= 3 ? '<b>مستعد للانتقال إلى مقطع جديد.</b> أراجع هذا المقطع بعد يومين ثم بعد أسبوع.' : '<b>أثبّت هذا المقطع قبل الجديد.</b> أبدأ بـ«' + weak + '»: أستمع إلى القارئ في الموضع الذي تعثّرتُ فيه، ثم أعيد التسميع.';
    }
    function stopRec() { try { if (recd && recd.state !== 'inactive') recd.stop(); } catch (e) { } if (stream) stream.getTracks().forEach(t => t.stop()); stream = null; }
    pane.addEventListener('click', async e => {
      const t = e.target;
      const sb = t.closest('[data-src]'); if (sb) { si = +sb.dataset.src; lvl = 0; return render(); }
      const lb = t.closest('[data-lv]'); if (lb) { lvl = +lb.dataset.lv; return mask(); }
      const w = t.closest('.w.m'); if (w) { w.classList.remove('m'); w.removeAttribute('tabindex'); w.removeAttribute('role'); w.removeAttribute('aria-label'); peeks++; $('#hzPeek', pane).textContent = 'كشفتُ ' + ST.cnt(peeks, 'كلمة واحدة', 'كلمتين', 'كلمات', 'كلمة') + '. أعيد الآية التي تعثّرتُ فيها وحدها.'; return; }
      if (t.closest('[data-rec]')) {
        const box = $('#hzRec', pane);
        try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (err) { box.innerHTML = '<span>لم أحصل على إذن الميكروفون. أسمّع لأحد والديّ بدلًا من التسجيل.</span>'; return; }
        const ch = []; recd = new MediaRecorder(stream); recd.ondataavailable = ev => ch.push(ev.data);
        recd.onstop = () => { if (url) URL.revokeObjectURL(url); const mt = recd.mimeType || ''; url = URL.createObjectURL(new Blob(ch, { type: mt })); if (stream) stream.getTracks().forEach(x => x.stop()); stream = null; const ext = /mp4|aac|m4a/.test(mt) ? 'm4a' : /ogg/.test(mt) ? 'ogg' : 'webm', d = new Date(), day = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
          box.innerHTML = '<audio controls src="' + url + '"></audio><button class="btn sec sm" data-rec>أسجّل من جديد</button><a class="btn sec sm" href="' + url + '" download="تسميعي-' + day + '.' + ext + '">أنزّل تسجيلي</a><button class="btn qt sm" data-del>أحذف التسجيل</button>'; };
        recd.start(); box.innerHTML = '<span class="dot" aria-hidden="true"></span><span>أسجّل الآن…</span><button class="btn pri sm" data-stop>أوقف</button>'; return;
      }
      if (t.closest('[data-stop]')) return stopRec();
      if (t.closest('[data-del]')) { if (url) URL.revokeObjectURL(url); url = null; $('#hzRec', pane).innerHTML = '<button class="btn sec sm" data-rec>أسجّل</button>'; }
    });
    pane.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('m')) { e.preventDefault(); e.target.click(); } });
    pane.addEventListener('change', e => { if (e.target.closest('#hzRate')) advice(); });
    pane.addEventListener('input', e => { const n = e.target.closest('[data-note]'); if (n) { ST.sub('notes')[n.dataset.note] = n.value; ST.save(); } });
    ST._leave = () => { stopRec(); if (url) URL.revokeObjectURL(url); };
    render();
  };

  /* ---------- أوراقي: تُطبع أو تُحفظ PDF من نافذة الطباعة، بلا شعار ولا اسم ---------- */
  const lines = n => '<div class="lines">' + '<i></i>'.repeat(n) + '</div>';
  const pmeta = (o, name) => '<div class="pmeta"><span>' + esc(ST.subName(o.l.s)) + ' · الصف ' + ST.GR[S.g] + ' · ' + esc(o.l.dom) + (o.p.pg ? ' · ' + esc(o.p.pg) : '') + '</span><span>' + name + '</span></div>';
  const ptitle = o => esc(o.l.t) + esc(ST.partLabel(o.l, o.i));
  const PR = {
    work(o) {
      const p = o.p, bank = shuffle(bankOf(o.l).filter(q => q.t === 'mcq' && !q.qr)).slice(0, 5).map(q => { const ord = shuffle(q.opts.map((t, i) => i)); return { q: q.q, opts: ord.map(i => q.opts[i]), a: ord.indexOf(q.a) }; });
      const open = p.qs.concat(p.ex);
      return '<section class="pg">' + pmeta(o, 'ورقة تمارين') + '<h1>' + ptitle(o) + '</h1>' + (bank.length ? '<h2>أولًا: أختار الإجابة الصحيحة</h2><ol class="n">' + bank.map(q => '<li>' + rt(q.q) + '<br>' + q.opts.map((t, i) => '<span style="display:inline-block;margin-inline-end:16pt">(' + LET[i] + ') ' + rt(t) + '</span>').join('') + '</li>').join('') + '</ol>' : '') +
        (open.length ? '<h2>' + (bank.length ? 'ثانيًا: ' : '') + 'أجيب بعبارتي</h2><ol class="n">' + open.map(q => '<li>' + rt(q.q) + lines(2) + '</li>').join('') + '</ol>' : '') + '</section>' +
        '<section class="pg">' + pmeta(o, 'الإجابات: أصحّح بها بعد أن أنتهي') + '<h1>' + ptitle(o) + '</h1>' + (bank.length ? '<h2>أولًا</h2><ol class="n">' + bank.map(q => '<li>(' + LET[q.a] + ') ' + rt(q.opts[q.a]) + '</li>').join('') + '</ol>' : '') + (open.length ? '<h2>' + (bank.length ? 'ثانيًا' : 'الإجابات') + '</h2><ol class="n">' + open.map(q => '<li>' + rt(q.a) + '</li>').join('') + '</ol>' : '') + '</section>';
    },
    cornell(o) {
      return '<section class="pg">' + pmeta(o, 'ورقة ملاحظاتي') + '<h1>' + ptitle(o) + '</h1><div class="cornell" style="margin-top:8pt"><div><p class="cap">مفاتيح وأسئلة</p>' + o.p.ax.map(a => '<p style="margin-top:10pt"><b>' + esc(a.n) + '</b>' + (a.key ? '<br><span style="color:#565A6B">' + esc(a.key) + '</span>' : '') + '</p>').join('') + '</div><div><p class="cap">ملاحظاتي بعبارتي</p>' + lines(19) + '</div></div><div class="cbox"><p class="cap">خلاصتي في ثلاثة أسطر</p>' + lines(3) + '</div></section>';
    },
    rev(o) {
      const D7 = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
      return '<section class="pg">' + pmeta(o, 'جدول مراجعتي المتباعدة') + '<h1>جدول مراجعتي هذا الأسبوع</h1><p>الجديد كل يوم بالاسترجاع، والقريب كل يومين أو ثلاثة، والبعيد مرة في الأسبوع على الأقل.</p><table><tr><th style="width:16%">اليوم</th><th>الجديد (أسترجعه)</th><th>القريب أو البعيد</th><th style="width:20%">سمّعتُ لـ</th></tr>' + D7.map(d => '<tr><td>' + d + '</td><td style="height:26mm"></td><td></td><td></td></tr>').join('') + '</table><p style="margin-top:8pt">في آخر الأسبوع: أي المقاطع أو الدروس ضعف أسرع؟ أقرّب موعد مراجعته.</p></section>';
    },
    log(o) {
      return '<section class="pg">' + pmeta(o, 'سجل التسميع') + '<h1>سجل تسميعي</h1><p>أسمّع لأحد والديّ أو لمن يتقن التلاوة، ثم أسجّل.</p><table><tr><th style="width:16%">التاريخ</th><th>المقطع أو الحديث</th><th style="width:20%">المستمع</th><th style="width:16%">التوقيع</th><th style="width:22%">ملاحظة</th></tr>' + '<tr><td style="height:16mm"></td><td></td><td></td><td></td><td></td></tr>'.repeat(12) + '</table></section>';
    }
  };
  B.sheets = (pane, o) => {
    const hz = hifzSrc(o.p).length > 0;
    const list = [['sum', 'summary', 'ملخّص الدرس', 'ورقة مذاكرة مرسومة: الفكرة الكبرى والمفاتيح والمحاور بنقاطها والدليل والقيمة. PDF أو صورة.'], ['tree', 'idea-tree', 'الشجيرة', 'كاملة للمراجعة، أو فارغة أكتب فيها من ذاكرتي. PDF أو صورة.'], ['work', 'write', 'ورقة تمارين', 'أسئلة أجيبها بقلمي، والإجابات في صفحة ثانية أصحّح بها.'], ['cornell', 'notebook', 'ورقة ملاحظاتي', 'عمود للمفاتيح، ومساحة لملاحظاتي، وخلاصة في ثلاثة أسطر.'], ['rev', 'calendar', 'جدول مراجعتي المتباعدة', 'أسبوع واحد: الجديد، والقريب أو البعيد، ولمن سمّعت.']].concat(hz ? [['log', 'listen', 'سجل التسميع', 'التاريخ والمقطع والمستمع وتوقيعه.']] : []);
    pane.innerHTML = '<p style="color:var(--ink2);max-width:44em">أوراق هذا الدرس على A4. الملخّص والشجيرة يُحمَّلان PDF أو صورة، وبقية الأوراق تُطبع، ومن نافذة الطباعة أستطيع حفظها PDF.</p><div class="sheets" style="margin-top:8px">' + list.map(x => '<div class="sheet">' + ST.ic(x[1]) + '<b>' + x[2] + '</b><p>' + x[3] + '</p><button class="btn sec sm" data-sheet="' + x[0] + '">' + ST.ic(x[0] === 'tree' || x[0] === 'sum' ? 'download' : 'print') + (x[0] === 'tree' ? 'أحمّلها' : x[0] === 'sum' ? 'أحمّله' : 'أطبعها') + '</button></div>').join('') + '</div>';
    pane.addEventListener('click', e => { const b = e.target.closest('[data-sheet]'); if (!b) return; const k = b.dataset.sheet; if (k === 'tree') return ST.tree.exportDialog([o.p.id]); if (k === 'sum') return ST.sum.exportDialog([o.p.id]); ST.print(PR[k](o)); });
  };
  B.printable = PR;

  /* ---------- أفكار ومشاريع ---------- */
  const PROJ = [[/حديث/, ['بطاقة الراوي: اسمه وكنيته ومنقبة واحدة له، كما في كتابي.', 'ملصق «ما يرشد إليه الحديث» في ثلاث نقاط، بلا رسم للأشخاص.', 'موقف من يومي أطبّق فيه الحديث، أكتبه في خمسة أسطر.']],
  [/عقيد/, ['خريطة أدلة: المسألة، ودليلها من كتابي، ووجه الدلالة.', 'سؤال وجواب: سؤال قد يطرحه زميل، أجيبه بدليل من الدرس.', 'جدول «أؤمن فأعمل»: أثر هذا الإيمان في ثلاثة مواقف من يومي.']],
  [/فقه/, ['مخطط خطوات العبادة مرقّمًا كما في كتابي.', 'بطاقة حكم: الحكم، ودليله، وحالة يُطبَّق فيها.', 'حالة للنقاش: أكتب حالة واقعية وأحكم عليها من كتابي، ثم أعرضها في الصف.']],
  [/سير/, ['خط زمني لأحداث الدرس بتواريخها وأماكنها، بلا رسم للأشخاص.', 'ثلاثة دروس من الحدث، ومع كل درس موقف من حياتي.', 'خريطة للمكان: أين وقع الحدث؟ وما الذي تغيّر بعده؟']],
  [/تهذيب/, ['يوميات الخُلق: أسجّل أسبوعًا متى طبّقته ومتى فاتني.', 'رسالة قصيرة أنصح بها بلطف، بلا تسمية ولا تشهير.', 'موقف من واقعي عن هذا الخُلق وأثره، أكتبه في خمسة أسطر.']],
  [/ثقاف/, ['مطوية من صفحة واحدة تعرّف بموضوع الدرس.', 'مقابلة قصيرة مع أحد أفراد أسرتي عن موضوع الدرس.', 'قائمة «ماذا أفعل؟» من خمس خطوات عملية.']],
  [/تجويد/, ['صيّاد الأحكام: أستخرج ثلاثة أمثلة للحكم من مقطع حفظي.', 'بطاقة الحكم: تعريفه وحروفه ومثال عليه من المصحف.', 'أستمع إلى قارئ متقن، وأدوّن موضعين طبّق فيهما الحكم.']],
  [/علوم/, ['بطاقة الموضوع: تعريفه ومثال عليه كما في كتابي.', 'جدول يقارن ما تعلمته اليوم بما كنت أظنه قبل الدرس.', 'سؤال لم يجب عنه الكتاب، وأين أبحث عن جوابه.']]];
  const PQ = ['خريطة المقطع: رمز ذهني لكل وحدة معنى، بلا تصوير للآيات.', 'دفتر التدبر: ماذا تقول الآيات؟ ولماذا قيلت هكذا؟ وماذا تطلب مني؟', 'أسمّع المقطع لأحد والديّ، وأسجّل ذلك في سجل التسميع.'];
  const PI = ['بطاقة واحدة ألخّص فيها الدرس، وأشرحها لأحد أفراد أسرتي.', 'ثلاثة أسئلة أصوغها من الدرس، وأختبر بها زميلًا.', 'موقف من يومي أطبّق فيه ما تعلمته، أكتبه في خمسة أسطر.'];
  B.ideas = (pane, o) => {
    const p = o.p, l = o.l, m = PROJ.find(x => x[0].test(l.dom)), proj = m ? m[1] : (l.s === 'q' ? PQ : PI), act = S.act || {};
    const item = (ic, t, body) => '<div class="idea">' + ST.ic(ic) + '<b>' + t + '</b>' + body + '</div>';
    pane.innerHTML = '<div>' +
      (p.hw ? item('home', 'نشاطي خارج الصف', '<p>' + rt(p.hw) + '</p>') : '') +
      (p.irt ? item('summit', 'تحدّي الارتقاء', '<p>في هذا الدرس، من يرتقي: ' + rt(p.irt) + '</p>') : '') +
      item('idea-to-plan', 'أفكار لمشروع قصير', '<ul class="axb" style="padding:0">' + proj.map(x => '<li>' + x + '</li>').join('') + '</ul>') +
      (p.rd.length ? item('book-open', 'قراءات ومشاريع مقترحة', '<ul class="axb" style="padding:0">' + p.rd.map(x => '<li>' + rt(x) + '</li>').join('') + '</ul>') : '') +
      (p.val && p.val.b.length ? item('footsteps', 'عمل أختاره هذا الأسبوع', '<p style="color:var(--ink2)">من قيمة الدرس «' + esc(p.val.n) + '»: أختار عملًا واحدًا وأتابعه من الرئيسية.</p><div class="row chips" role="radiogroup" aria-label="عمل هذا الأسبوع" style="flex-direction:column;align-items:flex-start">' + p.val.b.map(b => '<button class="chip" role="radio" style="text-align:start;height:auto" data-act="' + esc(b) + '" aria-checked="' + (act.t === b) + '">' + esc(b) + '</button>').join('') + '</div>') : '') + '</div>';
    pane.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (!b) return; S.act = { t: b.dataset.act, l: l.id, done: false, ts: Date.now() }; ST.save(); $$('[data-act]', pane).forEach(x => x.setAttribute('aria-checked', x === b)); ST.toast('اخترتُ عملي لهذا الأسبوع'); });
  };
})();
