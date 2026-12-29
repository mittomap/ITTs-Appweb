/* Ghép phần OLMS chưa có vào đề Thi thử APTIS: Core (25 câu ngữ pháp, 25 câu từ vựng) và Đọc Part 4 (ghép tiêu đề).
   Nguồn: aptis-bo-sung.json, do doc-drive-aptis.py đọc từ 50 đề Word của trung tâm; số đề TTnn trùng số đề OLMS (đã đối chiếu Part 1, 2, 3 từng câu).
   de.js gọi ghep() mỗi lần kéo OLMS, nên lần kéo mỗi sáng không làm mất. OLMS có đủ Part 4, có Core thì dùng bản OLMS.
   Chạy riêng, ghép vào file đề đang có, không cần đăng nhập OLMS: node scripts/olms/bo-sung.js */
const fs = require('fs'), path = require('path');
const F = path.join(__dirname, 'aptis-bo-sung.json'), KHO = JSON.parse(fs.readFileSync(F, 'utf8')); /* mất file thì dừng ở đây, đề cũ giữ nguyên, không đăng đề thiếu Core */
const DAN = {
  dong: 'Choose the word from the list that has the same or a very similar meaning.',
  trai: 'Choose the word from the list that has the opposite meaning.',
  cau: 'Complete each sentence with a word from the list.',
  nghia: 'Finish each sentence with a word from the list.',
  ghep: 'Choose the word from the list that is most often used with each word.'
}, CON = ' Use each word once only. You will not need five of the words.';
/* Lời giải từ vựng: ghép đủ câu, đủ cặp để học viên đọc lại */
const giai = (k, q, w) => (k === 'dong' ? `${q} = ${w}` : k === 'trai' ? `${q} ≠ ${w}` : k === 'cau' ? q.replace('____', w).replace(/(^|[.!?] )([a-z])/g, (m, a, c) => a + c.toUpperCase()) : k === 'nghia' ? `${q.replace(/\s*(…|\.{3})\s*$/, '')} ${w}.` : `${q} ${w}`);
const ds = (L) => L.map((x, i) => `${i + 1}. ${x}`).join('\n');
const core = (B) => ({ k: 'core', mins: 25, parts: [
  { type: 'mcq', title: 'Grammar', note: 'Choose the word or phrase that best completes each sentence or short dialogue (Questions 1–25).', qs: B.G }
].concat(B.V.map(([k, list, Q], i) => ({ type: 'qt', title: 'Vocabulary ' + (i + 1), note: DAN[k] + CON, qs: [{ kind: 'lm', p: '', list, items: Q, ex: ds(Q.map(([q, a]) => giai(k, q, list[a]))) }] }))) });
const p4 = (P) => ({ type: 'qt', title: 'Part 4', note: `Read the text. Match a heading to each paragraph 1–7. There is one more heading than you need. The heading of the first paragraph (0) is given as an example: “${P.vd}”.`,
  head: P.ten, text: P.doan.map((x, i) => `Paragraph ${i}: ${x}`), qs: [{ kind: 'lm', p: 'Choose a heading for each paragraph.', list: P.td, items: P.a.map((a, i) => ['Paragraph ' + (i + 1), a]), ex: ds(P.ex) }] });
function ghep(T) {
  const B = KHO[String(T.no).padStart(2, '0')]; if (!B) return T;
  const R = T.secs.find((s) => s.k === 'reading');
  if (R && R.thieu) { delete R.thieu; R.mins = 35; R.parts.push(p4(B.P4)); }
  if (!T.secs.some((s) => s.k === 'core')) T.secs.unshift(core(B));
  return T;
}
module.exports = { ghep, KHO };
if (require.main === module) {
  const f = path.join(__dirname, '../../src/js/data/mock-olms-aptis.js'), cu = fs.readFileSync(f, 'utf8'), w = { App: {} }; new Function('window', cu)(w);
  const L = w.App.MOCKS.map(ghep), dau = cu.slice(0, cu.indexOf('A.MOCKS.push(') + 13);
  fs.writeFileSync(f, `${dau}\n${L.map((x) => '    ' + JSON.stringify(x)).join(',\n')}\n  );\n})(window.App);\n`);
  console.log(`${L.length} đề; đủ Core và Đọc Part 4: ${L.filter((T) => T.secs[0].k === 'core' && T.secs[1].parts.length === 4).length}`);
}
