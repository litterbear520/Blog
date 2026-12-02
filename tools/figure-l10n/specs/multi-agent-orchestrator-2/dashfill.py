"""头图后处理：中文“外层沙箱”比原文 Outer Sandbox 短，标签右边空出一段。
从同一条上边框虚线右侧复制一段像素，补到标签后面。先于 underline.py 之后运行（两者顺序无关）。
用法（在 tools/figure-l10n 下）：uv run --with pillow python specs/multi-agent-orchestrator-2/dashfill.py"""
from PIL import Image

SRC = 'src/multi-agent-orchestrator-2/hero.jpg'
OUT = 'out/multi-agent-orchestrator-2/hero.png'
src = Image.open(SRC).convert('RGB')
out = Image.open(OUT).convert('RGB')

# 虚线在 y≈282–296；原图 x 880 以后是虚线，取 1000–1100 这段（周期对齐靠目测，误差看不出来）
Y0, Y1 = 280, 298
GAP0, GAP1 = 800, 880            # 要补的空段：中文标签右边到原虚线起点
piece = src.crop((1000, Y0, 1000 + (GAP1 - GAP0), Y1))
out.paste(piece, (GAP0, Y0))
out.save(OUT)
print('filled', (GAP0, Y0, GAP1, Y1))
