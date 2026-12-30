/* Chép chữ chân trang từ web giới thiệu (repo web đặt cạnh, đã chạy build.js) vào bản dự phòng của app: src/js/data/chan-trang.js
   node scripts/chan-trang-chep.js [../itts-app-web-info]        --xem: chỉ báo có lệch không (mã thoát 1 nếu lệch) */
const fs = require('fs'), path = require('path');
const F = path.join(__dirname, '../src/js/data/chan-trang.js'), xem = process.argv.includes('--xem');
const W = path.resolve(process.argv.slice(2).find((x) => !x.startsWith('--')) || path.join(__dirname, '../../itts-app-web-info'), 'assets/data/chan-trang.json');
if (!fs.existsSync(W)) { console.log('Bỏ qua: không thấy ' + W); process.exit(0); }
const cu = fs.readFileSync(F, 'utf8'), D = JSON.parse(fs.readFileSync(W, 'utf8'));
const moi = cu.replace(/A\.CHAN_TRANG = \{[\s\S]*?\};\n\}\)/, () => 'A.CHAN_TRANG = ' + JSON.stringify(D, null, 2).replace(/\n/g, '\n  ') + ';\n})');
if (moi === cu) console.log('✓ Chân trang app khớp web');
else if (xem) { console.log('✗ Chân trang dự phòng của app khác web: chạy node scripts/chan-trang-chep.js'); process.exit(1); }
else { fs.writeFileSync(F, moi); console.log('Đã chép chân trang từ web vào src/js/data/chan-trang.js, chạy build.sh'); }
