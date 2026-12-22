/* Chặn câu chữ đã bị loại quay lại (docs/12-cach-viet-cau-chu.md). Không cần trình duyệt, chạy dưới 2 giây:
     node scripts/cau-chu-test.js
   Đọc mọi chuỗi trong src/ (bỏ bài học, đề, chú thích code, cặp câu cũ → câu mới). Repo web dùng chung danh sách này qua module.exports. */
const fs = require('fs'), path = require('path');
/* [mẫu, viết lại thế nào] */
const CAM = [
  [/(chưa |không |cho |để )kịp hạn|sát hạn (thi|bạn)/i, 'nói rõ "kịp ngày bạn cần", "chưa kịp trong 3 tháng"'],
  [/kịp hơn/i, 'nói việc cần làm: "Để kịp ngày bạn cần, bạn có thể tăng giờ học mỗi ngày"'],
  [/mua dài/i, '"mua nhiều tháng thì mỗi tháng rẻ hơn"'],
  [/gói[^.]{0,24} mở (cả|mọi)/i, '"bạn học được cả lộ trình"'],
  [/gói[^.,]{0,16} học được (cả|mọi)/i, 'gói không tự học: "Với gói tháng, bạn học được cả lộ trình"'],
  [/vừa trình độ|nhịp vừa sức/i, '"hợp với trình độ", "học vừa sức"'],
  [/cần đầu ra nào|nâng đầu ra/i, '"cần đạt mức nào", "chọn mục tiêu cao hơn"'],
  [/đường (nhanh|rút gọn)/i, '"lộ trình rút gọn"'],
  [/app khuyến nghị/i, '"app gợi ý"'],
  [/được tư vấn trước/i, '"Hỏi tư vấn trước"'],
  [/một hạn chung|vào hạn đang có/i, '"dùng chung một thời hạn", "cộng tiếp vào thời hạn đang có"'],
  [/^đã chép tóm tắt/i, '"Bạn dán tin nhắn này vào Zalo nhé"'],
  [/đậu mục tiêu/i, '"đạt mục tiêu"'],
  [/không ép mua/i, '"không bắt buộc phải mua"'],
  [/giảm thêm giảm|thêm giảm thêm/i, '"mức giảm tăng thêm {buoc}%"'],
  [/trông thế nào/i, '"diễn ra thế nào"']
];
const BO = /sessions-|data\/(practice|mocks|vocab|phrases|shadow|syllabus|chu-cu|guidebook-shots)|\/lib\//;
/* Chuỗi trong nháy và chữ giữa hai thẻ; bỏ chú thích */
const chuoi = (s) => s.replace(/\/\*[\s\S]*?\*\//g, (x) => x.replace(/[^\n]/g, ' ')).split('\n').flatMap((l, i) => (l.match(/'(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*"|`(?:[^`\\]|\\.)*`|>[^<>`]+</g) || []).map((x) => [i + 1, x.slice(1, -1)]));
const soat = (t) => CAM.filter(([re]) => re.test(t.trim())).map(([, sua]) => sua);
module.exports = { CAM, soat };
if (require.main === module) {
  const ROOT = path.join(__dirname, '..'), files = [];
  const di = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach((e) => { const p = path.join(d, e.name); if (e.isDirectory()) di(p); else if (/\.js$/.test(p) && !BO.test(p.replace(/\\/g, '/'))) files.push(p); });
  di(path.join(ROOT, 'src'));
  let loi = 0;
  /* dev.html hay bị xung đột khi gộp main: thiếu tệp này thì bản nháp cũ vẫn hiện câu cũ */
  if (!/data\/chu-cu\.js/.test(fs.readFileSync(path.join(ROOT, 'dev.html'), 'utf8'))) { loi++; console.log('FAIL dev.html thiếu <script src="src/js/data/chu-cu.js"> (đặt sau settings.js)'); }
  files.forEach((f) => chuoi(fs.readFileSync(f, 'utf8')).forEach(([n, t]) => {
    /* content.js giữ câu cũ để đổi bản nháp cũ sang câu mới */
    if (/src\/js\/content\.js$/.test(f.replace(/\\/g, '/'))) return;
    if (t.includes('(?:')) return; /* biểu thức tìm chữ trong code */
    soat(t).forEach((sua) => { loi++; console.log(`FAIL ${path.relative(ROOT, f)}:${n} "${t.trim().slice(0, 140)}" → nên viết: ${sua}`); });
  }));
  console.log(loi ? `${loi} câu cần viết lại (docs/12-cach-viet-cau-chu.md)` : `ok   câu chữ: ${files.length} file không còn câu cũ đã loại`);
  process.exit(loi ? 1 : 0);
}
