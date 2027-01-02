/* Một bộ icon nét chung (docs/10 mục 94, anh 02/01/2027): mọi icon lấy từ A.icon, hình là Tabler qua react-icons theo bảng src/icon-bang.json.
   Báo khi: mã vẽ tay một icon khung 24x24, gọi tên icon không có, lấy icon từ nhóm khác của react-icons, hay nét ở goal-calc.js lệch bộ chung. Chỉ đọc file, dưới 1 giây. */
const fs = require('fs'), path = require('path'), G = path.join(__dirname, '..'), doc = (f) => fs.readFileSync(path.join(G, f), 'utf8'), sai = [];
const SINH = /^src\/(js\/(man-react|man-sau|react-nen|icon-net|mentorq)|js\/views\/mentor|admin\/(man-qt|mentor-qt))\.js$|^src\/js\/(content-|data\/sessions)/;
/* Hình minh họa nhiều màu, logo hãng: không thuộc bộ icon nét */
const DE = { 'src/js/util.js': 2 /* khuôn vẽ A.icon, logo Facebook */, 'src/js/streak.js': 1 /* ngọn lửa hai màu */, 'src/js/goal-calc.js': 1 /* khuôn A.knIcon, nét do goi-icon.mjs ghi */ };
const cay = (d) => fs.readdirSync(path.join(G, d), { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? cay(d + '/' + e.name) : [d + '/' + e.name]));
const F = [...cay('src/js'), ...cay('src/admin'), ...cay('next/man'), ...cay('next/thanh-phan')].filter((f) => /\.(js|tsx?)$/.test(f) && !SINH.test(f));
const BANG = JSON.parse(doc('src/icon-bang.json')), w = {}; new Function('window', doc('src/js/icon-net.js'))(w);
const NET = w.App.NET, CO = new Set([...Object.keys(NET), 'ear', 'fb', 'zalo']);
for (const k of Object.keys(BANG)) { if (!NET[k]) sai.push(`icon-net.js thiếu ${k}: chạy build.sh`); if (!/^Tb[A-Z]/.test(BANG[k])) sai.push(`icon-bang.json: ${k} phải lấy từ nhóm Tabler (Tb...)`); }
for (const f of F) {
  const t = doc(f), n = (t.match(/viewBox="0 0 24 24"|viewBox: '0 0 24 24'/g) || []).length;
  if (n > (DE[f] || 0)) sai.push(`${f}: ${n} hình 24x24 vẽ tay, dùng A.icon hoặc <Icon ve> (thêm icon ở src/icon-bang.json)`);
  for (const m of t.matchAll(/A\.icon\.(\w+)|<Icon ve="(\w+)"/g)) if (!CO.has(m[1] || m[2])) sai.push(`${f}: không có icon "${m[1] || m[2]}"`);
  if (/\bQt\.SVG\b/.test(t)) sai.push(`${f}: Qt.SVG đã bỏ, dùng A.icon`);
  for (const m of t.matchAll(/from 'react-icons(\/\w+)?'/g)) if (m[1] && !(m[1] === '/fc' && f === 'next/man/hoi-mentor/CachDung.tsx')) sai.push(`${f}: lấy icon thẳng từ react-icons${m[1]}, phải qua bảng chung`);
}
const kn = (doc('src/js/goal-calc.js').match(/^  const KNI = .*$/m) || [''])[0];
for (const k of ['lich', 'timer', 'speed', 'layers', 'giaoVien']) if (!kn.includes(NET[k].split('|').map((d) => `<path d="${d}"/>`).join(''))) sai.push(`goal-calc.js: hình ${k} lệch bộ chung, chạy build.sh`);
console.log(sai.length ? 'LỖI  ' + sai.join('\nLỖI  ') : `ok   ${Object.keys(NET).length} icon một bộ Tabler, ${F.length} file không có icon vẽ tay`); process.exit(sai.length ? 1 : 0);
