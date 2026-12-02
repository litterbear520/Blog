"""头图后处理：把原图标题下的橙色笔触缩放到“编排器”三个字的宽度，贴在第二行标题下面。
用法（在 tools/figure-l10n 下，先渲染 hero）：uv run --with pillow python specs/multi-agent-orchestrator/underline.py"""
from PIL import Image

SRC = 'src/multi-agent-orchestrator/hero.jpg'
OUT = 'out/multi-agent-orchestrator/hero.png'
SIZE = 80                      # hero.js 里标题的字号
BAND = (205, 300)              # 第二行标题所在的纵向范围

src = Image.open(SRC).convert('RGB')
out = Image.open(OUT).convert('RGB')

def orange(p):
    r, g, b = p
    return r > 170 and 90 < g < 175 and b < 150 and r - b > 60

# 原笔触：标题第二行下方的橙色像素
sx0, sy0, sx1, sy1 = 10**9, 10**9, -1, -1
for y in range(280, 320):
    for x in range(480, 1020):
        if orange(src.getpixel((x, y))):
            sx0, sy0, sx1, sy1 = min(sx0, x), min(sy0, y), max(sx1, x), max(sy1, y)
stroke = src.crop((sx0 - 2, sy0 - 2, sx1 + 3, sy1 + 3))

# 第二行标题最右边的深色像素列 = “器”的右边缘；三个汉字约 3 × 字号宽
W, H = out.size
right, bottom = -1, -1
for y in range(*BAND):
    for x in range(W):
        if sum(out.getpixel((x, y))) < 200:
            right = max(right, x)
            bottom = max(bottom, y)
left = right - 3 * SIZE + 6
tw = right - left
th = stroke.height
stroke = stroke.resize((tw, th), Image.LANCZOS)

# 白底上只贴橙色部分：按“偏离白色的程度”当透明度
mask = Image.new('L', stroke.size)
mask.putdata([min(255, int((765 - sum(p)) * 1.2)) for p in stroke.get_flattened_data()])
out.paste(stroke, (left, bottom + 10), mask)
out.save(OUT)
print('stroke', (sx0, sy0, sx1, sy1), '->', (left, bottom + 10, right, bottom + 10 + th))
