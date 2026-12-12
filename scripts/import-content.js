#!/usr/bin/env node
/* Công cụ nội bộ: chuyển tài liệu anh gửi (Word .docx, Excel .xlsx, .csv/.tsv, .txt) thành câu hỏi đúng cấu trúc dữ liệu của app.
   Dùng chung bộ tách với ô "Dán nhanh" của trình soạn: src/admin/import-parse.js. Quy trình đầy đủ: docs/05-quy-trinh-nhap-tai-lieu.md

   Chạy:  node scripts/import-content.js <file> [--as page|pq|pql|p1|a2item|mq] [--out ket-qua.json] [--spec]
     <file> nhận .docx, .xlsx, .csv/.tsv (cột "Question template" như file mẫu --mau), .txt, .json (JSON backend theo đặc tả: question_type, payload, parent_id)
     --mau [file.csv]  ghi file mẫu nhập hàng loạt (đủ 12 Question template) rồi thoát
     --spec       in ra JSON theo đặc tả backend (question_type + payload, câu con có parent_id) thay vì dữ liệu app
     --as page    hoạt động trong buổi học (VSTEP_SESSIONS[..].parts[..].pages) — mặc định
     --as pq      câu đề luyện Đọc (PRACTICE[..].qs: {p, opts, a, ex})
     --as pql     câu đề luyện Nghe (PRACTICE[..].qs: {audio, p, opts, a, ex})
     --as p1      câu Nghe phần 1 đề thi thử ([audio, câu hỏi, phương án, đáp án, giải thích])
     --as mq      câu Đọc / Nghe phần 2-3 đề thi thử ([câu hỏi, phương án, đáp án, giải thích])
     --as a2item  câu nghe đề A2 ({audio, q, opts, a, ex})
   In ra: bảng soát (số câu, câu thiếu đáp án / phương án), kết quả KIỂM TRA ĐẦU RA và JSON để đưa vào dữ liệu (hoặc ghi ra --out).
   Mã thoát: 0 = mọi mục đúng cấu trúc; 2 = còn lỗi (liệt kê từng mục); 1 = không đọc được file. */
const fs = require('fs'), path = require('path');
const P = require('../src/admin/import-parse.js');
const QT = require('../src/js/qt.js');
const args = process.argv.slice(2), file = args.find((a) => !a.startsWith('--') && args[args.indexOf(a) - 1] !== '--as' && args[args.indexOf(a) - 1] !== '--out');
const opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
if (args.includes('--mau')) { const f = args[args.indexOf('--mau') + 1]; const o = f && !f.startsWith('--') ? f : 'mau-nhap-question-template.csv'; fs.writeFileSync(o, '\ufeff' + P.TEMPLATE_CSV); console.error('Đã ghi file mẫu ' + o); process.exit(0); }
if (!file) { console.error('Cách dùng: node scripts/import-content.js <file.docx|.xlsx|.csv|.txt> [--as page|pq|pql|p1|mq|a2item] [--out ket-qua.json]'); process.exit(1); }
const as = opt('as', 'page'), out = opt('out', null);
(async () => {
  const buf = fs.readFileSync(file), ab = buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.length), ext = path.extname(file).toLowerCase().slice(1);
  let items, spec = null;
  if (ext === 'json') { const j = JSON.parse(buf.toString('utf8').replace(/^\ufeff/, '')); spec = QT.fromSpecList(Array.isArray(j) ? j : j.questions || [j]); items = spec.map((x) => ({ t: x.kind, spec: x, p: x.p || x.s || x.title || '' })); }
  else if (ext === 'docx') items = P.parseText(await P.docxText(ab));
  else if (ext === 'xlsx') { const rows = await P.xlsxRows(ab); items = P.rowsToItems(rows); if (!items) throw new Error('Dòng đầu trang tính cần tên cột: Câu hỏi, A, B, C, D, Đáp án… hoặc Từ, Nghĩa'); }
  else { const t = buf.toString('utf8').replace(/^﻿/, ''); const rows = /\.(csv|tsv)$/.test(file) || t.split('\n')[0].includes('\t') ? P.csvRows(t) : null; items = (rows && rows.length > 1 && P.rowsToItems(rows)) || P.parseText(t); }
  const warn = (it) => (it.spec ? QT.err(it.spec).join(' · ') : as === 'page' && it.t !== 'card' ? QT.err(P.convert(it, 'page')).join(' · ') : it.t === 'card' ? (!it.w || !it.m ? 'thiếu từ hoặc nghĩa' : '') : it.t === 'type' ? (as !== 'page' ? 'chỗ này chỉ nhận trắc nghiệm' : !it.acc.length ? 'chưa có đáp án' : '') : it.opts.length < 2 ? 'cần ít nhất 2 phương án' : it.a < 0 ? 'chưa đánh dấu đáp án đúng' : '');
  console.error(`Tách được ${items.length} mục từ ${path.basename(file)} (dạng ${as}):`);
  items.forEach((it, i) => { const w = warn(it); console.error(`${String(i + 1).padStart(3)}. ${w ? '⚠ ' + w + ' · ' : ''}${(it.t === 'card' ? it.w + ' – ' + it.m : it.p || it.s || '').slice(0, 90)}`); });
  let data = items.filter((it) => as === 'page' || it.t === 'mc').map((it) => (it.spec ? it.spec : P.convert(it, as)));
  if (as === 'page') { const m = []; data.forEach((x) => { const l = m[m.length - 1]; if (x.kind === 'cards' && l && l.kind === 'cards') l.items.push(x.items[0]); else m.push(x); }); data = m; }
  /* Kiểm tra đầu ra đúng hình dạng dữ liệu app đọc (giống lỗi trình soạn báo) */
  const blank = (x) => x == null || !String(x).trim();
  const chk = (o, i) => { const e = [], opts = Array.isArray(o) ? (as === 'p1' ? o[2] : o[1]) : o.opts, a = Array.isArray(o) ? (as === 'p1' ? o[3] : o[2]) : o.a, q = Array.isArray(o) ? (as === 'p1' ? o[1] : o[0]) : (o.p != null ? o.p : o.q);
    if (o.kind === 'cards') { (o.items || []).forEach((w, k) => { if (blank(w[0]) || blank(w[1])) e.push('thẻ ' + (k + 1) + ' thiếu từ hoặc nghĩa'); }); return e.map((x) => `mục ${i + 1}: ${x}`); }
    if (as === 'page' && o.kind && o.kind !== 'mc') return QT.err(o).map((x) => `mục ${i + 1} (${QT.code(o.kind) || o.kind}): ${x}`);
    if (o.kind === 'type') { if (blank(o.a)) e.push('chưa có đáp án gõ'); if (blank(o.p) && blank(o.s)) e.push('thiếu câu hỏi'); return e.map((x) => `mục ${i + 1}: ${x}`); }
    if (blank(q) && !(o.kind === 'mc' && o.s)) e.push('thiếu câu hỏi');
    if (!Array.isArray(opts) || opts.filter((x) => !blank(x)).length < 2) e.push('cần ít nhất 2 phương án'); else if (opts.some(blank)) e.push('có phương án trống');
    if (!(Number.isInteger(a) && a >= 0 && Array.isArray(opts) && a < opts.length)) e.push('chưa có đáp án đúng');
    if ((as === 'p1' || as === 'pql' || as === 'a2item') && blank(Array.isArray(o) ? o[0] : o.audio)) e.push('thiếu lời đọc (đoạn nghe)');
    return e.map((x) => `mục ${i + 1}: ${x}`); };
  const errs = data.flatMap(chk);
  if (errs.length) { console.error('\nKIỂM TRA ĐẦU RA: ' + errs.length + ' lỗi'); errs.forEach((x) => console.error('  ✗ ' + x)); } else console.error('\nKIỂM TRA ĐẦU RA: đạt (' + data.length + ' mục đúng cấu trúc)');
  const json = JSON.stringify(args.includes('--spec') ? QT.toSpecList(data, path.basename(file, path.extname(file))) : data, null, 2);
  if (out) { fs.writeFileSync(out, json); console.error('Đã ghi ' + out); } else console.log(json);
  /* Mã thoát: 0 đạt, 2 còn lỗi (đối chiếu tài liệu để bổ sung, không tự đoán đáp án) */
  if (errs.length) process.exitCode = 2;
})().catch((e) => { console.error('Lỗi: ' + (e.message || e)); process.exit(1); });
