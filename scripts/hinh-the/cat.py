#!/usr/bin/env python3
"""Tách hình OLMS vẽ hai từ chung một thẻ (vd bedroom · bathroom) thành hình một từ: python3 scripts/hinh-the/cat.py <hình vào> <T|P> <hình ra.webp>
T: nửa trái, P: nửa phải. Bỏ vạch giữa, bóng cũ; đặt giữa khung 960x720 với bóng như ve.py. Cách dùng: docs/06, mục "Hình thẻ từ"."""
import sys
from PIL import Image, ImageChops, ImageDraw
def cat(vao, ben, ra):
    im = Image.open(vao).convert('RGB').resize((960, 720))
    im = im.crop((0, 0, 470, 720) if ben == "T" else (490 + 12 * (ben == "P2"), 0, 960, 720)); px = im.load()
    for y in range(560, 720):          # bóng bầu dục nhạt cũ
        for x in range(im.width):
            a, b, c = px[x, y]
            if a > 232 and b > 222 and c > 220 and max(a, b, c) - min(a, b, c) < 16: px[x, y] = (255, 255, 255)
    k = ImageChops.difference(im, Image.new('RGB', im.size, 'white')).convert('L').point(lambda v: 255 if v > 14 else 0).getbbox()
    im = im.crop(k); z = min(1.45, 460 / im.height, 640 / im.width); im = im.resize((round(im.width * z), round(im.height * z)), Image.LANCZOS)
    S = Image.new('RGB', (960, 720), 'white'); ImageDraw.Draw(S).ellipse((120, 612, 840, 668), fill='#EFE6E5')
    m = im.convert('L').point(lambda v: 0 if v > 251 else 255); S.paste(im, ((960 - im.width) // 2, 636 - im.height), m); S.save(ra, quality=86, method=6)
if __name__ == '__main__':
    if len(sys.argv) != 4: sys.exit(__doc__)
    cat(*sys.argv[1:])
