# يبني m2/mk/sprite.svg من أيقونات القلم في m2/mk/icons/*.svg (كل أيقونة رمز <symbol> باسم ملفها).
# الأيقونة تعبئة لا خط، وتأخذ لونها من currentColor في الصفحة: <svg class="mk-i"><use href="m2/mk/sprite.svg#home"/></svg>
# المصدر: مجموعة Icons في نظام التصميم؛ ما رُسم لمبارك لا يحتاج نسبة، والباقي من Streamline Freehand برخصة CC BY 4.0 (تُذكر في «عن الدليل»).
import re, pathlib
M = pathlib.Path(__file__).resolve().parent
def build():
    out = []
    for p in sorted((M / 'mk' / 'icons').glob('*.svg')):
        s = p.read_text(encoding='utf-8')
        vb = re.search(r'viewBox="([^"]+)"', s).group(1)
        inner = re.search(r'<svg[^>]*>(.*)</svg>', s, re.S).group(1).strip()
        inner = re.sub(r'\sfill="#[0-9A-Fa-f]{6}"', '', inner)
        out.append(f'<symbol id="{p.stem}" viewBox="{vb}">{inner}</symbol>')
    (M / 'mk' / 'sprite.svg').write_text('<svg xmlns="http://www.w3.org/2000/svg">' + ''.join(out) + '</svg>\n', encoding='utf-8')
    return len(out)
if __name__ == '__main__': print('icons', build())
