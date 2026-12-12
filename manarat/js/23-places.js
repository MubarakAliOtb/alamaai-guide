/* ================= «نداء المنارات» — الأماكن (manarat/js/23-places.js) =================
   سبع مناطق لكل منها منارة ومجال من مجالات المادة: سوق المكارم، دار الحديث، درب القوافل، مرصد اليقين،
   واحة التدبر، ساحة الجامع، مدرسة الترتيل؛ ثم الفرضة (البداية) والساحة الكبرى ومضمار البوابات.
   لا أشخاص في العالم: الحرّاس فوانيس طائرة. والمسجد لا يُصعد عليه، ولا نص شرعي على أرض أو مجسّم. */
(function () {
  'use strict';
  var MNR = window.MNR, THREE = window.THREE, B = MNR.B, W = MNR.W, PR = W.props;
  var D2R = Math.PI / 180, WARM = '#FFD98A', STONE = '#D8D2C6', DARK = '#3A3762', WOOD = '#8A673B', WHITE = '#F7F3E8', WATER = '#2A9BC0';

  W.places = function (st, gl, wt, quality) {
    var rnd = MNR.rng(909);
    function frame(x, y, z, ry, fn) { st.push(x, y, z, ry); gl.push(x, y, z, ry); wt.push(x, y, z, ry); fn(); st.pop(); gl.pop(); wt.pop(); }
    function win(x, y, z, w, h, ry) { gl.box(x, y, z, w, h, 0.08, WARM, ry || 0, 1); }
    function pearl(lx, ly, lz) { var p = st.world(lx, ly, lz); W.pearls.push({ x: p.x, y: p.y, z: p.z }); }
    function point(kind, lx, ly, lz, r, extra) { var p = st.world(lx, ly, lz), o = Object.assign({ kind: kind, x: p.x, y: p.y, z: p.z, r: r }, extra || {}); W.points.push(o); return o; }

    /* صندوق الحكمة: لغز منطقي يُفتح بحلّه */
    function chest(id, lx, ly, lz) {
      var p = st.world(lx, ly, lz), g = new THREE.Group(), lid = new THREE.Group();
      var base = B.part(B.gBox(), '#8A5A2B'); base.scale.set(1.15, 0.6, 0.78); base.position.y = 0.3; g.add(base);
      var band = B.part(B.gBox(), '#E9C46A'); band.scale.set(0.16, 0.62, 0.8); band.position.y = 0.3; g.add(band);
      var top = B.part(B.gBox(), '#A9702F'); top.scale.set(1.19, 0.26, 0.82); top.position.set(0, 0.13, 0.41); lid.add(top);
      var lock = B.part(B.gBox(), '#E9C46A'); lock.scale.set(0.2, 0.2, 0.06); lock.position.set(0, 0.02, 0.83); lid.add(lock);
      lid.position.set(0, 0.6, -0.41); g.add(lid);
      var glow = B.glow('#E9C46A', 3, 0.5); glow.position.y = 0.7; g.add(glow);
      g.position.set(p.x, p.y, p.z); g.rotation.y = st.rotY() + Math.PI; W.root.add(g);
      var C = { id: id, x: p.x, y: p.y, z: p.z, mesh: g, lid: lid, glow: glow }; W.chests.push(C);
      W.colC(p.x, p.z, 0.75, p.y + 0.9); W.points.push({ kind: 'chest', C: C, x: p.x, y: p.y, z: p.z, r: 2.7 }); return C;
    }
    /* مخطوطة «قبس»: بطاقة حوار وتدبر من فئتها */
    function scroll(id, cat, lx, ly, lz) {
      var p = st.world(lx, ly, lz), g = new THREE.Group();
      var roll = B.part(B.gCyl(8), '#F4EEDD', { emissive: '#F4EEDD', emissiveIntensity: 0.35 }); roll.scale.set(0.13, 0.72, 0.13); roll.rotation.z = Math.PI / 2; g.add(roll);
      [-0.4, 0.4].forEach(function (x) { var k = B.part(B.gSph(6, 5), '#8A5A2B'); k.scale.setScalar(0.11); k.position.x = x; g.add(k); });
      var rb = B.part(B.gBox(), '#34D399', { basic: 1 }); rb.scale.set(0.09, 0.28, 0.28); g.add(rb);
      var glow = B.glow('#34D399', 2.6, 0.55); g.add(glow);
      g.position.set(p.x, p.y + 1.25, p.z); W.root.add(g);
      var S = { id: id, cat: cat, x: p.x, y: p.y, z: p.z, mesh: g, baseY: p.y + 1.25 }; W.scrolls.push(S);
      W.points.push({ kind: 'scroll', S: S, x: p.x, y: p.y, z: p.z, r: 2.3 }); return S;
    }
    function house(x, z, w, h, d, wall, ry, o) {
      o = o || {};
      frame(x, o.y || 0, z, ry, function () {
        st.box(0, 0, 0, w, h, d, wall, 0, 0.84); st.box(0, h, 0, w + 0.5, 0.34, d + 0.5, o.trim || WHITE, 0, 1);
        if (o.door !== 0) { st.box(0, 0, -d / 2 - 0.04, 1.5, 2.5, 0.12, '#5B3E2B'); st.box(0, 2.5, -d / 2 - 0.04, 1.9, 0.2, 0.16, o.trim || WHITE); }
        var n = Math.max(0, Math.floor((w - 3.2) / 2.3));
        for (var i = 0; i < n; i++) { var wx = n === 1 ? w / 2 - 1.5 : -w / 2 + 1.3 + i * ((w - 2.6) / (n - 1)); if (Math.abs(wx) < 1.5) continue; win(wx, 2.0, -d / 2 - 0.03, 0.9, 1.3); }
        if (o.fn) o.fn();
        PR.cb(st, 0, 0, 0, w / 2, d / 2, 0);
      });
    }
    function pavilion(x, z, hex) {
      frame(x, 0, z, 0, function () {
        st.cyl(0, 0, 0, 3.5, 0.3, STONE, 8);
        [[-2.3, -2.3], [2.3, -2.3], [-2.3, 2.3], [2.3, 2.3]].forEach(function (p) { st.cyl(p[0], 0.3, p[1], 0.18, 3.1, WHITE, 6); });
        st.add(B.gCone(4), B.M(0, 4.25, 0, 4.2, 1.7, 4.2, 0, Math.PI / 4, 0), hex, 1);
        PR.cc(st, 0, 0, 0, 3.5, 0.3);
      });
    }
    function tent(x, z, r, c1, c2, gy) {
      frame(x, gy || 0, z, rnd() * 6.28, function () {
        st.cone(0, 0, 0, r, r * 0.95, c1, 8, 0.9); st.cone(0, r * 0.6, 0, r * 0.44, r * 0.42, c2, 8, 1); st.cyl(0, 0, 0, 0.07, r * 1.18, WOOD, 5);
        st.box(0, 0, -r * 0.8, r * 0.5, r * 0.52, 0.2, '#4A3B2A', 0, 1, 0.38);
        PR.cc(st, 0, 0, 0, r * 0.86);
      });
    }

    /* ---------- ما تشترك فيه المناطق: المنارة ولوحة الاسم والحارس ومصابيح الساحة ---------- */
    function common(b) {
      PR.lighthouse(st, 0, 0, 36, b.css);
      var lp = st.world(0, 16.45, 36);
      var lamp = new THREE.Mesh(B.gCyl(8), new THREE.MeshBasicMaterial({ color: B.col('#4A4672') })); lamp.scale.set(1.55, 2.85, 1.55); lamp.position.set(lp.x, lp.y, lp.z);
      var beam = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 2.4, 170, 10, 1, true), new THREE.MeshBasicMaterial({ color: B.col(b.css), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
      beam.position.set(lp.x, lp.y + 85, lp.z); beam.visible = false;
      var glow = B.glow(b.css, 30, 0); glow.position.set(lp.x, lp.y, lp.z);
      W.root.add(lamp); W.root.add(beam); W.root.add(glow);
      W.beaconFx[b.id] = { lamp: lamp, beam: beam, glow: glow, x: lp.x, y: lp.y, z: lp.z, k: 0, to: 0, col: B.col(b.css) };
      [-150, -110, -70, 70, 110, 150].forEach(function (a) { PR.lamp(st, Math.sin(a * D2R) * 26.6, 0, Math.cos(a * D2R) * 26.6, W.lampPos); });
      PR.flag(st, -6.6, 0, -25.6, b.css, Math.PI / 2); PR.flag(st, 6.6, 0, -25.6, b.css, Math.PI / 2);
      st.box(-11.6, 0, -23.6, 0.24, 2.9, 0.24, DARK); st.box(-7.4, 0, -23.6, 0.24, 2.9, 0.24, DARK); st.box(-9.5, 1.45, -23.6, 4.5, 1.55, 0.16, '#17162E');
      var sp = st.world(-9.5, 2.22, -23.7), sg = B.sign([b.place, b.dom], 4.3, 1.4); sg.position.set(sp.x, sp.y, sp.z); sg.rotation.y = b.ry + Math.PI; W.root.add(sg);
      PR.cb(st, -9.5, 0, -23.6, 2.3, 0.2, 0);
      var dp = st.world(7.6, 1.95, -20.5), dr = MNR.makeDrone(b.css, true); dr.position.set(dp.x, dp.y, dp.z); dr.userData.baseY = dp.y; W.root.add(dr);
      W.drones.push({ id: b.id, mesh: dr }); W.points.push({ kind: 'drone', b: b, x: dp.x, y: dp.y - 1.9, z: dp.z, r: 3.8 });
      [0, 72, 144, 216, 288].forEach(function (a) { pearl(Math.sin(a * D2R) * 6.6, 0.9, Math.cos(a * D2R) * 6.6); });
    }

    var THEME = {
      /* سوق المكارم: بسطات وبيت بادكير وخان، كأسواق الكويت القديمة */
      akhlaq: function () {
        var cs = ['#E2725B', '#2EC4B6', '#C99A3B', '#6D28D9'];
        [-34, -27, -20, -13].forEach(function (x, i) { PR.stall(st, x, 0, 31, Math.PI, cs[i % 4], rnd); });
        [13, 20, 27, 34].forEach(function (x, i) { PR.stall(st, x, 0, 31, Math.PI, cs[(i + 2) % 4], rnd); });
        house(-31, 14.5, 10, 5.4, 8, '#E9DCC3', 0, { fn: function () {
          st.box(3, 5.4, 1.5, 3, 6.4, 3, '#E0D1B4'); st.box(3, 11.8, 1.5, 3.5, 0.3, 3.5, WHITE, 0, 1);
          for (var i = 0; i < 3; i++) { st.box(2.1 + i * 0.9, 9.2, -0.03, 0.34, 2.2, 0.1, '#6B5B45'); st.box(4.53, 9.2, 0.6 + i * 0.9, 0.1, 2.2, 0.34, '#6B5B45'); }
        } });
        house(31, 14.5, 12, 4.6, 7, '#E4D3B2', 0, { door: 0, fn: function () { for (var i = 0; i < 4; i++) { st.box(-4.5 + i * 3, 0, -3.55, 1.9, 3.3, 0.12, '#4A3B2A'); gl.box(-4.5 + i * 3, 0.5, -3.62, 1.1, 1.7, 0.06, WARM, 0, 1); } } });
        PR.crate(st, -9.6, 0, 27, 1.1, 0.3); PR.crate(st, -8.1, 0, 28.5, 0.9, 0.9); PR.crate(st, 9.6, 0, 27.4, 1.2, -0.2); PR.crate(st, 8.3, 0, 26, 0.8, 0.5);
        [[-5, 29.5], [-6.2, 30.4], [5.2, 29.8]].forEach(function (p) { st.cyl(p[0], 0, p[1], 0.5, 1.0, '#B4533A', 8, 0.7); st.cyl(p[0], 1.0, p[1], 0.3, 0.12, '#8D3F2A', 8); PR.cc(st, p[0], 0, p[1], 0.5, 1.1); });
        pearl(-9.6, 2.1, 27); pearl(9.6, 2.2, 27.4); pearl(-23.5, 0.9, 27); pearl(23.5, 0.9, 27);
        chest('ch_akhlaq', -22, 0, 22.5); scroll('sc_akhlaq', 'mir', -38.6, 0, 20.2);
      },
      /* دار الحديث: قاعة بأعمدة، ودرج من كتب عملاقة */
      hadith: function () {
        frame(-28, 0, 26, 0, function () {
          st.box(0, 0, 0, 17.5, 0.5, 14, STONE); st.box(0, 0.5, 0.6, 15, 7.4, 11, '#EFE6D2', 0, 0.84);
          for (var i = 0; i < 6; i++) { var cx = -6.5 + i * 2.6; st.cyl(cx, 0.5, -5.9, 0.42, 6.3, WHITE, 8, 0.88); st.box(cx, 6.8, -5.9, 1.1, 0.3, 1.1, WHITE); }
          st.box(0, 7.1, -5.4, 15.6, 0.9, 2.3, '#EFE6D2'); st.box(0, 7.9, 0.2, 16.2, 0.5, 12.6, WHITE, 0, 1); st.box(0, 8.4, 0.2, 12, 0.6, 9, '#C99A3B', 0, 1); st.box(0, 9.0, 0.2, 7, 0.5, 5, '#B4862F', 0, 1);
          st.box(0, 0.5, -4.95, 2.2, 3.6, 0.14, '#5B3E2B'); win(-4.6, 2.2, -4.93, 1.0, 2.6); win(4.6, 2.2, -4.93, 1.0, 2.6);
          PR.cb(st, 0, 0, 0, 8.75, 7, 0, 0.5); PR.cb(st, 0, 0, 0.6, 7.5, 5.5, 0);
        });
        var bc = ['#6D28D9', '#2EC4B6', '#C99A3B', '#E2725B', '#2563EB'];
        for (var i = 0; i < 5; i++) {
          var bx = 23.5 + i * 1.7, bz = 22 + (i % 2 ? 0.35 : -0.35), by = i * 0.5, r = (i % 2 ? 0.1 : -0.08);
          st.box(bx, by, bz, 4.6, 0.07, 3.4, bc[i], r, 1); st.box(bx, by + 0.07, bz, 4.4, 0.36, 3.2, '#F4EEDD', r, 0.9); st.box(bx, by + 0.43, bz, 4.6, 0.07, 3.4, bc[i], r, 1);
          PR.cb(st, bx, 0, bz, 2.3, 1.7, r, by + 0.5);
        }
        pearl(25.2, 1.9, 22); pearl(28.6, 2.9, 22); pearl(-28, 1.4, 19);
        pavilion(27, -17, '#C99A3B'); pavilion(-28, -17, '#C99A3B');
        chest('ch_hadith', 27, 0.3, -17); scroll('sc_hadith', 'lens', 30.3, 2.5, 22);
      },
      /* درب القوافل: خيام وبئر وواحة بين الكثبان */
      sira: function (b, gy) {
        tent(-27, 20, 4.2, '#F4EEDD', '#B4533A', gy(-27, 20)); tent(-18, 31, 3.4, '#F4EEDD', '#C99A3B', gy(-18, 31)); tent(22, 30, 3.8, '#F4EEDD', '#2EC4B6', gy(22, 30)); tent(31, 17, 4.4, '#F4EEDD', '#B4533A', gy(31, 17));
        frame(-29, gy(-29, -17), -17, 0, function () {
          st.cyl(0, 0, 0, 1.5, 0.9, STONE, 10); wt.cyl(0, 0.68, 0, 1.25, 0.1, WATER, 10); st.box(-1.35, 0, 0, 0.2, 2.6, 0.2, WOOD); st.box(1.35, 0, 0, 0.2, 2.6, 0.2, WOOD); st.box(0, 2.6, 0, 3.1, 0.2, 0.26, WOOD); st.cyl(0, 1.5, 0, 0.22, 0.4, '#6B4E2E', 6);
          PR.cc(st, 0, 0, 0, 1.6, 4);
        });
        frame(29, gy(29, -19), -19, 0, function () {
          wt.cyl(0, 0.04, 0, 5, 0.06, WATER, 14);
          for (var i = 0; i < 10; i++) st.sph(Math.cos(i * 0.628) * 5.2, 0.1, Math.sin(i * 0.628) * 5.2, 0.55, 0.3, 0.5, '#A39C8E');
          for (var j = 0; j < 5; j++) PR.palm(st, Math.cos(j * 1.256 + 0.4) * 7.2, 0, Math.sin(j * 1.256 + 0.4) * 7.2, 5 + rnd() * 2.2, rnd);
          PR.cc(st, 0, 0, 0, 5, 4);
        });
        [[-22, 23.5], [-21, 25], [26, 25.5]].forEach(function (p) { PR.crate(st, p[0], gy(p[0], p[1]), p[1], 0.9, rnd()); });
        [[18, 24], [-13, 27]].forEach(function (p) { st.cyl(p[0], gy(p[0], p[1]), p[1], 0.45, 0.9, '#B4533A', 8, 0.7); PR.cc(st, p[0], 0, p[1], 0.45); });
        [-3.2, 3.2].forEach(function (x) { [27.5, 30.5].forEach(function (z) { st.box(x, gy(x, z), z, 0.5, 1.1, 0.5, STONE); st.cone(x, gy(x, z) + 1.1, z, 0.4, 0.4, STONE, 4); }); });
        pearl(-27, gy(-27, 26) + 0.9, 26); pearl(22, gy(22, 36) + 0.9, 36); pearl(29, gy(29, -19) + 0.9, -11.5);
        chest('ch_sira', -24, gy(-24, -13), -13); scroll('sc_sira', 'hun', -45, gy(-45, 30), 30);
      },
      /* مرصد اليقين: قبة ومناظير وذات الحلق، على هضبة تشرف على الجزيرة */
      aqida: function () {
        frame(-26, 0, 22, 0.5, function () {
          st.cyl(0, 0, 0, 7.3, 0.5, STONE, 12); st.cyl(0, 0.5, 0, 6.6, 4.6, '#EEF1F6', 12, 1, 0.86); st.cyl(0, 5.1, 0, 6.9, 0.4, '#58A6FF', 12, 1, 1); st.dome(0, 5.5, 0, 6.5, 5.6, '#DDE6F2');
          st.cyl(0, 7.4, 3.6, 0.85, 6.8, DARK, 8, 0.85, 1, 0.95); gl.cyl(0, 10.15, 7.45, 0.62, 0.12, '#CDEBFA', 8, 1, 1, 0.95);
          st.box(0, 0.5, -6.5, 1.8, 2.8, 0.3, DARK); gl.box(0, 3.5, -6.62, 1.2, 0.3, 0.06, WARM, 0, 1);
          PR.cc(st, 0, 0, 0, 7.1);
        });
        [[22, 24, -0.6], [29, 15, -1.0], [17, 31, -0.2]].forEach(function (p) {
          frame(p[0], 0, p[1], p[2], function () { st.cone(0, 0, 0, 0.72, 1.5, '#5B5880', 3); st.cyl(0, 1.3, 0.3, 0.17, 2.0, '#ECEAFB', 8, 0.8, 1, -1.0); st.cyl(0, 1.26, -0.5, 0.09, 0.4, DARK, 6, 1, 1, -1.0); PR.cc(st, 0, 0, 0, 0.65); });
        });
        frame(27, 0, -18, 0, function () {
          st.cyl(0, 0, 0, 2.3, 0.5, STONE, 8); st.cyl(0, 0.5, 0, 0.25, 1.5, DARK, 6);
          st.add(B.gTorus(0.045, 22), B.M(0, 3.9, 0, 1.9, 1.9, 1.9, 0, 0, 0), '#C99A3B', 1); st.add(B.gTorus(0.045, 22), B.M(0, 3.9, 0, 1.9, 1.9, 1.9, Math.PI / 2, 0, 0), '#C99A3B', 1); st.add(B.gTorus(0.045, 22), B.M(0, 3.9, 0, 1.75, 1.75, 1.75, 0.9, 0.6, 0), '#E9C46A', 1);
          gl.sph(0, 3.9, 0, 0.5, 0.5, 0.5, '#58A6FF', 1); PR.cc(st, 0, 0, 0, 2.3, 0.5);
        });
        pearl(27, 1.5, -15.6); pearl(-14, 0.9, 30); pearl(12, 0.9, 33);
        chest('ch_aqida', 21, 0, -13.5); scroll('sc_aqida', 'ghw', -36.5, 0, 28.5);
      },
      /* واحة التدبر: نافورة وأشجار وجوسق وبركة عليها جسر */
      tadabbur: function () {
        st.cyl(0, 0, 0, 2.9, 0.55, STONE, 12); wt.cyl(0, 0.4, 0, 2.55, 0.12, WATER, 12); st.cyl(0, 0, 0, 0.5, 1.5, STONE, 8); st.cyl(0, 1.5, 0, 1.1, 0.18, STONE, 10); wt.cyl(0, 1.6, 0, 0.95, 0.08, WATER, 10); gl.sph(0, 2.15, 0, 0.2, 0.5, 0.2, '#CDEBFA', 1);
        PR.cc(st, 0, 0, 0, 3.0, 4);
        for (var i = 0; i < 12; i++) { var a = (-104 + i * (208 / 11)) * D2R, rr = 30 + (i % 2) * 4.5, x = Math.sin(a) * rr, z = Math.cos(a) * rr; if (Math.abs(x) < 6.5 && z > 26) continue; if (Math.abs(z) < 8) continue; PR.tree(st, x, 0, z, 1 + rnd() * 0.4, rnd); }
        for (var j = 0; j < 14; j++) { var a2 = (-128 + j * (256 / 13)) * D2R, x2 = Math.sin(a2) * 27.8, z2 = Math.cos(a2) * 27.8; if (Math.abs(z2) < 7.5 && Math.abs(x2) > 20) continue; if (Math.abs(x2) < 5 && z2 > 20) continue; st.box(x2, 0, z2, 2.7, 0.35, 1.3, '#7A5B3B', a2 + Math.PI / 2); st.box(x2, 0.35, z2, 2.4, 0.22, 1.0, ['#F2A6B6', '#F6D66A', '#FFFFFF', '#C4B5FD'][j % 4], a2 + Math.PI / 2, 1); }
        frame(-30, 0, 24, 0, function () {
          st.cyl(0, 0, 0, 4.5, 0.45, STONE, 8); for (var k = 0; k < 8; k++) st.cyl(Math.cos(k * 0.785 + 0.39) * 3.8, 0.45, Math.sin(k * 0.785 + 0.39) * 3.8, 0.2, 3.2, WHITE, 6);
          st.cyl(0, 3.65, 0, 4.5, 0.3, WHITE, 8); st.dome(0, 3.95, 0, 4.2, 2.4, '#2EC4B6'); st.cyl(0, 6.3, 0, 0.08, 0.8, '#C99A3B', 5);
          PR.cc(st, 0, 0, 0, 4.5, 0.45); chest('ch_tadabbur', 0, 0.45, 0);
        });
        frame(29, 0, 24, 0.4, function () {
          wt.cyl(0, 0.04, 0, 6.5, 0.06, WATER, 16); for (var k = 0; k < 12; k++) st.sph(Math.cos(k * 0.524) * 6.7, 0.1, Math.sin(k * 0.524) * 6.7, 0.5, 0.28, 0.45, '#A39C8E');
          [[-5.6, 0.3], [-4.2, 0.7], [-2.8, 1.05], [-1.4, 1.25], [0, 1.3], [1.4, 1.25], [2.8, 1.05], [4.2, 0.7], [5.6, 0.3]].forEach(function (s) { st.box(s[0], 0, 0, 1.45, s[1], 2.3, '#B08A57', 0, 0.85); PR.cb(st, s[0], 0, 0, 0.725, 1.15, 0, s[1]); });
          [-1.15, 1.15].forEach(function (z) { st.box(0, 1.3, z, 8.4, 0.5, 0.1, '#8A673B', 0, 1); });
          PR.cb(st, 0, 0, 4.1, 5.3, 2.9, 0); PR.cb(st, 0, 0, -4.1, 5.3, 2.9, 0);                       // الماء لا يُمشى عليه: العبور من الجسر
          scroll('sc_tadabbur', 'tad', 0, 1.3, 0); pearl(-4.2, 1.6, 0); pearl(4.2, 1.6, 0);
        });
        PR.bench(st, -9.5, 0, -22, 0.42); PR.bench(st, 9.5, 0, -22, -0.42);
        pearl(-30, 1.4, 19); pearl(0, 0.9, 30.5);
      },
      /* ساحة الجامع: مسجد بقبة ومئذنة وميضأة */
      fiqh: function () {
        frame(-29, 0, 26, 0, function () {
          st.box(0, 0, 0, 19.5, 0.45, 16.5, STONE); st.box(0, 0.45, 0.5, 16, 7, 12.5, '#F3EDE0', 0, 0.86); st.box(0, 7.45, 0.5, 16.6, 0.5, 13.1, WHITE, 0, 1);
          st.cyl(0, 7.95, 0.5, 5.2, 1.3, '#F3EDE0', 12); st.dome(0, 9.25, 0.5, 5.0, 4.6, '#3DBE7B'); st.cyl(0, 13.8, 0.5, 0.1, 1.2, '#C99A3B', 5); st.sph(0, 15.15, 0.5, 0.28, 0.28, 0.28, '#C99A3B', 1);
          [[-6.6, -4.6], [6.6, -4.6], [-6.6, 5.6], [6.6, 5.6]].forEach(function (p) { st.dome(p[0], 7.95, p[1], 1.5, 1.5, '#3DBE7B'); });
          st.box(0, 0.45, -5.95, 5.2, 6.2, 0.5, '#E9DFCB'); st.box(0, 0.45, -6.22, 2.7, 4.5, 0.14, DARK); gl.box(0, 0.8, -6.3, 1.7, 3.2, 0.06, WARM, 0, 1);
          [-6, -3.9, 3.9, 6].forEach(function (x) { win(x, 2.5, -5.78, 0.95, 2.6); });
          st.box(10.6, 0, -6.4, 2.8, 5, 2.8, '#F3EDE0', 0, 0.86); st.cyl(10.6, 5, -6.4, 1.15, 11, '#F3EDE0', 8, 0.85); st.cyl(10.6, 16, -6.4, 1.75, 0.35, WHITE, 8, 1, 1);
          for (var i = 0; i < 8; i++) st.box(10.6 + Math.cos(i * 0.785) * 1.6, 16.35, -6.4 + Math.sin(i * 0.785) * 1.6, 0.1, 0.8, 0.1, WHITE);
          st.cyl(10.6, 16.35, -6.4, 0.8, 3.2, '#F3EDE0', 8, 0.9); gl.box(10.6, 17.2, -7.22, 0.5, 1.2, 0.05, WARM, 0, 1); st.cone(10.6, 19.55, -6.4, 1.05, 2.6, '#3DBE7B', 8, 1); st.cyl(10.6, 22.15, -6.4, 0.07, 1.0, '#C99A3B', 5);
          PR.cb(st, 0, 0, 0, 9.75, 8.25, 0, 0.45); PR.cb(st, 0, 0, 0.5, 8, 6.25, 0); PR.cb(st, 10.6, 0, -6.4, 1.5, 1.5, 0);
        });
        frame(27, 0, 22, 0, function () {
          st.cyl(0, 0, 0, 3.2, 0.6, STONE, 8); wt.cyl(0, 0.48, 0, 2.8, 0.1, WATER, 8); st.cyl(0, 0, 0, 0.6, 1.4, STONE, 8);
          for (var i = 0; i < 8; i++) st.cyl(Math.cos(i * 0.785 + 0.39) * 3.9, 0, Math.sin(i * 0.785 + 0.39) * 3.9, 0.18, 3.5, WHITE, 6);
          st.cyl(0, 3.5, 0, 4.5, 0.3, WHITE, 8); st.dome(0, 3.8, 0, 3.6, 1.9, '#3DBE7B'); PR.cc(st, 0, 0, 0, 3.3, 4);
        });
        PR.palm(st, -14.5, 0, -19, 6.2, rnd); PR.palm(st, 14.5, 0, -19, 6.6, rnd); PR.palm(st, 36, 0, 15, 5.8, rnd); PR.palm(st, 20, 0, 30, 6, rnd);
        PR.bench(st, 21, 0, 16.5, 0.9); pearl(-29, 1.35, 16.5); pearl(-17, 0.9, 28); pearl(27, 0.9, 27.5);
        chest('ch_fiqh', 24, 0, -15); scroll('sc_fiqh', 'khy', -41.2, 0, 32);
      },
      /* مدرسة الترتيل: فناء بأقواس، ونفق من حلقات كموجات الصوت */
      tartil: function () {
        frame(28, 0, 25, 0, function () {
          st.box(0, 0, 2.6, 16, 5.2, 5, '#EADFCB', 0, 0.86); st.box(-6.5, 0, -2.6, 3, 5.2, 5.4, '#EADFCB', 0, 0.86); st.box(6.5, 0, -2.6, 3, 5.2, 5.4, '#EADFCB', 0, 0.86);
          st.box(0, 5.2, 2.6, 16.5, 0.34, 5.5, WHITE, 0, 1); st.box(-6.5, 5.2, -2.6, 3.5, 0.34, 5.9, WHITE, 0, 1); st.box(6.5, 5.2, -2.6, 3.5, 0.34, 5.9, WHITE, 0, 1);
          for (var i = 0; i < 4; i++) { st.box(-3.75 + i * 2.5, 0, 0.06, 1.7, 3.4, 0.12, '#4A3B2A'); gl.box(-3.75 + i * 2.5, 0.5, 0.0, 1.0, 2.0, 0.06, WARM, 0, 1); }
          st.cyl(0, 5.54, 2.6, 2.4, 0.5, '#EADFCB', 10); st.dome(0, 6.04, 2.6, 2.2, 1.8, '#9B7BF0');
          st.box(0, 0, -2.4, 9.6, 0.12, 4.4, '#8E79D6', 0, 1); st.box(0, 0.12, -2.4, 8.6, 0.02, 3.6, '#B9A8F2', 0, 1);
          PR.cb(st, 0, 0, 2.6, 8, 2.5, 0); PR.cb(st, -6.5, 0, -2.6, 1.5, 2.7, 0); PR.cb(st, 6.5, 0, -2.6, 1.5, 2.7, 0);
          chest('ch_tartil', 0, 0.12, -2.6);
        });
        frame(-30, 0, 22, 0.25, function () {
          for (var i = 0; i < 6; i++) {
            var r = 1.7 + i * 0.32, x = -6 + i * 2.4;
            st.add(B.gTorus(0.075, 18), B.M(x, r + 0.12, 0, r, r, r, 0, Math.PI / 2, 0), i % 2 ? '#9B7BF0' : '#ECEAFB', 1);
            PR.cc(st, x, 0, -(r + 0.02), 0.3); PR.cc(st, x, 0, r + 0.02, 0.3); if (i % 2 === 0) pearl(x, 1.1, 0);
          }
          scroll('sc_tartil', 'law', 9, 0, 0);
        });
        PR.flag(st, 16.5, 0, 17, '#9B7BF0', 0.4); PR.flag(st, 39.5, 0, 17, '#9B7BF0', 0.4); PR.bench(st, -12, 0, -21, 0.5);
      }
    };

    MNR.BEACONS.forEach(function (b) {
      var y0 = W.H(b.c.x, b.c.z), cs = Math.cos(b.ry), sn = Math.sin(b.ry);
      function gy(lx, lz) { return W.H(b.c.x + lx * cs + lz * sn, b.c.z - lx * sn + lz * cs) - y0; }
      frame(b.c.x, y0, b.c.z, b.ry, function () { common(b); THEME[b.id](b, gy); });
    });

    /* ---------- الفرضة: نقطة البداية ---------- */
    function dhow(x, z, ry, boardable) {
      frame(x, -0.62, z, ry, function () {
        st.add(B.gDome(12, 5), B.M(0, 1.15, 0, 1.75, 1.75, 5.6, Math.PI, 0, 0), '#7A4E2A', 1); st.add(B.gCyl(12), B.M(0, 1.12, 0, 1.62, 0.14, 5.4, 0, 0, 0), '#B08A57', 1);
        st.box(0, 1.1, 5.25, 0.26, 2.3, 0.32, '#5B3E2B', 0, 1, -0.5); st.box(0, 1.19, -3.7, 2.2, 1.05, 2.3, '#8A5A2B'); st.box(0, 2.24, -3.7, 2.5, 0.12, 2.6, '#5B3E2B', 0, 1);
        st.cyl(0, 1.19, 0.9, 0.13, 7.6, '#5B3E2B', 6); st.cyl(0, 5.1, 0.55, 0.08, 8.6, '#5B3E2B', 5, 1, 1, 1.05);
        st.add(B.gCone(3), B.M(0.06, 5.0, 1.0, 3.0, 5.6, 0.07, 0.14, 0.52, 0), '#F4EEDD', 0.94);
        gl.box(0, 2.4, -3.7, 0.3, 0.3, 0.3, WARM, 0, 1);
        if (boardable) { PR.cb(st, 0, 0, 0, 1.45, 5.0, 0, 1.19); PR.cb(st, 0, 0, -3.7, 1.1, 1.15, 0, 4); }
      });
    }
    frame(0, 0, 0, 0, function () {
      st.box(0, -1.4, 207, 5, 1.85, 58, '#9A7446', 0, 0.8);
      for (var z = 182; z <= 234; z += 8) { st.cyl(-2.7, -2.4, z, 0.22, 3.4, '#6B4E2E', 6); st.cyl(2.7, -2.4, z, 0.22, 3.4, '#6B4E2E', 6); }
      PR.cb(st, 0, 0, 207, 2.5, 29, 0, 0.45);
      st.box(3.6, 0.38, 221, 2.9, 0.1, 1.3, '#B08A57'); PR.cb(st, 3.6, 0, 221, 1.45, 0.65, 0, 0.5);
      dhow(6.25, 222, 0, true); dhow(-34, 262, 0.5, false); dhow(46, 276, -0.8, false);
      scroll('sc_harbor', 'law', 6.25, 0.57, 225.2); pearl(0, 1.35, 233); pearl(6.25, 1.5, 219.5); pearl(0, 1.35, 215); pearl(0, 1.35, 197);
      /* المتجر: شخصيات وأزياء وزينة تُشترى باللآلئ */
      house(-18.5, 160, 8, 4.4, 6, '#EADFCB', -Math.PI / 2, { fn: function () {
        for (var i = 0; i < 7; i++) st.box(-3.6 + i * 1.2, 3.0, -4.0, 1.2, 0.07, 2.2, i % 2 ? '#F7F3E8' : '#6D28D9', 0, 1, -0.22);
        [-3.9, 3.9].forEach(function (x) { st.cyl(x, 0, -4.9, 0.08, 2.8, '#6B4E2E', 5); });
        [['#34D399', -2.6], ['#E2725B', -1.3], ['#2563EB', 1.3], ['#C99A3B', 2.6]].forEach(function (c) { st.box(c[1], 1.2, -3.35, 0.8, 1.3, 0.08, c[0], 0, 1); });
        st.box(0, 2.6, -3.3, 6.4, 0.08, 0.08, '#6B4E2E');
      } });
      var shp = point('shop', -13.4, 0, 160, 3.4); st.cyl(-13.2, 0, 163.6, 0.5, 0.9, '#6D28D9', 8, 0.8); PR.cc(st, -13.2, 0, 163.6, 0.5, 1);
      var ssg = B.sign(['المتجر'], 3.8, 0.8, '#6D28D9', '#FFFFFF'); var s1 = st.world(-14.4, 3.75, 160); ssg.position.set(s1.x, s1.y, s1.z); ssg.rotation.y = Math.PI / 2; W.root.add(ssg);
      /* صالة الألعاب: مظلة فيها ثلاث آلات أركيد بجوار المتجر */
      frame(-17, 0, 146.5, -Math.PI / 2, function () {
        st.box(0, 0, 0, 8.4, 0.12, 4.6, '#3A3762', 0, 1);
        [[-3.9, -2.1], [3.9, -2.1], [-3.9, 2.1], [3.9, 2.1]].forEach(function (p) { st.cyl(p[0], 0, p[1], 0.09, 3.2, '#2B2650', 6); PR.cc(st, p[0], 0, p[1], 0.14); });
        st.box(0, 3.2, 0, 8.6, 0.22, 4.8, '#2B2650', 0, 1); gl.box(0, 3.22, -2.42, 8.6, 0.08, 0.05, '#34D399', 0, 1); gl.box(0, 3.22, 2.42, 8.6, 0.08, 0.05, '#A78BFA', 0, 1);
        [[-2.6, '#34D399'], [0, '#7DD3FC'], [2.6, '#FDBA74']].forEach(function (a) {
          var x = a[0]; st.box(x, 0.12, 0.6, 1.1, 1.75, 0.8, '#1F1D3D', 0, 1); st.box(x + 0.57, 0.12, 0.6, 0.06, 1.8, 0.82, a[1], 0, 1); st.box(x - 0.57, 0.12, 0.6, 0.06, 1.8, 0.82, a[1], 0, 1);
          gl.box(x, 1.22, 0.19, 0.8, 0.56, 0.04, a[1], 0, 1); gl.box(x, 1.88, 0.24, 1.05, 0.2, 0.08, '#ECEAFB', 0, 1);
          st.box(x, 0.92, 0.08, 1.0, 0.1, 0.42, '#3A3762', 0, 1, -0.3); st.cyl(x - 0.22, 0.98, 0.02, 0.03, 0.14, '#ECEAFB', 5); st.sph(x - 0.22, 1.13, 0.02, 0.06, 0.06, 0.06, '#F28B82');
          gl.sph(x + 0.1, 1.0, 0.05, 0.045, 0.03, 0.045, '#34D399', 1); gl.sph(x + 0.27, 1.0, 0.05, 0.045, 0.03, 0.045, '#FDE047', 1);
        });
        PR.cb(st, 0, 0, 0.6, 4.0, 0.45, 0, 2);
        var asg = B.sign(['صالة الألعاب'], 4.6, 0.8, '#17162E', '#34D399'), a1 = st.world(0, 3.72, -2.47); asg.position.set(a1.x, a1.y, a1.z); asg.rotation.y = Math.PI / 2; W.root.add(asg);
        point('arcade', 0, 0, -1.7, 3.2);
      });
      /* لوحة الموسم الثاني والمنظار */
      st.box(8.2, 0, 176.4, 0.22, 3.2, 0.22, DARK); st.box(12.4, 0, 176.4, 0.22, 3.2, 0.22, DARK); st.box(10.3, 1.4, 176.4, 4.6, 1.9, 0.16, '#17162E'); PR.cb(st, 10.3, 0, 176.4, 2.4, 0.2, 0);
      var sb = B.sign(MNR.data.seasonOpen(2) ? ['الموسم الثاني', 'انطلق · ابدأه من شاشة البداية'] : ['الموسم الثاني', 'قريبًا · انظر عبر المنظار'], 4.4, 1.7), s2 = st.world(10.3, 2.35, 176.3); sb.position.set(s2.x, s2.y, s2.z); sb.rotation.y = Math.PI; W.root.add(sb);
      st.cone(14.6, 0, 178.5, 0.75, 1.5, '#5B5880', 3); st.cyl(14.6, 1.3, 178.8, 0.19, 2.1, '#ECEAFB', 8, 0.8, 1, 1.25); PR.cc(st, 14.6, 0, 178.5, 0.7);
      point('scope', 14.6, 0, 177.2, 3.0);
      PR.crate(st, -7.5, 0, 174.5, 1.2, 0.2); PR.crate(st, -6, 0, 175.8, 0.9, 0.7); PR.crate(st, -8.4, 0, 176.2, 0.8, 1.1); pearl(-7.5, 2.2, 174.5);
      [[-9.5, 171.5], [-4.2, 177.5]].forEach(function (p) { st.cyl(p[0], 0, p[1], 0.55, 1.1, '#8A5A2B', 10, 0.85); st.cyl(p[0], 0.4, p[1], 0.57, 0.08, '#3A3762', 10); PR.cc(st, p[0], 0, p[1], 0.55, 1.1); });
      [[-13, 145], [13, 145], [-13, 172], [16, 166]].forEach(function (p) { PR.lamp(st, p[0], 0, p[1], W.lampPos); });
      PR.flag(st, -4.4, 0, 178.4, '#34D399', Math.PI / 2); PR.flag(st, 4.4, 0, 178.4, '#6D28D9', Math.PI / 2);
      PR.palm(st, -22, 0, 172, 6.5, rnd); PR.palm(st, 22, 0, 170, 6, rnd); PR.palm(st, 24, 0, 150, 7, rnd); PR.bench(st, 9, 0, 150.5, 0.2);
      chest('ch_harbor', 15.5, 0, 156.5);
      [0, 60, 120, 180, 240, 300].forEach(function (a) { pearl(Math.sin(a * D2R) * 8, 0.9, 156 + Math.cos(a * D2R) * 8); });

      /* ---------- الساحة الكبرى: بوابة ساحة التحدي، وأعمدة المنارات السبع ---------- */
      st.cyl(0, 0, 0, 7.6, 0.45, '#B8B2C8', 16, 0.96); PR.cc(st, 0, 0, 0, 7.6, 0.45);
      st.box(-3.7, 0.45, 0, 1.5, 8.5, 1.5, '#ECEAFB', 0, 0.86); st.box(3.7, 0.45, 0, 1.5, 8.5, 1.5, '#ECEAFB', 0, 0.86); st.box(0, 8.95, 0, 10.4, 1.3, 1.7, DARK, 0, 1); st.box(0, 10.25, 0, 7, 0.5, 1.3, '#6D28D9', 0, 1);
      gl.box(0, 8.97, 0.87, 9.6, 0.1, 0.05, '#34D399', 0, 1); gl.box(0, 8.97, -0.87, 9.6, 0.1, 0.05, '#34D399', 0, 1);
      PR.cb(st, -3.7, 0, 0, 0.8, 0.8, 0); PR.cb(st, 3.7, 0, 0, 0.8, 0.8, 0);
      var portal = new THREE.Mesh(new THREE.PlaneGeometry(5.9, 8.5), new THREE.MeshBasicMaterial({ color: B.col('#17162E'), transparent: true, opacity: 0.6, side: THREE.DoubleSide, depthWrite: false }));
      portal.position.set(0, 4.7, 0); W.root.add(portal); var pg = B.glow('#34D399', 14, 0); pg.position.set(0, 5, 0); W.root.add(pg);
      W.gate = { mesh: portal, glow: pg, open: false, col: W.colB(0, 0, 2.95, 0.35, 0, 30) };
      point('gate', 0, 0.45, 2.6, 3.3);
      var gsg = B.sign(['ساحة التحدي الكبرى'], 6.4, 0.95, '#3A3762', '#FFFFFF'); gsg.position.set(0, 9.62, 0.88); W.root.add(gsg);
      var gsb = B.sign(['ساحة التحدي الكبرى'], 6.4, 0.95, '#3A3762', '#FFFFFF'); gsb.position.set(0, 9.62, -0.88); gsb.rotation.y = Math.PI; W.root.add(gsb);
      MNR.BEACONS.forEach(function (b) {
        var p = W.P(b.a, 22); st.box(p.x, 0, p.z, 1.3, 5.4, 1.3, '#B8B2C8', b.ry, 0.85); st.box(p.x, 5.4, p.z, 1.7, 0.3, 1.7, '#ECEAFB', b.ry, 1); PR.cb(st, p.x, 0, p.z, 0.7, 0.7, b.ry);
        var gem = new THREE.Mesh(B.gOcta(), new THREE.MeshBasicMaterial({ color: B.col('#4A4672') })); gem.scale.set(0.5, 0.85, 0.5); gem.position.set(p.x, 6.75, p.z); W.root.add(gem);
        W.beaconFx[b.id].pylon = gem;
      });
      /* مضمار البوابات */
      var ra = W.RACE.a * D2R, p0 = W.P(W.RACE.a, W.RACE.r0 - 2), p1 = W.P(W.RACE.a, W.RACE.r1 + 2);
      PR.arch(st, p0.x, 0, p0.z, 12, 5.2, 0.9, '#ECEAFB', ra); PR.arch(st, p1.x, 0, p1.z, 12, 5.2, 0.9, '#34D399', ra);
      var rs = B.sign(['مضمار البوابات'], 7, 1.0, '#17162E', '#34D399'), rp = W.P(W.RACE.a, W.RACE.r0 - 2.6); rs.position.set(rp.x, 6.6, rp.z); rs.rotation.y = ra + Math.PI; W.root.add(rs);
      var rpt = W.P(W.RACE.a, W.RACE.r0 - 5); W.points.push({ kind: 'race', x: rpt.x, y: 0, z: rpt.z, r: 4.2 });

      /* أبراج على الساحل (تحية لأبراج الكويت) */
      var tw = W.P(338, 187);
      frame(tw.x, W.H(tw.x, tw.z), tw.z, 0.6, function () {
        st.cyl(0, 0, 0, 6.5, 0.5, STONE, 12);
        [[0, 0, 30, 5.2], [7, 3.5, 22, 3.6]].forEach(function (t) { st.cyl(t[0], 0.5, t[1], 1.5, t[2], WHITE, 10, 0.3); st.sph(t[0], t[2] * 0.6, t[1], t[3], t[3] * 0.82, t[3], '#2E7FB8', 0.8); if (t[2] > 25) st.sph(t[0], t[2] * 0.86, t[1], t[3] * 0.5, t[3] * 0.42, t[3] * 0.5, '#58A6FF', 0.8); PR.cc(st, t[0], 0, t[1], 1.6); });
        st.cyl(-6, 0.5, 4, 0.9, 19, WHITE, 8, 0.12); PR.cc(st, -6, 0, 4, 0.9); gl.sph(-6, 19.6, 4, 0.3, 0.3, 0.3, '#FF9E7A', 1);
        PR.cc(st, 0, 0, 0, 6.5, 0.5); pearl(3.5, 1.4, -4.5);
      });
    });

    /* لآلئ الدروب والشاطئ */
    W.ringPts.forEach(function (p, i) { if (i % 2) return; var n = Math.sqrt(p.x * p.x + p.z * p.z), off = (i % 4 ? 1.7 : -1.7), x = p.x + p.x / n * off, z = p.z + p.z / n * off; for (var q = 0; q < MNR.BEACONS.length; q++) { var c = MNR.BEACONS[q].c; if ((x - c.x) * (x - c.x) + (z - c.z) * (z - c.z) < 15 * 15) return; } W.pearls.push({ x: x, y: W.H(x, z) + 0.9, z: z }); });
    [0].concat(MNR.BEACONS.map(function (b) { return b.a; })).forEach(function (a) { [42, 58, 74, 90].forEach(function (r, j) { var p = W.P(a + (j % 2 ? 1 : -1) * 90 / r, r); W.pearls.push({ x: p.x, y: W.H(p.x, p.z) + 0.9, z: p.z }); }); });
    MNR.BEACONS.forEach(function (b) { [-22, 22].forEach(function (d) { var p = W.P(b.a + d, 191); W.pearls.push({ x: p.x, y: W.H(p.x, p.z) + 0.9, z: p.z }); }); });

    /* جزيرة الموسم الثاني: ظلّ بعيد في الأفق ووميض منارة */
    var ib = new B.Batch(), ip = W.P(14, 640);
    ib.push(ip.x, -2, ip.z, 0.3); ib.cone(0, 0, 0, 120, 46, '#1B1A3A', 7, 1); ib.cone(-95, 0, 30, 80, 30, '#1B1A3A', 6, 1); ib.cone(90, 0, -20, 95, 36, '#1B1A3A', 6, 1); ib.cyl(30, 30, 20, 3, 34, '#1B1A3A', 6, 0.6); ib.pop();
    W.isle = ib.mesh(new THREE.MeshBasicMaterial({ color: B.col('#2A2857'), fog: false })); W.root.add(W.isle);
    W.isleGlow = B.glow('#34D399', 60, 0.8); W.isleGlow.material.fog = false; W.isleGlow.position.set(ip.x + 30 * Math.cos(0.3) + 20 * Math.sin(0.3), 64, ip.z - 30 * Math.sin(0.3) + 20 * Math.cos(0.3)); W.root.add(W.isleGlow);
  };

  /* ---------- محطات التحدي: درس لكل محطة، بترتيب الخطة داخل كل منارة ---------- */
  W.setPack = function (pack) {
    if (W.stGroup) { W.root.remove(W.stGroup); if (W.stBase) W.stBase.geometry.dispose(); }
    (W.stCols || []).forEach(function (c) { c.top = -999; c.r = 0; c.hw = 0; c.hd = 0; });      // تعطيل عوائق المحطات السابقة
    W.points = W.points.filter(function (p) { return p.kind !== 'station'; }); W.stations = []; W.stCols = [];
    var g = W.stGroup = new THREE.Group(), bt = new B.Batch();
    MNR.BEACONS.forEach(function (b) {
      var Ls = pack.byBeacon[b.id] || [], n = Ls.length, y0 = W.H(b.c.x, b.c.z);
      bt.push(b.c.x, y0, b.c.z, b.ry);
      Ls.forEach(function (L, i) {
        var a = (-128 + 256 * (i + 0.5) / n) * D2R, rr = n > 6 ? (i % 2 ? 20 : 12.5) : 14.5, lx = Math.sin(a) * rr, lz = Math.cos(a) * rr;
        W.stCols.push(PR.pedestal(bt, lx, 0, lz, b.css));
        var p = bt.world(lx, 0, lz), gem = new THREE.Mesh(B.gOcta(), new THREE.MeshLambertMaterial({ color: 0xffffff }));
        gem.scale.set(0.44, 0.66, 0.44); gem.position.set(p.x, p.y + 1.8, p.z);
        var halo = B.glow(b.css, 3.4, 0.5); halo.position.copy(gem.position); g.add(gem); g.add(halo);
        var S = { L: L, b: b, x: p.x, y: p.y, z: p.z, gem: gem, halo: halo, i: i, state: '' }; W.stations.push(S);
        W.points.push({ kind: 'station', S: S, x: p.x, y: p.y, z: p.z, r: 3.2 });
      });
      bt.pop();
    });
    W.stBase = bt.mesh(); g.add(W.stBase); W.root.add(g);
  };

  /* ---------- مطابقة العالم لحالة اللاعب: ألوان المحطات، والمنارات الموقدة، والبوابة، والفجر ---------- */
  var GREY = B.col('#7C799A'), MINT = B.col('#34D399');
  W.refresh = function (instant) {
    var prog = MNR.prog, P = prog.P(); if (!P || !MNR.data.pack) return;
    W.stations.forEach(function (S) {
      var st = prog.passed(S.L) ? 'done' : (prog.unlocked(S.L) ? 'open' : 'lock'); if (st === S.state) return; S.state = st;
      var m = S.gem.material;
      if (st === 'done') { m.color.copy(MINT); m.emissive.copy(MINT).multiplyScalar(0.5); S.halo.material.color.copy(MINT); S.halo.material.opacity = 0.35; }
      else if (st === 'open') { m.color.copy(B.col(S.b.css)); m.emissive.copy(B.col(S.b.css)).multiplyScalar(0.55); S.halo.material.color.copy(B.col(S.b.css)); S.halo.material.opacity = 0.6; }
      else { m.color.copy(GREY); m.emissive.setRGB(0, 0, 0); S.halo.material.opacity = 0; }
    });
    var lit = 0, total = 0;
    MNR.BEACONS.forEach(function (b) { var x = prog.beacon(b.id), fx = W.beaconFx[b.id]; if (x.n) total++; fx.to = x.lit ? 1 : 0; if (x.lit) lit++; if (instant) fx.k = fx.to; });
    W.gate.open = prog.allLit(); W.gate.col.top = W.gate.open ? -999 : 30;
    W.chests.forEach(function (C) { var op = !!P.ch[C.id]; C.lid.rotation.x = op ? -1.25 : 0; C.glow.material.opacity = op ? 0 : 0.5; });
    W.scrolls.forEach(function (S) { S.mesh.visible = true; S.mesh.children[S.mesh.children.length - 1].material.opacity = P.sc[S.id] ? 0.15 : 0.55; });
    W.setDawn(total ? lit / total : 0, instant);
    if (W.pearlMesh) W.pearlRefresh();
  };

  /* ---------- اللآلئ: شبكة واحدة مكررة ---------- */
  var dummy = new THREE.Object3D();
  W.makePearls = function () {
    var n = W.pearls.length, m = W.pearlMesh = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.3, 1), new THREE.MeshLambertMaterial({ color: B.col('#F4FBF8'), emissive: B.col('#7FDDB9'), emissiveIntensity: 0.75 }), n);
    m.frustumCulled = false; W.root.add(m);
    var pos = []; W.pearls.forEach(function (p) { pos.push(p.x, p.y, p.z); });
    var gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    W.pearlGlow = new THREE.Points(gg, new THREE.PointsMaterial({ map: B.glowTex(), color: B.col('#7FDDB9'), size: 1.9, sizeAttenuation: true, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false })); W.root.add(W.pearlGlow);
    W.pearlRefresh();
  };
  W.pearlRefresh = function () {
    var P = MNR.prog.P(), got = (P && P.pg) || {}, ga = W.pearlGlow.geometry.attributes.position;
    W.pearls.forEach(function (p, i) {
      p.got = !!got[i]; dummy.position.set(p.x, p.got ? -50 : p.y, p.z); dummy.scale.setScalar(p.got ? 0.001 : 1); dummy.updateMatrix(); W.pearlMesh.setMatrixAt(i, dummy.matrix);
      ga.setY(i, p.got ? -50 : p.y);
    });
    W.pearlMesh.instanceMatrix.needsUpdate = true; ga.needsUpdate = true;
  };
  W.pearlTake = function (i) {
    var p = W.pearls[i]; p.got = true; dummy.position.set(p.x, -50, p.z); dummy.scale.setScalar(0.001); dummy.updateMatrix(); W.pearlMesh.setMatrixAt(i, dummy.matrix); W.pearlMesh.instanceMatrix.needsUpdate = true;
    var ga = W.pearlGlow.geometry.attributes.position; ga.setY(i, -50); ga.needsUpdate = true;
  };

  /* ---------- حركة ما يتحرك في العالم ---------- */
  W.animate = function (dt, time, px, pz) {
    for (var i = 0; i < W.stations.length; i++) {
      var S = W.stations[i], dx = S.x - px, dz = S.z - pz; if (dx * dx + dz * dz > 120 * 120) continue;
      S.gem.rotation.y += dt * (S.state === 'open' ? 1.6 : 0.5); S.gem.position.y = S.y + 1.8 + Math.sin(time * 2 + i) * 0.12; S.halo.position.y = S.gem.position.y;
      if (S.state === 'open') S.halo.material.opacity = 0.45 + Math.sin(time * 3 + i) * 0.2;
    }
    W.drones.forEach(function (d) { MNR.animDrone(d.mesh, dt, { x: px, z: pz }); });
    W.scrolls.forEach(function (S, k) { S.mesh.rotation.y += dt * 1.2; S.mesh.position.y = S.baseY + Math.sin(time * 1.6 + k) * 0.12; });
    MNR.BEACONS.forEach(function (b) {
      var fx = W.beaconFx[b.id]; if (Math.abs(fx.k - fx.to) > 0.001) fx.k += (fx.to - fx.k) * Math.min(1, dt * 1.2); else fx.k = fx.to;
      var k = fx.k; fx.beam.visible = k > 0.01; fx.beam.material.opacity = 0.2 * k + Math.sin(time * 2.2) * 0.03 * k; fx.beam.rotation.y += dt * 0.3;
      fx.glow.material.opacity = 0.75 * k; fx.lamp.material.color.copy(B.col('#4A4672')).lerp(fx.col, k);
      if (fx.pylon) { fx.pylon.material.color.copy(B.col('#4A4672')).lerp(fx.col, k); fx.pylon.rotation.y += dt * (0.4 + k); }
    });
    var g = W.gate; g.mesh.material.opacity = g.open ? 0.55 + Math.sin(time * 2.5) * 0.15 : 0.6; g.mesh.material.color.copy(g.open ? MINT : B.col('#17162E')); g.glow.material.opacity = g.open ? 0.5 : 0;
    W.isleGlow.material.opacity = 0.45 + Math.sin(time * 1.3) * 0.35;
  };
})();
