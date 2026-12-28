/* Phiên bản database. Mỗi lần đổi bảng là một file bang/<số>_<tên>.sql, chạy lần lượt theo số, mỗi file một giao dịch: hỏng giữa chừng thì database đứng nguyên ở phiên bản trước.
   npm run tao-bang                     nâng lên phiên bản mới nhất (Vercel tự gọi khi triển khai bản chính); chạy lại nhiều lần không sao
   npm run tao-bang -- --xem            đang ở phiên bản nào, còn phiên bản nào chưa chạy; không đổi gì
   npm run tao-bang -- --toi 2          chỉ nâng tới phiên bản 2 (để thử từng bước)
   npm run tao-bang -- --moi them_diem  tạo sẵn file cho phiên bản kế tiếp
   Cần URL_DATABASE (trừ --moi). File đã chạy thì không sửa nữa: muốn đổi hay quay lại thì thêm phiên bản mới. */
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import pg from 'pg';
import { GOC, sslDb, urlDb } from './env.mjs';

const lay = (k) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] || '' : undefined; }, dung = (m) => { console.error('✗', m); process.exit(1); };
const thuMuc = process.env.THU_MUC_BANG || path.join(GOC, 'bang'), F = readdirSync(thuMuc).filter((x) => /^\d{3}_.*\.sql$/.test(x)).sort().map((name) => ({ name, so: +name.slice(0, 3) }));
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
const VF = path.join(GOC, '..', 'version.json'), appV = existsSync(VF) ? String(JSON.parse(readFileSync(VF, 'utf8')).v || '') : '';
const c = new pg.Client({ connectionString: u, ssl: sslDb(u), connectionTimeoutMillis: 10000 });
/* Sổ nâng cấp: từ phiên bản 9 là schema_migrations, trước đó là app_migrations với tên cột cũ */
const SO_MOI = { bang: 'schema_migrations', sum: 'checksum', at: 'applied_at', ms: 'duration_ms', app: 'app_version' }, SO_CU = { bang: 'app_migrations', sum: 'sum', at: 'at', ms: 'ms', app: 'app_v' };
const co = async (t) => (await c.query('select to_regclass($1) t', ['public.' + t])).rows[0].t !== null, soSach = async () => ((await co(SO_MOI.bang)) ? SO_MOI : SO_CU);
const daChay = async () => { const S = await soSach(); return new Map((await co(S.bang)) ? (await c.query(`select * from ${S.bang} order by name`)).rows.map((x) => [x.name, { at: x[S.at], ms: x[S.ms] }]) : []); };
try {
  await c.connect();
  const D0 = await daChay().catch((e) => { if (e.code === '42P01') return daChay(); throw e; }), /* lượt triển khai khác vừa đổi tên sổ: đọc lại */ la = [...D0.keys()].filter((n) => !F.some((f) => f.name === n));
  if (xem) {
    console.log(`Database đang ở phiên bản ${D0.size}, mã nguồn có ${F.length} phiên bản.`);
    F.forEach((f) => { const x = D0.get(f.name); console.log(x ? '✓' : '○', f.name, x ? `${x.at.toISOString().slice(0, 16).replace('T', ' ')} UTC${x.ms ? `, ${x.ms} ms` : ''}` : 'chưa chạy'); });
  }
  if (la.length) throw new Error(`Database mới hơn mã nguồn (có ${la.join(', ')}). Lấy mã mới nhất rồi chạy lại`);
  if (!xem) {
    /* Lần đầu: database phải trống. Gắn nhầm database của ứng dụng khác thì dừng, không trộn bảng */
    const coSan = D0.size ? [] : (await c.query("select tablename n from pg_tables where schemaname = 'public' order by 1")).rows.map((x) => x.n);
    if (coSan.length) throw new Error(`Database này đang có ${coSan.length} bảng của ứng dụng khác (${coSan.slice(0, 8).join(', ')}). App cần một database trống riêng`);
    if (!D0.size && !(await co(SO_MOI.bang))) await c.query('create table if not exists app_migrations (name text primary key, sum text not null, at timestamptz not null default now())');
    for (const f of F.slice(0, den)) {
      const sql = readFileSync(path.join(thuMuc, f.name), 'utf8'), sum = createHash('sha256').update(sql).digest('hex'), t0 = Date.now();
      await c.query('begin');
      try {
        await c.query("select pg_advisory_xact_lock(hashtextextended('itts-app|tao-bang', 0))"); /* hai lần triển khai cùng lúc thì chạy lần lượt */
        await c.query("set local lock_timeout = '30s'"); /* bảng đang bận quá lâu thì báo lỗi, không treo lượt triển khai */
        const S = await soSach(), cu = (await c.query(`select ${S.sum} dau from ${S.bang} where name = $1`, [f.name])).rows[0];
        if (cu) { if (cu.dau !== sum) throw new Error(f.name + ' đã chạy rồi mà nội dung bị sửa: thêm phiên bản mới, không sửa file cũ'); await c.query('commit'); continue; }
        await c.query(sql); const S2 = await soSach(); await c.query(`insert into ${S2.bang} (name, ${S2.sum}) values ($1, $2)`, [f.name, sum]);
        if (f.so >= 3) await c.query(`update ${S2.bang} set ${S2.ms} = $2, ${S2.app} = $3 where name = $1`, [f.name, Date.now() - t0, appV]); /* hai cột này có từ phiên bản 3 */
        await c.query('commit'); console.log(`✓ Lên phiên bản ${f.so}: ${f.name}`);
      } catch (e) { await c.query('rollback'); throw new Error(`${f.name}: ${e.message}. Database vẫn ở phiên bản trước đó`); }
    }
    console.log(`Database ở phiên bản ${Math.max(den, D0.size)}.`);
  }
} catch (e) { console.error('✗', e.message); process.exitCode = 1; } finally { await c.end().catch(() => {}); }
