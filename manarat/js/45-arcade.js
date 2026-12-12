/* ================= «نداء المنارات» — صالة الألعاب (manarat/js/45-arcade.js) =================
   ثلاث ألعاب أركيد قصيرة بجوار المتجر: «ابنِ المنارة» و«صيد اللؤلؤ» و«قافلة التمر».
   تُفتح في المستوى 3، والجولة بخمس لآلئ والأولى من كل لعبة مجانية. لا تُربح منها لآلئ (فلا رهان ولا حظ
   في المكافأة)، ولا نص شرعي فيها، ولا ترتيب بين اللاعبين: أفضل نتيجة لكل لاعب على جهازه.
   كل لعبة: init يبني الحالة، وstep يحرّكها، وdraw يرسمها في إحداثيات افتراضية عرضها 360. */
(function () {
  'use strict';
  var MNR = window.MNR, T = MNR.T, $ = MNR.$, esc = MNR.esc, ic = MNR.ic, G = MNR.game, store = MNR.store, UI = MNR.ui, acts = UI.acts;
  var AR = MNR.arcade = { COST: 5, LV: 3 }, TEST = /[?&]test\b/.test(location.search), clamp = MNR.clamp, tint = MNR.tint;
  var F = '"Alm Sans Arabic", Tahoma, sans-serif';

  var GAMES = AR.GAMES = [
    { id: 'stack', name: 'ابنِ المنارة', col: '#34D399', unit: 'طابقًا',
      d: function () { return T('أسقط الطوابق فوق بعضها: ما يزيد عن الطابق الذي تحته يسقط، فكن دقيقًا.', 'أسقطي الطوابق فوق بعضها: ما يزيد عن الطابق الذي تحته يسقط، فكوني دقيقة.'); },
      how: function () { return T('اضغط الشاشة أو المسافة لإسقاط الطابق.', 'اضغطي الشاشة أو المسافة لإسقاط الطابق.'); },
      icon: '<path d="M8 21h8M9 21V10h6v11M10 10l2-5 2 5M9 14h6M9 18h6"/>' },
    { id: 'dive', name: 'صيد اللؤلؤ', col: '#7DD3FC', unit: 'لؤلؤة',
      d: function () { return T('حرّك الديين والتقط اللآلئ، فكل لؤلؤة تمدّ نفَسك، وقناديل البحر تقطعه.', 'حرّكي الديين والتقطي اللآلئ، فكل لؤلؤة تمدّ نفَسكِ، وقناديل البحر تقطعه.'); },
      how: function () { return T('اسحب يمينًا ويسارًا، أو استعمل الأسهم.', 'اسحبي يمينًا ويسارًا، أو استعملي الأسهم.'); },
      icon: '<circle cx="12" cy="8" r="3"/><path d="M5 14h14l-2 6H7z"/><path d="M8 17h8"/>' },
    { id: 'caravan', name: 'قافلة التمر', col: '#FDBA74', unit: 'تمرة',
      d: function () { return T('قُد القافلة إلى التمر فتطول كلما أكلت، ولا تصطدم بالسور ولا بالقافلة نفسها.', 'قودي القافلة إلى التمر فتطول كلما أكلت، ولا تصطدمي بالسور ولا بالقافلة نفسها.'); },
      how: function () { return T('اسحب في الاتجاه الذي تريده، أو استعمل الأسهم.', 'اسحبي في الاتجاه الذي تريدينه، أو استعملي الأسهم.'); },
      icon: '<path d="M3 12c1-3 3-4 5-4s3 2 4 2 2-3 4-3 3 2 3 4v1h2"/><path d="M6 12v7M10 12v7M15 12v7M18 12v7"/>' }
  ];
  function game(id) { return GAMES.filter(function (g) { return g.id === id; })[0]; }
  function rec(P) { P.arc = P.arc || { best: {}, n: {} }; P.arc.best = P.arc.best || {}; P.arc.n = P.arc.n || {}; return P.arc; }
  AR.open_ = function (P) { return MNR.level(P.xp).lv >= AR.LV || !!store.data.open; };     // وتُفتح للعرض إن فتح المعلم المحطات على هذا الجهاز

  /* ---------- أدوات الرسم ---------- */
  function rr(c, x, y, w, h, r) { r = Math.max(0, Math.min(r, w / 2, h / 2)); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function txt(c, s, x, y, size, col, a) { c.save(); c.globalAlpha = a == null ? 1 : a; c.font = '700 ' + size + 'px ' + F; c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle'; c.direction = 'rtl'; c.fillText(s, x, y); c.restore(); }
  function dots(n, VW, VH, seed) { var r = MNR.rng(seed), o = []; for (var i = 0; i < n; i++) o.push({ x: r() * VW, y: r() * VH, s: 0.6 + r() * 1.4, p: r() * 6 }); return o; }

  /* ===================== ابنِ المنارة ===================== */
  var STACK = {
    init: function (S) {
      var W0 = Math.min(210, S.VW * 0.58), base = S.VH - 78;
      return { blocks: [{ x: (S.VW - W0) / 2, w: W0, y: base }], m: null, cam: 0, debris: [], fx: [], combo: 0, fall: null, W0: W0, BH: 22, base: base, stars: dots(46, S.VW, S.VH, 77), t: 0, lit: 0 };
    },
    col: function (i) { return i % 2 ? '#A78BFA' : '#F4F1FF'; },
    spawn: function (S, st) {
      var top = st.blocks[st.blocks.length - 1], w = top.w, dir = st.blocks.length % 2 ? 1 : -1;
      st.m = { x: dir > 0 ? -w * 0.4 : S.VW - w * 0.6, w: w, y: top.y - st.BH, v: dir * Math.min(430, 150 + S.score * 7) };
    },
    start: function (S, st) { this.spawn(S, st); },
    step: function (S, st, dt) {
      st.t += dt;
      var m = st.m;
      if (m) { m.x += m.v * dt; var lo = -m.w * 0.4, hi = S.VW - m.w * 0.6; if (m.x < lo) { m.x = lo; m.v = Math.abs(m.v); } if (m.x > hi) { m.x = hi; m.v = -Math.abs(m.v); } }
      var topY = m ? m.y : st.blocks[st.blocks.length - 1].y;
      st.cam += (Math.max(0, S.VH * 0.42 - topY) - st.cam) * Math.min(1, dt * 4);
      st.debris.forEach(function (d) { d.vy += 900 * dt; d.y += d.vy * dt; d.x += d.vx * dt; d.r += d.vr * dt; });
      st.debris = st.debris.filter(function (d) { return d.y + st.cam < S.VH + 60; });
      st.fx.forEach(function (f) { f.t += dt; }); st.fx = st.fx.filter(function (f) { return f.t < 0.9; });
      if (st.fall) { var f = st.fall; f.vy += 900 * dt; f.y += f.vy * dt; f.x += f.dir * 50 * dt; f.r += f.dir * 2.2 * dt; f.t += dt; if (f.t > 0.85 && S.mode === 'play') AR.over(); }
      if (S.mode === 'over') st.lit = Math.min(1, st.lit + dt * 1.5);
    },
    tap: function (S, st) {
      var m = st.m; if (!m || st.fall) return;
      var p = st.blocks[st.blocks.length - 1], d = m.x - p.x, ad = Math.abs(d);
      if (ad <= 3) {      // إتقان: يُثبَّت فوق ما تحته، وبعد ثلاث متتالية يتسع قليلًا
        st.combo++; var nw = st.combo >= 3 ? Math.min(st.W0, p.w + 8) : p.w;
        st.blocks.push({ x: p.x - (nw - p.w) / 2, w: nw, y: m.y, perfect: 1 }); st.fx.push({ t: 0, x: p.x + p.w / 2, y: m.y, s: st.combo >= 3 ? 'إتقان متتالٍ!' : 'إتقان!' }); MNR.snd('perfect');
      } else if (ad >= m.w) { st.fall = { x: m.x, w: m.w, y: m.y, vy: 0, r: 0, t: 0, dir: d > 0 ? 1 : -1 }; st.m = null; MNR.snd('drop'); return; }
      else {
        st.debris.push({ x: d > 0 ? p.x + p.w : m.x, w: ad, y: m.y, vx: (d > 0 ? 1 : -1) * 40, vy: 0, r: 0, vr: (d > 0 ? 1 : -1) * 2.4, c: STACK.col(st.blocks.length) });
        st.blocks.push({ x: d > 0 ? m.x : p.x, w: m.w - ad, y: m.y }); st.combo = 0; MNR.snd('place');
      }
      S.add(1); this.spawn(S, st);
    },
    block: function (c, x, y, w, h, col, glow) {
      c.fillStyle = col; rr(c, x, y, w, h, 3); c.fill();
      c.fillStyle = 'rgba(255,255,255,.28)'; c.fillRect(x + 2, y + 1, w - 4, 3);
      c.fillStyle = 'rgba(14,13,31,.22)'; c.fillRect(x + w - 6, y + 3, 4, h - 5);
      if (glow) { c.strokeStyle = 'rgba(52,211,153,.9)'; c.lineWidth = 2; rr(c, x - 1, y - 1, w + 2, h + 2, 4); c.stroke(); }
    },
    draw: function (S, st, c) {
      var VW = S.VW, VH = S.VH, k = clamp(S.score / 26, 0, 1), cam = st.cam;
      var g = c.createLinearGradient(0, 0, 0, VH); g.addColorStop(0, tint('#0B0A1A', '#3B2F7A', k)); g.addColorStop(1, tint('#2A2357', '#F0A37A', k)); c.fillStyle = g; c.fillRect(0, 0, VW, VH);
      st.stars.forEach(function (s) { var y = (s.y + cam * 0.25) % VH; c.globalAlpha = (1 - k) * (0.45 + 0.4 * Math.sin(st.t * 2 + s.p)); c.fillStyle = '#FFFFFF'; c.fillRect(s.x, y, s.s, s.s); }); c.globalAlpha = 1;
      var sea = st.base + 22 + cam;
      if (sea < VH) {
        c.fillStyle = '#1B3B5F'; c.fillRect(0, sea, VW, VH - sea);
        c.strokeStyle = 'rgba(147,197,253,.35)'; c.lineWidth = 2;
        for (var r = 0; r < 3; r++) { c.beginPath(); for (var x = 0; x <= VW; x += 12) { var yy = sea + 10 + r * 14 + Math.sin(x * 0.05 + st.t * 1.6 + r) * 2.5; if (x === 0) c.moveTo(x, yy); else c.lineTo(x, yy); } c.stroke(); }
        c.fillStyle = '#3A3762'; c.beginPath(); var b0 = st.blocks[0]; c.moveTo(b0.x - 26, sea + 2); c.lineTo(b0.x + b0.w + 26, sea + 2); c.lineTo(b0.x + b0.w + 6, st.base + cam); c.lineTo(b0.x - 6, st.base + cam); c.closePath(); c.fill();
      }
      st.blocks.forEach(function (b, i) {
        var y = b.y + cam; if (y > VH || y < -40) return;
        STACK.block(c, b.x, y, b.w, st.BH, i ? STACK.col(i) : '#ECEAFB', false);
        if (i && i % 3 === 0 && b.w > 34) { c.fillStyle = 'rgba(30,27,75,.55)'; rr(c, b.x + b.w / 2 - 5, y + 6, 10, 10, 2); c.fill(); }
      });
      st.debris.forEach(function (d) { c.save(); c.translate(d.x + d.w / 2, d.y + cam + st.BH / 2); c.rotate(d.r); STACK.block(c, -d.w / 2, -st.BH / 2, d.w, st.BH, d.c); c.restore(); });
      if (st.m) STACK.block(c, st.m.x, st.m.y + cam, st.m.w, st.BH, STACK.col(st.blocks.length), true);
      if (st.fall) { var f = st.fall; c.save(); c.translate(f.x + f.w / 2, f.y + cam + st.BH / 2); c.rotate(f.r); STACK.block(c, -f.w / 2, -st.BH / 2, f.w, st.BH, STACK.col(st.blocks.length)); c.restore(); }
      if (st.lit > 0) {    // في الختام يضيء الفانوس في أعلى المنارة
        var t = st.blocks[st.blocks.length - 1], lx = t.x + t.w / 2, ly = t.y + cam - 12;
        c.globalAlpha = st.lit; var gl = c.createRadialGradient(lx, ly, 2, lx, ly, 90); gl.addColorStop(0, 'rgba(255,233,168,.95)'); gl.addColorStop(1, 'rgba(255,233,168,0)'); c.fillStyle = gl; c.fillRect(lx - 90, ly - 90, 180, 180);
        c.fillStyle = '#3A3762'; rr(c, lx - 9, ly - 4, 18, 16, 3); c.fill(); c.fillStyle = '#FFE9A8'; rr(c, lx - 6, ly - 1, 12, 10, 2); c.fill(); c.globalAlpha = 1;
      }
      st.fx.forEach(function (f) { txt(c, f.s, f.x, f.y + cam - 14 - f.t * 30, 17, '#6EE7B7', 1 - f.t / 0.9); });
    }
  };

  /* ===================== صيد اللؤلؤ ===================== */
  var DIVE = {
    init: function (S) {
      return { bx: S.VW / 2, tx: S.VW / 2, bw: 72, kv: 0, items: [], spawnT: 0.6, air: 1, t: 0, flash: 0, fx: [], bub: dots(22, S.VW, S.VH, 31), weed: dots(9, S.VW, 1, 53) };
    },
    step: function (S, st, dt) {
      st.t += dt; st.flash = Math.max(0, st.flash - dt);
      st.bub.forEach(function (b) { b.y -= (14 + b.s * 10) * dt; if (b.y < -6) { b.y = S.VH + 4; } });
      st.fx.forEach(function (f) { f.t += dt; }); st.fx = st.fx.filter(function (f) { return f.t < 0.7; });
      if (S.mode !== 'play') return;
      if (st.kv) st.tx = clamp(st.tx + st.kv * 330 * dt, st.bw / 2, S.VW - st.bw / 2);
      st.bx += (st.tx - st.bx) * Math.min(1, dt * 14);
      st.air -= dt * (0.05 + st.t * 0.0011); if (st.air <= 0) { st.air = 0; AR.over(); return; }
      st.spawnT -= dt;
      if (st.spawnT <= 0) {
        st.spawnT = Math.max(0.3, 0.78 - st.t * 0.008) * (0.7 + Math.random() * 0.6);
        var r = Math.random(), jp = Math.min(0.36, 0.18 + st.t * 0.003), type = r < jp ? 'jelly' : (r < jp + 0.08 ? 'gold' : 'pearl');
        st.items.push({ type: type, x: 22 + Math.random() * (S.VW - 44), y: -20, vy: 80 + Math.min(210, st.t * 3) + Math.random() * 40, ph: Math.random() * 6, r: type === 'jelly' ? 15 : (type === 'gold' ? 10 : 9) });
      }
      var top = S.VH - 80;
      st.items.forEach(function (it) {
        it.y += it.vy * dt; if (it.type === 'jelly') it.x += Math.sin(st.t * 2 + it.ph) * 22 * dt;
        if (!it.done && it.y + it.r >= top && it.y - it.r <= top + 18 && Math.abs(it.x - st.bx) < st.bw / 2 + it.r * 0.4) {
          it.done = 1;
          if (it.type === 'jelly') { st.air -= 0.28; st.flash = 0.45; MNR.snd('zap'); st.fx.push({ t: 0, x: it.x, y: top - 10, s: 'لسعة!', c: '#F0ABFC' }); if (st.air <= 0) { st.air = 0; AR.over(); } }
          else { var g = it.type === 'gold'; st.air = Math.min(1, st.air + (g ? 0.22 : 0.09)); S.add(g ? 3 : 1); MNR.snd('pearl'); st.fx.push({ t: 0, x: it.x, y: top - 10, s: g ? '+3' : '+1', c: g ? '#E9C46A' : '#FFFFFF' }); }
        }
      });
      st.items = st.items.filter(function (it) { return !it.done && it.y < S.VH + 30; });
    },
    move: function (S, st, vx) { st.tx = clamp(vx, st.bw / 2, S.VW - st.bw / 2); },
    draw: function (S, st, c) {
      var VW = S.VW, VH = S.VH, g = c.createLinearGradient(0, 0, 0, VH); g.addColorStop(0, '#0E6A86'); g.addColorStop(1, '#06243A'); c.fillStyle = g; c.fillRect(0, 0, VW, VH);
      c.save(); c.globalAlpha = 0.08; c.fillStyle = '#E0F7FF';
      for (var i = 0; i < 4; i++) { var x0 = (i * 110 + st.t * 9) % (VW + 120) - 60; c.beginPath(); c.moveTo(x0, 0); c.lineTo(x0 + 40, 0); c.lineTo(x0 + 120, VH); c.lineTo(x0 + 70, VH); c.closePath(); c.fill(); }
      c.restore();
      st.bub.forEach(function (b) { c.strokeStyle = 'rgba(224,247,255,.35)'; c.lineWidth = 1; c.beginPath(); c.arc(b.x + Math.sin(st.t + b.p) * 4, b.y, b.s * 1.6, 0, 6.3); c.stroke(); });
      var sand = VH - 34; c.fillStyle = '#C9B48A'; c.beginPath(); c.moveTo(0, VH); c.lineTo(0, sand); for (var x = 0; x <= VW; x += 20) c.lineTo(x, sand + Math.sin(x * 0.04) * 4); c.lineTo(VW, VH); c.closePath(); c.fill();
      st.weed.forEach(function (w) { c.strokeStyle = '#2F8F5B'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(w.x, sand + 6); for (var k = 1; k <= 4; k++) c.lineTo(w.x + Math.sin(st.t * 1.5 + w.p + k) * 5, sand + 6 - k * 11 * w.s); c.stroke(); });
      st.items.forEach(function (it) {
        if (it.type === 'jelly') {
          c.fillStyle = 'rgba(240,171,252,.88)'; c.beginPath(); c.arc(it.x, it.y, it.r, Math.PI, 0); c.closePath(); c.fill();
          c.strokeStyle = 'rgba(240,171,252,.75)'; c.lineWidth = 2; for (var k = -1.5; k <= 1.5; k += 1) { c.beginPath(); c.moveTo(it.x + k * 6, it.y); for (var j = 1; j <= 3; j++) c.lineTo(it.x + k * 6 + Math.sin(st.t * 6 + j + k) * 3, it.y + j * 6); c.stroke(); }
        } else {
          var gold = it.type === 'gold', rg = c.createRadialGradient(it.x - it.r * 0.35, it.y - it.r * 0.35, 1, it.x, it.y, it.r);
          rg.addColorStop(0, '#FFFFFF'); rg.addColorStop(1, gold ? '#E9C46A' : '#D9D3F0'); c.fillStyle = rg; c.beginPath(); c.arc(it.x, it.y, it.r, 0, 6.3); c.fill();
        }
      });
      var bx = st.bx, by = VH - 80, bw = st.bw;      // الديين: سلة الغوّاص
      c.fillStyle = '#8A5A2B'; c.beginPath(); c.moveTo(bx - bw / 2, by); c.lineTo(bx + bw / 2, by); c.lineTo(bx + bw / 2 - 9, by + 34); c.lineTo(bx - bw / 2 + 9, by + 34); c.closePath(); c.fill();
      c.strokeStyle = 'rgba(30,20,10,.35)'; c.lineWidth = 1.5; for (var q = -2; q <= 2; q++) { c.beginPath(); c.moveTo(bx + q * 12, by); c.lineTo(bx + q * 9, by + 34); c.stroke(); } c.beginPath(); c.moveTo(bx - bw / 2 + 4, by + 12); c.lineTo(bx + bw / 2 - 4, by + 12); c.moveTo(bx - bw / 2 + 7, by + 24); c.lineTo(bx + bw / 2 - 7, by + 24); c.stroke();
      c.fillStyle = '#B08A57'; rr(c, bx - bw / 2 - 3, by - 4, bw + 6, 6, 3); c.fill();
      st.fx.forEach(function (f) { txt(c, f.s, f.x, f.y - f.t * 36, 16, f.c, 1 - f.t / 0.7); });
      /* شريط النفَس */
      c.fillStyle = 'rgba(14,13,31,.55)'; rr(c, 14, 12, VW - 28, 22, 11); c.fill();
      c.fillStyle = st.air < 0.25 ? '#F28B82' : '#7DD3FC'; rr(c, 17, 15, (VW - 34) * st.air, 16, 8); c.fill();
      txt(c, 'النفَس', VW / 2, 23.5, 12, '#0E0D1F');
      if (st.flash > 0) { c.fillStyle = 'rgba(240,171,252,' + (st.flash * 0.5).toFixed(2) + ')'; c.fillRect(0, 0, VW, VH); }
    }
  };

  /* ===================== قافلة التمر ===================== */
  var CARAVAN = {
    init: function (S) {
      var cols = 12, cs = Math.floor(S.VW / cols), rows = Math.max(9, Math.floor((S.VH - 12) / cs)), ox = (S.VW - cols * cs) / 2, oy = (S.VH - rows * cs) / 2;
      var cx = Math.floor(cols / 2), cy = Math.floor(rows / 2);
      var st = { cols: cols, rows: rows, cs: cs, ox: ox, oy: oy, body: [{ x: cx - 1, y: cy }, { x: cx, y: cy }, { x: cx + 1, y: cy }], dir: { x: -1, y: 0 }, q: [], acc: 0, speed: 5, date: null, t: 0, fx: [], hit: 0 };
      CARAVAN.place(st); return st;
    },
    place: function (st) {
      var free = []; for (var y = 0; y < st.rows; y++) for (var x = 0; x < st.cols; x++) if (!st.body.some(function (b) { return b.x === x && b.y === y; })) free.push({ x: x, y: y });
      st.date = free.length ? MNR.pick(free) : null;
    },
    step: function (S, st, dt) {
      st.t += dt; st.hit = Math.max(0, st.hit - dt);
      st.fx.forEach(function (f) { f.t += dt; }); st.fx = st.fx.filter(function (f) { return f.t < 0.7; });
      if (S.mode !== 'play') return;
      st.acc += dt; var iv = 1 / st.speed;
      while (st.acc >= iv) { st.acc -= iv; if (!CARAVAN.move(S, st)) return; }
    },
    move: function (S, st) {
      if (st.q.length) st.dir = st.q.shift();
      var h = st.body[0], nx = h.x + st.dir.x, ny = h.y + st.dir.y, eat = st.date && st.date.x === nx && st.date.y === ny;
      var hitSelf = st.body.some(function (b, i) { return b.x === nx && b.y === ny && (eat || i < st.body.length - 1); });
      if (nx < 0 || ny < 0 || nx >= st.cols || ny >= st.rows || hitSelf) { st.hit = 0.6; MNR.snd('drop'); AR.over(); return false; }
      st.body.unshift({ x: nx, y: ny });
      if (eat) { S.add(1); st.speed = Math.min(11, st.speed + 0.12); MNR.snd('eat'); st.fx.push({ t: 0, x: nx, y: ny }); CARAVAN.place(st); } else st.body.pop();
      return true;
    },
    dir: function (S, st, dx, dy) {
      var last = st.q.length ? st.q[st.q.length - 1] : st.dir;
      if ((dx === -last.x && dy === -last.y) || (dx === last.x && dy === last.y)) return;
      if (st.q.length < 2) st.q.push({ x: dx, y: dy });
    },
    draw: function (S, st, c) {
      var cs = st.cs, ox = st.ox, oy = st.oy;
      c.fillStyle = '#E8D3A6'; c.fillRect(0, 0, S.VW, S.VH);
      for (var y = 0; y < st.rows; y++) for (var x = 0; x < st.cols; x++) if ((x + y) % 2) { c.fillStyle = '#E2CB98'; c.fillRect(ox + x * cs, oy + y * cs, cs, cs); }
      c.strokeStyle = st.hit > 0 ? '#F28B82' : '#9A7446'; c.lineWidth = 4; rr(c, ox - 2, oy - 2, st.cols * cs + 4, st.rows * cs + 4, 8); c.stroke();
      function cx(p) { return ox + (p.x + 0.5) * cs; } function cy(p) { return oy + (p.y + 0.5) * cs; }
      if (st.date) {      // التمرة
        var dx = cx(st.date), dy = cy(st.date), pul = 1 + Math.sin(st.t * 5) * 0.06;
        c.fillStyle = '#7A3E1D'; c.beginPath(); c.ellipse(dx, dy + 1, cs * 0.2 * pul, cs * 0.3 * pul, 0.4, 0, 6.3); c.fill();
        c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(dx - cs * 0.06, dy - cs * 0.08, cs * 0.05, cs * 0.1, 0.4, 0, 6.3); c.fill();
        c.strokeStyle = '#4FA55A'; c.lineWidth = 2; c.beginPath(); c.moveTo(dx + cs * 0.05, dy - cs * 0.27); c.lineTo(dx + cs * 0.16, dy - cs * 0.36); c.stroke();
      }
      c.strokeStyle = '#5B3E2B'; c.lineWidth = 2; c.beginPath(); st.body.forEach(function (b, i) { if (i) c.lineTo(cx(b), cy(b)); else c.moveTo(cx(b), cy(b)); }); c.stroke();
      var SAD = ['#34D399', '#A78BFA', '#FDBA74'];
      for (var i = st.body.length - 1; i >= 0; i--) {
        var b = st.body[i], x0 = cx(b), y0 = cy(b), ah = i ? st.body[i - 1] : null, dx = ah ? ah.x - b.x : st.dir.x, dy = ah ? ah.y - b.y : st.dir.y;
        c.save(); c.translate(x0, y0); c.rotate(Math.atan2(dy, dx));         // الجمل يتجه إلى من أمامه
        c.fillStyle = '#C68E4E'; c.beginPath(); c.ellipse(-cs * 0.08, 0, cs * 0.36, cs * 0.3, 0, 0, 6.3); c.fill();
        c.strokeStyle = '#B07A3F'; c.lineWidth = cs * 0.14; c.lineCap = 'round'; c.beginPath(); c.moveTo(cs * 0.18, 0); c.lineTo(cs * 0.34, 0); c.stroke();
        c.fillStyle = '#C68E4E'; c.beginPath(); c.ellipse(cs * 0.39, 0, cs * 0.15, cs * 0.12, 0, 0, 6.3); c.fill();
        c.fillStyle = '#A9743F'; c.beginPath(); c.arc(-cs * 0.1, 0, cs * 0.18, 0, 6.3); c.fill();
        c.fillStyle = SAD[i % 3]; rr(c, -cs * 0.2, -cs * 0.1, cs * 0.2, cs * 0.2, 3); c.fill();
        c.fillStyle = '#1A1830'; c.beginPath(); c.arc(cs * 0.45, -cs * 0.055, cs * 0.03, 0, 6.3); c.arc(cs * 0.45, cs * 0.055, cs * 0.03, 0, 6.3); c.fill();
        c.restore();
      }
      st.fx.forEach(function (f) { txt(c, '+1', cx(f) , cy(f) - 8 - f.t * 30, 15, '#7A3E1D', 1 - f.t / 0.7); });
    }
  };
  var DEF = { stack: STACK, dive: DIVE, caravan: CARAVAN };

  /* ===================== المحرّك ===================== */
  var S = null;
  /* اللوحة بنسبة اللعبة في وسط المساحة: طولية حين يتسع الارتفاع، وعرضية في الهاتف المقلوب */
  function layout() {
    var stage = $('#arcStage'), cv = $('#arcCv'); if (!stage || !cv || !S) return;
    var w = Math.max(1, stage.clientWidth), h0 = Math.max(1, stage.clientHeight), dpr = Math.min(2, window.devicePixelRatio || 1);
    var pad = S.id === 'caravan' && G.touch && h0 > w ? 168 : 0, h = Math.max(1, h0 - pad);     // أسهم القافلة تحت اللوحة في الهاتف القائم
    if (!S.VW) { S.VW = 360; S.VH = Math.round(clamp(360 * h / w, h >= 480 ? 480 : 300, 760)); }
    S.sc = Math.min(w / S.VW, h / S.VH); S.dpr = dpr;
    var cw = Math.floor(S.VW * S.sc), ch = Math.floor(S.VH * S.sc);
    cv.width = Math.round(cw * dpr); cv.height = Math.round(ch * dpr); cv.style.width = cw + 'px'; cv.style.height = ch + 'px';
    cv.style.left = Math.round((w - cw) / 2) + 'px'; cv.style.top = Math.round((h - ch) / 2) + 'px';
    var pd = stage.querySelector('.arc-pad'); if (pd) { pd.style.bottom = pad ? Math.round((pad - 152) / 2) + 'px' : ''; pd.style.left = pad ? Math.round((w - 152) / 2) + 'px' : ''; }
    S.ctx = cv.getContext('2d');
  }
  function draw() {
    if (!S || !S.ctx) return; var c = S.ctx;
    c.setTransform(S.dpr * S.sc, 0, 0, S.dpr * S.sc, 0, 0);
    c.save(); c.beginPath(); c.rect(0, 0, S.VW, S.VH); c.clip(); DEF[S.id].draw(S, S.st, c); c.restore();
  }
  var tickT = 0;
  function step(dt) {
    if (!S) return; DEF[S.id].step(S, S.st, dt);
    G.time += dt; var P = store.player(); if (P) P.t += dt;      // وقت الصالة يُحسب في تذكير الاستراحة
    tickT += dt; if (tickT > 12) { tickT = 0; store.save(); MNR.emit('tick'); }
  }
  function frame(t) {
    if (!S || S.dead) return; S.raf = requestAnimationFrame(frame);
    var dt = Math.min(0.05, (t - (S.last || t)) / 1000 || 0.016); S.last = t; if (document.hidden) return;
    step(dt); draw();
  }
  function setScore(n) { S.score = n; var el = $('#arcScore'); if (el) el.textContent = n; }
  function msg(html) { var m = $('#arcMsg'); if (!m) return; m.hidden = !html; m.innerHTML = html ? '<div>' + html + '</div>' : ''; }
  function costLabel(id) { var a = rec(store.player()); return a.n[id] > 0 ? '<bdi>' + AR.COST + '</bdi> لآلئ' : 'مجانًا'; }

  /* الدفع: الجولة الأولى من كل لعبة مجانية، ثم خمس لآلئ للجولة */
  function pay(id) {
    var P = store.player(), a = rec(P), free = !(a.n[id] > 0);
    if (!free) { if (P.pearls < AR.COST) return false; P.pearls -= AR.COST; }
    a.n[id] = (a.n[id] || 0) + 1; store.save(); MNR.emit('hud'); return true;
  }
  function poor() { MNR.toast(T('تحتاج ' + AR.COST + ' لآلئ للجولة. اجمعها من المحطات ودروب الجزيرة.', 'تحتاجين ' + AR.COST + ' لآلئ للجولة. اجمعيها من المحطات ودروب الجزيرة.'), 3200); }

  AR.open = function () {
    var P = store.player(); if (!P) return;
    if (!AR.open_(P)) { MNR.toast('صالة الألعاب تُفتح في المستوى ' + AR.LV + ': ' + T('اجتز محطتين ثم عُد إليها.', 'اجتازي محطتين ثم عودي إليها.'), 3400); return; }
    var a = rec(P);
    UI.open(UI.sheet('صالة الألعاب', '<p class="note">ثلاث ألعاب قصيرة للمتعة بين المحطات. الجولة الأولى من كل لعبة مجانية، ثم بخمس لآلئ. ولا تُربح منها لآلئ: اللآلئ تُجمع من المحطات ودروب الجزيرة.</p>' +
      '<div class="arc-list">' + GAMES.map(function (g) {
        var best = a.best[g.id] || 0;
        return '<div class="arc-card"><i class="arc-ic" style="--c:' + g.col + '"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + g.icon + '</svg></i>' +
          '<div class="grow"><b>' + g.name + '</b><small>' + g.d() + '</small><small class="best">' + (best ? 'أفضل نتيجة لك: <bdi>' + best + '</bdi> ' + g.unit : 'لم ' + T('تلعبها', 'تلعبيها') + ' بعد') + '</small></div>' +
          '<button class="btn pri sm" data-act="arcPlay" data-id="' + g.id + '">' + ic('play', 16) + ' العب · ' + costLabel(g.id) + '</button></div>';
      }).join('') + '</div>', { size: 'mid', kicker: ic('pearl', 14) + ' معك <bdi>' + P.pearls + '</bdi> لؤلؤة' }));
  };
  acts.arcPlay = function (b) { AR.play(b.dataset.id); };

  AR.play = function (id, again) {
    var g = game(id); if (!g) return;
    if (!pay(id)) { poor(); return; }
    if (!again || !S) {
      quit(true);
      UI.open('<div class="arc" role="dialog" aria-modal="true" aria-label="' + esc(g.name) + '"><div class="arc-top"><div class="arc-t"><b>' + g.name + '</b><small>أفضل نتيجة: <bdi id="arcBest">' + (rec(store.player()).best[id] || 0) + '</bdi></small></div>' +
        '<div class="arc-score"><span>النتيجة</span><b id="arcScore">0</b></div><button class="sh-x" data-act="close" aria-label="خروج من اللعبة">' + ic('x', 18) + '</button></div>' +
        '<div class="arc-stage" id="arcStage" tabindex="-1" data-focus><canvas id="arcCv"></canvas><div class="arc-msg" id="arcMsg" hidden></div>' +
        (id === 'caravan' ? '<div class="arc-pad touch-only" aria-label="أسهم الاتجاه"><button data-act="arcDir" data-v="0,-1" aria-label="أعلى">' + ic('up', 22) + '</button><button data-act="arcDir" data-v="1,0" aria-label="يمين" class="r">' + ic('up', 22) + '</button><button data-act="arcDir" data-v="-1,0" aria-label="يسار" class="l">' + ic('up', 22) + '</button><button data-act="arcDir" data-v="0,1" aria-label="أسفل" class="d">' + ic('up', 22) + '</button></div>' : '') +
        '</div></div>', { cls: 'arcw', onClose: function () { quit(true); } });
      S = { id: id, score: 0, mode: 'ready', add: function (n) { setScore(S.score + n); } };
      G.paused = true; if (MNR.amb) MNR.amb.duck(true);
      layout(); bind();
      if (!TEST) S.raf = requestAnimationFrame(frame);
    }
    S.VW = S.VW || 0; layout(); S.st = DEF[id].init(S); setScore(0); S.mode = 'ready';
    if (again) start(); else msg('<b class="arc-h">' + g.name + '</b><p>' + g.d() + '</p><p class="hint">' + g.how() + '</p><button class="btn pri lg" data-act="arcGo" data-focus>' + ic('play') + ' ' + T('ابدأ', 'ابدئي') + '</button>');
    draw();
  };
  function start() { if (!S) return; msg(''); S.mode = 'play'; if (DEF[S.id].start) DEF[S.id].start(S, S.st); MNR.snd('tap'); var st = $('#arcStage'); if (st && !G.touch) try { st.focus({ preventScroll: true }); } catch (e) { } }
  acts.arcGo = function () { start(); };
  acts.arcAgain = function () { if (S) AR.play(S.id, true); };
  acts.arcMenu = function () { quit(true); UI.close(true); AR.open(); };
  acts.arcDir = function (b) { if (!S || S.id !== 'caravan') return; var v = b.dataset.v.split(','); input('dir', +v[0], +v[1]); };

  AR.over = function () {
    if (!S || S.mode !== 'play') return; S.mode = 'over';
    var P = store.player(), a = rec(P), g = game(S.id), prev = a.best[S.id] || 0, nb = S.score > prev;
    if (nb) { a.best[S.id] = S.score; var be = $('#arcBest'); if (be) be.textContent = S.score; }
    store.save(); MNR.snd(nb && S.score > 0 ? 'level' : 'over');
    var poorNow = P.pearls < AR.COST;
    setTimeout(function () {
      if (!S || S.mode !== 'over') return;
      msg('<b class="arc-h">' + (nb && S.score > 0 ? 'رقم جديد لك!' : 'انتهت الجولة') + '</b><p class="arc-big"><bdi>' + S.score + '</bdi> ' + g.unit + '</p><p class="hint">' + (nb && prev ? 'تجاوزت نتيجتك السابقة (<bdi>' + prev + '</bdi>).' : 'أفضل نتيجة لك: <bdi>' + Math.max(prev, S.score) + '</bdi>') + '</p>' +
        '<div class="arc-acts"><button class="btn pri" data-act="arcAgain"' + (poorNow ? ' disabled' : '') + ' data-focus>' + ic('play', 18) + ' جولة أخرى · <bdi>' + AR.COST + '</bdi> لآلئ</button><button class="btn" data-act="arcMenu">الصالة</button></div>' +
        (poorNow ? '<p class="hint">معك <bdi>' + P.pearls + '</bdi> لؤلؤة: اللآلئ تُجمع من المحطات.</p>' : ''));
    }, S.id === 'stack' ? 700 : 350);
  };

  /* ---------- الإدخال: لمس وفأرة ولوحة مفاتيح ---------- */
  function input(type, a, b) {
    if (!S) return; var d = DEF[S.id], st = S.st;
    if (type === 'tap') { if (S.mode === 'ready') return start(); if (S.mode === 'play' && d.tap) d.tap(S, st); }
    else if (type === 'move') { if (S.mode === 'play' && d.move) d.move(S, st, a); }
    else if (type === 'dir') { if (S.mode === 'ready' && S.id === 'caravan') start(); if (S.mode === 'play' && d.dir) d.dir(S, st, a, b); }
    else if (type === 'kv') { if (S.id === 'dive') st.kv = a; }
  }
  AR.input = input;
  var down = null, keysOn = {};
  function vxy(e) { var r = $('#arcCv').getBoundingClientRect(); return { x: (e.clientX - r.left) / S.sc, y: (e.clientY - r.top) / S.sc }; }
  function onDown(e) {
    if (!S || e.target.closest('button')) return; e.preventDefault(); var p = vxy(e); down = { x: e.clientX, y: e.clientY };
    if (S.id === 'dive') { if (S.mode === 'ready') start(); else input('move', p.x); } else if (S.id === 'stack') input('tap'); else if (S.mode === 'ready') start();
  }
  function onMove(e) {
    if (!S || !down) return; var p = vxy(e);
    if (S.id === 'dive') input('move', p.x);
    else if (S.id === 'caravan') { var dx = e.clientX - down.x, dy = e.clientY - down.y; if (Math.max(Math.abs(dx), Math.abs(dy)) > 22) { if (Math.abs(dx) > Math.abs(dy)) input('dir', dx > 0 ? 1 : -1, 0); else input('dir', 0, dy > 0 ? 1 : -1); down = { x: e.clientX, y: e.clientY }; } }
  }
  function onUp() { down = null; }
  function onKey(e) {
    if (!S) return; var k = e.code, isDown = e.type === 'keydown';
    if (e.target && e.target.tagName === 'BUTTON' && (k === 'Space' || k === 'Enter')) return;
    var dirs = { ArrowUp: [0, -1], KeyW: [0, -1], ArrowDown: [0, 1], KeyS: [0, 1], ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0] };
    if (k === 'Space' || k === 'Enter') { if (isDown && !e.repeat) input('tap'); e.preventDefault(); return; }
    if (!dirs[k]) return; e.preventDefault();
    if (S.id === 'caravan') { if (isDown) input('dir', dirs[k][0], dirs[k][1]); return; }
    if (S.id === 'dive') { keysOn[k] = isDown; var v = (keysOn.ArrowRight || keysOn.KeyD ? 1 : 0) - (keysOn.ArrowLeft || keysOn.KeyA ? 1 : 0); if (isDown && S.mode === 'ready' && v) start(); input('kv', v); }
  }
  function onResize() { if (S) { layout(); draw(); } }
  function bind() {
    var cv = $('#arcStage'); cv.addEventListener('pointerdown', onDown); cv.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp); window.addEventListener('keydown', onKey, true); window.addEventListener('keyup', onKey, true); window.addEventListener('resize', onResize);
  }
  function quit(silent) {
    if (!S) return; S.dead = true; if (S.raf) cancelAnimationFrame(S.raf);
    window.removeEventListener('pointerup', onUp); window.removeEventListener('keydown', onKey, true); window.removeEventListener('keyup', onKey, true); window.removeEventListener('resize', onResize);
    S = null; keysOn = {}; down = null; G.paused = false; if (MNR.amb) MNR.amb.duck(false); MNR.emit('hud');
  }
  /* للفحص الآلي */
  AR.step = function (dt) { step(dt); }; AR.draw = draw; AR.state = function () { return S && { id: S.id, mode: S.mode, score: S.score, st: S.st, VW: S.VW, VH: S.VH }; };
})();
