/* Nhập dữ liệu Google Sheet (file do scripts/xuat-sheet.gs xuất) vào PostgreSQL. Gọi qua scripts/nhap-sheet.mjs.
   Mỗi tab giữ nguyên dữ liệu gốc dạng JSON ở một cột, nên không mất số 0 đầu số điện thoại hay lệch ngày như khi xuất CSV.
   Tất cả nằm trong một giao dịch: một dòng hỏng thì báo dòng đó và không ghi gì. */
import { giaoDich, type Db } from '../db';
import { bamMatKhau, maHoa } from './chung';
import { tachHoSo } from './ho-so';
import { ghiHoSo } from './tai-khoan';

type Dong = unknown[]; export type TepXuat = { luc: number; tab: Record<string, Dong[]>; prop: Record<string, string> };
const luc = (t: unknown) => (Number(t) > 0 ? new Date(Number(t)) : null), so = (v: unknown) => Number(v) || 0;
/* Cột JSON của từng tab (đếm từ 0), khớp các dòng *_HEAD trong scripts/apps-script/*.gs */
const COT: Record<string, number> = { 'Tai khoan': 5, 'Cap cho tai khoan moi': 2, 'Don hang': 11, 'Dang ky thi': 10, 'Bai nop': 11, 'Tro ly chua biet': 7, 'Phan anh': 9, 'Mentor hang cho': 13, 'Mentor cau hoi': 11, 'Mentor cong bu': 7, 'Mentor su co': 8 };
const BANG: Record<string, string> = { 'Tai khoan': 'app_accounts', 'Don hang': 'app_orders', 'Dang ky thi': 'app_exam_regs', 'Bai nop': 'app_homework', 'Bai nop anh': 'app_homework_images', 'Tro ly chua biet': 'app_assist_misses', 'Phan anh': 'app_reports', 'Mentor hang cho': 'app_mentor_entries', 'Mentor cau hoi': 'app_mentor_asks', 'Mentor cong bu': 'app_mentor_credits', 'Mentor su co': 'app_mentor_issues' };
const khongDuCho = (e: string) => { throw new Error(e); };

export function doc(f: TepXuat, tab: string): any[] {
  return (f.tab[tab] || []).flatMap((r, i) => { const s = r[COT[tab]]; if (r.every((x) => x === '' || x == null)) return []; try { return [{ ...JSON.parse(String(s)), _r: r }]; } catch { return khongDuCho(`tab "${tab}" dòng ${i + 2}: cột dữ liệu không đọc được`); } });
}
const cap = (c: Db, tk: string | null, phone: string, g: any) => c.query('insert into app_account_grants (account_id, phone, id, exam, months, mentor_days, reason, by_name, created_at, received_at) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)', [tk, phone, g.id, g.kt || '', so(g.thang), so(g.ngay), g.ly || '', g.by || '', luc(g.at), luc(g.nhan)]);
const sach = (o: any) => { const { _r, ...x } = o; return JSON.stringify(x, (_k, v) => (typeof v === 'string' ? v.replace(/\0/g, '') : v)); };

export async function nhap(f: TepXuat): Promise<{ tab: string; sheet: number; pg: number }[]> {
  if (!f?.tab || !f.prop) khongDuCho('File không đúng dạng xuatDuLieu tạo ra');
  return giaoDich('nhap', async (c) => {
    for (const b of [...new Set(Object.values(BANG)), 'app_account_grants']) if ((await c.query(`select 1 from ${b} limit 1`)).rows[0]) khongDuCho(`Bảng ${b} đã có dữ liệu. Chỉ nhập vào database mới tạo bảng, chưa ai dùng.`);
    for (const o of doc(f, 'Tai khoan')) {
      const data = o._r.slice(6).map((x: unknown) => String(x ?? '').replace(/^~/, '')).join('') || '{}'; try { JSON.parse(data); } catch { khongDuCho(`tài khoản đuôi ${String(o.phone).slice(-3)}: dữ liệu học không đọc được`); }
      const t = await tachHoSo(data);
      const id = (await c.query('insert into app_accounts (phone, pass_hash, temp_hash, temp_at, temp_used_at, devices, owned, rev, data, created_at, updated_at) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11) returning id',
        [o.phone, await bamMatKhau(o.h), o.tmp ? await bamMatKhau(o.tmp) : '', luc(o.reset), luc(o.tam), o.devs || [], String(o._r[4] || '').replace(/^'/, ''), so(o.rev), t.data, luc(o.at), luc(o.up) || luc(o.at)])).rows[0].id;
      await ghiHoSo(c, id, o.name || '', t.hs);
      for (const g of o.cap || []) await cap(c, id, o.phone, g);
    }
    for (const r of f.tab['Cap cho tai khoan moi'] || []) { const p = String(r[0]).replace(/\D/g, ''); for (const g of JSON.parse(String(r[2] || '[]'))) await cap(c, null, p, g); }
    for (const o of doc(f, 'Don hang')) await c.query('insert into app_orders (id, token_hash, status, total, ref, name, phone, email, what, got, why, refunded, refund_by, done_by, created_at, said_at, lack_at, done_at, refund_at) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19)',
      [o.id, o.h, o.st, o.total, o.ref || '', o.name || '', o.phone, o.email || '', o.what || '', so(o.got), o.why || '', so(o.refd), o.refBy || '', o.by || '', luc(o.at), luc(o.said), luc(o.lackAt), luc(o.doneAt), luc(o.refAt)]);
    for (const { _r, owner, ...o } of doc(f, 'Dang ky thi')) await c.query('insert into app_exam_regs (id, owner, exam, status, id_no_enc, data, created_at, updated_at) values ($1,$2,$3,$4,$5,$6,$7,$8)', [o.id, owner, o.exam, o.status, maHoa(String(o.info.idNo || ''), 'thi:' + o.id), sach({ ...o, info: { ...o.info, idNo: '' } }), luc(o.at), luc(o.upd) || luc(o.at)]);
    const bai = new Set<string>();
    for (const o of doc(f, 'Bai nop')) { bai.add(o.id); await c.query('insert into app_homework (id, kind, owner, graded_at, data, created_at) values ($1,$2,$3,$4,$5,$6)', [o.id, o.k, o.owner, luc(o.gat), sach(o), luc(o.at)]); }
    let moCoi = 0; for (const r of f.tab['Bai nop anh'] || []) { const m = /^(.+)-(\d)$/.exec(String(r[0])); if (!m || !bai.has(m[1])) { moCoi++; continue; } await c.query('insert into app_homework_images (homework_id, n, img) values ($1,$2,$3)', [m[1], +m[2], Buffer.from(r.slice(1).map((x) => String(x ?? '').slice(1)).join(''), 'base64')]); }
    for (const o of doc(f, 'Tro ly chua biet')) await c.query('insert into app_assist_misses (id, q, why, answer, who, page, n, at) values ($1,$2,$3,$4,$5,$6,$7,$8)', [o.id, o.q, o.why, o.a || '', o.who || '', o.page || '', so(o.n) || 1, luc(o.at)]);
    for (const o of doc(f, 'Phan anh')) await c.query('insert into app_reports (id, status, data, at) values ($1,$2,$3,$4)', [o.id, o.status, sach(o), luc(o.at)]);
    for (const o of doc(f, 'Mentor hang cho')) await c.query('insert into app_mentor_entries (id, day, owner, status, room, data, at) values ($1,$2,$3,$4,$5,$6,$7)', [o.id, o.day, o.owner, o.status, o.room || '', sach(o), luc(o.at)]);
    for (const o of doc(f, 'Mentor cau hoi')) await c.query('insert into app_mentor_asks (id, owner, status, data, at) values ($1,$2,$3,$4,$5)', [o.id, o.owner, o.status, sach(o), luc(o.at)]);
    for (const o of doc(f, 'Mentor cong bu')) await c.query('insert into app_mentor_credits (id, owner, entry, data, at) values ($1,$2,$3,$4,$5)', [o.id, o.owner, o.entry || '', sach(o), luc(o.at)]);
    for (const o of doc(f, 'Mentor su co')) await c.query('insert into app_mentor_issues (id, status, data, at) values ($1,$2,$3,$4)', [o.id, o.st, sach(o), luc(o.at)]);
    for (const [k, v] of Object.entries(f.prop)) if (v) await c.query('insert into app_settings (key, value) values ($1, $2) on conflict (key) do update set value = excluded.value, updated_at = now()', [k, v]);
    const ra = []; for (const [tab, b] of Object.entries(BANG)) { const n = tab === 'Bai nop anh' ? (f.tab[tab] || []).length - moCoi : doc2(f, tab); ra.push({ tab, sheet: n, pg: (await c.query(`select count(*)::int n from ${b}`)).rows[0].n }); }
    const lech = ra.filter((x) => x.sheet !== x.pg); if (lech.length) khongDuCho('Số dòng không khớp: ' + lech.map((x) => `${x.tab} ${x.sheet} ≠ ${x.pg}`).join(', '));
    return ra;
  });
}
const doc2 = (f: TepXuat, tab: string) => doc(f, tab).length;

/* So file xuất lần hai với database: dòng nào Sheet có mà database chưa có, hoặc Sheet sửa sau lần chuyển. Chỉ in mã, không in thông tin học viên */
const SUA: Record<string, [string, (o: any) => number]> = { /* cột giờ trong database, giờ tương ứng trong Sheet */
  'Tai khoan': ['updated_at', (o) => so(o.up) || so(o.at)], 'Dang ky thi': ['updated_at', (o) => so(o.upd) || so(o.at)], 'Bai nop': ['graded_at', (o) => so(o.gat)],
  'Don hang': ['greatest(said_at, lack_at, done_at, refund_at)', (o) => Math.max(so(o.said), so(o.lackAt), so(o.doneAt), so(o.refAt))]
};
export async function soSanh(c: Db, f: TepXuat) {
  const ra: Record<string, string[]> = {};
  for (const [tab, b] of Object.entries(BANG)) {
    if (tab === 'Bai nop anh') continue; const k = b === 'app_accounts' ? 'phone' : 'id', S = SUA[tab], ten = (o: any) => (k === 'phone' ? 'số đuôi ' + String(o.phone).slice(-3) : o.id);
    const co = new Map((await c.query(`select ${k} k, ${S ? S[0] : 'null::timestamptz'} t from ${b}`)).rows.map((x) => [x.k, x.t ? new Date(x.t).getTime() : 0]));
    const t = doc(f, tab).flatMap((o) => (!co.has(o[k]) ? [ten(o)] : S && S[1](o) > co.get(o[k])! ? [ten(o) + ' (Sheet mới hơn)'] : [])); if (t.length) ra[tab] = t;
  }
  return ra;
}
