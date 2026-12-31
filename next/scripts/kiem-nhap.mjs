/* Kiểm việc chuyển dữ liệu: cho máy chủ cũ (mã .gs thật) có đủ loại dữ liệu, xuất như xuat-sheet.gs, nhập vào Postgres, rồi hỏi cả hai bên cùng câu và so.
   TEST_DATABASE_URL=postgres://.../nhap_test node scripts/kiem-nhap.mjs   (tên database kết thúc bằng _test; script XÓA SẠCH mọi bảng trong đó) */
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path';
import { GOC } from './env.mjs';
import { moTs } from './goi-ts.mjs';

const U = process.env.TEST_DATABASE_URL || ''; if (!/\/\w+_test(\?|$)/.test(U)) { console.error('Cần TEST_DATABASE_URL trỏ tới database thử có tên kết thúc bằng _test'); process.exit(1); }
const KEY = 'test-key-123'; Object.assign(process.env, { URL_DATABASE: U, MENTOR_KEY: KEY, DATA_KEY: '01'.repeat(32), ZOOM_SDK_KEY: 'gia', ZOOM_SDK_SECRET: 'gia', AFI_WEB_K: '' });
if (spawnSync(process.execPath, [path.join(GOC, 'scripts/tao-bang.mjs')], { stdio: 'inherit', env: process.env }).status) process.exit(1);
const cu = createRequire(import.meta.url)('../../scripts/may-chu-gia.js')();
const { nhap, soSanh, xuLy, db, pool } = await moTs("export * from './may-chu/nhap'; export { xuLy } from './may-chu'; export { db, pool } from './db';", 'kiem-nhap');
await db.query('truncate accounts, learning_records, profiles, orders, order_items, payments, payment_events, exam_registrations, homework, assistant_misses, content_reports, mentor_sessions, mentor_questions, mentor_issues, sponsor_records, sponsor_codes, sponsor_logs, mentors, mentor_rooms, referral_codes, referral_code_uses');
const g = (action, o) => { const t = Date.now(); while (Date.now() === t); return cu.post({ action, ...o }); } /* mỗi việc một mili giây riêng: hai lượt trùng giờ thì thứ tự hai bên không so được */, pk = (n) => n.repeat(64), may = { key: 'MT-THU-TEST-0001', cid: 'maymentor1' }, U1 = 'hocvien-thu-so-mot-0001', U2 = 'hocvien-thu-so-hai-0002', A = { phone: '0900000001', pk: pk('a'), dev: 'mayso1aaaa' };
g('mentor_tk_up', { ...A, rev: 0, data: JSON.stringify({ x: 'ă'.repeat(60000) }), name: '=Thử', what: 'VSTEP' }); g('mentor_tk_cap', { key: KEY, phone: A.phone, id: 'capthu001', kt: 'VSTEP', thang: 3, ngay: 2, ly: 'Thử', by: 'QT' }); g('mentor_tk_cap', { key: KEY, phone: '0900000009', id: 'capthu003', kt: 'APTIS', thang: 1 });
g('mentor_tk_up', { phone: '0900000002', pk: pk('b'), dev: 'mayso2bbbb', rev: 0, data: '{}' }); const tam = g('mentor_tk_reset', { key: KEY, phone: '0900000002' }).tam;
g('mentor_tk_maghi', { key: KEY, ma: 'ITTs', ten: 'Nhân viên', on: 1, max: 7, het: '', kt: 'VSTEP', thang: 1, mm: 1, ngay: 0, by: 'QT' }); g('mentor_tk_ma', { ...A, ma: 'itts' });
const T = 'tok' + 'x'.repeat(30); g('mentor_ord_new', { id: 'DON001', tok: T, phone: A.phone, total: 398000, ref: 'R1', name: 'Thử', what: 'VSTEP' }); g('mentor_ord_said', { id: 'DON001', tok: T }); g('mentor_ord_lack', { id: 'DON001', key: KEY, got: 1000 }); await new Promise((r) => setTimeout(r, 5)); g('mentor_ord_new', { id: 'DON002', tok: T, phone: A.phone, total: 1000 }); g('mentor_ord_off', { id: 'DON002', key: KEY, why: 'x', got: 500 }); g('mentor_ord_refund', { id: 'DON002', key: KEY });
g('mentor_thi_send', { uid: U1, id: 'thi1', o: { exam: 'VSTEP', month: '2027-02', weeks: [1], info: { fullName: 'Nguyễn Văn Thử', dob: '2000-01-02', idType: 'CCCD', idNo: '001200000001', phone: '0900000001' } } });
g('mentor_bai_send', { uid: U1, bsid: 'b1', tid: 't1', text: 'Bài', imgs: [Buffer.alloc(100000, 7).toString('base64'), 'aGVsbG8='] }); g('mentor_bai_recv', { uid: U1, bsid: 'b1', tid: 'd1' });
g('mentor_hoi_add', { o: { id: 'h1', q: 'Câu?', why: 'khong' } }); g('mentor_hoi_rpadd', { o: { id: 'r1', where: 'Buổi 1', path: [0, 'a'] } });
g('mentor_ask', { uid: U1, text: 'Câu hỏi thử', name: 'Thử' }); g('mentor_live', { ...may, room: 'auto', on: '1' }); g('mentor_join', { uid: U1, text: 'Vào hàng chờ', name: 'Thử' }); g('mentor_join', { uid: U2, text: 'Vào hàng chờ hai' }); g('mentor_issue', { ...may, text: 'Micro hỏng', kind: 'zoom', room: 'p1' });
const q0 = g('mentor_admin', { ...may, live: 'p1', zk: 'p1', zr: '1' }), e0 = (q0.state?.list || q0.list)[0]; g('mentor_next', { ...may, room: 'p1' }); g('mentor_enter', { uid: U1, id: e0.id }); g('mentor_finish', { ...may, id: e0.id, room: 'p1' }); g('mentor_turnnote', { ...may, id: e0.id, note: 'Riêng', rate: '4' }); g('mentor_credit', { key: KEY, id: e0.id, n: 1, why: 'x', by: 'QT' });
/* Đang bán thật: mua 1 ngày Mentor, đã dùng hôm nay, đã hỏi một câu thử. Chuyển sang database thì vẫn đúng quyền đó */
const M7 = { phone: '0900000007', pk: pk('7'), dev: 'mayso7gggg' }, U7 = 'hocvien-thu-so-bay-0007', ban = { slots: [{ from: '00:00', to: '23:59' }], days: [0, 1, 2, 3, 4, 5, 6], ban: 1 }; g('mentor_tk_up', { ...M7, rev: 0, data: '{}' });
g('mentor_ord_new', { id: 'DON007', tok: T, phone: '0900000070', acc: M7.phone, total: 1000, what: 'Mentor 1 ngày', items: JSON.stringify([{ k: 'mentorS', id: 'md:1', name: 'Mentor 1 ngày', n: 1, price: 1000 }]) }); g('mentor_ord_paid', { id: 'DON007', key: KEY }); g('mentor_cfg', { key: KEY, cfg: JSON.stringify(ban) });
const j7 = g('mentor_join', { ...M7, uid: U7, text: 'Có gói một ngày' }); g('mentor_callto', { key: KEY, cid: may.cid, live: 'p1', zk: 'p1', id: j7.id, room: 'p1' }); const v7 = g('mentor_enter', { uid: U7, id: j7.id }); g('mentor_finish', { key: KEY, id: j7.id, room: 'p1' }); const h7 = g('mentor_ask', { ...M7, uid: U7, text: 'Câu thử của em' });
if (!j7.ok || !v7.ok || !h7.ok) throw new Error('chuẩn bị ca quyền Mentor hỏng: ' + [j7.error, v7.error, h7.error]);
g('mentor_roomset', { key: KEY, room: 'p1', num: '81234567899', pw: 'abc' }); g('mentor_live', { ...may, room: 'p1', on: '0' });

cu.tt.ma({}); cu.tt.ma({ pct: 30 }); /* tài trợ: hai trường có sẵn, một trường thử, vài chục mã */

/* Xuất: giống xuatDuLieu, bỏ dòng tiêu đề */
const cai = { MENTOR_CFG: JSON.stringify({ slots: [{ from: '00:00', to: '23:59' }], days: [0, 1, 2, 3, 4, 5, 6] }), ROOM_p1: '81234567890|pw1', ROOM_p2: '81234567891|pw2', MENTOR_TEAM: JSON.stringify([{ id: 'm1', name: 'Mentor Thử', on: true, rooms: [], shifts: [] }]) };
const tep = () => JSON.parse(JSON.stringify({ luc: Date.now(), tab: Object.fromEntries(Object.entries(cu.sheets).map(([k, s]) => [k, s.rows.slice(1)])), prop: { AFI_GIU: 'dich', ...cai } }));
let hong = 0; const la = (t, ok, x = '') => { console.log(ok ? '✓' : '✗', t, ok ? '' : x); if (!ok) hong++; }, thuLoi = (f) => f.then(() => '', (e) => e.message);
const hu = tep(); hu.tab['Don hang'][1][11] = '{hỏng'; const l1 = await thuLoi(nhap(hu)); la('một dòng hỏng thì không ghi gì', /dòng 3/.test(l1) && !(await db.query('select 1 from accounts')).rows.length, l1);
for (const k of ['day', '']) { const x = tep(); x.prop.AFI_GIU = k; const e = await thuLoi(nhap(x)); la(`tài trợ: Sheet ${k ? 'còn giữ mã' : 'không giữ mã mà tab có dòng'} thì không nhập`, /AFI_DICH|không giữ mã/.test(e) && !(await db.query('select 1 from sponsor_codes')).rows.length, e); }
for (const x of await nhap(tep())) la(`${x.tab}: ${x.pg} dòng`, x.pg > 0 && x.pg === x.sheet, JSON.stringify(x));
la('nhập lần hai bị từ chối', /đã có dữ liệu/.test(await thuLoi(nhap(tep()))));
const moi = async (action, o) => { const p = { action }; for (const k in o) p[k] = String(o[k]); return JSON.parse(JSON.stringify(await xuLy(p))); };
const xep = (v) => (Array.isArray(v) ? v.map(xep) : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, xep(v[k])])) : v);
const bo = (r) => { const s = r.state || r; delete s.now; delete r.now; return JSON.stringify(xep(r)); };
{ const x = tep(), G = x.tab['Tai tro ma'], o = JSON.parse(G[0][11]); o.actAt = Date.now() + 1e6; G[0][11] = JSON.stringify(o); la('tài trợ: mã Sheet ghi sau lần chuyển thì báo', ((await soSanh(db, x))['Tai tro ma'] || []).join() === o.c + ' (Sheet mới hơn)' && !(await soSanh(db, tep()))['Tai tro ma']); }
{ const [x, y] = [g('mentor_afi_admin', { key: KEY }), await moi('mentor_afi_admin', { key: KEY })], gon = (r) => { delete r.now; return JSON.stringify(xep(r)); }; la('tài trợ: trang quản trị hai bên giống nhau', y.ok && x.clb.length > 6 && gon(x) === gon(y), y.error || '');
  const c = cu.sheets['Tai tro ma'].rows[1][0].slice(3); la('tài trợ: xem một mã hai bên giống nhau', JSON.stringify(xep(g('mentor_afi_look', { code: c }))) === JSON.stringify(xep(await moi('mentor_afi_look', { code: c })))); }
for (const [t, a, o] of [['tài khoản: đúng mật khẩu, đủ dữ liệu 60.000 chữ', 'mentor_tk_get', { ...A, rev: 0 }], ['lần cấp cho số chưa có tài khoản', 'mentor_tk_cap', { key: KEY, phone: '0900000009', xem: 1 }], ['đơn của học viên', 'mentor_ord_get', { id: 'DON001', tok: T }], ['danh sách đơn', 'mentor_ord_list', { key: KEY }],
  ['mã giới thiệu, ai đã dùng', 'mentor_tk_mads', { key: KEY }], ['đăng ký thi', 'mentor_thi_list', { key: KEY }], ['bài nộp', 'mentor_bai_my', { uid: U1 }], ['câu trợ lý chưa biết', 'mentor_hoi_list', { key: KEY }], ['phản ánh', 'mentor_hoi_rplist', { key: KEY }], ['lịch sử gặp Mentor', 'mentor_myhist', { uid: U1 }]]) { const x = bo(cu.post({ action: a, ...o })), y = bo(await moi(a, o)); la(t, x === y, '\n cũ  ' + x.slice(0, 300) + '\n mới ' + y.slice(0, 300)); }
await moi('mentor_cfg', { key: KEY, cfg: JSON.stringify(ban) }); { const r = await moi('mentor_ask', { ...M7, uid: U7, text: 'Câu thử thứ hai' }); la('quyền Mentor sau khi chuyển: ngày đã dùng, câu thử đã hỏi vẫn được tính', r.error === 'thu', r.error);
  const x = (await db.query("select (select count(*) from mentor_sessions s join accounts a on a.id = s.account_id and s.data->>'acc' = a.id::text where a.login_phone = $1 and s.data->>'uDay' is not null)::int a, (select count(*) from orders o join accounts a on a.id = o.account_id where o.code = 'DON007' and o.opened_at is null)::int b", [M7.phone])).rows[0]; la('lượt gặp, đơn nối đúng tài khoản', x.a === 1 && x.b === 1, JSON.stringify(x)); }
const kid = (await db.query("select code id from homework where entry_type = 't'")).rows[0].id; la('ảnh bài nộp', cu.post({ action: 'mentor_bai_img', uid: U1, id: kid, n: 0 }).img === (await moi('mentor_bai_img', { uid: U1, id: kid, n: 0 })).img);
la('số giấy tờ giải mã đúng', (await moi('mentor_thi_idno', { key: KEY, id: 'thi1' })).idNo === '001200000001');
const { createHash } = await import('node:crypto'); la('mật khẩu tạm vẫn dùng được', (await moi('mentor_tk_get', { phone: '0900000002', dev: 'maymoi3333', pk: createHash('sha256').update('itts-tk|0900000002|' + tam).digest('hex') })).tam === 1);
la('mật khẩu sai vẫn bị chặn', (await moi('mentor_tk_get', { ...A, pk: pk('c'), dev: 'maylacccc' })).error === 'pass');
g('mentor_ord_new', { id: 'DON009', tok: T, phone: A.phone, total: 5000 }); const s = await soSanh(db, tep()); la('so sánh lần hai chỉ ra dòng phát sinh', JSON.stringify(s) === '{"Don hang":["DON009"]}', JSON.stringify(s));
await pool().end(); console.log(hong ? `${hong} chỗ hỏng` : 'Chuyển dữ liệu: đạt'); process.exit(hong ? 1 : 0);
