/* Dựng video bé giảng bài từ kịch bản chữ (docs/luong/hoc-toeic.md, mục Bé giảng bài).
     node scripts/be-giang/dung.js tu-loai                dựng assets/toeic/<tên trong dòng "video:">.mp4, ghi mốc giây từng đoạn vào src/js/data/sessions-toeic-*.js
     node scripts/be-giang/dung.js tu-loai --anh 1,5.5,20 chỉ chụp vài khung ở /tmp/be-giang/<tên>/ để xem trước
   Cần: Playwright, ffmpeg, pip install sherpa-onnx soundfile numpy; mô hình giọng ở GIONG (mặc định ~/tts); LEXEND = thư mục files của @fontsource/lexend.
   Kịch bản (kich-ban/*.txt):
     video: tên-file        giảng viên: cam | đào | dâu
     dùng lại: k1=m1, e4=m2-   đoạn k1 ở phần khác của bài học chiếu lại đoạn m1; thêm dấu - để bỏ câu nói cuối (câu dẫn vào câu hỏi)
     == mã | tên đoạn | ok hoặc no | nhãn câu trả lời     mở một đoạn; mã trùng mã đoạn (id) trong bài học
     bảng: tiêu đề          lau bảng, viết tiêu đề mới
     + dòng chữ             viết thêm một dòng (+v có dấu đúng, +x có dấu sai). Tô màu từ loại: {n:danh từ} {v:động từ} {a:tính từ} {r:trạng từ}; ý cần nhớ {k:...}; trong dòng đúng sai: {s:chỗ sai} đỏ gạch ngang, {d:chỗ đúng} xanh lá
     hình: 📄 ✍️            hình minh họa to ở phần bảng còn trống, thay hình trước đó
     tranh: toShelf         tranh trong A.art (src/js/art.js, art-toeic.js) ở nửa trái bảng, chữ viết bên phải
     cam vui: lời nói       tiếng Anh để trong [[...]]. Nét mặt: chào, vui, nghĩ, mừng, buồn, ngạc nhiên, tự tin; bỏ trống là bình thường
     cảnh: văn phòng        chuyển sang tình huống (văn phòng, quầy, nhà ga); lời thoại viết "dâu: [[English]] = nghĩa tiếng Việt". "cảnh: lớp" quay lại lớp.
                            Bài nghe: viết "dâu: [[English]] = ?" thì không in lời, chỉ hiện sóng âm (hoặc A, B, C sáng dần)
     đề: tv                 thay bảng bằng trang đề thi, chữ y như bản in (kich-ban/de/<phần đầu tên kịch bản>.json, mã tv); cho tới "bảng:" kế tiếp
     chỉ: 1 / soi: 3,4      tô nền khối thứ mấy trên trang / phóng to khối đó cho dễ đọc (soi: 0 = về cả trang)
     tô: three questions; 15 seconds   tô màu cụm chữ trên trang đề, giữ tới lần soi kế tiếp
     nghỉ: 1                nghỉ 1 giây */
const fs = require('fs'), path = require('path'), { execFileSync, spawn } = require('child_process');
const root = path.join(__dirname, '../..'), ten = process.argv[2], iA = process.argv.indexOf('--anh'), FPS = 25;
const BE = { cam: 'cam', 'đào': 'dao', 'dâu': 'dau' }, GIONG = { cam: { sid: 1, cao: 1.5, nhanh: 1.12 }, dao: { sid: 0, cao: 1, nhanh: 1.15 }, dau: { sid: 3, cao: 2, nhanh: 1.1 } };
const XUC = { 'chào': 'chao', vui: 'vui', 'nghĩ': 'nghi', 'mừng': 'mung', 'buồn': 'buon', 'ngạc nhiên': 'ngac', 'tự tin': 'tuTin' };
const tmp = path.join('/tmp/be-giang', ten || ''); fs.mkdirSync(tmp, { recursive: true });

const ART = (() => { const w = { App: {} }; ['art.js', 'art-toeic.js'].forEach((f) => new Function('window', fs.readFileSync(path.join(root, 'src/js', f), 'utf8'))(w)); return w.App.art; })();

const DETHI = (() => { const f = path.join(__dirname, 'kich-ban/de', String(ten).split('-').slice(0, 2).join('-') + '.json'); return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : {}; })();
/* ---------- Đọc kịch bản ---------- */
const K = { video: '', gv: 'cam', seg: [], lai: [] }; let S = null;
fs.readFileSync(path.join(__dirname, 'kich-ban', ten + '.txt'), 'utf8').split('\n').forEach((l, i) => {
  const loi = (m) => { throw new Error(`${ten}.txt dòng ${i + 1}: ${m}`); }; l = l.trim(); if (!l || l[0] === '#') return; let m;
  if ((m = l.match(/^==\s*(.+)$/))) { const x = m[1].split('|').map((y) => y.trim()); S = { id: x[0], name: x[1] || '', kind: x[2] || '', tag: x[3] || '', viec: [] }; K.seg.push(S); return; }
  if ((m = l.match(/^video:\s*(\S+)/))) { K.video = m[1]; return; } if ((m = l.match(/^dùng lại:\s*(.+)$/))) { K.lai = m[1].split(',').map((x) => x.trim().split('=')); return; } if ((m = l.match(/^giảng viên:\s*(.+)$/))) { K.gv = BE[m[1].trim()] || loi('không có bé này'); return; }
  if (!S) loi('chưa có đoạn nào (== mã | tên)');
  if ((m = l.match(/^đề:\s*(\S+)$/))) { if (!DETHI[m[1]]) loi('không có đề ' + m[1]); return S.viec.push({ k: 'de', x: m[1] }); } if ((m = l.match(/^(soi|chỉ|tô):\s*(.+)$/))) return S.viec.push({ k: 'buoc', c: { soi: 'soi', 'chỉ': 'chi', 'tô': 'to' }[m[1]], x: m[1] === 'tô' ? m[2].split(';').map((x) => x.trim()) : m[2].split(',').map(Number).filter(Boolean) });
  if ((m = l.match(/^bảng:\s*(.+)$/))) return S.viec.push({ k: 'bang', x: m[1] }); if ((m = l.match(/^hình:\s*(.+)$/))) return S.viec.push({ k: 'hinh', x: m[1].trim() }); if ((m = l.match(/^tranh:\s*(\w+)$/))) { if (!ART[m[1]]) loi('không có tranh ' + m[1]); return S.viec.push({ k: 'tranh', x: m[1] }); } if ((m = l.match(/^cảnh:\s*(.+)$/))) return S.viec.push({ k: 'canh', x: m[1] }); if ((m = l.match(/^nghỉ:\s*([\d.]+)/))) return S.viec.push({ k: 'nghi', s: +m[1] });
  if ((m = l.match(/^\+([vx]?)\s+(.+)$/))) return S.viec.push({ k: 'dong', dau: m[1], x: m[2] });
  if ((m = l.match(/^(cam|đào|dâu)(?:\s+([^:]+))?:\s*(.+)$/))) { const [a, b] = m[3].split(/\s=\s/); if (m[2] && !XUC[m[2].trim()]) loi('không có nét mặt "' + m[2] + '"'); return S.viec.push({ k: 'noi', who: BE[m[1]], xuc: XUC[(m[2] || '').trim()] || '', x: a.trim(), dich: (b || '').trim() }); }
  loi('không hiểu: ' + l);
});

/* ---------- Đọc lời ---------- */
const viec = []; let so = 0;
K.seg.forEach((s) => s.viec.filter((v) => v.k === 'noi').forEach((v) => { let p = 0; v.manh = v.x.split(/(\[\[.*?\]\])/).map((x) => { const en = x.startsWith('[['), o = { lang: en ? 'en' : 'vi', text: (en ? x.slice(2, -2) : x).trim(), p0: p, p1: p + x.length }; p += x.length; return o; }).filter((x) => /[\p{L}\d]/u.test(x.text)); v.manh.forEach((c) => { const G = GIONG[v.who]; c.out = path.join(tmp, `n${so++}.wav`); viec.push({ text: c.text, lang: c.lang, sid: G.sid, cao: G.cao, nhanh: c.lang === 'vi' ? G.nhanh + 0.03 : G.nhanh - 0.1, out: c.out }); }); }));
fs.writeFileSync(path.join(tmp, 'viec.json'), JSON.stringify(viec));
execFileSync('python3', [path.join(__dirname, 'doc.py'), path.join(tmp, 'viec.json'), path.join(tmp, 'nghe.json')], { stdio: ['ignore', 'inherit', process.env.XEM_LOI ? 'inherit' : 'ignore'] });
const SR = 44100, wav = (f) => { const b = fs.readFileSync(f); let i = 12; while (b.toString('ascii', i, i + 4) !== 'data') i += 8 + b.readUInt32LE(i + 4); const n = b.readUInt32LE(i + 4) >> 1, a = new Float32Array(n); for (let j = 0; j < n; j++) a[j] = b.readInt16LE(i + 8 + j * 2) / 32768; return a; };

/* ---------- Xếp dòng thời gian ---------- */
const D = { fps: FPS, gv: K.gv, seg: [], canh: [], board: [], say: [], mo: [], tron: [], tranh: {} }, tieng = [], keu = []; let t = 0, canh = 'lớp';
const tron = (n) => Math.ceil(n * FPS - 1e-6) / FPS;
K.seg.forEach((s) => {
  s.from = t; D.seg.push({ t, id: s.id, kind: s.kind, tag: s.tag }); if (s.kind) keu.push([t + 0.05, s.kind]); D.canh.push({ t, x: canh, ai: [] });
  t += s.kind ? 0.6 : 0.2; let cho = [];
  s.viec.forEach((v) => {
    if (v.k === 'nghi') { t += v.s; return; }
    if (v.k === 'canh') { if (canh !== 'lớp' || t - s.from > 0.5) { t += 0.12; keu.push([t - 0.28, 'vut']); } else t = s.from; canh = v.x; const i = s.viec.indexOf(v), ai = []; for (const y of s.viec.slice(i + 1)) { if (y.k === 'canh') break; if (y.k === 'noi' && !ai.includes(y.who)) ai.push(y.who); } if (t === s.from) D.canh.pop(); D.canh.push({ t, x: canh, ai }); t += canh === 'lớp' ? 0.25 : 0.55; return; }
    if (v.k === 'bang') { D.board.push({ t, title: v.x, lines: [], hinh: [] }); t += 0.12; return; }
    if (v.k === 'de') { D.board.push({ t, title: '', lines: [], hinh: [], de: DETHI[v.x], buoc: [{ t, soi: [], chi: [], to: [] }] }); t += 0.12; return; }
    if (v.k === 'buoc') { const B = D.board[D.board.length - 1]; if (!B || !B.de) throw new Error(s.id + ': "soi, chỉ, tô" chỉ dùng sau "đề:"'); const c = B.buoc[B.buoc.length - 1], n = c.t === t ? c : { t, soi: c.soi, chi: c.chi, to: c.to }; if (v.c === 'to') { v.x.forEach((x) => { if (!B.de.khoi.some((k) => k.x.includes(x))) throw new Error(s.id + ': đề không có chữ "' + x + '"'); }); n.to = n.to.concat(v.x); } else { n[v.c] = v.x; if (v.c === 'soi') { n.to = []; n.chi = []; } } if (n !== c) B.buoc.push(n); return; }
    if (v.k === 'tranh') { const B = D.board[D.board.length - 1]; B.tranh = v.x; B.tt = B.t + 0.25; D.tranh[v.x] = ART[v.x]().replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="960" height="680" '); return; }
    if (v.k === 'hinh') { D.board[D.board.length - 1].hinh.push({ t: t + 0.05, x: v.x }); keu.push([t + 0.05, 'viet']); return; }
    if (v.k === 'dong') { cho.push(v); return; }
    cho.forEach((d, i) => { const B = D.board[D.board.length - 1]; if (!B) throw new Error(s.id + ': viết dòng trước khi có "bảng:"'); const a = Math.max(t - 0.2, B.t + 0.2) + i * 0.4; B.lines.push({ t: a, x: d.x, dau: d.dau }); keu.push([a + (d.dau ? 0.35 : 0), 'viet']); }); cho = [];
    const q = { t, who: v.who, xuc: v.xuc, dich: v.dich, chunks: [] };
    v.manh.forEach((c, i) => { if (i) t += /[.!?:]$/.test(v.manh[i - 1].text) ? 0.2 : 0.07; const a = wav(c.out); tieng.push([t, a]); c.t = t; t += a.length / SR; c.t1 = t; q.chunks.push({ t: c.t, t1: c.t1, text: c.text, lang: c.lang });
      const N = Math.ceil(a.length / SR * FPS), e = []; for (let f = 0; f < N; f++) { let r = 0, n = 0; for (let j = Math.floor(f / FPS * SR); j < Math.min(a.length, (f + 1) / FPS * SR); j++) { r += a[j] * a[j]; n++; } e.push(Math.sqrt(r / Math.max(1, n))); } const dinh = [...e].sort((x, y) => x - y)[Math.floor(e.length * 0.92)] || 1, f0 = Math.round(c.t * FPS); let vo = 0;
      e.forEach((x, f) => { D.mo[f0 + f] = Math.min(1, x / dinh * 1.05); const ch = c.text.toLowerCase().normalize('NFD')[Math.floor(f / N * c.text.normalize('NFD').length)] || ''; if (/[aeiy]/.test(ch)) vo = 0; if (/[ou]/.test(ch)) vo = 1; D.tron[f0 + f] = vo; }); });
    q.t1 = t; const luc = (p) => { const c = v.manh.find((x) => p <= x.p1) || v.manh[v.manh.length - 1]; return c.t + Math.max(0, Math.min(1, (p - c.p0) / (c.p1 - c.p0))) * (c.t1 - c.t); };
    /* Phụ đề: tách theo câu, câu dài thì cắt ở dấu phẩy */
    const cau = []; let bd = 0; const x = v.x; const chot = (e) => { if (x.slice(bd, e).trim()) cau.push([bd, e]); bd = e; };
    for (let i = 0; i < x.length; i++) { const ng = (x.slice(0, i).match(/\[\[/g) || []).length > (x.slice(0, i).match(/\]\]/g) || []).length; let e = i + 1; if (/[.!?]/.test(x[i])) { if (x.slice(e, e + 2) === ']]') e += 2; if (e >= x.length || x[e] === ' ') { if (!ng || e > i + 1) { chot(e); i = e - 1; } } } else if (!ng && /[,:]/.test(x[i]) && i - bd > 34) chot(e); }
    chot(x.length); for (let i = 1; i < cau.length;) { if (cau[i][1] - cau[i - 1][0] < 52 && (cau[i][1] - cau[i][0] < 24 || cau[i - 1][1] - cau[i - 1][0] < 24)) { cau[i - 1][1] = cau[i][1]; cau.splice(i, 1); } else i++; }
    q.pd = cau.map(([a, b]) => ({ t: luc(a), t1: luc(b), x: x.slice(a, b).trim() })); q.pd.forEach((p, i) => { if (q.pd[i + 1]) p.t1 = q.pd[i + 1].t; }); D.say.push(q); t += 0.26;
  });
  if (canh !== 'lớp') throw new Error(s.id + ': cuối đoạn phải quay lại "cảnh: lớp"');
  s.bot = tron(D.say.length > 1 ? D.say[D.say.length - 1].t - 0.12 : t); t = tron(t + 0.3); s.to = t;
});
D.t1 = t; const NF = Math.round(t * FPS); for (let i = 0; i < NF; i++) { D.mo[i] = D.mo[i] || 0; D.tron[i] = D.tron[i] || 0; }
const mem = (L, k) => L.map((x, i) => (x * 2 + (L[i - 1] || 0) * k + (L[i + 1] || 0) * k) / (2 + 2 * k)); D.mo = mem(D.mo, 0.6).map((x) => +x.toFixed(3)); D.tron = mem(mem(D.tron, 1), 1).map((x) => +x.toFixed(2));

/* ---------- Tiếng: lời + tiếng động nhỏ tự tạo ---------- */
const mix = new Float32Array(Math.ceil((t + 0.1) * SR)); tieng.forEach(([a, w]) => { const o = Math.round(a * SR); for (let i = 0; i < w.length && o + i < mix.length; i++) mix[o + i] += w[i]; });
const chuong = (a, f, d, to) => { const o = Math.round(a * SR); for (let i = 0; i < d * SR && o + i < mix.length; i++) { const u = i / SR; mix[o + i] += Math.sin(2 * Math.PI * f * u) * Math.exp(-u * 7 / d) * Math.min(1, i / 200) * to; } };
keu.forEach(([a, k]) => { if (k === 'ok') { chuong(a, 784, 0.5, 0.09); chuong(a + 0.12, 1047, 0.6, 0.09); chuong(a + 0.24, 1319, 0.8, 0.08); } else if (k === 'no') { chuong(a, 392, 0.4, 0.08); chuong(a + 0.16, 330, 0.5, 0.08); } else if (k === 'vut') { const o = Math.round(a * SR), n = Math.round(0.42 * SR); let lp = 0; for (let i = 0; i < n && o + i < mix.length; i++) { const u = i / n; lp += ((Math.sin(i * 12.9898) * 43758.5453 % 1) - lp) * (0.05 + 0.25 * Math.sin(Math.PI * u)); if (o + i >= 0) mix[o + i] += lp * Math.sin(Math.PI * u) ** 2 * 0.1; } } else chuong(a, 900, 0.09, 0.035); });
/* Nhạc nền tự viết, rất nhỏ: chỉ ở cảnh lớp, đầu mỗi đoạn vào dần, trước câu hỏi nhỏ dần rồi tắt. Bốn hợp âm Đô, La thứ, Pha, Son; nốt gảy ngắn. */
const HOP = [[60, 64, 67, 72], [57, 60, 64, 69], [53, 57, 60, 65], [55, 59, 62, 67]], NHIP = 0.33, MAU = [0, 2, 1, 3, 2, 1, 3, 2];
K.seg.forEach((s) => { for (let n = 0; s.from + n * NHIP < s.to - 0.4; n++) { const a = s.from + n * NHIP, c = D.canh.filter((x) => x.t <= a + 0.05).pop(); if (c && c.x !== 'lớp') continue; const to = Math.min(1, n / 6) * Math.min(1, (s.to - 0.4 - a) / 1.6), h = HOP[(n >> 3) % 4], f = (m) => 440 * 2 ** ((m - 69) / 12); if (n % 8 === 0) chuong(a, f(h[0] - 12), 1.6, 0.02 * to); if (n % 8 !== 5) chuong(a, f(h[MAU[n % 8]]), 0.55, 0.011 * to); } });
const ra = Buffer.alloc(44 + mix.length * 2); ra.write('RIFF', 0); ra.writeUInt32LE(36 + mix.length * 2, 4); ra.write('WAVEfmt ', 8); ra.writeUInt32LE(16, 16); ra.writeUInt16LE(1, 20); ra.writeUInt16LE(1, 22); ra.writeUInt32LE(SR, 24); ra.writeUInt32LE(SR * 2, 28); ra.writeUInt16LE(2, 32); ra.writeUInt16LE(16, 34); ra.write('data', 36); ra.writeUInt32LE(mix.length * 2, 40); mix.forEach((x, i) => ra.writeInt16LE(Math.round(Math.max(-1, Math.min(1, x)) * 32000), 44 + i * 2)); fs.writeFileSync(path.join(tmp, 'tieng.wav'), ra);

/* ---------- Hình ---------- */
const bd = fs.readFileSync(path.join(root, 'src/js/buddy.js'), 'utf8'), lay = (n) => { const i = bd.indexOf(`const ${n} = {`), j = bd.indexOf('\n  };', i); return bd.slice(i, j + 5); };
const beJs = `(()=>{const INK='#1F2430';${lay('BODY')}${lay('P')}${lay('FACE')}window.BE={body:BODY,part:P,face:FACE};})()`;
const LX = process.env.LEXEND || '', phong = LX ? [400, 600, 700].flatMap((w) => [['vietnamese', 'U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9'], ['latin', 'U+0000-00FF,U+2013-2014,U+2026']].map(([k, r]) => `@font-face{font-family:Lexend;font-weight:${w === 400 ? '400 500' : w};unicode-range:${r};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(LX, `lexend-${k}-${w}-normal.woff2`)).toString('base64')})}`)).join('') : (console.log('Chưa đặt LEXEND: dùng phông của máy'), '');
const trang = async (b) => { const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); p.on('pageerror', (e) => { console.error(e.message); process.exit(1); }); await p.setContent(`<style>${phong}body{margin:0}</style><body></body>`); await p.evaluate(() => Promise.all([400, 600, 700].flatMap((w) => ['aBc', 'ệặở'].map((s) => document.fonts.load(`${w} 40px Lexend`, s))))); await p.addScriptTag({ content: beJs + ';window.DU=' + JSON.stringify(D) }); await p.addScriptTag({ path: path.join(__dirname, 'canh.js') }); await p.evaluate(() => window.san); return p; };
(async () => {
  const { chromium } = require('playwright'), b = await chromium.launch();
  if (iA > 0) { const p = await trang(b); const hong = new Set(); for (const x of process.argv[iA + 1].split(',')) try { fs.writeFileSync(path.join(tmp, `k${x}.jpg`), Buffer.from((await p.evaluate((q) => window.anh(q), +x)).split(',')[1], 'base64')); } catch (e) { hong.add(e.message.split('\n')[0]); } hong.forEach((x) => console.log('HỎNG', x)); /* gom mọi bảng quá chữ vào một lượt */ await b.close(); console.log(tmp, 'dài', t.toFixed(1), 'giây', K.seg.map((s) => s.id + ':' + s.from.toFixed(1)).join(' ')); return; }
  const LUONG = 4, dai = Math.ceil(NF / LUONG), phan = [];
  await Promise.all([...Array(LUONG).keys()].map(async (l) => {
    const p = await trang(b), f = path.join(tmp, `p${l}.mp4`), a = l * dai, z = Math.min(NF, a + dai); phan[l] = f; if (a >= z) return;
    const kf = K.seg.map((s) => s.from - a / FPS).filter((x) => x >= 0).map((x) => x.toFixed(3)).join(',') || '0';
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '28', '-tune', 'animation', '-pix_fmt', 'yuv420p', '-force_key_frames', kf, '-threads', '1', f], { stdio: ['pipe', 'inherit', 'inherit'] }), xong = new Promise((r, x) => ff.on('close', (c) => (c ? x(new Error('ffmpeg ' + c)) : r())));
    for (let i = a; i < z; i += 10) { const L = await p.evaluate(([i0, i1, fps]) => { const o = []; for (let j = i0; j < i1; j++) o.push(window.anh(j / fps).split(',')[1]); return o; }, [i, Math.min(z, i + 10), FPS]); for (const x of L) if (!ff.stdin.write(Buffer.from(x, 'base64'))) await new Promise((r) => ff.stdin.once('drain', r)); }
    ff.stdin.end(); await xong;
  }));
  await b.close(); const ds = path.join(tmp, 'ds.txt'), out = path.join(root, 'assets/toeic', K.video + '.mp4'); fs.writeFileSync(ds, phan.filter((f) => fs.existsSync(f)).map((f) => `file '${f}'`).join('\n'));
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', ds, '-i', path.join(tmp, 'tieng.wav'), '-c:v', 'copy', '-c:a', 'aac', '-b:a', '96k', '-shortest', '-movflags', '+faststart', out]);
  /* Ghi mốc giây vào bài học: trang tvideo có src là video này, đoạn cùng mã */
  const DOAN = K.seg.map((s, i) => Object.assign({ cuoi: i === K.seg.length - 1 }, s)).concat(K.lai.map(([a, b]) => { const g = K.seg.find((s) => s.id === b.replace('-', '')); if (!g) throw new Error('dùng lại: không có đoạn ' + b); return { id: a, from: g.from, to: b.endsWith('-') ? g.bot : g.to }; }));
  let n = 0; const dir = path.join(root, 'src/js/data'); fs.readdirSync(dir).filter((f) => /^sessions-toeic-/.test(f)).forEach((f) => { const p = path.join(dir, f), cu = fs.readFileSync(p, 'utf8'); const moi = cu.split(/(?=\{ kind: 'tvideo')/).map((k) => (k.includes(`assets/toeic/${K.video}.mp4`) ? DOAN.reduce((x, s) => x.replace(new RegExp(`(\\{ id: '${s.id}',(?:(?!\\{ id: ')[\\s\\S])*?from: )[\\d.]+, to: [\\d.]+`), (m, a) => { n++; return `${a}${+s.from.toFixed(2)}, to: ${s.cuoi ? 0 : +s.to.toFixed(2)}`; }), k) : k)).join(''); if (moi !== cu) fs.writeFileSync(p, moi); });
  console.log(`${path.relative(root, out)}: ${t.toFixed(1)} giây, ${(fs.statSync(out).size / 1e6).toFixed(1)} MB, ghi mốc ${n}/${DOAN.length} đoạn`);
})();
