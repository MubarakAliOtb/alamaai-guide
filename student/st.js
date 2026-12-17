/* «دليل الطالب الألمعي» — النواة: الحالة المحلية، والبيانات، والتنقل، والرئيسية، وقائمة الدروس.
   لا اسم ولا حساب، ولا يُرسل شيء: كل ما يُحفظ هنا في localStorage على جهاز الطالب (المفتاح alm.st.v1)، وسياسة الصفحة تمنع أي اتصال خارج الموقع.
   النص الشرعي من بيانات الدليل كما هي (student/d/*.json يبنيها m2/st_build.js)، ولا يُكتب منه شيء هنا. */
(function () {
  'use strict';
  const ST = window.ST = { views: {}, v: 1 };
  const $ = ST.$ = (s, r) => (r || document).querySelector(s);
  const $$ = ST.$$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = ST.esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  /* نص من بيانات الدرس: يُعرض النص القرآني (﴿…﴾ وما كُتب بالرسم العثماني) بخط المصحف، وبقيته بخط الواجهة */
  ST.rt = t => {
    t = String(t || ''); const e = esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
    if (!/\uFD3F/.test(t) && /[\u0671\u06E1\u06DF-\u06ED]/.test(t.replace(/\u00AB[^\u00BB]*\u00BB/g, ''))) return '<span class="q">' + e + '</span>';
    return e.replace(/(\uFD3F[^\uFD3E]*\uFD3E|\u00AB[^\u00BB]*[\u0670\u0671\u06E1\u06DF-\u06ED][^\u00BB]*\u00BB)/g, '<span class="q">$1</span>');
  };
  const rt = ST.rt;

  /* ---------- الحالة المحلية ---------- */
  const KEY = 'alm.st.v1'; let S;
  try { S = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { S = {}; }
  ST.S = S;
  ST.save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } };
  ST.sub = k => S[k] || (S[k] = {});
  const pad = n => String(n).padStart(2, '0');
  ST.day = (d) => { d = d || new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  ST.addDays = (n, from) => { const d = from ? new Date(from + 'T12:00:00') : new Date(); d.setDate(d.getDate() + n); return ST.day(d); };
  const DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  ST.dayName = iso => DAYS[new Date(iso + 'T12:00:00').getDay()];
  /* العدد والمعدود: 1 درس واحد، 2 درسان، 3–10 دروس، 11 فأكثر درسًا */
  ST.cnt = (n, one, two, few, many) => n === 0 ? 'لا ' + few : n === 1 ? one : n === 2 ? two : (n % 100 >= 3 && n % 100 <= 10) ? n + ' ' + few : n + ' ' + many;
  const GR = { 6: 'السادس', 7: 'السابع', 8: 'الثامن', 9: 'التاسع' };
  ST.GR = GR;

  /* ---------- البيانات والأيقونات ---------- */
  let ICONS = null; const DATA = {};
  ST.icons = () => ICONS || {};
  ST.ic = (n, s, cls) => { const i = (ICONS || {})[n] || (ICONS || {}).idea; if (!i) return ''; return '<svg class="ic' + (cls ? ' ' + cls : '') + '" viewBox="0 0 ' + i[0] + ' ' + i[0] + '" aria-hidden="true"' + (s ? ' style="--s:' + s + 'px"' : '') + '>' + i[1] + '</svg>'; };
  /* ملف الخدمة (إن سجّله دليل المعلم على هذا الجهاز) يُسأل عن نسخة أحدث مع كل زيارة، فيصل ما يُنشر دون انتظار (v162) */
  try { if ('serviceWorker' in navigator) navigator.serviceWorker.getRegistration().then(r => { if (r) r.update().catch(() => { }); }).catch(() => { }); } catch (e) { }
  const getJSON = u => fetch(u, { credentials: 'omit' }).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); });
  /* بصمة كل ملف بيانات من وسم st-data (يكتبه m2/st_build.js)، فتُطلب البيانات الجديدة مع الصفحة الجديدة */
  const DV = {}; try { (document.querySelector('meta[name="st-data"]') || {}).content.split(';').forEach(x => { const i = x.indexOf('='); if (i > 0) DV[x.slice(0, i)] = x.slice(i + 1); }); } catch (e) { }
  const vq = k => DV[k] ? '?v=' + DV[k] : '';
  ST.load = async g => {
    if (!ICONS) ICONS = await getJSON('d/icons.json' + vq('icons'));
    if (g && !DATA[g]) { const d = await getJSON('d/g' + g + '.json' + vq('g' + g)); d.byId = {}; d.part = {}; d.lessons.forEach(l => { d.byId[l.id] = l; l.parts.forEach((p, i) => { d.part[p.id] = { l, p, i }; }); }); DATA[g] = d; }
    return DATA[g] || null;
  };
  ST.D = () => DATA[S.g] || null;
  ST.domIc = d => /عقيد/.test(d) ? 'heart-faith' : /حديث/.test(d) ? 'manuscript' : /فقه/.test(d) ? 'prayer-rug' : /سير/.test(d) ? 'footsteps' : /تهذيب/.test(d) ? 'gem' : /ثقاف/.test(d) ? 'lantern' : /تجويد/.test(d) ? 'tajweed' : /علوم/.test(d) ? 'mushaf' : /حفظ|قرآن/.test(d) ? 'mushaf-stand' : /تلاو/.test(d) ? 'recitation' : 'book-open';
  ST.subName = s => s === 'q' ? 'القرآن الكريم' : 'التربية الإسلامية';
  ST.partLabel = (l, i) => l.parts.length > 1 ? ' (' + (i + 1) + ' من ' + l.parts.length + ')' : '';

  /* ---------- المراجعة المتباعدة: بعد يومين، ثم أسبوع، ثم ثلاثة أسابيع ---------- */
  const GAPS = [2, 7, 21];
  ST.revSet = (pid, ok) => { const R = ST.sub('rev'), r = R[pid] || { step: -1 }; if (ok) { r.step = Math.min(r.step + 1, GAPS.length); if (r.step >= GAPS.length) { r.due = ST.addDays(30); } else r.due = ST.addDays(GAPS[r.step]); } else { r.step = Math.max(r.step, 0); r.due = ST.addDays(1); } R[pid] = r; ST.save(); return r; };
  ST.due = () => { const D = ST.D(), R = S.rev || {}, t = ST.day(); if (!D) return []; return Object.keys(R).filter(pid => D.part[pid] && R[pid].due <= t).sort((a, b) => R[a].due < R[b].due ? -1 : 1); };

  /* ---------- أدوات الواجهة ---------- */
  ST.toast = m => { const t = $('#toast'); t.innerHTML = '<span>' + esc(m) + '</span>'; clearTimeout(ST._tt); ST._tt = setTimeout(() => { t.innerHTML = ''; }, 2600); };
  ST.dl = (blob, name) => { const a = document.createElement('a'), u = URL.createObjectURL(blob); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); };
  ST.fname = t => String(t).replace(/[\u064B-\u0652\u0670\u0640\uFDFA]/g, '').replace(/[^\u0621-\u064A\u0660-\u0669\w]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 64);
  ST.dialog = html => {
    const d = document.createElement('dialog'); d.innerHTML = '<div class="dlg">' + html + '</div>'; document.body.appendChild(d);
    d.addEventListener('click', e => { if (e.target === d) d.close(); }); d.addEventListener('close', () => d.remove());
    d.showModal(); return d;
  };
  ST.print = async html => {
    const p = $('#print'); p.innerHTML = html;
    try { await document.fonts.ready; await Promise.all($$('img', p).map(i => i.decode ? i.decode().catch(() => { }) : 0)); } catch (e) { }
    window.print();
  };
  ST.arrow = '<svg viewBox="0 0 62 40" aria-hidden="true"><path class="penp" d="M58 6C44 4 22 10 10 30"/><path class="penp" d="M8 16l2 15 14-5"/></svg>';
  const chev = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
  ST.back = (href, label) => '<a class="back" href="' + href + '">' + chev + esc(label) + '</a>';

  /* ---------- التنقل ---------- */
  const NAV = [['', 'الرئيسية', 'home'], ['compass', 'البوصلة', 'journey-map'], ['bags', 'الحقائب', 'backpack'], ['trees', 'الشجيرات', 'idea-tree'], ['sums', 'الملخصات', 'summary'], ['games', 'الألعاب', 'puzzle']];
  /* الاقتراحات والاستفسارات: رسالة جاهزة إلى بريد المعلم الرسمي تُفتح في تطبيق البريد، فلا يُرسل شيء إلا بيد الطالب */
  const MAIL = ['t294030200237', 'moe.edu.kw'].join('@');
  ST.mailto = () => 'mailto:' + MAIL + '?subject=' + encodeURIComponent('دليل الطالب الألمعي: اقتراح أو استفسار') + '&body=' + encodeURIComponent('اقتراحي أو استفساري:\n\n\n\n—\nمن «دليل الطالب الألمعي»' + (S.g ? '، الصف ' + GR[S.g] : '') + (document.title && document.title.indexOf(' · ') > 0 ? '، صفحة «' + document.title.split(' · ')[0] + '»' : '') + '.').replace(/%0A/g, '%0D%0A');
  function shell() {
    $('#nav').innerHTML = NAV.map(n => '<a href="#/' + n[0] + '" data-nav="' + (n[0] || 'home') + '">' + ST.ic(n[2]) + '<span>' + n[1] + '</span></a>').join('');
    $('#gradeBtn').innerHTML = S.g ? '<span class="gl">الصف </span>' + GR[S.g] : 'أختار صفّي';
    const mb = $('#mailBtn'); if (mb && !mb.firstChild) mb.innerHTML = ST.ic('letter');
  }
  ST.pickGrade = () => {
    const d = ST.dialog('<h2>في أي صف أنت؟</h2><div class="chips" role="radiogroup" aria-label="الصف">' + [6, 7, 8, 9].map(g => '<button class="chip" role="radio" aria-checked="' + (S.g === g) + '" data-g="' + g + '">الصف ' + GR[g] + '</button>').join('') + '</div><p class="sub" style="color:var(--ink2);font-size:15px">يُحفظ الاختيار في جهازي، وأغيّره متى شئت.</p>');
    d.addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (!b) return; S.g = +b.dataset.g; ST.save(); d.close(); shell(); route(); });
  };
  async function route() {
    const h = (location.hash || '#/').replace(/^#\/?/, ''), a = h.split('/').map(decodeURIComponent), name = a[0] || 'home';
    const app = $('#app');
    try { await ST.load(S.g); } catch (e) { app.innerHTML = '<div class="wrap sec"><h1 class="h2">تعذّر تحميل الدروس</h1><p class="lead">أتحقق من الاتصال ثم أعيد المحاولة.</p><p style="margin-top:14px"><button class="btn pri" id="retry">أعيد المحاولة</button></p></div>'; $('#retry').onclick = route; return; }
    shell();
    const key = ST.views[name] ? name : 'home';
    $$('#nav a').forEach(x => { const on = x.dataset.nav === (key === 'bag' ? 'bags' : (key === 'review' || key === 'test') ? 'home' : key); if (on) x.setAttribute('aria-current', 'page'); else x.removeAttribute('aria-current'); });
    if (key !== 'home' && !S.g) { location.hash = '#/'; return; }
    if (ST._leave) { try { ST._leave(); } catch (e) { } ST._leave = null; }
    const v = ST.views[key](a.slice(1)) || {};
    const view = document.createElement('div'); view.innerHTML = v.html || ''; app.textContent = ''; app.appendChild(view); document.title = (v.title ? v.title + ' · ' : '') + 'دليل الطالب الألمعي';
    ['mailBtn', 'mailFoot'].forEach(i => { const a = document.getElementById(i); if (a) a.href = ST.mailto(); });
    if (v.init) v.init(view);
    if (ST._hash !== name + '/' + (a[1] || '')) { window.scrollTo(0, 0); const h1 = $('h1', app); if (h1 && ST._hash != null) { h1.tabIndex = -1; h1.focus({ preventScroll: true }); } }
    ST._hash = name + '/' + (a[1] || '');
  }
  ST.route = route;
  ST.go = h => { if (location.hash === h) route(); else location.hash = h; };

  /* ---------- الرئيسية ---------- */
  ST.views.home = () => {
    const D = ST.D(), has = !!D;
    const due = has ? ST.due() : [], last = has && S.last && D.byId[S.last] ? D.byId[S.last] : null;
    const st = S.st || {}, nSt = Object.keys(st).length, T = S.tree || {};
    const ripe = has ? Object.keys(D.part).filter(pid => T[pid] && T[pid].ripe).length : 0, nParts = has ? Object.keys(D.part).length : 0;
    const act = S.act && S.act.t ? S.act : null, plan = S.plan && S.plan.what ? S.plan : null;
    const nGames = has && ST.games && ST.games.count ? ST.games.count() : 0;
    const xp = has && ST.xplan ? ST.xplan.today() : null;
    /* أول ما يراه الطالب بعد اختيار صفّه: «اختبر نفسك» وعلبة الألعاب */
    const start = !has ? '' : '<div class="start"><a class="st-t" href="#/test">' + ST.ic('target', 40) + '<span class="tx"><b>اختبر نفسك</b><small>أختار دروسي ومستواي، وأسئلة تتنوع صياغتها</small></span><span class="go">أبدأ ←</span></a>' +
      '<a class="st-t st-g" href="#/games"><span class="st-rk" id="stRk" aria-hidden="true"></span><span class="tx"><b>علبة الألعاب</b><small>' + nGames + ' لعبة: وحدي، أو مع زميلي، أو مع أهلي</small></span><span class="go">أفتح ←</span></a>' +
      (ST.SK && ST.SK.xplan ? '<a class="st-t st-x" href="' + (xp ? '#/compass/xplan' : '#/compass/x') + '">' + ST.ic('date', 40) + '<span class="tx"><b>أستعدّ للاختبار</b><small>' + (xp ? 'اختباري ' + (xp.left <= 0 ? 'اليوم' : xp.left === 1 ? 'غدًا' : 'بعد ' + ST.cnt(xp.left, 'يوم', 'يومين', 'أيام', 'يومًا')) + (xp.all ? '، و' + (xp.todo ? 'بقي من مهام اليوم ' + xp.todo : 'أنجزتُ مهام اليوم') : '') : 'خطة مراجعة بتاريخ اختباري، وطريقة كل نوع من الأسئلة') + '</small></span><span class="go">' + (xp ? 'خطتي ←' : 'أبدأ ←') + '</span></a>' : '') + '</div>';
    const grade = '<div class="pick"><h2>' + (S.g ? 'صفّي' : 'أختار صفّي لأبدأ') + '</h2><div class="chips" role="radiogroup" aria-label="الصف">' + [6, 7, 8, 9].map(g => '<button class="chip" role="radio" aria-checked="' + (S.g === g) + '" data-g="' + g + '">' + GR[g] + '</button>').join('') + '</div></div>';
    const today = !has ? '' : '<section class="band" aria-labelledby="tdh"><div class="wrap"><div class="sech"><h2 class="h2" id="tdh">يومي</h2><span class="sub">' + ST.dayName(ST.day()) + '</span></div><div class="today">' +
      '<div><h3>' + ST.ic('seedling', 26) + 'أسقي شجيراتي</h3>' + (due.length ? '<ul>' + due.slice(0, 4).map(pid => { const o = D.part[pid]; return '<li><a href="#/bag/' + o.l.id + '/tree/' + (o.i + 1) + '/quiz"><span><b>' + esc(o.l.t) + esc(ST.partLabel(o.l, o.i)) + '</b><small>حان موعد مراجعتها</small></span><span class="go">أراجعها ←</span></a></li>'; }).join('') + '</ul>' + (due.length > 4 ? '<p class="sub" style="margin-top:8px;font-size:14px">و' + ST.cnt(due.length - 4, 'شجيرة أخرى', 'شجيرتان أخريان', 'شجيرات أخرى', 'شجيرة أخرى') + '</p>' : '')
        : '<p class="sub">لا مراجعة اليوم. إذا أنضجتُ شجيرة درسٍ عاد موعد سقيها بعد يومين، ثم أسبوع، ثم ثلاثة أسابيع.</p>') + '</div>' +
      '<div><h3>' + ST.ic('bookmark', 26) + 'أكمل من حيث وقفت</h3><ul>' +
      (last ? '<li><a href="#/bag/' + last.id + '"><span><b>' + esc(last.t) + '</b><small>' + esc(ST.subName(last.s)) + ' · ' + esc(last.dom) + '</small></span><span class="go">أفتح الحقيبة ←</span></a></li>' : '<li><a href="#/bags"><span><b>أفتح أول حقيبة</b><small>خلاصة وشجيرة وتمارين لكل درس</small></span><span class="go">الحقائب ←</span></a></li>') +
      (plan ? '<li><a href="#/compass/plan"><span><b>خطتي</b><small>إذا ' + esc(plan.when) + ' فسوف ' + esc(plan.what) + (plan.where ? ' في ' + esc(plan.where) : '') + '</small></span><span class="go">أعدّلها ←</span></a></li>' : '') +
      (act ? '<li><a href="#/compass/act"><span><b>عملي هذا الأسبوع' + (act.done ? ' · تمّ' : '') + '</b><small>' + esc(act.t) + '</small></span><span class="go">' + (act.done ? 'أختار غيره ←' : 'أحدّثه ←') + '</span></a></li>' : '') +
      '<li><a href="#/review"><span><b>مراجعة مخلوطة</b><small>عشرة أسئلة من دروس متفرقة</small></span><span class="go">أبدأ ←</span></a></li></ul></div></div></div></section>';
    const doors = !has ? '' : '<section class="sec"><div class="wrap"><div class="sech"><h2 class="h2">ستة أبواب</h2></div><div class="doors">' +
      door(1, 'compass', 'journey-map', 'البوصلة', 'رحلة في مهارات التعلّم: كيف أحفظ وأفهم، وكيف أراجع فلا أنسى، وكيف أستعدّ للاختبار. في كل محطة نصائح وتمرين.', nSt ? 'أتممتُ ' + nSt + ' من ' + (ST.STATIONS ? ST.STATIONS.length : 12) + ' محطة' : (ST.STATIONS ? ST.STATIONS.length : 12) + ' محطة، كل واحدة تُجرَّب على درس من دروسي', 'img/mushaf.webp', 'مصحف على حامله', -1.6) +
      door(2, 'bags', 'backpack', 'حقائب الدروس', 'لكل درس حقيبته: خلاصة، وشجيرة، وتمارين، وأوراق تُطبع، وأفكار ومشاريع.', ST.cnt(D.lessons.length, 'درس واحد', 'درسان', 'دروس', 'درسًا') + ' في التربية الإسلامية والقرآن الكريم', 'img/reading.webp', 'ركن للقراءة', 1.4) +
      door(3, 'trees', 'idea-tree', 'الشجيرات', 'خريطة لكل درس تثبّت محاوره ومفاتيحه. أختار منها ما أشاء وأحمّله PDF أو صورة.', ripe ? 'أنضجتُ ' + ripe + ' من ' + nParts : ST.cnt(nParts, 'شجيرة واحدة', 'شجيرتان', 'شجيرات', 'شجيرة') + ' تنتظر أن تنضج', 'img/seedling.webp', 'نبتة في أولها', -1.1) +
      door(4, 'sums', 'summary', 'الملخصات', 'ورقة مذاكرة مرسومة لكل درس: فكرته الكبرى، ومفاتيحه، ومحاوره بنقاطها، ودليله، وقيمته.', ST.cnt(nParts, 'ملخّص واحد', 'ملخّصان', 'ملخصات', 'ملخّصًا') + '، تُحمَّل PDF أو صورًا', 'img/notes.webp', 'مقعد ومصباح للقراءة', 1.2) +
      door(5, 'test', 'target', 'اختبر نفسك', 'اختبار أركّبه لنفسي: أختار دروسي ومستواي، وتأتيني أسئلة تتنوع صياغتها، ثم أرى ما أتقنتُه وما أراجعه.', 'ثلاثة مستويات: تذكّر وفهم، وتطبيق، وتحليل وتقويم', 'img/test.webp', 'ورقة وقلم على مكتب خشبي', 1.1) +
      door(6, 'games', 'puzzle', 'الألعاب', 'علبة ألعاب على دروس صفّي: أتحدى نفسي وحدي، أو أتحدى زميلي على الجهاز نفسه. ومعها ألعاب جماعية للأصدقاء والأهل.', nGames + ' لعبة، أفضل نتيجة لي تبقى في جهازي', 'img/play.webp', 'صاروخ من أقلام ملوّنة على سبورة', -1.3) +
      '</div></div></section>';
    function door(n, href, icon, t, p, meta, img, alt, r) {
      return '<a class="door" href="#/' + href + '"><span class="num" aria-hidden="true">' + n + '</span><div><h3>' + ST.ic(icon, 34) + '<span>' + t + '</span></h3><p>' + p + '</p><p class="meta">' + esc(meta) + '</p></div><figure class="print-photo" style="--r:' + r + 'deg;--ar:3/2"><img src="' + img + '" alt="' + alt + '" loading="lazy" width="640" height="427"></figure><span class="go">أدخل ←</span></a>';
    }
    return {
      title: '',
      html: '<section class="hero"><div class="wrap"><div><span class="note" style="--r:-3deg">' + (S.g ? 'أهلًا بعودتك' : 'أهلًا بك') + '</span><h1 class="h1">دليل الطالب <span class="ul">الألمعي</span></h1><p class="lead">بوصلة لمهارات التعلّم والاستعداد للاختبار، وحقيبة لكل درس، وشجيرات وملخصات واختبارات وألعاب تثبّت ما تعلّمت في التربية الإسلامية والقرآن الكريم.</p>' + grade + start + '</div><div class="hero-art" id="heroArt" aria-hidden="true"></div></div></section>' + today + doors +
        '<section class="sec" style="padding-top:0"><div class="wrap"><p class="priv">' + ST.ic('lock') + '<span>لا اسم ولا حساب. ما أكتبه وأنجزه هنا يبقى في جهازي وحده، ولا يُرسل إلى أحد.</span></p></div></section>',
      init(root) {
        root.addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (!b) return; S.g = +b.dataset.g; ST.save(); route(); });
        if (ST.tree && ST.tree.legend) ST.tree.legend($('#heroArt', root));
        const rk = $('#stRk', root); if (rk && ST.games && ST.games.mini) rk.innerHTML = ST.games.mini();
      }
    };
  };

  /* ---------- قائمة الدروس ---------- */
  ST.views.bags = () => {
    const D = ST.D(), f = ST._bf || 'all';
    const row = l => {
      const T = S.tree || {}, Q = (S.quiz || {})[l.id], ripe = l.parts.filter(p => T[p.id] && T[p.id].ripe).length;
      return '<li data-s="' + l.s + '" data-k="' + esc(l.t + ' ' + l.dom) + '"><a href="#/bag/' + l.id + '">' + ST.ic(ST.domIc(l.dom)) + '<b>' + esc(l.t) + '</b><small>' + esc(ST.subName(l.s)) + ' · ' + esc(l.dom) + (l.parts[0].pg ? ' · ' + esc(l.parts[0].pg) : '') + '</small>' +
        '<span class="st">' + (Q ? '<span title="أفضل نتيجة في التمارين">' + Q.best + '/' + Q.of + '</span>' : '') + l.parts.map((p, i) => '<span class="fruit' + (T[p.id] && T[p.id].ripe ? ' on' : '') + '" title="' + (T[p.id] && T[p.id].ripe ? 'شجيرة ناضجة' : 'شجيرة لم تنضج بعد') + '"></span>').join('') + '<span class="sr">' + ripe + ' من ' + l.parts.length + ' شجيرات ناضجة</span></span></a></li>';
    };
    const wk = {}; D.lessons.forEach(l => (wk[l.wk] = wk[l.wk] || []).push(l));
    return {
      title: 'حقائب الدروس',
      html: '<section class="sec"><div class="wrap"><p class="eyebrow">الصف ' + GR[S.g] + ' · الفصل الدراسي الأول</p><h1 class="h1" style="font-size:clamp(32px,6vw,54px)">حقائب <span class="ul">الدروس</span></h1><p class="lead" style="margin-bottom:22px">أختار درسًا فأجد حقيبته: خلاصة، وشجيرة، وتمارين، وأوراق تُطبع، وأفكار ومشاريع.</p>' +
        '<div class="bar"><div class="chips" role="group" aria-label="المادة">' + [['all', 'الكل'], ['i', 'التربية الإسلامية'], ['q', 'القرآن الكريم']].map(x => '<button class="chip" aria-pressed="' + (f === x[0]) + '" data-f="' + x[0] + '">' + x[1] + '</button>').join('') + '</div><label class="sr" for="lsq">بحث في الدروس</label><input class="field" id="lsq" type="search" placeholder="أبحث عن درس" autocomplete="off"></div>' +
        Object.keys(wk).map(w => '<div class="wk"><h2>الأسبوع ' + esc(D.weeks[w - 1] || w) + '</h2><ul class="ls">' + wk[w].map(row).join('') + '</ul></div>').join('') + '<p class="empty" id="lsEmpty" hidden>لا درس بهذا الاسم. أجرّب كلمة أخرى.</p></div></section>',
      init(root) {
        const norm = t => String(t).replace(/[\u064B-\u0652\u0670\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
        const apply = () => { const q = norm($('#lsq', root).value.trim()), ff = ST._bf || 'all'; let n = 0; $$('.wk', root).forEach(w => { let m = 0; $$('li', w).forEach(li => { const ok = (ff === 'all' || li.dataset.s === ff) && (!q || norm(li.dataset.k).indexOf(q) >= 0); li.hidden = !ok; if (ok) m++; }); w.hidden = !m; n += m; }); $('#lsEmpty', root).hidden = n > 0; };
        root.addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (!b) return; ST._bf = b.dataset.f; $$('[data-f]', root).forEach(x => x.setAttribute('aria-pressed', x === b)); apply(); });
        $('#lsq', root).addEventListener('input', apply); apply();
      }
    };
  };

  /* ---------- الإقلاع ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    const root = document.documentElement;
    if (S.theme) root.dataset.theme = S.theme;
    $('#themeBtn').addEventListener('click', () => { const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches; S.theme = dark ? 'light' : 'dark'; root.dataset.theme = S.theme; ST.save(); if (ST._retheme) ST._retheme(); });
    $('#gradeBtn').addEventListener('click', ST.pickGrade);
    ['#mailBtn', '#mailFoot'].forEach(s => { const a = $(s); if (a) a.addEventListener('click', () => { a.href = ST.mailto(); }); });
    window.addEventListener('hashchange', route);
    const g = /[?&]g=([6-9])/.exec(location.search); if (g && !S.g) { S.g = +g[1]; ST.save(); }
    route();
  });
})();
