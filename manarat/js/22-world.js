/* ================= «نداء المنارات» — العالم (manarat/js/22-world.js) =================
   «جزيرة المنارات»: أرض وبحر وسماء تنتقل من آخر الليل إلى الضحى كلما أُوقدت منارة،
   وطرق، وأشكال أولية للنخل والمصابيح، ونظام تصادم بسيط (دوائر وصناديق يُمشى على المنخفض منها). */
(function () {
  'use strict';
  var MNR = window.MNR, THREE = window.THREE, B = MNR.B;
  var D2R = Math.PI / 180, sm = MNR.smooth;
  var W = MNR.W = { R: 200, RING: 118, HARBOR: { x: 0, z: 156 }, RACE: { a: 24, r0: 36, r1: 104 } };
  W.P = function (a, r) { return { x: r * Math.sin(a * D2R), z: r * Math.cos(a * D2R) }; };
  function ringR(a) { var d = Math.min(a, 360 - a); return W.RING + 38 * Math.exp(-(d * d) / (26 * 26)); }

  /* ---------- الطرق: حلقة تمرّ بالمناطق كلها، وأذرع من الساحة الكبرى ---------- */
  var segs = [];
  (function () {
    var pts = []; for (var a = 0; a < 360; a += 5) pts.push(W.P(a, ringR(a)));
    for (var i = 0; i < pts.length; i++) { var p = pts[i], q = pts[(i + 1) % pts.length]; segs.push([p.x, p.z, q.x, q.z]); }
    [0].concat(MNR.BEACONS.map(function (b) { return b.a; })).forEach(function (a2) { var p2 = W.P(a2, 24), q2 = W.P(a2, ringR(a2)); segs.push([p2.x, p2.z, q2.x, q2.z]); });
    W.ringPts = pts;
  })();
  W.roadDist = function (x, z) {
    var best = 1e9;
    for (var i = 0; i < segs.length; i++) {
      var s = segs[i], ax = s[0], az = s[1], bx = s[2] - ax, bz = s[3] - az, t = ((x - ax) * bx + (z - az) * bz) / (bx * bx + bz * bz);
      t = t < 0 ? 0 : t > 1 ? 1 : t; var dx = x - ax - bx * t, dz = z - az - bz * t, d = dx * dx + dz * dz; if (d < best) best = d;
    }
    return Math.sqrt(best);
  };
  MNR.BEACONS.forEach(function (b) { b.c = W.P(b.a, W.RING); b.out = { x: Math.sin(b.a * D2R), z: Math.cos(b.a * D2R) }; b.ry = b.a * D2R; });
  var AQ = MNR.beacon('aqida').c, SI = MNR.beacon('sira').c, GA = MNR.beacon('tadabbur').c;
  function dist(x, z, c) { var dx = x - c.x, dz = z - c.z; return Math.sqrt(dx * dx + dz * dz); }
  /* محور المضمار */
  var RC = (function () { var p = W.P(W.RACE.a, W.RACE.r0), q = W.P(W.RACE.a, W.RACE.r1); return { p: p, q: q, dx: (q.x - p.x), dz: (q.z - p.z), len: W.RACE.r1 - W.RACE.r0 }; })();
  W.raceCoord = function (x, z) { var t = ((x - RC.p.x) * RC.dx + (z - RC.p.z) * RC.dz) / (RC.len * RC.len); var px = RC.p.x + RC.dx * t, pz = RC.p.z + RC.dz * t; return { t: t, d: Math.sqrt((x - px) * (x - px) + (z - pz) * (z - pz)), side: ((x - px) * (-RC.dz) + (z - pz) * RC.dx) / RC.len }; };

  /* ---------- ارتفاع الأرض ---------- */
  W.H = function (x, z) {
    var r = Math.sqrt(x * x + z * z), h = 0;
    h += 6 * (1 - sm(40, 60, dist(x, z, AQ)));                                   // هضبة المرصد
    var d = dist(x, z, SI), m = sm(37, 49, d) * (1 - sm(58, 74, d));               // كثبان درب القوافل
    if (m > 0) { m *= sm(4, 11, W.roadDist(x, z)); h += m * (1.4 + 1.3 * Math.sin(x * 0.11 + 0.7) * Math.cos(z * 0.09 + 1.9) + 0.6 * Math.sin((x + z) * 0.21)); }
    h -= sm(196, 226, r) * 4.4;                                                    // الشاطئ
    return h;
  };

  /* ---------- لون الأرض (يُخبز في رؤوس الشبكة: الطرق والساحات بلا شبكات إضافية) ---------- */
  var cl = {
    grass: B.col('#93AB67'), grass2: B.col('#7E9C5A'), sand: B.col('#E3D0A4'), wet: B.col('#B9A377'), desert: B.col('#E8CF96'),
    pave: B.col('#D6D0C4'), pave2: B.col('#C2BBAD'), road: B.col('#D5C9AC'), rock: B.col('#AFA796'), garden: B.col('#6FA557'),
    arena: B.col('#9C97B8'), arena2: B.col('#7C77A0'), mint: B.col('#7FDDB9'), lane: B.col('#CDBB90')
  };
  var tmp = new THREE.Color();
  W.G = function (x, z, h) {
    var r = Math.sqrt(x * x + z * z), c = tmp;
    var n = 0.5 + 0.5 * Math.sin(x * 0.07 + Math.sin(z * 0.05) * 2) * Math.cos(z * 0.063);
    c.copy(cl.grass).lerp(cl.grass2, n);
    c.lerp(cl.garden, 1 - sm(30, 62, dist(x, z, GA)));
    c.lerp(cl.desert, 1 - sm(40, 78, dist(x, z, SI)));
    c.lerp(cl.rock, sm(40, 47, dist(x, z, AQ)) * (1 - sm(53, 60, dist(x, z, AQ))) * 0.8);
    c.lerp(cl.sand, sm(160, 186, r));
    var rc = W.raceCoord(x, z); if (rc.t > -0.03 && rc.t < 1.03) c.lerp(cl.lane, 1 - sm(4.5, 7, rc.d));
    c.lerp(cl.road, 1 - sm(2.4, 4.6, W.roadDist(x, z)));
    for (var i = 0; i < MNR.BEACONS.length; i++) {
      var b = MNR.BEACONS[i], d = dist(x, z, b.c);
      if (d < 28) { var k = 1 - sm(23.5, 26.5, d), ring = (Math.floor(d / 4) % 2) ? cl.pave2 : cl.pave; c.lerp(ring, k); if (d > 20 && d < 23.5) c.lerp(b.lin || (b.lin = B.col(b.css)), 0.35 * k); }
    }
    var dc = r; if (dc < 31) { var k2 = 1 - sm(26.5, 29.5, dc); c.lerp((Math.floor(dc / 4.5) % 2) ? cl.arena2 : cl.arena, k2); if (dc > 18 && dc < 22.5) c.lerp(cl.mint, 0.5); }
    var dh = dist(x, z, W.HARBOR); if (dh < 22) c.lerp((Math.floor(dh / 4) % 2) ? cl.pave2 : cl.pave, 1 - sm(17.5, 20.5, dh));
    if (h < 0.05) c.lerp(cl.wet, sm(0.05, -0.7, h));
    return c;
  };

  /* ---------- التصادم: دوائر وصناديق مدارة. ما علوّه قريب من القدمين يُصعد عليه (درج، رصيف، صناديق) ---------- */
  var CELL = 16, grid = {}, cols = [];
  function key(i, j) { return i + ',' + j; }
  function reg(c, rad) {
    cols.push(c);
    var i0 = Math.floor((c.x - rad) / CELL), i1 = Math.floor((c.x + rad) / CELL), j0 = Math.floor((c.z - rad) / CELL), j1 = Math.floor((c.z + rad) / CELL);
    for (var i = i0; i <= i1; i++) for (var j = j0; j <= j1; j++) (grid[key(i, j)] = grid[key(i, j)] || []).push(c);
    return c;
  }
  W.colC = function (x, z, r, top) { return reg({ t: 0, x: x, z: z, r: r, top: top == null ? 99 : top }, r); };
  W.colB = function (x, z, hw, hd, rot, top) { return reg({ t: 1, x: x, z: z, hw: hw, hd: hd, cs: Math.cos(rot || 0), sn: Math.sin(rot || 0), top: top == null ? 99 : top }, Math.sqrt(hw * hw + hd * hd)); };
  W.near = function (x, z) { return grid[key(Math.floor(x / CELL), Math.floor(z / CELL))] || []; };
  var STEP = 0.52;
  /* يدفع الدائرة (x,z,rad) خارج العوائق التي تعلو القدمين؛ يعيد الموضع المصحَّح */
  W.resolve = function (x, z, rad, feet) {
    for (var pass = 0; pass < 2; pass++) {
      var L = W.near(x, z);
      for (var i = 0; i < L.length; i++) {
        var c = L[i]; if (feet >= c.top - STEP) continue;
        if (c.t === 0) { var dx = x - c.x, dz = z - c.z, d = Math.sqrt(dx * dx + dz * dz), min = c.r + rad; if (d < min) { if (d < 1e-4) { dx = 1; dz = 0; d = 1; } x = c.x + dx / d * min; z = c.z + dz / d * min; } }
        else {
          var lx = (x - c.x) * c.cs - (z - c.z) * c.sn, lz = (x - c.x) * c.sn + (z - c.z) * c.cs;
          var cx = MNR.clamp(lx, -c.hw, c.hw), cz = MNR.clamp(lz, -c.hd, c.hd), ex = lx - cx, ez = lz - cz, e = Math.sqrt(ex * ex + ez * ez);
          if (e < rad) {
            if (e < 1e-4) { var px = c.hw - Math.abs(lx), pz = c.hd - Math.abs(lz); if (px < pz) lx = (lx < 0 ? -1 : 1) * (c.hw + rad); else lz = (lz < 0 ? -1 : 1) * (c.hd + rad); }
            else { lx = cx + ex / e * rad; lz = cz + ez / e * rad; }
            x = c.x + lx * c.cs + lz * c.sn; z = c.z - lx * c.sn + lz * c.cs;
          }
        }
      }
    }
    return { x: x, z: z };
  };
  /* ارتفاع ما تقف عليه القدمان: الأرض، أو سطح عائق منخفض تحت اللاعب */
  W.floor = function (x, z, feet) {
    var h = W.H(x, z), L = W.near(x, z);
    for (var i = 0; i < L.length; i++) {
      var c = L[i]; if (c.top > 50 || feet < c.top - STEP || c.top < h) continue;
      var inside = c.t === 0 ? ((x - c.x) * (x - c.x) + (z - c.z) * (z - c.z) < c.r * c.r) : (Math.abs((x - c.x) * c.cs - (z - c.z) * c.sn) < c.hw && Math.abs((x - c.x) * c.sn + (z - c.z) * c.cs) < c.hd);
      if (inside && c.top > h) h = c.top;
    }
    return h;
  };
  /* هل النقطة داخل عائق عالٍ؟ (للكاميرا) */
  W.blocked = function (x, y, z) {
    var L = W.near(x, z);
    for (var i = 0; i < L.length; i++) {
      var c = L[i]; if (y > c.top) continue;
      if (c.t === 0) { if ((x - c.x) * (x - c.x) + (z - c.z) * (z - c.z) < c.r * c.r) return true; }
      else if (Math.abs((x - c.x) * c.cs - (z - c.z) * c.sn) < c.hw && Math.abs((x - c.x) * c.sn + (z - c.z) * c.cs) < c.hd) return true;
    }
    return false;
  };

  /* ---------- أشكال مشتركة ---------- */
  var PR = W.props = {};
  /* تسجيل عائق من داخل إطار الدفعة المحلي: top ارتفاع السطح فوق قاعدة الشكل (يُترك فارغًا للعائق العالي) */
  PR.cc = function (b, x, y, z, r, top) { var p = b.world(x, y, z); return W.colC(p.x, p.z, r, top == null ? null : p.y + top); };
  PR.cb = function (b, x, y, z, hw, hd, ry, top) { var p = b.world(x, y, z); return W.colB(p.x, p.z, hw, hd, b.rotY() + (ry || 0), top == null ? null : p.y + top); };
  PR.palm = function (b, x, y, z, h, rnd) {
    var lean = (rnd() - 0.5) * 0.5, dir = rnd() * 6.28, n = 5;
    for (var i = 0; i < n; i++) { var t = i / n, ox = Math.cos(dir) * lean * t * t * 3, oz = Math.sin(dir) * lean * t * t * 3; b.cyl(x + ox, y + t * h, z + oz, 0.3 - 0.028 * i, h / n + 0.08, i % 2 ? '#8C6A46' : '#7A5B3B', 7, 0.9); }
    var cx = x + Math.cos(dir) * lean * 3, cz = z + Math.sin(dir) * lean * 3, cy = y + h, k = 7, a0 = rnd() * 6.28;
    for (var j = 0; j < k; j++) { var a = a0 + j * 6.283 / k, len = 2.9 + rnd() * 0.7; b.box(cx + Math.cos(a) * len * 0.45, cy - 0.5, cz - Math.sin(a) * len * 0.45, len, 0.07, 0.62, j % 2 ? '#4F8A4B' : '#3F7A45', a, 1, 0, -0.42); }
    b.sph(cx, cy + 0.05, cz, 0.42, 0.36, 0.42, '#6B4E2E');
    PR.cc(b, x, y, z, 0.42);
  };
  PR.tree = function (b, x, y, z, s, rnd) {
    b.cyl(x, y, z, 0.28 * s, 2.1 * s, '#7A5B3B', 7, 0.8);
    var g1 = rnd() > 0.5 ? '#4E9A55' : '#5BA65C';
    b.sph(x, y + 3 * s, z, 1.9 * s, 1.6 * s, 1.9 * s, g1); b.sph(x + 0.9 * s, y + 2.5 * s, z + 0.4 * s, 1.2 * s, 1.0 * s, 1.2 * s, '#458C4E'); b.sph(x - 0.8 * s, y + 2.7 * s, z - 0.5 * s, 1.25 * s, 1.05 * s, 1.25 * s, '#62AE60');
    PR.cc(b, x, y, z, 0.4 * s);
  };
  PR.rock = function (b, x, y, z, s, rnd) { b.sph(x, y + 0.2 * s, z, 0.9 * s, 0.55 * s, 0.75 * s, '#A39C8E'); if (rnd() > 0.4) b.sph(x + 0.6 * s, y + 0.12 * s, z + 0.3 * s, 0.5 * s, 0.34 * s, 0.45 * s, '#8F887B'); if (s > 1.1) PR.cc(b, x, y, z, 0.7 * s, 0.75 * s); };
  PR.bush = function (b, x, y, z, s) { b.sph(x, y + 0.35 * s, z, 0.7 * s, 0.5 * s, 0.7 * s, '#5C9A50'); };
  PR.lamp = function (b, x, y, z, lights) {
    b.cyl(x, y, z, 0.1, 3.5, '#2A2848', 6); b.box(x, y + 3.5, z, 0.5, 0.12, 0.5, '#2A2848'); b.box(x, y + 3.62, z, 0.34, 0.42, 0.34, '#FFE2A0', 0, 1); b.cone(x, y + 4.04, z, 0.34, 0.26, '#2A2848', 4);
    var lp = b.world(x, y + 3.85, z); lights.push(lp.x, lp.y, lp.z); PR.cc(b, x, y, z, 0.18);
  };
  PR.crate = function (b, x, y, z, s, ry) { b.box(x, y, z, s, s, s, '#A9824F', ry || 0, 0.78); b.box(x, y + s, z, s + 0.06, 0.06, s + 0.06, '#8A673B', ry || 0); PR.cb(b, x, y, z, s / 2, s / 2, ry || 0, s + 0.06); };
  PR.bench = function (b, x, y, z, ry) { b.box(x, y + 0.42, z, 1.9, 0.1, 0.55, '#9A7446', ry); b.box(x, y, z, 1.7, 0.42, 0.12, '#5B5880', ry); PR.cb(b, x, y, z, 0.95, 0.3, ry, 0.55); };
  PR.flag = function (b, x, y, z, hex, ry) { b.cyl(x, y, z, 0.07, 5.2, '#ECEAFB', 6); b.box(x + Math.cos(ry || 0) * 0.75, y + 4.1, z - Math.sin(ry || 0) * 0.75, 1.4, 0.95, 0.04, hex, ry || 0, 1); PR.cc(b, x, y, z, 0.15); };
  PR.stall = function (b, x, y, z, ry, hex, rnd) {
    b.push(x, y, z, ry);
    b.box(0, 0, 0, 3.4, 0.95, 1.5, '#B08A57'); b.box(0, 0.95, 0, 3.6, 0.08, 1.7, '#8A673B');
    [-1.6, 1.6].forEach(function (px) { b.cyl(px, 0, -0.75, 0.07, 2.9, '#6B4E2E', 5); b.cyl(px, 0, 0.9, 0.07, 2.5, '#6B4E2E', 5); });
    for (var i = 0; i < 6; i++) b.box(-1.5 + i * 0.6, 2.62, 0.1, 0.6, 0.06, 2.1, i % 2 ? '#F7F3E8' : hex, 0, 1, 0.2);
    for (var j = 0; j < 4; j++) { var gx = -1.2 + j * 0.8; if (rnd() > 0.5) b.sph(gx, 1.2, 0, 0.26, 0.22, 0.26, ['#E9C46A', '#E2725B', '#6FA557', '#C99A3B'][j]); else b.box(gx, 1.03, 0, 0.5, 0.3, 0.5, ['#8D5B3C', '#C9B287', '#B4533A', '#D8C39A'][j], rnd()); }
    b.pop();
    PR.cb(b, x, y, z, 1.8, 0.85, ry, 3);
  };
  PR.arch = function (b, x, y, z, w, h, d, hex, ry) {
    b.push(x, y, z, ry);
    b.box(-w / 2, 0, 0, d, h, d, hex); b.box(w / 2, 0, 0, d, h, d, hex); b.box(0, h, 0, w + d, d * 0.8, d, hex, 0, 1);
    b.box(-w / 2 + d * 0.6, h - d * 0.55, 0, d * 0.9, d * 0.55, d * 0.9, hex, 0, 1, 0, 0.78); b.box(w / 2 - d * 0.6, h - d * 0.55, 0, d * 0.9, d * 0.55, d * 0.9, hex, 0, 1, 0, -0.78);
    b.pop();
    var cs = Math.cos(ry || 0), sn = Math.sin(ry || 0);
    PR.cc(b, x - cs * w / 2, y, z + sn * w / 2, d * 0.6); PR.cc(b, x + cs * w / 2, y, z - sn * w / 2, d * 0.6);
  };
  /* منصة التحدي: قاعدة سداسية ثابتة؛ والبلّورة فوقها متحركة تُلوَّن بحالة المحطة */
  PR.pedestal = function (b, x, y, z, hex) { b.cyl(x, y, z, 1.25, 0.3, '#B8B2C8', 6, 0.92); b.cyl(x, y + 0.3, z, 1.0, 0.22, '#ECEAFB', 6, 0.9); b.cyl(x, y + 0.52, z, 0.78, 0.06, hex, 6, 1, 1); return PR.cc(b, x, y, z, 1.15, 4); };
  PR.lighthouse = function (b, x, y, z, hex) {
    b.cyl(x, y, z, 3.6, 1.2, '#B8B2C8', 10, 0.9); b.cyl(x, y + 1.2, z, 2.6, 13.5, '#F7F3E8', 10, 0.64);
    [3.6, 7.4, 11.2].forEach(function (hh, i) { var r = 2.6 - (hh / 13.5) * (2.6 * 0.36); b.cyl(x, y + 1.2 + hh, z, r + 0.02, 1.5, hex, 10, 0.955, 1); });
    b.cyl(x, y + 14.7, z, 2.6, 0.35, '#3A3762', 10);                                                            // الشرفة
    for (var i = 0; i < 10; i++) { var a = i * 0.628; b.box(x + Math.cos(a) * 2.42, y + 15.05, z + Math.sin(a) * 2.42, 0.1, 1.0, 0.1, '#ECEAFB'); }
    b.cyl(x, y + 17.9, z, 1.9, 0.3, '#3A3762', 8); b.cone(x, y + 18.2, z, 2.1, 2.2, hex, 8, 1); b.cyl(x, y + 20.4, z, 0.08, 1.4, '#3A3762', 5);
    b.box(x, y + 1.2, z - 2.5, 1.2, 2.3, 0.3, '#3A3762');                                                        // الباب
    PR.cc(b, x, y, z, 3.7);
  };

  /* ---------- بناء العالم ---------- */
  W.build = function (scene, quality) {
    var hi = quality === 'high', low = quality === 'low';
    W.scene = scene; W.stations = []; W.scrolls = []; W.chests = []; W.drones = []; W.points = []; W.pearls = []; W.lampPos = []; W.dyn = []; W.beaconFx = {};
    W.spawn = { x: 0, z: 167, yaw: Math.PI };
    var root = W.root = new THREE.Group(); scene.add(root);

    /* الأرض */
    var N = low ? 150 : 230, size = 500, tg = new THREE.PlaneGeometry(size, size, N, N); tg.rotateX(-Math.PI / 2);
    var pa = tg.attributes.position, ca = new Float32Array(pa.count * 3);
    for (var i = 0; i < pa.count; i++) { var x = pa.getX(i), z = pa.getZ(i), h = W.H(x, z); pa.setY(i, h); var c = W.G(x, z, h); ca[i * 3] = c.r; ca[i * 3 + 1] = c.g; ca[i * 3 + 2] = c.b; }
    tg.setAttribute('color', new THREE.BufferAttribute(ca, 3)); tg.computeVertexNormals();
    var ground = new THREE.Mesh(tg, new THREE.MeshLambertMaterial({ vertexColors: true })); ground.receiveShadow = true; root.add(ground);

    /* البحر وزبده */
    var sea = W.sea = new THREE.Mesh(new THREE.CircleGeometry(1400, 40), new THREE.MeshLambertMaterial({ color: B.col('#1E6F8E'), transparent: true, opacity: 0.93 }));
    sea.rotation.x = -Math.PI / 2; sea.position.y = -0.62; root.add(sea);
    var foam = W.foam = new THREE.Mesh(new THREE.RingGeometry(203.5, 207.5, 72), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35, depthWrite: false }));
    foam.rotation.x = -Math.PI / 2; foam.position.y = -0.58; root.add(foam);

    /* السماء: تدرّج ووهج شمس، ونجوم تخفت مع الفجر */
    var sky = W.sky = new THREE.Mesh(new THREE.SphereGeometry(1200, 24, 14), new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, sunCol: { value: new THREE.Color() }, sunDir: { value: new THREE.Vector3(0, 1, 0) } },
      vertexShader: 'varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
      fragmentShader: 'uniform vec3 top;uniform vec3 hor;uniform vec3 sunCol;uniform vec3 sunDir;varying vec3 vP;void main(){vec3 d=normalize(vP);float h=clamp(d.y,0.0,1.0);vec3 c=mix(hor,top,pow(h,0.5));float s=max(dot(d,normalize(sunDir)),0.0);c+=sunCol*(pow(s,220.0)*1.1+pow(s,10.0)*0.22);gl_FragColor=vec4(c,1.0);}'
    }));
    scene.add(sky);
    var sp = [], rnd = MNR.rng(77);
    for (var s = 0; s < 420; s++) { var u = rnd() * 6.283, v = Math.acos(rnd() * 0.96), rr = 1100; sp.push(rr * Math.sin(v) * Math.cos(u), rr * Math.cos(v) + 20, rr * Math.sin(v) * Math.sin(u)); }
    var sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
    W.stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, transparent: true, depthWrite: false, fog: false })); scene.add(W.stars);
    var cb = new B.Batch();
    for (var k = 0; k < 12; k++) { var a = rnd() * 6.283, r = 420 + rnd() * 520, cx = Math.cos(a) * r, cz = Math.sin(a) * r, cy = 150 + rnd() * 90, w = 46 + rnd() * 50; cb.sph(cx, cy, cz, w, w * 0.14, w * 0.5, '#FFFFFF', 0.94); cb.sph(cx + w * 0.5, cy - 3, cz + 8, w * 0.6, w * 0.1, w * 0.36, '#FFFFFF', 0.94); cb.sph(cx - w * 0.55, cy - 4, cz - 7, w * 0.5, w * 0.09, w * 0.3, '#FFFFFF', 0.94); }
    W.clouds = cb.mesh(new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.9, fog: false, depthWrite: false })); scene.add(W.clouds);

    /* الإضاءة */
    W.hemi = new THREE.HemisphereLight(0xffffff, 0x444444, 1); scene.add(W.hemi);
    W.sun = new THREE.DirectionalLight(0xffffff, 1); scene.add(W.sun); scene.add(W.sun.target);
    if (hi) { W.sun.castShadow = true; var sh = W.sun.shadow; sh.mapSize.set(2048, 2048); sh.camera.left = -46; sh.camera.right = 46; sh.camera.top = 46; sh.camera.bottom = -46; sh.camera.near = 10; sh.camera.far = 420; sh.bias = -0.0006; sh.normalBias = 0.05; }
    scene.fog = new THREE.Fog(0x000000, 90, low ? 330 : 470);

    /* الأماكن (23-places.js) تملأ الدفعات: st للأشكال المضاءة، و gl لما يتوهج (نوافذ ومصابيح) */
    var st = new B.Batch(), gl = new B.Batch(), water = new B.Batch();
    W.places(st, gl, water, quality);

    /* النخل والشجر والصخر على امتداد الجزيرة، ببذرة ثابتة */
    var r2 = MNR.rng(2026), placed = 0, want = low ? 110 : 190, guard = 0;
    function free(x, z, pad) {
      var rr = Math.sqrt(x * x + z * z); if (rr > 193 || rr < 40) return false;
      if (W.roadDist(x, z) < 5.5 + pad) return false; if (dist(x, z, W.HARBOR) < 27) return false;
      var rc = W.raceCoord(x, z); if (rc.t > -0.1 && rc.t < 1.1 && rc.d < 9) return false;
      for (var q = 0; q < MNR.BEACONS.length; q++) if (dist(x, z, MNR.BEACONS[q].c) < 53) return false;
      return true;
    }
    while (placed < want && guard++ < 4000) {
      var px = (r2() - 0.5) * 400, pz = (r2() - 0.5) * 400; if (!free(px, pz, 0)) continue;
      var rr2 = Math.sqrt(px * px + pz * pz), py = W.H(px, pz), t = r2();
      if (rr2 > 150 || t < 0.42) PR.palm(st, px, py, pz, 5 + r2() * 3, r2); else if (t < 0.6) PR.tree(st, px, py, pz, 0.9 + r2() * 0.5, r2); else if (t < 0.82) PR.rock(st, px, py, pz, 0.6 + r2() * 1.1, r2); else PR.bush(st, px, py, pz, 0.7 + r2() * 0.8);
      placed++;
    }
    /* مصابيح الطرق */
    W.ringPts.forEach(function (p, i2) { if (i2 % 3) return; var n = Math.sqrt(p.x * p.x + p.z * p.z), ox = p.x / n * 4.6, oz = p.z / n * 4.6, lx = p.x + (i2 % 2 ? ox : -ox), lz = p.z + (i2 % 2 ? oz : -oz); for (var q = 0; q < MNR.BEACONS.length; q++) if (dist(lx, lz, MNR.BEACONS[q].c) < 27) return; if (dist(lx, lz, W.HARBOR) < 21) return; PR.lamp(st, lx, W.H(lx, lz), lz, W.lampPos); });
    [0].concat(MNR.BEACONS.map(function (b) { return b.a; })).forEach(function (a3) { [50, 82].forEach(function (rr3, j) { var p3 = W.P(a3 + (j ? 2.6 : -4.2), rr3); PR.lamp(st, p3.x, W.H(p3.x, p3.z), p3.z, W.lampPos); }); });

    var m1 = st.mesh(); m1.castShadow = hi; m1.receiveShadow = hi; root.add(m1);
    root.add(gl.mesh(new THREE.MeshBasicMaterial({ vertexColors: true })));
    W.water = water.mesh(new THREE.MeshLambertMaterial({ vertexColors: true, transparent: true, opacity: 0.85 })); root.add(W.water);
    /* وهج المصابيح: نقاط في طلب رسم واحد */
    var lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(W.lampPos, 3));
    W.lampGlow = new THREE.Points(lg, new THREE.PointsMaterial({ map: B.glowTex(), color: B.col('#FFD98A'), size: 5.5, sizeAttenuation: true, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false })); root.add(W.lampGlow);
    W.setDawn(0, true);
    return W;
  };

  /* ---------- من آخر الليل إلى الضحى: t من 0 (لا منارة) إلى 1 (كل المنارات) ---------- */
  var KEYS = [
    { t: 0, top: '#0B0F2B', hor: '#2B2A5E', sun: '#7C6BD6', hemiS: '#7C86D8', hemiG: '#2E2C52', hi: 0.74, si: 0.2, sc: '#9FA8FF', el: -4, fogN: 70 },
    { t: 0.3, top: '#1B2459', hor: '#C9788F', sun: '#FFB37A', hemiS: '#9396D6', hemiG: '#4A3B4A', hi: 0.66, si: 0.4, sc: '#FFC29A', el: 5, fogN: 80 },
    { t: 0.6, top: '#3D7CCB', hor: '#FFD2A0', sun: '#FFE0A8', hemiS: '#BFD4F2', hemiG: '#7A6A55', hi: 0.6, si: 0.56, sc: '#FFE6BF', el: 20, fogN: 95 },
    { t: 1, top: '#2F8FE6', hor: '#CDEBFA', sun: '#FFF4D6', hemiS: '#DDEBFA', hemiG: '#8F8468', hi: 0.58, si: 0.66, sc: '#FFF6E0', el: 46, fogN: 120 }
  ];
  var cA = new THREE.Color(), cB = new THREE.Color();
  function mixHex(a, b, t, lin) { cA.set(a); cB.set(b); cA.lerp(cB, t); if (lin) cA.convertSRGBToLinear(); return cA; }
  W.dawn = 0; W.dawnTo = 0;
  W.setDawn = function (t, now) { W.dawnTo = MNR.clamp(t, 0, 1); if (now) { W.dawn = W.dawnTo; applyDawn(); } };
  function applyDawn() {
    var t = W.dawn, i = 0; while (i < KEYS.length - 2 && t > KEYS[i + 1].t) i++;
    var a = KEYS[i], b = KEYS[i + 1], k = MNR.clamp((t - a.t) / (b.t - a.t), 0, 1), u = W.sky.material.uniforms;
    u.top.value.copy(mixHex(a.top, b.top, k)); u.hor.value.copy(mixHex(a.hor, b.hor, k)); u.sunCol.value.copy(mixHex(a.sun, b.sun, k));
    var el = MNR.lerp(a.el, b.el, k) * D2R, az = 0.7; u.sunDir.value.set(Math.cos(el) * Math.sin(az), Math.sin(el), -Math.cos(el) * Math.cos(az));
    W.scene.fog.color.copy(mixHex(a.hor, b.hor, k, true)); W.scene.fog.near = MNR.lerp(a.fogN, b.fogN, k);
    W.hemi.color.copy(mixHex(a.hemiS, b.hemiS, k, true)); W.hemi.groundColor.copy(mixHex(a.hemiG, b.hemiG, k, true)); W.hemi.intensity = MNR.lerp(a.hi, b.hi, k);
    W.sun.color.copy(mixHex(a.sc, b.sc, k, true)); W.sun.intensity = MNR.lerp(a.si, b.si, k);
    W.sunDir = u.sunDir.value; W.stars.material.opacity = MNR.clamp(1 - t * 2.2, 0, 1); W.lampGlow.material.opacity = 0.95 - t * 0.7;
    W.clouds.material.opacity = 0.12 + t * 0.7; if (W.pearlGlow) W.pearlGlow.material.opacity = 0.7 - t * 0.4; W.sea.material.color.copy(mixHex('#14395E', '#1E86A8', t, true));
  }
  /* يُنادى كل إطار: الشمس تتبع اللاعب (للظل)، والبحر يتنفس، والفجر ينساب */
  W.tick = function (dt, time, px, pz) {
    if (Math.abs(W.dawn - W.dawnTo) > 0.0005) { W.dawn += (W.dawnTo - W.dawn) * Math.min(1, dt * 0.6); applyDawn(); }
    var d = W.sunDir; W.sun.position.set(px + d.x * 160, Math.max(30, d.y * 160) + 20, pz + d.z * 160); W.sun.target.position.set(px, 0, pz);
    W.sea.position.y = -0.62 + Math.sin(time * 0.7) * 0.05; W.foam.material.opacity = 0.26 + Math.sin(time * 0.9) * 0.1; W.foam.scale.setScalar(1 + Math.sin(time * 0.7) * 0.004);
    W.clouds.rotation.y = time * 0.004; W.sky.position.set(px, 0, pz); W.stars.position.set(px, 0, pz);
  };
})();
