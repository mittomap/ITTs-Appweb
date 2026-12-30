/* Phần dùng chung của hai bài kiểm "đổi một nơi thì mọi nơi phải đổi theo" (docs/checklist-dong-bo.md, bảng đầu file):
     repo app: scripts/dong-bo-test.js      repo web: scripts/kiem-tra-dong-bo.js (gọi file này từ thư mục app)
   Đổi tên gọi thì thêm một dòng vào TEN_CU. Thêm màn mới thì thêm một dòng vào MAN. */
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');

/* [tên cũ, tên đang dùng]. Chỉ soi chữ người đọc thấy ở cách bán đang bật; phần "cách bán cũ" trong admin được giữ tên cũ */
const TEN_CU = [
  [/Trọn bộ|Khóa lẻ/, 'lộ trình theo mục tiêu, gói theo tháng'],
  [/Fast ?Track|(?:VSTEP|APTIS|TOEIC) B\d Cấp tốc|[Nn]hịp nhanh|tốc độ vừa phải/, 'chặng + tốc độ học (Bình thường, Nhanh, Cấp tốc)'],
  [/bản đồ tuyến|bảng lộ trình(?! học)/i, 'chọn lộ trình theo mục tiêu'],
  [/tab (?:“|")?Đã sở hữu|tab (?:“|")?Theo mục tiêu/, 'tab Mục tiêu của tôi, tab Tư vấn đạt mục tiêu'],
  [/Chấm Mock test|Chấm, chữa đề thi thử|[Bb]uổi đầu tiên với giáo viên|credit chấm|[Hh]ọc đôi/i, 'Mentor 1-1, Giáo viên 1-1 theo buổi (A.TUTOR, 30/12/2026)'],
  [/Chơi thử/, 'Học thử'],
  [/(giao diện|nền|chế độ|chọn) (tối|sáng \/ tối|sáng hay tối)(?! đa)/i, 'app, web luôn nền sáng, không còn nút đổi'],
  [/tiết kiệm \d+ ?%/i, 'không nhắc mức tiết kiệm khi mua nhiều tháng'],
  [/Mentor theo buổi|Mentor \d+ buổi|\d+ buổi Mentor(?! 1-1)|[Cc]ombo \d+ buổi/, 'Mentor theo ngày, tháng; mua theo buổi gọi là Mentor 1-1'],
  [/[Hh]ọc 1 kèm 1|gói 1 kèm 1|lớp 1 kèm 1|App (?:\S+ )?kèm Mentor/, 'ba nhóm bán: App, Mentor (theo ngày, tháng, Mentor 1-1), Giáo viên 1-1 (anh 30/12/2026)'],
  [/đổi trong 7 ngày|Lộ trình (?:VSTEP|APTIS) \d+ tháng|gói của một kỳ thi/, 'một học phí học được cả VSTEP và APTIS (Gói VSTEP và APTIS), đổi mục tiêu lúc nào cũng được'],
  [/[Hh]ồ sơ đăng ký thi|Đăng ký kỳ thi mới|[Cc]họn đợt thi|Thêm đợt thi|mục Lịch thi/, 'Đăng ký thi: gửi thông tin và tuần muốn thi, trung tâm tìm lịch (docs/luong/dang-ky-thi.md)']
];
const tenCu = (t) => TEN_CU.filter(([re]) => re.test(t)).map(([re, moi]) => `"${(t.match(re) || [''])[0]}" → ${moi}`);

/* Nhóm việc: đổi một thứ trong nhóm thì MỌI màn ở `man` phải theo (bảng ở docs/checklist-dong-bo.md đọc từ đây, cùng thứ tự).
   cu: [chữ cũ hoặc chữ nhóm này không được có, chữ đang dùng, loại người được phép thấy]. nhom-viec-test.js mở từng màn, đọc chữ thật và soi */
const NHOM = [
  { ten: 'Giá và cách bán', cu: TEN_CU.slice(0, 2).concat([TEN_CU[7], TEN_CU[9], TEN_CU[10]]).map(([a, b]) => [a, b, /admin/]) },
  { ten: 'Tên gọi', cu: TEN_CU.slice(2, 7).map(([a, b]) => [a, b, /admin/]).concat([[/\b(?:Buổi|buổi) (?:học )?\d+\b(?! ?(?:kèm|học 1|với|phút|mỗi|:|và buổi))(?!,? ?(?:mỗi|giá))/, 'Bài 1 (buổi chỉ dùng cho Mentor, học 1-1, lớp có giáo viên)']]) },
  { ten: 'Mentor', cu: [TEN_CU[8], [/Đã dùng \d+\/\d+ buổi|còn \d+ buổi Mentor/, 'Mentor theo ngày, tháng'], [/Mentor không giới hạn/, 'Mentor theo tuần, theo tháng (A.mentorGoi)'],
    [/[Cc]a trực|[Gg]iờ trực(?! \d)|[Hh]ết ca|[Gg]iờ gặp Mentor|Mentor trực|khi vào ca/, 'có phòng Mentor nào đang mở không (học viên không cần biết ca trực, anh 24/12/2026; khối Cách gặp Mentor ghi giờ trực, anh 30/12/2026)', /admin|mentor/i]] }
];
const chuCu = (N, t, ai) => (N.cu || []).filter(([re, , tru]) => !(tru && tru.test(ai)) && re.test(t)).map(([re, moi]) => { const m = t.match(re), i = m.index; return `"${m[0]}" (…${t.slice(Math.max(0, i - 40), i + 40).replace(/\s+/g, ' ')}…) → ${moi}`; });

/* Màn nào do file nào vẽ (đường dẫn từ src/). Dùng để biết ảnh, clip, video có cũ hơn màn nó chụp không */
const MAN = [
  [/buoi-\d+\/phan-\d+.*tvideo|toeic-\d+\/buoi/, ['../next/man/bai-hoc', 'js/views/tvideo.js', 'js/data/sessions-toeic-450.js']],
  [/\/so-cau-sai/, ['../next/man/hoc-vien/SoCauSai.tsx', 'js/views/mistakes.js']],
  [/\/buoi-/, ['../next/man/bai-hoc', 'js/qt.js']],
  [/khoa-hoc\/[\w-]+$/, ['../next/man/khoa-hoc', 'js/views/khoa.js', 'js/views/pages.js']],
  [/khoa-hoc|\/tu-van|hoc-thu/, ['../next/man/khoa-hoc', '../next/man/tu-van', '../next/man/khach', 'js/views/pages.js', 'js/views/goal.js', 'js/views/guest.js']],
  [/lo-trinh/, ['../next/man/lo-trinh', 'js/views/plan.js']],
  [/luyen-tap/, ['../next/man/luyen-tap', 'js/views/practice.js', 'js/views/qbank.js']],
  [/thi-thu/, ['../next/man/thi-thu', 'js/views/mock.js', 'js/views/mock-a2.js']],
  [/thanh-toan|gio-hang/, ['../next/man/mua', 'js/views/checkout.js']],
  [/hoi-mentor/, ['../next/man/hoi-mentor', '../next/man/mentor']],
  [/module/, ['../next/man/module', 'js/views/modules.js', 'js/views/modules2.js']],
  [/dang-ky-thi/, ['../next/man/thi', 'js/views/examreg.js']],
  [/so-tay/, ['js/guidebook.js']],
  [/bai-giao/, ['../next/man/hoc-vien/BaiGiao.tsx', 'js/homework.js']],
  [/^#\/$/, ['../next/man/trang-chu', 'js/views/pages.js', 'js/buddy.js']]
];
const fileCua = (route) => ((MAN.find(([re]) => re.test(route)) || [])[1] || []).map((f) => 'src/' + f);

/* Lần sửa gần nhất (giây) của các file trong một repo. Bản tải nông thì không đủ lịch sử: trả null, bên gọi bỏ qua */
const git = (repo, a) => { try { return execFileSync('git', ['-C', repo, ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); } catch (e) { return ''; } };
const suaLuc = (repo, files) => { if (!files.length) return null; const t = +git(repo, ['log', '-1', '--format=%ct', '--', ...files]); if (!t) return null;
  const bien = git(repo, ['log', '-1', '--format=%H', '--', ...files]), nong = path.join(git(repo, ['rev-parse', '--absolute-git-dir']), 'shallow');
  return fs.existsSync(nong) && fs.readFileSync(nong, 'utf8').includes(bien) ? null : t; };
const gio = (t) => new Date((t + 7 * 3600) * 1000).toISOString().slice(5, 16).replace(/^(\d+)-(\d+)T/, '$2/$1 ');

/* Mở từng link #/... trong app đang mở ở trang p, trả về link rơi vào màn "không tìm thấy". Chạy được khi app đổi dạng link: link # cũ vẫn phải mở được */
/* Link hỏng đã giao luồng khác sửa, bỏ qua tạm. Sửa xong thì xóa dòng */
const CHO_SUA = []; /* đường dẫn đang chờ luồng khác sửa, vd ['#/ten-trang'] */
const linkChet = async (p, base, ds) => {
  const chet = [];
  /* link chuyển hẳn sang web (trang câu lạc bộ): cho mở trang trống để không vào trang lỗi của trình duyệt */
  await p.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, (r) => r.request().isNavigationRequest() ? r.fulfill({ contentType: 'text/html', body: 'ngoai' }) : r.abort());
  for (const h of [...new Set(ds)]) {
    const kq = await p.evaluate(async (h) => {
      const A = window.App; if (!A._kiemLink) { A._kiemLink = 1; const cu = A.views.notFound; A.views.notFound = (...a) => { A._mat = 1; return cu(...a); }; }
      A._mat = 0; A._skipGuard = true; location.hash = h; await new Promise((r) => setTimeout(r, 70)); for (let i = 0; i < 40 && !A._mat && !document.querySelector('#view, #full'); i++) await new Promise((r) => setTimeout(r, 100)); /* gói bài học tải sau: chờ màn hiện, tối đa 4 giây */ return { mat: A._mat, co: !!document.querySelector('#view, #full') };
    }, h).catch(async () => { await p.waitForTimeout(300); await p.goto(base + 'index.html'); await p.waitForTimeout(500); return null; });
    if (!kq) { await p.goto('about:blank'); await p.goto(base + 'index.html' + h); await p.waitForTimeout(500); if (!(await p.$('#view, #full')) && /index\.html/.test(p.url())) chet.push(h + ' (không mở được)'); } else if (kq.mat || !kq.co) chet.push(h);
  } return chet.filter((h) => !CHO_SUA.includes(h.split(' ')[0]));
};

/* File nhắc trong sơ đồ tri thức mà không còn. gốc: các thư mục được phép tính đường dẫn từ đó */
const docsLech = (repo, files, goc) => {
  const lech = [];
  files.forEach((f) => { const s = fs.readFileSync(path.join(repo, f), 'utf8').replace(/~~.*?~~/g, '');
    s.split('\n').forEach((l, i) => { if (/đã (xóa|bỏ|gỡ)|không còn|trước đây|thay (bằng|bộ cũ)|\/mnt\/project-files/i.test(l)) return;
      for (const m of l.matchAll(/`((?:[\w.-]+\/)*[\w-]+\.(?:js|md|css|html|yml|sh|gs|json))`/g)) if (!goc.some((g) => fs.existsSync(path.join(g, m[1]))) && !(l.match(/`[\w./-]+\//g) || []).some((d) => goc.some((g) => fs.existsSync(path.join(g, d.slice(1), m[1]))))) lech.push(`${f}:${i + 1} ${m[1]}`); }); });
  return [...new Set(lech)];
};
module.exports = { NHOM, chuCu, TEN_CU, tenCu, MAN, fileCua, suaLuc, gio, linkChet, docsLech, git };
