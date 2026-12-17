# مقطعا رأس الصفحتين الداخليتين وغلافاهما بهوية «سبورة ودفتر وقلم»، بجدول ألوان ثلاثي الأبعاد (LUT) يطبّقه ffmpeg على كل إطار:
#   vx-hero (الحلول البصرية): أشكال مسطّحة بألوان التصميم السابق ← خريطة اللوحة نفسها التي حُوّلت بها صور الحقائب (m2/mk_static.py).
#   lx-door (هندسة تجربة التعلّم): مشهد مصوَّر؛ يُزاح لون وهجه البنفسجي نحو أزرق القلم بضع درجات، وما سواه كما هو.
# يُشغَّل مرة واحدة على الملفات الأصلية (تحويل في المكان):  python3 m2/mk_media.py
import os, sys, subprocess, colorsys, tempfile
import numpy as np
from PIL import Image
M = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(M)
sys.path.insert(0, M)
import mk_static
N = 33

def grid():
    v = np.linspace(0, 255, N); b, g, r = np.meshgrid(v, v, v, indexing='ij')      # ملف .cube: الأحمر أسرع المحاور
    return np.stack([r, g, b], -1).reshape(-1, 3)

def palette_lut():
    R = mk_static._kit_tables()
    return R.remap_pixels(np.rint(grid()).astype(np.uint8).reshape(1, -1, 3)).reshape(-1, 3).astype(float)

def hue_lut(delta=-8.0, lo=205.0, hi=290.0, soft=12.0):
    out = []
    for r, g, b in grid() / 255.0:
        h, s, v = colorsys.rgb_to_hsv(r, g, b); hd = h * 360
        w = max(0.0, min(1.0, (hd - lo) / soft, (hi - hd) / soft)) * min(1.0, s / 0.25)
        out.append(colorsys.hsv_to_rgb(((hd + delta * w) % 360) / 360, s, v))
    return np.array(out) * 255.0

def write_cube(lut, path):
    with open(path, 'w') as f:
        f.write(f'LUT_3D_SIZE {N}\n')
        for r, g, b in np.clip(lut, 0, 255) / 255.0: f.write('%.6f %.6f %.6f\n' % (r, g, b))

def apply_image(lut, src, dst):
    """يطبّق الجدول على صورة بالاستيفاء الثلاثي (للغلاف)، ويحفظها بصيغتها."""
    L = lut.reshape(N, N, N, 3)                       # [b][g][r]
    a = np.asarray(Image.open(src).convert('RGB'), float) / 255.0 * (N - 1)
    i0 = np.clip(np.floor(a).astype(int), 0, N - 2); f = a - i0
    r0, g0, b0 = i0[..., 0], i0[..., 1], i0[..., 2]; fr, fg, fb = f[..., 0:1], f[..., 1:2], f[..., 2:3]
    c = lambda db, dg, dr: L[b0 + db, g0 + dg, r0 + dr]
    out = (((c(0, 0, 0) * (1 - fr) + c(0, 0, 1) * fr) * (1 - fg) + (c(0, 1, 0) * (1 - fr) + c(0, 1, 1) * fr) * fg) * (1 - fb)
           + ((c(1, 0, 0) * (1 - fr) + c(1, 0, 1) * fr) * (1 - fg) + (c(1, 1, 0) * (1 - fr) + c(1, 1, 1) * fr) * fg) * fb)
    Image.fromarray(np.clip(np.rint(out), 0, 255).astype(np.uint8), 'RGB').save(dst, 'WEBP', quality=82, method=6)

def video(cube, src, crf):
    tmp = src[:-4] + '.part.mp4'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-vf', f'lut3d=file={cube}:interp=tetrahedral', '-c:v', 'libx264', '-preset', 'slow', '-crf', str(crf),
                    '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', tmp], check=True)
    os.replace(tmp, src)

if __name__ == '__main__':
    os.chdir(ROOT); d = tempfile.mkdtemp()
    pal = palette_lut(); hue = hue_lut()
    write_cube(pal, os.path.join(d, 'pal.cube')); write_cube(hue, os.path.join(d, 'hue.cube'))
    for lut, cube, vid, poster, crf in ((pal, 'pal.cube', 'vid/m2/vx-hero.mp4', 'vsc/img/vx-hero.webp', 26), (hue, 'hue.cube', 'vid/m2/lx-door.mp4', 'lxd/img/door.webp', 26)):
        apply_image(lut, poster, poster); video(os.path.join(d, cube), vid, crf)
        print(vid, os.path.getsize(vid), poster, os.path.getsize(poster))
