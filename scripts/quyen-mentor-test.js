/* Máy chủ tự kiểm quyền dùng Mentor (30/12/2026): mã .gs thật trên Sheet giả, ca mẫu ở quyen-mentor-ca.js; phép tính của máy chủ phải bằng A.mentor() trên app ở mọi tổ hợp.
     python3 scripts/may-chu.py &  node scripts/quyen-mentor-test.js      (~10 giây; smoke-test tự gọi). Bản Postgres: cd next && npm run kiem */
const vm = require('vm'), fs = require('fs'), path = require('path'), { CA, goi, D, luong } = require('./quyen-mentor-ca.js');
const O = (process.env.BASE || 'http://localhost:8765/index.html').replace(/index\.html.*$/, '');
let sai = 0, dung = 0; const ok = (v, t, x) => { if (v) dung++; else { sai++; console.log('LỖI  ' + t + (x !== undefined ? '  ' + JSON.stringify(x).slice(0, 300) : '')); } };
(async () => {
  const sb = {}; vm.createContext(sb); vm.runInContext(fs.readFileSync(path.join(__dirname, 'apps-script/mentor.gs'), 'utf8'), sb);
  const tinh = (L, u, b, nay) => { const r = sb.mqTinh(goi(L), u, b, sb.mqNgaySo(D(nay)), 6); return { left: r.left, unl: r.unl }; };
  for (const [ten, L, u, b, nay, da] of CA) { const r = tinh(L, u, b, nay); ok(JSON.stringify(r) === JSON.stringify(da), ten, r); }
  const may = require('./may-chu-gia.js')(); await luong(async (o) => may.post(o), may.KEY, ok);
  /* Đóng tab, không bấm Kết thúc ca: quá 3 phút không còn nhịp thì hết vé chủ trì; trang mở lại có nhịp thì phòng về lại, có vé */
  { const M = { key: 'MT-THU-TEST-0001', cid: 'maydongtab01' }; may.post({ action: 'mentor_live', room: 'p1', on: '1', ...M }); ok(may.post({ action: 'mentor_host', room: 'p1', ...M }).zoom, 'đang trực: có vé chủ trì');
    may.datGio(class extends Date { constructor(...a) { super(...(a.length ? a : [Date.now() + 4 * 60e3])); } static now() { return Date.now() + 4 * 60e3; } }); ok(!may.post({ action: 'mentor_host', room: 'p1', ...M }).zoom, 'đóng tab 4 phút: hết vé chủ trì');
    ok(may.post({ action: 'mentor_host', room: 'p1', live: 'p1', ...M }).zoom, 'trang mở lại, phòng chưa ai nhận: có vé'); may.post({ action: 'mentor_live', room: 'p1', on: '0', ...M }); may.datGio(Date); }
  /* App và máy chủ: 600 tổ hợp ngẫu nhiên, mỗi lần mua tuần, tháng đi qua đúng cách app cộng dồn (checkout.js finish) */
  let h = 7; const ng = (n) => { h = (h * 1103515245 + 12345) % 2147483648; return Math.floor((h / 2147483648) * n); }, iso = (n) => new Date(D('2026-06-01') + n * 864e5).toISOString().slice(0, 10);
  const R = Array.from({ length: 600 }, () => { const L = Array.from({ length: ng(5) }, () => [['d', 'w', 'm'][ng(3)], 1 + ng(4), ng(300)]).sort((a, c) => a[2] - c[2]).map(([t, n, d]) => [t, n, iso(d)]); return [L, ng(8), ng(3), iso(300 + ng(200))]; });
  const { chromium } = require('./chu-thuong.js'), br = await chromium.launch(), c = await br.newContext({ timezoneId: 'Asia/Ho_Chi_Minh' }), p = await c.newPage(); await p.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, (r) => r.abort());
  await p.goto(O + 'index.html'); await p.waitForFunction(() => window.App && App.mentor);
  const X = await p.evaluate((R) => { const T = Date, dat = (s) => { const t = T.parse(s + 'T05:00:00Z'); window.Date = class extends T { constructor(...a) { super(...(a.length ? a : [t])); } static now() { return t; } }; }, d0 = () => { const x = new Date(); x.setHours(0, 0, 0, 0); return +x; };
    const bo = App.mq.bonus, demo = App.demoAdd; App.demoAdd = () => ({ mt: [] }); try { return R.map(([L, used, bu, nay]) => { const st = App.store.get(); App.mq.bonus = () => bu; st.mentor = { buys: [], used: 0, v2: 1 };
      L.forEach(([t, n, at]) => { dat(at); if (t === 'd') { st.mentor.buys.push({ name: 'Mentor ' + n + ' ngày', n, at: d0(), price: 1 }); return; } const M = App.mentor(), U = st.mentor.unl; if (U && M.uLeft > 0) { if (t === 'm') U.months += n; else U.days += n * 7; } else st.mentor.unl = { name: 'x', at: d0(), months: t === 'm' ? n : 0, days: t === 'w' ? n * 7 : 0, price: 1 }; });
      st.mentor.used = used; dat(nay); const M = App.mentor(); return { left: M.left, unl: !!(M.unl && M.uLeft > 0) }; }); } finally { window.Date = T; App.mq.bonus = bo; App.demoAdd = demo; } }, R);
  R.forEach((x, i) => { const m = tinh(...x); ok(JSON.stringify(m) === JSON.stringify(X[i]), 'app và máy chủ khác nhau', { ca: x, app: X[i], mayChu: m }); });
  await br.close(); console.log(`\nQuyền dùng Mentor: ${dung} đạt, ${sai} lỗi`); process.exit(sai ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
