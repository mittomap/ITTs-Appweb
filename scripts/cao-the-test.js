/* Trang Khóa học không được cao trở lại (anh 23/12/2026: "để mức độ chiếm dụng chiều cao màn hình giảm thêm nữa"; trang mới 30/12/2026):
   mở ra là thấy ngay các chặng và nút Học tiếp, khối chặng đủ thành phần, không tràn ngang, bé không đè nút. Chạy: python3 scripts/may-chu.py & node scripts/cao-the-test.js */
const { chromium } = require('./chu-thuong.js'), GOC = process.env.BASE || 'http://localhost:8765/index.html';
const CAO = { 1440: 820, 1024: 900, 768: 1030, 390: 1180 }; /* chiều cao tối đa của khối chặng, px */
const CO = { 'thẻ từng khóa': '.kt-c', 'mục tiêu': '.bt h2', 'các chặng': '.kc-s button', 'bé ở chặng đang học': '.kc-s.on .mascot', 'nút học': '#bt-ct [data-tour-at=course-go]', 'ba tốc độ': '.bt-o[data-tocdo=rush]', 'nhịp học': '[data-btnhip]', 'gia hạn': '[data-renew]', 'danh sách bài': '.kc-b .sess-row' };
(async () => {
  let bad = 0; const check = (ok, t) => { if (!ok) bad++; console.log(`  ${ok ? '✓' : '✗'} ${t}`); }, b = await chromium.launch();
  for (const w of Object.keys(CAO).map(Number)) {
    const p = await b.newPage({ viewport: { width: w, height: w < 500 ? 844 : 900 } }); p.on('pageerror', (e) => check(false, 'lỗi trang: ' + e.message)); await p.route(/script\.google|youtube|googletag/, (r) => r.abort());
    await p.addInitScript(() => { localStorage.setItem('itts-tour-off', '1'); sessionStorage.setItem('itts-login', 'u1'); localStorage.setItem('itts-login-last', 'u1'); localStorage.setItem('itts-accounts', JSON.stringify([{ id: 'u1', name: 'Lan', phone: '0900000001', pw: 'x' }])); });
    await p.goto(GOC); await p.waitForFunction(() => window.App && App.curView);
    await p.evaluate(() => { const A = App, s = A.store.get(), it = []; ['VSTEP', 'APTIS'].forEach((e) => A.pathOf(e).forEach((cid) => it.push({ name: cid, cid, kind: 'Khóa học', at: Date.now() - 5 * 864e5, months: 6, days: 180, bundle: e, price: 1, paid: 1 })));
      s.account = { v2: 1, v3: 1, items: it }; s.ownedCourses = it.map((i) => i.cid); s.profile.starts = { VSTEP: 'vstep-b1', APTIS: 'aptis-b1' }; s.profile.goals = { VSTEP: { v: 'B1', by: 'ask' }, APTIS: { v: 'B1', by: 'ask' } }; s.profile.focus = { ex: 'VSTEP', at: Date.now() }; s.lessons = {}; A.sessionsOf('vstep-b1ft').slice(0, 3).forEach((x) => { A.store.lesson(x.id).done = true; }); A.store.save(); });
    await p.reload(); await p.waitForFunction(() => window.App && App.curView); await p.waitForTimeout(800); await p.keyboard.press('Escape'); await p.waitForTimeout(500);
    await p.evaluate(() => { App.loc.hash = '#/khoa-hoc'; }); await p.waitForSelector('.bt .kc-s'); await p.waitForTimeout(900);
    const R = await p.evaluate((CO) => { const r = (x) => x.getBoundingClientRect(), q = (x) => document.querySelector(x), hien = (x) => !!x && r(x).height > 0, be = q('.kc-s.on .mascot'), go = q('#bt-ct [data-tour-at=course-go]'), z = innerHeight; const day = [...document.querySelectorAll('.tabbar, .b-nav, nav')].filter((e) => getComputedStyle(e).position === 'fixed' && r(e).top > z / 2 && r(e).height).map((e) => r(e).top);
      const nut = [...document.querySelectorAll('.bt .btn, .kt-c')]; return { tran: document.documentElement.scrollWidth > innerWidth + 1, cao: Math.round(q('.bt').offsetHeight), go: Math.round(r(go).bottom), day: Math.round(Math.min(z, ...day)), thieu: Object.keys(CO).filter((k) => !hien(q(CO[k]))), de: nut.some((n) => r(n).top < r(be).bottom - 1 && r(n).bottom > r(be).top + 1 && r(n).left < r(be).right && r(n).right > r(be).left) }; }, CO);
    console.log(w + 'px'); check(!R.tran, 'không tràn ngang'); check(R.cao <= CAO[w], `khối chặng cao ${R.cao}px, tối đa ${CAO[w]}px`); check(R.go <= R.day, `nút Học tiếp nằm ngay màn đầu, không phải cuộn (${R.go} / ${R.day})`); check(!R.thieu.length, `đủ thành phần${R.thieu.length ? ', thiếu ' + R.thieu.join(', ') : ''}`); check(!R.de, 'bé không đè nút, đè tab');
    await p.close();
  }
  await b.close(); console.log(bad ? 'CÒN ' + bad + ' LỖI' : 'ĐẠT'); process.exit(bad ? 1 : 0);
})();
