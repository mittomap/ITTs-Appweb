/* PUT /api/content/draft  { set?: {KHÓA: giá trị}, remove?: [KHÓA], note?: string }  → { draft, log }
   DELETE /api/content/draft  → bỏ toàn bộ bản nháp */
import { contentRepo } from '@/lib/data';
import { CONTENT_KEYS } from '@/lib/content/keys';
import type { DraftChange } from '@/lib/data/repository';

export async function PUT(req: Request) {
  let body: DraftChange;
  try { body = (await req.json()) as DraftChange; } catch { return Response.json({ error: 'Dữ liệu gửi lên không đúng định dạng' }, { status: 400 }); }
  const bad = Object.keys(body.set || {}).concat(body.remove || []).filter((k) => !(CONTENT_KEYS as readonly string[]).includes(k));
  if (bad.length) return Response.json({ error: 'Khóa không hợp lệ: ' + bad.join(', ') }, { status: 400 });
  const repo = contentRepo();
  const draft = await repo.saveDraft(body);
  const { log } = await repo.getState();
  return Response.json({ draft, log });
}
export async function DELETE() {
  await contentRepo().dropDraft();
  return Response.json(await contentRepo().getState());
}
