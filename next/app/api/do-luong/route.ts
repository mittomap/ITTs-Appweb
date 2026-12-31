import { after } from 'next/server';
import { bat, gui, quaNhieu, suKien } from '../../../lib/may-chu/meta';

/* App báo một sự kiện quảng cáo (src/js/do-luong.js), máy chủ gửi tiếp cho Facebook. Luôn trả 204, không nói gửi được hay không.
   Chỉ nhận từ chính trang của app (Origin cùng tên miền), chỉ nhận tên sự kiện có trong danh sách (lib/may-chu/meta.ts) */
export const dynamic = 'force-dynamic';
const xong = () => new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } });
export async function POST(req: Request) {
  const H = req.headers, host = H.get('host') || '', o = H.get('origin') || '';
  let cung = false; try { cung = new URL(o).host === host; } catch { /* thiếu Origin */ }
  if (!cung || !/^application\/json/.test(H.get('content-type') || '')) return new Response(null, { status: 403 });
  const ip = (H.get('x-forwarded-for') || '').split(',')[0].trim().slice(0, 45); if (quaNhieu(ip)) return new Response(null, { status: 429 });
  const t = await req.text(); if (t.length > 3000) return new Response(null, { status: 413 });
  let b: Record<string, unknown> | null = null; try { const j = JSON.parse(t); if (j && typeof j === 'object' && !Array.isArray(j)) b = j; } catch { /* không phải JSON */ }
  const e = b && bat(b.px) ? suKien(b, { host, ip, ua: H.get('user-agent') || '' }) : null;
  if (e) after(() => gui(e));
  return xong();
}
