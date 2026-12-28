/* Tài khoản học viên: đổi máy, mất máy vẫn còn khóa và tiến độ (chuyển từ tk.gs). Phía app: src/js/dong-bo.js, action mentor_tk_*.
   Hai bảng quan hệ 1 - 1, chung khóa chính id (login_phone chỉ là số đăng nhập, không trùng): accounts (đăng nhập, tiến độ học), profiles (thông tin cá nhân, ho-so.ts). Thiếu một bên thì database từ chối.
   Hai máy cùng học: revision (app gọi là rev) là số lần lưu, máy gửi rev cũ nhận lại bản mới để tự gộp rồi gửi lại. Sai 10 lần trong một giờ từ một mạng thì mạng đó chờ một giờ (máy quen vẫn vào được). */
import { randomInt } from 'node:crypto';
import { db, giaoDich, type Db } from '../db';
import { bam, bamMatKhau, chu, chuTho, dungMatKhau, laQuanTri, loi, ngayGio, SAI_KHOA, sha, type P, type TraLoi } from './chung';
import { ghiMon } from './don';
import { COT_HO_SO, ghepHoSo, tachHoSo, type HoSo } from './ho-so';

const TO_DA = 4_000_000; /* một tài khoản tối đa 4 triệu ký tự; app tự nén khi quá 260.000 */
const NGAY = 864e5;
type TK = { id: string; login_phone: string; registered_name: string; password_hash: string; temp_password_hash: string; temp_password_issued_at: Date | null; temp_password_used_at: Date | null; device_codes: string[]; owned_courses_text: string; revision: number; failed_logins: Sai; created_at: Date; updated_at: Date; data: string /* đã tách hồ sơ */ } & HoSo;
const soDT = (v: unknown) => { const s = String(v || '').replace(/\D/g, ''); return /^0\d{9}$/.test(s) ? s : ''; };
const dauBam = (v: unknown) => (/^[a-f0-9]{64}$/.test(String(v || '')) ? String(v) : '');
const may = (v: unknown) => (/^[a-z0-9]{8,40}$/.test(String(v || '')) ? String(v) : '');
const tim = async (c: Db, phone: string): Promise<TK | undefined> => (await c.query('select a.id, a.login_phone, a.password_hash, a.temp_password_hash, a.temp_password_issued_at, a.temp_password_used_at, a.device_codes, a.owned_courses_text, a.revision, a.failed_logins, a.created_at, a.updated_at, a.data::text as data, p.registered_name, p.display_name, p.full_name, p.contact_phone, p.email, p.exam_date::text as exam_date, p.goals::text as goals from accounts a join profiles p on p.id = a.id where a.login_phone = $1 for update', [phone])).rows[0];
/* Sai 10 lần từ một mạng thì mạng đó chờ một giờ, chủ tài khoản ở mạng khác vẫn vào được; sai 60 lần từ mọi nơi mới khóa chung */
type Sai = Record<string, { n: number; e: number }>; /* mạng, hoặc 'chung' cho mọi nơi cộng lại: sai mấy lần, hết hạn lúc nào (một giờ sau lần sai gần nhất) */
const conHan = (o: TK): Sai => Object.fromEntries(Object.entries(o.failed_logins).filter(([, x]) => x.e > Date.now()));
const biKhoa = (o: TK, ip = '') => { const S = conHan(o); return (S['|' + ip]?.n || 0) >= 10 || (S.chung?.n || 0) >= 60; };
const ghiSai = async (c: Db, o: TK, S: Sai) => { o.failed_logins = S; await c.query('update accounts set failed_logins = $2 where id = $1', [o.id, JSON.stringify(S)]); };
/* Trả lỗi là trả về, không ném, nên giao dịch vẫn ghi lần đếm này; dòng tài khoản đang được giữ (for update) nên không mất lần nào. Trong giao dịch chỉ dùng c: xin thêm kết nối từ db là nghẽn khi đông người */
const sai = async (c: Db, o: TK, ip = '') => { const S = conHan(o); for (const k of ['|' + ip, 'chung']) S[k] = { n: (S[k]?.n || 0) + 1, e: Date.now() + 3600e3 }; await ghiSai(c, o, S); return loi(biKhoa(o, ip) ? 'lock' : 'pass'); };

/* Mỗi lần trung tâm cấp là một đơn 0 đồng: orders.status 'granted', created_at lúc cấp, processed_at lúc app nhận, món ở order_items. accounts.is_granted chỉ để biết nhanh ai từng được cấp.
   Nối với tài khoản bằng account_id; cấp trước khi có tài khoản thì trống, tìm theo số. $1: id tài khoản hoặc null, $2: số */
const CUA = "status = 'granted' and (account_id = $1 or (account_id is null and processed_at is null and buyer_phone = $2))";
const danhDau = (c: Db, id: string | null) => c.query("update accounts set is_granted = exists (select 1 from orders where account_id = $1 and status = 'granted') where id = $1", [id]);
/* Các lần cấp của một học viên, cùng dạng tk.gs trả về */
const cap = async (c: Db, id: string | null, phone: string, admin = false) => (await c.query(`select o.*, k.exam, coalesce(k.months, 0) months, coalesce(m.quantity, 0) mentor_days from (select * from orders where ${CUA} order by created_at desc limit 30) o
  left join order_items k on k.order_id = o.id and k.item_type = 'course' left join order_items m on m.order_id = o.id and m.item_type = 'mentor' order by o.created_at`, [id, phone])).rows
  .map((g) => ({ id: g.code, at: ngayGio(g.created_at), kt: g.exam || '', thang: g.months, ngay: g.mentor_days, ly: g.note, ...(admin ? { by: g.processed_by, ...(g.processed_at ? { nhan: ngayGio(g.processed_at) } : {}) } : {}) }));
/* Ghi một lần cấp. Mã đã có thì không ghi gì, trả false */
export async function ghiCap(c: Db, id: string | null, phone: string, g: { id: string; kt: string; thang: number; ngay: number; ly: string; by: string; at?: Date | null; nhan?: Date | null }): Promise<boolean> {
  if (!(g.thang >= 0 && g.thang <= 36 && g.ngay >= 0 && g.ngay <= 60)) throw new Error(`Lượt cấp ${g.id}: số tháng từ 0 đến 36, số ngày Mentor từ 0 đến 60`);
  const d = (await c.query("insert into orders (code, token_hash, status, total_amount, account_id, buyer_phone, note, processed_by, created_at, processed_at) values ($1,'','granted',0,$2,$3,$4,$5,coalesce($6, now()),$7) on conflict (code) do nothing returning id", [g.id, id, phone, g.ly, g.by, g.at || null, g.nhan || null])).rows[0]; if (!d) return false;
  const mon = { item_code: '', course_code: '', price: 0 };
  await ghiMon(c, d.id, [...(g.thang ? [{ ...mon, item_type: 'course', name: `${g.kt} ${g.thang} tháng`, exam: g.kt, months: g.thang, quantity: 1 }] : []), ...(g.ngay ? [{ ...mon, item_type: 'mentor', name: `${g.ngay} ngày Mentor`, exam: '', months: 0, quantity: g.ngay }] : [])]);
  if (id) await danhDau(c, id); return true;
}
const ra = async (c: Db, o: TK, rev: unknown): Promise<TraLoi> => ({ ok: true, name: o.registered_name, at: ngayGio(o.created_at), up: ngayGio(o.updated_at), rev: o.revision, tam: o.temp_password_used_at ? 1 : 0, same: Number(rev) === o.revision ? 1 : 0, cap: await cap(c, o.id, o.login_phone), data: Number(rev) === o.revision ? '' : await ghepHoSo(o.data, o) });

/* Mở tài khoản. e: câu lỗi; moi: có thay đổi phải ghi (máy mới, vừa dùng mật khẩu tạm) */
async function mo(c: Db, o: TK, p: P): Promise<{ e?: TraLoi; moi?: Partial<TK> }> {
  const pk = dauBam(p.pk), dev = may(p.dev), biet = !!dev && o.device_codes.includes(dev), s = bam('tk|' + pk);
  if (!biet && biKhoa(o, p._ip)) return { e: loi('lock') };
  if (o.temp_password_hash && (await dungMatKhau(s, o.temp_password_hash))) {
    if (Date.now() - ngayGio(o.temp_password_issued_at) > NGAY) return { e: loi('het') };
    return { moi: { password_hash: o.temp_password_hash, temp_password_hash: '', temp_password_issued_at: null, temp_password_used_at: new Date(), device_codes: dev ? [dev] : [] } };
  }
  if (!(await dungMatKhau(s, o.password_hash))) return { e: await sai(c, o, p._ip) };
  if (o.temp_password_used_at && !biet && Date.now() - ngayGio(o.temp_password_used_at) > 3 * NGAY) return { e: loi('het') }; /* mật khẩu tạm chưa đổi sau 3 ngày: chỉ máy đang dùng còn vào được */
  if (!biet && o.failed_logins['|' + (p._ip || '')]) { const { ['|' + (p._ip || '')]: _bo, ...S } = conHan(o); await ghiSai(c, o, S); } /* gõ nhầm vài lần rồi đúng: đếm lại từ đầu */
  return dev && !biet ? { moi: { device_codes: [...o.device_codes, dev].slice(-8) } } : {};
}
const ghi = async (c: Db, o: TK) => { await c.query('update accounts set password_hash=$2, temp_password_hash=$3, temp_password_issued_at=$4, temp_password_used_at=$5, device_codes=$6, owned_courses_text=$7, revision=$8, updated_at=$9, data=$10 where id=$1',
  [o.id, o.password_hash, o.temp_password_hash, o.temp_password_issued_at, o.temp_password_used_at, o.device_codes, o.owned_courses_text, o.revision, o.updated_at, o.data]); };
export const ghiHoSo = async (c: Db, id: string, name: string, hs: HoSo) => { await c.query(`insert into profiles (id, registered_name, ${COT_HO_SO.join(', ')}, updated_at) values ($1,$2,$3,$4,$5,$6,$7,$8,now())
  on conflict (id) do update set registered_name = excluded.registered_name, ${COT_HO_SO.map((k) => `${k} = excluded.${k}`).join(', ')}, updated_at = excluded.updated_at`, [id, name, ...COT_HO_SO.map((k) => hs[k])]); };

/* Tài khoản có từ trước khi có profiles: tách một lần (scripts/tach-ho-so.mjs). Không đổi rev: máy học viên không phải tải lại */
export async function tachHoSoCu(): Promise<number> {
  const L = (await db.query('select a.login_phone from profiles p join accounts a on a.id = p.id where p.updated_at is null order by a.created_at')).rows;
  for (const { login_phone: phone } of L) await giaoDich('tk:' + phone, async (c) => { const o = await tim(c, phone); if (!o) return; const t = await tachHoSo(await ghepHoSo(o.data, o)); await c.query('update accounts set data = $2 where id = $1', [o.id, t.data]); await ghiHoSo(c, o.id, o.registered_name, t.hs); });
  return L.length;
}

/* Học viên được cấp lại mật khẩu: báo web giới thiệu bỏ dấu mật khẩu cũ trên các suất tài trợ của số này (afi.gs afiQuen) */
async function baoTaiTro(phone: string) {
  const k = process.env.AFI_WEB_K; if (!k) return;
  try { await fetch('https://thetutors.edu.vn/api/tai-tro', { method: 'POST', body: new URLSearchParams({ action: 'quen', k, phone }), signal: AbortSignal.timeout(8000) }); } catch { /* mạng lỗi thì trung tâm mở máy ở Quản trị web */ }
}

export async function taiKhoan(p: P): Promise<TraLoi> {
  const act = p.action.replace(/^mentor_tk_/, ''), phone = soDT(p.phone);
  if (act === 'ping') return { ok: true, tk: 1 };
  if (act === 'reset' || act === 'cap') {
    if (!laQuanTri(p.key)) return SAI_KHOA;
    if (act === 'reset') {
      const tam = String(randomInt(100000, 1000000)), h = await bamMatKhau(bam('tk|' + sha('itts-tk|' + phone + '|' + tam))); /* app băm giống js/dong-bo.js (mark) */
      const r = phone ? await db.query('update accounts a set temp_password_hash = $2, temp_password_issued_at = now(), failed_logins = default from profiles p where a.login_phone = $1 and p.id = a.id returning p.registered_name', [phone, h]) : null;
      if (!r?.rows[0]) return loi('none');
      await baoTaiTro(phone);
      return { ok: true, name: r.rows[0].registered_name, tam };
    }
    return phone ? giaoDich('tk:' + phone, (c) => capKhoa(c, phone, p)) : loi('bad');
  }
  if (!phone || !dauBam(p.pk)) return loi('bad');
  if (act === 'up') return luuLen(p, phone);
  return giaoDich('tk:' + phone, async (c) => {
    const o = await tim(c, phone); if (!o) return loi('none');
    const m = await mo(c, o, p); if (m.e) return m.e; Object.assign(o, m.moi);
    if (act === 'get') { if (m.moi) await ghi(c, o); return ra(c, o, p.rev); }
    if (act !== 'pass') return loi('action');
    const nk = dauBam(p.nk), dev = may(p.dev); if (!nk) return loi('bad');
    Object.assign(o, { password_hash: await bamMatKhau(bam('tk|' + nk)), temp_password_hash: '', temp_password_issued_at: null, temp_password_used_at: null, device_codes: dev ? [dev] : [] });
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
      const t = await tachHoSo(data); rev = o.revision + 1; Object.assign(o, m.moi, { registered_name: name || (p.name ? '' : o.registered_name), owned_courses_text: owned, revision: rev, updated_at: new Date(), data: t.data }); await ghi(c, o); await ghiHoSo(c, o.id, o.registered_name, t.hs);
    } else {
      /* Người lạ tạo tài khoản hàng loạt: cả hệ thống tối đa 600 tài khoản mới mỗi giờ */
      if ((await c.query("select count(*)::int n from accounts where created_at > now() - interval '1 hour'")).rows[0].n >= 600) return loi('busy');
      const t = await tachHoSo(data);
      id = (await c.query('insert into accounts (login_phone, password_hash, device_codes, owned_courses_text, revision, data) values ($1,$2,$3,$4,1,$5) returning id', [phone, await bamMatKhau(bam('tk|' + dauBam(p.pk))), dev ? [dev] : [], owned, t.data])).rows[0].id; await ghiHoSo(c, id, name, t.hs);
    }
    if ((await c.query("update orders set account_id = $1 where status = 'granted' and account_id is null and processed_at is null and buyer_phone = $2", [id, phone])).rowCount) await danhDau(c, id);
    const nhan = String(p.nhan || '').split(',').filter((x) => /^[a-z0-9]{8,24}$/.test(x)); /* mã app đã nhận */
    if (nhan.length) await c.query('update orders set processed_at = now() where ' + CUA + ' and processed_at is null and code = any($3)', [id, phone, nhan]);
    return { ok: true, rev, cap: await cap(c, id, phone) };
  });
}

/* Quản trị cấp khóa, ngày Mentor cho một số điện thoại. xem=1: chỉ xem; huy: thu lại lần cấp chưa tới máy học viên. id do trang quản trị sinh nên bấm lại không thành hai lần cấp */
async function capKhoa(c: Db, phone: string, p: P): Promise<TraLoi> {
  const o = (await c.query('select a.id, p.registered_name, a.owned_courses_text from accounts a join profiles p on p.id = a.id where a.login_phone = $1', [phone])).rows[0], tk: string | null = o ? o.id : null;
  const xong = async (): Promise<TraLoi> => ({ ok: true, co: o ? 1 : 0, name: o ? o.registered_name : '', what: o ? o.owned_courses_text : '', cap: await cap(c, tk, phone, true) });
  if (p.xem === '1') return xong();
  if (p.huy) {
    const m = [tk, phone, chuTho(p.huy, 40)], g = (await c.query('select processed_at from orders where ' + CUA + ' and code = $3', m)).rows[0]; if (g?.processed_at) return loi('nhan');
    await c.query('delete from orders where ' + CUA + ' and processed_at is null and code = $3', m); if (tk) await danhDau(c, tk); return xong();
  }
  const id = String(p.id || ''), kt = /^[A-Z0-9]{2,12}$/.test(p.kt || '') ? p.kt : '', th = Math.round(Number(p.thang) || 0), ng = Math.round(Number(p.ngay) || 0);
  if (!/^(?=.*[a-z])[a-z0-9]{8,24}$/.test(id) /* có chữ thường nên không trùng mã đơn mua */ || th < 0 || th > 36 || ng < 0 || ng > 60 || (!th && !ng) || (th && !kt)) return loi('bad');
  if (!(await ghiCap(c, tk, phone, { id, kt: th ? kt : '', thang: th, ngay: ng, ly: chu(p.ly, 80), by: chu(p.by, 60) })) && !(await c.query('select 1 from orders where ' + CUA + ' and code = $3', [tk, phone, id])).rows[0]) return loi('bad'); /* mã này đã cấp cho số khác */
  return xong();
}
