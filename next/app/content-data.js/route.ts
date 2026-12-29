import { banDangDung, TAI_DU, TAI_LAI } from '../../lib/may-chu/noi-dung';

/* Nội dung đã xuất bản, nạp trước mã app. Bộ đệm máy chủ giữ 30 giây nên xuất bản xong tối đa một phút là học viên thấy. ?moi=1 (Cổng Mentor): không qua bộ đệm */
export const dynamic = 'force-dynamic';
export async function GET(req: Request) {
  const b = await banDangDung(), moi = new URL(req.url).searchParams.has('moi');
  if (b.hong) return new Response(b.js + (b.chuaNho ? TAI_LAI : TAI_DU), { headers: { 'Content-Type': 'text/javascript; charset=utf-8', 'Cache-Control': 'no-store' } });
  const etag = `"nd-${b.id}${b.id ? '' : '-' + b.js.length}"`, h = { 'Content-Type': 'text/javascript; charset=utf-8', 'Cache-Control': moi ? 'no-store' : 'public, max-age=0, s-maxage=30, stale-while-revalidate=30', ETag: etag };
  return req.headers.get('if-none-match') === etag ? new Response(null, { status: 304, headers: h }) : new Response(b.js + TAI_DU, { headers: h });
}
