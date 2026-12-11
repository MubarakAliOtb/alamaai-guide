#!/usr/bin/env python3
"""يبني حزم بيانات لعبة «نداء المنارات» (manarat/data/) من مصادر الدليل نفسها، فلا يُكتب سؤال باليد:

  - خطة كل صف بأسابيعها (FD_PLAN و FD_PLANS في index.html): الدروس وترتيبها ومجالاتها.
  - بنك الأسئلة المغلقة (FD_CUP): أسئلة كل درس بتعليلها.
  - جلسات الدروس (ls/sN.json): الفكرة الكبرى، والقيمة، وأسئلة التفكير العليا بإجاباتها النموذجية، والواجب غير التقليدي.
  - بطاقات المواقف (TK_CS) والخط الزمني (TK_TL): موقف من الحياة وترتيب أحداث لكل درس له ذلك.

الاستعمال:  python3 m2/manarat_data.py            (الموسم الأول = الفصل الدراسي الأول)
عند إضافة الفصل الثاني إلى الدليل: تُضاف خطته وبنكه وجلساته، ثم يُفعَّل مدخل الموسم 2 في SEASONS أدناه ويُشغَّل السكربت،
فيظهر الموسم الثاني في اللعبة تلقائيًّا من manifest.json (لصفوف الحزم المولَّدة وحدها).
النص الشرعي لا يُمسّ: الآيات والأحاديث تُنقل كما هي في مصادر الدليل حرفًا حرفًا.
"""
import ast, json, re, sys, os, hashlib

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'manarat', 'data')

# الموسم ← (اسم الفصل، العام الدراسي، أسماء ثوابت الخطة والبنك في index.html، ملفات الجلسات)
SEASONS = {
    1: dict(term='الفصل الدراسي الأول', year='2026/2027', name='فجر المنارات',
            plan8='FD_PLAN', plans='FD_PLANS', bank='FD_CUP', ls='ls/s{g}.json',
            sid8='{subj}-w{w:02d}', sidx='g{g}-{subj}-w{w:02d}', cases='TK_CS', tl='TK_TL'),
    # الموسم الثاني: يُفعَّل هذا المدخل بعد إضافة خطة الفصل الثاني وبنكه وجلساته إلى الدليل، وتُكتب فيه أسماء ثوابتها الفعلية.
    # 2: dict(term='الفصل الدراسي الثاني', year='2026/2027', name='ما وراء الأفق', plan8='FD_PLAN2', plans='FD_PLANS2',
    #         bank='FD_CUP2', ls='ls/t2-s{g}.json', sid8='t2-{subj}-w{w:02d}', sidx='t2-g{g}-{subj}-w{w:02d}',
    #         cases='TK_CS2', tl='TK_TL2'),
}
GRADES = (6, 7, 8, 9)
GRADE_NAME = {6: 'السادس', 7: 'السابع', 8: 'الثامن', 9: 'التاسع'}

# المجال في الخطة ← المنارة في اللعبة
BEACON = {
    'العقيدة': 'aqida', 'الحديث': 'hadith', 'الفقه': 'fiqh', 'السيرة': 'sira',
    'التهذيب': 'akhlaq', 'الثقافة الإسلامية': 'akhlaq',
    'التلاوة': 'tartil', 'التجويد': 'tartil', 'علوم القرآن': 'tartil',
    'الحفظ والتدبر': 'tadabbur',
}
HOTS_LEVELS = ('تحليل', 'تقويم', 'إبداع', 'استنتاج', 'إثراء')


def literal(src, name):
    """نص القيمة الحرفية لثابت JS (مصفوفة أو كائن) بمطابقة الأقواس."""
    k = 'const ' + name + '='
    i = src.find(k)
    if i < 0:
        raise KeyError(name)
    j = i + len(k)
    depth, ins, esc = 0, None, False
    for p in range(j, len(src)):
        c = src[p]
        if ins:
            if esc:
                esc = False
            elif c == '\\':
                esc = True
            elif c == ins:
                ins = None
            continue
        if c in '"\'`':
            ins = c
            continue
        if c in '[{':
            depth += 1
        elif c in ']}':
            depth -= 1
            if depth == 0:
                return src[j:p + 1]
    raise ValueError('unbalanced ' + name)


def sub_array(text, key):
    """داخل كائن حرفي: المصفوفة التي تلي «key:»."""
    m = re.search(r'(?<![\w"])' + re.escape(str(key)) + r':\[', text)
    if not m:
        raise KeyError(key)
    j = m.end() - 1
    depth, ins, esc = 0, None, False
    for p in range(j, len(text)):
        c = text[p]
        if ins:
            if esc:
                esc = False
            elif c == '\\':
                esc = True
            elif c == ins:
                ins = None
            continue
        if c in '"\'':
            ins = c
            continue
        if c == '[':
            depth += 1
        elif c == ']':
            depth -= 1
            if depth == 0:
                return text[j:p + 1]
    raise ValueError(key)


_TASHKEEL = re.compile('[ً-ٰٟـۖ-ۭ]')


def norm(t):
    """للمطابقة بين عنوان الخطة وعنوان الجلسة فقط (لا يُعرض)."""
    t = _TASHKEEL.sub('', str(t))
    t = re.sub('[أإآٱ]', 'ا', t).replace('ى', 'ي').replace('ة', 'ه')
    t = re.sub(r'[^\w\s]', ' ', t)
    return re.sub(r'\s+', ' ', t).strip()


def sessions_of(S, g, wi, week, subj, title):
    """معرّفات جلسات الدرس في أسبوعه. في الأسبوع حصتان للتربية الإسلامية (‎-1 و‎-2) وحصة للقرآن:
    إن كان في الأسبوع درس إسلامي واحد فله الحصتان، وإن كان درسان فلكلٍّ حصة بترتيبهما في الخطة."""
    pat = S['sid8'] if g == 8 else S['sidx']
    if subj == 'قرآن':
        return [pat.format(g=g, subj='qur', w=wi + 1)]
    isl = [L[2] for L in week if L[0] == 'إسلامية']
    base = pat.format(g=g, subj='isl', w=wi + 1)
    if len(isl) == 1:
        return [base + '-1', base + '-2']
    return [base + '-%d' % (isl.index(title) + 1)]


def build(season):
    S = SEASONS[season]
    src = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    plan8 = [w[1] for w in ast.literal_eval(literal(src, S['plan8']))]
    plans_txt = literal(src, S['plans'])
    plans = {8: plan8}
    for g in (6, 7, 9):
        plans[g] = json.loads(sub_array(plans_txt, g))
    bank = json.loads(literal(src, S['bank']))
    cases = json.loads(literal(src, S['cases']))
    tls = json.loads(literal(src, S['tl']))
    made = []
    for g in GRADES:
        ls = json.load(open(os.path.join(ROOT, S['ls'].format(g=g)), encoding='utf-8'))
        B = bank.get(str(g), {})
        lessons, byt = [], {}
        for wi, week in enumerate(plans[g]):
            for subj, dom, title, _kw in week:
                if dom == 'مراجعة':
                    continue
                sids = [x for x in sessions_of(S, g, wi, week, subj, title) if x in ls]
                if title in byt:            # الدرس نفسه في أسبوع تالٍ: تُضاف جلساته
                    byt[title]['sids'] += [x for x in sids if x not in byt[title]['sids']]
                    continue
                main, _, sur = [x.strip() for x in title.partition('·')]
                L = dict(id='L%02d' % (len(lessons) + 1), key=title, title=main, sub=sur,
                         subject='quran' if subj == 'قرآن' else 'islamic',
                         domain=dom, beacon=BEACON[dom], week=wi + 1, q=B.get(title, []), sids=sids)
                byt[title] = L
                lessons.append(L)
        for L in lessons:
            sids = L['sids']
            # تحقق: اسم ملف التحضير يحمل عنوان الدرس
            for sid in sids:
                fn = norm(((ls[sid].get('files') or {}).get('prep') or {}).get('name', '').replace('-', ' '))
                if fn and norm(L['title']) not in fn and not any(w in fn for w in norm(L['title']).split()[:2]):
                    print('  تنبيه: الجلسة', sid, 'لا يطابق ملفها عنوان الدرس:', L['title'])
            idea, value, hots, tasks = '', '', [], []
            for sid in sids:
                s = ls[sid]
                idea = idea or s.get('bigIdea', '')
                v = s.get('value') or {}
                value = value or (v.get('name', '') if isinstance(v, dict) else str(v))
                for q in s.get('questions', []):
                    if any(lv in str(q.get('level', '')) for lv in HOTS_LEVELS) and q.get('q') and q.get('a'):
                        qt = re.sub(r'\s*\((?:سؤال التمهيد|سؤال الحصة)\)', '', q['q']).strip()
                        hots.append(dict(q=qt, a=q['a'], level=q.get('level', '')))
                if s.get('homework'):
                    tasks.append(s['homework'])
            L.update(idea=idea, value=value, hots=hots, task=tasks[-1] if tasks else '')
            L['cases'] = [dict(t=c['t'], x=c['x'], o=c['o'], a=c['a'], r=c['r'])
                          for c in cases.get(str(g), []) if c['id'] in sids]
            L['tl'] = [dict(t=t['t'], items=t['items'], note=t.get('note', ''), pg=t.get('pg', ''))
                       for t in tls if t['g'] == g and t['id'] in sids and len(t['items']) >= 3]
        pack = dict(v=1, season=season, seasonName=S['name'], grade=g, gradeName=GRADE_NAME[g],
                    term=S['term'], year=S['year'], lessons=lessons)
        name = 's%d-g%d.json' % (season, g)
        # درس في كل سطر: فرق النسخ في git يُظهر الدروس التي تغيّرت وحدها
        head = dict(pack)
        del head['lessons']
        dump = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':'))
        raw = dump(head)[:-1] + ',"lessons":[\n' + ',\n'.join(dump(L) for L in lessons) + '\n]}\n'
        open(os.path.join(OUT, name), 'w', encoding='utf-8').write(raw)
        made.append(dict(season=season, grade=g, file=name, lessons=len(lessons),
                         questions=sum(len(L['q']) for L in lessons),
                         hash=hashlib.sha1(raw.encode('utf-8')).hexdigest()[:10]))
        print('g%d: %d درسًا، %d سؤالًا، %d سؤال تفكير، %d موقفًا، %d خطًّا زمنيًّا، بلا جلسة: %s' % (
            g, len(lessons), sum(len(L['q']) for L in lessons), sum(len(L['hots']) for L in lessons),
            sum(len(L['cases']) for L in lessons), sum(len(L['tl']) for L in lessons),
            [L['title'] for L in lessons if not L['sids']] or 'لا شيء'))
    return made


def main():
    os.makedirs(OUT, exist_ok=True)
    packs = []
    for season in sorted(SEASONS):
        packs += build(season)
    manifest = dict(v=1, seasons=[dict(n=n, name=SEASONS[n]['name'], term=SEASONS[n]['term'], year=SEASONS[n]['year'])
                                  for n in sorted(SEASONS)], packs=packs)
    json.dump(manifest, open(os.path.join(OUT, 'manifest.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    # بطاقات «قبس» (m2/qb-data.js) بنصها: تُعرض في مخطوطات الجزيرة
    qb = open(os.path.join(ROOT, 'm2', 'qb-data.js'), encoding='utf-8').read()
    cards = json.loads(literal(qb, 'QB_DATA'))
    qabas = [dict(k=c['k'], n=c['n'], sub=c.get('sub', ''), cards=c['cards']) for c in cards]
    open(os.path.join(OUT, 'qabas.json'), 'w', encoding='utf-8').write(
        '[\n' + ',\n'.join(json.dumps(c, ensure_ascii=False, separators=(',', ':')) for c in qabas) + '\n]\n')
    print('qabas.json:', sum(len(c['cards']) for c in qabas), 'بطاقة')
    print('manifest.json:', len(packs), 'حزمة')


if __name__ == '__main__':
    main()
