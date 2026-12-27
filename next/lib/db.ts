/* Kết nối Postgres. Tên biến giống repo web: URL_DATABASE, dự phòng DATABASE_URL / POSTGRES_URL (Vercel, Neon tự đặt). */
import { Pool, type PoolClient, type QueryResult, type QueryResultRow } from 'pg';

/* Neon ghi sslmode=require; thư viện pg hiểu là verify-full và in cảnh báo mỗi lần nối (Vercel ghi thành lỗi). Ghi rõ verify-full: cách nối như cũ, hết cảnh báo */
const url = () => (process.env.URL_DATABASE || process.env.DATABASE_URL || process.env.POSTGRES_URL || '').replace(/([?&]sslmode=)(?:prefer|require|verify-ca)(?=&|$)/, '$1verify-full');
export const coDb = () => !!url();

/* Giữ trên globalThis: next dev nạp lại file này sau mỗi lần sửa, không thì mỗi lần thêm một bộ kết nối */
const G = globalThis as unknown as { __ittsPool?: Pool };
export function pool(): Pool {
  if (G.__ittsPool) return G.__ittsPool;
  const u = url();
  if (!u) throw Object.assign(new Error('Chưa đặt URL_DATABASE'), { code: 'no_db' });
  const trongMay = /@(localhost|127\.0\.0\.1)(:\d+)?\//.test(u) || /sslmode=disable/.test(u);
  const p = new Pool({ connectionString: u, ssl: trongMay ? false : { rejectUnauthorized: process.env.DB_SSL_LAX !== '1' }, max: Number(process.env.DB_POOL_MAX) || 5, idleTimeoutMillis: 10000, keepAlive: true, query_timeout: 15000 /* mạng tới database đứt giữa chừng: bỏ, không giữ khóa mãi */, connectionTimeoutMillis: 8000 });
  p.on('error', (e: Error & { code?: string }) => console.error('Kết nối database đang rảnh bị ngắt:', e.code || 'lỗi'));
  return (G.__ittsPool = p);
}

export type Db = { query<R extends QueryResultRow = any>(text: string, values?: unknown[]): Promise<QueryResult<R>> };
export const db: Db = { query: (t, v) => pool().query(t, v as any[]) };

/* Chạy trong một giao dịch. khoa: hai yêu cầu cùng tên khóa thì chạy lần lượt (khóa tự nhả khi xong, dùng được cả qua bộ gom kết nối) */
/* Cùng tên khóa thì xếp hàng trong máy trước khi xin kết nối: mỗi khóa giữ nhiều nhất một kết nối, việc chậm ở hàng chờ Mentor không làm nghẽn đăng nhập, đơn hàng */
const HANG = new Map<string, Promise<void>>(), CHO = 8000;
async function xepHang(khoa: string): Promise<() => void> {
  const truoc = HANG.get(khoa) || Promise.resolve(); let xong!: () => void;
  const cua = truoc.then(() => new Promise<void>((ok) => { xong = ok; })); HANG.set(khoa, cua);
  const ra = () => { xong(); if (HANG.get(khoa) === cua) HANG.delete(khoa); };
  let hen: ReturnType<typeof setTimeout> | undefined;
  const kip = await Promise.race([truoc.then(() => true), new Promise<boolean>((ok) => { hen = setTimeout(() => ok(false), CHO); })]); clearTimeout(hen);
  if (!kip) { truoc.then(() => Promise.resolve()).then(ra); throw Object.assign(new Error('Chờ khóa quá lâu'), { code: '55P03' }); }
  await Promise.resolve(); return ra;
}
export async function giaoDich<T>(khoa: string, f: (c: Db) => Promise<T>): Promise<T> {
  if (!khoa) return trongGiaoDich('', f);
  const ra = await xepHang(khoa); try { return await trongGiaoDich(khoa, f); } finally { ra(); }
}
async function trongGiaoDich<T>(khoa: string, f: (c: Db) => Promise<T>): Promise<T> {
  const c: PoolClient = await pool().connect();
  let hong = false;
  try {
    await c.query('begin');
    await c.query("set local lock_timeout = '8s'; set local statement_timeout = '14s'; set local idle_in_transaction_session_timeout = '25s'");
    if (khoa) await c.query('select pg_advisory_xact_lock(hashtextextended($1, 0))', ['itts-app|' + khoa]);
    const r = await f(c as unknown as Db);
    await c.query('commit');
    return r;
  } catch (e) {
    await c.query('rollback').catch(() => { hong = true; });
    throw e;
  } finally { c.release(hong); }
}
