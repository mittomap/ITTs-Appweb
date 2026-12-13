/* Kiểm tra nhanh bản đóng gói: mở các trang chính, không được có lỗi JS; chơi hết một lượt Luyện nhanh 5 phút.
   Chạy: python3 -m http.server 8765 (ở thư mục gốc), rồi node scripts/smoke-test.js  (cần Playwright) */
const { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://localhost:8765/index.html';
const ROUTES = ['#/', '#/khoa-hoc', '#/khoa-hoc/vstep-b1', '#/khoa-hoc/vstep-b1/buoi-1', '#/luyen-tap', '#/thi-thu', '#/module', '#/tien-do', '#/ho-so', '#/luyen-tap/luyen-nhanh', '#/luyen-tap/dang-cau/y-chinh', '#/luyen-tap/dang-cau/hoi-thoai', '#/dang-ky-thi', '#/dang-ky-thi/moi', '#/thanh-toan/vstep-a2', '#/thanh-toan', '#/gio-hang', '#/ho-so/dang-ky-thi', '#/exam-reg/new'];
(async () => {
  const b = await chromium.launch(); let fail = 0;
  const check = (c, msg) => { console.log((c ? 'ok   ' : 'FAIL ') + msg); if (!c) fail++; };
  for (const vp of [{ width: 1280, height: 800 }, { width: 390, height: 844 }]) {
    const p = await b.newPage({ viewport: vp }); const errs = [];
    p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
    for (const r of ROUTES) { await p.goto('about:blank'); await p.goto(BASE + r); await p.waitForTimeout(300); check(!errs.length && (await p.locator('#app').innerText()).length > 50, `${vp.width}px ${r}${errs.length ? ': ' + errs.join(' | ') : ''}`); errs.length = 0; }
    /* Tour hướng dẫn: mọi bước đang dùng phải tìm thấy chỗ để chỉ (thuộc tính data-tour-at) trên Trang chủ; Tiến độ không có trên điện thoại.
       Lỗi ở đây nghĩa là giao diện vừa đổi làm mất chỗ tour chỉ vào: gắn lại data-tour-at hoặc sửa bước trong A.TOUR. */
    await p.goto('about:blank'); await p.goto(BASE + '#/khoa-hoc'); await p.waitForTimeout(300);
    await p.click('[data-tour-open]'); await p.waitForTimeout(700);
    const miss = await p.evaluate(() => (window.App.TOUR || []).filter((s) => s.on !== false && s.at !== 'center' && !(s.at === 'progress' && innerWidth < 760)).map((s) => s.at).filter((at) => ![...document.querySelectorAll(`[data-tour-at="${at}"]`)].some((e) => e.getClientRects().length)));
    check(!miss.length, `tour ${vp.width}px: đủ chỗ chỉ cho mọi bước${miss.length ? ', thiếu: ' + miss.join(', ') : ''}`);
    check(await p.evaluate(() => location.hash) === '#/' && await p.locator('.tour .tour-card [data-tour="next"]').count() === 1, `tour ${vp.width}px: nút dấu hỏi mở tour ở Trang chủ`);
    await p.keyboard.press('Escape'); await p.waitForTimeout(400);
    check(await p.locator('.tour').count() === 0, `tour ${vp.width}px: Esc đóng tour`);
    await p.goto('about:blank'); await p.goto(BASE + '#/luyen-tap/luyen-nhanh'); await p.waitForTimeout(300);
    check(await p.locator('.clk-intro [data-act="begin"]').count() === 1 && await p.locator('.clk-intro a[href="#/luyen-tap"]').count() === 1, 'drill: start screen has Bắt đầu + Hủy');
    await p.click('[data-act="begin"]'); await p.waitForTimeout(200);
    check(await p.locator('.dr-hero .mascot, .dr-hero svg').count() > 0, 'drill: buddy in hero');
    check(await p.locator('.dr-dots li').count() === 5, 'drill: 5 progress dots');
    for (let i = 0; i < 5; i++) {
      await p.click('.dr [data-pk="0"]'); await p.waitForTimeout(100);
      check(await p.locator('.dr-dots li.ok, .dr-dots li.no').count() === i + 1, `drill: dot ${i + 1} marked`);
      await p.click('[data-act="next"]'); await p.waitForTimeout(100);
    }
    check(await p.locator('.dr-end .dr-tile').count() === 4, 'drill: summary tiles');
    await p.click('[data-act="again"]'); await p.waitForTimeout(100);
    check(await p.locator('.dr-dots li.cur').count() === 1 && /0 XP/.test(await p.locator('.dr-pill.xp').innerText()), 'drill: replay resets');
    check(!errs.length, 'drill: no JS errors ' + errs.join(' | '));
    await p.close();
  }
  /* Trang quản trị: mở được, không trắng, không lỗi JS (cả bản chạy riêng như artifact quản trị: flag-standalone.js) */
  const fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '..'), ORIGIN = BASE.replace(/\/[^/]*$/, '/');
  for (const f of ['index.html', 'admin.html']) { /* mọi file nội bộ trang HTML trỏ tới phải có thật (tránh trang trắng vì file đóng gói đã xóa) */
    const refs = [...fs.readFileSync(path.join(ROOT, f), 'utf8').matchAll(/(?:src|href)="(?!https?:|#|data:)([^"?#]+)/g)].map((m) => m[1]);
    const miss = refs.filter((r) => !fs.existsSync(path.join(ROOT, r)));
    check(!miss.length, `${f}: đủ ${refs.length} file được trỏ tới${miss.length ? ', thiếu: ' + miss.join(', ') : ''}`);
  }
  fs.writeFileSync(path.join(ROOT, 'admin-standalone.test.html'), fs.readFileSync(path.join(ROOT, 'admin.html'), 'utf8').replace('src/admin/flag.js', 'src/admin/flag-standalone.js'));
  try {
    for (const page of ['admin.html', 'admin-standalone.test.html']) {
      const p = await b.newPage({ viewport: { width: 1280, height: 800 } }); const errs = [];
      p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
      for (const r of ['', '#/tong-quan', '#/phan-anh', '#/khoa-hoc', '#/dang-ky-thi', '#/s/dash', '#/e/COURSES', '#/toc-do-hoc']) {
        await p.goto('about:blank'); await p.goto(ORIGIN + page + r); await p.waitForTimeout(400);
        const len = (await p.locator('#admin').innerText()).length, crash = await p.locator('.ad-crash').count();
        check(!errs.length && !crash && len > 200, `admin ${page}${r}: ${len} ký tự${crash ? ', hiện bảng lỗi' : ''}${errs.length ? ': ' + errs.join(' | ') : ''}`); errs.length = 0;
      }
      await p.close();
    }
  } finally { fs.unlinkSync(path.join(ROOT, 'admin-standalone.test.html')); }
  await b.close(); console.log(fail ? `${fail} failed` : 'all passed'); process.exit(fail ? 1 : 0);
})();
