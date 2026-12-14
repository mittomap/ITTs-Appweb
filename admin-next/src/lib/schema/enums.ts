/* Ô chọn (danh sách giá trị cố định) theo khóa dữ liệu và tên trường, giống enumOf của admin cũ.
   Giá trị lấy từ meta.json (npm run seed) và từ nội dung đang sửa (tên khóa học). */
import meta from '@seed/meta.json';
import type { Json } from '@/lib/content/types';
import { isObj } from '@/lib/content/types';
import { SKILL } from './labels';

type Names = Record<string, string>;
const courseName = (c: Record<string, Json>) => String(c.title || c.exam + ' ' + c.target);
const centerIds = (centers: Json | undefined) => (Array.isArray(centers) ? centers.filter(isObj).map((c) => String(c.id)) : []);

export interface EnumCtx { courses?: Json; centers?: Json }
/** [danh sách giá trị, tên hiển thị từng giá trị] hoặc [null] nếu trường không phải ô chọn */
export function enumOf(key: string, k: string, c: EnumCtx = {}): [string[] | null, Names | null] {
  const courses = Array.isArray(c.courses) ? c.courses.filter(isObj) : [];
  const courseNames = Object.fromEntries(courses.map((x) => [String(x.id), courseName(x)]));
  const N = (o: Names): [string[], Names] => [Object.keys(o), o];
  if (key === 'GUIDEBOOK' && k === 'book') return N({ 'hoc-vien': 'Sổ tay học viên', 'quan-tri': 'Sổ tay quản trị' });
  if (key === 'UPSELL' && k === 'course') return N({ '': 'Tự chọn: khóa tiếp theo trong lộ trình', ...courseNames });
  if (key === 'ADMIN_TOUR' || (key === 'ADMIN_GUIDES' && k === 'tour')) {
    if (k === 'at') return N(meta.adminTourAt as Names);
    const pages = Object.fromEntries(Object.entries(meta.adminTourPages).map(([p, v]) => [p, v.name]));
    if (k === 'page') return N(pages);
    if (k === 'tour') return N({ '': '(không có)', ...pages });
  }
  if (key === 'COURSE_TITLES') {
    if (k === 'rule') return N(meta.titleRules as Names);
    if (k === 'course') return N({ '': 'Mọi khóa', ...courseNames });
    if (k === 'exam') return N({ '': 'Mọi kỳ thi', VSTEP: 'VSTEP', APTIS: 'APTIS' });
  }
  if (k === 'skill') return [Object.keys(SKILL), Object.fromEntries(Object.keys(SKILL).map((s) => [s, SKILL[s] + ' (' + s + ')']))];
  if (k === 'exam') return [['VSTEP', 'APTIS'], null];
  if (k === 'center') return [centerIds(c.centers), null];
  if (k === 'at') return N(meta.tourAt as Names);
  if (k === 'mood') return N(meta.tourMoods as Names);
  if (k === 'page') return N(Object.fromEntries(Object.entries(meta.tourPages).map(([p, v]) => [p, v.name])));
  return [null, null];
}
/** Khóa có ô chọn luôn hiện danh sách (kể cả khi giá trị hiện tại không có trong danh sách) */
export const TOURISH = (key: string) => ['UPSELL', 'TOUR', 'ADMIN_TOUR', 'ADMIN_GUIDES', 'COURSE_TITLES'].includes(key);
