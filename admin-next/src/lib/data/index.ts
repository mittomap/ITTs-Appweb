/* Chọn kho dữ liệu theo biến môi trường DATA_BACKEND (mặc định: file).
   Thêm kho mới (vd. supabase): viết lớp theo ContentRepository rồi thêm nhánh ở đây. */
import 'server-only';
import path from 'node:path';
import type { ContentRepository } from './repository';
import { FileContentRepository } from './file-repository';

let repo: ContentRepository | null = null;
export function contentRepo(): ContentRepository {
  if (repo) return repo;
  const backend = process.env.DATA_BACKEND || 'file';
  switch (backend) {
    case 'file':
      repo = new FileContentRepository(path.join(process.cwd(), 'data/seed/content.json'), process.env.DATA_DIR || path.join(process.cwd(), '.data'));
      return repo;
    default:
      throw new Error('DATA_BACKEND chưa hỗ trợ: ' + backend);
  }
}
