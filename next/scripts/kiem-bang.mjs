/* Kiểm nâng cấp database: nâng từng phiên bản một và nâng một mạch phải ra cùng một cấu trúc, dữ liệu cũ còn nguyên, hỏng giữa chừng thì đứng ở phiên bản trước.
   TEST_DATABASE_URL=postgres://.../itts_test npm run kiem-bang        (XÓA SẠCH mọi bảng app_ trong database đó; tên phải kết thúc bằng _test) */
import { spawnSync } from 'node:child_process';
import { cpSync, mkdtempSync, readdirSync, writeFileSync, appendFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import pg from 'pg';
import { GOC } from './env.mjs';

const U = process.env.TEST_DATABASE_URL || ''; if (!/\/\w+_test(\?|$)/.test(U)) { console.error('Cần TEST_DATABASE_URL trỏ tới database thử có tên kết thúc bằng _test'); process.exit(1); }
const N = readdirSync(path.join(GOC, 'bang')).filter((x) => x.endsWith('.sql')).length, c = new pg.Client({ connectionString: U }); await c.connect(); await c.query('set client_min_messages = warning');
const chay = (...a) => { const env = { ...process.env, URL_DATABASE: U }; delete env.VERCEL_ENV; if (typeof a[0] === 'object') Object.assign(env, a.shift()); const r = spawnSync(process.execPath, [path.join(GOC, 'scripts/tao-bang.mjs'), ...a], { env, encoding: 'utf8' }); return { ma: r.status, ra: r.stdout + r.stderr }; };
const xoa = async () => { for (const { t } of (await c.query("select tablename t from pg_tables where schemaname = 'public' and starts_with(tablename, 'app_')")).rows) await c.query(`drop table if exists "${t}" cascade`); await c.query('drop sequence if exists app_content_drafts_v'); };
const hinh = async () => JSON.stringify([(await c.query("select table_name, column_name, data_type, is_nullable, column_default from information_schema.columns where table_schema = 'public' and starts_with(table_name, 'app_') order by 1, ordinal_position")).rows, (await c.query("select indexdef from pg_indexes where schemaname = 'public' and starts_with(tablename, 'app_') order by 1")).rows, (await c.query("select conrelid::regclass::text t, conname, pg_get_constraintdef(oid) d from pg_constraint where connamespace = 'public'::regnamespace order by 1, 2")).rows]);
let dung = 0, sai = 0; const la = (t, ok, x = '') => { if (ok) dung++; else { sai++; console.log('✗', t, String(x).slice(0, 400)); } };

await xoa(); await c.query('create table if not exists nguoi_la (id int)'); let r = chay(); la('database của ứng dụng khác thì dừng, không tạo gì', r.ma === 1 && /nguoi_la/.test(r.ra) && !(await c.query("select to_regclass('app_migrations') t")).rows[0].t, r.ra); await c.query('drop table nguoi_la');
r = chay('--xem'); la('database trống: --xem báo phiên bản 0, không tạo gì', /phiên bản 0/.test(r.ra) && !(await c.query("select to_regclass('app_migrations') t")).rows[0].t, r.ra);
r = chay(); la('nâng một mạch', r.ma === 0 && r.ra.includes(`Database ở phiên bản ${N}.`), r.ra); const H = await hinh(); r = chay(); la('chạy lại không đổi gì', r.ma === 0 && !r.ra.includes('Lên phiên bản') && (await hinh()) === H, r.ra);
await xoa();
for (let i = 1; i <= N; i++) { r = chay('--toi', String(i)); la('lên phiên bản ' + i, r.ma === 0 && r.ra.includes('Lên phiên bản ' + i) && !r.ra.includes('Lên phiên bản ' + (i + 1)), r.ra);
  if (i === 2) { await c.query("insert into app_courses (id, pos, exam, title, data, rev) values ('k1', 1, 'VSTEP', 'Khóa', '{\"s\":[]}', 1)"); await c.query("insert into app_lessons (course_id, id, pos, title, data, rev) values ('k1', 'b1', 1, 'Bài cũ', '{\"id\":\"b1\"}', 1), ('mat', 'b2', 1, 'Bài mồ côi', '{}', 1)"); } }
la('từng bước và một mạch ra cùng cấu trúc', (await hinh()) === H); const B = (await c.query('select id from app_lessons')).rows.map((x) => x.id).join(); la('nâng từ 2 lên 3: bài cũ còn, bài mồ côi được dọn', B === 'b1', B);
await c.query("delete from app_courses where id = 'k1'"); la('xóa khóa thì bài đi theo', !(await c.query('select 1 from app_lessons')).rows.length); la('bài của khóa không có thì database từ chối', await c.query("insert into app_lessons (course_id, id, pos, title, data, rev) values ('khong', 'b', 1, '', '{}', 1)").then(() => false, (e) => e.code === '23503'));
r = chay('--xem'); la('--xem liệt kê đủ', r.ra.includes(`phiên bản ${N}, mã nguồn có ${N}`), r.ra);
/* Bản sao thư mục bang/: phiên bản hỏng, file đã chạy bị sửa, mã nguồn cũ hơn database */
const T = mkdtempSync(path.join(tmpdir(), 'bang-')); cpSync(path.join(GOC, 'bang'), T, { recursive: true }); const E = { THU_MUC_BANG: T }, so = String(N + 1).padStart(3, '0');
r = chay({ ...E }, '--moi', 'thu_hong'); la('--moi tạo file kế tiếp', r.ma === 0 && readdirSync(T).includes(so + '_thu_hong.sql'), r.ra); writeFileSync(path.join(T, so + '_thu_hong.sql'), 'create table app_thu_hong (id int); select loi_o_day;');
r = chay({ ...E }); la('phiên bản hỏng thì không để lại gì', r.ma === 1 && /vẫn ở phiên bản trước/.test(r.ra) && (await hinh()) === H, r.ra); writeFileSync(path.join(T, so + '_thu_hong.sql'), 'create table app_thu_hong (id int);'); r = chay({ ...E }); la('sửa xong thì lên tiếp', r.ma === 0, r.ra);
r = chay(); la('mã nguồn cũ hơn database thì dừng', r.ma === 1 && /mới hơn mã nguồn/.test(r.ra), r.ra); appendFileSync(path.join(T, '001_nen_tang.sql'), '\n-- sửa'); r = chay({ ...E }); la('sửa file đã chạy thì dừng', r.ma === 1 && /bị sửa/.test(r.ra), r.ra);
await xoa(); chay(); await c.end(); console.log(sai ? `✗ ${sai} sai, ${dung} đúng` : `✓ Nâng cấp database: ${dung} mục kiểm đều đúng, ${N} phiên bản`); process.exitCode = sai ? 1 : 0;
