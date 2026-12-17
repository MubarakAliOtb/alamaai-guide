/* «دليل الطالب الألمعي» — الشجيرات: خريطة لكل جزء من الدرس، تُرسم من بياناته.
   الجذور دليل الدرس، والساق عنوانه، والأغصان محاوره (ومع كل محور مفتاحه وأيقونته ونقاطه القصيرة)، والثمرة قيمته.
   مبادئ التذكّر المعتمدة: محاور قليلة في اللحظة الواحدة، وكلمة مع رمز (الترميز المزدوج)، ولغة بصرية ثابتة في كل الدروس، وكشف متدرّج، واسترجاع قبل الكشف.
   المشهد يُحسب مرة (scene) ويُرسم مرتين: SVG على الشاشة (يتبع الوضع الليلي)، ولوحة Canvas للتنزيل (PNG و PDF) بلا شعار ولا اسم.
   لا يدخل الرسمَ نص قرآني ولا حديث: الأغصان عبارات قصيرة يختارها ملف البناء، والدليل يُذكر بمرجعه ويُقرأ نصه في «الخلاصة». */
(function () {
  'use strict';
  const ST = window.ST, esc = ST.esc, $ = ST.$, $$ = ST.$$, S = ST.S, T = ST.tree = {};

  function rng(seed) { let h = 2166136261; for (const c of String(seed)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } let a = h >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const mc = document.createElement('canvas').getContext('2d');
  const FONT = (z, w, hand) => (w || 400) + ' ' + z + 'px ' + (hand === 'q' ? '"Hafs","Sym",serif' : (hand ? '"Playpen Sans Arabic","Alm Sans Arabic"' : '"Alm Sans Arabic","Sym"') + ',sans-serif');
  const tw = (s, z, w, hand) => { mc.font = FONT(z, w, hand); return mc.measureText(s).width; };
  function wrap(str, z, w, maxW, maxL) {
    const ws = String(str).split(/\s+/), out = []; let cur = '';
    ws.forEach(x => { const t = cur ? cur + ' ' + x : x; if (!cur || tw(t, z, w) <= maxW) cur = t; else { out.push(cur); cur = x; } });
    if (cur) out.push(cur);
    if (maxL && out.length > maxL) { out.length = maxL; let l = out[maxL - 1]; while (l.indexOf(' ') > 0 && tw(l + '…', z, w) > maxW) l = l.replace(/\s*\S+$/, ''); out[maxL - 1] = l + '…'; }
    return out;
  }
  const f1 = n => (Math.round(n * 10) / 10);
  function smooth(p) { let d = 'M' + f1(p[0][0]) + ' ' + f1(p[0][1]); for (let i = 0; i < p.length - 1; i++) { const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c; d += 'C' + f1(b[0] + (c[0] - a[0]) / 6) + ' ' + f1(b[1] + (c[1] - a[1]) / 6) + ' ' + f1(c[0] - (e[0] - b[0]) / 6) + ' ' + f1(c[1] - (e[1] - b[1]) / 6) + ' ' + f1(c[0]) + ' ' + f1(c[1]); } return d; }
  function leaf(x, y, len, ang) { const c = Math.cos(ang), s = Math.sin(ang), P = (u, v) => f1(x + u * c - v * s) + ' ' + f1(y + u * s + v * c); return 'M' + P(0, 0) + 'C' + P(len * .28, -len * .42) + ' ' + P(len * .78, -len * .3) + ' ' + P(len, 0) + 'C' + P(len * .78, len * .3) + ' ' + P(len * .28, len * .42) + ' ' + P(0, 0) + 'Z'; }
  T.ready = () => Promise.all([document.fonts.load('700 20px "Alm Sans Arabic"', 'شجيرة'), document.fonts.load('400 16px "Alm Sans Arabic"', 'شجيرة'), document.fonts.load('400 14px "Playpen Sans Arabic"', 'شجيرة'), document.fonts.load('400 16px "Sym"', '\uFDFA')]).catch(() => { });
  const evRefs = p => { const out = []; (p.v || []).forEach(v => { const t = String(v.l || '').split(/ — | \(/)[0].trim(); if (t && out.indexOf(t) < 0) out.push(t); }); (p.h || []).forEach(h => { const t = String(h.s || '').split(/،| — /)[0].trim(); if (t && out.indexOf(t) < 0) out.push(t); }); return out; };

  /* ---------- المشهد ---------- */
  T.scene = function (o, q) {
    q = q || {}; const p = o.p, l = o.l, W = Math.max(300, Math.round(q.W || 794)), side = W < 600, M = side ? 14 : 34, mode = q.mode || 'view';
    const R = rng(p.id), J = a => (R() * 2 - 1) * a, base = [], blocks = [], top = [], G = q.grow ? 1 : 0;
    const isOpen = k => q.open === 'all' || !!(q.open && q.open.has && q.open.has(k));
    const shown = k => mode === 'view' || (mode === 'quiz' && !!(q.revealed && q.revealed.has(k)));
    const UI = (q.userIc || {});
    let y = side ? 26 : 36;
    const cap = [q.cap || (q.grade ? 'الصف ' + q.grade : ''), q.cap ? '' : l.dom, q.cap ? '' : p.pg, l.parts.length > 1 ? 'الجزء ' + (o.i + 1) + ' من ' + l.parts.length : ''].filter(Boolean).join(' · ');
    if (cap) top.push({ k: 't', x: W / 2, y, s: cap, z: 13, c: 'ink2', a: 'm' });
    y += side ? 32 : 40;
    const tz = side ? 21 : 27;
    wrap(l.t, tz, 700, W - 2 * M, 3).forEach(ln => { top.push({ k: 't', x: W / 2, y, s: ln, z: tz, w: 700, c: 'ink', a: 'm' }); y += Math.round(tz * 1.5); });
    const sx = side ? W - 26 : Math.round(W / 2), val = p.val && p.val.n;
    y -= 8;
    if (!side && val) {
      const lw = tw('القيمة', 14, 400, 1), vl = wrap(val, 16, 700, W - 2 * M - lw - 14, 2);
      vl.forEach((ln, i) => { const vw = tw(ln, 16, 700), tot = (i ? 0 : lw + 10) + vw, xr = W / 2 + tot / 2; if (!i) top.push({ k: 't', x: xr, y, s: 'القيمة', z: 14, hand: 1, c: 'penink', a: 's' }); top.push({ k: 't', x: xr - (i ? 0 : lw + 10), y, s: ln, z: 16, w: 700, c: 'ink', a: 's' }); y += 24; });
      y -= 8;
    }
    const yF = y + 22;
    let yv = yF + 5;
    if (side && val) wrap('القيمة: ' + val, 15, 700, W - M - 62, 2).forEach(ln => { top.push({ k: 't', x: sx - 24, y: yv, s: ln, z: 15, w: 700, c: 'ink', a: 's' }); yv += 22; });
    const gap = 30, bw = side ? (W - M - 90) : (W / 2 - M - gap);
    let yR = yF + 52, yL = yF + 52, yS = Math.max(yF + 34, yv + 8), lastYb = -99; const junc = [];
    p.ax.forEach((a, k) => {
      const right = !side && k % 2 === 0, dir = right ? 1 : -1, it = [], sh = shown(k);
      const yb = side ? yS : Math.max(right ? yR : yL, lastYb + 40);
      const d0 = G ? .5 + k * .16 : 0, pop = (x, dd) => { if (G) { x.an = 'pp'; x.dl = d0 + .2 + (dd || 0); } else if (q.fresh === k && x.tw) { x.an = 'pp'; x.dl = (dd || 0); } return x; };
      let xr, wmax, jy, hx0, hx1, hy0;
      const icn = UI[k] || a.ic;
      if (side) {
        jy = yb + 22; const jx = sx + J(2); junc.push([jx, jy]);
        it.push({ k: 'p', d: 'M' + f1(jx) + ' ' + f1(jy + 4) + 'Q' + f1(sx - 12) + ' ' + f1(jy + 5) + ' ' + f1(sx - 24) + ' ' + f1(jy - 3), st: 'pen', sw: 3.5, an: G ? 'dr' : '', d0, t: .45 });
        it.push(pop({ k: 'i', n: icn, x: sx - 58, y: yb + 2, z: 32, c: 'pen' }));
        it.push({ k: 'c', x: jx, y: jy, r: 10, st: 'pen', sw: 2, fl: 'paper' }); it.push({ k: 't', x: jx, y: jy + 4.5, s: String(k + 1), z: 12.5, w: 700, c: 'penink', a: 'm' });
        xr = sx - 66; wmax = xr - M; hx0 = M - 4; hx1 = W - 4; hy0 = yb - 4;
      } else {
        jy = yb + 30; const jx = sx + J(3), xi = sx + dir * gap, xo = right ? W - M : M; junc.push([jx, jy]);
        it.push({ k: 'p', d: 'M' + f1(jx) + ' ' + f1(jy) + 'C' + f1(sx + dir * 22) + ' ' + f1(jy) + ' ' + f1(xi - dir * 8) + ' ' + f1(yb + 2) + ' ' + f1(xi + dir * 12) + ' ' + f1(yb) + 'Q' + f1((xi + xo) / 2) + ' ' + f1(yb + J(5)) + ' ' + f1(xo - dir * 26) + ' ' + f1(yb + J(2)), st: 'pen', sw: 3.5, an: G ? 'dr' : '', d0, t: .7 });
        it.push({ k: 'p', d: leaf(xi + dir * 26, yb - 1, 17, right ? -1.05 : -2.1), st: 'pen', sw: 1.8, fl: 'tint' });
        it.push(pop({ k: 'i', n: icn, x: right ? xo - 38 : xo + 2, y: yb - 34, z: 36, c: 'pen' }));
        it.push({ k: 'c', x: jx, y: jy, r: 11, st: 'pen', sw: 2, fl: 'paper' }); it.push({ k: 't', x: jx, y: jy + 4.5, s: String(k + 1), z: 13, w: 700, c: 'penink', a: 'm' });
        xr = right ? xo : xi - 6; wmax = bw - 10; hx0 = right ? xi - 4 : xo - 6; hx1 = right ? xo + 6 : xi + 4; hy0 = yb - 38;
      }
      let yy = yb + (side ? 22 : 28);
      const nz = side ? 16 : 17;
      wrap(a.n, nz, 700, side ? wmax : wmax - 4, 3).forEach(ln => { it.push(pop({ k: 't', x: xr, y: yy, s: ln, z: nz, w: 700, c: 'ink', a: 's' })); yy += 25; });
      yy -= 12;
      if (a.key) {
        const txt = sh ? a.key : 'المفتاح', hide = !sh, kz = 14.5, cw = Math.min(wmax, Math.max(74, tw(txt, kz, 700, hide) + 28));
        const kl = sh && tw(txt, kz, 700) + 28 > wmax ? wrap(txt, kz, 700, wmax - 28, 1)[0] : txt;
        it.push(pop({ k: 'r', x: xr - cw, y: yy, w: cw, h: 29, rx: 14.5, st: hide ? 'line' : 'pen', sw: 1.6, fl: 'none', dash: hide ? '4 5' : '' }));
        if (mode !== 'blank') it.push(pop({ k: 't', x: xr - cw / 2, y: yy + 19.5, s: hide ? 'المفتاح؟' : kl, z: hide ? 13 : kz, w: hide ? 400 : 700, hand: hide ? 1 : 0, c: hide ? 'ink2' : 'penink', a: 'm' }));
        yy += 29 + 12;
      } else yy += 6;
      const n = a.tw.length, more = a.more || 0;
      if (mode === 'view' && !isOpen(k)) {
        if (n || more) { it.push(pop({ k: 't', x: xr, y: yy + 10, s: (n ? ST.cnt(n, 'نقطة واحدة', 'نقطتان', 'نقاط', 'نقطة') : 'التفاصيل') + ' · أفتحها', z: 13.5, hand: 1, c: 'penink', a: 's' })); yy += 24; }
      } else if (sh) {
        a.tw.forEach((t, i) => {
          const ls = wrap(t, 14.5, 400, wmax - 22, 2);
          it.push(pop({ k: 'p', d: leaf(xr - 1, yy + 9, 11, Math.PI - .25), st: 'pen', sw: 1.4, fl: 'tint', tw: 1 }, i * .07));
          ls.forEach((ln, j) => it.push(pop({ k: 't', x: xr - 20, y: yy + 14 + j * 22, s: ln, z: 14.5, c: 'ink', a: 's', tw: 1 }, i * .07)));
          yy += ls.length * 22 + 7;
        });
        if (more && mode === 'view') { it.push(pop({ k: 't', x: xr - 20, y: yy + 12, s: (more === 1 ? 'ونقطة أخرى' : 'و' + more + ' أخرى') + ' في الخلاصة', z: 13, hand: 1, c: 'ink2', a: 's', tw: 1 }, n * .07)); yy += 24; }
      } else {
        for (let i = 0; i < Math.max(n, 1); i++) {
          const len = Math.min(wmax - 26, wmax * (.42 + R() * .4));
          it.push({ k: 'p', d: leaf(xr - 1, yy + 9, 11, Math.PI - .25), st: 'line', sw: 1.4, fl: 'none' });
          it.push({ k: 'p', d: 'M' + f1(xr - 20) + ' ' + f1(yy + 15) + 'H' + f1(xr - 20 - len), st: 'line', sw: 1.4, dash: '2 6' });
          yy += mode === 'blank' ? 32 : 27;
        }
      }
      const hEnd = yy + 6;
      blocks.push({ k, it, hit: { x: hx0, y: hy0, w: hx1 - hx0, h: hEnd - hy0 }, label: a.n });
      if (side) yS = hEnd + 20; else if (right) yR = hEnd + 46; else yL = hEnd + 46;
      lastYb = yb;
    });
    const yEnd = Math.max(side ? yS - 8 : Math.max(yR, yL) - 34, yF + 80), yG = yEnd + 10;
    /* الساق والأرض والجذور والثمرة */
    const pts = [[sx, yF + 13]].concat(junc.sort((a, b) => a[1] - b[1])); if (yG - pts[pts.length - 1][1] > 90) pts.push([sx + J(4), (yG + pts[pts.length - 1][1]) / 2]); pts.push([sx, yG]);
    base.push({ k: 'p', d: smooth(pts), st: 'pen', sw: side ? 5 : 6, an: G ? 'dr' : '', d0: 0, t: 1.0 });
    const gl = []; for (let x = M; x <= W - M; x += 64) gl.push([x, yG + J(1.6)]); gl.push([W - M, yG]);
    base.unshift({ k: 'p', d: smooth(gl), st: 'line', sw: 1.6 });
    [[-6, 14, -22, 16, -32, 30], [2, 16, 5, 24, 2, 38], [8, 12, 20, 18, 30, 28]].forEach((r, i) => { if (side && i === 2) return; base.push({ k: 'p', d: 'M' + sx + ' ' + f1(yG) + 'C' + f1(sx + r[0]) + ' ' + f1(yG + r[1]) + ' ' + f1(sx + r[2]) + ' ' + f1(yG + r[3]) + ' ' + f1(sx + r[4]) + ' ' + f1(yG + r[5]), st: 'pen', sw: 3, an: G ? 'dr' : '', d0: .15 + i * .08, t: .5 }); });
    const fr = { k: 'c', x: sx, y: yF, r: 14, st: 'pen', sw: 2.5, fl: q.ripe ? 'amber' : 'paper' }; if (G) { fr.an = 'pp'; fr.dl = .6 + p.ax.length * .16; }
    top.push({ k: 'p', d: leaf(sx + 3, yF - 12, 17, -.85), st: 'pen', sw: 1.8, fl: 'tint' }); top.push(fr);
    let ye = yG + (side ? 26 : 60); const refs = q.refs || evRefs(p);
    if (refs.length) {
      const ex = side ? sx - 46 : W / 2, ea = side ? 's' : 'm';
      top.push({ k: 't', x: ex, y: ye, s: 'الدليل', z: 14, hand: 1, c: 'penink', a: ea }); ye += 23;
      refs.slice(0, 3).forEach(t => { wrap(t, 14, 400, W - 2 * M - (side ? 50 : 0), 1).forEach(ln => { top.push({ k: 't', x: ex, y: ye, s: ln, z: 14, c: 'ink2', a: ea }); ye += 22; }); });
      if (refs.length > 3) { top.push({ k: 't', x: ex, y: ye, s: (refs.length === 4 ? 'ودليل آخر' : 'و' + (refs.length - 3) + ' أخرى') + ' في الخلاصة', z: 13, hand: 1, c: 'ink2', a: ea }); ye += 22; }
      ye -= 8;
    } else ye = yG + 44;
    return { w: W, h: Math.round(ye + (side ? 14 : 26)), base, blocks, top, title: l.t };
  };

  /* ---------- الرسم على الشاشة (SVG) ---------- */
  const AN = { s: 'start', e: 'end', m: 'middle' };
  function el(x, IC) {
    const an = x.an ? ' ' + x.an : '', sty = x.an ? ' style="--d:' + (x.an === 'dr' ? x.d0 || 0 : x.dl || 0) + 's' + (x.t ? ';--t:' + x.t + 's' : '') + '"' : '';
    if (x.k === 'p') return '<path d="' + x.d + '" class="' + (x.st ? 'c-' + x.st : '') + ' f-' + (x.fl || 'none') + an + '"' + (x.st ? ' stroke-width="' + x.sw + '" stroke-linecap="round" stroke-linejoin="round"' : '') + (x.dash ? ' stroke-dasharray="' + x.dash + '"' : x.an === 'dr' ? ' pathLength="1"' : '') + sty + '/>';
    if (x.k === 't') return '<text x="' + f1(x.x) + '" y="' + f1(x.y) + '" class="f-' + x.c + (x.fam === 'q' ? ' qf' : x.hand ? ' hd' : '') + an + '" font-size="' + f1(x.z) + '" font-weight="' + (x.w || 400) + '" text-anchor="' + AN[x.a] + '" direction="rtl"' + (x.rot ? ' transform="rotate(' + x.rot + ' ' + f1(x.x) + ' ' + f1(x.y) + ')"' : '') + sty + '>' + esc(x.s) + '</text>';
    if (x.k === 'c') return '<circle cx="' + f1(x.x) + '" cy="' + f1(x.y) + '" r="' + x.r + '" class="c-' + x.st + ' f-' + x.fl + an + '" stroke-width="' + x.sw + '"' + sty + '/>';
    if (x.k === 'r') return '<rect x="' + f1(x.x) + '" y="' + f1(x.y) + '" width="' + f1(x.w) + '" height="' + x.h + '" rx="' + x.rx + '" class="c-' + x.st + ' f-' + x.fl + an + '" stroke-width="' + x.sw + '"' + (x.dash ? ' stroke-dasharray="' + x.dash + '"' : '') + sty + '/>';
    if (x.k === 'i') { const i = IC[x.n] || IC.idea; return i ? '<svg x="' + f1(x.x) + '" y="' + f1(x.y) + '" width="' + x.z + '" height="' + x.z + '" viewBox="0 0 ' + i[0] + ' ' + i[0] + '" class="f-' + x.c + an + '"' + sty + '>' + i[1] + '</svg>' : ''; }
    return '';
  }
  T.svg = function (sc, q) {
    q = q || {}; const IC = ST.icons();
    let s = '<svg class="sh' + (q.cur != null && q.cur >= 0 ? ' focus' : '') + '" viewBox="0 0 ' + sc.w + ' ' + sc.h + '" width="' + sc.w + '" height="' + sc.h + '" role="group" aria-label="شجيرة درس ' + esc(sc.title) + '">';
    s += sc.base.map(x => el(x, IC)).join('');
    sc.blocks.forEach(b => {
      s += '<g class="b' + (q.cur === b.k ? ' cur' : '') + '" data-b="' + b.k + '">' + b.it.map(x => el(x, IC)).join('');
      if (!q.static) s += '<rect class="hit" x="' + f1(b.hit.x) + '" y="' + f1(b.hit.y) + '" width="' + f1(b.hit.w) + '" height="' + f1(b.hit.h) + '" rx="8" tabindex="0" role="button" data-b="' + b.k + '" aria-label="المحور ' + (b.k + 1) + ': ' + esc(b.label) + '"' + (q.open ? ' aria-expanded="' + (q.open === 'all' || q.open.has(b.k)) + '"' : '') + '/>';
      s += '</g>';
    });
    return s + sc.top.map(x => el(x, IC)).join('') + '</svg>';
  };

  /* ---------- الرسم للتنزيل (Canvas): ورق أبيض وألوان النهار، بلا شعار ولا اسم ---------- */
  const COL = { pen: '#3B55FF', penink: '#1E33D8', ink: '#15161C', ink2: '#565A6B', tint: '#EDF0FF', paper: '#FFFFFF', amber: '#FFB627', amberon: '#1A1200', line: '#B5B1A8', none: null };
  const icImg = {};
  function iconImage(n, c) {
    const k = n + c; if (icImg[k]) return icImg[k];
    const i = ST.icons()[n] || ST.icons().idea;
    return icImg[k] = new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + i[0] + ' ' + i[0] + '" width="144" height="144" fill="' + c + '">' + i[1] + '</svg>'); });
  }
  const paint = (ctx, sc) => paintItems(ctx, sc.base.concat([].concat.apply([], sc.blocks.map(b => b.it)), sc.top));
  async function paintItems(ctx, all) {
    const imgs = {}; await Promise.all(all.filter(x => x.k === 'i').map(async x => { imgs[x.n + x.c] = await iconImage(x.n, COL[x.c]); }));
    ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.direction = 'rtl'; ctx.textBaseline = 'alphabetic';
    all.forEach(x => {
      ctx.setLineDash(x.dash ? x.dash.split(' ').map(Number) : []);
      if (x.k === 'p') { const p = new Path2D(x.d); if (x.fl && COL[x.fl]) { ctx.fillStyle = COL[x.fl]; ctx.fill(p); } if (x.st) { ctx.strokeStyle = COL[x.st]; ctx.lineWidth = x.sw; ctx.stroke(p); } }
      else if (x.k === 't') { ctx.font = FONT(x.z, x.w, x.fam === 'q' ? 'q' : x.hand); ctx.fillStyle = COL[x.c]; ctx.textAlign = x.a === 'm' ? 'center' : x.a === 's' ? 'start' : 'end'; if (x.rot) { ctx.save(); ctx.translate(x.x, x.y); ctx.rotate(x.rot * Math.PI / 180); ctx.fillText(x.s, 0, 0); ctx.restore(); } else ctx.fillText(x.s, x.x, x.y); }
      else if (x.k === 'c') { ctx.beginPath(); ctx.arc(x.x, x.y, x.r, 0, Math.PI * 2); if (COL[x.fl]) { ctx.fillStyle = COL[x.fl]; ctx.fill(); } ctx.strokeStyle = COL[x.st]; ctx.lineWidth = x.sw; ctx.stroke(); }
      else if (x.k === 'r') { ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x.x, x.y, x.w, x.h, x.rx); else ctx.rect(x.x, x.y, x.w, x.h); if (COL[x.fl]) { ctx.fillStyle = COL[x.fl]; ctx.fill(); } ctx.strokeStyle = COL[x.st]; ctx.lineWidth = x.sw; ctx.stroke(); }
      else if (x.k === 'i') { const im = imgs[x.n + x.c]; if (im) ctx.drawImage(im, x.x, x.y, x.z, x.z); }
    });
  }
  T.canvas = async function (o, kind, scale, page) {
    await T.ready();
    const sc = T.scene(o, { W: 794, mode: kind === 'blank' ? 'blank' : 'view', open: 'all', grade: ST.GR[S.g], userIc: (S.ic || {})[o.p.id] });
    const H = page ? Math.max(sc.h + 16, 1123) : Math.max(sc.h, 560), cv = document.createElement('canvas'); cv.width = Math.round(sc.w * scale); cv.height = Math.round(H * scale);
    const ctx = cv.getContext('2d'); ctx.scale(scale, scale); ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, sc.w, H);
    if (kind === 'blank') { ctx.font = FONT(13, 400, 1); ctx.fillStyle = COL.ink2; ctx.direction = 'rtl'; ctx.textAlign = 'center'; ctx.fillText('أكتب المفاتيح والنقاط من ذاكرتي، ثم أصحّح من الخلاصة', sc.w / 2, H - 12); }
    if (page && H - sc.h > 170) {        // في صفحة A4: ما بقي من الصفحة سطور لملاحظات الطالب
      ctx.font = FONT(14, 400, 1); ctx.fillStyle = COL.penink; ctx.direction = 'rtl'; ctx.textAlign = 'start'; ctx.fillText('ملاحظاتي', sc.w - 34, sc.h + 34);
      ctx.strokeStyle = COL.line; ctx.lineWidth = 1; ctx.setLineDash([]); for (let y = sc.h + 72; y < H - (kind === 'blank' ? 44 : 30); y += 38) { ctx.beginPath(); ctx.moveTo(34, y); ctx.lineTo(sc.w - 34, y); ctx.stroke(); }
    }
    await paint(ctx, sc); return cv;
  };
  const blobOf = (cv, type, q) => new Promise(r => cv.toBlob(r, type, q));
  let pdfLibP = null;
  const pdfLib = () => pdfLibP || (pdfLibP = new Promise((ok, no) => { if (window.PDFLib) return ok(window.PDFLib); const s = document.createElement('script'); s.src = '../lib/pdf-lib.min.js'; s.onload = () => ok(window.PDFLib); s.onerror = () => { pdfLibP = null; no(new Error('pdf')); }; document.head.appendChild(s); }));
  /* jobs: [{name, draw(page) → لوحة أو لوحات}]؛ PNG صورة لكل لوحة، و PDF صفحة A4 لكل لوحة في ملف واحد */
  T.save = async function (jobs, fmt, prog, title) {
    let n = 0;
    if (fmt === 'png') {
      for (let i = 0; i < jobs.length; i++) { const cvs = [].concat(await jobs[i].draw(false)); for (let k = 0; k < cvs.length; k++) { ST.dl(await blobOf(cvs[k], 'image/png'), jobs[i].name + (cvs.length > 1 ? '-' + (k + 1) : '') + '.png'); n++; await new Promise(r => setTimeout(r, 420)); } prog((i + 1) / jobs.length); }
      return n;
    }
    const L = await pdfLib(), doc = await L.PDFDocument.create(); doc.setTitle(title); doc.setLanguage && doc.setLanguage('ar');
    const PW = 595.28, PH = 841.89, m = 26;
    for (let i = 0; i < jobs.length; i++) {
      const cvs = [].concat(await jobs[i].draw(true));
      for (const cv of cvs) { const b = await blobOf(cv, 'image/jpeg', .93), img = await doc.embedJpg(await b.arrayBuffer()), sc = Math.min((PW - 2 * m) / cv.width, (PH - 2 * m) / cv.height), w = cv.width * sc, h = cv.height * sc, pg = doc.addPage([PW, PH]); pg.drawImage(img, { x: (PW - w) / 2, y: PH - m - h, width: w, height: h }); n++; }
      prog((i + 1) / jobs.length); await new Promise(r => setTimeout(r, 0));
    }
    ST.dl(new Blob([await doc.save()], { type: 'application/pdf' }), (jobs.length === 1 ? jobs[0].name : ST.fname(title + ' الصف ' + ST.GR[S.g])) + '.pdf');
    return n;
  };
  T.export = function (pids, fmt, kind, prog) {
    const D = ST.D(), jobs = []; pids.forEach(pid => { const o = D.part[pid]; if (!o) return; ['full', 'blank'].forEach(k => { if (kind === 'both' || kind === k) jobs.push({ name: ST.fname('شجيرة ' + o.l.t + (o.l.parts.length > 1 ? ' ' + (o.i + 1) : '') + (k === 'blank' ? ' للاختبار الذاتي' : '')), draw: page => T.canvas(o, k, 2, page) }); }); });
    return T.save(jobs, fmt, prog, 'شجيرات الدروس');
  };
  T.u = { rng, tw, wrap, FONT, f1, smooth, leaf, el, COL, paintItems };
  T.exportDialog = function (pids) {
    const n = pids.length;
    const d = ST.dialog('<h2>أحمّل ' + ST.cnt(n, 'الشجيرة', 'الشجيرتين', 'شجيرات', 'شجيرة') + '</h2>' +
      '<fieldset><legend>الصيغة</legend><label class="opt"><input type="radio" name="fmt" value="pdf" checked><span><b>ملف PDF</b><small>صفحة A4 لكل شجيرة في ملف واحد، جاهز للطباعة</small></span></label><label class="opt"><input type="radio" name="fmt" value="png"><span><b>صور PNG</b><small>صورة لكل شجيرة' + (n > 4 ? '؛ قد يسأل المتصفح عن إذن تنزيل ملفات عدة' : '') + '</small></span></label></fieldset>' +
      '<fieldset><legend>النسخة</legend><label class="opt"><input type="radio" name="kind" value="full" checked><span><b>كاملة للمراجعة</b><small>المحاور ومفاتيحها ونقاطها</small></span></label><label class="opt"><input type="radio" name="kind" value="blank"><span><b>فارغة للاختبار الذاتي</b><small>المحاور وحدها، وأكتب المفاتيح والنقاط بيدي</small></span></label><label class="opt"><input type="radio" name="kind" value="both"><span><b>الاثنتان</b><small>الكاملة ثم الفارغة لكل درس</small></span></label></fieldset>' +
      '<div class="prog" hidden><i></i></div><p id="expMsg" role="status" style="font-size:15px;color:var(--ink2)"></p><div class="acts"><button class="btn sec sm" data-x>أغلق</button><button class="btn pri sm" data-go>' + ST.ic('download') + 'أحمّل</button></div>');
    d.addEventListener('click', async e => {
      if (e.target.closest('[data-x]')) return d.close();
      const go = e.target.closest('[data-go]'); if (!go || go.disabled) return;
      const fmt = $('input[name=fmt]:checked', d).value, kind = $('input[name=kind]:checked', d).value, bar = $('.prog', d), msg = $('#expMsg', d);
      go.disabled = true; bar.hidden = false; msg.textContent = 'أجهّز الشجيرات…';
      try { const k = await T.export(pids, fmt, kind, f => { $('i', bar).style.width = Math.round(f * 100) + '%'; }); msg.textContent = 'تمّ: ' + (fmt === 'pdf' ? 'ملف PDF فيه ' + ST.cnt(k, 'صفحة واحدة', 'صفحتان', 'صفحات', 'صفحة') : ST.cnt(k, 'صورة واحدة', 'صورتان', 'صور', 'صورة')) + '. أجده في تنزيلات جهازي.'; }
      catch (err) { msg.textContent = 'تعذّر التجهيز. أتحقق من الاتصال ثم أعيد المحاولة.'; }
      go.disabled = false;
    });
  };

  /* ---------- الشجيرة في حقيبة الدرس: فتح الأغصان، والاختبار الذاتي ---------- */
  T.mount = async function (root, o, start) {
    const p = o.p, pid = p.id, st = { open: new Set(), mode: 'view', cur: -1, revealed: new Set(), res: [], sel: -1, grown: false };
    root.innerHTML = '<div class="treebar"><button class="btn pri sm" id="shQuiz">' + ST.ic('brain') + 'أختبر نفسي</button><button class="btn sec sm" id="shAll" aria-pressed="false">أفتح الكل</button><button class="btn sec sm" id="shDl">' + ST.ic('download') + 'أحمّلها</button></div>' +
      '<div class="treegrid"><div><div class="treebox" id="shBox"></div><div id="shQ"></div></div><aside class="treeside" id="shSide" aria-live="polite"></aside></div>';
    const box = $('#shBox', root), sideEl = $('#shSide', root), qb = $('#shQ', root);
    await T.ready();
    const ripe = () => !!((S.tree || {})[pid] && S.tree[pid].ripe);
    function draw(fresh) {
      const W = Math.max(300, box.clientWidth - 12);
      const sc = T.scene(o, { W, mode: st.mode, open: st.open, revealed: st.revealed, ripe: ripe(), grade: ST.GR[S.g], grow: !st.grown, fresh, userIc: (S.ic || {})[pid] });
      box.innerHTML = T.svg(sc, { cur: st.mode === 'quiz' ? st.cur : -1, open: st.mode === 'view' ? st.open : null }); st.grown = true; st.W = W;
    }
    function panel() {
      const a = p.ax[st.sel];
      if (st.mode === 'quiz') { sideEl.innerHTML = '<h3>' + ST.ic('brain') + 'اختبار ذاتي</h3><p class="hint">أستحضر المفتاح والنقاط من ذاكرتي قبل أن أكشف. الاسترجاع يثبّت المحفوظ أكثر من إعادة القراءة.</p>'; return; }
      if (!a) { sideEl.innerHTML = '<h3>' + ST.ic('idea-tree') + 'كيف أقرأ الشجيرة؟</h3><p class="hint">الجذور دليل الدرس، والأغصان محاوره، ومع كل غصن مفتاحه، والثمرة قيمته. أضغط غصنًا لأفتح نقاطه.</p>' + (p.big ? '<div class="blk"><h3>الفكرة الكبرى</h3><p>' + ST.rt(p.big) + '</p></div>' : ''); return; }
      sideEl.innerHTML = '<h3>' + ST.ic((S.ic && S.ic[pid] && S.ic[pid][st.sel]) || a.ic, 32) + esc(a.n) + '</h3>' + (a.key ? '<p style="margin-top:6px"><span class="kw">' + esc(a.key) + '</span></p>' : '') + '<div class="axb" style="padding-inline-start:0">' + T.pointsHTML(a) + '</div>';
    }
    function quizBar() {
      if (st.mode !== 'quiz') { qb.innerHTML = ''; return; }
      const n = p.ax.length, k = st.cur, rev = st.revealed.has(k);
      qb.innerHTML = '<div class="qbar" role="group" aria-label="الاختبار الذاتي"><p><b>المحور ' + (k + 1) + ' من ' + n + '</b> · ' + (rev ? 'هل تذكّرتُ مفتاحه ونقاطه؟' : 'ما مفتاحه؟ وما نقاطه؟ أقولها بصوتي أو أكتبها، ثم أكشف.') + '</p><div class="row">' +
        (rev ? '<button class="btn pri sm" data-r="1"><span class="tick" style="background:#fff"></span>تذكّرتها</button><button class="btn sec sm" data-r="0">ليس بعد</button>' : '<button class="btn pri sm" data-rev>أكشف</button>') + '<button class="btn qt sm" data-stop style="color:var(--chalk-pen)">أنهي الاختبار</button></div></div>';
    }
    function finish() {
      const n = p.ax.length, okN = st.res.filter(Boolean).length, all = okN === n; st.mode = 'view'; st.cur = -1; st.open = new Set(p.ax.map((a, i) => i));
      const Tr = ST.sub('tree'), t = Tr[pid] || {}; t.n = (t.n || 0) + 1; t.rec = st.res.slice(); if (all) t.ripe = Date.now(); Tr[pid] = t; const r = ST.revSet(pid, all);
      draw(); panel();
      qb.innerHTML = '<div class="qbar" role="status"><p><b>تذكّرتُ ' + okN + ' من ' + n + '.</b> ' + (all ? 'نضجت ثمرة هذه الشجيرة. موعد سقيها القادم يوم ' + ST.dayName(r.due) + ' (' + r.due.slice(5).split('-').reverse().join('/') + ').' : 'أراجع ما فاتني من الخلاصة، ثم أعيد غدًا؛ ما يُنسى اليوم يثبت بالعودة إليه.') + '</p><div class="row"><button class="btn pri sm" data-again>أعيد الاختبار</button><a class="btn sec sm" href="#/bag/' + o.l.id + '/sum/' + (o.i + 1) + '">أفتح الخلاصة</a></div></div>';
      $('#shAll', root).setAttribute('aria-pressed', 'true'); $('#shAll', root).textContent = 'أطوي الكل';
    }
    function startQuiz() { st.mode = 'quiz'; st.cur = 0; st.revealed = new Set(); st.res = []; st.sel = -1; draw(); panel(); quizBar(); const b = $('.qbar .btn', qb); if (b) b.focus({ preventScroll: true }); box.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
    function tap(k) {
      if (st.mode === 'quiz') { if (k === st.cur && !st.revealed.has(k)) { st.revealed.add(k); draw(k); quizBar(); } return; }
      if (st.open.has(k)) { st.open.delete(k); st.sel = -1; } else { st.open.add(k); st.sel = k; }
      draw(k); panel(); const h = $('.hit[data-b="' + k + '"]', box); if (h && document.activeElement !== h) h.focus({ preventScroll: true });
    }
    box.addEventListener('click', e => { const h = e.target.closest('[data-b]'); if (h) tap(+h.dataset.b); });
    box.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('hit')) { e.preventDefault(); tap(+e.target.dataset.b); } });
    qb.addEventListener('click', e => {
      if (e.target.closest('[data-rev]')) { st.revealed.add(st.cur); draw(st.cur); quizBar(); const b = $('.qbar .btn', qb); if (b) b.focus({ preventScroll: true }); return; }
      const r = e.target.closest('[data-r]'); if (r) { st.res.push(r.dataset.r === '1'); if (st.cur + 1 >= p.ax.length) return finish(); st.cur++; draw(); quizBar(); const b = $('.qbar .btn', qb); if (b) b.focus({ preventScroll: true }); const g = $('g.b.cur', box); if (g && g.scrollIntoView) g.scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }
      if (e.target.closest('[data-stop]')) { st.mode = 'view'; st.cur = -1; draw(); panel(); quizBar(); return; }
      if (e.target.closest('[data-again]')) startQuiz();
    });
    $('#shQuiz', root).onclick = startQuiz;
    $('#shAll', root).onclick = e => { const b = e.currentTarget, on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); b.textContent = on ? 'أطوي الكل' : 'أفتح الكل'; st.open = on ? new Set(p.ax.map((a, i) => i)) : new Set(); st.sel = -1; if (st.mode !== 'view') { st.mode = 'view'; st.cur = -1; quizBar(); } draw(); panel(); };
    $('#shDl', root).onclick = () => T.exportDialog([pid]);
    draw(); panel();
    let rt = 0; const ro = new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(() => { if (box.isConnected && Math.abs(box.clientWidth - 12 - st.W) > 8) draw(); }, 140); }); ro.observe(box);
    ST._leave = () => ro.disconnect();
    if (start === 'quiz') startQuiz();
  };
  /* نقاط المحور كاملة (للخلاصة ولوحة الشجيرة) */
  T.pointsHTML = function (a) {
    let s = '';
    a.pts.forEach(pt => {
      const tag = pt.x ? ' <span class="oq"><span class="lv">إثراء</span></span>' : '';
      if (pt.i) s += (pt.h ? '<h4>' + ST.rt(pt.h) + tag + '</h4>' : '') + '<ul>' + pt.i.map(x => '<li>' + ST.rt(x) + '</li>').join('') + '</ul>';
      else s += '<p>' + ST.rt(pt.t) + tag + '</p>';
    });
    return s + (a.pg ? '<span class="pg">كتاب الطالب ' + esc(a.pg) + '</span>' : '');
  };

  /* ---------- صورة مصغّرة: هيئة الشجيرة بلا نص (لكل درس هيئته) ---------- */
  T.thumb = function (o, ripe) {
    const p = o.p, R = rng(p.id), J = a => (R() * 2 - 1) * a, n = p.ax.length, H = 120, W = 100, sx = 50, y0 = 16, yG = 104;
    let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" class="sh" aria-hidden="true">';
    s += '<path d="M10 ' + yG + 'Q50 ' + (yG + J(1.5)) + ' 90 ' + yG + '" class="c-line f-none" stroke-width="1.4" stroke-linecap="round"/>';
    const pts = [[sx, y0 + 8]]; const js = [];
    for (let k = 0; k < n; k++) { const y = y0 + 22 + (yG - y0 - 30) * (k + .5) / n; js.push([sx + J(2.5), y]); }
    s += '<path d="' + smooth(pts.concat(js, [[sx, yG]])) + '" class="c-pen f-none" stroke-width="3.2" stroke-linecap="round"/>';
    js.forEach((j, k) => {
      const dir = k % 2 === 0 ? 1 : -1, len = 26 + R() * 10, ex = j[0] + dir * len, ey = j[1] - 10 + J(3), tw = Math.min(3, p.ax[k].tw.length);
      s += '<path d="M' + f1(j[0]) + ' ' + f1(j[1]) + 'Q' + f1(j[0] + dir * len * .5) + ' ' + f1(j[1] + 2) + ' ' + f1(ex) + ' ' + f1(ey) + '" class="c-pen f-none" stroke-width="2.2" stroke-linecap="round"/>';
      s += '<path d="' + leaf(ex - dir * 2, ey, 13, dir > 0 ? -.5 : Math.PI + .5) + '" class="c-pen f-tint" stroke-width="1.3"/>';
      for (let i = 0; i < tw; i++) { const t = (i + 1) / (tw + 1.4), bx = j[0] + dir * len * t, by = j[1] + (ey - j[1]) * t * t + 1; s += '<path d="' + leaf(bx, by, 8, dir > 0 ? .9 : Math.PI - .9) + '" class="c-pen f-tint" stroke-width="1.1"/>'; }
    });
    s += '<circle cx="' + sx + '" cy="' + (y0 + 2) + '" r="6.5" class="c-pen ' + (ripe ? 'f-pen' : 'f-paper') + '" stroke-width="1.8"/>';
    return s + '</svg>';
  };

  /* ---------- شجيرة الشرح في الرئيسية ---------- */
  T.legend = async function (elx) {
    if (!elx) return; await T.ready();
    const o = { l: { t: 'شجيرة الدرس', dom: '', parts: [0] }, i: 0, p: { id: 'legend-1', pg: '', val: { n: 'ما أعمل به' }, ax: [{ n: 'محور من محاور الدرس', key: 'مفتاحه', ic: 'key', tw: ['نقطة قصيرة', 'ونقطة ثانية'] }, { n: 'محور ثانٍ', key: 'مفتاح', ic: 'idea', tw: ['نقطة'] }, { n: 'محور ثالث', key: 'مفتاح', ic: 'lantern', tw: ['نقطة', 'ونقطة'] }], v: [], h: [] } };
    elx.innerHTML = T.svg(T.scene(o, { W: 600, open: 'all', ripe: true, grow: true, cap: 'هكذا تُقرأ', refs: ['الآية أو الحديث'] }), { static: true });
  };

})();
