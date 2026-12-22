"""Thu phần Nghe của đề thi thử TOEIC từ lời thoại (tr) trong src/js/data/mock-toeic.js. Giọng: Kokoro v1.0 (Apache 2.0, dùng thương mại được), chạy trong máy.
Cách dùng:  python3 scripts/be-giang/de-nghe.py [tên file, vd p2-07]      (bỏ trống = thu những file chưa có)
Cần: pip install kokoro-onnx soundfile numpy, ffmpeg; mô hình kokoro-v1.0.onnx và voices-v1.0.bin (GitHub thewh1teagle/kokoro-onnx, mục Releases) đặt ở $GIONG/kk (mặc định ~/tts/kk)."""
import json, os, re, subprocess, sys, tempfile
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..'))
KK = os.path.join(os.environ.get('GIONG', os.path.expanduser('~/tts')), 'kk')
JS = """global.window={App:{}};require('%s/src/js/data/mock-toeic.js');const o=[];window.App.MOCKS.forEach(T=>{let n=0;T.secs[0].parts.forEach((p,pi)=>p.sets.forEach(s=>{const a=n+1;n+=s.qs.length;o.push({part:pi+1,a,b:n,f:s.audio,tr:s.tr,g:!!s.table,qs:s.qs.map(q=>q[0])})}))});console.log(JSON.stringify(o))""" % ROOT
W, M, NAR, SR = ['af_heart', 'bf_emma', 'af_bella'], ['am_michael', 'bm_george', 'am_fenrir'], 'af_sarah', 24000
KIND = {3: 'conversation', 4: 'talk'}
k = Kokoro(KK + '/kokoro-v1.0.onnx', KK + '/voices-v1.0.bin')
gap = lambda s: np.zeros(int(SR * s), dtype=np.float32)
def noi(text, voice, speed=1.0):
    a, _ = k.create(text, voice=voice, speed=speed, lang='en-gb' if voice[0] == 'b' else 'en-us'); return a.astype(np.float32)
def chu(c, voice):  # đọc tên chữ cái A, B, C, D
    a, _ = k.create({'A': 'ˈeɪ.', 'B': 'bˈiː.', 'C': 'sˈiː.', 'D': 'dˈiː.'}[c], voice=voice, speed=0.9, is_phonemes=True); return a.astype(np.float32)
def thu(x, i):
    P = []; p = x['part']
    if p <= 2: P += [noi('Number %d.' % x['a'], NAR), gap(.7)]
    else: P += [noi('Questions %d through %d refer to the following %s.' % (x['a'], x['b'], KIND[p]), NAR), gap(.9)]
    for who, two, say in re.findall(r'(Man|Woman)( 2)?: (.*?)(?=\s(?:Man|Woman)(?: 2)?: |$)', x['tr'], re.S):
        V = M if who == 'Man' else W; v = V[(i + (1 if two else 0)) % 3]
        for part in re.split(r'(?:^|\s)(?=[A-D]\. )', say.strip()):
            if not part.strip(): continue
            m = re.match(r'([A-D])\. (.*)', part, re.S)
            if m: P += [chu(m.group(1), v), gap(.25), noi(m.group(2), v), gap(.75)]
            else: P += [noi(part.strip(), v), gap(.8 if p == 2 else .35)]
    if p > 2:  # như băng thi thật: đọc từng câu hỏi rồi chừa 8 giây để chọn (câu có bảng: 12 giây)
        P += [gap(1.2)]
        for j, q in enumerate(x['qs']): P += [noi('Number %d.' % (x['a'] + j), NAR), gap(.3), noi(q, NAR), gap(12 if 'graphic' in q else 8)]
    a = np.concatenate(P); w = tempfile.mktemp('.wav'); sf.write(w, a, SR)
    out = os.path.join(ROOT, x['f']); os.makedirs(os.path.dirname(out), exist_ok=True)
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', w, '-af', 'loudnorm=I=-18:TP=-2', '-ar', '24000', '-ac', '1', '-b:a', '48k', out], check=True); os.remove(w)
    print(x['f'], round(len(a) / SR, 1), flush=True)
only = sys.argv[1:]
for i, x in enumerate(json.loads(subprocess.check_output(['node', '-e', JS]))):
    if not x['f'].startswith('assets/'): continue
    if (only and not any(o in x['f'] for o in only)) or (not only and os.path.exists(os.path.join(ROOT, x['f']))): continue
    thu(x, i)
