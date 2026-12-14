/* Lớp truy cập dữ liệu nội dung. Giao diện chỉ gọi qua API (app/api/content/...), API gọi qua interface này.
   Đổi nơi lưu (file → PostgreSQL/Supabase) chỉ cần viết một lớp mới theo interface và chọn ở lib/data/index.ts. */
import type { ContentKey } from '@/lib/content/keys';
import type { ContentMap, ContentState, Json, LogEntry } from '@/lib/content/types';

export interface DraftChange {
  /** Khóa và giá trị mới đưa vào bản nháp */
  set?: ContentMap;
  /** Khóa bỏ khỏi bản nháp (quay về bản đã xuất bản) */
  remove?: ContentKey[];
  /** Ghi vào lịch sử thay đổi */
  note?: string;
}

export interface ContentRepository {
  /** Bản xuất bản (hoặc gốc) + bản nháp + lịch sử */
  getState(): Promise<ContentState>;
  /** Nội dung gốc của một khóa (dùng cho nút “Về nội dung gốc”) */
  getDefault(key: ContentKey): Promise<Json | undefined>;
  /** Lưu thay đổi vào bản nháp, trả về bản nháp mới */
  saveDraft(change: DraftChange): Promise<ContentMap>;
  /** Bỏ toàn bộ bản nháp */
  dropDraft(): Promise<void>;
  /** Đưa bản nháp thành bản xuất bản cho mọi học viên */
  publish(): Promise<void>;
  /** Nội dung khác nội dung gốc (bản xuất bản + bản nháp): dùng cho file content-data.js và bản sao lưu */
  merged(opts?: { includeDraft?: boolean }): Promise<ContentMap>;
  appendLog(what: string): Promise<LogEntry[]>;
}
