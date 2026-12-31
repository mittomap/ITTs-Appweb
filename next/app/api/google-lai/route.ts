import { revalidatePath } from 'next/cache';
import { laQuanTri } from '../../../lib/may-chu/chung';
import { TRANG } from '../../../lib/may-chu/google';

/* Dựng lại các trang được lên Google sau khi xuất bản (app/api/may-chu gọi). Không có bước này thì lượt vào đầu tiên của Google ở trang vắng khách vẫn nhận lệnh cũ */
const khoa = (r: Request) => { try { return decodeURI(r.headers.get('x-khoa') || ''); } catch { return ''; } };
export async function POST(req: Request) {
  if (!laQuanTri(khoa(req))) return Response.json({ ok: false }, { status: 403 });
  revalidatePath('/'); /* trang chủ không lên Google nhưng mang thẻ xác minh tên miền */
  TRANG.forEach((p) => revalidatePath(p ? `/${p}/` : '/'));
  return Response.json({ ok: true, n: TRANG.length });
}
