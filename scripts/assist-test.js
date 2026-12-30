/* Chấm Trợ lý bé bằng bộ câu hỏi mẫu (scripts/fixtures/assist-cau-hoi.json, người khác soạn, không nhìn kho). Quan trọng nhất: KHÔNG trả lời sai (mục human luôn mời gặp tư vấn viên nên tính là chuyển người).
   python3 scripts/may-chu.py & node scripts/assist-test.js [--chi-tiet] [--file <đường dẫn>]. Đạt khi: trả lời sai = 0, câu trong phạm vi được giúp (đúng ngay hoặc có trong gợi ý) từ 85%. */
const { chromium } = require('./chu-thuong.js'), fs = require('fs'), path = require('path');
const arg = (n) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : ''; };
const file = arg('--file') || path.join(__dirname, 'fixtures/assist-cau-hoi.json'), S = JSON.parse(fs.readFileSync(file, 'utf8')), full = process.argv.includes('--chi-tiet'), [f0, f1] = (arg('--doan') || '0,9999').split(',').map(Number);
(async () => {
  const b = await chromium.launch(), p = await b.newPage(); let err = 0; p.on('pageerror', (e) => { err++; console.log('LỖI TRANG', e.message); });
  await p.goto((process.env.URL || 'http://localhost:8765') + '/dev.html'); await p.waitForFunction(() => window.App && App.assistReply);
  /* Bản lưu trước 30/12/2026 (còn Sổ tay bằng ảnh): cách hỏi tự thêm phải theo sang câu hd-..., nút trỏ Sổ tay phải gỡ */
  const cu = await p.evaluate(() => { const A = window.App, v = JSON.parse(JSON.stringify(A.ASSIST)); v.faq = v.faq.filter((f) => !/^hd-/.test(f.id)); v.faq.find((f) => f.id === 'huong-dan').go = 'so-tay'; v.guide = { 'luyen-tap': 'chỗ ôn kỹ năng lẻ' }; v.more = Object.assign({}, v.more, { 'hd-tien-do': 'coi bảng thành tích' }); v.btn.huongDan = 'x';
    const r = A.contentFill('ASSIST', v, undefined, 1), k = (id) => (r.faq.find((f) => f.id === id) || {}).k || '', sai = []; if (!/chỗ ôn kỹ năng lẻ/.test(k('hd-luyen-tap'))) sai.push('mất cách hỏi ở guide'); if (!/coi bảng thành tích/.test(k('hd-tien-do'))) sai.push('mất cách hỏi ở more'); if (r.guide || r.btn.huongDan || r.more['hd-tien-do'] || r.faq.some((f) => /(^|[ ,])so-tay/.test(f.go || ''))) sai.push('còn dữ liệu Sổ tay'); return sai; });
  if (cu.length) { err++; console.log('LỖI bản lưu cũ: ' + cu.join('; ')); }
  const Q = S.slice(f0, f1), R = await p.evaluate((L) => L.map((q) => App.assistReply(q)), Q.map((x) => x.q)); await b.close();
  const n = { dung: 0, goiy: 0, chuyen: 0, sai: 0, trong: 0, ngoai: 0, chan: 0, chonNgoai: 0 }, out = [];
  Q.forEach((x, i) => { const r = R[i], ok = (id) => (x.ok || []).includes(id), inn = x.loai === 'trong';
    let k; if (inn) { n.trong++; k = r.id ? (ok(r.id) ? 'dung' : 'sai') : (r.pick || []).some(ok) ? 'goiy' : 'chuyen'; } else { n.ngoai++; k = r.id ? (ok(r.id) || r.human ? 'chan' : 'sai') : r.pick ? 'chonNgoai' : 'chan'; }
    n[k]++; if (k === 'sai' || full && k !== 'dung' && k !== 'chan') out.push(`${k.toUpperCase()}\t${x.q}\t-> ${r.id || (r.pick || []).join(', ') || r.kind}\t(đúng: ${(x.ok || []).join(', ') || 'chuyển người'})`); });
  console.log(out.join('\n')); const help = (n.dung + n.goiy) / (n.trong || 1);
  console.log(`Trong phạm vi ${n.trong}: đúng ngay ${n.dung}, có trong gợi ý ${n.goiy}, chuyển người ${n.chuyen}. Ngoài phạm vi ${n.ngoai}: chuyển đúng ${n.chan}, đưa gợi ý ${n.chonNgoai}. TRẢ LỜI SAI: ${n.sai}. Được giúp ${(help * 100).toFixed(0)}%.`);
  process.exit(err || n.sai || help < .85 ? 1 : 0);
})();
