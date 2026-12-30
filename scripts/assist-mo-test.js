/* Trợ lý bé mở trang rồi báo có đúng sự thật không (anh 28/12/2026: đang đứng ở Bài 4 mà bé nói "chưa mở được trang Bài 4").
   MỌI nút của MỌI câu trả lời × học viên, chưa mua, khách: bấm lần một phải báo mở được, bấm lần hai phải báo đang ở sẵn. Thêm: đứng giữa bài, link cũ, bài sắp mở, trang bị khóa, trang không có, module tạm khóa, ở lại khi được hỏi thoát bài, mạng chậm, mất mạng.
   python3 scripts/may-chu.py & node scripts/assist-mo-test.js   (~1 phút; --loi: chỉ in lỗi). Mạng chậm, mất mạng chạy trên index.html (bản đóng gói), nên build trước. */
const { chromium, devices } = require('./chu-thuong.js').hienThu();
const BASE = (process.env.BASE || 'http://localhost:8765/').replace(/[^/]*$/, '');
let bad = 0, n = 0; const check = (ok, t, x) => { n++; if (!ok) bad++; if (!ok || !process.argv.includes('--loi')) console.log((ok ? '  ok   ' : '  LỖI  ') + t + (ok || x === undefined ? '' : ' ' + JSON.stringify(x))); };
const mo = async (b, who, file, opt) => {
  const c = await b.newContext(opt || { viewport: { width: 1366, height: 768 } }), p = await c.newPage(); p.setDefaultTimeout(10000);
  await p.route(/script\.google/, (r) => r.fulfill({ json: { ok: true, list: [] }, headers: { 'access-control-allow-origin': '*' } }));
  if (who === 'khách') await c.addInitScript(() => sessionStorage.setItem('itts-login', '')); p.on('pageerror', (e) => check(false, who + ' lỗi trang ' + e.message));
  await p.goto(BASE + (file || 'dev.html') + '#/', { timeout: 40000 }); await p.waitForSelector('.tutor-cam:visible, .gx-stbe:visible', { timeout: 40000 }); if (who === 'chưa mua') await p.evaluate(() => { App.COURSES.forEach((c) => { c.owned = false; }); });
  await p.evaluate(() => { window.cho = (ms) => new Promise((r) => setTimeout(r, ms));
    window.ve = async (h) => { App._skipGuard = true; App.loc.hash = h; for (let i = 0; i < 500 && (App.loc.hash !== App.shownHash() || App.curView().cho); i++) await cho(20); };
    window.bam = async (href) => { const r = await App.assistGoTo('link', { href }); return { ok: r.ok, here: !!r.here, why: r.why || '', stay: !!r.stay, moved: !!r.moved, say: r.stay ? '' : App.assistSay(r), hash: App.loc.hash }; }; });
  return { c, p };
};
/* Mọi nút của mọi câu trả lời, chia phần cho chạy cùng lúc */
const moiNut = async (b, who, phan, tong) => {
  const { c, p } = await mo(b, who);
  const Z = await p.evaluate(async ([phan, tong]) => {
    const A = App, seen = {}, J = [], out = [];
    for (const e of A.assistKB()) { const m = { go: e.go, ex: e.ex || '', cid: e.cid || '', goal: e.goal || '' }; if (e.my) Object.assign(m, A.assistMine(e.my));
      for (const ex of m.ex ? [m.ex] : A.examList()) { const o = { ex, cid: m.cid, goal: m.goal, said: 1 }, B = A.assistBtns(m.go, o).filter((x) => !/^!/.test((A.assistGo()[x.g] || [])[1] || x.g)); if (m.link) B.push({ g: 'link', t: m.link[0] });
        for (const x of B) { const k = x.g + (/^(gia|lo-trinh-mt|hoc-thu|chang|luyen-tap|thi-thu)$/.test(x.g) ? ex + o.cid + o.goal : ''); if (!seen[k]) { seen[k] = 1; J.push({ id: e.id, g: x.g, t: x.t, o: Object.assign({ href: x.g === 'link' ? m.link[1] : '' }, o) }); } } } }
    for (const j of J.filter((x, i) => i % tong === phan)) { await ve(j.g === 'home' || j.g === '@#/' ? '#/khoa-hoc' : '#/'); const go = async () => { const r = await A.assistGoTo(j.g, Object.assign({}, j.o)); return [!!r.ok, !!r.here, A.assistSay(r)]; }, a = await go(), t = A.curView().title; out.push({ j: `${j.id} "${j.t}" ${j.g} ${j.o.href}`, a, b: await go(), t, hash: A.loc.hash }); }
    return { out, tong: J.length };
  }, [phan, tong]);
  if (!phan) check(Z.tong > 50, `${who}: đủ nút để thử (${Z.tong})`);
  /* Lộ trình của người chưa mua chỉ có thẻ mời chọn lộ trình: bé nói phần này chưa mở */
  const khoa = (z) => who === 'chưa mua' && z.hash === '#/lo-trinh' && /chưa mở/.test(z.a[2]);
  Z.out.forEach((z) => check(khoa(z) || z.a[0] && !z.a[1] && z.b[0] && z.b[1] && !/chưa mở được|không tìm thấy|đang mở|undefined|[{}]/i.test(z.a[2] + z.b[2] + z.t), `${who}: ${z.j}`, z));
  await c.close();
};
const canh = async (b) => {
  const { c, p } = await mo(b, 'học viên'), bam = (h) => p.evaluate((h) => bam(h), h), ve = (h) => p.evaluate((h) => ve(h), h);
  /* Đúng chỗ anh gặp: đang ở Bài 4, hỏi học tiếp rồi bấm nút trong khung chat */
  await ve('#/khoa-hoc/vstep-b1ft/buoi-4'); const h0 = await p.evaluate(() => App.loc.hash); check(/phan-\d/.test(h0), 'bài học tự nối số phần vào đường dẫn', h0);
  await p.evaluate(() => App.assistOpen('Hôm nay học gì?')); const nut = p.locator('.as-go button[data-g=link]').last(); await nut.waitFor(); await nut.click(); await p.waitForFunction(() => /Bài 4/.test([...document.querySelectorAll('.as-log > .as-m p')].pop().textContent)); let s = await p.locator('.as-log > .as-m p').last().textContent();
  check(/^Bạn đang ở Bài 4/.test(s) && await p.evaluate(() => App.loc.hash) === h0, 'đang ở Bài 4 bấm Học tiếp Bài 4: báo đang ở sẵn, giữ nguyên phần đang học', s); if (process.env.SHOT) { await p.waitForTimeout(400); await p.screenshot({ path: process.env.SHOT + '-mt.png' }); }
  let r = await bam('#/khoa-hoc/vstep-b1ft/buoi-3'); check(r.ok && !r.here && /Bài 3/.test(r.say), 'từ Bài 4 mở Bài 3', r);
  r = await bam('#/learn/v4'); check(r.ok && /Bài 4/.test(r.say), 'link bài học kiểu cũ', r);
  r = await bam('#/khoa-hoc/vstep-b1ft/buoi-1'); check(r.ok && /Bài 1 /.test(r.say), 'Bài 1 không lẫn với Bài 10', r); await ve('#/khoa-hoc/vstep-b1ft/buoi-10'); r = await bam('#/khoa-hoc/vstep-b1ft/buoi-1'); check(r.ok && !r.here, 'đang ở Bài 10 thì Bài 1 không phải đang ở sẵn', r);
  r = await bam('#/khoa-hoc/toeic-750/buoi-2'); check(!r.ok && r.why === 'khoa' && !/vừa mở/.test(r.say), 'bài sắp mở: nói phần này chưa mở', r);
  r = await bam('#/khoa-hoc/vstep-b1ft/buoi-99'); check(!r.ok && /chưa mở được trang này/.test(r.say), 'trang không có: không nói là đã mở', r);
  await ve('#/'); r = await bam('#/module/shadowing'); check(r.ok && r.moved && /Module/.test(r.say), 'module tạm khóa: nói đưa sang trang nào', r);
  r = await bam('#/tu-van'); check(r.ok && !r.moved && /Khóa học/.test(r.say), 'link Tư vấn của khách, đã đăng nhập: báo đã mở trang Khóa học', r); r = await bam('#/tu-van'); check(r.here, 'bấm lại link Tư vấn: đang ở sẵn', r);
  /* Bấm Quay lại lúc trang còn tải: người dùng tự bỏ đi, bé im */
  await ve('#/'); r = await p.evaluate(async () => { const can = App.goiCan, c0 = App.goiCho; App.goiCan = (h) => (/tien-do/.test(h) ? ['thu'] : can(h)); App.goiCho = (k) => (k.includes('thu') ? '<section class="card ss-wait" aria-busy="true"></section>' : c0(k)); const q = bam('#/tien-do'); await cho(500); history.back(); const x = await q; App.goiCan = can; App.goiCho = c0; return x; }); check(r.stay, 'Quay lại lúc đang tải: bé không báo gì', r);
  /* Đang làm dở, app hỏi thoát bài */
  await p.evaluate(() => { App.guardMsg0 = App.curView().guard; App.curView().guard = () => 'Bài đang làm dở'; }); let q = p.evaluate(() => bam('#/tien-do')); await p.waitForSelector('.dlg'); await p.waitForTimeout(400); await p.locator('.dlg button:has-text("Ở lại")').click(); r = await q; check(r.stay && !/tien-do/.test(r.hash), 'chọn Ở lại: bé không báo gì', r);
  q = p.evaluate(() => bam('#/tien-do')); await p.waitForSelector('.dlg'); await p.waitForTimeout(400); await p.locator('.dlg button:has-text("Thoát")').click(); r = await q; check(r.ok && /Tiến độ/.test(r.say), 'chọn Thoát: báo đã mở', r);
  /* Bấm hai nút liền nhau: chỉ nút sau được báo */
  await ve('#/'); r = await p.evaluate(() => Promise.all([bam('#/tien-do'), bam('#/ho-so')])); check(r[0].stay && r[1].ok && /Hồ sơ/.test(r[1].say), 'bấm hai nút liền: chỉ báo nút sau', r);
  await c.close();
  const K = await mo(b, 'khách'); r = await K.p.evaluate(() => bam('#/khoa-hoc/vstep-b1ft/buoi-4')); check(r.why === 'khoa', 'khách mở bài ngoài phần học thử: nói chưa mở', r); r = await K.p.evaluate(() => bam('#/lo-trinh')); check(r.why === 'login' && /đăng nhập/.test(r.say), 'khách mở trang cần tài khoản: nhắc đăng nhập', r); await K.c.close();
};
/* Bản đóng gói: gói của trang tới sau 4 giây (lâu hơn 2,4 giây chờ cũ), rồi mất mạng hẳn */
const mang = async (b, cach) => {
  const c0 = devices['iPhone 13'], { c, p } = await mo(b, 'học viên', 'index.html', cach === 'dt' ? { viewport: c0.viewport, isMobile: true, hasTouch: true, serviceWorkers: 'block' } : { viewport: { width: 1366, height: 768 }, serviceWorkers: 'block' });
  /* Trình duyệt có thể đã tải trước gói: giả gói chưa có bằng chính hàm app dùng */
  await p.evaluate(async () => { await ve('#/tien-do'); await ve('#/'); });
  const r = await p.evaluate(async (mat) => {
    const can = App.goiCan, cho0 = App.goiCho; let xong = 0; App.goiCan = (h) => (/tien-do/.test(h) ? ['thu'] : can(h)); App.goiCho = (ks) => (ks.includes('thu') ? (xong ? null : `<section class="card empty ss-wait" aria-busy="${!mat}">Đang mở trang…</section>`) : cho0(ks));
    setTimeout(() => { if (!mat) { xong = 1; App.reroute(); } }, 4000); const t = Date.now(), a = await bam('#/tien-do'); a.ms = Date.now() - t; if (mat) { xong = 1; a.lai = await bam('#/tien-do'); } App.goiCan = can; App.goiCho = cho0; return a; }, cach === 'mat');
  if (cach === 'mat') check(r.why === 'load' && /Mạng/.test(r.say) && r.lai.ok, 'mất mạng: nói mạng yếu, bấm lại thì mở được', r); else check(r.ok && r.ms > 3500 && /Tiến độ/.test(r.say) && !/Đang mở/.test(r.say), `trang tải 4 giây (${cach}): chờ xong mới báo`, r);
  await c.close();
};
(async () => {
  const b = await chromium.launch(), J = []; J.push(() => canh(b), () => mang(b, 'cham'), () => mang(b, 'dt'), () => mang(b, 'mat')); ['học viên', 'chưa mua', 'khách'].forEach((w) => [0, 1].forEach((i) => J.push(() => moiNut(b, w, i, 2))));
  const run = async () => { while (J.length) await J.shift()().catch((e) => check(false, 'dừng giữa chừng: ' + e.message.split('\n')[0])); }; await Promise.all([run(), run(), run(), run()]);
  await b.close(); console.log(bad ? `CÒN ${bad} LỖI / ${n}` : `Đạt hết ${n}`); process.exit(bad ? 1 : 0);
})();
