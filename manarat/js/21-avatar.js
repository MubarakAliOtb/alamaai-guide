/* ================= «نداء المنارات» — الشخصيات والرفيق (manarat/js/21-avatar.js) =================
   شخصيات اللاعب مجسّمات من أشكال أولية: «الطالب» بقميص أبيض وبنطال رمادي (بلا ملامح وجه؛ نظارة مستكشف)،
   وشخصيات رمزية للجميع: الآلي، وبدلة الفضاء، والقلم، والفانوس، والطوّاف، وحارس المنارات؛
   وللمتعلمة وحدها شخصيات رمزية: الفراشة، والوردة، والأرنب، واللؤلؤة، ومعها زينة (فيونكة، إكليل ورد، تاج).
   لا شخصية بهيئة امرأة في اللعبة. والرفيق «نبراس» وحرّاس المنارات فوانيس طائرة لا أشخاص. */
(function () {
  'use strict';
  var MNR = window.MNR, THREE = window.THREE, B = MNR.B;

  function part(g, hex, opt) { var m = B.part(g, hex, opt); m.castShadow = true; return m; }
  function box(w, h, d, hex, opt) { var m = part(B.gBox(), hex, opt); m.scale.set(w, h, d); return m; }
  function cyl(r, h, hex, seg, top, zs) { var m = part(B.gCyl(seg || 10, top == null ? 1 : top), hex); m.scale.set(r, h, r * (zs || 1)); return m; }
  function cone(r, h, hex, seg) { var m = part(B.gCone(seg || 8), hex); m.scale.set(r, h, r); return m; }
  function sph(r, hex, sy, sz, opt) { var m = part(B.gSph(10, 8), hex, opt); m.scale.set(r, r * (sy || 1), r * (sz || 1)); return m; }
  function dome(r, h, hex) { var m = part(B.gDome(10, 5), hex); m.scale.set(r, h, r); return m; }
  function at(m, x, y, z) { m.position.set(x, y, z); return m; }
  var DARK = '#17162E', MINT = '#34D399', STEEL = '#3A3762', SHELL = '#E8EAF2', LIT = { basic: 1 };

  function Avatar() {
    this.group = new THREE.Group(); this.body = new THREE.Group(); this.group.add(this.body);
    this.phase = 0; this.cheer = 0; this.t = 0; this.land = 0;
    this.shadow = new THREE.Mesh(new THREE.CircleGeometry(0.46, 18), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.26, depthWrite: false }));
    this.shadow.rotation.x = -Math.PI / 2; this.shadow.position.y = 0.04; this.group.add(this.shadow);
    var bd = this.board = new THREE.Group();      // لوح التنقل
    bd.add(at(box(0.5, 0.06, 1.4, DARK), 0, 0, 0)); bd.add(at(box(0.1, 0.065, 1.4, MINT, LIT), 0, 0, 0));
    bd.add(at(box(0.5, 0.05, 0.2, '#6D28D9'), 0, 0.03, 0.62)); var gl = B.glow(MINT, 1.6, 0.5); gl.position.y = -0.12; bd.add(gl);
    bd.position.y = 0.26; bd.visible = false; this.group.add(bd);
  }

  /* هيكل مشترك: وركان وساقان وجذع وذراعان ورأس، تتحرك كلها بالحركة نفسها */
  function rig(A, o) {
    var body = A.body, hips = A.hips = new THREE.Group(); hips.position.y = o.hipY; body.add(hips);
    function leg(x) {
      var g = new THREE.Group(); g.position.x = x;
      if (!o.noLegs) {
        g.add(at(o.round ? cyl(o.legW / 2, o.legH, o.legC, 8) : box(o.legW, o.legH, o.legW + 0.02, o.legC), 0, -o.legH / 2, 0));
        g.add(at(box(o.shoeW || o.legW + 0.02, 0.1, o.shoeL || 0.3, o.shoeC), 0, -o.legH - 0.03, 0.05));
      }
      hips.add(g); return g;
    }
    A.legL = leg(o.gap || 0.115); A.legR = leg(-(o.gap || 0.115));
    var torso = A.torso = new THREE.Group(); torso.position.y = o.hipY; body.add(torso);
    A.head = new THREE.Group(); A.head.position.y = o.headY == null ? 0.62 : o.headY; torso.add(A.head);
    return torso;
  }
  function arms(A, o, deco) {
    function arm(sx) {
      var g = new THREE.Group(); g.position.set(sx * o.x, o.y, 0); g.rotation.z = sx * 0.07;
      if (o.len) g.add(at(o.round ? cyl(o.w / 2, o.len, o.c, 8) : box(o.w, o.len, o.w + 0.01, o.c), 0, -o.len / 2, 0));
      g.add(at(sph(o.hr || 0.075, o.hc), 0, -(o.len || 0) - 0.05, 0));
      if (deco) deco(g, sx);
      A.torso.add(g); return g;
    }
    A.armL = arm(1); A.armR = arm(-1);
  }
  function visor(parent, y, z, w) { parent.add(at(box(w || 0.31, 0.085, 0.07, DARK), 0, y, z)); parent.add(at(box(w || 0.31, 0.016, 0.073, MINT, LIT), 0, y + 0.027, z)); }
  function backItem(A, bk, c, bz, fz) {
    var torso = A.torso;
    if (bk === 'bag') { torso.add(at(box(0.34, 0.4, 0.16, c), 0, 0.3, bz)); torso.add(at(box(0.34, 0.12, 0.17, DARK), 0, 0.44, bz)); torso.add(at(box(0.05, 0.5, 0.012, DARK), 0.15, 0.32, fz)); torso.add(at(box(0.05, 0.5, 0.012, DARK), -0.15, 0.32, fz)); }
    else if (bk === 'satchel') { var sc = cyl(0.075, 0.46, '#8B5E3C', 8); sc.rotation.z = Math.PI / 2 - 0.5; torso.add(at(sc, 0, 0.3, bz + 0.02)); var st = box(0.045, 0.74, 0.012, '#4A3B2A'); st.rotation.z = 0.62; torso.add(at(st, 0, 0.3, fz)); }
    else if (bk === 'lamp') { torso.add(at(box(0.13, 0.2, 0.13, STEEL), 0, 0.28, bz)); torso.add(at(box(0.09, 0.12, 0.135, '#FFE9A8', LIT), 0, 0.28, bz)); var lg = B.glow('#FFE9A8', 0.9, 0.5); lg.position.set(0, 0.28, bz - 0.05); torso.add(lg); }
    else if (bk === 'cape') cape(A, c, 0.57, bz + 0.07, 0.56, 0.95);
    else if (bk === 'pcape') cape(A, '#E9C46A', 0.57, bz + 0.07, 0.6, 1.0);
    else if (bk === 'kite') kite(A, c, bz);
  }
  /* طائرة ورقية تطير خلف الشخصية بخيطها */
  function kite(A, c, bz) {
    var k = A.kite = new THREE.Group(); k.position.set(0, 1.8, bz - 1.55); A.torso.add(k);
    var d = box(0.56, 0.56, 0.02, c); d.rotation.z = Math.PI / 4; k.add(d);
    var d2 = box(0.27, 0.27, 0.024, '#FFFFFF'); d2.rotation.z = Math.PI / 4; k.add(at(d2, 0, 0.2, 0));
    k.add(at(box(0.016, 0.8, 0.03, '#5B3E2B'), 0, 0, 0)); k.add(at(box(0.8, 0.016, 0.03, '#5B3E2B'), 0, 0.06, 0));
    for (var i = 0; i < 4; i++) { var t = box(0.11, 0.06, 0.02, i % 2 ? '#FFFFFF' : c); t.rotation.z = 0.5; k.add(at(t, Math.sin(i * 1.4) * 0.05, -0.5 - i * 0.15, 0)); }
    var dy = 1.4, dz = -1.5, s = cyl(0.007, Math.sqrt(dy * dy + dz * dz), '#ECEAFB', 4); s.castShadow = false; s.rotation.x = Math.atan2(dz, dy); A.torso.add(at(s, 0, 0.4 + dy / 2, bz + dz / 2));
  }
  function cape(A, hex, y, z, w, h) { var cp = A.cape = new THREE.Group(); cp.position.set(0, y, z); cp.add(at(box(w, h, 0.03, hex), 0, -h / 2, 0)); A.torso.add(cp); }

  var KIND = {
    /* الطالب: قميص أبيض وبنطال رمادي */
    student: function (A, av) {
      var skin = MNR.SKINS[av.skin] || MNR.SKINS[1], c = av.c, tw = 0.5, td = 0.28, fz = td / 2 + 0.006;
      var torso = rig(A, { hipY: 0.8, legW: 0.17, legH: 0.72, legC: '#8E919C', shoeC: '#23232B' });
      torso.add(at(box(tw, 0.6, td, '#F7F6FB'), 0, 0.3, 0)); torso.add(at(box(tw + 0.012, 0.05, td + 0.012, '#2B2B33'), 0, 0.02, 0));
      torso.add(at(box(0.016, 0.5, 0.012, '#D4D1E6'), 0, 0.32, fz)); torso.add(at(box(0.11, 0.1, 0.014, c), 0.13, 0.4, fz));
      torso.add(at(box(0.12, 0.05, 0.02, '#F7F6FB'), 0.07, 0.59, fz - 0.01)); torso.add(at(box(0.12, 0.05, 0.02, '#F7F6FB'), -0.07, 0.59, fz - 0.01));
      arms(A, { x: tw / 2 + 0.077, y: 0.55, w: 0.14, len: 0.24, c: '#F7F6FB', hc: skin }, function (g) { g.children[1].position.y = -0.55; g.add(at(box(0.105, 0.28, 0.11, skin), 0, -0.38, 0)); });
      var head = A.head, hk = av.head;
      head.add(at(cyl(0.07, 0.1, skin, 8), 0, 0.02, 0)); head.add(at(sph(0.21, skin, 1.08), 0, 0.27, 0)); visor(head, 0.285, 0.168);
      var hr = dome(0.224, 0.235, '#2B2118'); hr.rotation.x = -0.2; head.add(at(hr, 0, 0.285, -0.008));
      if (hk === 'gahfiya') head.add(at(cyl(0.2, 0.12, '#FBFAF6', 12), 0, 0.42, 0));
      if (hk === 'cap') { head.add(at(dome(0.232, 0.22, c), 0, 0.31, 0)); head.add(at(box(0.26, 0.025, 0.18, c), 0, 0.322, 0.27)); }
      if (hk === 'helmet') { head.add(at(dome(0.25, 0.26, '#F2F4F8'), 0, 0.29, 0)); head.add(at(box(0.52, 0.03, 0.52, c), 0, 0.3, 0)); head.add(at(box(0.07, 0.07, 0.05, '#FFE9A8', LIT), 0, 0.42, 0.22)); }
      if (hk === 'gradcap') {    // قبعة التخرّج: لمن اجتاز ساحة التحدي الكبرى
        head.add(at(cyl(0.205, 0.13, '#1E1B4B', 12), 0, 0.43, 0)); head.add(at(box(0.54, 0.035, 0.54, '#1E1B4B'), 0, 0.51, 0));
        head.add(at(sph(0.026, c), 0, 0.535, 0)); head.add(at(box(0.012, 0.2, 0.012, c), 0.25, 0.42, 0.06)); head.add(at(sph(0.03, c, 1.3), 0.25, 0.31, 0.06));
      }
      backItem(A, av.back, c, -(td / 2 + 0.09), fz);
    },
    /* الآلي: رجل آلي بشاشة في صدره وهوائي */
    robot: function (A, av) {
      var c = av.c, tw = 0.56, td = 0.36, fz = td / 2 + 0.006;
      var torso = rig(A, { hipY: 0.72, legW: 0.13, legH: 0.56, legC: STEEL, round: 1, shoeC: SHELL, shoeW: 0.2, shoeL: 0.34, gap: 0.14, headY: 0.68 });
      A.hips.add(at(box(0.42, 0.16, 0.26, STEEL), 0, 0, 0));
      torso.add(at(box(tw, 0.56, td, SHELL), 0, 0.36, 0)); torso.add(at(box(tw + 0.012, 0.07, td + 0.012, c), 0, 0.14, 0));
      torso.add(at(box(0.32, 0.2, 0.02, DARK), 0, 0.43, fz)); [-0.09, 0, 0.09].forEach(function (x, i) { torso.add(at(box(0.05, 0.05 + i * 0.035, 0.024, MINT, LIT), x, 0.38 + i * 0.0175, fz)); });
      [0.33, -0.33].forEach(function (x) { torso.add(at(sph(0.1, STEEL), x, 0.56, 0)); });
      arms(A, { x: 0.37, y: 0.56, w: 0.11, len: 0.46, c: STEEL, round: 1, hc: c, hr: 0.095 });
      var head = A.head; head.add(at(cyl(0.08, 0.1, STEEL, 8), 0, 0.02, 0)); head.add(at(box(0.46, 0.36, 0.38, SHELL), 0, 0.26, 0));
      head.add(at(box(0.38, 0.15, 0.03, DARK), 0, 0.27, 0.195)); [-0.09, 0.09].forEach(function (x) { head.add(at(box(0.09, 0.035, 0.034, MINT, LIT), x, 0.275, 0.195)); });
      [0.245, -0.245].forEach(function (x) { var e = cyl(0.075, 0.04, c, 10); e.rotation.z = Math.PI / 2; head.add(at(e, x, 0.26, 0)); });
      head.add(at(cyl(0.015, 0.2, STEEL, 5), 0.1, 0.54, 0)); head.add(at(sph(0.045, c, 1, 1, LIT), 0.1, 0.66, 0));
      backItem(A, av.back, c, -(td / 2 + 0.09), fz);
    },
    /* بدلة الفضاء: بدلة كاملة وخوذة بواقية داكنة */
    astro: function (A, av) {
      var c = av.c, tw = 0.58, td = 0.36, fz = td / 2 + 0.006, W = '#F2F4F8', GR = '#C9CBD6';
      var torso = rig(A, { hipY: 0.8, legW: 0.21, legH: 0.72, legC: W, shoeC: GR });
      [A.legL, A.legR].forEach(function (g) { g.add(at(box(0.225, 0.07, 0.245, c), 0, -0.52, 0)); });
      torso.add(at(box(tw, 0.6, td, W), 0, 0.3, 0)); torso.add(at(box(0.24, 0.15, 0.03, STEEL), 0, 0.36, fz)); torso.add(at(box(0.05, 0.04, 0.035, MINT, LIT), 0.06, 0.37, fz)); torso.add(at(box(0.05, 0.04, 0.035, c), -0.06, 0.37, fz));
      torso.add(at(box(tw + 0.012, 0.06, td + 0.012, c), 0, 0.03, 0)); torso.add(at(box(0.36, 0.44, 0.18, GR), 0, 0.32, -(td / 2 + 0.09)));
      arms(A, { x: tw / 2 + 0.097, y: 0.55, w: 0.17, len: 0.5, c: W, hc: GR, hr: 0.085 }, function (g) { g.add(at(box(0.185, 0.06, 0.195, c), 0, -0.36, 0)); });
      var head = A.head; head.add(at(cyl(0.12, 0.1, GR, 10), 0, 0.02, 0)); head.add(at(sph(0.3, W), 0, 0.28, 0)); head.add(at(sph(0.21, DARK, 0.72, 0.45), 0, 0.29, 0.2)); head.add(at(box(0.3, 0.014, 0.02, MINT, LIT), 0, 0.36, 0.268));
    },
    /* القلم: قلم يمشي، رمز العلم */
    pen: function (A, av) {
      var c = av.c;
      var torso = rig(A, { hipY: 0.42, legW: 0.09, legH: 0.34, legC: DARK, round: 1, shoeC: DARK, shoeW: 0.14, shoeL: 0.24, gap: 0.1, headY: 1.0 });
      torso.add(at(cyl(0.27, 0.86, c, 6), 0, 0.43, 0)); torso.add(at(cyl(0.278, 0.1, '#C9CBD6', 6), 0, 0.91, 0)); torso.add(at(cyl(0.272, 0.05, '#F2A6B6', 6), 0, 0.025, 0));
      torso.add(at(cone(0.27, 0.36, '#E8C99A', 6), 0, 1.14, 0)); torso.add(at(cone(0.1, 0.14, '#2B2B33', 6), 0, 1.27, 0));
      visor(torso, 0.66, 0.236, 0.3);
      arms(A, { x: 0.3, y: 0.56, w: 0.08, len: 0.36, c: DARK, round: 1, hc: '#ECEAFB', hr: 0.07 });
    },
    /* الفانوس: فانوس يمشي ويضيء */
    lantern: function (A, av) {
      var c = av.c;
      var torso = rig(A, { hipY: 0.4, legW: 0.09, legH: 0.32, legC: DARK, round: 1, shoeC: DARK, shoeW: 0.14, shoeL: 0.24, gap: 0.12, headY: 0.9 });
      torso.add(at(cyl(0.31, 0.12, STEEL, 8), 0, 0.06, 0)); var glass = part(B.gCyl(8), '#FFE2A0', LIT); glass.scale.set(0.25, 0.6, 0.25); torso.add(at(glass, 0, 0.42, 0));
      for (var i = 0; i < 4; i++) { var a = i * Math.PI / 2 + Math.PI / 4; torso.add(at(box(0.04, 0.62, 0.04, STEEL), Math.cos(a) * 0.255, 0.42, Math.sin(a) * 0.255)); }
      torso.add(at(cyl(0.33, 0.08, STEEL, 8), 0, 0.76, 0)); torso.add(at(cone(0.3, 0.28, c, 8), 0, 0.94, 0));
      var ring = part(B.gTorus(0.16, 12), STEEL); ring.scale.setScalar(0.1); torso.add(at(ring, 0, 1.16, 0));
      visor(torso, 0.5, 0.245, 0.26); var gl = B.glow('#FFE2A0', 2.1, 0.45); gl.position.y = 0.42; torso.add(gl);
      arms(A, { x: 0.34, y: 0.6, w: 0.08, len: 0.34, c: STEEL, round: 1, hc: '#ECEAFB', hr: 0.07 });
    },
    /* الطوّاف: آلي كروي يحلّق قرب الأرض */
    hover: function (A, av) {
      var c = av.c; A.hover = true;
      var torso = rig(A, { hipY: 0.72, noLegs: 1, headY: 0.7 });
      torso.add(at(sph(0.42, SHELL), 0, 0.3, 0)); var ring = part(B.gTorus(0.13, 20), c); ring.scale.setScalar(0.45); ring.rotation.x = Math.PI / 2; torso.add(at(ring, 0, 0.26, 0));
      torso.add(at(box(0.46, 0.13, 0.05, DARK), 0, 0.4, 0.375)); torso.add(at(box(0.46, 0.02, 0.054, MINT, LIT), 0, 0.44, 0.375));
      var th = cone(0.2, 0.2, STEEL, 8); th.rotation.x = Math.PI; torso.add(at(th, 0, -0.16, 0)); var gl = B.glow(MINT, 1.5, 0.6); gl.position.y = -0.3; torso.add(gl);
      torso.add(at(cyl(0.015, 0.2, STEEL, 5), 0, 0.8, 0)); torso.add(at(sph(0.045, c, 1, 1, LIT), 0, 0.92, 0));
      arms(A, { x: 0.56, y: 0.42, w: 0, len: 0, hc: c, hr: 0.1 });
    },
    /* حارس المنارات: درع ووشاح، لمن اجتاز ساحة التحدي الكبرى */
    guard: function (A, av) {
      var c = av.c, tw = 0.58, td = 0.34, fz = td / 2 + 0.006, AR = '#1E1B4B', AR2 = '#2A2357';
      var torso = rig(A, { hipY: 0.8, legW: 0.2, legH: 0.72, legC: AR2, shoeC: DARK, shoeW: 0.23 });
      [A.legL, A.legR].forEach(function (g) { g.add(at(box(0.215, 0.14, 0.235, STEEL), 0, -0.3, 0.005)); g.add(at(box(0.215, 0.03, 0.238, MINT, LIT), 0, -0.22, 0.005)); });
      torso.add(at(box(tw, 0.62, td, AR), 0, 0.31, 0)); torso.add(at(box(tw + 0.012, 0.07, td + 0.012, c), 0, 0.03, 0));
      var em = box(0.16, 0.16, 0.02, MINT, LIT); em.rotation.z = Math.PI / 4; torso.add(at(em, 0, 0.4, fz)); torso.add(at(box(0.3, 0.03, 0.014, MINT, LIT), 0, 0.2, fz));
      [0.3, -0.3].forEach(function (x) { torso.add(at(box(0.26, 0.1, td + 0.06, STEEL), x, 0.6, 0)); torso.add(at(box(0.26, 0.025, td + 0.064, MINT, LIT), x, 0.585, 0)); });
      arms(A, { x: tw / 2 + 0.092, y: 0.54, w: 0.16, len: 0.5, c: AR2, hc: STEEL, hr: 0.085 });
      var head = A.head; head.add(at(cyl(0.09, 0.1, STEEL, 8), 0, 0.02, 0)); head.add(at(sph(0.245, STEEL, 1.06), 0, 0.28, 0));
      head.add(at(box(0.32, 0.05, 0.07, MINT, LIT), 0, 0.29, 0.195)); head.add(at(box(0.05, 0.16, 0.42, c), 0, 0.5, -0.02));
      cape(A, c, 0.57, -(td / 2 + 0.02), 0.6, 1.0);
    }
  };

  /* ---------- شخصيات المتعلمة: رمزية لا هيئة امرأة ---------- */
  /* مزج لونين بالنظام نفسه الذي تُكتب به ألوان الهوية */
  function tint(a, b, t) {
    function rgb(h) { h = String(h).replace('#', ''); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
    var x = rgb(a), y = rgb(b);
    return '#' + x.map(function (v, i) { return ('0' + Math.round(v + (y[i] - v) * t).toString(16)).slice(-2); }).join('');
  }
  MNR.tint = tint;
  var DS = { side: THREE.DoubleSide }, INKD = '#1A1830';
  /* هيكل فارغ لمن لا ساقين له ولا ذراعين: الحركة كلها في خطّاف anim */
  function blank(A, o) {
    var hips = A.hips = new THREE.Group(); hips.position.y = o.hipY; A.body.add(hips);
    A.legL = new THREE.Group(); A.legR = new THREE.Group(); hips.add(A.legL); hips.add(A.legR);
    var torso = A.torso = new THREE.Group(); torso.position.y = o.hipY; A.body.add(torso);
    A.head = new THREE.Group(); A.head.position.y = o.headY || 0; torso.add(A.head);
    A.armL = new THREE.Group(); A.armR = new THREE.Group(); torso.add(A.armL); torso.add(A.armR);
    return torso;
  }
  function eyes(H, x, y, z, r) {
    [1, -1].forEach(function (sx) { H.add(at(sph(r, INKD), sx * x, y, z)); H.add(at(sph(r * 0.32, '#FFFFFF', 1, 1, LIT), sx * x - sx * r * 0.25, y + r * 0.4, z + r * 0.75)); });
  }
  /* قفزة: للوردة والأرنب واللؤلؤة */
  function hop(h, extra) {
    return function (A, dt, st, amp, o) {
      if (st.ride) return;
      var hp = Math.abs(Math.sin(A.phase * 0.62));
      if (st.ground) { o.bob = hp * h * amp + Math.sin(A.t * 1.8) * 0.008 + (A.cheer > 0 ? Math.abs(Math.sin(A.t * 7)) * 0.2 : 0); o.sq = 1 - (1 - hp) * 0.14 * amp; o.tz = 0; o.pitch = 0; }
      if (extra) extra(A, hp, amp, st);
    };
  }
  /* جناحا الفراشة: شكلان مسطحان بحافة داكنة وبقعة فاتحة ونقاط */
  var wingGeo = {}, dotGeo = null;
  function wingShape(kind) {
    if (wingGeo[kind]) return wingGeo[kind];
    var s = new THREE.Shape();
    if (kind === 'fore') { s.moveTo(0, 0.02); s.bezierCurveTo(0.1, 0.3, 0.42, 0.52, 0.62, 0.44); s.bezierCurveTo(0.76, 0.37, 0.72, 0.12, 0.52, 0.0); s.bezierCurveTo(0.34, -0.08, 0.14, -0.06, 0, 0.02); }
    else { s.moveTo(0, -0.02); s.bezierCurveTo(0.16, 0.02, 0.46, -0.06, 0.48, -0.25); s.bezierCurveTo(0.49, -0.42, 0.3, -0.48, 0.18, -0.4); s.bezierCurveTo(0.08, -0.32, 0.02, -0.16, 0, -0.02); }
    return (wingGeo[kind] = new THREE.ShapeGeometry(s, 10));
  }
  function wingSet(c, sx) {
    var g = new THREE.Group(); g.position.set(sx * 0.035, 0.02, -0.05);
    var inner = new THREE.Group(); inner.scale.x = sx; g.add(inner);
    var EDGE = '#2B2350', light = tint(c, '#FFFFFF', 0.58), deep = tint(c, '#1E1B4B', 0.16);
    function wm(kind, hex, k, x, y, z, cast) { var m = new THREE.Mesh(wingShape(kind), B.mat(hex, DS)); m.scale.set(k, k, 1); m.position.set(x, y, z); m.castShadow = !!cast; inner.add(m); }
    if (!dotGeo) dotGeo = new THREE.CircleGeometry(0.034, 10);
    wm('fore', EDGE, 1.07, -0.012, 0, 0, 1); wm('hind', EDGE, 1.07, -0.012, 0, 0);
    [1, -1].forEach(function (f) {      // وجها الجناح ملوّنان: يُريان من الأمام والخلف
      wm('fore', c, 1, 0, 0, f * 0.004); wm('fore', light, 0.52, 0.15, 0.11, f * 0.008);
      wm('hind', deep, 1, 0, 0, f * 0.004); wm('hind', light, 0.48, 0.1, -0.11, f * 0.008);
      [[0.52, 0.36], [0.62, 0.25], [0.4, -0.31]].forEach(function (p) { var d = new THREE.Mesh(dotGeo, B.mat('#FFFFFF', Object.assign({ basic: 1 }, DS))); d.position.set(p[0], p[1], f * 0.011); inner.add(d); });
    });
    return g;
  }
  Object.assign(KIND, {
    /* الفراشة: قائمة تحلّق، وجناحاها في مستوى الشاشة فيُريان من الأمام والخلف، تفتحهما وتطويهما خلفها */
    bfly: function (A, av) {
      var c = av.c, BODY = '#2B2350', torso = blank(A, { hipY: 0.98 }), core = A.core = new THREE.Group(); torso.add(core);
      core.add(at(sph(0.1, BODY, 1.35, 1), 0, 0, 0));
      var ab = sph(0.075, BODY, 2.7, 1); ab.rotation.x = -0.12; core.add(at(ab, 0, -0.31, -0.02));
      [-0.24, -0.36].forEach(function (y) { var r = part(B.gTorus(0.18, 12), tint(c, '#FFFFFF', 0.3)); r.scale.set(0.07, 0.07, 0.07); r.rotation.x = Math.PI / 2; core.add(at(r, 0, y, -0.02 + (y + 0.24) * 0.12)); });
      var H = A.head; H.position.set(0, 0.2, 0.02); core.add(H);
      H.add(at(sph(0.095, BODY), 0, 0, 0)); eyes(H, 0.042, 0.01, 0.075, 0.028);
      [1, -1].forEach(function (sx) {
        var an = new THREE.Group(); an.position.set(sx * 0.03, 0.07, 0); an.rotation.set(-0.15, 0, -sx * 0.38);
        an.add(at(cyl(0.008, 0.28, BODY, 5), 0, 0.14, 0)); an.add(at(sph(0.03, c, 1, 1, LIT), 0, 0.29, 0)); H.add(an);
        if (sx > 0) A.antL = an; else A.antR = an;
      });
      A.wL = wingSet(c, 1); A.wR = wingSet(c, -1); core.add(A.wL); core.add(A.wR);
      A.k = 1.1; A.anim = function (A, dt, st, amp, o) {
        var cheer = A.cheer > 0; A.flap += dt * (st.ride ? 5 : (cheer ? 17 : 2.4 + amp * 11));
        var w = Math.sin(A.flap), ang = cheer ? 0.7 + w * 0.6 : (0.5 + w * 0.3) * (1 - amp) + (0.75 + w * 0.6) * amp;
        A.wL.rotation.y = ang; A.wR.rotation.y = -ang; A.core.rotation.x = amp * 0.45;
        A.antL.rotation.x = -0.15 + Math.sin(A.t * 2.4) * 0.07; A.antR.rotation.x = -0.15 + Math.sin(A.t * 2.4 + 1) * 0.07;
        if (!st.ride) { o.bob = Math.sin(A.t * 2) * 0.06 + Math.cos(A.flap) * 0.03 * (0.3 + amp) + (cheer ? Math.abs(Math.sin(A.t * 7)) * 0.16 : 0); o.tz = 0; o.pitch = 0; o.lean = 0; }
      };
      A.anch = { top: { g: H, x: 0, y: 0.08, z: 0, s: 0.62 }, bow: { g: H, x: 0, y: 0.085, z: -0.02, s: 0.75 } };
    },
    /* الوردة: وردة في أصيصها تقفز، وورقتاها ذراعاها */
    rose: function (A, av) {
      var c = av.c, torso = blank(A, { hipY: 0, headY: 1.02 }), POT = '#C8754F', GREEN = '#3F9E4A', LEAF = '#5DB86A';
      torso.add(at(cyl(0.25, 0.34, POT, 12, 1.24), 0, 0.17, 0)); torso.add(at(cyl(0.33, 0.075, '#B5603C', 12), 0, 0.375, 0)); torso.add(at(cyl(0.29, 0.02, '#4A3426', 12), 0, 0.42, 0));
      var band = part(B.gTorus(0.12, 20), c); band.scale.set(0.285, 0.285, 0.285); band.rotation.x = Math.PI / 2; torso.add(at(band, 0, 0.22, 0));
      torso.add(at(cyl(0.036, 0.62, GREEN, 6), 0, 0.73, 0));
      [1, -1].forEach(function (sx) {
        var g = new THREE.Group(); g.position.set(sx * 0.03, 0.66, 0);
        var lf = sph(0.16, LEAF, 0.26, 0.55); lf.rotation.z = sx * 0.3; g.add(at(lf, sx * 0.16, 0.03, 0)); g.add(at(box(0.22, 0.012, 0.014, GREEN), sx * 0.15, 0.035, 0));
        torso.add(g); if (sx > 0) A.armL = g; else A.armR = g;
      });
      var H = A.head, light = tint(c, '#FFFFFF', 0.22), deep = tint(c, '#1E1B4B', 0.24);
      for (var i = 0; i < 5; i++) { var a0 = i * Math.PI * 2 / 5, sp = new THREE.Group(); sp.rotation.y = a0; var se = sph(0.07, GREEN, 0.28, 0.7); se.rotation.x = -0.6; sp.add(at(se, 0, -0.02, 0.08)); H.add(sp); }
      for (var j = 0; j < 7; j++) { var a1 = j * Math.PI * 2 / 7, g1 = new THREE.Group(); g1.rotation.y = a1; var p1 = sph(0.13, light, 0.72, 0.3); p1.rotation.x = 0.55; g1.add(at(p1, 0, 0.08, 0.11)); H.add(g1); }
      for (var k = 0; k < 5; k++) { var a2 = k * Math.PI * 2 / 5 + 0.4, g2 = new THREE.Group(); g2.rotation.y = a2; var p2 = sph(0.1, c, 0.85, 0.3); p2.rotation.x = 0.18; g2.add(at(p2, 0, 0.11, 0.055)); H.add(g2); }
      H.add(at(sph(0.07, deep, 1.1), 0, 0.13, 0));
      A.k = 1.08; A.anim = hop(0.24, function (A, hp, amp, st) {
        A.head.rotation.z = Math.sin(A.t * 1.4) * 0.06 * (1 - amp); A.torso.rotation.x = amp * 0.1;
        if (A.cheer <= 0) { var f = 0.15 + hp * 0.55 * amp; A.armL.rotation.z = f; A.armR.rotation.z = -f; }
      });
      A.anch = { top: { g: H, x: 0, y: 0.2, z: 0, s: 0.95 }, bow: { g: torso, x: 0, y: 0.78, z: 0.045, s: 0.85 } };
    },
    /* الأرنب: أذنان طويلتان وقفزات خفيفة */
    bunny: function (A, av) {
      var c = av.c, fur = tint(c, '#FFFFFF', 0.7), inner = tint(c, '#FFFFFF', 0.22), W2 = '#FFFFFF', torso = blank(A, { hipY: 0.2, headY: 0.62 });
      [[A.legL, 0.13], [A.legR, -0.13]].forEach(function (p) { p[0].position.x = p[1]; p[0].add(at(sph(0.09, fur, 0.55, 1.6), 0, -0.13, 0.07)); });
      torso.add(at(sph(0.3, fur, 1.05, 0.95), 0, 0.2, -0.02)); torso.add(at(sph(0.19, W2, 0.95, 0.5), 0, 0.17, 0.16)); torso.add(at(sph(0.095, W2), 0, 0.12, -0.3));
      [1, -1].forEach(function (sx) { var g = new THREE.Group(); g.position.set(sx * 0.15, 0.24, 0.2); g.add(at(sph(0.066, fur), 0, -0.05, 0)); torso.add(g); if (sx > 0) A.armL = g; else A.armR = g; });
      var H = A.head;
      H.add(at(sph(0.24, fur, 0.92), 0, 0.06, 0.02)); H.add(at(sph(0.1, W2, 0.7, 0.6), 0, -0.02, 0.2)); H.add(at(sph(0.032, '#F472B6'), 0, 0.03, 0.255));
      eyes(H, 0.095, 0.09, 0.226, 0.036);
      [1, -1].forEach(function (sx) {
        H.add(at(sph(0.046, tint(c, '#FFFFFF', 0.45), 0.6, 0.4), sx * 0.15, 0.0, 0.19));
        var e = new THREE.Group(); e.position.set(sx * 0.09, 0.24, -0.02); e.rotation.set(-0.12, 0, -sx * 0.16);
        e.add(at(sph(0.075, fur, 2.7, 0.5), 0, 0.19, 0)); e.add(at(sph(0.045, inner, 2.3, 0.3), 0, 0.19, 0.026));
        H.add(e); if (sx > 0) A.earL = e; else A.earR = e;
      });
      A.k = 1.12; A.anim = hop(0.28, function (A, hp, amp, st) {
        var f = -0.12 - hp * 0.42 * amp + Math.sin(A.t * 1.7) * 0.03; A.earL.rotation.x = f; A.earR.rotation.x = f + Math.sin(A.t * 1.3) * 0.02;
        if (A.cheer <= 0 && st.ground) { A.legL.rotation.x = A.legR.rotation.x = -hp * 0.7 * amp; }
      });
      A.anch = { top: { g: H, x: 0, y: 0.27, z: 0.04, s: 1.1 }, bow: { g: H, x: 0.13, y: 0.25, z: 0.11, s: 1.0, rz: -0.3 } };
    },
    /* اللؤلؤة: لؤلؤة تضيء في محارتها، تقفز وتفتح محارتها حين تقف (تحية للغوص على اللؤلؤ) */
    pearl: function (A, av) {
      var c = av.c, shell = tint(c, '#FFFFFF', 0.5), rib = tint(c, '#1E1B4B', 0.12), torso = blank(A, { hipY: 0 });
      var bot = part(B.gDome(14, 6), shell, DS); bot.scale.set(0.5, 0.2, 0.46); bot.rotation.x = Math.PI; torso.add(at(bot, 0, 0.22, 0));
      torso.add(at(cyl(0.47, 0.02, '#F3EEFF', 18), 0, 0.215, 0));
      var H = A.head; H.position.set(0, 0.37, 0.05);
      H.add(at(sph(0.17, '#FBF8FF', 1, 1, { emissive: '#F3E8FF', emissiveIntensity: 0.25 }), 0, 0, 0));
      H.add(at(sph(0.045, '#FFFFFF', 1, 1, LIT), -0.06, 0.08, 0.12)); eyes(H, 0.056, 0.02, 0.158, 0.026);
      var gl = B.glow('#F3E8FF', 1.1, 0.4); H.add(gl);
      var lid = A.lid = new THREE.Group(); lid.position.set(0, 0.235, -0.44); torso.add(lid);
      var top = part(B.gDome(14, 6), shell, DS); top.scale.set(0.5, 0.26, 0.46); lid.add(at(top, 0, 0, 0.44));
      [[0.07, 0.47], [0.15, 0.39], [0.21, 0.28]].forEach(function (r) { var t = part(B.gTorus(0.06, 20), rib); t.scale.set(r[1], r[1] * 0.92, r[1]); t.rotation.x = Math.PI / 2; lid.add(at(t, 0, r[0], 0.44)); });
      A.k = 1.35; A.anim = hop(0.2, function (A, hp, amp, st) { A.lid.rotation.x = -(0.62 + Math.sin(A.t * 1.6) * 0.05) * (1 - amp) - (0.2 + hp * 0.25) * amp; A.head.position.y = 0.37 + hp * 0.03 * amp; });
      A.anch = { top: { g: lid, x: 0, y: 0.265, z: 0.44, s: 1.05 }, bow: { g: lid, x: 0, y: 0.04, z: 0.9, s: 0.95 } };
    }
  });
  /* الزينة: فيونكة، وإكليل ورد، وتاج اللؤلؤ (لشخصيات المتعلمة) */
  function accessory(A, av) {
    var id = av.acc; if (!A.anch || !id || id === 'a_none') return;
    var an = id === 'bow' ? A.anch.bow : A.anch.top; if (!an) return;
    var g = new THREE.Group(); g.position.set(an.x, an.y, an.z); g.scale.setScalar(an.s || 1); if (an.rz) g.rotation.z = an.rz; an.g.add(g);
    if (id === 'bow') {
      var bc = tint(av.c, '#1E1B4B', 0.38); g.add(sph(0.036, bc));
      [1, -1].forEach(function (sx) { var l = sph(0.078, bc, 0.62, 0.36); l.rotation.z = sx * 0.35; g.add(at(l, sx * 0.078, 0.006, 0)); var t = box(0.03, 0.09, 0.012, bc); t.rotation.z = sx * 0.42; g.add(at(t, sx * 0.032, -0.062, 0.006)); });
    } else if (id === 'wreath') {
      var r = part(B.gTorus(0.16, 18), '#4FA55A'); r.scale.setScalar(0.16); r.rotation.x = Math.PI / 2; g.add(r);
      var FL = ['#FFFFFF', '#FDE047', '#F9A8D4'];
      for (var i = 0; i < 9; i++) { var a = i / 9 * Math.PI * 2; g.add(at(sph(0.036, FL[i % 3], 0.8), Math.sin(a) * 0.16, 0.026, Math.cos(a) * 0.16)); }
    } else if (id === 'tiara') {
      var GOLD = '#E9C46A', band = part(B.gTorus(0.12, 18), GOLD); band.scale.setScalar(0.14); band.rotation.x = Math.PI / 2; g.add(band);
      [-0.55, 0, 0.55].forEach(function (a, i) { var h = i === 1 ? 0.13 : 0.085; g.add(at(cone(0.03, h, GOLD, 4), Math.sin(a) * 0.14, h / 2 + 0.012, Math.cos(a) * 0.14)); g.add(at(sph(0.022, '#FFFFFF', 1, 1, LIT), Math.sin(a) * 0.14, h + 0.024, Math.cos(a) * 0.14)); });
      g.add(at(sph(0.026, av.c, 1, 1, LIT), 0, 0.034, 0.152));
    }
  }

  Avatar.prototype.build = function (av) {
    var body = this.body; while (body.children.length) body.remove(body.children[0]);
    this.hover = false; this.cape = null; this.anim = null; this.anch = null; this.kite = null; this.k = 0.94; this.flap = 0;
    (KIND[av.kind] || KIND.robot)(this, av);
    accessory(this, av); body.scale.setScalar(this.k);
    return this;
  };

  /* st: {speed, ground, ride, turn} */
  Avatar.prototype.update = function (dt, st) {
    if (!this.legL) return;
    this.t += dt; var sp = st.speed || 0, amp = MNR.clamp(sp / 5.5, 0, 1);
    this.phase += dt * (5.2 + sp * 0.95) * (amp > 0.02 ? 1 : 0);
    var s = Math.sin(this.phase), L = this.legL, R = this.legR, aL = this.armL, aR = this.armR, tz = 0, bob = 0, lean = 0, pitch = 0;
    this.board.visible = !!st.ride;
    if (st.ride) {
      L.rotation.x = -0.32; R.rotation.x = 0.28; aL.rotation.x = 0.15; aR.rotation.x = -0.2; aL.rotation.z = 0.75; aR.rotation.z = -0.75;
      bob = Math.sin(this.t * 3.1) * 0.03 + 0.34; lean = -(st.turn || 0) * 0.3; this.body.rotation.y = 0.55; this.torso.rotation.x = 0.08;
      this.board.position.y = 0.26 + Math.sin(this.t * 3.1) * 0.03; this.board.rotation.z = lean * 0.8;
    } else if (!st.ground) {
      L.rotation.x = 0.5; R.rotation.x = -0.35; aL.rotation.x = -0.9; aR.rotation.x = -0.9; aL.rotation.z = 0.5; aR.rotation.z = -0.5; this.body.rotation.y = 0; this.torso.rotation.x = 0.05;
    } else {
      var sw = s * 0.78 * amp; L.rotation.x = sw; R.rotation.x = -sw; aL.rotation.x = -sw * 0.85; aR.rotation.x = sw * 0.85;
      aL.rotation.z = 0.07 + amp * 0.05; aR.rotation.z = -0.07 - amp * 0.05;
      bob = Math.abs(Math.cos(this.phase)) * 0.05 * amp + Math.sin(this.t * 1.8) * 0.006; this.body.rotation.y = 0; this.torso.rotation.x = amp * 0.1; tz = s * 0.03 * amp;
    }
    if (this.hover && !st.ride) { bob = 0.3 + Math.sin(this.t * 2.6) * 0.07; pitch = amp * 0.24; tz = 0; aL.rotation.x = aR.rotation.x = -amp * 0.5; }
    if (this.cheer > 0) {     // تحية الفرح: رفع اليدين وقفزتان خفيفتان
      this.cheer -= dt; var w = Math.sin(this.t * 14) * 0.25;
      aL.rotation.z = 2.5 + w; aR.rotation.z = -2.5 + w; aL.rotation.x = 0; aR.rotation.x = 0; bob += Math.abs(Math.sin(this.t * 7)) * 0.16;
    }
    var sq2 = 1;
    if (this.anim) { var o = { bob: bob, lean: lean, pitch: pitch, tz: tz, sq: 1 }; this.anim(this, dt, st, amp, o); bob = o.bob; lean = o.lean; pitch = o.pitch; tz = o.tz; sq2 = o.sq; }
    if (this.land > 0) this.land -= dt * 4;
    var sq = (this.land > 0 ? 1 - 0.1 * this.land : 1) * sq2, k = this.k || 0.94;
    this.body.position.y = bob; this.body.scale.set(k, k * sq, k); this.body.rotation.z = lean + tz; this.body.rotation.x = pitch;
    if (this.kite) { this.kite.rotation.z = Math.sin(this.t * 1.6) * 0.18; this.kite.position.y = 1.8 + Math.sin(this.t * 1.1) * 0.08; }
    if (this.cape) this.cape.rotation.x = 0.1 + amp * 0.55 + Math.sin(this.t * 6) * 0.04 * (0.3 + amp);
    this.head.rotation.y = st.ride ? -0.5 : Math.sin(this.t * 0.6) * 0.06 * (1 - amp);
  };
  MNR.Avatar = Avatar;

  /* الفانوس الطائر: الرفيق «نبراس» وحرّاس المنارات */
  MNR.makeDrone = function (hex, big) {
    var g = new THREE.Group(), k = big ? 1.25 : 1;
    var core = B.part(B.gOcta(), hex, { emissive: hex, emissiveIntensity: 0.55 }); core.scale.set(0.3 * k, 0.42 * k, 0.3 * k); g.add(core);
    var ring = B.part(B.gTorus(0.07, 18), '#ECEAFB'); ring.scale.setScalar(0.46 * k); ring.rotation.x = Math.PI / 2; g.add(ring);
    var cap = B.part(B.gCone(6), STEEL); cap.scale.set(0.15 * k, 0.2 * k, 0.15 * k); cap.position.y = 0.5 * k; g.add(cap);
    var foot = B.part(B.gCone(6), STEEL); foot.scale.set(0.1 * k, 0.16 * k, 0.1 * k); foot.position.y = -0.5 * k; foot.rotation.x = Math.PI; g.add(foot);
    var gl = B.glow(hex, 2.4 * k, 0.5); g.add(gl);
    g.userData = { core: core, ring: ring, glow: gl, t: Math.random() * 6, baseY: 0 };
    return g;
  };
  MNR.animDrone = function (g, dt, face) {
    var u = g.userData; u.t += dt; g.position.y = u.baseY + Math.sin(u.t * 1.7) * 0.14; u.ring.rotation.z += dt * 1.4; u.core.rotation.y += dt * 0.8;
    if (face) { var a = Math.atan2(face.x - g.position.x, face.z - g.position.z); g.rotation.y = a; }
  };
})();
