"""يصوّر مقاطع نموذج 2 من مشاهد stage.html.
الاستعمال: python3 render.py stills name[,name] t1,t2 ... ← صور للمراجعة في /tmp/clipf
           python3 render.py video name[,name|all]         ← vid/m2/<name>.mp4
           python3 render.py posters name[,name|all]       ← أغلفة المقاطع vid/m2/<name>.webp للنهار و<name>-d.webp لليل
                                                             (إطار الثانية 6.6 بمقاس 800×600؛ وغلاف الليل بمرشّح العرض الليلي نفسه)
"""
import asyncio, os, subprocess, sys
from playwright.async_api import async_playwright
ALL = 'brain load dual gestalt bell ask mayer dt ubd gagne bloom udl kirk chain daftar dialog proj distance ucurve'.split()
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
URL = 'http://localhost:8765/m2/clips/stage.html?s='

async def open_scene(br, name):
    pg = await br.new_page(viewport={'width': 1200, 'height': 900}, device_scale_factor=1)
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    await pg.goto(URL + name)
    await pg.wait_for_function('window.READY===true||!!window.ERR', timeout=30000)
    if errs: print(name, 'ERRORS:', errs)
    return pg

async def stills(br, name, times):
    pg = await open_scene(br, name)
    os.makedirs('/tmp/clipf', exist_ok=True)
    for t in times:
        await pg.evaluate(f'render({t})')
        await pg.screenshot(path=f'/tmp/clipf/{name}_{t}.png')
    await pg.close()

async def video(br, name):
    pg = await open_scene(br, name)
    out = os.path.join(ROOT, 'vid', 'm2', name + '.mp4'); tmp = out[:-4] + '.part.mp4'
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-',
                          '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '23', '-tune', 'animation', '-pix_fmt', 'yuv420p',
                          '-movflags', '+faststart', '-an', tmp], stdin=subprocess.PIPE)
    for i in range(240):
        await pg.evaluate(f'render({i / 30})')
        p.stdin.write(await pg.screenshot(type='jpeg', quality=92))
    p.stdin.close(); rc = p.wait(); await pg.close()
    if rc == 0: os.replace(tmp, out); print('ok', name, os.path.getsize(out))
    else: print('FAILED', name, rc)

async def posters(br, name):
    from PIL import Image
    import io
    pg = await open_scene(br, name)
    await pg.evaluate('render(6.6)')
    day = await pg.screenshot(type='png')
    await pg.evaluate("document.documentElement.style.filter='invert(.92) hue-rotate(180deg)'")   # كما في m2.css للمقاطع ليلًا
    night = await pg.screenshot(type='png'); await pg.close()
    for data, suf in ((day, ''), (night, '-d')):
        im = Image.open(io.BytesIO(data)).convert('RGB').resize((800, 600), Image.LANCZOS)
        im.save(os.path.join(ROOT, 'vid', 'm2', name + suf + '.webp'), 'WEBP', quality=86, method=6)
    print('posters', name)

async def main():
    mode, names = sys.argv[1], sys.argv[2]
    names = ALL if names == 'all' else names.split(',')
    async with async_playwright() as p:
        br = await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        if mode == 'stills':
            times = [float(x) for x in sys.argv[3].split(',')]
            await asyncio.gather(*[stills(br, n, times) for n in names])
        elif mode == 'posters':
            for n in names: await posters(br, n)
        else:
            sem = asyncio.Semaphore(2)
            async def one(n):
                async with sem: await video(br, n)
            await asyncio.gather(*[one(n) for n in names])
        await br.close()
asyncio.run(main())
