import type { NextApiRequest, NextApiResponse } from 'next';
import { laQuanTri } from '../../lib/may-chu/chung';
import { TRANG } from '../../lib/may-chu/google';

/* Dựng lại ngay các trang được lên Google sau khi xuất bản (app/api/may-chu gọi). Không có bước này thì lượt vào đầu tiên của Google ở trang vắng khách vẫn nhận lệnh cũ */
const khoa = (r: NextApiRequest) => { try { return decodeURI(String(r.headers['x-khoa'] || '')); } catch { return ''; } };
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST' || !laQuanTri(khoa(req))) return res.status(403).json({ ok: false });
  const hong: string[] = []; await Promise.all(TRANG.map((p) => res.revalidate('/' + p + '/').catch(() => { hong.push(p); })));
  if (hong.length) console.error('Chưa dựng lại được:', hong.join(', '));
  return res.json({ ok: !hong.length, n: TRANG.length - hong.length });
}
