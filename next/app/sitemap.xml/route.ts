import { google, sitemap } from '../../lib/may-chu/google';

/* Đang chặn Google thì không có sitemap */
export const dynamic = 'force-dynamic';
export async function GET() {
  const g = await google().catch(() => null);
  if (!g) return new Response('', { status: 503, headers: { 'Cache-Control': 'no-store', 'Retry-After': '300' } });
  if (!g.on) return new Response('', { status: 404, headers: { 'Cache-Control': 'public, max-age=0, s-maxage=300' } });
  return new Response(sitemap(g), { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=0, s-maxage=300' } });
}
