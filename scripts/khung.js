/* Khung trang của bản tĩnh (GitHub Pages, bộ kiểm trong máy, bản xem thử). Từ 29/12/2026 không trang html nào nằm trong main: trang thật là các page.tsx trong next/app,
   các file html dưới đây do máy dựng ra khi cần và nằm trong .gitignore.
     node scripts/khung.js            dựng lại đủ trang html cho bản dist/ đang có (vài giây, không cần cài gì). Vừa kéo repo về, chưa build thì chạy lệnh này trước khi mở app, chạy bài kiểm
     node scripts/khung.js --neu-cu   chỉ dựng khi chưa có hoặc cũ hơn version.json (may-chu.py, bộ kiểm, repo web gọi)
     node scripts/khung.js <V>        chỉ dựng dev.html, admin.html (build.sh gọi đầu tiên)
   Thứ tự nạp mã: src/thu-tu-ma.json. dev.html chạy thẳng mã nguồn; admin.html: trang quản trị; index.html, mentor.html do trang-goi.js dựng từ hai trang này; trang con, 404.html: trang-tinh.js;
   huong-dan/index.html: guidebook/in.js. */
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..');
const THU_TU = JSON.parse(fs.readFileSync(path.join(R, 'src/thu-tu-ma.json'), 'utf8'));
const the = (V) => (f) => `<script src="${f}?v=${V}"></script>`;
const LAI = `onerror="if(!/[?&]r=/.test(location.search))location.replace(location.pathname+'?r='+Date.now()+location.hash)"`;
const dev = (V) => `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta http-equiv="Cache-Control" content="no-cache, must-revalidate">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#F2F3F6">
<meta name="color-scheme" content="only light">
<meta name="darkreader-lock">
<meta name="app-version" content="?v=${V}">
<link rel="icon" type="image/png" href="assets/favicon.png?v=${V}">
<meta name="description" content="The Tutors – You deserve better. Web app học tiếng Anh: VSTEP, APTIS. Học từng trang, mỗi trang một tương tác.">
<meta name="robots" content="noindex">
<title>The Tutors</title>
<meta name="claude:search" content="Web app học tiếng Anh The Tutors với các khóa VSTEP và APTIS. Người học chọn khóa, đi từng trang bài học có một tương tác mỗi trang, làm bài tập kiểu trò chơi với combo, chuỗi ngày học và linh vật quả cam, luyện đề 4 kỹ năng có đồng hồ. Giao diện trắng đỏ, có danh sách bài mở khóa khi đạt 90%.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;700;800&display=swap" rel="stylesheet" media="print" onload="this.media='all'">
<noscript><link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;700;800&display=swap" rel="stylesheet"></noscript>
<link rel="stylesheet" href="src/css/app.css?v=${V}">
<link rel="stylesheet" href="src/css/tien-ich.css?v=${V}">
</head>
<body>
<div id="app"><div class="boot brand-logo" aria-busy="true"><img class="lg-light" src="assets/logo.png" alt="The Tutors" width="160" height="82"></div><noscript>Cần bật JavaScript để dùng ứng dụng.</noscript></div>
${['content-data.js', ...THU_TU.app].map(the(V)).join('\n')}
</body>
</html>
`;
const admin = (V) => { const [co, giu, ...L] = THU_TU.quanTri; return `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#F2F3F6">
<meta name="color-scheme" content="only light">
<meta name="darkreader-lock">
<meta name="app-version" content="?v=${V}">
<title>Quản trị · The Tutors</title>
<link rel="icon" type="image/png" href="assets/favicon.png?v=${V}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;700;800&display=swap" rel="stylesheet" media="print" onload="this.media='all'">
<link rel="stylesheet" href="dist/app-${V}.css?v=${V}">
<link rel="stylesheet" href="src/admin/admin.css?v=${V}">
<link rel="stylesheet" href="src/admin/studio.css?v=${V}">
<link rel="stylesheet" href="src/admin/tien-ich-qt.css?v=${V}">
</head>
<body class="qtr">
<div id="admin"><noscript>Cần bật JavaScript để dùng trang quản trị.</noscript></div>
${[co, giu, 'content-data.js'].map(the(V)).join('\n')}
<script src="dist/app-${V}.js?v=${V}" ${LAI}></script>
${L.map(the(V)).join('\n')}
</body>
</html>
`; };
module.exports = { THU_TU, dev, admin };
if (require.main === module) {
  const neuCu = process.argv[2] === '--neu-cu'; if (neuCu) process.argv.splice(2, 1);
  const V = process.argv[2] || JSON.parse(fs.readFileSync(path.join(R, 'version.json'), 'utf8')).v, ghi = (f, s) => fs.writeFileSync(path.join(R, f), s);
  ghi('dev.html', dev(V)); ghi('admin.html', admin(V)); // luôn ghi: vừa thêm dòng vào src/thu-tu-ma.json là thấy ngay
  if (neuCu && ['index.html', 'mentor.html', '404.html', 'thi-thu/index.html'].every((f) => fs.existsSync(path.join(R, f))) && fs.readFileSync(path.join(R, 'index.html'), 'utf8').includes(`dist/hv-${V}.js`)) process.exit(0);
  if (!process.argv[2]) {
    /* Bài đã chuyển hẳn vào database thì dist/ không còn trong git: phải build */
    if (!fs.existsSync(path.join(R, `dist/hv-${V}.js`))) { console.error(`Chưa có gói dist/hv-${V}.js, chạy ./scripts/build.sh`); process.exit(1); }
    const chay = (f, ...a) => require('child_process').execFileSync(process.execPath, [path.join(__dirname, f), ...a], { cwd: R, stdio: 'inherit' });
    chay('trang-goi.js', V); chay('trang-tinh.js'); chay('guidebook/in.js');
    /* Trang đã bỏ khỏi app còn nằm lại trong máy: gỡ (chỉ file do trang-tinh.js sinh, không nằm trong git) */
    let ls = ''; try { ls = require('child_process').execFileSync('git', ['ls-files', '-oi', '--exclude-standard', '--', '*/index.html', ':!next', ':!node_modules', ':!huong-dan'], { cwd: R, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }); } catch (e) { /* không có git */ }
    const con = new Set(JSON.parse(fs.readFileSync(path.join(R, 'dist/trang-tinh.json'), 'utf8')));
    ls.split('\n').filter((f) => f && !con.has(f) && fs.readFileSync(path.join(R, f), 'utf8').includes('ITTS_GOC')).forEach((f) => fs.unlinkSync(path.join(R, f)));
  }
}
