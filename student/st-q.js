/* «دليل الطالب الألمعي» — محرّك الأسئلة المشترك (v163): مصادر الأسئلة من بيانات الصف، وعرض السؤال الواحد بأنواعه.
   يستعمله «اختبر نفسك» (st-test.js) وألعاب اللوحات واللاعبَين (st-play.js). لا يُكتب هنا سؤال ولا جواب: كله من student/d/g*.json.
   الأنواع: اختيار (mcq)، وإكمال بخيار (fill)، وصواب وخطأ (tf)، وترتيب (order)، وتوصيل (match)، واكتشف الخطأ (spot)،
   وكلمة ناقصة تُكتب (word)، وفراغات ببنك كلمات (cloze)، وسؤال مفتوح بإجابة نموذجية وتقييم ذاتي (open).
   الضوابط: لا تُعرض آية ولا حديث ولا قول منقول جوابًا خاطئًا في «اكتشف الخطأ» (البند المنقول يُعرض بجوابه الصحيح دائمًا)،
   ولا سؤال «اكتب من حفظك» ولا «اتلُ» ولا «اكتب الحديث» بين الأسئلة المفتوحة، والحكم بقلم واحد: صحّ وخطأ. */
(function () {
  'use strict';
  const ST = window.ST, esc = ST.esc, rt = ST.rt, $ = ST.$, $$ = ST.$$, S = ST.S;
  const UTHQ = /[\u0671\u06E1\u06DF-\u06ED]/, SCR = /[\uFD3E\uFD3F\u00AB\u00BB"\u201C\u201D]/, GAP = /\u2026|\.\.|\u2025/, HAR = /[\u064B-\u065F\u0670\u0640]/g;
  const OPTDEP = /مما يأتي|مما يلي|ممّا يأتي|ممّا يلي|من الآتي|فيما يأتي|فيما يلي|الآتية|التالية|ما عدا|عدا واحد|جميع ما سبق|كل ما سبق|أيٌّ من|أيّ من|أي من|واحدة مما|واحد مما|ليس من|ليست من/;
  const ALLX = /جميع ما سبق|كل ما سبق|لا شيء مما سبق|جميع ما ذكر|كل ما ذكر/;
  const REF = /\s*\([^()]*?(?:تقويم|النشاط|نشاط|الكتاب|ص\s?[٠-٩0-9])[^()]*\)/g;
  const RECIT = /من حفظك|غيبًا|^(?:اتلُ|اتل|اقرأ|سمّع|سمع|رتّل)\s|^اكتب\s+(?:الآي|الحديث|نص\s|دعاء)|_{3,}/;
  const hash = s => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const LET = ['أ', 'ب', 'ج', 'د', 'هـ', 'و'];
  const LVMAP = { 'تذكر': 0, 'فهم': 0, 'تذكر وفهم': 0, 'تذكر وتحليل': 0, 'تطبيق': 1, 'تحليل': 2, 'تقويم': 2, 'استنتاج': 2, 'إبداع': 2, 'إثراء': 2 };
  const LVN = ['تذكّر وفهم', 'تطبيق', 'تحليل وتقويم'];
  const norm = s => String(s == null ? '' : s).replace(HAR, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/\s+/g, '').replace(/^ال/, '');
  const qr = (it, t) => !!it.qr || UTHQ.test(t);
  const optHTML = (it, t) => qr(it, t) ? '<span class="q">' + esc(t) + '</span>' : rt(t);

  /* ---------- المصادر ---------- */
  function bank(D, l) { const seen = {}, out = []; l.parts.forEach(p => { if (p.bk && !seen[p.bk] && D.banks[p.bk]) { seen[p.bk] = 1; D.banks[p.bk].forEach(q => out.push(Object.assign({ _l: l.id, _t: l.t, k: q.t }, q))); } }); return out; }
  const hasOpts = q => (q.t === 'mcq' || q.t === 'fill') && Array.isArray(q.opts) && q.opts.length > 1 && q.a >= 0 && q.a < q.opts.length;
  const closedOK = q => q.t === 'tf' || hasOpts(q);
  const quoted = q => !!q.qr || UTHQ.test(q.q) || SCR.test(q.q) || (q.opts || []).some(t => UTHQ.test(t) || SCR.test(t));
  const spotOK = q => hasOpts(q) && !OPTDEP.test(q.q) && !q.opts.some(t => ALLX.test(t));
  /* سؤال يُفهم بلا خياراته: يصلح أن يُجاب عنه من الذاكرة */
  const memOK = q => q.t === 'mcq' && hasOpts(q) && !quoted(q) && !OPTDEP.test(q.q) && !GAP.test(q.q) && !q.opts.some(t => ALLX.test(t)) && /[؟:]\s*$/.test(q.q);
  /* سؤال تتحرك خياراته أو تُختصر إلى ثلاثة (المبارزة وشدّ الحبل) */
  const fastOK = q => { if (q.qr || UTHQ.test(q.q)) return false; if (q.t === 'tf') return !SCR.test(q.q); return hasOpts(q) && !(SCR.test(q.q) && GAP.test(q.q)) && !OPTDEP.test(q.q) && q.opts.every(t => !SCR.test(t) && !UTHQ.test(t) && !ALLX.test(t) && String(t).length <= 56); };
  function closed(D, ls) { const out = []; ls.forEach(l => bank(D, l).forEach(q => { if (closedOK(q)) out.push(q); })); return out; }
  /* اكتشف الخطأ: الجواب المعروض صحيح أو خيار خاطئ؛ والبند المنقول يُعرض بجوابه الصحيح دائمًا */
  const toSpot = q => { const wrong = q.opts.map((t, i) => i).filter(i => i !== q.a), bad = !quoted(q) && wrong.length && Math.random() < .55; return Object.assign({}, q, { k: 'spot', sh: bad ? wrong[Math.floor(Math.random() * wrong.length)] : q.a }); };
  function opens(D, ls) {
    const out = [], seen = {};
    ls.forEach(l => l.parts.forEach(p => {
      (p.qs || []).forEach(q => { const lv = LVMAP[q.l]; if (lv == null || !q.q || !q.a || RECIT.test(q.q) || seen[q.q]) return; seen[q.q] = 1; out.push({ k: 'open', q: q.q, a: q.a, lv, ln: q.l, _l: l.id, _t: l.t }); });
      (p.ex || []).forEach(q => { if (!q.q || !q.a || RECIT.test(q.q) || seen[q.q]) return; seen[q.q] = 1; out.push({ k: 'open', q: q.q, a: q.a, lv: 1, ln: 'تطبيق', _l: l.id, _t: l.t }); });
    }));
    return out;
  }
  function clozes(D, ls) {
    const out = [], seen = {};
    ls.forEach(l => l.parts.forEach(p => (p.ex || []).concat(p.qs || []).forEach(e => {
      const q = String(e.q || '').replace(REF, ''); if (!/_{3,}/.test(q) || SCR.test(q) || UTHQ.test(q) || /من حفظك/.test(q) || seen[q]) return;
      const ans = String(e.a || '').replace(REF, '').replace(/[.؛]+\s*$/, '').split('·').map(x => x.trim()), n = (q.match(/_{3,}/g) || []).length;
      if (ans.length !== n || ans.some(a => !a || a.length > 30 || SCR.test(a) || UTHQ.test(a))) return;
      seen[q] = 1; out.push({ k: 'cloze', q: q.replace(/^(?:أكمل|املأ الفراغات?|املأ)[^:]{0,24}:\s*/, ''), ans, _l: l.id, _t: l.t });
    })));
    /* كلمات تشتّت: أجوبة فراغات أخرى من الدروس نفسها */
    const all = [...new Set(out.flatMap(c => c.ans))];
    out.forEach(c => { const mine = new Set(c.ans.map(norm)); c.extra = shuffle(all.filter(w => !mine.has(norm(w)))).slice(0, Math.max(2, 4 - c.ans.length)); });
    return out;
  }
  const words = (D, ls) => (ST.cw ? ST.cw.words(D, ls) : []).map(w => ({ k: 'word', q: w.c, w: w.w, _l: w.l, _t: w.t }));

  /* ---------- الجواب الصحيح نصًّا (للتصويب ولقائمة «ما فاتني») ---------- */
  function right(it) {
    const k = it.k;
    if (k === 'tf') return it.a ? 'العبارة صحيحة' : 'العبارة خاطئة';
    if (k === 'mcq' || k === 'fill' || k === 'spot') return optHTML(it, it.opts[it.a]);
    if (k === 'order') return '<div class="ak-ol">' + it.items.map((x, i) => '<div><i>' + (i + 1) + '</i><span>' + optHTML(it, x) + '</span></div>').join('') + '</div>';
    if (k === 'match') return '<div class="ak-ul">' + it.pairs.map(p => '<div><b>' + esc(p[0]) + '</b><span>' + rt(p[1]) + '</span></div>').join('') + '</div>';
    if (k === 'word') return esc(it.w);
    if (k === 'cloze') { const ps = it.q.split(/_{3,}/); return ps.map((s, i) => rt(s) + (i < it.ans.length ? '<b class="ak-in-a">' + esc(it.ans[i]) + '</b>' : '')).join(''); }
    return rt(it.a || '');
  }
  /* ما أخطأ فيه الطالب يعود أولًا في «أتدرّب» من حقيبة درسه، وما أصابه بعد خطأ يخرج من السجل */
  function note(it, ok) {
    if (!it._l || it.k === 'open' || it.k === 'word' || it.k === 'cloze') return;
    const Q = ST.sub('quiz'), r = Q[it._l] = Q[it._l] || { miss: [] }, h = hash(it.q), i = (r.miss = r.miss || []).indexOf(h);
    if (!ok && i < 0) { r.miss.push(h); if (r.miss.length > 40) r.miss.shift(); } else if (ok && i >= 0) r.miss.splice(i, 1);
  }
  /* قائمة «ما فاتني وصوابه» في بطاقة النتيجة */
  const missHTML = (items, sub, from) => '<div class="gr-list"><h3>ما فاتني وصوابه</h3><ul>' + items.map(x => '<li><p class="q1">' + (x.k === 'cloze' ? rt(x.q.replace(/_{3,}/g, '……')) : rt(x.q)) + '</p><div class="a1"><span class="tick" style="--s:18px"></span><div>' + right(x) + '</div></div>' + (x.why ? '<p class="w1">' + rt(x.why) + '</p>' : '') + (from && x._t ? '<p class="w1">من درس: ' + esc(x._t) + '</p>' : '') + '</li>').join('') + '</ul>' + (sub ? '<p class="sub">' + esc(sub) + '</p>' : '') + '</div>';
  const missSet = ls => { const Q = S.quiz || {}, m = new Set(); ls.forEach(l => ((Q[l.id] || {}).miss || []).forEach(h => m.add(l.id + ':' + h))); return m; };

  /* ---------- عرض سؤال واحد ----------
     opt: label، max (أقصى عدد للخيارات)، tries (محاولات)، silent (بلا تصويب فوري)، rates (أزرار التقييم الذاتي)، pad (مسودة الجواب)،
          onWrong(i) عند خطأ تبقى بعده محاولة، done(res) عند الحسم: res = { ok: 1 | .5 | 0, k, self?, pts?, max? }.
     يعيد: { cut() يحذف خيارين خاطئين، el } */
  const KIND = { mcq: 'أختار الإجابة الصحيحة', fill: 'أكمل بالخيار المناسب', tf: 'صواب أم خطأ؟', order: 'أرتّب', match: 'أصل كل كلمة بما يناسبها', spot: 'أكتشف الخطأ', word: 'أكتب الكلمة الناقصة', cloze: 'أملأ الفراغات', open: 'أجيب ثم أقارن' };
  const RATES = [['أصبتُ', 1], ['قاربتُ', .5], ['أراجعه', 0]];
  function ask(host, it, opt) {
    opt = opt || {}; ST.Q._last = it; const k = it.k, st = {}; let over = false, tries = opt.tries || (k === 'word' ? 2 : 1);
    const o = (t, i, n, cls) => '<button type="button" class="o' + (cls || '') + (qr(it, t) && k !== 'tf' ? ' qr' : '') + '" data-o="' + i + '"><span class="n">' + n + '</span><span>' + (qr(it, t) && k !== 'tf' ? esc(t) : rt(t)) + '</span></button>';
    const optsHTML = max => {
      let idx = it.opts.map((t, i) => i), last = idx.filter(i => ALLX.test(it.opts[i])), rest = idx.filter(i => !ALLX.test(it.opts[i]));
      if (max && idx.length > max) rest = [it.a].concat(shuffle(rest.filter(i => i !== it.a)).slice(0, max - 1)), last = [];
      st.ord = shuffle(rest).concat(last);
      return '<div class="opts" role="group" aria-label="الاختيارات">' + st.ord.map((i, n) => o(it.opts[i], i, LET[n])).join('') + '</div>';
    };
    let body = '', q = rt(it.q);
    if (k === 'mcq' || k === 'fill') body = optsHTML(opt.max);
    else if (k === 'tf') body = '<div class="opts two" role="group" aria-label="الاختيارات">' + o('صحيح', 1, 'ص') + o('خطأ', 0, 'خ') + '</div>';
    else if (k === 'order') { st.ord = shuffle(it.items.map((t, i) => i)); st.seq = []; body = '<p class="ak-tip">أضغط العناصر بترتيبها الصحيح؛ يظهر الرقم ولا يتحرك النص.</p><div class="opts" role="group" aria-label="العناصر">' + st.ord.map(i => o(it.items[i], i, '')).join('') + '</div><div class="ak-row"><button type="button" class="btn sec" data-chk disabled>أتحقق</button></div>'; }
    else if (k === 'match') { st.ord = shuffle(it.pairs.map((t, i) => i)); st.map = {}; st.act = null; body = '<p class="ak-tip">أضغط كلمة من العمود الأول ثم ما يناسبها من الثاني.</p><div class="match"><div class="opts" role="group" aria-label="الكلمات">' + it.pairs.map((p, i) => '<button type="button" class="o' + (UTHQ.test(p[0]) ? ' qr' : '') + '" data-l="' + i + '" aria-pressed="false"><span class="n"></span><span>' + esc(p[0]) + '</span></button>').join('') + '</div><div class="opts" role="group" aria-label="ما يناسبها">' + st.ord.map(i => '<button type="button" class="o" data-r="' + i + '"><span class="n"></span><span>' + rt(it.pairs[i][1]) + '</span></button>').join('') + '</div></div><div class="ak-row"><button type="button" class="btn sec" data-chk disabled>أتحقق</button></div>'; }
    else if (k === 'spot') body = '<div class="ak-shown"><small>الجواب المعروض</small><p>' + optHTML(it, it.opts[it.sh]) + '</p></div><div class="opts two" role="group" aria-label="حكمي">' + o('الجواب صحيح', 1, 'ص') + o('فيه خطأ', 0, 'خ') + '</div><div class="ak-fix" hidden></div>';
    else if (k === 'word') body = '<p class="ak-tip">عدد حروفها: ' + it.w.length + '</p><div class="ak-row ak-word"><input class="field" type="text" lang="ar" dir="rtl" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="24" aria-label="أكتب الكلمة" placeholder="أكتب الكلمة هنا"><button type="button" class="btn sec" data-chk>أتحقق</button></div><p class="ak-note" aria-live="polite"></p>';
    else if (k === 'cloze') {
      const ps = it.q.split(/_{3,}/); st.fill = it.ans.map(() => null); st.bank = shuffle(it.ans.concat(it.extra || []));
      q = ps.map((s, i) => rt(s) + (i < it.ans.length ? '<button type="button" class="gap" data-g="' + i + '" aria-label="الفراغ ' + (i + 1) + '"><span>' + (i + 1) + '</span></button>' : '')).join('');
      body = '<p class="ak-tip">أضغط الكلمة فتنزل في الفراغ، وأضغط الفراغ لأُخليه.</p><div class="wb" role="group" aria-label="الكلمات">' + st.bank.map((w, i) => '<button type="button" class="chip" data-w="' + i + '">' + esc(w) + '</button>').join('') + '</div><div class="ak-row"><button type="button" class="btn sec" data-chk disabled>أتحقق</button></div>';
    }
    else body = (opt.pad === false ? '' : '<textarea class="field ak-pad" rows="2" aria-label="مسودة جوابي" placeholder="أكتب جوابي هنا إن شئت؛ لا يُحفظ."></textarea>') + '<div class="ak-row"><button type="button" class="btn sec" data-rev>' + esc(opt.rev || 'أكشف الإجابة النموذجية') + '</button></div><div class="ak-model" hidden><p class="eyebrow">' + esc(opt.revT || 'الإجابة النموذجية') + '</p><div class="ak-a">' + rt(it.a) + (it.wy ? '<p class="ak-wy">' + rt(it.wy) + '</p>' : '') + '</div><p class="ak-rq">' + esc(opt.rateQ || 'كيف كان جوابي؟') + '</p><div class="chips" role="group" aria-label="التقييم">' + (opt.rates || RATES).map(r => '<button type="button" class="chip" data-rate="' + r[1] + '">' + esc(r[0]) + '</button>').join('') + '</div></div>';
    host.innerHTML = '<div class="ak" data-k="' + k + '"><p class="ak-kind">' + esc(opt.label || KIND[k] || '') + (k === 'open' && it.ln && !opt.label ? ' · ' + esc(it.ln) : '') + '</p><p class="qq' + (k === 'cloze' ? ' cz' : '') + '" tabindex="-1">' + q + '</p>' + body + '<div class="ak-fb"></div></div>';
    const el = host.firstChild, lock = () => $$('.o,.chip,.gap,[data-chk],input,textarea', el).forEach(b => { b.disabled = true; });
    const mark = (b, ok) => { if (!b || opt.silent) return; b.classList.add(ok ? 'ok' : 'no'); if (b.classList.contains('o')) b.insertAdjacentHTML('beforeend', '<span class="mk ' + (ok ? 'tick' : 'cross') + '"></span>'); };
    const fin = (ok, x) => {
      if (over) return; over = true; lock(); $$('[data-chk]', el).forEach(b => { b.hidden = true; }); const res = Object.assign({ ok, k }, x || {});
      if (!opt.silent && k !== 'open') $('.ak-fb', el).innerHTML = '<div class="fb" role="status"><b><span class="' + (ok === 1 ? 'tick' : 'cross') + '"></span>' + (ok === 1 ? 'صحيح' : ok ? 'قاربتُ' : 'ليس بعد') + '</b>' + (ok !== 1 || (k === 'spot' && it.sh !== it.a) ? '<div class="ak-r"><span>الصواب</span><div class="ak-rv">' + right(it) + '</div></div>' : '') + (it.why ? '<p>' + rt(it.why) + '</p>' : '') + '</div>';
      if (opt.done) opt.done(res);
    };
    const paintMatch = () => { const num = {}; Object.keys(st.map).sort((a, b) => a - b).forEach((x, n) => { num[x] = n + 1; });
      $$('[data-l]', el).forEach(b => { const i = +b.dataset.l; $('.n', b).textContent = num[i] || ''; b.setAttribute('aria-pressed', st.act === i); });
      $$('[data-r]', el).forEach(b => { const r = +b.dataset.r, x = Object.keys(st.map).find(y => st.map[y] === r); $('.n', b).textContent = x != null ? num[x] : ''; });
      $('[data-chk]', el).disabled = Object.keys(st.map).length !== it.pairs.length; };
    const paintCloze = () => { $$('.gap', el).forEach(g => { const i = +g.dataset.g, w = st.fill[i]; g.classList.toggle('on', w != null); g.classList.toggle('cur', w == null && i === st.fill.indexOf(null)); $('span', g).textContent = w != null ? st.bank[w] : i + 1; });
      $$('[data-w]', el).forEach(c => { const used = st.fill.includes(+c.dataset.w); c.setAttribute('aria-pressed', used); c.disabled = used; });
      $('[data-chk]', el).disabled = st.fill.includes(null); };
    const checkWord = () => { const inp = $('input', el), v = inp.value.trim(); if (!v) { inp.focus(); return; }
      if (norm(v) === norm(it.w)) return fin(1);
      tries--; if (tries > 0 && !opt.silent) { $('.ak-note', el).textContent = 'ليست هي. تبدأ بحرف «' + it.w.replace(/^ال/, '').charAt(0) + '»، وبقيت لي محاولة.'; inp.select(); return; }
      fin(0, { your: v }); };
    el.addEventListener('keydown', e => { if (e.key === 'Enter' && k === 'word' && e.target.matches('input')) { e.preventDefault(); checkWord(); } });
    el.addEventListener('click', e => {
      if (over) return; const t = e.target, ob = t.closest('[data-o]');
      if (ob && !ob.disabled && (k === 'mcq' || k === 'fill' || k === 'tf')) {
        const v = +ob.dataset.o, rightV = k === 'tf' ? (it.a ? 1 : 0) : it.a;
        if (opt.silent) { ob.setAttribute('aria-pressed', 'true'); return fin(v === rightV ? 1 : 0, { pick: v }); }
        if (v === rightV) { mark(ob, true); return fin(1, { pick: v }); }
        mark(ob, false); ob.disabled = true; tries--;
        if (tries > 0 && $$('[data-o]:not([disabled])', el).length > 1) { $('.ak-fb', el).innerHTML = '<p class="ak-note" role="status">' + esc(opt.wrongT || 'ليس هذا. بقيت لي فرصة.') + '</p>'; if (opt.onWrong) opt.onWrong(v); return; }
        mark($('[data-o="' + rightV + '"]', el), true); return fin(0, { pick: v });
      }
      if (ob && !ob.disabled && k === 'spot' && !st.fix) {
        const say = +ob.dataset.o, good = it.sh === it.a; ob.setAttribute('aria-pressed', 'true');
        if (good) { mark(ob, !!say); return fin(say ? 1 : 0, { pts: say ? 1 : 0, max: 1 }); }
        if (say) { mark(ob, false); return fin(0, { pts: 0, max: 2 }); }
        st.fix = true; $$('.opts.two .o', el).forEach(b => { b.disabled = true; });
        const F = $('.ak-fix', el); F.hidden = false; F.innerHTML = '<p class="ak-tip">' + (opt.silent ? 'أصوّبه: ما الجواب الصحيح؟' : 'أحسنت، فيه خطأ. أصوّبه: ما الجواب الصحيح؟') + '</p>' + optsHTML(0).replace(/data-o=/g, 'data-x='); return;
      }
      const xb = t.closest('[data-x]'); if (xb && !xb.disabled && k === 'spot') { const v = +xb.dataset.x, ok = v === it.a; if (opt.silent) xb.setAttribute('aria-pressed', 'true'); else { mark(xb, ok); if (!ok) mark($('[data-x="' + it.a + '"]', el), true); } return fin(ok ? 1 : .5, { pts: ok ? 2 : 1, max: 2 }); }
      if (ob && !ob.disabled && k === 'order') { const v = +ob.dataset.o, at = st.seq.indexOf(v); if (at >= 0) st.seq.length = at; else st.seq.push(v);
        $$('[data-o]', el).forEach(b => { const n = st.seq.indexOf(+b.dataset.o); $('.n', b).textContent = n >= 0 ? n + 1 : ''; b.setAttribute('aria-pressed', n >= 0); });
        $('[data-chk]', el).disabled = st.seq.length !== it.items.length; return; }
      const lb = t.closest('[data-l]'), rb = t.closest('[data-r]');
      if (k === 'match' && lb && !lb.disabled) { const i = +lb.dataset.l; if (st.map[i] != null) delete st.map[i]; st.act = i; return paintMatch(); }
      if (k === 'match' && rb && !rb.disabled && st.act != null) { const r = +rb.dataset.r; Object.keys(st.map).forEach(x => { if (st.map[x] === r) delete st.map[x]; }); st.map[st.act] = r; st.act = null; return paintMatch(); }
      const gb = t.closest('.gap'); if (gb && k === 'cloze') { const i = +gb.dataset.g; if (st.fill[i] != null) st.fill[i] = null; return paintCloze(); }
      const wb = t.closest('[data-w]'); if (wb && !wb.disabled && k === 'cloze') { const i = st.fill.indexOf(null); if (i >= 0) st.fill[i] = +wb.dataset.w; return paintCloze(); }
      if (t.closest('[data-chk]')) {
        if (k === 'word') return checkWord();
        if (k === 'order') { const ok = st.seq.every((v, i) => v === i); $$('[data-o]', el).forEach(b => mark(b, st.seq.indexOf(+b.dataset.o) === +b.dataset.o)); return fin(ok ? 1 : 0); }
        if (k === 'match') { let n = 0; it.pairs.forEach((p, i) => { const good = st.map[i] === i; if (good) n++; mark($('[data-l="' + i + '"]', el), good); }); return fin(n === it.pairs.length ? 1 : n * 2 >= it.pairs.length ? .5 : 0, { n }); }
        if (k === 'cloze') { let n = 0; it.ans.forEach((a, i) => { const good = norm(st.bank[st.fill[i]]) === norm(a); if (good) n++; mark($('[data-g="' + i + '"]', el), good); }); return fin(n === it.ans.length ? 1 : it.ans.length > 1 && n * 2 >= it.ans.length ? .5 : 0, { n }); }
      }
      if (t.closest('[data-rev]')) { t.closest('[data-rev]').hidden = true; const M = $('.ak-model', el); M.hidden = false; const pad = $('.ak-pad', el); if (pad) pad.readOnly = true; if (opt.onReveal) opt.onReveal(); try { M.scrollIntoView({ block: 'nearest' }); } catch (er) { } return; }
      const rb2 = t.closest('[data-rate]'); if (rb2) { rb2.setAttribute('aria-pressed', 'true'); return fin(+rb2.dataset.rate, { self: true }); }
    });
    if (k === 'cloze') paintCloze();
    if (opt.focus) { const f = k === 'word' ? $('input', el) : $('.qq', el); try { f.focus({ preventScroll: true }); } catch (e) { } }
    return { el, kind: k,
      /* وسيلة «فرصة ثانية»: محاولة إضافية في سؤال الخيارات أو الكلمة */
      more() { if (over || !(k === 'mcq' || k === 'fill' || k === 'word')) return 0; tries++; return 1; },
      /* وسيلة «احذف خيارين»: تُبقي الصحيح وخيارًا خاطئًا واحدًا على الأقل */
      cut() { if (over || (k !== 'mcq' && k !== 'fill')) return 0; const w = shuffle($$('[data-o]:not([disabled])', el).filter(b => +b.dataset.o !== it.a)), n = Math.min(2, w.length - 1); w.slice(0, Math.max(0, n)).forEach(b => { b.disabled = true; b.classList.add('off'); }); return Math.max(0, n); } };
  }

  ST.Q = { hash, shuffle, norm, LVN, LVMAP, KIND, bank, closed, closedOK, spotOK, memOK, fastOK, quoted, toSpot, opens, clozes, words, right, note, missSet, missHTML, ask, UTHQ, SCR };
})();
