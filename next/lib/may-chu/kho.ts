/* Kho bài học, đề trong PostgreSQL (bang/002_bai_tap.sql): đọc, ghi từng mục, nháp chung của đội soạn bài, xuất bản, nhập từ file.
   Học viên không đọc các bảng này: mỗi lần xuất bản dựng sẵn gói (app_content_packs), gói đã dựng không đổi nữa nên bộ đệm giữ được lâu và luôn khớp với khung bài. */
import { db, giaoDich, type Db } from '../db';
import { doi, khung, MO, the } from '../../.goi/khung-bai.mjs';
import { chu, loi, ngayGio, type P, type TraLoi } from './chung';
import { bam, bamChu, CHINH, chuTrong, ghepBai, ghepDe, hinhDung, KHOA_KHO, tachBai, tachDe, xep, type Muc } from './don-vi';

const J = (v: any) => JSON.stringify(v), TO_DA = 4_000_000, TO_TRA = 3_000_000;
type Doi = { u: string; data: any }; /* data null = xóa */
/* json trong chữ JSON: database giữ nguyên từng ký tự */
const dong = (R: any[]) => J(R).replace(/\\u0000/g, '');

/* Danh sách thứ tự chứa mục này */
const nhomCua = (u: string) => { const [l, a] = u.split(':'); return l === 'tt' ? u : l === 'bai' ? 'tt:bai:' + a : 'tt:' + l; };

/* ---------- Đọc ---------- */
async function docBai(c: Db, cid: string, ids?: string[]): Promise<Record<string, any>> {
  const w = 'course_id = $1' + (ids ? ' and %s = any($2)' : ''), v = ids ? [cid, ids] : [cid], q = async (s: string, cot: string) => (await c.query(s.replace('%w', w.replace('%s', cot)), v)).rows;
  const B = await q('select id, data from app_lessons where %w order by pos, id', 'id'), H = await q('select lesson_id l, data from app_lesson_parts where %w order by lesson_id, pos', 'lesson_id'), T = await q('select lesson_id l, part, data from app_questions where %w order by lesson_id, part, pos', 'lesson_id');
  const phan: Record<string, { data: any; trang: any[] }[]> = {}; H.forEach((h) => (phan[h.l] = phan[h.l] || []).push({ data: h.data, trang: [] })); T.forEach((t) => phan[t.l][t.part].trang.push(t.data));
  return Object.fromEntries(B.map((b) => [b.id, ghepBai(b.data, phan[b.id] || [])]));
}
async function docDe(c: Db, loai: string, ids?: string[]): Promise<Record<string, any>> {
  const v = ids ? [loai, ids] : [loai], D = (await c.query('select id, data from app_tests where loai = $1' + (ids ? ' and id = any($2)' : '') + ' order by pos, id', v)).rows, Q = (await c.query('select test_id t, duong, data from app_questions where test_loai = $1' + (ids ? ' and test_id = any($2)' : '') + ' order by test_id, duong, pos', v)).rows;
  const cau: Record<string, any[]> = {}; Q.forEach((q) => (cau[q.t] = cau[q.t] || []).push(q));
  return Object.fromEntries(D.map((d) => [d.id, ghepDe(d.data, cau[d.id] || [])]));
}
async function docTT(c: Db, u: string): Promise<string[]> {
  const [, a, cid] = u.split(':');
  const r = a === 'khoa' ? await c.query("select id from app_courses where data::jsonb ? 'c' order by pos, id") : a === 'bai' ? await c.query('select id from app_lessons where course_id = $1 order by pos, id', [cid]) : await c.query('select id from app_tests where loai = $1 order by pos, id', [a]);
  return r.rows.map((x) => x.id);
}
export async function docKhoa(c: Db): Promise<{ id: string; data: any }[]> { return (await c.query('select id, data from app_courses order by pos, id')).rows; }
/* Đang có trong kho: các mục us, hoặc tất cả. Mục không có thì không nằm trong kết quả */
export async function docMuc(c: Db, us?: string[]): Promise<Muc> {
  const M: Muc = {}, nhom: Record<string, string[]> = {};
  if (!us) {
    (await docKhoa(c)).forEach((x) => { M['khoa:' + x.id] = x.data; }); M['tt:khoa'] = await docTT(c, 'tt:khoa');
    for (const { course_id: cid } of (await c.query('select distinct course_id from app_lessons order by 1')).rows) { const B = await docBai(c, cid); Object.keys(B).forEach((id) => { M[`bai:${cid}:${id}`] = B[id]; }); M['tt:bai:' + cid] = Object.keys(B); }
    for (const l of ['de', 'thi']) { const D = await docDe(c, l); Object.keys(D).forEach((id) => { M[`${l}:${id}`] = D[id]; }); M['tt:' + l] = await docTT(c, 'tt:' + l); }
    return M;
  }
  for (const u of us) { const [l, a, b] = u.split(':'); if (l === 'tt') M[u] = await docTT(c, u); else { const k = l === 'bai' ? 'bai:' + a : l; (nhom[k] = nhom[k] || []).push(l === 'bai' ? b : a); } }
  for (const k of Object.keys(nhom)) {
    const [l, cid] = k.split(':');
    if (l === 'khoa') (await c.query('select id, data from app_courses where id = any($1)', [nhom[k]])).rows.forEach((x) => { M['khoa:' + x.id] = x.data; });
    else { const D = l === 'bai' ? await docBai(c, cid, nhom[k]) : await docDe(c, l, nhom[k]); Object.keys(D).forEach((id) => { M[`${k}:${id}`] = D[id]; }); }
  }
  return M;
}
/* Bản xuất bản gần nhất đã đổi từng mục */
async function docRev(c: Db, us: string[]): Promise<Record<string, number>> {
  const r = await c.query("select u, rev from (select 'khoa:' || id u, rev from app_courses union all select 'bai:' || course_id || ':' || id, rev from app_lessons union all select loai || ':' || id, rev from app_tests) x where u = any($1)", [us]);
  return Object.fromEntries(r.rows.map((x) => [x.u, Number(x.rev)]));
}

/* ---------- Ghi ---------- */
const COT_CAU = 'course_id text, lesson_id text, part int, test_loai text, test_id text, duong text, pos int, kind text, chu text, data json';
async function ghiMuc(c: Db, doi_: Doi[], rev: number, by: string) {
  const L = { khoa: [] as any[], bai: [] as any[], phan: [] as any[], de: [] as any[], cau: [] as any[] }, xoa = { khoa: [] as string[], bai: [] as string[], de: [] as string[] }, tt: Doi[] = [];
  const cau = (o: any) => { L.cau.push({ ...o, kind: chu(o.data && o.data.kind, 40), chu: chuTrong(o.data) }); };
  for (const { u, data } of doi_) {
    const [l, a, b] = u.split(':');
    if (l === 'tt') { tt.push({ u, data }); continue; }
    if (data === null) { xoa[l === 'khoa' ? 'khoa' : l === 'bai' ? 'bai' : 'de'].push(u); continue; }
    if (l === 'khoa') { L.khoa.push({ id: a, exam: chu(data.c?.exam, 40), title: chu(data.c?.title || [data.c?.exam, data.c?.target, data.c?.targetName].filter(Boolean).join(' '), 200), data }); continue; }
    if (l === 'bai') {
      const t = tachBai(data); if (J(ghepBai(t.data, t.phan)) !== J(data)) throw new Error('Tách bài học không ghép lại được: ' + u);
      xoa.bai.push(u); L.bai.push({ course_id: a, id: b, no: String(data.no ?? ''), title: chu(data.title, 300), data: t.data });
      t.phan.forEach((p, i) => { L.phan.push({ course_id: a, lesson_id: b, pos: i, name: chu(p.data.name, 100), title: chu(p.data.title, 300), data: p.data }); p.trang.forEach((g, k) => cau({ course_id: a, lesson_id: b, part: i, duong: '', pos: k, data: g })); });
      continue;
    }
    const t = tachDe(data); if (J(ghepDe(t.data, t.cau)) !== J(data)) throw new Error('Tách đề không ghép lại được: ' + u);
    xoa.de.push(u); L.de.push({ loai: l, id: a, exam: chu(data.exam || (/^(aptis|toeic)-/.exec(data.course || '') || ['', 'vstep'])[1].toUpperCase(), 40), skill: chu(data.skill, 40), course_id: chu(data.course, 80), title: chu(data.title || data.name, 300), data: t.data });
    t.cau.forEach((x) => cau({ test_loai: l, test_id: a, ...x }));
  }
  /* Giữ chỗ đứng cũ: đọc pos trước khi thay; mục mới nằm cuối */
  const vt = { bai: new Map<string, number>(), de: new Map<string, number>() };
  if (xoa.bai.length) (await c.query("delete from app_lessons where 'bai:' || course_id || ':' || id = any($1) returning course_id, id, pos", [xoa.bai])).rows.forEach((x) => vt.bai.set(x.course_id + ':' + x.id, x.pos));
  if (xoa.de.length) (await c.query("delete from app_tests where loai || ':' || id = any($1) returning loai, id, pos", [xoa.de])).rows.forEach((x) => vt.de.set(x.loai + ':' + x.id, x.pos));
  if (xoa.khoa.length) await c.query("delete from app_courses where 'khoa:' || id = any($1)", [xoa.khoa]);
  L.bai.forEach((x, i) => { x.pos = vt.bai.get(x.course_id + ':' + x.id) ?? 100000 + i; }); L.de.forEach((x, i) => { x.pos = vt.de.get(x.loai + ':' + x.id) ?? 100000 + i; });
  if (L.khoa.length) await c.query('insert into app_courses (id, pos, exam, title, data, rev, by_name) select id, 100000 + ord, exam, title, data, $2, $3 from json_to_recordset($1) as x(id text, ord int, exam text, title text, data json) on conflict (id) do update set exam = excluded.exam, title = excluded.title, data = excluded.data, rev = excluded.rev, by_name = excluded.by_name, updated_at = now()', [dong(L.khoa.map((x, i) => ({ ...x, ord: i }))), rev, by]);
  if (L.bai.length) await c.query('insert into app_lessons (course_id, id, pos, no, title, data, rev, by_name) select course_id, id, pos, no, title, data, $2, $3 from json_to_recordset($1) as x(course_id text, id text, pos int, no text, title text, data json)', [dong(L.bai), rev, by]);
  if (L.phan.length) await c.query('insert into app_lesson_parts (course_id, lesson_id, pos, name, title, data) select * from json_to_recordset($1) as x(course_id text, lesson_id text, pos int, name text, title text, data json)', [dong(L.phan)]);
  if (L.de.length) await c.query('insert into app_tests (loai, id, pos, exam, skill, course_id, title, data, rev, by_name) select loai, id, pos, exam, skill, course_id, title, data, $2, $3 from json_to_recordset($1) as x(loai text, id text, pos int, exam text, skill text, course_id text, title text, data json)', [dong(L.de), rev, by]);
  for (let i = 0; i < L.cau.length; i += 1500) await c.query(`insert into app_questions (course_id, lesson_id, part, test_loai, test_id, duong, pos, kind, chu, data) select * from json_to_recordset($1) as x(${COT_CAU})`, [dong(L.cau.slice(i, i + 1500))]);
  /* Thứ tự: đánh số lại cả nhóm vừa đổi */
  const nhom = new Set(tt.map((x) => x.u)); doi_.forEach((x) => nhom.add(nhomCua(x.u)));
  for (const u of nhom) {
    const [, a, cid] = u.split(':'), co = a === 'khoa' ? (await docKhoa(c)).map((x) => x.id) : await docTT(c, u), L2 = xep(tt.find((x) => x.u === u)?.data || co, co);
    const w = 'from unnest($1::text[]) with ordinality x(i, o) where t.id = x.i';
    if (a === 'khoa') await c.query('update app_courses t set pos = x.o ' + w, [L2]); else if (a === 'bai') await c.query('update app_lessons t set pos = x.o ' + w + ' and t.course_id = $2', [L2, cid]); else await c.query('update app_tests t set pos = x.o ' + w + ' and t.loai = $2', [L2, a]);
  }
}

/* ---------- Gói học viên tải ---------- */
/* "Buổi 5" của OLMS hiện là "Bài học 5" (scripts/chu-bai.js): đổi lúc dựng gói, trong bảng giữ đúng chữ gốc */
const chuBai = (v: any) => doi(J(v)).replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
async function dungGoi(c: Db, rev: number, us: string[]) {
  const khoa = new Set<string>(); let de = false; us.forEach((u) => { const [l, a, b] = u.split(':'); if (l === 'bai') khoa.add(a); else if (l === 'tt' && a === 'bai') khoa.add(b); else if (l !== 'khoa' && u !== 'tt:khoa') de = true; });
  const cat = async (ten: string, body: string) => { await c.query('insert into app_content_packs (ten, rev, body) values ($1, $2, $3) on conflict (ten, rev) do update set body = excluded.body', [ten, rev, body]); await c.query('delete from app_content_packs where ten = $1 and rev not in (select rev from app_content_packs where ten = $1 order by rev desc limit 4)', [ten]); };
  for (const cid of khoa) {
    const L = Object.values(await docBai(c, cid)), main = cid === CHINH;
    /* Khóa còn mà hết bài thì gói rỗng (máy đang mở app không nhận 404); khóa đã xóa thì bỏ gói */
    if (!L.length && !(await c.query('select 1 from app_courses where id = $1', [cid])).rows.length) { await c.query('delete from app_content_packs where ten = any($1)', [['bai:' + cid, 'khung:' + cid]]); continue; }
    await cat('bai:' + cid, `window.App.sessionsArrive(${main ? '{}, ' + chuBai(L) : chuBai({ [cid]: L })});\n`); await cat('khung:' + cid, chuBai(khung(L, main)));
  }
  if (de) { const D = Object.values(await docDe(c, 'de')), T = Object.values(await docDe(c, 'thi')); await cat('de', `window.App.contentLate({ PRACTICE: ${chuBai(D)}, MOCKS: ${chuBai(T)} }); window.App.goiXong('de');\n`); await cat('khung:de', chuBai({ P: D.map(the), M: T.map(the) })); }
  /* Khung chung: khóa, lộ trình, khung bài từng khóa, thẻ đề, bản của từng gói */
  const G = (await c.query('select distinct on (ten) ten, rev, case when starts_with(ten, \'khung:\') then body end body from app_content_packs where ten <> \'khung\' order by ten, rev desc')).rows, K = await docKhoa(c), tt = K.map((x) => x.id);
  const kh = G.filter((g) => g.body && g.ten !== 'khung:de').map((g) => ({ cid: g.ten.slice(6), body: g.body })).sort((a, b) => tt.indexOf(a.cid) - tt.indexOf(b.cid)), SUA = (await c.query("select s.u, s.bam from app_lessons l join app_content_src s on s.u = 'bai:' || l.course_id || ':' || l.id where l.by_name <> 'nguon'")).rows, NOW = await docMuc(c, SUA.map((x) => x.u)), sua = SUA.filter((x) => bam(NOW[x.u]) !== x.bam).map((x) => x.u.slice(4)); /* dùng lại bản cũ về đúng bản nguồn thì không còn là sửa tay */
  const goi = Object.fromEntries(G.filter((g) => !g.body).map((g) => [g.ten === 'de' ? 'de' : g.ten.slice(4), Number(g.rev)]));
  const o = (f: (x: any) => any, k: string) => J(Object.fromEntries(K.filter((x) => x.data[k] !== undefined).map((x) => [x.id, f(x.data[k])])));
  await cat('khung', `{"rev":${rev},"chinh":"${CHINH}","COURSES":${J(K.filter((x) => x.data.c).map((x) => x.data.c))},"COURSE_INFO":${o((x) => x, 'i')},"SYLLABUS":${o((x) => x, 's')},"goi":${J(goi)},"sua":${J(sua)},"khung":{${kh.map((x) => J(x.cid) + ':' + x.body).join(',')}},"the":${G.find((g) => g.ten === 'khung:de')?.body || '{"P":[],"M":[]}'}}`);
}
/* Đoạn mã đặt trước mã app: khung bài và thẻ đề của bản đang dùng. Trống khi kho chưa có gì */
export async function khungHien(): Promise<string> {
  const r = (await db.query("select body from app_content_packs where ten = 'khung' order by rev desc limit 1")).rows[0];
  return r ? `\nwindow.ITTS_BAI = ${r.body.replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029')};\nwindow.ITTS_BAI.mo = ${MO};` : '';
}
/* /bai/<tên>-<bản>.js: gói học viên; /bai/goc-<tên>-<bản>.js: nội dung gốc cho trang quản trị. con = false: không đúng bản đang hỏi, đừng giữ lâu */
export async function layGoi(ten: string, rev: number, goc: boolean): Promise<{ js: string; dung: boolean } | null> {
  const t = ten === 'de' ? 'de' : 'bai:' + ten, r = (await db.query('select rev, ' + (goc ? "''" : 'body') + ' body from app_content_packs where ten = $1 and rev <= $2 order by rev desc limit 1', [t, rev])).rows[0] || (await db.query('select rev, ' + (goc ? "''" : 'body') + ' body from app_content_packs where ten = $1 order by rev limit 1', [t])).rows[0];
  if (!r) return null;
  if (!goc) return { js: r.body, dung: Number(r.rev) === rev };
  const v = ten === 'de' ? { PRACTICE: Object.values(await docDe(db, 'de')), MOCKS: Object.values(await docDe(db, 'thi')) } : Object.values(await docBai(db, ten));
  const cuoi = Number((await db.query('select max(rev) r from app_content_packs where ten = $1', [t])).rows[0].r);
  return { js: `(window.ITTS_BAI_DU = window.ITTS_BAI_DU || {})[${J(ten)}] = ${J(v).replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029')};\n`, dung: cuoi === rev };
}

/* ---------- Áp một loạt thay đổi vào kho, trong giao dịch đang mở ---------- */
export async function apDung(c: Db, doi_: Doi[], rev: number, by: string): Promise<string[]> {
  if (!doi_.length) return [];
  /* Xóa khóa thì xóa luôn bài của khóa, kể cả bài người xóa không tích: bài mồ côi không ai thấy mà học viên vẫn tải */
  const bo = doi_.filter((x) => x.data === null && x.u.startsWith('khoa:')).map((x) => x.u.slice(5));
  if (bo.length) { doi_ = doi_.filter((x) => !bo.some((k) => x.u.startsWith(`bai:${k}:`) || x.u === 'tt:bai:' + k)); (await c.query('select course_id, id from app_lessons where course_id = any($1)', [bo])).rows.forEach((x) => doi_.push({ u: `bai:${x.course_id}:${x.id}`, data: null })); }
  const us = doi_.map((x) => x.u), T = await docMuc(c, us), that = doi_.filter((x) => (x.data === null ? x.u in T : !(x.u in T) || bam(T[x.u]) !== bam(x.data)));
  if (!that.length) return [];
  /* Thêm, xóa cũng đổi thứ tự: ghi lại thứ tự trước đó để dùng lại bản cũ thì mục về đúng chỗ */
  const nhom = [...new Set(that.map((x) => nhomCua(x.u)))].filter((u) => !that.some((x) => x.u === u)), tt = await docMuc(c, nhom);
  await ghiMuc(c, that, rev, by);
  const tt2 = await docMuc(c, nhom), L = that.map((x) => ({ u: x.u, truoc: x.u in T ? T[x.u] : undefined, sau: x.data ?? undefined })).concat(nhom.filter((u) => J(tt[u]) !== J(tt2[u])).map((u) => ({ u, truoc: tt[u], sau: tt2[u] })));
  await c.query('insert into app_content_log (version_id, u, truoc, sau) select $2, u, truoc, sau from json_to_recordset($1) as x(u text, truoc json, sau json)', [dong(L), rev]);
  await dungGoi(c, rev, that.map((x) => x.u));
  return that.map((x) => x.u);
}
/* Lấy nháp us ra để áp; thứ tự còn nhắc tới mục chưa xuất bản thì giữ lại nháp thứ tự đó */
export async function layNhap(c: Db, L: { u: string; v?: number }[]): Promise<{ doi: Doi[]; hong: string[]; cu: { u: string; by: string }[]; mo: string[] }> {
  const us = L.map((x) => x.u);
  const nhom = [...new Set(us.map(nhomCua))];
  const R = (await c.query('select u, v, by_name, data from app_content_drafts where u = any($1) order by u for update', [us.concat(nhom)])).rows;
  /* cu: nháp không còn là bản người bấm đang thấy (người khác vừa sửa hoặc vừa bỏ). mo: bài thuộc khóa chưa có, cũng không xuất bản cùng lượt */
  const cu = L.filter((x) => x.v !== undefined && Number(R.find((r) => r.u === x.u)?.v || 0) !== x.v).map((x) => ({ u: x.u, by: R.find((r) => r.u === x.u)?.by_name || '' }));
  const K = new Set((await c.query('select id from app_courses')).rows.map((x) => x.id)); R.forEach((x) => { if (x.u.startsWith('khoa:') && x.data !== null) K.add(x.u.slice(5)); });
  return { doi: R.map((x) => ({ u: x.u, data: x.data })), hong: R.filter((x) => x.data !== null && !hinhDung(x.u, x.data)).map((x) => x.u), cu, mo: R.filter((x) => x.u.startsWith('bai:') && x.data !== null && !K.has(x.u.split(':')[1])).map((x) => x.u) };
}
export async function boNhap(c: Db, doi_: Doi[]) {
  const giu: string[] = [];
  for (const x of doi_) if (x.u.startsWith('tt:') && Array.isArray(x.data)) { const co = new Set(await docTT(c, x.u)); if (x.data.some((id: string) => !co.has(id)) && (await c.query('select 1 from app_content_drafts where u = any($1) and data is not null limit 1', [x.data.filter((id: string) => !co.has(id)).map((id: string) => x.u.slice(3) + ':' + id)])).rows.length) giu.push(x.u); }
  await c.query('delete from app_content_drafts where u = any($1)', [doi_.map((x) => x.u).filter((u) => !giu.includes(u))]);
}
/* Đưa kho về lúc bản id vừa xuất bản: mỗi mục đổi sau đó lấy lại nội dung trước lần đổi đầu tiên */
export async function veBan(c: Db, id: number): Promise<Doi[]> { return (await c.query('select distinct on (u) u, truoc as data from app_content_log where version_id > $1 order by u, id', [id])).rows; }

/* ---------- Nháp chung, tìm, lịch sử: action noi_dung_* (noi-dung.ts đã kiểm khóa quản trị) ---------- */
const TEN_NHAP = 'select u, v, by_name, updated_at, data is null xoa';
const gonNhap = (x: any) => ({ u: x.u, v: Number(x.v), by: x.by_name, at: ngayGio(x.updated_at), xoa: x.xoa });
export async function kho(act: string, p: P): Promise<TraLoi> {
  if (act === 'nhap') { /* mọi nháp, chia nhiều lượt vì máy chủ trả tối đa 4,5 MB */
    const L: any[] = []; let n = 0, con = false;
    for (const x of (await db.query("select u, length(coalesce(data::text, '')) n from app_content_drafts where u > $1 order by u", [String(p.sau || '')])).rows) { if (L.length && n + x.n > TO_TRA) { con = true; break; } n += x.n; L.push(x.u); }
    return { ok: true, con, list: L.length ? (await db.query(TEN_NHAP + ', data from app_content_drafts where u = any($1) order by u', [L])).rows.map((x) => ({ ...gonNhap(x), data: x.data })) : [] };
  }
  if (act === 'nhap_luu') { /* muc: [{ u, v: bản nháp máy này đang giữ (0 = chưa có), data | null, bo: 1 = bỏ nháp, de: 1 = cứ lấy bản này }], rev: bản xuất bản máy này đang mở */
    if (String(p.muc || '').length > TO_DA) return loi('big');
    let L: any[]; try { L = JSON.parse(String(p.muc)); } catch { return loi('data'); }
    if (!Array.isArray(L) || L.length > 400 || new Set(L.map((x) => x?.u)).size !== L.length || L.some((x) => !x || typeof x.u !== 'string' || x.u.length > 200 || (!x.bo && x.data !== null && !hinhDung(x.u, x.data)) || (x.data === null && x.u.startsWith('tt:')))) return loi('data');
    const by = chu(p.by, 60), rev = Number(p.rev) || 0;
    return giaoDich('noi-dung', async (c) => {
      const us = L.map((x) => x.u), CO = new Map((await c.query(TEN_NHAP + ', data from app_content_drafts where u = any($1)', [us])).rows.map((x) => [x.u, x])), REV = await docRev(c, us), kq: any[] = [];
      for (const x of L) {
        const co = CO.get(x.u), v0 = co ? Number(co.v) : 0;
        if (co && !x.bo && J(co.data) === J(x.data)) { kq.push({ u: x.u, v: v0 }); continue; }
        if (!x.de && ((co && v0 !== Number(x.v || 0)) || (REV[x.u] || 0) > rev)) { kq.push({ u: x.u, dung: 1, by: co ? co.by_name : '', at: co ? ngayGio(co.updated_at) : 0, xb: co ? 0 : 1 }); continue; } /* người khác vừa sửa hoặc vừa xuất bản mục này */
        if (x.bo) { await c.query('delete from app_content_drafts where u = $1', [x.u]); kq.push({ u: x.u, v: 0 }); continue; }
        const v = Number((await c.query("insert into app_content_drafts (u, data, v, by_name) values ($1, $2, nextval('app_content_drafts_v'), $3) on conflict (u) do update set data = excluded.data, v = excluded.v, by_name = excluded.by_name, updated_at = now() returning v", [x.u, x.data === null ? null : dong(x.data), by])).rows[0].v); kq.push({ u: x.u, v });
      }
      return { ok: true, kq };
    });
  }
  if (act === 'kho') { /* kho đang có gì */
    const q = async (s: string) => (await db.query(s)).rows;
    const [khoa, bai, phan, cau, de, moi, nhap, ban] = await Promise.all([q('select id, exam, title from app_courses order by pos, id'), q('select course_id c, count(*)::int n, max(updated_at) at from app_lessons group by 1'), q('select course_id c, count(*)::int n from app_lesson_parts group by 1'), q('select coalesce(course_id, test_loai) c, count(*)::int n from app_questions group by 1'),
      q('select loai, exam, skill, count(*)::int n, max(updated_at) at from app_tests group by 1, 2, 3 order by 1, 2, 3'), q('select u from app_content_src where moi order by u limit 200'), q(TEN_NHAP + ' from app_content_drafts order by updated_at desc limit 500'), q('select max(id) id from app_content_versions')]);
    const so = (L: any[], c: string) => L.find((x) => x.c === c)?.n || 0;
    return { ok: true, ban: Number(ban[0]?.id || 0), khoa: khoa.map((k) => ({ id: k.id, exam: k.exam, title: k.title, bai: so(bai, k.id), phan: so(phan, k.id), cau: so(cau, k.id), at: ngayGio(bai.find((x) => x.c === k.id)?.at) })), de: de.map((d) => ({ loai: d.loai, exam: d.exam, skill: d.skill, n: d.n, at: ngayGio(d.at) })), cauDe: { de: so(cau, 'de'), thi: so(cau, 'thi') }, moi: moi.map((x) => x.u), nhap: nhap.map(gonNhap) };
  }
  if (act === 'tim') {
    const t = String(p.q || '').replace(/\0/g, '').trim().slice(0, 120); if (t.length < 2) return loi('data');
    const r = await db.query(`select q.course_id, q.lesson_id, q.part, q.pos, q.kind, q.chu, q.test_loai, q.test_id, q.duong, l.title lt, l.no, d.title dt from app_questions q left join app_lessons l on l.course_id = q.course_id and l.id = q.lesson_id left join app_tests d on d.loai = q.test_loai and d.id = q.test_id
      where q.chu ilike $1 order by q.course_id nulls last, l.pos, q.part, d.pos, q.duong, q.pos limit 61`, ['%' + t.replace(/[\\%_]/g, '\\$&') + '%']);
    const doan = (s: string) => { const i = Math.max(0, s.toLowerCase().indexOf(t.toLowerCase())); return (i > 50 ? '…' : '') + s.slice(Math.max(0, i - 50), i + 130) + (s.length > i + 130 ? '…' : ''); };
    return { ok: true, con: r.rows.length > 60, list: r.rows.slice(0, 60).map((x) => ({ cid: x.course_id, bai: x.lesson_id, no: x.no, part: x.part, pos: x.pos, kind: x.kind, loai: x.test_loai, de: x.test_id, duong: x.duong, ten: x.lt || x.dt || '', chu: doan(x.chu) })) };
  }
  if (act === 'su') { /* lịch sử sửa: một mục, hoặc các lần gần nhất */
    const u = String(p.u || '').slice(0, 200), r = await db.query(`select g.id, g.version_id, g.u, g.truoc is null them, g.sau is null xoa, v.by_name, v.created_at, coalesce(g.sau ->> 'title', g.sau -> 'c' ->> 'title', g.truoc ->> 'title', g.truoc -> 'c' ->> 'title', '') ten
      from app_content_log g join app_content_versions v on v.id = g.version_id where ($1 = '' or g.u = $1) and not starts_with(g.u, 'tt:') order by g.id desc limit 100`, [u]);
    return { ok: true, list: r.rows.map((x) => ({ id: Number(x.id), ban: Number(x.version_id), u: x.u, them: x.them, xoa: x.xoa, by: x.by_name, at: ngayGio(x.created_at), ten: x.ten })) };
  }
  if (act === 'su_lay') { /* lấy nội dung trước lần sửa đó làm nháp, xem lại rồi mới xuất bản */
    return giaoDich('noi-dung', async (c) => {
      const g = (await c.query('select u, truoc from app_content_log where id = $1', [Number(p.id) || 0])).rows[0]; if (!g || g.truoc === null) return loi('id');
      if ((await c.query('select 1 from app_content_drafts where u = $1', [g.u])).rows.length && p.de !== '1') return loi('nhap');
      await c.query("insert into app_content_drafts (u, data, v, by_name) values ($1, $2, nextval('app_content_drafts_v'), $3) on conflict (u) do update set data = excluded.data, v = excluded.v, by_name = excluded.by_name, updated_at = now()", [g.u, dong(g.truoc), chu(p.by, 60)]);
      return { ok: true, u: g.u };
    });
  }
  return loi('action');
}

/* ---------- Nhập từ file (scripts/bai.mjs): bài trong mã nguồn, công cụ kéo OLMS ---------- */
export const NHAP_DAU = 'Chuyển bài học, đề từ mã nguồn vào database';
/* M: nội dung trong file. moc: dấu từng mục lúc lấy kho ra file (lệnh lay); không có thì so với lần nhập trước. Mục đã sửa tay, đang có nháp thì giữ và ghi dấu */
export async function napNguon(M: Muc, o: { file: (u: string) => string; moc?: Record<string, string>; blob?: string }) {
  return giaoDich('noi-dung', async (c) => {
    const co = await docMuc(c), SRC = new Map((await c.query('select u, bam from app_content_src')).rows.map((x) => [x.u, x.bam])), nhap = new Set((await c.query('select u from app_content_drafts')).rows.map((x) => x.u)), dau = SRC.size === 0;
    const sai = Object.keys(M).filter((u) => !hinhDung(u, M[u])); if (sai.length) throw new Error('Nội dung sai cấu trúc: ' + sai.slice(0, 5).join(', '));
    const doi_: Doi[] = [], giu: string[] = [], src: any[] = []; let giong = 0;
    for (const u of Object.keys(M)) {
      const h = bam(M[u]), hc = u in co && !(u.startsWith('tt:') && !co[u].length) ? bam(co[u]) : '', cu = o.moc ? o.moc[u] || '' : SRC.get(u) || '';
      if (h === hc) giong++; else if (h === cu) { if (!o.moc) continue; } /* nguồn không đổi: giữ bản đã sửa trong admin */ else if (hc === cu && !nhap.has(u)) doi_.push({ u, data: M[u] }); else { giu.push(u); src.push({ u, bam: h, file: o.file(u), moi: true }); continue; }
      if (SRC.get(u) !== h) src.push({ u, bam: h, file: o.file(u), moi: false });
    }
    if (dau && (await c.query('select 1 from app_content_versions where data::jsonb ?| $1 limit 1', [[...KHOA_KHO]])).rows.length) throw new Error('Database đang có bản xuất bản cũ chứa bài học. Tải bản sao lưu trong admin, nhập lại sau khi nạp, rồi xóa các bản đó trước khi chạy tiếp');
    let id = 0; const lon = Number((await c.query('select coalesce(max(id), 0) id from app_content_versions')).rows[0].id);
    if (doi_.length) {
      const ghi = dau ? NHAP_DAU : 'Bài mới từ OLMS, mã nguồn: ' + doi_.length + ' mục';
      id = Number((lon ? await c.query('insert into app_content_versions (data, note, by_name) select data, $2, $3 from app_content_versions where id = $1 returning id', [lon, ghi, 'Tự động']) : await c.query('insert into app_content_versions (data, note, by_name) values ($1, $2, $3) returning id', [o.blob || '{}', ghi, 'Tự động'])).rows[0].id);
      if (dau) { await ghiMuc(c, doi_, id, 'nguon'); await dungGoi(c, id, doi_.map((x) => x.u)); } /* lần đầu: không ghi lịch sử từng mục, trước đó kho trống */ else await apDung(c, doi_, id, 'nguon');
    }
    if (src.length) await c.query('insert into app_content_src (u, bam, file, moi) select * from json_to_recordset($1) as x(u text, bam text, file text, moi boolean) on conflict (u) do update set bam = excluded.bam, file = excluded.file, moi = excluded.moi, at = now()', [dong(src)]);
    return { id, dau, doi: doi_.map((x) => x.u), giu, giong, tong: Object.keys(M).length };
  });
}
export const boKhoKhoiBlob = (v: any) => { const r = { ...v }; KHOA_KHO.forEach((k) => { delete r[k]; }); if (r._mv) { r._mv = { ...r._mv }; KHOA_KHO.forEach((k) => { delete r._mv[k]; }); } return r; };
export { bamChu };
