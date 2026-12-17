# ينتج نسخة «نموذج 2» من كل ملف تحضير مصوّر: ls/fN/m2/<id>.pdf، بتبديل ألوان النموذج 1 بألوان النموذج 2 (البنية نفسها).
import pikepdf, glob, os
def h(c): return tuple(int(c[i:i+2], 16) / 255 for i in (1, 3, 5))
# النموذج 2 البسيط: النيلي للنص، والبنفسجي للعناوين والروابط، والنعناعي (بدرجته الداكنة للنص) للتمييز، وصبغات فاتحة للخلفيات والخطوط
FILL = {'#0D1B3D': '#15161C', '#4A5878': '#565A6B', '#1D4ED8': '#1E33D8', '#2563EB': '#1E33D8', '#0B7C70': '#1E33D8', '#B54E00': '#1729B0',
        '#EEF4FF': '#EEEAE0', '#DCE7FF': '#E4E4ED', '#D5E0F2': '#D9D5CC', '#B9CDFB': '#CCCFEF', '#14B8A6': '#FFB627', '#FF7A1A': '#FFB627'}
STROKE = dict(FILL)
def key(ops): return '#%02X%02X%02X' % tuple(round(float(x) * 255) for x in ops)
n = 0
for f in sorted(glob.glob('ls/f[6-9]/*.pdf')):
    out = os.path.join(os.path.dirname(f), 'm2', os.path.basename(f)); os.makedirs(os.path.dirname(out), exist_ok=True)
    pdf = pikepdf.open(f)
    for page in pdf.pages:
        new = []
        for operands, op in pikepdf.parse_content_stream(page):
            o = str(op)
            if o in ('rg', 'RG') and len(operands) == 3:
                tbl = FILL if o == 'rg' else STROKE
                k = key(operands)
                if k in tbl: operands = [pikepdf.Object.parse(b'%.4f' % v) for v in h(tbl[k])]
            new.append((operands, op))
        page.Contents = pdf.make_stream(pikepdf.unparse_content_stream(new))
    pdf.save(out, compress_streams=True, object_stream_mode=pikepdf.ObjectStreamMode.generate); n += 1
print('recolored', n)
