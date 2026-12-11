/* ================= «نداء المنارات» — مضمار البوابات (manarat/js/43-race.js) =================
   مراجعة بالجري: سؤال قصير في أعلى الشاشة، وبوابات بالإجابات في المضمار؛ اعبر من بوابة الجواب الصحيح.
   الأسئلة مما اجتازه اللاعب، بلا نص قرآني ولا حديث ولا نص منقول (لا يُعبر على نص شرعي ولا يتحرك). */
(function () {
  'use strict';
  var MNR = window.MNR, T = MNR.T, $ = MNR.$, esc = MNR.esc, ic = MNR.ic, G = MNR.game, W = MNR.W, store = MNR.store, UI = MNR.ui, acts = UI.acts, THREE = window.THREE, B = MNR.B;
  var RC = MNR.race = {}, S = null, gates = [], labs = [], v3 = new THREE.Vector3(), next = null, NUM = { 3: 'ثلاثة', 4: 'أربعة', 5: 'خمسة', 6: 'ستة' };
  var a = W.RACE.a * Math.PI / 180, ux = Math.sin(a), uz = Math.cos(a), vx = Math.cos(a), vz = -Math.sin(a);

  function ensure() {
    if (gates.length) return;
    for (var i = 0; i < 3; i++) {
      var g = new THREE.Group();
      [-1.7, 1.7].forEach(function (x) { var p = B.part(B.gCyl(8), '#ECEAFB'); p.scale.set(0.16, 4.2, 0.16); p.position.set(x, 2.1, 0); g.add(p); });
      var top = B.part(B.gBox(), '#6D28D9'); top.scale.set(3.9, 0.32, 0.36); top.position.y = 4.3; g.add(top);
      var fill = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 4.1), new THREE.MeshBasicMaterial({ color: B.col('#A78BFA'), transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false })); fill.position.y = 2.1; g.add(fill);
      g.userData.fill = fill; g.rotation.y = a; g.visible = false; W.root.add(g); gates.push(g);
      var el = document.createElement('div'); el.className = 'lab lab-gate'; el.hidden = true; $('#labels').appendChild(el); labs.push(el);
    }
  }
  RC.intro = function () {
    var P = store.player(); next = MNR.composeRace(6);
    if (next.length < 3) { UI.open(UI.sheet('مضمار البوابات', '<p>أسئلة المضمار مما اجتزت من محطات، ولا يكفي ما اجتزته بعد. ' + T('اجتز', 'اجتازي') + ' محطات أكثر ثم ' + T('عُد', 'عودي') + '.</p><div class="sh-foot"><button class="btn pri" data-act="close" data-focus>حسنًا</button></div>', { kicker: 'مراجعة بالجري' })); return; }
    UI.open(UI.sheet('مضمار البوابات', '<p>' + NUM[next.length] + ' أسئلة قصيرة مما اجتزت. ' + T('اقرأ', 'اقرئي') + ' السؤال في أعلى الشاشة، ثم ' + T('اعبر', 'اعبري') + ' من بوابة الجواب الصحيح.</p>' +
      '<div class="rows" style="margin-top:10px"><div class="row">' + ic('run') + '<div class="grow"><b>كل بوابة صحيحة: 8 خبرة ولؤلؤتان</b><small>لا خصم على الخطأ: تقف لحظة لتقرأ التعليل، ثم تكمل الجري.</small></div></div>' +
      (P.flags.race ? '<div class="row">' + ic('trophy') + '<div class="grow"><b>أفضل نتيجة لك: ' + P.flags.race + ' من ' + (P.flags.raceN || 6) + '</b><small>' + T('نافس نفسك', 'نافسي نفسك') + ': لا ترتيب بين اللاعبين.</small></div></div>' : '') + '</div>' +
      '<div class="sh-foot"><button class="btn pri lg" data-act="raceGo" data-focus>' + ic('play') + ' ' + T('انطلق', 'انطلقي') + '</button><button class="btn" data-act="close">ليس الآن</button></div>', { kicker: 'مراجعة بالجري' }));
  };
  acts.raceGo = function () {
    var qs = next || MNR.composeRace(6); next = null; if (qs.length < 3) { UI.close(); MNR.toast('لا توجد أسئلة كافية للمضمار بعد'); return; }
    ensure(); UI.close(true); MNR.snd('gate');
    var r0 = W.RACE.r0, sp = (W.RACE.r1 - r0 - 8) / 6;
    S = { qs: qs, k: 0, ok: 0, t: 0, rows: qs.map(function (q, i) { return r0 + 10 + i * sp; }), busy: 0 };
    G.teleport(ux * (r0 + 1), uz * (r0 + 1), a); G.mode = 'race'; $('#hud').hidden = true; G.setTarget(null);
    var q = document.createElement('div'); q.className = 'race-q'; q.id = 'raceQ'; document.body.appendChild(q);
    place();
  };
  function place() {
    var q = S.qs[S.k], r = S.rows[S.k], n = q.o.length, xs = n === 2 ? [-3.2, 3.2] : [-4.2, 0, 4.2];
    S.xs = xs;
    gates.forEach(function (g, i) {
      var on = i < n; g.visible = on; labs[i].hidden = !on; if (!on) return;
      g.position.set(ux * r + vx * xs[i], W.H(ux * r + vx * xs[i], uz * r + vz * xs[i]), uz * r + vz * xs[i]); g.userData.fill.material.color.copy(B.col('#A78BFA')); g.userData.fill.material.opacity = 0.16;
      labs[i].className = 'lab lab-gate'; labs[i].textContent = q.o[i].t;
    });
    /* الخيارات في اللوحة بترتيب البوابات على الشاشة: الأول عن اليمين */
    $('#raceQ').innerHTML = '<small>' + MNR.frac(S.k + 1, S.qs.length) + ' · ' + esc(q.from) + '</small><b>' + esc(q.q) + '</b><div class="race-o">' + q.o.map(function (o) { return '<span>' + esc(o.t) + '</span>'; }).join('') + '</div><p class="race-why" hidden></p><button class="link" data-act="raceQuit" style="min-height:30px">خروج من المضمار</button>';
  }
  RC.tick = function (dt) {
    if (!S) return; S.t += dt;
    var p = G.player, r = p.x * ux + p.z * uz, s = p.x * vx + p.z * vz, cam = G.camera;
    var sc = [];
    gates.forEach(function (g, i) { if (!g.visible) return; v3.set(g.position.x, g.position.y + 3.5, g.position.z).project(cam); sc[i] = { x: (v3.x * 0.5 + 0.5) * G.w, y: (-v3.y * 0.5 + 0.5) * G.h, z: v3.z }; });
    /* اللصيقة لا تتجاوز عرض بوابتها على الشاشة: تصغر وهي بعيدة فلا تغطي جارتها */
    var gap = sc[0] && sc[1] ? Math.abs(sc[0].x - sc[1].x) : 240;
    gates.forEach(function (g, i) {
      if (!g.visible) return; var el = labs[i], q = sc[i]; if (q.z > 1) { el.style.opacity = 0; return; } el.style.opacity = 1;
      el.style.maxWidth = MNR.clamp(gap - 10, 76, 240).toFixed(0) + 'px'; el.style.fontSize = MNR.clamp(gap / 12, 11, 16).toFixed(1) + 'px';
      el.style.transform = 'translate(-50%,-100%) translate(' + q.x.toFixed(1) + 'px,' + q.y.toFixed(1) + 'px)';
    });
    if (S.busy > 0) { S.busy -= dt; if (S.busy <= 0) { if (S.hold) { S.hold = 0; G.locked = 0; } S.k++; if (S.k >= S.qs.length) return end(); place(); } return; }
    if (r >= S.rows[S.k]) {
      var q = S.qs[S.k], hit = -1; S.xs.forEach(function (x, i) { if (Math.abs(s - x) < 1.9) hit = i; });
      var ok = hit >= 0 && q.o[hit].ok, P = store.player();
      var chips = MNR.$$('#raceQ .race-o span');
      q.o.forEach(function (o, i) { if (o.ok) { labs[i].classList.add('ok'); if (chips[i]) chips[i].className = 'ok'; gates[i].userData.fill.material.color.copy(B.col('#34D399')); gates[i].userData.fill.material.opacity = 0.4; } });
      if (ok) { S.ok++; MNR.snd('ok'); MNR.addXP(8); MNR.addPearls(2); UI.fly('+8 خبرة'); G.burst(p.x, p.y + 1.5, p.z, '#34D399', 16, 3, 4); S.busy = 0.5; }
      else {
        if (hit >= 0) { labs[hit].classList.add('no'); if (chips[hit]) chips[hit].className = 'no'; } MNR.snd('no');
        var wy = $('#raceQ .race-why'), tx = (hit < 0 ? T('مررت بين البوابات. ', 'مررتِ بين البوابات. ') : '') + (q.why || '');
        if (wy && tx) { wy.textContent = tx; wy.hidden = false; }
        S.busy = MNR.clamp(1.4 + tx.length / 40, 1.8, 4.2); S.hold = 1; G.locked = 1;   // وقفة قراءة التعليل
      }
    }
  };
  function clear() { if (S && S.hold) { S.hold = 0; G.locked = 0; } gates.forEach(function (g) { g.visible = false; }); labs.forEach(function (l) { l.hidden = true; }); var q = $('#raceQ'); if (q) q.remove(); }
  function end() {
    var P = store.player(), n = S.qs.length, ok = S.ok, secs = Math.round(S.t); clear(); S = null; G.mode = 'play'; $('#hud').hidden = false;
    if (ok >= (P.flags.race || 0)) { P.flags.race = ok; P.flags.raceN = n; } if (ok === n && n === 6) MNR.award('race'); store.save(); UI.hud(); UI.quest(); if (ok >= n - 1) G.cheer();
    UI.open(UI.sheet('نهاية المضمار', '<div class="res"><div class="big">' + MNR.frac(ok, n) + '</div><p class="hint">في ' + secs + ' ثانية</p><div class="chips"><span class="chip">+' + ok * 8 + ' خبرة</span><span class="chip acc">' + ic('pearl', 14) + ' +' + ok * 2 + '</span></div></div>' +
      '<div class="sh-foot"><button class="btn pri" data-act="raceAgain" data-focus>' + T('اجرِ ثانية', 'اجري ثانية') + '</button><button class="btn" data-act="close">تم</button></div>', { kicker: 'مضمار البوابات' }));
  }
  acts.raceAgain = function () { UI.close(true); acts.raceGo(); };
  acts.raceQuit = function () { if (!S) return; clear(); S = null; G.mode = 'play'; $('#hud').hidden = false; UI.quest(); };
})();
