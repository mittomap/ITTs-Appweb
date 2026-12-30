/* Chặn câu chữ đã bị loại quay lại (docs/12-cach-viet-cau-chu.md). Không cần trình duyệt, chạy dưới 2 giây:
     node scripts/cau-chu-test.js
   Đọc mọi chuỗi trong src/ (bỏ bài học, đề, chú thích code, cặp câu cũ → câu mới). Repo web dùng chung danh sách này qua module.exports. */
const fs = require('fs'), path = require('path');
/* [mẫu, viết lại thế nào] */
const CAM = [
  [/(chưa |không |cho |để )kịp hạn|sát hạn (thi|bạn)/i, 'nói rõ "kịp ngày bạn cần", "chưa kịp trong 3 tháng"'],
  [/kịp hơn/i, 'nói việc cần làm: "Để kịp ngày bạn cần, bạn có thể tăng giờ học mỗi ngày"'],
  /* Không giục mua nhiều tháng (anh chốt 22/12/2026): số tháng là kết quả của phần tư vấn theo mục tiêu */
  [/mua dài|mua nhiều tháng thì|càng nhiều tháng thì càng|(tháng|gói)[^.]{0,20} rẻ hơn|giá mỗi tháng giảm|mức giảm tăng/i, 'bỏ câu; nói giá một tháng, số tháng để app tính theo mục tiêu'],
  [/trả bấy nhiêu/i, 'gọi thẳng "Học phí"'],
  [/app (dẫn|hướng dẫn) (bạn )?từng bước|không phải tự mò/i, 'nói app làm gì: "Mở app là biết hôm nay học gì"'],
  [/(?<!^Lộ trình )cá nhân hóa/i, /* tiêu đề "Lộ trình cá nhân hóa" ở trang Giáo viên 1-1 là chữ trong mẫu anh gửi 31/12/2026, có câu giải thích ngay dưới */ 'nói cụ thể: "theo mục tiêu và ngày thi của bạn"'],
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
  [/trông thế nào/i, '"diễn ra thế nào"']
];
const BO = /sessions-|data\/(practice|vtopics|chep|mocks|mock-olms|vocab|phrases|shadow|syllabus|chu-cu)|\/lib\//;
/* Chuỗi trong nháy và chữ giữa hai thẻ; bỏ chú thích */
const chuoi = (s) => s.replace(/\/\*[\s\S]*?\*\//g, (x) => x.replace(/[^\n]/g, ' ')).split('\n').flatMap((l, i) => (l.match(/'(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*"|`(?:[^`\\]|\\.)*`|>[^<>`]+</g) || []).map((x) => [i + 1, x.slice(1, -1)]));
/* Số từ nhiều nhất ở chữ học viên thấy trong settings.js (docs/12 mục "Ngắn"). Dài hơn thì cắt, đừng nới số.
   CHO_DAI: danh sách dữ liệu, câu pháp lý, không phải câu đọc trên màn */
const MUC_CHUNG = 34, MUC_TIEU_DE = 13, CHO_DAI = /^(demoNames|gfPurposes|docAm|docAmDuoi)$/;
const dem = (t) => t.replace(/[·|.,:;?!()“”]/g, ' ').split(/\s+/).filter(Boolean).length;
const soat = (t) => CAM.filter(([re]) => re.test(t.trim())).map(([, sua]) => sua);
module.exports = { CAM, soat };
if (require.main === module) {
  const ROOT = path.join(__dirname, '..'), files = [];
  const di = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach((e) => { const p = path.join(d, e.name); if (e.isDirectory()) di(p); else if (/\.js$/.test(p) && !BO.test(p.replace(/\\/g, '/'))) files.push(p); });
  di(path.join(ROOT, 'src'));
  let loi = 0;
  /* dev.html hay bị xung đột khi gộp main: thiếu tệp này thì bản nháp cũ vẫn hiện câu cũ */
  if (!/data\/chu-cu\.js/.test(fs.readFileSync(path.join(ROOT, 'src/thu-tu-ma.json'), 'utf8'))) { loi++; console.log('FAIL src/thu-tu-ma.json thiếu src/js/data/chu-cu.js (đặt sau settings.js)'); }
  const ST = fs.readFileSync(path.join(ROOT, 'src/js/data/settings.js'), 'utf8');
  for (const m of ST.matchAll(/\b([A-Za-z_]\w*): '((?:[^'\\]|\\.)*)'/g)) { const n = dem(m[2]), td = /(Title|H1|H2|H|T)$/.test(m[1]) || m[1] === 'title', max = td ? MUC_TIEU_DE : MUC_CHUNG;
    if (n > max && !CHO_DAI.test(m[1])) { loi++; console.log(`FAIL dài quá ${m[1]} (${n} từ, ${td ? 'tiêu đề' : 'câu'} nhiều nhất ${max}): "${m[2].slice(0, 160)}"`); } }
  files.forEach((f) => chuoi(fs.readFileSync(f, 'utf8')).forEach(([n, t]) => {
    /* content.js giữ câu cũ để đổi bản nháp cũ sang câu mới */
    if (/src\/js\/content\.js$/.test(f.replace(/\\/g, '/'))) return;
    if (/data\/assist\.js$/.test(f.replace(/\\/g, '/')) && (t.includes('|') || /\?$/.test(t.trim()))) return; /* cách học viên hay hỏi trợ lý, giữ nguyên lời họ */
    if (t.includes('(?:')) return; /* biểu thức tìm chữ trong code */
    soat(t).forEach((sua) => { loi++; console.log(`FAIL ${path.relative(ROOT, f)}:${n} "${t.trim().slice(0, 140)}" → nên viết: ${sua}`); });
  }));
  /* Chữ "Buổi" của OLMS đổi lúc đóng gói (chu-bai.js): đổi nghĩa bài học, giữ buổi trong ngày, buổi mỗi tuần */
  const { doi } = require('./chu-bai.js'); [['Xem lại Buổi 5', 'Xem lại Bài học 5'], ['ở buổi sau.', 'ở bài học sau.'], ['3 buổi tối tuần sau, mỗi buổi 1 câu', '3 buổi tối tuần sau, mỗi buổi 1 câu'], ['Học 3 buổi 1 tuần', 'Học 3 buổi 1 tuần'], ['buổi phỏng vấn', 'buổi phỏng vấn']].forEach(([a, b]) => { if (doi(a) !== b) { loi++; console.log(`FAIL chu-bai.js: "${a}" thành "${doi(a)}", đúng ra "${b}"`); } });
  console.log(loi ? `${loi} câu cần viết lại (docs/12-cach-viet-cau-chu.md)` : `ok   câu chữ: ${files.length} file không còn câu cũ đã loại`);
  process.exit(loi ? 1 : 0);
}
