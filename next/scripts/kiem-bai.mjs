/* Kiểm kho bài trong PostgreSQL: nhập từ file, tách ghép, nháp, hai người sửa trùng, xuất bản, dùng lại bản cũ, nguồn đổi sau khi đã sửa tay, gói học viên tải.
   TEST_DATABASE_URL=postgres://.../itts_test npm run kiem-bai        (tên database kết thúc bằng _test; script XÓA SẠCH mọi bảng trong đó) */
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import vm from 'node:vm';
import { GOC } from './env.mjs';
import { moTs } from './goi-ts.mjs';

const U = process.env.TEST_DATABASE_URL || ''; if (!/\/\w+_test(\?|$)/.test(U)) { console.error('Cần TEST_DATABASE_URL trỏ tới database thử có tên kết thúc bằng _test'); process.exit(1); }
Object.assign(process.env, { URL_DATABASE: U, MENTOR_KEY: 'khoa-kiem-123' }); if (spawnSync(process.execPath, [path.join(GOC, 'scripts/tao-bang.mjs')], { stdio: 'inherit' }).status) process.exit(1);
const T = await moTs("export * from './may-chu/don-vi'; export { docMuc, napNguon, layGoi, khungHien } from './may-chu/kho'; export { noiDung, banDangDung } from './may-chu/noi-dung'; export { db, pool } from './db';", 'kiem-bai');
let dung = 0; const sai = [], la = (t, ok, x) => { if (ok) dung++; else { sai.push(t); console.log('✗', t, x === undefined ? '' : JSON.stringify(x).slice(0, 300)); } }, J = JSON.stringify, sao = (v) => JSON.parse(J(v));
const goi = (act, p = {}) => T.noiDung({ action: 'noi_dung_' + act, key: 'khoa-kiem-123', ...Object.fromEntries(Object.entries(p).map(([k, v]) => [k, typeof v === 'object' ? J(v) : String(v)])) });
await T.db.query('truncate courses, lessons, lesson_parts, tests, questions, content_drafts, content_changes, content_packs, content_versions restart identity cascade');

/* Bài mẫu nhỏ, đủ kiểu: thứ tự khóa lạ, ký tự đặc biệt, trang có mảng con, đề có nhiều lớp */
const bai = (id, no, chu) => ({ no, id, title: 'Bài ' + no, z: 1, a: null, parts: [{ name: 'Phần 1', pages: [{ kind: 'mc', p: chu, opts: ['b', 'a'], a: 0 }, { p: '“Buổi 5” \u2028 <script>', kind: 'passage', qs: [{ kind: 'tf', a: true }], text: ['x'] }], tips: [] }, { pages: [], name: 'Trống' }], self: [] });
const de = (id, o) => ({ id, skill: 'reading', title: 'Đề ' + id, qs: [{ p: 'câu 1' }, { p: 'câu 2' }], passage: { text: ['đoạn'] }, ...o });
const K0 = () => ({ COURSES: [{ id: 'vstep-b1', exam: 'VSTEP', target: 'B1' }, { id: 'aptis-a2', exam: 'APTIS' }], COURSE_INFO: { 'vstep-b1': { from: 'A2' } }, SYLLABUS: { 'vstep-b1': [[1, 'Một'], [2, 'Hai']], 'aptis-a2': [] }, VSTEP_SESSIONS: [bai('v1', 1, 'mot'), bai('v2', 2, 'hai')], COURSE_SESSIONS: { 'aptis-a2': [bai('a1', 1, 'aptis')] },
  PRACTICE: [de('p1'), de('p2', { skill: 'mixed', blocks: [{ skill: 'reading', qs: [{ p: 'x' }] }, { skill: 'speaking', stages: [{ q: 'y' }] }] }), de('p3')], MOCKS: [{ id: 'm1', title: 'Thi', secs: [{ k: 'L', parts: [{ type: 'qt', qs: [{ p: 1 }] }, { type: 'sets', sets: [{ docs: [1], qs: [{}] }] }] }] }, { id: 'm2', L: { p1: [{ a: 1 }], p2: [], p3: [{ qs: [{}] }] }, R: [{ text: ['t'], qs: [{}, {}] }], W: [{}], S: [{}] }] });
const M0 = T.tach(K0());
la('ghép lại y nguyên', J(T.ghep(M0)) === J(K0()));
const r1 = await T.napNguon(sao(M0), { blob: '{"RULES":{"x":1}}' }); la('nhập lần đầu', r1.dau && r1.doi.length === Object.keys(M0).length, r1);
const khop = async (M) => { const D = await T.docMuc(T.db); return Object.keys({ ...M, ...D }).filter((u) => J(M[u]) !== J(D[u])); };
la('database khớp file', !(await khop(M0)).length, await khop(M0)); la('nhập lại không đổi gì', !(await T.napNguon(sao(M0), {})).doi.length);

/* Quyền, dữ liệu hỏng */
la('sai khóa bị từ chối', (await T.noiDung({ action: 'noi_dung_nhap_luu', key: 'sai', muc: '[]' })).error === 'key'); la('không khóa thì không đọc được nháp', (await T.noiDung({ action: 'noi_dung_nhap' })).error === 'key');
const luu = (muc, by = 'Lan', rev = 1) => goi('nhap_luu', { muc, by, rev });
for (const [t, x] of [['bài thiếu phần', { u: 'bai:vstep-b1:v1', data: { id: 'v1' } }], ['mã không khớp', { u: 'bai:vstep-b1:v1', data: bai('v9', 1, '') }], ['đề hỏng', { u: 'thi:m1', data: { id: 'm1', secs: [{}] } }], ['xóa thứ tự', { u: 'tt:de', data: null }], ['mục lạ', { u: 'gia:x', data: {} }]]) la('từ chối ' + t, (await luu([x])).error === 'data', x.u);

/* Nháp chung, sửa trùng */
const v1b = bai('v1', 1, 'mot da sua'), L1 = await luu([{ u: 'bai:vstep-b1:v1', v: 0, data: v1b }]); la('lưu nháp', L1.ok && L1.kq[0].v > 0, L1);
const M1 = await luu([{ u: 'bai:vstep-b1:v1', v: 0, data: bai('v1', 1, 'Minh') }], 'Minh'); la('người khác sửa trùng thì báo', M1.kq[0].dung === 1 && M1.kq[0].by === 'Lan', M1); la('không đè nháp cũ', J((await goi('nhap')).list[0].data) === J(v1b));
la('học viên chưa thấy nháp', !(await T.layGoi('vstep-b1', 1, false)).js.includes('da sua'));
await luu([{ u: 'de:p1', v: 0, data: null }, { u: 'bai:aptis-a2:a2', v: 0, data: bai('a2', 2, 'moi them') }]); await luu([{ u: 'khoa:aptis-a2', v: 0, data: { c: { id: 'aptis-a2', exam: 'APTIS', title: 'Của Minh' }, s: [] } }], 'Minh');

/* Xuất bản phần đã chọn */
const idBai = async () => (await T.db.query("select l.id from lessons l join courses k on k.id = l.course_id where k.code = 'vstep-b1' and l.code = 'v1'")).rows[0].id, id0 = await idBai();
const X = await goi('xuat', { data: { RULES: { x: 2 }, PRACTICE: [1] }, goc: 1, muc: ['bai:vstep-b1:v1', 'de:p1', 'bai:aptis-a2:a2'], by: 'Lan', note: 'thử' }); la('xuất bản', X.ok && X.id === 2 && X.doi.length === 3, X);
la('nháp chưa chọn còn nguyên', (await goi('nhap')).list.map((x) => x.u).join() === 'khoa:aptis-a2'); la('bài, đề không lẫn vào bản nội dung khác', !(await T.db.query('select data::text d from content_versions where version_number = 2')).rows[0].d.includes('PRACTICE'));
const D2 = await T.docMuc(T.db); la('sửa bài thì id trong database giữ nguyên', (await idBai()) === id0); la('đổi đúng 3 mục', J(D2['bai:vstep-b1:v1']) === J(v1b) && !('de:p1' in D2) && 'bai:aptis-a2:a2' in D2 && D2['tt:bai:aptis-a2'].join() === 'a1,a2' && D2['tt:de'].join() === 'p2,p3', D2['tt:de']);
la('máy còn mở bản cũ thì không đè mục vừa xuất bản', (await luu([{ u: 'bai:vstep-b1:v1', v: 0, data: bai('v1', 1, 'cu') }], 'Minh', 1)).kq[0].xb === 1);
la('bản nội dung khác vừa đổi thì báo', (await goi('xuat', { data: { RULES: { x: 3 } }, goc: 1, muc: [] })).error === 'new');

/* Gói học viên: khung và nội dung khớp nhau, chữ Buổi đổi thành Bài học, không vỡ khi có ký tự lạ */
const js = await T.banDangDung(), w = { App: {} }; w.window = w; vm.runInNewContext(js.js, w); const B = w.ITTS_BAI; la('khung đủ khóa, đề', B.rev === 2 && B.khung['aptis-a2'].length === 2 && B.the.P.length === 2 && B.the.M.length === 2 && B.goi['vstep-b1'] === 2, B.goi);
let den; const w2 = { App: { sessionsArrive: (c, v) => { den = [c, v]; } } }; w2.window = w2; const g = await T.layGoi('vstep-b1', B.goi['vstep-b1'], false); vm.runInNewContext(g.js, w2); la('gói bài đúng nội dung mới', g.dung && den[1][0].parts[0].pages[0].p === 'mot da sua' && den[1][0].parts[0].pages[1].p.includes('Bài học 5'), den && den[1][0]);
la('khung khớp gói', B.mo(sao(B.khung['vstep-b1'])).every((s, i) => s.parts.every((p, k) => p.pages.length === den[1][i].parts[k].pages.length))); la('gói bản cũ vẫn trả', (await T.layGoi('vstep-b1', 1, false)).dung); la('khóa lạ thì không có gói', !(await T.layGoi('khong-co', 1, false)));

/* Nguồn (OLMS) đổi: mục chưa đụng thì nhận, mục đã sửa tay hay đang có nháp thì giữ */
const M2 = sao(M0); M2['bai:vstep-b1:v1'] = bai('v1', 1, 'OLMS moi'); M2['bai:vstep-b1:v2'] = bai('v2', 2, 'OLMS moi'); M2['khoa:aptis-a2'].c.title = 'OLMS'; const n2 = await T.napNguon(M2, {});
la('nguồn đổi: chỉ nhận mục chưa sửa tay', n2.doi.join() === 'bai:vstep-b1:v2' && n2.giu.includes('bai:vstep-b1:v1') && n2.giu.includes('khoa:aptis-a2'), n2); const D3 = await T.docMuc(T.db); la('bản sửa tay còn nguyên', J(D3['bai:vstep-b1:v1']) === J(v1b)); la('đề đã xóa không mọc lại', !('de:p1' in D3));
la('trang Kho mở được', (await goi('kho')).khoa.length === 2); la('nhập lần nữa không đổi gì', !(await T.napNguon(sao(M2), {})).doi.length);

/* Dùng lại bản cũ, lịch sử, tìm */
const su = await goi('su', { u: 'bai:vstep-b1:v1' }); la('lịch sử một mục', su.list.length === 1 && su.list[0].by === 'Lan', su); const s2 = await goi('su_lay', { id: su.list[0].id, by: 'Lan' }); la('lấy bản trước vào nháp', s2.ok && J((await goi('nhap')).list.find((x) => x.u === 'bai:vstep-b1:v1').data) === J(M0['bai:vstep-b1:v1']));
const t = await goi('tim', { q: 'MOT DA' }); la('tìm câu không phân biệt hoa thường', t.list.length === 1 && t.list[0].bai === 'v1', t); la('tìm ký tự đặc biệt không ra hết kho', !(await goi('tim', { q: '%%' })).list.length);
const lai = await goi('lai', { id: 1, by: 'Lan', bai: 1 }); la('dùng lại bản đầu', lai.ok, lai); la('mọi mục về đúng như đầu, đúng thứ tự', !(await khop(M0)).length, await khop(M0)); la('nháp vẫn còn khi dùng lại bản cũ', (await goi('nhap')).list.length === 2);
/* Người duyệt bắt được 25/12/2026 */
const nh = (await goi('nhap')).list.find((x) => x.u === 'bai:vstep-b1:v1'); await luu([{ u: nh.u, v: nh.v, data: bai('v1', 1, 'Minh sua tiep') }], 'Minh', 99);
const x5 = await goi('xuat', { data: {}, muc: [{ u: nh.u, v: nh.v }], de: 1 }); la('nháp vừa bị người khác sửa tiếp thì không xuất bản nhầm', x5.error === 'cu' && x5.by === 'Minh', x5);
const v5 = (await goi('nhap')).list.find((x) => x.u === nh.u).v, x6 = await goi('xuat', { data: { GIA: 1 }, muc: [{ u: nh.u, v: v5 }], de: 1, by: 'Minh' }); la('đúng bản đang thấy thì xuất bản', x6.ok && x6.doi.join() === nh.u, x6);
const x7 = await goi('xuat', { data: { GIA: 2 }, muc: [], de: 1 }), xem = await goi('lai', { id: lai.id, xem: 1 }); la('xem trước bài sẽ bị lùi', xem.ok && xem.muc.join() === nh.u && !xem.giong, xem);
await goi('lai', { id: lai.id }); la('dùng lại bản cũ mặc định không đụng bài học', J((await T.docMuc(T.db))[nh.u]).includes('Minh sua tiep')); await goi('lai', { id: lai.id, bai: 1 }); la('chọn lùi cả bài thì lùi', !(await khop(M0)).length);
const sua5 = JSON.parse((await T.db.query("select content body from content_packs where name = 'khung' order by version_number desc limit 1")).rows[0].body).sua; la('về đúng bản nguồn thì không còn nhãn sửa tay', !sua5.includes('aptis-a2:a1') && x7.ok, sua5);
for (const u of ['bai:vstep-b1:x y', 'de:a<b', 'khoa:goc-a', 'bai:a:b:c']) la('từ chối mã lạ ' + u, (await luu([{ u, data: bai(u.split(':')[2], 9, '') }])).error === 'data');
await luu([{ u: 'bai:khong-co:x1', v: 0, data: bai('x1', 1, '') }]); la('bài của khóa chưa có thì không xuất bản', (await goi('xuat', { data: {}, muc: ['bai:khong-co:x1'], de: 1 })).error === 'mo'); await luu([{ u: 'bai:khong-co:x1', bo: 1, de: 1 }]);
await luu([{ u: 'bai:aptis-a2:a1', v: 0, data: null, de: 1 }], 'Lan', 99); await goi('xuat', { data: {}, muc: ['bai:aptis-a2:a1'], de: 1 }); la('khóa hết bài vẫn có gói rỗng', (await T.layGoi('aptis-a2', 999, false)).js.includes('[]')); await goi('lai', { id: lai.id, bai: 1 });
await luu([{ u: 'khoa:aptis-a2', v: 0, data: null, de: 1 }], 'Lan', 99); await goi('xuat', { data: {}, muc: ['khoa:aptis-a2'], de: 1 }); const D8 = await T.docMuc(T.db); la('xóa khóa thì bài theo khóa', !Object.keys(D8).some((u) => u.includes('aptis-a2')) && !(await T.layGoi('aptis-a2', 999, false))); await goi('lai', { id: lai.id, bai: 1 }); la('lấy lại khóa đã xóa đủ bài', !(await khop(M0)).length, await khop(M0));
/* OLMS sau khi bỏ bài khỏi mã nguồn: khóa đọc từ mã nguồn, đã sửa trong admin thì phải giữ */
await luu([{ u: 'khoa:vstep-b1', v: 0, data: { ...M0['khoa:vstep-b1'], c: { ...M0['khoa:vstep-b1'].c, title: 'Sửa tay' } }, de: 1 }], 'Lan', 99); await goi('xuat', { data: {}, muc: ['khoa:vstep-b1'], de: 1 });
const lay = { ...(await T.docMuc(T.db)), 'khoa:vstep-b1': M0['khoa:vstep-b1'] }, moc9 = Object.fromEntries(Object.keys(lay).map((u) => [u, T.bam(lay[u])])), sau9 = { ...lay, 'bai:vstep-b1:v2': bai('v2', 2, 'OLMS dot 2') }, n9 = await T.napNguon(sau9, { moc: moc9 }); la('OLMS không đè khóa sửa tay', n9.doi.join() === 'bai:vstep-b1:v2' && (await T.docMuc(T.db))['khoa:vstep-b1'].c.title === 'Sửa tay', n9); await goi('lai', { id: lai.id, bai: 1 });
la('hai lần xuất bản cùng lúc xếp hàng', (await Promise.all([goi('xuat', { data: {}, muc: [], de: 1 }), goi('xuat', { data: {}, muc: ['khoa:aptis-a2'], de: 1 })])).every((x) => x.ok));
for (let i = 0; i < 52; i++) await goi('xuat', { data: { RULES: { i } }, muc: [], de: 1 }); la('giữ 50 bản gần nhất, bài học còn nguyên', (await goi('list')).list.length === 50 && Object.keys(await T.docMuc(T.db)).length === Object.keys(M0).length);
/* Không còn bảng content_sources: sửa tay, xóa, xếp lại nhận bằng updated_by và lịch sử. Sau 52 lần xuất bản ở trên lịch sử cũ đã dọn */
await goi('lai', { id: (await goi('list')).list[0].id }); await T.napNguon(sao(M0), {}); la('giống bản nguồn thì hết là sửa tay', !(await T.db.query("select 1 from lessons where updated_by <> 'nguon' union all select 1 from tests where updated_by <> 'nguon'")).rows.length);
await luu([{ u: 'bai:vstep-b1:v1', v: 0, data: v1b, de: 1 }, { u: 'de:p1', v: 0, data: null, de: 1 }, { u: 'tt:bai:vstep-b1', v: 0, data: ['v2', 'v1'], de: 1 }], '', 99); await goi('xuat', { data: {}, muc: ['bai:vstep-b1:v1', 'de:p1', 'tt:bai:vstep-b1'], de: 1, by: '' });
for (let i = 0; i < 52; i++) await goi('xuat', { data: { RULES: { i } }, muc: [], de: 1 });
const K10 = K0(); K10.VSTEP_SESSIONS = [bai('v1', 1, 'nguon moi'), bai('v2', 2, 'nguon moi'), bai('v3', 3, 'nguon them')]; K10.PRACTICE[0].title = 'nguồn đổi đề đã xóa'; K10.PRACTICE.push(de('p9')); const M10 = T.tach(K10), t10 = await T.napNguon(sao(M10), { thu: true }), n10 = await T.napNguon(sao(M10), {}), D10 = await T.docMuc(T.db);
la('sau 52 lần xuất bản: bài sửa tay còn nguyên', J(D10['bai:vstep-b1:v1']) === J(v1b)); la('đề đã xóa trong admin không mọc lại', !('de:p1' in D10) && n10.giu.includes('de:p1'), n10); la('thứ tự đã xếp trong admin giữ nguyên, bài mới nằm cuối', D10['tt:bai:vstep-b1'].join() === 'v2,v1,v3', D10['tt:bai:vstep-b1']);
la('bài chưa ai sửa nhận bản nguồn, đề mới vào kho', J(D10['bai:vstep-b1:v2']) === J(M10['bai:vstep-b1:v2']) && 'de:p9' in D10); la('tính thử không ghi, kết quả như chạy thật', J(t10.doi) === J(n10.doi) && !t10.id); la('khung ghi đúng bài sửa tay', J(JSON.parse((await T.db.query("select content body from content_packs where name = 'khung' order by version_number desc limit 1")).rows[0].body).sua) === J(['vstep-b1:v1']));
la('vẫn chỉ hiện 50 bản', (await goi('list')).list.length === 50); la('nhập lại lần nữa: đứng yên', !(await T.napNguon(sao(M10), {})).doi.length);
await luu([{ u: 'khoa:aptis-a2', v: 0, data: null, de: 1 }, { u: 'de:p2', v: 0, data: null, de: 1 }], 'Lan', 99); await goi('xuat', { data: {}, muc: ['khoa:aptis-a2', 'de:p2'], de: 1, by: 'Tự động' });
const K11 = sao(K10); K11.COURSE_SESSIONS['aptis-a2'].push(bai('a7', 7, 'moi')); const n11 = await T.napNguon(T.tach(K11), {}); la('khóa đã xóa: không mọc lại, không hỏng, không sinh bản rỗng', !n11.doi.length && !n11.id && n11.giu.includes('bai:aptis-a2:a7') && n11.giu.includes('de:p2'), n11);
/* Khôi phục từ file sao lưu: không biết mục nào từng sửa tay nên giữ hết */
await T.db.query('truncate courses, lessons, lesson_parts, tests, questions, content_drafts, content_changes, content_packs, content_versions restart identity cascade'); await T.napNguon(sao(D10), { by: 'Khôi phục' }); la('khôi phục rồi nhập từ file: không đè bài, đề nào', !(await T.napNguon(sao(M10), {})).doi.some((u) => u in D10 && !u.startsWith('tt:')) && J((await T.docMuc(T.db))['bai:vstep-b1:v1']) === J(v1b));
/* Đề demo đã thay bằng đề OLMS: file bỏ thì lúc nạp dọn khỏi database, trừ đề đã sửa tay hoặc đang có nháp; TOEIC và kết quả học viên không đụng */
await T.db.query('truncate accounts, courses, lessons, lesson_parts, tests, questions, content_drafts, content_changes, content_packs, content_versions restart identity cascade');
{ const thi = (id) => K0().MOCKS && K0().MOCKS[0] ? { ...K0().MOCKS[0], id } : { id, title: id, secs: [] }; const K = K0(); K.PRACTICE = ['reading-1', 'reading-2', 'reading-3', 'mix-vstep-b1-1', 'mix-toeic-450-1'].map((i) => de(i)); K.MOCKS = ['mock-1', 'mock-aptis-b1', 'mock-toeic-1'].map((i) => thi(i)); await T.napNguon(T.tach(K), {});
  await luu([{ u: 'de:reading-2', v: 0, data: de('reading-2', { title: 'Lan sửa' }), de: 1 }], 'Lan', 99); await goi('xuat', { data: {}, muc: ['de:reading-2'], de: 1, by: 'Lan' }); await luu([{ u: 'de:reading-3', v: 0, data: de('reading-3', { title: 'nháp' }), de: 1 }], 'Lan', 99);
  const hv = (await T.db.query('select count(*)::int n from learning_records')).rows[0].n, M = sao(K); M.PRACTICE = [de('mix-toeic-450-1')]; M.MOCKS = [thi('mock-olms-v01'), thi('mock-toeic-1')]; const T1 = T.tach(M), thu = await T.napNguon(sao(T1), { bo: T.DE_BO, thu: true }), r = await T.napNguon(sao(T1), { bo: T.DE_BO }), D = await T.docMuc(T.db), con = Object.keys(D).filter((u) => /^(de|thi):/.test(u)).sort().join();
  la('dọn đề demo: chỉ còn đề mới, TOEIC, đề sửa tay, đề có nháp', con === 'de:mix-toeic-450-1,de:reading-2,de:reading-3,thi:mock-olms-v01,thi:mock-toeic-1', con); la('dọn đề demo: báo đúng đề để lại', r.boGiu.sort().join() === 'de:reading-2,de:reading-3' && r.bo.length === 4 && J(thu.bo) === J(r.bo), r);
  const goiDe = (await T.db.query("select content body from content_packs where name = 'de' order by version_number desc limit 1")).rows[0].body; la('gói đề học viên tải không còn đề demo', !/"mock-1"|"reading-1"|mix-vstep/.test(goiDe) && /mock-olms-v01/.test(goiDe) && /mix-toeic-450-1/.test(goiDe));
  la('không đụng kết quả học viên', (await T.db.query('select count(*)::int n from learning_records')).rows[0].n === hv); la('nạp lại: đứng yên', !(await T.napNguon(sao(T1), { bo: T.DE_BO })).doi.length); }
console.log(sai.length ? `✗ ${sai.length} sai, ${dung} đúng` : `✓ Kho bài: ${dung} mục kiểm đều đúng`); process.exitCode = sai.length ? 1 : 0; await T.pool().end();
