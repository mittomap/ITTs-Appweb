/* Unit test: Trợ lý bé, đường dẫn, xuống dòng, bài đọc, mã QR, chữ và số (assist-core, routes, ngat-dong, rl, qr, util) */
const { test } = require('node:test'), assert = require('node:assert/strict'), { napApp, thuong } = require('../nap.cjs');
const w = napApp(), A = w.App, C = A.assistCore, I = C.index(A.assistKB());

test('assistCore.plain, toks: bỏ dấu, chữ hoa', () => { assert.equal(C.plain('Học Phí'), C.plain('học phí')); assert.equal(C.plain('Đường'), 'duong'); assert.ok(C.toks('học phí vstep là bao nhiêu').length >= 2); assert.equal(C.toks('').length, 0); });
test('trợ lý: có dấu, không dấu, gõ sai một chữ vẫn ra cùng câu trả lời', () => {
  const ra = (q) => C.search(I, q, 1)[0]?.e.id; const goc = ra('Học phí VSTEP bao nhiêu?'); assert.ok(goc);
  for (const q of ['hoc phi vstep bao nhieu', 'HỌC PHÍ VSTEP', 'cho mình hỏi học phí vstep bao nhiêu vậy ạ']) assert.equal(ra(q), goc, q);
});
test('trợ lý: mọi câu hỏi trong thư viện tự tìm ra chính nó', () => { const sai = A.assistKB().filter((e) => { const r = C.search(I, e.t, 3); return !r.some((x) => x.e.id === e.id || x.e.t === e.t); }).map((e) => e.t); assert.deepEqual(thuong(sai), []); });
test('trợ lý: điểm nằm trong 0 đến 1, sắp giảm dần; câu vô nghĩa thì không trả lời bừa', () => { const L = C.search(I, 'thi vstep ở đâu', 5); L.forEach((x, i) => { assert.ok(x.s > 0 && x.s <= 1); assert.ok(!i || L[i - 1].s >= x.s); }); assert.notEqual(C.decide(I, 'asdkjh qwelkj zxcmn').do, 'tl'); });
test('mask: che số điện thoại, email trước khi gửi', () => { const s = C.mask('gọi mình 0912 345 678 hoặc an@gmail.com'); assert.ok(!/345|gmail/.test(s), s); const t = A.thi.mask('0912345678 an@gmail.com'); assert.ok(!/345678|gmail/.test(t)); });
test('đường dẫn cũ đổi sang mới, đường dẫn mới giữ nguyên', () => { assert.equal(A.legacyHash('#/plan'), '#/lo-trinh'); assert.equal(A.legacyHash('#/courses'), '#/khoa-hoc'); assert.equal(A.legacyHash('#/khoa-hoc'), null); assert.equal(A.legacyHash('#/profile/'), '#/ho-so'); });
test('url và routeIds đi hai chiều cho mọi đề luyện, mọi đề thi', () => {
  A.PRACTICE.forEach((T) => { const m = A.url.exam(T.id).match(/^#\/luyen-tap\/([^/]+)\/([^/]+)$/); assert.ok(m, T.id + ' ' + A.url.exam(T.id)); assert.equal(A.routeIds.exam(m[1], m[2]), T.id); });
  A.MOCKS.forEach((T) => { const m = A.url.mock(T.id).match(/^#\/thi-thu\/([^/]+)$/); assert.ok(m, T.id); assert.equal(A.routeIds.mock(m[1]), T.id); });
  A.VSTEP_SESSIONS.forEach((s) => { const m = A.url.lesson(s.id, 0).match(/^#\/khoa-hoc\/([\w-]+)\/buoi-(\d+)\/phan-1$/); assert.ok(m); assert.equal(A.routeIds.session(m[2], m[1]), s.id); });
});
test('routeArea: khu vực của link', () => { for (const [h, k] of [['#/', 'home'], ['#/khoa-hoc/vstep-b1ft/buoi-2/phan-1', 'lesson'], ['#/thi-thu/de-1', 'mockTest'], ['#/hoi-mentor', 'mentor'], ['#/la-lung', null]]) assert.equal(A.routeArea(h), k, h); });
test('sessionsload.goiCan: mỗi trang cần đúng gói', () => { assert.ok([...A.goiCan('#/luyen-tap')].includes('de')); assert.ok([...A.goiCan('#/khoa-hoc/vstep-b1ft/buoi-1')].includes('hoc')); assert.ok(![...A.goiCan('#/ho-so')].includes('de')); });
test('ngắt dòng: dính số với đơn vị, không đổi chữ', () => { const s = 'Học 30 phút mỗi ngày để đạt B1 sau 3 tháng', t = A.ngat.doi(s); assert.equal(A.ngat.bo(t), s); assert.ok(t.includes('30\u00a0phút')); assert.ok(t.includes('3\u00a0tháng')); assert.equal(A.ngat.doi('chào'), 'chào'); });
test('bài đọc: đoán đoạn chứa đáp án', () => {
  const P = ['First, Tom left home early.', 'The train was late because of heavy snow.', 'He arrived at noon.']; assert.deepEqual(thuong(A.rl.guess(P, 'According to paragraph 2, why was it late?', '', '')), [1]); assert.deepEqual(thuong(A.rl.guess(P, 'What is said in the last paragraph?', '', '')), [2]);
  assert.deepEqual(thuong(A.rl.guess(P, 'Why was he late?', 'Trong bài có "heavy snow".', '')), [1]); assert.equal(A.rl.guess(P, 'Who is Tom?', '', ''), null); assert.equal(A.rl.guess([], 'x', '', ''), null);
});
test('esc: chặn chèn mã', () => { const s = A.esc('<img src=x onerror="a">&\''); assert.ok(!/[<>"]/.test(s)); });
test('num1, fmt, words, lowF, decURI', () => { assert.equal(A.num1(7.25), '7,3'); assert.equal(A.num1(8), '8'); assert.equal(A.fmt(65), '1:05'); assert.equal(A.fmt(0), '0:00'); assert.equal(A.words("It's a well-known fact."), 4); assert.equal(A.words(''), 0); assert.equal(A.lowF('Học thử'), 'học thử'); assert.equal(A.lowF('VSTEP'), 'VSTEP'); assert.equal(A.decURI('%E0%A4%A'), '%E0%A4%A'); assert.equal(A.decURI('a%20b'), 'a b'); });
test('latin: tên không dấu cho hồ sơ thi', () => { assert.equal(A.thi.latin('  Nguyễn Đức  Ánh '), 'NGUYEN DUC ANH'); });
test('video: nhận link YouTube, link file', () => { for (const u of ['https://youtu.be/dQw4w9WgXcQ', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=3', 'dQw4w9WgXcQ']) assert.equal(A.tv.ytId(u), 'dQw4w9WgXcQ', u); assert.equal(A.tv.ytId('https://a.vn/'), ''); assert.ok(A.tv.isFile('assets/toeic/a.mp4')); assert.ok(!A.tv.isFile('assets/a.png')); assert.equal(A.tv.mmss(75), '1:15'); });
test('hw.safe: chỉ nhận link an toàn', () => { assert.equal(A.hw.safe('javascript:alert(1)'), ''); assert.equal(A.hw.safe('https://a.vn/b.pdf'), 'https://a.vn/b.pdf'); assert.equal(A.hw.safe('https://a.vn/"onclick='), ''); });
test('Hỏi Mentor: giờ còn lại, câu hỏi trống, chọn phòng', () => { assert.equal(A.mq.turnLeft(null), 0); assert.equal(A.mq.turnLeft({}), A.mq.turnMs()); assert.ok(A.mq.noQ('')); assert.ok(!A.mq.noQ('Vì sao chọn B?')); assert.ok(A.mq.fits({ want: '' }, { id: 'p1' })); assert.ok(A.mq.fits({ want: 'p1' }, { id: 'p1' })); });
test('icon: mọi hình vẽ là SVG hợp lệ', () => { Object.keys(A.icon).filter((k) => typeof A.icon[k] === 'function').forEach((k) => { const s = A.icon[k](); assert.match(s, /^<svg[\s\S]*<\/svg>$/, k); assert.ok(!/undefined|NaN/.test(s), k); }); });
test('tranh minh họa: mọi hình vẽ được', () => { Object.keys(A.art).filter((k) => typeof A.art[k] === 'function').forEach((k) => assert.ok(!/undefined|NaN/.test(String(A.art[k]())), k)); });

/* Đọc ngược mã QR: gỡ mặt nạ, nhặt bit theo đường zíc zắc, tách khối, kiểm mã sửa lỗi bằng cách tính lại số dư Reed–Solomon */
const docQR = (q) => {
  const n = q.n, v = (n - 21) / 4, M = (r, c) => (q.on(r, c) ? 1 : 0), TOT = [26, 44, 70, 100, 134, 172, 196, 242, 292, 346], ECC = [10, 16, 26, 18, 24, 16, 18, 22, 22, 26], BLK = [1, 1, 1, 2, 2, 4, 4, 4, 5, 5], POS = [[], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50]][v];
  const dinh = (r, c) => (r < 9 && c < 9) || (r < 9 && c >= n - 8) || (r >= n - 8 && c < 9) || r === 6 || c === 6 || (v >= 6 && ((r < 6 && c >= n - 11) || (c < 6 && r >= n - 11))) || POS.some((a, i) => POS.some((b, j) => !((i === 0 && j === 0) || (i === 0 && j === POS.length - 1) || (i === POS.length - 1 && j === 0)) && Math.abs(r - a) <= 2 && Math.abs(c - b) <= 2));
  let f = 0; for (let i = 0; i <= 5; i++) f |= M(i, 8) << i; f |= M(7, 8) << 6 | M(8, 8) << 7 | M(8, 7) << 8; for (let i = 9; i < 15; i++) f |= M(8, 14 - i) << i; f ^= 0x5412; const m = f >> 10; assert.equal(m >> 3, 0, 'mức sửa lỗi M');
  const MASK = [(r, c) => (r + c) % 2, (r) => r % 2, (r, c) => c % 3, (r, c) => (r + c) % 3, (r, c) => ((c / 3 | 0) + (r / 2 | 0)) % 2, (r, c) => r * c % 2 + r * c % 3, (r, c) => (r * c % 2 + r * c % 3) % 2, (r, c) => ((r + c) % 2 + r * c % 3) % 2][m & 7], B = [];
  for (let p = n - 1; p >= 1; p -= 2) { if (p === 6) p = 5; for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) { const c = p - j, r = (p + 1) & 2 ? i : n - 1 - i; if (!dinh(r, c)) B.push(M(r, c) ^ (MASK(r, c) === 0 ? 1 : 0)); } }
  const by = []; for (let i = 0; i + 8 <= B.length && by.length < TOT[v]; i += 8) by.push(parseInt(B.slice(i, i + 8).join(''), 2));
  const nb = BLK[v], ngan = nb - TOT[v] % nb, len = Math.floor(TOT[v] / nb) - ECC[v], K = Array.from({ length: nb }, () => []); let k = 0; for (let i = 0; i <= len; i++) for (let b = 0; b < nb; b++) if (i < len || b >= ngan) K[b].push(by[k++]); const E = K.map(() => []); for (let i = 0; i < ECC[v]; i++) for (let b = 0; b < nb; b++) E[b].push(by[k++]);
  const mu = (x, y) => { let z = 0; for (let i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11D); z ^= ((y >>> i) & 1) * x; } return z & 255; }; K.forEach((d, i) => { let a = 1; for (let s = 0; s < ECC[v]; s++) { let t = 0; d.concat(E[i]).forEach((x) => { t = mu(t, a) ^ x; }); assert.equal(t, 0, 'mã sửa lỗi khối ' + i); a = mu(a, 2); } });
  const bit = K.flat().map((x) => x.toString(2).padStart(8, '0')).join(''), L = v < 9 ? 8 : 16, so = parseInt(bit.slice(4, 4 + L), 2), ra = []; for (let i = 0; i < so; i++) ra.push(parseInt(bit.slice(4 + L + i * 8, 12 + L + i * 8), 2)); return new TextDecoder().decode(Uint8Array.from(ra));
};
test('mã QR: đọc ngược lại đúng chữ, đủ mọi cỡ, có tiếng Việt', () => { for (const s of ['A', 'https://thetutors.edu.vn', 'Chuyển khoản học phí ' + 'x'.repeat(40), 'k'.repeat(120), 'đ'.repeat(100), 'z'.repeat(213)]) assert.equal(docQR(A.qr(s)), s); assert.throws(() => A.qr('z'.repeat(214))); });
