/* Công tắc kỳ thi (EXAMS[kỳ thi].on, admin › Thông tin kỳ thi): tắt TOEIC thì khách và học viên không thấy TOEIC ở đâu, không mở được bằng link,
   người đã mua vẫn học; trang quản trị vẫn thấy đủ. Chạy: python3 scripts/may-chu.py & node scripts/exam-off-test.js */
const { chromium } = require('./chu-thuong.js');
const BASE = process.env.BASE || 'http://localhost:8765/';
let bad = 0; const ok = (c, t, x) => { if (!c) bad++; console.log((c ? 'ok   ' : 'FAIL ') + t + (c || x == null ? '' : '  ·  ' + JSON.stringify(x))); };
(async () => {
  const b = await chromium.launch();
  const open = async (login) => { const c = await b.newContext({ viewport: { width: 1280, height: 900 } }), p = await c.newPage(); p.on('pageerror', (e) => ok(false, 'lỗi JS: ' + e.message)); await p.route(/script\.google|ytimg|fonts\.g|youtube/, (r) => r.abort());
    await p.addInitScript((l) => { try { if (l != null) sessionStorage.setItem('itts-login', l); sessionStorage.setItem('itts-tour-off', '1'); } catch (e) { /* bỏ qua */ } }, login); return p; };
  const go = async (p, h) => { await p.evaluate((x) => { location.hash = x; App.reroute && App.reroute(); }, h); await p.waitForTimeout(350); };
  const seen = (p) => p.evaluate(() => { const t = document.body.innerText; const i = t.indexOf('TOEIC'); return i < 0 ? '' : t.slice(Math.max(0, i - 60), i + 40).replace(/\s+/g, ' '); });
  for (const [who, login] of [['học viên mẫu', null], ['khách', '']]) {
    const p = await open(login); await p.goto(BASE + 'index.html'); await p.waitForFunction(() => window.App && App.EXAMS && document.querySelector('#view, #full'));
    ok(await p.evaluate(() => App.examList().includes('TOEIC')), who + ': mặc định có TOEIC');
    await p.evaluate(() => { App.EXAMS.TOEIC.on = false; App.store.get().gExam = 'TOEIC'; if (App.applyOwned) App.applyOwned(); }); /* như khi admin xuất bản rồi app tải lại: tài khoản mẫu có đủ kỳ thi (RULES.demoAll) không còn giữ TOEIC */
    for (const h of ['#/', '#/khoa-hoc', '#/luyen-tap', '#/thi-thu', '#/chon-lo-trinh', '#/ho-so', '#/lo-trinh', '#/bang-gia', '#/thanh-toan', '#/gio-hang', '#/danh-hieu', '#/hoi-mentor', '#/khoa-hoc/toeic-450', '#/khoa-hoc/toeic-450/buoi-1', '#/luyen-tap/tong-hop/mix-toeic-450-1', '#/huong-dan']) { await go(p, h); const t = await seen(p); ok(!t, who + ' ' + h + ': không còn TOEIC', t); }
    ok(await p.evaluate(() => !App.findCourse('toeic-450') && !App.examList().includes('TOEIC')), who + ': khóa TOEIC không mở, không bán được');
    if (login == null) { await p.evaluate(() => { App.COURSES.find((c) => c.id === 'toeic-450').owned = true; const st = App.store.get(); st.ownedCourses = (st.ownedCourses || []).concat('toeic-450'); App.store.save(); }); /* mua thật thì khóa nằm trong ownedCourses */ await go(p, '#/khoa-hoc/toeic-450/buoi-3'); ok(await p.evaluate(() => !!document.querySelector('.tv-cover')), 'đã mua khóa TOEIC: vẫn học được khi kỳ thi đang tắt'); }
    await p.context().close();
  }
  const a = await open(null); await a.goto(BASE + 'admin.html#/thong-tin-ky-thi'); await a.waitForTimeout(2500);
  ok(await a.evaluate(() => { App.EXAMS.TOEIC.on = false; return App.examList().includes('TOEIC') && !!App.findCourse('toeic-450'); }), 'trang quản trị: kỳ thi tắt vẫn soạn được');
  await a.click('tr:has(b:text-is("TOEIC")) .qtr-sw'); await a.click('text=Lưu thay đổi'); await a.waitForTimeout(1200); ok(await a.evaluate(() => Object.keys(localStorage).some((k) => /"TOEIC":\{[^}]*"on":false/.test(localStorage.getItem(k) || ''))), 'trang quản trị › Thông tin kỳ thi: gạt công tắc là lưu nháp'); await a.screenshot({ path: process.env.SHOT || '/dev/null', type: 'png' }).catch(() => {});
  await b.close(); console.log(bad ? bad + ' failed' : 'all passed'); process.exit(bad ? 1 : 0);
})();
