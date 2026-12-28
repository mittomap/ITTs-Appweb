/* Nội dung xuất bản từ admin (thay việc tải file content-data.js rồi đưa lên tay), action noi_dung_*.
   Mỗi lần xuất bản là một phiên bản; học viên dùng bản mới nhất; quay lại = chép bản cũ thành bản mới nhất nên không mất lịch sử. Giữ 50 bản gần nhất.
   Bài học, đề không nằm trong bản này mà ở bảng riêng (kho.ts); một lần xuất bản gồm cả hai. */
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { coDb, db, giaoDich } from '../db';
import { apDung, boKhoKhoiBlob, boNhap, docMuc, kho, khungHien, layNhap, tenNguoi, veBan } from './kho';
import { chu, laQuanTri, loi, ngayGio, SAI_KHOA, type P, type TraLoi } from './chung';

const TO_DA = 4_000_000; /* Vercel nhận tối đa 4,5 MB mỗi yêu cầu */
/* Giữ 50 bản gần nhất, và bản có lần cuối mỗi mục bị xóa, mỗi nhóm bị xếp lại thứ tự trong admin: lần nhập từ file dựa vào đó để không đưa lại mục đã xóa (napNguon ở kho.ts) */
const CAT = "delete from content_versions where id not in (select id from content_versions order by version_number desc limit 50) and id not in (select distinct on (g.item_key) g.version_id from content_changes g join content_versions v on v.id = g.version_id where v.published_by <> 'Tự động' and (g.data_after is null or starts_with(g.item_key, 'tt:')) order by g.item_key, g.change_number desc)";
const mucLuc = async () => (await db.query('select version_number id, note, published_by, published_at, length(data::text) n from content_versions order by version_number desc limit 50')).rows.map((r) => ({ id: Number(r.id), note: r.note, by: r.published_by, at: ngayGio(r.published_at), n: r.n }));

export async function noiDung(p: P): Promise<TraLoi> {
  const act = p.action.replace(/^noi_dung_/, '');
  if (!laQuanTri(p.key)) return SAI_KHOA;
  if (act !== 'list' && act !== 'xuat' && act !== 'lai') return kho(act, p);
  if (act === 'list') return { ok: true, list: await mucLuc() };
  if (act === 'xuat') { /* data: phần ngoài kho bài (giá, chữ, tour...); muc: danh sách nháp trong kho được xuất bản lần này */
    const s = String(p.data || ''); if (!s || s.length > TO_DA) return loi('big');
    let v: any, us: { u: string; v?: number }[]; try { v = JSON.parse(s); us = JSON.parse(String(p.muc || '[]')); if (Array.isArray(us)) us = us.map((x: any) => (typeof x === 'string' ? { u: x } : x)); /* v: số bản nháp người bấm đang thấy */ } catch { return loi('data'); }
    if (!v || typeof v !== 'object' || Array.isArray(v) || !Array.isArray(us) || us.some((x) => typeof x?.u !== 'string')) return loi('data');
    const moi = JSON.stringify(boKhoKhoiBlob(v));
    /* goc: bản người này đang sửa dựa trên. Có người khác vừa xuất bản phần ngoài kho thì báo, không đè; bài học, đề đã được kiểm từng mục lúc lưu nháp */
    return giaoDich('noi-dung', async (c) => {
      const cu = (await c.query('select version_number id, data::text d from content_versions order by version_number desc limit 1')).rows[0], goc = Number(p.goc ?? (cu ? cu.id : 0)), by = tenNguoi(p.by);
      if (cu && Number(cu.id) !== goc && p.de !== '1' && moi !== cu.d) { const g = (await c.query('select data::text d from content_versions where version_number = $1', [goc])).rows[0]; if ((g ? g.d : '') !== cu.d) return loi('new'); }
      const N = us.length ? await layNhap(c, us) : { doi: [], hong: [], cu: [], mo: [], ky: [] }; if (N.cu.length) return { ...loi('cu'), muc: N.cu.map((x) => x.u), by: N.cu[0].by }; if (N.mo.length) return { ...loi('mo'), muc: N.mo }; if (N.hong.length) return { ...loi('hong'), muc: N.hong }; if (N.ky.length) return { ...loi('ky_thi'), muc: N.ky };
      const id = Number((await c.query('insert into content_versions (data, note, published_by) values ($1, $2, $3) returning version_number id', [moi, chu(p.note, 200), by])).rows[0].id);
      const doi = await apDung(c, N.doi, id, by); await boNhap(c, N.doi);
      await c.query(CAT);
      return { ok: true, id, doi };
    });
  }
  if (act === 'lai') { /* quay lại bản cũ. Bài học, đề chỉ lùi khi bai = 1: lùi để sửa một giá sai không được làm mất bài đồng nghiệp vừa soạn. xem = 1: chỉ trả danh sách bài sẽ bị lùi */
    if (p.xem === '1') {
      const so = (await db.query("select (select (data::jsonb - '_mv')::text from content_versions where version_number = $1) = (select (data::jsonb - '_mv')::text from content_versions order by version_number desc limit 1) g", [Number(p.id) || 0])).rows[0].g; if (so == null) return loi('id');
      const T = (await veBan(db, Number(p.id) || 0)).filter((x) => !x.u.startsWith('tt:')), H = await docMuc(db, T.map((x) => x.u)); return { ok: true, giong: so, muc: T.filter((x) => JSON.stringify(x.data) !== JSON.stringify(H[x.u] ?? null)).map((x) => x.u) };
    }
    return giaoDich('noi-dung', async (c) => {
      const cu = Number(p.id) || 0, by = tenNguoi(p.by), x = (await c.query("insert into content_versions (data, note, published_by) select data, 'Dùng lại bản lúc ' || to_char(published_at at time zone 'Asia/Ho_Chi_Minh', 'HH24:MI DD/MM'), $2 from content_versions where version_number = $1 returning version_number id", [cu, by])).rows[0];
      if (!x) return loi('id'); const id = Number(x.id); if (p.bai === '1') await apDung(c, await veBan(c, cu), id, by); await c.query(CAT); return { ok: true, id };
    });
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
    const m = (await db.query('select max(version_number) id from content_versions')).rows[0].id;
    if (m == null) return (NHO = await goc());
    if (NHO && NHO.id === Number(m)) return NHO; /* chỉ đọc cả nội dung khi có bản mới */
    const r = (await db.query('select version_number id, data::text d from content_versions order by version_number desc limit 1')).rows[0];
    /* \u2028, \u2029 hợp lệ trong JSON nhưng từng là xuống dòng trong JS: giữ an toàn cho trình duyệt cũ */
    return (NHO = { id: Number(r.id), js: `window.ITTS_CONTENT_ID = ${r.id};\nwindow.ITTS_CONTENT = ` + r.d.replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029') + ';' + (await khungHien()) });
  } catch (e: any) {
    console.error('Không đọc được nội dung xuất bản:', e?.code || e?.message);
    if (NHO) return { ...NHO, hong: true };
    return { ...(await goc()), hong: true, chuaNho: true };
  }
}
/* Chạy trước mã app: tải lại sau 3 giây, nhiều nhất 3 lần; vẫn hỏng thì nói với người đang xem */
export const TAI_LAI = `\n;(function () { try { var k = 'itts-nd-lai', n = +sessionStorage.getItem(k) || 0; if (n < 3) { sessionStorage.setItem(k, n + 1); setTimeout(function () { location.reload(); }, 3000); } else { sessionStorage.removeItem(k); window.addEventListener('load', function () { setTimeout(function () { if (window.App && App.toast) App.toast('Chưa tải được nội dung mới nhất, giá đang hiện có thể là giá cũ. Bạn tải lại trang nhé.', { type: 'warn', long: true }); }, 1200); }); } } catch (e) {} })();`;
export const TAI_DU = `\n;try { sessionStorage.removeItem('itts-nd-lai'); } catch (e) {}`;
