/* ================= «نداء المنارات» — اللعب (manarat/js/30-game.js) =================
   المصيّر وحلقة الإطارات، والتحكم (لوحة مفاتيح، ولمس بعصا افتراضية، وسحب لتدوير الكاميرا)،
   وحركة اللاعب وتصادمه، والكاميرا من الخلف، وجمع اللآلئ، ونقاط التفاعل، والخريطة المصغّرة، ومشهد إيقاد المنارة. */
(function () {
  'use strict';
  var MNR = window.MNR, THREE = window.THREE, B = MNR.B, W = MNR.W;
  var G = MNR.game = { mode: 'boot', time: 0, locked: 0, ride: false, quality: 'med', near: null, fps: 60 };
  var renderer, scene, camera, avatar, buddy, canvas, beamT;
  var pl = G.player = { x: 0, y: 0, z: 167, vx: 0, vz: 0, vy: 0, yaw: Math.PI, ground: true, speed: 0, turn: 0 };
  var cam = G.cam = { yaw: Math.PI, pitch: 0.3, dist: 7.6, cur: 7.6, tx: 0, ty: 1.5, tz: 167, manual: 0 };
  var inp = G.input = { keys: {}, jx: 0, jz: 0, jump: false, run: false };
  var TAU = Math.PI * 2;
  function wrap(a) { while (a > Math.PI) a -= TAU; while (a < -Math.PI) a += TAU; return a; }

  /* ---------- الإعداد ---------- */
  G.init = function () {
    canvas = MNR.$('#gl');
    var set = MNR.store.data.set, mm = function (q) { return !!(window.matchMedia && window.matchMedia(q).matches); },
      /* اللمس وسيلة الجهاز الأولى (هاتف أو لوحي)؛ والحاسوب ذو الشاشة اللمسية يبدأ بلوحة المفاتيح، ويتحول عند أول لمسة */
      touch = mm('(pointer:coarse)') || ((('ontouchstart' in window) || navigator.maxTouchPoints > 0) && !mm('(pointer:fine)')), small = Math.min(window.innerWidth, window.innerHeight) < 520;
    G.touch = touch;
    G.quality = set.q !== 'auto' ? set.q : ((touch || small || (navigator.deviceMemory && navigator.deviceMemory <= 4)) ? 'med' : 'high');
    try { renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: G.quality !== 'low', powerPreference: 'high-performance' }); }
    catch (e) { return false; }
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, G.quality === 'high' ? 2 : (G.quality === 'med' ? 1.5 : 1)));
    renderer.shadowMap.enabled = G.quality === 'high'; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    scene = G.scene = new THREE.Scene(); camera = G.camera = new THREE.PerspectiveCamera(58, 1, 0.3, 3200);
    W.build(scene, G.quality); W.makePearls();
    avatar = G.avatar = new MNR.Avatar(); scene.add(avatar.group); avatar.group.visible = false;
    buddy = G.buddy = MNR.makeDrone('#34D399'); buddy.userData.hex = '#34D399'; scene.add(buddy); buddy.visible = false;
    /* عمود ضوء فوق المهمة الحالية */
    beamT = G.targetBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 60, 8, 1, true), new THREE.MeshBasicMaterial({ color: B.col('#FFB627'), transparent: true, opacity: 0.28, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
    beamT.visible = false; scene.add(beamT);
    fxInit(); bindInput(); G.resize(); window.addEventListener('resize', G.resize);
    document.addEventListener('visibilitychange', function () { if (document.hidden) inp.keys = {}; });
    return true;
  };
  G.resize = function () {
    var w = window.innerWidth, h = window.innerHeight; if (!renderer) return;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = w < h ? 68 : 58; camera.updateProjectionMatrix(); G.w = w; G.h = h;
  };

  /* ---------- جسيمات: شرر الجمع والإيقاد وأثر الخطى ---------- */
  var FXN = 360, fxP, fxC, fxV = [], fxL = [], fxI = 0, fxMesh;
  function fxInit() {
    fxP = new Float32Array(FXN * 3); fxC = new Float32Array(FXN * 3);
    for (var i = 0; i < FXN; i++) { fxV.push([0, 0, 0]); fxL.push(0); fxP[i * 3 + 1] = -99; }
    var g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(fxP, 3)); g.setAttribute('color', new THREE.BufferAttribute(fxC, 3));
    fxMesh = new THREE.Points(g, new THREE.PointsMaterial({ map: B.glowTex(), size: 0.9, sizeAttenuation: true, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); fxMesh.frustumCulled = false; scene.add(fxMesh);
  }
  G.burst = function (x, y, z, hex, n, spread, up) {
    var c = B.col(hex); spread = spread || 3; n = n || 12;
    for (var k = 0; k < n; k++) {
      var i = fxI = (fxI + 1) % FXN, a = Math.random() * TAU, s = Math.random() * spread;
      fxP[i * 3] = x; fxP[i * 3 + 1] = y; fxP[i * 3 + 2] = z; fxV[i][0] = Math.cos(a) * s; fxV[i][1] = (up == null ? 3 : up) * (0.4 + Math.random()); fxV[i][2] = Math.sin(a) * s; fxL[i] = 0.6 + Math.random() * 0.6;
      fxC[i * 3] = c.r; fxC[i * 3 + 1] = c.g; fxC[i * 3 + 2] = c.b;
    }
  };
  function fxTick(dt) {
    for (var i = 0; i < FXN; i++) {
      if (fxL[i] <= 0) continue; fxL[i] -= dt; var v = fxV[i]; v[1] -= 6 * dt;
      fxP[i * 3] += v[0] * dt; fxP[i * 3 + 1] += v[1] * dt; fxP[i * 3 + 2] += v[2] * dt;
      if (fxL[i] <= 0) fxP[i * 3 + 1] = -99; else if (fxL[i] < 0.3) { fxC[i * 3] *= 0.9; fxC[i * 3 + 1] *= 0.9; fxC[i * 3 + 2] *= 0.9; }
    }
    fxMesh.geometry.attributes.position.needsUpdate = true; fxMesh.geometry.attributes.color.needsUpdate = true;
  }

  /* ---------- التحكم ---------- */
  var stick = null, look = null;
  function bindInput() {
    window.addEventListener('keydown', function (e) {
      if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      if (G.mode !== 'play' && G.mode !== 'race') { if (e.code === 'Escape') MNR.emit('esc'); return; }
      inp.keys[e.code] = true;
      if (/^(Arrow|Space)/.test(e.code)) e.preventDefault();
      if (e.repeat || G.locked) { if (e.code === 'Escape') MNR.emit('esc'); return; }
      if (e.code === 'Space') inp.jump = true;
      else if (e.code === 'KeyE' || e.code === 'Enter') MNR.emit('interact');
      else if (e.code === 'KeyR') G.toggleRide();
      else if (e.code === 'KeyM') MNR.emit('key', 'map');
      else if (e.code === 'KeyJ' || e.code === 'KeyQ') MNR.emit('key', 'quests');
      else if (e.code === 'Escape' || e.code === 'KeyP') MNR.emit('esc');
    });
    window.addEventListener('keyup', function (e) { inp.keys[e.code] = false; });
    window.addEventListener('blur', function () { inp.keys = {}; });
    canvas.addEventListener('pointerdown', function (e) {
      if (G.mode !== 'play' && G.mode !== 'race' && G.mode !== 'creator') return;
      try { canvas.setPointerCapture(e.pointerId); } catch (er) { }
      var left = e.clientX < G.w * 0.45 && e.clientY > G.h * 0.3;
      if (e.pointerType === 'touch' && !G.touch) { G.touch = true; document.body.classList.add('touch'); }
      if (e.pointerType === 'touch' && left && !stick && G.mode !== 'creator') { stick = { id: e.pointerId, x: e.clientX, y: e.clientY }; MNR.emit('stick', stick, { x: 0, y: 0 }); }
      else if (!look) look = { id: e.pointerId, x: e.clientX, y: e.clientY };
    });
    canvas.addEventListener('pointermove', function (e) {
      if (stick && e.pointerId === stick.id) {
        var dx = e.clientX - stick.x, dy = e.clientY - stick.y, d = Math.sqrt(dx * dx + dy * dy), m = 56;
        if (d > m) { dx *= m / d; dy *= m / d; } inp.jx = dx / m; inp.jz = -dy / m; MNR.emit('stick', stick, { x: dx, y: dy });
      } else if (look && e.pointerId === look.id) {
        var k = e.pointerType === 'touch' ? 0.0075 : 0.0055, mx = e.clientX - look.x, my = e.clientY - look.y; look.x = e.clientX; look.y = e.clientY;
        if (G.mode === 'creator') { G.creatorYaw -= mx * 0.012; return; }
        cam.yaw -= mx * k; cam.pitch = MNR.clamp(cam.pitch + my * k * 0.8, 0.04, 1.25); cam.manual = 2.2;
      }
    });
    function up(e) { if (stick && e.pointerId === stick.id) { stick = null; inp.jx = inp.jz = 0; MNR.emit('stick', null); } if (look && e.pointerId === look.id) look = null; }
    canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
    canvas.addEventListener('wheel', function (e) { if (G.mode !== 'play') return; cam.dist = MNR.clamp(cam.dist + (e.deltaY > 0 ? 0.8 : -0.8), 3.6, 15); e.preventDefault(); }, { passive: false });
    canvas.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  }
  G.toggleRide = function () {
    var it = MNR.item('board'); if (!MNR.owns(it)) { MNR.toast('لوح المنارات يُفتح بإيقاد أول منارة'); return; }
    if (G.mode !== 'play') return; G.ride = !G.ride; MNR.snd('tap'); MNR.emit('hud');
  };

  /* ---------- اللاعب ---------- */
  G.spawn = function (P) {
    MNR.G = P.g; avatar.build(P.av, P.g); avatar.group.visible = true; buddy.visible = true;
    var bud = MNR.item(P.av.bud || 'b_mint'); G.setBuddy(bud && bud.hex ? bud.hex : '#34D399');
    var s = W.spawn, x = s.x, z = s.z; if (P.pos && isFinite(P.pos[0])) { x = P.pos[0]; z = P.pos[1]; }
    pl.x = x; pl.z = z; pl.y = W.floor(x, z, 50); pl.vx = pl.vz = pl.vy = 0; pl.yaw = cam.yaw = s.yaw; pl.ground = true; G.ride = false;
    cam.tx = pl.x; cam.ty = pl.y + 1.5; cam.tz = pl.z; cam.pitch = 0.3; cam.dist = 7.6;
    buddy.position.set(pl.x + 1, pl.y + 2, pl.z);
  };
  G.teleport = function (x, z, yaw) { pl.x = x; pl.z = z; pl.y = W.floor(x, z, 60); pl.vx = pl.vz = pl.vy = 0; if (yaw != null) { pl.yaw = cam.yaw = yaw; } cam.tx = x; cam.ty = pl.y + 1.5; cam.tz = z; };
  G.cheer = function () { avatar.cheer = 1.6; };
  /* لون الرفيق «نبراس» من المتجر: يُبنى من جديد في موضعه */
  G.setBuddy = function (hex) {
    if (buddy.userData.hex === hex) return; var nb = MNR.makeDrone(hex); nb.userData.hex = hex;
    nb.position.copy(buddy.position); nb.userData.baseY = buddy.userData.baseY; nb.visible = buddy.visible;
    scene.remove(buddy); scene.add(nb); buddy = G.buddy = nb;
  };
  function canStand(x, z, feet) { var r = Math.sqrt(x * x + z * z); return r < 244 && W.floor(x, z, feet) > -0.42; }
  function movePlayer(dt) {
    var k = inp.keys, ix = (k.KeyD || k.ArrowRight ? 1 : 0) - (k.KeyA || k.ArrowLeft ? 1 : 0) + inp.jx, iz = (k.KeyW || k.ArrowUp ? 1 : 0) - (k.KeyS || k.ArrowDown ? 1 : 0) + inp.jz;
    if (G.locked || (G.mode !== 'play' && G.mode !== 'race')) { ix = iz = 0; inp.jump = false; }
    var mag = Math.sqrt(ix * ix + iz * iz); if (mag > 1) { ix /= mag; iz /= mag; mag = 1; }
    var sprint = k.ShiftLeft || k.ShiftRight, top = G.ride ? 14.5 : (sprint ? 9.6 : 7.2); if (G.mode === 'race') top = G.ride ? 14.5 : 9.6;
    var fy = cam.yaw, fx = Math.sin(fy), fz = Math.cos(fy), rx = -Math.cos(fy), rz = Math.sin(fy);
    var tx = (fx * iz + rx * ix) * top, tz = (fz * iz + rz * ix) * top, a = 1 - Math.exp(-dt * (pl.ground ? (G.ride ? 4.5 : 11) : 3));
    pl.vx += (tx - pl.vx) * a; pl.vz += (tz - pl.vz) * a;
    var sp = Math.sqrt(pl.vx * pl.vx + pl.vz * pl.vz); pl.speed = sp;
    if (mag > 0.05 && sp > 0.3) { var want = Math.atan2(pl.vx, pl.vz), d = wrap(want - pl.yaw), step = d * Math.min(1, dt * 11); pl.yaw += step; pl.turn = MNR.lerp(pl.turn, MNR.clamp(d * 2, -1, 1), 0.2); } else pl.turn *= 0.85;
    /* الحركة الأفقية مع التصادم؛ والماء العميق والعوائق تمنع العبور */
    var nx = pl.x + pl.vx * dt, nz = pl.z + pl.vz * dt, r = W.resolve(nx, nz, 0.42, pl.y);
    if (canStand(r.x, r.z, pl.y)) { pl.x = r.x; pl.z = r.z; }
    else { var r1 = W.resolve(nx, pl.z, 0.42, pl.y), r2 = W.resolve(pl.x, nz, 0.42, pl.y); if (canStand(r1.x, r1.z, pl.y)) { pl.x = r1.x; pl.z = r1.z; pl.vz = 0; } else if (canStand(r2.x, r2.z, pl.y)) { pl.x = r2.x; pl.z = r2.z; pl.vx = 0; } else { pl.vx = pl.vz = 0; } }
    var fl = W.floor(pl.x, pl.z, pl.y);
    if (inp.jump && pl.ground && !G.ride) { pl.vy = 7.7; pl.ground = false; MNR.snd('jump'); }
    inp.jump = false;
    if (pl.ground) { if (fl < pl.y - 0.6) { pl.ground = false; pl.vy = 0; } else pl.y += (fl - pl.y) * Math.min(1, dt * 18); }
    if (!pl.ground) { pl.vy -= 21 * dt; pl.y += pl.vy * dt; if (pl.y <= fl) { if (pl.vy < -7) avatar.land = 1; pl.y = fl; pl.vy = 0; pl.ground = true; } }
    avatar.group.position.set(pl.x, pl.y, pl.z); avatar.group.rotation.y = pl.yaw;
    avatar.shadow.position.y = (fl - pl.y) + 0.05; var hs = MNR.clamp(1 - (pl.y - fl) * 0.25, 0.4, 1); avatar.shadow.scale.setScalar(hs);
    avatar.update(dt, { speed: sp, ground: pl.ground, ride: G.ride, turn: pl.turn });
    /* أثر الخطى */
    var P = MNR.store.player(), tr = P && P.av.trail && MNR.item(P.av.trail);
    if (sp > 3 && pl.ground && (G.ride || (tr && tr.color)) && Math.random() < dt * 30) G.burst(pl.x - Math.sin(pl.yaw) * 0.4, pl.y + 0.15, pl.z - Math.cos(pl.yaw) * 0.4, G.ride && !(tr && tr.color) ? '#34D399' : '#' + ('000000' + tr.color.toString(16)).slice(-6), 1, 0.5, 0.8);
  }
  function moveBuddy(dt) {
    var bx = pl.x - Math.cos(pl.yaw) * 0.95 - Math.sin(pl.yaw) * 0.5, bz = pl.z + Math.sin(pl.yaw) * 0.95 - Math.cos(pl.yaw) * 0.5, by = pl.y + 2.05;
    var k = Math.min(1, dt * 3.2); buddy.userData.baseY = MNR.lerp(buddy.userData.baseY || by, by, k); buddy.position.x += (bx - buddy.position.x) * k; buddy.position.z += (bz - buddy.position.z) * k;
    MNR.animDrone(buddy, dt, null); buddy.rotation.y = pl.yaw;
  }

  /* ---------- الكاميرا ---------- */
  var cine = null, vT = new THREE.Vector3();
  function moveCamera(dt) {
    if (G.mode === 'title') { var a = G.time * 0.035 + 2.4; camera.position.set(Math.sin(a) * 175, 52, Math.cos(a) * 175); camera.lookAt(0, 6, 0); return; }
    if (G.mode === 'creator') {      // غرفة الأزياء: الشخصية قريبة في الجزء الخالي من اللوحة
      var s = W.spawn, tall = G.w < G.h || G.w < 760, n = tall ? 4.3 : 3.3, ox = tall ? 0 : -1.05, ly = tall ? 0.25 : 0.95;
      avatar.group.position.set(s.x, W.H(s.x, s.z), s.z); avatar.group.rotation.y = G.creatorYaw; avatar.update(dt, { speed: 0, ground: true });
      camera.position.set(s.x + ox, 1.5, s.z - n); camera.lookAt(s.x + ox, ly, s.z);
      buddy.position.set(s.x - 1.5, 1.85, s.z + 0.9); buddy.userData.baseY = 1.85; MNR.animDrone(buddy, dt, null); return;
    }
    if (cine) {
      cine.t += dt; var u = cine.t / cine.dur, ang = cine.a0 + u * 1.5;
      camera.position.set(cine.x + Math.cos(ang) * cine.r, cine.y + cine.h + u * 6, cine.z + Math.sin(ang) * cine.r); camera.lookAt(cine.x, cine.y + cine.ly, cine.z);
      if (cine.t >= cine.dur) { var cb = cine.cb; cine = null; G.mode = 'play'; if (cb) cb(); }
      return;
    }
    if (cam.manual > 0) cam.manual -= dt;
    else if (MNR.store.data.set.follow && pl.speed > 2 && G.mode === 'play') { var d = wrap(pl.yaw - cam.yaw); if (Math.abs(d) < 2.5) cam.yaw += d * Math.min(1, dt * 0.95); }
    if (G.mode === 'race') { var ra = W.RACE.a * Math.PI / 180; cam.yaw += wrap(ra - cam.yaw) * Math.min(1, dt * 4); cam.pitch += (0.36 - cam.pitch) * Math.min(1, dt * 3); }
    var k = Math.min(1, dt * 9); cam.tx += (pl.x - cam.tx) * k; cam.tz += (pl.z - cam.tz) * k; cam.ty += (pl.y + 1.55 - cam.ty) * Math.min(1, dt * 6);
    var cp = Math.cos(cam.pitch), dx = -Math.sin(cam.yaw) * cp, dy = Math.sin(cam.pitch), dz = -Math.cos(cam.yaw) * cp, want = cam.dist * (G.ride ? 1.25 : 1), ok = want;
    for (var i = 1; i <= 10; i++) { var t = want * i / 10, sx = cam.tx + dx * t, sy = cam.ty + dy * t, sz = cam.tz + dz * t; if (sy < W.H(sx, sz) + 0.45 || W.blocked(sx, sy, sz)) { ok = Math.max(1.6, want * (i - 1) / 10); break; } }
    cam.cur += (ok - cam.cur) * Math.min(1, dt * (ok < cam.cur ? 14 : 3));
    camera.position.set(cam.tx + dx * cam.cur, cam.ty + dy * cam.cur, cam.tz + dz * cam.cur); camera.lookAt(cam.tx, cam.ty + 0.25, cam.tz);
  }
  /* مشهد إيقاد المنارة: الكاميرا تدور حولها والشعاع يصعد */
  G.cinematic = function (x, y, z, o, cb) { cine = Object.assign({ t: 0, dur: 4.6, x: x, y: y, z: z, r: 40, h: 9, ly: 12, a0: Math.atan2(pl.z - z, pl.x - x), cb: cb }, o || {}); G.mode = 'cine'; };

  /* ---------- اللآلئ ونقاط التفاعل والهدف ---------- */
  var scanT = 0;
  function world(dt) {
    var P = MNR.store.player(); if (!P) return;
    if (G.mode === 'play' || G.mode === 'race') {
      for (var i = 0; i < W.pearls.length; i++) {
        var p = W.pearls[i]; if (p.got) continue; var dx = p.x - pl.x, dz = p.z - pl.z;
        if (dx * dx + dz * dz < 1.9 && Math.abs(p.y - pl.y - 0.9) < 1.9) { W.pearlTake(i); P.pg[i] = 1; MNR.snd('pearl'); G.burst(p.x, p.y, p.z, '#7FDDB9', 10, 2.2, 2.6); MNR.emit('pearl', i); }
      }
    }
    scanT -= dt; if (scanT > 0) return; scanT = 0.12;
    var best = null, bd = 1e9;
    if (G.mode === 'play' && !G.locked) for (var j = 0; j < W.points.length; j++) {
      var q = W.points[j], ex = q.x - pl.x, ez = q.z - pl.z, d = ex * ex + ez * ez; if (d > q.r * q.r || Math.abs(q.y - pl.y) > 3.2) continue;
      if (MNR.act && MNR.act.can && !MNR.act.can(q)) continue; if (d < bd) { bd = d; best = q; }
    }
    if (best !== G.near) { G.near = best; MNR.emit('near', best); }
  }
  G.setTarget = function (S) { G.target = S || null; beamT.visible = !!S; if (S) beamT.position.set(S.x, S.y + 31, S.z); };

  /* ---------- لصائق فوق المحطات والأماكن (عناصر HTML تُسقط من العالم على الشاشة) ---------- */
  var labels = [], labT = 0, labEls = [];
  function labelTick(dt) {
    var host = MNR.$('#labels'); if (!host) return;
    labT -= dt;
    if (labT <= 0) {
      labT = 0.3; labels = [];
      if (G.mode === 'play' || G.mode === 'cine') {
        var near = W.stations.map(function (S) { var dx = S.x - pl.x, dz = S.z - pl.z; return { S: S, d: dx * dx + dz * dz }; }).filter(function (o) { return o.d < 60 * 60; }).sort(function (a, b) { return a.d - b.d; }).slice(0, 7);
        near.forEach(function (o) { var S = o.S, rec = MNR.prog.rec(S.L); labels.push({ x: S.x, y: S.y + 3.1, z: S.z, html: (S.state === 'lock' ? MNR.ic('lock', 13) : (S.state === 'done' ? MNR.stars(rec.s, 'sm') : '')) + '<b>' + MNR.esc(S.L.title) + '</b>' + (S.L.sub ? '<small>' + MNR.esc(S.L.sub) + '</small>' : ''), cls: 'lab-st ' + S.state, d: o.d }); });
        MNR.BEACONS.forEach(function (b) { var fx = W.beaconFx[b.id], dx = fx.x - pl.x, dz = fx.z - pl.z, d = dx * dx + dz * dz; if (d < 170 * 170 && d > 20 * 20) { var x = MNR.prog.beacon(b.id); labels.push({ x: fx.x, y: fx.y + 8, z: fx.z, html: '<b>' + b.name + '</b><small>' + MNR.frac(x.done, x.n) + '</small>', cls: 'lab-bc' + (x.lit ? ' lit' : ''), col: b.css, d: d }); } });
      }
      while (labEls.length < labels.length) { var el = document.createElement('div'); el.className = 'lab'; host.appendChild(el); labEls.push(el); }
      labEls.forEach(function (el, i) { var L = labels[i]; if (!L) { el.hidden = true; return; } el.hidden = false; if (el._h !== L.html) { el.innerHTML = L.html; el._h = L.html; } el.className = 'lab ' + L.cls; el.style.setProperty('--c', L.col || ''); });
    }
    for (var i = 0; i < labels.length; i++) {
      var L = labels[i], el = labEls[i]; if (!el) continue; vT.set(L.x, L.y, L.z).project(camera);
      if (vT.z > 1 || vT.z < -1 || Math.abs(vT.x) > 1.15 || Math.abs(vT.y) > 1.15) { el.style.opacity = 0; continue; }
      el.style.opacity = 1; el.style.transform = 'translate(-50%,-100%) translate(' + ((vT.x * 0.5 + 0.5) * G.w).toFixed(1) + 'px,' + ((-vT.y * 0.5 + 0.5) * G.h).toFixed(1) + 'px)';
    }
    /* سهم المهمة الحالية على حافة الشاشة */
    var T = G.target, arrow = MNR.$('#goal');
    if (arrow) {
      if (!T || G.mode !== 'play') { arrow.hidden = true; }
      else {
        var dx = T.x - pl.x, dz = T.z - pl.z, dist = Math.sqrt(dx * dx + dz * dz); vT.set(T.x, T.y + 2.4, T.z).project(camera);
        var behind = vT.z > 1, sx = vT.x, sy = vT.y; if (behind) { sx = -sx; sy = -sy; }
        var off = behind || Math.abs(sx) > 0.9 || Math.abs(sy) > 0.84;
        if (dist < 9 && !off) arrow.hidden = true;
        else {
          arrow.hidden = false; var m = Math.max(Math.abs(sx) / 0.86, Math.abs(sy) / 0.74, 1); if (off) { sx /= m; sy /= m; if (behind && Math.abs(sy) < 0.5) sy = -0.74; }
          arrow.style.transform = 'translate(-50%,-50%) translate(' + ((sx * 0.5 + 0.5) * G.w).toFixed(0) + 'px,' + ((-sy * 0.5 + 0.5) * G.h).toFixed(0) + 'px)';
          arrow.firstElementChild.style.transform = 'rotate(' + (off ? Math.atan2(-sy, sx) * 180 / Math.PI + 90 : 180).toFixed(0) + 'deg)';
          arrow.lastElementChild.textContent = Math.round(dist) + ' م'; arrow.classList.toggle('on-screen', !off);
        }
      }
    }
  }

  /* ---------- الخريطة: المصغّرة في الركن، والكبيرة في لوحتها ---------- */
  var mapBase = null;
  function baseMap(size) {
    var c = document.createElement('canvas'); c.width = c.height = size; var x = c.getContext('2d'), s = size / 470, o = size / 2;
    x.fillStyle = '#123A5C'; x.fillRect(0, 0, size, size);
    x.fillStyle = '#D9C9A0'; x.beginPath(); x.arc(o, o, 206 * s, 0, TAU); x.fill(); x.fillStyle = '#8FA867'; x.beginPath(); x.arc(o, o, 176 * s, 0, TAU); x.fill();
    var si = MNR.beacon('sira').c; x.fillStyle = '#E3CB93'; x.beginPath(); x.arc(o + si.x * s, o + si.z * s, 58 * s, 0, TAU); x.fill();
    x.strokeStyle = '#EDE3C8'; x.lineWidth = 5.5 * s; x.lineCap = 'round'; x.beginPath(); W.ringPts.forEach(function (p, i) { if (i) x.lineTo(o + p.x * s, o + p.z * s); else x.moveTo(o + p.x * s, o + p.z * s); }); x.closePath(); x.stroke();
    [0].concat(MNR.BEACONS.map(function (b) { return b.a; })).forEach(function (a) { var p = W.P(a, 24), q = W.P(a, a === 0 ? 156 : 118); x.beginPath(); x.moveTo(o + p.x * s, o + p.z * s); x.lineTo(o + q.x * s, o + q.z * s); x.stroke(); });
    x.fillStyle = '#9C97B8'; x.beginPath(); x.arc(o, o, 28 * s, 0, TAU); x.fill(); x.fillStyle = '#CFC8BB'; x.beginPath(); x.arc(o, o + 156 * s, 19 * s, 0, TAU); x.fill();
    x.fillStyle = '#9A7446'; x.fillRect(o - 2.5 * s, o + 178 * s, 5 * s, 56 * s);
    MNR.BEACONS.forEach(function (b) { x.fillStyle = '#D6D0C4'; x.beginPath(); x.arc(o + b.c.x * s, o + b.c.z * s, 25 * s, 0, TAU); x.fill(); });
    return c;
  }
  G.drawMap = function (cv, big) {
    var size = cv.width, x = cv.getContext('2d'), s = size / 470, o = size / 2;
    if (!mapBase || mapBase.width !== size) { if (!big) mapBase = baseMap(size); }
    x.drawImage(big ? baseMap(size) : mapBase, 0, 0);
    MNR.BEACONS.forEach(function (b) {
      var pr = MNR.prog.beacon(b.id), fx = W.beaconFx[b.id]; x.fillStyle = b.css; x.globalAlpha = pr.lit ? 1 : 0.55; x.beginPath(); x.arc(o + fx.x * s, o + fx.z * s, (big ? 9 : 7) * s * (big ? 1 : 1.4), 0, TAU); x.fill(); x.globalAlpha = 1;
      if (pr.lit) { x.strokeStyle = '#FFFFFF'; x.lineWidth = 2 * s; x.stroke(); }
    });
    W.stations.forEach(function (S) { x.fillStyle = S.state === 'done' ? '#1E33D8' : (S.state === 'open' ? S.b.css : '#8A8D99'); x.beginPath(); x.arc(o + S.x * s, o + S.z * s, (big ? 3.2 : 4.4) * s, 0, TAU); x.fill(); if (big && S.state === 'open') { x.strokeStyle = '#15161C'; x.lineWidth = 1; x.stroke(); } });
    if (G.target) { var T = G.target, tw = (big ? 2 : 3) * (big ? 1 : s * 3); x.beginPath(); x.arc(o + T.x * s, o + T.z * s, (big ? 8 : 10) * s, 0, TAU); x.strokeStyle = '#15161C'; x.lineWidth = tw + (big ? 2.5 : 2); x.stroke(); x.strokeStyle = '#FFB627'; x.lineWidth = tw; x.stroke(); }
    x.save(); x.translate(o + pl.x * s, o + pl.z * s); x.rotate(-pl.yaw + Math.PI); x.fillStyle = '#FFFFFF'; x.strokeStyle = '#15161C'; x.lineWidth = big ? 2 : 1.5; var k = big ? 9 : 7; x.beginPath(); x.moveTo(0, -k); x.lineTo(k * 0.7, k * 0.8); x.lineTo(0, k * 0.35); x.lineTo(-k * 0.7, k * 0.8); x.closePath(); x.fill(); x.stroke(); x.restore();
  };
  var miniT = 0;
  function miniTick(dt) { miniT -= dt; if (miniT > 0 || G.mode !== 'play') return; miniT = 0.15; var cv = MNR.$('#mini'); if (cv && cv.offsetParent !== null) G.drawMap(cv, false); }

  /* ---------- حلقة الإطارات ---------- */
  var last = 0, acc = 0, frames = 0, slow = 0, saveT = 0;
  G.step = function (dt) {
    G.time += dt;
    movePlayer(dt); if (buddy.visible) moveBuddy(dt); moveCamera(dt);
    W.tick(dt, G.time, camera.position.x, camera.position.z); W.animate(dt, G.time, pl.x, pl.z); world(dt); fxTick(dt);
    if (G.target) { beamT.material.opacity = 0.2 + Math.sin(G.time * 3) * 0.08; }
    labelTick(dt); miniTick(dt);
    if (MNR.race && G.mode === 'race') MNR.race.tick(dt);
    var P = MNR.store.player(); if (P && G.mode === 'play' && !document.hidden) { P.t += dt; saveT += dt; if (saveT > 12) { saveT = 0; P.pos = [+pl.x.toFixed(1), +pl.z.toFixed(1)]; P.last = Date.now(); MNR.store.save(); MNR.emit('tick'); } }
  };
  G.render = function () { var show = G.mode !== 'creator' && G.mode !== 'title' && G.mode !== 'boot'; if (W.pearlMesh) { W.pearlMesh.visible = show; W.pearlGlow.visible = show; } renderer.render(scene, camera); };
  function loop(t) {
    if (!G.running) return; requestAnimationFrame(loop);
    var dt = Math.min(0.05, (t - last) / 1000 || 0.016); last = t;
    if (document.hidden || G.paused) return;     // تتوقف الجزيرة حين تُفتح صالة الألعاب
    G.step(dt); G.render();
    /* إن ثقل الرسم على الجهاز خُففت الدقة والظلال تلقائيًّا */
    acc += dt; frames++; if (acc >= 2) { G.fps = frames / acc; if (G.fps < 26 && G.time > 6) slow++; else slow = 0; acc = 0; frames = 0; if (slow >= 2 && !G.degraded) { G.degraded = 1; slow = 0; renderer.shadowMap.enabled = false; W.sun.castShadow = false; renderer.setPixelRatio(1); G.resize(); } else if (slow >= 3 && G.degraded === 1) { G.degraded = 2; renderer.setPixelRatio(0.7); G.resize(); } }
  }
  G.run = function () { if (G.running) return; G.running = true; last = performance.now(); requestAnimationFrame(loop); };
  G.stop = function () { G.running = false; };
})();
