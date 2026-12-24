/* Tạo, nâng cấp bảng: chạy lần lượt các file bang/*.sql chưa chạy, mỗi file một giao dịch. Chạy lại nhiều lần không sao.
   npm run tao-bang        (cần URL_DATABASE)
   Không có database: npm run build vẫn chạy được, lệnh này báo lỗi rõ. */
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import pg from 'pg';
import { GOC, sslDb, urlDb } from './env.mjs';

/* Bản thử của Vercel (Preview) không tự sửa bảng: lỡ dùng chung database với bản chính thì bản chính hỏng */
if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production') { console.log('Bản thử: bỏ qua tạo bảng. Cần thì chạy tay npm run tao-bang với database thử.'); process.exit(0); }
const u = urlDb();
if (!u) { console.error('Chưa đặt URL_DATABASE'); process.exit(1); }
const c = new pg.Client({ connectionString: u, ssl: sslDb(u), connectionTimeoutMillis: 10000 });
try {
  await c.connect(); await c.query("set lock_timeout = '30s'"); /* bảng đang bận quá lâu thì báo lỗi, không treo lượt triển khai */
  await c.query('create table if not exists app_migrations (name text primary key, sum text not null, at timestamptz not null default now())');
  for (const f of readdirSync(path.join(GOC, 'bang')).filter((x) => /^\d{3}_.*\.sql$/.test(x)).sort()) {
    const sql = readFileSync(path.join(GOC, 'bang', f), 'utf8'), sum = createHash('sha256').update(sql).digest('hex');
    await c.query('begin');
    try {
      await c.query("select pg_advisory_xact_lock(hashtextextended('itts-app|tao-bang', 0))"); /* hai lần triển khai cùng lúc thì chạy lần lượt */
      const cu = (await c.query('select sum from app_migrations where name = $1', [f])).rows[0];
      if (cu) { if (cu.sum !== sum) throw new Error(f + ' đã chạy rồi mà nội dung bị sửa: thêm file mới, không sửa file cũ'); await c.query('commit'); continue; }
      await c.query(sql); await c.query('insert into app_migrations (name, sum) values ($1, $2)', [f, sum]); await c.query('commit'); console.log('✓', f);
    } catch (e) { await c.query('rollback'); throw e; }
  }
  console.log('Bảng đã đủ.');
} catch (e) { console.error('✗', e.message); process.exitCode = 1; } finally { await c.end().catch(() => {}); }
