/* «دليل الطالب الألمعي» — لعبتا النصفين (v163): «مبارزة السبورة» و«شدّ الحبل»، من دليل المعلم.
   الشاشة نصفان، لكل لاعب نصفه بلونه: أعلى وأسفل على الهاتف، ومتجاوران على الشاشة الواسعة. والنصفان معتدلان دائمًا:
   لا يُقلب نصف نحو لاعب يجلس مقابله، حتى لا يظهر لفظ الجلالة ولا كلمة قرآنية في السؤال مقلوبةً على الشاشة.
   - مبارزة السبورة: السؤال نفسه في النصفين؛ من لمس الصواب أولًا أخذ الجولة، ومن أخطأ أُقفل نصفه فيها.
   - شدّ الحبل: لكل لاعب أسئلته؛ الجواب الصحيح يشدّ الحبل خطوة، والخطأ يوقف صاحبه ثانيتين. ويُلعب فرديًّا ضد «الآلي» الذي يشدّ بإيقاع ثابت.
   الأسئلة من بنك دروس الصف بضوابط الألعاب السريعة (st-q.js fastOK): لا آية ولا حديث ولا نص منقول بين الخيارات المتسابَق عليها. */
(function () {
  'use strict';
  const ST = window.ST, esc = ST.esc, rt = ST.rt, $ = ST.$, $$ = ST.$$, Q = ST.Q, shuffle = Q.shuffle, P = ST.play, U = P._u, PN = U.PN;
  const still = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const pool = (D, ls) => Q.closed(D, ls).filter(Q.fastOK);
  const optsOf = q => q.t === 'tf' ? [{ t: 'صحيح', ok: !!q.a }, { t: 'خطأ', ok: !q.a }] : shuffle([{ t: q.opts[q.a], ok: true }].concat(shuffle(q.opts.map((t, i) => ({ t, ok: i === q.a })).filter(o => !o.ok)).slice(0, 2)));
  const NXT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 6l-6 6 6 6M19 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const XIC = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
  const BOT = '<svg class="vs-bot" viewBox="0 0 120 120" aria-hidden="true"><path d="M60 14v14" stroke="#F3EFE6" stroke-width="4" stroke-linecap="round"/><circle cx="60" cy="11" r="6" fill="#FFB627"/><rect x="26" y="28" width="68" height="50" rx="14" fill="#F3EFE6"/><rect x="36" y="42" width="48" height="20" rx="10" fill="#15161C"/><circle cx="50" cy="52" r="5" fill="#9DB0FF"/><circle cx="70" cy="52" r="5" fill="#9DB0FF"/><rect x="40" y="84" width="40" height="28" rx="8" fill="#C9CCDA"/><path d="M40 92H22M80 92h18" stroke="#C9CCDA" stroke-width="8" stroke-linecap="round"/></svg>';

  function shell(ctx, solo) {
    const side = innerWidth >= 820 && innerWidth > innerHeight, el = document.createElement('div'), timers = new Set();
    el.className = 'vs ' + (side ? 'side' : 'stack') + (solo ? ' solo' : ''); el.setAttribute('role', 'group'); el.setAttribute('aria-label', ctx.g.name);
    el.innerHTML = '<div class="vs-h p1" data-h="1"></div><div class="vs-mid"></div><div class="vs-h p0" data-h="0"></div>';
    document.body.appendChild(el); document.documentElement.classList.add('vs-on');
    const V = { el, mid: $('.vs-mid', el), half: h => $('.vs-h.p' + h, el),
      later(fn, ms) { const t = setTimeout(() => { timers.delete(t); fn(); }, ms); timers.add(t); return t; }, every(fn, ms) { const t = setInterval(fn, ms); timers.add(t); return t; },
      close() { timers.forEach(t => { clearTimeout(t); clearInterval(t); }); timers.clear(); el.remove(); document.documentElement.classList.remove('vs-on'); } };
    ST._leave = () => V.close();
    return V;
  }
  const who = h => '<p class="vs-who"><span class="pp p' + h + ' on"><i></i>' + PN[h] + '</span><b class="vs-sc"></b></p>';
  const qHTML = (c, h) => '<div class="vs-in">' + who(h) + (c.q._t ? '<p class="vs-l">من درس: ' + esc(c.q._t) + '</p>' : '') + '<p class="vs-q">' + rt(c.q.q) + '</p><div class="vs-o">' + c.o.map((o, j) => '<button type="button" class="vs-b" data-j="' + j + '">' + rt(o.t) + '</button>').join('') + '</div><p class="vs-s" aria-live="polite"></p></div>';
  const say = (V, h, t) => { const s = $('.vs-s', V.half(h)); if (s) s.textContent = t; };
  /* الخروج بلمستين: الأولى تنبّه، والثانية تنهي */
  const exitBtn = (V, ctx, b) => { if (!b.dataset.arm) { b.dataset.arm = 1; b.classList.add('arm'); V.later(() => { if (b.isConnected) { delete b.dataset.arm; b.classList.remove('arm'); } }, 3000); return; } V.close(); ctx.exit(); };

  /* ================= مبارزة السبورة ================= */
  P.duel = {
    pool,
    start(ctx) {
      const qs = U.order(ctx, pool(ctx.D, ctx.ls)).slice(0, 7), N = qs.length, sc = [0, 0], miss = [], V = shell(ctx); let i = -1, cur = null, lock = [0, 0], done = true;
      const mid = () => { V.mid.innerHTML = '<span class="vs-dots" role="img" aria-label="الجولة ' + (i + 1) + ' من ' + N + '">' + qs.map((q, j) => '<i class="' + (j < i || (j === i && done) ? 'd' : j === i ? 'c' : '') + '"></i>').join('') + '</span><button type="button" class="vs-nx" data-nx' + (done && i >= 0 ? '' : ' hidden') + ' aria-label="' + (i + 1 >= N ? 'النتيجة' : 'الجولة التالية') + '">' + NXT + '</button><button type="button" class="vs-x" data-x aria-label="أنهي اللعبة">' + XIC + '</button>'; };
      const score = () => [0, 1].forEach(h => { const b = $('.vs-sc', V.half(h)); if (b) b.textContent = sc[h] + ' : ' + sc[1 - h]; });
      const count = n => { [0, 1].forEach(h => { V.half(h).className = 'vs-h p' + h; V.half(h).innerHTML = '<div class="vs-in">' + who(h) + '<p class="vs-cd">' + n + '</p><p class="vs-s">السؤال نفسه عندي وعند زميلي: من يلمس الصواب أولًا؟</p></div>'; }); score(); V.later(() => n > 1 ? count(n - 1) : ask(), 750); };
      const ask = () => { P._vs = [cur, cur]; [0, 1].forEach(h => { V.half(h).innerHTML = qHTML(cur, h); }); score(); };
      const round = () => { i++; if (i >= N) return fin(); cur = { q: qs[i], o: optsOf(qs[i]) }; lock = [0, 0]; done = false; mid(); count(still() ? 1 : 3); };
      const end = () => { done = true; [0, 1].forEach(h => { $$('.vs-b', V.half(h)).forEach((b, j) => { b.disabled = true; if (cur.o[j].ok) b.classList.add('ok'); }); if (cur.q.why) $('.vs-s', V.half(h)).insertAdjacentHTML('afterend', '<p class="vs-w">' + rt(cur.q.why) + '</p>'); }); mid(); score(); };
      const fin = () => { V.close(); U.over(ctx, { win: U.winner(sc[0], sc[1]), big: sc[0] + ' : ' + sc[1], word: true, line: 'الأزرق ' + sc[0] + '، والذهبي ' + sc[1] + '، في ' + ST.cnt(N, 'جولة واحدة', 'جولتين', 'جولات', 'جولة') + '.', miss }); };
      V.el.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.x != null) return exitBtn(V, ctx, b); if (b.dataset.nx != null) return round();
        const H = b.closest('.vs-h'); if (!H || done || b.disabled) return; const h = +H.dataset.h; if (lock[h]) return;
        if (cur.o[+b.dataset.j].ok) { sc[h]++; H.classList.add('won'); say(V, h, 'أصبتُ أولًا'); say(V, 1 - h, lock[1 - h] ? 'أصاب زميلي' : 'سبقني زميلي'); end(); }
        else { lock[h] = 1; b.classList.add('no'); H.classList.add('lock'); say(V, h, 'أُقفل نصفي في هذه الجولة'); if (lock[0] && lock[1]) { miss.push(cur.q); say(V, 0, 'لم يُصب أحد'); say(V, 1, 'لم يُصب أحد'); end(); } } };
      round();
    }
  };

  /* ================= شدّ الحبل ================= */
  const PULL = { 1: 8, 2: 6, 3: 4.5 }, WIN = 5;
  P.tug = {
    pool,
    start(ctx) {
      const solo = ctx.np !== 2, sp = PULL[ctx.o.sp] || PULL[1], qs = U.order(ctx, pool(ctx.D, ctx.ls)), V = shell(ctx, solo), stat = [{ ok: 0, bad: 0 }, { ok: 0, bad: 0 }], miss = [], cur = [null, null], frz = [0, 0], t0 = Date.now(); let pi = 0, pos = 0, done = false;
      V.mid.innerHTML = '<div class="vs-rope" role="img" aria-label="الحبل"><i class="e p1"></i><span class="tr">' + Array.from({ length: WIN * 2 + 1 }, (x, k) => '<i' + (k === WIN ? ' class="c"' : '') + '></i>').join('') + '<b class="kn"></b></span><i class="e p0"></i></div><button type="button" class="vs-x" data-x aria-label="أنهي اللعبة">' + XIC + '</button>';
      const knot = () => { $('.kn', V.mid).style.setProperty('--x', pos); $('.vs-rope', V.mid).setAttribute('aria-label', pos === 0 ? 'الحبل في المنتصف' : 'الحبل ' + Math.abs(pos) + ' من ' + WIN + ' نحو ' + (pos > 0 ? PN[0] : solo ? 'الآلي' : PN[1])); };
      const next = h => { cur[h] = { q: qs[pi++ % qs.length] }; cur[h].o = optsOf(cur[h].q); P._vs = cur; V.half(h).className = 'vs-h p' + h; V.half(h).innerHTML = qHTML(cur[h], h); };
      const end = w => { if (done) return; done = true; const secs = Math.round((Date.now() - t0) / 1000); V.later(() => { V.close();
        if (solo) U.over(ctx, { big: w === 0 ? 'شددتُ الحبل' : 'شدّه الآلي', word: true, line: w === 0 ? 'في ' + ST.cnt(secs, 'ثانية', 'ثانيتين', 'ثوانٍ', 'ثانية') + '.' : 'الآلي يشدّ بإيقاع ثابت، وكل خطأ يوقفني ثانيتين. أراجع ما فاتني وأعيد.', stats: [[stat[0].ok, 'أصبتُ'], [stat[0].bad, 'فاتني']], miss, score: w === 0 ? secs : null, lower: true });
        else U.over(ctx, { win: '<p class="pw"><span class="pp p' + w + ' on"><i></i>فاز ' + PN[w] + '</span></p>', big: stat[0].ok + ' : ' + stat[1].ok, word: true, line: 'إجابات صحيحة: الأزرق ' + stat[0].ok + '، والذهبي ' + stat[1].ok + '.' }); }, 700); };
      const pull = h => { if (done) return; pos += h === 0 ? 1 : -1; knot(); if (Math.abs(pos) >= WIN) end(pos > 0 ? 0 : 1); };
      if (solo) { V.half(1).innerHTML = '<div class="vs-in bot"><p class="vs-who"><span class="pp p1 on"><i></i>الآلي</span></p>' + BOT + '<p class="vs-s">يشدّ الحبل كل ' + String(sp).replace('.', ',') + ' ثوانٍ. أسبقه بإجاباتي.</p><div class="vs-bar" aria-hidden="true"><i style="animation-duration:' + sp + 's"></i></div></div>';
        V.every(() => { if (done || document.hidden) return; pull(1); const b = $('.vs-bar i', V.el); if (b) { b.style.animation = 'none'; void b.offsetWidth; b.style.animation = ''; b.style.animationDuration = sp + 's'; } }, sp * 1000); }
      else next(1);
      next(0); knot();
      V.el.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.x != null) return exitBtn(V, ctx, b);
        const H = b.closest('.vs-h'); if (!H || done || b.disabled) return; const h = +H.dataset.h; if (frz[h] || !cur[h]) return; const c = cur[h];
        if (c.o[+b.dataset.j].ok) { stat[h].ok++; b.classList.add('ok'); frz[h] = 1; pull(h); V.later(() => { frz[h] = 0; if (!done) next(h); }, 320); }
        else { stat[h].bad++; frz[h] = 1; b.classList.add('no'); H.classList.add('frz'); $$('.vs-b', H).forEach((x, j) => { x.disabled = true; if (c.o[j].ok) x.classList.add('ok'); }); say(V, h, 'أنتظر ثانيتين…'); if (solo) { miss.push(c.q); Q.note(c.q, false); }
          V.later(() => { frz[h] = 0; if (!done) next(h); }, 2000); } };
    }
  };
})();
