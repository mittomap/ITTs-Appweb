/* Unit test: chấm bài, đọc và ghi câu hỏi (src/js/qt.js, qt-them.js), chạy trên câu mẫu và trên MỌI câu thật của mọi khóa, mọi đề. */
const { test } = require('node:test'), assert = require('node:assert/strict'), { napApp, thuong } = require('../nap.cjs');
const w = napApp(), A = w.App, Q = A.qt;
const lam = (q, sua) => { const s = Q.fresh(q); Object.assign(s, sua); return s; };
const diem = (q, s) => { const r = Q.raw(q, s); return r.r + '/' + r.n; };
/* Mọi câu trong app: { q, noi } */
const CAU = []; { const da = new Set(), di = (o, noi) => { if (!o || typeof o !== 'object' || da.has(o)) return; da.add(o); if (Array.isArray(o)) return o.forEach((x) => di(x, noi)); if (Q.name(o.kind) && o.kind) CAU.push({ q: o, noi }); Object.values(o).forEach((x) => di(x, o.id || noi)); }; di(A.VSTEP_SESSIONS, 'vstep-b1'); Object.entries(A.COURSE_SESSIONS).forEach(([k, v]) => di(v, k)); di(A.PRACTICE, 'de'); di(A.MOCKS, 'thi'); }
/* Trạng thái của người làm đúng hết */
const dung = (q) => {
  const s = Q.fresh(q);
  switch (q.kind) {
    case 'mc': case 'tn': s.pick = q.a; break;
    case 'tf': s.pick = !!q.a; break;
    case 'ms': s.picks = [].concat(q.a); break;
    case 'fill': case 'dd': case 'tb': s.vals = (q.blanks || []).map((b) => b[0]); break;
    case 'open': s.text = q.a; break;
    case 'hot': s.sel = Q.tokens(q.s).map((x, i) => (x.ans ? i : -1)).filter((i) => i >= 0); break;
    case 'cat': Q.catItems(q).forEach((x, i) => { s.place[i] = x.g; }); break;
    case 'lm': s.vals = q.items.map((x) => x[1]); break;
    case 'seq': s.sel = q.items.map((x, i) => i); break;
    case 'ar': s.said = q.s || q.ref; s.score = Q.sayScore(q.s || q.ref, s.said); break;
    case 'passage': s.sub = (q.qs || []).map(dung); break;
    default: return null;
  }
  return s;
};

test('norm: hoa thường, dấu câu, dấu nháy, gạch nối, số', () => {
  assert.equal(Q.norm('  Hello,  World! '), Q.norm('hello world'));
  assert.equal(Q.norm('It’s'), Q.norm("it's"));
  assert.equal(Q.norm('well-known'), Q.norm('well known'));
  assert.equal(Q.norm('40,000'), Q.norm('40.000')); assert.equal(Q.norm('40,000'), Q.norm('40000'));
  assert.equal(Q.norm('9:30'), Q.norm('9.30')); assert.notEqual(Q.norm('9:30'), Q.norm('930')); assert.notEqual(Q.norm('2.5'), Q.norm('25'));
  assert.equal(Q.norm(null), ''); assert.equal(Q.norm(undefined), '');
});
test('okText: đáp án chính, đáp án phụ, dạng viết tắt, ô trống', () => {
  assert.ok(Q.okText('Went', 'went', [])); assert.ok(Q.okText('gone', 'went', ['gone'])); assert.ok(!Q.okText('go', 'went', ['gone']));
  assert.ok(Q.okText("don't", 'do not', [])); assert.ok(!Q.okText('', 'went', [])); assert.ok(!Q.okText('   ', 'went', [])); assert.ok(!Q.okText('x', '', []));
});
test('sayScore: tỉ lệ từ đọc đúng, theo thứ tự', () => {
  assert.equal(Q.sayScore('I like green tea', 'i like green tea'), 1); assert.equal(Q.sayScore('I like green tea', 'i like tea'), 0.75);
  assert.equal(Q.sayScore('a b c d', 'd c b a'), 0.25); assert.equal(Q.sayScore('', 'x'), 0); assert.equal(Q.sayScore('one two', ''), 0);
});
test('grade, raw: chọn nhiều, bấm hết mọi ô không có điểm', () => {
  const q = { kind: 'ms', opts: ['a', 'b', 'c', 'd'], a: [0, 1] };
  assert.equal(diem(q, lam(q, { picks: [0, 1] })), '2/2'); assert.equal(diem(q, lam(q, { picks: [0] })), '1/2'); assert.equal(diem(q, lam(q, { picks: [0, 1, 2, 3] })), '0/2');
  assert.ok(Q.grade(q, lam(q, { picks: [1, 0] })), 'thứ tự bấm không quan trọng'); assert.ok(!Q.grade(q, lam(q, { picks: [0, 1, 2] })));
});
test('grade, raw: điền từ chấm từng ô', () => {
  const q = { kind: 'fill', s: '{{1}} {{2}} {{3}}', blanks: [['a', [], []], ['b', ['bee'], []], ['c', [], []]] };
  assert.equal(diem(q, lam(q, { vals: ['a', 'bee', 'x'] })), '2/3'); assert.ok(!Q.grade(q, lam(q, { vals: ['a', 'b'] }))); assert.equal(Q.gapCount(q.s), 3);
});
test('points: tắt chấm từng phần thì cả câu một điểm', () => {
  const q = { kind: 'fill', s: '{{1}} {{2}}', blanks: [['a', [], []], ['b', [], []]] }, s = lam(q, { vals: ['a', 'x'] }), cu = A.RULES.partial;
  assert.deepEqual(thuong(Q.points(q, s)), { r: 1, n: 2 });
  A.RULES.partial = false; assert.deepEqual(thuong(Q.points(q, s)), { r: 0, n: 1 }); assert.equal(Q.partOn(), false); A.RULES.partial = cu;
});
test('open: loose nhận câu đủ ý', () => {
  const q = { kind: 'open', a: 'because the train was late', loose: true }; assert.ok(Q.grade(q, lam(q, { text: 'the train was late' }))); assert.ok(!Q.grade({ ...q, loose: false }, lam(q, { text: 'the train was late' })));
});
test('mix: đủ phần tử, cùng khóa cùng thứ tự, không giữ nguyên thứ tự gốc', () => {
  for (let n = 2; n < 12; n++) for (const k of ['a', 'câu 1', 'x' + n]) { const m = [...Q.mix(n, k)]; assert.deepEqual(m, [...Q.mix(n, k)]); assert.deepEqual([...m].sort((a, b) => a - b), [...Array(n).keys()]); assert.ok(m.some((x, i) => x !== i)); }
  assert.deepEqual([...Q.mix(1, 'a')], [0]); assert.deepEqual([...Q.mix(0, 'a')], []);
});
test('tokens: tách chữ cần chạm', () => { const T = Q.tokens('The new [[assist]] answered.'); assert.equal(T.filter((x) => x.ans).length, 1); assert.equal(T.find((x) => x.ans).t, 'assist'); });
const loi = (q) => [].concat(Q.err(q) || []).length; /* số lỗi trình soạn báo */
test('err: báo câu soạn thiếu, câu đủ thì im', () => {
  assert.ok(loi({ kind: 'mc', p: 'x', opts: ['a', 'b'], a: null })); assert.ok(loi({ kind: 'mc', p: 'x', opts: ['a'], a: 0 })); assert.ok(!loi({ kind: 'mc', p: 'x', opts: ['a', 'b'], a: 1 }));
  assert.ok(loi({ kind: 'fill', p: 'x', s: 'no gap', blanks: [] })); assert.ok(!loi({ kind: 'fill', p: 'x', s: 'a {{1}}', blanks: [['b', [], []]] }));
});
test('fromSpec, toSpec: đổi sang dạng OLMS rồi đổi lại vẫn chấm như cũ', () => {
  for (const q of [{ kind: 'mc', p: 'Hỏi', opts: ['a', 'b', 'c'], a: 2, ex: 'vì' }, { kind: 'ms', p: 'Hỏi', opts: ['a', 'b', 'c'], a: [0, 2] }, { kind: 'tf', p: 'Hỏi', a: false }, { kind: 'fill', p: 'Hỏi', s: 'x {{1}} y', blanks: [['b', ['c'], []]] }, { kind: 'open', p: 'Hỏi', a: 'yes', acc: [] }]) {
    const l = thuong(Q.fromSpec(thuong(Q.toSpec(q, 'c1')))); assert.equal(l.kind, q.kind); assert.equal(l.p, q.p); assert.ok(Q.grade(l, dung(q)), q.kind);
  }
});
test('tenGiang, haiThe, isUrl, filled, gapW', () => {
  assert.ok(Q.isUrl('https://a.vn/x.mp3')); assert.ok(!Q.isUrl('Hello there')); const q = { kind: 'fill', s: '{{1}}', blanks: [['a', [], []]] };
  assert.ok(!Q.filled(q, Q.fresh(q))); assert.ok(Q.filled(q, lam(q, { vals: ['a'] }))); assert.ok(String(Q.gapW('hello', '')).length);
});
test(`mọi câu thật (${CAU.length} câu): làm đúng thì được chấm đúng`, () => {
  assert.ok(CAU.length > 3000); const sai = [], dem = {};
  CAU.forEach(({ q, noi }) => { const s = dung(q); if (!s) return; dem[q.kind] = (dem[q.kind] || 0) + 1; if (!Q.grade(q, s)) sai.push(noi + ' ' + q.kind + ' ' + String(q.p || q.s).slice(0, 60)); });
  assert.deepEqual(sai, []); assert.ok(Object.keys(dem).length >= 12, JSON.stringify(dem));
});
test('mọi câu thật: chưa làm thì không được tính là đúng', () => {
  const sai = CAU.filter(({ q }) => dung(q) && q.kind !== 'ar' && !(q.kind === 'passage' && !(q.qs || []).length) && Q.grade(q, Q.fresh(q))).map(({ q, noi }) => noi + ' ' + q.kind + ' ' + String(q.p).slice(0, 60)); assert.deepEqual(sai, []);
});
test('mọi câu thật: làm đúng hết thì đủ điểm, điểm không vượt tổng', () => {
  const sai = []; CAU.forEach(({ q, noi }) => { const s = dung(q); if (!s) return; const r = Q.raw(q, s); if (!(r.r <= r.n && r.r >= 0) || (r.n && r.r !== r.n)) sai.push(noi + ' ' + q.kind + ' ' + JSON.stringify(r)); }); assert.deepEqual(sai, []);
});
test('mọi câu thật: dựng được giao diện, đáp án, thời gian, dạng OLMS', () => {
  const sai = [];
  CAU.forEach(({ q, noi }) => { try {
    const s = dung(q) || Q.fresh(q); const t = Q.est(q); if (!(t > 0 && t < 3600)) sai.push(noi + ' est ' + t);
    [Q.answerText(q), Q.userText(q, s), Q.exText(q)].forEach((x) => { if (/undefined|\[object|NaN/.test(String(x ?? ''))) sai.push(noi + ' ' + q.kind + ' chữ lạ: ' + String(x).slice(0, 80)); });
    if (!['speak', 'write', 'cards', 'theory', 'dialogue', 'match', 'order', 'tvideo'].includes(q.kind)) { const h = Q.body(q, s, {}); if (!h || /undefined|\[object|NaN/.test(h.replace(/<svg[\s\S]*?<\/svg>/g, ''))) sai.push(noi + ' ' + q.kind + ' giao diện'); }
    Q.toSpec(q, 'x');
  } catch (e) { sai.push(noi + ' ' + q.kind + ' ' + e.message); } });
  assert.deepEqual([...new Set(sai)].slice(0, 20), []);
});
test('mọi câu thật: đổi cấu trúc cũ sang mới (migrate) chạy lần hai không đổi gì', () => {
  const sai = []; CAU.forEach(({ q, noi }) => { const a = thuong(Q.migrate(thuong(q))), b = thuong(Q.migrate(thuong(a))); if (JSON.stringify(a) !== JSON.stringify(b)) sai.push(noi + ' ' + q.kind); }); assert.deepEqual(sai, []);
});
test('mọi câu thật: không câu nào bị trình soạn báo thiếu', () => {
  const sai = CAU.map(({ q, noi }) => [noi, q.kind, [].concat(Q.err(q) || []).join('; ')]).filter((x) => x[2]).map((x) => x.join(' · ')); assert.deepEqual(sai.slice(0, 20), []);
});

/* 01/01/2027: câu đổi dạng, thêm câu con lúc bài làm còn đang mở (khung xem trước của trình soạn, học viên làm dở rồi trung tâm xuất bản) từng làm trắng màn */
test('bài làm lệch khuôn: câu đổi sang dạng nào thì vẫn vẽ, chấm được', () => {
  const MAU = {}; CAU.forEach(({ q }) => { if (!MAU[q.kind]) MAU[q.kind] = q; }); const D = Object.values(MAU); let dem = 0; assert.ok(D.length >= 10);
  for (const cu of D) for (const q of D) for (const daLam of [0, 1]) {
    const s = (daLam && dung(cu)) || Q.fresh(cu); assert.ok(Q.khop(cu, s), cu.kind);
    if (Q.owns(q.kind) && q.kind !== 'tvideo') for (const checked of [false, true]) assert.equal(typeof Q.body(q, s, { checked, qi: '' }), 'string', cu.kind + ' sang ' + q.kind);
    Q.done(q, s); Q.grade(q, s); Q.raw(q, s); Q.filled(q, s); assert.ok(Q.khop(q, s), cu.kind + ' sang ' + q.kind); dem++;
  }
  assert.ok(dem >= 100);
});
test('bài làm lệch khuôn: nhóm đổi số câu con thì làm mới, không để đáp án dính sang câu khác', () => {
  const c = (a) => ({ kind: 'mc', p: 'x', opts: ['a', 'b'], a }), q = { kind: 'passage', qs: [c(0), c(1)] }, s = Q.fresh(q); s.sub[0].pick = 0; s.sub[1].pick = 1;
  assert.deepEqual(thuong(Q.raw(q, s)), { r: 2, n: 2 }); q.qs.unshift(c(1)); assert.ok(!Q.khop(q, s));
  assert.equal(Q.filled(q, s), 0); assert.equal(s.sub.length, 3); assert.ok(s.sub.every((x) => x.pick === null));
});
test('bài làm lưu kiểu cũ thiếu trường: chỉ bù trường thiếu, câu trả lời còn nguyên', () => {
  const q = { kind: 'mc', p: 'x', opts: ['a', 'b'], a: 1 }, s = Q.fresh(q); s.pick = 1; delete s.place; assert.ok(Q.grade(q, s)); assert.equal(s.pick, 1); assert.ok(s.place);
  const v = { kind: 'tvideo', segs: [] }, t = Q.fresh(v); t.seg = 2; delete t.order; Q.filled(v, t); assert.equal(t.seg, 2);
});
