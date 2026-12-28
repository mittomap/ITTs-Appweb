/* Bìa thẻ khóa ở Trang chủ của học viên đã mua (TheKhoa ở next/man/khoa-hoc/the.tsx, chỗ duy nhất còn hiện bìa): bìa mặc định không chữ, thân thẻ không
   lặp logo, trình độ, ảnh bìa từ admin hiển thị, link hỏng rơi về nền màu. Xem cả máy tính và điện thoại.
   Chạy: python3 scripts/may-chu.py & node scripts/cover-test.js  (~15 giây; smoke-test.js tự gọi) */
const { chromium } = require('./chu-thuong.js');
const GOC = (process.env.BASE || 'http://localhost:8765/index.html').replace(/[^/]*$/, '');
(async () => {
  const b = await chromium.launch(); let fail = 0;
  const ok = (c, m, x) => { console.log((c ? 'PASS ' : 'FAIL ') + m + (c || x == null ? '' : ' → ' + JSON.stringify(x))); if (!c) fail++; };
  for (const [file, w] of [['index.html', 1280], ['index.html', 390], ['dev.html', 1280]]) {
    const T = (t) => `${file} ${w}px: ${t}`, errs = [], p = await b.newPage({ viewport: { width: w, height: 900 } });
    p.on('pageerror', (e) => errs.push(e.message)); await p.route(/script\.google|youtube|googletag/, (r) => r.abort());
    await p.addInitScript(() => { localStorage.setItem('itts-tour-off', '1'); sessionStorage.setItem('itts-login', 'u1'); localStorage.setItem('itts-login-last', 'u1'); localStorage.setItem('itts-accounts', JSON.stringify([{ id: 'u1', name: 'Lan', phone: '0900000001', pw: 'x' }])); });
    const the = () => p.waitForSelector('.course-card.owned .c-cover', { timeout: 15000 });
    await p.goto(GOC + file); await p.waitForFunction(() => window.App && App.curView);
    await p.evaluate(() => {
      const A = App, s = A.store.get(), it = []; ['VSTEP', 'APTIS'].forEach((e) => A.pathOf(e).forEach((cid) => it.push({ name: cid, cid, kind: 'Khóa học', at: Date.now() - 5 * 864e5, months: 6, days: 180, bundle: e, price: 1, paid: 1 })));
      s.account = { v2: 1, v3: 1, items: it }; s.ownedCourses = it.map((i) => i.cid); s.profile.starts = { VSTEP: 'vstep-b1', APTIS: 'aptis-b1' }; s.profile.goals = { VSTEP: { v: 'B1', by: 'ask' }, APTIS: { v: 'B1', by: 'ask' } }; s.profile.focus = { ex: 'VSTEP', at: Date.now() }; A.store.save();
    });
    await p.reload(); await the();
    const r = await p.evaluate(() => {
      const L = [...document.querySelectorAll('.course-card.owned')], bia = L.map((e) => e.querySelector('.c-cover')), h = document.createElement('div');
      h.innerHTML = App.COURSES.filter((c) => !c.cover).map((c) => App.courseCover(c)).join('');
      return { the: L.length, bia: bia.filter((e) => e && e.getBoundingClientRect().height > 40 && e.querySelector('.cv-flag')).length, lap: document.querySelectorAll('.course-card .logo, .course-card .lvl').length, chu: h.textContent.trim(), id: L[0].getAttribute('href').split('/').pop() };
    });
    ok(r.the >= 2 && r.the === r.bia, T(`thẻ nào cũng có bìa (${r.bia}/${r.the})`), r);
    ok(r.chu === '', T('bìa mặc định của mọi khóa không có chữ'), r.chu);
    ok(r.lap === 0, T('thân thẻ không lặp logo, trình độ'));
    /* ảnh bìa anh đặt trong admin (bản nháp xem trước), rồi link hỏng */
    const dat = async (url) => {
      await p.evaluate(([url, id]) => localStorage.setItem('itts-admin-draft', JSON.stringify({ COURSES: App.COURSES.map((x) => (x.id === id ? Object.assign({}, x, { cover: url }) : x)) })), [url, r.id]);
      await p.reload(); await the(); await p.locator('.course-card.owned .c-cover').first().scrollIntoViewIfNeeded(); /* ảnh tải khi cuộn tới (loading=lazy) */ await p.waitForTimeout(700);
      return p.evaluate((id) => { const a = document.querySelector(`.course-card.owned[href="#/khoa-hoc/${id}"] .c-cover`), i = a.querySelector('img'); return { has: a.classList.contains('has-img'), img: !!i && i.getBoundingClientRect().height > 0 && i.naturalWidth > 0, vo: !!i && i.getBoundingClientRect().height > 0 && !i.naturalWidth, svg: !!a.querySelector('svg'), cao: a.getBoundingClientRect().height }; }, r.id);
    };
    const u = await dat('assets/logo.png'); ok(u.has && u.img && !u.svg, T('ảnh bìa từ admin thay bìa mặc định'), u);
    const h = await dat('nope/missing.png'); ok(!h.has && !h.img && !h.vo && h.cao > 40, T('link ảnh hỏng thì còn nền màu, không hiện ảnh vỡ'), h);
    ok(!errs.length, T('không có lỗi JS'), errs); await p.close();
  }
  await b.close(); console.log(fail ? `CÒN ${fail} LỖI` : 'ĐẠT'); process.exit(fail ? 1 : 0);
})();
