/* Sơ đồ database cho người đọc: docs/so-do-database/index.html (mở thẳng bằng trình duyệt).
   npm run so-do              đọc cấu trúc bảng và bài học trong database, ghép với lời mô tả ở docs/so-do-database/mo-ta.mjs và vì sao có từng cột ở vi-sao.mjs, viết docs/so-do-database/du-lieu.js
   npm run so-do -- --kiem    chỉ kiểm: bảng, cột, trường trong bài học và đề, mục nội dung nào chưa có lời mô tả, kiểu nào ghi sai, file du-lieu.js có cũ không (thoát 1 nếu có); npm run kiem-so-do dựng database trống rồi kiểm
   Cần URL_DATABASE (hoặc TEST_DATABASE_URL) trỏ tới database đã nâng cấp và nạp bài (npm run tao-bang, npm run bai -- nap). Chỉ đọc, không ghi gì vào database.
   Phần dữ liệu học viên, máy chủ (tiến độ, đơn, Mentor...) không đọc từ database thật: lời mô tả viết tay theo code. */
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import pg from 'pg';
import { GOC, sslDb, urlDb } from './env.mjs';

const R = path.resolve(GOC, '..'), RA = path.join(R, 'docs/so-do-database'), KIEM = process.argv.includes('--kiem'), U = urlDb() || process.env.TEST_DATABASE_URL || '';
if (!U) { console.error('✗ Chưa đặt URL_DATABASE'); process.exit(1); }
const M = await import(pathToFileURL(path.join(RA, 'mo-ta.mjs')).href), V = await import(pathToFileURL(path.join(RA, 'vi-sao.mjs')).href), LOI = [], loi = (s) => { if (!LOI.includes(s)) LOI.push(s); };
const c = new pg.Client({ connectionString: U, ssl: sslDb(U) }); await c.connect(); await c.query('set default_transaction_read_only = on');
const hoi = async (s) => (await c.query(s)).rows;

/* ---------- Bảng, cột, khóa ---------- */
const COT = await hoi(`select r.relname t, a.attname c, format_type(a.atttypid, a.atttypmod) k, not a.attnotnull nul, coalesce(pg_get_expr(d.adbin, d.adrelid), '') md, a.attidentity <> '' tu, a.attgenerated <> '' sinh, col_description(r.oid, a.attnum) ct
  from pg_class r join pg_attribute a on a.attrelid = r.oid and a.attnum > 0 and not a.attisdropped left join pg_attrdef d on d.adrelid = r.oid and d.adnum = a.attnum
  where r.relnamespace = 'public'::regnamespace and r.relkind = 'r' order by 1, not exists (select 1 from pg_constraint k where k.conrelid = r.oid and k.contype = 'p' and a.attnum = any(k.conkey)), a.attnum`);
const RANG = await hoi(`select r.relname t, o.contype l, pg_get_constraintdef(o.oid) d, f.relname toi, (select array_agg(a.attname::text order by k.n) from unnest(o.conkey) with ordinality k(i, n) join pg_attribute a on a.attrelid = o.conrelid and a.attnum = k.i) cot,
  (select array_agg(a.attname::text order by k.n) from unnest(o.confkey) with ordinality k(i, n) join pg_attribute a on a.attrelid = o.confrelid and a.attnum = k.i) cotToi
  from pg_constraint o join pg_class r on r.oid = o.conrelid left join pg_class f on f.oid = o.confrelid where r.relnamespace = 'public'::regnamespace and o.contype in ('p', 'f', 'c', 'u') order by 1, 2, o.conname`);
const CHIMUC = await hoi(`select tablename t, indexname n, indexdef d from pg_indexes where schemaname = 'public' and indexname !~ '_pkey$' order by 1, 2`);
const GON = { 'timestamp with time zone': 'timestamptz', integer: 'int' }, bangDb = [...new Set(COT.map((x) => x.t))];
for (const t of bangDb) if (!V.KHOA[t]) loi(`bảng ${t} chưa ghi vì sao chọn khóa chính (vi-sao.mjs)`);
for (const [t, B] of Object.entries(V.VI_SAO)) for (const k of Object.keys(B)) if (!COT.some((x) => x.t === t && x.c === k)) loi(`vi-sao.mjs có cột ${t}.${k} nhưng database không có`);
for (const k of Object.keys(V.CO)) if (!COT.some((x) => x.t + '.' + x.c === k)) loi(`vi-sao.mjs đánh dấu ${k} nhưng database không có`);
for (const t of bangDb) if (!M.BANG[t]) loi(`bảng ${t} chưa có lời mô tả`);
for (const t of Object.keys(M.BANG)) if (!bangDb.includes(t)) loi(`mô tả bảng ${t} nhưng database không có`);
for (const t of bangDb) if (M.NHOM.filter((g) => g.bang.includes(t)).length !== 1) loi(`bảng ${t} chưa xếp vào đúng một nhóm`);
const bang = Object.fromEntries(bangDb.map((t) => {
  const B0 = M.BANG[t] || { cot: {} }, B = B0.cot ? B0 : { ...B0, cot: Object.fromEntries(COT.filter((x) => x.t === t).map((x) => [x.c, x.ct])) }, ra = RANG.filter((x) => x.t === t), pk = (ra.find((x) => x.l === 'p') || {}).cot || [], fk = ra.filter((x) => x.l === 'f'), L = COT.filter((x) => x.t === t);
  for (const x of L) { if (!B.cot[x.c]) loi(`cột ${t}.${x.c} chưa có lời mô tả`); if (!V.VI_SAO[t]?.[x.c]) loi(`cột ${t}.${x.c} chưa ghi vì sao cần (vi-sao.mjs)`); if (!x.ct) loi(`cột ${t}.${x.c} chưa có comment on trong bang/*.sql`); }
  for (const k of Object.keys(B.cot)) if (!L.some((x) => x.c === k)) loi(`mô tả cột ${t}.${k} nhưng database không có`);
  return [t, { ten: B.ten, mo: B.mo, ...((M.CHO_DUYET || []).includes(t) ? { duyet: 1 } : {}), vk: V.KHOA[t], cot: L.map((x) => { const f = fk.find((y) => y.cot.includes(x.c)); return { c: x.c, k: GON[x.k] || x.k, nul: x.nul, md: x.tu ? 'tự tăng' : x.sinh ? 'tính từ name' : x.md.replace(/::[\w ]+(\[\])?/g, ''), pk: pk.includes(x.c), ...(f ? { fk: f.toi + '.' + f.cottoi[f.cot.indexOf(x.c)] } : {}), mo: B.cot[x.c], vs: V.VI_SAO[t]?.[x.c], ...(V.CO[t + '.' + x.c] ? { co: V.CO[t + '.' + x.c] } : {}) }; }),
    rang: ra.filter((x) => x.l === 'c' || x.l === 'u').map((x) => x.d), chimuc: CHIMUC.filter((x) => x.t === t).map((x) => x.d.replace(/^CREATE /, '').replace(/ON public\.\w+ USING btree /, '').replace('INDEX ', '')) }];
}));
/* Cột, bảng thêm ở file nâng cấp mới hơn bản trên Vercel: đánh dấu chua; thêm ở lần đồng bộ gần nhất: vua */
for (const f of readdirSync(path.join(GOC, 'bang')).filter((x) => +x.slice(0, 3) > M.LAN_CUOI.tu)) { const DAU = +f.slice(0, 3) > M.TREN_VERCEL ? 'chua' : 'vua', s = readFileSync(path.join(GOC, 'bang', f), 'utf8');
  for (const m of s.matchAll(/alter table (\w+) ([^;]+)/gi)) for (const c of m[2].matchAll(/add column (?:if not exists )?(\w+)/gi)) { const x = bang[m[1]]?.cot.find((y) => y.c === c[1]); if (x) x[DAU] = 1; }
  for (const m of s.matchAll(/create table (?:if not exists )?(\w+)/gi)) if (bang[m[1]]) bang[m[1]].cot.forEach((x) => { x[DAU] = 1; }); }
const lien = [...RANG.filter((x) => x.l === 'f').map((x) => ({ tu: x.t, cot: x.cot.join(', '), toi: x.toi, cotToi: x.cottoi.join(', '), that: 1, xoa: /ON DELETE CASCADE/.test(x.d) ? 1 : 0, ...(/ON DELETE SET NULL/.test(x.d) ? { trong: 1 } : {}) })), ...M.LIEN.map(([a, b, y, nh]) => { const [t, k] = a.split('.'), [t2, k2] = b.split('.'); for (const [p, q] of [[t, k], [t2, k2]]) if (!COT.some((x) => x.t === p && x.c === q)) loi(`liên hệ trỏ tới cột không có: ${p}.${q}`); return { tu: t, cot: k, toi: t2, cotToi: k2, y, ...(nh ? { nh } : {}) }; })];

/* ---------- Trường trong cột JSON: đối chiếu lời mô tả với dữ liệu thật ---------- */
const doan = (p) => p.replace(/\[\]/g, '.[]').split('.').filter(Boolean);
function cay(L) { /* các dòng mô tả → cây */
  const g = { con: {} };
  for (const d of L) { if (d[0] === '#') continue; const [p, k] = d.split(' | '), i = p.lastIndexOf('.', p.indexOf(',') < 0 ? undefined : p.indexOf(',')) + 1;
    for (const q of p.includes(', ') ? p.slice(i).split(', ').map((x) => p.slice(0, i) + x) : [p]) { let n = g; for (const s of doan(q)) n = n.con[s] = n.con[s] || { con: {} }; n.k = k; } }
  return g;
}
const loai = (x) => (x === null ? 'trống' : Array.isArray(x) ? '[' : typeof x === 'object' ? '{' : typeof x === 'string' ? 'chữ' : typeof x === 'number' ? 'số' : 'đúng/sai');
const hopKieu = (k, l) => k.split(' hoặc ').some((x) => (l === '[' ? /\[|^danh sách/.test(x) : l === '{' ? /^(\{.*\}|object|như)/.test(x) && !x.endsWith('[]') : x.replace(/,.*| JSON$/, '') === l || (/^như/.test(x))) || (l !== '[' && l !== '{' && /^số, |^chữ, /.test(x) && x.startsWith(l)));
function soi(n, x, ten, p = '') {
  const l = loai(x); if (n.k && !hopKieu(n.k, l) && !(l === 'trống')) loi(`${ten}: ${p || '(gốc)'} ghi kiểu "${n.k}" nhưng dữ liệu là ${l === '[' ? 'danh sách' : l === '{' ? 'object' : l}`);
  const co = Object.keys(n.con).length;
  if (l === '[') { if (n.con['[]']) x.forEach((y) => soi(n.con['[]'], y, ten, p + '[]')); else if (co) x.forEach((y) => soi({ con: n.con }, y, ten, p + '[]')); }
  else if (l === '{') { const tu = Object.keys(n.con).find((s) => s[0] === '{'); for (const s of Object.keys(x)) { const m = n.con[s] || (tu && n.con[tu]); if (m) soi(m, x[s], ten, p ? p + '.' + s : s); else if (co || !p) loi(`${ten}: trường ${p ? p + '.' : ''}${s} chưa có lời mô tả`); else if (/^object/.test(n.k || '')) loi(`${ten}: ${p} có trường ${s} chưa có lời mô tả`); } }
}
const J = M.JSON_, C = Object.fromEntries(M.DANG.map((x) => [x.id, { ...x, g: cay(x.cay), n: 0 }])), G = (k) => cay(J[k].cay);
for (const [t, k] of [['courses', 'courses.data'], ['lessons', 'lessons.data'], ['lesson_parts', 'lesson_parts.data']]) { const g = G(k), L = await hoi(`select data from ${t}`); J[k].n = L.length; if (!L.length) loi(`${t} trống: nạp bài trước (npm run bai -- nap)`); L.forEach((x) => soi(g, x.data, k)); }
/* Sáu bảng đề: mỗi cột json một mục mô tả <bảng>.<cột>. extra có dữ liệu tức là đề có trường chưa có cột */
const BANG_DE = M.NHOM.find((x) => x.id === 'de').bang;
for (const t of BANG_DE) for (const { c: cot } of COT.filter((x) => x.t === t && x.k === 'json')) {
  const L = await hoi(`select ${cot} v from ${t} where ${cot} is not null`), k = t + '.' + cot;
  if (cot === 'extra') { L.forEach((x) => loi(`${t}: trường ${Object.keys(x.v).join(', ')} chưa có cột riêng (thêm vào next/lib/may-chu/de-thi.ts và một phiên bản database mới)`)); continue; }
  if (!J[k]) { loi(`cột ${k} chưa mô tả trong mo-ta.mjs`); continue; } J[k].n = L.length; const g = G(k); L.forEach((x) => soi(g, x.v, k)); }
for (const r of await hoi('select question_type kind, data from questions')) { const m = C[r.kind]; if (!m) { loi(`dạng câu ${r.kind} chưa có lời mô tả`); continue; } m.n++; if (Array.isArray(r.data)) loi(`${m.id}: có câu là danh sách mà chưa mô tả`); else soi(m.g, r.data, m.id); }

/* ---------- 3 kho đề ---------- */
const kho = {};
for (const e of ['VSTEP', 'APTIS', 'TOEIC']) for (const x of await hoi(`select '${e}' exam, t.test_type loai, t.skill, count(distinct t.id)::int de, count(q.id)::int cau from ${e.toLowerCase()}_tests t left join ${e.toLowerCase()}_questions q on q.test_id = t.id group by 2, 3 order by 2, 4 desc`)) {
  const k = kho[x.exam] = kho[x.exam] || { de: 0, cau: 0, thi: 0, cauThi: 0, kn: [] }; if (x.loai === 'de') { k.de += x.de; k.cau += x.cau; k.kn.push([x.skill, x.de, x.cau]); } else { k.thi += x.de; k.cauThi += x.cau; } }
const dem = (await hoi(`select (select count(*) from courses)::int khoa, (select count(*) from lessons)::int bai, (select count(*) from lesson_parts)::int phan, (select count(*) from questions)::int cauBai, (select count(*) from vstep_questions)::int + (select count(*) from aptis_questions)::int + (select count(*) from toeic_questions)::int cauDe, (select count(*) from migrations.pgmigrations)::int pb`))[0];
await c.end();

/* ---------- Nội dung sửa ở admin: kiểu và giá trị mặc định lấy từ mã nguồn ---------- */
const { napApp } = createRequire(import.meta.url)('../../test/nap.cjs'), A = napApp().App, KHO = ['COURSES', 'COURSE_INFO', 'SYLLABUS', 'VSTEP_SESSIONS', 'COURSE_SESSIONS', 'PRACTICE', 'MOCKS'], nd = [], AN = /^(api|accountNo|code)$/, che = (k, v) => (AN.test(k) || /(\+84|\b0)\d[\d .]{7,}|@\w|https?:/.test(v) ? '(không hiện ở đây)' : v);
const kj = (x) => { const l = loai(x); return l === '[' ? (x.length ? [...new Set(x.map(kj))].slice(0, 2).join(' hoặc ') + '[]' : 'danh sách') : l === '{' ? 'object' : l; }, laO = (x) => loai(x) === '{';
function trai(x, y, p, ra) { /* x: giá trị; y: nghĩa theo tên trường */
  if (Array.isArray(x)) { const o = x.filter(laO); if (o.length) trai(Object.assign({}, ...o.slice().reverse()), y, p + '[]', ra); return; }
  if (!laO(x)) return;
  const K = Object.keys(x), v = K.map((k) => x[k]), chu = v.every((z) => typeof z === 'string');
  if (chu && K.length > 7 && !K.every((k) => y[k])) { const dai = v.join('').length / K.length > 11; ra.push({ p: (p ? p + '.' : '') + '{tên}', k: 'chữ', y: `${K.length} mục`, ...(dai ? { ds: K.map((k) => [k, che(k, x[k])]) } : { md: K.slice(0, 4).map((k) => k + ': ' + che(k, x[k])).join(', ') + '...' }) }); return; }
  if (K.length > 1 && !K.some((k) => y[k]) && (v.every(laO) || v.every(Array.isArray))) { const q = (p ? p + '.' : '') + '{tên}'; ra.push({ p: q, k: kj(v[0]), y: K.slice(0, 6).join(', ') + (K.length > 6 ? '...' : '') }); trai(v.every(laO) ? Object.assign({}, ...v.slice().reverse()) : [].concat(...v), y, q, ra); return; }
  for (const k of K) { const z = x[k], q = p ? p + '.' + k : k, l = loai(z), don = l !== '[' && l !== '{'; ra.push({ p: q, k: kj(z), y: y[k] || '', ...(don && z !== '' && z !== null ? { md: che(k, String(z)) } : l === '[' && z.length && z.every((u) => !laO(u) && !Array.isArray(u)) ? { md: che(k, z.join(', ')) } : {}) }); trai(z, y, q, ra); }
}
for (const k of A.CONTENT_KEYS) { if (KHO.includes(k)) continue; const m = M.ND[k]; if (!m) { loi(`mục nội dung ${k} chưa có lời mô tả`); continue; } const x = A[k], ra = []; if (x === undefined) { nd.push({ id: k, nhom: m[0], ten: m[1], k: '', cay: [] }); continue; }
  const v = JSON.parse(JSON.stringify(x)), n0 = LOI.length; trai(v, m[2] || {}, '', ra); for (const [p, t, y] of M.ND_THEM[k] || []) { const c0 = ra.find((r) => r.p === p); if (c0) { c0.y = y; if (t) c0.k = t; } else if (!t) loi(`nội dung ${p}: có trong ND_THEM nhưng mặc định không có`); else { const cha = p.replace(/(\[\])?\.?[^.]*$/, ''), i = ra.findLastIndex((r) => r.p === cha || (cha && r.p.startsWith(cha))); ra.splice(i < 0 ? ra.length : i + 1, 0, { p, k: t, y }); } }
  ra.forEach((r) => { if (!r.y && !r.ds) loi(`nội dung ${r.p}: trường chưa có lời mô tả`); });
  for (let i = n0; i < LOI.length; i++) LOI[i] = LOI[i].replace('nội dung ', `nội dung ${k}.`); nd.push({ id: k, nhom: m[0], ten: m[1], k: kj(v), ...(typeof v !== 'object' ? { md: String(v) } : {}), cay: ra }); }
for (const k of Object.keys(M.ND)) if (!A.CONTENT_KEYS.includes(k)) loi(`mô tả mục nội dung ${k} nhưng app không có`);

/* ---------- Viết ra ---------- */
const TU = { 'chữ': 'string', 'số': 'number', 'đúng/sai': 'boolean', 'trống': 'null', 'danh sách': 'array', 'chữ JSON': 'string (JSON)' };
const kieu = (k) => String(k || '').split(/(\[\]|[[\]{}|():,]| hoặc )/).map((s) => (s === ' hoặc ' ? ' | ' : TU[s.trim()] ? s.replace(s.trim(), TU[s.trim()]) : s)).join('').replace(/^(string|number)(\[\])?, ([^,|[\]]+)/, '$1$2 ($3)');
const dong = (L) => L.map((d) => { if (d[0] === '#') return { g: d.slice(2) }; const [p, k, y] = d.split(' | '); return { p, k: kieu(k), y }; });
const json = Object.entries(J).map(([id, j]) => ({ id, ten: j.ten, o: j.o || '', mo: j.mo || '', n: j.n, bang: j.bang || [id, j.o || ''].map((x) => x.split('.')[0]).find((x) => bangDb.includes(x)) || 'learning_records', cay: dong(j.cay) }));
const cau = Object.values(C).map(({ id, ten, mo, o, kieu: k, cay: L, n }) => ({ id, ten, mo: mo || '', o: o || '', k: k ? kieu(k) : '', n, cay: dong(L) }));
const D = { pb: dem.pb, vc: M.TREN_VERCEL, lan: M.LAN_CUOI, dem, nhom: M.NHOM, bang, lien, kho, json, cau, nd: nd.map((x) => ({ ...x, k: kieu(x.k), cay: x.cay.map((y) => ({ ...y, k: kieu(y.k) })) })), may: M.TREN_MAY, ban: V.BAN };
const chu = '/* SINH RA bởi next/scripts/so-do.mjs (cd next && npm run so-do). Sửa lời mô tả ở mo-ta.mjs, không sửa file này */\nwindow.SO_DO = {\n' + Object.entries(D).map(([k, v]) => `${JSON.stringify(k)}: ${Array.isArray(v) && v.length ? '[\n' + v.map((x) => JSON.stringify(x)).join(',\n') + '\n]' : JSON.stringify(v)}`).join(',\n') + '\n};\n';
const file = path.join(RA, 'du-lieu.js'), cu = existsSync(file) ? readFileSync(file, 'utf8') : '';
if (KIEM) { if (readdirSync(path.join(GOC, 'bang')).filter((x) => x.endsWith('.sql')).length !== dem.pb) loi('database thử chưa ở phiên bản mới nhất'); const goc = (x) => JSON.stringify([x.pb, x.nhom, x.bang, x.lien, x.json.map(({ n, ...y }) => y), x.cau.map(({ n, ...y }) => y), x.may, x.ban]); /* số đề, số câu đổi theo OLMS mỗi sáng nên không tính là cũ */
  if (!cu || goc(JSON.parse(cu.slice(cu.indexOf('{'), cu.lastIndexOf('}') + 1))) !== goc(JSON.parse(JSON.stringify(D)))) loi('docs/so-do-database/du-lieu.js đã cũ: chạy npm run so-do rồi đẩy lên'); } else writeFileSync(file, chu);
/* Cả cấu trúc hiện tại ở dạng SQL, mỗi bảng, mỗi cột một dòng chú thích: đọc một file thay cho lần lượt các file nâng cấp trong next/bang */
const rong = (L) => { const w = L[0].map((_, i) => Math.max(...L.map((x) => x[i].length))); return L.map((x) => x.map((y, i) => (i === x.length - 1 ? y : y.padEnd(w[i]))).join(' ')); };
const sql = `-- SINH RA bởi next/scripts/so-do.mjs (cd next && npm run so-do), không sửa tay, không chạy file này. Muốn đổi bảng thì thêm file trong next/bang.
-- Database app The Tutors, phiên bản ${dem.pb}: ${bangDb.length} bảng, ${COT.length} cột. Dấu ràng buộc: PK khóa chính, FK khóa ngoại.\n` + M.NHOM.map((g) => `\n-- ==================== ${g.ten} ====================\n-- ${g.mo}\n` + g.bang.filter((t) => bang[t]).map((t) => { const B = bang[t], L = B.cot, R = RANG.filter((x) => x.t === t).map((x) => x.d), het = L.length + R.length;
  const cot = rong(L.map((x, i) => { const k = COT.find((y) => y.t === t && y.c === x.c); return [x.c, x.k + (k.sinh ? ` generated always as (${k.md}) stored` : k.tu ? ' generated always as identity' : (x.nul ? '' : ' not null') + (k.md ? ' default ' + k.md.replace(/::(text|json|text\[\]|"char")$/, '') : '')) + (i + 1 < het ? ',' : ''), '-- ' + (x.pk ? 'PK. ' : '') + (x.fk ? 'FK. ' : '') + x.mo]; }));
  return `\n-- ${B.ten}. ${B.mo}\ncreate table ${t} (\n${[...cot, ...R.map((x, i) => x + (i + 1 < R.length ? ',' : ''))].map((x) => '  ' + x).join('\n')}\n);\n` + CHIMUC.filter((x) => x.t === t && !RANG.some((y) => y.l === 'u' && x.n.endsWith('_key') && y.t === t && x.d.endsWith(`(${y.cot.join(', ')})`))).map((x) => x.d.replace(/ON public\./, 'on ').replace(/^CREATE /, 'create ').replace('UNIQUE INDEX', 'unique index').replace('INDEX', 'index').replace(' USING btree', '') + ';\n').join(''); }).join('')).join('');
{ const ve = readFileSync(path.join(RA, 'index.html'), 'utf8').split('const T1 = ')[1].split('\n')[0]; Object.keys(bang).filter((t) => !ve.includes(`'${t}'`)).forEach((t) => loi(`bảng ${t} chưa có chỗ trên hình vẽ: thêm vào cột của nhóm ở docs/so-do-database/index.html, dòng const T1`)); }
const fSql = path.join(RA, 'cau-truc.sql'); if (!KIEM) writeFileSync(fSql, sql); else if (!existsSync(fSql) || readFileSync(fSql, 'utf8') !== sql) loi('docs/so-do-database/cau-truc.sql đã cũ: chạy npm run so-do rồi đẩy lên');
const dongDem = `${bangDb.length} bảng, ${COT.length} cột, ${json.reduce((a, x) => a + x.cay.filter((y) => y.p).length, 0) + cau.reduce((a, x) => a + x.cay.length, 0)} trường JSON, ${nd.length} mục nội dung`;
LOI.slice(0, 60).forEach((x) => console.log('✗', x)); if (LOI.length > 60) console.log(`… và ${LOI.length - 60} chỗ nữa`);
console.log(LOI.length ? `✗ Sơ đồ database: ${LOI.length} chỗ chưa khớp` : `✓ Sơ đồ database: ${dongDem}, đều có lời mô tả${KIEM ? '' : '. Đã viết ' + path.relative(R, file)}`); process.exit(LOI.length ? 1 : 0);
