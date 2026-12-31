/* Trang Học viên ở admin (src/admin/hoc-vien.js): tìm tài khoản, xem gói, tạm khóa. Lệnh mentor_tk_ds, mentor_tk_xem, mentor_tk_khoa, gọi từ tai-khoan.ts sau khi đã kiểm mật khẩu máy chủ.
   Cùng câu trả lời với tk.gs (tkDoc, tkXem): đổi một nơi thì đổi cả hai */
import { db } from '../db';
import { chu, loi, ngayGio, ngayVN, type P, type TraLoi } from './chung';
import { choAdmin, MUA, so } from './don';
import { bung, docHoc } from './hoc';
import { ghepHoSo } from './ho-so';
import { cap } from './tai-khoan';

/* Đang có gói (co), đã hết hạn (het), chưa có gói (chua): đọc từ câu app gửi ở lần lưu gần nhất (accounts.owned_courses_text), vd "Gói VSTEP và APTIS đến 30/06/2027; Mentor 3 ngày" */
export function tinhTrang(what: string, nay: string, luu: number): 'co' | 'het' | 'chua' | 'cu' {
  if (!what) return 'chua'; const D = what.match(/\d{2}\/\d{2}\/\d{4}/g) || [], m = /Mentor \d+ ngày/.test(what); if (!D.length && !m) return 'cu'; /* app bản cũ gửi tên khóa không kèm ngày: chưa rõ hạn */
  return (m && Date.now() - luu < 184 * 864e5) /* ngày Mentor dùng trong 6 tháng */ || D.some((d) => d.slice(6) + '-' + d.slice(3, 5) + '-' + d.slice(0, 2) >= nay) ? 'co' : 'het';
}
/* Nhân viên chưa học trên app thì không nằm trong danh sách học viên */
const LA_HV = '(exists (select 1 from students s1 where s1.account_id = a.id) or not (exists (select 1 from employees e where e.account_id = a.id) or exists (select 1 from sponsor_members e where e.account_id = a.id)))';
const boDau = (s: unknown) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase();

/* Sale chỉ thấy học viên mình phụ trách; Leader tư vấn thấy cả nhóm và học viên chưa ai phụ trách. nvTv do nhan-vien.ts đặt: danh sách mã nhân viên, cách nhau dấu phẩy, đuôi ",-" là gồm cả chưa ai phụ trách */
const NHOM = " and ($1 = '' or s.advisor_id::text = any(string_to_array($1, ',')) or ($1 like '%,-' and s.advisor_id is null))", thamSo = (p: P) => [p.nvTv || ''];
export const thayHocVien = async (p: P, phone: string) => !p.nvTv || !!(await db.query(`select 1 from accounts a left join students s on s.account_id = a.id where a.login_phone = $2 and ${LA_HV}${NHOM}`, [p.nvTv === '*' ? '' : p.nvTv, phone])).rows[0];
/* Hồ sơ đăng ký thi đi theo số điện thoại trong hồ sơ: Sale thấy của học viên mình phụ trách, Leader tư vấn thấy thêm hồ sơ mà số chưa có tài khoản */
export async function locSo(p: P, so: string[]): Promise<(so: string) => boolean> {
  if (!p.nvTv) return () => true;
  const M = new Map((await db.query(`select a.login_phone, (true${NHOM}) duoc from accounts a left join students s on s.account_id = a.id where a.login_phone = any($2) and ${LA_HV}`, [p.nvTv, so])).rows.map((r) => [r.login_phone, r.duoc])); return (x) => M.get(x) ?? p.nvTv.endsWith(',-');
}

export async function danhSach(p: P): Promise<TraLoi> {
  const nay = ngayVN(), q = boDau(p.q).trim(), dt = q.replace(/\D/g, ''), laSo = dt.length >= 3 && dt.length === q.replace(/[\s.+-]/g, '').length, tu = Math.max(0, parseInt(p.tu, 10) || 0), dem: Record<string, number> = { tat: 0, co: 0, het: 0, chua: 0, cu: 0, khoa: 0 };
  const L = (await db.query(`select a.login_phone sdt, p.registered_name ten, a.created_at tao, a.updated_at luu, a.owned_courses_text what, a.locked_at is not null khoa,
      (select count(*)::int from orders o where o.account_id = a.id and o.status in ('granted', 'revoked') and o.processed_at is null) cho, coalesce(s.advisor_id::text, '') tv, coalesce(ep.registered_name, '') "tvTen"
    from accounts a join profiles p on p.id = a.id left join students s on s.account_id = a.id left join employees e on e.id = s.advisor_id left join profiles ep on ep.id = e.account_id where ${LA_HV}${NHOM} order by a.updated_at desc`, thamSo(p))).rows
    .filter((r) => !q || (laSo ? r.sdt.includes(dt.replace(/^84(?=\d{9}$)/, '0')) : boDau(r.ten).includes(q)))
    .map((r) => ({ ...r, tao: ngayGio(r.tao), luu: ngayGio(r.luu), khoa: r.khoa ? 1 : 0, tt: tinhTrang(r.what, nay, ngayGio(r.luu)) }));
  for (const x of L) { dem.tat++; dem[x.tt]++; if (x.khoa) dem.khoa++; }
  const loc = L.filter((x) => !Object.hasOwn(dem, p.loc || '') || p.loc === 'tat' || (p.loc === 'khoa' ? x.khoa : x.tt === p.loc));
  return { ok: true, dem, tong: loc.length, ds: loc.slice(tu, tu + 50) };
}

/* Phần lộ trình, tiến độ: đúng những khóa mà hàm của app cần để tự tính (src/admin/hoc-vien.js loTrinh). Không gửi thông tin cá nhân, không gửi bài viết, câu trả lời. Cùng danh sách với TK_LO ở tk.gs */
const LO = { profile: ['goals', 'target', 'targetScore', 'starts', 'focus', 'examDate', 'doiTocDo', 'doiTocDoV'], plan: ['mins', 'wd'] }, LO_BAI = ['done', 'did', 'last', 'parts'], LO_GOAL = ['exam', 'goal', 'hpd', 'now', 'tested', 'tk', 'gf'];
const lay = (o: any, F: string[]) => Object.fromEntries(F.filter((f) => o?.[f] != null).map((f) => [f, o[f]]));
function phanLo(a: any, goal?: string) {
  let g = null; try { g = JSON.parse(goal || 'null'); } catch { /* bỏ qua */ }
  return { lessons: Object.fromEntries(Object.entries(a.lessons || {}).map(([k, v]) => [k, lay(v, LO_BAI)])), lastLesson: a.lastLesson || null, openSes: a.openSes || null, goal: g ? lay(g, LO_GOAL) : null, pace: { s: (a.pace?.s || []).filter((s: any) => /^l:/.test(s.k) && !s.rd && s.d != null && !s.dx).map((s: any) => ({ k: s.k, d: s.d, at: s.at })) } /* nhịp học thật, chỉ phần A.pace.factor cần */, tests: (a.tests || []).map((t: any) => ({ id: t.id, title: t.title, skill: t.skill, score10: t.score10, date: t.date })), profile: lay(a.profile, LO.profile), plan: lay(a.plan, LO.plan) };
}
/* Phần học cần cho trang Học viên, cắt từ dữ liệu app lưu lên */
function phanHoc(data: string) {
  try {
    const K = JSON.parse(data || '{}').k || {}, a = JSON.parse(K['itts-app-v1'] || '{}') || {}, B = a.lessons || {}, N = Object.keys(a.activity || {}).filter((d) => +a.activity[d] > 0).sort();
    return { account: a.account || null, mentor: a.mentor || null, afi: a.afi || null, orders: a.orders || [], xong: Object.keys(B).filter((k) => B[k]?.done).length, hoc: N.at(-1) || '', lo: phanLo(a, K['itts-goal']) };
  } catch { return null; }
}

export async function xemHocVien(phone: string, p: P = {}): Promise<TraLoi> {
  if (!(await thayHocVien(p, phone))) return loi('quyen');
  const o = (await db.query('select a.*, p.registered_name, p.display_name, p.full_name, p.contact_phone, p.email, p.exam_date::text as exam_date, p.goals::text as goals, s.advisor_id tv, ep.registered_name tv_ten from accounts a join profiles p on p.id = a.id left join students s on s.account_id = a.id left join employees e on e.id = s.advisor_id left join profiles ep on ep.id = e.account_id where a.login_phone = $1', [phone])).rows[0], id: string | null = o ? o.id : null;
  const don = (await db.query(`select o.*, ${MUA} from orders o where status not in ('granted', 'revoked') and (o.account_id = $1 or (o.account_id is null and o.buyer_phone = $2)) order by o.created_at desc limit 50`, [id, phone])).rows.map(so).map(choAdmin), L = await cap(db, id, phone, true);
  if (!o) return { ok: true, co: 0, sdt: phone, cap: L, don };
  const bu = (await db.query("select (data->>'n')::numeric::int n, created_at from mentor_sessions where status = 'credit' and account_id = $1", [id])).rows.map((x) => ({ n: x.n, at: ngayGio(x.created_at) }));
  return { ok: true, co: 1, sdt: phone, ten: o.registered_name, tao: ngayGio(o.created_at), luu: ngayGio(o.updated_at), what: o.owned_courses_text, khoa: o.locked_at ? { at: ngayGio(o.locked_at), ly: o.lock_reason, by: o.locked_by } : null, may: o.device_codes.length, cap: L, don, bu, tv: o.tv || '', tvTen: o.tv_ten || '', hoc: phanHoc(await bung(await ghepHoSo(await docHoc(db, o.id), o))) /* mục tiêu, ngày thi nằm ở bảng profiles */ };
}

/* Tạm khóa, mở khóa đăng nhập. Dữ liệu học, gói đã mua giữ nguyên */
export async function tamKhoa(phone: string, p: P): Promise<TraLoi> {
  const mo = p.mo === '1', ly = chu(p.ly, 160); if (!mo && !ly) return loi('bad');
  const r = (await db.query('update accounts set locked_at = $2, lock_reason = $3, locked_by = $4 where login_phone = $1 returning locked_at', mo ? [phone, null, '', ''] : [phone, new Date(), ly, chu(p.by, 60)])).rows[0];
  return r ? { ok: true, khoa: mo ? null : { at: ngayGio(r.locked_at), ly, by: chu(p.by, 60) } } : loi('none');
}
