/* ================= «نداء المنارات» — أدوات البناء (manarat/js/20-build.js) =================
   العالم كله يُبنى بالشيفرة من أشكال أولية (بلا نماذج ولا صور خارجية): تُدمج الأشكال الثابتة في شبكات قليلة
   ملوّنة الرؤوس، فيُرسم العالم بطلبات رسم معدودة ويعمل على الهاتف وشاشة الصف. */
(function () {
  'use strict';
  var MNR = window.MNR, THREE = window.THREE;
  var B = MNR.B = {};

  /* ألوان الهوية تُكتب كما هي (sRGB) وتُحوَّل إلى الخطي ليخرج اللون على الشاشة مطابقًا */
  var colCache = {};
  B.col = function (hex) {
    var k = typeof hex === 'string' ? hex : '#' + ('000000' + hex.toString(16)).slice(-6);
    if (!colCache[k]) colCache[k] = new THREE.Color(k).convertSRGBToLinear();
    return colCache[k];
  };
  B.mix = function (a, b, t) { return new THREE.Color().copy(B.col(a)).lerp(B.col(b), t); };

  /* أشكال أولية غير مفهرسة (ليُحسب لكل وجه ناظمه: مظهر قليل الأضلاع) */
  var G = {};
  function geo(key, make) { if (!G[key]) { var g = make(); G[key] = g.index ? g.toNonIndexed() : g; } return G[key]; }
  B.gBox = function () { return geo('box', function () { return new THREE.BoxGeometry(1, 1, 1); }); };
  B.gCyl = function (seg, top) { seg = seg || 8; top = top == null ? 1 : top; return geo('cyl' + seg + '_' + top, function () { return new THREE.CylinderGeometry(top, 1, 1, seg); }); };
  B.gCone = function (seg) { seg = seg || 8; return geo('cone' + seg, function () { return new THREE.ConeGeometry(1, 1, seg); }); };
  B.gSph = function (w, h) { w = w || 8; h = h || 6; return geo('sph' + w + '_' + h, function () { return new THREE.SphereGeometry(1, w, h); }); };
  B.gDome = function (w, h) { w = w || 10; h = h || 5; return geo('dome' + w + '_' + h, function () { return new THREE.SphereGeometry(1, w, h, 0, Math.PI * 2, 0, Math.PI / 2); }); };
  B.gTorus = function (tube, seg) { tube = tube || 0.1; seg = seg || 12; return geo('tor' + tube + '_' + seg, function () { return new THREE.TorusGeometry(1, tube, 5, seg); }); };
  B.gOcta = function () { return geo('octa', function () { return new THREE.OctahedronGeometry(1, 0); }); };
  B.gIco = function () { return geo('ico', function () { return new THREE.IcosahedronGeometry(1, 0); }); };

  var _e = new THREE.Euler(), _q = new THREE.Quaternion(), _p = new THREE.Vector3(), _s = new THREE.Vector3(), _v = new THREE.Vector3();
  B.M = function (px, py, pz, sx, sy, sz, rx, ry, rz) {
    _e.set(rx || 0, ry || 0, rz || 0, 'YXZ'); _q.setFromEuler(_e);
    return new THREE.Matrix4().compose(_p.set(px, py, pz), _q, _s.set(sx, sy, sz));
  };

  /* دفعة: تجمع الأشكال الثابتة في شبكة واحدة. push/pop تضع الأشكال التالية في موضع ودوران محليين */
  function Batch() { this.p = []; this.c = []; this.stack = [new THREE.Matrix4()]; }
  Batch.prototype.push = function (x, y, z, ry, sc) { var m = B.M(x, y, z, sc || 1, sc || 1, sc || 1, 0, ry || 0, 0); this.stack.push(new THREE.Matrix4().multiplyMatrices(this.stack[this.stack.length - 1], m)); return this; };
  Batch.prototype.pop = function () { this.stack.pop(); return this; };
  Batch.prototype.world = function (x, y, z) { _v.set(x, y, z).applyMatrix4(this.stack[this.stack.length - 1]); return { x: _v.x, y: _v.y, z: _v.z }; };
  Batch.prototype.rotY = function () { var e = this.stack[this.stack.length - 1].elements; return Math.atan2(e[8], e[10]); };
  /* grad: تظليل خفيف لأسفل الشكل (يوحي بالعمق بلا ظلال محسوبة) */
  Batch.prototype.add = function (g, m, color, grad) {
    var a = g.attributes.position.array, base = this.stack[this.stack.length - 1], c = typeof color === 'object' && color.isColor ? color : B.col(color);
    var mm = new THREE.Matrix4().multiplyMatrices(base, m), k = grad == null ? 0.8 : grad;
    for (var i = 0; i < a.length; i += 3) {
      _v.set(a[i], a[i + 1], a[i + 2]); var low = a[i + 1] < -0.01 ? k : 1; _v.applyMatrix4(mm);
      this.p.push(_v.x, _v.y, _v.z); this.c.push(c.r * low, c.g * low, c.b * low);
    }
    return this;
  };
  /* (x,y,z) مركز القاعدة السفلية في الصندوق والأسطوانة والمخروط والقبة؛ ومركز الكرة */
  Batch.prototype.box = function (x, y, z, w, h, d, color, ry, grad, rx, rz) { return this.add(B.gBox(), B.M(x, y + h / 2, z, w, h, d, rx || 0, ry || 0, rz || 0), color, grad); };
  Batch.prototype.cyl = function (x, y, z, r, h, color, seg, top, grad, rx, rz) { return this.add(B.gCyl(seg, top), B.M(x, y + h / 2, z, r, h, r, rx || 0, 0, rz || 0), color, grad); };
  Batch.prototype.cone = function (x, y, z, r, h, color, seg, grad) { return this.add(B.gCone(seg), B.M(x, y + h / 2, z, r, h, r), color, grad); };
  Batch.prototype.sph = function (x, y, z, rx, ry, rz, color, grad) { return this.add(B.gSph(), B.M(x, y, z, rx, ry, rz), color, grad == null ? 0.86 : grad); };
  Batch.prototype.dome = function (x, y, z, r, h, color, grad) { return this.add(B.gDome(), B.M(x, y, z, r, h, r), color, grad == null ? 1 : grad); };
  Batch.prototype.torus = function (x, y, z, r, color, tube, flat) { return this.add(B.gTorus(tube), B.M(x, y, z, r, r, r, flat ? Math.PI / 2 : 0, 0, 0), color, 1); };
  Batch.prototype.mesh = function (mat) {
    var g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    g.computeVertexNormals(); g.computeBoundingSphere();
    this.p = null; this.c = null;
    return new THREE.Mesh(g, mat || B.matV());
  };
  B.Batch = Batch;

  /* مواد مشتركة */
  var mV = null, mats = {};
  B.matV = function () { return mV || (mV = new THREE.MeshLambertMaterial({ vertexColors: true })); };
  B.mat = function (hex, opt) {
    var k = hex + JSON.stringify(opt || {});
    if (!mats[k]) { var o = Object.assign({ color: B.col(hex) }, opt || {}); if (o.emissive != null) o.emissive = B.col(o.emissive); mats[k] = o.basic ? (delete o.basic, new THREE.MeshBasicMaterial(o)) : new THREE.MeshLambertMaterial(o); }
    return mats[k];
  };
  B.part = function (g, hex, opt) { return new THREE.Mesh(g, B.mat(hex, opt)); };

  /* وهج دائري للمصابيح والمنارات واللآلئ */
  var glowTex = null;
  B.glowTex = function () {
    if (glowTex) return glowTex;
    var c = document.createElement('canvas'); c.width = c.height = 64; var x = c.getContext('2d');
    var g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, 64, 64); glowTex = new THREE.CanvasTexture(c); return glowTex;
  };
  B.glow = function (hex, size, opacity) {
    var s = new THREE.Sprite(new THREE.SpriteMaterial({ map: B.glowTex(), color: B.col(hex), transparent: true, opacity: opacity == null ? 0.8 : opacity, blending: THREE.AdditiveBlending, depthWrite: false }));
    s.scale.set(size, size, 1); return s;
  };

  /* لوحة نصية (اسم المكان): تُرسم على لوحة قماشية بخط الدليل بعد تحميله */
  B.sign = function (lines, w, h, bg, fg) {
    var c = document.createElement('canvas'); c.width = 1024; c.height = Math.round(1024 * h / w); var x = c.getContext('2d');
    x.fillStyle = bg || '#17162E'; x.fillRect(0, 0, c.width, c.height);
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.direction = 'rtl';
    lines = [].concat(lines);
    lines.forEach(function (t, i) {
      var f = c.height * (lines.length === 1 ? 0.56 : (i === 0 ? 0.4 : 0.22));
      x.font = '700 ' + f + 'px "Alm Sans Arabic", Tahoma, sans-serif';
      while (x.measureText(t).width > c.width * 0.9 && f > 12) { f -= 2; x.font = '700 ' + f + 'px "Alm Sans Arabic", Tahoma, sans-serif'; }
      x.fillStyle = i > 0 ? '#34D399' : (fg || '#ECEAFB');
      x.fillText(t, c.width / 2, c.height * (lines.length === 1 ? 0.54 : (i === 0 ? 0.37 : 0.76)));
    });
    var tex = new THREE.CanvasTexture(c); tex.encoding = THREE.sRGBEncoding; tex.anisotropy = 4;
    return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
  };
})();
