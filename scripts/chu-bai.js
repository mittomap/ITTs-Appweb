/* "Buổi 5" trên OLMS hiện là "Bài học 5" trong app (anh chốt 23/12/2026: học trên app gọi là bài, buổi để cho Mentor, học 1-1, lớp có giáo viên).
   Dữ liệu trong src/js/data/ giữ đúng chữ OLMS để lần kéo sau còn so được (scripts/olms/); chữ đổi lúc đóng gói (chia-goi.js gọi hàm này).
   Trong nội dung bài viết "Bài học 5", không viết "Bài 5", vì "Bài 3" ở đó là bài tập số 3 của bài học.
   Giữ nguyên: buổi sáng, buổi phỏng vấn, "in + buổi"... (chỉ đổi những cụm liệt kê dưới đây). Kiểm: node scripts/chu-bai.js in các chỗ còn chữ buổi */
const LUAT = [
  [/buổi này (?=làm (?:đủ|\d))/g, 'bài học này '], [/của buổi này/g, 'của bài học này'], [/Nêu buổi \/ bài/g, 'Nêu bài học / bài tập'], [/Lộ trình buổi cuối/g, 'Lộ trình bài học cuối'], [/(\*\*\d+) buổi, /g, '$1 bài học, '],
  [/Các buổi về/g, 'Các bài học về'], [/(sau \d+) buổi học/g, '$1 bài học'], [/để buổi khác/g, 'để bài học khác'], [/buổi Clinic/g, 'bài học Clinic'],
  [/Buổi (?=\d)/g, 'Bài học '], [/(?<!(?:\d|[Mm]ỗi) )buổi (?=\d)/g, 'bài học '], [/Buổi mới/g, 'Bài mới'],
  [/(Ở|ở|[Tt]rong|[Cc]hia|[Nn]ghỉ sau) buổi này/g, '$1 bài học này'], [/Buổi này(?= (?:không|có|học|gồm|bạn|chỉ|ôn|luyện|là))/g, 'Bài học này'],
  [/([Cc]uối|[Đđ]ầu|chính của|cuối của|câu của|bài của) buổi(?! (?:sáng|trưa|chiều|tối|họp|hòa|hoà|tiệc|phỏng|biểu|diễn|học))/g, '$1 bài học'],
  [/((?:[Cc]ác|[Mm]ọi|[Mm]ỗi) )buổi (trước|sau|vừa học|\d(?!\d* câu)|·|N)/g, '$1bài học $2'], [/(ở|của|sang|từ|chữa ở|kỹ ở|kỹ hơn ở) buổi (sau|trước)(?![a-zà-ỹ])/g, '$1 bài học $2'],
  [/đúng buổi đó/g, 'đúng bài học đó'], [/[Mm]ở lại buổi/g, (m) => m.replace('buổi', 'bài học')], [/\| Bài trong buổi \|/g, '| Phần trong bài học |'], [/(?<!tối [^.]{0,60})mỗi buổi (?=\d+ câu)/g, 'mỗi bài học '],
  [/buổi (?=(?:đó|tương ứng|nào|cần ôn|ghi trong|cuối khoá|cuối rồi)(?![a-zà-ỹ]))/g, 'bài học '], [/Buổi (?=(?:cần ôn|cuối khoá|cuối rồi|…))/g, 'Bài học '], [/(theo|Ôn ở|Bài \d+|Mini Test|Đề|Mục tiêu) buổi(?= này| \||[."])/g, '$1 bài học'],
  [/\| Buổi \|/g, '| Bài học |'], [/((?:sau|số) (?:\d+ |bảy )?)buổi(?=[?.]| ghi| để)/g, '$1bài học'], [/(Năm|Bảy|hai) buổi (trong một bảng|gần nhất|đó)/g, '$1 bài học $2'], [/là buổi (đo sức|cuối)/g, 'là bài học $1'], [/của buổi(?=[:".]| Từ )/g, 'của bài học'],
  [/Phần (\d+) mọi buổi/g, 'Phần $1 mọi bài học'], [/dạng câu hỏi trong buổi này/g, 'dạng câu hỏi trong bài học này']
];
const doi = (t) => LUAT.reduce((s, [a, b]) => s.replace(a, b), t);
const LA = /(?:^|\/)(?:sessions-[\w-]+|vstep[\w-]*)\.js$/; /* file nội dung bài. Đề luyện, đề thi không nhắc buổi học nào: "cuối buổi" trong lời giải là nghĩa thường, giữ nguyên */
module.exports = { doi, la: (f) => LA.test(f) };
if (require.main === module) {
  const fs = require('fs'), D = require('path').join(__dirname, '../src/js/data/'); let n = 0, m = 0; const con = {};
  fs.readdirSync(D).filter((f) => LA.test('/' + f)).forEach((f) => { const a = fs.readFileSync(D + f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, ''), b = doi(a), k = (x) => (x.match(/(?<![\p{L}])buổi(?![\p{L}])/giu) || []).length; n += k(a); m += k(b);
    [...b.matchAll(/(?<![\p{L}])buổi(?![\p{L}])(?! (?:sáng|trưa|chiều|tối))/giu)].forEach((x) => { const t = b.slice(Math.max(0, x.index - 34), x.index + 26).replace(/\n/g, ' ').replace(/\d+/g, '#'); con[t] = (con[t] || 0) + 1; }); });
  console.log(`${n} chỗ có chữ buổi, đổi ${n - m}, còn ${m}`); Object.keys(con).forEach((t) => console.log(con[t], t));
}
