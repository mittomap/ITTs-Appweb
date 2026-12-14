/* Sơ đồ đường dẫn trang quản trị (giống link #/... của admin cũ, bỏ dấu #):
     /                              Bảng điều khiển
     /<mục>                         trang của một mục (slug tiếng Việt không dấu, xem SLUG)
     /<mục>/<đường dẫn>             sửa một phần nội dung: số là vị trí trong danh sách, ~tên là khóa (vd. /noi-dung-buoi/0/~parts/2)
     /<nhóm>/<khóa>/<đường dẫn>     mục gồm nhiều khóa dữ liệu (vd. /thong-tin-ky-thi/vstep-format)
     /du-lieu/<KHÓA>/<đường dẫn>    khóa dữ liệu không nằm trong menu
     /soan/khoa-hoc|luyen-tap|thi-thu/...   trình soạn trực quan
     /ho-so-thi/<mã>, /so-tay/<cuốn>/<trang> */
import type { Path } from '@/lib/content/types';
import { isContentKey, type ContentKey } from '@/lib/content/keys';
import { SEC, secOfKey } from './sections';

import { SLUG } from './slugs';
export { SLUG };
const UNSLUG: Record<string, string> = { 'toc-do-hoc': 'pace' /* link cũ */ };
Object.keys(SLUG).forEach((k) => { UNSLUG[SLUG[k]] = k; });

export const slugOf = (id: string) => SLUG[id] || String(id).toLowerCase().replace(/_/g, '-');
const keySlug = (k: string) => k.toLowerCase().replace(/_/g, '-');
export const secHref = (id: string, sub?: string) => (id === 'dash' ? '/' : (SEC[id] && SEC[id].href) || '/' + slugOf(id) + (sub ? '/' + encodeURIComponent(sub) : ''));
export const encPath = (path: Path) => path.map((s) => '/' + (typeof s === 'number' ? s : '~' + encodeURIComponent(s))).join('');
/** Link sửa một nút dữ liệu */
export const editHref = (key: string, path: Path = []) => {
  const sec = secOfKey(key);
  return (sec && sec.keys ? '/' + slugOf(sec.id) + '/' + keySlug(key) : SEC[key] ? '/' + slugOf(key) : '/du-lieu/' + key) + encPath(path);
};
const decPath = (parts: string[]): Path => parts.map((s) => (s[0] === '~' ? s.slice(1) : +s));

export type StudioTab = 'khoa-hoc' | 'luyen-tap' | 'thi-thu';
export type Route =
  | { kind: 'page'; id: string; sub: string[] }
  | { kind: 'edit'; key: ContentKey; path: Path }
  | { kind: 'studio'; tab: StudioTab; rest: string[] }
  | { kind: 'missing' };

const dec = (s: string) => { try { return decodeURIComponent(s); } catch { return s; } };

export function parseRoute(segments: string[] = []): Route {
  const seg = segments.map(dec).filter(Boolean);
  if (!seg.length) return { kind: 'page', id: 'dash', sub: [] };
  if (seg[0] === 'soan') {
    const tab = (['khoa-hoc', 'luyen-tap', 'thi-thu'] as const).find((t) => t === seg[1]) || 'khoa-hoc';
    return { kind: 'studio', tab, rest: seg.slice(2) };
  }
  if (seg[0] === 'du-lieu') return isContentKey(seg[1] || '') ? { kind: 'edit', key: seg[1] as ContentKey, path: decPath(seg.slice(2)) } : { kind: 'missing' };
  const id = UNSLUG[seg[0]], rest = seg.slice(1);
  if (!id || !SEC[id]) return { kind: 'missing' };
  const sec = SEC[id];
  if (!sec.keys && isContentKey(id)) return { kind: 'edit', key: id, path: decPath(rest) };
  if (sec.keys) {
    const k = rest[0] && sec.keys.find((x) => keySlug(x) === rest[0]);
    if (k && isContentKey(k)) return { kind: 'edit', key: k, path: decPath(rest.slice(1)) };
  }
  return { kind: 'page', id, sub: rest };
}
