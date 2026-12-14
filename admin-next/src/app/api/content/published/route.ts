/* GET /api/content/published: file content-data.js cho app học viên (window.ITTS_CONTENT = nội dung khác nội dung gốc).
   ?draft=1 gộp cả bản nháp (để tải về như nút “Tải file content-data.js” của admin cũ). ?download=1 tải thành file. */
import { contentRepo } from '@/lib/data';

export const dynamic = 'force-dynamic';
export async function GET(req: Request) {
  const u = new URL(req.url);
  const m = await contentRepo().merged({ includeDraft: u.searchParams.get('draft') === '1' });
  const js = '/* Nội dung đã xuất bản từ trang quản trị The Tutors · ' + new Date().toLocaleString('vi-VN') + ' */\nwindow.ITTS_CONTENT = ' + JSON.stringify(m) + ';\n';
  const h: Record<string, string> = { 'Content-Type': 'text/javascript; charset=utf-8', 'Cache-Control': 'no-store' };
  if (u.searchParams.get('download') === '1') h['Content-Disposition'] = 'attachment; filename="content-data.js"';
  return new Response(js, { headers: h });
}
