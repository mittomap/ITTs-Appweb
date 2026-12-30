/* Kho bài học, đề trong PostgreSQL (bang/002_bai_tap.sql, tên bảng, tên cột: 009_dat_ten.sql): đọc, ghi từng mục, nháp chung của đội soạn bài, xuất bản, nhập từ file.
   Học viên không đọc các bảng này: mỗi lần xuất bản dựng sẵn gói (content_packs), gói đã dựng không đổi nữa nên bộ đệm giữ được lâu và luôn khớp với khung bài.
   Trong bảng, khóa chính và khóa ngoại là uuid. Ngoài bảng (app, admin, file bài) vẫn gọi khóa, bài, đề bằng mã chữ (cột code), bản xuất bản bằng số (cột version_number). */
import { randomUUID } from 'node:crypto';
import { db, giaoDich, type Db } from '../db';
import { doi, khung, MO, the } from '../../.goi/khung-bai.mjs';
import { chu, loi, ngayGio, type P, type TraLoi } from './chung';
import { bam, bamChu, CHINH, chuTrong, ghepBai, hinhDung, KHOA_KHO, kyThiCua, tachBai, xep, type Muc } from './don-vi';
import { bangCau, bangDe, choCau, docDeSql as docDe, ghiDeSql, MOI_DE, noiKhoa, tachCot, TEN_KY, truocXoaKhoa, xoaDeSql, type DeGhi } from './de-thi';

const J = (v: any) => JSON.stringify(v), TO_DA = 4_000_000, TO_TRA = 3_000_000;
/* updated_by của mục nhập từ file; published_by của lượt nhập */
const NGUON = 'nguon', TU_DONG = 'Tự động';
type Doi = { u: string; data: any }; /* data null = xóa */
/* json trong chữ JSON: database giữ nguyên từng ký tự */
const dong = (R: any[]) => J(R).replace(/\\u0000/g, '');

/* Tên người gõ trùng tên dành cho máy thì đổi, kẻo bài họ sửa bị tính là bản nhập từ file */
export const tenNguoi = (v: any) => { const s = chu(v, 60).trim(); return s === NGUON || s === TU_DONG ? s + ' (admin)' : s; };

/* Danh sách thứ tự chứa mục này */
const nhomCua = (u: string) => { const [l, a] = u.split(':'); return l === 'tt' ? u : l === 'bai' ? 'tt:bai:' + a : 'tt:' + l; };

/* ---------- Đọc ---------- */
async function docBai(c: Db, cid: string, ids?: string[]): Promise<Record<string, any>> {
  const w = 'lessons l join courses k on k.id = l.course_id and k.code = $1' + (ids ? ' and l.code = any($2)' : ''), v = ids ? [cid, ids] : [cid], q = async (s: string) => (await c.query(s.replace('%w', w), v)).rows;
  const B = await q('select l.code id, l.data from %w order by l.sort_order, l.code'), H = await q('select l.code l, h.data from %w join lesson_parts h on h.lesson_id = l.id order by l.code, h.part_index'), T = await q('select l.code l, q.part_index part, q.data from %w join questions q on q.lesson_id = l.id order by l.code, q.part_index, q.sort_order');
  const phan: Record<string, { data: any; trang: any[] }[]> = {}; H.forEach((h) => (phan[h.l] = phan[h.l] || []).push({ data: h.data, trang: [] })); T.forEach((t) => phan[t.l][t.part].trang.push(t.data));
  return Object.fromEntries(B.map((b) => [b.id, ghepBai(b.data, phan[b.id] || [])]));
}
async function docTT(c: Db, u: string): Promise<string[]> {
  const [, a, cid] = u.split(':');
  const r = a === 'khoa' ? await c.query("select code id from courses where data::jsonb ? 'c' order by sort_order, code") : a === 'bai' ? await c.query('select l.code id from lessons l join courses k on k.id = l.course_id where k.code = $1 order by l.sort_order, l.code', [cid]) : await c.query(`select code id from ${MOI_DE} t where test_type = $1 order by sort_order, code`, [a]);
  return r.rows.map((x) => x.id);
}
export async function docKhoa(c: Db): Promise<{ id: string; data: any }[]> { return (await c.query('select code id, data from courses order by sort_order, code')).rows; }
/* Đang có trong kho: các mục us, hoặc tất cả. Mục không có thì không nằm trong kết quả */
export async function docMuc(c: Db, us?: string[]): Promise<Muc> {
  const M: Muc = {}, nhom: Record<string, string[]> = {};
  if (!us) {
    (await docKhoa(c)).forEach((x) => { M['khoa:' + x.id] = x.data; }); M['tt:khoa'] = await docTT(c, 'tt:khoa');
    for (const { course_id: cid } of (await c.query('select k.code course_id from courses k where exists (select 1 from lessons l where l.course_id = k.id) order by 1')).rows) { const B = await docBai(c, cid); Object.keys(B).forEach((id) => { M[`bai:${cid}:${id}`] = B[id]; }); M['tt:bai:' + cid] = Object.keys(B); }
    for (const l of ['de', 'thi']) { const D = await docDe(c, l); Object.keys(D).forEach((id) => { M[`${l}:${id}`] = D[id]; }); M['tt:' + l] = await docTT(c, 'tt:' + l); }
    return M;
  }
  for (const u of us) { const [l, a, b] = u.split(':'); if (l === 'tt') M[u] = await docTT(c, u); else { const k = l === 'bai' ? 'bai:' + a : l; (nhom[k] = nhom[k] || []).push(l === 'bai' ? b : a); } }
  for (const k of Object.keys(nhom)) {
    const [l, cid] = k.split(':');
    if (l === 'khoa') (await c.query('select code id, data from courses where code = any($1)', [nhom[k]])).rows.forEach((x) => { M['khoa:' + x.id] = x.data; });
    else { const D = l === 'bai' ? await docBai(c, cid, nhom[k]) : await docDe(c, l, nhom[k]); Object.keys(D).forEach((id) => { M[`${k}:${id}`] = D[id]; }); }
  }
  return M;
}
/* Bản xuất bản gần nhất đã đổi từng mục */
async function docRev(c: Db, us: string[]): Promise<Record<string, number>> {
  const r = await c.query(`select u, rev from (select 'khoa:' || code u, last_changed_version rev from courses union all select 'bai:' || k.code || ':' || l.code, l.last_changed_version from lessons l join courses k on k.id = l.course_id union all select test_type || ':' || code, last_changed_version from ${MOI_DE} t) x where u = any($1)`, [us]);
  return Object.fromEntries(r.rows.map((x) => [x.u, Number(x.rev)]));
}

/* ---------- Ghi ---------- */
const COT_CAU = 'lesson_id uuid, part int, pos int, kind text, chu text, data json';
async function ghiMuc(c: Db, doi_: Doi[], rev: number, by: string) {
  const L = { khoa: [] as any[], bai: [] as any[], phan: [] as any[], de: [] as DeGhi[], cau: [] as any[] }, xoa = { khoa: [] as string[], bai: [] as string[], de: [] as string[] }, tt: Doi[] = [];
  /* cha: bài chứa câu; id của cha điền sau khi biết mục cũ đang mang id nào */
  const cau = (o: any) => { L.cau.push({ ...o, kind: chu(o.data && o.data.kind, 40), chu: chuTrong(o.data) }); };
  for (const { u, data } of doi_) {
    const [l, a, b] = u.split(':');
    if (l === 'tt') { tt.push({ u, data }); continue; }
    if (data === null) { xoa[l === 'khoa' ? 'khoa' : l === 'bai' ? 'bai' : 'de'].push(u); continue; }
    if (l === 'khoa') { L.khoa.push({ code: a, exam: chu(data.c?.exam, 40), title: chu(data.c?.title || [data.c?.exam, data.c?.target, data.c?.targetName].filter(Boolean).join(' '), 200), data }); continue; }
    if (l === 'bai') {
      const t = tachBai(data); if (J(ghepBai(t.data, t.phan)) !== J(data)) throw new Error('Tách bài học không ghép lại được: ' + u);
      const cha: any = { khoa: a, code: b, no: String(data.no ?? ''), title: chu(data.title, 300), data: t.data }; xoa.bai.push(u); L.bai.push(cha);
      t.phan.forEach((p, i) => { L.phan.push({ cha, pos: i, name: chu(p.data.name, 100), title: chu(p.data.title, 300), data: p.data }); p.trang.forEach((g, k) => cau({ cha, part: i, pos: k, data: g })); });
      continue;
    }
    xoa.de.push(u); L.de.push({ id: '', loai: l, code: a, pos: 0, khoa: chu(data.course, 80), rev, by, ...tachCot(l, data) }); /* cột từng kỳ thi: de-thi.ts */
  }
  /* Giữ id và chỗ đứng cũ: đọc trước khi thay; mục mới nằm cuối */
  const cu = new Map<string, { id: string; pos: number }>();
  if (xoa.bai.length) (await c.query("delete from lessons l using courses k where k.id = l.course_id and 'bai:' || k.code || ':' || l.code = any($1) returning 'bai:' || k.code || ':' || l.code u, l.id, l.sort_order pos", [xoa.bai])).rows.forEach((x) => cu.set(x.u, x));
  if (xoa.de.length) (await xoaDeSql(c, xoa.de)).forEach((x) => cu.set(x.u, x));
  if (xoa.khoa.length) await truocXoaKhoa(c, xoa.khoa.map((u) => u.slice(5)));
  if (xoa.khoa.length) await c.query("delete from courses where 'khoa:' || code = any($1)", [xoa.khoa]);
  const nhan = (x: any, u: string, i: number) => { const o = cu.get(u); x.id = o?.id || randomUUID(); x.pos = o?.pos ?? 100000 + i; };
  L.bai.forEach((x, i) => nhan(x, `bai:${x.khoa}:${x.code}`, i)); L.de.forEach((x, i) => nhan(x, x.loai + ':' + x.code, i));
  if (L.khoa.length) await c.query('insert into courses (code, sort_order, exam, title, data, last_changed_version, updated_by) select code, 100000 + ord, exam, title, data, $2, $3 from json_to_recordset($1) as x(code text, ord int, exam text, title text, data json) on conflict (code) do update set exam = excluded.exam, title = excluded.title, data = excluded.data, last_changed_version = excluded.last_changed_version, updated_by = excluded.updated_by, updated_at = now()', [dong(L.khoa.map((x, i) => ({ ...x, ord: i }))), rev, by]);
  if (L.bai.length) await c.query('insert into lessons (id, course_id, code, sort_order, lesson_number, title, data, last_changed_version, updated_by) select x.id, k.id, x.code, x.pos, x.no, x.title, x.data, $2, $3 from json_to_recordset($1) as x(id uuid, khoa text, code text, pos int, no text, title text, data json) left join courses k on k.code = x.khoa', [dong(L.bai), rev, by]);
  if (L.phan.length) await c.query('insert into lesson_parts (lesson_id, part_index, name, title, data) select * from json_to_recordset($1) as x(lesson_id uuid, pos int, name text, title text, data json)', [dong(L.phan.map(({ cha, ...x }) => ({ lesson_id: cha.id, ...x })))]);
  await ghiDeSql(c, L.de);
  for (let i = 0; i < L.cau.length; i += 1500) await c.query(`insert into questions (lesson_id, part_index, sort_order, question_type, search_text, data) select * from json_to_recordset($1) as x(${COT_CAU})`, [dong(L.cau.slice(i, i + 1500).map(({ cha, ...x }) => ({ lesson_id: cha.id, ...x })))]);
  /* Đề có trước khóa của nó (hoặc khóa bị xóa rồi thêm lại): nối lại */
  if (L.khoa.length) await noiKhoa(c, L.khoa.map((x) => x.code));
  /* Thứ tự: đánh số lại cả nhóm vừa đổi */
  const nhom = new Set(tt.map((x) => x.u)); doi_.forEach((x) => nhom.add(nhomCua(x.u)));
  for (const u of nhom) {
    const [, a, cid] = u.split(':'), co = a === 'khoa' ? (await docKhoa(c)).map((x) => x.id) : await docTT(c, u), L2 = xep(tt.find((x) => x.u === u)?.data || co, co);
    const w = 'from unnest($1::text[]) with ordinality x(i, o) where t.code = x.i';
    if (a === 'khoa') await c.query('update courses t set sort_order = x.o ' + w, [L2]); else if (a === 'bai') await c.query('update lessons t set sort_order = x.o ' + w + ' and t.course_id = (select id from courses where code = $2)', [L2, cid]); else for (const e of TEN_KY) await c.query(`update ${bangDe(e)} t set sort_order = x.o ${w} and t.test_type = $2`, [L2, a]);
  }
}

/* ---------- Gói học viên tải ---------- */
/* "Buổi 5" của OLMS hiện là "Bài học 5" (scripts/chu-bai.js): đổi lúc dựng gói, trong bảng giữ đúng chữ gốc */
const nguyen = (s: string) => s.replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029'), chuBai = (v: any) => nguyen(doi(J(v))), chuDe = (v: any) => nguyen(J(v)); /* đề luyện, đề thi không nhắc tới buổi học nào, "cuối buổi" trong lời giải là nghĩa thường: giữ nguyên chữ */
async function dungGoi(c: Db, rev: number, us: string[]) {
  const khoa = new Set<string>(); let de = false; us.forEach((u) => { const [l, a, b] = u.split(':'); if (l === 'bai') khoa.add(a); else if (l === 'tt' && a === 'bai') khoa.add(b); else if (l !== 'khoa' && u !== 'tt:khoa') de = true; });
  const cat = async (ten: string, body: string) => { await c.query('insert into content_packs (name, version_number, content) values ($1, $2, $3) on conflict (name, version_number) do update set content = excluded.content', [ten, rev, body]); await c.query('delete from content_packs where name = $1 and version_number not in (select version_number from content_packs where name = $1 order by version_number desc limit 4)', [ten]); };
  for (const cid of khoa) {
    const L = Object.values(await docBai(c, cid)), main = cid === CHINH;
    /* Khóa còn mà hết bài thì gói rỗng (máy đang mở app không nhận 404); khóa đã xóa thì bỏ gói */
    if (!L.length && !(await c.query('select 1 from courses where code = $1', [cid])).rows.length) { await c.query('delete from content_packs where name = any($1)', [['bai:' + cid, 'khung:' + cid]]); continue; }
    await cat('bai:' + cid, `window.App.sessionsArrive(${main ? '{}, ' + chuBai(L) : chuBai({ [cid]: L })});\n`); await cat('khung:' + cid, chuBai(khung(L, main)));
  }
  if (de) { const D = Object.values(await docDe(c, 'de')), T = Object.values(await docDe(c, 'thi')); await cat('de', `window.App.contentLate({ PRACTICE: ${chuDe(D)}, MOCKS: ${chuDe(T)} }); window.App.goiXong('de');\n`); await cat('khung:de', chuDe({ P: D.map(the), M: T.map(the) })); }
  /* Khung chung: khóa, lộ trình, khung bài từng khóa, thẻ đề, bản của từng gói */
  const G = (await c.query('select distinct on (name) name ten, version_number rev, case when starts_with(name, \'khung:\') then content end body from content_packs where name <> \'khung\' order by name, version_number desc')).rows, K = await docKhoa(c), tt = K.map((x) => x.id);
  const kh = G.filter((g) => g.body && g.ten !== 'khung:de').map((g) => ({ cid: g.ten.slice(6), body: g.body })).sort((a, b) => tt.indexOf(a.cid) - tt.indexOf(b.cid)), sua = (await c.query("select k.code || ':' || l.code u from lessons l join courses k on k.id = l.course_id where l.updated_by <> $1 order by 1", [NGUON])).rows.map((x) => x.u); /* bài có người sửa trong admin: app không gắn nhãn OLMS */
  const goi = Object.fromEntries(G.filter((g) => !g.body).map((g) => [g.ten === 'de' ? 'de' : g.ten.slice(4), Number(g.rev)]));
  const o = (f: (x: any) => any, k: string) => J(Object.fromEntries(K.filter((x) => x.data[k] !== undefined).map((x) => [x.id, f(x.data[k])])));
  await cat('khung', `{"rev":${rev},"chinh":"${CHINH}","COURSES":${J(K.filter((x) => x.data.c).map((x) => x.data.c))},"COURSE_INFO":${o((x) => x, 'i')},"SYLLABUS":${o((x) => x, 's')},"goi":${J(goi)},"sua":${J(sua)},"khung":{${kh.map((x) => J(x.cid) + ':' + x.body).join(',')}},"the":${G.find((g) => g.ten === 'khung:de')?.body || '{"P":[],"M":[]}'}}`);
}
/* Đoạn mã đặt trước mã app: khung bài và thẻ đề của bản đang dùng. Trống khi kho chưa có gì */
export async function khungHien(): Promise<string> {
  const r = (await db.query("select content body from content_packs where name = 'khung' order by version_number desc limit 1")).rows[0];
  return r ? `\nwindow.ITTS_BAI = ${r.body.replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029')};\nwindow.ITTS_BAI.mo = ${MO};` : '';
}
/* /bai/<tên>-<bản>.js: gói học viên; /bai/goc-<tên>-<bản>.js: nội dung gốc cho trang quản trị. con = false: không đúng bản đang hỏi, đừng giữ lâu */
export async function layGoi(ten: string, rev: number, goc: boolean): Promise<{ js: string; dung: boolean } | null> {
  const t = ten === 'de' ? 'de' : 'bai:' + ten, r = (await db.query('select version_number rev, ' + (goc ? "''" : 'content') + ' body from content_packs where name = $1 and version_number <= $2 order by version_number desc limit 1', [t, rev])).rows[0] || (await db.query('select version_number rev, ' + (goc ? "''" : 'content') + ' body from content_packs where name = $1 order by version_number limit 1', [t])).rows[0];
  if (!r) return null;
  if (!goc) return { js: r.body, dung: Number(r.rev) === rev };
  const v = ten === 'de' ? { PRACTICE: Object.values(await docDe(db, 'de')), MOCKS: Object.values(await docDe(db, 'thi')) } : Object.values(await docBai(db, ten));
  const cuoi = Number((await db.query('select max(version_number) r from content_packs where name = $1', [t])).rows[0].r);
  return { js: `(window.ITTS_BAI_DU = window.ITTS_BAI_DU || {})[${J(ten)}] = ${J(v).replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029')};\n`, dung: cuoi === rev };
}

/* ---------- Áp một loạt thay đổi vào kho, trong giao dịch đang mở ---------- */
export async function apDung(c: Db, doi_: Doi[], rev: number, by: string): Promise<string[]> {
  if (!doi_.length) return [];
  /* Xóa khóa thì xóa luôn bài của khóa, kể cả bài người xóa không tích: bài mồ côi không ai thấy mà học viên vẫn tải */
  const bo = doi_.filter((x) => x.data === null && x.u.startsWith('khoa:')).map((x) => x.u.slice(5));
  if (bo.length) { doi_ = doi_.filter((x) => !bo.some((k) => x.u.startsWith(`bai:${k}:`) || x.u === 'tt:bai:' + k)); (await c.query('select k.code course_id, l.code id from lessons l join courses k on k.id = l.course_id where k.code = any($1)', [bo])).rows.forEach((x) => doi_.push({ u: `bai:${x.course_id}:${x.id}`, data: null })); }
  const us = doi_.map((x) => x.u), T = await docMuc(c, us), that = doi_.filter((x) => (x.data === null ? x.u in T : !(x.u in T) || bam(T[x.u]) !== bam(x.data)));
  if (!that.length) return [];
  /* Thêm, xóa cũng đổi thứ tự: ghi lại thứ tự trước đó để dùng lại bản cũ thì mục về đúng chỗ */
  const nhom = [...new Set(that.map((x) => nhomCua(x.u)))].filter((u) => !that.some((x) => x.u === u)), tt = await docMuc(c, nhom);
  await ghiMuc(c, that, rev, by);
  const tt2 = await docMuc(c, nhom), L = that.map((x) => ({ u: x.u, truoc: x.u in T ? T[x.u] : undefined, sau: x.data ?? undefined })).concat(nhom.filter((u) => J(tt[u]) !== J(tt2[u])).map((u) => ({ u, truoc: tt[u], sau: tt2[u] })));
  await c.query('insert into content_changes (version_id, item_key, data_before, data_after) select (select id from content_versions where version_number = $2), u, truoc, sau from json_to_recordset($1) as x(u text, truoc json, sau json)', [dong(L), rev]);
  await dungGoi(c, rev, that.map((x) => x.u));
  return that.map((x) => x.u);
}
/* Lấy nháp us ra để áp; thứ tự còn nhắc tới mục chưa xuất bản thì giữ lại nháp thứ tự đó */
export async function layNhap(c: Db, L: { u: string; v?: number }[]): Promise<{ doi: Doi[]; hong: string[]; cu: { u: string; by: string }[]; mo: string[]; ky: string[] }> {
  const us = L.map((x) => x.u);
  const nhom = [...new Set(us.map(nhomCua))];
  const R = (await c.query('select item_key u, revision v, updated_by, data from content_drafts where item_key = any($1) order by item_key for update', [us.concat(nhom)])).rows;
  /* cu: nháp không còn là bản người bấm đang thấy (người khác vừa sửa hoặc vừa bỏ). mo: bài thuộc khóa chưa có, cũng không xuất bản cùng lượt */
  const cu = L.filter((x) => x.v !== undefined && Number(R.find((r) => r.u === x.u)?.v || 0) !== x.v).map((x) => ({ u: x.u, by: R.find((r) => r.u === x.u)?.updated_by || '' }));
  const K = new Set((await c.query('select code id from courses')).rows.map((x) => x.id)); R.forEach((x) => { if (x.u.startsWith('khoa:') && x.data !== null) K.add(x.u.slice(5)); });
  return { doi: R.map((x) => ({ u: x.u, data: x.data })), hong: R.filter((x) => x.data !== null && !hinhDung(x.u, x.data)).map((x) => x.u), ky: R.filter((x) => /^(de|thi):/.test(x.u) && x.data !== null && !kyThiCua(x.data)).map((x) => x.u), cu, mo: R.filter((x) => x.u.startsWith('bai:') && x.data !== null && !K.has(x.u.split(':')[1])).map((x) => x.u) };
}
export async function boNhap(c: Db, doi_: Doi[]) {
  const giu: string[] = [];
  for (const x of doi_) if (x.u.startsWith('tt:') && Array.isArray(x.data)) { const co = new Set(await docTT(c, x.u)); if (x.data.some((id: string) => !co.has(id)) && (await c.query('select 1 from content_drafts where item_key = any($1) and data is not null limit 1', [x.data.filter((id: string) => !co.has(id)).map((id: string) => x.u.slice(3) + ':' + id)])).rows.length) giu.push(x.u); }
  await c.query('delete from content_drafts where item_key = any($1)', [doi_.map((x) => x.u).filter((u) => !giu.includes(u))]);
}
/* Đưa kho về lúc bản id vừa xuất bản: mỗi mục đổi sau đó lấy lại nội dung trước lần đổi đầu tiên */
export async function veBan(c: Db, id: number): Promise<Doi[]> { return (await c.query('select distinct on (g.item_key) g.item_key u, g.data_before as data from content_changes g join content_versions v on v.id = g.version_id where v.version_number > $1 order by g.item_key, g.change_number', [id])).rows; }

/* ---------- Nháp chung, tìm, lịch sử: action noi_dung_* (noi-dung.ts đã kiểm khóa quản trị) ---------- */
const TEN_NHAP = 'select item_key u, revision v, updated_by, updated_at, data is null xoa';
const gonNhap = (x: any) => ({ u: x.u, v: Number(x.v), by: x.updated_by, at: ngayGio(x.updated_at), xoa: x.xoa });
export async function kho(act: string, p: P): Promise<TraLoi> {
  if (act === 'nhap') { /* mọi nháp, chia nhiều lượt vì máy chủ trả tối đa 4,5 MB */
    const L: any[] = []; let n = 0, con = false;
    for (const x of (await db.query("select item_key u, length(coalesce(data::text, '')) n from content_drafts where item_key > $1 order by item_key", [String(p.sau || '')])).rows) { if (L.length && n + x.n > TO_TRA) { con = true; break; } n += x.n; L.push(x.u); }
    return { ok: true, con, list: L.length ? (await db.query(TEN_NHAP + ', data from content_drafts where item_key = any($1) order by item_key', [L])).rows.map((x) => ({ ...gonNhap(x), data: x.data })) : [] };
  }
  if (act === 'nhap_luu') { /* muc: [{ u, v: bản nháp máy này đang giữ (0 = chưa có), data | null, bo: 1 = bỏ nháp, de: 1 = cứ lấy bản này }], rev: bản xuất bản máy này đang mở */
    if (String(p.muc || '').length > TO_DA) return loi('big');
    let L: any[]; try { L = JSON.parse(String(p.muc)); } catch { return loi('data'); }
    if (!Array.isArray(L) || L.length > 400 || new Set(L.map((x) => x?.u)).size !== L.length || L.some((x) => !x || typeof x.u !== 'string' || x.u.length > 200 || (!x.bo && x.data !== null && !hinhDung(x.u, x.data)) || (x.data === null && x.u.startsWith('tt:')))) return loi('data');
    const by = chu(p.by, 60), rev = Number(p.rev) || 0;
    return giaoDich('noi-dung', async (c) => {
      const us = L.map((x) => x.u), CO = new Map((await c.query(TEN_NHAP + ', data from content_drafts where item_key = any($1)', [us])).rows.map((x) => [x.u, x])), REV = await docRev(c, us), kq: any[] = [];
      for (const x of L) {
        const co = CO.get(x.u), v0 = co ? Number(co.v) : 0;
        if (co && !x.bo && J(co.data) === J(x.data)) { kq.push({ u: x.u, v: v0 }); continue; }
        if (!x.de && ((co && v0 !== Number(x.v || 0)) || (REV[x.u] || 0) > rev)) { kq.push({ u: x.u, dung: 1, by: co ? co.updated_by : '', at: co ? ngayGio(co.updated_at) : 0, xb: co ? 0 : 1 }); continue; } /* người khác vừa sửa hoặc vừa xuất bản mục này */
        if (x.bo) { await c.query('delete from content_drafts where item_key = $1', [x.u]); kq.push({ u: x.u, v: 0 }); continue; }
        const v = Number((await c.query("insert into content_drafts (item_key, data, revision, updated_by) values ($1, $2, nextval('content_drafts_revision_seq'), $3) on conflict (item_key) do update set data = excluded.data, revision = excluded.revision, updated_by = excluded.updated_by, updated_at = now() returning revision v", [x.u, x.data === null ? null : dong(x.data), by])).rows[0].v); kq.push({ u: x.u, v });
      }
      return { ok: true, kq };
    });
  }
  if (act === 'kho') { /* kho đang có gì */
    const q = async (s: string) => (await db.query(s)).rows;
    const [khoa, bai, phan, cau, de, nhap, ban] = await Promise.all([q('select code id, exam, title from courses order by sort_order, code'), q('select k.code c, count(*)::int n, max(l.updated_at) at from lessons l join courses k on k.id = l.course_id group by 1'), q('select k.code c, count(*)::int n from lesson_parts p join lessons l on l.id = p.lesson_id join courses k on k.id = l.course_id group by 1'), q('select k.code c, count(*)::int n from questions q join lessons l on l.id = q.lesson_id join courses k on k.id = l.course_id group by 1' + TEN_KY.map((e) => ` union all select t.test_type, count(*)::int from ${bangCau(e)} q join ${bangDe(e)} t on t.id = q.test_id group by 1`).join('')),
      q(`select test_type loai, exam, coalesce(skill, '') skill, count(*)::int n, max(updated_at) at from ${MOI_DE} t group by 1, 2, 3 order by 1, 2, 3`), q(TEN_NHAP + ' from content_drafts order by updated_at desc limit 500'), q('select max(version_number) id from content_versions')]);
    const so = (L: any[], c: string) => L.filter((x) => x.c === c).reduce((n, x) => n + x.n, 0);
    return { ok: true, ban: Number(ban[0]?.id || 0), khoa: khoa.map((k) => ({ id: k.id, exam: k.exam, title: k.title, bai: so(bai, k.id), phan: so(phan, k.id), cau: so(cau, k.id), at: ngayGio(bai.find((x) => x.c === k.id)?.at) })), de: de.map((d) => ({ loai: d.loai, exam: d.exam, skill: d.skill, n: d.n, at: ngayGio(d.at) })), cauDe: { de: so(cau, 'de'), thi: so(cau, 'thi') }, nhap: nhap.map(gonNhap) };
  }
  if (act === 'tim') {
    const t = String(p.q || '').replace(/\0/g, '').trim().slice(0, 120); if (t.length < 2) return loi('data');
    const v = ['%' + t.replace(/[\\%_]/g, '\\$&') + '%'], bai = (await db.query(`select k.code cid, l.code bai, l.lesson_number no, q.part_index part, q.sort_order pos, q.question_type kind, q.search_text chu, l.title ten from questions q join lessons l on l.id = q.lesson_id join courses k on k.id = l.course_id
      where q.search_text ilike $1 order by k.code, l.sort_order, q.part_index, q.sort_order limit 61`, v)).rows, R: any[] = bai;
    for (const e of TEN_KY) if (R.length < 61) (await db.query(`select to_json(d) d, q.skill, q.part_number, q.group_number, q.sort_order, q.question_type kind, q.search_text chu, q.extra from ${bangCau(e)} q join ${bangDe(e)} d on d.id = q.test_id where q.search_text ilike $1 order by d.sort_order, q.skill, q.part_number, q.group_number, q.sort_order limit 61`, v)).rows.forEach((x) => R.push({ kind: x.kind, chu: x.chu, loai: x.d.test_type, de: x.d.code, ten: x.d.title, ...choCau(e, x.d, x) }));
    const doan = (s: string) => { const i = Math.max(0, s.toLowerCase().indexOf(t.toLowerCase())); return (i > 50 ? '…' : '') + s.slice(Math.max(0, i - 50), i + 130) + (s.length > i + 130 ? '…' : ''); };
    return { ok: true, con: R.length > 60, list: R.slice(0, 60).map((x) => ({ cid: x.cid ?? null, bai: x.bai ?? null, no: x.no ?? null, part: x.part ?? null, pos: x.pos, kind: x.kind, loai: x.loai ?? null, de: x.de ?? null, duong: x.duong ?? '', ten: x.ten || '', chu: doan(x.chu) })) };
  }
  if (act === 'su') { /* lịch sử sửa: một mục, hoặc các lần gần nhất */
    const u = String(p.u || '').slice(0, 200), r = await db.query(`select g.change_number id, v.version_number ban, g.item_key u, g.data_before is null them, g.data_after is null xoa, v.published_by, v.published_at, coalesce(g.data_after ->> 'title', g.data_after -> 'c' ->> 'title', g.data_before ->> 'title', g.data_before -> 'c' ->> 'title', '') ten
      from content_changes g join content_versions v on v.id = g.version_id where ($1 = '' or g.item_key = $1) and not starts_with(g.item_key, 'tt:') order by g.change_number desc limit 100`, [u]);
    return { ok: true, list: r.rows.map((x) => ({ id: Number(x.id), ban: Number(x.ban), u: x.u, them: x.them, xoa: x.xoa, by: x.published_by, at: ngayGio(x.published_at), ten: x.ten })) };
  }
  if (act === 'su_lay') { /* lấy nội dung trước lần sửa đó làm nháp, xem lại rồi mới xuất bản */
    return giaoDich('noi-dung', async (c) => {
      const g = (await c.query('select item_key u, data_before truoc from content_changes where change_number = $1', [Number(p.id) || 0])).rows[0]; if (!g || g.truoc === null) return loi('id');
      if ((await c.query('select 1 from content_drafts where item_key = $1', [g.u])).rows.length && p.de !== '1') return loi('nhap');
      await c.query("insert into content_drafts (item_key, data, revision, updated_by) values ($1, $2, nextval('content_drafts_revision_seq'), $3) on conflict (item_key) do update set data = excluded.data, revision = excluded.revision, updated_by = excluded.updated_by, updated_at = now()", [g.u, dong(g.truoc), chu(p.by, 60)]);
      return { ok: true, u: g.u };
    });
  }
  return loi('action');
}

/* ---------- Nhập từ file (scripts/bai.mjs): bài trong mã nguồn, công cụ kéo OLMS ---------- */
export const NHAP_DAU = 'Chuyển bài học, đề từ mã nguồn vào database';
/* M: nội dung trong file. Mục nào đang giữ (không nhận bản trong file):
   - đã sửa trong admin: updated_by khác 'nguon'; đang có nháp; đã xóa trong admin, thứ tự đã xếp lại: có dòng của người trong content_changes (noi-dung.ts không dọn các dòng này)
   - moc: dấu từng mục lúc lấy kho ra file (lệnh lay). Có thì chỉ nhận mục công cụ vừa đổi, và chỉ khi trong kho vẫn đúng bản đã lấy ra
   thu: chỉ tính, không ghi (lệnh go) */
export async function napNguon(M: Muc, o: { moc?: Record<string, string>; blob?: string; by?: string; thu?: boolean; bo?: RegExp; khoiPhuc?: boolean }) { /* bo: mã file đã bỏ hẳn, dọn khỏi database nếu chưa ai sửa, không có nháp. Kết quả học viên nằm ở learning_records, không nối tới bảng đề nên còn nguyên */
  return giaoDich('noi-dung', async (c) => {
    const co = await docMuc(c), q = async (s: string, v?: any[]) => new Set((await c.query(s, v)).rows.map((x) => x.u)), dau = !Object.keys(co).some((u) => !u.startsWith('tt:'));
    const nhap = await q('select item_key u from content_drafts'), tay = await q(`select 'khoa:' || code u from courses where updated_by <> $1 union all select 'bai:' || k.code || ':' || l.code from lessons l join courses k on k.id = l.course_id where l.updated_by <> $1 union all select test_type || ':' || code from ${MOI_DE} t where updated_by <> $1`, [NGUON]);
    const doiTay = await q("select distinct g.item_key u from content_changes g join content_versions v on v.id = g.version_id where v.published_by <> $1 and (g.data_after is null or starts_with(g.item_key, 'tt:'))", [TU_DONG]);
    const sai = Object.keys(M).filter((u) => !hinhDung(u, M[u])); if (sai.length) throw new Error('Nội dung sai cấu trúc: ' + sai.slice(0, 5).join(', '));
    const ky = Object.keys(M).filter((u) => /^(de|thi):/.test(u) && !kyThiCua(M[u])); if (ky.length && !o.khoiPhuc) throw new Error('Đề chưa ghi kỳ thi (ô exam: VSTEP, APTIS hoặc TOEIC): ' + ky.slice(0, 20).join(', '));
    const doi_: Doi[] = [], giu: string[] = [], nhan: string[] = []; let giong = 0;
    for (const u of Object.keys(M)) {
      const h = bam(M[u]), trong = !(u in co) || (u.startsWith('tt:') && !co[u].length), hc = trong ? '' : bam(co[u]);
      if (h === hc) { giong++; if (!o.moc && tay.has(u)) nhan.push(u); continue; }
      if (!o.moc && !trong && u.startsWith('tt:') && J(co[u].filter((x: string) => M[u].includes(x))) === J(M[u])) { giong++; continue; } /* thứ tự chỉ khác vì database còn mục riêng (thêm, sửa trong admin): không sinh bản mới mỗi lần triển khai */
      if (o.moc && h === (o.moc[u] || '')) continue; /* công cụ không đụng mục này */
      if (nhap.has(u) || (o.moc ? hc !== (o.moc[u] || '') : trong ? doiTay.has(u) && !u.startsWith('tt:') : tay.has(u) || doiTay.has(u) && u.startsWith('tt:'))) giu.push(u); else doi_.push({ u, data: M[u] });
    }
    /* Khóa đã xóa trong admin: bài mới của khóa đó cũng giữ; nhóm không còn mục nào thì khỏi ghi thứ tự */
    const sap = new Set(doi_.map((x) => x.u)); for (let i = doi_.length; i--; ) { const { u } = doi_[i], [l, a] = u.split(':'); if (l === 'bai' && !('khoa:' + a in co) && !sap.has('khoa:' + a)) { giu.push(u); sap.delete(u); doi_.splice(i, 1); } }
    for (let i = doi_.length; i--; ) { const { u, data } = doi_[i]; if (u.startsWith('tt:') && !data.some((id: string) => `${u.slice(3)}:${id}` in co || sap.has(`${u.slice(3)}:${id}`))) doi_.splice(i, 1); }
    const bo: string[] = [], boGiu: string[] = [];
    if (o.bo && !dau) Object.keys(co).forEach((u) => { if (u in M || !o.bo!.test(u)) return; if (tay.has(u) || nhap.has(u)) boGiu.push(u); else { bo.push(u); doi_.push({ u, data: null }); } });
    /* Mục từ mã nguồn mà mã nguồn không còn, chưa khai ở DE_BO: học viên sẽ thấy bài thừa, nhật ký triển khai phải kể ra */
    const thua = dau || o.moc ? [] : Object.keys(co).filter((u) => !u.startsWith('tt:') && !(u in M) && !tay.has(u) && !nhap.has(u) && !bo.includes(u));
    const kq = { id: 0, dau, bo, boGiu, thua, doi: doi_.map((x) => x.u), giu, giong, tong: Object.keys(M).length }; if (o.thu) return kq;
    if (dau && (await c.query('select 1 from content_versions where data::jsonb ?| $1 limit 1', [[...KHOA_KHO]])).rows.length) throw new Error('Database đang có bản xuất bản cũ chứa bài học. Tải bản sao lưu trong admin, nhập lại sau khi nạp, rồi xóa các bản đó trước khi chạy tiếp');
    /* Bản trong admin giống hệt bản trong file (vd dùng lại bản cũ): coi như bản của file, lần sau file đổi thì nhận tiếp */
    if (nhan.length) for (const [b, k] of [['courses', "'khoa:' || t.code"], ['lessons', "'bai:' || (select code from courses where id = t.course_id) || ':' || t.code"], ...TEN_KY.map((e) => [bangDe(e), "t.test_type || ':' || t.code"])]) await c.query(`update ${b} t set updated_by = $2 where ${k} = any($1)`, [nhan, NGUON]);
    const lon = Number((await c.query('select coalesce(max(version_number), 0) id from content_versions')).rows[0].id);
    if (doi_.length) {
      const ghi = dau ? NHAP_DAU : 'Bài mới từ OLMS, mã nguồn: ' + doi_.length + ' mục', by = o.by || NGUON;
      const id = Number((lon ? await c.query('insert into content_versions (data, note, published_by) select data, $2, $3 from content_versions where version_number = $1 returning version_number id', [lon, ghi, TU_DONG]) : await c.query('insert into content_versions (data, note, published_by) values ($1, $2, $3) returning version_number id', [o.blob || '{}', ghi, TU_DONG])).rows[0].id);
      if (dau) { await ghiMuc(c, doi_, id, by); await dungGoi(c, id, doi_.map((x) => x.u)); } /* lần đầu: không ghi lịch sử từng mục, trước đó kho trống */ else await apDung(c, doi_, id, by);
      kq.id = id;
    }
    return kq;
  });
}
/* Đề chuyển từ bảng chung của phiên bản 16 sang (bang/017_tach_de_theo_ky_thi.sql) còn nằm nguyên khối trong extra._goc: rã ra cột. Chạy lại không sao, không đổi nội dung nên không sinh bản xuất bản mới */
export async function tachDeCu(): Promise<{ xong: number; nguyen: string[]; chuaRo: string[] }> {
  return giaoDich('noi-dung', async (c) => {
    const L: DeGhi[] = [], nguyen: string[] = [], chuaRo: string[] = [];
    for (const l of ['de', 'thi']) {
      const T = (await c.query(`select t.*, k.code khoa from ${MOI_DE} t left join courses k on k.id = t.course_id where t.test_type = $1 and exists (select 1 from (${TEN_KY.map((e) => `select id from ${bangDe(e)} where extra -> '_goc' is not null`).join(' union all ')}) x where x.id = t.id)`, [l])).rows; if (!T.length) continue;
      const D = await docDe(c, l, T.map((x) => x.code));
      for (const t of T) { const d = D[t.code], u = `${l}:${t.code}`; if (!kyThiCua(d)) { chuaRo.push(u); continue; } const x = tachCot(l, d); if (x.dong.extra?._goc) { nguyen.push(u); continue; } L.push({ id: t.id, loai: l, code: t.code, pos: t.sort_order, khoa: chu(d.course, 80), rev: Number(t.last_changed_version), by: t.updated_by, at: t.updated_at, ...x }); }
    }
    if (L.length) { await xoaDeSql(c, L.map((x) => `${x.loai}:${x.code}`)); await ghiDeSql(c, L); }
    return { xong: L.length, nguyen, chuaRo };
  });
}
export const boKhoKhoiBlob = (v: any) => { const r = { ...v }; KHOA_KHO.forEach((k) => { delete r[k]; }); if (r._mv) { r._mv = { ...r._mv }; KHOA_KHO.forEach((k) => { delete r._mv[k]; }); } return r; };
export { bamChu };
