/* Tài khoản học viên: đổi máy, mất máy vẫn còn khóa và tiến độ (chuyển từ tk.gs). Phía app: src/js/dong-bo.js, action mentor_tk_*.
   Hai bảng quan hệ 1 - 1, chung khóa chính id (login_phone chỉ là số đăng nhập, không trùng): accounts (đăng nhập), profiles (thông tin cá nhân, ho-so.ts). Thiếu một bên thì database từ chối.
   Tiến độ học, khóa đã mua nằm ở learning_records, mỗi bài, mỗi đề một dòng (hoc.ts).
   Hai máy cùng học: revision (app gọi là rev) là số lần lưu, máy gửi rev cũ nhận lại bản mới để tự gộp rồi gửi lại. */
import { noiTruongNhom, quenTaiTro } from './tai-tro';
import { randomInt } from 'node:crypto';
import { db, giaoDich, type Db } from '../db';
import { bam, bamMatKhau, chu, chuTho, dungMatKhau, laQuanTri, loi, ngayGio, SAI_KHOA, sha, type P, type TraLoi } from './chung';
import { ghiMon } from './don';
import { bung, docHoc, ghiHoc, goiTra } from './hoc';
import { COT_HO_SO, ghepHoSo, tachHoSo, type HoSo } from './ho-so';
import { danhSach, tamKhoa, xemHocVien } from './hoc-vien';
import { laNhanVien, thanhHocVien } from './nhan-vien';
import { dsMa, ghiMa, nhanMa, traLuot, xemMa } from './ma-gioi-thieu';

const TO_DA = 4_000_000; /* một tài khoản tối đa 4 triệu ký tự; app tự nén khi quá 260.000 */
type TK = { id: string; login_phone: string; registered_name: string; password_hash: string; temp_password_hash: string; device_codes: string[]; owned_courses_text: string; revision: number; created_at: Date; updated_at: Date; locked_at: Date | null; lock_reason: string } & HoSo;
export const soDT = (v: unknown) => { const s = String(v || '').replace(/\D/g, ''); return /^0\d{9}$/.test(s) && s !== '0000000000' /* số giữ chỗ của tên đăng nhập admin (nhan-vien.ts QT), không phải học viên */ ? s : ''; };
const dauBam = (v: unknown) => (/^[a-f0-9]{64}$/.test(String(v || '')) ? String(v) : '');
const may = (v: unknown) => (/^[a-z0-9]{8,40}$/.test(String(v || '')) ? String(v) : '');
const tim = async (c: Db, phone: string): Promise<TK | undefined> => (await c.query('select a.id, a.login_phone, a.password_hash, a.temp_password_hash, a.device_codes, a.owned_courses_text, a.revision, a.created_at, a.updated_at, a.locked_at, a.lock_reason, p.registered_name, p.display_name, p.full_name, p.contact_phone, p.email, p.exam_date::text as exam_date, p.goals::text as goals from accounts a join profiles p on p.id = a.id where a.login_phone = $1 for update', [phone])).rows[0];
/* Mỗi lần trung tâm cấp là một đơn 0 đồng: orders.status 'granted', created_at lúc cấp, processed_at lúc app nhận, món ở order_items. accounts.is_granted chỉ để biết nhanh ai từng được cấp.
   Nối với tài khoản bằng account_id; cấp trước khi có tài khoản thì trống, tìm theo số. $1: id tài khoản hoặc null, $2: số.
   status 'revoked' là lệnh thu hồi, đi cùng đường, cũng 0 đồng: món course là đóng gói của kỳ thi đó, món mentor là đóng mọi gói Mentor có trước lúc này. Chỉ ra lệnh cho tài khoản đã có. */
const CUA = "status in ('granted', 'revoked') and (account_id = $1 or (account_id is null and processed_at is null and buyer_phone = $2))";
const danhDau = (c: Db, id: string | null) => c.query("update accounts set is_granted = exists (select 1 from orders where account_id = $1 and status = 'granted') where id = $1", [id]);
/* Các lần cấp, thu hồi của một học viên, cùng dạng tk.gs trả về: 60 lần gần nhất và mọi lần app chưa nhận */
export const cap = async (c: Db, id: string | null, phone: string, admin = false) => (await c.query(`select o.*, k.exam, coalesce(k.months, 0) months, coalesce(m.quantity, 0) mentor_days, coalesce(substr(t.item_code, 4)::int, 0) mentor_months from (select x.* from (select *, row_number() over (order by created_at desc) thu_tu from orders where ${CUA}) x where thu_tu <= 60 or processed_at is null) o
  left join order_items k on k.order_id = o.id and k.item_type = 'course' left join order_items m on m.order_id = o.id and m.item_type = 'mentor' and m.item_code not like 'mm:%' left join order_items t on t.order_id = o.id and t.item_type = 'mentor' and t.item_code like 'mm:%' order by o.created_at`, [id, phone])).rows
  .map((g) => ({ id: g.code, at: ngayGio(g.created_at), ...(g.status === 'revoked' ? { kt: '', thang: 0, ngay: 0, thu: { loai: g.exam ? 'app' : 'mentor', kt: g.exam || '' } } : { kt: g.exam || '', thang: g.months, ngay: g.mentor_days, ...(g.mentor_months ? { mm: g.mentor_months } : {}) }), ly: g.note, ...(admin ? { by: g.processed_by, ...(g.processed_at ? { nhan: ngayGio(g.processed_at) } : {}) } : {}) }));
/* Ghi một lần cấp. Mã đã có thì không ghi gì, trả false */
export async function ghiCap(c: Db, id: string | null, phone: string, g: { id: string; kt: string; thang: number; mm?: number /* tháng Mentor */; ngay: number; ly: string; by: string; at?: Date | null; nhan?: Date | null; thu?: { loai: string; kt: string } }): Promise<boolean> {
  if (!(g.thang >= 0 && g.thang <= 36 && g.ngay >= 0 && g.ngay <= 60)) throw new Error(`Lượt cấp ${g.id}: số tháng từ 0 đến 36, số ngày Mentor từ 0 đến 60`);
  const d = (await c.query("insert into orders (code, token_hash, status, total_amount, account_id, buyer_phone, note, processed_by, created_at, processed_at) values ($1,'',$8,0,$2,$3,$4,$5,coalesce($6, now()),$7) on conflict (code) do nothing returning id", [g.id, id, phone, g.ly, g.by, g.at || null, g.nhan || null, g.thu ? 'revoked' : 'granted'])).rows[0]; if (!d) return false;
  const mon = { item_code: '', course_code: '', price: 0 };
  await ghiMon(c, d.id, g.thu ? [g.thu.loai === 'app' ? { ...mon, item_type: 'course', name: `Thu hồi gói ${g.thu.kt}`, exam: g.thu.kt, months: 0, quantity: 1 } : { ...mon, item_type: 'mentor', name: 'Thu hồi Mentor', exam: '', months: 0, quantity: 1 }] : [...(g.thang ? [{ ...mon, item_type: 'course', name: `${g.kt} ${g.thang} tháng`, exam: g.kt, months: g.thang, quantity: 1 }] : []), ...(g.mm ? [{ ...mon, item_type: 'mentor', item_code: 'mm:' + g.mm, name: `Mentor ${g.mm} tháng`, exam: '', months: 0, quantity: 1 }] : []), ...(g.ngay ? [{ ...mon, item_type: 'mentor', name: `${g.ngay} ngày Mentor`, exam: '', months: 0, quantity: g.ngay }] : [])]);
  if (id) await danhDau(c, id); return true;
}
const ra = async (c: Db, o: TK, rev: unknown, tam = false): Promise<TraLoi> => ({ ok: true, name: o.registered_name, at: ngayGio(o.created_at), up: ngayGio(o.updated_at), rev: o.revision, tam: tam ? 1 : 0, same: Number(rev) === o.revision ? 1 : 0, cap: await cap(c, o.id, o.login_phone), data: Number(rev) === o.revision ? '' : await goiTra(await ghepHoSo(await docHoc(c, o.id), o)) });

/* Mở tài khoản. e: câu lỗi; moi: có thay đổi phải ghi (máy mới, vừa dùng mật khẩu tạm) */
async function mo(c: Db, o: TK, p: P): Promise<{ e?: TraLoi; moi?: Partial<TK> }> {
  const pk = dauBam(p.pk), dev = may(p.dev), biet = !!dev && o.device_codes.includes(dev), s = bam('tk|' + pk);
  const dungTam = !!o.temp_password_hash && (await dungMatKhau(s, o.temp_password_hash)), khoa = { e: { ...loi('khoa'), ly: o.lock_reason } }; /* trung tâm tạm khóa: gõ đúng mật khẩu mới được báo lý do */
  if (dungTam && o.locked_at) return khoa;
  if (dungTam) return { moi: { password_hash: o.temp_password_hash, temp_password_hash: '', device_codes: dev ? [dev] : [] } }; /* dùng xong thành mật khẩu chính, mật khẩu cũ và máy cũ hết hiệu lực */
  if (!(await dungMatKhau(s, o.password_hash))) return { e: loi('pass') };
  if (o.locked_at) return khoa;
  if (dev && !biet && p.dv === '1' && p.vao !== '1' && o.device_codes.length >= 3) return { e: loi('dev') }; /* tối đa 3 thiết bị, như tk.gs tkOpen: chỉ lần đăng nhập tay mới đẩy thiết bị lâu không lưu bài nhất ra; app bản cũ (không gửi dv) không chen vào danh sách */
  return dev && !biet && (p.vao === '1' || o.device_codes.length < 3) ? { moi: { device_codes: [...o.device_codes, dev].slice(-3) } } : {};
}
/* Hỏi Mentor: học viên gửi kèm số đăng nhập và dấu mật khẩu. Trả id tài khoản, '' là sai, null là app bản cũ chưa gửi. Chỉ đọc: không thêm thiết bị, không dùng mật khẩu tạm */
export async function xacMinh(c: Db, p: P): Promise<string | null> {
  const phone = soDT(p.phone); if (!phone || !dauBam(p.pk)) return null;
  const o = await tim(c, phone); return o && !(await mo(c, o, p)).e ? o.id : '';
}
const ghi = async (c: Db, o: TK) => { await c.query('update accounts set password_hash=$2, temp_password_hash=$3, device_codes=$4, owned_courses_text=$5, revision=$6, updated_at=$7 where id=$1',
  [o.id, o.password_hash, o.temp_password_hash, o.device_codes, o.owned_courses_text, o.revision, o.updated_at]); };
export const ghiHoSo = async (c: Db, id: string, name: string, hs: HoSo) => { await c.query(`insert into profiles (id, registered_name, ${COT_HO_SO.join(', ')}, updated_at) values ($1,$2,$3,$4,$5,$6,$7,$8,now())
  on conflict (id) do update set registered_name = excluded.registered_name, ${COT_HO_SO.map((k) => `${k} = excluded.${k}`).join(', ')}, updated_at = excluded.updated_at`, [id, name, ...COT_HO_SO.map((k) => hs[k])]); };

/* Tài khoản có từ trước khi có profiles, learning_records: tách một lần (scripts/tach-ho-so.mjs). Không đổi rev: máy học viên không phải tải lại. Gói không chẻ được thì còn nguyên, lần sau thử lại. Trả về số tài khoản vừa tách */
export async function tachHocCu(): Promise<number> {
  const L = (await db.query("select a.login_phone, p.updated_at is null moi from accounts a join profiles p on p.id = a.id where p.updated_at is null or exists (select 1 from learning_records r where r.account_id = a.id and r.record_type = 'raw') order by a.created_at")).rows; let n = 0;
  for (const { login_phone: phone, moi } of L) await giaoDich('tk:' + phone, async (c) => { const o = await tim(c, phone); if (!o) return; const t = await tachHoSo(await ghepHoSo(await bung(await docHoc(c, o.id)), o)); if ((await ghiHoc(c, o.id, t.data)) || moi) n++; await ghiHoSo(c, o.id, o.registered_name, t.hs); });
  return n;
}

export async function taiKhoan(p: P): Promise<TraLoi> {
  const act = p.action.replace(/^mentor_tk_/, ''), phone = soDT(p.phone);
  if (act === 'ping') return { ok: true, tk: 1 };
  if (act === 'ma' && p.xem === '1') return xemMa(p); /* mã giới thiệu: hỏi trước khi tạo tài khoản */
  if (/^(reset|cap|ds|xem|khoa|mads|maghi)$/.test(act)) {
    if (!laQuanTri(p.key)) return SAI_KHOA;
    if (act === 'mads') return dsMa(); if (act === 'maghi') return ghiMa(p);
    if (act === 'ds') return danhSach(p); if (act === 'xem') return phone ? xemHocVien(phone, p) : loi('bad'); if (act === 'khoa') return !phone ? loi('bad') : p.mo !== '1' && (await laNhanVien(phone)) ? loi('nv') : tamKhoa(phone, p); /* nhân viên thì khóa ở trang Nhân viên, có kiểm cấp trên */
    if (act === 'reset') {
      if (await laNhanVien(phone)) return loi('nv'); /* mật khẩu của nhân viên cấp ở trang Nhân viên */
      const tam = String(randomInt(100000, 1000000)), h = await bamMatKhau(bam('tk|' + sha('itts-tk|' + phone + '|' + tam))); /* app băm giống js/dong-bo.js (mark) */
      const r = phone ? await db.query('update accounts a set temp_password_hash = $2 from profiles p where a.login_phone = $1 and p.id = a.id returning p.registered_name', [phone, h]) : null;
      if (!r?.rows[0]) return loi('none');
      await quenTaiTro(phone);
      return { ok: true, name: r.rows[0].registered_name, tam };
    }
    return phone ? giaoDich('tk:' + phone, (c) => capKhoa(c, phone, p)) : loi('bad');
  }
  if (!phone || !dauBam(p.pk)) return loi('bad');
  if (act === 'up') return luuLen(p, phone);
  return giaoDich('tk:' + phone, async (c) => {
    const o = await tim(c, phone); if (!o) return loi('none');
    const m = await mo(c, o, p); if (m.e) return m.e; Object.assign(o, m.moi);
    if (act === 'get') { if (m.moi) await ghi(c, o); return ra(c, o, p.rev, !!m.moi?.password_hash); }
    if (act === 'ma') { if (m.moi) await ghi(c, o); return nhanMa(c, o.id, phone, p); }
    if (act !== 'pass') return loi('action');
    const nk = dauBam(p.nk), dev = may(p.dev); if (!nk) return loi('bad');
    Object.assign(o, { password_hash: await bamMatKhau(bam('tk|' + nk)), temp_password_hash: '', device_codes: dev ? [dev] : [] });
    await ghi(c, o); return { ok: true };
  });
}

async function luuLen(p: P, phone: string): Promise<TraLoi> {
  const data = String(p.data || ''); if (!data || data.length > TO_DA) return loi('big');
  try { JSON.parse(data); } catch { return loi('bad'); }
  const name = chu(p.name, 80), owned = chu(p.what, 200), dev = may(p.dev);
  return giaoDich('tk:' + phone, async (c) => {
    const o = await tim(c, phone); let rev = 1, id = o ? o.id : '';
    if (o) {
      const m = await mo(c, o, p); if (m.e) return m.e;
      if (Number(p.rev) !== o.revision) return { ...(await ra(c, o, -1)), ok: false, error: 'old' };
      const t = await tachHoSo(await bung(data)); rev = o.revision + 1; const nv = await laNhanVien(phone); Object.assign(o, m.moi, { registered_name: nv ? o.registered_name /* tên nhân viên sửa ở trang Nhân viên */ : name || (p.name ? '' : o.registered_name), owned_courses_text: owned, revision: rev, updated_at: new Date() }); const d = may(p.dev); if (o.device_codes.includes(d)) o.device_codes = [...o.device_codes.filter((x) => x !== d), d]; /* máy vừa lưu bài đứng cuối */ await ghi(c, o); await ghiHoc(c, o.id, t.data); await ghiHoSo(c, o.id, o.registered_name, t.hs);
    } else {
      /* Người lạ tạo tài khoản hàng loạt: cả hệ thống tối đa 600 tài khoản mới mỗi giờ */
      if ((await c.query("select count(*)::int n from accounts where created_at > now() - interval '1 hour'")).rows[0].n >= 600) return loi('busy');
      const t = await tachHoSo(await bung(data));
      id = (await c.query('insert into accounts (login_phone, password_hash, device_codes, owned_courses_text, revision) values ($1,$2,$3,$4,1) returning id', [phone, await bamMatKhau(bam('tk|' + dauBam(p.pk))), dev ? [dev] : [], owned])).rows[0].id; await noiTruongNhom(c); await ghiHoc(c, id, t.data); await ghiHoSo(c, id, name, t.hs);
    }
    await thanhHocVien(c, id);
    if ((await c.query("update orders set account_id = $1 where status = 'granted' and account_id is null and processed_at is null and buyer_phone = $2", [id, phone])).rowCount) await danhDau(c, id);
    const nhan = String(p.nhan || '').split(',').filter((x) => /^[a-z0-9]{8,24}$/.test(x)); /* mã app đã nhận */
    if (nhan.length) await c.query('update orders set processed_at = now() where ' + CUA + ' and processed_at is null and code = any($3)', [id, phone, nhan]);
    return { ok: true, rev, cap: await cap(c, id, phone) };
  });
}

/* Quản trị cấp khóa, ngày Mentor cho một số điện thoại; thu=app (kèm kt), thu=mentor: thu hồi, cần lý do. xem=1: chỉ xem; huy: thu lại lần cấp chưa tới máy học viên. id do trang quản trị sinh nên bấm lại không thành hai lần cấp */
async function capKhoa(c: Db, phone: string, p: P): Promise<TraLoi> {
  const o = (await c.query('select a.id, p.registered_name, a.owned_courses_text from accounts a join profiles p on p.id = a.id where a.login_phone = $1', [phone])).rows[0], tk: string | null = o ? o.id : null;
  const xong = async (): Promise<TraLoi> => ({ ok: true, co: o ? 1 : 0, name: o ? o.registered_name : '', what: o ? o.owned_courses_text : '', cap: await cap(c, tk, phone, true) });
  if (p.xem === '1') return xong();
  if (p.huy) {
    const m = [tk, phone, chuTho(p.huy, 40)], g = (await c.query('select processed_at from orders where ' + CUA + ' and code = $3', m)).rows[0]; if (g?.processed_at) return loi('nhan');
    for (const x of (await c.query('delete from orders where ' + CUA + ' and processed_at is null and code = $3 returning code, buyer_phone', m)).rows) await traLuot(c, tk, x.code, x.buyer_phone); if (tk) await danhDau(c, tk); return xong();
  }
  const id = String(p.id || ''), kt = /^[A-Z0-9]{2,12}$/.test(p.kt || '') ? p.kt : '', thu = /^(app|mentor)$/.test(p.thu || '') ? p.thu : '', ly = chu(p.ly, 80), th = Math.round(Number(p.thang) || 0), ng = Math.round(Number(p.ngay) || 0);
  if (!/^(?=.*[a-z])[a-z0-9]{8,24}$/.test(id) /* có chữ thường nên không trùng mã đơn mua */ || th < 0 || th > 36 || ng < 0 || ng > 60 || (thu ? th || ng || !ly || (thu === 'app' && !kt) : (!th && !ng) || (th && !kt))) return loi('bad'); if (thu && !tk) return loi('none');
  if (!(await ghiCap(c, tk, phone, { id, kt: th ? kt : '', thang: th, ngay: ng, ly, by: chu(p.by, 60), ...(thu ? { thu: { loai: thu, kt: thu === 'app' ? kt : '' } } : {}) })) && !(await c.query('select 1 from orders where ' + CUA + ' and code = $3', [tk, phone, id])).rows[0]) return loi('bad'); /* mã này đã cấp cho số khác */
  return xong();
}
