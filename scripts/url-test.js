/* Kiểm tra sơ đồ URL: mỗi link mới mở đúng trang (không lỗi JS, không "Không tìm thấy"), link cũ tự chuyển sang link mới,
   tiêu đề tab đổi theo trang, nút quay lại của trình duyệt, URL theo phần đang học, và URL trang quản trị.
   Chạy: python3 scripts/may-chu.py (ở thư mục gốc), rồi node scripts/url-test.js  (cần Playwright) */
const { chromium } = require('./chu-thuong.js').hienThu();
const BASE = process.env.BASE || 'http://localhost:8765/';
const NEW = ['#/', '#/lo-trinh', '#/khoa-hoc', '#/khoa-hoc/vstep-b1', '#/khoa-hoc/vstep-b2', '#/khoa-hoc/vstep-b1ft/buoi-1', '#/khoa-hoc/vstep-b1ft/buoi-1/phan-1',
  '#/luyen-tap/kho-de-aptis', '#/luyen-tap/kho-de-toeic', '#/luyen-tap/kho-de-vstep' /* để cuối: #/luyen-tap mở lại kho xem gần nhất */, '#/luyen-tap/doc/de-1', '#/luyen-tap/nghe/de-4/khong-bam-gio', '#/luyen-tap/viet/de-1', '#/luyen-tap/noi/de-1', '#/luyen-tap/luyen-nhanh', '#/luyen-tap/dang-cau/suy-luan',
  '#/thi-thu/kho-de-aptis', '#/thi-thu/kho-de-toeic', '#/thi-thu/kho-de-vstep', '#/thi-thu/de-1', '#/thi-thu/de-5', '#/module', '#/module/tu-vung', '#/module/tu-vung/so-tay', '#/module/tu-vung/my-family-8459', '#/module/nghe-chep', '#/module/nghe-chep/a-cake-for-grandma-f623', '#/tien-do', '#/ho-so', '#/ho-so/ban-dong-hanh', '#/dang-ky-thi', '#/dang-ky-thi/moi'];
const OLD = { '#/so-tay': '#/', '#/so-tay/bat-dau': '#/', '#/huong-dan': '#/' /* Sổ tay bằng ảnh đã bỏ 30/12/2026: link cũ về Trang chủ */, '#/plan': '#/lo-trinh', '#/courses': '#/khoa-hoc', '#/course/vstep-b1': '#/khoa-hoc/vstep-b1', '#/learn/v2': '#/khoa-hoc/vstep-b1ft/buoi-2/phan-1',
  '#/practice': '#/luyen-tap/kho-de-vstep', '#/exam/reading-4': '#/luyen-tap/doc/de-4', '#/exam/listening-1/luyen': '#/luyen-tap/nghe/de-1/khong-bam-gio', '#/drill/daily': '#/luyen-tap/luyen-nhanh',
  '#/drill/conv': '#/luyen-tap/dang-cau/hoi-thoai', '#/mock': '#/thi-thu/kho-de-vstep', '#/mock/mock-2': '#/thi-thu/de-2', '#/more': '#/module', '#/vocab': '#/module/tu-vung', '#/vocab/mine': '#/module/tu-vung/so-tay',
  '#/vocab/t/my-family-8459': '#/module/tu-vung/my-family-8459', '#/write': '#/module/luyen-go', '#/write/dict': '#/module/nghe-chep', '#/pic': '#/module/nhin-tranh', '#/shadow': '#/module/shadowing', '#/phrases': '#/module/cau-mau',
  '#/progress': '#/tien-do', '#/profile': '#/ho-so', '#/profile/buddy': '#/ho-so/ban-dong-hanh', '#/exam-reg': '#/dang-ky-thi', '#/exam-reg/new': '#/dang-ky-thi/moi', '#/ho-so/dang-ky-thi': '#/dang-ky-thi', '#/ho-so/dang-ky-thi/moi': '#/dang-ky-thi/moi' };
const ADMIN = { '#/tong-quan': 'Tổng quan', '#/khoa-hoc': 'Khóa học', '#/module': 'Module', '#/su-co-mentor': 'Sự cố Mentor báo', '#/tour-mentor': '', '#/thong-tin-ky-thi': 'Thông tin kỳ thi',
  '#/thong-tin-ky-thi/vstep-format': '', '#/ho-so-thi': 'Đăng ký thi', '#/lich-thi': 'Đơn vị tổ chức thi', '#/don-dang-ky-thi': 'Đơn đăng ký thi', '#/xuat-ban': 'Xuất bản', '#/lich-su': 'Lịch sử' };
const ADMIN_OLD = { '#/s/dash': '#/tong-quan', '#/e/VSTEP_SESSIONS/0': '#/soan/khoa-hoc/vstep-b1ft/0',
  /* Mục đã gộp vào trình soạn trực quan: link cũ mở đúng chỗ trong trình soạn */
  '#/noi-dung-buoi': '#/soan/khoa-hoc/vstep-b1ft', '#/noi-dung-buoi/0/~parts/2/~pages/1': '#/soan/khoa-hoc/vstep-b1ft/0/2/1', '#/lo-trinh-buoi': '#/soan/khoa-hoc',
  '#/de-luyen-tap': '#/soan/luyen-tap', '#/de-luyen-tap/0/~blocks/0/~qs/1': '#/soan/luyen-tap/mixed/0/0/1', '#/de-thi-thu/2': '#/soan/thi-thu/2', '#/e/EXAMS': '#/thong-tin-ky-thi/exams', '#/s/examregs': '#/ho-so-thi', '#/s/publish': '#/xuat-ban',
  /* Link của menu trước khi sắp lại theo việc (16/12/2026) */
  '#/khoa-hoc/0/~targetName': '#/thong-tin-khoa/0/~targetName', '#/module/~vocab': '#/thong-tin-module/~vocab', '#/dieu-hanh-mentor': '#/hang-cho-mentor', '#/module/vocab': '#/bo-tu-vung' };
(async () => {
  const b = await chromium.launch(); let fail = 0;
  const check = (c, msg) => { console.log((c ? 'ok   ' : 'FAIL ') + msg); if (!c) fail++; };
  const p = await b.newPage({ viewport: { width: 1280, height: 800 } }); const errs = [];
  await p.addInitScript(() => { try { localStorage.setItem('itts-demo-off', '1'); } catch (e) { /* about:blank */ } }); /* cần trạng thái trống, không dữ liệu mẫu */
  p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
  /* Mỗi link mở bằng một lần tải trang mới (như dán link vào trình duyệt) */
  const open = async (u) => { await p.goto('about:blank'); await p.goto(u); await p.waitForTimeout(250); };
  const titles = new Set();
  for (const r of NEW) {
    await open(BASE + 'index.html' + r);
    const t = await p.title(), nf = /Không tìm thấy/.test(await p.locator('#app').innerText()), h = await p.evaluate(() => App.loc.hash || '#/');
    titles.add(t);
    check(!errs.length && !nf && (h === r || r.indexOf('/buoi-') > 0), `${r} → ${h} · ${t}${errs.length ? ' · ' + errs.join(' | ') : ''}${nf ? ' · KHÔNG TÌM THẤY' : ''}`); errs.length = 0;
  }
  check(titles.size > NEW.length * 0.6, `tiêu đề tab khác nhau theo trang (${titles.size}/${NEW.length})`);
  for (const [o, n] of Object.entries(OLD)) {
    await open(BASE + 'index.html' + o);
    const h = await p.evaluate(() => App.loc.hash);
    check(h === n && !errs.length, `link cũ ${o} → ${h}${h !== n ? ' (cần ' + n + ')' : ''}`); errs.length = 0;
  }
  /* Nút quay lại: link cũ không làm kẹt lịch sử */
  await open(BASE + 'index.html#/luyen-tap');
  await p.evaluate(() => { location.hash = '#/mock'; }); await p.waitForTimeout(250);
  check(await p.evaluate(() => App.loc.hash) === '#/thi-thu/kho-de-vstep', 'bấm link cũ trong app → URL mới');
  await p.goBack(); await p.waitForTimeout(250);
  check(await p.evaluate(() => App.loc.hash) === '#/luyen-tap/kho-de-vstep' && /Luyện tập VSTEP/.test(await p.title()), 'quay lại về Luyện tập');
  await p.goForward(); await p.waitForTimeout(250);
  check(await p.evaluate(() => App.loc.hash) === '#/thi-thu/kho-de-vstep', 'tiến tới Thi thử');
  /* Bấm menu: aria-current đúng mục */
  await p.click('.side [data-nhanh=modules] .nav-cha'); await p.waitForTimeout(250);
  check(await p.evaluate(() => App.loc.hash) === '#/module' && await p.locator('.side [data-nhanh=modules] .nav-cha').getAttribute('aria-current') === 'true', 'menu Module khác');
  /* Buổi học: URL theo phần */
  await open(BASE + 'index.html#/khoa-hoc/vstep-b1ft/buoi-1');
  check(/\/buoi-1\/phan-\d$/.test(await p.evaluate(() => App.loc.hash)), 'buổi học: URL ghi phần đang học ' + await p.evaluate(() => App.loc.hash));
  const parts = await p.locator('[data-part]').count();
  if (parts > 1) {
    await p.evaluate(() => { App.store.get().unlockAll = true; App.store.save(); });
    await open(BASE + 'index.html#/khoa-hoc/vstep-b1ft/buoi-1/phan-3');
    check(await p.evaluate(() => App.loc.hash) === '#/khoa-hoc/vstep-b1ft/buoi-1/phan-3', 'mở thẳng Phần 3 từ URL');
    await p.locator('[data-part="1"]').first().click(); await p.waitForTimeout(250);
    check(await p.evaluate(() => App.loc.hash) === '#/khoa-hoc/vstep-b1ft/buoi-1/phan-2', 'chọn Phần 2 → URL đổi theo');
    await p.evaluate(() => { App.store.get().unlockAll = false; App.store.save(); });
  }
  check(!errs.length, 'không lỗi JS ' + errs.join(' | ')); errs.length = 0;
  /* Đang làm dở mà bấm Back trình duyệt hoặc nút quay lại trong app: phải hỏi trước khi thoát */
  for (const [start, how] of [['#/luyen-tap/luyen-nhanh', 'back'], ['#/luyen-tap/luyen-nhanh', 'app'], ['#/luyen-tap/doc/de-1', 'back'], ['#/luyen-tap/doc/de-1', 'app']]) {
    await open(BASE + 'index.html#/luyen-tap'); await p.evaluate((h) => { localStorage.removeItem('itts-exam-nhanh-daily'); location.hash = h; }, start); /* lượt Luyện nhanh dở được giữ lại: bỏ đi để bắt đầu từ câu 1 */ await p.waitForTimeout(300);
    if (await p.locator('.clk-intro [data-act="begin"]').count()) { await p.click('.clk-intro [data-act="begin"]'); await p.waitForTimeout(200); } /* màn chờ Bắt đầu */
    if (/luyen-nhanh/.test(start)) { await p.click('#view .opt'); await p.click('#view [data-act=check]'); await p.waitForTimeout(150); } /* Luyện nhanh chỉ hỏi khi đã chọn đáp án */
    if (how === 'back') await p.goBack(); else await p.click('.crumb a.ib, .exam-bar a.ib');
    await p.waitForTimeout(300);
    const dlg = await p.locator('[role=dialog]').count(), h = await p.evaluate(() => App.loc.hash);
    check(dlg > 0 && h === start, `hỏi trước khi thoát ${start} (${how === 'back' ? 'Back trình duyệt' : 'nút trong app'})`);
  }
  /* Trang quản trị */
  { const M = require('./may-chu-gia')(); await M.noi(p); await p.addInitScript((k) => { try { localStorage.setItem('itts-mq-key', k); } catch (e) { /* trang trống */ } }, M.KEY); } /* mục có dữ liệu học viên cần mật khẩu máy chủ (cua.js) */
  for (const [r, name] of Object.entries(ADMIN)) {
    await open(BASE + 'admin.html' + r);
    const t = await p.title(), on = await p.locator('.qtr-ni.on').count();
    check(!errs.length && (!name || t.indexOf(name) === 0) && on === 1 && await p.evaluate(() => App.loc.hash) === r, `admin ${r} · ${t}${errs.length ? ' · ' + errs.join(' | ') : ''}`); errs.length = 0;
  }
  for (const [o, n] of Object.entries(ADMIN_OLD)) {
    await open(BASE + 'admin.html' + o);
    const h = await p.evaluate(() => App.loc.hash);
    check(h === n && !errs.length, `admin link cũ ${o} → ${h}`); errs.length = 0;
  }
  const bad = await p.evaluate(() => [...document.querySelectorAll('a[href^="#/"]')].map((a) => a.getAttribute('href')).filter((h) => /^#\/[se]\//.test(h)));
  check(!bad.length, 'admin không còn link dạng cũ ' + bad.slice(0, 5).join(', '));
  await b.close(); console.log(fail ? `${fail} failed` : 'all passed'); process.exit(fail ? 1 : 0);
})();
