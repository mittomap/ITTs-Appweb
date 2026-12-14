/* Sinh cấu hình trình sửa từ admin cũ (../src/admin/admin.js, ../src/js/content.js), để tính năng / nội dung mới
   các thread thêm vào admin cũ tự có trong admin Next.js. Sinh lại các file:
     src/lib/content/keys.ts   (CONTENT_KEYS)
     src/lib/schema/sections.ts (menu, mục, mô tả)
     src/lib/schema/labels.ts   (nhãn chữ)
     src/lib/schema/slugs.ts    (đường dẫn từng mục)
     src/components/ui/icons.tsx (bộ line icon)
   KHÔNG sửa tay các file này khi admin cũ còn dùng; sửa ở admin cũ rồi chạy:  npm run sync
   Khi bỏ hẳn admin cũ: xóa script này, từ đó sửa trực tiếp các file trên. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const APP = path.resolve(HERE, '../..'), ROOT = path.resolve(HERE, '..');
const adm = fs.readFileSync(path.join(APP, 'src/admin/admin.js'), 'utf8');
const cjs = fs.readFileSync(path.join(APP, 'src/js/content.js'), 'utf8');
const GEN = '/* SINH TỰ ĐỘNG từ admin cũ bằng npm run sync (scripts/sync-schema.mjs). Không sửa tay. */\n';

/* Lấy nguyên văn một hằng (object / mảng) theo tên, đếm ngoặc, bỏ qua chuỗi */
function lit(src, name) {
  const i = src.indexOf('const ' + name + ' = ');
  if (i < 0) throw new Error('Không tìm thấy ' + name);
  const j = src.indexOf('=', i) + 2, open = src[j], close = open === '{' ? '}' : ']';
  let d = 0, k = j, q = null;
  for (; k < src.length; k++) {
    const c = src[k];
    if (q) { if (c === '\\') { k++; continue; } if (c === q) q = null; continue; }
    if (c === "'" || c === '"' || c === '`') { q = c; continue; }
    if (c === open) d++; else if (c === close) { d--; if (!d) break; }
  }
  return src.slice(j, k + 1);
}
const write = (rel, s) => fs.writeFileSync(path.join(ROOT, rel), s);

/* 1. Khóa nội dung */
write('src/lib/content/keys.ts', GEN + `/* Danh sách khóa dữ liệu nội dung, giống A.CONTENT_KEYS trong src/js/content.js của app. */
export const CONTENT_KEYS = ${lit(cjs, 'KEYS')} as const;

export type ContentKey = (typeof CONTENT_KEYS)[number];
export const isContentKey = (k: string): k is ContentKey => (CONTENT_KEYS as readonly string[]).includes(k);
`);

/* 2. Menu và mục: link #/... của admin cũ thành /... */
write('src/lib/schema/sections.ts', GEN + `/* Cấu trúc menu và các mục của trang quản trị. Mỗi mục là một trang:
   - id là khóa dữ liệu (COURSES...): trang sửa chung cho khóa đó (bảng / biểu mẫu tự sinh theo dữ liệu)
   - có keys: trang gộp nhiều khóa dữ liệu
   - id khác (dash, publish...): trang riêng, khai báo ở components/pages/Router.tsx */
import type { IconName } from '@/components/ui/icons';

export interface SectionItem {
  id: string;
  name: string;
  ic?: IconName;
  desc?: string;
  /** Cột hiện ở bảng danh sách */
  cols?: string[];
  /** Tên một mục, dùng ở nút “Thêm …” */
  one?: string;
  /** Trường phân loại: nút Thêm tách theo giá trị của trường này */
  disc?: string;
  /** Trang gộp nhiều khóa dữ liệu */
  keys?: string[];
  /** Ẩn khỏi menu (vẫn mở được bằng link) */
  hidden?: boolean;
  /** Link riêng thay cho link mặc định */
  href?: string;
}
export interface SectionGroup { g: string; ic?: IconName; hidden?: boolean; items: SectionItem[] }

export const SECTIONS: SectionGroup[] = ${lit(adm, 'SECTIONS').replace(/href: '#\//g, "href: '/")};

export type Section = SectionItem & { g: string };
export const SEC: Record<string, Section> = {};
SECTIONS.forEach((g) => g.items.forEach((s) => { SEC[s.id] = { ...s, g: g.g, ic: s.ic || g.ic }; }));
export const secOfKey = (k: string): Section | undefined => SEC[k] || Object.values(SEC).find((s) => s.keys && s.keys.includes(k));
`);

/* 3. Nhãn chữ */
const T = { KEY_NAME: 'Dict', KEY_HELP: 'Dict', KF: 'Record<string, Dict>', F: 'Dict', LINE_KIND: 'Dict', SKILL: 'Dict', KIND: 'Dict', LONG: 'string[]', WIDE: 'string[]', KEEP: 'string[]', TUPLES: '[string, string[]][]', MAPS: 'string[]', FIXED_KEYS: 'string[]' };
write('src/lib/schema/labels.ts', GEN + `/* Nhãn tiếng Việt cho trình sửa chung.
   - KEY_NAME: tên khóa dữ liệu; KEY_HELP: lời giải thích dưới tên
   - F: nhãn theo tên trường (dùng chung mọi khóa); KF: nhãn riêng theo khóa (cùng tên trường, nghĩa khác)
   - TUPLES: nhãn cột cho dữ liệu dạng hàng (mảng) theo mẫu đường dẫn; MAPS: chỗ dữ liệu là map (khóa do người dùng đặt) */
import { SECTIONS } from './sections';
type Dict = Record<string, string>;
const QT = ${lit(adm, 'QT')};

${Object.entries(T).map(([n, t]) => `export const ${n}: ${t} = ${lit(adm, n)};`).join('\n\n')}

/* Khóa dữ liệu có mục riêng trên menu thì lấy tên mục làm tên khóa (giống admin cũ) */
SECTIONS.forEach((g) => g.items.forEach((s) => { if (!KEY_NAME[s.id] && /^[A-Z_]+$/.test(s.id)) KEY_NAME[s.id] = s.name; }));
`);

/* 4. Đường dẫn từng mục */
write('src/lib/schema/slugs.ts', GEN + `/** Mục → đường dẫn (giống link #/... của admin cũ) */
export const SLUG: Record<string, string> = ${lit(adm, 'SLUG')};
`);

/* 5. Icon */
const body = lit(adm, 'IC');
const rows = [...body.matchAll(/(\w+): SVG\('([^']*)'(?:, (\d+))?\)/g)].map((m) => [m[1], m[2], m[3] || 18]);
rows.push(['check', '<path d="M5 12l5 5L20 7"/>', 16]);
write('src/components/ui/icons.tsx', GEN + `/* Bộ line icon chung (nét 2, màu theo chữ), lấy từ IC trong src/admin/admin.js. */
const PATHS = {
${rows.map((r) => `  ${r[0]}: [${JSON.stringify(r[1])}, ${r[2]}]`).join(',\n')}
} as const;

export type IconName = keyof typeof PATHS;

export function Icon({ name, size }: { name: IconName; size?: number }) {
  const [d, s] = PATHS[name];
  const n = size ?? s;
  return <svg width={n} height={n} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: d }} />;
}
`);
console.log('Đã sinh cấu hình từ admin cũ: ' + rows.length + ' icon, ' + (lit(adm, 'SECTIONS').match(/\bid: '/g) || []).length + ' mục.');
