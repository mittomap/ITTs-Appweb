/* Kiểm thời hạn khóa đang mở dần (TOEIC): hạn tính từ ngày mở đủ bài. Chạy: python3 scripts/may-chu.py &  node scripts/term-test.js */
const { chromium } = require('./chu-thuong.js').hienThu();
(async () => {
  const b = await chromium.launch(), p = await b.newPage(); let bad = 0; const ok = (c, t, x) => { if (!c) bad++; console.log(c ? 'ok  ' : 'FAIL', t, c ? '' : JSON.stringify(x)); };
  p.on('pageerror', (e) => ok(false, 'lỗi JS', e.message));
  await p.goto((process.env.ORIGIN || 'http://127.0.0.1:8765/') + 'index.html#/ho-so'); await p.waitForFunction(() => window.App && App.account);
  const r = await p.evaluate(() => { App.RULES.termOpenEx = "TOEIC"; App.selling = () => true; { const r0 = App.rule; App.rule = (k) => (k === "demoAccount" ? true : r0(k)); } /* đang bán thì tài khoản mẫu tắt, bài này vẫn cần gói mẫu */ /* mặc định trống: đủ bài mới bán (28/12/2026) */
    const A = App, DAY = 864e5, now = new Date(new Date().setHours(0, 0, 0, 0)), iso = (d) => { const x = new Date(+now + d * DAY); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); };
    A.demoOwn = () => ['VSTEP']; A.account(); /* tài khoản mẫu có sẵn gói TOEIC: bỏ ra để thử từ đầu */ const its = A.store.get().account.items, T = ['toeic-450', 'toeic-550', 'toeic-650', 'toeic-750'], day = (id, v) => { A.findCourse(id).openDate = v; }, get = (id) => { const x = A.account().items.find((i) => i.cid === id); return { wait: x.wait, left: x.left, total: x.total, pct: x.pct, tx: A.endTx(x) }; }, out = {};
    out.vstep = get('vstep-b2');
    its.push({ name: 'Khóa TOEIC 450', cid: 'toeic-450', kind: 'Khóa học', at: +now - 100 * DAY, months: 6, price: 790000 });
    out.cho = get('toeic-450'); day('toeic-450', iso(10)); out.hen = get('toeic-450'); day('toeic-450', iso(-20)); out.mo = get('toeic-450'); day('toeic-450', iso(-150)); out.muaSau = get('toeic-450');
    its.pop(); T.forEach((c) => its.push({ name: c, cid: c, kind: 'Khóa học', at: +now - 100 * DAY, months: 12, price: 1, bundle: 'TOEIC' })); out.boThieu = get('toeic-450');
    T.forEach((c, i) => day(c, iso(-40 + i * 10))); out.bo = get('toeic-450'); T.forEach((c) => day(c, ''));
    const P0 = A.PATHS.TOEIC; T.forEach((c) => day(c, iso(-500))); its.forEach((i) => { if (i.bundle) i.at = +now - 500 * DAY; }); A.findCourse('vstep-a2').openDate = ''; A.PATHS.TOEIC = [].concat(P0, 'vstep-a2'); out.themKhoa = get('toeic-450'); A.PATHS.TOEIC = P0; its.forEach((i) => { if (i.bundle) i.at = +now - 100 * DAY; }); T.forEach((c) => day(c, ''));
    its.splice(-4); its.push({ name: 'Khóa TOEIC 450', cid: 'toeic-450', kind: 'Khóa học', at: +now, months: 12, price: 1190000, paid: 1190000 }); T.forEach((c) => day(c, iso(90)));
    out.nang = A.orderCalc({ items: [{ cid: 'toeic-450', plan: (A.bundlePlans().find((p) => !p.mentorMonths) || {}).id }], mods: [] }).lines.map((l) => [l.bundle, l.ext]);
    its[its.length - 1].months = 0; T.forEach((c) => day(c, '')); out.thuHoi = get('toeic-450'); its.pop(); T.forEach((c) => its.push({ name: c, cid: c, kind: 'Khóa học', at: +now - 100 * DAY, months: 12, price: 1, bundle: 'TOEIC' }));
    A.RULES.termOpenEx = ''; out.tat = get('toeic-450'); A.RULES.termOpenEx = 'TOEIC'; return out;
  });
  ok(!r.vstep.wait && r.vstep.left < 150, 'VSTEP vẫn tính từ ngày mua', r.vstep);
  ok(r.cho.wait && r.cho.left > 175 && r.cho.pct === 100, 'TOEIC chưa mở đủ: hạn còn nguyên dù mua 100 ngày trước', r.cho);
  ok(r.hen.wait && /tính từ/.test(r.hen.tx) && r.hen.left > 175, 'đã hẹn ngày mở: chưa trừ', r.hen);
  ok(!r.mo.wait && Math.abs(r.mo.total - r.mo.left - 20) <= 1, 'mở đủ 20 ngày trước: trừ 20 ngày', r.mo);
  ok(!r.muaSau.wait && Math.abs(r.muaSau.total - r.muaSau.left - 100) <= 1, 'mua sau ngày mở: tính từ ngày mua', r.muaSau);
  ok(r.boThieu.wait, 'Trọn bộ: chưa đủ mọi khóa thì chưa tính', r.boThieu);
  ok(!r.bo.wait && Math.abs(r.bo.total - r.bo.left - 10) <= 1, 'Trọn bộ: tính từ khóa mở sau cùng', r.bo);
  ok(!r.tat.wait && r.tat.total - r.tat.left > 98, 'tắt trong admin: về lại ngày mua', r.tat);
  ok(r.themKhoa.left === 0, 'thêm khóa vào lộ trình không làm Trọn bộ đã hết hạn sống lại', r.themKhoa);
  ok(r.nang.length === 1 && r.nang[0][0] === 'TOEIC' && r.nang[0][1] === 0, 'nâng lên Trọn bộ khi khóa lẻ đang chờ: không cộng dư tháng', r.nang);
  ok(!r.thuHoi.wait && r.thuHoi.left === 0, 'suất bị thu hồi: hết hạn, không ghi chờ mở bài', r.thuHoi);
  await b.close(); console.log(bad ? bad + ' lỗi' : 'all passed'); process.exit(bad ? 1 : 0);
})();
