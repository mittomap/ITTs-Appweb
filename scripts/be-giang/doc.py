"""Đọc lời cho video bé giảng bài (dung.js gọi). Giọng Supertonic 3 chạy ngay trên máy, không gửi chữ đi đâu, không tốn phí.
Giấy phép: mô hình OpenRAIL-M (được dùng thương mại), mã nguồn MIT. Cách tải mô hình: docs/luong/hoc-toeic.md, mục Bé giảng bài.
Mỗi câu đọc thử tối đa 5 lần rồi giữ lần máy nghe lại đúng nhất (nhận dạng tiếng Việt: zipformer; tiếng Anh: whisper), vì mô hình đôi khi nuốt hoặc lặp chữ.
Dùng: python3 doc.py viec.json ket-qua.json   ; viec.json = [{"text", "lang": "vi"|"en", "sid", "cao": nửa cung, "nhanh": 1.0, "out": "a.wav"}]"""
import difflib, glob, hashlib, json, os, re, shutil, subprocess, sys
import numpy as np, sherpa_onnx as so, soundfile as sf
LUONG = int(os.environ.get('LUONG', 4))  # chạy nhiều tiến trình cùng lúc thì đặt LUONG=1, kẻo tranh nhân máy

M = os.environ.get('GIONG', os.path.expanduser('~/tts'))
KHO = os.path.expanduser('~/.cache/be-giang')  # câu đã đọc thì dùng lại
os.makedirs(KHO, exist_ok=True)


def tim(ten):
    f = glob.glob(os.path.join(M, '**', ten), recursive=True)
    if not f:
        sys.exit('Thiếu mô hình: ' + ten + ' trong ' + M)
    return f[0]


_m = {}


def tts():
    if 'tts' not in _m:
        s = so.OfflineTtsSupertonicModelConfig(*[tim(x) for x in ('duration_predictor.int8.onnx', 'text_encoder.int8.onnx', 'vector_estimator.int8.onnx', 'vocoder.int8.onnx', 'tts.json', 'unicode_indexer.bin', 'voice.bin')])
        _m['tts'] = so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=s, num_threads=LUONG)))
    return _m['tts']


def tai(lang):
    if lang not in _m:
        if lang == 'vi':
            e, d, j = (tim('%s-epoch-12-avg-8.onnx' % x) for x in ('encoder', 'decoder', 'joiner'))
            _m[lang] = so.OfflineRecognizer.from_transducer(encoder=e, decoder=d, joiner=j, tokens=os.path.join(os.path.dirname(e), 'tokens.txt'), num_threads=LUONG)
        else:
            _m[lang] = so.OfflineRecognizer.from_whisper(encoder=tim('small-encoder.int8.onnx'), decoder=tim('small-decoder.int8.onnx'), tokens=tim('small-tokens.txt'), language='en', num_threads=LUONG)
    return _m[lang]


def nghe(w, sr, lang):
    r = tai(lang); s = r.create_stream()
    s.accept_waveform(sr, np.concatenate([np.zeros(sr // 3), w, np.zeros(sr)]).astype(np.float32)); r.decode_stream(s)
    return s.result.text


SO = {'en': 'zero one two three four five six seven eight nine ten'.split(), 'vi': 'không một hai ba bốn năm sáu bảy tám chín mười'.split()}
MOT = {'r': 'are', 'm': 'am', 'i\'m': 'am', 'for': 'four', 'to': 'two', 'too': 'two', 'won': 'one', 'ate': 'eight', 'jay': 'j', 'why': 'y', 'be': 'b', 'pea': 'p', 'gee': 'g', 'eye': 'i', 'hey': 'a', 'oh': 'o'}


def chu(t, lang='en'):
    """Tách từ để so lời đọc với lời máy nghe lại. Số viết bằng chữ số đổi thành chữ (8 = eight = tám), vì máy nghe hay ghi bằng chữ số; câu chỉ có một từ thì nhận cả từ đồng âm."""
    t = re.sub(r'\d+', lambda m: ' ' + (SO[lang][10] if m[0] == '10' else ' '.join(SO[lang][int(c)] for c in m[0])) + ' ', t.lower())
    w = re.sub(r'[^\w ]', ' ', t.replace('-', ' ')).split()
    return [MOT.get(w[0], w[0])] if lang == 'en' and len(w) == 1 else w


def cat(w, sr):
    """Bỏ khoảng lặng hai đầu, vuốt nhẹ mép để không lụp bụp."""
    e = np.convolve(np.abs(w), np.ones(sr // 100) / (sr // 100), 'same'); k = np.where(e > 0.012)[0]
    if len(k):
        w = w[max(0, k[0] - sr // 50):k[-1] + sr // 20].copy()
    n = min(sr // 125, len(w) // 2)
    w[:n] *= np.linspace(0, 1, n); w[-n:] *= np.linspace(1, 0, n)
    return w


def nen(f, ra, lang=0.32):
    """Khoảng lặng giữa câu dài quá thì rút còn lang giây (giọng máy đôi khi nín 2, 3 giây)."""
    w, sr = sf.read(f, dtype='float32'); n = sr // 100
    e = np.array([np.abs(w[i:i + n]).max() for i in range(0, len(w), n)]) > 0.015
    k = np.where(e)[0]
    if not len(k):
        return shutil.copy(f, ra)
    giu, im = [], 0
    for i in range(max(0, k[0] - 3), min(len(e), k[-1] + 8)):
        im = 0 if e[i] else im + 1
        if im * 0.01 <= lang:
            giu.append(w[i * n:(i + 1) * n])
    sf.write(ra, np.concatenate(giu), sr, subtype='PCM_16')


def doc(x):
    khoa = hashlib.sha1(json.dumps([x['text'], x['lang'], x['sid'], x.get('cao', 0), x.get('nhanh', 1), 3]).encode()).hexdigest()
    f = os.path.join(KHO, khoa + '.wav'); m = f[:-4] + '.json'
    if not os.path.exists(m):
        hay = None
        for lan in range(5):
            g = so.GenerationConfig(); g.sid = x['sid']; g.num_steps = 16; g.speed = x.get('nhanh', 1); g.extra = {'lang': x['lang']}
            a = tts().generate(x['text'], g); w = cat(np.array(a.samples), a.sample_rate); nghet = nghe(w, a.sample_rate, x['lang'])
            d = difflib.SequenceMatcher(None, ''.join(chu(x['text'], x['lang'])), ''.join(chu(nghet, x['lang']))).ratio()
            if hay is None or d > hay[0]:
                hay = (d, w, a.sample_rate, nghet)
            if d > 0.97:
                break
        d, w, sr, nghet = hay
        w = w / max(1e-6, np.sqrt((w[np.abs(w) > 0.01] ** 2).mean())) * 0.11
        sf.write(f + '.a.wav', np.clip(w, -0.98, 0.98), sr)
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f + '.a.wav', '-af', 'rubberband=pitch=%.4f:formant=preserved,alimiter=limit=0.9' % 2 ** (x.get('cao', 0) / 12), '-ar', '44100', '-ac', '1', f], check=True)
        os.remove(f + '.a.wav'); json.dump({'khop': round(d, 3), 'nghe': nghet}, open(m, 'w'), ensure_ascii=False)
    nen(f, x['out'])
    return dict(json.load(open(m)), text=x['text'], lang=x['lang'])


if __name__ == '__main__':
    R = [doc(x) for x in json.load(open(sys.argv[1], encoding='utf-8'))]
    json.dump(R, open(sys.argv[2], 'w'), ensure_ascii=False, indent=1)
    xau = [r for r in R if r['khop'] < 0.85]
    print('%d câu đọc, khớp trung bình %.1f%%, %d câu cần nghe lại' % (len(R), 100 * sum(r['khop'] for r in R) / max(1, len(R)), len(xau)))
    for r in xau:
        print('  %.2f' % r['khop'], r['lang'], '|', r['text'], '| máy nghe:', r['nghe'])
