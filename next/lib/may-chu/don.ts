/* Đơn chuyển khoản qua QR (chuyển từ order.gs), action mentor_ord_*. Học viên đọc đơn bằng mã đơn + tok, máy chủ chỉ giữ bản băm của tok. */
import { db, giaoDich, type Db } from '../db';
import { bam, chu, laQuanTri, loi, ngayGio, SAI_KHOA, type P, type TraLoi } from './chung';

const TOI_DA = 100_000_000, DOI = 'Học viên đổi đơn';
const maDon = (v: unknown) => { const s = String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); return /^[A-Z0-9]{4,12}$/.test(s) ? s : ''; };
const maTok = (v: unknown) => (/^[A-Za-z0-9]{24,64}$/.test(String(v || '')) ? String(v) : '');
const so = (o: any) => { for (const k of ['total', 'got', 'refunded']) o[k] = Number(o[k]); return o; }; /* pg trả bigint ở dạng chữ */
const lay = async (c: Db, id: string) => { const o = (await c.query('select * from app_orders where id = $1 for update', [id])).rows[0]; return o && so(o); };
const choHocVien = (o: any) => { const off = o.status === 'off' && o.done_by !== DOI; return { id: o.id, at: ngayGio(o.created_at), st: o.status, total: o.total, ref: o.ref, doneAt: ngayGio(o.done_at), got: o.got, short: o.status === 'wait' && o.got > 0 && o.got < o.total ? o.total - o.got : 0, canceled: off, why: off ? o.why : '', refunded: off ? o.refunded : 0 }; };
const choAdmin = (o: any) => ({ id: o.id, at: ngayGio(o.created_at), st: o.status, total: o.total, ref: o.ref, name: o.name, phone: o.phone, email: o.email, what: o.what, doneAt: ngayGio(o.done_at), by: o.done_by, said: ngayGio(o.said_at), more: !!(o.lack_at && o.said_at > o.lack_at), got: o.got, why: o.why, refunded: o.refunded, refundAt: ngayGio(o.refund_at), refundBy: o.refund_by });
const doi = async (c: Db, o: any, m: Record<string, unknown>) => { const k = Object.keys(m); return so((await c.query(`update app_orders set ${k.map((x, i) => `${x} = $${i + 2}`).join(', ')} where id = $1 returning *`, [o.id, ...k.map((x) => m[x])])).rows[0]); };

export async function don(p: P): Promise<TraLoi> {
  const act = p.action.replace(/^mentor_ord_/, '');
  if (act === 'ping') return { ok: true, ord: 1 };
  if (/^(list|paid|off|back|lack|refund)$/.test(act)) {
    if (!laQuanTri(p.key)) return SAI_KHOA;
    /* Đơn chờ tiền luôn có đủ; đơn đã xong thì nằm trong 300 đơn mới nhất */
    if (act === 'list') return { ok: true, list: (await db.query("select * from app_orders where status = 'wait' or id in (select id from app_orders order by created_at desc limit 300) order by created_at desc")).rows.map(so).map(choAdmin) };
    return giaoDich('', (c) => quanTri(c, act, p));
  }
  const id = maDon(p.id), tok = maTok(p.tok); if (!id || !tok) return loi('id');
  const h = bam('ord|' + tok);
  if (act === 'new') {
    const phone = chu(p.phone, 15).replace(/\D/g, ''), total = Math.round(Number(p.total));
    return giaoDich('don:' + phone, async (c) => {
      const o = await lay(c, id); if (o) return o.token_hash === h ? { ok: true, o: choHocVien(o) } : loi('id');
      if (!/^0\d{9}$/.test(phone) || !(total > 0) || total > TOI_DA) return loi('bad');
      if ((await c.query("select count(*)::int n from app_orders where phone = $1 and status = 'wait'", [phone])).rows[0].n >= 20) return loi('many');
      const r = await c.query('insert into app_orders (id, token_hash, total, ref, name, phone, email, what) values ($1,$2,$3,$4,$5,$6,$7,$8) on conflict do nothing returning *', [id, h, total, chu(p.ref, 40), chu(p.name, 80), phone, chu(p.email, 120), chu(p.what, 400)]);
      return r.rows[0] ? { ok: true, o: choHocVien(so(r.rows[0])) } : loi('id');
    });
  }
  if (!/^(drop|said|get)$/.test(act)) return loi('action');
  return giaoDich('', async (c) => {
    let o = await lay(c, id); if (!o || o.token_hash !== h) return loi('id');
    if (act === 'drop' && o.status === 'wait') o = await doi(c, o, { status: 'off', done_at: new Date(), done_by: DOI });
    /* Lần hai: học viên báo đã chuyển nốt phần còn thiếu */
    if (act === 'said' && o.status === 'wait' && (!o.said_at || (o.lack_at && o.said_at <= o.lack_at))) o = await doi(c, o, { said_at: new Date() });
    return { ok: true, o: choHocVien(o) };
  });
}

async function quanTri(c: Db, act: string, p: P): Promise<TraLoi> {
  const o = await lay(c, maDon(p.id)), by = chu(p.by, 60) || 'Quản trị', now = new Date(); if (!o) return loi('id');
  const tien = (v: unknown) => { const n = Math.round(Number(v)); return n >= 0 && n <= TOI_DA ? n : -1; };
  let m: Record<string, unknown> = {};
  if (act === 'paid') { if (o.status === 'paid') return { ok: true, o: choAdmin(o) }; m = { status: 'paid', got: 0, done_at: now, done_by: by }; }
  else if (act === 'off') {
    if (o.status === 'paid') return loi('paid');
    m = { status: 'off', done_at: now, done_by: by, why: chu(p.why, 160) };
    if (String(p.got ?? '') !== '') { const g = tien(p.got); if (g < 0) return loi('bad'); m.got = g; } /* số khách đã chuyển, để nhớ hoàn */
  } else if (act === 'lack') { const g = tien(p.got); if (o.status === 'paid' || g < 0) return loi('bad'); m = { got: g, lack_at: g ? now : null }; }
  else if (act === 'refund') { /* bấm hai lần không cộng hai lần */
    if (o.status !== 'off') return loi('bad'); const g = o.got || (o.refunded ? 0 : tien(p.got ?? 0)); if (!g && o.refunded) return { ok: true, o: choAdmin(o) }; if (g <= 0) return loi('bad');
    m = { refunded: o.refunded + g, refund_at: now, refund_by: by, got: 0 };
  } else m = { status: 'wait', done_at: null, done_by: '', why: '' };
  return { ok: true, o: choAdmin(await doi(c, o, m)) };
}
