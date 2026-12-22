"""Đọc lời giảng cho video mẫu TOEIC (dung-video.js gọi). Tiếng Việt và tiếng Anh dùng hai giọng riêng để tiếng Anh đọc đúng.
Dùng: python3 doc.py viec.json   ; viec.json = [{"text": "...", "lang": "vi" | "en", "out": "a.mp3"}, ...]
Cần: pip install edge-tts. Máy đi qua proxy có chứng chỉ riêng thì đặt SSL_CERT_FILE trỏ tới file chứng chỉ đó."""
import asyncio, hashlib, json, os, shutil, sys
import certifi
if os.environ.get('SSL_CERT_FILE'):
    certifi.where = lambda: os.environ['SSL_CERT_FILE']
import edge_tts

VOICE = {'vi': 'vi-VN-NamMinhNeural', 'en': 'en-US-AndrewNeural'}


KHO = os.path.expanduser('~/.cache/toeic-doc')  # câu đã đọc thì dùng lại, chạy dở chạy tiếp được


async def one(x, cho):
    f = os.path.join(KHO, hashlib.sha1((VOICE[x['lang']] + x['text']).encode()).hexdigest() + '.mp3')
    async with cho:
        for i in range(0 if os.path.exists(f) else 6):
            try:
                await edge_tts.Communicate(x['text'], VOICE[x['lang']], rate='-4%' if x['lang'] == 'en' else '+2%', proxy=os.environ.get('HTTPS_PROXY')).save(f + '.tmp')
                os.replace(f + '.tmp', f)
                break
            except Exception:
                if i == 5:
                    raise
                await asyncio.sleep(5 * (i + 1))
    shutil.copy(f, x['out'])


async def main():
    os.makedirs(KHO, exist_ok=True)
    cho = asyncio.Semaphore(2)  # nhanh hơn thì máy chủ giọng đọc từ chối
    await asyncio.gather(*(one(x, cho) for x in json.load(open(sys.argv[1], encoding='utf-8'))))

asyncio.run(main())
