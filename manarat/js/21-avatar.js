/* ================= «نداء المنارات» — الشخصيات والرفيق (manarat/js/21-avatar.js) =================
   شخصيات اللاعب مجسّمات من أشكال أولية: «الطالب» بقميص أبيض وبنطال رمادي (بلا ملامح وجه؛ نظارة مستكشف)،
   وشخصيات رمزية للجميع: الآلي، وبدلة الفضاء، والقلم، والفانوس، والطوّاف، وحارس المنارات.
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

  Avatar.prototype.build = function (av) {
    var body = this.body; while (body.children.length) body.remove(body.children[0]);
    this.hover = false; this.cape = null; body.scale.setScalar(0.94);
    (KIND[av.kind] || KIND.robot)(this, av);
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
    if (this.land > 0) this.land -= dt * 4;
    var sq = this.land > 0 ? 1 - 0.1 * this.land : 1;
    this.body.position.y = bob; this.body.scale.set(0.94, 0.94 * sq, 0.94); this.body.rotation.z = lean + tz; this.body.rotation.x = pitch;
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
