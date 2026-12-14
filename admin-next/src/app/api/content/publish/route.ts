/* POST /api/content/publish: đưa bản nháp thành bản xuất bản cho mọi học viên. */
import { contentRepo } from '@/lib/data';

export async function POST() {
  await contentRepo().publish();
  return Response.json(await contentRepo().getState());
}
