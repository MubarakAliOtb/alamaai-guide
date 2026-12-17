# ترحيل ألوان الدليل إلى لوحة «سبورة ودفتر وقلم» (m2/mk_palette.py): يُشغَّل مرة واحدة على المصادر، ثم يُعاد البناء بـ m2/build.py.
# يبدّل كل لون مكتوب من لوحة التصميم السابق (بصيغة #RRGGBB أو %23RRGGBB أو rgb/rgba بمركّباته) بمقابله، في مرور واحد لكل ملف
# فلا يتسلسل التبديل. الملفات المولَّدة (auto-*.css و dark-*.css) لا تُمسّ لأن البناء يعيد كتابتها.
# الاستعمال: python3 m2/mk_recolor.py [--dry]
import re, sys, pathlib
M = pathlib.Path(__file__).resolve().parent; R = M.parent
sys.path.insert(0, str(M))
from mk_palette import MAP, RGB

MAPU = {k.upper(): v.upper() for k, v in MAP.items()}
_t = lambda h: (int(h[1:3], 16), int(h[3:5], 16), int(h[5:7], 16))
RGBALL = {_t(k): _t(v) for k, v in MAP.items()}; RGBALL.update(RGB)   # كل لون في MAP بصيغة rgb()/rgba() أيضًا
HEX = re.compile(r'(#|%23)([0-9A-Fa-f]{6})(?![0-9A-Fa-f])')
RGBRE = re.compile(r'(rgba?\(\s*)(\d{1,3})(\s*,\s*)(\d{1,3})(\s*,\s*)(\d{1,3})')

def recolor(txt):
    n = 0
    def hx(m):
        nonlocal n
        v = MAPU.get('#' + m.group(2).upper())
        if not v: return m.group(0)
        n += 1; return m.group(1) + v[1:]
    def rg(m):
        nonlocal n
        v = RGBALL.get((int(m.group(2)), int(m.group(4)), int(m.group(6))))
        if not v: return m.group(0)
        n += 1; return f'{m.group(1)}{v[0]}{m.group(3)}{v[1]}{m.group(5)}{v[2]}'
    return RGBRE.sub(rg, HEX.sub(hx, txt)), n

def files():
    skip = {'mk_palette.py', 'mk_recolor.py'}
    for p in sorted(M.glob('*.css')):
        if not re.match(r'(auto|dark)-', p.name): yield p
    for p in sorted(M.glob('*.js')): yield p
    for p in sorted(M.glob('*.py')):
        if p.name not in skip: yield p
    for p in sorted((M / 'clips').glob('*.js')): yield p
    for rel in ('index.html', 'vsc/index.html', 'lxd/index.html', 'fun/index.html', '404.html', 'remote/index.html', 'remote/remote.js', 'remote/boot.js', 'remote/screen.js'):
        p = R / rel
        if p.exists(): yield p

if __name__ == '__main__':
    dry = '--dry' in sys.argv; total = 0
    for p in files():
        s = p.read_text(encoding='utf-8'); t, n = recolor(s)
        if n:
            total += n; print(f'{n:6d}  {p.relative_to(R)}')
            if not dry: p.write_text(t, encoding='utf-8')
    print('total', total, '(dry run)' if dry else '')
