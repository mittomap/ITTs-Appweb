/* GET /api/content: bản xuất bản (hoặc gốc) + bản nháp + lịch sử, cho trang quản trị nạp một lần khi mở. */
import { contentRepo } from '@/lib/data';

export const dynamic = 'force-dynamic';
export async function GET() {
  return Response.json(await contentRepo().getState());
}
