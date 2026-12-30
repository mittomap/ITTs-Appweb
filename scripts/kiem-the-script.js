/* build.sh gọi trước khi đóng gói: mọi file nguồn phải có trong danh sách nạp mã src/thu-tu-ma.json.
   Lý do (22/12/2026): gộp main bị xung đột mà "lấy bản nào cũng được" thì rơi mất dòng của thread khác: admin mất src/admin/assist.js nên mục Thư viện kiến thức trợ lý hiện nhầm trang Tổng quan, app mất soan-noi.js.
   - "quanTri" thiếu file trong src/admin/ thì tự thêm (trước studio.js; man-qt.js, mentor-qt.js trước admin.js; thứ tự các file khác không quan trọng).
   - "app" thiếu file trong src/js/ thì dừng build, vì thứ tự nạp do người viết quyết định. */
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..'), F = path.join(R, 'src/thu-tu-ma.json');
const ls = (d) => fs.readdirSync(path.join(R, d)).filter((f) => f.endsWith('.js')).map((f) => d + '/' + f), dung = (m) => { console.error(m); process.exit(1); };
let D; try { D = JSON.parse(fs.readFileSync(F, 'utf8')); } catch (e) { dung('src/thu-tu-ma.json hỏng (còn dấu xung đột?): ' + e.message); }
const lost = ls('src/admin').filter((f) => !/flag-(mentor|standalone)\.js$/.test(f) && !D.quanTri.includes(f));
lost.forEach((f) => { const truoc = /\/(man|mentor)-qt\.js$/.test(f) ? 'src/admin/admin.js' : 'src/admin/studio.js', i = D.quanTri.indexOf(truoc); D.quanTri.splice(i < 0 ? D.quanTri.length : i, 0, f); }); /* admin.js gọi phần vẽ trong man-qt.js, phần Mentor trong mentor-qt.js nên hai file này phải đứng trước */
if (lost.length) { fs.writeFileSync(F, JSON.stringify(D, null, 1) + '\n'); console.log('src/thu-tu-ma.json: thêm lại ' + lost.join(', ')); }
const miss = [...ls('src/js'), ...ls('src/js/data'), ...ls('src/js/views')].filter((f) => !D.app.includes(f)), thua = [...D.app, ...D.quanTri].filter((f, i, L) => !fs.existsSync(path.join(R, f)) || L.indexOf(f) !== i);
if (miss.length) dung('src/thu-tu-ma.json thiếu: ' + miss.join(', ') + '\nGộp main làm rơi dòng này: lấy lại đúng chỗ từ `git show origin/main:src/thu-tu-ma.json`, hoặc thêm dòng nếu là file mới.');
if (thua.length) dung('src/thu-tu-ma.json ghi file không có hoặc ghi hai lần: ' + thua.join(', '));
