/* Chữ xuống dòng cho đúng (docs/10 mục 62; anh 24/12/2026: "khả năng đạt / B1" rớt một chữ; "thừa chỗ nhưng vẫn bị cắt dòng").
   Mở mọi trang của từng loại người dùng, admin, Cổng Mentor ở máy tính, máy tính bảng và điện thoại, đo chỗ xuống dòng thật trên màn (ngat-dong-do.js):
   chữ rớt lẻ ở dòng cuối, cụm bị tách (30 / phút, VSTEP / B1, A2 / → B1), khung chữ hẹp làm xuống dòng sớm khi còn chỗ, chữ tràn khung.
     python3 scripts/may-chu.py &  node scripts/ngat-dong-test.js [loại người dùng] [cỡ]     (~2 phút; smoke-test tự gọi). GHI=file.json: ghi mọi chỗ tìm thấy. */
const { chromium } = require('playwright'), fs = require('fs'), DO = require('./ngat-dong-do.js');
const O = (process.env.BASE || 'http://localhost:8765/index.html').replace(/index\.html.*$/, ''), [ONLY, COO] = process.argv.slice(2), DAY = 864e5;
const CO = { rong: [1920, 950], mt: [1366, 768], bang: [820, 1100], dt: [390, 844], nho: [360, 740] };
const goi = (ids, ago) => ids.map((cid) => ({ name: cid, cid, kind: 'Khóa học', at: Date.now() - ago * DAY, months: 6, bundle: cid.split('-')[0].toUpperCase(), price: 1, paid: 1 }));
const VA = ['vstep-a2', 'vstep-b1', 'vstep-b2', 'aptis-a2', 'aptis-b1', 'aptis-b2'], TO = ['toeic-450', 'toeic-550', 'toeic-650', 'toeic-750'];
/* Khách đã trả lời xong: lộ trình ngắn, dài nhất (mọi chặng + Luyện đề), cả ba kỳ thi. Trước 28/12/2026 bài kiểm chỉ mở khách trống nên thẻ lộ trình không bao giờ hiện */
const khach = (exam, goal, now, W, hpd) => ({ khach: { exam, goal, now, nowMode: 'self', when: W, hpd, whenMode: 'range', gf: { goal: 1, now: 1, hpd: 1, when: 1 } } });
const NGUOI = { 'khách': null, 'khách VSTEP A1 → B2': khach('VSTEP', 'B2', 'A1', 26, 1), 'khách APTIS A1 → B2, gấp': khach('APTIS', 'B2', 'A1', 4, 2), 'khách TOEIC 250 → 750': khach('TOEIC', '750', '0', 26, 1.5), demo: { demo: 1 }, 'chưa mua': { L: [] }, VSTEP: { L: goi(VA, 20), ex: 'VSTEP' }, TOEIC: { L: goi(TO, 5), ex: 'TOEIC' }, 'hết hạn': { L: goi(VA, 240), ex: 'APTIS' } };
const TRANG = Object.keys(JSON.parse(fs.readFileSync(__dirname + '/../src/dia-chi.json', 'utf8')).trang).filter((t) => t !== 'thanh-vien-dac-biet').map((t) => '#/' + t)
  .concat('#/khoa-hoc/vstep-b1ft', '#/khoa-hoc/aptis-b1', '#/khoa-hoc/toeic-450', '#/khoa-hoc/vstep-b1ft/buoi-1', '#/khoa-hoc/vstep-b1ft/buoi-1/phan-1', '#/ket-qua', '#/don-hang');
/* Chỗ đã xem tận mắt và để nguyên: ghi lý do */
const BO_QUA = [];
/* Khung trượt ngang còn nội dung bị khuất mà mép không mờ dần (cuon.js, A.NGANG; anh 28/12/2026) */
const NGANG = () => [...document.querySelectorAll('body *')].filter((e) => e.scrollWidth - e.clientWidth > 12 && e.clientWidth && /auto|scroll/.test(getComputedStyle(e).overflowX) && e.getBoundingClientRect().height && !e.dataset.ng)
  .map((e) => ({ loai: 'trượt ngang thiếu mép mờ', ten: e.tagName.toLowerCase() + '.' + [...e.classList].join('.'), chu: `${e.scrollWidth} trong ${e.clientWidth}px`, cho: '' }));
const TH = new Map(); let man = 0, hong = 0;
/* Mã đọc chữ từ trang rồi so với một câu có dấu cách: phải qua A.ngat.bo, vì chu-thuong.js che lỗi này ở các bài kiểm khác */
{ const S = __dirname + '/../src/'; ['js', 'js/views', 'admin'].forEach((d) => fs.readdirSync(S + d).filter((f) => /\.js$/.test(f)).forEach((f) => fs.readFileSync(S + d + '/' + f, 'utf8').split('\n').forEach((l, i) => {
  const sai = [...l.matchAll(/\/((?:[^\/\\\n]|\\.)+)\/[a-z]*\.test\(([^)]*(?:textContent|innerText)[^)]*)/g)].some((m) => m[1].includes(' ') && !/ngat\.bo|norm|\\s/.test(m[0])) || /(textContent|innerText)[^;=]{0,20} ?[=!]== ?(A\.money|'[^']* [^']*')/.test(l) && !/ngat\.bo/.test(l);
  if (sai) { hong++; console.log(`LỖI src/${d}/${f}:${i + 1} so chữ đọc từ trang mà không qua A.ngat.bo`); } }))); }
(async () => {
  const b = await chromium.launch();
  const mo = async (co) => { const [w, h] = CO[co], c = await b.newContext({ viewport: { width: w, height: h }, isMobile: w < 700, hasTouch: w < 700, locale: 'vi-VN', timezoneId: 'Asia/Ho_Chi_Minh', reducedMotion: 'reduce' }), p = await c.newPage();
    p.on('pageerror', (e) => { hong++; console.log('LỖI JS ' + p.url() + ' ' + e.message); });
    await p.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, (r) => (/fonts\.g/.test(r.request().url()) ? r.continue() : r.request().isNavigationRequest() ? r.fulfill({ contentType: 'text/html', body: 'ngoai' }) : r.abort())); return p; };
  const soi = async (p, ai, co, h) => { man++; const do1 = async () => [...await p.evaluate(DO), ...await p.evaluate(NGANG)]; let D = await do1(); if (D.length) { await p.evaluate(() => document.fonts.ready.then(() => new Promise((r) => setTimeout(() => requestAnimationFrame(() => requestAnimationFrame(r)), 500)))); D = await do1(); } /* máy chậm: có khi đo trúng lúc phông chưa về, app chưa kịp sửa dòng. Đứng yên rồi vẫn sai mới là lỗi */ for (const x of D) { if (BO_QUA.some((q) => q.test(x.ten + ' ' + x.chu))) continue; const k = [x.loai, x.ten, /tràn|lòi/.test(x.loai) ? x.chu : x.cho].join('|'); if (!TH.has(k)) TH.set(k, Object.assign(x, { o: [] })); TH.get(k).o.push(`${ai}, ${co}, ${h}`); } };
  const hocVien = async (ai, co) => { const W = NGUOI[ai], p = await mo(co); await p.goto(O + 'index.html');
    await p.evaluate((W) => { localStorage.clear(); localStorage.setItem('itts-tour-off', '1'); localStorage.setItem('itts-hints-seen', '["x"]'); if (!W) { sessionStorage.setItem('itts-login', ''); return; } if (W.khach) { sessionStorage.setItem('itts-login', ''); return; } if (W.demo) { sessionStorage.setItem('itts-login', 'demo'); sessionStorage.setItem('itts-demo-tab', 'xong'); return; }
      sessionStorage.setItem('itts-login', 'u1'); localStorage.setItem('itts-accounts', JSON.stringify([{ id: 'u1', name: 'Lan', phone: '0900000001', pw: 'x' }]));
      localStorage.setItem('itts-app-v1~uu1', JSON.stringify({ ownedCourses: W.L.map((i) => i.cid), course: (W.L[1] || {}).cid || 'vstep-b1', profile: { name: 'Lan', focus: W.ex ? { ex: W.ex, at: Date.now() } : undefined }, account: { v2: 1, v3: 1, items: W.L } })); }, W);
    await p.goto('about:blank'); await p.goto(O + 'index.html'); await p.waitForTimeout(500); if (W && W.khach) { await p.evaluate((k) => App.goalState.set(k), W.khach); await p.reload(); await p.waitForTimeout(500); } await p.evaluate(() => Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 6000))]));
    for (const h of TRANG) { await p.evaluate((x) => { App._skipGuard = true; location.hash = x; }, h); await p.waitForTimeout(220); if (!p.url().startsWith(O)) { await p.goto(O + 'index.html'); continue; } await soi(p, ai, co, h); for (let i = 0; i < 3 && await p.$('.dlg-back'); i++) { await p.keyboard.press('Escape'); await p.waitForTimeout(60); } }
    if (W && W.khach) { man++; /* vào lại từ đầu: màn trước có thể đang mở bài kiểm tra trình độ */ await p.evaluate(() => sessionStorage.clear()); await p.evaluate(() => sessionStorage.setItem('itts-login', '')); await p.goto('about:blank'); await p.goto(O + 'index.html'); await p.waitForFunction(() => window.App && App.khach && App.goalState); if (!await p.evaluate((k) => { App.goalState.set(k); App.khach.datBuoc('res'); location.hash = '#/tu-van'; return new Promise((r) => { let n = 0; const t = setInterval(() => { const c = !!document.querySelector('.gx-res .gx-route'); if (c || ++n > 90) { clearInterval(t); r(c); } }, 100); }); }, W.khach)) { TH.set('kq', { loai: 'không tới màn', ten: ai, chu: 'Kết quả tư vấn', cho: '', o: [co] }); } await soi(p, ai, co, 'Kết quả tư vấn'); }
    if (W && !W.khach) for (const t of ['app', 'mentor', 'module']) { await p.evaluate((t) => { location.hash = '#/khoa-hoc'; App.showShop({ tab: t }); }, t).catch(() => {}); await p.waitForTimeout(220); await soi(p, ai, co, 'Mua thêm, ' + t); await p.keyboard.press('Escape'); await p.waitForTimeout(80); }
    await p.context().close(); };
  const nhanSu = async (ai, tr, co) => { const p = await mo(co); await p.goto(O + tr); await p.evaluate(() => { localStorage.setItem('itts-mp-key', 'mentor-12345'); ['itts-tour-off', 'itts-admin-tour-off'].forEach((k) => localStorage.setItem(k, '1')); });
    await p.goto('about:blank'); await p.goto(O + tr); await p.waitForFunction(() => document.querySelectorAll('nav a[href^="#/"]').length > 3, null, { timeout: 10000 }).catch(() => {}); await p.waitForTimeout(300); const M = await p.$$eval('nav a[href^="#/"]', (a) => [...new Set(a.map((x) => x.getAttribute('href')))]); if (M.length < 4) { hong++; console.log('LỖI ' + ai + ': chỉ thấy ' + M.length + ' mục'); }
    for (const h of M) { await p.evaluate((x) => { location.hash = x; }, h); await p.waitForTimeout(200); await soi(p, ai, co, h); } await p.context().close(); };
  const V = []; for (const co of Object.keys(CO)) { if (COO && !COO.split(',').includes(co)) continue; Object.keys(NGUOI).forEach((a) => { if (!ONLY || a === ONLY) V.push(() => hocVien(a, co)); }); [['admin', 'admin.html'], ['Cổng Mentor', 'mentor.html']].forEach(([a, tr]) => { if ((!ONLY || a === ONLY) && (co === 'mt' || co === 'dt')) V.push(() => nhanSu(a, tr, co)); }); }
  await Promise.all([0, 1, 2, 3].map(async () => { while (V.length) await V.shift()(); })); await b.close();
  const L = [...TH.values()].sort((a, c) => a.loai.localeCompare(c.loai) || c.o.length - a.o.length), dem = {}; L.forEach((x) => { dem[x.loai] = (dem[x.loai] || 0) + 1; });
  if (process.env.GHI) fs.writeFileSync(process.env.GHI, JSON.stringify(L, null, 1));
  L.slice(0, 60).forEach((x) => console.log(`LỖI ${x.loai}: "${x.chu}" [${x.cho}] ${x.ten}\n      ${x.o.length} màn: ${x.o.slice(0, 3).join(' · ')}`));
  const s = L.length + hong; console.log(s ? `ngat-dong: ${s} chỗ ${JSON.stringify(dem)}, đã đo ${man} màn` : `ngat-dong: đạt, đã đo ${man} màn`); process.exit(s ? 1 : 0);
})();
