# يدمج طبقة التصميم في صفحات الموقع بين علامتين، ويثبّت data-model="2" في وسم <html> فلا يظهر التصميم الأساسي القديم لحظة التحميل.
# التصميم واحد منذ إلغاء النموذج السابق: لا مبدّل في الشريط العلوي ولا في قائمة «المزيد». يُعاد تشغيله بعد كل تعديل.
import re, pathlib, subprocess, sys
M = pathlib.Path(__file__).resolve().parent; R = M.parent
sys.path.insert(0, str(M))
PAGES = [('index.html', ''), ('vsc/index.html', '../'), ('lxd/index.html', '../')]
subprocess.run([sys.executable, str(M / 'nb.py')], check=True)
core_css = (M / 'm2.css').read_text(encoding='utf-8'); js = (M / 'm2.js').read_text(encoding='utf-8')
import json as _json
nb_in = (M / 'nb-inapp.css').read_text(encoding='utf-8'); nb_ex = (M / 'nb-export.css').read_text(encoding='utf-8')
# «بطاقات الدليل» (v130): أنماطها kb.css، ومحتواها ومحركها kb-data.js و kb.js يُحقنان داخل السكربت الرئيسي في index.html وحدها
kb_css = (M / 'kb.css').read_text(encoding='utf-8'); kb_js = (M / 'kb-data.js').read_text(encoding='utf-8') + '\n' + (M / 'kb.js').read_text(encoding='utf-8')
# «القراءة المركّزة» (v131): فهرس الجزء وقسم واحد كل مرة. pg.js يُحقن بعد kb.js في الموضع نفسه، وpg.css بعد kb.css
kb_css += (M / 'pg.css').read_text(encoding='utf-8'); kb_js += '\n' + (M / 'pg.js').read_text(encoding='utf-8')
# «ألعاب الآركيد» (v133): أربع ألعاب سريعة من المنهج، تُحقن بين /*arc:start*/…/*arc:end*/ بعد ألعاب «اكتشف الخطأ» في index.html
arc_css = (M / 'arc.css').read_text(encoding='utf-8'); arc_js = (M / 'arc.js').read_text(encoding='utf-8')
# «سجلّا الإنجاز» (v134): سجل إنجاز المعلم وسجل إنجاز المتعلمين، يُحقنان بين /*sj:start*/…/*sj:end*/ بعد أدوات «بعد الحصة» في index.html
sj_css = (M / 'sj.css').read_text(encoding='utf-8'); sj_js = (M / 'sj.js').read_text(encoding='utf-8')
# «من كتب الحسينان» (v136): «بطاقة الراوي» و«القيمة ومظهرها السلوكي»، تُحقنان بين /*hs:start*/…/*hs:end*/ بعد سجلَّي الإنجاز في index.html
hs_css = (M / 'hs.css').read_text(encoding='utf-8'); hs_js = (M / 'hs.js').read_text(encoding='utf-8')
# «الشهادات الجديدة» (v139، المرحلة الأولى من الواجهة الجديدة): أربعة قوالب بثمانية ألوان بلا صورة الطالب، تُحقن بين /*ct:start*/…/*ct:end*/ بعد hs فتحل دوالها محل شهادة الحقيبة القديمة
ct_css = (M / 'ct.css').read_text(encoding='utf-8'); ct_js = (M / 'ct.js').read_text(encoding='utf-8')
# «رأس الرئيسية الجديد» (v139): صورة متحركة بلا أشخاص مكان صورة الرأس، تُحقن بعد ct فتلفّ alTodayHTML
ct_css += (M / 'hm.css').read_text(encoding='utf-8'); ct_js += '\n' + (M / 'hm.js').read_text(encoding='utf-8')
# «أدواتي الجديدة» (v139): مساحات وتبويبات وبحث ومثبتة وصفوف، تلفّ tkToolsHTML
ct_css += (M / 'tl.css').read_text(encoding='utf-8'); ct_js += '\n' + (M / 'tl.js').read_text(encoding='utf-8')
# «وضع الحصة» وملصقات التشجيع (v139): شاشة الصف للتشجيع بلمستين، وألبوم الملصقات في ملف الطالب
ct_css += (M / 'vc.css').read_text(encoding='utf-8'); ct_js += '\n' + (M / 'vc.js').read_text(encoding='utf-8')
# «دفتري» (v139): أداة تخطيط بالأسبوع والشهر والفصل والأهداف واليوم (#tk/planner)، وأيقونة الملاحظات في الشريط
ct_css += (M / 'pl.css').read_text(encoding='utf-8'); ct_js += '\n' + (M / 'pl.js').read_text(encoding='utf-8')
# «ملفي» (v140): الاسم والمدرسة وموجز العمل و«ما أحتاجه» و«إعداداتي» في رأس #me
ct_css += (M / 'me.css').read_text(encoding='utf-8'); ct_js += '\n' + (M / 'me.js').read_text(encoding='utf-8')
# «قَبَس» (v141): بطاقات الحوار والتدبّر للشاشة، مع تحرير البطاقات والفئات الخاصة (#tk/qabas)
ct_css += (M / 'qb.css').read_text(encoding='utf-8'); ct_js += '\n' + (M / 'qb-data.js').read_text(encoding='utf-8') + '\n' + (M / 'qb.js').read_text(encoding='utf-8')
# النماذج الصفية بحسب الصف والمجال (v142): دروس الأسبوع لكل صف، وتقديم المنظّمات المناسبة للمجال
ct_css += (M / 'fm.css').read_text(encoding='utf-8'); ct_js += '\n' + (M / 'fm.js').read_text(encoding='utf-8')
# «ديوانية الأسئلة» (v143): قسم «التفكير العليا وحل المشكلات» بخمس فئات
ct_js += '\n' + (M / 'dw2.js').read_text(encoding='utf-8')
# «سباق الإجابات» (v144): لعبة على نظام Family Feud بجولات الصف من الكتاب (الثامن أولًا، ثم الصفوف الأربعة في v164، ورُوجعت كلها على كتب الطالب في v165)، وجولات المعلم (#tk/feud)
ct_css += (M / 'ff.css').read_text(encoding='utf-8'); ct_js += '\n' + (M / 'ff-data.js').read_text(encoding='utf-8') + '\n' + (M / 'ff.js').read_text(encoding='utf-8')
# «مخطط حصتي» بكتابة أقل (v145): اقتراحات من بنك أسئلة الدرس، ووضع مختصر
ct_css += (M / 'pl2.css').read_text(encoding='utf-8'); ct_js += '\n' + (M / 'pl2.js').read_text(encoding='utf-8')
# حقيبة الصف بأربعة تبويبات (v146): صفّي، الحصص، التحفيز، الميثاق؛ والتصدير زر في الرأس
ct_css += (M / 'bt.css').read_text(encoding='utf-8'); ct_js += '\n' + (M / 'bt.js').read_text(encoding='utf-8')
# بطاقات الدليل (v147): إخراج إنفوجرافي لكل نوع، مستلهم من لوحتي School وFigma
ct_css += (M / 'cd.css').read_text(encoding='utf-8'); ct_js += '\n' + (M / 'cd.js').read_text(encoding='utf-8')
# «صانع الأوامر» (v150): أمر لأداة الذكاء الاصطناعي بالإطار الخماسي في الجزء العاشر، وفاحص للأوامر، وتعليمات دائمة وصيغ للطلاب (#tk/prompt)
ct_css += (M / 'pm.css').read_text(encoding='utf-8'); ct_js += '\n' + (M / 'pm.js').read_text(encoding='utf-8')
# هوية «سبورة ودفتر وقلم» (v152): أقنعة آثار القلم، والطبقة العامة (أزرار حبّات، خطوط شعرية، خط اليد، الصورة المطبوعة)، وأيقونات القلم (m2/mk/sprite.svg)، والرئيسية الجديدة
import mk_icons as _mki; _mki.build()
ct_css += (M / 'mk-ink.css').read_text(encoding='utf-8') + (M / 'mk.css').read_text(encoding='utf-8') + (M / 'mkh.css').read_text(encoding='utf-8') + (M / 'gs.css').read_text(encoding='utf-8')
# صفحة «الدليل» بالهوية (v158): رأس ورقي وصورة مطبوعة، ومختارات على السبورة، وموضوعات صفوفًا بأيقونات القلم (قوالبها في kb.js)
ct_css += (M / 'gd.css').read_text(encoding='utf-8')
# «دروسي» وصفحة الدرس بالهوية (v158): ln.js يحلّ محل n5LessonsHTML و n5Week و n5Row
ct_css += (M / 'ln.css').read_text(encoding='utf-8'); ct_js += '\n' + (M / 'ln.js').read_text(encoding='utf-8')
# «حلول المواقف» بالهوية (v158): dx.js يحلّ محل fdDoHTML
ct_css += (M / 'dx.css').read_text(encoding='utf-8'); ct_js += '\n' + (M / 'dx.js').read_text(encoding='utf-8')
# طبقة الصفحات بالهوية (v158): رؤوس الصفحات والأدوات، وأيقونات القلم مكان الرموز في صناديقها، والصورة المطبوعة مكان شريط الصورة
ct_css += (M / 'pk.css').read_text(encoding='utf-8'); ct_js += '\n' + (M / 'pk.js').read_text(encoding='utf-8')
ct_js = (M / 'mk.js').read_text(encoding='utf-8') + '\n' + (M / 'gs.js').read_text(encoding='utf-8') + '\n' + ct_js + '\n' + (M / 'mkh.js').read_text(encoding='utf-8')
# «سبورة العرض» (v154): إخراج شاشات الحصة — طبقة CSS فوق عرض الدرس، وكسوة lsScrHTML برمز الطباشير
ct_css += (M / 'lxb.css').read_text(encoding='utf-8'); ct_js += '\n' + (M / 'lxb.js').read_text(encoding='utf-8')
# «الرصد» (v155): كشف الدرجات بشواهده وفحص «قبل الاعتماد»، والرصد على قسمين، وسجل التسميع للقرآن والحديث، ونتيجة العام (#bag/rasd)
ct_css += (M / 'rs.css').read_text(encoding='utf-8'); ct_js += '\n' + (M / 'rs.js').read_text(encoding='utf-8')
# «الحلول البصرية» للمادتين وشاشة الحصة (v132): vx-data.js أمثلة المادتين، وvx.js المحرك التفاعلي، يُحقنان داخل السكربت الرئيسي في vsc/index.html، وvx.css مع أنماطها
vx_css = (M / 'vx.css').read_text(encoding='utf-8'); vx_data = (M / 'vx-data.js').read_text(encoding='utf-8'); vx_js = '\n'.join((M / f).read_text(encoding='utf-8') for f in ('vx-tpl.js', 'vx-play.js', 'vx.js'))
# «نظام الصور الموحّد» (v132): رأس مصوَّر بعرض الصفحة وفواصل، للحلول البصرية وهندسة تجربة التعلّم كما في رئيسية الدليل
band_css = (M / 'band.css').read_text(encoding='utf-8'); band_js = (M / 'band.js').read_text(encoding='utf-8')
# «هندسة تجربة التعلّم» (v132): المختبر كله في lx.js وأنماطه في lx.css، يُحقن في lxd/index.html
lx_css = (M / 'lx.css').read_text(encoding='utf-8') if (M / 'lx.css').exists() else ''; lx_js = (M / 'lx.js').read_text(encoding='utf-8') if (M / 'lx.js').exists() else ''
# الهوية في الصفحتين التابعتين (v158): الطبقة العامة نفسها (mk-ink.css و mk.css و mk.js) ثم طبقة تخصّهما (sk.css و sk.js):
# رؤوس ورقية وصور مطبوعة وأيقونات القلم وخط اليد لوسوم البطاقات، بدل أن تبقيا بالألوان وحدها. تُغلَّف الشيفرة في دالة
# حتى لا تصطدم أسماؤها بأسماء السكربت الرئيسي في كل صفحة.
sk_css = (M / 'mk-ink.css').read_text(encoding='utf-8') + (M / 'mk.css').read_text(encoding='utf-8') + ((M / 'sk.css').read_text(encoding='utf-8') if (M / 'sk.css').exists() else '')
sk_js = '\n;(function(){\n/*SKBASE*/\nconst esc=s=>String(s==null?\'\':s).replace(/[&<>"]/g,c=>({\'&\':\'&amp;\',\'<\':\'&lt;\',\'>\':\'&gt;\',\'"\':\'&quot;\'}[c]));\n' + (M / 'mk.js').read_text(encoding='utf-8') + '\n' + ((M / 'sk.js').read_text(encoding='utf-8') if (M / 'sk.js').exists() else '') + '\n})();\n'
for page, up in PAGES:
    p = R / page
    if not p.exists(): continue
    out = f'm2/auto-{page.replace("/", "-").replace(".html", "")}.css'
    subprocess.run([sys.executable, str(M / 'auto.py'), page, out], check=True)
    css = (R / out).read_text(encoding='utf-8') + core_css + (kb_css + arc_css + sj_css + hs_css + ct_css + nb_in if page == 'index.html' else band_css + vx_css + sk_css if page == 'vsc/index.html' else band_css + lx_css + sk_css if page == 'lxd/index.html' else '')
    # الوضع الليلي: قواعد مولَّدة لكل لون مكتوب في الصفحة وفي الطبقة الفاتحة (m2/dark.py)
    light = M / ('_light-' + page.replace('/', '-').replace('.html', '') + '.css'); light.write_text(css, encoding='utf-8')
    dk = f'm2/dark-{page.replace("/", "-").replace(".html", "")}.css'
    subprocess.run([sys.executable, str(M / 'dark.py'), page, str(light.relative_to(R)), dk], check=True); light.unlink()
    css += (R / dk).read_text(encoding='utf-8')
    if up: css = css.replace('url("fonts/', f'url("{up}fonts/').replace('url("m2/', f'url("{up}m2/').replace('url("vid/', f'url("{up}vid/')
    js_p = js.replace("var M2_BASE = '';", f"var M2_BASE = '{up}';")
    if page != 'index.html': js_p += band_js + sk_js.replace('/*SKBASE*/', "var M2_BASE='" + up + "';")
    if page == 'index.html': js_p += '\nwindow.NB_PCSS_M2 = ' + _json.dumps(nb_ex, ensure_ascii=False).replace('</', '<\\/') + ';\n'
    s = p.read_text(encoding='utf-8')
    if page == 'index.html':
        assert '/*kb:start*/' in s and '/*kb:end*/' in s and '</script' not in kb_js
        s = re.sub(r'/\*kb:start\*/.*?/\*kb:end\*/', lambda m: '/*kb:start*/\n' + kb_js + '/*kb:end*/', s, count=1, flags=re.S)
        assert '/*arc:start*/' in s and '</script' not in arc_js
        s = re.sub(r'/\*arc:start\*/.*?/\*arc:end\*/', lambda m: '/*arc:start*/\n' + arc_js + '/*arc:end*/', s, count=1, flags=re.S)
        assert '/*sj:start*/' in s and '</script' not in sj_js
        s = re.sub(r'/\*sj:start\*/.*?/\*sj:end\*/', lambda m: '/*sj:start*/\n' + sj_js + '/*sj:end*/', s, count=1, flags=re.S)
        assert '/*hs:start*/' in s and '</script' not in hs_js
        s = re.sub(r'/\*hs:start\*/.*?/\*hs:end\*/', lambda m: '/*hs:start*/\n' + hs_js + '/*hs:end*/', s, count=1, flags=re.S)
        if '/*ct:start*/' not in s: s = s.replace('/*hs:end*/', '/*hs:end*/\n/*ct:start*//*ct:end*/', 1)
        assert '</script' not in ct_js
        s = re.sub(r'/\*ct:start\*/.*?/\*ct:end\*/', lambda m: '/*ct:start*/\n' + ct_js + '/*ct:end*/', s, count=1, flags=re.S)
    if page == 'vsc/index.html':
        assert '/*vxd:start*/' in s and '/*vx:start*/' in s and '</script' not in vx_data + vx_js
        s = re.sub(r'/\*vxd:start\*/.*?/\*vxd:end\*/', lambda m: '/*vxd:start*/\n' + vx_data + '/*vxd:end*/', s, count=1, flags=re.S)
        s = re.sub(r'/\*vx:start\*/.*?/\*vx:end\*/', lambda m: '/*vx:start*/\n' + vx_js + '/*vx:end*/', s, count=1, flags=re.S)
    if page == 'lxd/index.html' and lx_js and '/*lx:start*/' in s:
        assert '</script' not in lx_js
        s = re.sub(r'/\*lx:start\*/.*?/\*lx:end\*/', lambda m: '/*lx:start*/\n' + lx_js + '/*lx:end*/', s, count=1, flags=re.S)
    block = f'<!--m2:start--><style id="m2Css">\n{css}</style>\n<script id="m2Js">\n{js_p}</script><!--m2:end-->\n'
    if '<!--m2:start-->' in s: s = re.sub(r'<!--m2:start-->.*?<!--m2:end-->\n', lambda m: block, s, count=1, flags=re.S)
    else: i = s.index('</head>'); s = s[:i] + block + s[i:]
    # النموذج الوحيد: data-model="2" ثابت في وسم الصفحة، ومبدّل النموذجين يُزال إن وُجد
    s = re.sub(r'<html(?![^>]*data-model)([^>]*)>', r'<html\1 data-model="2">', s, count=1)
    s = re.sub(r'<div class="m2-switch" role="group".*?</div>\n    ', '', s, count=1, flags=re.S)
    s = re.sub(r'<div class="m2-menu-sw".*?</span></div>', '', s, count=1, flags=re.S)
    p.write_text(s, encoding='utf-8'); print('built', page, len(s.encode()))
# دليل الطالب (v162): بياناته من الصفحة المبنية للتو، ثم بصمات الإصدار لصفحاته وصفحات «نداء المنارات» (m2/stamp.py)
import shutil
if shutil.which('node'):
    subprocess.run(['node', str(M / 'st_build.js')], check=True)
else:
    print('تنبيه: لا يوجد node، فلم تُبنَ بيانات دليل الطالب؛ كُتبت بصمات الإصدار وحدها.')
    subprocess.run([sys.executable, str(M / 'stamp.py')], check=True)
# فحص الاتساق (v131): صيغة محظورة أو رابط داخلي مكسور يُفشل البناء
subprocess.run([sys.executable, str(M / 'check.py')], check=True)
