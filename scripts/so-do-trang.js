#!/usr/bin/env node
/* Sơ đồ trang (sitemap để người tra, không phải sitemap.xml cho Google): app học viên, trang quản trị app, Cổng Mentor có những trang nào, ai xem, địa chỉ gì.
     node scripts/so-do-trang.js          dựng lại docs/so-do-trang.md (build.sh tự gọi)
     node scripts/so-do-trang.js --json   in dữ liệu, trang sơ đồ của anh đọc từ đây
   Máy lấy từ mã: địa chỉ (next/app, src/dia-chi.json, bảng routes ở src/js/app.js), tên trang (src/dia-chi.json), khóa đang có, menu quản trị và Cổng Mentor (SECTIONS ở src/admin/admin.js).
   Người viết một dòng ở TRANG dưới đây: trang thuộc cụm nào, ai xem, để làm gì. Thêm trang mà quên thì so-do-test.js báo thiếu.
   Repo web có file cùng tên cho web giới thiệu và Quản trị web. Repo công khai: không ghi khóa, link có mã. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..'), doc = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8'), MD = 'docs/so-do-trang.md';

const MOI = 'Mọi người', KHACH = 'Khách chưa đăng nhập', HV = 'Người có tài khoản';
/* địa chỉ: [cụm, ai xem, để làm gì, tên (trống: lấy ở dia-chi.json), địa chỉ mẫu cho trang mở từ một mục cụ thể] */
const TRANG = {
  '': ['Trước khi đăng ký', MOI, 'Khách thấy màn mở đầu, học viên thấy bài đang học', 'Trang chủ'],
  'tu-van': ['Trước khi đăng ký', KHACH, 'Trả lời vài câu để biết nên học gì, bao lâu. Đã đăng nhập thì chuyển sang trang Khóa học'],
  'hoc-thu': ['Trước khi đăng ký', KHACH, 'Vào thẳng app của học viên mẫu để xem thử. Đã đăng nhập thì chuyển về Trang chủ'],
  'khoa-hoc': ['Trước khi đăng ký', MOI, 'Khách thấy trang Học phí, học viên thấy các khóa của mình'],
  'chon-lo-trinh': ['Trước khi đăng ký', MOI, 'Chọn mục tiêu, trình độ, ngày thi để app tính lộ trình'],
  'chon-lo-trinh/[khoa]': ['Trước khi đăng ký', MOI, 'Chọn lộ trình cho một kỳ thi', 'Chọn lộ trình từng kỳ thi', 'chon-lo-trinh/vstep'],
  'kiem-tra-dau-vao': ['Trước khi đăng ký', MOI, 'Bài kiểm tra ngắn để biết trình độ'],
  'kiem-tra-dau-vao/[khoa]': ['Trước khi đăng ký', MOI, 'Bài kiểm tra của một kỳ thi', 'Kiểm tra đầu vào từng kỳ thi', 'kiem-tra-dau-vao/vstep'],
  'hoc-cung-mentor': ['Trước khi đăng ký', KHACH, 'Giới thiệu và giá Mentor. Đã đăng nhập thì mở cửa sổ chọn gói'],
  'giao-vien-1-1': ['Trước khi đăng ký', KHACH, 'Giới thiệu và giá Giáo viên 1-1. Đã đăng nhập thì mở cửa sổ chọn gói'],
  'thanh-vien-dac-biet': ['Trước khi đăng ký', MOI, 'Mở khóa bằng mã tài trợ (afi)'],
  'thanh-vien-dac-biet/truong-nhom': ['Trước khi đăng ký', 'Trưởng nhóm có mã TN-', 'Trưởng nhóm lấy mã tài trợ để phát cho thành viên (afi)'],
  'cau-mau': ['Trước khi đăng ký', MOI, 'Một câu trong bài học để xem thử cách làm', 'Câu hỏi mẫu'],

  'khoa-hoc/[khoa]': ['Học bài', MOI, 'Danh sách bài của một chặng', 'Trang một khóa', 'khoa-hoc/vstep-b1'],
  'khoa-hoc/[khoa]/[bai]': ['Học bài', MOI, 'Màn học, mở từ danh sách bài. Khách chỉ học được bài thử', 'Một bài học', 'khoa-hoc/vstep-b1/buoi-1'],
  'khoa-hoc/[khoa]/so-cau-sai': ['Học bài', HV, 'Câu đã làm sai trong một khóa', 'Sổ câu sai của khóa', 'khoa-hoc/vstep-b1/so-cau-sai'],
  'lo-trinh': ['Học bài', HV, 'Lịch học từng ngày tới ngày thi'],
  'bai-giao': ['Học bài', HV, 'Tài liệu, bài thầy giao, nộp bài, xem điểm'],

  'luyen-tap': ['Luyện tập và thi thử', MOI, 'Đề luyện từng kỹ năng'],
  'luyen-tap/[muc]': ['Luyện tập và thi thử', MOI, 'Đề luyện của một kỳ thi', 'Đề luyện từng kỳ thi', 'luyen-tap/kho-de-vstep'],
  'luyen-tap/[muc]/[de]': ['Luyện tập và thi thử', MOI, 'Màn làm một đề luyện, kết quả', 'Một đề luyện', 'luyen-tap/doc/de-1'],
  'luyen-tap/dang-cau/[dang]': ['Luyện tập và thi thử', HV, 'Luyện riêng một dạng câu', 'Luyện theo dạng câu', 'luyen-tap/dang-cau/x'],
  'luyen-tap/bai-mentor/[ma]': ['Luyện tập và thi thử', HV, 'Bài Mentor giao sau buổi hỏi', 'Bài Mentor giao', 'luyen-tap/bai-mentor/x'],
  'luyen-tap/luyen-nhanh': ['Luyện tập và thi thử', MOI, 'Vài câu ôn nhanh mỗi ngày'],
  'luyen-tap/so-cau-sai': ['Luyện tập và thi thử', HV, 'Câu sai khi luyện tập', 'Sổ câu sai phần luyện tập'],
  'thi-thu': ['Luyện tập và thi thử', MOI, 'Đề thi thử đủ kỹ năng, bấm giờ'],
  'thi-thu/[slug]': ['Luyện tập và thi thử', MOI, 'Đề của một kỳ thi, hoặc màn làm một đề', 'Thi thử từng kỳ thi, từng đề', 'thi-thu/kho-de-vstep'],
  'thi-thu/so-cau-sai': ['Luyện tập và thi thử', HV, 'Câu sai khi thi thử', 'Sổ câu sai phần thi thử'],

  'module': ['Module luyện thêm', HV, 'Danh sách module. Khách mở thì sang trang Học thử'],
  'module/[ten]': ['Module luyện thêm', MOI, '', '', 'module/tu-vung'], /* không liệt kê: từng module có dòng riêng dưới đây */
  'module/tu-vung': ['Module luyện thêm', MOI, 'Từ theo chủ đề, có hình và phiên âm'],
  'module/tu-vung/[chu-de]': ['Module luyện thêm', MOI, 'Thẻ từ của một chủ đề', 'Một chủ đề từ vựng', 'module/tu-vung/x'],
  'module/tu-vung/so-tay': ['Module luyện thêm', MOI, 'Từ đã lưu để ôn lại'],
  'module/luyen-go': ['Module luyện thêm', MOI, 'Gõ câu tiếng Anh nhanh và đúng'],
  'module/nghe-chep': ['Module luyện thêm', MOI, 'Nghe rồi chép lại từng câu'],
  'module/nhin-tranh': ['Module luyện thêm', MOI, 'Nhìn hình, gõ từ', 'Nhìn tranh gõ từ'],
  'module/shadowing': ['Module luyện thêm', MOI, 'Nghe và nói theo'],
  'module/cau-mau': ['Module luyện thêm', MOI, 'Câu mẫu để viết thư, viết luận'],

  'hoi-mentor': ['Hỗ trợ và tài khoản', HV, 'Xếp hàng, gọi video với Mentor'],
  'dang-ky-thi': ['Hỗ trợ và tài khoản', HV, 'Chưa gửi lần nào thì là biểu mẫu; đã gửi thì là danh sách các lần đăng ký'],
  'dang-ky-thi/moi': ['Hỗ trợ và tài khoản', HV, 'Gửi thông tin và tuần muốn thi', 'Đăng ký thi mới'],
  'dang-ky-thi/[ma]': ['Hỗ trợ và tài khoản', HV, 'Xem một lần đăng ký', 'Một lần đăng ký thi', 'dang-ky-thi/x'],
  'dang-ky-thi/[ma]/sua': ['Hỗ trợ và tài khoản', HV, 'Sửa thông tin đã gửi', 'Sửa một lần đăng ký thi', 'dang-ky-thi/x/sua'],
  'tien-do': ['Hỗ trợ và tài khoản', HV, 'Biểu đồ học và điểm'],
  'ho-so': ['Hỗ trợ và tài khoản', HV, 'Thông tin, gói đang có, liên hệ trung tâm'],
  'ho-so/danh-hieu': ['Hỗ trợ và tài khoản', HV, 'Danh hiệu đã nhận'],
  'ho-so/ban-dong-hanh': ['Hỗ trợ và tài khoản', HV, 'Chọn bé'],
  'gio-hang': ['Hỗ trợ và tài khoản', MOI, 'Đang tắt mua trên app thì hiện nút liên hệ tư vấn viên'],
  'thanh-toan': ['Hỗ trợ và tài khoản', MOI, 'Đang tắt mua trên app thì hiện nút liên hệ tư vấn viên'],
  'thanh-toan/don-hang/[ma]': ['Hỗ trợ và tài khoản', MOI, 'Tình trạng một đơn chuyển khoản', 'Một đơn hàng', 'thanh-toan/don-hang/x']
};
const BO = new Set(['khac', 'module/[ten]']); /* khac: chỗ đón link sâu, không phải một trang */

const catMang = (s, dau, cuoi) => { const i = s.indexOf(dau); if (i < 0) throw new Error('so-do-trang: không thấy "' + dau + '"'); const a = i + dau.length - 1, b = s.indexOf(cuoi, a); return s.slice(a, b + cuoi.length).replace(/;\s*$/, ''); };
const chay = (s, them) => vm.runInNewContext('(' + s + ')', them || {});

function lay() {
  const D = JSON.parse(doc('src/dia-chi.json')), adm = doc('src/admin/admin.js');
  const nhom = (L) => L.map((g) => ({ ten: g.g, muc: g.items.filter((s) => s && !s.hidden && s.id !== 'UPSELL' /* menu chỉ hiện khi tắt Bán theo tháng */).map((s) => ({ ten: s.name, dc: (s.href || '#/' + s.id).slice(2), con: (s.tabs || []).map((t) => t[0]) })) }));
  const quanTri = nhom(chay(catMang(adm, 'const SECTIONS = [', '\n  ];'), { window: { ITTS_KHO: 1 } }));
  const mentor = nhom([chay((adm.match(/if \(PORTAL\) SECTIONS\.splice\(0, SECTIONS\.length, (\{.*\})\);/) || [])[1])]);
  /* Khóa: đúng danh sách trang-tinh.js dựng trang; kỳ thi đang ẩn mang tên chung */
  const T = require('./trang-tinh.js').trang, khoa = Object.keys(T).filter((p) => /^khoa-hoc\/[\w-]+$/.test(p)).map((p) => ({ dc: p, ten: T[p].t.replace(/ · The Tutors$/, ''), an: /^App luyện thi/.test(T[p].t) }));
  const cum = []; Object.entries(TRANG).forEach(([p, x]) => { if (BO.has(p)) return; let c = cum.find((y) => y.ten === x[0]); if (!c) cum.push(c = { ten: x[0], muc: [] });
    c.muc.push({ dc: p, ten: x[3] || (D.trang[p] || [])[0] || p, ai: x[1], viec: x[2], mau: x[4] && !/\/x(\/|$)/.test(x[4]) ? x[4] : '' }); });
  return { goc: D.chinh, thu: D.goc, app: cum, khoa, quanTri, mentor };
}

/* Trang có trong mã mà TRANG chưa nói, hoặc ngược lại */
function thieu() {
  const loi = [], co = new Set(Object.keys(TRANG)), D = JSON.parse(doc('src/dia-chi.json')), js = doc('src/js/app.js');
  const page = []; const di = (d, p) => fs.readdirSync(path.join(ROOT, d), { withFileTypes: true }).forEach((e) => { if (e.isDirectory()) di(d + '/' + e.name, p ? p + '/' + e.name : e.name); else if (e.name === 'page.tsx') page.push(p); });
  di('next/app/(hoc-vien)', '');
  [...new Set([...page, ...Object.keys(D.trang)])].forEach((p) => { if (!co.has(p) && !BO.has(p)) loi.push(`trang /${p}: thêm một dòng vào TRANG ở scripts/so-do-trang.js`); });
  /* Mỗi địa chỉ khai ở routes phải khớp ít nhất một trang trong TRANG; mỗi trang phải mở được */
  const R = [...js.slice(js.indexOf('const routes = ['), js.indexOf('const GUEST_WALL')).matchAll(/^\s*\[\/(\^#.*?)\/, \(/gm)].map((m) => new RegExp(m[1]));
  if (R.length < 20) loi.push('không đọc được bảng routes ở src/js/app.js');
  const mau = Object.entries(TRANG).map(([p, x]) => [p, '#/' + (x[4] || p)]);
  R.filter((r) => !mau.some(([, h]) => r.test(h))).forEach((r) => loi.push(`địa chỉ ${r.source} ở src/js/app.js: chưa có dòng nào trong TRANG`));
  mau.filter(([p, h]) => !R.some((r) => r.test(h)) && !page.includes(p)).forEach(([p]) => loi.push(`TRANG có /${p} mà app không còn trang này`));
  /* Trang đòi đăng nhập (GUEST_WALL) phải ghi đúng người xem */
  const W = [...(js.match(/const GUEST_WALL = \[(.*)\];/) || ['', ''])[1].matchAll(/\[\/(\^#.*?)\/, '/g)].map((m) => new RegExp(m[1]));
  if (!W.length) loi.push('không đọc được GUEST_WALL ở src/js/app.js');
  mau.forEach(([p, h]) => { if (W.some((r) => r.test(h)) && TRANG[p][1] !== HV) loi.push(`/${p} cần đăng nhập mà TRANG ghi "${TRANG[p][1]}"`); });
  if (!fs.existsSync(path.join(ROOT, MD)) || doc(MD) !== viet()) loi.push(`${MD} cũ hơn mã: chạy node scripts/so-do-trang.js`);
  return loi;
}

function viet() {
  const S = lay(), o = (s) => String(s).replace(/\|/g, '\\|');
  const muc = (L, goc) => L.map((g) => `| ${o(g.ten)} | ${g.muc.map((m) => o(m.ten) + (m.con.length ? ` (${m.con.map(o).join(', ')})` : '') + ` \`/${goc}/${m.dc}/\``).join('<br>')} |`).join('\n');
  return `# Sơ đồ trang: app học viên, trang quản trị app, Cổng Mentor

> File SINH RA bởi \`scripts/so-do-trang.js\` (\`build.sh\` tự gọi), không sửa tay. Thêm trang thì thêm một dòng vào \`TRANG\` trong script đó.
> Web giới thiệu, Quản trị web: file cùng tên ở repo web. Đây là sơ đồ để người tra; \`sitemap.xml\` cho Google là việc khác (\`next/app/sitemap.xml\`).
> Địa chỉ gốc: ${S.goc} (bản chính), ${S.thu} (bản thử, luôn theo \`main\`).

## App học viên

${S.app.map((c) => `### ${c.ten}\n\n| Trang | Địa chỉ | Ai xem | Để làm gì |\n|---|---|---|---|\n${c.muc.map((m) => `| ${o(m.ten)} | \`/${m.dc}${m.dc ? '/' : ''}\` | ${m.ai} | ${o(m.viec)} |`).join('\n')}`).join('\n\n')}

Trang khóa đang có: ${S.khoa.filter((k) => !k.an).map((k) => `\`${k.dc.slice(9)}\``).join(', ')}. Đang ẩn với học viên: ${S.khoa.filter((k) => k.an).map((k) => `\`${k.dc.slice(9)}\``).join(', ') || 'không có'}.

## Trang quản trị app \`/admin/\` (nhân sự có tài khoản quản trị)

| Nhóm menu | Trang |
|---|---|
${muc(S.quanTri, 'admin')}

## Cổng Mentor \`/mentor/\` (Mentor có mã đăng nhập)

| Nhóm menu | Trang |
|---|---|
${muc(S.mentor, 'mentor')}
`;
}
module.exports = { lay, thieu, viet };
if (require.main === module) {
  if (process.argv.includes('--json')) console.log(JSON.stringify(lay()));
  else { fs.writeFileSync(path.join(ROOT, MD), viet()); const l = thieu(); console.log(l.length ? 'Sơ đồ trang còn thiếu:\n  ' + l.join('\n  ') : `${MD}: đã dựng`); process.exit(l.length ? 1 : 0); }
}
