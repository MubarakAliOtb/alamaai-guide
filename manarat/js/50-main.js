/* ================= «نداء المنارات» — الإقلاع (manarat/js/50-main.js) =================
   يحمّل الخطوط وفهرس الحزم، ويبني العالم، ثم يعرض شاشة البداية. ?test يوقف حلقة الإطارات للفحص الآلي
   (window.ALM_MNR مقبض الفحص: الحالة الجارية وحدها). */
(function () {
  'use strict';
  var MNR = window.MNR, $ = MNR.$, ic = MNR.ic, TEST = /[?&]test\b/.test(location.search);
  function fail(msg) { var b = $('#boot'); if (b) b.innerHTML = '<div><b>' + MNR.NAME + '</b><p>' + msg + '</p></div>'; window.__ready = true; }
  function hudHTML() {
    return '<div class="hud-top"><div><button class="who" data-act="journal" aria-label="الدفتر"><span class="lv" id="hLv">1</span><span><b id="hName"></b><small id="hTitle"></small><span class="bar"><i id="hXp"></i></span></span></button>' +
      '<button class="quest" id="quest" data-act="journal" aria-label="المهمة الحالية"></button></div>' +
      '<div class="hud-end"><div class="hud-row"><button class="stat pearl" data-act="wardrobe" title="اللآلئ: افتح المتجر" aria-label="اللآلئ، وافتح المتجر">' + ic('pearl', 18) + '<b id="hPearl">0</b></button><span class="stat" title="المنارات الموقدة">' + ic('tower', 18) + '<b id="hLit">0</b></span><span class="stat" title="النجوم">' + ic('star', 18) + '<b id="hStar">0</b></span></div>' +
      '<div class="hud-row"><button class="icon-btn" data-act="map" aria-label="الخريطة" title="الخريطة (M)">' + ic('map') + '</button><button class="icon-btn" data-act="journal" aria-label="الدفتر" title="الدفتر (J)">' + ic('list') + '<i class="dot" id="jDot" hidden></i></button>' +
      '<button class="icon-btn" data-act="wardrobe" aria-label="المتجر" title="المتجر">' + ic('bag') + '</button><button class="icon-btn" data-act="settings" aria-label="استراحة وإعدادات" title="استراحة (Esc)">' + ic('pause') + '</button></div>' +
      '<canvas id="mini" width="256" height="256" aria-label="خريطة مصغّرة"></canvas></div></div>' +
      '<button id="prompt" class="btn pri lg" data-act="interact" hidden></button><div id="stick" hidden><i></i></div>' +
      '<button class="tb touch-only" id="bJump" aria-label="قفز">' + ic('up', 28) + '</button><button class="tb" id="bRide" data-act="ride" aria-label="لوح المنارات" title="لوح المنارات (R)" style="display:grid" hidden>' + ic('board', 26) + '</button>';
  }
  function boot() {
    MNR.store.load();
    var F = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 30px "Alm Sans Arabic"'), document.fonts.load('400 30px "Alm Sans Arabic"'), document.fonts.load('30px "Hafs"')]).catch(function () { }) : Promise.resolve();
    Promise.race([F, new Promise(function (r) { setTimeout(r, 3000); })]).then(function () { return MNR.data.loadManifest(); }).then(function () {
      $('#hud').innerHTML = hudHTML();
      if (!MNR.game.init()) return fail('متصفحك لا يدعم الرسم ثلاثي الأبعاد (WebGL). افتح اللعبة في متصفح حديث: Chrome أو Edge أو Safari.');
      MNR.ui.init(); MNR.data.loadQabas();
      var b = $('#boot'); if (b) b.remove();
      MNR.ui.title(); if (!TEST) MNR.game.run();
      window.ALM_MNR = { MNR: MNR, test: TEST }; window.__ready = true;
      /* ملف الخدمة في موقع الدليل يجيب بالمحفوظ أولًا ثم يحدّثه في الخلفية: يُعاد طلب الفهرس بعد لحظات، فيظهر الموسم الجديد من الزيارة نفسها */
      if (!TEST) setTimeout(function () {
        fetch('data/manifest.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (m) {
          if (!m || JSON.stringify(m.packs) === JSON.stringify(MNR.data.manifest.packs)) return;
          MNR.data.manifest = m; if (MNR.game.mode === 'title' && !MNR.ui.isOpen()) MNR.ui.title();
        }).catch(function () { });
      }, 6000);
    }).catch(function (e) { if (window.console) console.error(e); fail('تعذّر تحميل ملفات اللعبة. تحقق من الاتصال ثم أعد تحميل الصفحة.'); });
  }
  if (!window.THREE) return fail('تعذّر تحميل مكتبة الرسم. أعد تحميل الصفحة.');
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
