"""抹掉两张原图里的日式装饰：红日、日文竖排短句和它下面的印章（fig01、fig02），fig01 左下角的浮世绘海浪。
做法：给定矩形里和纸色差别大的像素（外扩几像素）换成一块干净纸纹的镜像平铺，再按矩形周围一圈的纸色校正深浅；
海浪那块整块换成纸纹，只留下红色的虚线、叉号和方框边。输出 src/voice-agents-primer/figNN-clean.png，规格文件的 src 指向它。
用法（在 figure-l10n 目录）：uv run --with pillow --with numpy python specs/voice-agents-primer/clean.py"""
import numpy as np
from PIL import Image

JOBS = {
    'fig01': {
        'paper': (0, 320, 100, 400),
        'marks': [(862, 12, 1022, 396)],
        'whole': [(0, 455, 159, 682), (159, 640, 430, 682)],
    },
    'fig02': {
        'paper': (900, 30, 1200, 200),
        'marks': [(1268, 20, 1530, 210)],
        'whole': [],
    },
}


def grow(m, n):
    for _ in range(n):
        g = m.copy()
        g[1:] |= m[:-1]; g[:-1] |= m[1:]; g[:, 1:] |= m[:, :-1]; g[:, :-1] |= m[:, 1:]
        m = g
    return m


def ring_mean(a, box, w=12):
    x0, y0, x1, y1 = box
    h, wd = a.shape[:2]
    outer = a[max(0, y0 - w):min(h, y1 + w), max(0, x0 - w):min(wd, x1 + w)].reshape(-1, 3)
    med = np.median(outer, 0)
    ok = np.abs(outer - med).sum(1) < 18
    return outer[ok].mean(0)


def mirror(i, n):
    i = i % (2 * n)
    return np.where(i < n, i, 2 * n - 1 - i)


def fill(a, tex, box, m, target=None):
    x0, y0 = box[:2]
    th, tw = tex.shape[:2]
    ys, xs = np.nonzero(m)
    t = tex[mirror(ys + y0, th), mirror(xs + x0, tw)]
    if target is not None:
        t = t - tex.reshape(-1, 3).mean(0) + target
    a[ys + y0, xs + x0] = np.clip(t, 0, 255)


def red(reg):
    r, g, b = reg[..., 0], reg[..., 1], reg[..., 2]
    return (r - b > 50) & (r - g > 35)


for name, job in JOBS.items():
    a = np.asarray(Image.open(f'src/voice-agents-primer/{name}.png').convert('RGB')).astype(float)
    sx0, sy0, sx1, sy1 = job['paper']
    tex = a[sy0:sy1, sx0:sx1].copy()
    for box in job['marks']:
        x0, y0, x1, y1 = box
        reg = a[y0:y1, x0:x1]
        m = grow(np.abs(reg - np.median(reg.reshape(-1, 3), 0)).sum(2) > 24, 3)
        fill(a, tex, box, m, ring_mean(a, box))
    for box in job['whole']:
        x0, y0, x1, y1 = box
        reg = a[y0:y1, x0:x1]
        fill(a, tex, box, ~grow(red(reg), 1))
    Image.fromarray(a.astype(np.uint8)).save(f'src/voice-agents-primer/{name}-clean.png')
    print(name, 'ok')
