import { layGoi } from '../../../lib/may-chu/kho';

/* Nội dung bài học, đề của một khóa: /bai/<khóa>-<bản>.js. Mỗi lần xuất bản là một địa chỉ mới nên bộ đệm giữ luôn; trang quản trị dùng /bai/goc-<khóa>-<bản>.js (chữ gốc, chưa đổi "Buổi") */
export const dynamic = 'force-dynamic';
export async function GET(_: Request, { params }: { params: Promise<{ goi: string }> }) {
  const m = (await params).goi.match(/^(goc-)?([\w-]{1,80})-(\d{1,15})\.js$/); if (!m) return new Response('', { status: 404 });
  try {
    const r = await layGoi(m[2], +m[3], !!m[1]); if (!r) return new Response('', { status: 404, headers: { 'Cache-Control': 'no-store' } });
    return new Response(r.js, { headers: { 'Content-Type': 'text/javascript; charset=utf-8', 'Cache-Control': r.dung ? 'public, max-age=31536000, immutable' : 'no-store' } });
  } catch (e: any) { console.error('Không đọc được gói bài:', e?.code || e?.message); return new Response('', { status: 503, headers: { 'Cache-Control': 'no-store' } }); }
}
