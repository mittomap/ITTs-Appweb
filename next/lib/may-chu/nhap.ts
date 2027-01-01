/* Nhập dữ liệu Google Sheet (file do scripts/xuat-sheet.gs xuất) vào PostgreSQL. Gọi qua scripts/nhap-sheet.mjs.
   Mỗi tab giữ nguyên dữ liệu gốc dạng JSON ở một cột, nên không mất số 0 đầu số điện thoại hay lệch ngày như khi xuất CSV.
   Tất cả nằm trong một giao dịch: một dòng hỏng thì báo dòng đó và không ghi gì. */
import { cacMon, ghiMon, ghiTien, so as soDon } from './don';
import { giaoDich, type Db } from '../db';
import { bam, bamMatKhau, maHoa } from './chung';
import { CONG_BU, ghiKho } from './kho-mentor';
import { bung, ghiHoc } from './hoc';
import { tachHoSo } from './ho-so';
import { ghiCap, ghiHoSo } from './tai-khoan';
import { ghiNhatKy, ghiTaiTro, moTaiTro } from './tai-tro';

type Dong = unknown[]; export type TepXuat = { luc: number; tab: Record<string, Dong[]>; prop: Record<string, string> };
const luc = (t: unknown) => (Number(t) > 0 ? new Date(Number(t)) : null), so = (v: unknown) => Number(v) || 0;
/* Cột JSON của từng tab (đếm từ 0), khớp các dòng *_HEAD trong scripts/apps-script/*.gs */
const COT: Record<string, number> = { 'Tai khoan': 5, 'Cap cho tai khoan moi': 2, 'Don hang': 11, 'Dang ky thi': 10, 'Bai nop': 11, 'Tro ly chua biet': 7, 'Phan anh': 9, 'Mentor hang cho': 13, 'Mentor cau hoi': 11, 'Mentor cong bu': 7, 'Mentor su co': 8, 'Ma gioi thieu': 4, 'Tai tro ho so': 3, 'Tai tro ma': 11, 'Tai tro nhat ky': 4, 'Nhan vien': 6, 'Cho duyet': 6 };
const BANG: Record<string, string> = { 'Tai khoan': 'accounts', 'Don hang': 'orders', 'Dang ky thi': 'exam_registrations', 'Bai nop': 'homework', 'Tro ly chua biet': 'assistant_misses', 'Phan anh': 'content_reports', 'Mentor hang cho': 'mentor_sessions', 'Mentor cau hoi': 'mentor_questions', 'Mentor cong bu': 'mentor_sessions', 'Mentor su co': 'mentor_issues', 'Tai tro ho so': 'sponsor_records', 'Tai tro ma': 'sponsor_codes', 'Tai tro nhat ky': 'sponsor_logs', 'Nhan vien': "(select id from employees union all select id from sponsor_members where role = 'leader') nv", 'Cho duyet': 'policy_requests' };
/* Bảng chứa hai loại dòng: tab nào đếm loại nấy */
const LOC: Record<string, string> = { 'Don hang': " where status not in ('granted', 'revoked')", 'Mentor hang cho': " where status <> 'credit'", 'Mentor cong bu': " where status = 'credit'" };
const khongDuCho = (e: string) => { throw new Error(e); };

export function doc(f: TepXuat, tab: string): any[] {
  return (f.tab[tab] || []).flatMap((r, i) => { const s = r[COT[tab]]; if (r.every((x) => x === '' || x == null)) return []; try { return [{ ...JSON.parse(String(s)), _r: r }]; } catch { return khongDuCho(`tab "${tab}" dòng ${i + 2}: cột dữ liệu không đọc được`); } });
}
const cap = async (c: Db, tk: string | null, phone: string, g: any) => { if (!tk && g.nhan) khongDuCho(`Lượt cấp ${g.id} ghi đã nhận mà số đó chưa có tài khoản`); if (!(await ghiCap(c, tk, phone, { id: g.id, kt: g.kt || '', thang: so(g.thang), mm: so(g.mm), ngay: so(g.ngay), ly: g.ly || '', by: g.by || '', at: luc(g.at), nhan: luc(g.nhan), ...(g.thu ? { thu: g.thu } : {}) }))) khongDuCho(`Mã lượt cấp ${g.id} bị trùng`); };
const sach = (o: any) => { const { _r, ...x } = o; return JSON.stringify(x, (_k, v) => (typeof v === 'string' ? v.replace(/\0/g, '') : v)); };

/* lai: máy chủ thử nhập lại từ đầu (app/api/nhap-sheet). Cùng giao dịch: nhập hỏng thì dữ liệu cũ còn nguyên */
const XOA = 'truncate accounts, learning_records, profiles, orders, order_items, payments, payment_events, exam_registrations, homework, assistant_misses, content_reports, mentor_sessions, mentor_questions, mentor_issues, sponsor_records, sponsor_codes, sponsor_logs, mentors, mentor_rooms, referral_codes, referral_code_uses, employees, students, sponsor_members, sponsor_groups, policy_requests';
export async function nhap(f: TepXuat, lai = false): Promise<{ tab: string; sheet: number; pg: number }[]> {
  if (!f?.tab || !f.prop) khongDuCho('File không đúng dạng xuatDuLieu tạo ra');
  /* Một mã chỉ ở một nơi: Sheet phải thôi giữ mã (thuộc tính AFI_DICH) rồi mới xuất, kẻo hai bản cùng cho kích hoạt */
  const giuTaiTro = f.prop.AFI_GIU === 'dich'; if (!giuTaiTro && f.tab['Tai tro ma']?.length) khongDuCho(f.prop.AFI_GIU === 'day' ? 'Sheet vẫn đang giữ mã tài trợ: đặt thuộc tính AFI_DICH, đợi 1 phút rồi xuất lại (docs/luong/afi.md)' : 'Tab tài trợ có dữ liệu mà Sheet không giữ mã: xem docs/luong/afi.md, mục chuyển hẳn');
  return giaoDich('nhap', async (c) => {
    if (lai) await c.query(XOA);
    for (const b of new Set(Object.values(BANG))) if ((await c.query(`select 1 from ${b} limit 1`)).rows[0]) khongDuCho(`Bảng ${b} đã có dữ liệu. Chỉ nhập vào database mới tạo bảng, chưa ai dùng.`);
    const tk = new Map<string, string>(); /* số đăng nhập → id: Sheet ghi số ở trường acc, database nối bằng id */
    const noi = (o: any) => { const { acc, ...x } = o, id = tk.get(acc); return id ? { ...x, acc: id } : x; };
    for (const o of doc(f, 'Tai khoan')) {
      const data = o._r.slice(6).map((x: unknown) => String(x ?? '').replace(/^~/, '')).join('') || '{}'; try { JSON.parse(data); } catch { khongDuCho(`tài khoản đuôi ${String(o.phone).slice(-3)}: dữ liệu học không đọc được`); }
      const t = await tachHoSo(await bung(data));
      const id = (await c.query('insert into accounts (login_phone, password_hash, temp_password_hash, device_codes, owned_courses_text, revision, created_at, updated_at, locked_at, lock_reason, locked_by) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11) returning id',
        [o.phone, await bamMatKhau(o.h), o.tmp && so(o.reset) > Date.now() - 864e5 ? await bamMatKhau(o.tmp) : '', o.devs || [], String(o._r[4] || '').replace(/^'/, ''), so(o.rev), luc(o.at), luc(o.up) || luc(o.at), o.khoa ? luc(o.khoa.at) : null, o.khoa ? o.khoa.ly || '' : '', o.khoa ? o.khoa.by || '' : ''])).rows[0].id;
      tk.set(o.phone, id); await ghiHoc(c, id, t.data); await ghiHoSo(c, id, o.name || '', t.hs);
      for (const g of o.cap || []) await cap(c, id, o.phone, g);
      if (!o.nv) await c.query('insert into students (account_id, created_at) values ($1, $2)', [id, luc(o.at) || new Date()]); /* nv: tài khoản do trang Nhân viên tạo, chưa học */
    }
    for (const r of f.tab['Cap cho tai khoan moi'] || []) { const p = String(r[0]).replace(/\D/g, ''); for (const g of JSON.parse(String(r[2] || '[]'))) await cap(c, null, p, g); }
    /* Mã giới thiệu: mã nào đã có thì ghi đè theo Sheet. Người đã dùng nối theo tài khoản của số đó */
    for (const o of doc(f, 'Ma gioi thieu')) {
      const m = (await c.query(`insert into referral_codes (code, display_code, audience, is_active, max_uses, last_day, exam, app_months, mentor_months, mentor_days, updated_by, updated_at) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
        on conflict (code) do update set display_code = excluded.display_code, audience = excluded.audience, is_active = excluded.is_active, max_uses = excluded.max_uses, last_day = excluded.last_day, exam = excluded.exam, app_months = excluded.app_months, mentor_months = excluded.mentor_months, mentor_days = excluded.mentor_days, updated_by = excluded.updated_by, updated_at = excluded.updated_at returning id`,
        [o.ma, o.hien, o.ten, !!o.on, so(o.max), o.het || null, o.kt || '', so(o.thang), so(o.mm), so(o.ngay), o.by || '', luc(o.at) || new Date()])).rows[0].id;
      for (const [sdt, at] of o.dung || []) if (tk.has(sdt)) await c.query('insert into referral_code_uses (referral_code_id, account_id, created_at) values ($1, $2, $3) on conflict (referral_code_id, account_id) do nothing', [m, tk.get(sdt), luc(at) || new Date()]);
    }
    for (const o of doc(f, 'Don hang')) {
      const d = soDon((await c.query('insert into orders (code, token_hash, status, total_amount, transfer_note, buyer_name, buyer_phone, buyer_email, received_amount, cancel_reason, refunded_amount, refunded_by, processed_by, created_at, payment_reported_at, underpaid_at, processed_at, refunded_at, terms_agreed_at, opened_at, account_id) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21) returning *',
      [o.id, o.h, o.st, o.total, o.ref || '', o.name || '', o.phone, o.email || '', so(o.got), o.why || '', so(o.refd), o.refBy || '', o.by || '', luc(o.at), luc(o.said), luc(o.lackAt), luc(o.doneAt), luc(o.refAt), luc(o.dongY), luc(o.openAt), tk.get(o.acc) || null])).rows[0]);
      await ghiMon(c, d.id, cacMon({ what: o.what || '', items: o.items ? JSON.stringify(o.items) : '' }, d.total_amount)); if (d.refunded_amount) await ghiTien(c, d, d.refunded_amount); await ghiTien(c, d);
    }
    for (const { _r, owner, ...o } of doc(f, 'Dang ky thi')) await c.query('insert into exam_registrations (code, learner_key, exam, status, id_number_encrypted, data, created_at, updated_at) values ($1,$2,$3,$4,$5,$6,$7,$8)', [o.id, owner, o.exam, o.status, maHoa(String(o.info.idNo || ''), 'thi:' + o.id), sach({ ...o, info: { ...o.info, idNo: '' } }), luc(o.at), luc(o.upd) || luc(o.at)]);
    const bai = new Set<string>();
    for (const o of doc(f, 'Bai nop')) { bai.add(o.id); await c.query('insert into homework (code, entry_type, learner_key, graded_at, data, last_submitted_at) values ($1,$2,$3,$4,$5,$6)', [o.id, o.k, o.owner, luc(o.gat), sach(o), luc(o.at)]); }
    let moCoi = 0; for (const r of f.tab['Bai nop anh'] || []) { const m = /^(.+)-(\d)$/.exec(String(r[0])); if (!m || !bai.has(m[1])) { moCoi++; continue; } await c.query('update homework set images[$2::int + 1] = $3::bytea where code = $1', [m[1], +m[2], Buffer.from(r.slice(1).map((x) => String(x ?? '').slice(1)).join(''), 'base64')]); }
    for (const o of doc(f, 'Tro ly chua biet')) await c.query('insert into assistant_misses (code, question, miss_type, answer, learner_type, page, ask_count, last_asked_at) values ($1,$2,$3,$4,$5,$6,$7,$8)', [o.id, o.q, o.why, o.a || '', o.who || '', o.page || '', so(o.n) || 1, luc(o.at)]);
    for (const o of doc(f, 'Phan anh')) await c.query('insert into content_reports (code, status, data, created_at) values ($1,$2,$3,$4)', [o.id, o.status, sach(o), luc(o.at)]);
    for (const o of doc(f, 'Mentor hang cho')) await c.query('insert into mentor_sessions (code, session_date, learner_key, status, room_code, data, created_at, account_id) values ($1,$2,$3,$4,$5,$6,$7,$8)', [o.id, o.day, o.owner, o.status, o.room || '', sach(noi(o)), luc(o.at), tk.get(o.acc) || null]);
    for (const o of doc(f, 'Mentor cau hoi')) await c.query('insert into mentor_questions (code, learner_key, status, data, created_at, account_id) values ($1,$2,$3,$4,$5,$6)', [o.id, o.owner, o.status, sach(noi(o)), luc(o.at), tk.get(o.acc) || null]);
    for (const o of doc(f, 'Mentor cong bu')) await c.query(CONG_BU, [o.id, o.owner, o.entry || '', sach(noi(o)), luc(o.at) && so(o.at), tk.get(o.acc) || null]);
    for (const o of doc(f, 'Mentor su co')) await c.query('insert into mentor_issues (code, status, data, created_at) values ($1,$2,$3,$4)', [o.id, o.st, sach(o), luc(o.at)]);
    const cai = new Map(Object.entries(f.prop).filter(([k, v]) => v && k !== 'AFI_GIU')); await ghiKho(c, cai.keys(), cai);
    /* Nhân viên giữ nguyên mã, số thứ tự; người quản lý nối sau khi đủ dòng */
    const NV = doc(f, 'Nhan vien'), ma = new Set(NV.filter((o) => o.vt !== 'sponsorship').map((o) => o.id));
    for (const o of NV) {
      const a = tk.get(o.phone); if (!a) khongDuCho(`Nhân viên ${o.id} không có tài khoản`); const tt = o.vt === 'sponsorship', chung = [o.id, a, so(o.so), !!o.on, o.ngay || null, o.note || '', o.inv ? await bamMatKhau(o.inv) : '', luc(o.act), luc(o.last), o.by || '', luc(o.at), o.upBy || '', luc(o.up) || luc(o.at)];
      const cot = 'is_active, started_on, note, invite_password_hash, activated_at, last_login_at, created_by, created_at, updated_by, updated_at';
      if (tt) await c.query(`insert into sponsor_members (id, account_id, member_number, ${cot}, role) overriding system value values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,'leader')`, chung);
      else await c.query(`insert into employees (id, account_id, employee_number, ${cot}, role, is_leader, mentor_id) overriding system value values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,(select id from mentors where code = $16))`, [...chung, o.vt, !!o.ld, o.mt || '']);
    }
    for (const o of NV) if (ma.has(o.ql) && ma.has(o.id)) await c.query('update employees set manager_id = $2 where id = $1', [o.id, o.ql]);
    for (const [t, n] of [['employees', 'employee_number'], ['sponsor_members', 'member_number']]) await c.query(`select setval(pg_get_serial_sequence('${t}', '${n}'), (select coalesce(max(${n}), 0) + 1 from ${t}), false)`);
    for (const o of doc(f, 'Tai khoan')) if (ma.has(o.tv)) await c.query('update students set advisor_id = $2 where account_id = $1', [tk.get(o.phone), o.tv]);
    for (const o of doc(f, 'Cho duyet')) await c.query('insert into policy_requests (id, kind, title, data, status, requested_by, reviewer_name, review_note, reviewed_at, created_at) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)', [o.id, o.loai, o.t, JSON.stringify(o.d), o.st, tk.get(o.ai), o.duyet || '', o.ly || '', luc(o.luc), luc(o.at)]);
    if (giuTaiTro) { /* Sheet không giữ mã thì máy chủ này vẫn chuyển tiếp về Sheet (tai-tro.ts) */
      const D = await moTaiTro(c, ''); for (const { _r, k, x, id } of doc(f, 'Tai tro ho so')) { if (k === 'S') D.set(id, x); else D.add(k, x); }
      for (const { _r, ...x } of doc(f, 'Tai tro ma')) D.add('G', x); await ghiTaiTro(c, D);
      for (const { _r, ...x } of doc(f, 'Tai tro nhat ky')) await ghiNhatKy(c, x);
    }
    const ra = []; for (const [tab, b] of Object.entries(BANG)) ra.push({ tab, sheet: doc2(f, tab), pg: (await c.query(`select count(*)::int n from ${b}${LOC[tab] || ''}`)).rows[0].n });
    ra.push({ tab: 'Bai nop anh', sheet: (f.tab['Bai nop anh'] || []).length - moCoi, pg: (await c.query('select coalesce(sum((select count(x) from unnest(images) x)), 0)::int n from homework')).rows[0].n });
    const lech = ra.filter((x) => x.sheet !== x.pg); if (lech.length) khongDuCho('Số dòng không khớp: ' + lech.map((x) => `${x.tab} ${x.sheet} ≠ ${x.pg}`).join(', '));
    if (giuTaiTro) await c.query("insert into sponsor_records (record_type, code, data) values ('setting', 'nhap', $1) on conflict do nothing", [JSON.stringify({ luc: f.luc, tu: 'sheet' })]); /* từ đây máy chủ này giữ mã tài trợ */
    return ra;
  });
}
const doc2 = (f: TepXuat, tab: string) => doc(f, tab).length;

/* So file xuất lần hai với database: dòng nào Sheet có mà database chưa có, hoặc Sheet sửa sau lần chuyển. Chỉ in mã, không in thông tin học viên */
const SUA: Record<string, [string, (o: any) => number]> = { /* cột giờ trong database, giờ tương ứng trong Sheet */
  'Tai khoan': ['updated_at', (o) => so(o.up) || so(o.at)], 'Dang ky thi': ['updated_at', (o) => so(o.upd) || so(o.at)], 'Bai nop': ['graded_at', (o) => so(o.gat)],
  'Don hang': ['greatest(payment_reported_at, underpaid_at, processed_at, refunded_at)', (o) => Math.max(so(o.said), so(o.lackAt), so(o.doneAt), so(o.refAt))]
};
export async function soSanh(c: Db, f: TepXuat) {
  const ra: Record<string, string[]> = {};
  for (const [tab, b] of Object.entries(BANG)) {
    const k = b === 'accounts' ? 'phone' : 'id', cot = /^(Nhan vien|Cho duyet)$/.test(tab) ? 'id::text' : k === 'id' ? 'code' : 'login_phone', S = SUA[tab], ten = (o: any) => (k === 'phone' ? 'số đuôi ' + String(o.phone).slice(-3) : o.id);
    const TT = tab.startsWith('Tai tro '); if (TT && tab !== 'Tai tro ma') continue; /* hồ sơ, nhật ký: từ lúc đặt AFI_DICH Sheet không ghi nữa */
    const co = new Map((await c.query(`select ${cot} k, ${S ? S[0] : 'null::timestamptz'} t from ${b}${LOC[tab] || ''}`)).rows.map((x) => [x.k, x.t ? new Date(x.t).getTime() : 0]));
    if (TT) { /* mã Sheet còn ghi sau lần chuyển: kích hoạt, thu hồi, đổi số mà bên này chưa có */
      const cu = new Map((await c.query('select code, data from sponsor_codes')).rows.map((x) => [x.code, x.data])), t = doc(f, tab).flatMap((o) => { const x = cu.get(o.c); return !x ? [o.c] : (['actAt', 'offAt'] as const).some((k) => so(o[k]) > so(x[k])) || (o.ph && !x.ph) ? [o.c + ' (Sheet mới hơn)'] : []; }); if (t.length) ra[tab] = t; continue;
    }
    const t = doc(f, tab).flatMap((o) => (!co.has(o[k]) ? [ten(o)] : S && S[1](o) > co.get(o[k])! ? [ten(o) + ' (Sheet mới hơn)'] : [])); if (t.length) ra[tab] = t;
  }
  return ra;
}
