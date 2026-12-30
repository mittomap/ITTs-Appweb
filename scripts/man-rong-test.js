/* Màn hình rộng (docs/10 mục 63): cả app phóng theo cửa sổ, hai lề bằng nhau, bé nổi không đè viền thẻ, màn nào cũng đầy như trên laptop; trang quản trị, Cổng Mentor phóng cùng.
   Cần máy chủ: python3 scripts/may-chu.py &   Chạy: node scripts/man-rong-test.js (~30 giây) */
const { chromium } = require('./chu-thuong.js').hienThu();
const B = process.env.BASE || 'http://localhost:8765/index.html', G = B.replace(/[^/]*$/, '');
let hong = 0; const ok = (x, t) => { console.log((x ? 'OK   ' : 'FAIL ') + t); if (!x) hong++; };
/* [cửa sổ trang rộng, cao, cả trình duyệt rộng, cao, nội dung chiếm ít nhất bao nhiêu % vùng bên phải menu] */
const CO = { 'máy tính bảng 820': [820, 1100, 820, 1180, 75], 'cửa sổ 1024': [1024, 700, 1024, 790, 80], 'cửa sổ 1280': [1280, 720, 1280, 800, 80], 'cửa sổ 1359': [1359, 760, 1359, 850, 80], 'laptop 1366': [1366, 680, 1366, 768, 80], 'laptop 1512': [1512, 860, 1512, 945, 82], 'laptop 1512 thu trình duyệt 80%': [1890, 1085, 1512, 945, 82], 'màn 1920': [1920, 950, 1920, 1040, 82], 'màn 2560': [2560, 1300, 2560, 1400, 82], 'màn siêu rộng 3440': [3440, 1300, 3440, 1400, 70] };
const TRANG = ['', 'khoa-hoc', 'thi-thu', 'luyen-tap', 'module', 'ho-so', 'so-tay'];
(async () => {
  const b = await chromium.launch();
  const mo = async ([w, h, ow, oh], ai) => {
    const c = await b.newContext({ viewport: { width: w, height: h }, locale: 'vi-VN', reducedMotion: 'reduce' }), p = await c.newPage();
    await c.route((u) => /^http/.test(u.protocol) && !u.href.startsWith(G), (r) => r.abort());
    await c.addInitScript(([a, z]) => { Object.defineProperty(window, 'outerWidth', { get: () => a }); Object.defineProperty(window, 'outerHeight', { get: () => z }); }, [ow, oh]);
    await p.goto(G + 'version.json'); await p.evaluate((A) => { localStorage.setItem('itts-tour-off', '1'); localStorage.setItem('itts-admin-tour-off', '1'); localStorage.setItem('itts-hints-seen', '["x"]'); sessionStorage.setItem('itts-login', A); }, ai);
    return { c, p, di: async (x) => { await p.goto('about:blank'); await p.goto(x); await p.waitForFunction(() => window.App && App.zf && (!document.querySelector('#app') || document.querySelector('#app').children.length)); await p.waitForTimeout(400); } };
  };
  const do_ = () => { const z = App.zf(), e = document.querySelector('.content'), s = document.querySelector('.side'), f = document.querySelector('.tutor-cam'), W = document.documentElement.clientWidth, cs = getComputedStyle(e), r = e.getBoundingClientRect();
    const x0 = s && s.offsetWidth ? s.getBoundingClientRect().right : 0, L = r.left + parseFloat(cs.paddingLeft) * z, R = r.right - parseFloat(cs.paddingRight) * z, t = document.querySelector('.topbar .stats').getBoundingClientRect();
    return { z, L: L - x0, R: W - R, pct: ((R - L) / (W - x0)) * 100, be: f && f.offsetWidth ? f.getBoundingClientRect().left - R : 99, tb: t.right - R, tran: document.documentElement.scrollWidth - innerWidth }; };
  await Promise.all(Object.entries(CO).map(async ([ten, co]) => {
    const { c, p, di } = await mo(co, 'admin'), loi = [];
    for (const t of TRANG) {
      await di(B + '#/' + t); const m = await p.evaluate(do_), o = t || 'trang chủ';
      if (Math.abs(m.L - m.R) > 2) loi.push(`${o}: lề trái ${m.L.toFixed()} khác lề phải ${m.R.toFixed()}`);
      if (m.pct < co[4]) loi.push(`${o}: nội dung chỉ chiếm ${m.pct.toFixed()}%`);
      if (m.be < 4) loi.push(`${o}: bé đè viền ${m.be.toFixed()}px`);
      if (Math.abs(m.tb) > 2) loi.push(`${o}: thanh trên lệch mép nội dung ${m.tb.toFixed()}px`);
      if (m.tran > 0) loi.push(`${o}: tràn ngang ${m.tran}px`);
    }
    ok(!loi.length, `${ten}: đầy, hai lề bằng nhau, bé không đè viền (${TRANG.length} trang)` + (loi.length ? '\n       ' + loi.join('\n       ') : '')); await c.close();
  }));
  const zoom = async (co, ai, url, truoc) => { const { c, p, di } = await mo(co, ai); await di(url || B); if (truoc) await p.evaluate(truoc); const z = await p.evaluate(() => +(document.documentElement.style.zoom || 1)); await c.close(); return z; };
  const W = [1920, 950, 1920, 1040], g = await zoom(W, 'admin');
  const to = await zoom([1536, 760, 1920, 1040], 'admin'); ok(to * 1.25 > g * 1.2, `người dùng phóng trình duyệt 125% thì chữ to lên thật (${g} → ${(to * 1.25).toFixed(2)})`);
  ok((await zoom([1500, 950, 1920, 1040], 'admin')) < 1 && (await zoom([1770, 950, 1920, 1040], 'admin')) < 1.07, 'mở khung bên của trình duyệt (rộng, hẹp): không tính nhầm là phóng to');
  { const f11 = await zoom([1745, 982, 1920, 1080], 'admin'), f0 = await zoom([1920, 1080, 1920, 1080], 'admin'); ok(f11 * 1.1 > f0 * 1.07, `toàn màn hình, phóng 110%: chữ to lên thật (${f0} → ${(f11 * 1.1).toFixed(2)})`); }
  for (const co of [W, [1536, 760, 1920, 1040], [1366, 680, 1366, 768]]) { /* màn chờ dựng sẵn của khách phóng cùng cỡ với app, không nhảy khi JS tới */
    const { c, p } = await mo(co, ''); await c.route(/dist\/(?!.*\.css)/, (r) => r.abort()); await p.goto('about:blank'); await p.goto(B); await p.waitForTimeout(300); const cho = await p.evaluate(() => +(document.documentElement.style.zoom || 1)); await c.close();
    const that = await zoom(co, ''); ok(cho === that, `khách ${co[0]}px: màn chờ và app cùng cỡ (${cho}, ${that})`); }
  ok((await zoom(W, 'admin', B, () => { App.DISPLAY.uiFill = false; App.applyUiZoom(); })) === 0.9, 'tắt ở admin › Cỡ hiển thị: về cỡ gọn 90%');
  /* Trang quản trị, Cổng Mentor: phóng cùng cỡ, nội dung lấp gần hết phần bên phải menu, không tràn ngang */
  for (const [w, h, ow, oh] of [W, [2560, 1300, 2560, 1400]]) for (const f of ['admin.html', 'mentor.html']) {
    const { c, p } = await mo([w, h, ow, oh], 'admin'); await c.route(/script\.google/, (r) => r.fulfill({ contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: '{"ok":true}' })); await p.evaluate(() => { localStorage.setItem('itts-mp-key', 'mentor-12345'); localStorage.setItem('itts-admtour-state', JSON.stringify({ done: 1, off: 1 })); }); await p.goto(G + f); await p.waitForSelector('.qtr-content', { timeout: 15000 }); await p.waitForTimeout(500);
    if (process.env.ANH) await p.screenshot({ path: `${process.env.ANH}/${f[0]}-${w}.jpg`, type: 'jpeg', quality: 75 });
    const m = await p.evaluate(() => { const z = App.zf(), e = document.querySelector('.qtr-content').getBoundingClientRect(), s = document.querySelector('.qtr-side').getBoundingClientRect().right; return { z, pct: (e.width / (innerWidth - s)) * 100, tran: document.documentElement.scrollWidth - innerWidth }; });
    ok(m.z > 1 && m.pct > 95 && m.tran <= 0, `${f} ${w}px: phóng cùng app (${m.z}), nội dung chiếm ${m.pct.toFixed()}% bên phải menu`); await c.close(); }
  { const { c, p } = await mo(W, ''); await p.goto(G + 'mentor.html'); await p.waitForSelector('.mp-login', { timeout: 15000 }); await p.waitForTimeout(300); const du = await p.evaluate(() => document.documentElement.scrollHeight - innerHeight); ok(du <= 1, `màn đăng nhập Cổng Mentor vừa một màn (dư ${du}px)`); await c.close(); }
  /* Thẻ Tiếp tục học ở menu trái: màn nào app phóng theo cũng phải còn thẻ, menu không phải cuộn */
  for (const co of [[1440, 800, 1440, 900], [1512, 822, 1512, 945], [1680, 912, 1680, 1010], [1536, 730, 1536, 816], W, [1920, 910, 1920, 1080], [2560, 1300, 2560, 1400]]) {
    const { c, p, di } = await mo(co, 'u1'); await p.evaluate(() => { const L = ['vstep-b1', 'aptis-b1', 'toeic-450'].map((cid) => ({ cid, at: Date.now() - 4e8, months: 6 })); localStorage.setItem('itts-accounts', JSON.stringify([{ id: 'u1', name: 'Lan', phone: '0900000001', pw: 'x' }])); localStorage.setItem('itts-app-v1~uu1', JSON.stringify({ ownedCourses: L.map((x) => x.cid), course: 'vstep-b1', profile: { name: 'Lan' }, account: { v2: 1, v3: 1, items: L } })); });
    await di(B + '#/thi-thu'); const m = await p.evaluate(() => { const s = document.querySelector('.side'), k = s.querySelector('.side-course'); return { the: !!k && k.offsetHeight > 0, du: s.scrollHeight - s.clientHeight }; });
    ok(m.the && m.du <= 1, `${co[0]} × ${co[1]}: menu còn thẻ Tiếp tục học, không phải cuộn` + (m.the ? '' : ' (mất thẻ)') + (m.du > 1 ? ` (dư ${m.du}px)` : '')); await c.close(); }
  { /* kéo cửa sổ khi đang gõ: không vẽ lại trang, chữ đang gõ còn nguyên */
    const { c, p, di } = await mo(W, 'admin'); await di(B + '#/module/tu-vung'); const o = await p.$('.content input'); await o.fill('fam'); await p.waitForTimeout(400);
    const z0 = await p.evaluate(() => App.zf()); await p.setViewportSize({ width: 2300, height: 1200 }); await p.waitForTimeout(500);
    const z1 = await p.evaluate(() => App.zf()); ok(z1 > z0 && (await o.inputValue().catch(() => '')) === 'fam', `kéo rộng cửa sổ: phóng theo (${z0} → ${z1}), chữ đang gõ còn nguyên`); await c.close(); }
  await b.close(); console.log(hong ? hong + ' failed' : 'all passed'); process.exit(hong ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
