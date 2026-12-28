/* Dùng chung cho mọi phần máy chủ: đọc yêu cầu, giờ Việt Nam, băm, mã hóa, đếm chống gửi dồn. */
import { createCipheriv, createDecipheriv, createHash, randomBytes, scrypt as scryptCb, timingSafeEqual } from 'node:crypto';
import type { Db } from '../db';

export type P = Record<string, string>;
export type TraLoi = { ok: boolean; error?: string; [k: string]: any };
export const loi = (error: string): TraLoi => ({ ok: false, error });
export const SAI_KHOA = loi('key');

/* PostgreSQL không nhận ký tự rỗng \0 trong chữ */
export const chu = (v: unknown, n: number) => String(v == null ? '' : v).replace(/[<>\0]/g, '').trim().slice(0, n);
export const chuTho = (v: unknown, n: number) => String(v == null ? '' : v).replace(/\0/g, '').trim().slice(0, n);
export const ngayGio = (t: Date | string | null | undefined) => (t ? new Date(t).getTime() : 0);
export const luc = (t: number) => new Date(t);
export const json = (s: unknown, max = 3000): any => { try { const v = JSON.parse(String(s || 'null')); return JSON.stringify(v).length <= max ? v : null; } catch { return null; } };
export const laNgay = (v: unknown) => (/^\d{4}-\d{2}-\d{2}$/.test(String(v || '')) ? String(v) : '');
/* Ngày theo giờ Việt Nam, không phụ thuộc múi giờ của máy chủ */
export const ngayVN = (t = Date.now()) => new Date(t + 7 * 3600e3).toISOString().slice(0, 10);

export const sha = (s: string) => createHash('sha256').update(s, 'utf8').digest('hex');
/* Cùng cách băm với Apps Script (mqHash, mqOwner): dữ liệu nhập từ Sheet dùng tiếp được */
export const bam = (s: string) => sha('itts-mt|' + s);
/* Mã máy của học viên (uid) không lưu thô: chỉ giữ bản băm */
export const chuNhan = (uid: unknown) => { const u = String(uid || ''); return u.length >= 16 && u.length <= 200 ? sha(u) : ''; };

const bang = (a: string, b: string) => timingSafeEqual(Buffer.from(sha(a)), Buffer.from(sha(b)));
export const laQuanTri = (key: unknown) => { const K = process.env.MENTOR_KEY || ''; return K.length >= 8 && bang(String(key || ''), K); };

/* Mật khẩu: app gửi dấu băm, máy chủ băm tiếp bằng scrypt có muối. Đầu vào của scrypt là bản băm kiểu Apps Script nên tài khoản nhập từ Sheet
   đổi sang scrypt được ngay lúc nhập, không cần chờ học viên đăng nhập lại (scripts/nhap-sheet.mjs dùng cùng công thức) */
const scrypt = (s: string, muoi: Buffer) => new Promise<Buffer>((ok, no) => scryptCb(s, muoi, 32, { N: 16384, r: 8, p: 1 }, (e, k) => (e ? no(e) : ok(k))));
export async function bamMatKhau(s: string) { const m = randomBytes(16); return 's1$' + m.toString('base64') + '$' + (await scrypt(s, m)).toString('base64'); }
export async function dungMatKhau(s: string, luu: string) {
  const [v, m, k] = luu.split('$'); if (v !== 's1' || !m || !k) return false;
  const a = Buffer.from(k, 'base64'), b = await scrypt(s, Buffer.from(m, 'base64')); return a.length === b.length && timingSafeEqual(a, b);
}

/* Số giấy tờ: AES-256-GCM. DATA_KEY = 64 ký tự hex. Đổi khóa: đặt khóa mới vào DATA_KEY, khóa cũ vào DATA_KEY_CU (cách nhau dấu phẩy), bản cũ vẫn đọc được.
   Mất khóa là mất số giấy tờ: giữ một bản ở nơi an toàn ngoài Vercel */
const khoaDl = (h: string) => { if (!/^[0-9a-f]{64}$/i.test(h)) throw new Error('DATA_KEY phải có 64 ký tự hex'); return Buffer.from(h, 'hex'); };
export const dauKhoa = () => dau(khoaDl(process.env.DATA_KEY || '')); /* 8 ký tự để so khóa ở hai nơi, không suy ngược ra khóa */
const dau = (k: Buffer) => createHash('sha256').update(k).digest('hex').slice(0, 8);
export function maHoa(s: string, gan: string) {
  if (!s) return ''; const k = khoaDl(process.env.DATA_KEY || ''), iv = randomBytes(12), c = createCipheriv('aes-256-gcm', k, iv); c.setAAD(Buffer.from(gan));
  const b = Buffer.concat([c.update(s, 'utf8'), c.final()]); return [dau(k), iv.toString('base64'), c.getAuthTag().toString('base64'), b.toString('base64')].join('.');
}
export function giaiMa(s: string, gan: string) {
  if (!s) return ''; const [d, iv, tag, b] = s.split('.'), ks = [process.env.DATA_KEY || '', ...(process.env.DATA_KEY_CU || '').split(',')].filter(Boolean).map(khoaDl), k = ks.find((x) => dau(x) === d);
  if (!k) throw new Error('Không có khóa giải mã cho dữ liệu này');
  const c = createDecipheriv('aes-256-gcm', k, Buffer.from(iv, 'base64')); c.setAAD(Buffer.from(gan)); c.setAuthTag(Buffer.from(tag, 'base64'));
  return Buffer.concat([c.update(Buffer.from(b, 'base64')), c.final()]).toString('utf8');
}

/* Bộ đếm có hạn: cộng một, trả về số đếm mới. Hạn tính từ lần đếm gần nhất, như CacheService.put */
export async function dem(c: Db, key: string, giay: number) {
  if (Math.random() < 0.01) await c.query("delete from rate_limits where expires_at < now() - interval '1 day'");
  const r = await c.query(`insert into rate_limits (name, attempt_count, expires_at) values ($1, 1, now() + make_interval(secs => $2))
    on conflict (name) do update set attempt_count = case when rate_limits.expires_at < now() then 1 else rate_limits.attempt_count + 1 end, expires_at = excluded.expires_at returning attempt_count`, [key, giay]);
  return Number(r.rows[0].attempt_count);
}
export async function docDem(c: Db, key: string) { const r = await c.query('select attempt_count from rate_limits where name = $1 and expires_at > now()', [key]); return r.rows[0] ? r.rows[0].attempt_count : 0; }
export const xoaDem = (c: Db, key: string) => c.query('delete from rate_limits where name = $1', [key]);
/* true: tới lượt làm (và giữ chỗ trong số giây đó) */
export async function toiLuot(c: Db, key: string, giay: number) { return !(await docDem(c, key)) && (await dem(c, key, giay)) >= 1; }
