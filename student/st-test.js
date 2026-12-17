/* «دليل الطالب الألمعي» — «اختبر نفسك» (v163): اختبار يركّبه الطالب لنفسه.
   يختار دروسه، ومستواه (المستويات الثلاثة نفسها في صانع الاختبار بدليل المعلم: تذكّر وفهم، وتطبيق، وتحليل وتقويم، أو «متدرّج» يجمعها صاعدًا)،
   وعدد الأسئلة، ومتى يرى التصويب. والأسئلة تتنوع صياغتها: اختيار، وإكمال بخيار، وصواب وخطأ، وتوصيل، وكلمة ناقصة تُكتب،
   وترتيب، وفراغات ببنك كلمات، واكتشاف خطأ بتصويبه، وأسئلة مفتوحة يجيب عنها ثم يقارن بالإجابة النموذجية ويقيّم نفسه.
   كل الأسئلة من دروس صفّه (st-q.js)، ولا يُكتب هنا سؤال. ما أخطأ فيه يعود أولًا في الاختبار التالي وفي «أتدرّب»، والنتيجة تبقى في جهازه وحده. */
(function () {
  'use strict';
  const ST = window.ST, esc = ST.esc, rt = ST.rt, $ = ST.$, $$ = ST.$$, S = ST.S, Q = ST.Q;
  const LV = [['mix', 'متدرّج', 'يبدأ بالتذكّر والفهم، ثم التطبيق، ثم التحليل والتقويم.'], [0, 'تذكّر وفهم', 'اختيار، وصواب وخطأ، وتوصيل، وكلمة ناقصة أكتبها.'], [1, 'تطبيق', 'ترتيب، وفراغات، واكتشاف خطأ أصوّبه، ومواقف.'], [2, 'تحليل وتقويم', 'أسئلة مفتوحة: أجيب، ثم أقارن بالإجابة النموذجية.']];
  const NS = [5, 10, 15, 20];
  const lvName = v => (LV.find(x => x[0] === v) || LV[0])[1];
  const T = () => { const t = ST.sub('test'); t.o = t.o || {}; const o = t.o; if (!['mix', 0, 1, 2].includes(o.lv)) o.lv = 'mix'; if (!NS.includes(o.n)) o.n = 10; if (o.fb !== 'end') o.fb = 'now'; o.sel = o.sel || {}; t.hist = Array.isArray(t.hist) ? t.hist : []; return t; };
  const key = x => x._l + ':' + Q.hash(x.q);

  /* ---------- الأسئلة المتاحة لكل مستوى ---------- */
  function pools(D, ls) {
    const B = []; ls.forEach(l => Q.bank(D, l).forEach(q => B.push(q)));
    const closed = B.filter(Q.closedOK), op = Q.opens(D, ls);
    return [
      closed.concat(B.filter(q => q.t === 'match' && Array.isArray(q.pairs) && q.pairs.length > 1), Q.words(D, ls), op.filter(x => x.lv === 0)),
      B.filter(q => q.t === 'order' && Array.isArray(q.items) && q.items.length > 2).concat(closed.filter(Q.spotOK).map(Q.toSpot), Q.clozes(D, ls), op.filter(x => x.lv === 1)),
      op.filter(x => x.lv === 2)
    ];
  }
  const avail = (P, lv) => { const u = new Set(); (lv === 'mix' ? [0, 1, 2] : [lv]).forEach(i => P[i].forEach(x => u.add(key(x)))); return u.size; };
  /* تنويع الصياغة: دورة على الأنواع المتاحة، وما أخطأتُ فيه من قبل يأتي أولًا، ولا يتكرر السؤال الواحد بصياغتين */
  function vary(pool, n, used, miss) {
    const by = {}; Q.shuffle(pool).forEach(x => (by[x.k] = by[x.k] || []).push(x));
    Object.keys(by).forEach(k => by[k].sort((a, b) => (miss.has(key(b)) ? 1 : 0) - (miss.has(key(a)) ? 1 : 0)));
    const ks = Q.shuffle(Object.keys(by)), out = []; let i = 0;
    while (out.length < n && ks.some(k => by[k].length)) { const x = by[ks[i++ % ks.length]].shift(); if (!x) continue; const kk = key(x); if (used.has(kk)) continue; used.add(kk); out.push(x); }
    return out;
  }
  function build(P, ls, lv, n) {
    const used = new Set(), miss = Q.missSet(ls), tag = i => x => Object.assign({ _lv: i }, x);
    if (lv !== 'mix') return vary(P[lv], n, used, miss).map(tag(lv));
    const want = [Math.round(n * .4), Math.round(n * .35)]; want[2] = n - want[0] - want[1];
    const got = [0, 1, 2].map(i => vary(P[i], want[i], used, miss).map(tag(i)));
    let lack = n - got.reduce((a, g) => a + g.length, 0);
    for (let i = 0; i < 3 && lack > 0; i++) { const more = vary(P[i], lack, used, miss).map(tag(i)); got[i] = got[i].concat(more); lack -= more.length; }
    return got[0].concat(got[1], got[2]);
  }

  /* ---------- الدروس ---------- */
  const week = D => { const t = Date.parse(D.start); if (isNaN(t)) return 0; const w = Math.floor((Date.now() - t) / 6048e5) + 1; return w >= 1 && w < (D.weeks || []).length ? w : 0; };
  function usable(D) { return D.lessons.filter(l => { const P = pools(D, [l]); return P[0].length + P[1].length + P[2].length > 0; }); }
  function chosen(D, all, sel) {
    if (!sel || sel.m === 'all') return all; if (sel.m === 'i' || sel.m === 'q') return all.filter(l => l.s === sel.m);
    if (sel.m === 'wk') { const w = week(D); return w ? all.filter(l => l.wk <= w) : all; }
    const ids = new Set(sel.ids || []); return all.filter(l => ids.has(l.id));
  }

  ST.views.test = () => ({
    title: 'اختبر نفسك',
    html: '<section class="sec"><div class="wrap tw">' + ST.back('#/', 'الرئيسية') + '<h1 class="h2" style="margin:6px 0 4px">اختبر <span class="ul">نفسك</span></h1>' +
      '<p class="lead" style="margin-bottom:18px">أختار دروسي ومستواي، فتأتيني أسئلة تتنوع صياغتها: اختيار، وصواب وخطأ، وتوصيل، وترتيب، وفراغات، واكتشاف خطأ، وأسئلة أجيب عنها ثم أقارن.</p><div id="tsBox"></div></div></section>',
    init(root) { setup($('#tsBox', root)); }
  });

  /* ---------- الإعداد ---------- */
  function setup(box) {
    const D = ST.D(), t = T(), o = t.o, all = usable(D), wk = week(D);
    if (!all.length) { box.innerHTML = '<p class="empty">لا أسئلة لهذا الصف بعد.</p>'; return; }
    let sel = o.sel[S.g] || { m: 'all' }; if (sel.m === 'wk' && !wk) sel = { m: 'all' };
    const modes = [['all', 'كل الدروس']].concat(all.some(l => l.s === 'i') && all.some(l => l.s === 'q') ? [['i', 'التربية الإسلامية'], ['q', 'القرآن الكريم']] : [], wk ? [['wk', 'ما درستُه حتى هذا الأسبوع']] : [], [['pick', 'أختار بنفسي']]);
    const grp = s => { const a = all.filter(l => l.s === s); return a.length ? '<fieldset class="ts-g"><legend>' + esc(ST.subName(s)) + '</legend>' + a.map(l => '<label class="ts-l"><input type="checkbox" value="' + l.id + '"><span><b>' + esc(l.t) + '</b><small>الأسبوع ' + l.wk + ' · ' + esc(l.dom) + '</small></span></label>').join('') + '</fieldset>' : ''; };
    const hist = t.hist.filter(h => h.g === S.g).slice(0, 3);
    box.innerHTML = '<div class="card ts">' +
      '<h2 class="ts-h"><span class="n">1</span>دروسي</h2><div class="chips" role="radiogroup" aria-label="الدروس">' + modes.map(m => '<button type="button" class="chip" role="radio" data-m="' + m[0] + '" aria-checked="' + (sel.m === m[0]) + '">' + m[1] + '</button>').join('') + '</div>' +
      '<div class="ts-list" id="tsList"' + (sel.m === 'pick' ? '' : ' hidden') + '><p class="ts-all"><button type="button" class="btn qt sm" data-all="1">أحدّد الكل</button><button type="button" class="btn qt sm" data-all="0">أمسح التحديد</button></p>' + grp('i') + grp('q') + '</div>' +
      '<h2 class="ts-h"><span class="n">2</span>مستواي</h2><div class="ts-lv" role="radiogroup" aria-label="المستوى">' + LV.map(l => '<button type="button" class="ts-lb" role="radio" data-lv="' + l[0] + '" aria-checked="' + (o.lv === l[0]) + '"><b>' + l[1] + '</b><small>' + l[2] + '</small><span class="ts-c" data-c="' + l[0] + '"></span></button>').join('') + '</div>' +
      '<h2 class="ts-h"><span class="n">3</span>عدد الأسئلة</h2><div class="chips" role="radiogroup" aria-label="عدد الأسئلة">' + NS.map(n => '<button type="button" class="chip" role="radio" data-n="' + n + '" aria-checked="' + (o.n === n) + '">' + n + '</button>').join('') + '</div>' +
      '<h2 class="ts-h"><span class="n">4</span>أرى التصويب</h2><div class="chips" role="radiogroup" aria-label="التصويب">' + [['now', 'بعد كل سؤال'], ['end', 'في آخر الاختبار']].map(f => '<button type="button" class="chip" role="radio" data-fb="' + f[0] + '" aria-checked="' + (o.fb === f[0]) + '">' + f[1] + '</button>').join('') + '</div>' +
      '<p class="ts-av" id="tsAv" aria-live="polite"></p><div class="qacts" style="justify-content:flex-start"><button type="button" class="btn pri" id="tsGo">' + ST.ic('target', 22) + 'أبدأ الاختبار</button></div></div>' +
      (hist.length ? '<div class="ts-hist"><h2>آخر اختباراتي</h2><ul>' + hist.map(h => '<li><b>' + h.ok + ' من ' + h.n + '</b><span>' + esc(lvName(h.lv)) + ' · ' + esc(ago(h.d)) + '</span></li>').join('') + '</ul></div>' : '');
    const ids = new Set(sel.m === 'pick' ? sel.ids || [] : all.map(l => l.id));
    $$('#tsList input', box).forEach(c => { c.checked = ids.has(c.value); });
    let P, ls;
    const paint = () => {
      ls = chosen(D, all, sel); P = pools(D, ls); const a = ls.length ? avail(P, o.lv) : 0, n = Math.min(o.n, a);
      LV.forEach(l => { const c = $('[data-c="' + l[0] + '"]', box), k = ls.length ? avail(P, l[0]) : 0; c.textContent = k ? ST.cnt(k, 'سؤال واحد', 'سؤالان', 'أسئلة', 'سؤالًا') : 'لا أسئلة'; });
      $('#tsAv', box).textContent = !ls.length ? 'أختار درسًا واحدًا على الأقل.' : !a ? 'لا أسئلة بهذا المستوى في الدروس التي اخترتُها؛ أختار مستوى آخر أو دروسًا أكثر.' : ST.cnt(ls.length, 'درس واحد', 'درسان', 'دروس', 'درسًا') + '، واختباري ' + ST.cnt(n, 'سؤال واحد', 'سؤالان', 'أسئلة', 'سؤالًا') + (a < o.n ? ' (كل المتاح بهذا المستوى)' : '') + '.';
      $('#tsGo', box).disabled = !a;
    };
    const keep = () => { o.sel[S.g] = sel; ST.save(); paint(); };
    box.onchange = e => { if (e.target.matches('#tsList input')) { sel = { m: 'pick', ids: $$('#tsList input', box).filter(c => c.checked).map(c => c.value) }; keep(); } };
    box.onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.m) { sel = b.dataset.m === 'pick' ? { m: 'pick', ids: $$('#tsList input', box).filter(c => c.checked).map(c => c.value) } : { m: b.dataset.m }; $$('[data-m]', box).forEach(x => x.setAttribute('aria-checked', x === b)); $('#tsList', box).hidden = sel.m !== 'pick'; return keep(); }
      if (b.dataset.all) { $$('#tsList input', box).forEach(c => { c.checked = b.dataset.all === '1'; }); sel = { m: 'pick', ids: $$('#tsList input', box).filter(c => c.checked).map(c => c.value) }; return keep(); }
      if (b.dataset.lv != null) { o.lv = b.dataset.lv === 'mix' ? 'mix' : +b.dataset.lv; $$('[data-lv]', box).forEach(x => x.setAttribute('aria-checked', x === b)); return keep(); }
      if (b.dataset.n) { o.n = +b.dataset.n; $$('[data-n]', box).forEach(x => x.setAttribute('aria-checked', x === b)); return keep(); }
      if (b.dataset.fb) { o.fb = b.dataset.fb; $$('[data-fb]', box).forEach(x => x.setAttribute('aria-checked', x === b)); return keep(); }
      if (b.id === 'tsGo' && !b.disabled) { const items = build(P, ls, o.lv, o.n); if (items.length) run(box, items, { lv: o.lv, fb: o.fb }); }
    };
    paint();
  }
  const ago = d => { const n = Math.floor((Date.now() - d) / 864e5); return n <= 0 ? 'اليوم' : n === 1 ? 'أمس' : n === 2 ? 'قبل يومين' : 'قبل ' + ST.cnt(n, 'يوم', 'يومين', 'أيام', 'يومًا'); };

  /* ---------- الاختبار ---------- */
  function run(box, items, cfg) {
    const N = items.length, res = []; let i = 0, armed = 0;
    ST._leave = () => { };
    const show = () => {
      const it = items[i];
      box.innerHTML = '<div class="card tq"><div class="quizh"><span>السؤال ' + (i + 1) + ' من ' + N + '</span><div class="prog" aria-hidden="true"><i style="width:' + Math.round(i / N * 100) + '%"></i></div></div>' +
        '<p class="tq-meta"><span class="lv">' + Q.LVN[it._lv] + '</span>من درس: ' + esc(it._t) + '</p><div id="tqA"></div>' +
        '<div class="qacts"><button type="button" class="btn qt sm" data-quit>أنهي الاختبار</button><button type="button" class="btn pri" id="tqN" hidden>' + (i + 1 >= N ? 'أرى نتيجتي' : 'التالي') + '</button></div></div>';
      Q.ask($('#tqA', box), it, { silent: cfg.fb === 'end' && it.k !== 'open', focus: i > 0, done(r) { res[i] = r; Q.note(it, r.ok === 1); ST.save(); const nx = $('#tqN', box); nx.hidden = false; try { nx.focus({ preventScroll: true }); } catch (e) { } } });
      if (i > 0) try { box.scrollIntoView({ block: 'start' }); } catch (e) { }
    };
    box.onchange = null;
    box.onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.id === 'tqN') { i++; return i >= N ? result(box, items.slice(0, i), res, cfg) : show(); }
      if (b.dataset.quit != null) { if (!armed) { armed = 1; b.textContent = 'أؤكد: أنهي الاختبار'; setTimeout(() => { armed = 0; if (b.isConnected) b.textContent = 'أنهي الاختبار'; }, 4000); return; }
        const n = res.filter(Boolean).length; return n ? result(box, items.slice(0, n), res, cfg) : setup(box); }
    };
    show();
  }

  /* ---------- النتيجة ---------- */
  function result(box, items, res, cfg) {
    const N = items.length, full = res.filter(r => r && r.ok === 1).length, near = res.filter(r => r && r.ok === .5).length, miss = N - full - near, self = res.filter(r => r && r.self).length;
    const t = T(); t.hist.unshift({ d: Date.now(), n: N, ok: full, lv: cfg.lv, g: S.g }); t.hist.length = Math.min(t.hist.length, 12); ST.save();
    const pc = (full + near * .5) / N;
    const say = pc >= .9 ? (cfg.lv === 2 ? 'أتقنتُ هذه الدروس في أعلى مستوى. أثبّتها بمراجعتها بعد أيام.' : 'أتقنتُ هذه الدروس بهذا المستوى. أجرّب المستوى الأعلى.') : pc >= .6 ? 'أساسي متين، وما يحتاج مراجعة محدد أدناه.' : 'عرفتُ الآن ما أحتاج إليه بالضبط. أراجع الدروس أدناه ثم أعيد الاختبار.';
    const byLv = [0, 1, 2].map(l => { const ix = items.map((x, i) => i).filter(i => items[i]._lv === l); return { l, n: ix.length, ok: ix.reduce((a, i) => a + (res[i] ? res[i].ok : 0), 0) }; }).filter(x => x.n);
    const byL = {}; items.forEach((x, i) => { const b = byL[x._l] = byL[x._l] || { t: x._t, n: 0, ok: 0 }; b.n++; b.ok += res[i] ? res[i].ok : 0; });
    const weak = Object.keys(byL).map(id => Object.assign({ id }, byL[id])).filter(b => b.ok / b.n < .6).sort((a, b) => a.ok / a.n - b.ok / b.n);
    const num = v => Number.isInteger(v) ? v : v.toFixed(1);
    const missed = items.map((x, i) => [x, res[i]]).filter(p => p[1] && p[1].ok !== 1);
    box.innerHTML = '<div class="card res gr tr" role="status"><p class="eyebrow">نتيجتي · ' + esc(lvName(cfg.lv)) + '</p><p class="big2">' + full + ' <span>من ' + N + '</span></p><p>' + say + '</p>' +
      '<div class="gr-st"><span><b>' + full + '</b>أصبتُ</span><span><b>' + near + '</b>قاربتُ</span><span><b>' + miss + '</b>فاتني</span></div>' +
      (self ? '<p class="tr-self">منها ' + ST.cnt(self, 'سؤال مفتوح قيّمتُ', 'سؤالان مفتوحان قيّمتُ', 'أسئلة مفتوحة قيّمتُ', 'سؤالًا مفتوحًا قيّمتُ') + ' فيها نفسي بالإجابة النموذجية.</p>' : '') +
      (byLv.length > 1 ? '<div class="tr-lv"><h3>بحسب المستوى</h3>' + byLv.map(b => '<div class="tr-row"><span>' + Q.LVN[b.l] + '</span><span class="prog" aria-hidden="true"><i style="width:' + Math.round(b.ok / b.n * 100) + '%"></i></span><b>' + num(b.ok) + ' من ' + b.n + '</b></div>').join('') + '</div>' : '') +
      (weak.length ? '<div class="tr-weak"><h3>دروس أراجعها</h3><ul>' + weak.slice(0, 5).map(b => '<li><a href="#/bag/' + b.id + '"><span><b>' + esc(b.t) + '</b><small>' + num(b.ok) + ' من ' + b.n + '</small></span><span class="go">أفتح حقيبته ←</span></a></li>').join('') + '</ul></div>' : '') +
      (missed.length ? ST.Q.missHTML(missed.map(p => p[0]), 'يعود إليّ أولًا في اختباري القادم وفي «أتدرّب» من حقيبة الدرس.', true) : '<p class="gr-all">أصبتُ الأسئلة كلها. أعود إليها بعد أيام لأثبّتها.</p>') +
      '<div class="qacts" style="justify-content:center"><button type="button" class="btn pri" data-new>اختبار جديد</button><a class="btn qt" href="#/">الرئيسية</a></div></div>';
    box.onclick = e => { if (e.target.closest('[data-new]')) { setup(box); try { box.scrollIntoView({ block: 'start' }); } catch (er) { } } };
    try { box.scrollIntoView({ block: 'start' }); } catch (e) { }
  }
  ST.test = { pools, avail, build, peek: () => null };
})();
