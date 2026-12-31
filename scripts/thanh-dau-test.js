/* Thanh đầu trang của khách không ngợp (docs/10 mục 87): số mục, số nút, khoảng thở, một nút nhấn, không tràn. Thước, con số: thanh-dau-do.js (web dùng chung).
   Cần máy chủ: python3 scripts/may-chu.py &   Chạy: node scripts/thanh-dau-test.js (~10 giây) */
const { chromium } = require('./chu-thuong.js').hienThu(), { doThanh, soi, thuThuoc } = require('./thanh-dau-do.js');
const B = process.env.BASE || 'http://localhost:8765/index.html', G = B.replace(/[^/]*$/, '');
/* CHỜ QUYẾT: thanh khách chật từ trước khi có luật (anh từng chốt từng mục). Số dưới là mức đang có, chỉ được tốt hơn; anh chọn cách gọn rồi thì xóa. Theo bề rộng cửa sổ */
const CHO = (w) => ({ tong: 10, ke: w < 1024 ? 8 : w < 1100 ? 11 : 13 });
const CHON = { thanh: '.topbar.g-top', menu: '.g-tnav', logo: '.brand' };
(async () => {
  const b = await chromium.launch(); let hong = 0; const ok = (x, t) => { console.log((x ? 'OK   ' : 'FAIL ') + t); if (!x) hong++; };
  { const p = await b.newPage(), e = await thuThuoc(p); ok(!e, e || 'thước đo bắt đủ mẫu sai, không báo nhầm mẫu đúng'); await p.close(); }
  await Promise.all([800, 1024, 1100, 1280, 1366, 1440, 1920].map(async (w) => {
    const c = await b.newContext({ viewport: { width: w, height: 760 }, locale: 'vi-VN', reducedMotion: 'reduce' }), p = await c.newPage();
    await c.route((u) => /^http/.test(u.protocol) && !u.href.startsWith(G), (r) => r.abort());
    await p.goto(G + 'version.json'); await p.evaluate(() => { localStorage.setItem('itts-tour-off', '1'); sessionStorage.setItem('itts-login', ''); });
    await p.goto(B); await p.waitForSelector('.g-tnav a', { timeout: 30000 }); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    let m, r; for (let i = 0; i < 6; i++) { m = await p.evaluate(doThanh, CHON); r = soi(m, CHO(w)); if (!r.loi.length) break; await p.waitForTimeout(300); } /* máy bận thì trang thu menu chậm */
    ok(!r.loi.length, `khách ${w}px: ${m.muc} mục, ${m.tong} thứ, cách nhau ${m.ke}px` + (r.loi.length ? '\n       ' + r.loi.join('\n       ') : '') + (r.cho.length ? '\n       chờ quyết: ' + r.cho.join('; ') : '')); if (process.env.SO) console.log(w, JSON.stringify(m)); await c.close();
  }));
  await b.close(); console.log(hong ? `${hong} lỗi` : 'all passed'); process.exit(hong ? 1 : 0);
})();
