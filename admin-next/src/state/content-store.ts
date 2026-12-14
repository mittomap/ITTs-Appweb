/* Bản làm việc của trang quản trị (giống W của admin cũ):
   - saved(k): bản nháp đã lưu, không có thì bản xuất bản / gốc (base)
   - W[k]: bản đang sửa trên trang; khác saved(k) là “thay đổi chưa lưu”
   - Lưu: gửi các khóa có thay đổi lên máy chủ (bản nháp). Xuất bản: bản nháp thành bản cho mọi học viên.
   Sửa dữ liệu luôn qua set/update: chép các nút trên đường đi (không sửa tại chỗ), nên so sánh thay đổi nhanh. */
import { CONTENT_KEYS, type ContentKey } from '@/lib/content/keys';
import type { ContentMap, ContentState, Json, LogEntry, Path } from '@/lib/content/types';
import { getIn, same, setIn, updateIn } from '@/lib/schema/paths';
import { KEY_NAME } from '@/lib/schema/labels';
import { api } from '@/lib/api';

type Listener = () => void;

export class ContentStore {
  base: ContentMap = {};
  draft: ContentMap = {};
  publishedKeys: ContentKey[] = [];
  log: LogEntry[] = [];
  W: ContentMap = {};
  ready = false;
  error = '';
  saving = false;
  version = 0;
  private listeners = new Set<Listener>();
  private dirtyCache: { v: number; keys: ContentKey[] } = { v: -1, keys: [] };

  subscribe = (l: Listener) => { this.listeners.add(l); return () => { this.listeners.delete(l); }; };
  getVersion = () => this.version;
  private emit() { this.version++; this.listeners.forEach((l) => l()); }

  async load() {
    try { this.applyState(await api.state()); this.ready = true; this.error = ''; } catch (e) { this.error = (e as Error).message; }
    this.emit();
  }
  private applyState(s: ContentState) {
    this.base = s.base; this.draft = s.draft; this.publishedKeys = s.publishedKeys; this.log = s.log;
    const W: ContentMap = {};
    CONTENT_KEYS.forEach((k) => { W[k] = this.saved(k); });
    this.W = W;
  }

  saved = (k: ContentKey): Json | undefined => (k in this.draft ? this.draft[k] : this.base[k]);
  get = (k: ContentKey, path: Path = []): Json | undefined => getIn(this.W[k], path);
  set = (k: ContentKey, path: Path, val: Json) => { this.W = { ...this.W, [k]: setIn(this.W[k] as Json, path, val) }; this.emit(); };
  update = (k: ContentKey, path: Path, fn: (v: Json) => Json) => { this.W = { ...this.W, [k]: updateIn(this.W[k] as Json, path, fn) }; this.emit(); };
  replaceKey = (k: ContentKey, val: Json) => { this.W = { ...this.W, [k]: val }; this.emit(); };

  /** Khóa có thay đổi chưa lưu */
  dirtyKeys = (): ContentKey[] => {
    if (this.dirtyCache.v === this.version) return this.dirtyCache.keys;
    const keys = CONTENT_KEYS.filter((k) => this.W[k] !== this.saved(k) && !same(this.W[k], this.saved(k)));
    this.dirtyCache = { v: this.version, keys };
    return keys;
  };
  /** Khóa đang có bản nháp chưa xuất bản */
  draftKeys = (): ContentKey[] => CONTENT_KEYS.filter((k) => k in this.draft);
  isPublished = (k: ContentKey) => this.publishedKeys.includes(k);

  /** Mã trùng trong các danh sách có trường id: trả về danh sách lỗi để báo */
  duplicateIds(keys: ContentKey[]): string[] {
    const out: string[] = [];
    keys.forEach((k) => {
      const v = this.W[k];
      if (Array.isArray(v) && v.length && v[0] && typeof v[0] === 'object' && !Array.isArray(v[0]) && 'id' in v[0]) {
        const seen = new Set<unknown>();
        v.forEach((o) => { const id = (o as Record<string, Json>).id; if (seen.has(id)) out.push((KEY_NAME[k] || k) + ': ' + id); seen.add(id); });
      }
    });
    return out;
  }

  async save(note?: string): Promise<number> {
    const dk = this.dirtyKeys(); if (!dk.length) return 0;
    const set: ContentMap = {}; dk.forEach((k) => { set[k] = this.W[k]; });
    this.saving = true; this.emit();
    try {
      const r = await api.saveDraft(set, [], note || 'Lưu ' + dk.map((k) => KEY_NAME[k] || k).join(', '));
      this.draft = r.draft; this.log = r.log;
      /* Giữ bản đang sửa (W) như cũ: giờ đã bằng bản đã lưu */
    } finally { this.saving = false; this.emit(); }
    return dk.length;
  }
  revert() { this.dirtyKeys().forEach((k) => { this.W = { ...this.W, [k]: this.saved(k) }; }); this.emit(); }
  async resetToDefault(k: ContentKey) { const v = await api.defaultOf(k); this.replaceKey(k, v); }
  async dropDraft() { this.applyState(await api.dropDraft()); this.emit(); }
  async publish() { this.applyState(await api.publish()); this.emit(); }
  /** Nạp nội dung từ file sao lưu vào bản đang sửa (chưa lưu) */
  importBackup(o: Record<string, Json>): number {
    const src = (o && typeof o.content === 'object' && o.content ? o.content : o) as Record<string, Json>;
    const ks = Object.keys(src).filter((k) => (CONTENT_KEYS as readonly string[]).includes(k)) as ContentKey[];
    if (!ks.length) return 0;
    const W = { ...this.W }; ks.forEach((k) => { W[k] = src[k]; }); this.W = W; this.emit();
    return ks.length;
  }
}
