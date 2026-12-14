/* Đi theo đường dẫn trong dữ liệu và đặt nhãn cho từng nút (logic giống admin cũ). */
import type { Json, JsonObject, Path } from '@/lib/content/types';
import { isObj, isScalar } from '@/lib/content/types';
import { F, FIXED_KEYS, KEEP, KF, KIND, LINE_KIND, MAPS, TUPLES } from './labels';

/** Mẫu đường dẫn: KEY.trường.*.trường (số thay bằng *) */
export const pat = (key: string, path: Path) => [key].concat(path.map((x) => (typeof x === 'number' ? '*' : x))).join('.');
export const match = (p: string, q: string) => { const a = p.split('.'), b = q.split('.'); return a.length === b.length && a.every((x, i) => (x === '*' ? true : x === b[i])); };
export const tupleLabels = (key: string, path: Path): string[] | null => { const t = TUPLES.find((x) => match(x[0], pat(key, path))); return t ? t[1] : null; };
export const isMap = (key: string, path: Path) => MAPS.some((m) => match(m, pat(key, path)));
export const fixedKeys = (key: string, path: Path) => FIXED_KEYS.some((m) => match(m, pat(key, path)));

export const getIn = (root: Json | undefined, path: Path): Json | undefined =>
  path.reduce<Json | undefined>((v, s) => (v == null || typeof v !== 'object' ? undefined : (v as Record<string | number, Json>)[s as never]), root);

/** Đặt giá trị theo đường dẫn, trả về bản mới (không sửa bản cũ: chỉ chép các nút trên đường đi) */
export const setIn = (root: Json, path: Path, val: Json): Json => {
  if (!path.length) return val;
  const [h, ...rest] = path;
  const child = getIn(root, [h]) as Json;
  const next = setIn(child, rest, val);
  if (Array.isArray(root)) { const c = root.slice(); c[h as number] = next; return c; }
  return { ...(root as JsonObject), [h]: next };
};
/** Sửa nút cha (mảng hoặc đối tượng) bằng hàm, trả về bản mới */
export const updateIn = (root: Json, path: Path, fn: (v: Json) => Json): Json => setIn(root, path, fn(getIn(root, path) as Json));

/** Tên các mục cần cho nhãn: tên bé, tên khóa, tên module (đọc từ bản đang sửa) */
export interface LabelCtx { buddies?: JsonObject; courses?: Json[]; modules?: JsonObject }
const nameOf = (o: Json | undefined) => (isObj(o) && typeof o.name === 'string' ? o.name : '');

export const keyLabel = (key: string, path: Path, k: string, c: LabelCtx = {}) => {
  const p = pat(key, path);
  if (match('BUDDIES.*.lines', p) || match('BUBBLES.*', p)) return LINE_KIND[k] || k;
  if ((key === 'BUBBLES' || key === 'BUDDIES') && !path.length) return nameOf(c.buddies?.[k]) || k;
  if ((key === 'COURSE_INFO' || key === 'SYLLABUS') && !path.length) {
    const co = (c.courses || []).find((x) => isObj(x) && x.id === k) as JsonObject | undefined;
    return co ? (co.title || co.exam + ' ' + co.target) + ' · ' + k : k;
  }
  if (key === 'MODULES' && !path.length) return nameOf(c.modules?.[k]) || k;
  return F[k] || k;
};
export const fieldLabel = (key: string, path: Path, k: string | number, c: LabelCtx = {}): string => {
  const s = String(k);
  if (KF[key] && KF[key][s]) return KF[key][s];
  if (key === 'PHRASES' && s === 'p') return 'Câu mẫu';
  if (key === 'SHADOW' && s === 's') return 'Các câu nói mẫu';
  if (key === 'PATHS') return s;
  return isMap(key, path) ? keyLabel(key, path, s, c) : F[s] || s;
};

export const titleOf = (v: Json | undefined, i: number): string => {
  if (v === undefined) return '#' + (i + 1);
  if (isScalar(v)) return String(v).slice(0, 60);
  if (Array.isArray(v)) { const s = v.find((x) => typeof x === 'string' && x.trim()) as string | undefined; return s ? s.slice(0, 60) : '#' + (i + 1); }
  const t = v.title ?? v.name ?? v.p ?? v.q ?? v.task ?? v.part ?? v.id ?? v.instr;
  const pre = v.no != null && v.parts ? 'Buổi ' + v.no + ' · ' : typeof v.kind === 'string' ? (KIND[v.kind] || v.kind) + ' · ' : '';
  return (pre + (t != null ? String(t) : '#' + (i + 1))).slice(0, 70);
};
export const crumbLabel = (key: string, root: Json, path: Path, i: number, c: LabelCtx = {}) => {
  const par = getIn(root, path.slice(0, i)), s = path[i];
  return typeof s === 'number' ? titleOf(Array.isArray(par) ? par[s] : undefined, s) : fieldLabel(key, path.slice(0, i), s, c);
};

/** Bản rỗng để thêm mục mới: giữ khung dữ liệu và các trường phân loại */
export const blank = (v: Json, k?: string): Json => {
  if (Array.isArray(v)) { if (!v.length) return []; return isScalar(v[0]) ? v.slice(0, 4).map((x) => blank(x)) : [blank(v[0])]; }
  if (isObj(v)) { const o: JsonObject = {}; Object.keys(v).forEach((x) => { o[x] = KEEP.includes(x) ? v[x] : blank(v[x], x); }); return o; }
  if (typeof v === 'number') return 0;
  if (typeof v === 'boolean') return false;
  void k;
  return '';
};
export const uniqId = (arr: Json[], id: string) => {
  const has = (y: string) => arr.some((o) => isObj(o) && o.id === y);
  if (!has(id + '-moi')) return id + '-moi';
  let n = 2, x = (id || 'moi') + '-' + n;
  while (has(x)) x = id + '-' + ++n;
  return x;
};
export const summary = (x: JsonObject) => Object.keys(x).map((k) => (F[k] || k) + (Array.isArray(x[k]) ? ' (' + (x[k] as Json[]).length + ')' : '')).join(' · ');

/** Bỏ dấu tiếng Việt, viết thường: dùng cho tìm kiếm */
export const norm = (s: unknown) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
export const same = (a: unknown, b: unknown) => a === b || JSON.stringify(a) === JSON.stringify(b);
export const clone = <T,>(v: T): T => (v === undefined ? v : JSON.parse(JSON.stringify(v)));
