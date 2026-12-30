#!/usr/bin/env node
/* Kiểm tra nội dung buổi học của mọi khóa (chặt hơn luật chặn xuất bản của trình soạn).
   Nạp toàn bộ file dữ liệu theo đúng thứ tự trong dev.html, rồi soát:
   - VSTEP_SESSIONS (khóa chính) và COURSE_SESSIONS[mã khóa] (các khóa còn lại, nếu có)
   - mỗi buổi: mã buổi duy nhất toàn app, số buổi, tên, có phần, mỗi phần có hoạt động
   - mỗi hoạt động: đúng luật trình soạn (src/admin/studio.js pageErr) + đáp án trong phạm vi, phương án không trùng,
     tối đa 4 phương án, câu gõ có đáp án nằm trong danh sách chấp nhận, ô chữ ghép đúng thành đáp án, cặp nối đủ,
     tranh minh họa có trong bộ tranh, câu nghe có lời đọc, có giải thích
   Chạy: node scripts/check-sessions.js [mã khóa ...]   Mã thoát 0 = đạt, 2 = còn lỗi. */
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
global.window = { App: {}, addEventListener() {}, location: { hash: '', search: '' } };
global.localStorage = { getItem: () => null, setItem() {} };
global.document = { addEventListener() {}, querySelector: () => null, documentElement: { dataset: {} } };
const A = window.App; A.esc = (s) => String(s); A.views = {}; A.icon = new Proxy({}, { get: () => () => '' });
const files = JSON.parse(fs.readFileSync(path.join(root, 'src/thu-tu-ma.json'), 'utf8')).app.filter((f) => f.startsWith('src/js/data/'));
files.forEach((f) => require(path.join(root, f)));
try { require(path.join(root, 'src/js/art.js')); } catch (e) { /* art.js có thể cần DOM; bỏ qua */ }
try { require(path.join(root, 'src/js/art-toeic.js')); } catch (e) { /* như trên */ }
/* Question template theo tài liệu đặc tả: dạng mới soát bằng luật chung của src/js/qt.js; nội dung kiểu cũ còn được soát xem sau khi tự chuyển có hợp lệ không */
const QT = require(path.join(root, 'src/js/qt.js'));
const PICS = A.art ? Object.keys(A.art) : ['station', 'library', 'phone', 'shop', 'lantern', 'letter', 'garden', 'laptop', 'home', 'family', 'words'];
const norm = (x) => String(x).trim().toLowerCase().replace(/[’']/g, "'").replace(/[.?!,]/g, '').replace(/\s+/g, ' ');
const blank = (x) => x == null || !String(x).trim();
const argv = process.argv.slice(2), fi = argv.indexOf('--file');
const FILE = fi >= 0 ? argv[fi + 1] : null;
const only = argv.filter((a, i) => !a.startsWith('--') && argv[i - 1] !== '--file');
const errs = [], warns = [];
const ids = new Set();

/* Câu trả lời khác bị cắt đôi ở dấu phẩy lúc nhập từ giáo án ("Although it’s tiring" | "I like my job."): câu đúng bị chấm sai, nửa câu được chấm đúng (người duyệt bắt được 30/12/2026) */
const catPhay = (o, e) => {
  if (!o || typeof o !== 'object') return e;
  if (o.kind === 'fill') (o.blanks || []).forEach((b) => { const a = String(b[0]), L = Array.isArray(b[1]) ? b[1] : [], i = L.findIndex((x) => /^[A-Z]/.test(x) && !/[.?!…]$/.test(x) && x.split(' ').length > 1); if (/[.?!]$/.test(a) && a.split(' ').length > 3 && i >= 0 && /^([a-z]|I\b).*[.?!]$/.test(L[i + 1] || '')) e.push('câu trả lời khác bị cắt ở dấu phẩy: ' + L[i] + ' | ' + L[i + 1]); });
  Object.values(o).forEach((x) => catPhay(x, e)); return e;
};
function pageErr(pg, listen) {
  const e = [];
  if (!pg || !pg.kind) return ['hoạt động không có dạng'];
  const cp = catPhay(pg, []); if (cp.length) return cp;
  const K = pg.kind;
  if (QT.BY_CODE[K] || (QT.BY_K[K] && QT.owns(K))) return QT.err(QT.migrate(JSON.parse(JSON.stringify(pg))), { strict: true });
  if (K === 'type' || (K === 'mc' && pg.type === 'Đúng hay sai')) { const m = QT.migrate(JSON.parse(JSON.stringify(pg))); QT.err(m, { strict: true }).forEach((x) => e.push('sau khi tự chuyển sang ' + QT.code(m.kind) + ': ' + x)); }
  const choice = () => {
    const o = pg.opts || [];
    if (o.filter((x) => !blank(x)).length < 2) e.push('cần ít nhất 2 phương án');
    if (o.length > 4) e.push('tối đa 4 phương án (A–D)');
    if (o.some(blank)) e.push('có phương án để trống');
    if (!(Number.isInteger(pg.a) && pg.a >= 0 && pg.a < o.length)) e.push('đáp án ngoài phạm vi');
    if (new Set(o.map((x) => String(x).trim()[/viết HOA/.test(pg.p || '') ? 'normalize' : 'toLowerCase']())).size !== o.length) e.push('có phương án trùng nhau');
    if (blank(pg.ex)) e.push('thiếu giải thích');
  };
  if (!['cards', 'match', 'mc', 'dialogue', 'theory', 'type', 'order', 'speak', 'write'].includes(K)) return ['dạng hoạt động lạ: ' + K];
  if (K === 'cards') { if (!(pg.items || []).length) e.push('chưa có thẻ'); (pg.items || []).forEach((w, i) => { if (blank(w[0]) || blank(w[1])) e.push('thẻ ' + (i + 1) + ' thiếu từ/nghĩa'); if (blank(w[2])) e.push('thẻ ' + (i + 1) + ' thiếu câu ví dụ'); }); }
  if (K === 'match') {
    const p = pg.pairs || [];
    if (p.length < 2) e.push('cần ít nhất 2 cặp');
    p.forEach((x, i) => { if (blank(x[0]) || blank(x[1])) e.push('cặp ' + (i + 1) + ' trống'); });
    if (new Set(p.map((x) => norm(x[1]))).size !== p.length || new Set(p.map((x) => norm(x[0]))).size !== p.length) e.push('cặp nối bị trùng');
    const ro = pg.ro || [];
    if (ro.length !== p.length || [...ro].sort((a, b) => a - b).some((v, i) => v !== i)) e.push('ro phải là hoán vị 0..' + (p.length - 1));
    if (blank(pg.p)) e.push('thiếu câu lệnh p');
  }
  if (K === 'mc') { if (blank(pg.p)) e.push('chưa có câu hỏi'); choice(); if (pg.type === 'Đúng hay sai' && JSON.stringify(pg.opts) !== '["Đúng","Sai"]') e.push('Đúng hay sai cần opts ["Đúng","Sai"]'); }
  if (K === 'dialogue') { if (!(pg.lines || []).some((l) => !blank(l[1]))) e.push('chưa có lời thoại'); (pg.lines || []).forEach((l, i) => { if (blank(l[0]) || blank(l[1])) e.push('lời thoại ' + (i + 1) + ' thiếu người nói/câu'); }); if (blank(pg.p)) e.push('chưa có câu hỏi'); choice(); }
  if (K === 'theory') { if (!(pg.rows || []).length) e.push('bảng chưa có dòng'); if (!(pg.head || []).length) e.push('bảng chưa có tiêu đề cột'); (pg.rows || []).forEach((r, i) => { if (r.length !== (pg.head || []).length) e.push('dòng ' + (i + 1) + ' lệch số cột'); }); if (blank(pg.title)) e.push('thiếu tên bảng'); if (blank(pg.p)) e.push('chưa có câu kiểm tra'); choice(); }
  if (K === 'type') {
    if (blank(pg.p) && blank(pg.s)) e.push('chưa có câu hỏi');
    if (blank(pg.a)) e.push('chưa có đáp án');
    if (!Array.isArray(pg.acc) || !pg.acc.length) e.push('thiếu danh sách acc');
    else if (!pg.acc.some((x) => norm(x) === norm(pg.a))) e.push('đáp án a không nằm trong acc');
    if (blank(pg.ex)) e.push('thiếu giải thích');
  }
  if (K === 'order') {
    const b = pg.bank || [];
    if (b.length < 2) e.push('cần ít nhất 2 ô chữ');
    if (blank(pg.a)) e.push('thiếu câu đáp án');
    else { const x = norm(b.filter((w) => !(pg.dist || []).includes(w)).join(' ')) /* dist: ô thừa làm bẫy, không nằm trong đáp án */.split(' ').sort().join(' '), y = norm(pg.a).split(' ').sort().join(' '); if (x !== y) e.push('ô chữ không ghép được đúng thành đáp án'); }
    if (norm(b.join(' ')) === norm(pg.a)) e.push('ô chữ đang xếp sẵn đúng thứ tự (cần xáo)');
    if (blank(pg.ex)) e.push('thiếu giải thích');
  }
  if (K === 'speak') { if (blank(pg.q)) e.push('chưa có câu hỏi'); if (!(pg.lim > 0)) e.push('thiếu thời gian nói lim'); if (blank(pg.sample)) e.push('thiếu bài mẫu'); if (!(pg.checks || []).length) e.push('thiếu tiêu chí tự chấm'); }
  if (K === 'write') { if (blank(pg.prompt)) e.push('chưa có đề bài'); if (!(pg.min > 0)) e.push('thiếu số từ tối thiểu min'); if (blank(pg.sample)) e.push('thiếu bài mẫu'); if (!(pg.checks || []).length) e.push('thiếu tiêu chí tự chấm'); }
  if (pg.pic && !PICS.includes(pg.pic)) e.push('tranh "' + pg.pic + '" không có trong bộ tranh (' + PICS.join(', ') + ')');
  if (listen && !pg.doc /* doc: 1 = câu hỏi về cách làm bài Nghe, chỉ đọc chữ, không có tiếng */ && (K === 'mc') && blank(pg.audio) && blank(pg.passage && pg.passage.text)) e.push('câu nghe thiếu lời đọc (audio)');
  if (pg.passage && (!Array.isArray(pg.passage.text) || !pg.passage.text.length)) e.push('đoạn đọc passage.text phải là mảng đoạn');
  return e;
}
/* Buổi lấy từ OLMS (src: 'olms'): nội dung giữ nguyên như bên học thuật nhập, thiếu giải thích, bài mẫu, câu ví dụ chỉ nhắc chứ không chặn */
const SOFT = /thiếu giải thích|thiếu bài mẫu|thiếu câu ví dụ|tối đa 4 phương án|phương án trùng|cặp nối bị trùng|câu nghe thiếu lời đọc/;

function checkCourse(label, list) {
  if (!Array.isArray(list)) { errs.push(label + ': không phải danh sách buổi'); return 0; }
  let n = 0;
  list.forEach((S, si) => {
    const w = `${label} · Buổi ${S.no}`;
    if (blank(S.id)) errs.push(w + ': thiếu id'); else if (ids.has(S.id)) errs.push(w + ': id "' + S.id + '" bị trùng'); else ids.add(S.id);
    if (S.no !== (list[0].no || 1) + si) errs.push(w + ": số buổi phải là " + ((list[0].no || 1) + si));
    if (blank(S.title)) errs.push(w + ': thiếu tên buổi');
    if (!(S.mins > 0)) errs.push(w + ': thiếu mins');
    if (!(S.parts || []).length) errs.push(w + ': chưa có phần');
    (S.parts || []).forEach((P, pi) => {
      const wp = `${w} · Phần ${pi + 1} (${P.name})`;
      ['key', 'name', 'title'].forEach((k) => { if (blank(P[k])) errs.push(wp + ': thiếu ' + k); });
      if (!(P.pages || []).length) errs.push(wp + ': chưa có hoạt động');
      const listenPart = /listen|nghe/i.test(P.title + ' ' + P.name) && !/speak|nói|read|đọc|writ|viết|core|grammar|vocab/i.test(P.title);
      (P.pages || []).forEach((pg, gi) => {
        n++;
        const listen = /listening|nghe/i.test(pg.instr || '') || (listenPart && pg.kind === 'mc' && !pg.passage);
        pageErr(pg, listen).forEach((m) => (S.src === 'olms' && SOFT.test(m) ? warns : errs).push(`${wp} · HĐ ${gi + 1}: ${m}`));
        /* Lỗi gặp ở đợt audit 30/12/2026: lời giải chỉ chép đáp án, chữ sót khi cắt, "Buổi sáng" bị đổi nhầm thành "Bài sáng", tên bài là dấu hỏi */
        if (!/^toeic/.test(label)) {
          (pg.qs && pg.qs.length ? pg.qs : [pg]).forEach((q, qi) => { const x = typeof q.ex === 'string' ? q.ex.trim() : ''; if (/^Đáp án( đúng)?:/.test(x) || /^[.,;·](?! which)/.test(x)) errs.push(`${wp} · HĐ ${gi + 1}: câu ${qi + 1}: lời giải chỉ chép đáp án hoặc bị cắt đầu (“${x.slice(0, 40)}”)`); });
          if (/(^|[^\p{L}])Bài (sáng|chiều|tối)(?! ưu)(?![\p{L}])/u.test(JSON.stringify(pg))) errs.push(`${wp} · HĐ ${gi + 1}: ghi "Bài sáng / chiều / tối", phải là "Buổi"`);
          if (/^\?+$/.test(String(pg.title || '').trim())) errs.push(`${wp} · HĐ ${gi + 1}: tên bài đọc chỉ là dấu hỏi`);
        }
        /* App không giữ bản ghi sau khi đóng trang: bài không được bảo mở lại bản ghi của bài khác */
        if (/[Mm]ở (lại )?bản ghi[^.]{0,60}(Bài|Buổi) \d|[Nn]ghe lại bản ghi (của|ở) (Bài|Buổi)/.test((JSON.stringify(pg) + (gi ? '' : JSON.stringify(P.tips || ''))).replace(/\*\*/g, ''))) errs.push(`${wp} · HĐ ${gi + 1}: bảo mở bản ghi cũ, app không giữ bản ghi (docs/06)`);
        if (pg.kind === 'seq') { const I = (pg.items || []).map((x) => String(x).toLowerCase().replace(/[^a-z ]/g, '').trim()); I.forEach((x, i) => I.forEach((y, j) => { if (i !== j && y.split(' ').length > 4 && x.includes(y.replace(/^(so|then) /, ''))) errs.push(`${wp} · HĐ ${gi + 1}: câu ${j + 1} lặp ý câu ${i + 1}`); })); }
      });
    });
  });
  return n;
}

let total = 0;
if (FILE) {
  /* Soát riêng một file nháp: module.exports = [buổi, ...] */
  const list = require(path.resolve(FILE));
  total = checkCourse(path.basename(FILE), list.map((x, i) => x));
  console.log(`${path.basename(FILE)}: ${list.length} buổi, ${total} hoạt động`);
  warns.forEach((x) => console.log('  ! ' + x));
  if (errs.length) { console.log(`\nKIỂM TRA: ${errs.length} lỗi`); errs.forEach((x) => console.log('  ✗ ' + x)); process.exit(2); }
  console.log('\nKIỂM TRA: đạt'); process.exit(0);
}
if (!only.length || only.includes(A.MAIN_COURSE || 'vstep-b1ft')) total += checkCourse(A.MAIN_COURSE || 'vstep-b1ft', A.VSTEP_SESSIONS);
const CS = A.COURSE_SESSIONS || {};
Object.keys(CS).forEach((cid) => {
  if (only.length && !only.includes(cid)) return;
  if (!A.COURSES.find((c) => c.id === cid)) errs.push(cid + ': không có khóa này trong COURSES');
  const n = checkCourse(cid, CS[cid]); total += n;
  const syl = (A.SYLLABUS || {})[cid];
  if (syl && syl.length !== CS[cid].length) warns.push(`${cid}: lộ trình có ${syl.length} buổi, nội dung có ${CS[cid].length} buổi`);
  console.log(`${cid}: ${CS[cid].length} buổi, ${n} hoạt động`);
});
warns.forEach((x) => console.log('  ! ' + x));
if (errs.length) { console.log(`\nKIỂM TRA BUỔI HỌC: ${errs.length} lỗi`); errs.slice(0, 300).forEach((x) => console.log('  ✗ ' + x)); process.exitCode = 2; }
else console.log(`\nKIỂM TRA BUỔI HỌC: đạt (${total} hoạt động)`);
