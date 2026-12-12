/* ================= «نداء المنارات» — أصوات البيئة (manarat/js/46-ambient.js) =================
   مؤثرات بيئية تُولَّد في المتصفح بلا ملفات صوت ولا موسيقى: موج ونوارس عند الساحل، وريح في الصحراء
   والأماكن المرتفعة، وعصافير في الواحة نهارًا، وصرصار الليل في الظلام.
   تتبع المكان والفجر: كلما أوقد المتعلم منارة اقترب الفجر، فخفت صرصار الليل وظهرت العصافير والنوارس.
   تعمل بعد أول لمسة (شرط المتصفحات)، وتخفت عند فتح لوحة أو صالة الألعاب، وتتوقف حين تُخفى الصفحة. */
(function () {
  'use strict';
  var MNR = window.MNR, G = MNR.game, W = MNR.W, store = MNR.store, clamp = MNR.clamp;
  var A = MNR.amb = {}, ac = null, g = null, timer = null, lv = { coast: 0, wind: 0, night: 1, birds: 0 }, duck = false, want = false;
  var MASTER = 0.55;

  function enabled() { var s = store.data.set; return !!s.snd && s.amb !== false; }
  function noiseBuf() {
    var n = ac.sampleRate * 4, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0), last = 0;
    for (var i = 0; i < n; i++) { var w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5 + w * 0.12; }   // ضجيج بنّي خفيف: أنعم للموج والريح
    return b;
  }
  function loop(buf, rate) { var s = ac.createBufferSource(); s.buffer = buf; s.loop = true; s.playbackRate.value = rate || 1; s.start(0, Math.random() * 3); return s; }
  function build() {
    var buf = noiseBuf();
    g = { master: ac.createGain(), wave: ac.createGain(), waveF: ac.createBiquadFilter(), wind: ac.createGain(), windF: ac.createBiquadFilter(), nextWave: 0, nextGust: 0, nextGull: 0, nextBird: 0, nextCricket: 0 };
    g.master.gain.value = 0.0001; g.master.connect(ac.destination);
    g.waveF.type = 'lowpass'; g.waveF.frequency.value = 420; g.waveF.Q.value = 0.6; g.wave.gain.value = 0.0001;
    g.src1 = loop(buf, 1); g.src1.connect(g.waveF); g.waveF.connect(g.wave); g.wave.connect(g.master);
    g.windF.type = 'bandpass'; g.windF.frequency.value = 480; g.windF.Q.value = 0.7; g.wind.gain.value = 0.0001;
    g.src2 = loop(buf, 0.62); g.src2.connect(g.windF); g.windF.connect(g.wind); g.wind.connect(g.master);
    var t = ac.currentTime; g.nextWave = t + 0.2; g.nextGust = t + 0.5; g.nextGull = t + 3; g.nextBird = t + 2; g.nextCricket = t + 1;
  }
  function teardown() {
    if (!g) return; var old = g; g = null;
    try { old.master.gain.setTargetAtTime(0.0001, ac.currentTime, 0.25); } catch (e) { }
    setTimeout(function () { try { old.src1.stop(); old.src2.stop(); old.master.disconnect(); } catch (e) { } }, 1200);
  }
  function pan(v) { var p = ac.createStereoPanner ? ac.createStereoPanner() : null; if (p) p.pan.value = clamp(v, -1, 1); return p; }
  function out(node, p) { if (p) { node.connect(p); p.connect(g.master); } else node.connect(g.master); }
  function env(gain, t0, peak, a, d) { gain.gain.setValueAtTime(0.0001, t0); gain.gain.exponentialRampToValueAtTime(peak, t0 + a); gain.gain.exponentialRampToValueAtTime(0.0001, t0 + a + d); }

  /* نورس: صيحة «كِي-آو» مرتين أو ثلاثًا */
  function gull(t, vol) {
    var n = 2 + Math.floor(Math.random() * 2), p = (Math.random() * 2 - 1) * 0.8, base = 1250 + Math.random() * 250;
    for (var k = 0; k < n; k++) {
      var t0 = t + k * (0.3 + Math.random() * 0.08), o = ac.createOscillator(), f = ac.createBiquadFilter(), gg = ac.createGain();
      o.type = 'sawtooth'; o.frequency.setValueAtTime(base, t0); o.frequency.linearRampToValueAtTime(base * 1.55, t0 + 0.07); o.frequency.exponentialRampToValueAtTime(base * 0.78, t0 + 0.34);
      f.type = 'bandpass'; f.frequency.value = 1750; f.Q.value = 5; env(gg, t0, vol, 0.05, 0.3);
      o.connect(f); f.connect(gg); out(gg, pan(p)); o.start(t0); o.stop(t0 + 0.42);
    }
  }
  /* عصفور: زقزقات قصيرة صاعدة */
  function bird(t, vol) {
    var n = 2 + Math.floor(Math.random() * 4), p = (Math.random() * 2 - 1) * 0.9, base = 2600 + Math.random() * 1500;
    for (var k = 0; k < n; k++) {
      var t0 = t + k * (0.09 + Math.random() * 0.06), o = ac.createOscillator(), gg = ac.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(base, t0); o.frequency.exponentialRampToValueAtTime(base * 1.35, t0 + 0.05); o.frequency.exponentialRampToValueAtTime(base * 0.92, t0 + 0.09);
      env(gg, t0, vol, 0.012, 0.085); o.connect(gg); out(gg, pan(p)); o.start(t0); o.stop(t0 + 0.12);
    }
  }
  /* صرصار الليل: ثلاث نبضات سريعة */
  function cricket(t, vol) {
    var f = 4300 + Math.random() * 500, p = (Math.random() * 2 - 1) * 0.7;
    for (var k = 0; k < 3; k++) { var t0 = t + k * 0.075, o = ac.createOscillator(), gg = ac.createGain(); o.type = 'sine'; o.frequency.value = f; env(gg, t0, vol, 0.008, 0.04); o.connect(gg); out(gg, pan(p)); o.start(t0); o.stop(t0 + 0.06); }
  }

  /* المكان: كم من الماء حول اللاعب، وقربه من الواحة والصحراء، وارتفاعه */
  var DIRS = []; for (var i = 0; i < 8; i++) DIRS.push([Math.cos(i * Math.PI / 4), Math.sin(i * Math.PI / 4)]);
  function sense() {
    var p = G.player, water = 0;
    DIRS.forEach(function (d) { if (W.H(p.x + d[0] * 14, p.z + d[1] * 14) < -0.5) water++; });
    function near(id, r) { var b = MNR.beacon(id); if (!b) return 0; var dx = p.x - b.c.x, dz = p.z - b.c.z; return clamp(1 - Math.sqrt(dx * dx + dz * dz) / r, 0, 1); }
    var day = clamp((W.dawn - 0.3) / 0.5, 0, 1), k = 0.25;
    lv.coast += (water / 8 - lv.coast) * k;
    lv.night += (clamp(1 - W.dawn / 0.6, 0, 1) - lv.night) * k;
    lv.birds += ((near('tadabbur', 60) * 0.9 + 0.15) * day - lv.birds) * k;
    lv.wind += (0.25 + near('sira', 70) * 0.55 + clamp((p.y - 6) / 14, 0, 1) * 0.6 - lv.wind) * k;
  }
  function tick() {
    if (!g || !ac) return;
    var t = ac.currentTime, quiet = duck ? 0.3 : (MNR.ui && MNR.ui.isOpen && MNR.ui.isOpen() ? 0.6 : 1), title = G.mode === 'title' || G.mode === 'boot';
    if (!title) sense(); else { lv.coast = 0.7; lv.wind = 0.3; lv.birds = 0; lv.night = 1; }
    g.master.gain.setTargetAtTime(document.hidden ? 0.0001 : MASTER * quiet, t, 0.4);
    if (t + 0.6 > g.nextWave) {            // موجة: تعلو ثم تنحسر
      var t0 = Math.max(g.nextWave, t), dur = 5.5 + Math.random() * 3, base = 0.03 + lv.coast * 0.28, peak = base * (0.75 + Math.random() * 0.5);
      g.wave.gain.setTargetAtTime(peak, t0, dur * 0.17); g.wave.gain.setTargetAtTime(base * 0.28, t0 + dur * 0.45, dur * 0.2);
      g.waveF.frequency.setTargetAtTime(650 + lv.coast * 900, t0, dur * 0.15); g.waveF.frequency.setTargetAtTime(360, t0 + dur * 0.45, dur * 0.25);
      g.nextWave = t0 + dur;
    }
    if (t + 0.3 > g.nextGust) {            // هبّة ريح
      var t1 = Math.max(g.nextGust, t), gd = 2.2 + Math.random() * 3;
      g.wind.gain.setTargetAtTime(0.01 + lv.wind * (0.035 + Math.random() * 0.05), t1, gd * 0.35); g.windF.frequency.setTargetAtTime(300 + Math.random() * 450, t1, gd * 0.4);
      g.nextGust = t1 + gd;
    }
    if (t > g.nextGull) { if (lv.coast > 0.25 && W.dawn > 0.3 && !title) gull(t + 0.05, 0.03 + lv.coast * 0.02); g.nextGull = t + 6 + Math.random() * 10; }
    if (t > g.nextBird) { if (lv.birds > 0.08) bird(t + 0.05, 0.02 + lv.birds * 0.06); g.nextBird = t + (lv.birds > 0.5 ? 1.6 : 3.5) + Math.random() * 4; }
    if (t > g.nextCricket) { if (lv.night > 0.2 && lv.coast < 0.8) cricket(t + 0.05, 0.014 + lv.night * 0.026); g.nextCricket = t + 0.9 + Math.random() * 1.8 / Math.max(0.3, lv.night); }
  }

  /* التشغيل والإيقاف: بعد دخول الجزيرة، ويُتبع الإعدادات */
  A.sync = function () {
    var on = want && enabled();
    if (on && !g) { ac = MNR.ac(); if (!ac) return; build(); if (!timer) timer = setInterval(tick, 250); tick(); }
    else if (!on && g) { teardown(); }
    if (!on && timer && !g) { clearInterval(timer); timer = null; }
  };
  A.start = function () { want = true; A.sync(); };
  A.stop = function () { want = false; A.sync(); };
  A.duck = function (d) { duck = !!d; if (g) tick(); };
  A.level = function () { return { on: !!g, coast: +lv.coast.toFixed(2), wind: +lv.wind.toFixed(2), night: +lv.night.toFixed(2), birds: +lv.birds.toFixed(2) }; };
  document.addEventListener('visibilitychange', function () { if (g) tick(); });
})();
