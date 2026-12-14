/* GET /api/content/backup: bản sao lưu (.json) mọi nội dung khác nội dung gốc, gồm cả bản nháp. */
import { contentRepo } from '@/lib/data';

export const dynamic = 'force-dynamic';
export async function GET() {
  const content = await contentRepo().merged({ includeDraft: true });
  const name = 'the-tutors-noi-dung-' + new Date().toISOString().slice(0, 10) + '.json';
  return new Response(JSON.stringify({ app: 'the-tutors', at: new Date().toISOString(), content }, null, 1), {
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Content-Disposition': `attachment; filename="${name}"` }
  });
}
