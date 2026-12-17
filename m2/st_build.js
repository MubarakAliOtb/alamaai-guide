#!/usr/bin/env node
/* «دليل الطالب الألمعي» (كان «ركن الطالب»): يبني بياناته من بيانات الدليل نفسها، فلا يُكتب فيه محتوى شرعي باليد.
   المصدر: ls/s{6..9}.json (دروس الصفوف)، وفهرس الدروس وبنك الأسئلة من index.html (LS_CAT8 و FD_PLANS و FD_CUP)
   بدوال الدليل نفسها (lsCatOf و lsKeyOf) تُقتطع من الصفحة وتُشغَّل كما هي، فلا يختلف ترتيب ولا عنوان.
   الناتج: student/d/g{6..9}.json (درس الطالب = دروس الكتاب، وكل درس بأجزائه: حصة أو حصتان، ومعها جولات «سباق الإجابات» من m2/ff-data.js حيث وُجدت)،
   و student/d/icons.json (الأيقونات المرسومة المستعملة وحدها).
   ما يُؤخذ للطالب: الفكرة الكبرى، والقيمة ومظاهرها، ومحاور الدرس و«استخلاص الحقيقة» لكل محور، والكلمات المفتاحية،
   والآيات والأحاديث بنصها ومصدرها كما في بيانات الدرس، وأسئلة التقويم وبطاقة الخروج بإجاباتها، وبنك الأسئلة الموضوعية، والنشاط اللاصفي، وناتج الارتقاء، وقراءات الطالب.
   ما لا يُؤخذ: دور المعلم، والسيناريوهات، وسلالم التقدير، وأوراق الصف، وكل ما هو للمعلم وحده.
   التشغيل: node m2/st_build.js */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const R = path.resolve(__dirname, '..');
const src = fs.readFileSync(path.join(R, 'index.html'), 'utf8');

/* ---------- اقتطاع عبارة أو دالة من الصفحة ---------- */
function scan(i, stop) {
  let d = 0, q = null, prev = '';
  for (; i < src.length; i++) {
    const c = src[i];
    if (q) { if (c === '\\') { i++; continue; } if (c === q) q = null; continue; }
    if (c === "'" || c === '"' || c === '`') { q = c; continue; }
    if (c === '/' && /[(,=:[!&|?{};]/.test(prev)) { let k = 0; for (i++; i < src.length; i++) { const r = src[i]; if (r === '\\') { i++; continue; } if (r === '[') k = 1; else if (r === ']') k = 0; else if (r === '/' && !k) break; } prev = '/'; continue; }
    if (c === '(' || c === '[' || c === '{') d++;
    else if (c === ')' || c === ']' || c === '}') { d--; if (stop === '}' && d === 0 && c === '}') return i + 1; }
    else if (c === ';' && d === 0 && stop === ';') return i + 1;
    if (!/\s/.test(c)) prev = c;
  }
  throw new Error('scan: no end');
}
const stmt = n => { const i = src.indexOf('const ' + n + '='); if (i < 0) throw new Error('missing const ' + n); return src.slice(i, scan(i, ';')); };
const func = n => { const i = src.indexOf('function ' + n + '('); if (i < 0) throw new Error('missing function ' + n); return src.slice(i, scan(i, '}')); };
const code = [stmt('FD_PLAN'), stmt('FD_PLANS'), stmt('LS_CAT8'), stmt('FD_CUP'), stmt('FD_WK'), stmt('FD_GRN'), stmt('lsPad'), stmt('lsNt'),
  'let lsKeyMemo={},lsIdMemo={},lsCatX={};', stmt('lsG'), func('lsCatOf'), func('lsKeyOf'),
  'out={FD_PLAN,FD_PLANS,FD_CUP,FD_WK,FD_GRN,cat:g=>lsCatOf(g),key:id=>lsKeyOf(id)};'].join('\n');
const X = { out: null }; vm.runInNewContext(code, X); const G = X.out;
const FF = (() => { try { const c = {}; vm.runInNewContext(fs.readFileSync(path.join(R, 'm2', 'ff-data.js'), 'utf8') + ';this.FF_DATA=FF_DATA;', c); return c.FF_DATA || {}; } catch (e) { return {}; } })();

/* ---------- أدوات النص ---------- */
const norm = t => String(t || '').replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/\s+/g, ' ').trim();
const UTH = /[\u0670\u0671\u06D6-\u06ED\uFD3E\uFD3F«»]/;   // رسم عثماني أو نص منقول بين علامتي تنصيص: لا يدخل رسم الشجيرة
const PG = /\s*\((?:(?:الكتاب|كتاب الطالب)\s*)?(ص\s?[٠-٩0-9][\s٠-٩0-9–\-،و ص]*)\)/g;
/* تقسيم «استخلاص الحقيقة» إلى جمل (خارج الأقواس وعلامات التنصيص)، ثم إلى قوائم: «عنوان: أ · ب · ج» أو «عنوان: أ، وب، وج» */
function sentences(t) {
  const out = []; let d = 0, s = 0;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (c === '(' || c === '«' || c === '﴿') d++; else if (c === ')' || c === '»' || c === '﴾') d = Math.max(0, d - 1);
    else if ((c === '.' || c === '؟') && d === 0 && /\s/.test(t[i + 1] || '') && /[\u0621-\u064A(«﴿]/.test(t[i + 2] || '')) { out.push(t.slice(s, i + (c === '؟' ? 1 : 0)).trim()); s = i + 1; }
  }
  const r = t.slice(s).trim().replace(/\.$/, ''); if (r) out.push(r); return out.filter(Boolean);
}
function points(fact) {
  const pts = []; let pg = '';
  String(fact || '').replace(PG, (m, p) => { if (!pg) pg = p.replace(/\s+/g, ''); return m; });
  sentences(String(fact || '')).forEach(sn => {
    const clean = sn.replace(PG, '').replace(/إثراء للمعلم/g, 'إثراء').replace(/\s+([،؛:])/g, '$1').trim(); if (!clean) return;
    const x = /إثراء/.test(clean) ? 1 : 0; let o = null;
    const ci = clean.indexOf(': '), di = clean.indexOf(' · ');
    if (di >= 0) {
      let head = '', body = clean;
      if (ci > 0 && ci < di && ci <= 64 && !/[«﴿]/.test(clean.slice(0, ci))) {        // «عنوان: أ · ب» عنوان حقيقي؛ و«كلمة: معناها · كلمة: معناها» أزواج بلا عنوان
        const h = clean.slice(0, ci).trim(), all = clean.slice(ci + 2).split(' · '), rest = all.slice(1);
        const pairish = rest.length && rest.filter(x => x.indexOf(': ') > 0).length * 2 >= rest.length;
        if (all[0].indexOf(': ') > 0 || !pairish) { head = h; body = clean.slice(ci + 2); }
      }
      o = { h: head, i: body.split(' · ').map(s => s.trim().replace(/\.$/, '')).filter(Boolean) };
    } else if (ci > 1 && ci <= 64 && !/[«﴿(]/.test(clean.slice(0, ci))) {
      const items = clean.slice(ci + 2).split(/، و(?=[^\s])/).map(s => s.trim()).filter(Boolean);
      if (items.length >= 2 && items.every(s => s.length <= 120)) o = { h: clean.slice(0, ci).trim(), i: items };
    }
    if (!o) o = { t: clean }; if (x) o.x = 1; pts.push(o);
  });
  return { pts, pg };
}
/* أغصان الشجيرة: عبارات قصيرة تُرسم. لا يدخلها نص قرآني ولا نص بين علامتي تنصيص؛ وما طال أُخذ رأسه وتبعته «…» ليُستكمل من الخلاصة */
const LEADW = /^و(?=(?:من|في|قد|لا|هي|هو|أن|إن|راوي|النبي|تؤدى|تُؤدى|دلّ|ذكر|يبدأ|ينتهي|حكمها|حكمه|وقتها|وقته|صفتها|كيفيتها|عددها|شروطها|فضلها|سننها|معناها|نقطة)(?:\s|:))/;
function twigs(pts, axis) {
  const tw = [], na = norm(axis), seen = new Set([na]); let more = 0;
  const wd = t => norm(t).replace(/…/g, '').split(' ').map(w => w.replace(/^(?:و|ب|ل)?(?:ال|لل)/, '')).filter(w => w.length > 1);
  const aw = new Set(wd(axis));
  const ok = t => { const k = norm(t).replace(/…/g, '').trim(); if (!k || k.length < 2 || seen.has(k)) return false; const w = wd(t); if (w.length && w.every(x => aw.has(x))) return false; seen.add(k); return true; };
  const tidy = t => t.replace(/\s*\(ص\s?[٠-٩0-9][^)]*\)/g, '').replace(/^\(?[٠-٩0-9]+\)\s*/, '').replace(/^(?:أولًا|ثانيًا|ثالثًا|رابعًا|خامسًا|سادسًا)[:،]?\s*/, '').replace(LEADW, '').replace(/[،؛:.]+$/, '').trim();
  const short = t => { if (UTH.test(t) || /طالب|طلاب|المعلم|الحصة|زميل|النشاط|شفرة|الشفرة|القيمة المستفادة/.test(t)) return null; if (t.length <= 54) return t; const m = /^(.{8,40}?)(?:؛|: | — |، )/.exec(t); return m ? m[1].trim() + '…' : null; };
  pts.forEach(p => {
    if (p.x) return;
    if (p.i) {
      const items = p.i.map(tidy).filter(Boolean);
      if (items.length > 5 && items.every(t => t.length <= 18 && !UTH.test(t))) {        // قائمة طويلة قصيرة البنود: تُضم في أسطر
        let line = ''; const lines = []; items.forEach(t => { if (line && (line + ' · ' + t).length > 44) { lines.push(line); line = t; } else line = line ? line + ' · ' + t : t; }); if (line) lines.push(line);
        lines.forEach(l => { if (tw.length < 5) tw.push(l); else more++; }); return;
      }
      items.forEach(t => { const s = short(t); if (s && tw.length < 5 && ok(s)) tw.push(s); else more++; });
    } else { const s = short(tidy(p.t)); if (s && tw.length < 5 && ok(s)) tw.push(s); else more++; }
  });
  return { tw, more };
}
const axisName = (st, pts) => {
  let n = String(st.name || '').replace(/\s*\([^)]*(?:ص\s?[٠-٩]|الكتاب|كتاب|النشاط|نشاط|الدرس)[^)]*\)/g, '').replace(/\s*(?:الكتاب\s*)?ص\s?[٠-٩]+.*$/, '').replace(/^المحور\s+\S+\s*[:：]\s*/, '').replace(/^\([٠-٩0-9]+\)\s*/, '').replace(/\s*\((?:النشاط|نشاط)[^)]*\)\s*$/, '').trim();
  if (/^الدعاء والتمهيد/.test(n) || /^التقويم النهائي/.test(n)) { const h = pts.find(p => p.h); n = h ? h.h : (/^الدعاء/.test(n) ? 'تمهيد' : 'خلاصة الختام'); }
  n = n.replace(/\s*\([^)]*(?:ص\s?[٠-٩]|الكتاب|كتاب|النشاط|نشاط|الدرس|إثراء|استرجاع)[^)]*\)/g, '').replace(/\s*ص\s?[٠-٩]+.*$/, '').replace(/[:،.\s]+$/, '').trim();
  return /^بطاقة دخول/.test(n) ? 'استرجاع ما سبق' : n || 'تمهيد';
};

/* ---------- أيقونة كل محور: من الكلمة المفتاحية ثم اسم المحور ثم المجال (أشياء لا أشخاص) ---------- */
const W0 = '(?:^| )(?:و|ف|ب|ل|ك)?(?:ال|لل)?(?:';
const IC = [
  ['جمعه|جمعات|مسجد|مساجد|جماعه|خطب', 'mosque'], ['كسوف|خسوف|شمس', 'sun'], ['عيد|فرح|احتفال|بهجه', 'celebrate'],
  ['استسقاء|غيث|مطر|دعاء|يدعو|ندعو|استغفار|توبه|استخار|تسبيح|ذكر', 'dua'], ['وتر|تراويح|قيام|ليل|رمضان|صيام|صوم|هلال', 'crescent'],
  ['تطوع|رواتب|سنن|ضحي|صلاه|صلوات|ركوع|سجود|نصلي', 'prayer-rug'], ['وضوء|طهار|تطهر|غسل|تيمم|نظاف|يغمس|نجاس|مياه|ماء', 'wudu'],
  ['زكاه|صدقه|صدقات|انفاق|احسان|كرم|عطاء|بذل|جود', 'charity'], ['حج|عمره|كعبه|مكه|طواف', 'kaaba'], ['قبله', 'qibla'], ['اذان|مؤذن', 'adhan'],
  ['تجويد|ادغام|اظهار|اخفاء|اقلاب|غنه|مدود|مد |نون ساكن|تنوين|ميم ساكن|قلقل|تفخيم|ترقيق|مخارج|مخرج|يرملون|لام |راء |همز', 'tajweed'],
  ['تلاوه|ترتيل|قراءه|استماع|نبره|قارئ|انصات', 'recitation'], ['تسميع|استظهار', 'memorize'],
  ['راوي|رواه|روايه|سند|اسناد|صحابي|ابو |ابن |بنت |ام ', 'isnad'],
  ['نزول|وحي|كتب|سوره|ايات|ايه|ايتان|قران|مصحف', 'mushaf'], ['حديث|احاديث|سنه', 'manuscript'], ['مفرد|معاني|معني|كلمات|رسم', 'magnifier'],
  ['ايمان|عقيد|توحيد|يقين|قلب|قلوب|اخلاص|محبه|تقوي|مراقبه|خشي', 'heart-faith'], ['قلم|يسطرون|كتابه|تدوين', 'inkwell-reed'],
  ['هجره|طريق|رحله|سفر|مسير|خطوات|خطي|دور', 'footsteps'], ['غار|حراء|جبل', 'mountain-cave'], ['غزوه|غزوات|بدر|خندق|فتح|رايه|نصر', 'flag'],
  ['لماذا|حكمه|سؤال|اسئله|سبب|اسباب', 'question'], ['عدل|ميزان|قضاء|انصاف|كفتان|توازن|احكم|حكم|احكام', 'scale'],
  ['شروط|اركان|واجبات|مبطلات|صفه|كيفيه|مراحل|ترتيب|بنود|خطوات', 'checklist'], ['انواع|اقسام|تصنيف|صور|اصناف|مراتب|انماط|نمط|اساليب', 'classify'],
  ['خطر|خطور|حذر|تحذير|وعيد|نهي|محرم|حرام|كبيره|كبائر|عقوب|ضرر|اضرار|ختم|تهاون|نفاق|منافق|غضب|استدراج', 'warning'],
  ['امانه|وديع|اسرار|سر |عنايه|حمايه|محفوظ|حفظ', 'lock'], ['صدق|وفاء|عهد|ميثاق|وعد|ثقه|وثيقه|معاهده', 'approved'],
  ['صبر|حلم|كظم|اناه|مهل', 'hourglass'], ['وقت|مواقيت|ساعه|زمن|يوم', 'clock'],
  ['فضل|ثواب|اجر|جزاء|جنه|ثمر|فوائد|نتائج|فلاح|نفع|نعمه|نعم ', 'treasure'], ['تواضع|خلق|اخلاق|ادب|اداب|قيمه|تهذيب|رداء', 'gem'],
  ['شوري|حوار|نصيحه|نصح|دعوه|تبليغ|معروف|قول|كلمه', 'chat'], ['تعاون|اخوه|وحده|صله|رحم|اسره|والدين|بر |واصل|قرب|مؤاخاه', 'cooperate'],
  ['نور|هدايه|هدي|بصيره|رشد|مهتد', 'lantern'], ['نخل|تمر|زرع|نبات|شجر|نمو|تزكيه|بستان', 'seedling'],
  ['علم|تعلم|معرف|فقه|دراسه', 'book-open'], ['نظام|تنظيم|خطه|تخطيط|قرار|توكل|بناء|اسس|اساس', 'idea-to-plan'], ['هدف|نيه|غايه|مقصد|مقاصد', 'target'],
  ['تدبر|تفكر|تامل|عبر|عظه|موعظه|دروس|يرشد|دلالات|ارشادات|تعاليم|اثر|اثار', 'idea'], ['مفتاح|مفاتيح|شفره', 'key'],
  ['حق|حقوق|واجب', 'award-shield'], ['تعريف|مفهوم', 'magnifier'],
].map(([a, ic]) => [new RegExp(W0 + a + ')'), ic]);
const DOM_IC = [[/عقيد/, 'heart-faith'], [/حديث/, 'manuscript'], [/فقه/, 'checklist'], [/سير/, 'footsteps'], [/تهذيب/, 'gem'], [/ثقاف/, 'lantern'], [/تجويد/, 'tajweed'], [/علوم/, 'manuscript'], [/حفظ|قران/, 'mushaf-stand']];
const SPARE = ['idea', 'key', 'magnifier', 'target', 'lantern', 'seedling', 'puzzle', 'flag', 'summit', 'bookmark', 'gem', 'book-open', 'treasure', 'checklist'];
const usedIcons = new Set();
function pickIcon(key, axis, dom, taken) {
  const tryT = t => { t = ' ' + norm(t) + ' '; for (const [re, ic] of IC) if (re.test(t) && !taken.has(ic)) return ic; return null; };
  let ic = (key && tryT(key)) || tryT(axis);
  if (!ic) { const d = norm(dom); for (const [re, n] of DOM_IC) if (re.test(d) && !taken.has(n)) { ic = n; break; } }
  if (!ic) ic = SPARE.find(n => !taken.has(n)) || 'idea';
  taken.add(ic); usedIcons.add(ic); return ic;
}

/* ---------- جزء الدرس (حصة) ---------- */
const CLASS_ONLY = /بطاق|الركن|ركني|قف على|اللافت|الطاول|الشرائط|شرائط|بالأقدام|السبورة|الشاشة|مجموعت|في الصف|زملاؤك في|سمّع \(|انتقل إلى/;
function ayat(text) {            // نص المقطع إلى آيات: [رقم، نص]
  const out = []; const re = /\s*([٠-٩]+)(?=\s|$)/g; let last = 0, m;
  while ((m = re.exec(text))) { const t = text.slice(last, m.index).trim(); if (t) out.push([m[1], t]); last = re.lastIndex; }
  const rest = text.slice(last).trim(); if (rest) out.push(['', rest]); return out;
}
function part(g, id, c, L, bankKey) {
  const sub = c[6] === 'quran' ? 'q' : 'i';
  const km = {};
  (L.screens || []).forEach(s => { const it = s.interaction || {}; if (it.type === 'key' && it.key) (km[s.stageId] = km[s.stageId] || []).push(it.key); });
  const taken = new Set(), ax = [];
  (L.stages || []).forEach(st => {
    if (!st.fact) return;
    const P = points(st.fact); const n = axisName(st, P.pts);
    ax.push({ sid: st.id, n, pg: P.pg, key: (km[st.id] || [])[0] || '', pts: P.pts });
  });
  const names = (L.keys || []).map(k => k.name), on = new Set(ax.map(a => a.key).filter(Boolean));
  names.filter(k => !on.has(k)).forEach(k => {            // مفتاح جاء في شاشة تمهيد أو ختام: يُلحق بالمحور الذي ورد فيه، وإلا بأول محور بلا مفتاح
    const stHas = Object.keys(km).some(s => km[s].indexOf(k) >= 0); if (!stHas) return;
    const nk = norm(k); let a = ax.find(a => !a.key && norm(JSON.stringify(a.pts) + a.n).indexOf(nk) >= 0) || ax.find(a => !a.key);
    if (a) { a.key = k; on.add(k); }
  });
  ax.forEach(a => { const T = twigs(a.pts, a.n); a.tw = T.tw; if (T.more) a.more = T.more; a.ic = pickIcon(a.key, a.n, c[3], taken); delete a.sid; if (!a.pg) delete a.pg; if (!a.key) delete a.key; });
  const v = (L.verses || []).map(x => { const o = { l: String(x.label || '').replace(/\s*—\s*نص مصحف المدينة، رواية حفص/, ''), t: x.text }; if (/^سورة/.test(x.label || '') || (L.quran && (L.verses || []).length === 1)) { o.m = 1; o.ay = ayat(x.text); } return o; });
  const h = (L.hadiths || []).map(x => ({ t: x.text, s: x.source }));
  const th = [];
  (L.screens || []).forEach(s => {
    const it = s.interaction || {}; if (!/^(?:challenge|question|dilemma|verse)$/.test(s.kind) || !/^(?:reveal|vote)$/.test(it.type) || !it.reveal || th.length >= 5) return;
    if (CLASS_ONLY.test(s.text + ' ' + s.title + ' ' + it.reveal)) return;
    const o = { k: s.kind === 'dilemma' ? 'd' : 'c', ti: s.title, tx: s.text, r: it.reveal }; if (it.options) o.o = it.options; th.push(o);
  });
  const P = {
    id, n: c[1], wk: c[4], pg: L.pages || c[5] || '', big: L.bigIdea || '', val: L.value ? { n: L.value.name, b: L.value.behaviors || [] } : null,
    ax, keys: names.filter(k => on.has(k)), v, h,
    qs: (L.questions || []).map(q => ({ q: q.q, a: q.a, l: q.level || '' })), ex: (L.exit || []).map(q => ({ q: q.q, a: q.a })), th,
    hw: L.homework || '', irt: (L.irtiqa && L.irtiqa.text) || '', rd: ((L.appendix && L.appendix.reading && L.appendix.reading.student) || []),
    out: L.outcomes || [], bk: bankKey || ''
  };
  if (L.quran && L.hifzLabel) P.hz = { l: L.hifzLabel, s: L.quran.sura, ty: L.quran.type, c: L.quran.count, r: L.quran.range };
  if (sub === 'q' && L.quran && !P.hz) P.sura = { s: L.quran.sura, ty: L.quran.type, c: L.quran.count, r: L.quran.range };
  return P;
}

/* ---------- الصفوف ---------- */
const OUT = path.join(R, 'student', 'd'); fs.mkdirSync(OUT, { recursive: true });
const report = [];
[6, 7, 8, 9].forEach(g => {
  const C = G.cat(g), D = JSON.parse(fs.readFileSync(path.join(R, 'ls', 's' + g + '.json'), 'utf8')), CUP = G.FD_CUP[g] || {};
  const ids = Object.keys(C).filter(id => D[id]).sort((a, b) => C[a][4] - C[b][4] || (C[a][6] === C[b][6] ? 0 : C[a][6] === 'islamic' ? -1 : 1) || (a < b ? -1 : 1));
  const lessons = [], banks = {}, byKey = {};
  ids.forEach(id => {
    const c = C[id]; let bk = '';
    const key = G.key(id); if (key) { const [, wi, j] = key.split('.').map(Number); const e = ((G.FD_PLANS[g] || [])[wi] || [])[j]; if (e && CUP[e[2]] && CUP[e[2]].length) { bk = e[2]; banks[bk] = CUP[bk]; } }
    const P = part(g, id, c, D[id], bk);
    const gk = c[6] + '|' + c[0]; let Ls = byKey[gk];
    if (!Ls || c[2] < 2 || Ls.parts.length >= c[2]) { Ls = { id, t: c[0], s: c[6] === 'quran' ? 'q' : 'i', dom: c[3], wk: c[4], of: c[2], parts: [] }; lessons.push(Ls); byKey[gk] = Ls; }
    Ls.parts.push(P);
  });
  lessons.forEach(Ls => { Ls.parts.sort((a, b) => a.n - b.n); Ls.of = Ls.parts.length; });
  /* جولات «سباق الإجابات» (m2/ff-data.js): تُربط كل جولة بدرسها بعنوانه، وما لم يُعرف درسه يُترك ويُذكر في التقرير. */
  const ffTok = t => String(t).replace(/[\u064B-\u0652\u0670]/g, '').replace(/[أإآ]/g, 'ا').replace(/[^\u0621-\u064A\s]/g, ' ').split(/\s+/).filter(Boolean).map(w => w.replace(/^و(?=ال)/, ''));
  const ffSame = (a, b) => { const A = new Set(ffTok(a)), B = new Set(ffTok(b)); let n = 0; A.forEach(w => { if (B.has(w)) n++; }); return n / Math.max(A.size, B.size, 1); };
  const ffMiss = [], ff = (FF[g] || []).map(r => { let best = null, sc = 0; lessons.forEach(l => { const x = ffSame(l.t, r.l); if (x > sc) { sc = x; best = l; } }); if (!best || sc < 0.8) { ffMiss.push(r.l); return null; } return { l: best.id, t: best.t, q: r.q, a: r.a }; }).filter(Boolean);
  if (ffMiss.length) report.push(`الصف ${g}: جولات «سباق الإجابات» بلا درس معروف: ${[...new Set(ffMiss)].join('، ')}`);
  const data = { v: 1, g, name: G.FD_GRN[g], weeks: G.FD_WK, start: G.FD_PLAN[0][0], lessons, banks };
  if (ff.length) data.ff = ff;
  const js = JSON.stringify(data).replace(/\s*\(إثراء للمعلم\)/g, '').replace(/إثراء للمعلم/g, 'إثراء'); fs.writeFileSync(path.join(OUT, 'g' + g + '.json'), js);
  const nAx = lessons.reduce((s, l) => s + l.parts.reduce((x, p) => x + p.ax.length, 0), 0), nTw = lessons.reduce((s, l) => s + l.parts.reduce((x, p) => x + p.ax.reduce((y, a) => y + a.tw.length, 0), 0), 0);
  const noKey = lessons.reduce((s, l) => s + l.parts.reduce((x, p) => x + p.ax.filter(a => !a.key).length, 0), 0), noTw = lessons.reduce((s, l) => s + l.parts.reduce((x, p) => x + p.ax.filter(a => !a.tw.length).length, 0), 0);
  report.push(`الصف ${g}: ${lessons.length} درسًا (${ids.length} حصة)، ${nAx} محورًا (${noKey} بلا مفتاح، ${noTw} بلا أغصان)، ${nTw} غصنًا، ${Object.keys(banks).length} بنك أسئلة، ${(js.length / 1024).toFixed(0)} ك.ب`);
});

/* ---------- الأيقونات المرسومة المستعملة (من مجموعة الهوية؛ Streamline Freehand، CC BY 4.0) ---------- */
/* أيقونات الواجهة: كل اسم أيقونة يرد بين علامتي اقتباس في ملفات الركن */
const stSrc = fs.readdirSync(path.join(R, 'student')).filter(f => /^st[\w-]*\.js$/.test(f)).map(f => fs.readFileSync(path.join(R, 'student', f), 'utf8')).join('\n');
const UI_ICONS = fs.readdirSync(path.join(R, 'm2', 'mk', 'icons')).map(f => f.replace(/\.svg$/, '')).filter(n => stSrc.indexOf("'" + n + "'") >= 0);
UI_ICONS.forEach(n => usedIcons.add(n));
const icons = {};
[...usedIcons].sort().forEach(n => {
  const f = path.join(R, 'm2', 'mk', 'icons', n + '.svg'); if (!fs.existsSync(f)) { console.warn('أيقونة غير موجودة:', n); return; }
  const s = fs.readFileSync(f, 'utf8'); const vb = /viewBox="0 0 (\d+) \d+"/.exec(s)[1]; const body = /<svg[^>]*>([\s\S]*)<\/svg>/.exec(s)[1].replace(/\s*\n\s*/g, '').trim();
  icons[n] = [+vb, body];
});
const ij = JSON.stringify(icons); fs.writeFileSync(path.join(OUT, 'icons.json'), ij);
report.push(`الأيقونات: ${Object.keys(icons).length} (${(ij.length / 1024).toFixed(0)} ك.ب)`);

/* أغلفة الألعاب: كانت تُكتب هنا من m2/gs.js إلى student/img/g-*.svg (v161)؛ ومنذ v163 تُرسم في student/st-covers.js فلا ملفات لها. */

/* ---------- بصمات الإصدار (v162): m2/stamp.py يكتبها في student/index.html بعد أن تتجدد البيانات ---------- */
report.push(require('child_process').execFileSync('python3', [path.join(R, 'm2', 'stamp.py')], { encoding: 'utf8' }).trim());
console.log(report.join('\n'));
