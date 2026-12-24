/* Chia mã và nội dung app học viên thành nhiều gói để trang mở đầu nhẹ (gọi từ scripts/build.sh, đọc danh sách <script> trong dev.html).
   node scripts/chia-goi.js <thư mục ra>   → ghi các file .src.js, build.sh nén thành dist/<tên>-<V>.js:
   - hv      gói mở đầu: khung app, Trang chủ, trang khách, Khóa học, giỏ hàng; khung buổi học và khung đề (không có nội dung)
   - hoc     mã học một buổi (bài học, video tương tác)
   - sau     mã các trang mở sau (luyện tập, thi thử, Hỏi Mentor, Sổ tay, trợ lý bé...), tải ngay khi trang đầu đã hiện
   - react   React và các màn viết bằng React khách và người vừa đăng nhập gặp ngay (next/man/index.ts: màn khách, Tư vấn, Trang chủ, Khóa học, trang khóa, Lộ trình, giỏ hàng, thanh toán)
   - man     các màn viết bằng React khác (next/man/sau.ts: Module khác, Tiến độ, Sổ câu sai, Hồ sơ, Đăng ký thi, Luyện tập, Thi thử), chạy sau gói react
   - de      nội dung đề luyện, đề thi thử (câu hỏi, bài đọc, bài mẫu)
   - bai-<x> nội dung buổi học của một file data/sessions-<x>.js (mỗi khóa một gói)
   - admin   mã trang quản trị cho Cổng Mentor (gộp src/admin/*.js trong admin.html)
   Tên gói → gói nào cần cho trang nào, tải, thử lại, màn chờ: src/js/sessionsload.js. In ra: danh sách "<mã khóa>=<tên gói>" cho window.ITTS_GOI. */
const fs = require('fs'), vm = require('vm'), path = require('path');
const out = process.argv[2], W = (n, s) => fs.writeFileSync(path.join(out, n + '.src.js'), s), CB = require('./chu-bai.js') /* nội dung bài: Buổi 5 (chữ OLMS) thành Bài học 5 */, R = (f) => (CB.la(f) ? CB.doi(fs.readFileSync(f, 'utf8')) : fs.readFileSync(f, 'utf8'));
/* File mã, dữ liệu để sang gói sau. Điều kiện: không file nào ở gói mở đầu cần tới lúc khởi động hay lúc vẽ các trang không phải chờ (A.goiCan trong sessionsload.js).
   Thêm file vào đây thì chạy node scripts/goi-test.js. Dữ liệu có trong CONTENT_KEYS (content.js) phải kể thêm ở A.GOI_SAU_KEYS bên dưới */
const SAU = ['data/admin-tour', 'data/guidebook', 'data/guidebook-shots', 'data/assist', 'views/practice', 'views/mix', 'views/mock', 'views/mock-a2', 'views/mentor', 'views/afi',
  'guidebook', 'assist-core', 'assist-kb', 'assist-open', 'assist'].map((x) => `src/js/${x}.js`);
const HOC = ['views/tvideo', 'views/lesson', 'soan-noi', 'ghi-am', 'xem-video'].map((x) => `src/js/${x}.js`); /* mã học một buổi: gói riêng để mở thẳng link bài học nhanh hơn */
const REACT = ['react-nen', 'man-react'].map((x) => `src/js/${x}.js`); /* React và các màn viết bằng React (next/man): gói riêng, chỉ trang cần mới phải chờ */
const MAN = ['src/js/man-sau.js'];
const SAU_KEYS = ['ADMIN_TOUR', 'MENTOR_TOUR', 'ADMIN_GUIDES', 'GUIDEBOOK', 'GUIDEBOOK_BOOKS', 'ASSIST'];
const isDe = (f) => /\/data\/(practice[\w-]*|mock[\w-]*)\.js$/.test(f), isBai = (f) => /\/data\/sessions-[\w-]+\.js$/.test(f), EX = 'src/js/data/extra.js'; /* extra.js: vừa có đề luyện vừa có từ vựng, chạy ở cả hai gói */
const list = (html, re) => [...R(html).matchAll(re)].map((m) => m[1]);
const F = list('dev.html', /src="(src\/js\/[^"?]*)/g);
SAU.concat(HOC, REACT, MAN, EX).forEach((f) => { if (!F.includes(f)) { console.error('chia-goi.js: dev.html không có ' + f); process.exit(1); } });
const body = (fs2) => fs2.map((f) => `\n;/* ${f} */\n` + R(f)).join('\n');
const hidden = (v) => `JSON.parse(${JSON.stringify(JSON.stringify(v))})`; /* chuỗi JSON: trình duyệt đọc nhanh hơn mã */

/* ---------- Khung buổi học: tên, số buổi, phút, trọng tâm, tên phần, loại từng trang. Đủ để vẽ danh sách buổi, phần trăm, mở khóa, đếm câu sai */
const TVM = require('../src/js/views/tvideo.js').main, tvN = (g) => { const M = TVM(g); return (g.segs || []).filter((x) => x && x.ask && M.has(x.id)).length || 1; }; /* số câu trên mạch chính, như A.tvCount */
const S = {}, NAMES = {}; let main = null;
const stub = (ss, isMain) => ss.map((s, si) => {
  const o = {}; Object.keys(s).forEach((x) => { if (!['parts', 'self'].includes(x)) o[x] = s[x]; });
  o.parts = (s.parts || []).map((p) => {
    const q = {}; Object.keys(p).forEach((x) => { if (!['pages', 'tips'].includes(x)) q[x] = p[x]; });
    /* loại trang; thêm dấu ! khi trang có tiếng (tính tiến độ kỹ năng Nghe); Buổi 1 khóa chính giữ thẻ từ (câu gõ thử ở trang Trải nghiệm của khách lấy từ đây) */
    q.pages = (p.pages || []).map((g) => (isMain && !si && g.kind === 'cards' ? { kind: g.kind, items: g.items } : g.kind + (g.kind === 'passage' ? '#' + (g.qs || []).length : g.kind === 'tvideo' ? '#' + tvN(g) + (g.fast ? '~' : '') : '') + (g.audio ? '!' : ''))); /* #n: số câu con, để đếm câu đúng (A.partTally) khớp trước và sau khi tải nội dung */
    if ((p.pages || []).some((g) => g.kind === 'passage' && g.plain)) q.th = 1; /* có bài giảng: nút Sổ ngữ pháp hiện được trước khi tải nội dung */
    return q;
  });
  return o;
});
F.filter(isBai).forEach((f) => {
  const w = { App: { COURSE_SESSIONS: {} } }, n = 'bai-' + f.match(/sessions-([\w-]+)\.js/)[1];
  vm.runInNewContext(R(f), { window: w });
  if (w.App.VSTEP_SESSIONS) { main = stub(w.App.VSTEP_SESSIONS, true); NAMES.main = n; }
  Object.entries(w.App.COURSE_SESSIONS).forEach(([k, ss]) => { S[k] = stub(ss); NAMES[k] = n; });
  W(n, `(function () { const A = window.App, C = A.COURSE_SESSIONS, V = A.VSTEP_SESSIONS; let c = {}, v; A.COURSE_SESSIONS = {}; A.VSTEP_SESSIONS = undefined;
try {${body([f])}
;c = A.COURSE_SESSIONS; v = A.VSTEP_SESSIONS; } finally { A.COURSE_SESSIONS = C; A.VSTEP_SESSIONS = V; }
A.sessionsArrive(c, v); })();\n`);
});
const stubJs = `
;/* khung buổi học (scripts/chia-goi.js) */
(function (A) {
  const open = (a) => { a.forEach((s) => s.parts.forEach((p) => { p.pages = p.pages.map((k) => { if (typeof k !== 'string') return k; const m = k.match(/^(\\w+)(?:#(\\d+))?(~?)(!?)$/), o = { kind: m[1] }; if (m[2]) o.nq = +m[2]; if (m[3]) o.fast = true; if (m[4]) o.audio = 1; return o; }); })); Object.defineProperty(a, '__stub', { value: true }); return a; };
  A.COURSE_SESSIONS = A.COURSE_SESSIONS || {};
  const D = ${hidden(S)}; Object.keys(D).forEach((k) => { A.COURSE_SESSIONS[k] = open(D[k]); });
  A.VSTEP_SESSIONS = open(${hidden(main)});
})(window.App);\n`;

/* ---------- Khung đề: thông tin trên thẻ đề (tên, kỹ năng, khóa, phút, mô tả), không có câu hỏi, bài đọc */
const DE = F.filter((f) => isDe(f) || f === EX), dw = { App: {} };
DE.forEach((f) => vm.runInNewContext(R(f), { window: dw }));
const card = (t) => { const o = {}; Object.keys(t).forEach((k) => { const v = t[k]; if (k === 'prompt' || k === 'sample') return; if (k === 'blocks') o[k] = v.map((b) => ({ skill: b.skill })); else if (Array.isArray(v)) o[k] = []; else if (v === null || typeof v !== 'object') o[k] = v; }); return o; };
const deStub = `
;/* khung đề luyện, đề thi thử (scripts/chia-goi.js) */
(function (A) { const D = ${hidden({ P: dw.App.PRACTICE.map(card), M: dw.App.MOCKS.map(card) })}; A.PRACTICE = D.P; A.MOCKS = D.M; })(window.App);\n`;
W('de', `(function () { const A = window.App, B = Object.create(A); B.PRACTICE = undefined; B.MOCKS = undefined; window.App = B;
try {${body(DE)}
;} finally { window.App = A; }
A.contentLate({ PRACTICE: B.PRACTICE, MOCKS: B.MOCKS }); A.goiXong('de'); })();\n`);

/* ---------- Gói mở đầu, gói sau */
let hv = `window.App = window.App || {}; window.App.GOI_SAU_KEYS = ${JSON.stringify(SAU_KEYS)};\n`, seenB = false;
const lastDe = DE.filter((f) => f !== EX).pop();
F.forEach((f) => {
  if (SAU.includes(f) || HOC.includes(f) || REACT.includes(f) || MAN.includes(f)) return;
  if (isBai(f)) { if (!seenB) hv += stubJs; seenB = true; return; }
  if (isDe(f)) { if (f === lastDe) hv += deStub; return; }
  if (f === EX) hv += '\n;window.App.PRACTICE = [];';
  hv += body([f]);
});
W('hv', hv);
const inBase = SAU.filter((f) => F.includes(f)).sort((a, b) => F.indexOf(a) - F.indexOf(b)), dat = inBase.filter((f) => f.includes('/data/')), ma = inBase.filter((f) => !f.includes('/data/'));
W('sau', `${body(dat)}\n;(function (A) { const D = {}; A.GOI_SAU_KEYS.forEach((k) => { if (A[k] !== undefined) D[k] = A[k]; }); A.contentLate(D); })(window.App);\n${body(ma)}\n;window.App.goiXong('sau');\n`);
W('hoc', `${body(F.filter((f) => HOC.includes(f)))}\n;window.App.goiXong('hoc');\n`);
W('react', `${body(REACT)}\n;window.App.goiXong('react');\n`);
W('man', `window.App.goiKhi('react', function () {${body(MAN)}\n;window.App.goiXong('man'); });\n`); /* gói react tới sau thì chờ */
W('admin', body(list('admin.html', /src="(src\/admin\/[^"?]*)/g).filter((f) => !/\/(flag|guard)\.js$/.test(f))));
console.log(Object.entries(NAMES).map((x) => x.join('=')).join(' '));
