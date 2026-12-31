/* Tên lớp trạng thái (cur, on, ok, sel...) gắn vào nhiều thành phần, nên không được có kiểu bố cục đứng một mình trong CSS:
   hộp chương trình từng đặt ".cur{display:flex...}" làm ô trống đang chọn ở dạng Điền từ rớt xuống dòng riêng (24/12/2026).
   Hộp mới thì đặt tên có đuôi riêng (vd .cur-box). Chỉ đọc file, dưới 1 giây. */
const fs = require('fs'), path = require('path'), G = path.join(__dirname, '..');
const TT = 'cur on ok no done good bad sel open off err now sai dung chon act pop lock miss gap dich cho xong'.split(' ');
const css = fs.readFileSync(path.join(G, 'src/css/app.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\([^(){}]*\)/g, ''), sai = [];
for (const m of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) for (const s of m[1].split(',')) {
  const k = (s.trim().match(/^\.([a-z][\w-]*)$/) || [])[1];
  if (TT.includes(k) && /(^|;)\s*(display|flex|flex-direction|position|gap|width|height|padding|margin|text-align)\s*:/.test(m[2])) sai.push(`.${k}{${m[2].trim().slice(0, 70)}}`);
}
/* Thanh cuộn: một quy tắc chung trong app.css, khung riêng không được đặt lại (anh 28/12/2026; docs/10 "Thanh cuộn") */
let chung = 0;
for (const f of ['src/css/app.css', 'src/admin/admin.css', 'src/admin/studio.css']) {
  const t = fs.readFileSync(path.join(G, f), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  for (const m of t.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const k = m[1].trim(); if (/^(\*|(html)?::-webkit-scrollbar(-\w+)?(:hover)?)$/.test(k)) { chung++; continue; }
    if (/scrollbar-width:\s*(thin|auto)|scrollbar-color/.test(m[2]) || (/::-webkit-scrollbar(-thumb)?(:hover)?(,|$)/.test(k) && !/display:\s*none/.test(m[2]))) sai.push(`${f}: thanh cuộn đặt riêng ở ${k.slice(-70)}`);
  }
}
if (chung < 5) sai.push('app.css mất quy tắc thanh cuộn chung');
/* Phông chữ (docs/10 mục 69): Plus Jakarta Sans ở cả hai chỗ tải, không quay lại phông cũ, không tải nét 400, 500, 600, giữ phần nới dấu cách */
const doc = (f) => fs.readFileSync(path.join(G, f), 'utf8');
for (const f of ['scripts/khung.js', 'next/thanh-phan/goi.tsx']) {
  const L = doc(f).match(/fonts\.googleapis\.com\/css2\?[^"'&]*/g) || [];
  if (!L.length || L.some((x) => !x.endsWith('family=Plus+Jakarta+Sans:wght@560;700;800'))) sai.push(`${f}: link tải phông phải là Plus Jakarta Sans nét 560;700;800`);
}
for (const f of ['src/css/app.css', 'scripts/trang-tinh.js', 'src/js/hop-dong.js', 'scripts/be-giang/tai-lieu.js']) if (!/\*\{[^}]*word-spacing:\.07em/.test(doc(f))) sai.push(`${f}: mất phần nới dấu cách của Plus Jakarta Sans`);
for (const d of ['src/js', 'src/js/views', 'src/css', 'src/admin', 'next/thanh-phan', 'next/man/mentor']) for (const f of fs.readdirSync(path.join(G, d))) if (/\.(js|css|tsx?)$/.test(f) && /lexend/i.test(doc(d + '/' + f))) sai.push(`${d}/${f}: còn phông cũ Lexend`);
/* Nền sau bé để trơn: anh bỏ họa tiết hạt dâu, lát cam, tim (docs/10 mục 35) */
if (css.includes('--bdm')) sai.push('app.css có lại họa tiết sau bé (--bdm)');
if (css.length < 1e5) sai.push('không đọc được app.css');
sai.forEach((x) => console.log('FAIL', x)); if (sai.length) process.exit(1); console.log('ok tên lớp chung');
