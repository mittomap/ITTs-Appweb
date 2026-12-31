/* Cổng vào máy chủ: cùng giao thức với Apps Script (action=mentor_..., trả JSON { ok, ... }) nên app hiện có dùng được ngay, không sửa phía học viên. */
import { bai } from './bai';
import { loi, type P, type TraLoi } from './chung';
import { don } from './don';
import { hoi } from './hoi';
import { mentor } from './mentor';
import { cuaNhanVien, nhanVien } from './nhan-vien';
import { noiDung } from './noi-dung';
import { taiKhoan } from './tai-khoan';
import { taiTro } from './tai-tro';
import { thi } from './thi';

const NHOM: [RegExp, (p: P) => Promise<TraLoi>][] = [[/^mentor_tk_/, taiKhoan], [/^mentor_ord_/, don], [/^mentor_thi_/, thi], [/^mentor_bai_/, bai], [/^mentor_hoi_/, hoi], [/^mentor_afi_/, taiTro], [/^mentor_nv_/, nhanVien], [/^noi_dung_/, noiDung], [/^mentor_/, mentor]];

export async function xuLy(p: P): Promise<TraLoi> {
  p.action = String(p.action || '');
  for (const k in p) if (typeof p[k] === 'string' && p[k].includes('\0')) p[k] = p[k].replaceAll('\0', ''); /* PostgreSQL không nhận ký tự NUL */
  const n = NHOM.find(([re]) => re.test(p.action)); if (!n) return loi('action');
  try { const sau = await cuaNhanVien(p); return typeof sau === 'function' ? sau(await n[1](p)) : sau; }
  catch (e: any) {
    /* 55P03: chờ khóa quá lâu. Lỗi khác ghi nhật ký tên việc và mã lỗi, không ghi dữ liệu học viên */
    if (e?.code === '55P03') return loi('busy');
    console.error('Lỗi máy chủ', p.action, e?.code || '', e?.message || e); return loi(e?.code === 'no_db' ? 'no_db' : 'server');
  }
}
