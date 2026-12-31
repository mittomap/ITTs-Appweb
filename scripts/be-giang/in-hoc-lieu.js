/* In một bài TOEIC thành bản chữ cho Academic duyệt: đủ mọi câu, ghi rõ chỗ nào hiện sẵn, chỗ nào ẩn. Đọc thẳng từ dữ liệu bài và kịch bản video nên luôn khớp app.
   Chạy: node scripts/be-giang/in-hoc-lieu.js <file dữ liệu> <mã khóa> <mã bài> <kịch bản, nhiều video thì cách nhau dấu phẩy> <file .md ra>   rồi: pandoc ra.md -o ra.docx */
const fs = require('fs'), path = require('path'), goc = path.join(__dirname, '../..');
const [, , DL, KHOA, BAI, KB, RA] = process.argv, A = {}; new Function('window', fs.readFileSync(path.join(goc, DL), 'utf8'))({ App: A });
const S = A.COURSE_SESSIONS[KHOA].find((x) => x.id === BAI), L = [], p = (x) => L.push(x, ''), LET = 'ABCDEFGH';
const e = (s) => String(s == null ? '' : s).replace(/([\\*_#|<>~`[\]])/g, '\\$1').replace(/\n/g, '  \n'), dong = (nh, t) => t && p(`**${nh}:** ${e(t)}`);
const o = (s) => e(String(s).replace(/\{\{(\d+)\}\}/g, '…………'));
function cau(q, sau) {
  const an = [];
  dong('Đề bài', q.p || q.instr); if (q.p && q.instr) p(e(q.instr));
  if (q.sit) p(e(q.sit));
  const doan = q.passage || (q.kind === 'passage' ? q : null); if (doan) { p(`*${e(doan.title)}*`); doan.text.forEach((t) => { const L = String(t).split('\n'), B = L.filter((l) => /^\|.*\|$/.test(l)), C = L.filter((l) => !/^\|.*\|$/.test(l)); if (C.length) p(e(C.join('\n'))); if (B.length) p([B[0], '|' + ' --- |'.repeat(B[0].split('|').length - 2), ...B.slice(1)].join('\n')); }); }
  (q.alt || []).forEach((t) => dong('Mô tả ảnh', t));
  if (q.audio) p(`**File nghe:** ${e(path.basename(q.audio))}, nghe lại được, có chỉnh tốc độ`);
  if (q.kind === 'cards') q.items.forEach((x) => p(`- **${e(x[0])}** ${e(x[4])}. ${e(x[2])}  \n  Ẩn, bấm thẻ mới hiện: ${e(x[1])}`));
  if (q.s) p(o(q.s)); if (['pic', 'speak'].includes(q.kind)) p(e(q.q));
  if (q.prep || q.lim) p(`**Giờ:** ${q.prep ? `chuẩn bị ${q.prep} giây, ` : ''}nói ${q.lim} giây${q.thi ? '. Không có chỗ soạn trước' : ''}`);
  if (q.kind === 'theory') { p(e(q.title)); q.rows.forEach((r) => p(`- ${e(r.join(': '))}`)); dong('Ví dụ', q.note); }
  if (q.opts) q.opts.forEach((t, i) => p(`- ${LET[i]}. ${e(t)}`));
  if (q.pairs) { p(q.pairs.map((x) => e(x[0])).join(' · ')); p('Vế ghép, xếp lẫn: ' + q.ro.map((i) => e(q.pairs[i][1])).join(' · ')); an.push('Đáp án: ' + q.pairs.map((x) => x.join(' = ')).join('; ')); }
  if (q.groups) { p('Nhóm: ' + q.groups.map((g) => e(g[0])).join(' · ')); p('Thẻ: ' + q.groups.flatMap((g) => g[1]).sort().map(e).join(' · ')); an.push('Đáp án: ' + q.groups.map((g) => g[0] + ': ' + g[1].join(' / ')).join('. ')); }
  if (q.blanks) { const ds = q.blanks.flatMap((b) => [b[0], ...(b[2] || [])]); if (q.blanks.some((b) => (b[2] || []).length)) p('Ô chữ: ' + ds.sort().map(e).join(' · ')); an.push('Đáp án: ' + q.blanks.map((b, i) => (q.blanks.length > 1 ? i + 1 + '. ' : '') + b[0] + ((b[1] || []).length ? ` (nhận thêm: ${b[1].join(', ')})` : '')).join('; ')); }
  if (typeof q.a === 'number') an.push(`Đáp án: ${LET[q.a]}`); if (typeof q.a === 'string') an.push(`Đáp án: ${q.a}${(q.acc || []).length ? ` (nhận thêm: ${q.acc.join('; ')})` : ''}`);
  (q.boxes || []).forEach((b) => { p(`- Ô viết “${e(b[0])}”${b[1] ? `. Mở đầu: ${e(b[1])}` : ''}`); an.push(`Câu mẫu, ${b[0]}: ${b[4]}`); });
  if (q.hints) q.hints.forEach((t) => p(`- ${e(t)}`));
  const vt = !['pic', 'mw', 'speak'].includes(q.kind); (q.goiY || []).forEach((t, i) => p(`**Ẩn, gợi ý ${i + 1}${vt ? ' \\[viết thêm, chờ duyệt\\]' : ''}:** ${e(t)}`));
  if ((q.checks || []).length) p(`**${q.ck1 ? 'Tự chấm, chọn một mức' : 'Tự chấm'}:** ${q.checks.map(e).join(' · ')}`);
  if (q.sample) an.push('Bài mẫu: ' + q.sample); if (q.mau) an.push('Nghe bài mẫu: ' + path.basename(q.mau)); if (q.script) an.push('Lời file nghe: ' + q.script);
  if (q.ex) an.push('Giải thích: ' + (q.bs ? q.ex.replace(q.bs, `[viết thêm, chờ duyệt: ${q.bs}]`) : q.ex));
  an.forEach((t) => p(`**Ẩn, hiện sau khi ${sau || 'làm xong'}:** ${e(t)}`));
  tuongTu(q.tt);
}
/* Câu tương tự: chỉ người làm sai mới gặp */
function tuongTu(ds) { (ds || []).forEach((k, i) => { p(`**Ẩn, câu tương tự ${i + 1} \\[viết thêm, chờ duyệt\\], chỉ hiện khi làm sai:** ${e(k.p)}`); if (k.audio) p(`Lời file nghe: ${e(k.script)}`); if (k.s) p(o(k.s)); if (k.opts) p(k.opts.map((t, j) => `${LET[j]}. ${e(t)}`).join('  \n')); const b = (k.blanks || [])[0], them = b ? b[1] : k.acc || []; p(`Đáp án: ${e(b ? b[0] : typeof k.a === 'number' ? LET[k.a] : k.a)}${them.length ? ` (nhận thêm: ${e(them.join(b ? ', ' : '; '))})` : ''}. ${e(k.ex)}`); }); }
function video(q) {
  const kb = {}; let k = null; KB.split(',').map((f) => fs.readFileSync(path.join(goc, f), 'utf8')).join('\n').split('\n').forEach((d) => { const m = /^== (\w+)/.exec(d); if (m) return (kb[k = m[1]] = []); if (!k || /^(cảnh|hình|tranh|soi|chỉ)/.test(d) || !d.trim()) return; kb[k].push(d.replace(/\{\w:([^}]*)\}/g, '$1').replace(/\[\[|\]\]/g, '').replace(/^\+[vx]? ?/, 'Trên bảng: ').replace(/^bảng:/, 'Bảng:').replace(/^đề:.*/, 'Hiện trang đề thi, phóng to phần đang giảng').replace(/^tô:/, 'Tô màu trên đề:')); });
  const re = new Set(q.segs.flatMap((s) => [s.goOk, s.goNo, ...(s.goBy || [])]).filter(Boolean)); q.segs.forEach((s) => { const nh = re.has(s.id); p(`#### ${nh ? 'Nhánh giảng lại' : 'Đoạn ' + s.id.slice(1)}: ${e(s.name)}`); if (nh) p('Chỉ hiện sau khi học viên trả lời, theo đúng đáp án đã chọn.');
    (kb[s.id] || []).forEach((d) => { const m = /^(cam|đào|dâu)[^:]*:\s*(.*)$/.exec(d); p(m ? `Bé ${m[1][0].toUpperCase() + m[1].slice(1)}: ${e(m[2].replace(' = ', ' Phụ đề: '))}` : `- ${e(d)}`); }); if (s.ask) { p('**Video dừng, hỏi:**'); cau(s.ask, 'trả lời'); tuongTu(s.tt); } });
}
p(`Đủ nội dung phần đã chuyển thành bài học trên app. Chỗ không ghi “Ẩn” là hiện sẵn. Chỗ [viết thêm, chờ duyệt] không có trong handout. Đáp án “nhận thêm” gồm cả từ handout cho phép và từ thêm để không chấm oan, cũng cần duyệt.`);
S.parts.forEach((P, i) => { p(`## Phần ${i + 1}. ${e(P.title)} (${P.mins} phút)`); (P.tips || []).forEach((t) => dong('Mẹo', t)); P.pages.forEach((q, j) => { dong('Lời dẫn vào mảng mới', q.noi); if (q.kind === 'tvideo') { dong('Đề bài', q.instr); return video(q); } p(`### Câu ${j + 1}. ${e(q.ma || '')}`); cau(q); }); if (P.het) dong('Ẩn, hiện ở màn hết phần', P.het.join(' ').trim() + (P.het[1] ? ' (câu “Tiếp theo” chỉ hiện khi làm đạt)' : '')); });
p('## Cuối bài'); S.docs.forEach((d) => p(`**Tài liệu:** ${e(d.name)}. ${e(d.note)}`)); S.tasks.forEach((t) => p(`**Bài thầy giao, có người chấm:** ${e(t.name)}. ${e(t.text)}`)); p('**Tự đánh giá, chưa đạt thì hiện chỗ cần ôn:**'); S.self.forEach((x) => p(`- ${e(x[0])} Chưa được thì: ${e(x[1])}`));
fs.writeFileSync(RA, L.join('\n')); console.log(RA, L.length);
