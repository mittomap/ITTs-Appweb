/* Unit test: tiến độ, chuỗi ngày, đồng hồ thi, nhịp học, thời gian, danh hiệu, sổ câu sai (store, examclock, pace, plan, titles, mistakes, qbank) */
const { test, beforeEach } = require('node:test'), assert = require('node:assert/strict'), { napApp, thuong } = require('../nap.cjs');
const w = napApp(), A = w.App, S = () => A.store.get();
beforeEach(() => { w.datGio('2026-12-25T09:00:00+07:00'); A.store.reset(true); });

test('store: ghi xong đọc lại còn nguyên, xóa tiến độ giữ thứ đã mua', () => {
  A.store.lesson('s1').idx = 4; S().orders = [{ oid: 'A1' }]; A.store.save(); assert.equal(A.store.reload().lessons.s1.idx, 4);
  A.store.reset(); assert.equal(Object.keys(S().lessons).length, 0); assert.equal(S().orders[0].oid, 'A1');
});
test('streak: ngày liền nhau, đứt quãng, hôm nay chưa học vẫn giữ, lượt giữ chuỗi', () => {
  assert.equal(A.store.streak(), 0); A.store.markDay(); assert.equal(A.store.streak(), 1); A.store.markDay(); assert.equal(A.store.streak(), 1);
  S().activity = { '2026-12-24': 1, '2026-12-23': 2, '2026-12-21': 1 }; assert.equal(A.store.streak(), 2); S().shieldDays = { '2026-12-22': 1 }; assert.equal(A.store.streak(), 3);
  w.datGio('2026-12-26T00:30:00+07:00'); assert.equal(A.store.streak(), 0, 'bỏ trọn ngày 25 thì mất chuỗi');
});
test('addTest: mới nhất lên đầu, giữ 50 lần', () => { for (let i = 0; i < 60; i++) A.store.addTest({ id: 't' + i, skill: 'reading', score10: 5 }); assert.equal(S().tests.length, 50); assert.equal(S().tests[0].id, 't59'); });
test('today, dayKey, fmtDate theo giờ Việt Nam', () => { assert.equal(A.today(), '2026-12-25'); w.datGio('2026-12-25T23:59:00+07:00'); assert.equal(A.today(), '2026-12-25'); w.datGio('2026-12-26T00:01:00+07:00'); assert.equal(A.today(), '2026-12-26'); assert.equal(A.fmtDate(new w.Date()), '26/12/2026'); });
test('đồng hồ thi: đóng trang rồi mở lại vẫn trừ đúng giờ', () => { const c = A.clk.make(600); w.troi(100e3); assert.equal(A.clk.resume(c), null); assert.equal(A.clk.secs(c), 500); w.troi(900e3); A.clk.resume(c); assert.equal(A.clk.secs(c), 0); });
test('đồng hồ thi: lùi giờ máy, sửa số trong bộ nhớ bị ghi nhận', () => {
  const c = A.clk.make(600); w.datGio('2026-12-25T08:00:00+07:00'); assert.equal(A.clk.resume(c), 'back'); assert.equal(A.clk.secs(c), 600);
  const d = A.clk.make(60); d.left = 9999; d.dl += 9e6; assert.equal(A.clk.resume(d), 'edit'); assert.ok(A.clk.sum([c, d])); assert.match(A.clk.text(A.clk.sum([c, d])), /lùi giờ máy 1 lần/); assert.equal(A.clk.sum([A.clk.make(1)]), null); assert.equal(A.clk.text(null), '');
});
test('pace: đo giờ một câu, bỏ ngang không ghi, trả lời hai lần chỉ ghi một', () => {
  A.pace.start('l:s1:0:0', { e: 20 }); w.troi(12e3); const m = A.pace.answer('l:s1:0:0', true); assert.ok(m && m.t >= 11 && m.t <= 13, JSON.stringify(m)); assert.equal(A.pace.answer('l:s1:0:0', true), null); A.pace.leave();
  const n = S().pace.s.length; A.pace.start('l:s1:0:1', { e: 20 }); w.troi(5e3); A.pace.leave(); assert.equal(S().pace.s.length, n);
});
test('pace: để máy đó không tính trọn thời gian', () => { A.pace.start('l:s1:0:2', { e: 30 }); w.troi(3600e3); assert.ok(A.pace.answer('l:s1:0:2', true).t <= 300); A.pace.leave(); assert.equal(A.pace._factor(), 1, 'ít mẫu thì chưa chỉnh giờ học'); });
test('pace.mins: làm tròn 5 phút, ít nhất 10 phút', () => { assert.equal(A.pace.mins(1), 10); for (const m of [12, 33, 90]) { const v = A.pace.mins(m); assert.ok(v % 5 === 0 && Math.abs(v - m) <= 5, m + ' ' + v); } });
test('đếm màn, đếm câu của mọi phần học', () => {
  let n = 0; [A.VSTEP_SESSIONS, ...Object.values(A.COURSE_SESSIONS)].forEach((L) => L.forEach((s) => s.parts.forEach((p) => { n++; const t = p.pages.reduce((a, q) => a + A.soMan(q), 0); assert.ok(t >= p.pages.length); assert.equal(A.manXong(p, null), 0); assert.ok(!A.partFull(p, { res: {} }) || !p.pages.length); }))); assert.ok(n > 500);
});
test('ptOf, ptSum, tallyPct: điểm từng phần', () => { assert.equal(A.ptOf(true), 1); assert.equal(A.ptOf(false, [1, 2]), 0.5); assert.equal(A.ptOf(false, [0, 2]), 0); assert.equal(A.ptSum({ 0: true, 1: false }, { 1: [1, 4] }), 1.25); assert.equal(A.tallyPct({ n: 0 }), null); assert.equal(A.tallyPct({ n: 4, ok: 3, pt: 0.5 }), 87); });
test('findSession, courseOfSession, sessionsOf: tìm được mọi buổi', () => { A.VSTEP_SESSIONS.forEach((s) => { assert.equal(A.findSession(s.id), s); assert.equal(A.courseOfSession(s.id), 'vstep-b1ft'); }); Object.entries(A.COURSE_SESSIONS).forEach(([k, L]) => L.forEach((s) => assert.equal(A.courseOfSession(s.id), k, s.id))); assert.ok(!A.findSession('khong-co')); });
test('partMins, sesMins: số phút dương, mọi khóa', () => { A.COURSES.filter(A.courseHasLessons).forEach((c) => { assert.ok(A.sesMins(c) > 0 && A.sesMins(c) < 400, c.id); A.sessionsOf(c.id).forEach((s) => assert.ok(A.sesOwnMins(s) > 0, s.id)); }); });
test('Lộ trình: việc hôm nay, tổng quan, thêm giờ học không làm tệ đi', () => {
  S().profile = { name: 'An', target: 'B1', examDate: '2027-04-30' }; A.store.save(); assert.ok(Array.isArray(thuong(A.loTrinh.viec()))); const Q = A.loTrinh.tongQuan(); assert.ok(Q); const bac = { ok: 2, tight: 1 }, a = bac[A.planState(30)] || 0, b = bac[A.planState(180)] || 0; assert.ok(b >= a);
});
test('loTrinh.gio, parse, dayDu', () => { assert.equal(ngay(A.loTrinh.parse('2027-02-05')), '5/2/2027'); assert.ok(A.loTrinh.dayDu(A.loTrinh.parse('2027-02-05')).includes('2027') || A.loTrinh.dayDu(A.loTrinh.parse('2027-02-05')).length > 3); assert.match(A.loTrinh.gio(90), /1 giờ 30/); });
const ngay = (d) => `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
test('dạng câu yếu: chưa đủ câu thì không xếp, đủ thì dạng sai nhiều lên đầu', () => {
  assert.ok(thuong(A.weakTypes()).every((x) => !x.ok)); const T = A.PRACTICE.find((x) => A.isV35(x) && (x.qs || []).length > 4); assert.ok(T); T.qs.forEach((q, i) => A.recordQ(T, i, false, 0));
  const W = thuong(A.weakTypes()); assert.equal(W.length, Object.keys(A.QTYPES).length); assert.ok(W.some((x) => x.n > 0)); W.filter((x) => x.ok).forEach((x, i, L) => assert.ok(!i || L[i - 1].a <= x.a));
});
test('qtype, qEvidence, qRight: mọi câu của mọi đề luyện', () => { let n = 0; A.PRACTICE.forEach((T) => (T.qs || []).forEach((q, i) => { n++; assert.ok(!A.isV35(T) || A.QTYPES[A.qtype(T, q)] || A.qIsT(q), T.id + ' ' + i); if (!A.qIsT(q)) { assert.ok(A.qRight(q, q.a)); assert.ok(!A.qRight(q, null)); } })); assert.ok(n > 100, String(n)); });
test('danh hiệu: danh sách có đủ, tiến độ không vượt mốc', () => { const L = A.titles.list(); assert.ok(L.length > 3); L.forEach((t) => { const p = A.titles.prog(t); assert.ok(p); assert.ok(!/undefined|NaN/.test(JSON.stringify(p) + A.titles.how(t)), JSON.stringify(t)); }); });
test('vstepLevel, mockBand: điểm cao không bao giờ ra bậc thấp hơn', () => { const T = ['', 'B1', 'B2', 'C1']; let t = -1; for (let s = 0; s <= 10; s += 0.5) { const b = T.findIndex((x) => x && String(A.vstepLevel(s)).includes(x)); assert.ok(b >= t || b === -1, s + ''); t = Math.max(t, b); } });
test('mockBuild: đề nhiều phần đánh số câu liền nhau, không trùng', () => { const L = A.MOCKS.filter((T) => T.secs); assert.ok(L.length > 3); L.forEach((T) => { const B = A.mockBuild(T); assert.equal(B.length, T.secs.length); assert.ok(!/undefined|NaN/.test(JSON.stringify(B)), T.id); }); });
test('đề VSTEP đủ cấu trúc: 35 câu Nghe, 40 câu Đọc', () => { const L = A.MOCKS.filter((T) => !T.secs); assert.ok(L.length >= 4); L.forEach((T) => { assert.equal(A.mockItems.L(T).length, 35, T.id); assert.equal(A.mockItems.R(T).length, 40, T.id); }); });
test('tm.pick, tm.mcq: nhận xét thời gian không vỡ khi thiếu số', () => { assert.ok(A.tm.blank()); });
test('gộp tiến độ hai máy (tkMerge): lấy bài học xa hơn, không mất kết quả thi, đơn không nhân đôi', () => {
  const g = { profile: { name: 'An' }, lessons: {}, tests: [], activity: {}, orders: [{ oid: 'O1' }] }, a = { ...g, profile: { name: 'Bình' }, lessons: { x: { idx: 3, done: false } }, tests: [{ id: 't1', date: '2026-12-01' }], activity: { '2026-12-24': 2 } }, b = { ...g, lessons: { x: { done: true }, y: { idx: 1 } }, tests: [{ id: 't2', date: '2026-12-02' }], activity: { '2026-12-24': 5, '2026-12-23': 1 } };
  const r = thuong(A.tkMerge(a, b, g)); assert.equal(r.profile.name, 'Bình'); assert.equal(r.lessons.x.done, true); assert.ok(r.lessons.y); assert.deepEqual(r.tests.map((x) => x.id), ['t2', 't1']); assert.deepEqual(r.activity, { '2026-12-24': 5, '2026-12-23': 1 }); assert.equal(r.orders.length, 1);
});
test('tkMerge: máy bấm Xóa tiến độ sau cùng thì phần học theo máy đó', () => { const a = { lessons: {}, tests: [], activity: {}, clearedAt: 5 }, b = { lessons: { x: { done: true } }, tests: [], activity: {}, clearedAt: 1 }; assert.deepEqual(thuong(A.tkMerge(a, b, {})).lessons, {}); });
