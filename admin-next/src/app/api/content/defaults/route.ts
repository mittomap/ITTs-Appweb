/* GET /api/content/defaults?key=KHÓA: nội dung gốc của một khóa (nút “Về nội dung gốc”). */
import { contentRepo } from '@/lib/data';
import { isContentKey } from '@/lib/content/keys';

export async function GET(req: Request) {
  const key = new URL(req.url).searchParams.get('key') || '';
  if (!isContentKey(key)) return Response.json({ error: 'Khóa không hợp lệ' }, { status: 400 });
  return Response.json({ key, value: (await contentRepo().getDefault(key)) ?? null });
}
