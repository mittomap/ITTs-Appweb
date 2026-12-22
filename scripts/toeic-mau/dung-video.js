/* Dựng video MẪU cho bài TOEIC 450: Buổi 1 (assets/toeic/mau-tu-loai.mp4), Buổi 3 (assets/toeic/mau-mao-tu.mp4): các trang chữ, không có tiếng, chỉ để thử bài video tương tác
   khi chưa có video YouTube thật. Có video thật thì dán link trong trình soạn, không cần chạy file này.
   Chạy: node scripts/toeic-mau/dung-video.js [mau-tu-loai | mau-mao-tu] (cần Playwright, ffmpeg). Mốc giây in ra phải khớp segs trong src/js/data/sessions-toeic-450.js. */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const root = path.join(__dirname, '../..'), out = path.join(root, 'assets/toeic'), tmp = fs.mkdtempSync('/tmp/toeic-');
const m = (t, c) => `<b class="${c}">${t}</b>`;
/* [mã đoạn, số giây, tiêu đề, các dòng hiện lần lượt] */
const SETS = { 'mau-tu-loai': ['Buổi 1 · Từ loại theo vị trí', [
  ['d1', 14, 'Mỗi từ loại có một chỗ đứng', ['Một câu cơ bản: <i>ai</i> + <i>làm gì</i> + <i>cái gì</i>', `${m('The manager', 'n')} ${m('signed', 'v')} ${m('the contract', 'n')}.`, `${m('Danh từ', 'n')} đứng đầu câu và đứng sau động từ. ${m('Động từ', 'v')} đứng giữa.`]],
  ['d2a', 10, 'Vì sao không dùng động từ ở đây?', [`Cụm bắt đầu bằng <i>the</i> cần một ${m('danh từ', 'n')}, có thể có ${m('tính từ', 'a')} đứng trước.`, `the ${m('manager', 'n')} ✓ &nbsp;&nbsp; the ${m('manage', 'v')} ✗`]],
  ['d2b', 10, 'Vì sao không dùng tính từ ở đây?', ['Tính từ cần một danh từ đứng ngay sau nó.', `the ${m('managerial', 'a')} ${m('team', 'n')} ✓ &nbsp;&nbsp; the ${m('managerial', 'a')} signed ✗`]],
  ['d3', 14, 'Tính từ đứng trước danh từ', [`a ${m('successful', 'a')} ${m('meeting', 'n')}`, `Thấy <i>a / an / the + ___ + danh từ</i> thì chỗ trống cần ${m('tính từ', 'a')}.`, 'Đuôi hay gặp của tính từ: -ful, -ive, -al, -able']],
  ['d3x', 10, 'Xem lại: tìm danh từ đứng sau chỗ trống', [`We had a very ___ ${m('meeting', 'n')}.`, `Có danh từ <i>meeting</i> ngay sau, nên chỗ trống là ${m('tính từ', 'a')}: successful`]],
  ['d4', 14, 'Trạng từ đi với động từ', [`She ${m('checks', 'v')} the report ${m('carefully', 'r')}.`, `Trạng từ nói rõ việc được làm <i>như thế nào</i>.`, `Cách tạo hay gặp: tính từ + <i>ly</i> (careful → careful${m('ly', 'r')})`]],
  ['d5', 12, 'Ba câu hỏi trước khi chọn đáp án', [`1. Ngay sau chỗ trống có danh từ? Chọn ${m('tính từ', 'a')}`, `2. Không có, phía trước là the, a, an? Chọn ${m('danh từ', 'n')}`, `3. Từ cần điền nói rõ cách làm? Chọn ${m('trạng từ', 'r')}`]]
]], 'mau-mao-tu': ['Buổi 3 · Danh từ và mạo từ', [
  ['e1', 12, 'Lần đầu nhắc tới: a / an. Nhắc lại: the', [`I bought ${m('a printer', 'n')} last week.`, `${m('The printer', 'n')} is very fast.`, 'Lần đầu người nghe chưa biết máy in nào. Lần sau cả hai đã biết.']],
  ['e2', 10, 'Xem lại: a hay an?', [`${m('an', 'a')} office, ${m('an', 'a')} hour: âm đầu là nguyên âm.`, `${m('a', 'n')} report, ${m('a', 'n')} uniform: âm đầu là phụ âm. Nghe âm đọc, không nhìn chữ cái.`]],
  ['e3', 12, 'Danh từ không đếm được', [`${m('information', 'n')}, ${m('equipment', 'n')}, ${m('advice', 'n')}`, 'Không đi với a / an, không thêm -s.', `We need ${m('some information', 'n')} about the order.`]],
  ['e5', 8, 'Tóm tắt', ['1. Đếm được số ít: luôn cần a, an, the hoặc my, this...', '2. Không đếm được: không dùng a, an, không thêm -s']]
]] };
const NAME = process.argv[2] || 'mau-tu-loai', [FOOT, P] = SETS[NAME];
const html = (p, k) => `<html><style>@import url('https://fonts.googleapis.com/css2?family=Lexend:wght@400;600;700');*{box-sizing:border-box}body{margin:0;width:1280px;height:720px;background:#FBF7F2;font-family:Lexend,'DejaVu Sans',sans-serif;color:#12151C;padding:84px 96px;display:flex;flex-direction:column;gap:38px}
h1{font-size:50px;margin:0 0 8px;line-height:1.2}p{font-size:37px;line-height:1.45;margin:0}.off{visibility:hidden}i{font-style:normal;font-weight:600}b{padding:2px 14px;border-radius:12px;white-space:nowrap}.n{background:#DCEBFF;color:#1D4ED8}.v{background:#FDE3E3;color:#B4141F}.a{background:#E3F7EA;color:#11703F}.r{background:#F1EAFD;color:#5B2DB3}
footer{position:absolute;left:96px;bottom:40px;font-size:22px;color:#646B79}</style><body><h1>${p[2]}</h1>${p[3].map((x, i) => `<p class="${i < k ? '' : 'off'}">${x}</p>`).join('')}<footer>TOEIC 450 · ${FOOT} · Video mẫu, chưa có tiếng</footer></body></html>`;
(async () => {
  const b = await chromium.launch(), pg = await b.newPage({ viewport: { width: 1280, height: 720 } }); let list = '', t = 0, n = 0;
  for (const p of P) { const L = p[3].length; for (let k = 1; k <= L; k++) { await pg.setContent(html(p, k), { waitUntil: 'networkidle' }); await pg.evaluate(() => document.fonts.ready); const f = path.join(tmp, 'f' + n++ + '.png'); await pg.screenshot({ path: f }); const d = k < L ? 2.5 : p[1] - 2.5 * (L - 1); list += `file '${f}'\nduration ${d}\n`; if (p === P[P.length - 1] && k === L) list += `file '${f}'\n`; } console.log(p[0], t, t + p[1]); t += p[1]; }
  await b.close(); fs.writeFileSync(path.join(tmp, 'l.txt'), list); fs.mkdirSync(out, { recursive: true });
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(tmp, 'l.txt'), '-vf', 'fps=10,format=yuv420p', '-t', String(t), '-c:v', 'libx264', '-preset', 'slow', '-crf', '24', '-g', '20', '-movflags', '+faststart', path.join(out, NAME + '.mp4')]);
  fs.rmSync(tmp, { recursive: true });
})();
