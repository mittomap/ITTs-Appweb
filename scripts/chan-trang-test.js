/* Chân trang của trung tâm (next/man/nen/ChanTrang.tsx, anh 30/12/2026): mọi trang khách đều có, đủ liên hệ và link chính sách, đáy trang không bị thanh tab hay bé nổi che;
   người đã đăng nhập, màn làm bài thì không có; bản dự phòng khớp web khi repo web đặt cạnh.
   python3 scripts/may-chu.py & node scripts/chan-trang-test.js   (~25 giây) */
const { chromium } = require('playwright'), path = require('path');
const G = (process.env.BASE || 'http://localhost:8765/').replace(/[^/]*$/, ''), KHACH = ['', 'tu-van/', 'hoc-thu/', 'khoa-hoc/', 'hoc-cung-mentor/', 'giao-vien-1-1/', 'khoa-hoc/vstep-b1ft/', 'chon-lo-trinh/vstep/', 'luyen-tap/', 'thi-thu/', 'ho-so/', 'gio-hang/', 'khong-co-trang/'];
let sai = 0; const ok = (d, m, c) => { if (!d) sai++; console.log((d ? '  ✓ ' : '  ✗ ') + m + (d || c === undefined ? '' : ' → ' + JSON.stringify(c).slice(0, 300))); };
(async () => {
  const b = await chromium.launch();
  const xem = async (vp, ai, ds, f) => { const c = await b.newContext({ viewport: vp, isMobile: vp.width < 760, hasTouch: vp.width < 760 }); await c.route(/thetutors\.edu\.vn/, (r) => r.abort());
    await c.addInitScript((a) => { try { localStorage.setItem('itts-login-last', a); } catch (e) { /* trang trống */ } }, ai);
    for (const u of ds) { const p = await c.newPage(); await p.goto(G + u); await p.waitForFunction(() => window.App && App.curView && App.curView() && !App.curView().cho, null, { timeout: 20000 }); await p.waitForTimeout(400); await f(p, u); await p.close(); } await c.close(); };
  const khach = (ten) => async (p, u) => {
    /* Trang có thể dài thêm khi ảnh tải: cuộn hai lần */
    for (let i = 0; i < 2; i++) { await p.evaluate(() => scrollTo(0, 1e7)); await p.waitForTimeout(450); }
    const r = await p.evaluate(() => { const f = document.querySelector('.ct-foot'); if (!f) return null; const L = [...f.querySelectorAll('a')].map((a) => a.href), P = [...f.querySelectorAll('p')].pop().getBoundingClientRect();
      const che = [...document.querySelectorAll('.tabbar, .tutor-fab')].filter((x) => { const q = x.getBoundingClientRect(); return q.width && getComputedStyle(x).visibility !== 'hidden' && q.top < P.bottom - 1 && q.bottom > P.top && q.left < P.right && q.right > P.left; }).map((x) => x.className);
      return { cs: App.CHAN_TRANG.policies.filter((x) => !L.some((h) => h.endsWith('/' + x.slug + '/'))).map((x) => x.slug), tel: L.some((h) => h.startsWith('tel:')), zalo: L.some((h) => h.includes('zalo.me')), mst: /mã số thuế 0316357711/i.test(f.textContent) && /Công ty TNHH/.test(f.textContent) && /Trần Văn Giáp/.test(f.textContent) && L.some((h) => h.startsWith('mailto:')) && !/[{}]/.test(f.textContent) && App.CHAN_TRANG.policies.length === 7, che, tran: document.documentElement.scrollWidth - innerWidth, mep: innerWidth >= 760 && !document.querySelector('.b-top') ? Math.round(Math.abs(f.querySelector('img').getBoundingClientRect().left - document.querySelector('.topbar .brand').getBoundingClientRect().left)) : 0, kin: Math.abs(document.documentElement.scrollHeight - scrollY - f.getBoundingClientRect().bottom) < 3, an: [...f.querySelectorAll('a')].filter((a) => App.examOff && Object.keys(App.EXAMS).some((e) => App.examOff(e) && a.href.endsWith('/' + e.toLowerCase() + '/'))).length }; });
    ok(r && !r.cs.length && r.tel && r.zalo && r.mst && !r.che.length && r.tran <= 0 && r.mep <= 4 && r.kin && !r.an, `${ten}, khách: /${u}`, r); };
  const khong = (ten) => async (p, u) => ok(!(await p.$('.ct-foot')), `${ten}: /${u} không có chân trang`);
  await Promise.all([xem({ width: 1440, height: 900 }, '', KHACH, khach('máy tính')), xem({ width: 390, height: 844 }, '', KHACH, khach('điện thoại')), xem({ width: 1024, height: 768 }, '', KHACH.slice(0, 5), khach('màn 1024')), xem({ width: 800, height: 1100 }, '', KHACH.slice(0, 5), khach('máy tính bảng')), xem({ width: 1440, height: 900 }, 'demo', ['', 'khoa-hoc/', 'luyen-tap/'], khong('đã đăng nhập'))]);
  /* Nút theo dõi fanpage cạnh Đăng nhập (Khung.tsx NutFanpage, anh 31/12/2026): đúng link, sát Đăng nhập, không mục nào ở thanh trên đè nhau */
  await Promise.all([320, 390, 760, 860, 1100, 1440].map((w) => xem({ width: w, height: 800 }, '', [''], async (p) => {
    const r = await p.evaluate(() => { const f = document.querySelector('.topbar .chip-fb'), q = [...document.querySelectorAll('.topbar .brand-logo img, .topbar .g-tn, .topbar .stats>*')].map((x) => x.getBoundingClientRect()).filter((x) => x.width > 1).sort((a, c) => a.left - c.left);
      return f && { link: f.href === App.CONTACT.facebook2 && f.target === '_blank' && !!f.getAttribute('aria-label'), canh: f.nextElementSibling && f.nextElementSibling.matches('.chip-login'), de: q.some((x, i) => i && x.left < q[i - 1].right), tran: document.documentElement.scrollWidth - innerWidth }; });
    ok(r && r.link && r.canh && !r.de && r.tran <= 0, `màn ${w}: nút fanpage cạnh Đăng nhập, thanh trên không đè nhau`, r); })));
  await xem({ width: 1440, height: 900 }, 'demo', [''], async (p) => ok(!(await p.$('.chip-fb')), 'đã đăng nhập: không có nút fanpage trên thanh đầu trang'));
  await b.close();
  const r = require('child_process').spawnSync(process.execPath, [path.join(__dirname, 'chan-trang-chep.js'), '--xem'], { encoding: 'utf8' }); ok(!r.status, r.stdout.trim());
  console.log(sai ? `✗ ${sai} lỗi` : '✓ Chân trang: đạt'); process.exit(sai ? 1 : 0);
})();
