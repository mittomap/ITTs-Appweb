/* Kiểm máy chủ mới trả lời giống máy chủ cũ: cùng một chuỗi yêu cầu gửi cho mã .gs thật (scripts/may-chu-gia.js) và cho máy chủ Postgres, so từng câu trả lời.
   Giờ và mã ngẫu nhiên được thay bằng ký hiệu trước khi so. Cần một database thử riêng, script XÓA SẠCH dữ liệu mọi bảng trong đó:
   TEST_DATABASE_URL=postgres://.../itts_test npm run kiem        (tên database phải kết thúc bằng _test) */
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'esbuild';
import pg from 'pg';
import { GOC, sslDb } from './env.mjs';
import { moTs } from './goi-ts.mjs';

const U = process.env.TEST_DATABASE_URL || ''; if (!/\/\w+_test(\?|$)/.test(U)) { console.error('Cần TEST_DATABASE_URL trỏ tới database thử có tên kết thúc bằng _test'); process.exit(1); }
const KEY = 'test-key-123';
Object.assign(process.env, { URL_DATABASE: U, MENTOR_KEY: KEY, DATA_KEY: '01'.repeat(32), ZOOM_SDK_KEY: 'gia', ZOOM_SDK_SECRET: 'gia', ZOOM_API_ACCOUNT: '', ZOOM_API_ID: '', ZOOM_API_SECRET: '', AFI_WEB_K: '' });
if (spawnSync(process.execPath, [path.join(GOC, 'scripts/tao-bang.mjs')], { stdio: 'inherit', env: process.env }).status) process.exit(1);
const cu = createRequire(import.meta.url)('../../scripts/may-chu-gia.js')();
const ra = path.join(GOC, '.goi/may-chu-kiem.mjs');
await build({ entryPoints: [path.join(GOC, 'lib/may-chu/index.ts')], bundle: true, platform: 'node', format: 'esm', outfile: ra, external: ['pg'], logLevel: 'error' });
const { xuLy } = await import(pathToFileURL(ra).href), hoc = await moTs("export { docHoc } from './may-chu/hoc';", 'kiem-api-hoc');
const c = new pg.Client({ connectionString: U, ssl: sslDb(U) }); await c.connect();
const q = async (s, v) => (await c.query(s, v)).rows;
const bang = (await q("select tablename t from pg_tables where schemaname = 'public'")).map((x) => x.t);
await c.query('truncate ' + bang.join(', ') + ' cascade');
await c.query("insert into mentor_rooms (code, zoom_meeting_number, zoom_passcode) values ('p1', '81234567890', 'pw1'), ('p2', '81234567891', 'pw2')");
await c.query("insert into mentor_rooms (code, schedule) values ('*', $1)", [cu.props?.MENTOR_CFG || JSON.stringify({ slots: [{ from: '00:00', to: '23:59' }], days: [0, 1, 2, 3, 4, 5, 6] })]);

const moi = async (o) => { const p = {}; for (const k in o) p[k] = typeof o[k] === 'object' ? JSON.stringify(o[k]) : String(o[k]); return JSON.parse(JSON.stringify(await xuLy(p))); };
/* Thay giờ và mã ngẫu nhiên bằng ký hiệu; vé Zoom (JWT có giờ ký) chỉ so phần cố định */
const gon = (v, M) => {
  if (Array.isArray(v)) return v.map((x) => gon(x, M));
  if (v && typeof v === 'object') return Object.fromEntries(Object.keys(v).sort().map((k) => [k, k === 'signature' ? '<vé>' : k === 'code' || k === 'zc' ? '<số>' : k === 'tam' && v[k] > 1 ? '<mật khẩu tạm>' : k === 'used' && v[k] > 0 && v[k] < 60000 ? '<ms>' : gon(v[k], M)]));
  if (typeof v === 'number' && v > 1.6e12) return '<giờ>';
  if (typeof v === 'string' && /^(h?[a-z][0-9a-f]{12}|i[a-z0-9]{8})$/.test(v)) { if (!M.has(v)) M.set(v, v[0] + '#' + (M.size + 1)); return M.get(v); }
  return v;
};
const A = { ten: 'cũ', goi: async (o) => cu.post(o), nho: {}, M: new Map() }, B = { ten: 'mới', goi: moi, nho: {}, M: new Map() };
let dung = 0; const sai = [];
/* buoc(tên, o hoặc hàm(nho) → o, giữ lại gì từ câu trả lời) */
async function buoc(ten, o, giu) {
  const R = [];
  for (const m of [A, B]) { const r = await m.goi(typeof o === 'function' ? o(m.nho) : o); if (giu) giu(m.nho, r); R.push(JSON.stringify(gon(r, m.M))); }
  if (R[0] === R[1]) { dung++; if (process.env.XEM) console.log('✓', ten, R[1].slice(0, 160)); }
  else { let i = 0; while (R[0][i] === R[1][i]) i++; sai.push(ten); console.log(`✗ ${ten}\n   cũ : …${R[0].slice(Math.max(0, i - 80), i + 160)}\n   mới: …${R[1].slice(Math.max(0, i - 80), i + 160)}`); }
}
const dungLa = (ten, ok, them = '') => { if (ok) dung++; else { sai.push(ten); console.log('✗', ten, them); } };
const U1 = 'hocvien-thu-so-mot-0001', U2 = 'hocvien-thu-so-hai-0002', pk = (n) => String(n).repeat(64).slice(0, 64);

/* ---------- Tài khoản ---------- */
const tk = (a, o) => ({ action: 'mentor_tk_' + a, phone: '0900000001', pk: pk('a'), dev: 'mayso1aaaa', ...o });
await buoc('tk ping', { action: 'mentor_tk_ping' });
await buoc('tk chưa có', tk('get', { rev: 0 }));
await buoc('tk số sai', tk('get', { phone: '123' }));
await buoc('tk tạo', tk('up', { rev: 0, data: '{"a":1}', name: 'Nguyễn <b>Thử', what: 'VSTEP' }));
await buoc('tk dữ liệu hỏng', tk('up', { rev: 1, data: '{a' }));
await buoc('tk lưu', tk('up', { rev: 1, data: '{"a":2,"chu":"Tiếng Việt"}', name: 'Nguyễn Thử', what: 'VSTEP' }));
await buoc('tk lưu rev cũ', tk('up', { rev: 1, data: '{"a":3}', name: 'Nguyễn Thử' }));
await buoc('tk đọc', tk('get', { rev: 0 }));
await buoc('tk đọc bản đang có', tk('get', { rev: 2 }));
await buoc('tk máy lạ sai mật khẩu', tk('get', { pk: pk('b'), dev: 'maylabbbb' }));
await buoc('tk đổi mật khẩu', tk('pass', { nk: pk('c') }));
await buoc('tk mật khẩu cũ', tk('get', {}));
await buoc('tk mật khẩu mới', tk('get', { pk: pk('c') }));
await buoc('tk cấp sai khóa', tk('cap', { key: 'sai', xem: '1' }));
await buoc('tk cấp khóa', tk('cap', { key: KEY, id: 'capthu001', kt: 'VSTEP', thang: 3, ngay: 7, ly: 'Thử', by: 'QT' }));
await buoc('tk cấp lại cùng mã', tk('cap', { key: KEY, id: 'capthu001', kt: 'VSTEP', thang: 3, ngay: 7 }));
await buoc('tk cấp số sai', tk('cap', { key: KEY, id: 'capthu002', kt: 'VSTEP', thang: 99 }));
await buoc('tk xem các lần cấp', tk('cap', { key: KEY, xem: '1' }));
await buoc('tk nhận khóa', tk('up', { pk: pk('c'), rev: 2, data: '{"a":4}', name: 'Nguyễn Thử', nhan: 'capthu001' }));
await buoc('tk thu lại lần đã nhận', tk('cap', { key: KEY, huy: 'capthu001' }));
await buoc('tk cấp cho số chưa có tài khoản', tk('cap', { phone: '0900000009', key: KEY, id: 'capthu003', kt: 'APTIS', thang: 1 }));
await buoc('tk thu lại', tk('cap', { phone: '0900000009', key: KEY, huy: 'capthu003' }));
await buoc('tk mật khẩu tạm', tk('reset', { key: KEY }), (n, r) => { n.tam = r.tam; });
await buoc('tk mật khẩu tạm, số chưa có', tk('reset', { key: KEY, phone: '0900000008' }));
/* ---------- Trang Học viên ở admin: danh sách, xem, thu hồi, tạm khóa ---------- */
{ const S1 = '0900000071', S2 = '0900000072', g = (a, o) => ({ action: 'mentor_tk_' + a, key: KEY, by: 'QT', ...o }), hv = (a, o) => ({ action: 'mentor_tk_' + a, phone: S1, pk: pk('7'), dev: 'mayhocvien1', ...o });
  const hoc = JSON.stringify({ v: 1, k: { 'itts-app-v1': JSON.stringify({ account: { v2: 1, items: [{ cid: 'vstep-b1', at: 1, months: 6 }] }, mentor: { buys: [], used: 0 }, afi: { ABCD2345: { months: 6 } }, orders: [{ id: 'X1' }], lessons: { a: { done: 1, writing: { 1: 'bài viết' }, parts: { 0: { res: { 0: true } } } }, b: { part: 2 } }, profile: { fullName: 'X', examDate: '2027-03-01', goals: { VSTEP: { v: 'B2', by: 'self' } } }, plan: { mins: 60, wd: [1, 2], day: 'x' }, tests: [{ id: 't1', title: 'Đề 1', skill: 'mock', score10: 6, date: '2026-12-01', flags: 1 }], pace: { s: [{ k: 'l:a:0:0', d: 5, at: 1, e: 3 }, { k: 'p:x', d: 1, at: 2 }] }, activity: { '2026-12-01': 5, '2026-12-03': 2, '2026-12-05': 0 } }), 'itts-goal': JSON.stringify({ exam: 'VSTEP', hpd: 1, tk: { hpd: 1 }, date: '2027-01-01' }) } });
  await buoc('hv tạo', hv('up', { rev: 0, name: 'Đặng Thị Học', what: 'Gói VSTEP và APTIS đến 30/06/2099; Mentor 3 ngày', data: hoc })); await buoc('hv tạo người hết hạn', hv('up', { phone: S2, rev: 0, name: 'Trần Hết Hạn', what: 'Gói VSTEP và APTIS đến 01/02/2026', data: '{"i":1}' }));
  await buoc('ds sai mật khẩu', { action: 'mentor_tk_ds', key: 'sai' }); await buoc('xem sai mật khẩu', { action: 'mentor_tk_xem', key: 'sai', phone: S1 }); await buoc('khóa sai mật khẩu', { action: 'mentor_tk_khoa', key: 'sai', phone: S1, ly: 'x' });
  for (const o of [{}, { loc: 'co' }, { loc: 'het' }, { loc: 'chua' }, { loc: 'cu' }, { loc: 'khoa' }, { loc: 'constructor' }, { q: 'dang thi' }, { q: 'ĐẶNG' }, { q: '090000 0071' }, { q: '+84 900000071' }, { q: 'không có ai' }, { tu: 50 }, { q: '%' }]) await buoc('ds ' + JSON.stringify(o), g('ds', o));
  await buoc('xem', g('xem', { phone: S1 })); await buoc('xem số chưa có tài khoản', g('xem', { phone: '0900000073' })); await buoc('xem số sai', g('xem', { phone: '12' }));
  await buoc('cấp trước khi thu', g('cap', { phone: S1, id: 'thucap001', kt: 'VSTEP', thang: 2, ngay: 2 }));
  await buoc('thu hồi thiếu lý do', g('cap', { phone: S1, id: 'thucap002', thu: 'app', kt: 'VSTEP' })); await buoc('thu hồi thiếu kỳ thi', g('cap', { phone: S1, id: 'thucap002', thu: 'app', ly: 'x' })); await buoc('thu hồi kèm số tháng', g('cap', { phone: S1, id: 'thucap002', thu: 'app', kt: 'VSTEP', thang: 1, ly: 'x' })); await buoc('thu hồi số chưa có tài khoản', g('cap', { phone: '0900000073', id: 'thucap002', thu: 'mentor', ly: 'x' }));
  await buoc('thu hồi gói app', g('cap', { phone: S1, id: 'thucap002', thu: 'app', kt: 'VSTEP', ly: 'Cấp nhầm' })); await buoc('bấm lại không thành hai lệnh', g('cap', { phone: S1, id: 'thucap002', thu: 'app', kt: 'VSTEP', ly: 'Cấp nhầm' })); await buoc('thu hồi Mentor', g('cap', { phone: S1, id: 'thucap003', thu: 'mentor', ly: 'Đã hoàn tiền' }));
  await buoc('app thấy lệnh', hv('get', { rev: 0 })); await buoc('app báo đã nhận một lệnh', hv('up', { rev: 1, data: hoc, name: 'Đặng Thị Học', nhan: 'thucap001,thucap002' })); await buoc('đã nhận thì không rút được', g('cap', { phone: S1, huy: 'thucap002' })); await buoc('chưa nhận thì rút được', g('cap', { phone: S1, huy: 'thucap003' })); await buoc('xem sau khi thu', g('xem', { phone: S1 })); await buoc('ds đếm lệnh chờ', g('ds', {}));
  await buoc('khóa thiếu lý do', g('khoa', { phone: S1 })); await buoc('khóa số chưa có tài khoản', g('khoa', { phone: '0900000073', ly: 'x' })); await buoc('khóa', g('khoa', { phone: S1, ly: 'Nhiều người dùng chung' })); await buoc('bị khóa: đọc', hv('get', { rev: 0 })); await buoc('bị khóa: lưu', hv('up', { rev: 2, data: '{"x":1}' })); await buoc('bị khóa: đổi mật khẩu', hv('pass', { nk: pk('6') })); await buoc('bị khóa, sai mật khẩu: không nói là bị khóa', hv('get', { pk: pk('5') }));
  await buoc('ds người bị khóa', g('ds', { loc: 'khoa' })); await buoc('xem người bị khóa', g('xem', { phone: S1 })); await buoc('mở khóa', g('khoa', { phone: S1, mo: '1' })); await buoc('mở khóa rồi: đọc lại đủ dữ liệu', hv('get', { rev: 0 }));
  dungLa('đơn thu hồi không lẫn vào danh sách đơn', !(await moi({ action: 'mentor_ord_list', key: KEY })).list.some((x) => /^thucap/.test(x.id)));
  for (let i = 0; i < 63; i++) for (const m of [A, B]) await m.goi(g('cap', { phone: S2, id: 'nhieu' + String(100 + i), kt: 'VSTEP', thang: 1 }));
  { const L = async (m) => (await m.goi(g('cap', { phone: S2, xem: 1 }))).cap.map((x) => x.id).join(); dungLa('63 lần cấp chưa nhận: không rơi lần nào', (await L(A)) === (await L(B)) && (await L(B)).split(',').length === 63); } }
const { sha } = { sha: (s) => createRequire(import.meta.url)('node:crypto').createHash('sha256').update(s).digest('hex') };
const tam = (n) => sha('itts-tk|0900000001|' + n.tam);
await buoc('tk vào bằng mật khẩu tạm', (n) => tk('get', { pk: tam(n), rev: 0 }));
await buoc('tk đổi sau mật khẩu tạm', (n) => tk('pass', { pk: tam(n), nk: pk('d') }));
/* Phần giới hạn đăng nhập của tk.gs không so ở đây */
for (let i = 0; i < 3; i++) await buoc('tk dò lần ' + (i + 1), tk('get', { pk: pk('e'), dev: 'maydoxxxxx' }));
await buoc('tk máy quen vẫn vào', tk('get', { pk: pk('d'), rev: 3 }));

/* ---------- Đơn chuyển khoản ---------- */
const T1 = 'tok' + 'x'.repeat(30), od = (a, o) => ({ action: 'mentor_ord_' + a, id: 'DON001', tok: T1, ...o }), oq = (a, o) => ({ action: 'mentor_ord_' + a, id: 'DON001', key: KEY, by: 'QT', ...o });
await buoc('đơn tạo', od('new', { phone: '0900000001', total: 398000, ref: 'ITTS1', name: 'Thử', email: 'a@b.co', what: 'VSTEP 2 tháng' }));
await buoc('đơn gửi lại', od('new', { phone: '0900000001', total: 398000 }));
await buoc('đơn trùng mã, khác người', od('new', { tok: 'y'.repeat(30), phone: '0900000002', total: 1 }));
await buoc('đơn số tiền sai', od('new', { id: 'DON002', phone: '0900000001', total: 0 }));
await buoc('đơn đọc sai mã', od('get', { tok: 'z'.repeat(30) }));
await buoc('đơn đã chuyển', od('said'));
await buoc('đơn báo thiếu', oq('lack', { got: 200000 }));
await buoc('đơn học viên thấy thiếu', od('get'));
await buoc('đơn chuyển nốt', od('said'));
await buoc('đơn danh sách', oq('list'));
await buoc('đơn danh sách sai khóa', oq('list', { key: 'x' }));
await buoc('đơn nhận tiền', oq('paid'));
await buoc('đơn nhận tiền lần hai', oq('paid'));
await buoc('đơn hủy khi đã nhận', oq('off', { why: 'x' }));
await buoc('đơn mở lại', oq('back'));
await buoc('đơn hủy, đã chuyển một phần', oq('off', { why: 'Khách đổi ý', got: 200000 }));
await buoc('đơn hoàn tiền', oq('refund'));
await buoc('đơn hoàn tiền lần hai', oq('refund'));
await buoc('đơn học viên xem đơn hủy', od('get'));
await buoc('đơn thứ hai', od('new', { id: 'DON003', phone: '0900000001', total: 199000 }));
await buoc('đơn học viên bỏ', od('drop', { id: 'DON003' }));

/* ---------- Trợ lý bé, phản ánh ---------- */
const h = (a, o) => ({ action: 'mentor_hoi_' + a, ...o });
await buoc('trợ lý ghi', h('add', { o: { id: 'h1', q: 'Học phí bao nhiêu?', why: 'khong', who: 'Khách', page: '#/' } }));
await buoc('trợ lý ghi trùng câu', h('add', { o: { id: 'h2', q: 'học phí BAO NHIÊU?', why: 'khong' } }));
await buoc('trợ lý thiếu câu', h('add', { o: { id: 'h3' } }));
await buoc('trợ lý danh sách', h('list', { key: KEY }));
await buoc('trợ lý danh sách sai khóa', h('list', {}));
await buoc('trợ lý xóa', h('del', { key: KEY, id: 'h1' }));
await buoc('phản ánh gửi', h('rpadd', { o: { id: 'r1', where: 'Buổi 1', key: 'MOCKS', path: [0, 'title'], link: '#/hoc/1', reason: 'Sai chính tả', text: 'abc', name: 'Thử', phone: '0900000001' } }));
await buoc('phản ánh gửi lại', h('rpadd', { o: { id: 'r1', where: 'Buổi 1' } }));
await buoc('phản ánh danh sách', h('rplist', { key: KEY }));
await buoc('phản ánh xử lý', h('rpset', { key: KEY, id: 'r1', st: 'fixed', by: 'QT' }));
await buoc('phản ánh trạng thái lạ', h('rpset', { key: KEY, id: 'r1', st: 'abc' }));
await buoc('phản ánh xóa', h('rpdel', { key: KEY, id: 'r1' }));
await buoc('phản ánh xóa lần hai', h('rpdel', { key: KEY, id: 'r1' }));

/* ---------- Đăng ký thi ---------- */
const th = (a, o) => ({ action: 'mentor_thi_' + a, uid: U1, id: 'thi1', ...o }), tq = (a, o) => ({ action: 'mentor_thi_' + a, id: 'thi1', key: KEY, by: 'QT', ...o });
const hs = { exam: 'VSTEP', month: '2027-02', weeks: [1, 3], city: 'TP.HCM', info: { fullName: 'Nguyễn Văn Thử', dob: '2000-01-02', idType: 'CCCD', idNo: '001200000001', phone: '0900 000 001', email: 'a@b.co' } }, giuU = (n, r) => { const o = r.o || (r.list || [])[0]; if (o) n.upd = o.upd; };
await buoc('thi thiếu thông tin', th('send', { o: { ...hs, info: { ...hs.info, idNo: '12' } } }));
await buoc('thi gửi', th('send', { o: hs }), giuU);
await buoc('thi gửi lại y hệt', th('send', { o: hs }));
await buoc('thi hồ sơ thứ hai', th('send', { id: 'thi2', o: hs }));
await buoc('thi của tôi', th('my'));
await buoc('thi người khác xem', th('my', { uid: U2 }));
await buoc('thi người khác hủy', th('cancel', { uid: U2 }));
await buoc('thi sửa, giữ số giấy tờ', th('send', { edit: '1', o: { ...hs, city: 'Hà Nội', info: { ...hs.info, idNo: '••••0001' } } }), giuU);
await buoc('thi quản trị danh sách', tq('list'), giuU);
await buoc('thi xem số giấy tờ', tq('idno'));
await buoc('thi lưu bản cũ', tq('set', { upd: 1, o: { status: 'finding' } }));
await buoc('thi chờ chốt lịch', (n) => tq('set', { upd: n.upd, o: { status: 'agree', place: 'ĐH Thử', date: '2027-02-06', time: '7:30', fee: '1.500.000đ', msg: 'Lịch này được không?' } }), giuU);
await buoc('thi học viên đồng ý', (n) => th('ok', { upd: n.upd }), giuU);
await buoc('thi đã đăng ký thiếu ngày', (n) => tq('set', { upd: n.upd, o: { status: 'registered' } }));
await buoc('thi đã đăng ký', (n) => tq('set', { upd: n.upd, o: { status: 'registered', place: 'ĐH Thử', date: '2027-02-06', sbd: '12' } }), giuU);
await buoc('thi hủy khi đã đăng ký', th('cancel'));
await buoc('thi có điểm', (n) => tq('set', { upd: n.upd, o: { status: 'scored', score: 'B2' } }));
await buoc('thi học viên xóa', th('del'));
await buoc('thi quản trị xóa', tq('rm'));

/* ---------- Tài liệu, bài nộp ---------- */
const MT = { key: 'MT-THU-TEST-0001' }, b = (a, o) => ({ action: 'mentor_bai_' + a, uid: U1, bsid: 'buoi1', tid: 'bai1', name: 'Thử', cid: 'main', bt: 'Buổi 1', tt: 'Viết thư', ...o }), giuX = (n, r) => { if (r.x) { n.at = r.x.at; n.gat = r.x.gat || 0; n.id = r.x.id; } };
await buoc('mentor tạo tài khoản', { action: 'mentor_teamset', key: KEY, team: [{ id: 'm1', name: 'Mentor Thử', on: true, rooms: [], shifts: [] }], codes: { m1: 'MT-THU-TEST-0001' } });
await buoc('bài nhận tài liệu', b('recv', { tid: 'tl1' }));
await buoc('bài nhận lần hai', b('recv', { tid: 'tl1' }));
await buoc('bài trống', b('send'));
await buoc('bài link sai', b('send', { link: 'abc' }));
await buoc('bài nộp', b('send', { text: 'Dear Sir <3', link: 'https://a.b/c', imgs: ['aGVsbG8='], de: 'Đề' }), giuX);
await buoc('bài xem ảnh', (n) => b('img', { id: n.id, n: 0 }));
await buoc('bài người khác xem ảnh', (n) => b('img', { id: n.id, n: 0, uid: U2 }));
await buoc('bài nộp lại giữ ảnh', b('send', { text: 'Bản 2', keep: '1' }), giuX);
await buoc('bài Mentor xem danh sách', { action: 'mentor_bai_list', ...MT });
await buoc('bài token dùng thử không xem được', { action: 'mentor_bai_list', key: 'mentor-12345' });
await buoc('bài chấm bản cũ', (n) => ({ action: 'mentor_bai_grade', ...MT, id: n.id, at: 1, gat: 0, sc: 7, max: 10 }));
await buoc('bài chấm quá thang', (n) => ({ action: 'mentor_bai_grade', ...MT, id: n.id, at: n.at, gat: 0, sc: 11, max: 10 }));
await buoc('bài chấm, làm lại', (n) => ({ action: 'mentor_bai_grade', ...MT, id: n.id, at: n.at, gat: 0, sc: '5,5', max: 10, note: 'Sửa mở bài', again: '1' }), giuX);
await buoc('bài hai người chấm', (n) => ({ action: 'mentor_bai_grade', key: KEY, id: n.id, at: n.at, gat: 0, sc: 6, max: 10 }));
await buoc('bài nộp lại', b('send', { text: 'Bản 3' }), giuX);
await buoc('bài chấm xong', (n) => ({ action: 'mentor_bai_grade', key: KEY, by: 'QT', id: n.id, at: n.at, gat: 0, sc: 8, max: 10 }), giuX);
await buoc('bài nộp khi đã chấm', b('send', { text: 'Bản 4' }));
await buoc('bài của tôi', b('my'));
await buoc('bài Mentor không được xóa', (n) => ({ action: 'mentor_bai_del', ...MT, id: n.id }));
await buoc('bài quản trị xóa hết', (n) => ({ action: 'mentor_bai_del', key: KEY, id: n.id, all: '1' }));

/* ---------- Hỏi Mentor ---------- */
const m = (a, o) => ({ action: 'mentor_' + a, ...o }), hv = (a, o) => m(a, { uid: U1, ...o }), h2 = (a, o) => m(a, { uid: U2, ...o }), may = { cid: 'maymentor1', ...MT }, giuQ = (k) => (n, r) => { const L = r.state?.list || r.list || [], e = L.find((x) => x.mine || x.text) || L[0]; if (e) n[k] = e.id; };
await buoc('mentor ping', m('ping'));
await buoc('mentor sai khóa', m('admin', { key: 'saikhoa123' }));
await buoc('mentor xem trống', hv('state'));
await buoc('mentor vào hàng khi chưa ai trực', hv('join', { text: 'Câu hỏi thử một' }));
await buoc('mentor nhắn hỏi', hv('ask', { text: 'Nhờ Mentor xem giúp câu này', rid: 'rid0001', name: 'Thử' }), (n, r) => { n.a1 = (r.asks || r.state?.asks || [])[0]?.id; });
await buoc('mentor nhắn hỏi gửi lại', hv('ask', { text: 'Nhờ Mentor xem giúp câu này', rid: 'rid0001', name: 'Thử' }));
await buoc('mentor sửa câu', (n) => hv('askedit', { id: n.a1, text: 'Câu đã sửa' }));
await buoc('mentor bổ sung', (n) => hv('askadd', { id: n.a1, text: 'Thêm ý' }));
await buoc('mentor người khác sửa', (n) => h2('askedit', { id: n.a1, text: 'phá' }));
await buoc('mentor trả lời', (n) => m('answer', { ...may, id: n.a1, text: 'Trả lời đây' }));
await buoc('mentor hỏi thêm', (n) => hv('followup', { id: n.a1, text: 'Em hỏi thêm' }));
await buoc('mentor rút câu hỏi thêm', (n) => hv('withdraw', { id: n.a1 }));
await buoc('mentor đã xem', hv('seen'));
await buoc('mentor vào trực', m('live', { ...may, room: 'auto', on: '1' }));
await buoc('mentor vào trực phòng khác máy', m('live', { ...may, cid: 'maymentor2', room: 'auto', on: '1' }));
await buoc('mentor học viên 1 vào hàng', hv('join', { text: 'Câu hỏi thử một', name: 'Thử 1', skill: 'Writing', rid: 'rid0002', ctx: { a: 1 } }), giuQ('q1'));
await buoc('mentor vào hàng gửi lại', hv('join', { text: 'Câu hỏi thử một', name: 'Thử 1', rid: 'rid0002' }));
await buoc('mentor vào hàng hai lần', hv('join', { text: 'Câu hỏi thử hai' }));
await buoc('mentor học viên 2 vào hàng', h2('join', { text: 'Câu của bạn hai', name: 'Thử 2', want: 'p1' }), giuQ('q2'));
await buoc('mentor học viên 1 xem', hv('state'));
await buoc('mentor cổng xem', m('admin', { ...may, live: 'p1' }));
await buoc('mentor mời', m('next', { ...may, room: 'p1' }));
await buoc('mentor vé vào phòng', (n) => hv('ticket', { id: n.q1 }));
await buoc('mentor vé người chưa tới lượt', (n) => h2('ticket', { id: n.q2 }));
await buoc('mentor vào phòng', (n) => hv('enter', { id: n.q1, session: '1' }));
await buoc('mentor có mặt', hv('state', { here: '1' }));
await buoc('mentor thấy trong Zoom', (n) => m('admin', { ...may, live: 'p1', zk: 'p1', zr: '1', zin: n.q1 }));
await buoc('mentor học viên 2 đổi phòng', (n) => h2('move', { id: n.q2, want: 'p2' }));
await buoc('mentor đổi phòng lần hai', (n) => h2('move', { id: n.q2, want: 'p1' }));
await buoc('mentor tạm nghỉ', m('pause', { ...may, room: 'p1', on: '1' }));
await buoc('mentor xong lượt', (n) => m('finish', { ...may, id: n.q1, room: 'p1' }));
await buoc('mentor ghi chú, giao bài', (n) => m('turnnote', { ...may, id: n.q1, note: 'Riêng', tip: 'Luyện thêm', rate: '4', tags: 'Viết,Ngữ pháp', docs: [{ t: 'TL', u: 'https://a.b/c' }], hw: { t: 'mcq', n: 10, due: '2027-01-02' } }));
await buoc('mentor học viên ghi chú', (n) => hv('mynote', { id: n.q1, t: 'Nhớ xem lại' }));
await buoc('mentor lịch sử', hv('myhist'));
await buoc('mentor nhận lại', m('pause', { ...may, room: 'p1', on: '0' }));
await buoc('mentor bỏ học viên', (n) => m('remove', { ...may, id: n.q2 }));
await buoc('mentor báo sự cố', m('issue', { ...may, text: 'Micro hỏng', kind: 'zoom', room: 'p1' }));
await buoc('mentor trang của tôi', m('me', may));
await buoc('mentor cộng bù', (n) => m('credit', { key: KEY, id: n.q1, n: 1, why: 'Mất tiếng', by: 'QT' }));
await buoc('mentor không được sửa cài đặt', m('cfg', { ...may, cfg: { on: true } }));
await buoc('mentor cài đặt', m('cfg', { key: KEY, cfg: { on: true, turnMins: 5, slots: [{ from: '00:00', to: '23:59' }], days: [0, 1, 2, 3, 4, 5, 6], rooms: [{ id: 'p1', name: 'Phòng 1' }, { id: 'p2', name: 'Phòng 2' }] } }));
await buoc('mentor nối phòng số sai', m('roomset', { key: KEY, room: 'p2', num: '12' }));
await buoc('mentor nối phòng', m('roomset', { key: KEY, room: 'p2', num: '81234567899', pw: 'abc' }));
await buoc('mentor vé chủ trì', m('host', { ...may, room: 'p1' }));
await buoc('mentor danh sách tài khoản', m('team', { key: KEY }));
await buoc('mentor kết thúc ca', m('live', { ...may, room: 'p1', on: '0' }));
await buoc('mentor quản trị mời ra khi không ai trực', m('kick', { key: KEY, room: 'p1' }));
await buoc('mentor quản trị xem', m('admin', { key: KEY }));
await buoc('mentor việc lạ', hv('abcxyz'));

/* ---------- Cấu hình Zoom trong admin: Zoom giả, khóa bịa; máy cũ và máy mới phải trả lời như nhau ---------- */
{
  const TK = [{ sdk: ['sdk-cu-client', 'sdk-cu-secret'], api: ['taikhoan-cu', 'api-cu-client', 'api-cu-secret'], hop: { 81234567890: 'matma1', 81234567899: 'matma2' }, mail: 'cu@vidu.vn' }, { sdk: ['sdk-moi-client', 'sdk-moi-secret'], api: ['taikhoan-moi', 'api-moi-client', 'api-moi-secret'], hop: { 99900011122: 'matma9', 99900011133: 'matma8' }, mail: 'moi@vidu.vn' }];
  const zoom = (u, h = {}) => {
    const a = Buffer.from(String(h.Authorization || '').replace(/^Basic /, ''), 'base64').toString();
    if (/grant_type=account_credentials/.test(u)) { const t = TK.find((x) => a === x.api[1] + ':' + x.api[2] && u.endsWith('account_id=' + x.api[0])); return t ? [200, { access_token: 'tok-' + t.api[0], expires_in: 3600, scope: 'meeting:read:meeting:admin' }] : [400, { error: 'invalid_client' }]; }
    if (/grant_type=authorization_code/.test(u)) return [400, { error: TK.some((x) => a === x.sdk.join(':')) ? 'invalid_grant' : 'invalid_client' }];
    const M = u.match(/\/meetings\/(\d+)/), t = TK.find((x) => h.Authorization === 'Bearer tok-' + x.api[0]); if (M && t) return t.hop[M[1]] ? [200, { topic: 'Phòng Mentor', host_email: t.mail, password: t.hop[M[1]], join_url: 'https://zoom.us/j/' + M[1] }] : [404, { code: 3001 }];
    return [200, {}];
  };
  const mang = globalThis.fetch; globalThis.fetch = async (u, o = {}) => { const [c0, j] = zoom(String(u), o.headers); return new Response(JSON.stringify(j), { status: c0 }); };
  cu.goiMang = (u, o) => { const [c0, j] = zoom(u, o.headers); return { getResponseCode: () => c0, getContentText: () => JSON.stringify(j) }; };
  const dat = { ZOOM_SDK_KEY: TK[0].sdk[0], ZOOM_SDK_SECRET: TK[0].sdk[1], ZOOM_API_ACCOUNT: TK[0].api[0], ZOOM_API_ID: TK[0].api[1], ZOOM_API_SECRET: TK[0].api[2] }, truoc = Object.fromEntries(Object.keys(dat).map((k) => [k, process.env[k]])), truocCu = Object.fromEntries(Object.keys(dat).map((k) => [k, cu.props[k]]));
  Object.assign(process.env, dat); Object.assign(cu.props, dat);
  const khoa = { sdkId: TK[1].sdk[0], sdkSec: TK[1].sdk[1], apiAcc: TK[1].api[0], apiId: TK[1].api[1], apiSec: TK[1].api[2] }, z = (o) => m('zoomset', { key: KEY, ...o }), ph = (a, b2) => ({ rooms: JSON.stringify([{ id: 'p1', num: a }, { id: 'p2', num: b2 }]) }), kin = async () => (await q("select zoom_keys k from mentor_rooms where code = '*'"))[0].k;
  const k0 = await kin();
  await buoc('zoom xem', m('zoomget', { key: KEY })); await buoc('zoom xem bằng mã Mentor', m('zoomget', may)); await buoc('zoom đổi bằng mã Mentor', m('zoomset', { ...may, ...khoa })); await buoc('zoom sai mật khẩu', m('zoomget', { key: 'sai-khoa-12345' }));
  await buoc('zoom để trống', z({})); await buoc('zoom thiếu ô', z({ sdkId: 'abcdefghij' })); await buoc('zoom khóa sai', z({ ...khoa, apiSec: 'sai-sai-sai' })); await buoc('zoom SDK sai', z({ ...khoa, sdkSec: 'sai-sai-sai', ...ph('99900011122', '99900011133') }));
  await buoc('zoom thiếu phòng mới', z(khoa)); await buoc('zoom hai phòng trùng số', z({ ...khoa, ...ph('99900011122', '99900011122') })); await buoc('zoom phòng không thuộc tài khoản', m('roomset', { key: KEY, room: 'p1', num: '99900011122' }));
  dungLa('zoom: các lần sai không ghi gì', (await kin()) === k0);
  await buoc('zoom đổi phòng', m('roomset', { key: KEY, room: 'p1', num: '81234567890' })); await buoc('zoom đổi tài khoản', z({ ...khoa, ...ph('99900011122', '99900011133') })); await buoc('zoom xem sau khi đổi', m('zoomget', { key: KEY }));
  { const k = await kin(); dungLa('zoom: khóa nằm trong bảng ở dạng mã hóa', !!k && !/secret|client|taikhoan|matma/.test(k), String(k).slice(0, 60)); }
  await buoc('zoom quay lại', z({ undo: '1' })); await buoc('zoom xem sau khi quay lại', m('zoomget', { key: KEY }));
  { await c.query("update mentor_rooms set zoom_keys = 'hong' where code = '*'"); const im = console.error; console.error = () => {}; const r = await moi(m('zoomget', { key: KEY })); console.error = im; dungLa('zoom: không giải mã được thì dùng biến môi trường, không sập', r.ok && r.zcf.sdk.st === 'ok', JSON.stringify(r)); }
  await c.query("update mentor_rooms set zoom_keys = null where code = '*'"); Object.assign(process.env, truoc); Object.assign(cu.props, truocCu); delete cu.props.ZOOM_OLD; delete cu.goiMang; globalThis.fetch = mang;
}

/* ---------- Riêng máy chủ mới: chạy cùng lúc, dữ liệu nhạy cảm, nội dung xuất bản ---------- */
const nhieu = (n, f) => Promise.all(Array.from({ length: n }, (_, i) => f(i)));
await moi(m('live', { key: KEY, by: 'QT', cid: 'mayqt1', room: 'p1', on: '1' }));
/* Lượt 1 phút: hơn 20 người vào hàng ở đoạn này. Để lượt 5 phút thì chạy sau 22:00 là hết chỗ trước giờ đóng cửa 23:59, máy chủ báo 'late' (hỏng thật lúc 22:28 ngày 27/12/2026) */
await moi(m('cfg', { key: KEY, cfg: { on: true, turnMins: 1, lastMins: 0, slots: [{ from: '00:00', to: '23:59' }], days: [0, 1, 2, 3, 4, 5, 6], rooms: [{ id: 'p1', name: 'Phòng 1' }, { id: 'p2', name: 'Phòng 2' }] } }));
const R1 = await nhieu(12, (i) => moi(m('join', { uid: 'nguoi-song-song-' + String(i).padStart(4, '0'), text: 'Vào cùng lúc', name: 'SS' + i })));
dungLa('12 người vào hàng cùng lúc đều được nhận', R1.every((r) => r.ok) && (await q("select count(distinct code)::int n from mentor_sessions where data->>'text' = 'Vào cùng lúc'"))[0].n === 12, JSON.stringify(R1.filter((r) => !r.ok)[0]));
await moi(m('admin', { key: KEY, cid: 'mayqt1', live: 'p1', zk: 'p1', zr: '1' })); await nhieu(4, () => moi(m('next', { key: KEY, cid: 'mayqt1', room: 'p1' }))); const goi1 = (await q("select count(*)::int n from mentor_sessions where room_code = 'p1' and status in ('call', 'in')"))[0].n; dungLa('một phòng chỉ mời một người', goi1 === 1, goi1);
const R2 = await nhieu(8, () => moi(m('join', { uid: 'nguoi-bam-lien-tay-01', text: 'Bấm liền tay' }))); dungLa('một người bấm 8 lần chỉ vào một chỗ', R2.filter((r) => r.ok).length === 1 && (await q("select count(*)::int n from mentor_sessions where data->>'text' = 'Bấm liền tay'"))[0].n === 1);
const R3 = await nhieu(6, (i) => moi({ action: 'mentor_tk_up', phone: '0900000077', pk: pk('f'), dev: 'maysong' + i + 'xx', rev: 0, data: `{"i":${i}}` })); dungLa('6 máy tạo cùng một số: một máy tạo, máy khác nhận bản đã có', R3.filter((r) => r.ok).length === 1 && R3.filter((r) => r.error === 'old').length === 5, JSON.stringify(R3.map((r) => r.error)));
const R4 = await nhieu(5, () => moi({ action: 'mentor_ord_new', id: 'SONG01', tok: 'q'.repeat(30), phone: '0900000077', total: 1000 })); dungLa('gửi đơn 5 lần cùng lúc ra một đơn', R4.every((r) => r.ok) && (await q("select count(*)::int n from orders where code = 'SONG01'"))[0].n === 1);
await moi(th('send', { id: 'thimahoa', o: hs })); const tho = JSON.stringify(await q('select * from exam_registrations')); dungLa('số giấy tờ không nằm chữ thường trong database', tho.includes('thimahoa') && !tho.includes('001200000001'));
dungLa('mỗi tài khoản đúng một hồ sơ', (await q('select count(*)::int n, count(a.id)::int a, count(p.id)::int p from accounts a full join profiles p on p.id = a.id')).every((x) => x.n > 0 && x.n === x.a && x.n === x.p));
{ /* thông tin cá nhân nằm ở cột profiles, không còn trong data; app nhận lại đủ. Cả gói thường và gói nén gzip */
  const z = await import('node:zlib'), GOI = (P) => ({ v: 1, k: { 'itts-app-v1': JSON.stringify({ course: 'vstep-b1', profile: P, tests: [1] }), 'itts-goal': '{"exam":"VSTEP"}' } }), nen = (g) => JSON.stringify({ v: 1, z: z.gzipSync(JSON.stringify(g)).toString('base64') }), giai = (s) => { const D = JSON.parse(s), G = D.z ? JSON.parse(z.gunzipSync(Buffer.from(D.z, 'base64'))) : D; return { nen: !!D.z, S: JSON.parse(G.k['itts-app-v1']), goal: G.k['itts-goal'] }; };
  const tk = (o) => moi({ phone: '0900000088', pk: pk('d'), dev: 'mayhoso1aa', ...o }), xep = (o) => JSON.stringify(Object.entries(o).sort()), hang = async () => (await q("select p.*, p.exam_date::text ngay, p.goals::text gt from profiles p join accounts a using (id) where a.login_phone = '0900000088'")).map(async (x) => ({ ...x, d: await hoc.docHoc(c, x.id) }))[0];
  const P = { name: 'Lan', target: 'B2', examDate: '2027-03-15', fullName: 'Nguyễn Thị Lan', phone: '0911222333', goals: { VSTEP: { v: 'B2', by: 'ask' }, APTIS: { v: 'B1' } }, email: 'lan.thu@example.com', mute: true };
  for (const [ten, dong] of [['gói thường', JSON.stringify], ['gói nén', nen]]) { const rev = Number((await tk({ action: 'mentor_tk_get' })).rev || 0), r = await tk({ action: 'mentor_tk_up', rev, name: 'Nguyễn Thị Lan', data: dong(GOI(P)) }), h = await hang(), D = giai(h.d), g = giai((await tk({ action: 'mentor_tk_get' })).data);
    dungLa(`hồ sơ, ${ten}: ra cột riêng`, r.ok && h.registered_name === 'Nguyễn Thị Lan' && h.display_name === 'Lan' && h.full_name === P.fullName && h.contact_phone === P.phone && h.email === P.email && h.ngay === P.examDate && h.gt === JSON.stringify(P.goals), JSON.stringify([r, h]));
    dungLa(`hồ sơ, ${ten}: data không còn thông tin cá nhân`, xep(D.S.profile) === xep({ target: 'B2', mute: true }) && D.S.course === 'vstep-b1', JSON.stringify(D)); dungLa(`hồ sơ, ${ten}: app nhận lại đủ`, xep(g.S.profile) === xep(P) && !g.nen && g.goal === '{"exam":"VSTEP"}' && g.S.tests[0] === 1, JSON.stringify(g)); }
  const P2 = { ...P, email: '', examDate: '2027-02-31', goals: {}, phone: 5 }; await tk({ action: 'mentor_tk_up', rev: (await tk({ action: 'mentor_tk_get' })).rev, data: JSON.stringify(GOI(P2)) }); const h2 = await hang(), g2 = giai((await tk({ action: 'mentor_tk_get' })).data);
  dungLa('hồ sơ: xóa email, ngày không có thật vẫn về đúng như app gửi, không còn giá trị cũ', h2.email === null && h2.ngay === null && h2.gt === null && h2.contact_phone === null && h2.registered_name === 'Nguyễn Thị Lan' && xep(g2.S.profile) === xep(P2), JSON.stringify([h2, g2]));
}
{ /* dữ liệu học: chẻ ra từng dòng, ghép lại đúng từng ký tự; chỉ ghi dòng đổi; gói lạ thì giữ nguyên */
  const z = await import('node:zlib'), S = { course: 'vstep-b1', profile: { target: 'B2' }, lessons: { 'b1-1': { part: 1, done: true, did: 1798370000123, parts: { 0: { res: { 0: true, 1: false, 2: true }, done: true }, 1: { qi: 2 } }, kq: { '0:1': { res: true, typed: 'a "b" \n 😀' } } }, 'b1-2': { part: 0, last: 1798370000999 }, 10: {}, 9: null }, last: {}, mix: { th1: { fin: 1, p: { a: { picks: { 0: 1 } } } } },
    tests: [{ id: 'd1', date: '2026-12-28T01:00:00.000Z', r: 7.5, n: 10, score10: 7.5 }, { id: 'd1', date: '2026-12-28T01:00:00.000Z', r: 1, n: 2 }, null, 5], pwrong: { 'd1:3': { q: 'Câu', st: 'fixed', t: 1798370000123 }, 'd1:4': { st: 'open' } }, mwrong: {}, orders: [{ id: 'm1', oid: 'DH01', at: 1798370000123, lines: [] }], account: { v2: 1, items: [{ cid: 'vstep-b1', name: 'VSTEP', at: 1798370000123, months: 3 }, { cid: 'vstep-b2' }], v3: 1 }, items: { a: 1 }, constructor: { x: 1 }, 'ô lạ': [1.5, -0.1, null, '', false], streakShield: 0, vocab: {} },
    G = (S, them = {}) => JSON.stringify({ v: 1, k: { 'itts-app-v1': typeof S === 'string' ? S : JSON.stringify(S), 'itts-goal': '{"exam":"VSTEP","now":null}', 'itts-mock-t1': '{"at":5}', 'itts-mq-uid': 'abc-khong-phai-json', 'itts-tour-state': '"chuỗi"', 'itts-ord-wait': '[ 1 ]', ...them } });
  let rev = 0; const T = { phone: '0900000055', pk: pk('c'), dev: 'mayhoc1aaa' }, gui = async (data) => { const r = await moi({ action: 'mentor_tk_up', ...T, rev, data }); rev = r.rev; return r.ok; }, nhan = async () => (await moi({ action: 'mentor_tk_get', ...T })).data, dong = async (w = 'true') => q(`select r.* from learning_records r join accounts a on a.id = r.account_id where a.login_phone = '0900000055' and ${w} order by record_type, sort_order`);
  await gui(G(S)); dungLa('dữ liệu học: ghép lại đúng từng ký tự', (await nhan()) === G(S), await nhan()); const L1 = await dong(), so = (t) => L1.filter((x) => x.record_type === t).length;
  dungLa('dữ liệu học: mỗi bài, mỗi đề, mỗi câu sai, mỗi khóa một dòng', JSON.stringify(['raw', 'lesson', 'test_result', 'mixed_test', 'practice_mistake', 'owned_course', 'purchase', 'mock_exam', 'store'].map(so)) === '[0,4,4,1,2,2,1,1,5]', JSON.stringify(L1.map((x) => x.record_type + ':' + x.record_code)));
  const b = L1.find((x) => x.record_code === 'b1-1'), t = L1.find((x) => x.record_type === 'test_result'), w = L1.find((x) => x.record_code === 'd1:3'); dungLa('dữ liệu học: cột tra cứu đúng', b.is_done && +b.correct_count === 2 && +b.total_count === 3 && +b.last_activity_at === 1798370000123 && +t.score === 7.5 && +t.total_count === 10 && w.is_done && !L1.find((x) => x.record_code === 'd1:4').is_done, JSON.stringify([b, t, w]));
  const S2 = structuredClone(S); S2.lessons['b1-2'].part = 3; delete S2.pwrong['d1:4']; S2.lessons.moi = { part: 0 }; await gui(G(S2)); const L2 = await dong(), cu = new Map(L1.map((x) => [x.id, +x.updated_at])), doi = L2.filter((x) => cu.get(x.id) !== +x.updated_at).map((x) => x.record_code).sort().join(); dungLa('dữ liệu học: chỉ ghi dòng đổi, bỏ dòng đã xóa', doi === 'b1-2,moi' && L2.length === L1.length && (await nhan()) === G(S2), doi);
  for (const [ten, g] of [['khóa __proto__', G('{"lessons":{"__proto__":{"a":1}},"__proto__":{"b":2}}')], ['ký tự NUL trong tên', G('{"a\\u0000b":1,"lessons":{"c\\u0000":{"x":"\\u0000"}}}')], ['nửa ký tự', G('{"lessons":{"\\ud800":{}},"x":"\\udc00"}')], ['mục là chuỗi rỗng', G('')], ['không phải object', G('[1]')], ['mục sai kiểu', G('{"lessons":[1],"tests":{"a":1},"account":5}')], ['phiên bản khác', '{"v":2,"k":{"itts-app-v1":"{}"}}'], ['thừa ô', '{"v":1,"k":{},"m":1}'], ['gói nén hỏng', '{"v":1,"z":"AAAA"}'], ['mã rất dài', G(JSON.stringify({ lessons: { ['x'.repeat(5000)]: { part: 1 } } }))], ['rỗng', '{}'], ['không mục nào', '{"v":1,"k":{}}']]) { const ok = await gui(g), n = await nhan(); dungLa('dữ liệu học, ' + ten + ': về y nguyên', ok && n === g, n); }
  const to = structuredClone(S); for (let i = 0; i < 900; i++) to.lessons['bai-' + i] = { part: 1, text: 'Xin chào '.repeat(500) + i }; await gui(JSON.stringify({ v: 1, z: z.gzipSync(G(to)).toString('base64') })); const n = JSON.parse(await nhan()); dungLa('dữ liệu học lớn: gói nén vẫn chẻ ra dòng, trả về bản nén, đủ', !!n.z && z.gunzipSync(Buffer.from(n.z, 'base64')).toString() === G(to) && (await dong("record_type = 'lesson'")).length === 904);
  const nhieuMuc = G(JSON.stringify({ lessons: Object.fromEntries(Array.from({ length: 4000 }, (_, i) => ['b' + i, 0])), course: 'x' })); await gui(nhieuMuc); dungLa('mục quá nhiều phần tử: để nguyên một dòng, về đủ', (await nhan()) === nhieuMuc && (await dong()).length < 20);
  const vua = G(JSON.stringify({ spk: { a: 'x'.repeat(400000) } })); await gui(JSON.stringify({ v: 1, z: z.gzipSync(vua).toString('base64') })); dungLa('gói vừa thì trả không nén, máy cũ vẫn đọc được', (await nhan()) === vua);
  await gui(G(S)); await q("delete from accounts where login_phone = '0900000055'"); dungLa('xóa tài khoản thì dữ liệu học đi theo', !(await q('select 1 from learning_records r left join accounts a on a.id = r.account_id where a.id is null')).length);
}
{ /* Mã giới thiệu dùng chung (ma.gs, ma-gioi-thieu.ts): hai máy chủ trả lời như nhau từ lúc hỏi mã tới lúc quản trị xem danh sách */
  await c.query("insert into referral_codes (code, display_code, audience, max_uses, last_day, exam, app_months, mentor_months) values ('ITTS', 'ITTs', 'Nhân viên ITTs', 50, '2027-01-31', 'VSTEP', 1, 1)"); /* dòng có sẵn của 022, bị truncate ở đầu file */
  const N = (i, o) => ({ phone: '090000008' + i, pk: pk('d'), dev: 'maymagt' + i + 'a', ...o }), W = (o) => ({ action: 'mentor_tk_maghi', key: KEY, ma: 'ITTs', ten: 'Nhân viên ITTs', on: 1, max: 2, het: '', kt: 'VSTEP', thang: 1, mm: 1, ngay: 0, by: 'QT', ...o }), xin = (i, o) => ({ action: 'mentor_tk_ma', ...N(i), ma: 'itts', ...o }), ds = { action: 'mentor_tk_mads', key: KEY };
  await buoc('mã: hỏi trước', { action: 'mentor_tk_ma', ma: 'itts ', xem: 1 }); await buoc('mã: sai', { action: 'mentor_tk_ma', ma: 'ITT', xem: 1 }); await buoc('mã: danh sách không khóa', { action: 'mentor_tk_mads', key: 'sai' }); await buoc('mã: sửa không khóa', W({ key: 'sai' })); await buoc('mã: chưa có tài khoản', xin(1));
  await buoc('mã: sửa còn 2 lượt', W()); for (const o of [{ moi: 1 }, { ma: 'KHONGCO' }, { max: 0 }, { thang: 0, mm: 0 }, { kt: '' }, { het: '31/01/2027' }, { het: '2027-02-31' }, { ten: '' }]) await buoc('mã: sửa sai ' + JSON.stringify(o), W(o)); await buoc('mã: thêm', W({ moi: 1, ma: 'Chi nhánh-2', thang: 0, mm: 0, ngay: 3, kt: '' }));
  for (const i of [1, 2, 3]) await buoc('mã: tạo tài khoản ' + i, { action: 'mentor_tk_up', ...N(i), rev: 0, name: 'Người ' + i, data: '{"i":1}' });
  await buoc('mã: nhận', xin(1)); await buoc('mã: nhận lại', xin(1)); await buoc('mã: sai mật khẩu', xin(2, { pk: pk('9'), dev: 'maylamagt' })); await buoc('mã: người thứ hai', xin(2)); await buoc('mã: hết lượt', xin(3)); await buoc('mã: người đã nhận vẫn được báo là rồi', xin(2)); await buoc('mã: tắt', W({ on: 0, max: 9 })); await buoc('mã: đang tắt', xin(3)); await buoc('mã: hết hạn nhập', W({ het: '2020-01-01' })); await buoc('mã: hỏi khi hết hạn', xin(3)); await buoc('mã: mở lại', W({ max: 9 }));
  for (const m of [A, B]) { const L = (await m.goi(ds)).ds.find((x) => x.ma === 'ITTS'), X = await m.goi({ action: 'mentor_tk_cap', key: KEY, phone: N(2).phone, xem: 1 }); await m.goi({ action: 'mentor_tk_cap', key: KEY, phone: N(2).phone, huy: X.cap[0].id }); const S = (await m.goi(ds)).ds.find((x) => x.ma === 'ITTS'); dungLa('mã: rút lại lần cấp thì trả lượt, máy chủ ' + m.ten, L.dung === 2 && S.dung === 1, [L.dung, S.dung]); } await buoc('mã: rút lại rồi nhập lại', xin(2));
  await buoc('mã: app báo đã nhận', { action: 'mentor_tk_up', ...N(1), rev: 1, name: 'Người 1', data: '{"i":2}', what: 'Gói VSTEP và APTIS đến 31/01/2099; Mentor đến 31/01/2099', nhan: 'KHONGCO' }); await buoc('mã: danh sách', ds); await buoc('mã: trang Học viên', { action: 'mentor_tk_xem', key: KEY, phone: N(1).phone });
  const lech = async () => (await q("select r.code, (select count(*)::int from referral_code_uses u where u.referral_code_id = r.id) n, (select count(*)::int from orders o where o.status = 'granted' and o.note = 'Mã giới thiệu ' || r.display_code) d from referral_codes r")).filter((x) => x.n !== x.d); dungLa('mã: mỗi đơn một lượt, sau khi nhận, gửi lại, rút lại', !(await lech()).length && (await q('select 1 from referral_code_uses')).length === 2, JSON.stringify(await lech()));
  dungLa('mã: bảng tự chặn một tài khoản nhập một mã hai lần', await q('insert into referral_code_uses (referral_code_id, account_id) select referral_code_id, account_id from referral_code_uses limit 1').then(() => false, (e) => e.code === '23505'));
  await q("create function hong_thu() returns trigger language plpgsql as $$ begin raise exception 'thử hỏng'; end $$; create trigger hong_thu before insert on referral_code_uses for each row execute function hong_thu()"); await moi({ action: 'mentor_tk_up', ...N(5), rev: 0, name: 'Người 5', data: '{}' }); const h5 = await moi(xin(5)).catch(() => ({ ok: false })); await q('drop trigger hong_thu on referral_code_uses; drop function hong_thu()');
  dungLa('mã: lỗi giữa chừng thì không có đơn, không mất lượt', !h5.ok && !(await q("select 1 from orders where status = 'granted' and buyer_phone = '0900000085'")).length && !(await lech()).length, JSON.stringify(h5));
  { const n = async () => (await q("select (select count(*)::int from referral_code_uses u where u.account_id = a.id) l, (select count(*)::int from orders o where o.account_id = a.id and o.status = 'granted') d from accounts a where login_phone = '0900000085'"))[0], bang = (x, l, d) => x.l === l && x.d === d, T5 = "(select id from accounts where login_phone = '0900000085')";
    await moi(xin(5)); await q('delete from orders where account_id = ' + T5); const r1 = await moi(xin(5)); dungLa('mã: có lượt mà thiếu gói thì cấp bù, vẫn một lượt', r1.ok && r1.cap.length === 1 && bang(await n(), 1, 1), JSON.stringify([r1, await n()]));
    await q('delete from referral_code_uses where account_id = ' + T5); const r2 = await moi(xin(5)); dungLa('mã: có gói mà thiếu lượt thì ghi bù', r2.roi === 1 && bang(await n(), 1, 1), JSON.stringify([r2, await n()]));
    await q("update accounts set login_phone = '0900000095' where login_phone = '0900000085'"); const r3 = await moi({ ...xin(5), phone: '0900000095' }); await q("update accounts set login_phone = '0900000085' where login_phone = '0900000095'"); dungLa('mã: đổi số đăng nhập rồi nhập lại không được thêm gói', r3.roi === 1 && bang(await n(), 1, 1), JSON.stringify([r3, await n()]));
    await moi({ action: 'mentor_tk_cap', key: KEY, phone: N(5).phone, huy: r3.cap[0].id }); }
  { const hai = await Promise.all([moi(xin(5)), moi(xin(5))]); dungLa('mã: một người bấm hai lần cùng lúc vẫn một lượt', hai.every((x) => x.ok) && !(await lech()).length && (await q("select 1 from referral_code_uses u join accounts a on a.id = u.account_id where a.login_phone = '0900000085'")).length === 1, JSON.stringify(hai)); await moi({ action: 'mentor_tk_cap', key: KEY, phone: N(5).phone, huy: hai[0].cap[0].id }); dungLa('mã: rút lại thì xóa đúng lượt của tài khoản đó', !(await lech()).length && (await q('select 1 from referral_code_uses')).length === 2); }
  const L = (await moi(ds)).ds[0]; dungLa('mã: 2 người cùng lúc tranh lượt cuối thì chỉ một người được', await (async () => { await moi(W({ max: 3 })); await moi({ action: 'mentor_tk_up', ...N(4), rev: 0, name: 'Người 4', data: '{}' }); const r = await Promise.all([moi(xin(3)), moi(xin(4))]); return r.filter((x) => x.ok).length === 1 && r.some((x) => x.error === 'maday'); })(), JSON.stringify(L));
  dungLa('mã: tranh lượt cuối xong vẫn khớp', !(await lech()).length, JSON.stringify(await lech())); dungLa('mã: đơn 0 đồng nối đúng mã, đủ món', JSON.stringify((await q("select o.status, o.total_amount::int t, r.code, string_agg(i.item_type || '|' || i.item_code || '|' || i.months, ', ' order by i.sort_order) m from orders o join referral_code_uses u on u.account_id = o.account_id join referral_codes r on r.id = u.referral_code_id join order_items i on i.order_id = o.id where o.buyer_phone = '0900000081' group by o.id, r.code"))[0]) === JSON.stringify({ status: 'granted', t: 0, code: 'ITTS', m: 'course||1, mentor|mm:1|0' }), JSON.stringify(await q("select i.* from orders o join order_items i on i.order_id = o.id where o.buyer_phone = '0900000081'")));
}
{ /* khóa chính là id: đổi số đăng nhập thì hồ sơ, tiến độ, khóa được cấp còn nguyên; cấp trước khi có tài khoản thì lúc tạo mới nối */
  const A1 = { phone: '0900000066', pk: pk('e'), dev: 'maykhoaid1' }, C = (o) => moi({ action: 'mentor_tk_cap', key: KEY, by: 'QT', ...o }), noi = async () => (await q("select g.code id, g.account_id = a.id noi from orders g left join accounts a on a.id = g.account_id where g.buyer_phone = '0900000066' order by 1"));
  await C({ phone: A1.phone, id: 'capidaaa1', kt: 'VSTEP', thang: 1 }); dungLa('cấp trước khi có tài khoản: chưa nối', (await noi())[0].noi === null); const t = await moi({ action: 'mentor_tk_up', ...A1, rev: 0, name: 'Đổi Số', data: '{"i":1}' }); await C({ phone: A1.phone, id: 'capidaaa2', ngay: 2 });
  dungLa('tạo tài khoản: nhận lần cấp trước, nối theo id', t.cap.length === 1 && (await noi()).map((x) => x.noi).join() === 'true,true', JSON.stringify(await noi())); dungLa('mã cấp đã dùng cho số khác thì báo lỗi', (await C({ phone: '0900000067', id: 'capidaaa1', kt: 'VSTEP', thang: 1 })).ok === false);
  await q("update accounts set login_phone = '0900000065' where login_phone = '0900000066'"); const m = await moi({ action: 'mentor_tk_get', ...A1, phone: '0900000065' }), cu = await moi({ action: 'mentor_tk_get', ...A1 }); dungLa('đổi số: hồ sơ, tiến độ, khóa được cấp còn nguyên', m.ok && m.name === 'Đổi Số' && m.data === '{"i":1}' && m.cap.length === 2 && cu.error === 'none', JSON.stringify([m, cu])); dungLa('đổi số: người mới lấy số cũ không thấy khóa của người trước', !(await C({ phone: A1.phone, xem: 1 })).cap.length);
  await C({ phone: '0900000065', huy: 'capidaaa2' }); dungLa('thu lại lần cấp sau khi đổi số', (await C({ phone: '0900000065', xem: 1 })).cap.length === 1);
  { const co = async () => (await q("select is_granted g from accounts where login_phone = '0900000065'"))[0].g, don = async () => (await q("select o.status, o.total_amount::int t, o.note, o.processed_by, string_agg(i.item_type || '|' || i.name || '|' || i.exam || '|' || i.months || '|' || i.quantity || '|' || i.price, ', ' order by i.sort_order) m from orders o join order_items i on i.order_id = o.id where o.code = 'capidaaa3' group by o.id"))[0];
    dungLa('được cấp thì is_granted bật', await co()); await C({ phone: '0900000065', huy: 'capidaaa1' }); dungLa('thu lại hết thì is_granted tắt', !(await co()));
    await C({ phone: '0900000065', id: 'capidaaa3', kt: 'VSTEP', thang: 3, ngay: 5, ly: 'Học 1-1' }); const d = await don(); dungLa('một lần cấp là một đơn 0 đồng, đủ món', JSON.stringify(d) === JSON.stringify({ status: 'granted', t: 0, note: 'Học 1-1', processed_by: 'QT', m: 'course|VSTEP 3 tháng|VSTEP|3|1|0, mentor|5 ngày Mentor||0|5|0' }), JSON.stringify(d));
    const Ad = (a, o) => moi({ action: 'mentor_ord_' + a, key: KEY, by: 'QT', ...o }); dungLa('mã cấp toàn số thì từ chối', (await C({ phone: '0900000064', id: '1234567890', kt: 'VSTEP', thang: 1 })).error === 'bad'); await C({ phone: '0900000064', id: 'capidaaa4', kt: 'VSTEP', thang: 1 }); await q("update orders set code = '1234567890' where code = 'capidaaa4'"); /* giả sử có mã lọt qua luật mã đơn */
    dungLa('đơn được cấp không lẫn vào danh sách đơn, không có lần thanh toán', !(await Ad('list')).list.some((x) => /^cap|^123/.test(x.id)) && !(await q("select 1 from payments p join orders o on o.id = p.order_id where o.status = 'granted'")).length);
    for (const a of ['paid', 'off', 'back', 'lack', 'refund']) dungLa('không bấm được ' + a + ' trên đơn được cấp', (await Ad(a, { id: '1234567890', got: 5 })).error === 'id');
    const t = 'k'.repeat(30); dungLa('người lạ không đọc, không đè đơn được cấp', (await moi({ action: 'mentor_ord_get', id: '1234567890', tok: t })).error === 'id' && (await moi({ action: 'mentor_ord_drop', id: '1234567890', tok: t })).error === 'id' && (await moi({ action: 'mentor_ord_new', id: '1234567890', tok: t, phone: '0900000064', total: 5000 })).error === 'id' && (await C({ phone: '0900000064', xem: 1 })).cap.length === 1);
    dungLa('cấp cho số chưa có tài khoản: chưa đăng nhập được, không tạo sẵn tài khoản', (await moi({ action: 'mentor_tk_get', phone: '0900000064', pk: pk('f'), dev: 'maykhoaid4' })).error === 'none' && !(await q("select 1 from accounts where login_phone = '0900000064'")).length);
    const N = { action: 'mentor_tk_up', phone: '0900000064', pk: pk('f'), dev: 'maykhoaid4', name: 'Mới', data: '{"i":1}' }, n1 = await moi({ ...N, rev: 0 }); await moi({ ...N, rev: n1.rev, nhan: '1234567890' }); dungLa('tạo tài khoản: nhận khóa, bật is_granted, báo đã nhận thì không thu lại được', n1.cap.length === 1 && (await q("select is_granted g from accounts where login_phone = '0900000064'"))[0].g && (await C({ phone: '0900000064', huy: '1234567890' })).error === 'nhan', JSON.stringify(n1)); }
}
dungLa('is_granted khớp với đơn được cấp ở mọi tài khoản', !(await q("select 1 from accounts a where is_granted <> exists (select 1 from orders o where o.account_id = a.id and o.status = 'granted')")).length);
{ const { readdirSync, readFileSync } = await import('node:fs'), M = path.join(GOC, 'lib/may-chu'); const L = readdirSync(M).flatMap((f) => [...readFileSync(path.join(M, f), 'utf8').matchAll(/from (?:orders|order_items)\b.{0,60}/g)].map((x) => f + ': ' + x[0])).filter((x) => !/status|CUA|i\.order_id = o\.id/.test(x)); dungLa('mọi câu đọc đơn đều phân biệt đơn mua với đơn được cấp', !L.length, L.join('\n')); }
dungLa('mật khẩu lưu bằng scrypt', (await q('select password_hash p from accounts')).every((x) => /^s1\$/.test(x.p)));
const nd = (a, o) => moi({ action: 'noi_dung_' + a, key: KEY, by: 'QT', ...o }), x1 = await nd('xuat', { data: '{"BRAND":{"name":"A"}}', goc: 0 }), x2 = await nd('xuat', { data: '{"BRAND":{"name":"B"}}', goc: 0 }), x3 = await nd('xuat', { data: '{"BRAND":{"name":"B"}}', goc: x1.id }), x4 = await nd('lai', { id: x1.id });
dungLa('xuất bản: bản sau không đè bản người khác, quay lại được', x1.ok && x2.error === 'new' && x3.ok && x4.ok && (await nd('list')).list.length === 3, JSON.stringify([x1, x2, x3, x4]));
dungLa('xuất bản sai khóa', (await nd('list', { key: 'x' })).error === 'key' && (await nd('xuat', { data: '[1]' })).error === 'data');
const la = await moi({ action: 'mentor_hoi_add', o: { id: 'nul1', q: 'có ký tự\0lạ', why: 'khong' } }); dungLa('chữ có ký tự rỗng không làm hỏng máy chủ', la.ok, JSON.stringify(la));
dungLa('ký tự rỗng trong câu hỏi Mentor', (await moi(m('ask', { uid: U2, text: 'có ký tự\0lạ trong câu', ctx: { a: 'x\0y' } }))).ok);

/* Chuyên gia duyệt 24/12/2026: khóa bị giữ lâu, hồ sơ mất khóa giải mã, dò mật khẩu từ mạng khác */
await c.query('begin'); await c.query("select pg_advisory_xact_lock(hashtextextended('itts-app|mentor', 0))");
const cho = nhieu(8, (i) => moi(m('join', { uid: 'cho-khoa-hoc-vien-0' + i, text: 'Chờ khóa' }))); await new Promise((r) => setTimeout(r, 300)); const t0 = Date.now(), nhanh = await moi({ action: 'mentor_tk_get', phone: '0900000099', pk: pk('a'), dev: 'maykhac999' }), mat = Date.now() - t0;
await c.query('commit'); const R5 = await cho; dungLa('hàng chờ Mentor kẹt không làm nghẽn đăng nhập', nhanh.error === 'none' && mat < 1500, JSON.stringify([nhanh, mat])); dungLa('khóa nhả thì 8 người chờ đều vào', R5.every((r) => r.ok), JSON.stringify(R5.find((r) => !r.ok)));
{ const f = path.join(GOC, '.goi/suc-khoe-kiem.mjs'); process.env.SO_BANG = '1'; await build({ entryPoints: [path.join(GOC, 'app/api/suc-khoe/route.ts')], bundle: true, platform: 'node', format: 'esm', outfile: f, external: ['pg'], logLevel: 'error' }); const s = await (await (await import(pathToFileURL(f).href)).GET()).json(); dungLa('có hồ sơ đăng ký thi thì trang sức khỏe vẫn đọc được mã hóa', s.docMa === true && s.database, JSON.stringify(s)); }
await q("insert into exam_registrations (code, learner_key, exam, status, id_number_encrypted, data, created_at, updated_at) select 'thihong', learner_key, exam, status, 'deadbeef.AA.AA.AA', data || '{\"id\":\"thihong\"}', now(), now() from exam_registrations where code = 'thimahoa'");
const ds = await moi(th('list', { key: KEY })); dungLa('một hồ sơ không giải mã được: danh sách vẫn mở', ds.ok && ds.list.some((x) => x.id === 'thihong' && x.info.idNo === '' && !x.maLoi) && ds.list.some((x) => x.id === 'thimahoa' && /1$/.test(x.info.idNo)), JSON.stringify(ds.error));
await moi(th('set', { key: KEY, id: 'thihong', status: 'finding' })); dungLa('sửa hồ sơ đó không làm mất bản mã hóa', (await q("select id_number_encrypted e from exam_registrations where code = 'thihong'"))[0].e === 'deadbeef.AA.AA.AA');

/* Quyền dùng Mentor khi đang bán thật: ca mẫu chung với mã .gs (scripts/quyen-mentor-ca.js), thêm so phép tính hai bên */
{ const Q = createRequire(import.meta.url)('../../scripts/quyen-mentor-ca.js'), { tinhQuyen, ngaySo } = await moTs("export { tinhQuyen, ngaySo } from './may-chu/quyen-mentor';", 'kiem-api-quyen');
  for (const [ten, L, u, b, nay, da] of Q.CA) { const r = tinhQuyen(Q.goi(L), u, b, ngaySo(Q.D(nay)), 6); dungLa('quyền Mentor: ' + ten, JSON.stringify({ left: r.left, unl: r.unl }) === JSON.stringify(da), JSON.stringify(r)); }
  await c.query("truncate mentor_sessions, mentor_questions; update mentor_rooms set current_shift = null, late_requests = null");
  await Q.luong(moi, KEY, (v, t, x) => dungLa('quyền Mentor: ' + t, !!v, JSON.stringify(x)));
  dungLa('lượt gặp, câu hỏi, đơn nối với tài khoản', (await q("select (select count(*) from mentor_sessions where account_id is not null)::int a, (select count(*) from mentor_questions where account_id is not null)::int b, (select count(*) from orders where account_id is not null and status = 'paid')::int c")).every((x) => x.a && x.b && x.c)); }

/* Nhân viên theo vai trò: ca chung với scripts/nhan-vien-test.js, chạy trên hai máy chủ mới tinh rồi so từng câu trả lời */
{ const ca = createRequire(import.meta.url)('../../scripts/nhan-vien-ca.js'), gs = createRequire(import.meta.url)('../../scripts/may-chu-gia.js')();
  await c.query('truncate ' + bang.join(', ') + ' restart identity cascade'); await c.query("insert into sponsor_records (record_type, code, data) values ('setting', 'nhap', '{\"luc\":1}')"); await c.query("insert into mentor_rooms (code, zoom_meeting_number, zoom_passcode) values ('p1', '81234567890', 'pw1'), ('p2', '81234567891', 'pw2')"); await c.query("insert into mentor_rooms (code, schedule) values ('*', $1)", [JSON.stringify({ slots: [{ from: '00:00', to: '23:59' }], days: [0, 1, 2, 3, 4, 5, 6] })]);
  await moi({ action: 'mentor_teamset', key: KEY, team: [{ id: 'm1', name: 'Mentor Thử', on: true, rooms: [], shifts: [] }], codes: { m1: 'MT-THU-TEST-0001' } });
  const chay = async (goi, ghiLa) => { const L = []; await ca(async (o) => { const p = {}; for (const k in o) if (o[k] !== undefined) p[k] = typeof o[k] === 'object' ? JSON.stringify(o[k]) : String(o[k]); const r = await goi(p); L.push([o.action, r]); return r; }, KEY, ghiLa); return L; };
  const X = await chay(async (p) => gs.post(p), (t, ok, x) => { if (!ok) dungLa('nhân viên, bản Sheet: ' + t, false, x); }), Y = await chay(moi, (t, ok, x) => dungLa('nhân viên: ' + t, !!ok, x));
  /* Mã, mật khẩu, khóa ngẫu nhiên; số thứ tự nhánh tài trợ đếm chung với trưởng nhóm ở database; mã ITTs bản Sheet có sẵn; xb: bản Sheet xuất bản giá bằng file */
  const bo = (v) => (Array.isArray(v) ? v.filter((x) => x?.ma !== 'ITTS').map(bo) : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().filter((k) => !(k === 'mm' && !v[k]) && !/^(mk|tam|key|xb|so|id|tok|tokAt|h|goc|c|g|ql|tv|toi|token|luu|tao|at|cuoi|luc|now|signature|by|quay)$/.test(k)).map((k) => [k, bo(v[k])])) : typeof v === 'number' && v > 1.6e12 ? 0 : v);
  X.forEach(([a, r], i) => { const p = JSON.stringify(bo(r)), q2 = JSON.stringify(bo(Y[i]?.[1])); let j = 0; while (j < p.length && p[j] === q2[j]) j++; if (!/^mentor_(afi|admin|me|team)/.test(a) || r.ok === false) dungLa(`nhân viên, hai máy chủ trả lời như nhau: ${i} ${a}`, p === q2, `\n   cũ : …${p.slice(Math.max(0, j - 80), j + 160)}\n   mới: …${q2.slice(Math.max(0, j - 80), j + 160)}`); });
  const z = (await q("select (select count(*) from sponsor_records where record_type = 'leader')::int a, (select count(*) from sponsor_members where role = 'group_lead')::int b, (select count(distinct (data->>'l', data->>'c')) from sponsor_records where record_type = 'assignment')::int e, (select count(*) from sponsor_groups)::int d"))[0]; { const [t1, t2] = ['0913000071', '0913000072'], ma = (await q("select code from sponsor_codes where activated_at is null and revoked_at is null and recipient_phone = '' and expires_at > now() limit 2")).map((x) => x.code), kich = async (code, phone) => { const h = await moi({ action: 'mentor_afi_hold', code, phone }); return moi({ action: 'mentor_afi_act', code, phone, dev: 'may-thu-nghiem-000001', ve: h.ve || '', name: 'Thử Nguồn', cid: h.g?.cids?.[0] || '' }); }, up = (phone) => moi({ action: 'mentor_tk_up', phone, pk: pk('e'), dev: 'maynguon1', rev: 0, data: '{}', name: 'Thử Nguồn' });
    await up(t1); const a1 = await kich(ma[0], t1), a2 = await kich(ma[1], t2); await up(t2); const n = await q("select a.login_phone p, s.source s from students s join accounts a on a.id = s.account_id where a.login_phone in ('0913000071', '0913000072') order by 1"); dungLa('kích hoạt mã tài trợ trước hay sau khi tạo tài khoản: nguồn học viên là tài trợ', a1.ok && a2.ok && n.length === 2 && n.every((x) => x.s === 'tai-tro'), JSON.stringify([a1, a2, n]).slice(0, 600)); }
  dungLa('sponsor_members, sponsor_groups khớp sponsor_records', z.a > 5 && z.a === z.b && z.e === z.d && z.d > 5, JSON.stringify(z)); }

await c.end();
console.log(sai.length ? `\n${sai.length} chỗ lệch, ${dung} đúng.` : `\n✓ ${dung} phép so, không lệch.`);
process.exit(sai.length ? 1 : 0);
