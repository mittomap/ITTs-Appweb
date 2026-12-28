/* Phiên bản database. Mỗi lần đổi bảng là một file bang/<số>_<tên>.sql, chạy lần lượt theo số bằng node-pg-migrate, chung một giao dịch: hỏng ở đâu thì database đứng nguyên như trước khi chạy.
   npm run tao-bang                     nâng lên phiên bản mới nhất (Vercel tự gọi khi triển khai bản chính); chạy lại nhiều lần không sao
   npm run tao-bang -- --xem            đang ở phiên bản nào, còn phiên bản nào chưa chạy; không đổi gì
   npm run tao-bang -- --toi 2          chỉ nâng tới phiên bản 2 (để thử từng bước)
   npm run tao-bang -- --moi them_diem  tạo sẵn file cho phiên bản kế tiếp
   Cần URL_DATABASE (trừ --moi). File đã chạy thì không sửa nữa: muốn đổi hay quay lại thì thêm phiên bản mới. */
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { runner } from 'node-pg-migrate';
import pg from 'pg';
import { GOC, sslDb, urlDb } from './env.mjs';

const lay = (k) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] || '' : undefined; }, dung = (m) => { console.error('✗', m); process.exit(1); };
const thuMuc = process.env.THU_MUC_BANG || path.join(GOC, 'bang'), F = readdirSync(thuMuc).filter((x) => /^\d{3}_.*\.sql$/.test(x)).sort().map((name) => ({ name, ten: name.slice(0, -4), so: +name.slice(0, 3) }));
F.forEach((f, i) => { if (f.so !== i + 1) dung(`Số phiên bản phải liền nhau: chờ ${i + 1}, gặp ${f.name}`); });

const moi = lay('--moi'), toi = lay('--toi'), xem = process.argv.includes('--xem');
if (moi !== undefined) {
  if (!/^[a-z0-9_]{3,40}$/.test(moi)) dung('Tên phiên bản: chữ thường không dấu, số, gạch dưới. Ví dụ: npm run tao-bang -- --moi them_diem');
  const so = F.length + 1, f = path.join(thuMuc, String(so).padStart(3, '0') + '_' + moi + '.sql'); writeFileSync(f, `-- Phiên bản ${so}: đổi gì, vì sao.\n-- Tên bảng, tên cột: tiếng Anh, theo quy ước ở đầu 009_dat_ten.sql; bảng, cột nào thêm cũng kèm comment on.\n-- Chỉ thêm bảng, thêm cột có giá trị mặc định: bản app cũ vẫn chạy trong lúc triển khai. Bỏ cột thì để phiên bản sau, khi app đã thôi dùng.\n`, { flag: 'wx' }); console.log('Đã tạo', path.relative(process.cwd(), f)); process.exit(0);
}
const den = toi === undefined ? F.length : +toi; if (!Number.isInteger(den) || den < 1 || den > F.length) dung(`--toi nhận số từ 1 tới ${F.length}`);

/* Bản thử của Vercel (Preview) không tự sửa bảng: lỡ dùng chung database với bản chính thì bản chính hỏng */
if (!xem && process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production') { console.log('Bản thử: bỏ qua tạo bảng. Cần thì chạy tay npm run tao-bang với database thử.'); process.exit(0); }
const u = urlDb(); if (!u) dung('Chưa đặt URL_DATABASE');
/* Sổ "đã chạy file nào" do node-pg-migrate tự giữ ở migrations.pgmigrations, ngoài schema public nên không lẫn với bảng của app.
   Database nâng cấp từ trước 28/12/2026 có sổ cũ (app_migrations): chép sang một lần, các phiên bản đã chạy không chạy lại */
const SO = 'migrations.pgmigrations', im = () => {};
/* Khóa chống hai lượt cùng chạy của node-pg-migrate theo kết nối: qua bộ gom kết nối của Neon thì không giữ được, nên nối thẳng */
const c = new pg.Client({ connectionString: u.replace(/(@ep-[\w-]+?)-pooler\./, '$1.'), ssl: sslDb(u), connectionTimeoutMillis: 10000 });
const hoi = async (s, v) => (await c.query(s, v)).rows, co = async (t) => (await hoi('select to_regclass($1) t', [t]))[0].t !== null;
const soCu = async () => { for (const [t, at] of [['public.schema_migrations', 'applied_at'], ['public.app_migrations', 'at']]) if (await co(t)) return hoi(`select replace(name, '.sql', '') name, ${at} as at from ${t} order by name`); return []; };
const daChay = async () => ((await co(SO)) ? hoi(`select name, run_on at time zone 'UTC' as at from ${SO} order by id`) : soCu());
try {
  await c.connect(); await c.query("set lock_timeout = '60s'; set timezone = 'UTC'"); /* lượt khác đang nâng cấp, hoặc bảng đang bận: chờ tối đa một phút rồi báo lỗi */
  if (!xem) await c.query("select pg_advisory_lock(hashtextextended('itts-app|tao-bang', 0))"); /* hai lần triển khai cùng lúc thì chạy lần lượt; ngắt kết nối là nhả */
  const D0 = await daChay(), la = D0.filter((x) => !F.some((f) => f.ten === x.name));
  if (xem) {
    console.log(`Database đang ở phiên bản ${D0.length}, mã nguồn có ${F.length} phiên bản.`);
    F.forEach((f) => { const x = D0.find((y) => y.name === f.ten); console.log(x ? '✓' : '○', f.name, x ? `${x.at.toISOString().slice(0, 16).replace('T', ' ')} UTC` : 'chưa chạy'); });
  }
  if (la.length) throw new Error(`Database mới hơn mã nguồn (có ${la.map((x) => x.name).join(', ')}). Lấy mã mới nhất rồi chạy lại`);
  if (!xem) {
    const bang = (await hoi("select tablename n from pg_tables where schemaname = 'public' order by 1")).map((x) => x.n);
    /* Lần đầu: database phải trống. Gắn nhầm database của ứng dụng khác thì dừng, không trộn bảng */
    if (!D0.length && bang.length) throw new Error(`Database này đang có ${bang.length} bảng của ứng dụng khác (${bang.slice(0, 8).join(', ')}). App cần một database trống riêng`);
    /* Sổ còn mà bảng của app mất (khôi phục thiếu): dừng, không báo là đã đủ phiên bản */
    if (D0.length && !bang.some((x) => /^(app_)?accounts$/.test(x))) throw new Error(`Sổ nâng cấp ghi phiên bản ${D0.length} nhưng không thấy bảng của app. Khôi phục lại từ bản sao của Neon, lấy cả schema public và migrations`);
    if (D0.length && !(await co(SO))) {
      await c.query('begin'); await c.query('create schema if not exists migrations'); await c.query(`create table ${SO} (id serial primary key, name varchar(255) not null, run_on timestamp not null)`); /* đúng dạng node-pg-migrate tự tạo */
      for (const x of D0) await c.query(`insert into ${SO} (name, run_on) values ($1, $2::timestamptz at time zone 'UTC')`, [x.name, x.at]);
      await c.query('commit'); console.log(`Đã chép sổ cũ: ${D0.length} phiên bản đã chạy, không chạy lại.`);
    }
    if (den > D0.length) {
      /* Mọi file còn thiếu chạy chung một giao dịch: hỏng ở đâu thì database đứng nguyên như trước khi chạy, app đang chạy không bị ảnh hưởng */
      const R = await runner({ dbClient: c, dir: thuMuc, ignorePattern: '(?!\\d{3}_.*\\.sql$).*', direction: 'up', count: den - D0.length, migrationsSchema: 'migrations', createMigrationsSchema: true, migrationsTable: 'pgmigrations', singleTransaction: true, advisoryLockMode: 'wait', logger: { info: im, warn: im, debug: im, error: im } })
        .catch((e) => { throw new Error(`${e.message}${e.where ? ' (' + e.where.split('\n')[0] + ')' : ''}. Database vẫn ở phiên bản ${D0.length}`); });
      for (const m of R) console.log(`✓ Lên phiên bản ${+m.name.slice(0, 3)}: ${m.name}.sql`);
    }
    console.log(`Database ở phiên bản ${Math.max(den, D0.length)}.`);
  }
} catch (e) { console.error('✗', e.message); process.exitCode = 1; } finally { await c.end().catch(() => {}); }
