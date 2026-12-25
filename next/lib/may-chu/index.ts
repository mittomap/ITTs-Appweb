/* Cổng vào máy chủ: cùng giao thức với Apps Script (action=mentor_..., trả JSON { ok, ... }) nên app hiện có dùng được ngay, không sửa phía học viên. */
import { bai } from './bai';
import { loi, type P, type TraLoi } from './chung';
import { don } from './don';
import { hoi } from './hoi';
import { mentor } from './mentor';
import { noiDung } from './noi-dung';
import { taiKhoan } from './tai-khoan';
import { thi } from './thi';

/* Tài trợ thành viên nằm ở máy chủ web giới thiệu: app bản cũ còn gọi vào đây thì chuyển tiếp (afi.gs) */
async function taiTro(p: P): Promise<TraLoi> {
  const act = p.action.replace(/^mentor_afi_/, ''); if (!/^(ping|look|hold|act|paid|check|me|give|drop|sent|vid|viddel)$/.test(act)) return loi('moved');
  const { key: _k, _ip, ...q } = p;
  try { return await (await fetch('https://thetutors.edu.vn/api/tai-tro', { method: 'POST', body: new URLSearchParams({ ...q, action: act }), signal: AbortSignal.timeout(15000) })).json(); } catch { return loi('net'); }
}

const NHOM: [RegExp, (p: P) => Promise<TraLoi>][] = [[/^mentor_tk_/, taiKhoan], [/^mentor_ord_/, don], [/^mentor_thi_/, thi], [/^mentor_bai_/, bai], [/^mentor_hoi_/, hoi], [/^mentor_afi_/, taiTro], [/^noi_dung_/, noiDung], [/^mentor_/, mentor]];

export async function xuLy(p: P): Promise<TraLoi> {
  p.action = String(p.action || '');
  for (const k in p) if (typeof p[k] === 'string' && p[k].includes('\0')) p[k] = p[k].replaceAll('\0', ''); /* PostgreSQL không nhận ký tự NUL */
  const n = NHOM.find(([re]) => re.test(p.action)); if (!n) return loi('action');
  try { return await n[1](p); }
  catch (e: any) {
    /* 55P03: chờ khóa quá lâu. Lỗi khác ghi nhật ký tên việc và mã lỗi, không ghi dữ liệu học viên */
    if (e?.code === '55P03') return loi('busy');
    console.error('Lỗi máy chủ', p.action, e?.code || '', e?.message || e); return loi(e?.code === 'no_db' ? 'no_db' : 'server');
  }
}
