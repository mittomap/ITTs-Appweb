/* build.sh gọi trước khi đóng gói: mọi file nguồn phải có thẻ <script> trong trang nạp nó.
   Lý do (22/12/2026): dev.html và admin.html vừa có phần viết tay (danh sách file) vừa có số phiên bản tự đổi. Gộp main bị xung đột mà "lấy bản nào cũng được" thì rơi mất dòng
   của thread khác: admin mất src/admin/assist.js nên mục Thư viện kiến thức trợ lý hiện nhầm trang Tổng quan, app mất afi-demo.js, soan-noi.js.
   - admin.html thiếu file trong src/admin/ thì tự thêm (trước studio.js; thứ tự các file này không quan trọng).
   - dev.html thiếu file trong src/js/ thì dừng build, vì thứ tự nạp do người viết quyết định. */
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..');
const ls = (d) => fs.readdirSync(path.join(R, d)).filter((f) => f.endsWith('.js')).map((f) => d + '/' + f);
const read = (f) => fs.readFileSync(path.join(R, f), 'utf8'), has = (h, f) => h.includes('src="' + f + '?') || h.includes('src="' + f + '"');
let adm = read('admin.html'); const v = (adm.match(/admin\.js\?v=(\d+)/) || [])[1] || '1';
const lost = ls('src/admin').filter((f) => !/flag-(mentor|standalone)\.js$/.test(f) && !has(adm, f));
if (lost.includes('src/admin/man-qt.js')) { lost.splice(lost.indexOf('src/admin/man-qt.js'), 1); adm = adm.replace(/(<script src="src\/admin\/admin\.js)/, '<script src="src/admin/man-qt.js?v=' + v + '"></script>\n$1'); fs.writeFileSync(path.join(R, 'admin.html'), adm); } /* admin.js gọi phần vẽ ngay khi nạp nên man-qt.js phải đứng trước */
if (lost.length) { adm = adm.replace(/(<script src="src\/admin\/studio\.js)/, lost.map((f) => `<script src="${f}?v=${v}"></script>\n`).join('') + '$1'); fs.writeFileSync(path.join(R, 'admin.html'), adm); console.log('admin.html: thêm lại ' + lost.join(', ')); }
const dev = read('dev.html'), miss = [].concat(ls('src/js'), ls('src/js/data'), ls('src/js/views')).filter((f) => !has(dev, f));
if (/^(<<<<<<<|>>>>>>>)/m.test(dev + '\n' + adm)) { console.error('dev.html hoặc admin.html còn dấu xung đột'); process.exit(1); }
if (miss.length) { console.error('dev.html thiếu thẻ <script> cho: ' + miss.join(', ') + '\nGộp main làm rơi dòng này: lấy lại đúng chỗ từ `git show origin/main:dev.html | grep script`, hoặc thêm dòng nếu là file mới.'); process.exit(1); }
