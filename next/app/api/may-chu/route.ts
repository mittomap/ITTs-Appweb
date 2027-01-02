import { after } from 'next/server';
import { xuLy } from '../../../lib/may-chu';
import { demSaiKhoa, loi, mangBiChan, type P, type TraLoi } from '../../../lib/may-chu/chung';
import { coDb, db } from '../../../lib/db';

/* Địa chỉ máy chủ của app (thay link Apps Script /exec). Luôn trả 200 + { ok, error } như Apps Script; CORS mở như cũ vì mọi quyền nằm trong khóa gửi kèm, không dùng cookie */
export const dynamic = 'force-dynamic';
export const maxDuration = 60;
const DAU = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'Access-Control-Allow-Origin': '*' };
async function tra(req: Request, p: P) {
  const vaoNv = p.action === 'mentor_nv_vao'; if (vaoNv) p.key = `${p.phone}|${p.pk}`; /* đăng nhập nhân viên: đếm sai theo mạng như mật khẩu máy chủ */
  const doiMk = p.action === 'mentor_nv_doimk', khoa = doiMk ? `${p.key}|${p.cu}` : p.key; /* cửa nhân viên đổi p.key trong lúc xử lý */
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim().slice(0, 45).replace(/^((?:[0-9a-f]{0,4}:){4}).+$/i, '$1'), /* IPv6: cả dải /64 là một nhà */ dem1 = coDb() && !!ip && !!p.key; p._ip = ip; /* đặt sau cùng: không nhận từ người gửi */
  let r: TraLoi | undefined;
  try { if (dem1 && (await mangBiChan(db, ip))) r = loi('busy'); } catch { /* database lỗi: xuLy báo */ }
  r ??= await xuLy(p);
  if (r.error === 'key' || ((vaoNv || doiMk) && r.error === 'pass')) {
    try { if (dem1) await demSaiKhoa(db, ip, khoa); } catch { /* bỏ qua */ }
    await new Promise((ok) => setTimeout(ok, 1200)); /* chống dò mật khẩu, chờ ngoài mọi khóa */
  }
  if (r.ok && ((/^noi_dung_(xuat|lai)$/.test(p.action) && p.xem !== '1') || r.xb)) after(() => fetch(new URL('/api/google-lai', req.url), { method: 'POST', headers: { 'x-khoa': encodeURI(p.key) } }).then((x) => { if (!x.ok) console.error('google-lai', x.status); }, (e) => console.error('google-lai', e?.message)));
  return new Response(JSON.stringify(r), { headers: DAU });
}
export async function GET(req: Request) { return tra(req, Object.fromEntries(new URL(req.url).searchParams)); }
export async function POST(req: Request) {
  const p: P = Object.fromEntries(new URL(req.url).searchParams), t = await req.text();
  if (/json/.test(req.headers.get('content-type') || '')) { try { for (const [k, v] of Object.entries(JSON.parse(t) || {})) p[k] = typeof v === 'string' ? v : JSON.stringify(v); } catch { return tra(req, { action: '' }); } }
  else for (const [k, v] of new URLSearchParams(t)) p[k] = v;
  return tra(req, p);
}
export async function OPTIONS() { return new Response(null, { status: 204, headers: { ...DAU, 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type' } }); }
