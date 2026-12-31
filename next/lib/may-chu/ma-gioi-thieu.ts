/* Mã giới thiệu dùng chung: nhập lúc tạo tài khoản, máy chủ tự cấp gói. Luật, câu trả lời giống ma.gs (scripts/apps-script): đổi một nơi thì đổi cả hai.
   Lệnh mentor_tk_ma (xem=1: hỏi trước khi tạo tài khoản), mentor_tk_mads, mentor_tk_maghi, gọi từ tai-khoan.ts. Mỗi lần nhập là một đơn 0 đồng và một dòng referral_code_uses nối mã với tài khoản, cùng một giao dịch.
   Mã đơn của lượt đó tính ra từ mã và số (maLuot), nên rút lại đơn thì biết trả lượt cho mã nào. */
import { db, type Db } from '../db';
import { bam, chu, laNgay, loi, ngayGio, ngayVN, type P, type TraLoi } from './chung';
import { tinhTrang } from './hoc-vien';
import { cap, ghiCap } from './tai-khoan';

const coNgay = (v: unknown) => { const s = laNgay(v), d = new Date(s + 'T00:00:00Z'); return !!s && !Number.isNaN(+d) && d.toISOString().slice(0, 10) === s; }; /* 31/02 thì không */
const maChuan = (v: unknown) => { const s = String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); return s.length >= 3 && s.length <= 20 ? s : ''; };
const maLuot = (ma: string, phone: string) => 'ma' + bam('ma|' + ma + '|' + phone).slice(0, 14);
const COT = 'r.id, r.code, r.display_code, r.audience, r.is_active, r.max_uses, r.last_day::text last_day, r.exam, r.app_months, r.mentor_months, r.mentor_days, r.updated_by, r.updated_at, (select count(*)::int from referral_code_uses u where u.referral_code_id = r.id) dung';
const tim = async (c: Db, v: unknown, giu = false) => (await c.query(`select ${COT} from referral_codes r where r.code = $1${giu ? ' for update' : ''}`, [maChuan(v)])).rows[0];
const hong = (r: any) => (!r ? 'ma' : !r.is_active ? 'matat' : r.last_day && ngayVN() > r.last_day ? 'mahet' : r.dung >= r.max_uses ? 'maday' : '');
const goi = (r: any) => ({ ma: r.code, hien: r.display_code, kt: r.app_months ? r.exam : '', thang: r.app_months, mm: r.mentor_months, ngay: r.mentor_days });

export async function xemMa(p: P): Promise<TraLoi> { const r = await tim(db, p.ma), e = hong(r); if (e === 'ma') await new Promise((x) => setTimeout(x, 800)); /* làm chậm việc dò mã */ return e ? loi(e) : { ok: true, ...goi(r) }; }

/* Đang trong giao dịch giữ khóa của số này; dòng mã khóa tới hết giao dịch nên hai người không cùng lấy lượt cuối */
export async function nhanMa(c: Db, id: string, phone: string, p: P): Promise<TraLoi> {
  if (!(await tim(c, p.ma, true))) return loi('ma'); const r = await tim(c, p.ma), ma = maLuot(r.code, phone); /* đọc lại sau khi đã giữ dòng: đếm đủ lượt vừa ghi */
  const luot = !!(await c.query('select 1 from referral_code_uses where referral_code_id = $1 and account_id = $2', [r.id, id])).rows[0];
  const don = (await c.query("select account_id, code, buyer_phone from orders where status = 'granted' and (code = $1 or account_id = $2)", [ma, id])).rows.find((o) => o.code === ma || maLuot(r.code, o.buyer_phone) === o.code);
  const ghiLuot = () => c.query('insert into referral_code_uses (referral_code_id, account_id) values ($1, $2) on conflict do nothing', [r.id, id]);
  if (don) { if (!luot && don.account_id === id) await ghiLuot(); return { ok: true, roi: 1, cap: await cap(c, id, phone) }; } /* có gói mà thiếu lượt thì ghi bù */
  const e = luot ? '' : hong(r); /* có lượt mà chưa có gói (Sheet hỏng giữa chừng rồi chuyển sang): cấp bù, như ma.gs */ if (e) return loi(e);
  if (!(await ghiCap(c, id, phone, { id: ma, kt: r.app_months ? r.exam : '', thang: r.app_months, mm: r.mentor_months, ngay: r.mentor_days, ly: 'Mã giới thiệu ' + r.display_code, by: 'Tự động' }))) return loi('bad');
  await ghiLuot();
  return { ok: true, roi: 0, cap: await cap(c, id, phone) };
}

/* Quản trị rút lại lần cấp chưa tới máy (đơn vừa xóa trong cùng giao dịch): xóa lượt của tài khoản đó, mã có lại lượt */
export async function traLuot(c: Db, id: string | null, don: string, phone: string) {
  if (!id || !don.startsWith('ma')) return; const r = (await c.query('select id, code from referral_codes')).rows.find((x) => maLuot(x.code, phone) === don);
  if (r) await c.query('delete from referral_code_uses where referral_code_id = $1 and account_id = $2', [r.id, id]);
}

export async function dsMa(): Promise<TraLoi> {
  const nay = ngayVN(), R = (await db.query(`select ${COT} from referral_codes r order by r.code`)).rows;
  const U = (await db.query(`select u.referral_code_id, a.login_phone sdt, u.created_at, a.id tk, a.updated_at, a.owned_courses_text what, a.locked_at is not null khoa, p.registered_name ten
    from referral_code_uses u join accounts a on a.id = u.account_id left join profiles p on p.id = a.id order by u.created_at desc`)).rows;
  const C = new Set((await db.query("select account_id, code, buyer_phone from orders where status = 'granted' and processed_at is null and code like 'ma%'")).rows.flatMap((o) => R.filter((r) => maLuot(r.code, o.buyer_phone) === o.code).map((r) => r.id + o.account_id))); /* đơn chưa tới máy */
  return { ok: true, ds: R.map((r) => ({ ...goi(r), kt: r.exam, ten: r.audience, on: r.is_active ? 1 : 0, max: r.max_uses, het: r.last_day || '', at: ngayGio(r.updated_at), by: r.updated_by, dung: r.dung,
    ai: U.filter((u) => u.referral_code_id === r.id).map((u) => ({ sdt: u.sdt, at: ngayGio(u.created_at), ten: u.ten || '', what: u.what || '', tt: u.updated_at ? tinhTrang(u.what, nay, ngayGio(u.updated_at)) : 'chua', khoa: u.khoa ? 1 : 0, cho: C.has(r.id + u.tk) ? 1 : 0 })) })) };
}

/* Quản trị thêm, sửa mã. Đổi gói chỉ áp dụng cho người nhập sau đó. Không có xóa: tắt mã là đủ */
export async function ghiMa(p: P): Promise<TraLoi> {
  const ma = maChuan(p.ma), cu = ma ? await tim(db, ma) : null, so = (v: unknown, a: number, b: number) => (/^\d{1,4}$/.test(String(v ?? '')) && Number(v) >= a && Number(v) <= b ? Number(v) : -1);
  if (p.moi === '1' && cu) return loi('trung'); if (p.moi !== '1' && !cu) return loi('ma');
  const ten = chu(p.ten, 60), max = so(p.max, 1, 1000), kt = /^[A-Z0-9]{2,12}$/.test(p.kt || '') ? p.kt : '', th = so(p.thang, 0, 12), mm = so(p.mm, 0, 12), ng = so(p.ngay, 0, 60);
  if (!ma || !ten || max < 0 || th < 0 || mm < 0 || ng < 0 || !(th + mm + ng) || (th && !kt) || (p.het && !coNgay(p.het))) return loi('bad');
  await db.query(`insert into referral_codes (code, display_code, audience, is_active, max_uses, last_day, exam, app_months, mentor_months, mentor_days, updated_by, updated_at) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,now())
    on conflict (code) do update set audience = excluded.audience, is_active = excluded.is_active, max_uses = excluded.max_uses, last_day = excluded.last_day, exam = excluded.exam, app_months = excluded.app_months, mentor_months = excluded.mentor_months, mentor_days = excluded.mentor_days, updated_by = excluded.updated_by, updated_at = now()`,
    [ma, cu ? cu.display_code : chu(p.ma, 24), ten, p.on === '1', max, p.het || null, kt, th, mm, ng, chu(p.by, 60)]);
  return { ok: true };
}
