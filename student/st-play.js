/* «دليل الطالب الألمعي» — ألعاب اللوحات (v163): ألعاب دليل المعلم الصفية منقولةً إلى جهاز الطالب.
   ديوانية الأسئلة، وخلية المعرفة، وسلّم القمة، وميدان التحدي، وشبكة الاستدعاء، واكتشف الخطأ، ومسابقة الكأس، وسباق الإجابات.
   في دليل المعلم تُدار من شاشة الصف لفريقين وبتحكيم المعلم؛ وهنا يلعبها الطالب وحده، أو مع زميل على الجهاز نفسه («الأزرق» و«الذهبي»)،
   والتحكيم في الأسئلة المفتوحة بالإجابة النموذجية: يقيّم الطالب نفسه، أو يحكم زميله.
   الأسئلة كلها من دروس صفّه (st-q.js). لا حظّ ولا رهان، ولا أسماء، ولا ترتيب بين أحد: أفضل نتيجة للطالب تبقى في جهازه.
   وما أخطأ فيه وحده يعود أولًا في «أتدرّب» من حقيبة درسه (في لعب الاثنين لا يُسجَّل شيء في سجل الأخطاء). */
(function () {
  'use strict';
  const ST = window.ST, esc = ST.esc, rt = ST.rt, $ = ST.$, $$ = ST.$$, S = ST.S, Q = ST.Q, shuffle = Q.shuffle;
  const PN = ['الأزرق', 'الذهبي'], P = ST.play = {};
  const nPts = n => (n % 100 >= 3 && n % 100 <= 10) ? 'نقاط' : 'نقطة';
  const GMS = () => { const g = ST.sub('gm'); g.best = g.best || {}; return g; };
  const key = x => x._l + ':' + Q.hash(x.q);
  const uniq = a => { const s = new Set(); return a.filter(x => { const k = key(x); if (s.has(k)) return false; s.add(k); return true; }); };
  /* ما أخطأتُ فيه من قبل يأتي أولًا */
  const order = (ctx, pool) => { const m = Q.missSet(ctx.ls), a = shuffle(pool); a.sort((x, y) => (m.has(key(y)) ? 1 : 0) - (m.has(key(x)) ? 1 : 0)); return a; };
  const top = (l, r) => '<div class="pb"><div class="pb-l">' + l + '</div>' + (r ? '<div class="pb-r">' + r + '</div>' : '') + '<button type="button" class="btn qt sm" data-quit>أنهي</button></div>';
  const chip = (i, v, on) => '<span class="pp p' + i + (on ? ' on' : '') + '"><i></i>' + PN[i] + '<b>' + v + '</b></span>';
  function quit(ctx, b, fn) { if (!b.dataset.arm) { b.dataset.arm = 1; b.textContent = 'أؤكد: أنهي اللعبة'; setTimeout(() => { if (b.isConnected) { delete b.dataset.arm; b.textContent = 'أنهي'; } }, 4000); return; } if (fn) fn(); else ctx.exit(); }
  const up = ctx => { try { ctx.box.scrollIntoView({ block: 'start' }); } catch (e) { } };
  const isMatch = q => q.t === 'match' && Array.isArray(q.pairs) && q.pairs.length > 1, isOrder = q => q.t === 'order' && Array.isArray(q.items) && q.items.length > 2;

  /* بطاقة السؤال: السؤال، ثم وسائل المساعدة إن وُجدت، ثم زر المتابعة بعد الحسم */
  function qcard(host, it, o) {
    host.innerHTML = '<div class="card pq">' + (o.head ? '<p class="pq-h">' + o.head + '</p>' : '') + '<div class="pq-a"></div><div class="qacts"><span class="pq-ll">' + (o.ll || '') + '</span><button type="button" class="btn pri" data-go hidden>أتابع</button></div></div>';
    const api = Q.ask($('.pq-a', host), it, Object.assign({ focus: true }, o.ask, { done(res) {
      if (!o.nonote) { Q.note(it, res.ok === 1); ST.save(); }
      $$('.pq-ll button', host).forEach(x => { x.disabled = true; }); if (o.done) o.done(res);
      const b = $('[data-go]', host); b.textContent = o.goT ? o.goT(res) : 'أتابع'; b.hidden = false; b.onclick = () => o.next(res); try { b.focus({ preventScroll: true }); } catch (e) { }
    } }));
    try { host.scrollIntoView({ block: 'nearest' }); } catch (e) { }
    return api;
  }
  /* وسائل المساعدة: كل وسيلة مرة واحدة */
  const LLT = { cut: 'أحذف خيارين', two: 'فرصة ثانية', swap: 'أبدّل السؤال' };
  /* «أحذف خيارين» من أربعة فأكثر، و«أحذف خيارًا» من ثلاثة: يبقى الصواب وخيار واحد على الأقل */
  const llHTML = (left, it, max) => Object.keys(LLT).map(k => { const opts = (it.k === 'mcq' || it.k === 'fill') ? Math.min(max || 99, it.opts.length) : 0, can = left[k] > 0 && (k === 'swap' || opts > 2);
    return '<button type="button" class="chip ll" data-ll="' + k + '"' + (can ? '' : ' disabled') + (left[k] > 0 ? '' : ' data-used="1"') + '>' + (k === 'cut' && opts === 3 ? 'أحذف خيارًا' : LLT[k]) + '</button>'; }).join('');

  /* بطاقة النتيجة */
  function over(ctx, o) {
    const G = GMS(), k = ctx.key; let best = false;
    if (o.score != null && (G.best[k] == null || (o.lower ? o.score < G.best[k] : o.score > G.best[k]))) { G.best[k] = o.score; best = true; }
    ST.save(); const miss = uniq(o.miss || []);
    ctx.box.innerHTML = '<div class="card res gr" role="status"><p class="eyebrow">' + esc(o.eyebrow || 'نتيجتي في «' + ctx.g.name + '»') + '</p>' + (o.win || '') +
      '<p class="big2' + (o.word ? ' wd' : '') + '">' + o.big + (o.unit ? ' <span>' + o.unit + '</span>' : '') + '</p><p>' + (o.line || '') + (best && !o.nobest ? ' أفضل نتيجة لي حتى الآن.' : '') + '</p>' +
      (o.stats ? '<div class="gr-st">' + o.stats.map(s => '<span><b>' + s[0] + '</b>' + s[1] + '</span>').join('') + '</div>' : '') + (o.extra || '') +
      (miss.length ? Q.missHTML(miss, ctx.np === 2 ? '' : 'يعود إليّ أولًا في «أتدرّب» من حقيبة درسه.', ctx.ls.length > 1) : '') +
      '<div class="qacts" style="justify-content:center"><button type="button" class="btn pri" data-again>ألعب مرة أخرى</button><a class="btn qt" href="#/games">لعبة أخرى</a></div></div>';
    ctx.box.onclick = e => { if (e.target.closest('[data-again]')) ctx.again(); }; ctx.box.onkeydown = null; up(ctx);
  }
  const winner = (a, b) => a === b ? '<p class="pw"><b>تعادل</b></p>' : '<p class="pw"><span class="pp p' + (a > b ? 0 : 1) + ' on"><i></i>فاز ' + PN[a > b ? 0 : 1] + '</span></p>';

  /* ================= ١) اكتشف الخطأ ================= */
  P.spot = {
    pool: (D, ls) => Q.closed(D, ls).filter(Q.spotOK),
    start(ctx) {
      const items = order(ctx, this.pool(ctx.D, ctx.ls)).slice(0, 10).map(Q.toSpot), N = items.length, miss = []; let i = 0, pts = 0, max = 0, ok = 0;
      const show = () => { const it = items[i];
        ctx.box.innerHTML = '<div class="pg">' + top('<b>البند ' + (i + 1) + ' من ' + N + '</b>', '<span class="pb-n">نقاطي ' + pts + '</span>') + '<div id="pgQ"></div></div>';
        qcard($('#pgQ', ctx.box), it, { head: 'من درس: ' + esc(it._t), goT: () => i + 1 >= N ? 'أرى نتيجتي' : 'البند التالي',
          done(r) { pts += r.pts; max += r.max; if (r.ok === 1) ok++; else miss.push(it); $('.pb-n', ctx.box).textContent = 'نقاطي ' + pts; },
          next() { i++; if (i >= N) return over(ctx, { big: pts, unit: nPts(pts), line: 'من ' + max + ' ممكنة: نقطة للحكم الصائب، ونقطة لتصويب الخطأ.', stats: [[ok + ' من ' + N, 'أصبتُ'], [miss.length, 'فاتني']], miss, score: pts }); show(); } });
      };
      ctx.box.onclick = e => { const b = e.target.closest('[data-quit]'); if (b) quit(ctx, b); };
      show(); up(ctx);
    }
  };

  /* ================= ٢) شبكة الاستدعاء: ست بطاقات، بالخيارات ثم من الذاكرة ثم مع التعليل ================= */
  P.grid = {
    pool: (D, ls) => Q.closed(D, ls),
    start(ctx) {
      const all = order(ctx, this.pool(ctx.D, ctx.ls)), mem = all.filter(Q.memOK), used = new Set(), take = (a, f) => { const x = a.find(q => !used.has(key(q)) && (!f || f(q))); if (x) used.add(key(x)); return x; };
      const cards = [];
      [300, 300, 200, 200, 100, 100].forEach(v => {
        let q = v === 300 ? take(mem, x => x.why && x.why.length > 12) : v === 200 ? take(mem) : null, it, ask = {};
        if (q) { it = { k: 'open', q: q.q, a: q.opts[q.a], wy: v === 300 ? q.why : '', why: q.why, _l: q._l, _t: q._t, _src: q };
          ask = v === 300 ? { label: 'من الذاكرة، مع التعليل', pad: false, rev: 'أكشف الجواب وتعليله', revT: 'الجواب وتعليله', rateQ: 'هل أصبتُ الجواب وذكرتُ سببه؟', rates: [['الجواب والتعليل', 1], ['الجواب وحده', .5], ['لم أُصب', 0]] } : { label: 'من الذاكرة، بلا خيارات', pad: false, rev: 'أكشف الجواب', revT: 'الجواب', rateQ: 'هل أصبتُ؟', rates: [['أصبتُ', 1], ['لم أُصب', 0]] }; }
        else { q = take(all); if (!q) return; it = q; }
        cards.push({ v: q && it.k === 'open' ? v : 100, it, ask, src: it._src || it });
      });
      cards.sort((a, b) => a.v - b.v);
      let pts = 0, left = cards.length; const miss = [], max = cards.reduce((a, c) => a + c.v, 0);
      const board = () => { ctx.box.innerHTML = '<div class="pg">' + top('<b>نقاطي ' + pts + '</b>', '<span class="pb-n">بقي ' + left + '</span>') + '<p class="pg-tip">أختار بطاقة: 100 بالخيارات، و200 من الذاكرة، و300 من الذاكرة مع التعليل.</p><div class="gd">' +
        cards.map((c, i) => '<button type="button" class="gd-c' + (c.done ? ' done' : '') + '" data-c="' + i + '"' + (c.done ? ' disabled' : '') + '><b>' + c.v + '</b><small>' + (c.done ? (c.got ? 'لي ' + c.got : 'للمراجعة') : c.v === 100 ? 'بالخيارات' : c.v === 200 ? 'من الذاكرة' : 'مع التعليل') + '</small>' + (c.done ? '<span class="' + (c.got ? 'tick' : 'cross') + '" style="--s:20px"></span>' : '') + '</button>').join('') + '</div></div>'; };
      ctx.box.onclick = e => { const q = e.target.closest('[data-quit]'); if (q) return quit(ctx, q); const b = e.target.closest('[data-c]'); if (!b || b.disabled) return; const c = cards[+b.dataset.c];
        ctx.box.innerHTML = '<div class="pg">' + top('<b>بطاقة ' + c.v + '</b>', '<span class="pb-n">نقاطي ' + pts + '</span>') + '<div id="pgQ"></div></div>';
        qcard($('#pgQ', ctx.box), c.it, { head: 'من درس: ' + esc(c.it._t), ask: c.ask, nonote: c.it.k === 'open', goT: () => left ? 'أعود إلى البطاقات' : 'أرى نتيجتي',
          done(r) { c.done = true; c.got = Math.round(c.v * r.ok); pts += c.got; left--; if (r.ok !== 1) miss.push(c.src); if (c.it.k === 'open') { Q.note(c.src, r.ok === 1); ST.save(); } },
          next() { if (left) return board(); over(ctx, { big: pts, unit: 'من ' + max, line: 'من أخطأ لا يخسر شيئًا: ما فاتني أعود إليه في مراجعتي القادمة.', stats: [[cards.filter(c => c.got === c.v).length + ' من ' + cards.length, 'بطاقات كاملة'], [miss.length, 'للمراجعة']], miss, score: pts }); } }); up(ctx); };
      board(); up(ctx);
    }
  };

  /* ================= ٣) سلّم القمة: عشر درجات، ومخيمان، وحبلا أمان، وثلاث وسائل ================= */
  const CAMP = [0, 3, 6], TOP = 10;
  const smXY = i => i === 0 ? [150, 236] : [150 + (i % 2 ? -1 : 1) * (78 - i * 6.4), 236 - i * 20.4];
  function mount(R) {
    const N = Array.from({ length: TOP + 1 }, (_, i) => smXY(i)), path = N.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(0) + ' ' + p[1].toFixed(0)).join('');
    let s = ''; for (let i = 1; i <= TOP; i++) { const x = N[i][0], y = N[i][1], camp = CAMP.includes(i);
      s += '<g class="sm-n' + (R.pos >= i ? ' done' : '') + (R.pos + 1 === i ? ' next' : '') + (camp ? ' camp' : '') + '">' + (camp ? '<path d="M' + (x - 13) + ' ' + (y + 9) + 'L' + x + ' ' + (y - 12) + 'L' + (x + 13) + ' ' + (y + 9) + 'Z"/>' : '<circle cx="' + x + '" cy="' + y + '" r="9.5"/>') + '<text x="' + x + '" y="' + (y + (camp ? 3.5 : .5)) + '" text-anchor="middle" dominant-baseline="middle">' + i + '</text></g>'; }
    const m = N[Math.min(TOP, R.pos)];
    return '<svg class="sm-svg" viewBox="0 0 300 250" role="img" aria-label="سلّم القمة: أنا عند الدرجة ' + R.pos + ' من ' + TOP + '"><path class="sm-mt" d="M12 246L150 8L288 246Z"/><path class="sm-sn" d="M150 8l26 45-17-7-9 15-11-17-15 8z"/><path class="sm-rd" d="' + path + '"/>' + s +
      '<path class="sm-fl" d="M150 8V-6" transform="translate(0 6)"/><path class="sm-fg" d="M150 2l20 7-20 7z"/><g class="sm-me" transform="translate(' + m[0] + ' ' + (m[1] - (R.pos ? 20 : 4)) + ')"><circle r="8"/><path d="M0 8v6" /></g></svg>';
  }
  P.summit = {
    pool: (D, ls) => Q.closed(D, ls),
    start(ctx) {
      const pool = order(ctx, this.pool(ctx.D, ctx.ls)), R = { pos: 0, hi: 0, ropes: 2, ll: { cut: 1, two: 1, swap: 1 }, miss: [], n: 0, ok: 0 }; let pi = 0, api, it;
      const draw = step => { const q = pool[pi++ % pool.length]; return step >= 7 && step < TOP && Q.spotOK(q) && step % 2 ? Q.toSpot(q) : q; };
      const ropes = () => '<span class="pb-n" title="حبال الأمان">حبال الأمان ' + R.ropes + '</span>';
      const ask = () => { const step = R.pos + 1;
        api = qcard($('#pgQ', ctx.box), it, { head: '<span class="lv">' + (step === TOP ? 'سؤال القمة' : CAMP.includes(step) ? 'سؤال المخيم' : 'الدرجة ' + step) + '</span>من درس: ' + esc(it._t), ll: llHTML(R.ll, it, R.pos < 3 ? 3 : 0), ask: { max: R.pos < 3 ? 3 : 0 },
          goT: r => r.ok === 1 ? (step >= TOP ? 'أرفع الراية' : 'أصعد') : R.ropes > 0 ? 'أنزل إلى ' + (CAMP.filter(c => c <= R.pos).pop() ? 'المخيم' : 'السفح') + ' بحبل الأمان' : 'أرى نتيجتي',
          done(r) { R.n++; if (r.ok === 1) R.ok++; else R.miss.push(it); },
          next(r) { if (r.ok === 1) { R.pos++; R.hi = Math.max(R.hi, R.pos); return R.pos >= TOP ? fin(true) : show(); } if (R.ropes > 0) { R.ropes--; R.pos = CAMP.filter(c => c <= R.pos).pop(); return show(); } fin(false); } }); };
      const show = () => { it = draw(R.pos + 1);
        ctx.box.innerHTML = '<div class="pg">' + top('<b>الدرجة ' + (R.pos + 1) + ' من ' + TOP + '</b>', ropes()) + '<div class="sm-g"><div class="sm-m">' + mount(R) + '</div><div id="pgQ"></div></div></div>'; ask(); up(ctx); };
      const fin = won => over(ctx, { big: won ? 'بلغتُ القمة' : 'الدرجة ' + R.hi, word: true, unit: won ? '' : 'من ' + TOP, line: won ? 'عشر درجات، وبقي معي ' + ST.cnt(R.ropes, 'حبل أمان واحد', 'حبلا أمان', 'حبال أمان', 'حبل أمان') + '.' : 'انتهى الصعود عند نفاد حبال الأمان. أراجع ما فاتني ثم أعود إلى الجبل.',
        stats: [[R.ok + ' من ' + R.n, 'أصبتُ'], [R.hi, 'أعلى درجة'], [2 - R.ropes, 'حبال استعملتُها']], miss: R.miss, score: R.hi * 10 + (won ? R.ropes : 0), nobest: !R.hi });
      ctx.box.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.quit != null) return quit(ctx, b); const k = b.dataset.ll; if (!k || b.disabled) return;
        if (k === 'cut' && api.cut()) { R.ll.cut--; b.disabled = true; b.dataset.used = 1; } else if (k === 'two' && api.more()) { R.ll.two--; b.disabled = true; b.dataset.used = 1; } else if (k === 'swap') { R.ll.swap--; it = draw(R.pos + 1); ask(); } };
      show();
    }
  };

  /* ================= ٤) خلية المعرفة: وصل الجانبين بخلايا متجاورة ================= */
  P.hive = {
    pool: (D, ls) => Q.closed(D, ls),
    start(ctx) {
      const n = +ctx.o.n === 5 ? 5 : 4, two = ctx.np === 2, pool = order(ctx, this.pool(ctx.D, ctx.ls)); let pi = 0, it;
      const R = { cells: Array(n * n).fill(-1), turn: 0, cur: null, win: null, miss: [], err: 0, n: 0, ok: 0 };
      const nb = (r, c) => (r % 2 ? [[0, -1], [0, 1], [-1, 0], [-1, 1], [1, 0], [1, 1]] : [[0, -1], [0, 1], [-1, -1], [-1, 0], [1, -1], [1, 0]]).map(d => [r + d[0], c + d[1]]).filter(p => p[0] >= 0 && p[1] >= 0 && p[0] < n && p[1] < n);
      /* مسار من جانب إلى جانب عبر الخلايا التي تقبلها pass: الأول يصل اليمين باليسار، والثاني الأعلى بالأسفل */
      const path = (t, pass) => { const seen = new Map(), q = []; for (let i = 0; i < n; i++) { const rc = t === 0 ? [i, 0] : [0, i], k = rc[0] * n + rc[1]; if (pass(R.cells[k])) { q.push(rc); seen.set(k, -1); } }
        while (q.length) { const rc = q.shift(), r = rc[0], c = rc[1]; if (t === 0 ? c === n - 1 : r === n - 1) { const p = []; let k = r * n + c; while (k !== -1) { p.push(k); k = seen.get(k); } return p; }
          nb(r, c).forEach(ab => { const k = ab[0] * n + ab[1]; if (pass(R.cells[k]) && !seen.has(k)) { seen.set(k, r * n + c); q.push(ab); } }); } return null; };
      const board = () => { const r = 40, w = Math.sqrt(3) * r, pad = 22, W = n * w + w / 2 + pad * 2, H = (n - 1) * 1.5 * r + 2 * r + pad * 2, live = !R.cur && !R.win;
        const pts = (cx, cy) => Array.from({ length: 6 }, (_, k) => { const a = Math.PI / 180 * (60 * k - 30); return (cx + r * .93 * Math.cos(a)).toFixed(1) + ',' + (cy + r * .93 * Math.sin(a)).toFixed(1); }).join(' ');
        let s = ''; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const k = i * n + j, cx = W - (pad + w / 2 + j * w + (i % 2 ? w / 2 : 0)), cy = pad + r + i * 1.5 * r, o = R.cells[k];
          s += '<g class="hv-c ' + (o >= 0 ? 'own t' + o : o === -2 ? 'shut' : 'open') + (R.cur && R.cur.k === k ? ' cur' : '') + (R.win && R.win.path && R.win.path.includes(k) ? ' win' : '') + '"' + (o === -1 && live ? ' data-k="' + k + '" role="button" tabindex="0" aria-label="الخلية ' + (k + 1) + '"' : '') + '><polygon points="' + pts(cx, cy) + '"/><text x="' + cx.toFixed(1) + '" y="' + (cy + 2).toFixed(1) + '" text-anchor="middle" dominant-baseline="middle">' + (o === -2 ? '×' : k + 1) + '</text></g>'; }
        const e = (c, x, y, ww, hh) => '<rect class="hv-e ' + c + '" x="' + x.toFixed(0) + '" y="' + y.toFixed(0) + '" width="' + ww.toFixed(0) + '" height="' + hh.toFixed(0) + '" rx="5"/>';
        return '<svg class="hv-svg" viewBox="0 0 ' + W.toFixed(0) + ' ' + H.toFixed(0) + '" role="group" aria-label="لوحة الخلايا">' + e('t0', 4, pad, 10, H - pad * 2) + e('t0', W - 14, pad, 10, H - pad * 2) + (two ? e('t1', pad, 4, W - pad * 2, 10) + e('t1', pad, H - 14, W - pad * 2, 10) : '') + s + '</svg>'; };
      const bar = () => { const cnt = [0, 1].map(t => R.cells.filter(x => x === t).length); return top(two ? chip(0, cnt[0], !R.win && (R.cur ? R.cur.ans : R.turn) === 0) + chip(1, cnt[1], !R.win && (R.cur ? R.cur.ans : R.turn) === 1) : '<b>خلاياي ' + cnt[0] + '</b>', two ? '' : '<span class="pb-n">خلايا أُغلقت ' + R.err + '</span>'); };
      const idle = () => '<div class="card pq hv-i"><p class="qq">' + (two ? '<span class="pp p' + R.turn + ' on"><i></i>الدور لـ' + PN[R.turn] + '</span>' : 'أختار خلية من اللوحة.') + '</p><p class="ak-tip">' + (two ? 'الأزرق يصل يمين اللوحة بيسارها، والذهبي يصل أعلاها بأسفلها. من أخطأ انتقل سؤاله إلى زميله فرصةً واحدة.' : 'أصل يمين اللوحة بيسارها بخلايا متجاورة. الجواب الصحيح يلوّن الخلية، والخطأ يغلقها؛ فأختار طريقي بعناية.') + '</p></div>';
      const render = () => { ctx.box.innerHTML = '<div class="pg">' + bar() + '<div class="hv-g"><div class="hv-b">' + board() + '</div><div id="pgQ">' + idle() + '</div></div></div>'; };
      const fin = () => { const cnt = [0, 1].map(t => R.cells.filter(x => x === t).length);
        if (two) return over(ctx, { win: '<p class="pw"><span class="pp p' + R.win.t + ' on"><i></i>فاز ' + PN[R.win.t] + '</span></p>', big: cnt[0] + ' : ' + cnt[1], word: true, line: R.win.path.length ? (R.win.t === 0 ? 'وصل الأزرق يمين اللوحة بيسارها.' : 'وصل الذهبي أعلى اللوحة بأسفلها.') : 'امتلأت اللوحة، والفوز بعدد الخلايا.', extra: '<div class="hv-end">' + board() + '</div>', miss: R.miss });
        const won = R.win.t === 0; over(ctx, { big: won ? 'وصلتُ الجانبين' : 'انقطع الطريق', word: true, line: won ? 'بـ' + ST.cnt(cnt[0], 'خلية واحدة', 'خليتين', 'خلايا', 'خلية') + '، وأُغلقت ' + ST.cnt(R.err, 'خلية', 'خليتان', 'خلايا', 'خلية') + '.' : 'أغلقت الأخطاء كل طريق بين الجانبين. أراجع ما فاتني وأعيد.', stats: [[R.ok + ' من ' + R.n, 'أصبتُ'], [R.err, 'خلايا أُغلقت']], extra: '<div class="hv-end">' + board() + '</div>', miss: R.miss, score: won ? R.err : null, lower: true }); };
      const open = k => { if (R.cur || R.win || R.cells[k] !== -1) return; it = pool[pi++ % pool.length]; const c = R.cur = { k, by: R.turn, ans: R.turn }; render();
        const head = () => (two ? '<span class="pp p' + c.ans + ' on"><i></i>' + (c.ans === c.by ? 'يجيب ' : 'فرصة لـ') + PN[c.ans] + '</span>' : '') + '<span class="lv">الخلية ' + (k + 1) + '</span>من درس: ' + esc(it._t);
        qcard($('#pgQ', ctx.box), it, { head: head(), nonote: two, ask: two && (it.k === 'mcq' || it.k === 'fill') && it.opts.length > 2 ? { tries: 2, wrongT: 'ليس هذا. السؤال الآن لـ' + PN[1 - c.by] + '.', onWrong() { c.ans = 1 - c.by; $('.pq-h', ctx.box).innerHTML = head(); } } : {},
          goT: () => R.win ? 'أرى النتيجة' : 'أعود إلى اللوحة',
          done(r) { R.n++; if (r.ok === 1) { R.ok++; R.cells[k] = c.ans; const p = path(c.ans, v => v === c.ans); if (p) R.win = { t: c.ans, path: p }; else if (two && R.cells.every(x => x >= 0)) { const a = R.cells.filter(x => x === 0).length; R.win = { t: a * 2 >= R.cells.length ? 0 : 1, path: [] }; } }
            else { R.miss.push(it); if (!two) { R.cells[k] = -2; R.err++; if (!path(0, v => v === 0 || v === -1)) R.win = { t: -1, path: [] }; } }
            $('.hv-b', ctx.box).innerHTML = board(); $('.pb', ctx.box).outerHTML = bar(); },
          next() { R.turn = two ? 1 - c.by : 0; R.cur = null; if (R.win) return fin(); render(); up(ctx); } }); };
      ctx.box.onclick = e => { const q = e.target.closest('[data-quit]'); if (q) return quit(ctx, q); const g = e.target.closest('[data-k]'); if (g) open(+g.dataset.k); };
      ctx.box.onkeydown = e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('g[data-k]')) { e.preventDefault(); open(+e.target.dataset.k); } };
      render(); up(ctx);
    }
  };

  /* ================= لوحة الفئات والقيم: «ديوانية الأسئلة» و«ميدان التحدي» ================= */
  function boardGame(ctx, cats, cfg) {
    const two = ctx.np === 2, sc = [0, 0], miss = [], ll = { cut: 1, two: 1, swap: 1 }; let turn = 0, api, n = 0, full = 0;
    let left = cats.reduce((a, c) => a + c.cells.length, 0); const total = cats.reduce((a, c) => a + c.cells.reduce((x, y) => x + y.v, 0), 0);
    const bar = t => top(two ? chip(0, sc[0], t === 0) + chip(1, sc[1], t === 1) : '<b>نقاطي ' + sc[0] + '</b>', '<span class="pb-n">بقي ' + left + '</span>');
    const render = () => { ctx.box.innerHTML = '<div class="pg">' + bar(turn) + '<p class="pg-tip">' + (two ? '<span class="pp p' + turn + ' on"><i></i>الدور لـ' + PN[turn] + '</span> يختار ' + cfg.pick + '.' : 'أختار ' + cfg.pick + '. ' + cfg.tip) + '</p><div class="bd' + (cfg.wide ? ' wide' : '') + '">' +
      cats.map((c, i) => '<div class="bd-r"><b>' + esc(c.t) + '</b><span>' + c.cells.map((x, j) => '<button type="button" class="bd-c' + (x.done ? ' done' + (two && x.by != null ? ' p' + x.by : '') : '') + '" data-c="' + i + '.' + j + '"' + (x.done ? ' disabled' : '') + ' aria-label="' + esc(c.t) + '، ' + x.v + '">' + (x.done ? '<span class="' + (x.got ? 'tick' : 'cross') + '" style="--s:20px"></span>' : x.v) + '</button>').join('') + '</span></div>').join('') + '</div></div>'; };
    const fin = () => two ? over(ctx, { win: winner(sc[0], sc[1]), big: sc[0] + ' : ' + sc[1], word: true, line: 'الأزرق ' + sc[0] + '، والذهبي ' + sc[1] + '.', miss }) : over(ctx, { big: sc[0], unit: 'من ' + total, line: cfg.end, stats: [[full + ' من ' + n, 'إجابات كاملة'], [miss.length, 'للمراجعة']], miss, score: sc[0] });
    const play = (c, x) => { const cur = { by: turn, ans: turn }, steal = two && (x.it.k === 'mcq' || x.it.k === 'fill') && x.it.opts.length > 2, open = x.it.k === 'open';
      ctx.box.innerHTML = '<div class="pg">' + bar(turn) + '<div id="pgQ"></div></div>';
      const head = () => (two ? '<span class="pp p' + cur.ans + ' on"><i></i>' + (cur.ans === cur.by ? 'يجيب ' : 'فرصة لـ') + PN[cur.ans] + '</span>' : '') + '<span class="lv">' + esc(c.t) + ' · ' + x.v + '</span>' + (x.it._t && x.it._t !== c.t ? 'من درس: ' + esc(x.it._t) : '');
      const ask = Object.assign({}, x.ask, steal ? { tries: 2, wrongT: 'ليس هذا. السؤال الآن لـ' + PN[1 - turn] + '.', onWrong() { cur.ans = 1 - cur.by; $('.pq-h', ctx.box).innerHTML = head(); } } : {},
        open && two ? { rateQ: 'الحكم لـ' + PN[1 - turn] + ': كيف كان جواب ' + PN[turn] + '؟ العبرة بالمعنى لا بمطابقة الألفاظ.', rates: [['أصاب', 1], ['قارب', .5], ['لم يُصب', 0]] } : open ? { rateQ: 'أحكم على جوابي بالمعنى والدليل، لا بمطابقة الألفاظ:', rates: [['كاملة', 1], ['ناقصة', .5], ['لم أُصب', 0]] } : {});
      api = qcard($('#pgQ', ctx.box), x.it, { head: head(), nonote: two || open, ask, ll: cfg.ll && !two ? llHTML(x.alt ? ll : Object.assign({}, ll, { swap: 0 }), x.it) : '', goT: () => left ? 'أعود إلى اللوحة' : 'أرى النتيجة',
        done(r) { n++; const pts = Math.round(x.v * r.ok); x.done = true; x.got = pts; x.by = pts ? cur.ans : null; sc[two ? cur.ans : 0] += pts; left--; if (r.ok === 1) full++; else miss.push(x.it); $('.pb', ctx.box).outerHTML = bar(-1); },
        next() { turn = two ? 1 - cur.by : 0; if (!left) return fin(); render(); up(ctx); } });
      ctx.cur = { c, x, replay: () => play(c, x) }; up(ctx); };
    ctx.box.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.quit != null) return quit(ctx, b);
      if (b.dataset.c && !b.disabled) { const p = b.dataset.c.split('.'); return play(cats[+p[0]], cats[+p[0]].cells[+p[1]]); }
      const k = b.dataset.ll; if (!k || b.disabled || !ctx.cur) return;
      if (k === 'cut' && api.cut()) { ll.cut--; b.disabled = true; b.dataset.used = 1; } else if (k === 'two' && api.more()) { ll.two--; b.disabled = true; b.dataset.used = 1; } else if (k === 'swap' && ctx.cur.x.alt) { ll.swap--; ctx.cur.x.it = ctx.cur.x.alt; ctx.cur.x.alt = null; ctx.cur.replay(); } };
    render(); up(ctx);
  }

  /* ---------- ٥) ديوانية الأسئلة: فئات من مجالات المنهج، وقيم ٢٠٠ و٤٠٠ و٦٠٠ يرتقي معها نوع السؤال ---------- */
  const DOMS = [[/عقيد/, 'العقيدة'], [/حديث/, 'الحديث'], [/فقه/, 'الفقه'], [/سير/, 'السيرة'], [/تهذيب/, 'التهذيب'], [/ثقاف/, 'الثقافة الإسلامية'], [/تجويد/, 'التجويد'], [/علوم/, 'علوم القرآن'], [/حفظ|تدبر/, 'الحفظ والتدبر'], [/تلاو/, 'التلاوة']];
  const domOf = l => { const d = DOMS.find(x => x[0].test(l.dom)); return d ? d[1] : l.dom; };
  P.diwan = {
    cats(D, ls) {
      const by = {}; ls.forEach(l => { if (/مراجعة/.test(l.dom)) return; (by[domOf(l)] = by[domOf(l)] || []).push(l); });
      let groups = Object.keys(by).map(t => ({ t, ls: by[t] })); if (groups.length < 3) groups = ls.map(l => ({ t: l.t, ls: [l] }));
      return groups.map(g => { const B = []; g.ls.forEach(l => Q.bank(D, l).forEach(q => B.push(q))); const a = B.filter(Q.closedOK);
        return { t: g.t, a, b: B.filter(q => isMatch(q) || isOrder(q)).concat(Q.clozes(D, g.ls), a.filter(Q.spotOK).map(Q.toSpot)), c: Q.opens(D, g.ls).filter(x => x.lv >= 1) }; }).filter(c => c.a.length >= 3);
    },
    pool(D, ls) { return this.cats(D, ls); },
    start(ctx) {
      const cats = shuffle(this.cats(ctx.D, ctx.ls)).slice(0, 6).map(c => { const used = new Set(), take = a => { const x = shuffle(a).find(q => !used.has(key(q))); if (x) used.add(key(x)); return x; };
        const cell = (v, tiers) => { let it, alt; for (const t of tiers) { it = it || take(t); } for (const t of tiers) { alt = alt || take(t); } return it ? { v, it, alt } : null; };
        return { t: c.t, cells: [cell(200, [c.a]), cell(400, [c.b, c.a]), cell(600, [c.c.filter(x => x.lv === 2), c.c, c.b, c.a])].filter(Boolean) }; });
      boardGame(ctx, cats, { ll: true, pick: 'فئة وقيمة', tip: 'كلما ارتفعت القيمة ارتقى نوع السؤال: 200 بالخيارات، و400 ترتيب أو توصيل أو فراغات أو اكتشاف خطأ، و600 سؤال مفتوح.', end: 'ست فئات من منهجي. ما فاتني محدد أدناه.' });
    }
  };

  /* ---------- ٦) ميدان التحدي: أسئلة مفتوحة بدرجات ترتقي مع مستوى التفكير، والحكم بالإجابة النموذجية ---------- */
  const RANK = { 'تذكر': 0, 'تذكر وفهم': 0, 'فهم': 1, 'تذكر وتحليل': 1, 'تطبيق': 2, 'تحليل': 3, 'استنتاج': 3, 'تقويم': 4, 'إبداع': 4, 'إثراء': 4 };
  P.arena = {
    cols(D, ls) { return ls.map(l => ({ t: l.t, qs: Q.opens(D, [l]).filter(x => x.ln in RANK) })).filter(c => c.qs.length >= 3); },
    pool(D, ls) { return this.cols(D, ls); },
    start(ctx) {
      const cats = shuffle(this.cols(ctx.D, ctx.ls)).slice(0, 4).map(c => { const qs = shuffle(c.qs), pick = []; [0, 1, 2, 3, 4].forEach(r => { const x = qs.find(q => RANK[q.ln] === r && !pick.includes(q)); if (x) pick.push(x); });
        qs.forEach(q => { if (pick.length < 5 && !pick.includes(q)) pick.push(q); }); pick.sort((a, b) => RANK[a.ln] - RANK[b.ln]);
        return { t: c.t, cells: pick.map((it, i) => ({ v: (i + 1) * 100, it })) }; });
      boardGame(ctx, cats, { wide: true, pick: 'درسًا ودرجة', tip: 'كلما ارتفعت الدرجة ارتقى مستوى التفكير. أجيب في نفسي أو كتابةً، ثم أكشف الإجابة النموذجية وأحكم.', end: 'الأسئلة مفتوحة تقبل أكثر من صياغة؛ فالعبرة بالمعنى والدليل.' });
    }
  };

  /* ================= ٧) مسابقة الكأس: مراحلها دروس الصف بترتيبها، ثم البوابة الأخيرة فالكأس ================= */
  const STAR = on => '<svg class="cp-star' + (on ? ' on' : '') + '" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.9 6.6 19.8l1.1-6.1L3.2 9.4l6.1-.8z"/></svg>';
  P.cup = {
    stages(D) { return D.lessons.map(l => ({ l, B: Q.bank(D, l).filter(q => Q.closedOK(q) || isMatch(q) || isOrder(q)) })).filter(s => s.B.length >= 5); },
    pool(D) { return this.stages(D); },
    start(ctx) {
      const all = ST.sub('cup'), C = all[S.g] = all[S.g] || { st: {}, gate: 0 }, SG = this.stages(ctx.D), stars = s => (C.st[s.l.id] || [0, 0])[0];
      const map = () => { const tot = SG.reduce((a, s) => a + stars(s), 0), pts = SG.reduce((a, s) => a + (C.st[s.l.id] || [0, 0])[1], 0), allOpen = SG.every(s => stars(s) > 0);
        ctx.box.innerHTML = '<div class="pg">' + top('<b>نجومي ' + tot + ' من ' + SG.length * 3 + '</b>', '<span class="pb-n">نقاطي ' + pts + '</span>') + '<p class="pg-tip">كل درس مرحلة. أفتح المرحلة التالية إذا أصبتُ 80٪ فأكثر، والنجوم: ثلاث للإجابة الكاملة، واثنتان لـ90٪، وواحدة لـ80٪.</p><ol class="cp-map">' +
          SG.map((s, i) => { const st = stars(s), open = i === 0 || stars(SG[i - 1]) > 0; return '<li><button type="button" class="cp-s' + (st ? ' done' : open ? ' open' : ' lock') + '" data-s="' + i + '"' + (open ? '' : ' disabled') + '><span class="cp-n">' + (i + 1) + '</span><span class="cp-t"><b>' + esc(s.l.t) + '</b><small>' + (open ? esc(ST.subName(s.l.s)) + (st ? ' · ' + (C.st[s.l.id][1]) + ' ' + nPts(C.st[s.l.id][1]) : '') : 'تُفتح بعد المرحلة ' + i) + '</small></span><span class="cp-st" aria-label="' + st + ' من 3 نجوم">' + STAR(st > 0) + STAR(st > 1) + STAR(st > 2) + '</span></button></li>'; }).join('') +
          '<li><button type="button" class="cp-s gate' + (C.gate ? ' done' : allOpen ? ' open' : ' lock') + '" data-gate' + (allOpen ? '' : ' disabled') + '><span class="cp-n">' + ST.ic('award-shield', 26) + '</span><span class="cp-t"><b>البوابة الأخيرة</b><small>' + (C.gate ? 'عبرتُها، والكأس لي' : allOpen ? '12 سؤالًا من كل المراحل، والعبور بعشرة فأكثر' : 'تُفتح بعد إتمام المراحل كلها') + '</small></span></button></li></ol></div>'; };
      const run = (items, o) => { const N = items.length, miss = []; let i = 0, ok = 0;
        const show = () => { const it = items[i]; ctx.box.innerHTML = '<div class="pg">' + top('<b>' + esc(o.t) + '</b>', '<span class="pb-n">' + (i + 1) + ' من ' + N + '</span>') + '<div id="pgQ"></div></div>';
          qcard($('#pgQ', ctx.box), it, { head: o.gate ? 'من درس: ' + esc(it._t) : '', goT: () => i + 1 >= N ? 'أرى نتيجتي' : 'التالي', done(r) { if (r.ok === 1) ok++; else miss.push(it); }, next() { i++; if (i >= N) return o.end(ok, N, miss); show(); up(ctx); } }); };
        ctx.stage = true; show(); up(ctx); };
      const result = (html, miss, btns) => { ctx.stage = false; ctx.box.innerHTML = '<div class="card res gr" role="status">' + html + (miss.length ? Q.missHTML(uniq(miss), 'يعود إليّ أولًا في «أتدرّب» من حقيبة درسه.') : '') + '<div class="qacts" style="justify-content:center">' + btns + '<button type="button" class="btn qt" data-map>الخريطة</button></div></div>'; up(ctx); };
      const stage = i => { const s = SG[i]; run(order(ctx, s.B).slice(0, 10), { t: 'المرحلة ' + (i + 1) + ': ' + s.l.t, end(ok, N, miss) {
        const pc = ok / N, st = pc >= 1 ? 3 : pc >= .9 ? 2 : pc >= .8 ? 1 : 0, pts = ok * 10 + (ok === N ? 20 : 0), old = C.st[s.l.id] || [0, 0]; C.st[s.l.id] = [Math.max(old[0], st), Math.max(old[1], pts)]; ST.save();
        result('<p class="eyebrow">المرحلة ' + (i + 1) + ' · ' + esc(s.l.t) + '</p><p class="cp-big">' + STAR(st > 0) + STAR(st > 1) + STAR(st > 2) + '</p><p class="big2">' + ok + ' <span>من ' + N + '</span></p><p>' + (st ? pts + ' ' + nPts(pts) + (ok === N ? '، منها 20 مكافأة الإجابة الكاملة.' : '.') + (i + 1 < SG.length ? ' فُتحت المرحلة التالية.' : ' أتممتُ المراحل كلها.') : 'أحتاج 80٪ لأفتح المرحلة التالية. أراجع ما فاتني ثم أعيد.') + '</p>', miss,
          (st && i + 1 < SG.length ? '<button type="button" class="btn pri" data-s="' + (i + 1) + '">المرحلة التالية</button>' : '') + '<button type="button" class="btn ' + (st ? 'sec' : 'pri') + '" data-s="' + i + '">أعيد المرحلة</button>'); } }); };
      const gate = () => { const pool = []; SG.forEach(s => s.B.filter(Q.closedOK).forEach(q => pool.push(q))); run(shuffle(pool).slice(0, 12), { t: 'البوابة الأخيرة', gate: true, end(ok, N, miss) { const pass = ok >= Math.min(10, N); if (pass) { C.gate = 1; ST.save(); }
        result(pass ? '<p class="eyebrow">مسابقة الكأس · الصف ' + ST.GR[S.g] + '</p><div class="cp-cup">' + (ST.cover ? ST.cover('cup') : '') + '</div><p class="big2 wd">الكأس لي</p><p>عبرتُ البوابة الأخيرة بـ' + ok + ' من ' + N + '، ومعي ' + SG.reduce((a, s) => a + stars(s), 0) + ' نجمة من ' + SG.length * 3 + '. أعود إلى أي مرحلة لأكمل نجومها.</p>' : '<p class="eyebrow">البوابة الأخيرة</p><p class="big2">' + ok + ' <span>من ' + N + '</span></p><p>العبور بعشرة فأكثر. أراجع ما فاتني ثم أعود إلى البوابة.</p>', miss, pass ? '' : '<button type="button" class="btn pri" data-gate>أعيد البوابة</button>'); } }); };
      ctx.box.onclick = e => { const b = e.target.closest('button'); if (!b || b.disabled) return; if (b.dataset.quit != null) return quit(ctx, b, ctx.stage ? () => { ctx.stage = false; map(); up(ctx); } : null);
        if (b.dataset.s) return stage(+b.dataset.s); if (b.dataset.gate != null) return gate(); if (b.dataset.map != null) { map(); up(ctx); } };
      map(); up(ctx);
    }
  };

  /* ================= ٨) سباق الإجابات: تعداد من الذاكرة، ثم كشف البنود ومقارنتها ================= */
  P.feud = {
    pool(D, ls) { const ids = new Set(ls.map(l => l.id)); return (D.ff || []).filter(x => ids.has(x.l)); },
    start(ctx) {
      /* مجموع الجولة مئة إلا حيث تتساوى نقاط البنود (أسماء لها مكانتها، وأركان)، فيُحسب من بنودها */
      const rounds = shuffle(this.pool(ctx.D, ctx.ls)).slice(0, 5), N = rounds.length, mx = r => r.a.reduce((s, x) => s + x[1], 0), MAX = rounds.reduce((s, r) => s + mx(r), 0); let i = 0, total = 0, got = 0, all = 0;
      const show = () => { const r = rounds[i]; ctx.box.innerHTML = '<div class="pg">' + top('<b>الجولة ' + (i + 1) + ' من ' + N + '</b>', '<span class="pb-n">نقاطي ' + total + '</span>') + '<div class="card pq"><p class="pq-h">من درس: ' + esc(r.t) + '</p><p class="ak-kind">أعدّد من الذاكرة</p><p class="qq">' + rt(r.q) + '</p><p class="ak-tip">في القائمة ' + ST.cnt(r.a.length, 'بند واحد', 'بندان', 'بنود', 'بندًا') + '. أعدّدها في نفسي أو أكتبها، ثم أكشف وأقارن.</p>' +
        '<textarea class="field ak-pad" rows="3" aria-label="ما أتذكره" placeholder="أكتب ما أتذكره هنا إن شئت؛ لا يُحفظ."></textarea><ol class="ff-l">' + r.a.map((x, j) => '<li><button type="button" class="ff-b" data-j="' + j + '" aria-pressed="false" disabled><span class="ff-n">' + (j + 1) + '</span><span class="ff-t">…………</span><b>' + x[1] + '</b></button></li>').join('') + '</ol>' +
        '<p class="ak-tip" id="ffT" hidden>أضغط كل بند ذكرتُه بمعناه، ثم أحتسب نقاطي.</p><div class="qacts"><span></span><button type="button" class="btn pri" data-rev>أكشف البنود</button></div></div></div>'; };
      ctx.box.onclick = e => { const b = e.target.closest('button'); if (!b || b.disabled) return; if (b.dataset.quit != null) return quit(ctx, b); const r = rounds[i];
        if (b.dataset.rev != null) { $$('.ff-b', ctx.box).forEach((x, j) => { x.disabled = false; $('.ff-t', x).innerHTML = rt(r.a[j][0]); }); $('#ffT', ctx.box).hidden = false; const pad = $('.ak-pad', ctx.box); if (pad) pad.readOnly = true; b.textContent = 'أحتسب نقاطي'; delete b.dataset.rev; b.dataset.sum = 1; return; }
        if (b.dataset.j) { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); return; }
        if (b.dataset.sum) { let p = 0; $$('.ff-b', ctx.box).forEach((x, j) => { x.disabled = true; if (x.getAttribute('aria-pressed') === 'true') { p += r.a[j][1]; got++; } }); all += r.a.length; total += p; $('.pb-n', ctx.box).textContent = 'نقاطي ' + total; $('#ffT', ctx.box).textContent = 'لي في هذه الجولة ' + p + ' ' + nPts(p) + ' من ' + mx(r) + '.'; b.textContent = i + 1 >= N ? 'أرى نتيجتي' : 'الجولة التالية'; delete b.dataset.sum; b.dataset.nx = 1; return; }
        if (b.dataset.nx) { i++; if (i >= N) return over(ctx, { big: total, unit: 'من ' + MAX, line: 'التعداد من الذاكرة تدريب على أسئلة «اذكر» و«عدّد» في الاختبار.', stats: [[got + ' من ' + all, 'بنود ذكرتُها']], score: total }); show(); up(ctx); } };
      show(); up(ctx);
    }
  };
  P._u = { order, over, winner, nPts, PN };
})();
