/* Gợi ý việc kèm theo từ những file vừa đổi (so với origin/main), theo docs/checklist-dong-bo.md.
   Chạy trước khi báo xong: node scripts/viec-kem-theo.js   (hoặc node scripts/viec-kem-theo.js <commit gốc>)
   Chỉ là lời nhắc: vẫn đọc bảng trong docs/checklist-dong-bo.md, máy không biết hết ý của thay đổi. */
const { execSync } = require('child_process');
const base = process.argv[2] || (() => { try { return execSync('git merge-base HEAD origin/main', { encoding: 'utf8' }).trim(); } catch (e) { return 'HEAD~1'; } })();
const files = execSync(`git diff --name-only ${base}`, { encoding: 'utf8' }).split('\n').concat(execSync('git ls-files -o --exclude-standard', { encoding: 'utf8' }).split('\n')).filter(Boolean)
  .filter((f) => !/^(dist\/|index\.html$|mentor\.html$|version\.json$|huong-dan\/|src\/js\/data\/guidebook-shots\.js$)/.test(f));
const RULES = [
  [/examreg|thi\.gs$/, 'Đăng ký thi: node scripts/dang-ky-thi-test.js; đổi thông tin thu thập, thời gian giữ thì sửa chính sách bảo mật trên web (src/noi-dung.json mục s3); docs/luong/dang-ky-thi.md'],
  [/^src\/js\/views\/|^src\/css\/app\.css$|^src\/js\/(app|util|tour|bubble|buddy|tutor)\.js$/, 'Giao diện học viên: tour (data-tour-at, A.TOUR), mẹo lần đầu, Sổ tay ảnh chụp lại, ảnh máy tính + điện thoại, người duyệt độc lập, mọi loại học viên; mục "Web giới thiệu" (ảnh, chữ, clip minh họa quay lại bằng record-clips.js bên repo web)'],
  [/^src\/admin\//, 'Admin / Cổng Mentor: tour quản trị, Hướng dẫn sử dụng, Sổ tay ảnh admin, nháp cũ mở được, đăng artifact admin'],
  [/assist|hoi\.gs$|^src\/js\/data\/(settings|goal|courses|guidebook)\.js$/, 'Trợ lý bé đọc dữ liệu này: node scripts/assist-test.js (trả lời sai = 0), assist-nut-test.js (nút mở đúng kỳ thi), assist-mo-test.js (báo đúng trang đã mở hay chưa); docs/luong/tro-ly-be.md'],
  [/^src\/js\/dialog\.js$|^next\/man\/mentor\/|toast/, 'Thông báo / hộp báo / Hỏi Mentor: luồng chính còn bấm được (vào phòng Mentor, nộp bài, thanh toán); smoke "bấm Vào phòng"'],
  [/^src\/js\/data\/settings\.js$|^src\/js\/content\.js$/, 'Chữ / cài đặt mới: ô sửa trong src/admin/admin.js, KEYS của content.js, nháp cũ tự điền mặc định; giọng văn docs/10 mục 19'],
  [/^src\/js\/account\.js$|^src\/js\/views\/(checkout|modules)\.js$/, 'Giá / gói / Early bird: chỉ sửa ở admin › Bán hàng › Bảng giá, chữ dùng biến; sau khi đẩy: đồng bộ web (dong-bo-app.yml) rồi kiem-tra-seo.js, kiem-tra-fanpage.js bên repo web; ảnh og dựng lại'],
  [/CONTACT|contact/i, 'Liên hệ: grep số cũ cả hai repo; web tự theo sau đồng bộ; fanpage (thông tin trang, nút CTA, bài hẹn giờ)'],
  [/^src\/js\/(routes|app)\.js$/, 'URL / route: node scripts/url-test.js; repo web có dùng route này không (sync-from-app.js, record-clips.js, link Mở app)'],
  [/^src\/js\/data\/(courses|roadmap|syllabus|sessions|practice|mock|vstep)/, 'Nội dung khóa / đề: node scripts/check-sessions.js; số khóa, buổi, đề trên web và fanpage (đừng ghi số tay)'],
  [/^src\/admin\/admin\.css$/, 'admin.css: repo web chép file này, kiểm Quản trị web (kiem-tra.js kiểu dáng qt-)'],
  [/(^|\/)afi\.(js|gs)$|^src\/js\/views\/checkout\.js$|^scripts\/apps-script\/mentor\.gs$/, 'Tài trợ thành viên: node scripts/afi-test.js; docs/luong/afi.md; máy chủ mã tài trợ nằm ở repo web: docs/luong/tai-tro.md'],
  [/^scripts\/apps-script\//, 'mentor.gs: workflow apps-script.yml tự đẩy; docs/07, 08'],
  [/^(src\/thu-tu-ma\.json|scripts\/build\.sh)$|^src\/.*\.js$/, 'Thêm / bỏ file: thứ tự nạp trong src/thu-tu-ma.json, file luồng trong docs/luong/ (docs/00, CLAUDE.md nếu đổi luồng, file chung), danh sách file artifact (docs/03 mục 5)'],
];
const hit = new Map();
for (const f of files) for (const [re, msg] of RULES) if (re.test(f)) { if (!hit.has(msg)) hit.set(msg, []); hit.get(msg).push(f); }
console.log(`${files.length} file đổi so với ${base.slice(0, 8)}.\nLuôn làm: kéo main, build.sh, smoke-test.js, đẩy main, scripts/dua-len-pages.sh, artifact, docs/ (liệt kê file docs đã sửa), mục "Web giới thiệu" trong báo cáo.`);
if (!files.some((f) => /^docs\//.test(f))) console.log('! Chưa sửa file docs/ nào: thêm tính năng thì cập nhật docs/02, 03, 04.');
for (const [msg, fs] of hit) console.log('- ' + msg + '\n    (' + fs.slice(0, 4).join(', ') + (fs.length > 4 ? ', …' : '') + ')');
require('./so-do-test.js').doi(process.argv[2]);
console.log('- TRƯỚC KHI BÁO XONG: node scripts/dong-bo-test.js --chat, rồi rà cột "Phải tự rà" của bảng đầu docs/checklist-dong-bo.md (đổi một nơi thì mọi nơi đổi theo)');
console.log('Tin báo xong có mục có mục "Đã đồng bộ kèm theo" (việc kèm đã tự làm). Bảng đầy đủ: docs/checklist-dong-bo.md');
