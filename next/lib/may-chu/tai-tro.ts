/* Tài trợ thành viên (docs/luong/afi.md), action mentor_afi_*: đọc, ghi PostgreSQL. Mọi luật nằm ở scripts/apps-script/afi-luat.gs, dùng chung nguyên văn với bản Google Sheet (gói ở scripts/goi-ts.mjs).
   Chưa nhập dữ liệu tài trợ (chưa có cài đặt 'nhap') thì chuyển tiếp về bản Google Sheet: lúc nào cũng chỉ một nơi giữ mã, một mã không dùng được ở hai bản. */
import { createHash, randomBytes } from 'node:crypto';
import { db, giaoDich, type Db } from '../db';
import afiLuat from '../../.goi/afi-luat.mjs';
import { laQuanTri, loi, type P, type TraLoi } from './chung';

const SHEET = process.env.SHEET_API || 'https://script.google.com/macros/s/AKfycbyb1NDmhkjAStIghZ2erJeifrQPQtnjHZua6WvPskKqfblc41vWR8cm_XHBYREFnGvUlg/exec';
const L = afiLuat({ sha: (s: string) => createHash('sha256').update(s, 'utf8').digest('hex'), rnd: () => [...randomBytes(32)] });
export const LOAI: Record<string, string> = { T: 'school', C: 'club', L: 'leader', A: 'assignment', P: 'campaign', S: 'setting' }, CHU = Object.fromEntries(Object.entries(LOAI).map(([k, v]) => [v, k]));
const J = (v: any) => JSON.stringify(v), gio = (t: any) => (Number(t) > 0 ? new Date(Number(t)) : null), cho = (n: number) => new Promise((ok) => setTimeout(ok, n));

export const giuMa = async (c: Db) => !!(await c.query("select 1 from sponsor_records where record_type = 'setting' and code = 'nhap'")).rows[0];

export async function moTaiTro(c: Db, ai: string) {
  const raw: any = { T: [], C: [], L: [], A: [], P: [], G: [], S: {} }, id = new Map<any, string>(), loai = new Map<any, string>();
  for (const r of (await c.query("select id, record_type k, code, data, sort_order n from sponsor_records union all select id, 'G', code, data, sort_order from sponsor_codes order by n")).rows) {
    const k = r.k === 'G' ? 'G' : CHU[r.k]; if (k === 'S') raw.S[r.code] = r.data; else { raw[k].push(r.data); id.set(r.data, r.id); loai.set(r.data, k); }
  }
  const D = L.moD(raw, ai); D.pg = id; D.loai = loai;
  D.backup = () => { if (!D.doi.sao) D.saoCu = ['P', 'G'].flatMap((k) => D[k].map((x: any) => [k, J(x)])); D.doi.sao = true; }; return D;
}

const HS = `insert into sponsor_records (record_type, code, name, data) values ($1,$2,$3,$4) on conflict (record_type, code) do update set name = excluded.name, data = excluded.data, updated_at = now()`;
export async function ghiTaiTro(c: Db, D: any) {
  const d = D.doi, up: [any, string][] = [...d.up], cot = (g: any) => [g.p || '', g.cl || '', g.o || g.l || '', String(g.n || ''), String(g.ph || ''), Number(g.snap?.months) || 0, gio(g.at) || new Date(), gio(g.snap?.until), gio(g.actAt), gio(g.offAt), J(g)];
  /* Mã bị xóa: dòng đã đọc có đúng loại và mã riêng đó */
  if (d.rm.length) { const bo = new Set(d.rm.map((x: any[]) => x.join('|'))), xoa: Record<string, string[]> = { G: [], h: [] }; D.pg.forEach((i: string, x: any) => { const k = D.loai.get(x); if (bo.has(k + '|' + x.id)) xoa[k === 'G' ? 'G' : 'h'].push(i); });
    await c.query('delete from sponsor_codes where id = any($1)', [xoa.G]); await c.query('delete from sponsor_records where id = any($1)', [xoa.h]); }
  for (const [x, k] of up) if (k !== 'G') await c.query(HS, [LOAI[k], x.id, String(x.name || ''), J(x)]); /* hồ sơ trước: mã trỏ tới */
  for (const k of Object.keys(d.set)) await c.query(HS, ['setting', k, '', J(d.set[k])]);
  const noi = ['campaign', 'club', 'leader'].map((t, i) => `(select id from sponsor_records where record_type = '${t}' and code = $${i + 1})`).join(', ');
  for (const [g, k] of up) if (k === 'G') { const i = D.pg.get(g);
    if (i) await c.query(`update sponsor_codes set (campaign_id, club_id, leader_id, recipient_name, recipient_phone, duration_months, created_at, expires_at, activated_at, revoked_at, data, updated_at) = row(${noi}, $4::text, $5::text, $6::int, $7::timestamptz, $8::timestamptz, $9::timestamptz, $10::timestamptz, $11::json, now()), code = $12 where id = $13`, [...cot(g), g.c, i]);
    else await c.query(`insert into sponsor_codes (campaign_id, club_id, leader_id, recipient_name, recipient_phone, duration_months, created_at, expires_at, activated_at, revoked_at, data, code) values (${noi}, $4, $5, $6, $7, $8, $9, $10, $11, $12)`, [...cot(g), g.c]); }
  const log = d.logs.slice(); if (d.sao) log.push({ luc: Date.now(), ai: D.ai || '', viec: 'sao-luu', ma: '', truoc: D.saoCu });
  for (const x of log) await ghiNhatKy(c, x);
}
export const ghiNhatKy = (c: Db, x: any) => c.query('insert into sponsor_logs (action, actor, voucher_code, data, created_at) values ($1,$2,$3,$4,$5)', [String(x.viec || ''), String(x.ai || ''), String(x.ma || ''), J(x), gio(x.luc) || new Date()]);

async function nhatKy(p: P): Promise<TraLoi> {
  const w = L.codeOf(p.code), truoc = L.int(p.truoc, 1, 1e15, 1e15);
  return { ok: true, rows: (await db.query("select sort_order::float8 id, data from sponsor_logs where sort_order < $1 and ($2 = '' or voucher_code = $2) and action <> 'sao-luu' order by sort_order desc limit 100", [truoc, w])).rows.map((r) => ({ id: r.id, ...r.data })) };
}

/* ghi = false: chưa có khóa ghi, gặp việc phải ghi thì trả null để gọi lại trong khóa */
async function chay(c: Db, act: string, p: P, ghi: boolean): Promise<TraLoi | null> {
  const qt = L.laQT(act, p), ai = qt ? 'admin' : '', now = Date.now(); if (!ghi && !L.chiXem(act, p)) return null;
  let D = await moTaiTro(c, ai); if (L.can(D.S, now)) { if (!ghi) return null; L.chuanBi(D, now); await ghiTaiTro(c, D); D = await moTaiTro(c, D.ai || ai); }
  const r = qt ? L.quanTri(act, p, D, now) : L.congKhai(act, p, D, now); if (!D.ban() || !L.lucGhi(act, r, p) || (act === 'exams' && p.dry === '1')) return r;
  if (!ghi) return null; await ghiTaiTro(c, D); return r;
}

export async function taiTro(p: P): Promise<TraLoi> {
  const act = p.action.replace(/^mentor_afi_/, ''), sai = L.soatVao(act, p); if (sai) return sai;
  if (L.laQT(act, p) && !laQuanTri(p.key)) { await cho(1200); return loi('key'); }
  if (!(await giuMa(db))) {
    if (L.laQT(act, p)) return loi('old'); if (p.qua === '1') return loi('net'); /* hai bản cùng không giữ mã: dừng, không gọi vòng */
    const { key: _k, _ip, ...q } = p;
    try { return await (await fetch(SHEET, { method: 'POST', body: new URLSearchParams({ ...q, qua: '1' }), signal: AbortSignal.timeout(20000) })).json(); } catch { return loi('net'); }
  }
  if (act === 'nhatky') return nhatKy(p);
  const r = await chay(db, act, p, false); if (r && (r.error === 'code' || r.error === 'tok')) await cho(700); /* dò mã thì chậm lại */
  return r || (await giaoDich('tai-tro', async (c) => (await chay(c, act, p, true))!));
}

/* Học viên được cấp lại mật khẩu: bỏ dấu mật khẩu cũ trên các mã của số này (tai-khoan.ts gọi) */
export async function quenTaiTro(phone: string) {
  try { if (await giuMa(db)) await giaoDich('tai-tro', async (c) => { const D = await moTaiTro(c, 'quen-mat-khau'); L.quen(D, phone); if (D.ban()) await ghiTaiTro(c, D); }); }
  catch (e: any) { console.error('Tài trợ: chưa bỏ được mật khẩu cũ', e?.code || ''); } /* vẫn cấp được mật khẩu; trung tâm mở máy ở trang Tài trợ */
}
