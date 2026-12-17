# الملفات الثابتة بهوية «سبورة ودفتر وقلم»: يحوّل ما وُلّد بالتصميم السابق (النيلي والبنفسجي والنعناعي) إلى اللوحة الحالية في مكانه،
# بجدول m2/mk_palette.py نفسه الذي رُحّلت به الصفحات، فلا يُمسّ النص ولا التخطيط.
#   python3 m2/mk_static.py lessons [مسار…]   التحاضير الكتابية ls/f[6-9]/m2/*.pdf: ألوان المتجهات وحدها (لا صور فيها ولا تدرجات)
#   python3 m2/mk_static.py kits [مسار…]      ملفات PDF في vsc/kits/: المتجهات، ومحطات التدرجات، والأنماط، والصور البيانية، وتباين النص الأبيض
#   python3 m2/mk_static.py decks             عروض PowerPoint الثلاثة vsc/kits/k*-deck.pptx.txt (تُقرأ عتمة كل شريحة من ملف PDF قبل تحويله)
#   python3 m2/mk_static.py stills            لقطتا المقطعين في عرض الحقيبة الأولى (الشريحتان 9 و11) من أغلفة المقاطع الحالية vid/m2/*.webp
#   python3 m2/mk_static.py check             يفحص ألا يبقى في الملفات لون من اللوحة السابقة
# الترتيب عند التشغيل الكامل: decks ثم kits ثم lessons (العروض تحتاج ملفات PDF بألوانها السابقة لتعرف الشرائح الداكنة).
# الأسطح الداكنة (خلفيات الشرائح والأشكال) تأخذ لون السبورة، والنص الداكن يأخذ الحبر.
import sys, os, io, glob, re, base64, zipfile, collections
import pikepdf
M = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(M)
sys.path.insert(0, M)
from mk_palette import MAP, BOARD

# لوحة النهار وحدها: الملفات الثابتة لم تُولَّد بألوان الليل، وألوان الليل القريبة من السواد قد تلتبس بالصور الفوتوغرافية الداكنة
NIGHT = {'#0E0D1F', '#121128', '#15142B', '#17162E', '#1E1C3A', '#26244A', '#1E1A3F', '#2A2357', '#3B3176', '#4C3F94', '#6D5BC9', '#2A2848', '#3A3762',
         '#2E2B57', '#2E2B52', '#45426E', '#5E5A8A', '#7A76A6', '#6E6A9C', '#8B87B5', '#ECEAFB', '#B4B0D6', '#9894C0', '#0F2A23', '#143B30', '#1F5E4B'}
TEXT = {k.upper(): v.upper() for k, v in MAP.items() if k.upper() not in NIGHT}
EXTRA = {'#C9C5EA': '#CCCFEF', '#DDD9F5': '#E4E4ED'}          # درجتان وسيطتان في ملف هندسة تجربة التعلم
TEXT.update(EXTRA)
FILL = dict(TEXT); FILL['#1E1B4B'] = BOARD; FILL['#14123A'] = '#1E2028'   # السطح الداكن سبورة

def key(ops): return '#%02X%02X%02X' % tuple(max(0, min(255, round(float(x) * 255))) for x in ops)
def ops3(h): return [pikepdf.Object.parse(b'%.4f' % (int(h[i:i + 2], 16) / 255)) for i in (1, 3, 5)]

def lessons(files):
    """التحاضير: rg (تعبئة ونص) و RG (حدود) بجدول واحد؛ النص النيلي حبر، وشريط العنوان النيلي حبر أيضًا (ورقة تُطبع)."""
    n = 0; tot = collections.Counter()
    for f in files:
        pdf = pikepdf.open(f, allow_overwriting_input=True); ch = 0
        for page in pdf.pages:
            new = []
            for operands, op in pikepdf.parse_content_stream(page):
                if str(op) in ('rg', 'RG') and len(operands) == 3:
                    k = key(operands)
                    if k in TEXT: operands = ops3(TEXT[k]); ch += 1; tot[k] += 1
                new.append((operands, op))
            page.Contents = pdf.make_stream(pikepdf.unparse_content_stream(new))
        if ch:
            tmp = f + '.tmp'; pdf.save(tmp, compress_streams=True, object_stream_mode=pikepdf.ObjectStreamMode.generate); pdf.close(); os.replace(tmp, f); n += 1
        else: pdf.close()
    print('lessons: changed', n, 'of', len(files), dict(tot.most_common()))

def _kit_tables():
    """يحمّل محوّل الحقائب (recolor_kits) ويبدّل جداوله بجدول اللوحة الحالية: المفاتيح ألوان التصميم السابق."""
    import numpy as np, types
    import recolor_kits as R
    R.FILL = dict(FILL); R.TEXT = dict(TEXT)
    R.KEYS = {k: R.rgb(k) for k in set(R.FILL) | set(R.TEXT)}
    R.PAL_OLD = np.array([R.rgb(k) for k in R.FILL], float); R.PAL_NEW = np.array([R.rgb(v) for v in R.FILL.values()], float)
    R.pdf_digits = types.SimpleNamespace(run=lambda p: 0)      # الأرقام حُوّلت من قبل
    # خريطة الصور البيانية: كل لون من اللوحة السابقة يُزاح إلى مقابله تمامًا، وما بين لونين (حواف ناعمة ودرجات) يُستوفى بين إزاحتَي أقرب الألوان إليه
    # (ترجيح بمقلوب المسافة)، والأبيض والأسود والرماديات ثابتة، وما بَعُد عن اللوحة كلها (ألوان أخرى في الرسم) لا يُمسّ.
    neutral = np.array([(255, 255, 255), (0, 0, 0), (32, 32, 32), (64, 64, 64), (96, 96, 96), (128, 128, 128), (160, 160, 160), (192, 192, 192), (224, 224, 224)], float)
    anc = np.vstack([R.PAL_OLD, neutral]); dlt = np.vstack([R.PAL_NEW - R.PAL_OLD, np.zeros_like(neutral)])
    def remap_pixels(a):
        sh = a.shape; x = a.reshape(-1, 3).astype(float); out = np.empty_like(x)
        for s in range(0, len(x), 150000):
            c = x[s:s + 150000]
            d2 = ((c[:, None, :] - anc[None]) ** 2).sum(2)
            w = 1.0 / (d2 + 1.0) ** 2
            near = np.sqrt(d2[:, :len(R.PAL_OLD)].min(1))
            g = np.exp(-(np.maximum(near - 24.0, 0.0) / 40.0) ** 2)[:, None]       # كاملة حتى بُعد 24 عن اللوحة ثم تخفت
            out[s:s + 150000] = c + g * (w[:, :, None] * dlt[None]).sum(1) / w.sum(1)[:, None]
        return np.clip(np.rint(out), 0, 255).reshape(sh).astype(np.uint8)
    R.remap_pixels = remap_pixels
    return R

def kits(files):
    R = _kit_tables()
    for f in files: print(f, R.run(f), flush=True)

def decks():
    R = _kit_tables()
    import recolor_pptx as P
    for k in ('k1', 'k2', 'k3'):
        print(k, P.run(os.path.join(ROOT, f'vsc/kits/{k}-deck.pptx.txt'), os.path.join(ROOT, f'vsc/kits/{k}-deck.pdf')), flush=True)

STILLS = ((9, 'load'), (11, 'dual'))      # رقم الشريحة في k1-deck، واسم المقطع
def stills():
    """لقطة المقطع القديم في الشريحتين تُستبدل بغلاف المقطع بالتصميم الحالي: في PDF صورة JPEG، وفي PowerPoint صورة PNG (تقرؤها كل نسخه) بدل WebP."""
    from PIL import Image
    pdf = pikepdf.open('vsc/kits/k1-deck.pdf', allow_overwriting_input=True)
    for no, clip in STILLS:
        im = Image.open(f'vid/m2/{clip}.webp').convert('RGB'); n = 0
        for x in pdf.pages[no - 1].Resources.get('/XObject', {}).values():
            if x.get('/Subtype') == '/Image' and (int(x.Width), int(x.Height)) == im.size:
                buf = io.BytesIO(); im.save(buf, 'JPEG', quality=92)
                x.write(buf.getvalue(), filter=pikepdf.Name('/DCTDecode')); x.ColorSpace = pikepdf.Name('/DeviceRGB'); x.BitsPerComponent = 8
                for k in ('/DecodeParms', '/Decode', '/SMask'):
                    if k in x: del x[k]
                n += 1
        if n != 1: raise RuntimeError(f'k1-deck.pdf slide {no}: expected one 800x600 image, found {n}')
    pdf.save('vsc/kits/k1-deck.pdf.tmp', compress_streams=True, object_stream_mode=pikepdf.ObjectStreamMode.generate); pdf.close(); os.replace('vsc/kits/k1-deck.pdf.tmp', 'vsc/kits/k1-deck.pdf')
    path = 'vsc/kits/k1-deck.pptx.txt'; data = base64.b64decode(re.sub(r'\s+', '', open(path).read()))
    zin = zipfile.ZipFile(io.BytesIO(data)); out = io.BytesIO(); done = 0
    with zipfile.ZipFile(out, 'w') as zo:
        for i in zin.infolist():
            d = zin.read(i.filename); name = i.filename
            for no, clip in STILLS:
                old = f'image-{no}-1.webp'; new = f'image-{no}-1.png'
                if name in (f'ppt/media/{old}', f'ppt/media/{new}'):
                    buf = io.BytesIO(); Image.open(f'vid/m2/{clip}.webp').convert('RGB').save(buf, 'PNG', optimize=True); d = buf.getvalue(); name = f'ppt/media/{new}'; done += 1
                elif name == f'ppt/slides/_rels/slide{no}.xml.rels': d = d.decode().replace(old, new).encode()
            if name == '[Content_Types].xml' and b'Extension="png"' not in d: d = d.replace(b'<Default ', b'<Default Extension="png" ContentType="image/png"/><Default ', 1)
            zi = zipfile.ZipInfo(name, date_time=i.date_time); zi.compress_type = zipfile.ZIP_STORED if name.endswith('.png') else i.compress_type; zi.external_attr = i.external_attr
            zo.writestr(zi, d)
    if done != len(STILLS): raise RuntimeError(f'k1-deck.pptx: replaced {done} stills')
    from pptx import Presentation
    if len(Presentation(io.BytesIO(out.getvalue())).slides) != len(Presentation(io.BytesIO(data)).slides): raise RuntimeError('slide count changed')
    open(path + '.tmp', 'wb').write(base64.b64encode(out.getvalue())); os.replace(path + '.tmp', path)
    print('stills: k1-deck.pdf and k1-deck.pptx.txt, slides', [n for n, _ in STILLS])

def check():
    """لا لون من اللوحة السابقة في متجهات PDF ولا في XML العروض."""
    old = set(TEXT); bad = collections.Counter()
    for f in sorted(glob.glob(os.path.join(ROOT, 'ls/f[6-9]/m2/*.pdf')) + glob.glob(os.path.join(ROOT, 'vsc/kits/*.pdf')) + glob.glob(os.path.join(ROOT, 'lxd/*.pdf'))):
        pdf = pikepdf.open(f); objs = list(pdf.pages) + [o for o in pdf.objects if isinstance(o, pikepdf.Stream) and o.get('/Subtype') == '/Form']
        for o in objs:
            try: stream = pikepdf.parse_content_stream(o)
            except Exception: continue
            for operands, op in stream:
                if str(op) in ('rg', 'RG') and len(operands) == 3 and key(operands) in old: bad[(os.path.relpath(f, ROOT), key(operands))] += 1
        pdf.close()
    for f in sorted(glob.glob(os.path.join(ROOT, 'vsc/kits/k*-deck.pptx.txt'))):
        z = zipfile.ZipFile(io.BytesIO(base64.b64decode(re.sub(r'\s+', '', open(f).read()))))
        for n in z.namelist():
            if n.endswith('.xml'):
                for h in re.findall(r'srgbClr val="([0-9A-Fa-f]{6})"', z.read(n).decode('utf-8', 'ignore')):
                    if '#' + h.upper() in old: bad[(os.path.relpath(f, ROOT), '#' + h.upper())] += 1
    if bad:
        for k, v in bad.most_common(30): print('OLD COLOUR', k, v)
        sys.exit(1)
    print('check: no colour of the previous palette left')

if __name__ == '__main__':
    mode = sys.argv[1] if len(sys.argv) > 1 else ''; rest = sys.argv[2:]
    os.chdir(ROOT)
    if mode == 'lessons': lessons(rest or sorted(glob.glob('ls/f[6-9]/m2/*.pdf')))
    elif mode == 'kits': kits(rest or sorted(glob.glob('vsc/kits/*.pdf')))
    elif mode == 'decks': decks()
    elif mode == 'stills': stills()
    elif mode == 'check': check()
    else: print('usage: mk_static.py lessons|kits|decks|stills|check'); sys.exit(2)
