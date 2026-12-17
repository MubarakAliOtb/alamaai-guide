/* «دليل الطالب الألمعي» — ملخصات الدروس: ورقة مذاكرة مرسومة لكل جزء من الدرس، ومعرضا الشجيرات والملخصات.
   الورقة: شريط العنوان، فالفكرة الكبرى في إطار، فمفاتيح الدرس، فمحاوره مرقّمة بأيقوناتها ونقاطها كاملة، فالدليل بنصه ومصدره، فالقيمة ومظاهرها، فأسئلة أراجع بها.
   المشهد نفسه يُرسم SVG على الشاشة ولوحةً للتنزيل (PNG صورة واحدة، أو PDF صفحات A4 تُقسَّم عند حدود الفقرات)، بلا شعار ولا اسم.
   النص القرآني بخط المصحف في إطار رفيع مستقيم بلا أثر قلم، والحديث بخط الواجهة كما في بيانات الدرس ومعه مصدره. والكهرماني في الورقة شريط واحد ثابت النص. */
(function () {
  'use strict';
  const ST = window.ST, esc = ST.esc, $ = ST.$, $$ = ST.$$, S = ST.S, T = ST.tree, U = T.u, M = ST.sum = {};
  const tw = U.tw, wrap = U.wrap, f1 = U.f1, leaf = U.leaf;
  const QRE = /(\uFD3F[^\uFD3E]*\uFD3E|\u00AB[^\u00BB]*[\u0670\u0671\u06E1\u06DF-\u06ED][^\u00BB]*\u00BB)/;
  M.ready = () => Promise.all([T.ready(), document.fonts.load('20px "Hafs"', '\u0671\u0644\u0644\u0647')]).catch(() => { });

  /* نص غني: ما كُتب بالرسم العثماني أو بين ﴿﴾ بخط المصحف، وبقيته بخط الواجهة؛ يُلفّ كلمة كلمة ثم تُضم المتتاليات من الخط نفسه */
  function rich(text, z, w, maxW, allQ) {
    text = String(text || ''); const all = allQ || (!/\uFD3F/.test(text) && /[\u0671\u06E1\u06DF-\u06ED]/.test(text.replace(/\u00AB[^\u00BB]*\u00BB/g, '')));
    const toks = []; (all ? [text] : text.split(QRE)).forEach(seg => { if (!seg) return; const q = all || QRE.test(seg); seg.split(/\s+/).filter(Boolean).forEach(s => toks.push({ s, q })); });
    const zq = z * 1.14, sp = tw(' ', z, w), W = t => t.q ? tw(t.s, zq, 400, 'q') : tw(t.s, z, w);
    const lines = []; let cur = [], cw = 0;
    toks.forEach(t => { const x = W(t); if (cur.length && cw + sp + x > maxW) { lines.push(cur); cur = []; cw = 0; } cw += (cur.length ? sp : 0) + x; cur.push(t); });
    if (cur.length) lines.push(cur);
    return lines.map(l => { const runs = []; l.forEach(t => { const r = runs[runs.length - 1]; if (r && r.q === t.q) r.s += ' ' + t.s; else runs.push({ s: t.s, q: t.q }); }); runs.forEach(r => { r.wd = r.q ? tw(r.s, zq, 400, 'q') : tw(r.s, z, w); }); return runs; });
  }
  function put(items, lines, xr, y, z, lh, c, w) {
    const sp = tw(' ', z, w);
    lines.forEach(l => { const q = l.some(r => r.q); if (q) y += 5; let x = xr; l.forEach(r => { items.push(r.q ? { k: 't', x, y, s: r.s, z: z * 1.14, w: 400, fam: 'q', c, a: 's' } : { k: 't', x, y, s: r.s, z, w, c, a: 's' }); x -= r.wd + sp; }); y += lh + (q ? 5 : 0); });
    return y;
  }
  const frame = (x, y, w, h, r, J) => 'M' + f1(x + r) + ' ' + f1(y) + 'Q' + f1(x + w / 2) + ' ' + f1(y + J()) + ' ' + f1(x + w - r) + ' ' + f1(y) + 'Q' + f1(x + w) + ' ' + f1(y) + ' ' + f1(x + w) + ' ' + f1(y + r) + 'Q' + f1(x + w + J()) + ' ' + f1(y + h / 2) + ' ' + f1(x + w) + ' ' + f1(y + h - r) + 'Q' + f1(x + w) + ' ' + f1(y + h) + ' ' + f1(x + w - r) + ' ' + f1(y + h) + 'Q' + f1(x + w / 2) + ' ' + f1(y + h + J()) + ' ' + f1(x + r) + ' ' + f1(y + h) + 'Q' + f1(x) + ' ' + f1(y + h) + ' ' + f1(x) + ' ' + f1(y + h - r) + 'Q' + f1(x + J()) + ' ' + f1(y + h / 2) + ' ' + f1(x) + ' ' + f1(y + r) + 'Q' + f1(x) + ' ' + f1(y) + ' ' + f1(x + r) + ' ' + f1(y) + 'Z';

  /* ---------- صفوف الورقة ---------- */
  M.rows = function (o, q) {
    q = q || {}; const p = o.p, l = o.l, W = Math.max(300, Math.round(q.W || 794)), two = W >= 700, Mg = two ? 40 : 14, CW = W - 2 * Mg, gap = 26, colW = two ? (CW - gap) / 2 : CW;
    const R = U.rng('s' + p.id), J = a => () => (R() * 2 - 1) * a, UI = (S.ic || {})[p.id] || {}, rows = [];
    const label = (it, t, ic, xr, y) => { it.push({ k: 'i', n: ic, x: xr - 26, y: y - 19, z: 26, c: 'pen' }); it.push({ k: 't', x: xr - 34, y, s: t, z: 15, hand: 1, c: 'penink', a: 's' }); };
    /* العنوان */
    (() => {
      const it = []; let y = two ? 34 : 26;
      it.push({ k: 'p', d: 'M' + (Mg + 2) + ' ' + (y - 14) + 'L' + (Mg + 96) + ' ' + (y - 20) + 'L' + (Mg + 93) + ' ' + (y - 5) + 'L' + (Mg + 98) + ' ' + (y + 9) + 'L' + Mg + ' ' + (y + 14) + 'L' + (Mg + 4) + ' ' + y + 'Z', fl: 'amber' });
      it.push({ k: 't', x: Mg + 49, y: y + 3, s: 'ملخّص', z: 15, hand: 1, c: 'amberon', a: 'm', rot: -3 });
      const cap = [q.grade ? 'الصف ' + q.grade : '', l.dom, p.pg, l.parts.length > 1 ? 'الجزء ' + (o.i + 1) + ' من ' + l.parts.length : ''].filter(Boolean).join(' · ');
      wrap(cap, 13, 400, CW - 110, 2).forEach((ln, i) => { it.push({ k: 't', x: W - Mg, y: y + i * 20, s: ln, z: 13, c: 'ink2', a: 's' }); if (i) y += 20; });
      y += two ? 46 : 40; const tz = two ? 30 : 23, tl = wrap(l.t, tz, 700, CW, 3);
      tl.forEach(ln => { it.push({ k: 't', x: W - Mg, y, s: ln, z: tz, w: 700, c: 'ink', a: 's' }); y += Math.round(tz * 1.45); });
      const lw = Math.min(CW, tw(tl[tl.length - 1], tz, 700)), ux = W - Mg, uy = y - Math.round(tz * 1.45) + 13;
      it.push({ k: 'p', d: 'M' + f1(ux) + ' ' + f1(uy) + 'Q' + f1(ux - lw * .5) + ' ' + f1(uy + 5) + ' ' + f1(ux - lw * .92) + ' ' + f1(uy + 1), st: 'pen', sw: 3.5 });
      rows.push({ h: y - 14, it });
    })();
    /* الفكرة الكبرى */
    if (p.big) {
      const it = [], pad = 18, xr = W - Mg; label(it, 'الفكرة الكبرى', 'lantern', xr - pad, 34);
      const y = put(it, rich(p.big, two ? 17 : 16, 400, CW - 2 * pad), xr - pad, 66, two ? 17 : 16, two ? 30 : 28, 'ink', 400), h = y - 10;
      it.unshift({ k: 'p', d: frame(Mg, 0, CW, h, 14, J(2.5)), st: 'pen', sw: 2, fl: 'tint' }); rows.push({ h, it });
    }
    /* مفاتيح الدرس */
    const keys = p.ax.map(a => a.key).filter(Boolean);
    if (keys.length) {
      const it = [], xr = W - Mg; it.push({ k: 't', x: xr, y: 20, s: 'مفاتيح الدرس', z: 15, hand: 1, c: 'penink', a: 's' });
      let x = xr - tw('مفاتيح الدرس', 15, 400, 1) - 16, y = 0;
      keys.forEach(kx => { const t = wrap(kx, 14.5, 700, CW - 40, 1)[0], cw = tw(t, 14.5, 700) + 28; if (x - cw < Mg) { x = xr; y += 38; } it.push({ k: 'r', x: x - cw, y, w: cw, h: 30, rx: 15, st: 'pen', sw: 1.6, fl: 'none' }); it.push({ k: 't', x: x - cw / 2, y: y + 20, s: t, z: 14.5, w: 700, c: 'penink', a: 'm' }); x -= cw + 10; });
      rows.push({ h: y + 30, it });
    }
    /* المحاور */
    const wds = t => String(t).replace(/[\u064B-\u0652\u0670\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').split(/\s+/).map(x => x.replace(/^(?:و|ب|ل)?(?:ال|لل)/, '')).filter(x => x.length > 1 && x !== 'من');
    const same = (h, n) => { const A = new Set(wds(n)), B = wds(h); return B.length > 0 && B.every(x => A.has(x)); };
    const axis = (a, k, xr, w) => {
      const it = [], cx = xr - 14; it.push({ k: 'c', x: cx, y: 16, r: 13, st: 'pen', sw: 2, fl: 'paper' }); it.push({ k: 't', x: cx, y: 21, s: String(k + 1), z: 14, w: 700, c: 'penink', a: 'm' });
      it.push({ k: 'i', n: UI[k] || a.ic, x: xr - 68, y: 0, z: 32, c: 'pen' });
      let y = 22; wrap(a.n, 16.5, 700, w - 82, 3).forEach(ln => { it.push({ k: 't', x: xr - 78, y, s: ln, z: 16.5, w: 700, c: 'ink', a: 's' }); y += 25; });
      y = Math.max(y + 6, 54); const xt = xr - 36, wt = w - 38;
      a.pts.forEach(pt => {
        const c = pt.x ? 'ink2' : 'ink';
        if (pt.i) { if (pt.h && !same(pt.h, a.n)) y = put(it, rich(pt.h + ':', 14.5, 700, wt), xt, y, 14.5, 25, c, 700); pt.i.forEach(t => { it.push({ k: 'p', d: leaf(xt - 1, y - 5, 10, Math.PI - .25), st: 'pen', sw: 1.3, fl: 'tint' }); y = put(it, rich(t, 14.5, 400, wt - 20), xt - 20, y, 14.5, 25, c, 400); }); }
        else y = put(it, rich(pt.t, 14.5, 400, wt), xt, y, 14.5, 25, c, 400);
        y += 5;
      });
      if (a.pg) { it.push({ k: 't', x: xt, y: y + 2, s: 'كتابي ' + a.pg, z: 12.5, hand: 1, c: 'ink2', a: 's' }); y += 22; }
      it.push({ k: 'p', d: 'M' + f1(cx) + ' 33Q' + f1(cx + J(3)()) + ' ' + f1((y + 20) / 2) + ' ' + f1(cx) + ' ' + f1(y - 16), st: 'pen', sw: 2 });
      return { h: y - 8, it };
    };
    for (let k = 0; k < p.ax.length; k += two ? 2 : 1) {
      const A = axis(p.ax[k], k, W - Mg, colW), B = two && p.ax[k + 1] ? axis(p.ax[k + 1], k + 1, W - Mg - colW - gap, colW) : null;
      rows.push({ h: Math.max(A.h, B ? B.h : 0), it: A.it.concat(B ? B.it : []) });
    }
    /* الدليل: كل نص في إطار رفيع مستقيم */
    /* في الورقة: الآيات، والأحاديث القصيرة؛ والقصص والنصوص الطويلة تبقى في كتاب الطالب */
    const evAll = (p.v || []).map(v => ({ q: 1, t: v.t, s: v.l })).concat((p.h || []).filter(h => h.t.length <= 340 && !/^(?:قصة|موقف)/.test(h.s || '')).map(h => ({ q: 0, t: h.t, s: h.s })));
    const ev = evAll.slice(0, 5), evMore = (p.v || []).length + (p.h || []).length - ev.length;
    ev.forEach((e, i) => {
      const it = [], xr = W - Mg, pad = 16; let y0 = 0;
      if (!i) { label(it, 'الدليل', 'mushaf-stand', xr, 22); y0 = 36; }
      const z = e.q ? (two ? 21 : 19) : 15.5, lh = e.q ? (two ? 40 : 37) : 28, lines = rich(e.t, e.q ? z / 1.14 : z, 400, CW - 2 * pad, !!e.q);
      let y = y0 + (e.q ? 36 : 30); y = put(it, lines, xr - pad, y, e.q ? z / 1.14 : z, e.q ? lh - 10 : lh, 'ink', 400); y -= e.q ? 14 : 8;
      wrap(e.s, 13, 400, CW - 2 * pad, 2).forEach(ln => { it.push({ k: 't', x: xr - pad, y, s: ln, z: 13, c: 'ink2', a: 's' }); y += 20; });
      it.splice(i ? 0 : 2, 0, { k: 'r', x: Mg, y: y0, w: CW, h: y - y0 - 4, rx: 8, st: 'line', sw: 1.2, fl: 'paper' });
      if (i === ev.length - 1 && evMore > 0) { it.push({ k: 't', x: xr, y: y + 18, s: 'وبقية نصوص الدرس في كتابي', z: 13.5, hand: 1, c: 'ink2', a: 's' }); y += 24; }
      rows.push({ h: y - 4, it });
    });
    /* القيمة، وأسئلة أراجع بها */
    const value = (xr, w) => {
      const it = []; label(it, 'القيمة', 'gem', xr, 22); let y = 22;
      wrap(p.val.n, 16, 700, w - 100, 2).forEach((ln, i) => { it.push({ k: 't', x: xr - 34 - tw('القيمة', 15, 400, 1) - 12, y: y + i * 24, s: ln, z: 16, w: 700, c: 'ink', a: 's' }); if (i) y += 24; });
      y += 32; p.val.b.forEach(b => { it.push({ k: 'p', d: frame(xr - 15, y - 13, 14, 14, 3, J(.8)), st: 'pen', sw: 1.6, fl: 'none' }); y = put(it, rich(b, 14.5, 400, w - 26), xr - 26, y, 14.5, 25, 'ink', 400) + 5; });
      return { h: y - 14, it };
    };
    const asks = (p.ex && p.ex.length ? p.ex : p.qs || []).slice(0, 3);
    const ask = (xr, w) => {
      const it = []; label(it, 'أسأل نفسي', 'question', xr, 22); let y = 54;
      asks.forEach((x, i) => { it.push({ k: 't', x: xr - 2, y, s: String(i + 1), z: 15, w: 700, c: 'penink', a: 's' }); y = put(it, rich(x.q, 14.5, 400, w - 26), xr - 26, y, 14.5, 25, 'ink', 400) + 7; });
      return { h: y - 16, it };
    };
    const hasV = p.val && p.val.b.length, hasA = asks.length;
    if (two && hasV && hasA) { const A = value(W - Mg, colW), B = ask(W - Mg - colW - gap, colW); rows.push({ h: Math.max(A.h, B.h), it: A.it.concat(B.it) }); }
    else { if (hasV) { const A = value(W - Mg, CW); rows.push(A); } if (hasA) { const B = ask(W - Mg, CW); rows.push(B); } }
    return { w: W, rows, title: l.t, gap: two ? 26 : 22, bottom: two ? 36 : 20 };
  };
  M.scene = function (o, q) { const r = M.rows(o, q), groups = []; let y = 0; r.rows.forEach(x => { groups.push({ y, it: x.it }); y += x.h + r.gap; }); return { w: r.w, h: Math.round(y - r.gap + r.bottom), groups, title: r.title }; };
  M.pages = function (o, q) {        // صفحات A4: لا يُقسم صفّ بين صفحتين
    const r = M.rows(o, Object.assign({}, q, { W: 794 })), PH = 1123, pages = []; let cur = [], y = 0;
    r.rows.forEach(x => { if (cur.length && y + x.h > PH - 40) { pages.push(cur); cur = []; y = 44; } cur.push({ y, it: x.it }); y += x.h + r.gap; });
    if (cur.length) pages.push(cur);
    return pages.map((g, i) => ({ w: 794, h: PH, groups: g, title: r.title, no: pages.length > 1 ? (i + 1) + ' / ' + pages.length : '' }));
  };
  M.svg = function (sc) { const IC = ST.icons(); return '<svg class="sh" viewBox="0 0 ' + sc.w + ' ' + sc.h + '" width="' + sc.w + '" height="' + sc.h + '" role="group" aria-label="ملخص درس ' + esc(sc.title) + '">' + sc.groups.map(g => '<g transform="translate(0 ' + f1(g.y) + ')">' + g.it.map(x => U.el(x, IC)).join('') + '</g>').join('') + '</svg>'; };
  M.canvas = async function (sc, scale) {
    const cv = document.createElement('canvas'); cv.width = Math.round(sc.w * scale); cv.height = Math.round(sc.h * scale);
    const ctx = cv.getContext('2d'); ctx.scale(scale, scale); ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, sc.w, sc.h);
    for (const g of sc.groups) { ctx.save(); ctx.translate(0, g.y); await U.paintItems(ctx, g.it); ctx.restore(); }
    if (sc.no) { ctx.font = U.FONT(12, 400); ctx.fillStyle = U.COL.ink2; ctx.direction = 'ltr'; ctx.textAlign = 'center'; ctx.fillText(sc.no, sc.w / 2, sc.h - 16); }
    return cv;
  };
  M.export = async function (pids, fmt, prog) {
    await M.ready(); const D = ST.D(), opt = pid => ({ grade: ST.GR[S.g] });
    const jobs = pids.map(pid => D.part[pid]).filter(Boolean).map(o => ({ name: ST.fname('ملخص ' + o.l.t + (o.l.parts.length > 1 ? ' ' + (o.i + 1) : '')), draw: async page => { if (!page) return M.canvas(M.scene(o, Object.assign({ W: 794 }, opt())), 2); const out = []; for (const pg of M.pages(o, opt())) out.push(await M.canvas(pg, 2)); return out; } }));
    return T.save(jobs, fmt, prog, 'ملخصات الدروس');
  };
  M.exportDialog = function (pids) {
    const n = pids.length;
    const d = ST.dialog('<h2>أحمّل ' + ST.cnt(n, 'الملخّص', 'الملخّصين', 'ملخصات', 'ملخّصًا') + '</h2><fieldset><legend>الصيغة</legend><label class="opt"><input type="radio" name="fmt" value="pdf" checked><span><b>ملف PDF</b><small>صفحات A4 في ملف واحد، جاهز للطباعة</small></span></label><label class="opt"><input type="radio" name="fmt" value="png"><span><b>صور PNG</b><small>صورة طويلة لكل ملخّص' + (n > 4 ? '؛ قد يسأل المتصفح عن إذن تنزيل ملفات عدة' : '') + '</small></span></label></fieldset>' +
      '<div class="prog" hidden><i></i></div><p id="expMsg" role="status" style="font-size:15px;color:var(--ink2)"></p><div class="acts"><button class="btn sec sm" data-x>أغلق</button><button class="btn pri sm" data-go>' + ST.ic('download') + 'أحمّل</button></div>');
    d.addEventListener('click', async e => {
      if (e.target.closest('[data-x]')) return d.close();
      const go = e.target.closest('[data-go]'); if (!go || go.disabled) return;
      const fmt = $('input[name=fmt]:checked', d).value, bar = $('.prog', d), msg = $('#expMsg', d); go.disabled = true; bar.hidden = false; msg.textContent = 'أجهّز الملخصات…';
      try { const k = await M.export(pids, fmt, f => { $('i', bar).style.width = Math.round(f * 100) + '%'; }); msg.textContent = 'تمّ: ' + (fmt === 'pdf' ? 'ملف PDF فيه ' + ST.cnt(k, 'صفحة واحدة', 'صفحتان', 'صفحات', 'صفحة') : ST.cnt(k, 'صورة واحدة', 'صورتان', 'صور', 'صورة')) + '. أجده في تنزيلات جهازي.'; }
      catch (err) { msg.textContent = 'تعذّر التجهيز. أتحقق من الاتصال ثم أعيد المحاولة.'; }
      go.disabled = false;
    });
  };

  /* ---------- «الخلاصة» في حقيبة الدرس: الورقة المرسومة، أو النص وحده ---------- */
  M.mount = async function (pane, o) {
    const text = !!S.sumText;
    pane.innerHTML = '<div class="treebar"><div class="chips" role="group" aria-label="طريقة العرض"><button class="chip" data-v="0" aria-pressed="' + !text + '">الملخّص المرسوم</button><button class="chip" data-v="1" aria-pressed="' + text + '">النص وحده</button></div><button class="btn sec sm" id="smDl">' + ST.ic('download') + 'أحمّله</button></div><div id="smBody"></div>';
    const body = $('#smBody', pane); let W0 = 0, ro = null;
    const draw = () => { const W = Math.max(300, body.clientWidth - 2); if (Math.abs(W - W0) < 8) return; W0 = W; const box = $('.sumbox', body); if (box) box.innerHTML = M.svg(M.scene(o, { W: Math.min(W - 12, 860), grade: ST.GR[S.g] })); };
    const show = async () => {
      if (ro) { ro.disconnect(); ro = null; } W0 = 0;
      if (S.sumText) { ST.bag.sumText(body, o); return; }
      body.innerHTML = '<div class="treebox sumbox"></div><div class="blk" style="display:flex;flex-wrap:wrap;gap:10px"><a class="btn pri" href="#/bag/' + o.l.id + '/tree/' + (o.i + 1) + '">' + ST.ic('idea-tree') + 'أفتح الشجيرة</a><a class="btn sec" href="#/bag/' + o.l.id + '/prac/' + (o.i + 1) + '">أتدرّب</a></div>';
      await M.ready(); draw(); let t0 = 0; ro = new ResizeObserver(() => { clearTimeout(t0); t0 = setTimeout(draw, 140); }); ro.observe(body);
    };
    pane.addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (b) { S.sumText = b.dataset.v === '1'; ST.save(); $$('[data-v]', pane).forEach(x => x.setAttribute('aria-pressed', x === b)); show(); } });
    $('#smDl', pane).onclick = () => M.exportDialog([o.p.id]);
    ST._leave = () => { if (ro) ro.disconnect(); };
    show();
  };

  /* ---------- المعرضان: الشجيرات، والملخصات ---------- */
  const pageThumb = (o) => {
    const n = o.p.ax.length, IC = ST.icons(), ic = IC[ST.domIc(o.l.dom)] || IC.idea; let s = '<svg viewBox="0 0 100 120" width="100" height="120" class="sh" aria-hidden="true"><rect x="12" y="6" width="76" height="108" rx="4" class="c-line f-paper" stroke-width="1.4"/><path d="M15 13L37 11L36 16L38 21L14 23L16 18Z" class="f-pen"/><path d="M82 30H44" class="c-ink f-none" stroke-width="3" stroke-linecap="round"/><rect x="18" y="38" width="64" height="15" rx="4" class="c-pen f-tint" stroke-width="1.2"/>';
    s += '<svg x="62" y="9" width="20" height="20" viewBox="0 0 ' + ic[0] + ' ' + ic[0] + '" class="f-pen">' + ic[1] + '</svg>';
    for (let k = 0; k < Math.min(n, 6); k++) { const col = k % 2, row = Math.floor(k / 2), x = col ? 46 : 82, y = 64 + row * 17, t = Math.min(3, o.p.ax[k].tw.length + 1); s += '<circle cx="' + (x - 2) + '" cy="' + y + '" r="2.6" class="c-pen f-paper" stroke-width="1.2"/>'; for (let i = 0; i < t; i++) s += '<path d="M' + (x - 8) + ' ' + (y + i * 4) + 'h-' + (22 - i * 5) + '" class="c-line f-none" stroke-width="1.6" stroke-linecap="round"/>'; }
    return s + '</svg>';
  };
  const gallery = kind => () => {
    const D = ST.D(), Tr = S.tree || {}, f = ST._tf || 'all', tree = kind === 'tree', cards = [];
    D.lessons.forEach(l => l.parts.forEach((p, i) => { const ripe = !!(Tr[p.id] && Tr[p.id].ripe); cards.push('<label class="thumb" data-s="' + l.s + '"><input type="checkbox" value="' + p.id + '" aria-label="أختار ' + (tree ? 'شجيرة ' : 'ملخّص ') + esc(l.t) + esc(ST.partLabel(l, i)) + '">' + (tree ? T.thumb({ l, p, i }, ripe) : pageThumb({ l, p, i })) + '<b>' + esc(l.t) + '</b><small>' + (l.parts.length > 1 ? 'الجزء ' + (i + 1) + ' · ' : '') + (tree && ripe ? 'ناضجة' : esc(l.dom)) + '</small><a href="#/bag/' + l.id + '/' + (tree ? 'tree' : 'sum') + '/' + (i + 1) + '">' + (tree ? 'أفتحها' : 'أفتحه') + '</a></label>'); }));
    return {
      title: tree ? 'الشجيرات' : 'الملخصات',
      html: '<section class="sec"><div class="wrap"><p class="eyebrow">الصف ' + ST.GR[S.g] + ' · الفصل الدراسي الأول</p><h1 class="h1" style="font-size:clamp(32px,6vw,54px)"><span class="ul">' + (tree ? 'الشجيرات' : 'الملخصات') + '</span></h1><p class="lead" style="margin-bottom:22px">' + (tree ? 'لكل درس شجيرة تجمع محاوره ومفاتيحه. أفتحها لأراجع وأختبر نفسي، أو أختار ما أشاء وأحمّله PDF أو صورًا.' : 'لكل درس ورقة مذاكرة مرسومة: فكرته الكبرى، ومفاتيحه، ومحاوره بنقاطها، ودليله، وقيمته. أفتحها، أو أختار ما أشاء وأحمّله PDF أو صورًا.') + '</p>' +
        '<div class="bar"><div class="chips" role="group" aria-label="المادة">' + [['all', 'الكل'], ['i', 'التربية الإسلامية'], ['q', 'القرآن الكريم']].map(x => '<button class="chip" aria-pressed="' + (f === x[0]) + '" data-f="' + x[0] + '">' + x[1] + '</button>').join('') + '</div><button class="btn sec sm" id="selAll">أختار الظاهر كله</button><button class="btn qt sm" id="selNone">ألغي الاختيار</button></div>' +
        '<div class="thumbs">' + cards.join('') + '</div><div class="dl" id="dlBar" hidden><b id="dlN"></b><span class="sp"><button class="btn pri sm" id="dlGo">' + ST.ic('download') + 'أحمّل المختار</button></span></div></div></section>',
      init(root) {
        const one = tree ? ['شجيرة واحدة', 'شجيرتين', 'شجيرات', 'شجيرة'] : ['ملخّصًا واحدًا', 'ملخّصين', 'ملخصات', 'ملخّصًا'];
        const upd = () => { const n = $$('.thumb input:checked', root).length; $('#dlBar', root).hidden = !n; $('#dlN', root).textContent = n ? 'اخترتُ ' + ST.cnt(n, one[0], one[1], one[2], one[3]) : ''; };
        const flt = () => { const ff = ST._tf || 'all'; $$('.thumb', root).forEach(t => { t.hidden = !(ff === 'all' || t.dataset.s === ff); }); };
        root.addEventListener('change', upd);
        root.addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (b) { ST._tf = b.dataset.f; $$('[data-f]', root).forEach(x => x.setAttribute('aria-pressed', x === b)); flt(); } });
        $('#selAll', root).onclick = () => { $$('.thumb:not([hidden]) input', root).forEach(i => { i.checked = true; }); upd(); };
        $('#selNone', root).onclick = () => { $$('.thumb input', root).forEach(i => { i.checked = false; }); upd(); };
        $('#dlGo', root).onclick = () => { const ids = $$('.thumb input:checked', root).map(i => i.value); if (tree) T.exportDialog(ids); else M.exportDialog(ids); };
        flt(); upd();
      }
    };
  };
  ST.views.trees = gallery('tree');
  ST.views.sums = gallery('sum');
})();
