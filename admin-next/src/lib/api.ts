/* Gọi API nội dung từ trình duyệt. Mọi chỗ đọc/ghi dữ liệu của giao diện đi qua đây. */
import type { ContentKey } from '@/lib/content/keys';
import type { ContentMap, ContentState, Json, LogEntry } from '@/lib/content/types';

async function call<T>(url: string, init?: RequestInit): Promise<T> {
  const r = await fetch(url, { cache: 'no-store', ...init, headers: { 'Content-Type': 'application/json', ...(init?.headers || {}) } });
  if (!r.ok) {
    let msg = 'Máy chủ báo lỗi (' + r.status + ')';
    try { const j = await r.json(); if (j.error) msg = j.error; } catch { /* bỏ qua */ }
    throw new Error(msg);
  }
  return r.json() as Promise<T>;
}

export const api = {
  state: () => call<ContentState>('/api/content'),
  saveDraft: (set: ContentMap, remove: ContentKey[], note: string) =>
    call<{ draft: ContentMap; log: LogEntry[] }>('/api/content/draft', { method: 'PUT', body: JSON.stringify({ set, remove, note }) }),
  dropDraft: () => call<ContentState>('/api/content/draft', { method: 'DELETE' }),
  publish: () => call<ContentState>('/api/content/publish', { method: 'POST' }),
  defaultOf: (key: ContentKey) => call<{ value: Json }>('/api/content/defaults?key=' + key).then((r) => r.value),
  publishedFileUrl: '/api/content/published?draft=1&download=1',
  backupUrl: '/api/content/backup'
};
