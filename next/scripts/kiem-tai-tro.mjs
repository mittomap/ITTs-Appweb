/* Tài trợ thành viên trên PostgreSQL: chạy đúng bộ ca của bản Google Sheet (scripts/tai-tro-ca.js), rồi kiểm phần riêng của database.
   TEST_DATABASE_URL=postgres://.../itts_test npm run kiem-tai-tro   (tên database kết thúc bằng _test; script XÓA SẠCH ba bảng sponsor_*) */
import { createHash, randomBytes } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path';
import { GOC } from './env.mjs';
import { moTs } from './goi-ts.mjs';

const U = process.env.TEST_DATABASE_URL || ''; if (!/\/\w+_test(\?|$)/.test(U)) { console.error('Cần TEST_DATABASE_URL trỏ tới database thử có tên kết thúc bằng _test'); process.exit(1); }
const KEY = 'test-key-123', S = 'http://127.0.0.1:9/sheet'; Object.assign(process.env, { URL_DATABASE: U, MENTOR_KEY: KEY, DATA_KEY: '01'.repeat(32), SHEET_API: S });
if (spawnSync(process.execPath, [path.join(GOC, 'scripts/tao-bang.mjs')], { stdio: 'inherit', env: process.env }).status) process.exit(1);
const { xuLy, db, pool, quenTaiTro, afiLuat } = await moTs("export { xuLy } from './may-chu'; export { db, pool } from './db'; export { quenTaiTro } from './may-chu/tai-tro'; export { default as afiLuat } from '../.goi/afi-luat.mjs';", 'kiem-tai-tro');
const ca = createRequire(import.meta.url)('../../scripts/tai-tro-ca.js'), q = async (s, v) => (await db.query(s, v)).rows, goi = async (o) => JSON.parse(JSON.stringify(await xuLy({ ...o })));
let hong = 0, dung = 0; const la = (t, ok, x = '') => { console.log(ok ? '  ✓' : '  ✗', t, ok ? '' : JSON.stringify(x).slice(0, 500)); if (ok) dung++; else hong++; };
await db.query('truncate sponsor_records, sponsor_codes, sponsor_logs cascade');

/* Chưa giữ mã: chuyển tiếp về Sheet, không tự tạo mã, không gọi vòng */
const that = globalThis.fetch, nhan = []; globalThis.fetch = async (u, o) => { if (String(u) !== S) throw new Error('gọi lạ: ' + u); nhan.push(Object.fromEntries(o.body)); return new Response('{"ok":true,"tuSheet":1}'); };
let r = await goi({ action: 'mentor_afi_look', code: 'ABCD2345', key: 'x', _ip: '1.1.1.1' }); la('chưa có dữ liệu: hỏi bản Sheet, không gửi mật khẩu', r.tuSheet === 1 && nhan.length === 1 && nhan[0].action === 'mentor_afi_look' && !nhan[0].key && !nhan[0]._ip, nhan);
r = await goi({ action: 'mentor_afi_look', code: 'ABCD2345', qua: '1' }); la('Sheet cũng chưa giữ mã: dừng, không gọi vòng', r.error === 'net' && nhan.length === 1, r);
r = await goi({ action: 'mentor_afi_admin', key: KEY }); la('quản trị ở bản chưa giữ mã: báo chưa dùng được', r.error === 'old', r); la('không tạo dòng nào', !(await q('select 1 from sponsor_records')).length);
globalThis.fetch = that;

await db.query("insert into sponsor_records (record_type, code, data) values ('setting', 'nhap', '{\"luc\":1}')");
const L = afiLuat({ sha: (s) => createHash('sha256').update(s, 'utf8').digest('hex'), rnd: () => [...randomBytes(32)] });
const kq = await ca({ KEY, goi, doc: async () => (await q('select data from sponsor_codes order by sort_order')).map((x) => x.data), saoLuu: async () => (await q("select 1 from sponsor_logs where action = 'sao-luu'")).length > 0, quen: quenTaiTro,
  sua: async (code, o) => { const x = (await q('select data from sponsor_codes where code = $1', [code]))[0].data; await db.query('update sponsor_codes set data = $2 where code = $1', [code, JSON.stringify(Object.assign(x, o))]); },
  lui: async (k, n) => { const x = (await q("select data from sponsor_records where record_type = 'setting' and code = $1", [k]))[0].data; await db.query("update sponsor_records set data = $2 where record_type = 'setting' and code = $1", [k, JSON.stringify(x - n)]); } }, L);
dung += kq.n; hong += kq.bad;
const G = await q("select c.*, p.code p, k.code cl, l.code l from sponsor_codes c left join sponsor_records p on p.id = c.campaign_id left join sponsor_records k on k.id = c.club_id left join sponsor_records l on l.id = c.leader_id");
la('cột khớp nội dung', G.length > 50 && G.every((x) => x.code === x.data.c && x.p === x.data.p && x.cl === x.data.cl && x.l === (x.data.o || x.data.l) && x.recipient_phone === (x.data.ph || '') && !!x.activated_at === !!x.data.actAt && !!x.revoked_at === !!x.data.offAt), G.filter((x) => x.p !== x.data.p || x.cl !== x.data.cl || x.l !== (x.data.o || x.data.l)).slice(0, 2));
const mot = async (i) => goi({ action: 'mentor_afi_truong', key: KEY, v: JSON.stringify({ name: 'Trường ' + i }) }), n0 = (await q("select count(*)::int n from sponsor_records where record_type = 'school'"))[0].n;
await Promise.all([1, 2, 3, 4, 5, 6].map(mot)); la('sáu việc ghi cùng lúc: không mất việc nào', (await q("select count(*)::int n from sponsor_records where record_type = 'school'"))[0].n === n0 + 6);
console.log(hong ? `LỖI: ${hong} chỗ sai` : `Tài trợ thành viên trên PostgreSQL: ${dung} nhóm đều đạt`); await pool().end(); process.exit(hong ? 1 : 0);
