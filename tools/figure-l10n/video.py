#!/usr/bin/env python3
"""视频汉化：python3 video.py <slug>/figNN [--frames 0,60,120] [--debug] [--poster]
读 src/<slug>/figNN.mp4 和规格 specs/<slug>/figNN.py，逐帧找到每段英文、盖住、写上中文，
输出 out/<slug>/figNN.mp4（帧率照原片，H.264，yuv420p）。
--frames 只输出这几帧的 PNG；--debug 在这些帧上画出找到的位置（洋红框）和匹配分数；
--poster 另把 src/<slug>/figNN.png（原片的封面图）照同一份规格处理，输出 out/<slug>/figNN-poster.png。
依赖 Pillow、numpy、opencv 和 ffmpeg，平时用 ./rvideo 在 Mac 上跑。

和 gif.py 的区别：动画里的字会移动、换位置、淡入淡出，所以每一项先在参考帧 ref 里取出英文的样子当模板，
每一帧都用模板匹配（cv2.TM_CCOEFF_NORMED，对整体变亮变暗不敏感，淡入淡出时照样认得出）去找它在哪，
找到了才盖、才写。

规格文件定义 ITEMS（列表），每项字段：
  ref     取模板的起始帧号：从这一帧往后 40 帧里挑这块字最清楚的一帧取模板
  r       [x0,y0,x1,y1]，在 ref 帧里粗略框住这段英文，框里只有这段字和它的底色
  en      英文原文（只用来估字号和备查）
  t       中文，\\n 换行；不写就只盖不写
  size    中文字号（像素），不写按英文字迹高度和 en 估
  weight  字重，默认 400
  anchor  'start' | 'middle' | 'end'，中文对齐英文字迹的左、中、右，默认 start
  dx, dy  微调
  thr     匹配分数门槛，默认 0.8
  search  [x0,y0,x1,y1]，只在这块里找；不写就找整帧
  multi   True 时一帧里可以出现多处
  inv     True 时也认反色的字（按钮高亮时底变亮、字变暗）
  group   同组的项在同一位置只留分数最高的一个（字幕换句、同一个框里换字时用）
  pad     盖的范围比字迹外扩几像素，默认 4
  bg      指定遮盖底色；默认取字迹框外一圈的中位色
  fill    'inpaint' 时不涂纯色，只把字迹像素用周围的画面修补掉（cv2.inpaint）：字压在半透明字幕条或会动的画面上时用，
          纯色块会在纹理上留下一块平的补丁
  pill    [x0,y0,x1,y1]：字压在半透明的圆角字幕条上时，字幕条在画面里的范围（不随帧移动）。这时先修补掉字迹，
          再把条内画面整片做模糊（只在条内取样），像一块磨砂玻璃：画面纹理上的修补痕迹看不出来，深浅和原条一样
  pill_r  字幕条的圆角半径，默认条高的一半
  mask    fill='inpaint' 时认作字迹的门槛（和底色的差占最大差的比例），默认 0.3；底下是水面这类明暗起伏的画面时调高到 0.5，
          免得把起伏也当成字一起修补、拖出一道糊痕；字带一圈淡阴影时反过来调低（0.1 左右），连阴影一起修掉
  grow    fill='inpaint' 时字迹遮罩向外扩的方框边长（像素），默认 5；字带阴影时加大到 9 左右
  color   指定文字颜色；默认取这一帧原文字迹的颜色（所以原文淡入淡出、换色时中文跟着变）
  font    fonts/ 下的字体文件名，默认 NotoSansSC.ttf；原文是衬线体时写 'NotoSerifSC.ttf'
规格文件还可以写 CRF（整数，默认 18）：重新编码的质量，数大文件小。码率另有上限（maxrate 为原片码率的 1.5 倍），
所以原片按码率压得很低的实拍、3D 渲染片段换完字最多比原片大一半；这类片子写 CRF = 23 左右，平时码率就在上限以下。
"""
import argparse, os, runpy, subprocess, sys
import numpy as np
import cv2
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
FONT = os.path.join(HERE, 'fonts', 'NotoSansSC.ttf')

ap = argparse.ArgumentParser()
ap.add_argument('fig'); ap.add_argument('--frames'); ap.add_argument('--debug', action='store_true')
ap.add_argument('--poster', action='store_true')
a = ap.parse_args()

spec = runpy.run_path(os.path.join(HERE, 'specs', a.fig + '.py'))
ITEMS = spec['ITEMS']
SRC = os.path.join(HERE, 'src', a.fig + '.mp4')

def probe():
    out = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height,r_frame_rate,bit_rate',
                          '-of', 'csv=p=0', SRC], capture_output=True, text=True, check=True).stdout.strip().split(',')
    rate = int(out[3]) if len(out) > 3 and out[3].isdigit() else 0
    return int(out[0]), int(out[1]), out[2], rate

W, H, RATE, SRC_BPS = probe()

def stream():
    """逐帧解码，不把整段读进内存（1080p 一分钟的片子整段读进来要十几 GB）"""
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', SRC, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'],
                         stdout=subprocess.PIPE, stderr=subprocess.DEVNULL)  # 提前停读时 ffmpeg 会报 Broken pipe，不是错
    size = W * H * 3
    try:
        while True:
            buf = p.stdout.read(size)
            if len(buf) < size:
                break
            yield np.frombuffer(buf, np.uint8).reshape(H, W, 3)
    finally:
        p.stdout.close(); p.kill(); p.wait()

def grab(indices):
    """只留下要用的那几帧：{帧号: 帧}，超出片长的帧号不在里面"""
    want, got = set(indices), {}
    for i, f in enumerate(stream()):
        if i in want:
            got[i] = f
        if i >= max(want):
            break
    return got

_extra = [int(x) for x in a.frames.split(',')] if a.frames else []
frames = grab([i for it in ITEMS for i in range(it['ref'], it['ref'] + 40)] + _extra)

_fonts = {}
def font(size, weight=400, name=None):
    k = (size, weight, name)
    if k not in _fonts:
        f = ImageFont.truetype(os.path.join(HERE, 'fonts', name) if name else FONT, size)
        try:
            f.set_variation_by_axes([weight])
        except OSError:  # 不是可变字体
            pass
        _fonts[k] = f
    return _fonts[k]

def ring(f, r, m=2):
    x0, y0, x1, y1 = r
    xs0, xs1, ys0, ys1 = max(x0 - m, 0), min(x1 + m, W - 1), max(y0 - m, 0), min(y1 + m, H - 1)
    pts = np.concatenate([f[ys0, xs0:xs1 + 1], f[ys1, xs0:xs1 + 1], f[ys0:ys1 + 1, xs0], f[ys0:ys1 + 1, xs1]])
    return np.median(pts, axis=0)

def inkinfo(f, r, bg=None, thr=40):
    x0, y0, x1, y1 = r
    reg = f[y0:y1 + 1, x0:x1 + 1].astype(float)
    bg = ring(f, r) if bg is None else np.array(bg, float)
    d = np.sqrt(((reg - bg) ** 2).sum(2)); maxd = d.max()
    m = d > thr
    if not m.any():
        return bg, maxd, None, None
    ys, xs = np.where(m)
    col = reg[d >= 0.8 * maxd].mean(0)
    return bg, maxd, (x0 + xs.min(), y0 + ys.min(), x0 + xs.max(), y0 + ys.max()), col

def autosize(it, box):
    """按英文字迹高度估中文字号：英文字号看这段英文有没有升部（大写、b d f h k l t、i j 的点、数字）和降部（g j p q y），中文取英文字号的 0.92"""
    h = box[3] - box[1] + 1; en = it.get('en', 'Ag')
    asc = any(c.isupper() or c.isdigit() or c in 'bdfhkltij/' for c in en); desc = any(c in 'gjpqy,' for c in en)
    ratio = 0.95 if asc and desc else 0.73 if asc or desc else 0.53
    return max(10, round(h / ratio * 0.92))

# 每项：在 ref 帧里定出字迹框，取模板（字迹框外扩 2 像素）
geo = []
for it in ITEMS:
    # ref 只是起点：在它之后 40 帧里挑这块字最清楚的一帧（字常在淡入）
    best = None
    for i in (j for j in range(it['ref'], it['ref'] + 40) if j in frames):
        bg, maxd, box, col = inkinfo(frames[i], it['r'], it.get('bg'))
        if box and (best is None or maxd > best[0] + 1):
            best = (maxd, i)
    box = None
    if best:
        f = frames[best[1]]
        bg, maxd, box, col = inkinfo(f, it['r'], it.get('bg'))
    if box is None:
        sys.exit(f'ref 帧里找不到字迹：{it.get("t")} {it["r"]}')
    tx0, ty0, tx1, ty1 = box[0] - 2, box[1] - 2, box[2] + 2, box[3] + 2
    tpl = cv2.cvtColor(np.ascontiguousarray(f[ty0:ty1 + 1, tx0:tx1 + 1]), cv2.COLOR_RGB2GRAY)
    geo.append({'tpl': tpl, 'tl': (tx0, ty0), 'ink': box, 'maxd': maxd, 'size': it.get('size') or autosize(it, box)})

def find(gray, it, g):
    th, tw = g['tpl'].shape
    sx0, sy0, sx1, sy1 = it.get('search', (0, 0, W - 1, H - 1))
    reg = gray[sy0:sy1 + 1, sx0:sx1 + 1]
    if reg.shape[0] < th or reg.shape[1] < tw:
        return []
    res = cv2.matchTemplate(reg, g['tpl'], cv2.TM_CCOEFF_NORMED)
    if it.get('inv'):
        res = np.maximum(res, cv2.matchTemplate(reg, 255 - g['tpl'], cv2.TM_CCOEFF_NORMED))
    thr = it.get('thr', 0.8)
    hits = []
    while True:
        _, mv, _, ml = cv2.minMaxLoc(res)
        if mv < thr or not np.isfinite(mv):
            break
        hits.append((mv, sx0 + ml[0], sy0 + ml[1]))
        if not it.get('multi'):
            break
        x, y = ml
        res[max(0, y - th // 2):y + th // 2 + 1, max(0, x - tw // 2):x + tw // 2 + 1] = -1
    return hits

def rounded(h, w, r):
    """h×w 的圆角矩形遮罩，边缘抗锯齿，值 0..1"""
    yy, xx = np.mgrid[0:h, 0:w].astype(float) + 0.5
    dx = np.maximum(np.maximum(r - xx, xx - (w - r)), 0); dy = np.maximum(np.maximum(r - yy, yy - (h - r)), 0)
    return np.clip(r + 0.5 - np.sqrt(dx ** 2 + dy ** 2), 0, 1)

def frost(out, f, it, p, d, maxd):
    """把字幕条里的英文去掉：修补字迹，再在条内做归一化模糊，条的边缘保留原样"""
    bx0, by0, bx1, by1 = it['pill']
    sub = np.ascontiguousarray(f[by0:by1 + 1, bx0:bx1 + 1])
    h, w = sub.shape[:2]
    text = np.zeros((h, w), np.uint8)
    x0, y0, x1, y1 = p  # 字迹框（d 的范围），可能比字幕条大一点，只取重叠的部分
    ox0, oy0, ox1, oy1 = max(x0, bx0), max(y0, by0), min(x1, bx1), min(y1, by1)
    ink = (d > max(12, it.get('mask', 0.3) * maxd)) * 255
    text[oy0 - by0:oy1 - by0 + 1, ox0 - bx0:ox1 - bx0 + 1] = ink[oy0 - y0:oy1 - y0 + 1, ox0 - x0:ox1 - x0 + 1]
    text = cv2.dilate(text, np.ones((5, 5), np.uint8))
    clean = cv2.inpaint(sub, text, 5, cv2.INPAINT_TELEA).astype(float)
    r = it.get('pill_r', h / 2)
    inner = rounded(h - 4, w - 4, max(r - 2, 1))
    m = np.zeros((h, w)); m[2:-2, 2:-2] = inner
    sigma = it.get('blur', 8)
    num = cv2.GaussianBlur(clean * m[..., None], (0, 0), sigma); den = cv2.GaussianBlur(m, (0, 0), sigma)[..., None]
    frosted = num / np.maximum(den, 1e-3)
    a = m[..., None]
    out[by0:by1 + 1, bx0:bx1 + 1] = (frosted * a + sub * (1 - a)).astype(np.uint8)

def render(f, debug=False):
    gray = cv2.cvtColor(np.ascontiguousarray(f), cv2.COLOR_RGB2GRAY)
    found = []
    for k, (it, g) in enumerate(zip(ITEMS, geo)):
        for score, x, y in find(gray, it, g):
            found.append([score, k, x, y])
    # 同组同位置只留最高分
    found.sort(key=lambda h: -h[0])
    keep = []
    for h in found:
        it = ITEMS[h[1]]; th, tw = geo[h[1]]['tpl'].shape
        clash = False
        for o in keep:
            if 'group' in it and ITEMS[o[1]].get('group') == it['group']:
                oth, otw = geo[o[1]]['tpl'].shape
                ix = min(h[2] + tw, o[2] + otw) - max(h[2], o[2]); iy = min(h[3] + th, o[3] + oth) - max(h[3], o[3])
                if ix > 0 and iy > 0:
                    clash = True; break
        if not clash:
            keep.append(h)
    out = f.copy()
    jobs = []
    for score, k, x, y in keep:
        it, g = ITEMS[k], geo[k]
        ox, oy = x - g['tl'][0], y - g['tl'][1]
        ib = g['ink']; ink = (ib[0] + ox, ib[1] + oy, ib[2] + ox, ib[3] + oy)
        pad = it.get('pad', 4)
        p = (max(ink[0] - pad, 0), max(ink[1] - pad, 0), min(ink[2] + pad, W - 1), min(ink[3] + pad, H - 1))
        bg, maxd, _, col = inkinfo(f, p, it.get('bg'), thr=1e9)
        x0, y0, x1, y1 = p
        reg = f[y0:y1 + 1, x0:x1 + 1].astype(float)
        d = np.sqrt(((reg - bg) ** 2).sum(2)); maxd = d.max()
        if maxd < 12:
            continue
        col = reg[d >= 0.8 * maxd].mean(0)
        if 'color' in it:
            col = np.array(it['color'], float)
        if not debug and 'pill' in it:
            frost(out, f, it, p, d, maxd)
        elif not debug:
            if it.get('fill') == 'inpaint':
                grow = it.get('grow', 5)
                mask = cv2.dilate((d > max(12, it.get('mask', 0.3) * maxd)).astype(np.uint8) * 255, np.ones((grow, grow), np.uint8))
                sub = np.ascontiguousarray(out[y0:y1 + 1, x0:x1 + 1])
                out[y0:y1 + 1, x0:x1 + 1] = cv2.inpaint(sub, mask, 5, cv2.INPAINT_TELEA)
            else:
                out[y0:y1 + 1, x0:x1 + 1] = bg
        jobs.append((it, g, ink, p, col, score))
    im = Image.fromarray(out); dr = ImageDraw.Draw(im)
    for it, g, ink, p, col, score in jobs:
        if debug:
            dr.rectangle(p, outline=(255, 0, 255), width=2)
            dr.text((p[0], p[3] + 2), f'{score:.2f}', fill=(255, 0, 255), font=font(12)); continue
        if not it.get('t'):
            continue
        anchor = it.get('anchor', 'start'); size = it.get('size') or g['size']; lh = it.get('lh', 1.3)
        lines = it['t'].split('\n'); n = len(lines)
        x = ink[0] if anchor == 'start' else ink[2] if anchor == 'end' else (ink[0] + ink[2]) / 2
        y = (ink[1] + ink[3]) / 2 - (n - 1) * lh * size / 2
        if any(c in 'gjpqy,' for c in it.get('en', '').split('\n')[-1]) and n == 1:
            y -= (ink[3] - ink[1]) * 0.1  # 英文有降部时字迹框偏下，中文往上提一点，和没有降部的英文对齐
        fo = font(size, it.get('weight', 400), it.get('font')); ha = {'start': 'l', 'middle': 'm', 'end': 'r'}[anchor]
        for j, line in enumerate(lines):
            dr.text((x + it.get('dx', 0), y + it.get('dy', 0) + j * lh * size + 0.38 * size), line, font=fo,
                    fill=tuple(int(v) for v in col), anchor=ha + 's')
    return np.asarray(im)

outdir = os.path.join(HERE, 'out', os.path.dirname(a.fig)); os.makedirs(outdir, exist_ok=True)
name = os.path.basename(a.fig)

if a.frames or a.debug:
    for it, g in zip(ITEMS, geo):
        print(f"  {g['size']:>3}px  {it.get('en', '')[:40]}")

if a.poster:
    pf = np.asarray(Image.open(os.path.join(HERE, 'src', a.fig + '.png')).convert('RGB'))
    p = os.path.join(outdir, f'{name}-poster{"-debug" if a.debug else ""}.png')
    Image.fromarray(render(pf, a.debug)).save(p); print('写出', p)
    if a.debug or a.frames:
        sys.exit()

if a.frames:
    for i in map(int, a.frames.split(',')):
        p = os.path.join(outdir, f'{name}-f{i:04d}{"-debug" if a.debug else ""}.png')
        Image.fromarray(render(frames[i], a.debug)).save(p); print('写出', p)
    sys.exit()

mp4 = os.path.join(outdir, name + '.mp4')
# 码率上限跟原片走：原片按码率压过的，CRF 单独用会在噪点多的画面上把文件撑到原片的几倍；
# 上限取原片的 1.5 倍，因为二次编码同样码率会在运动的暗处起方块（12-22 足球机器人那段），aq-mode=3 再护一下暗处
CAP = ['-maxrate', str(SRC_BPS * 3 // 2), '-bufsize', str(SRC_BPS * 3)] if SRC_BPS else []
enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', RATE, '-i', '-',
                        '-c:v', 'libx264', '-preset', 'slow', '-crf', str(spec.get('CRF', 18)), *CAP, '-x264-params', 'aq-mode=3', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', mp4],
                       stdin=subprocess.PIPE)
n = 0
for f in stream():
    enc.stdin.write(render(f).tobytes()); n += 1
enc.stdin.close()
if enc.wait() != 0:
    sys.exit(f'ffmpeg 编码失败：{mp4}')
print('写出', mp4, f'{os.path.getsize(mp4) // 1024} KB，{n} 帧')
