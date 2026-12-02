"""头图后处理：把原图标题下的橙色笔触缩放到指定几个字的宽度，贴在标题第二行下面。
在 tools/figure-l10n 下先渲染头图，再跑：uv run --with pillow python specs/multi-agent-orchestrator/underline.py [参数]
不带参数是第一篇（multi-agent-orchestrator）的设置；第二篇的参数写在 specs/multi-agent-orchestrator-2/SOURCES.md。"""
import argparse
from PIL import Image

ap = argparse.ArgumentParser()
ap.add_argument('--slug', default='multi-agent-orchestrator')
ap.add_argument('--band', default='205,300', help='第二行标题的纵向范围 y0,y1')
ap.add_argument('--stroke', default='480,280,1020,320', help='原笔触所在区域 x0,y0,x1,y1')
ap.add_argument('--chars', type=int, default=3, help='下划线覆盖几个字形')
ap.add_argument('--skip', type=int, default=0, help='从右数先跳过几个字形（如“（下）”是 3 个）')
ap.add_argument('--gap', type=int, default=10, help='下划线离字底的距离')
a = ap.parse_args()

SRC = f'src/{a.slug}/hero.jpg'
OUT = f'out/{a.slug}/hero.png'
src = Image.open(SRC).convert('RGB')
out = Image.open(OUT).convert('RGB')

def orange(p):
    r, g, b = p
    return r > 170 and 90 < g < 175 and b < 150 and r - b > 60

# 原笔触
x0, y0, x1, y1 = map(int, a.stroke.split(','))
sx0, sy0, sx1, sy1 = 10**9, 10**9, -1, -1
for y in range(y0, y1):
    for x in range(x0, x1):
        if orange(src.getpixel((x, y))):
            sx0, sy0, sx1, sy1 = min(sx0, x), min(sy0, y), max(sx1, x), max(sy1, y)
stroke = src.crop((sx0 - 2, sy0 - 2, sx1 + 3, sy1 + 3))

# 第二行标题按空白列切成字形，从右往左数
b0, b1 = map(int, a.band.split(','))
W = out.size[0]
ink = [any(sum(out.getpixel((x, y))) < 200 for y in range(b0, b1)) for x in range(W)]
segs, start = [], None
for x, v in enumerate(ink + [False]):
    if v and start is None:
        start = x
    elif not v and start is not None:
        segs.append((start, x - 1)); start = None
bottom = max(y for y in range(b0, b1) for x in range(segs[-1][0], segs[-1][1] + 1) if sum(out.getpixel((x, y))) < 200)
pick = segs[len(segs) - a.skip - a.chars: len(segs) - a.skip]
left, right = pick[0][0] - 4, pick[-1][1] + 4
stroke = stroke.resize((right - left, stroke.height), Image.LANCZOS)

# 白底上只贴橙色部分：按偏离白色的程度当透明度
mask = Image.new('L', stroke.size)
mask.putdata([min(255, int((765 - sum(p)) * 1.2)) for p in stroke.get_flattened_data()])
out.paste(stroke, (left, bottom + a.gap), mask)
out.save(OUT)
print('stroke', (sx0, sy0, sx1, sy1), '->', (left, bottom + a.gap, right), 'segs', len(segs))
