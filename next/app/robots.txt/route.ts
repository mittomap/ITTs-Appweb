import { google, robots } from '../../lib/may-chu/google';

export const dynamic = 'force-dynamic';
export async function GET() {
  const g = await google().catch(() => null);
  if (!g) return new Response('', { status: 503, headers: { 'Cache-Control': 'no-store', 'Retry-After': '300' } }); /* máy tìm kiếm gặp 503 thì tự quay lại sau */
  return new Response(robots(g.on), { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=0, s-maxage=300' } });
}
