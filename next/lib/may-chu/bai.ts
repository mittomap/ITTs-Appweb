/* Tài liệu thầy gửi, bài thầy giao (chuyển từ bai.gs), action mentor_bai_*. Người chấm: quản trị hoặc Mentor có mã riêng; token dùng thử không xem được bài. */
import { db, giaoDich, type Db } from '../db';
import { bam, chuNhan, chuTho, dem, docDem, json, laQuanTri, loi, SAI_KHOA, toiLuot, type P, type TraLoi } from './chung';
import { mentorAi } from './mentor';

const ANH = 3, ANH_MAX = 270_000;
type Bai = Record<string, any>;
const ma = (v: unknown) => (/^[\w-]{1,40}$/.test(String(v || '')) ? String(v) : '');
const link = (v: unknown) => { const s = chuTho(v, 500); return /^https?:\/\/[^\s"'<>]+$/i.test(s) ? s : ''; };
const maBai = (k: string, owner: string, sid: string, x: string) => k + bam(`bn|${owner}|${sid}|${x}`).slice(0, 18);
const tim = async (c: Db, id: string): Promise<Bai | null> => (await c.query('select data from app_homework where id = $1 for update', [id])).rows[0]?.data || null;
const ghi = (c: Db, x: Bai) => c.query('insert into app_homework (id, kind, owner, graded_at, data, created_at) values ($1,$2,$3,$4,$5,$6) on conflict (id) do update set graded_at = excluded.graded_at, data = excluded.data, created_at = excluded.created_at', [x.id, x.k, x.owner, x.gat ? new Date(x.gat) : null, JSON.stringify(x), new Date(x.at)]);
const ra = (x: Bai, cham = false) => { const { owner, ...o } = x; return cham ? { ...o, who: String(owner).slice(0, 12) } : o; };
const ai = async (p: P): Promise<any> => { if (laQuanTri(p.key)) return { admin: true }; const w: any = p.key ? await mentorAi(db, p) : null; return w && !w.demo && !w.open ? w : null; };

export async function bai(p: P): Promise<TraLoi> {
  const act = p.action.replace(/^mentor_bai_/, ''), owner = chuNhan(p.uid);
  if (act === 'ping') return { ok: true, bai: 1 };
  if (/^(list|grade|del)$/.test(act)) {
    const w = await ai(p); if (!w) return SAI_KHOA;
    /* Luôn đủ bài chưa chấm; bài đã chấm và lượt nhận tài liệu lấy phần mới nhất */
    if (act === 'list') return { ok: true, now: Date.now(), list: (await db.query(`select data from (
      (select data, 0 g, created_at from app_homework where kind = 't' and graded_at is null) union all
      (select data, 1, created_at from app_homework where kind = 't' and graded_at is not null order by created_at desc limit 1500) union all
      (select data, 2, created_at from app_homework where kind = 'd' order by created_at desc limit 1000)) x order by g, created_at`)).rows.map((r) => ra(r.data, true)) };
    return giaoDich('', (c) => (act === 'grade' ? cham(c, w, p) : xoa(c, w, p)));
  }
  if (act === 'img') {
    const id = String(p.id || ''), n = Math.max(0, Math.min(ANH - 1, Number(p.n) || 0)), x = /^t[0-9a-f]{18}$/.test(id) ? (await db.query('select owner from app_homework where id = $1', [id])).rows[0] : null;
    if (!x || (!(owner && x.owner === owner) && !(await ai(p)))) return SAI_KHOA;
    const a = (await db.query('select img from app_homework_images where homework_id = $1 and n = $2', [id, n])).rows[0]; return { ok: true, img: a ? a.img.toString('base64') : '' };
  }
  if (!/^(my|recv|send)$/.test(act)) return loi('action');
  if (!owner) return loi('uid');
  if (act === 'my') return { ok: true, list: (await db.query('select data from app_homework where owner = $1 order by created_at', [owner])).rows.map((r) => ra(r.data)) };
  const sid = ma(p.bsid || p.sid), tid = ma(p.tid); if (!sid || !tid) return loi('Thiếu mã buổi hoặc mã bài.');
  if (await donDap(owner)) return loi('Bạn thao tác hơi nhiều lần. Thử lại sau vài giờ nhé.');
  if (await toiLuot(db, 'bn_clean', 21600)) await db.query("delete from app_homework where created_at < now() - interval '365 days'"); /* chính sách bảo mật: giữ tối đa 12 tháng */
  return giaoDich('bai:' + owner, (c) => nop(c, act, owner, sid, tid, p));
}

/* Mỗi máy 60 lượt trong 6 giờ. Máy chưa từng nộp: cả hệ thống 400 lượt mỗi giờ; học viên đã có bài thì không bị giới hạn chung chặn */
async function donDap(owner: string) {
  const g = 'bnall_' + Math.floor(Date.now() / 3600e3), k = 'bn_' + owner.slice(0, 24);
  if ((await docDem(db, g)) < 400) await dem(db, g, 3700); else if (!(await db.query('select 1 from app_homework where owner = $1 limit 1', [owner])).rows[0]) return true;
  if ((await docDem(db, k)) >= 60) return true; await dem(db, k, 21600); return false;
}

async function xoa(c: Db, w: any, p: P): Promise<TraLoi> {
  if (!w.admin) return SAI_KHOA; const id = String(p.id || ''); if (!/^[td][0-9a-f]{18}$/.test(id)) return loi('Không tìm thấy bài này.');
  const x = await tim(c, id); if (!x) return { ok: true, ids: [id] };
  const het = p.all === '1' && !!x.owner, r = await c.query(`delete from app_homework where ${het ? 'owner' : 'id'} = $1 returning id`, [het ? x.owner : id]);
  return { ok: true, ids: r.rows.map((y) => y.id) };
}

async function cham(c: Db, w: any, p: P): Promise<TraLoi> {
  const x = await tim(c, String(p.id || '')); if (!x || x.k !== 't') return loi('Không tìm thấy bài này.');
  if (Number(p.at) !== Number(x.at)) return loi('new'); /* học viên vừa nộp lại: người chấm phải xem bản mới */
  if (String(p.gat || 0) !== String(x.gat || 0)) return loi('graded'); /* người khác vừa chấm */
  const again = p.again === '1', max = Math.max(1, Math.min(1000, Number(p.max) || 10)), note = chuTho(p.note, 3000), sc = String(p.sc ?? '').trim() === '' ? null : Math.round(Number(String(p.sc).replace(',', '.')) * 100) / 100;
  if (sc != null && !(sc >= 0 && sc <= max)) return loi('Điểm phải từ 0 đến ' + max + '.');
  if (sc == null && !again) return loi('Nhập điểm trước khi lưu.');
  if (again && !note) return loi('Viết nhận xét để học viên biết cần sửa gì.');
  if (x.gat) x.old = [...(x.old || []), { sc: x.sc, max: x.max, note: x.note, by: x.by, gat: x.gat }].slice(-3);
  Object.assign(x, { sc, max, note, by: w.admin ? chuTho(p.by, 60) || 'The Tutors' : w.t.name, gat: Date.now(), again: again ? 1 : 0 });
  await ghi(c, x); return { ok: true, x: ra(x, true) };
}

async function nop(c: Db, act: string, owner: string, sid: string, tid: string, p: P): Promise<TraLoi> {
  const id = maBai(act === 'recv' ? 'd' : 't', owner, sid, tid), cu = await tim(c, id);
  const b: Bai = { owner, name: chuTho(p.name, 60) || 'Học viên', cid: ma(p.cid), sid, bt: chuTho(p.bt, 120), tid, tt: chuTho(p.tt, 160), at: Date.now() }; if (p.demo === '1') b.demo = 1;
  if (act === 'recv') { if (cu) return { ok: true, x: ra(cu) }; Object.assign(b, { id, k: 'd' }); await ghi(c, b); return { ok: true, x: ra(b) }; }
  if (cu?.gat && !cu.again) return { ok: false, error: 'done', x: ra(cu) };
  const text = chuTho(p.text, 8000), l = link(p.link), imgs = json(p.imgs, ANH * ANH_MAX + 100) || [];
  if (p.link && !l) return loi('Link chưa đúng, cần bắt đầu bằng https://');
  if (!Array.isArray(imgs) || imgs.length > ANH || imgs.some((x) => typeof x !== 'string' || x.length > ANH_MAX || !/^[A-Za-z0-9+\/=]+$/.test(x))) return loi('Ảnh không đọc được, bạn chọn lại ảnh nhé.');
  const giu = p.keep === '1' && cu ? cu.img || 0 : 0; /* nộp lại mà giữ nguyên ảnh cũ */
  if (!text && !l && !imgs.length && !giu) return loi('Bài đang trống.');
  Object.assign(b, { id, k: 't', text, de: chuTho(p.de, 1500), link: l, img: imgs.length || giu, n: (cu ? cu.n || 1 : 0) + 1 });
  if (cu?.gat) b.old = [...(cu.old || []).map(({ text: _t, link: _l, ...o }: Bai) => o), { sc: cu.sc, max: cu.max, note: cu.note, by: cu.by, gat: cu.gat, text: cu.text, link: cu.link }].slice(-3); else if (cu?.old) b.old = cu.old;
  await ghi(c, b);
  if (cu && (!giu || imgs.length)) await c.query('delete from app_homework_images where homework_id = $1', [id]);
  for (const [i, x] of imgs.entries()) await c.query('insert into app_homework_images (homework_id, n, img) values ($1, $2, $3)', [id, i, Buffer.from(x, 'base64')]);
  return { ok: true, x: ra(b) };
}
