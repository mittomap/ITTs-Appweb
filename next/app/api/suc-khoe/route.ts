import { coDb, db } from '../../../lib/db';
import { giaiMa } from '../../../lib/may-chu/chung';

/* Máy chủ còn sống không, thiếu biến nào (chỉ nói có hay chưa, không lộ giá trị) */
/* Mã này cần database ở phiên bản nào (bang/*.sql): database cũ hơn thì báo chưa ổn */
const CAN = Number(process.env.SO_BANG || 0);
export const dynamic = 'force-dynamic';
export async function GET() {
  let bang = 0; try { if (coDb()) bang = (await db.query('select count(*)::int n from migrations.pgmigrations')).rows[0].n; } catch { /* chưa tạo bảng hoặc database không nối được */ }
  let docMa = true; /* DATA_KEY có đọc được số giấy tờ đã lưu không */
  try { const x = bang ? (await db.query("select code, id_number_encrypted from exam_registrations where id_number_encrypted <> '' order by created_at limit 1")).rows[0] : null; if (x) giaiMa(x.id_number_encrypted, 'thi:' + x.code); } catch { docMa = false; }
  const r = { ok: bang >= CAN && bang > 0 && docMa && (process.env.MENTOR_KEY || '').length >= 8 && /^[0-9a-f]{64}$/i.test(process.env.DATA_KEY || ''), database: bang > 0, phienBan: bang, phienBanCan: CAN, quanTri: (process.env.MENTOR_KEY || '').length >= 8, docMa, maHoa: /^[0-9a-f]{64}$/i.test(process.env.DATA_KEY || '') };
  return Response.json(r, { status: r.ok ? 200 : 503, headers: { 'Cache-Control': 'no-store' } });
}
