/* Bố cục có tổ chức (docs/10 mục 66; anh 30/12/2026, ảnh trang Học phí: "thiếu cân đối và thiếu tổ chức chặt, sau này không được áp dụng lại").
   Mở mọi trang của từng loại người dùng, admin, Cổng Mentor ở máy tính và máy tính bảng, đo bằng can-doi-do.js: khối lệch trục, nhãn xa nút, thẻ rỗng ruột, trộn canh lề.
   Đầu tiên thử thước đo trên trang mẫu dựng lại đúng màn anh chê (`kem` ở test/mau/bo-cuc.js): phải bắt đủ bốn lỗi; và trang mẫu đã xếp lại (`gon`): không được báo gì.
     python3 scripts/may-chu.py &  node scripts/can-doi-test.js [loại người dùng] [cỡ]     (~1 phút; smoke-test tự gọi). GHI=file.json ghi hết, ANH=/thư/mục chụp chỗ sai. */
const { chromium } = require('./chu-thuong.js').hienThu(), fs = require('fs'), path = require('path'), DO = require('./can-doi-do.js');
const O = (process.env.BASE || 'http://localhost:8765/index.html').replace(/index\.html.*$/, ''), [ONLY, COO] = process.argv.slice(2), DAY = 864e5, ANH = process.env.ANH;
const CO = { mt: [1366, 768], rong: [1920, 950], bang: [820, 1100] };
/* Thẻ giá nằm trọn một màn (anh 30/12/2026: "tỉ lệ thẻ này quá bựa không chung 1 khung hình"). Cỡ là phần trang còn lại sau khi trừ thanh trình duyệt của máy 1366x768, 1440x900, màn 1920 và điện thoại */
const CO_GIA = { 'máy 14 inch': [1366, 650], 'máy 1440': [1440, 790], 'màn rộng': [1920, 950], 'màn 1024': [1024, 768], 'điện thoại': [390, 664], 'điện thoại nhỏ': [360, 580] };
const goi = (ids, ago) => ids.map((cid) => ({ name: cid, cid, kind: 'Khóa học', at: Date.now() - ago * DAY, months: 6, bundle: cid.split('-')[0].toUpperCase(), price: 1, paid: 1 }));
const khach = (exam, goal, now, W, hpd) => ({ khach: { exam, goal, now, nowMode: 'self', when: W, hpd, whenMode: 'range', gf: { goal: 1, now: 1, hpd: 1, when: 1 } } });
const VA = ['vstep-a2', 'vstep-b1', 'vstep-b2', 'aptis-a2', 'aptis-b1', 'aptis-b2'];
const NGUOI = { 'khách': null, 'khách VSTEP đã chọn': khach('VSTEP', 'B2', 'A1', 26, 1), 'khách TOEIC đã chọn': khach('TOEIC', '750', '0', 26, 1.5), 'chưa mua': { L: [] }, VSTEP: { L: goi(VA, 20), ex: 'VSTEP' }, TOEIC: { L: goi(['toeic-450', 'toeic-550'], 5), ex: 'TOEIC' }, 'hết hạn': { L: goi(['vstep-b1'], 400) } };
const TRANG = Object.keys(JSON.parse(fs.readFileSync(__dirname + '/../src/dia-chi.json', 'utf8')).trang).filter((t) => t !== 'thanh-vien-dac-biet').map((t) => '#/' + t).concat('#/khoa-hoc/vstep-b1ft', '#/khoa-hoc/toeic-450', '#/khoa-hoc/vstep-b1ft/buoi-1');
/* Chỗ đã xem tận mắt và để nguyên: { ten, loai, vi }. cho: 1 là chỗ BIẾT LÀ SAI, đang chờ màn mới thay; thay xong thì xóa dòng (bài này in nhắc) */
const BO_QUA = [], GAP = new Set();
const TH = new Map(); let man = 0, hong = 0;
(async () => {
  const b = await chromium.launch();
  { const p = await b.newPage({ viewport: { width: 1184, height: 800 } }), M = require('../test/mau/bo-cuc.js');
    await p.setContent(M.kem); const k = new Set((await p.evaluate(DO)).map((x) => x.loai)); await p.setContent(M.gon); const g = await p.evaluate(DO);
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
  /* Máy tính: cả thẻ từ tiêu đề tới ghi chú không cao hơn khoảng trống dưới thanh trên; trang Học phí vừa mở là thấy trọn thẻ. Điện thoại: vừa mở đã thấy nút chính, hộp giá (số lượng, giá, nút) gọn trong một màn. Giá gói không ghi hai lần */
  const theGia = async (ai, k, cg) => { const [w, h] = CO_GIA[cg], dt = w < 760; CO.gia = CO_GIA[cg]; const p = await mo('gia');
    const bao = (cho, ten) => { hong++; console.log(`LỖI thẻ giá không trọn một màn: ${ai}, ${cg}, ${cho}: ${ten}`); };
    await p.goto(O + 'index.html'); await p.evaluate(() => { localStorage.clear(); localStorage.setItem('itts-tour-off', '1'); sessionStorage.setItem('itts-login', ''); });
    await p.goto('about:blank'); await p.goto(O + 'index.html'); await p.waitForTimeout(400); if (k) await p.evaluate((x) => App.goalState.set(x), k.khach);
    const do1 = (s) => p.evaluate((s) => { const e = document.querySelector(s); if (!e) return null; const q = (x) => { const r = x.getBoundingClientRect(); return { t: r.top, b: r.bottom, h: r.height }; }, tb = document.querySelector('.tabbar'), nut = e.querySelector('[data-gxbuy], [data-gxask], [data-k1hoi], .btn.b-r');
      return { ...q(e), tren: Math.max(0, ...[...document.querySelectorAll('header,.topbar,.gx-nav')].map(q).filter((r) => r.h && r.h < 120 && r.t <= 1).map((r) => r.b)), day: tb && tb.offsetHeight ? tb.getBoundingClientRect().top : innerHeight, nut: nut && q(nut).b, gia: (e.innerText.match(/[\d.]{5,}đ/g) || []) }; }, s);
    const soiThe = async (cho, s, dau) => { man++; const r = await do1(s); if (!r) return bao(cho, 'không thấy ' + s);
      if (!r.nut) bao(cho, 'thẻ không có nút chính'); const con = r.day - r.tren; if (r.h > con + 1) bao(cho, `cao ${Math.round(r.h)}px, màn còn ${Math.round(con)}px`);
      if (dau && r.b > r.day + 1) bao(cho, `vừa mở trang đã bị cắt ${Math.round(r.b - r.day)}px ở đáy`); return r; };
    /* khối Tổng cộng và nút bám đáy (điện thoại): nằm trong màn, không che hàng mốc tháng */
    const soiBam = async (cho) => { const r = await p.evaluate(() => { const o = (s) => { const e = document.querySelector('.gx-feeg2 ' + s); return e && e.offsetHeight ? e.getBoundingClientRect() : null; }, B = o('.tv-mua'), T = o('.gl-ticks'), tb = document.querySelector('.tabbar'); return B && T && { che: T.bottom - B.top, day: B.bottom - (tb && tb.offsetHeight ? tb.getBoundingClientRect().top : innerHeight) }; });
      if (r && r.che > 0) bao(cho, `khối bám đáy che hàng mốc tháng ${Math.round(r.che)}px`); if (r && r.day > 1) bao(cho, 'Tổng cộng và nút nằm ngoài màn'); };
    const di = async (x) => { await p.goto('about:blank'); await p.goto(O + 'index.html#/' + x); await p.waitForTimeout(700); };
    await di('khoa-hoc');
    if (dt) { man++; const r = await do1('.gx-feeg2>.gx-card'); if (!r || !r.nut || r.nut > r.day) bao('Học phí', 'vừa mở chưa thấy nút chính'); await soiBam('Học phí'); } else await soiThe('Học phí', '.gx-feeg2>.gx-card', 1);
    if (!k) { await p.click('[data-gxself]'); await p.waitForTimeout(500); if (dt) await soiBam('Học phí, tự chọn số tháng'); else await soiThe('Học phí, tự chọn số tháng', '.gx-feeg2>.gx-card'); }
    { const r = await do1('.gx-feeg2 .gx-mo'); if (!r || r.gia.length !== 1) bao('Học phí', 'giá phải ghi đúng một lần, đang có: ' + (r ? r.gia.join(', ') : 'không thấy thanh số tháng')); }
    /* Trang Học cùng Mentor, Giáo viên 1-1: từng cách mua đều trọn một màn; vừa mở đã thấy cả thẻ (máy tính) hoặc nút chính (điện thoại) */
    for (const [tr, nhom] of [['hoc-cung-mentor', ['cach:day', 'cach:month', 'cach:buoi']], ['giao-vien-1-1', ['']]]) { await di(tr);
      /* Giáo viên 1-1 có phần giới thiệu đứng trước (anh 31/12/2026): vừa mở thấy trọn phần giới thiệu (máy tính) và nút xuống giá, bấm nút là thấy thẻ giá */
      const gt = tr === 'giao-vien-1-1' && await p.$('[data-gioi]');
      if (gt) { man++; const r = await do1('[data-gioi]'), y = await p.evaluate(() => { const B = [...document.querySelectorAll('[data-xuong-gia]')].find((e) => e.offsetHeight); return B ? B.getBoundingClientRect().bottom : 0; }); if (!y || y > r.day + 1) bao(tr, 'vừa mở chưa thấy nút xuống giá'); if (!dt && r.b > r.day + 1) bao(tr, `phần giới thiệu bị cắt ${Math.round(r.b - r.day)}px ở đáy`);
        for (const e of await p.$$('[data-xuong-gia]')) if (await e.isVisible()) { await e.click(); break; } await p.waitForTimeout(900); }
      for (const n of nhom) { const o = n && await p.$(`.k1-the [data-k1="${n}"]`); if (n && !o) { bao(tr, 'không thấy ô ' + n); continue; } if (o) { await o.click(); await p.waitForTimeout(150); await p.evaluate(() => scrollTo(0, 0)); }
        if (!dt) await soiThe(tr + ' ' + n, '.k1-the', 1); else { man++; const r = await do1('.k1-the'); if (!r || !r.nut || r.nut > r.day) bao(tr + ' ' + n, 'vừa mở chưa thấy nút chính' + (r && r.nut ? `, thiếu ${Math.round(r.nut - r.day)}px` : '')); } } }
    /* Dải đầu trang và khối bên dưới chung mép trái (lệch 12 đến 24px ở màn 760 đến 1359, sửa 30/12/2026) */
    for (const tr of ['khoa-hoc', 'hoc-cung-mentor', 'giao-vien-1-1', 'hoc-thu']) { await di(tr); const L = await p.evaluate(() => [...document.querySelectorAll('.gx-bleed:first-child h1, .gx-sec h2')].slice(0, 2).map((e) => Math.round(e.getBoundingClientRect().left))); if (L.length > 1 && Math.abs(L[0] - L[1]) > 1) bao(tr, `tiêu đề trang và khối dưới lệch mép trái ${L[0] - L[1]}px`); }
    if (k) { await di('tu-van'); await soiThe('Tư vấn, khung kết quả', '.tv-khung'); }
    await p.context().close(); };
  const nhanSu = async (ai, tr, co) => { const p = await mo(co); await p.goto(O + tr); await p.evaluate(() => { sessionStorage.setItem('itts-login', 'admin'); localStorage.setItem('itts-mp-key', 'mentor-12345'); ['itts-tour-off', 'itts-admin-tour-off'].forEach((k) => localStorage.setItem(k, '1')); });
    await p.goto('about:blank'); await p.goto(O + tr); await p.waitForFunction(() => document.querySelectorAll('nav a[href^="#/"]').length > 3, null, { timeout: 10000 }).catch(() => {}); await p.waitForTimeout(300);
    const M = await p.$$eval('nav a[href^="#/"]', (a) => [...new Set(a.map((x) => x.getAttribute('href')))]); if (M.length < 4) { hong++; console.log('LỖI không mở được menu ' + ai); }
    for (const h of M) { await p.evaluate((x) => { location.hash = x; }, h); await p.waitForTimeout(200); await soi(p, ai, co, h); } await p.context().close(); };
  const V = []; for (const co of Object.keys(CO)) { if (COO && !COO.split(',').includes(co)) continue; Object.keys(NGUOI).forEach((a) => { if (!ONLY ? co !== 'bang' || ['khách VSTEP đã chọn', 'VSTEP'].includes(a) /* máy tính bảng: hai loại nhiều khối nhất */ : a === ONLY) V.push(() => hocVien(a, co)); }); [['admin', 'admin.html'], ['Cổng Mentor', 'mentor.html']].forEach(([a, tr]) => { if (!ONLY || a === ONLY) V.push(() => nhanSu(a, tr, co)); }); }
  if (!ONLY && !COO) for (const cg of Object.keys(CO_GIA)) for (const [a, k] of [['khách', null], ['khách VSTEP đã chọn', NGUOI['khách VSTEP đã chọn']], ['khách VSTEP gấp', khach('VSTEP', 'B2', 'A2', 13, 1.5)], ['khách APTIS đã chọn', khach('APTIS', 'B1', 'A1', 26, 1)]]) V.push(() => theGia(a, k, cg));
  if (ONLY === 'the-gia') { V.length = 0; for (const cg of Object.keys(CO_GIA)) for (const [a, k] of [['khách', null], ['khách VSTEP gấp', khach('VSTEP', 'B2', 'A2', 13, 1.5)], ['khách APTIS đã chọn', khach('APTIS', 'B1', 'A1', 26, 1)]]) V.push(() => theGia(a, k, cg)); }
  await Promise.all([0, 1, 2, 3, 4, 5].map(async () => { while (V.length) await V.shift()(); })); await b.close();
  const L = [...TH.values()], dem = {}; L.forEach((x) => { dem[x.loai] = (dem[x.loai] || 0) + 1; }); if (process.env.GHI) fs.writeFileSync(process.env.GHI, JSON.stringify(L, null, 1));
  L.slice(0, 60).forEach((x, i) => console.log(`LỖI ${i + 1} ${x.loai}: ${x.cho}\n      ${x.ten} "${x.chu}" · ${x.o.length} màn: ${x.o.slice(0, 3).join(' · ')}`));
  if (!ONLY && !COO) BO_QUA.filter((q) => q.cho).forEach((q) => console.log(GAP.has(q) ? `     chờ thay: .${q.ten} (${q.vi})` : `     .${q.ten} đã hết lỗi: xóa dòng này ở BO_QUA của can-doi-test.js`));
  const s = L.length + hong; console.log(s ? `can-doi: ${s} chỗ ${JSON.stringify(dem)}, đã đo ${man} màn` : `can-doi: đạt, đã đo ${man} màn`); process.exit(s ? 1 : 0);
})();
