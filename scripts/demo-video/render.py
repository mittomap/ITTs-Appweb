"""Ghép video từ bản quay (record.js): phóng to/thu nhỏ mượt, con trỏ, chú thích, thẻ tiêu đề, nhạc nền.
Chạy: python3 render.py <thư mục bản quay> <file nhạc .wav hoặc -> <file ra .mp4>"""
import bisect, json, math, os, subprocess, sys
from PIL import Image, ImageDraw, ImageFilter

SRC, MUSIC, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
FPS, OW, OH = 30, 1920, 1080
ZOOM_T, CARD_FADE, CAP_FADE = 1.0, 0.45, 0.35
BG = (242, 243, 246)

tl = json.load(open(os.path.join(SRC, 'timeline.json')))
W, H = tl['size']; DPR = tl['dpr']
ev = tl['events']; frames = tl['frames']
t0 = next(e['t'] for e in ev if e['type'] == 'start')
t1 = next(e['t'] for e in ev if e['type'] == 'end')
for e in ev: e['t'] -= t0
for f in frames: f['t'] -= t0
ftimes = [f['t'] for f in frames]
DUR = t1 - t0

def ease(x):
    x = max(0.0, min(1.0, x))
    return 4 * x * x * x if x < 0.5 else 1 - (-2 * x + 2) ** 3 / 2

# ---- máy quay: mỗi sự kiện zoom là một đoạn chuyển mượt từ vị trí hiện tại ----
segs = []  # (t, from(x,y,s), to(x,y,s))
def cam_at(t):
    c = (W / 2, H / 2, 1.0)
    for st, fr, to in segs:
        if st > t: break
        k = ease((t - st) / ZOOM_T)
        # đi theo log của độ phóng cho cảm giác đều
        s = math.exp(math.log(fr[2]) + (math.log(to[2]) - math.log(fr[2])) * k)
        c = (fr[0] + (to[0] - fr[0]) * k, fr[1] + (to[1] - fr[1]) * k, s)
    return c
for e in ev:
    if e['type'] == 'zoom':
        segs.append((e['t'], cam_at(e['t']), (e['x'], e['y'], e['s'])))

def crop_box(c):
    x, y, s = c
    cw, ch = W / s, H / s
    if s > 1.01: y += ch * 0.08  # chừa chỗ cho chú thích: đặt vùng đang nói hơi cao hơn giữa khung
    x = min(max(x, cw / 2), W - cw / 2); y = min(max(y, ch / 2), H - ch / 2)
    return (x - cw / 2, y - ch / 2, cw, ch)

# ---- con trỏ ----
moves = [e for e in ev if e['type'] == 'move']
taps = [e for e in ev if e['type'] == 'tap']
def cursor_at(t):
    p = (W / 2, H * 0.56)
    for m in moves:
        if m['t'] > t: break
        k = ease((t - m['t']) / max(m['dur'], 0.01))
        p = (m['from'][0] + (m['to'][0] - m['from'][0]) * k, m['from'][1] + (m['to'][1] - m['from'][1]) * k)
    return p
def make_cursor(h=34):
    """Mũi tên đen viền trắng có bóng, cao h px trên video ra"""
    k = 4  # vẽ to rồi thu nhỏ cho mịn
    pts = [(3, 2), (22, 16), (13.5, 17.5), (18, 27), (14, 29), (9.5, 19.5), (3, 25)]
    sc = h * k / 30
    im = Image.new('RGBA', (int(34 * sc), int(38 * sc)), (0, 0, 0, 0))
    sh = Image.new('RGBA', im.size, (0, 0, 0, 0))
    ImageDraw.Draw(sh).polygon([(x * sc + 2 * sc, y * sc + 3.5 * sc) for x, y in pts], fill=(0, 0, 0, 90))
    im = Image.alpha_composite(sh.filter(ImageFilter.GaussianBlur(2 * sc)), im)
    ImageDraw.Draw(im).polygon([(x * sc, y * sc) for x, y in pts], fill=(18, 21, 28, 255), outline=(255, 255, 255, 255), width=int(2 * sc))
    im = im.resize((im.width // k, im.height // k), Image.LANCZOS)
    return im, (int(3 * sc / k), int(2 * sc / k))
cur, CUR_OFF = make_cursor()

# ---- chú thích và thẻ tiêu đề ----
_png = {}
def png(name):
    if name not in _png:
        im = Image.open(os.path.join(SRC, name)).convert('RGBA')
        bb = im.getbbox() or (0, 0, 1, 1)
        _png[name] = (im.crop(bb), bb)
    return _png[name]
caps = [e for e in ev if e['type'] in ('cap', 'clear', 'card')]
cards = [e for e in ev if e['type'] == 'card']
_full = {}

def caption_state(t):
    """(png, alpha, dy) cho chú thích đang hiện, và chú thích cũ đang mờ dần"""
    out = []
    i = bisect.bisect_right([c['t'] for c in caps], t) - 1
    if i >= 0 and caps[i]['type'] == 'cap':
        a = ease((t - caps[i]['t']) / CAP_FADE)
        out.append((caps[i]['png'], a, (1 - a) * 18))
    if i >= 1 and caps[i - 1]['type'] == 'cap' and t - caps[i]['t'] < 0.25:
        a = 1 - (t - caps[i]['t']) / 0.25
        out.append((caps[i - 1]['png'], a, 0))
    return out

def card_state(t):
    for c in cards:
        st, en = c['t'], c['t'] + c['dur']
        if st <= t <= en + CARD_FADE:
            a_in = 1.0 if (c.get('kind') == 'intro' and st < 0.5) else ease((t - st) / CARD_FADE)
            a_out = 1.0 if c.get('kind') == 'outro' else 1 - ease((t - en) / CARD_FADE)
            return c, min(a_in, a_out)
    return None, 0.0

# ---- giữ hình khi chuyển trang: [freeze, thaw] dùng khung lúc freeze, sau thaw chuyển mờ 0.4 giây ----
holds = []
for e in ev:
    if e['type'] == 'freeze': holds.append([e['t'], None])
    elif e['type'] == 'thaw' and holds and holds[-1][1] is None: holds[-1][1] = e['t']
def frame_index(t):
    for a, b in holds:
        if b is not None and a <= t < b:
            return max(0, bisect.bisect_right(ftimes, a) - 1), None
        if b is not None and b <= t < b + 0.4:
            return max(0, bisect.bisect_right(ftimes, t) - 1), (max(0, bisect.bisect_right(ftimes, a) - 1), ease((t - b) / 0.4))
    return max(0, bisect.bisect_right(ftimes, t) - 1), None

# ---- vòng ghép ----
vid_tmp = OUT + '.video.mp4'
ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{OW}x{OH}', '-r', str(FPS), '-i', '-',
                       '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', vid_tmp], stdin=subprocess.PIPE)
cache_src = (None, None); cache_base = (None, None)
N = int(DUR * FPS)
SX = OW / W
for i in range(N):
    t = i / FPS
    fi, mix = frame_index(t)
    c = cam_at(t)
    box = crop_box(c)
    key = (fi, mix, tuple(round(v, 2) for v in box))
    if cache_base[0] == key:
        base = cache_base[1].copy()
    else:
        if cache_src[0] != fi:
            cache_src = (fi, Image.open(os.path.join(SRC, 'frames', frames[fi]['file'])).convert('RGB'))
        src = cache_src[1]
        if mix:
            old = Image.open(os.path.join(SRC, 'frames', frames[mix[0]]['file'])).convert('RGB')
            src = Image.blend(old, src, mix[1])
        bx = tuple(v * DPR for v in (box[0], box[1], box[0] + box[2], box[1] + box[3]))
        base = src.resize((OW, OH), Image.BICUBIC if c[2] > 1.01 else Image.LANCZOS, box=bx)
        cache_base = (key, base.copy())
    s_out = OW / box[2]  # px ra / px CSS
    # con trỏ + vòng chạm
    p = cursor_at(t)
    px, py = (p[0] - box[0]) * s_out, (p[1] - box[1]) * s_out
    over = ImageDraw.Draw(base, 'RGBA')
    for tp in taps:
        dt = t - tp['t']
        if 0 <= dt < 0.6:
            k = dt / 0.6; r = (14 + 34 * k) * 1.5
            over.ellipse([px - r, py - r, px + r, py + r], fill=(225, 29, 42, int(110 * (1 - k))))
    base.paste(cur, (int(px - CUR_OFF[0]), int(py - CUR_OFF[1])), cur)
    # chú thích
    for name, a, dy in caption_state(t):
        im, bb = png(name)
        # kính mờ: làm nhòe phần hình nằm dưới khung chú thích
        box = (bb[0], int(bb[1] + dy), bb[0] + im.width, int(bb[1] + dy) + im.height)
        mask = im.getchannel('A').point(lambda v, a=a: int(255 * a) if v > 90 else 0)
        base.paste(base.crop(box).filter(ImageFilter.GaussianBlur(10)), box[:2], mask)
        if a < 1:
            im = im.copy(); im.putalpha(im.getchannel('A').point(lambda v, a=a: int(v * a)))
        base.paste(im, (bb[0], int(bb[1] + dy)), im)
    # thẻ tiêu đề: khung video lùi nhẹ ra sau (kiểu trình chiếu), thẻ hiện dần
    card, a = card_state(t)
    if card and a > 0:
        k = 1 - 0.07 * a
        small = base.resize((int(OW * k), int(OH * k)), Image.BILINEAR)
        bg = Image.new('RGB', (OW, OH), BG); bg.paste(small, ((OW - small.width) // 2, (OH - small.height) // 2))
        if card['png'] not in _full:
            _full[card['png']] = Image.open(os.path.join(SRC, card['png'])).convert('RGB')
        base = Image.blend(bg, _full[card['png']], a) if a < 1 else _full[card['png']]
    ff.stdin.write(base.tobytes())
    if i % 300 == 0:
        print(f'  ghép {i}/{N} khung ({t:.0f}s)', flush=True)
ff.stdin.close(); ff.wait()

if MUSIC != '-' and os.path.exists(MUSIC):
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', vid_tmp, '-i', MUSIC, '-filter:a', 'volume=0.55', '-map', '0:v', '-map', '1:a',
                    '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', OUT], check=True)
    os.remove(vid_tmp)
else:
    os.replace(vid_tmp, OUT)
print(f'Xong: {OUT} ({DUR:.1f} giây)')
