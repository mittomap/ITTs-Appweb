/* Kiểu dữ liệu chung. Nội dung app là JSON tự do theo từng khóa; trình sửa chung đi theo đường dẫn (Path)
   nên chỉ cần kiểu Json. Kiểu nghiệp vụ cụ thể (Course...) dùng ở chỗ cần đọc trường riêng như Bảng điều khiển. */
import type { ContentKey } from './keys';

export type Json = string | number | boolean | null | Json[] | { [k: string]: Json };
export type JsonObject = { [k: string]: Json };
export type Scalar = string | number | boolean | null;
/** Đường dẫn tới một nút trong dữ liệu: số = vị trí trong danh sách, chữ = khóa của đối tượng */
export type Path = (string | number)[];

export type ContentMap = Partial<Record<ContentKey, Json>>;

export interface Course { id: string; exam: string; target?: string; targetName?: string; title?: string; sessions?: number; [k: string]: Json | undefined }

export interface LogEntry { at: number; what: string; by?: string }

/** Trạng thái nội dung máy chủ trả cho trang quản trị */
export interface ContentState {
  /** Bản đang áp cho học viên: bản đã xuất bản, khóa nào chưa xuất bản thì là nội dung gốc */
  base: ContentMap;
  /** Bản nháp đã lưu (chỉ các khóa khác base) */
  draft: ContentMap;
  /** Các khóa có trong bản đã xuất bản */
  publishedKeys: ContentKey[];
  log: LogEntry[];
}

export const isScalar = (v: unknown): v is Scalar => v === null || ['string', 'number', 'boolean'].includes(typeof v);
export const isObj = (v: unknown): v is JsonObject => !!v && typeof v === 'object' && !Array.isArray(v);
