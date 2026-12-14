/* Kho dữ liệu dạng file cho giai đoạn đầu: nội dung gốc đọc từ data/seed/content.json (npm run seed),
   bản nháp, bản xuất bản và lịch sử ghi vào thư mục .data/ (đặt bằng biến DATA_DIR).
   Chỉ dùng khi chạy trên một máy chủ có ổ ghi được; bản thật dùng kho PostgreSQL/Supabase (xem docs). */
import fs from 'node:fs/promises';
import path from 'node:path';
import { CONTENT_KEYS, type ContentKey } from '@/lib/content/keys';
import type { ContentMap, ContentState, Json, LogEntry } from '@/lib/content/types';
import type { ContentRepository, DraftChange } from './repository';

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
const LOG_MAX = 50;

export class FileContentRepository implements ContentRepository {
  private defaults: ContentMap | null = null;
  constructor(private seedFile: string, private dir: string) {}

  private async readJSON<T>(file: string, fallback: T): Promise<T> {
    try { return JSON.parse(await fs.readFile(path.join(this.dir, file), 'utf8')) as T; } catch { return fallback; }
  }
  private async writeJSON(file: string, v: unknown) {
    await fs.mkdir(this.dir, { recursive: true });
    const p = path.join(this.dir, file), tmp = p + '.tmp';
    await fs.writeFile(tmp, JSON.stringify(v));
    await fs.rename(tmp, p);
  }
  private async defs(): Promise<ContentMap> {
    if (!this.defaults) this.defaults = JSON.parse(await fs.readFile(this.seedFile, 'utf8')) as ContentMap;
    return this.defaults;
  }
  private async published() { return this.readJSON<ContentMap>('published.json', {}); }
  private async draft() { return this.readJSON<ContentMap>('draft.json', {}); }

  async getState(): Promise<ContentState> {
    const [d, pub, dr, log] = await Promise.all([this.defs(), this.published(), this.draft(), this.readJSON<LogEntry[]>('log.json', [])]);
    const base: ContentMap = {};
    CONTENT_KEYS.forEach((k) => { const v = k in pub ? pub[k] : d[k]; if (v !== undefined) base[k] = v; });
    return { base, draft: dr, publishedKeys: CONTENT_KEYS.filter((k) => k in pub), log };
  }
  async getDefault(key: ContentKey): Promise<Json | undefined> { return (await this.defs())[key]; }

  async saveDraft(change: DraftChange): Promise<ContentMap> {
    const [d, pub, dr] = await Promise.all([this.defs(), this.published(), this.draft()]);
    for (const [k, v] of Object.entries(change.set || {}) as [ContentKey, Json][]) {
      if (!CONTENT_KEYS.includes(k)) continue;
      const base = k in pub ? pub[k] : d[k];
      if (same(v, base)) delete dr[k]; else dr[k] = v;
    }
    (change.remove || []).forEach((k) => { delete dr[k]; });
    await this.writeJSON('draft.json', dr);
    if (change.note) await this.appendLog(change.note);
    return dr;
  }
  async dropDraft() { await this.writeJSON('draft.json', {}); await this.appendLog('Bỏ toàn bộ bản nháp'); }

  async publish() {
    const [d, pub, dr] = await Promise.all([this.defs(), this.published(), this.draft()]);
    const next: ContentMap = { ...pub, ...dr };
    /* Khóa giống hệt nội dung gốc thì không cần lưu trong bản xuất bản */
    (Object.keys(next) as ContentKey[]).forEach((k) => { if (same(next[k], d[k])) delete next[k]; });
    await this.writeJSON('published.json', next);
    await this.writeJSON('draft.json', {});
    await this.appendLog('Xuất bản (' + Object.keys(dr).length + ' mục)');
  }
  async merged(opts: { includeDraft?: boolean } = { includeDraft: true }): Promise<ContentMap> {
    const [d, pub, dr] = await Promise.all([this.defs(), this.published(), this.draft()]);
    const all: ContentMap = opts.includeDraft === false ? { ...pub } : { ...pub, ...dr };
    const out: ContentMap = {};
    (Object.keys(all) as ContentKey[]).forEach((k) => { if (!same(all[k], d[k])) out[k] = all[k]; });
    return out;
  }
  async appendLog(what: string): Promise<LogEntry[]> {
    const L = await this.readJSON<LogEntry[]>('log.json', []);
    L.push({ at: Date.now(), what });
    const out = L.slice(-LOG_MAX);
    await this.writeJSON('log.json', out);
    return out;
  }
}
