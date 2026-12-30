/* Unit test: giá, số tháng, lộ trình, kịp hay chưa kịp (src/js/goal-calc.js, account.js, checkout.js, afi.js) */
const { test } = require('node:test'), assert = require('node:assert/strict'), { napApp, thuong } = require('../nap.cjs');
const w = napApp(), A = w.App, G = A.GOAL, ngay = (d) => { const x = new Date(d); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`; }, D = (s) => new w.Date(s + 'T00:00:00');

test('moAdd: cộng tháng lịch, cuối tháng lùi về ngày cuối, không ngắn hơn 30,44 ngày một tháng', () => {
  assert.equal(ngay(A.moAdd(D('2026-12-25'), 1)), '2027-01-25'); assert.equal(ngay(A.moAdd(D('2027-01-31'), 0)), '2027-01-31');
  for (const d of ['2027-01-31', '2027-02-01', '2028-02-29', '2026-12-31']) for (let m = 1; m <= 12; m++) { const n = Math.round((A.moAdd(D(d), m) - D(d)) / 864e5); assert.ok(n >= Math.floor(m * 30.4) && n <= m * 31 + 1, d + ' + ' + m + ' = ' + n); }
});
test('moDays, moEnd: khớp nhau và tăng dần theo số tháng', () => { let t = 0; for (let m = 1; m <= 12; m++) { const n = A.moDays(m); assert.ok(n > t); t = n; assert.equal(Math.round((A.moEnd(m) - D('2026-12-25')) / 864e5), n); } });
test('moHoc, moNeedDays: khoảng ngày tìm được vừa đủ số buổi, bớt một ngày thì thiếu', () => {
  for (const wd of [[1, 2, 3, 4, 5, 6], [1, 3, 5], [0, 6], [2]]) for (const n of [1, 5, 11, 30, 48]) { const r = A.moNeedDays(n, wd, 0); assert.ok(A.moHoc(r.nat, wd) >= n); if (r.nat > n) assert.ok(A.moHoc(r.nat - 1, wd) < n); assert.ok(r.min <= r.nat); }
  assert.equal(A.moHoc(7, [1, 2, 3, 4, 5, 6]), 6); assert.equal(A.moHoc(0, [1]), 0);
});
test('goalMonthPrice: bảng giá đang bán (đổi giá trong settings.js thì sửa số ở đây), 149.000đ tháng đầu; tổng chỉ thấp hơn mốc ít hơn ở gói 6 tháng (sale cố ý, data/goal.js)', () => {
  for (const ex of A.goalExams(G, A.goalData())) { let t = 0; for (let n = 1; n <= A.goalMonthMax(G); n++) { const q = A.goalMonthPrice(G, n, ex, null, 0); assert.equal(q.full, q.base * n); assert.ok(q.price >= t || n === 6, ex + ' ' + n); assert.ok(q.price <= q.full && q.price % 1000 === 0); t = q.price; } }
  assert.equal(A.goalMonthPrice(G, 1, 'VSTEP', null, 0).price, 149000);
});
test('goalMonthPrice: số tháng sai, bảng giá trống vẫn trả số hợp lệ', () => { for (const n of [0, -3, null, undefined, 'x', 2.6]) { const q = A.goalMonthPrice(G, n, 'VSTEP'); assert.ok(q.months >= 1 && q.price > 0); } assert.equal(A.goalMonthPrice({}, 3, 'VSTEP').price, 0); });
test('chiến dịch ưu đãi: chỉ trong khoảng ngày, đúng mốc tháng, thấp hơn giá thường', () => {
  const cu = A.CAMPS; A.CAMPS = [{ id: 't', on: true, from: '2026-12-20', to: '2026-12-31', pct: 50, marks: '3, 6' }];
  assert.equal(A.campLive('VSTEP').length, 1); assert.equal(A.campLive('VSTEP', +new Date('2027-01-05')).length, 0); assert.deepEqual([...A.campMarks(A.CAMPS[0])], [3, 6]);
  const q = A.goalMonthPrice(G, 3, 'VSTEP'); assert.equal(q.price, Math.round(q.full / 2 / 100) * 100); assert.ok(q.camp); assert.ok(!A.goalMonthPrice(G, 4, 'VSTEP').camp);
  assert.equal(A.campBetter(5, 'VSTEP', (m) => A.goalMonthPrice(G, m, 'VSTEP').price, 12)?.m, 6); A.CAMPS = cu;
});
test('goalCutPrice, afi.cutPrice: tài trợ làm tròn xuống, 100% là 0 đồng', () => {
  assert.equal(A.goalCutPrice(G, 3, 'VSTEP', 100).price, 0); assert.equal(A.afi.cutPrice(549000, 50), 274000); for (const p of [10, 25, 33, 50, 75, 90]) assert.ok(A.afi.cutPrice(549000, p) <= 549000 * (100 - p) / 100);
});
test('unitPrice, unitMax: Mentor theo ngày, tuần, tháng', () => {
  const U = { price: 50000, step: 5, maxOff: 20, max: 7 }; let t = 0; assert.equal(A.unitMax(U), 7); for (let n = 1; n <= 7; n++) { const v = A.unitPrice(U, n); assert.ok(v >= t && v <= 50000 * n); t = v; } assert.equal(A.unitPrice(U, 1), 50000);
  /* Tính tay: 2 ngày bớt 5% = 95.000; 3 ngày bớt 10% = 135.000; 7 ngày đáng ra bớt 30% nhưng trần 20% = 280.000 */ assert.deepEqual([2, 3, 7].map((n) => A.unitPrice(U, n)), [95000, 135000, 280000]);
});
test('goalStudy, goalWd: ngày học đúng thứ, chừa hôm sát ngày thi', () => {
  assert.deepEqual([...A.goalWd(3)], [1, 2, 3]); assert.equal(A.goalWd(9).length, 7); assert.equal(A.goalWd(0).length, 1);
  const r = A.goalStudy(14, [1, 2, 3, 4, 5, 6, 0], '2026-12-25'); assert.equal(r.days.length, 13); assert.equal(ngay(r.rest), '2027-01-07'); assert.equal(A.goalStudy(0, [1]).days.length, 0);
});
test('goalWks, goalFit: số tuần không trái với chữ Kịp, Chưa kịp', () => {
  for (let W = 1; W <= 20; W++) for (const h of [5, 20, 48, 90]) { const N = W * 6, k = A.goalWks(h, 1, 6, N, W); assert.equal(h <= N + 0.1, k <= W); assert.equal(A.goalFit(k, W, 2) === 'late', k > W); } assert.equal(A.goalFit(5, 0, 2), 'free');
});
test('goalRun: mọi tổ hợp kỳ thi, trình độ, mục tiêu, giờ, tuần đều ra kết quả hợp lệ', () => {
  /* Kỳ thi đang ẩn (công tắc `on` của EXAMS) cũng soi: bật tạm rồi trả lại, để lúc mở lại không vỡ */
  const cu = Object.entries(A.EXAMS).map(([k, x]) => [k, x.on]); cu.forEach(([k]) => { A.EXAMS[k].on = true; });
  try {
  const D0 = A.goalData(), ky = [...A.goalExams(G, D0)]; let n = 0; for (const k of ['VSTEP', 'APTIS', 'TOEIC']) assert.ok(ky.includes(k), 'thiếu ' + k);
  for (const exam of ky) for (const [now] of A.goalLadder(G, D0, exam)) for (const [goal] of A.goalGoals(G, D0, exam)) for (const weeks of [0, 2, 8, 26]) for (const hpd of [0.5, 1, 3]) for (const pace of ['mid', 'fast', 'rush']) {
    const R = A.goalRun({ exam, now, goal, weeks, hpd, pace }), ten = [exam, now, goal, weeks, hpd, pace].join(' '); n++;
    assert.ok(R.ok, ten); assert.ok(R.weeks > 0 && Number.isInteger(R.weeks), ten + ' tuần ' + R.weeks); assert.ok(R.total == null || R.total >= 0, ten);
    const S = A.goalSplit(R); if (S.length) assert.equal(S.reduce((t, x) => t + x.weeks, 0), R.weeks, ten + ' chia tuần');
    assert.ok(!/undefined|NaN|\[object|\{\w+\}/.test(JSON.stringify(A.goalSay(R, G))), ten); assert.ok(!/undefined|NaN/.test(JSON.stringify(A.goalHead(R, G))), ten);
  }
  assert.ok(n > 500, String(n));
  } finally { cu.forEach(([k, v]) => { if (v === undefined) delete A.EXAMS[k].on; else A.EXAMS[k].on = v; }); }
});
test('goalRun: học nhiều giờ hơn thì không lâu hơn; nhiều tuần hơn thì không từ kịp thành chưa kịp', () => {
  let t = Infinity; for (const hpd of [0.5, 1, 1.5, 2, 3, 4]) { const R = A.goalRun({ exam: 'VSTEP', now: 'A2', goal: 'B1', weeks: 0, hpd }); assert.ok(R.weeks <= t); t = R.weeks; }
  let kip = false; for (let W = 1; W <= 40; W++) { const R = A.goalRun({ exam: 'VSTEP', now: 'A2', goal: 'B1', weeks: W, hpd: 1 }), k = R.weeks <= W; assert.ok(!kip || k, 'tuần ' + W); kip = k; } assert.ok(kip);
});
test('goalOdds: luôn trong 1 đến 99 phần trăm', () => { for (const W of [1, 4, 12, 40]) for (const h of [0.5, 2, 4]) { const R = A.goalRun({ exam: 'VSTEP', now: 'A2', goal: 'B2', weeks: W, hpd: h }); assert.ok(R.pct >= 1 && R.pct <= 99, String(R.pct)); } });
test('goalTestLevel: đúng hết ra bậc cao nhất đề đo được, sai hết ra bậc thấp nhất, đúng nhiều hơn không bao giờ bị xếp thấp hơn', () => {
  const D0 = A.goalData(); let n = 0; for (const ex of A.goalExams(G, D0)) for (const S of A.goalTestSets(G, ex)) { const L = [...A.goalLadder(G, D0, ex)].map((x) => x[0]), N = S.questions.length, bac = (k) => { const r = A.goalTestLevel(G, D0, ex, S, S.questions.map((q, i) => (i < k ? +q.a : -1))); assert.equal(r.ok, k); return L.indexOf(r.L[0]); };
    const B = Array.from({ length: N + 1 }, (_, k) => bac(k)); n++; assert.equal(B[0], 0, ex); assert.ok(B[N] > 0, ex + ' đúng hết vẫn ở bậc thấp nhất'); if (!Array.isArray(S.cut)) assert.equal(B[N], L.length - 1, ex); B.forEach((x, k) => assert.ok(!k || x >= B[k - 1], ex + ' ' + B)); } assert.ok(n > 0);
  /* Sát ngưỡng: mốc 40% và 75% trên đề 20 câu */
  const S = { questions: Array.from({ length: 20 }, () => ({ q: 'x', o: ['a', 'b'], a: 0 })), cut: [40, 75] }, ten = [...A.goalLadder(G, D0, 'VSTEP')].map((x) => x[0]), b = (k) => ten.indexOf(A.goalTestLevel(G, D0, 'VSTEP', S, S.questions.map((q, i) => (i < k ? 0 : 1))).L[0]); assert.deepEqual([b(7), b(8), b(14), b(15)], [0, 1, 1, 2]);
});
test('goalHm, goalMonthMax, goalPack', () => { assert.equal(A.goalHm(1.5), '1 giờ 30 phút'); assert.equal(A.goalHm(0.5), '30 phút'); assert.equal(A.goalHm(2), '2 giờ'); assert.equal(A.goalMonthMax({ mMax: 99 }), 36); assert.deepEqual([...A.goalPack(G, 'APTIS')], ['VSTEP', 'APTIS']); assert.deepEqual([...A.goalPack(G, 'TOEIC')], ['TOEIC']); });
test('money, ebNum: đọc và ghi tiền', () => { assert.equal(A.money(199000), '199.000đ'); assert.equal(A.ebNum('199.000đ'), 199000); assert.equal(A.ebNum(''), null); assert.equal(A.ebNum(-5), 0); });
test('giỏ hàng: bán theo tháng thì luôn trống; bán khóa lẻ thì thêm trùng vẫn một dòng', () => {
  A.store.reset(true); const c = A.COURSES.find((x) => x.exam === 'VSTEP' && !x.owned), cu = G.mOn; A.cart.add(c.id); assert.equal(A.cart.count(), 0);
  G.mOn = false; A.cart.add(c.id); A.cart.add(c.id); assert.equal(A.cart.count(), 1); assert.ok(A.cart.has(c.id)); A.cart.remove(c.id); assert.equal(A.cart.count(), 0); G.mOn = cu;
});
test('đơn hàng: tiền từng dòng và tổng khớp bảng giá tháng', () => { const c = A.COURSES.find((x) => x.exam === 'VSTEP'); for (const m of [1, 3, 12]) { const O = A.orderCalc({ items: [{ cid: c.id, plan: 'mo:' + m }] }); assert.equal(O.lines.length, 1); assert.equal(O.lines[0].price, A.monthPlan(m, 'VSTEP').price); assert.equal(O.total, O.lines[0].price); } });
test('mã giảm giá: đúng, sai, đã tắt, hết hạn, mã 100% khi đã bán thật, mã tài trợ gõ nhầm chỗ', () => {
  const cu = A.PROMOS, ban = A.selling; A.PROMOS = [{ code: 'GIAM10', pct: 10 }, { code: 'TATROI', pct: 10, active: false }, { code: 'HETHAN', pct: 10, until: '2026-12-24' }, { code: 'HOMNAY', pct: 10, until: '2026-12-25' }, { code: 'THU100', pct: 100 }, { code: 'TIEN', amount: 9e6 }];
  try {
    assert.equal(A.findPromo(''), null); assert.equal(A.findPromo(' giam10 ').pct, 10); assert.ok(!A.findPromo('HOMNAY').err); for (const m of ['KHONGCOMA', 'TATROI', 'HETHAN', 'TV-ABCD2345']) assert.ok(A.findPromo(m).err, m); assert.match(A.findPromo('TV-ABCD2345').err, /Thành viên đặc biệt/);
    A.selling = () => true; assert.ok(A.findPromo('THU100').err, 'mã 100% phải tắt khi bán thật'); A.selling = () => false; assert.ok(!A.findPromo('THU100').err);
    const c = A.COURSES.find((x) => x.exam === 'VSTEP').id, don = (promo) => A.orderCalc({ items: [{ cid: c, plan: 'mo:4' }], promo }), goc = don('').total, camp = don('').lines[0].camp; assert.ok(goc > 0); assert.equal(don('GIAM10').promoOff, camp ? 0 : Math.round(goc / 10)); assert.equal(don('GIAM10').total, goc - don('GIAM10').promoOff); for (const m of ['TATROI', 'HETHAN', 'KHONGCOMA']) assert.equal(don(m).total, goc, m); assert.ok(don('TIEN').total >= 0); assert.equal(don('THU100').total, 0);
  } finally { A.PROMOS = cu; A.selling = ban; }
});
test('nội dung chuyển khoản: không dấu, ngân hàng nhận được', () => { const nd = A.mua.noiDung('DH12345'); assert.ok(nd && nd.includes('DH12345') && !/[^\x20-\x7e]/.test(nd), nd); });
test('mã voucher tài trợ: nhận đúng dạng, chê chữ dễ nhầm', () => { assert.ok(A.afi.isCode('TV-ABCD-2345')); assert.ok(A.afi.isCode('tvabcd2345')); assert.ok(!A.afi.isCode('TVABCD0O1I')); assert.ok(!A.afi.isCode('')); assert.ok(A.afi.isTok('TN123ABC')); assert.ok(!A.afi.isTok('TV123ABC')); });
test('coursePlans, planFor, monthPlan: tên và giá có đủ', () => { for (const ex of ['VSTEP', 'APTIS', 'TOEIC']) { const p = A.monthPlan(2, ex); assert.ok(p.price > 0 && p.name && !/\{/.test(p.name)); assert.ok(thuong(A.coursePlans(ex)).length >= 1); assert.ok(A.packName(ex)); } });
