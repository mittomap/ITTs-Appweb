#!/usr/bin/env node
/* Hai kho luyện thêm lấy từ OLMS: Bộ sưu tập từ vựng (A.VTOPICS) và Nghe chép chính tả (A.CHEP). Không gọi mạng, đọc file do tai-kho.sh tải.
   node scripts/olms/kho.js <thư mục tải về> [--ghi] [--bao <file .md>]
   Ghi src/js/data/vtopics.js, src/js/data/chep.js (SINH RA, không sửa tay). Sửa chữ thì sửa trên OLMS, hoặc thêm vào SUA bên dưới.
   In SO_DOI=<số topic, bài chép đổi>. Kho bỗng thiếu nhiều (tài khoản không xem được hết) thì dừng, in DUNG=. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const HOST = process.env.OLMS_URL || 'https://olms.ieltsthetutors.edu.vn', MUC = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
/* Tên topic gõ sai trên OLMS */
const SUA = { 'Higher ducation': 'Higher education' };
const LOAI = { phr_v: 'phr v', phrase_expression: 'phrase' };
const goc = (s) => String(s == null ? '' : s).replace(/\s+/g, ' ').trim();
const ma = (ten, id) => goc(ten).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '-' + id.slice(0, 4);
const hoa = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/* T: topic, W: mọi từ, D: bài chép, M: tệp nghe, hình (đều là bản ghi thô của OLMS) */
function chuyen({ T, W, D, M }) {
  const tu = new Map(W.map((w) => [w.id, w])), tep = new Map(M.map((m) => [m.id, m]));
  /* Tệp hình khoảng 2 KB là ảnh trắng OLMS để tạm: coi như chưa có hình */
  const url = (id, hinh) => { const m = tep.get(id); return m && m.url && !(hinh && m.filesize < 3000) ? (/^https?:/.test(m.url) ? m.url : HOST + m.url) : ''; };
  const ten = (L) => (L || []).map((id) => goc((tu.get(id) || {}).word)).filter(Boolean).join(', ');
  const muc = (s) => (goc(s).match(/[ABC][12]/) || [''])[0];
  const VTOPICS = T.map((t, i) => {
    const level = muc(t.level), co = new Set(), words = [];
    (t.words || []).forEach((id) => {
      const w = tu.get(id); if (!w || !goc(w.word)) return;
      const dong = [goc(w.word), LOAI[w.type] || goc(w.type), goc(w.pronunciation), url(w.image, true), goc(w['meaning-en']), goc(w['meaning-vn']), muc(w.level) || level, ten(w.antonyms), ten(w.synonyms), goc(w.example)];
      const k = dong[0].toLowerCase(); if (co.has(k)) return; co.add(k); words.push(dong);
    });
    return { id: ma(SUA[goc(t.name)] || t.name, t.id), name: hoa(SUA[goc(t.name)] || goc(t.name)), level, img: url(t.thumbnail), src: 'olms', words, _i: i };
  }).filter((t) => t.words.length).sort((a, b) => MUC.indexOf(a.level) - MUC.indexOf(b.level) || a._i - b._i);
  VTOPICS.forEach((t) => delete t._i);
  /* OLMS xếp bài mới nhập lên đầu, bài nhập trước dễ hơn: đảo lại để đi từ dễ tới khó. Tên dạng "Giao tiếp | Công sở: Giving Honest Feedback" */
  const CHEP = D.slice().sort((a, b) => (a.createdAt < b.createdAt ? -1 : 1)).map((x) => {
    const m = goc(x.title).match(/^Giao tiếp \| ([^:]+): (.+)$/);
    const s = (x.sentences || []).filter((c) => goc(c.text)).map((c) => [goc(c.text), url(c.audio), goc((c.scriptTranslate || {}).text),
      (c.vocabulary || []).map((id) => tu.get(id)).filter(Boolean).map((w) => goc(w.word) + ': ' + goc(w['meaning-vn'])).join('; ')]);
    return { id: ma(m ? m[2] : x.title, x.id), title: m ? m[2] : goc(x.title), nhom: m ? 'talk' : 'story', canh: m ? m[1] : '', img: url(x.image), src: 'olms', s };
  }).filter((x) => x.s.length);
  /* Ba bài đầu là bài dùng thử: đưa bài giao tiếp dễ nhất lên thứ ba để người dùng thử thấy đủ hai loại bài */
  const gt = CHEP.findIndex((x) => x.nhom === 'talk'); if (gt > 2) CHEP.splice(2, 0, CHEP.splice(gt, 1)[0]);
  return { VTOPICS, CHEP };
}
const trungMa = (L) => L.map((x) => x.id).filter((x, i, a) => a.indexOf(x) !== i);
const viet = {
  VTOPICS: (L) => `/* Bộ sưu tập từ vựng, lấy từ OLMS. SINH RA bởi scripts/olms/kho.js, không sửa tay.
   Mỗi từ: [từ, loại từ, phiên âm, hình (địa chỉ ảnh hoặc emoji), nghĩa tiếng Anh, nghĩa tiếng Việt, cấp độ, trái nghĩa, đồng nghĩa, ví dụ] */
(function (A) {
  A.VTOPICS = [
${L.map((x) => JSON.stringify(x)).join(',\n')}
  ];
})(window.App);
`,
  CHEP: (L) => `/* Nghe chép chính tả, lấy từ OLMS. SINH RA bởi scripts/olms/kho.js, không sửa tay.
   nhom: talk (giao tiếp, canh = tình huống) hoặc story (câu chuyện). Mỗi câu: [câu tiếng Anh, file nghe, bản dịch, từ trong câu "từ: nghĩa; từ: nghĩa"] */
(function (A) {
  A.CHEP = [
${L.map((x) => JSON.stringify(x)).join(',\n')}
  ];
})(window.App);
`
};
const TEP = require('./tep.js'); /* tệp đã nén nằm trong app: so bài bằng địa chỉ OLMS, ghi bằng địa chỉ trong app */
const FILE = { VTOPICS: 'vtopics.js', CHEP: 'chep.js' }, TEN = { VTOPICS: ['topic từ vựng', 'name'], CHEP: ['bài chép chính tả', 'title'] };
function doc(k, root) { const f = path.join(root, 'src/js/data', FILE[k]); if (!fs.existsSync(f)) return []; const w = { App: {} }; w.window = w; vm.runInNewContext(fs.readFileSync(f, 'utf8'), w); return TEP.goc(JSON.parse(JSON.stringify(w.App[k] || []))); }
/* So với bản đang có: { doi: [dòng nhật ký], dung: lý do dừng } */
function so(k, cu, moi) {
  const [don, ten] = TEN[k], C = new Map(cu.map((x) => [x.id, JSON.stringify(x)])), N = new Set(moi.map((x) => x.id)), L = cu.filter((x) => x.src === 'olms');
  if (moi.length < L.length * 0.8) return { doi: [], dung: `OLMS chỉ còn ${moi.length}/${L.length} ${don}, có thể tài khoản không xem được hết. App giữ nguyên.` };
  const them = moi.filter((x) => !C.has(x.id)), sua = moi.filter((x) => C.has(x.id) && C.get(x.id) !== JSON.stringify(x)), bo = cu.filter((x) => !N.has(x.id));
  if (!them.length && !bo.length && !sua.length && cu.some((x, i) => x.id !== moi[i].id)) return { doi: [`xếp lại thứ tự ${don}`], n: 1 };
  const dong = (chu, X) => (X.length > 8 ? [`${chu} ${X.length} ${don}`] : X.map((x) => `${chu} ${don} “${x[ten]}”`));
  return { doi: [...dong('thêm', them), ...dong('cập nhật', sua), ...dong('bỏ', bo)], n: them.length + sua.length + bo.length };
}
module.exports = { chuyen, so, viet, doc, trungMa };
if (require.main !== module) return;

const dir = path.join(process.argv[2] || '', 'kho'), root = path.join(__dirname, '../..'), J = (f) => JSON.parse(fs.readFileSync(path.join(dir, f))).docs, gop = (d) => fs.readdirSync(path.join(dir, d)).flatMap((f) => J(d + '/' + f));
const R = chuyen({ T: J('topic.json'), W: gop('w'), D: J('chep.json'), M: gop('m') }), dong = [];
let n = 0;
for (const k of Object.keys(R)) {
  const tr = trungMa(R[k]); if (tr.length) { console.log('DUNG=Trùng mã ' + tr.join(', ')); process.exit(5); }
  const s = so(k, doc(k, root), R[k]); if (s.dung) { console.log('DUNG=' + s.dung); process.exit(5); }
  dong.push(...s.doi); n += s.n;
  if (s.n && process.argv.includes('--ghi')) fs.writeFileSync(path.join(root, 'src/js/data', FILE[k]), TEP.xuong(viet[k](R[k])));
}
console.log(dong.map((x) => '- ' + x).join('\n'));
const thieuTieng = R.CHEP.reduce((t, x) => t + x.s.filter((c) => !c[1]).length, 0), thieuHinh = new Set(R.VTOPICS.flatMap((t) => t.words.filter((w) => !w[3]).map((w) => w[0]))).size;
console.log(`${R.VTOPICS.length} topic, ${new Set(R.VTOPICS.flatMap((t) => t.words.map((w) => w[0]))).size} từ (${thieuHinh} từ chưa có hình), ${R.CHEP.length} bài chép, ${R.CHEP.reduce((t, x) => t + x.s.length, 0)} câu (${thieuTieng} câu chưa có tiếng)`);
const b = process.argv.indexOf('--bao'); if (b > 0) fs.writeFileSync(process.argv[b + 1], n ? `\n**Từ vựng, chép chính tả (${n}):**\n${dong.map((x) => '- ' + x).join('\n')}\n` : '');
console.log('SO_DOI=' + n);
