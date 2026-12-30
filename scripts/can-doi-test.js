/* Bố cục có tổ chức (docs/10 mục 66; anh 30/12/2026, ảnh trang Học phí: "thiếu cân đối và thiếu tổ chức chặt, sau này không được áp dụng lại").
   Mở mọi trang của từng loại người dùng, admin, Cổng Mentor ở máy tính và máy tính bảng, đo bằng can-doi-do.js: khối lệch trục, nhãn xa nút, thẻ rỗng ruột, trộn canh lề.
   Đầu tiên thử thước đo trên trang mẫu dựng lại đúng màn anh chê (test/mau/bo-cuc-kem.html): phải bắt đủ bốn lỗi; và trang mẫu đã xếp lại (bo-cuc-gon.html): không được báo gì.
     python3 scripts/may-chu.py &  node scripts/can-doi-test.js [loại người dùng] [cỡ]     (~1 phút; smoke-test tự gọi). GHI=file.json ghi hết, ANH=/thư/mục chụp chỗ sai. */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), DO = require('./can-doi-do.js');
const O = (process.env.BASE || 'http://localhost:8765/index.html').replace(/index\.html.*$/, ''), [ONLY, COO] = process.argv.slice(2), DAY = 864e5, ANH = process.env.ANH;
const CO = { mt: [1366, 768], rong: [1920, 950], bang: [820, 1100] };
const goi = (ids, ago) => ids.map((cid) => ({ name: cid, cid, kind: 'Khóa học', at: Date.now() - ago * DAY, months: 6, bundle: cid.split('-')[0].toUpperCase(), price: 1, paid: 1 }));
const khach = (exam, goal, now, W, hpd) => ({ khach: { exam, goal, now, nowMode: 'self', when: W, hpd, whenMode: 'range', gf: { goal: 1, now: 1, hpd: 1, when: 1 } } });
const VA = ['vstep-a2', 'vstep-b1', 'vstep-b2', 'aptis-a2', 'aptis-b1', 'aptis-b2'];
const NGUOI = { 'khách': null, 'khách VSTEP đã chọn': khach('VSTEP', 'B2', 'A1', 26, 1), 'khách TOEIC đã chọn': khach('TOEIC', '750', '0', 26, 1.5), 'chưa mua': { L: [] }, VSTEP: { L: goi(VA, 20), ex: 'VSTEP' }, TOEIC: { L: goi(['toeic-450', 'toeic-550'], 5), ex: 'TOEIC' }, 'hết hạn': { L: goi(['vstep-b1'], 400) } };
const TRANG = Object.keys(JSON.parse(fs.readFileSync(__dirname + '/../src/dia-chi.json', 'utf8')).trang).filter((t) => t !== 'thanh-vien-dac-biet').map((t) => '#/' + t).concat('#/khoa-hoc/vstep-b1ft', '#/khoa-hoc/toeic-450', '#/khoa-hoc/vstep-b1ft/buoi-1');
/* Chỗ đã xem tận mắt và để nguyên: { ten, loai, vi }. cho: 1 là chỗ BIẾT LÀ SAI, đang chờ màn mới thay; thay xong thì xóa dòng (bài này in nhắc) */
const BO_QUA = [{ ten: 'k1-r', cho: 1, vi: 'Mục tiêu ở khối Học 1 kèm 1 (Tư vấn, Khóa học, Học phí của khách), cùng lỗi với màn web anh chê, thread gói Mentor đang thay' }], GAP = new Set();
const TH = new Map(); let man = 0, hong = 0;
(async () => {
  const b = await chromium.launch();
  { const p = await b.newPage({ viewport: { width: 1184, height: 800 } }), M = (f) => 'file://' + path.join(__dirname, '../test/mau', f);
    await p.goto(M('bo-cuc-kem.html')); const k = new Set((await p.evaluate(DO)).map((x) => x.loai)); await p.goto(M('bo-cuc-gon.html')); const g = await p.evaluate(DO);
    for (const l of ['lệch trục', 'nhãn xa nút', 'thẻ rỗng ruột', 'trộn canh lề']) if (!k.has(l)) { hong++; console.log('LỖI thước đo không bắt được "' + l + '" ở trang mẫu kém'); }
    g.forEach((x) => { hong++; console.log('LỖI thước đo báo nhầm trang mẫu gọn: ' + x.loai + ' ' + x.ten + ' ' + x.cho); }); await p.close(); }
  const mo = async (co) => { const [w, h] = CO[co], c = await b.newContext({ viewport: { width: w, height: h }, locale: 'vi-VN', timezoneId: 'Asia/Ho_Chi_Minh', reducedMotion: 'reduce' }), p = await c.newPage();
    await p.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, (r) => (r.request().isNavigationRequest() ? r.fulfill({ contentType: 'text/html', body: 'ngoai' }) : r.abort())); return p; };
  const soi = async (p, ai, co, h) => { man++; let D = await p.evaluate(DO); if (D.length) { await p.waitForTimeout(500); D = await p.evaluate(DO); }
    for (const x of D) { const q = BO_QUA.find((q) => (!q.ten || x.ten.includes(q.ten)) && (!q.loai || q.loai === x.loai)); if (q) { GAP.add(q); continue; } const k = x.loai + '|' + x.ten; if (!TH.has(k)) { TH.set(k, { ...x, o: [] }); if (ANH) { fs.mkdirSync(ANH, { recursive: true }); await p.screenshot({ path: path.join(ANH, TH.size + '.png'), fullPage: true }).catch(() => {}); } } TH.get(k).o.push(`${ai}/${co} ${h}`); } };
  const hocVien = async (ai, co) => { const W = NGUOI[ai], p = await mo(co); await p.goto(O + 'index.html');
    await p.evaluate((W) => { localStorage.clear(); localStorage.setItem('itts-tour-off', '1'); localStorage.setItem('itts-hints-seen', '["x"]'); sessionStorage.setItem('itts-login', W && W.L ? 'u1' : ''); if (!W || !W.L) return;
      localStorage.setItem('itts-accounts', JSON.stringify([{ id: 'u1', name: 'Lan', phone: '0900000001', pw: 'x' }]));
      localStorage.setItem('itts-app-v1~uu1', JSON.stringify({ ownedCourses: W.L.map((i) => i.cid), course: (W.L[1] || W.L[0] || {}).cid || 'vstep-b1', startAsked: 1, goalAsked: true, profile: { name: 'Lan', focus: W.ex ? { ex: W.ex, at: Date.now() } : undefined }, account: { v2: 1, v3: 1, items: W.L } })); }, W);
    await p.goto('about:blank'); await p.goto(O + 'index.html'); await p.waitForTimeout(500); if (W && W.khach) { await p.evaluate((k) => App.goalState.set(k), W.khach); await p.reload(); await p.waitForTimeout(500); }
    for (const h of TRANG) { await p.evaluate((x) => { App._skipGuard = true; location.hash = x; }, h); await p.waitForTimeout(220); if (!p.url().startsWith(O)) { await p.goto(O + 'index.html'); continue; } await soi(p, ai, co, h); for (let i = 0; i < 3 && await p.$('.dlg-back'); i++) { await p.keyboard.press('Escape'); await p.waitForTimeout(80); } }
    await p.context().close(); };
  const nhanSu = async (ai, tr, co) => { const p = await mo(co); await p.goto(O + tr); await p.evaluate(() => { sessionStorage.setItem('itts-login', 'admin'); localStorage.setItem('itts-mp-key', 'mentor-12345'); ['itts-tour-off', 'itts-admin-tour-off'].forEach((k) => localStorage.setItem(k, '1')); });
    await p.goto('about:blank'); await p.goto(O + tr); await p.waitForFunction(() => document.querySelectorAll('nav a[href^="#/"]').length > 3, null, { timeout: 10000 }).catch(() => {}); await p.waitForTimeout(300);
    const M = await p.$$eval('nav a[href^="#/"]', (a) => [...new Set(a.map((x) => x.getAttribute('href')))]); if (M.length < 4) { hong++; console.log('LỖI không mở được menu ' + ai); }
    for (const h of M) { await p.evaluate((x) => { location.hash = x; }, h); await p.waitForTimeout(200); await soi(p, ai, co, h); } await p.context().close(); };
  const V = []; for (const co of Object.keys(CO)) { if (COO && !COO.split(',').includes(co)) continue; Object.keys(NGUOI).forEach((a) => { if (!ONLY ? co !== 'bang' || ['khách VSTEP đã chọn', 'VSTEP'].includes(a) /* máy tính bảng: hai loại nhiều khối nhất */ : a === ONLY) V.push(() => hocVien(a, co)); }); [['admin', 'admin.html'], ['Cổng Mentor', 'mentor.html']].forEach(([a, tr]) => { if (!ONLY || a === ONLY) V.push(() => nhanSu(a, tr, co)); }); }
  await Promise.all([0, 1, 2, 3, 4, 5].map(async () => { while (V.length) await V.shift()(); })); await b.close();
  const L = [...TH.values()], dem = {}; L.forEach((x) => { dem[x.loai] = (dem[x.loai] || 0) + 1; }); if (process.env.GHI) fs.writeFileSync(process.env.GHI, JSON.stringify(L, null, 1));
  L.slice(0, 60).forEach((x, i) => console.log(`LỖI ${i + 1} ${x.loai}: ${x.cho}\n      ${x.ten} "${x.chu}" · ${x.o.length} màn: ${x.o.slice(0, 3).join(' · ')}`));
  if (!ONLY && !COO) BO_QUA.filter((q) => q.cho).forEach((q) => console.log(GAP.has(q) ? `     chờ thay: .${q.ten} (${q.vi})` : `     .${q.ten} đã hết lỗi: xóa dòng này ở BO_QUA của can-doi-test.js`));
  const s = L.length + hong; console.log(s ? `can-doi: ${s} chỗ ${JSON.stringify(dem)}, đã đo ${man} màn` : `can-doi: đạt, đã đo ${man} màn`); process.exit(s ? 1 : 0);
})();
