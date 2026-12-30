/* Thẻ khóa ở trang Khóa học không được cao trở lại (anh 23/12/2026: "để mức độ chiếm dụng chiều cao màn hình giảm thêm nữa"),
   mà vẫn đủ mọi thành phần, không tràn ngang, bé không đè nút. Chạy: python3 scripts/may-chu.py & node scripts/cao-the-test.js */
const { chromium } = require('./chu-thuong.js'), GOC = process.env.BASE || 'http://localhost:8765/index.html';
const CAO = { 1440: 400, 1024: 450, 768: 500, 390: 640 }; /* chiều cao tối đa của một thẻ, px */
const CO = { 'nhãn mục tiêu': '.hz-k', 'tên bài': '.hz-t', 'chặng, số bài đã học': '.hz-s', 'nút học': '.hz-a .b-r', 'xem tất cả bài học': '.hz-a .b-o', 'đường bài học': '.rd', 'dải bài đang chọn': '.rd-i', 'các chặng': '.g-own-st .gl-ci', 'học tới ngày': '.g-own-l2 b', 'gia hạn': '[data-renew]', 'đổi mục tiêu': '.g-own-chg' };
(async () => {
  let bad = 0; const check = (ok, t) => { if (!ok) bad++; console.log(`  ${ok ? '✓' : '✗'} ${t}`); }, b = await chromium.launch();
  for (const w of Object.keys(CAO).map(Number)) {
    const p = await b.newPage({ viewport: { width: w, height: w < 500 ? 844 : 900 } }); p.on('pageerror', (e) => check(false, 'lỗi trang: ' + e.message)); await p.route(/script\.google|youtube|googletag/, (r) => r.abort());
    await p.addInitScript(() => { localStorage.setItem('itts-tour-off', '1'); sessionStorage.setItem('itts-login', 'u1'); localStorage.setItem('itts-login-last', 'u1'); localStorage.setItem('itts-accounts', JSON.stringify([{ id: 'u1', name: 'Lan', phone: '0900000001', pw: 'x' }])); });
    await p.goto(GOC); await p.waitForFunction(() => window.App && App.curView);
    await p.evaluate(() => { const A = App, s = A.store.get(), it = []; ['VSTEP', 'APTIS'].forEach((e) => A.pathOf(e).forEach((cid) => it.push({ name: cid, cid, kind: 'Khóa học', at: Date.now() - 5 * 864e5, months: 6, days: 180, bundle: e, price: 1, paid: 1 })));
      s.account = { v2: 1, v3: 1, items: it }; s.ownedCourses = it.map((i) => i.cid); s.profile.starts = { VSTEP: 'vstep-b1', APTIS: 'aptis-b1' }; s.profile.goals = { VSTEP: { v: 'B1', by: 'ask' }, APTIS: { v: 'B1', by: 'ask' } }; s.profile.focus = { ex: 'VSTEP', at: Date.now() }; s.lessons = {}; A.sessionsOf('vstep-b1ft').slice(0, 3).forEach((x) => { A.store.lesson(x.id).done = true; }); A.store.save(); });
    await p.reload(); await p.waitForFunction(() => window.App && App.curView); await p.waitForTimeout(800); await p.keyboard.press('Escape'); await p.waitForTimeout(500);
    await p.evaluate(() => { App.loc.hash = '#/khoa-hoc'; }); await p.waitForSelector('.g-own1 .rd'); await p.waitForTimeout(900);
    const R = await p.evaluate((CO) => ({ tran: document.documentElement.scrollWidth > innerWidth + 1, the: [...document.querySelectorAll('.g-own1')].map((e) => {
      const r = (x) => x.getBoundingClientRect(), hien = (x) => x && r(x).height > 0, be = [...e.querySelectorAll('.rd-it .rd-n.cur .mascot')].filter(hien)[0], nut = [...e.querySelectorAll('.hz-a .btn, .rd-i')];
      return { ex: e.dataset.ex, cao: Math.round(r(e).height), thieu: Object.keys(CO).filter((k) => !hien(e.querySelector(CO[k]))), de: !!be && nut.some((n) => r(n).top < r(be).bottom - 1 && r(n).bottom > r(be).top + 1 && r(n).left < r(be).right && r(n).right > r(be).left) }; }) }), CO);
    console.log(w + 'px'); check(R.the.length === 2, 'có đủ 2 thẻ'); check(!R.tran, 'không tràn ngang');
    R.the.forEach((t) => { check(t.cao <= CAO[w], `${t.ex}: cao ${t.cao}px, tối đa ${CAO[w]}px`); check(!t.thieu.length, `${t.ex}: đủ thành phần${t.thieu.length ? ', thiếu ' + t.thieu.join(', ') : ''}`); check(!t.de, `${t.ex}: bé không đè nút`); });
    /* chưa chọn học từ chặng nào: thẻ chỉ có tên mục tiêu, không kèm bé, cao theo chữ (anh 31/12/2026: "Bỏ icon trái dâu ở dưới khóa học") */
    await p.evaluate(() => { const s = App.store.get(); s.profile.starts = {}; s.lessons = {}; App.store.save(); }); await p.reload(); await p.waitForSelector('.g-own1 .hz'); await p.waitForTimeout(700);
    const G = await p.evaluate(() => [...document.querySelectorAll('.g-own1 .hz')].map((e) => ({ be: [...e.querySelectorAll('.mascot')].filter((x) => x.getBoundingClientRect().height).length, cao: e.offsetHeight, duong: !!e.querySelector('.rd') }))), gon = G.filter((x) => !x.duong);
    check(G.length > 0 && G.every((x) => !x.be), 'thẻ mục tiêu không kèm hình bé'); check(gon.length > 0 && gon.every((x) => x.cao <= (w < 641 ? 170 : 120)), 'thẻ chưa chọn chặng cao theo chữ ' + JSON.stringify(gon.map((x) => x.cao)));
    /* tên bài dài xuống hai dòng thì vẫn trong mức; đừng để kết quả phụ thuộc máy đo chữ rộng hay hẹp vài px */
    if (w >= 760) { const h = await p.evaluate(() => { const e = document.querySelector('.g-own1'), t = e.querySelector('.hz-t'); t.textContent = 'Bài 4 · The waiting game - Getting around the city'; return [Math.round(e.getBoundingClientRect().height), t.getClientRects().length && Math.round(t.offsetHeight / parseFloat(getComputedStyle(t).lineHeight))]; }); check(h[0] <= CAO[w], `tên bài dài (${h[1]} dòng): cao ${h[0]}px, tối đa ${CAO[w]}px`); }
    await p.close();
  }
  await b.close(); console.log(bad ? 'CÒN ' + bad + ' LỖI' : 'ĐẠT'); process.exit(bad ? 1 : 0);
})();
