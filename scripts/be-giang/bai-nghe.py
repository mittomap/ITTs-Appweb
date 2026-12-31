"""Thu file nghe tiếng Anh cho một buổi từ danh sách chữ (dùng giọng của doc.py). Dùng: python3 scripts/be-giang/bai-nghe.py scripts/be-giang/bai-nghe/sw2-b2.json [phần/tổng]
Danh sách: {"ra": "assets/toeic/sw2-b2/", "file": {"ten.mp3": {"cau": ["câu", ...], "sid": 4, "nghi": 0.5, "lap": 1}}}. lap = đọc mấy lần, nghi = giây nghỉ giữa các câu. Cuộc nói chuyện nhiều người: câu viết [sid, "lời"]; giọng nữ 0 đến 4, giọng nam 5 đến 9."""
import json, os, subprocess, sys, tempfile
import numpy as np, soundfile as sf
import doc

R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..')
D = json.load(open(sys.argv[1], encoding='utf-8'))
i, n = map(int, (sys.argv[2] if len(sys.argv) > 2 else '0/1').split('/'))
os.makedirs(os.path.join(R, D['ra']), exist_ok=True)
for ten, x in list(D['file'].items())[i::n]:
    with tempfile.TemporaryDirectory() as t:
        sr, W = 44100, []
        for k, c in enumerate(x['cau']):
            f = os.path.join(t, '%d.wav' % k)
            sid, c = c if isinstance(c, list) else (x.get('sid', 4), c)
            r = doc.doc({'text': c, 'lang': 'en', 'sid': sid, 'cao': 0, 'nhanh': x.get('nhanh', 1), 'out': f})
            W += [sf.read(f, dtype='float32')[0], np.zeros(int(sr * x.get('nghi', 0.45)), 'float32')]
            if r['khop'] < 0.9:
                print('%.2f' % r['khop'], ten, '|', c, '| máy nghe:', r['nghe'])
        w = np.concatenate((W[:-1] + [np.zeros(int(sr * 1.6), 'float32')]) * x.get('lap', 1))
        sf.write(os.path.join(t, 'a.wav'), w, sr)
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', os.path.join(t, 'a.wav'), '-b:a', '80k', '-ac', '1', os.path.join(R, D['ra'], ten)], check=True)
        print(ten, '%.1f giây' % (len(w) / sr))
