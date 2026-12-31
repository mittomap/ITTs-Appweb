/* Liên kết nhóm việc (anh 23/12/2026: đổi cách bán mà trang Hỏi Mentor còn ghi gói kiểu cũ, không ai bắt được).
   Mở MỌI màn, cả màn dùng SAU KHI MUA (Hỏi Mentor, Hồ sơ, Tiến độ, bài học, đơn hàng), admin và Cổng Mentor, đọc chữ THẬT trên màn
   rồi soi theo từng nhóm việc ở NHOM (dong-bo-chung.js): giá và cách bán, quyền học và hạn, Mentor, voucher, tên gọi, tài khoản, nội dung bài.
     python3 scripts/may-chu.py &  node scripts/nhom-viec-test.js [loại]      (~1 phút; smoke-test tự gọi). Không gọi máy chủ thật.
     GHI=/tmp/thu-muc: ghi chữ từng màn ra file để đọc lại khi audit.
   Đổi một nhóm: thêm chữ cũ vào NHOM[..].cu, chạy bài này, màn nào còn chữ cũ thì nó kêu tên màn. */
const { chromium } = require('./chu-thuong.js').hienThu(), fs = require('fs'), C = require('./dong-bo-chung.js'), NUT = require('./nut-kenh-do.js');
const O = (process.env.BASE || 'http://localhost:8765/index.html').replace(/index\.html.*$/, ''), ONLY = process.argv[2], GHI = process.env.GHI, DAY = 864e5;
const VA = ['vstep-a2', 'vstep-b1', 'vstep-b2', 'aptis-a2', 'aptis-b1', 'aptis-b2'], TO = ['toeic-450', 'toeic-550', 'toeic-650', 'toeic-750'];
const goi = (ids, ago, m = 6) => ids.map((cid) => ({ name: cid, cid, kind: 'Khóa học', at: Date.now() - ago * DAY, months: m, bundle: cid.split('-')[0].toUpperCase(), price: 1, paid: 1 }));
const mt = (buys, them) => ({ mentor: Object.assign({ v2: 1, used: 1, buys }, them) });
const NGUOI = {
  'khách': null, 'demo': { demo: 1 },
  'chưa mua': { L: [] },
  'VSTEP, Mentor theo ngày': { L: goi(VA, 20), ex: 'VSTEP', st: mt([{ name: 'Mentor 5 ngày', n: 5, at: Date.now() - 5 * DAY, price: 1 }]) },
  'APTIS, Mentor theo tháng': { L: goi(VA, 20), ex: 'APTIS', st: mt([], { unl: { name: 'Mentor 1 tháng', months: 1, at: Date.now() - 9 * DAY } }) },
  'APTIS, Mentor chờ bắt đầu': { L: goi(VA, 5), ex: 'APTIS', st: mt([], { pend: 1 }) },
  'TOEIC, có module': { L: goi(TO, 5), ex: 'TOEIC', st: { modules: { vocab: Date.now() } } },
  'hết hạn': { L: goi(VA, 240), ex: 'VSTEP' }
};
const TRANG = Object.keys(JSON.parse(fs.readFileSync(__dirname + '/../src/dia-chi.json', 'utf8')).trang).filter((t) => t !== 'thanh-vien-dac-biet').map((t) => '#/' + t)
  .concat('#/khoa-hoc/vstep-b1ft', '#/khoa-hoc/aptis-b1', '#/khoa-hoc/toeic-450', '#/khoa-hoc/vstep-b1ft/buoi-1', '#/ket-qua', '#/don-hang');
let sai = 0, man = 0; const LOI = new Map();
/* Logo, màu nút theo kênh: Zalo, gọi, tư vấn (docs/10 mục 52b, anh 31/12/2026), thước đo nut-kenh-do.js chung với web */
const nut = async (p, ai, h) => { for (const x of await p.evaluate(NUT).catch(() => [])) { const k = `[Nút theo kênh] ${x.loai}: ${x.ten} "${x.chu}", ${x.cho}`; if (!LOI.has(k)) LOI.set(k, []); LOI.get(k).push(`${ai} ${h}`); } };
const soi = (ai, h, chu) => { man++; if (GHI) { fs.mkdirSync(GHI, { recursive: true }); fs.appendFileSync(`${GHI}/${ai.replace(/[ ,]+/g, '-')}.txt`, `\n##### ${h}\n${chu.replace(/\n{2,}/g, '\n')}\n`); }
  /* mã HTML in ra thành chữ: hàm trả chuỗi HTML mà màn React quên bọc <Html> */ const ma = chu.split('\n~~ ')[0].match(/<\/?(div|span|button|p|svg|b|a|br)(\s[^>]*)?>/); if (ma) { const k = '[Mã HTML hiện thành chữ] ' + ma[0].slice(0, 60); if (!LOI.has(k)) LOI.set(k, []); LOI.get(k).push(`${ai} ${h}`); }
  for (const N of C.NHOM) for (const x of C.chuCu(N, chu, `${ai} ${h}`)) { const k = `[${N.ten}] ${x}`; if (!LOI.has(k)) LOI.set(k, []); LOI.get(k).push(`${ai} ${h}`); } };
/* Chữ người dùng thấy, kể cả hộp gấp và chú thích khi trỏ chuột */
const doc = (p) => p.evaluate(() => { document.querySelectorAll('details').forEach((d) => { d.open = true; }); const B = document.body.innerText, T = [...document.querySelectorAll('[title],[aria-label],[placeholder]')].map((e) => ['title', 'aria-label', 'placeholder'].map((a) => e.getAttribute(a) || '').join(' ')).join('\n'); return B + '\n~~ ' + T; });
(async () => {
  const b = await chromium.launch();
  const moi = async () => { const c = await b.newContext({ viewport: { width: 1280, height: 850 } }), p = await c.newPage(); p.on('pageerror', (e) => { sai++; console.log('LỖI JS ' + p.url() + ' ' + e.message); });
    await p.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, (r) => (r.request().isNavigationRequest() ? r.fulfill({ contentType: 'text/html', body: 'ngoai' }) : r.abort())); if (process.env.DOI_GIA) await p.route(/content-data\.js/, (r) => r.fulfill({ contentType: "application/javascript", path: process.env.DOI_GIA })); /* noi-gia-test.js: đọc mọi màn với giá lạ */ return p; };
  const hocVien = async (ai) => {
    const W = NGUOI[ai], p = await moi(); await p.goto(O + 'index.html');
    await p.evaluate(([W]) => { localStorage.clear(); localStorage.setItem('itts-tour-off', '1'); if (!W) { sessionStorage.setItem('itts-login', ''); return; } if (W.demo) { sessionStorage.setItem('itts-login', 'demo'); sessionStorage.setItem('itts-demo-tab', 'xong'); return; }
      sessionStorage.setItem('itts-login', 'u1'); localStorage.setItem('itts-accounts', JSON.stringify([{ id: 'u1', name: 'Lan', phone: '0900000001', pw: 'x' }]));
      localStorage.setItem('itts-app-v1~uu1', JSON.stringify(Object.assign({ ownedCourses: W.L.map((i) => i.cid), course: (W.L[1] || {}).cid || 'vstep-b1', profile: { name: 'Lan', focus: W.ex ? { ex: W.ex, at: Date.now() } : undefined }, account: { v2: 1, v3: 1, items: W.L } }, W.st || {}))); }, [W]);
    await p.goto('about:blank'); await p.goto(O + 'index.html'); await p.waitForTimeout(500);
    for (const h of TRANG) { await p.evaluate((x) => { App._skipGuard = true; location.hash = x; }, h); await p.waitForTimeout(160); if (!/index\.html|localhost:\d+\/|127\.0/.test(p.url())) { await p.goto(O + 'index.html'); continue; } soi(ai, h, await doc(p)); await nut(p, ai, h); for (let i = 0; i < 3 && await p.$('.dlg-back'); i++) { await p.keyboard.press('Escape'); await p.waitForTimeout(60); } }
    if (W) for (const t of ['app', 'mentor', 'gv', 'module']) { await p.evaluate((t) => { location.hash = '#/khoa-hoc'; App.showShop({ tab: t }); }, t).catch(() => {}); await p.waitForTimeout(200); soi(ai, 'Mua thêm, tab ' + t, await doc(p)); await nut(p, ai, 'Mua thêm, tab ' + t); await p.keyboard.press('Escape'); await p.waitForTimeout(80); }
    await p.context().close();
  };
  const nhanSu = async (ai, tr) => { const p = await moi(); await p.goto(O + tr); await p.evaluate(() => { localStorage.setItem('itts-mp-key', 'mentor-12345'); ['itts-tour-off', 'itts-admin-tour-off'].forEach((k) => localStorage.setItem(k, '1')); localStorage.setItem('itts-admtour-state', JSON.stringify({ done: 1, off: 1 })); });
    await p.goto('about:blank'); await p.goto(O + tr); await p.waitForFunction(() => document.querySelectorAll('nav a[href^="#/"]').length > 3, null, { timeout: 20000 }).catch(() => {}); /* máy bận thì menu vẽ chậm */ await p.waitForTimeout(500); const M = await p.$$eval('nav a[href^="#/"]', (a) => [...new Set(a.map((x) => x.getAttribute('href')))]);
    for (const h of M) { await p.evaluate((x) => { location.hash = x; }, h); await p.waitForTimeout(150); soi(ai, h, await doc(p)); await nut(p, ai, h); } if (M.length < 4) { sai++; console.log(`LỖI ${ai}: chỉ thấy ${M.length} mục`); }
    /* màn đăng nhập */ await p.evaluate(() => { localStorage.removeItem('itts-mp-key'); sessionStorage.setItem('itts-login', ''); }); await p.goto('about:blank'); await p.goto(O + tr); await p.waitForSelector('.mp-login', { timeout: 20000 }).catch(() => { sai++; console.log(`LỖI ${ai}: không thấy màn đăng nhập`); }); soi(ai, 'màn đăng nhập', await doc(p)); await nut(p, ai, 'màn đăng nhập'); await p.context().close(); };
  const V = Object.keys(NGUOI).map((a) => [a, () => hocVien(a)]).concat([['admin', () => nhanSu('admin', 'admin.html')], ['Cổng Mentor', () => nhanSu('Cổng Mentor', 'mentor.html')]]).filter(([a]) => !ONLY || a === ONLY);
  await Promise.all([0, 1, 2, 3].map(async () => { while (V.length) await V.shift()[1](); })); await b.close();
  for (const [k, ds] of LOI) { sai++; console.log(`LỖI ${k}\n      ${ds.length} màn: ${ds.slice(0, 5).join(' · ')}`); }
  console.log(sai ? `nhom-viec: ${sai} lỗi, đã đọc ${man} màn` : `nhom-viec: đạt, đã đọc ${man} màn ở ${ONLY || 'mọi vai'}`); process.exit(sai ? 1 : 0);
})();
