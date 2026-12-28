/* Câu trợ lý bé chưa trả lời được và phản ánh lỗi nội dung (chuyển từ hoi.gs), action mentor_hoi_*. Mỗi loại giữ 500 dòng mới nhất. */
import { db, giaoDich, type Db } from '../db';
import { chu, laQuanTri, loi, ngayGio, SAI_KHOA, type P, type TraLoi } from './chung';

const VI_SAO = ['khong', 'nguoi', 'chon', 'sai'], TT = ['new', 'doing', 'pub', 'fixed', 'skip'];
type Bang = 'content_reports' | 'assistant_misses';
const ma = (v: unknown) => chu(v, 30).replace(/[^a-z0-9]/gi, '');
const link = (v: unknown) => { const s = String(v || '').slice(0, 200); return /^#\/[\w\-\/.~%]*$/.test(s) ? s : ''; };
const doc = (s: unknown, n: number): any => { try { const o = JSON.parse(String(s || '').slice(0, n)); return o && typeof o === 'object' ? o : null; } catch { return null; } };
const LUC = { content_reports: 'created_at', assistant_misses: 'last_asked_at' }; /* cột giờ của từng bảng */
const giu500 = (c: Db, b: Bang) => c.query(`delete from ${b} where id in (select id from ${b} order by ${LUC[b]} desc offset 500)`);
/* Một phút nhận tối đa 30 dòng: chặn gửi dồn */
const donDap = async (c: Db, b: Bang) => (await c.query(`select count(*)::int n from ${b} where ${LUC[b]} > now() - interval '1 minute'`)).rows[0].n >= 30;

export async function hoi(p: P): Promise<TraLoi> {
  const act = p.action.replace(/^mentor_hoi_/, '');
  if (act === 'rpadd') {
    const v = doc(p.o, 4000); if (!v) return loi('data');
    const ph = chu(v.phone, 15).replace(/\D/g, ''), id = ma(v.id), at = Date.now();
    const o = { id, at, where: chu(v.where, 200), key: /^[A-Z_0-9]{2,40}$/.test(String(v.key || '')) ? v.key : null, path: Array.isArray(v.path) ? v.path.slice(0, 12).map((x: unknown) => (typeof x === 'number' ? x : String(x).replace(/[^\w\-]/g, '').slice(0, 60))) : null,
      link: link(v.link), ed: link(v.ed) || null, reason: chu(v.reason, 80), q: chu(v.q, 6), text: chu(v.text, 600), status: 'new', name: chu(v.name, 80), phone: /^0\d{9}$/.test(ph) ? ph : '' };
    if (!id || !o.where) return loi('data');
    return giaoDich('phan-anh', async (c) => {
      if ((await c.query('select 1 from content_reports where code = $1', [id])).rows[0]) return { ok: true };
      if (await donDap(c, 'content_reports')) return loi('many');
      await c.query('insert into content_reports (code, status, data, created_at) values ($1, $2, $3, $4)', [id, 'new', JSON.stringify(o), new Date(at)]); await giu500(c, 'content_reports'); return { ok: true };
    });
  }
  if (act === 'add') {
    const v = doc(p.o, 2000); if (!v) return loi('data');
    const id = ma(v.id), q = chu(v.q, 300), why = VI_SAO.includes(v.why) ? v.why : 'khong'; if (!id || !q) return loi('data');
    return giaoDich('tro-ly', async (c) => {
      if (await donDap(c, 'assistant_misses')) return { ok: true };
      const cu = await c.query('update assistant_misses set ask_count = ask_count + 1, last_asked_at = now() where id = (select id from assistant_misses where lower(question) = lower($1) and miss_type = $2 order by last_asked_at desc limit 1) returning id', [q, why]); if (cu.rows[0]) return { ok: true };
      await c.query('insert into assistant_misses (code, question, miss_type, answer, learner_type, page) values ($1,$2,$3,$4,$5,$6) on conflict do nothing', [id, q, why, chu(v.a, 120), v.who === 'Khách' ? 'Khách' : 'Học viên', chu(v.page, 80)]); await giu500(c, 'assistant_misses'); return { ok: true };
    });
  }
  if (!laQuanTri(p.key)) return SAI_KHOA;
  const pid = chu(p.id, 30);
  if (act === 'list') return { ok: true, list: (await db.query('select * from assistant_misses order by last_asked_at desc')).rows.map((x) => ({ id: x.code, at: ngayGio(x.last_asked_at), q: x.question, why: x.miss_type, a: x.answer, who: x.learner_type, page: x.page, n: x.ask_count })) };
  if (act === 'del') { await db.query('delete from assistant_misses where code = $1', [pid]); return { ok: true }; }
  if (act === 'rplist') return { ok: true, list: (await db.query('select data from content_reports order by created_at')).rows.map((x) => x.data) };
  if (act === 'rpdel') return (await db.query('delete from content_reports where code = $1', [pid])).rowCount ? { ok: true } : loi('id');
  if (act === 'rpset') {
    if (!(await db.query('select 1 from content_reports where code = $1', [pid])).rows[0]) return loi('id');
    if (!TT.includes(p.st)) return loi('data');
    const r = await db.query('update content_reports set status = $2, data = data || $3::jsonb where code = $1 returning data', [pid, p.st, JSON.stringify({ status: p.st, by: chu(p.by, 60), doneAt: Date.now() })]);
    return r.rows[0] ? { ok: true, r: r.rows[0].data } : loi('id');
  }
  return loi('action');
}
