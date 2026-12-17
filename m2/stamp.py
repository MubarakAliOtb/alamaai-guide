# بصمات الإصدار (v162): كل سكربت أو ملف أسلوب محلي في صفحات الدليل المستقلة (دليل الطالب، نداء المنارات) يُطلب ببصمة محتواه (?v=)،
# فإذا وصلت الصفحة الجديدة وصلت ملفاتها معها، ولا يجمع المتصفح صفحة جديدة بملفات قديمة من ذاكرته (كان ذلك يحدث عشر دقائق بعد النشر).
# ودليل الطالب يأخذ معها بصمات بياناته في وسم st-data يقرؤه st.js. يشغّله m2/st_build.js في آخره، و m2/build.py بعد البناء.
import hashlib, pathlib, re

R = pathlib.Path(__file__).resolve().parent.parent
PAGES = ['student/index.html', 'manarat/index.html']
REF = re.compile(r'((?<![\w-])(?:src|href)=")((?:\.\./)?[\w/.-]+\.(?:js|css))(?:\?v=[0-9a-f]+)?(")')
META = re.compile(r'<meta name="st-data" content="[^"]*">')


def h(p):
    return hashlib.sha1(p.read_bytes()).hexdigest()[:10]


def stamp(page):
    p = R / page
    s = p.read_text(encoding='utf-8')
    n = 0

    def sub(m):
        nonlocal n
        f = (p.parent / m.group(2)).resolve()
        if not f.is_file() or R not in f.parents:
            return m.group(0)
        n += 1
        return m.group(1) + m.group(2) + '?v=' + h(f) + m.group(3)

    s = REF.sub(sub, s)
    if page.startswith('student/'):
        d = R / 'student' / 'd'
        tag = '<meta name="st-data" content="' + ';'.join(k + '=' + h(d / (k + '.json')) for k in ['g6', 'g7', 'g8', 'g9', 'icons']) + '">'
        s = META.sub(tag, s) if META.search(s) else s.replace('<link rel="stylesheet"', tag + '\n<link rel="stylesheet"', 1)
    p.write_text(s, encoding='utf-8')
    return n


if __name__ == '__main__':
    print('بصمات الإصدار: ' + '، '.join(f'{pg} ({stamp(pg)})' for pg in PAGES))
