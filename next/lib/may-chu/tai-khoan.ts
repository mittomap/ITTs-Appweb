/* Tài khoản học viên: đổi máy, mất máy vẫn còn khóa và tiến độ (chuyển từ tk.gs). Phía app: src/js/dong-bo.js, action mentor_tk_*.
   Hai bảng quan hệ 1 - 1, chung khóa chính id (phone chỉ là số đăng nhập, không trùng): app_accounts (đăng nhập, tiến độ học), app_profiles (thông tin cá nhân, ho-so.ts). Thiếu một bên thì database từ chối.
   Hai máy cùng học: rev là số lần lưu, máy gửi rev cũ nhận lại bản mới để tự gộp rồi gửi lại. Sai 10 lần trong một giờ từ một mạng thì mạng đó chờ một giờ (máy quen vẫn vào được). */
import { randomInt } from 'node:crypto';
import { db, giaoDich, type Db } from '../db';
import { bam, bamMatKhau, chu, chuTho, dem, docDem, dungMatKhau, laQuanTri, loi, ngayGio, SAI_KHOA, sha, xoaDem, type P, type TraLoi } from './chung';
import { COT_HO_SO, ghepHoSo, tachHoSo, type HoSo } from './ho-so';

const TO_DA = 4_000_000; /* một tài khoản tối đa 4 triệu ký tự; app tự nén khi quá 260.000 */
const NGAY = 864e5;
type TK = { id: string; phone: string; name: string; pass_hash: string; temp_hash: string; temp_at: Date | null; temp_used_at: Date | null; devices: string[]; owned: string; rev: number; created_at: Date; updated_at: Date; data: string /* đã tách hồ sơ */ } & HoSo;
const soDT = (v: unknown) => { const s = String(v || '').replace(/\D/g, ''); return /^0\d{9}$/.test(s) ? s : ''; };
const dauBam = (v: unknown) => (/^[a-f0-9]{64}$/.test(String(v || '')) ? String(v) : '');
const may = (v: unknown) => (/^[a-z0-9]{8,40}$/.test(String(v || '')) ? String(v) : '');
const tim = async (c: Db, phone: string): Promise<TK | undefined> => (await c.query('select a.id, a.phone, a.pass_hash, a.temp_hash, a.temp_at, a.temp_used_at, a.devices, a.owned, a.rev, a.created_at, a.updated_at, a.data::text as data, p.name, p.call_name, p.full_name, p.contact_phone, p.email, p.exam_date::text as exam_date, p.goals::text as goals from app_accounts a join app_profiles p on p.id = a.id where a.phone = $1 for update', [phone])).rows[0];
/* Sai 10 lần từ một mạng thì mạng đó chờ một giờ, chủ tài khoản ở mạng khác vẫn vào được; sai 60 lần từ mọi nơi mới khóa chung */
const khoaSai = (phone: string, ip = '') => 'tk_sai_' + phone + '|' + ip;
const biKhoa = async (c: Db, phone: string, ip = '') => (await docDem(c, khoaSai(phone, ip))) >= 10 || (await docDem(c, khoaSai(phone, 'chung'))) >= 60;
/* Trả lỗi là trả về, không ném, nên giao dịch vẫn ghi lần đếm này. Trong giao dịch chỉ dùng c: xin thêm kết nối từ db là nghẽn khi đông người */
const sai = async (c: Db, phone: string, ip = '') => { await dem(c, khoaSai(phone, ip), 3600); await dem(c, khoaSai(phone, 'chung'), 3600); return loi((await biKhoa(c, phone, ip)) ? 'lock' : 'pass'); };

/* Lần cấp nối với tài khoản bằng account_id; cấp trước khi có tài khoản thì account_id trống, tìm theo số. $1: id tài khoản hoặc null, $2: số */
const CUA = '(account_id = $1 or (account_id is null and phone = $2))';
/* Các lần cấp của một học viên, cùng dạng tk.gs trả về */
const cap = async (c: Db, id: string | null, phone: string, admin = false) => (await c.query(`select * from (select * from app_account_grants where ${CUA} order by created_at desc limit 30) x order by created_at`, [id, phone])).rows
  .map((g) => ({ id: g.id, at: ngayGio(g.created_at), kt: g.exam, thang: g.months, ngay: g.mentor_days, ly: g.reason, ...(admin ? { by: g.by_name, ...(g.received_at ? { nhan: ngayGio(g.received_at) } : {}) } : {}) }));
const ra = async (c: Db, o: TK, rev: unknown): Promise<TraLoi> => ({ ok: true, name: o.name, at: ngayGio(o.created_at), up: ngayGio(o.updated_at), rev: o.rev, tam: o.temp_used_at ? 1 : 0, same: Number(rev) === o.rev ? 1 : 0, cap: await cap(c, o.id, o.phone), data: Number(rev) === o.rev ? '' : await ghepHoSo(o.data, o) });

/* Mở tài khoản. e: câu lỗi; moi: có thay đổi phải ghi (máy mới, vừa dùng mật khẩu tạm) */
async function mo(c: Db, o: TK, p: P): Promise<{ e?: TraLoi; moi?: Partial<TK> }> {
  const pk = dauBam(p.pk), dev = may(p.dev), biet = !!dev && o.devices.includes(dev), s = bam('tk|' + pk);
  if (!biet && (await biKhoa(c, o.phone, p._ip))) return { e: loi('lock') };
  if (o.temp_hash && (await dungMatKhau(s, o.temp_hash))) {
    if (Date.now() - ngayGio(o.temp_at) > NGAY) return { e: loi('het') };
    return { moi: { pass_hash: o.temp_hash, temp_hash: '', temp_at: null, temp_used_at: new Date(), devices: dev ? [dev] : [] } };
  }
  if (!(await dungMatKhau(s, o.pass_hash))) return { e: await sai(c, o.phone, p._ip) };
  if (o.temp_used_at && !biet && Date.now() - ngayGio(o.temp_used_at) > 3 * NGAY) return { e: loi('het') }; /* mật khẩu tạm chưa đổi sau 3 ngày: chỉ máy đang dùng còn vào được */
  if (!biet) await xoaDem(c, khoaSai(o.phone, p._ip)); /* gõ nhầm vài lần rồi đúng: đếm lại từ đầu */
  return dev && !biet ? { moi: { devices: [...o.devices, dev].slice(-8) } } : {};
}
const ghi = async (c: Db, o: TK) => { await c.query('update app_accounts set pass_hash=$2, temp_hash=$3, temp_at=$4, temp_used_at=$5, devices=$6, owned=$7, rev=$8, updated_at=$9, data=$10 where id=$1',
  [o.id, o.pass_hash, o.temp_hash, o.temp_at, o.temp_used_at, o.devices, o.owned, o.rev, o.updated_at, o.data]); };
export const ghiHoSo = async (c: Db, id: string, name: string, hs: HoSo) => { await c.query(`insert into app_profiles (id, name, ${COT_HO_SO.join(', ')}, updated_at) values ($1,$2,$3,$4,$5,$6,$7,$8,now())
  on conflict (id) do update set name = excluded.name, ${COT_HO_SO.map((k) => `${k} = excluded.${k}`).join(', ')}, updated_at = excluded.updated_at`, [id, name, ...COT_HO_SO.map((k) => hs[k])]); };

/* Tài khoản có từ trước khi có app_profiles: tách một lần (scripts/tach-ho-so.mjs). Không đổi rev: máy học viên không phải tải lại */
export async function tachHoSoCu(): Promise<number> {
  const L = (await db.query('select a.phone from app_profiles p join app_accounts a on a.id = p.id where p.updated_at is null order by a.id')).rows;
  for (const { phone } of L) await giaoDich('tk:' + phone, async (c) => { const o = await tim(c, phone); if (!o) return; const t = await tachHoSo(await ghepHoSo(o.data, o)); await c.query('update app_accounts set data = $2 where id = $1', [o.id, t.data]); await ghiHoSo(c, o.id, o.name, t.hs); });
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
      const r = phone ? await db.query('update app_accounts a set temp_hash = $2, temp_at = now() from app_profiles p where a.phone = $1 and p.id = a.id returning p.name', [phone, h]) : null;
      if (!r?.rows[0]) return loi('none');
      await db.query("delete from app_cache where starts_with(key, $1)", [khoaSai(phone)]); await baoTaiTro(phone);
      return { ok: true, name: r.rows[0].name, tam };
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
    Object.assign(o, { pass_hash: await bamMatKhau(bam('tk|' + nk)), temp_hash: '', temp_at: null, temp_used_at: null, devices: dev ? [dev] : [] });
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
      if (Number(p.rev) !== o.rev) return { ...(await ra(c, o, -1)), ok: false, error: 'old' };
      const t = await tachHoSo(data); rev = o.rev + 1; Object.assign(o, m.moi, { name: name || (p.name ? '' : o.name), owned, rev, updated_at: new Date(), data: t.data }); await ghi(c, o); await ghiHoSo(c, o.id, o.name, t.hs);
    } else {
      /* Người lạ tạo tài khoản hàng loạt: cả hệ thống tối đa 600 tài khoản mới mỗi giờ */
      if ((await dem(c, 'tk_moi_' + Math.floor(Date.now() / 3600e3), 3700)) > 600) return loi('busy');
      const t = await tachHoSo(data);
      id = (await c.query('insert into app_accounts (phone, pass_hash, devices, owned, rev, data) values ($1,$2,$3,$4,1,$5) returning id', [phone, await bamMatKhau(bam('tk|' + dauBam(p.pk))), dev ? [dev] : [], owned, t.data])).rows[0].id; await ghiHoSo(c, id, name, t.hs);
    }
    await c.query('update app_account_grants set account_id = $1 where account_id is null and phone = $2', [id, phone]);
    const nhan = String(p.nhan || '').split(',').filter((x) => /^[a-z0-9]{8,24}$/.test(x)); /* mã app đã nhận */
    if (nhan.length) await c.query('update app_account_grants set received_at = now() where ' + CUA + ' and received_at is null and id = any($3)', [id, phone, nhan]);
    return { ok: true, rev, cap: await cap(c, id, phone) };
  });
}

/* Quản trị cấp khóa, ngày Mentor cho một số điện thoại. xem=1: chỉ xem; huy: thu lại lần cấp chưa tới máy học viên. id do trang quản trị sinh nên bấm lại không thành hai lần cấp */
async function capKhoa(c: Db, phone: string, p: P): Promise<TraLoi> {
  const o = (await c.query('select a.id, p.name, a.owned from app_accounts a join app_profiles p on p.id = a.id where a.phone = $1', [phone])).rows[0], tk: string | null = o ? o.id : null;
  const xong = async (): Promise<TraLoi> => ({ ok: true, co: o ? 1 : 0, name: o ? o.name : '', what: o ? o.owned : '', cap: await cap(c, tk, phone, true) });
  if (p.xem === '1') return xong();
  if (p.huy) {
    const m = [tk, phone, chuTho(p.huy, 40)], g = (await c.query('select received_at from app_account_grants where ' + CUA + ' and id = $3', m)).rows[0]; if (g?.received_at) return loi('nhan');
    await c.query('delete from app_account_grants where ' + CUA + ' and id = $3', m); return xong();
  }
  const id = String(p.id || ''), kt = /^[A-Z0-9]{2,12}$/.test(p.kt || '') ? p.kt : '', th = Math.round(Number(p.thang) || 0), ng = Math.round(Number(p.ngay) || 0);
  if (!/^[a-z0-9]{8,24}$/.test(id) || th < 0 || th > 36 || ng < 0 || ng > 60 || (!th && !ng) || (th && !kt)) return loi('bad');
  await c.query('insert into app_account_grants (account_id, phone, id, exam, months, mentor_days, reason, by_name) values ($1,$2,$3,$4,$5,$6,$7,$8) on conflict do nothing', [tk, phone, id, th ? kt : '', th, ng, chu(p.ly, 80), chu(p.by, 60)]);
  if (!(await c.query('select 1 from app_account_grants where ' + CUA + ' and id = $3', [tk, phone, id])).rows[0]) return loi('bad'); /* mã này đã cấp cho số khác */
  return xong();
}
