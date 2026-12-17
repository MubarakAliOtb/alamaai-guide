// يرسم صور الشعار وأيقونات التطبيق وصورة المشاركة (og.jpg) بهوية «سبورة ودفتر وقلم» من m2/mk-logo.svg.
// الاستعمال: node m2/mk_brand.js (والصفحة على خادم محلي في المنفذ 8765 ليُحمَّل خط الدليل: python3 -m http.server 8765 --bind 127.0.0.1)
let chromium; try { ({ chromium } = require('playwright')); } catch (e) { ({ chromium } = require('/opt/npm-tools/node_modules/playwright')); }
const fs = require('fs'), path = require('path');
const R = path.resolve(__dirname, '..') + '/';
const svg = fs.readFileSync(R + 'm2/mk-logo.svg', 'utf8');
const glyph = svg.replace(/<rect[^>]*\/>/, '');           // الكتاب والشريط بلا المربع
(async () => {
  const b = await chromium.launch();
  const shot = async (html, w, h, out, opts) => { const p = await (await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 })).newPage();
    await p.goto('http://127.0.0.1:8765/404.html'); await p.setContent(`<!doctype html><html dir="rtl" lang="ar"><head><base href="http://127.0.0.1:8765/"><style>@font-face{font-family:"Alm";src:url("fonts/AlmSansArabic-Regular.woff2") format("woff2");font-weight:400}@font-face{font-family:"Alm";src:url("fonts/AlmSansArabic-Bold.woff2") format("woff2");font-weight:700}@font-face{font-family:"Hand";src:url("fonts/PlaypenSansArabic-Regular.woff2") format("woff2")}html,body{margin:0;background:transparent}body{width:${w}px;height:${h}px;overflow:hidden;font-family:"Alm",sans-serif}svg{display:block}</style></head><body>${html}</body></html>`, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(200);
    await p.screenshot(Object.assign({ path: out, omitBackground: true }, opts || {})); await p.close(); };
  const sq = n => svg.replace('<svg ', `<svg width="${n}" height="${n}" `);
  for (const [f, n] of [['m2/mk-logo.png', 512], ['m2/mk-fav-32.png', 32], ['m2/mk-fav-192.png', 192], ['m2/mk-app-192.png', 192], ['m2/mk-app-512.png', 512], ['emblem.png', 192]]) await shot(sq(n), n, n, R + f);
  // أيقونة iPhone والأيقونة القابلة للقص: مربع كامل بلون القلم، والرسم في المنطقة الآمنة
  const full = (n, k) => `<div style="width:${n}px;height:${n}px;background:#1E33D8;display:grid;place-items:center">${glyph.replace('<svg ', `<svg width="${Math.round(n * k)}" height="${Math.round(n * k)}" `)}</div>`;
  await shot(full(180, 1), 180, 180, R + 'm2/mk-touch-180.png', { omitBackground: false });
  await shot(full(512, .8), 512, 512, R + 'm2/mk-app-maskable-512.png', { omitBackground: false });
  // صورة المشاركة: غلاف على السبورة
  const ring = `<svg viewBox="0 0 440 180" preserveAspectRatio="none" style="position:absolute;inset:-6% -9% -12%;width:118%;height:118%;overflow:visible"><path d="M158 38C88 48 34 66 30 98C26 150 134 172 248 168C364 164 432 130 426 84C420 34 320 10 206 14C106 18 18 52 10 108" fill="none" stroke="#9DB0FF" stroke-width="5" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>`;
  const og = `<div style="position:relative;width:1200px;height:630px;background:#24262F;color:#F3EFE6">
    <div style="position:absolute;inset:0 0 auto;height:74px;display:grid;grid-template-columns:auto 1fr auto;border-bottom:2px solid rgba(243,239,230,.2);color:#B9BCC9;font-size:22px">
      <span style="display:flex;align-items:center;padding:0 40px 0 72px">أداة تطبيقية للتخطيط والتدريس</span><span style="border-inline-start:2px solid rgba(243,239,230,.2)"></span><span style="display:flex;align-items:center;padding:0 72px 0 40px;border-inline-start:2px solid rgba(243,239,230,.2);direction:ltr">mubarakaliotb.github.io/alamaai-guide</span></div>
    <div style="position:absolute;inset:150px 72px auto;display:flex;align-items:center;gap:26px">${svg.replace('<svg ', '<svg width="104" height="104" ')}<span style="font-family:Hand;font-size:34px;color:#C3CEFF;transform:rotate(-3deg)">للتربية الإسلامية والقرآن الكريم</span></div>
    <h1 style="position:absolute;inset:270px 72px auto;margin:0;font-weight:400;font-size:112px;line-height:1.3">دليل المعلم <span style="position:relative;display:inline-block;margin-inline:.14em">الألمعي${ring}</span></h1>
    <p style="position:absolute;inset:446px 72px auto;margin:0;font-size:32px;color:#B9BCC9">حصص وعروض واختبارات وألعاب صفية لمعلمي الموهوبين</p>
    <p style="position:absolute;inset:auto 72px 44px auto;margin:0;font-size:26px;font-weight:700">أ. مبارك علي العتيبي</p></div>`;
  await shot(og, 1200, 630, R + 'og.jpg', { omitBackground: false, type: 'jpeg', quality: 88 });
  await b.close(); console.log('brand done');
})();
