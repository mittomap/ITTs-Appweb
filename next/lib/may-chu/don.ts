/* Đơn chuyển khoản qua QR (chuyển từ order.gs), action mentor_ord_*. Học viên đọc đơn bằng mã đơn + tok, máy chủ chỉ giữ bản băm của tok.
   orders: đơn và người mua. order_items: từng món. payments: từng lần trả tiền, chuyển khoản là provider bank_transfer (ghiTien giữ cho khớp với đơn).
   payment_events dành cho thông báo của cổng thanh toán, chưa nối cổng nên chưa có chỗ nào ghi.
   Đơn status granted là khóa trung tâm cấp, revoked là lệnh trung tâm thu hồi (tai-khoan.ts ghiCap), 0 đồng, không có payments: mọi lệnh ở file này đều bỏ qua, đếm doanh thu hay số món đã bán cũng phải bỏ ra.
   KHI NỐI CỔNG: đơn được trả qua cổng thì dòng bank_transfer đang chờ phải thành expired. ghiTien hiện coi đơn paid nghĩa là đã nhận chuyển khoản, để nguyên là tính tiền hai lần */
import { db, giaoDich, type Db } from '../db';
import { bam, chu, json, laQuanTri, loi, ngayGio, SAI_KHOA, type P, type TraLoi } from './chung';

const TOI_DA = 100_000_000, DOI = 'Học viên đổi đơn';
const maDon = (v: unknown) => { const s = String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); return /^[A-Z0-9]{4,12}$/.test(s) ? s : ''; };
const maTok = (v: unknown) => (/^[A-Za-z0-9]{24,64}$/.test(String(v || '')) ? String(v) : '');
export const so = (o: any) => { for (const k of ['total_amount', 'received_amount', 'refunded_amount']) o[k] = Number(o[k]); return o; }; /* pg trả bigint ở dạng chữ */
/* Tên các món nối lại thành một câu, như app và trang quản trị đang đọc */
export const MUA = "(select left(coalesce(string_agg(i.name, ' + ' order by i.sort_order), ''), 400) from order_items i where i.order_id = o.id) item_summary, coalesce((select a.login_phone from accounts a where a.id = o.account_id), '') acc_phone";
const lay = async (c: Db, id: string) => { const o = (await c.query(`select o.*, ${MUA} from orders o where code = $1 and status not in ('granted', 'revoked') for update`, [id])).rows[0]; return o && so(o); };
const choHocVien = (o: any) => { const off = o.status === 'off' && o.processed_by !== DOI; return { id: o.code, at: ngayGio(o.created_at), st: o.status, total: o.total_amount, ref: o.transfer_note, doneAt: ngayGio(o.processed_at), got: o.received_amount, short: o.status === 'wait' && o.received_amount > 0 && o.received_amount < o.total_amount ? o.total_amount - o.received_amount : 0, canceled: off, why: off ? o.cancel_reason : '', refunded: off ? o.refunded_amount : 0 }; };
export const choAdmin = (o: any) => ({ id: o.code, acc: o.acc_phone, at: ngayGio(o.created_at), st: o.status, total: o.total_amount, ref: o.transfer_note, name: o.buyer_name, phone: o.buyer_phone, email: o.buyer_email, what: o.item_summary, doneAt: ngayGio(o.processed_at), by: o.processed_by, said: ngayGio(o.payment_reported_at), dongY: ngayGio(o.terms_agreed_at), more: !!(o.underpaid_at && o.payment_reported_at > o.underpaid_at), got: o.received_amount, why: o.cancel_reason, refunded: o.refunded_amount, refundAt: ngayGio(o.refunded_at), refundBy: o.refunded_by });
const doi = async (c: Db, o: any, m: Record<string, unknown>) => { const k = Object.keys(m); return so({ ...o, ...(await c.query(`update orders set ${k.map((x, i) => `${x} = $${i + 2}`).join(', ')} where id = $1 returning *`, [o.id, ...k.map((x) => m[x])])).rows[0] }); };

/* Món app gửi lên: [{ k, id, cid, name, exam, months, n, price }]. Thiếu (app bản cũ), sai dạng, hay cộng lại ít hơn số tiền của đơn thì ghi một món theo câu chữ what */
const LOAI: Record<string, string> = { app: 'course', mod: 'module', mentorM: 'mentor', mentorS: 'mentor', grade: 'grading' };
type Mon = { item_type: string; item_code: string; course_code: string; name: string; exam: string; months: number; quantity: number; price: number };
/* Món Mentor (md:5 ngày, mw:2 tuần, mm:3 tháng): tên phải ghi rõ Mentor và số lượng, vì nhân viên đọc tên món mà xác nhận tiền. Tên trong admin không ghi thì thêm vào. Như ordTen ở order.gs */
const DV: Record<string, string> = { md: 'ngày', mw: 'tuần', mm: 'tháng' };
export const tenMon = (k: unknown, id: unknown, ten: string) => { const m = /^(md|mw|mm):(\d{1,3})$/.exec(String(id || '')), u = m && /^mentor[SM]$/.test(String(k)) ? m[2] + ' ' + DV[m[1]] : ''; return u && ten && !(/mentor/i.test(ten) && new RegExp('(^|\\D)' + u + '(\\s|$|[.,)])').test(ten)) ? `${ten} (Mentor ${u})` : ten; };
export const cacMon = (p: P, total: number): Mon[] => {
  const nguyen = (v: unknown, max: number) => { const n = Number(v || 0); return Number.isInteger(n) && n >= 0 && n <= max ? n : -1; }, v = json(p.items, 12000);
  const L: Mon[] = Array.isArray(v) && v.length <= 40 ? v.map((x: any) => ({ item_type: LOAI[x?.k] || '', item_code: chu(x?.id, 40), course_code: chu(x?.cid, 40), name: tenMon(x?.k, x?.id, chu(x?.name, 140)), exam: chu(x?.exam, 20), months: nguyen(x?.months, 240), quantity: nguyen(x?.n || 1, 1000), price: nguyen(x?.price, TOI_DA) })) : [];
  return L.length && L.every((x) => x.item_type && x.name && x.months >= 0 && x.quantity > 0 && x.price >= 0) && L.reduce((t, x) => t + x.price, 0) >= total ? L : [{ item_type: 'other', item_code: '', course_code: '', name: chu(p.what, 400), exam: '', months: 0, quantity: 1, price: total }];
};
export const ghiMon = (c: Db, id: string, L: Mon[]) => c.query('insert into order_items (order_id, sort_order, item_type, item_code, course_code, name, exam, months, quantity, price) select $1, (x.stt - 1)::int, item_type, item_code, course_code, name, exam, months, quantity, price from rows from (json_to_recordset($2::json) as (item_type text, item_code text, course_code text, name text, exam text, months int, quantity int, price bigint)) with ordinality x(item_type, item_code, course_code, name, exam, months, quantity, price, stt)', [id, JSON.stringify(L)]);

/* Lần chuyển khoản đang tính của đơn, ghi lại cho khớp mỗi khi đơn đổi. Lần đã hoàn thì để yên, có tiền mới hay mở lại đơn thì thêm lần mới (mã đơn thêm -2, -3).
   hoan: số tiền vừa hoàn. Đơn đang giữ khóa (for update) nên không có hai lượt ghi cùng lúc */
export async function ghiTien(c: Db, o: any, hoan = 0) {
  const cu = (await c.query("select id, status, (count(*) over ())::int lan from payments where order_id = $1 and provider = 'bank_transfer' order by created_at desc, merchant_ref desc limit 1", [o.id])).rows[0], moi = !cu || cu.status === 'refunded';
  const giu = o.status !== 'paid' && o.received_amount > 0; /* đã nhận một phần: ghi đúng số tiền thật đang giữ */
  if (!hoan && moi && cu && o.status === 'off' && !giu) return;
  const [status, amount, paid] = hoan ? ['refunded', hoan, null] : o.status === 'paid' ? ['succeeded', o.total_amount, o.processed_at] : giu ? ['succeeded', o.received_amount, o.underpaid_at || o.processed_at] : [o.status === 'off' ? 'expired' : 'pending', o.total_amount, null];
  if (moi) await c.query("insert into payments (order_id, provider, merchant_ref, status, amount, paid_at, created_at) values ($1, 'bank_transfer', $2, $3, $4, $5, coalesce($6, clock_timestamp()))", [o.id, o.code + (cu ? '-' + (cu.lan + 1) : ''), status, amount, paid || (hoan ? o.underpaid_at || o.processed_at || o.refunded_at || new Date() : null), cu ? null : o.created_at]);
  else await c.query('update payments set status = $2, amount = $3, paid_at = case when $5 then coalesce(paid_at, now()) else $4::timestamptz end where id = $1', [cu.id, status, amount, paid, !!hoan]); /* hoàn tiền: giữ lúc đã nhận */
}

export async function don(p: P): Promise<TraLoi> {
  const act = p.action.replace(/^mentor_ord_/, '');
  if (act === 'ping') return { ok: true, ord: 1 };
  if (/^(list|paid|off|back|lack|refund)$/.test(act)) {
    if (!laQuanTri(p.key)) return SAI_KHOA;
    /* Đơn chờ tiền luôn có đủ; đơn đã xong thì nằm trong 300 đơn mới nhất */
    if (act === 'list') return { ok: true, list: (await db.query(`select o.*, ${MUA} from orders o where status = 'wait' or id in (select id from orders where status not in ('granted', 'revoked') order by created_at desc limit 300) order by created_at desc`)).rows.map(so).map(choAdmin) };
    return giaoDich('', (c) => quanTri(c, act, p));
  }
  const id = maDon(p.id), tok = maTok(p.tok); if (!id || !tok) return loi('id');
  const h = bam('ord|' + tok);
  if (act === 'new') {
    const phone = chu(p.phone, 15).replace(/\D/g, ''), total = Math.round(Number(p.total));
    return giaoDich('don:' + phone, async (c) => {
      const o = await lay(c, id); if (o) return o.token_hash === h ? { ok: true, o: choHocVien(o) } : loi('id');
      if (!/^0\d{9}$/.test(phone) || !(total > 0) || total > TOI_DA) return loi('bad');
      if ((await c.query("select count(*)::int n from orders where buyer_phone = $1 and status = 'wait'", [phone])).rows[0].n >= 20) return loi('many');
      const r = await c.query('insert into orders (code, token_hash, total_amount, transfer_note, buyer_name, buyer_phone, buyer_email, terms_agreed_at, account_id) values ($1,$2,$3,$4,$5,$6,$7,$8,(select id from accounts where login_phone = $9)) on conflict do nothing returning *', [id, h, total, chu(p.ref, 40), chu(p.name, 80), phone, chu(p.email, 120), Number(p.dongY) > 0 ? new Date() : null, String(p.acc || '').replace(/\D/g, '')]); /* account_id: tài khoản đang đăng nhập lúc đặt, có thể khác số người mua */
      if (!r.rows[0]) return loi('id'); const d = so(r.rows[0]); await ghiMon(c, d.id, cacMon(p, total)); await ghiTien(c, d); return { ok: true, o: choHocVien(d) };
    });
  }
  if (!/^(drop|said|get)$/.test(act)) return loi('action');
  return giaoDich('', async (c) => {
    let o = await lay(c, id); if (!o || o.token_hash !== h) return loi('id');
    if (act === 'drop' && o.status === 'wait') o = await doi(c, o, { status: 'off', processed_at: new Date(), processed_by: DOI }), await ghiTien(c, o);
    if (act === 'get' && o.status === 'paid' && !o.opened_at) o = await doi(c, o, { opened_at: new Date() }); /* app thấy đơn đã nhận tiền là mở gói từ hôm nay: máy chủ tính hạn Mentor từ cùng ngày đó */
    /* Lần hai: học viên báo đã chuyển nốt phần còn thiếu */
    if (act === 'said' && o.status === 'wait' && (!o.payment_reported_at || (o.underpaid_at && o.payment_reported_at <= o.underpaid_at))) o = await doi(c, o, { payment_reported_at: new Date() });
    return { ok: true, o: choHocVien(o) };
  });
}

async function quanTri(c: Db, act: string, p: P): Promise<TraLoi> {
  const o = await lay(c, maDon(p.id)), by = chu(p.by, 60) || 'Quản trị', now = new Date(); if (!o) return loi('id');
  const tien = (v: unknown) => { const n = Math.round(Number(v)); return n >= 0 && n <= TOI_DA ? n : -1; };
  let m: Record<string, unknown> = {}, hoan = 0;
  if (act === 'paid') { if (o.status === 'paid') return { ok: true, o: choAdmin(o) }; m = { status: 'paid', received_amount: 0, processed_at: now, processed_by: by }; }
  else if (act === 'off') {
    if (o.status === 'paid') return loi('paid');
    m = { status: 'off', processed_at: now, processed_by: by, cancel_reason: chu(p.why, 160) };
    if (String(p.got ?? '') !== '') { const g = tien(p.got); if (g < 0) return loi('bad'); m.received_amount = g; } /* số khách đã chuyển, để nhớ hoàn */
  } else if (act === 'lack') { const g = tien(p.got); if (o.status === 'paid' || g < 0) return loi('bad'); m = { received_amount: g, underpaid_at: g ? now : null }; }
  else if (act === 'refund') { /* bấm hai lần không cộng hai lần */
    if (o.status !== 'off') return loi('bad'); const g = o.received_amount || (o.refunded_amount ? 0 : tien(p.got ?? 0)); if (!g && o.refunded_amount) return { ok: true, o: choAdmin(o) }; if (g <= 0) return loi('bad');
    m = { refunded_amount: o.refunded_amount + g, refunded_at: now, refunded_by: by, received_amount: 0 }; hoan = g;
  } else m = { status: 'wait', opened_at: null, processed_at: null, processed_by: '', cancel_reason: '' };
  const n = await doi(c, o, m); await ghiTien(c, n, hoan); return { ok: true, o: choAdmin(n) };
}
