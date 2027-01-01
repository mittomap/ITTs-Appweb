/* Nhân viên theo vai trò (31/12/2026), action mentor_nv_*. Bảng employees, riêng Leader tài trợ (vai trò sponsorship) ở sponsor_members, cùng nối accounts; họ tên, số đọc ở profiles, accounts. Cùng câu trả lời với scripts/apps-script/nv.gs: đổi một nơi thì đổi cả hai.
   Nhân viên đăng nhập bằng số điện thoại và mật khẩu của tài khoản, nhận một khóa phiên nv1.<id>.<hết hạn>.<chữ ký>. Mọi trang quản trị vẫn gửi khóa đó ở trường key như mật khẩu máy chủ:
   cuaNhanVien chạy trước mọi phần khác, đọc lại vai trò trong database ở từng lượt gọi, được làm thì đổi sang khóa máy chủ, không thì để nguyên và phần sau từ chối. Việc mới chưa khai ở VIEC là không ai ngoài Admin làm được.
   Chữ ký gồm cả bản băm mật khẩu: đổi, cấp lại mật khẩu là mọi máy phải đăng nhập lại. */
import { createHmac, randomInt } from 'node:crypto';
import { db, giaoDich, type Db } from '../db';
import { bam, bamMatKhau, chu, dungMatKhau, laNgay, laQuanTri, loi, luc, ngayGio, SAI_KHOA, sha, type P, type TraLoi } from './chung';
import { thayHocVien } from './hoc-vien';
import { mentor } from './mentor';
import { banDangDung } from './noi-dung';
import { duyetTaiTro, soanTaiTro } from './tai-tro';

const VAI = ['director', 'admin', 'sales', 'sponsorship', 'mentor', 'teacher', 'marketing'], CO_LD = /^(sales|sponsorship|mentor|marketing)$/, CO_MENTOR = /^(mentor|teacher)$/, HAN = 30 * 864e5;
/* Chức danh nào gọi được việc gì ở máy chủ, ngoài Giám đốc, Admin (mọi việc). Dấu + là leader của nhóm. Cùng bảng với NV_VIEC ở nv.gs và NHOM ở src/admin/nhan-vien.js; mô tả từng chức danh: docs/luong/quan-tri.md */
const SALE = 'tk_(ds|xem)|thi_(list|idno|set)', AFI = 'afi_\\w+', AFI_TV = 'afi_(?!nhatky)\\w+', CHO = 'nv_(gui|cho|rut)', BAI = 'bai_(list|img|grade)', viec = (s: string) => new RegExp(`^mentor_(${s})$`);
const VIEC: Record<string, RegExp> = {
  sales: viec(SALE), 'sales+': viec([SALE, AFI_TV, CHO, 'nv_(sale|chia)'].join('|')), 'sponsorship+': viec(AFI + '|' + CHO), teacher: viec(BAI), marketing: viec('tk_mads'), 'marketing+': viec('tk_mads|' + CHO),
  'mentor+': viec(BAI + '|admin|pause|next|callto|remove|finish|answer|host|live|turnnote|me|issue|issuedone|team|teamset|kick')
};
/* Giảm giá: leader nào soạn được khóa nội dung nào */
const GIAM: Record<string, string[]> = { 'sales+': ['CAMPS', 'EARLY', 'PROMOS'], 'marketing+': ['CAMPS'] };
const TOP = /^(director|admin)$/, chucCua = (e: any) => e.role + (e.is_leader ? '+' : '');
/* Sale không thấy tiền; tài trợ không thấy tiền; Marketing không thấy ai đã dùng mã; giáo viên, Leader Mentor không thấy số điện thoại */
const boGia = (L: any) => (Array.isArray(L) ? L.map(({ price: _p, paid: _d, ...x }: any) => x) : L);
/* Chỉ sửa trong chuỗi, không đụng số (mốc thời gian); người ta gõ số đủ kiểu: 0912.345.678, +84 912-345-678, (09) 12... */
const SDT = /(?<![\dA-Za-z])(?:\+?84|0)(?:[ .\-()]*\d){9,10}(?![\dA-Za-z])/g, O_SDT = /^(phone|sdt|ph)$/, LINK = /^https:\/\/([\w-]+\.)*zoom\.us\//, O_MA = /^(num|mn)$/, /* mã phòng Zoom có mã bắt đầu 84 hoặc 0, che là hỏng link */ che3 = (x: string) => '•••' + x.replace(/\D/g, '').slice(-3);
export const cheSo = (r: any, k = ''): any => (typeof r === 'string' ? (LINK.test(r) || O_MA.test(k) ? r : r && O_SDT.test(k) ? che3(r) : r.replace(SDT, che3)) : Array.isArray(r) ? r.map((x) => cheSo(x, k)) : r && typeof r === 'object' ? Object.fromEntries(Object.entries(r).map(([n, v]) => [n, cheSo(v, n)])) : r);
export function cheBot(vt: string, act: string, r: any): TraLoi {
  if (/^marketing/.test(vt) && act === 'mentor_tk_mads' && r.ds) return { ...r, ds: r.ds.map((m: any) => ({ ...m, ai: [] })) };
  if (/^sales/.test(vt) && act === 'mentor_tk_xem' && r.ok) { const h = r.hoc; return { ...r, don: [], ...(h ? { hoc: { ...h, orders: [], account: h.account && { ...h.account, items: boGia(h.account.items) }, mentor: h.mentor && { ...h.mentor, buys: boGia(h.mentor.buys), ...(h.mentor.unl ? { unl: boGia([h.mentor.unl])[0] } : {}) } } } : {}) }; }
  /* Leader tư vấn chỉ soạn chính sách: không thấy người nhận mã, số và mã vào của trưởng nhóm (ô để trống, trang quản trị vẫn chạy) */
  if (/^mentor_afi_/.test(act) && r.grants) { const tv = /^sales/.test(vt); return { ...r, grants: r.grants.map(({ amt: _a, rec: _r, recAt: _t, ord: _o, ...g }: any) => (tv ? { ...g, n: '', ph: '', nt: '' } : g)), ...(tv ? { leads: r.leads.map((l: any) => ({ ...l, phone: '', tok: '', demo: '' })) } : {}) }; }
  if (/^mentor_afi_nhatky$/.test(act) && r.rows) return { ...r, rows: r.rows.filter((x: any) => x.viec !== 'nhan-tien') };
  if (/^(teacher|mentor\+)$/.test(vt) && act !== 'mentor_bai_img') return cheSo(r);
  return r;
}

/* Hai bảng đọc như một; ghi thì chọn bảng theo cột bang */
const NV = `(select id, 'employees' bang, account_id, employee_number, role, is_leader, manager_id, mentor_id, is_active, started_on, note, invite_password_hash, activated_at, last_login_at, created_by, created_at from employees
  union all select id, 'sponsor_members', account_id, member_number, 'sponsorship', true, null, null, is_active, started_on, note, invite_password_hash, activated_at, last_login_at, created_by, created_at from sponsor_members where role = 'leader')`;
const COT = `select e.*, e.started_on::text ngay, a.login_phone, a.password_hash, a.locked_at, a.lock_reason, p.registered_name, m.code mt, m.name mt_ten, qp.registered_name ql_ten, q.role ql_vt, q.is_leader ql_ld from ${NV} e join accounts a on a.id = e.account_id join profiles p on p.id = a.id left join mentors m on m.id = e.mentor_id left join employees q on q.id = e.manager_id left join profiles qp on qp.id = q.account_id`;
const ky = (id: string, han: string, bamMk: string) => createHmac('sha256', process.env.MENTOR_KEY || '').update(`nv1|${id}|${han}|${bamMk}`).digest('hex');
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;
async function docPhien(key: string): Promise<any> {
  const [, id = '', han = '', chuKy = ''] = key.split('.'); if (!UUID.test(id) || !(parseInt(han, 36) > Date.now()) || (process.env.MENTOR_KEY || '').length < 8) return null;
  const e = (await db.query(COT + ' where e.id = $1', [id])).rows[0];
  return e && e.is_active && !e.locked_at && e.activated_at && sha(ky(id, han, e.password_hash)) === sha(chuKy) ? e : null;
}
/* Trả về hàm sửa câu trả lời lúc ra, hoặc câu trả lời luôn */
export async function cuaNhanVien(p: P): Promise<TraLoi | ((r: TraLoi) => TraLoi)> {
  for (const k of ['nvId', 'nvTk', 'nvMt', 'nvVt', 'nvTv']) delete p[k]; /* chỉ cửa này được đặt */
  if (!String(p.key || '').startsWith('nv1.')) return (r) => r;
  const e = await docPhien(p.key); if (!e) return (r) => r;
  const act = p.action, vt = chucCua(e); p.nvId = e.id; p.nvTk = e.account_id; p.nvVt = vt; p.by = e.registered_name || 'Nhân viên';
  const ra = (r: TraLoi) => (r.error === 'key' ? loi('quyen') : cheBot(vt, act, r));
  if (e.mt && (p.cong === '1' || vt === 'mentor' || (vt === 'teacher' && !VIEC.teacher.test(act)))) { p.nvMt = e.mt; return ra; } /* cong = 1: đang ở Cổng Mentor, làm việc như một Mentor dù chức danh là gì */
  if (!TOP.test(vt) && !VIEC[vt]?.test(act)) return ra; /* khóa để nguyên: phần sau từ chối */
  if (/^mentor_afi_/.test(act) && !TOP.test(vt) && !/^mentor_afi_(ping|admin|nhatky)$/.test(act) && !(act === 'mentor_afi_exams' && p.dry === '1')) return ra(await soanAfi(p, act.slice(11), vt === 'sponsorship+'));
  if (vt === 'mentor+' && act === 'mentor_teamset') await chiCa(p);
  if (/^sales/.test(vt)) p.nvTv = [e.id, ...(e.is_leader ? (await db.query('select id from employees where manager_id = $1', [e.id])).rows.map((x) => x.id).concat('-') : [])].join(',');
  p.key = process.env.MENTOR_KEY!; return ra;
}
/* Leader Mentor sửa lịch, phòng của người đang có; thêm, bỏ người và mã Cổng Mentor là việc của Admin */
async function chiCa(p: P) {
  delete p.codes; delete p.demo; let T: any; try { T = JSON.parse(p.team || ''); } catch { return; } if (!Array.isArray(T)) return;
  p.team = JSON.stringify(((await mentor({ action: 'mentor_team', key: process.env.MENTOR_KEY! })).team || []).map((m: any) => T.find((x: any) => x && x.id === m.id) || m));
}
/* Leader đổi tài trợ: phần đụng chính sách ghi vào policy_requests, chính sách cũ vẫn chạy tới khi được duyệt */
const soanAfi = (p: P, act: string, tt: boolean): Promise<TraLoi> => giaoDich('tai-tro', async (c) => { const { r, xin } = await soanTaiTro(c, act, p, tt); if (xin) await ghiXin(c, p.nvTk, 'sponsorship', xin.t, xin.d); return xin ? { ...r, cho: xin.t } : r; });
const ghiXin = (c: Db, id: string, loai: string, ten: string, data: any) => c.query('insert into policy_requests (kind, title, data, requested_by) values ($1,$2,$3,$4)', [loai, ten, JSON.stringify(data), id]);

/* Mật khẩu trung tâm đưa: 10 ký tự, bỏ chữ dễ nhìn nhầm */
const CHU_MK = 'abcdefghjkmnpqrstuvwxyz23456789', taoMk = () => Array.from({ length: 10 }, () => CHU_MK[randomInt(CHU_MK.length)]).join('');
const bamApp = (phone: string, mk: string) => bam('tk|' + sha(`itts-tk|${phone}|${mk}`)); /* app băm giống js/dong-bo.js (mark) */
const so = (v: unknown) => { const s = String(v || '').replace(/\D/g, ''); return /^0\d{9}$/.test(s) ? s : ''; };
/* Chỉ tính người đang làm: nghỉ rồi thì tài khoản lại là tài khoản học viên bình thường */
export const laNhanVien = async (phone: string) => !!(await db.query(`select 1 from ${NV} e join accounts a on a.id = e.account_id where a.login_phone = $1 and e.is_active`, [phone])).rows[0];
/* Tài khoản lưu bài lần đầu là thành học viên */
export const thanhHocVien = (c: Db, id: string) => c.query("insert into students (account_id, source) select $1::uuid, case when exists (select 1 from accounts a join sponsor_codes g on g.recipient_phone = a.login_phone where a.id = $1 and g.activated_at is not null) then 'tai-tro' else '' end where not exists (select 1 from students where account_id = $1) on conflict (account_id) do nothing", [id]);

const ra = (e: any) => ({ id: e.id, so: e.employee_number, sdt: e.login_phone, ten: e.registered_name, vt: e.role, ld: e.is_leader ? 1 : 0, ql: e.manager_id || '', qlTen: e.ql_ten || '', on: e.is_active ? 1 : 0, khoaTk: e.locked_at ? 1 : 0, mt: e.mt || '', mtTen: e.mt_ten || '', ngay: e.ngay || '', note: e.note, vao: e.activated_at ? 1 : 0, cuoi: ngayGio(e.last_login_at), at: ngayGio(e.created_at), by: e.created_by });

const khoa = (id: string, bamMk: string) => { const han = (Date.now() + HAN).toString(36); return `nv1.${id}.${han}.${ky(id, han, bamMk)}`; };
/* Đã có Giám đốc hay Admin nào vào được bằng tài khoản của mình chưa. Ai hỏi cũng trả, chỉ có hay không: trang đăng nhập dựa vào đây để đóng lối cũ (admin / 12345, MENTOR_KEY) */
const coQuanTri = async () => !!(await db.query("select 1 from employees e join accounts a on a.id = e.account_id where e.role in ('director','admin') and e.is_active and e.activated_at is not null and a.locked_at is null limit 1")).rows[0];
/* Tài khoản Giám đốc đầu tiên, hoặc Giám đốc quên mật khẩu (01/01/2027). Cần MENTOR_KEY do chính người gửi gõ: người đang đăng nhập bằng tài khoản (cuaNhanVien đã đổi khóa giúp) không dùng được, không thì Admin tự nâng mình lên Giám đốc */
async function dau(p: P): Promise<TraLoi> {
  if (p.nvId || !laQuanTri(p.key)) return loi('ma');
  const phone = so(p.phone), ten = chu(p.ten, 80), pk = /^[a-f0-9]{64}$/.test(p.pk || '') ? bam('tk|' + p.pk) : ''; if (!phone || !ten || !pk) return loi('bad');
  return giaoDich('nhan-vien', (c) => taoDau(c, phone, ten, pk, p.co === '1'));
}
async function taoDau(c: Db, phone: string, ten: string, pk: string, co: boolean): Promise<TraLoi> {
  const L = (await c.query(COT + ' where a.login_phone = $1', [phone])).rows; if (L.some((x) => x.is_active && x.role !== 'director')) return loi('trung');
  const e = L.find((x) => x.role !== 'sponsorship'), a = (await c.query('select a.id, a.locked_at, p.registered_name from accounts a join profiles p on p.id = a.id where a.login_phone = $1 for update of a', [phone])).rows[0]; if (a?.locked_at) return loi('khoa');
  if (a && e?.role !== 'director' && !co) return { ok: false, error: 'co', ten: a.registered_name, nv: L.length ? 1 : 0 }; /* số đang là tài khoản học viên, hoặc nhân viên đã nghỉ: xem đúng tên rồi mới nối */
  const h = await bamMatKhau(pk); let id = a?.id;
  if (!id) { id = (await c.query('insert into accounts (login_phone, password_hash) values ($1, $2) returning id', [phone, h])).rows[0].id; await c.query('insert into profiles (id, registered_name, updated_at) values ($1, $2, now())', [id, ten]); }
  else { await c.query("update accounts set password_hash = $2, temp_password_hash = '', device_codes = '{}' where id = $1", [id, h]); await c.query('update profiles set registered_name = $2 where id = $1', [id, ten]); }
  const n = (await c.query(`insert into employees (account_id, role, is_active, activated_at, last_login_at, created_by, updated_by) values ($1, 'director', true, now(), now(), 'Mã cài đặt', 'Mã cài đặt')
    on conflict (account_id) do update set role = 'director', is_leader = false, manager_id = null, mentor_id = null, is_active = true, invite_password_hash = '', activated_at = coalesce(employees.activated_at, now()), last_login_at = now(), updated_by = excluded.updated_by, updated_at = now() returning id`, [id])).rows[0];
  return { ok: true, key: khoa(n.id, h), ten, vt: 'director', ld: 0, mt: '' };
}

async function vao(p: P): Promise<TraLoi> {
  const phone = so(p.phone), pk = /^[a-f0-9]{64}$/.test(p.pk || '') ? bam('tk|' + p.pk) : ''; if (!phone || !pk || (process.env.MENTOR_KEY || '').length < 8) return loi('pass');
  return giaoDich('tk:' + phone, async (c) => {
    const e = (await c.query(COT + ' where a.login_phone = $1 order by e.is_active desc, e.created_at desc limit 1', [phone])).rows[0]; if (!e) { await bamMatKhau(pk); return loi('pass'); } /* mất thời gian như nhau, không lộ số nào là nhân viên */
    const moi = !e.activated_at || !!e.invite_password_hash; if (!(await dungMatKhau(pk, moi ? e.invite_password_hash : e.password_hash))) return loi('pass');
    if (!e.is_active || e.locked_at) return loi('khoa');
    if (moi) { await c.query("update accounts set password_hash = $2, temp_password_hash = '', device_codes = '{}' where id = $1", [e.account_id, e.invite_password_hash]); e.password_hash = e.invite_password_hash; }
    await c.query(`update ${e.bang} set last_login_at = now(), activated_at = coalesce(activated_at, now()), invite_password_hash = '' where id = $1`, [e.id]);
    return { ok: true, key: khoa(e.id, e.password_hash), ten: e.registered_name, vt: e.role, ld: e.is_leader ? 1 : 0, mt: e.mt || '' };
  });
}

/* Khóa nhân viên thì mã riêng ở Cổng Mentor cũng tạm khóa, đang trực thì đóng phòng (teamset lo) */
async function batMentor(ma: string, on: boolean) {
  const key = process.env.MENTOR_KEY!, T = (await mentor({ action: 'mentor_team', key })).team || [];
  if (T.some((m: any) => m.id === ma && m.on !== on)) await mentor({ action: 'mentor_teamset', key, team: JSON.stringify(T.map((m: any) => (m.id === ma ? { ...m, on } : m))) });
}

export async function nhanVien(p: P): Promise<TraLoi> {
  const act = p.action.replace(/^mentor_nv_/, '');
  if (act === 'vao') return vao(p); if (act === 'cua') return { ok: true, tk: (await coQuanTri()) ? 1 : 0 }; if (act === 'dau') return dau(p);
  if (act === 'toi') {
    if (p.nvId) { const e = (await db.query(COT + ' where e.id = $1', [p.nvId])).rows[0]; return { ok: true, ten: e.registered_name, vt: e.role, ld: e.is_leader ? 1 : 0, mt: e.mt || '' }; }
    return laQuanTri(p.key) ? { ok: true, ten: '', vt: 'director', ld: 0, mt: '', chu: 1 } : SAI_KHOA;
  }
  if (!laQuanTri(p.key)) return SAI_KHOA;
  const lon = !p.nvId || p.nvVt === 'director', by = chu(p.by, 60); /* lon: Giám đốc, hoặc vào bằng mật khẩu máy chủ */
  if (act === 'gui') return gui(p); if (act === 'cho') return dsXin(p); if (act === 'rut') return rut(p);
  if (act === 'sale') return dsSale(p); if (act === 'chia') return chia(p);
  if (act === 'ds') return { ok: true, lon: lon ? 1 : 0, toi: p.nvId || '', ds: (await db.query(COT + ' order by e.is_active desc, e.created_at, e.employee_number')).rows.map(ra), doi: (await db.query('select code id, name ten from mentors where in_team order by sort_order, code')).rows };
  if (act === 'luu') return luu(p, lon, by); if (act === 'duyet') return duyet(p, by);
  if (act !== 'khoa' && act !== 'mk') return loi('action');
  if (!UUID.test(p.id || '')) return loi('none');
  let mt = ''; const r = await giaoDich('nhan-vien', async (c): Promise<TraLoi> => {
  const e = (await c.query(COT + ' where e.id = $1', [p.id])).rows[0]; if (!e) return loi('none'); if (canLon(e.role, e.is_leader) && !lon) return loi('chu'); if (e.id === p.nvId) return loi('minh');
  if (act === 'khoa') {
    const on = p.mo === '1'; if (on && (await c.query(`select 1 from ${NV} e where e.account_id = $1 and e.id <> $2 and e.is_active`, [e.account_id, e.id])).rows[0]) return loi('trung'); await c.query(`update ${e.bang} set is_active = $2, updated_by = $3, updated_at = now() where id = $1`, [e.id, on, by]);
    mt = e.mt || ''; return { ok: true };
  }
  if (!e.is_active) return loi('khoa'); /* mở khóa trước rồi mới cấp mật khẩu */
  const mk = taoMk(); await c.query(`update ${e.bang} set invite_password_hash = $2, activated_at = null, updated_by = $3, updated_at = now() where id = $1`, [e.id, await bamMatKhau(bamApp(e.login_phone, mk)), by]);
  return { ok: true, ten: e.registered_name, sdt: e.login_phone, mk };
  });
  if (mt) await batMentor(mt, p.mo === '1'); return r;
}

/* Chỉ Giám đốc tạo, sửa, khóa Giám đốc, Admin, Leader */
const canLon = (vt: string, ld: boolean) => ld || TOP.test(vt);
/* Người quản lý phải ở cấp trên; quản lý là leader thì đúng nhóm (Leader Mentor quản cả giáo viên). Cấp luôn tăng dần nên cây không vòng */
const CAP = (vt: string, ld: boolean) => (vt === 'director' ? 3 : vt === 'admin' ? 2 : ld ? 1 : 0), nhomCua = (vt: string) => (vt === 'teacher' ? 'mentor' : vt);
const quanDuoc = (q: any, vt: string, ld: boolean) => CAP(q.role, q.is_leader) > CAP(vt, ld) && (!q.is_leader || nhomCua(q.role) === nhomCua(vt));

async function luu(p: P, lon: boolean, by: string): Promise<TraLoi> {
  const ten = chu(p.ten, 80), vt = VAI.includes(p.vt) ? p.vt : '', ld = vt === 'sponsorship' || (p.ld === '1' && CO_LD.test(vt)), ngay = laNgay(p.ngay), note = chu(p.note, 300), mt = CO_MENTOR.test(vt) ? chu(p.mt, 24) : '', phone = so(p.phone);
  if (!ten || !vt || (p.ngay && (!ngay || Number.isNaN(Date.parse(ngay)) || luc(Date.parse(ngay)).toISOString().slice(0, 10) !== ngay)) || (!p.id && !phone) || (p.id && !UUID.test(p.id)) || (p.ql && !UUID.test(p.ql))) return loi('bad');
  if (canLon(vt, ld) && !lon) return loi('chu');
  if (vt === 'mentor' && !ld && !mt) return loi('canmt'); /* Mentor chỉ vào được Cổng Mentor, chưa nối thì không vào được đâu */
  return giaoDich('nhan-vien', async (c) => {
    if (p.ql && vt !== 'sponsorship') { const q = (await c.query('select id, role, is_leader, is_active from employees where id = $1', [p.ql])).rows[0]; if (!q || !q.is_active || q.id === p.id || !quanDuoc(q, vt, ld)) return loi('ql'); }
    let m: string | null = null;
    if (mt) { m = (await c.query('select id from mentors where code = $1 and in_team', [mt])).rows[0]?.id || null; if (!m) return loi('mt'); if ((await c.query('select 1 from employees where mentor_id = $1 and id::text <> $2', [m, p.id || ''])).rows[0]) return loi('mttrung'); }
    if (p.id) {
      const e = (await c.query(COT + ' where e.id = $1', [p.id])).rows[0]; if (!e) return loi('none'); if (canLon(e.role, e.is_leader) && !lon) return loi('chu'); if (e.id === p.nvId && (vt !== e.role || ld !== e.is_leader)) return loi('minh');
      if ((vt === 'sponsorship') !== (e.role === 'sponsorship')) return loi('nhanh'); /* hai bảng khác nhau: khóa chức danh cũ rồi tạo chức danh mới cho cùng số */
      if (vt === 'sponsorship') await c.query('update sponsor_members set started_on = $2, note = $3, updated_by = $4, updated_at = now() where id = $1', [e.id, ngay || null, note, by]);
      else await c.query('update employees set role = $2, is_leader = $3, manager_id = $4, mentor_id = $5, started_on = $6, note = $7, updated_by = $8, updated_at = now() where id = $1', [e.id, vt, ld, p.ql || null, m, ngay || null, note, by]);
      /* Đổi chức danh: ai không còn thuộc quyền người này thì để trống người quản lý */
      for (const d of (await c.query('select id, role, is_leader from employees where manager_id = $1', [e.id])).rows) if (!quanDuoc({ role: vt, is_leader: ld }, d.role, d.is_leader)) await c.query('update employees set manager_id = null where id = $1', [d.id]);
      await c.query('update profiles set registered_name = $2 where id = $1', [e.account_id, ten]); return { ok: true };
    }
    await c.query('select pg_advisory_xact_lock(hashtextextended($1, 0))', ['itts-app|tk:' + phone]); /* học viên có thể đang tạo tài khoản bằng đúng số này */
    const mk = taoMk(), h = await bamMatKhau(bamApp(phone, mk)); let tk = (await c.query('select a.id, p.registered_name ten from accounts a join profiles p on p.id = a.id where a.login_phone = $1', [phone])).rows[0];
    if (tk) {
      const N = (await c.query(`select e.bang, e.is_active "on" from ${NV} e where e.account_id = $1`, [tk.id])).rows; if (N.some((x) => x.on || x.bang === (vt === 'sponsorship' ? 'sponsor_members' : 'employees'))) return loi('trung'); /* mỗi người một chức danh đang dùng */
      if (p.co !== '1') return { ...loi('co'), ten: tk.ten }; /* số này đang là tài khoản học viên: người tạo phải xem đúng tên rồi mới nối */
    } else {
      tk = (await c.query('insert into accounts (login_phone, password_hash) values ($1, $2) returning id', [phone, h])).rows[0]; await c.query('insert into profiles (id, registered_name, updated_at) values ($1, $2, now())', [tk.id, ten]);
    }
    if (vt === 'sponsorship') await c.query("insert into sponsor_members (account_id, role, started_on, note, invite_password_hash, created_by, updated_by) values ($1,'leader',$2,$3,$4,$5,$5)", [tk.id, ngay || null, note, h, by]);
    else await c.query('insert into employees (account_id, role, is_leader, manager_id, mentor_id, started_on, note, invite_password_hash, created_by, updated_by) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$9)', [tk.id, vt, ld, p.ql || null, m, ngay || null, note, h, by]);
    return { ok: true, mk, ten: tk.ten || ten, sdt: phone };
  });
}

/* ---------- Chia khách: Leader tư vấn giao học viên cho Sale trong nhóm; Giám đốc, Admin giao cho mọi người ở nhóm tư vấn ---------- */
const saleChon = async (p: P) => (await db.query(COT + " where e.role = 'sales' and e.is_active and ($1 = '' or e.id::text = any(string_to_array($1, ','))) order by e.is_leader desc, e.employee_number", [p.nvTv || ''])).rows;
const dsSale = async (p: P): Promise<TraLoi> => ({ ok: true, ds: (await saleChon(p)).map((e) => ({ id: e.id, ten: e.registered_name, ld: e.is_leader ? 1 : 0 })) });
async function chia(p: P): Promise<TraLoi> {
  const phone = so(p.phone); if (!phone || !(await thayHocVien(p, phone))) return loi('quyen');
  if (p.tv && !(await saleChon(p)).some((e) => e.id === p.tv)) return loi('tv');
  if (!(await thayHocVien({ action: '', nvTv: '*' }, phone))) return loi('none'); /* số chỉ là nhân viên thì không phải học viên */
  const r = await db.query('insert into students (account_id, advisor_id) select id, $2 from accounts where login_phone = $1 on conflict (account_id) do update set advisor_id = excluded.advisor_id, updated_at = now()', [phone, p.tv || null]);
  return r.rowCount ? { ok: true } : loi('none');
}

/* ---------- Chính sách chờ duyệt ---------- */
const chuoi = (v: unknown) => { try { const x = JSON.parse(String(v || '')); return x && typeof x === 'object' && !Array.isArray(x) ? x : null; } catch { return null; } };
async function gui(p: P): Promise<TraLoi> {
  const F = GIAM[p.nvVt || ''] || [], moi = chuoi(p.moi), cu = chuoi(p.cu), K = moi ? Object.keys(moi) : [], ten = chu(p.ten, 400); if (!F.length) return loi('quyen');
  if (!K.length || !cu || !ten || K.some((k) => !F.includes(k) || moi[k] === null || typeof moi[k] !== 'object' || !(k in cu)) || Object.keys(cu).length !== K.length) return loi('bad');
  if (JSON.stringify({ cu, moi }).length > 45000) return loi('big'); /* bản Sheet giữ tối đa chừng này trong một ô */
  return giaoDich('chinh-sach', async (c) => {
    /* Soạn lại cùng mục: bản trước chưa ai duyệt thì thay luôn */
    for (const r of (await c.query("select id, data from policy_requests where requested_by = $1 and kind = 'discount' and status = 'pending'", [p.nvTk])).rows) if (Object.keys(r.data.moi).some((k) => K.includes(k))) await c.query("update policy_requests set status = 'withdrawn', review_note = 'Người soạn gửi bản mới', reviewed_at = now() where id = $1", [r.id]);
    await ghiXin(c, p.nvTk, 'discount', ten, { cu, moi }); return { ok: true };
  });
}
/* Giám đốc, Admin thấy hết; leader thấy của mình */
async function dsXin(p: P): Promise<TraLoi> {
  const R = (await db.query(`select r.*, p.registered_name ten, coalesce(e.role, '') role, coalesce(e.is_leader, false) is_leader from policy_requests r join profiles p on p.id = r.requested_by left join lateral (select x.role, x.is_leader from ${NV} x where x.account_id = r.requested_by order by x.is_active desc limit 1) e on true where $1 = '' or r.requested_by::text = $1 order by r.status = 'pending' desc, r.created_at desc limit 100`, [!p.nvVt || TOP.test(p.nvVt) ? '' : p.nvTk])).rows;
  return { ok: true, ds: R.map((r) => ({ id: r.id, loai: r.kind, t: r.title, st: r.status, ai: r.ten, vt: r.role, ld: r.is_leader ? 1 : 0, at: ngayGio(r.created_at), duyet: r.reviewer_name, ly: r.review_note, luc: ngayGio(r.reviewed_at), ...(r.kind === 'discount' && r.status !== 'withdrawn' ? { data: r.data } : {}) })) };
}
async function rut(p: P): Promise<TraLoi> {
  const r = UUID.test(p.id || '') && (await db.query("update policy_requests set status = 'withdrawn', reviewed_at = now() where id = $1 and requested_by::text = $2 and status = 'pending'", [p.id, p.nvTk || ''])).rowCount; return r ? { ok: true } : loi('xong');
}
/* Duyệt giảm giá: chép khóa nội dung mới vào một bản xuất bản mới. Duyệt tài trợ: chạy đúng lệnh đã soạn. Cả hai cùng một giao dịch với dấu đã duyệt */
async function duyet(p: P, by: string): Promise<TraLoi> {
  const ok = p.ok === '1', ly = chu(p.ly, 300); if (!UUID.test(p.id || '') || (!ok && !ly)) return loi('bad');
  const lam = async (c: Db): Promise<TraLoi> => {
    const r = (await c.query('select r.*, p.registered_name ten from policy_requests r join profiles p on p.id = r.requested_by where r.id = $1 for update of r', [p.id])).rows[0]; if (!r || r.status !== 'pending') return loi('xong');
    let them = {};
    if (ok && r.kind === 'sponsorship') { const x = await duyetTaiTro(c, r.data, `${r.ten} (duyệt: ${by || 'quản trị'})`); if (!x.ok) return x; }
    if (ok && r.kind === 'discount') {
      const g = (await c.query('select data::text d from content_versions order by version_number desc limit 1')).rows[0], nen = g ? JSON.parse(g.d) : await nenNguon();
      if (Object.keys(r.data.cu).some((k) => k in nen && JSON.stringify(nen[k]) !== JSON.stringify(r.data.cu[k]))) return loi('doi'); /* ai đó đã xuất bản giá khác sau lúc soạn */
      await c.query('insert into content_versions (data, note, published_by) values ($1, $2, $3)', [JSON.stringify({ ...nen, ...r.data.moi }), chu('Duyệt: ' + r.title, 200), `${r.ten} (duyệt: ${by || 'quản trị'})`]); them = { xb: 1 };
    }
    await c.query('update policy_requests set status = $2, reviewed_by = $3, reviewer_name = $4, review_note = $5, reviewed_at = now() where id = $1', [r.id, ok ? 'approved' : 'rejected', p.nvTk || null, by || 'Quản trị', ly]); return { ok: true, ...them };
  };
  return giaoDich('tai-tro', (c) => giaoDich0(c, lam));
}
/* Cùng khóa với lúc xuất bản nội dung */
const giaoDich0 = async (c: Db, f: (c: Db) => Promise<TraLoi>) => { await c.query('select pg_advisory_xact_lock(hashtextextended($1, 0))', ['itts-app|noi-dung']); return f(c); };
const nenNguon = async (): Promise<any> => { const s = (await banDangDung()).js, i = s.indexOf('window.ITTS_CONTENT = '); try { return JSON.parse(s.slice(i + 22).replace(/;\s*$/, '')); } catch { return {}; } };
