/* Dung lượng trang app trên GitHub Pages (anh dặn 28/12/2026: "cẩn thận dung lượng github"). GitHub cho tối đa 1024 MB mỗi trang.
   Chạy: node scripts/dung-luong.js        in số đo; từ 900 MB thì thoát mã 1.
   Dùng ở: scripts/olms/chay.sh (lượt kéo OLMS mỗi sáng tự dừng, không đẩy), scripts/dong-bo-test.js. */
const fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '..'), HAN = 900, BAO = 850;
const do_ = () => {
  const L = require('child_process').execSync('git ls-files -z --cached --others --exclude-standard', { cwd: ROOT, maxBuffer: 1 << 27 }).toString().split('\0').filter(Boolean), nhom = {}; let t = 0;
  new Set(L).forEach((f) => { let n; try { n = fs.statSync(path.join(ROOT, f)).size; } catch (e) { return; } const k = f.startsWith('assets/') ? f.split('/').slice(0, 2).join('/') : f.split('/')[0]; nhom[k] = (nhom[k] || 0) + n; t += n; });
  return { mb: Math.round(t / 1048576), nhom: Object.entries(nhom).map(([k, n]) => [k, Math.round(n / 1048576)]).sort((a, b) => b[1] - a[1]).slice(0, 5) };
};
module.exports = { do_, HAN, BAO };
if (require.main === module) {
  const { mb, nhom } = do_(); console.log(`Trang app nặng ${mb} MB trên 1024 MB (${nhom.map(([k, n]) => k + ' ' + n).join(', ')}).`);
  if (mb >= HAN) { console.log(`Quá ngưỡng ${HAN} MB: chuyển assets/olms/ sang kho riêng trước khi thêm ảnh, file nghe (docs/04, dòng 14).`); process.exit(1); }
  if (mb >= BAO) console.log(`Sắp tới ngưỡng ${HAN} MB: nên chuyển assets/olms/ sang kho riêng.`);
}
