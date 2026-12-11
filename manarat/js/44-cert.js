/* ================= «نداء المنارات» — الشهادة (manarat/js/44-cert.js) =================
   شهادة تقدير رقمية تُرسم على لوحة: اسم المتعلم وصفه وموسمه وما أنجز، وعبارة «هديتك بانتظارك من معلمك»،
   ورمز يتحقق منه المعلم من لوحته. بلا اسم الدليل ولا اسم معدّه (كل ما يُطبع للصف بلا أسماء). */
(function () {
  'use strict';
  var MNR = window.MNR, T = MNR.T, $ = MNR.$, ic = MNR.ic, store = MNR.store, UI = MNR.ui, acts = UI.acts, prog = MNR.prog;
  var FRAMED = MNR.FRAMED;
  var C = MNR.cert = {}, INK = '#1E1B4B', PUR = '#6D28D9', MINT = '#34D399', MUTED = '#5B5880', LINE = '#D4D1E6', F = '"Alm Sans Arabic", Tahoma, sans-serif';

  function data() {
    var P = store.player(), pack = MNR.data.pack, stars = prog.stars(), date = (P.fin && P.fin.date) || MNR.today();
    return { name: P.name, g: P.g, grade: P.grade, gradeName: pack.gradeName, season: P.season, seasonName: pack.seasonName, term: pack.term, year: pack.year, stars: stars, max: prog.maxStars(), chests: prog.count(P.ch), chestsN: MNR.W.chests.length, badges: prog.count(P.bd), lv: MNR.level(P.xp).lv, date: date, code: MNR.certCode(P.name, P.grade, P.season, stars, date), lit: prog.lit() };
  }
  function linesOf(x, text, maxW) {
    var words = text.split(' '), line = '', lines = [];
    words.forEach(function (w) { var t = line ? line + ' ' + w : w; if (x.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t; });
    if (line) lines.push(line); return lines;
  }
  /* نص الإنجاز في سطرين دائمًا: يصغر الخط إن طال الاسم أو الوصف، فلا يزحف ما تحته */
  function twoLines(x, text, cx, y, maxW, lh) {
    var fs = 35, L; do { x.font = '400 ' + fs + 'px ' + F; L = linesOf(x, text, maxW); fs -= 1; } while (L.length > 2 && fs > 24);
    L.forEach(function (l, i) { x.fillText(l, cx, y + i * lh); }); return y + 2 * lh;
  }
  function rr(x, a, b, w, h, r) { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); }
  C.draw = function (cv) {
    var d = data(), x = cv.getContext('2d'), Wd = cv.width, Hd = cv.height, cx = Wd / 2, fem = d.g === 'f';
    x.fillStyle = '#FFFFFF'; x.fillRect(0, 0, Wd, Hd);
    x.strokeStyle = INK; x.lineWidth = 3; rr(x, 34, 34, Wd - 68, Hd - 68, 28); x.stroke(); x.strokeStyle = LINE; x.lineWidth = 2; rr(x, 50, 50, Wd - 100, Hd - 100, 18); x.stroke();
    /* شعار المنارة */
    var ly = 118; x.fillStyle = PUR; rr(x, cx - 44, ly - 44, 88, 88, 20); x.fill();
    x.fillStyle = '#FFFFFF'; x.beginPath(); x.moveTo(cx - 13, ly + 28); x.lineTo(cx - 8, ly - 8); x.lineTo(cx + 8, ly - 8); x.lineTo(cx + 13, ly + 28); x.closePath(); x.fill(); x.fillRect(cx - 18, ly + 26, 36, 6);
    x.fillStyle = MINT; x.fillRect(cx - 11, ly - 22, 22, 13); x.beginPath(); x.moveTo(cx - 14, ly - 22); x.lineTo(cx, ly - 34); x.lineTo(cx + 14, ly - 22); x.closePath(); x.fill();
    x.direction = 'rtl'; x.textAlign = 'center'; x.textBaseline = 'alphabetic';
    x.fillStyle = MUTED; x.font = '700 30px ' + F; x.fillText(MNR.NAME + ' · ' + MNR.seasonTitle(d.season) + ': ' + d.seasonName, cx, 212);
    x.fillStyle = INK; x.font = '700 92px ' + F; x.fillText('شهادة تقدير', cx, 318);
    x.fillStyle = MUTED; x.font = '400 34px ' + F; x.fillText(fem ? 'تُمنح للمتعلمة' : 'تُمنح للمتعلم', cx, 386);
    var fs = 84; x.font = '700 ' + fs + 'px ' + F; while (x.measureText(d.name).width > Wd - 360 && fs > 44) { fs -= 4; x.font = '700 ' + fs + 'px ' + F; }
    x.fillStyle = PUR; x.fillText(d.name, cx, 482);
    x.strokeStyle = LINE; x.lineWidth = 2; x.beginPath(); x.moveTo(cx - 330, 512); x.lineTo(cx + 330, 512); x.stroke();
    x.fillStyle = INK; x.font = '400 35px ' + F;
    var y = twoLines(x, (fem ? 'لإتمامها' : 'لإتمامه') + ' تحديات دروس التربية الإسلامية والقرآن الكريم للصف ' + d.gradeName + ' في ' + d.term + ' ' + d.year + '، و' + (fem ? 'إيقادها' : 'إيقاده') + ' منارات الجزيرة، و' + (fem ? 'اجتيازها' : 'اجتيازه') + ' ساحة التحدي الكبرى.', cx, 574, Wd - 360, 58);
    /* المنارات السبع */
    var by = y + 12, n = MNR.BEACONS.length; MNR.BEACONS.forEach(function (b, i) { var bx = cx + (i - (n - 1) / 2) * 62; x.fillStyle = b.css; x.beginPath(); x.arc(bx, by, 15, 0, 6.3); x.fill(); x.fillStyle = '#FFFFFF'; x.beginPath(); x.arc(bx, by, 6, 0, 6.3); x.fill(); });
    /* الأرقام */
    var st = [['النجوم', d.stars + ' / ' + d.max], ['صناديق الحكمة', d.chests + ' / ' + d.chestsN], ['الأوسمة', String(d.badges)], ['المستوى', String(d.lv)]], sy = by + 88, sw = 270;
    st.forEach(function (s, i) { var sx = cx + ((st.length - 1) / 2 - i) * sw; x.fillStyle = INK; x.font = '700 46px ' + F; x.direction = 'ltr'; x.fillText(s[1], sx, sy); x.direction = 'rtl'; x.fillStyle = MUTED; x.font = '400 26px ' + F; x.fillText(s[0], sx, sy + 38); });
    /* العبارة الأبرز */
    var gy = sy + 66, gw = 900, gh = 108; x.fillStyle = '#ECFDF5'; rr(x, cx - gw / 2, gy, gw, gh, 22); x.fill(); x.strokeStyle = MINT; x.lineWidth = 3; rr(x, cx - gw / 2, gy, gw, gh, 22); x.stroke();
    x.fillStyle = '#065F46'; x.font = '700 54px ' + F; x.fillText(fem ? 'هديتكِ بانتظاركِ من معلمتكِ' : 'هديتك بانتظارك من معلمك', cx, gy + 73);
    /* التذييل */
    var fy = Hd - 88; x.font = '400 26px ' + F; x.fillStyle = MUTED; x.textAlign = 'right';
    [['التاريخ:', d.date.replace(/-/g, '/'), fy], ['رمز التحقق:', d.code, fy - 38]].forEach(function (r) {
      x.direction = 'rtl'; x.font = '400 26px ' + F; x.fillStyle = MUTED; x.fillText(r[0], Wd - 110, r[2]); var lw = x.measureText(r[0]).width;
      x.direction = 'ltr'; x.font = '700 26px ' + F; x.fillStyle = INK; x.fillText(r[1], Wd - 110 - lw - 14, r[2]);
    });
    x.direction = 'rtl'; x.font = '400 26px ' + F; x.fillStyle = MUTED;
    x.textAlign = 'left'; x.fillText(fem ? 'توقيع المعلمة' : 'توقيع المعلم', 110, fy); x.strokeStyle = INK; x.lineWidth = 1.5; x.beginPath(); x.moveTo(110, fy - 42); x.lineTo(430, fy - 42); x.stroke();
    return d;
  };
  C.show = function () {
    var P = store.player(); if (!P || !(P.fin && P.fin.passed)) return;
    UI.open(UI.sheet(T('شهادتك', 'شهادتكِ'), '<canvas id="certCv" width="1600" height="1132" hidden></canvas><img class="cert-cv" id="certImg" alt="شهادة تقدير" width="1600" height="1132">' +
      '<p class="note acc" style="margin-top:12px">' + T('اعرض شهادتك على معلمك: هديتك بانتظارك.', 'اعرضي شهادتكِ على معلمتكِ: هديتكِ بانتظاركِ.') + ' رمز التحقق يثبت أنها لك.</p>' +
      (FRAMED ? '<div class="sh-foot"><span class="hint">' + T('اضغط', 'اضغطي') + ' مطولًا على الشهادة (أو بالزر الأيمن) لحفظها صورة، أو ' + T('التقط', 'التقطي') + ' صورة للشاشة.</span><span class="sp"></span><button class="btn pri" data-act="close" data-focus>تم</button></div>' :
      '<div class="sh-foot"><button class="btn pri" data-act="certSave" data-focus>' + ic('cert') + ' ' + T('نزّل الشهادة', 'نزّلي الشهادة') + '</button><button class="btn" data-act="certPrint">اطبع</button><span class="hint" id="certHint"></span></div>'), { size: 'wide', kicker: 'ختام ' + MNR.seasonTitle(P.season) }));
    var draw = function () { var cv = $('#certCv'); if (!cv) return; var d = C.draw(cv); try { $('#certImg').src = cv.toDataURL('image/png'); } catch (e) { cv.hidden = false; cv.className = 'cert-cv'; $('#certImg').remove(); } P.cert = { date: d.date, stars: d.stars, code: d.code }; store.save(); };
    if (document.fonts && document.fonts.load) document.fonts.load('700 40px "Alm Sans Arabic"').then(draw, draw); else draw();
  };
  C.offer = function () { MNR.toast('شهادتك محفوظة في دفترك', 2600); };
  acts.certSave = function () {
    var cv = $('#certCv'); if (!cv) return;
    try { var a = document.createElement('a'); a.href = cv.toDataURL('image/png'); a.download = 'شهادة-' + MNR.NAME.replace(/\s+/g, '-') + '.png'; document.body.appendChild(a); a.click(); a.remove(); } catch (e) { }
    $('#certHint').textContent = 'إن لم يبدأ التنزيل: اضغط مطولًا على الشهادة (أو بالزر الأيمن) واحفظ الصورة، أو التقط صورة للشاشة.';
  };
  acts.certPrint = function () {
    var cv = $('#certCv'), pr = $('#print'); if (!cv || !pr) return;
    pr.innerHTML = ''; var img = new Image(); img.onload = function () { try { window.print(); } catch (e) { } }; img.src = cv.toDataURL('image/png'); pr.appendChild(img);
  };
})();
