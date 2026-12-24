/* Nội dung xuất bản từ admin (thay việc tải file content-data.js rồi đưa lên tay), action noi_dung_*.
   Mỗi lần xuất bản là một phiên bản; học viên dùng bản mới nhất; quay lại = chép bản cũ thành bản mới nhất nên không mất lịch sử. Giữ 50 bản gần nhất. */
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { coDb, db, giaoDich } from '../db';
import { chu, laQuanTri, loi, ngayGio, SAI_KHOA, type P, type TraLoi } from './chung';

const TO_DA = 4_000_000; /* Vercel nhận tối đa 4,5 MB mỗi yêu cầu */
const CAT = 'delete from app_content_versions where id not in (select id from app_content_versions order by id desc limit 50)';
const mucLuc = async () => (await db.query('select id, note, by_name, created_at, length(data::text) n from app_content_versions order by id desc limit 50')).rows.map((r) => ({ id: Number(r.id), note: r.note, by: r.by_name, at: ngayGio(r.created_at), n: r.n }));

export async function noiDung(p: P): Promise<TraLoi> {
  const act = p.action.replace(/^noi_dung_/, '');
  if (!laQuanTri(p.key)) return SAI_KHOA;
  if (act === 'list') return { ok: true, list: await mucLuc() };
  if (act === 'xuat') {
    const s = String(p.data || ''); if (!s || s.length > TO_DA) return loi('big');
    try { const v = JSON.parse(s); if (!v || typeof v !== 'object' || Array.isArray(v)) return loi('data'); } catch { return loi('data'); }
    /* goc: bản người này đang sửa dựa trên. Có người khác vừa xuất bản thì báo, không đè */
    return giaoDich('noi-dung', async (c) => {
      const cu = Number((await c.query('select coalesce(max(id), 0) id from app_content_versions')).rows[0].id);
      if (String(p.goc ?? cu) !== String(cu) && p.de !== '1') return loi('new');
      const id = Number((await c.query('insert into app_content_versions (data, note, by_name) values ($1, $2, $3) returning id', [s, chu(p.note, 200), chu(p.by, 60)])).rows[0].id);
      await c.query(CAT);
      return { ok: true, id };
    });
  }
  if (act === 'lai') { /* quay lại bản cũ */
    const r = await giaoDich('noi-dung', async (c) => { const x = await c.query("insert into app_content_versions (data, note, by_name) select data, 'Dùng lại bản lúc ' || to_char(created_at at time zone 'Asia/Ho_Chi_Minh', 'HH24:MI DD/MM'), $2 from app_content_versions where id = $1 returning id", [Number(p.id) || 0, chu(p.by, 60)]); await c.query(CAT); return x; });
    return r.rows[0] ? { ok: true, id: Number(r.rows[0].id) } : loi('id');
  }
  return loi('action');
}

type Ban = { id: number; js: string; hong?: boolean; chuaNho?: boolean };
/* Nội dung đang dùng: bản mới nhất trong database; chưa xuất bản lần nào thì dùng content-data.js trong mã nguồn.
   Database lỗi thì KHÔNG lặng lẽ dùng bản mã nguồn (giá cũ, ưu đãi cũ): trả bản gần nhất còn nhớ; máy chủ vừa bật chưa nhớ gì thì app tự tải lại trang vài lần. hong: không cho bộ đệm giữ */
let NHO: Ban | null = null;
export async function banDangDung(): Promise<Ban> {
  const goc = async () => ({ id: 0, js: await readFile(path.join(process.cwd(), '.goi/content-data.js'), 'utf8') });
  if (!coDb()) return goc();
  try {
    const m = (await db.query('select max(id) id from app_content_versions')).rows[0].id;
    if (m == null) return (NHO = await goc());
    if (NHO && NHO.id === Number(m)) return NHO; /* chỉ đọc cả nội dung khi có bản mới */
    const r = (await db.query('select id, data::text d from app_content_versions order by id desc limit 1')).rows[0];
    /* \u2028, \u2029 hợp lệ trong JSON nhưng từng là xuống dòng trong JS: giữ an toàn cho trình duyệt cũ */
    return (NHO = { id: Number(r.id), js: `window.ITTS_CONTENT_ID = ${r.id};\nwindow.ITTS_CONTENT = ` + r.d.replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029') + ';' });
  } catch (e: any) {
    console.error('Không đọc được nội dung xuất bản:', e?.code || e?.message);
    if (NHO) return { ...NHO, hong: true };
    return { ...(await goc()), hong: true, chuaNho: true };
  }
}
/* Chạy trước mã app: tải lại sau 3 giây, nhiều nhất 3 lần; vẫn hỏng thì nói với người đang xem */
export const TAI_LAI = `\n;(function () { try { var k = 'itts-nd-lai', n = +sessionStorage.getItem(k) || 0; if (n < 3) { sessionStorage.setItem(k, n + 1); setTimeout(function () { location.reload(); }, 3000); } else { sessionStorage.removeItem(k); window.addEventListener('load', function () { setTimeout(function () { if (window.App && App.toast) App.toast('Chưa tải được nội dung mới nhất, giá đang hiện có thể là giá cũ. Bạn tải lại trang nhé.', { type: 'warn', long: true }); }, 1200); }); } } catch (e) {} })();`;
export const TAI_DU = `\n;try { sessionStorage.removeItem('itts-nd-lai'); } catch (e) {}`;
