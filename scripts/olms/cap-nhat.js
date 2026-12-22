#!/usr/bin/env node
/* Đưa phần MỚI hoặc ĐÃ ĐỔI của OLMS vào dữ liệu buổi học của app, giữ mọi thứ còn lại.
   node scripts/olms/cap-nhat.js <bản chuyển .json> [--ghi] [--bao <file .md>]
   <bản chuyển>: node scripts/olms/chuyen.js <thư mục đã tải> --xuat <file .json>
   Mốc so sánh: scripts/olms/moc.json (chỉ có mã bài và mã băm, không có nội dung). Mỗi bài OLMS = một phần của buổi:
   - OLMS không đổi: giữ nguyên bản trong app.
   - OLMS đổi, app chưa ai sửa tay: lấy bản mới, nếu bản mới không trượt kiểm và không ngắn đi hẳn.
   - OLMS đổi, app đã sửa tay: giữ bản trong app, ghi vào báo cáo.
   - Bài mới: thêm. Buổi mới: chỉ thêm khi đã nhập gần đủ bài.
   - OLMS bỏ bài: giữ trong app, ghi vào báo cáo.
   Mã thoát: 0 = xong (có hay không có thay đổi), khác 0 = lỗi, không ghi gì. */
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const root = path.join(__dirname, '../..');
const H = (x) => crypto.createHash('sha1').update(typeof x === 'string' ? x : JSON.stringify(x)).digest('hex').slice(0, 12);
/* bỏ mã bài, băm gốc, mã phần (đổi theo thứ tự) trước khi băm */
const core = (p) => { const { _id: a, _raw: b, _hong: d, key: c, ...o } = p; return o; };
const hash = (p) => H(core(p));
const nx = (s) => String(s || '');
/* Trang nhắc tới tranh, đoạn nghe mà không có: chưa làm được, chưa cho hiện */
const says = (g) => [g.p, g.instr, g.prompt, g.q].map(nx).join('\n');
const noPic = (g, before) => /nhìn (?:vào )?(?:các )?(?:\d+ |hai )?(?:tranh|hình|ảnh)|look at the (?:picture|photo)|(?:tả|describe) (?:the |this |bức )?(?:tranh|ảnh|picture|photo)/i.test(says(g)) && !g.img && !g.pic && !g.pics && !before.some((x) => x.img || x.pic) && !JSON.stringify(g).includes('"img"');
const noAudio = (g, before) => /(?:^|\n)\s*(?:\d+[.)]\s*)?(?:nghe (?!lại|\d)|listen\b)/i.test([g.p, g.instr].map(nx).join('\n')) && !['ar', 'speak', 'write'].includes(g.kind) && !g.audio && !(g.qs || []).some((q) => q.audio) && !before.some((x) => x.audio);

function merge({ gen, repo, moc, fixed, err }) {
  const doi = [], giu = [], nho = {}, out = { repo: {}, P: null, moc: { ...moc, bai: { ...moc.bai }, buoi: { ...moc.buoi } } };
  const N = out.moc, name = (p) => '“' + [p.name, p.title].filter(Boolean).join(': ').replace(/\s+/g, ' ') + '”';
  const check = (p, where) => { /* bỏ trang thiếu tranh, thiếu tiếng, sai luật; trả về phần còn làm được */
    const pages = []; p.pages.forEach((g, i) => { const e = noPic(g, p.pages.slice(0, i)) ? ['thiếu tranh'] : noAudio(g, p.pages.slice(0, i)) ? ['thiếu file nghe'] : err(g); if (e.length) { const x = `${where} · ${name(p)}: hoạt động ${i + 1} ${e[0]}`; giu.push(x); (nho[p._id] = nho[p._id] || []).push(x); } else pages.push(g); });
    return { ...p, pages };
  };
  Object.keys(gen.R).forEach((c) => {
    const cur = repo.R[c]; if (!cur) { giu.push(`${c}: app chưa có khóa này`); return; }
    const L = out.repo[c] = cur.slice(), placed = new Set(), later = [], pool = {}, bad = new Set();
    cur.forEach((s) => { const ids = moc.buoi[c + '/' + s.no]; if (!ids) return; if (ids.length !== s.parts.length) { bad.add(s.no); return; } ids.forEach((id, i) => { pool[id] = s.parts[i]; }); });
    gen.R[c].forEach((g) => {
      const w = `${c} buổi ${g.no}`, bk = c + '/' + g.no, at = L.findIndex((s) => s.no === g.no), s = L[at], ids = moc.buoi[bk];
      if (at < 0) { giu.push(`${w}: lộ trình của app không có buổi này`); return; }
      if (bad.has(g.no)) { if (g.parts.some((p) => !moc.bai[p._id] || moc.bai[p._id].raw !== p._raw)) giu.push(`${w}: app đã thêm hoặc bớt phần bằng tay, giữ bản trong app`); return; }
      if (!ids) { /* buổi mới */
        if (g._trong > Math.max(1, g._so * 0.2)) { giu.push(`${w}: OLMS đang nhập dở (${g._trong}/${g._so} bài chưa có nội dung), chưa đưa lên`); return; }
        g.parts.forEach((p) => { if (p._hong) giu.push(`${w} · ${name(p)}: nhập kiểu lạ, công cụ chưa đọc được`); });
        const parts = g.parts.filter((p) => !p._hong).map((p) => check(p, w)).filter((p) => p.pages.length), n = parts.reduce((k, p) => k + p.pages.length, 0);
        if (parts.length < 3 || n < 8) { giu.push(`${w}: mới có ${n} hoạt động làm được, chưa đưa lên`); return; }
        parts.forEach((p) => { placed.add(p._id); const goc = g.parts.find((x) => x._id === p._id); N.bai[p._id] = { raw: goc._raw, out: hash(p) }; });
        N.buoi[bk] = parts.map((p) => p._id); L[at] = build(s, parts); doi.push(`${w}: đưa lên buổi mới từ OLMS, ${parts.length} phần, ${n} hoạt động`); return;
      }
      let ch = 0; const parts = [];
      g.parts.forEach((p) => {
        const m = moc.bai[p._id], r = pool[p._id], keep = () => parts.push({ ...r, key: p.key, _id: p._id });
        if (p._hong) { if (!m || m.raw !== p._raw) giu.push(`${w} · ${name(p)}: nhập kiểu lạ, công cụ chưa đọc được`); if (r) keep(); return; }
        if (!r) {
          if (m && !m.giu) { return; } /* đã từng có trong app rồi bị bỏ bằng tay: không thêm lại */
          if (m && m.raw === p._raw) return; /* đã báo lần trước, OLMS chưa sửa */
          const q = check(p, w); if (!q.pages.length) { N.bai[p._id] = { raw: p._raw, giu: 1 }; return; }
          N.bai[p._id] = { raw: p._raw, out: hash(q) }; parts.push(q); ch = 1; doi.push(`${w}: thêm ${name(q)}`); return;
        }
        if (!m || m.raw === p._raw) return keep();
        if (hash(r) !== m.out) { giu.push(`${w} · ${name(r)}: OLMS có bản mới nhưng app đã sửa tay, giữ bản trong app`); return keep(); }
        if (fixed.has(c + '/' + g.no + '/' + p.key)) { giu.push(`${w} · ${name(r)}: OLMS có bản mới nhưng phần này được chỉnh theo từng trang (scripts/olms/sua.js), giữ bản trong app`); return keep(); }
        const q = check(p, w), n = (x) => x.pages.reduce((k, a) => k + (a.qs ? a.qs.length : 1), 0);
        if (n(q) < n(r) * 0.8) { giu.push(`${w} · ${name(r)}: bản mới ngắn hẳn (${n(q)} câu, đang có ${n(r)}), có thể đang sửa dở, giữ bản trong app`); return keep(); }
        N.bai[p._id] = { raw: p._raw, out: hash(q) }; if (hash(q) === hash(r)) return keep();
        parts.push(q); ch = 1; doi.push(`${w}: cập nhật ${name(q)}`);
      });
      if (parts.length) parts.forEach((p) => placed.add(p._id));
      later.push({ g, w, bk, at, s, ids, parts, ch, het: !parts.length });
    });
    /* Chỉ coi một bài là đã chuyển chỗ khi buổi mới của nó thật sự được đưa lên; còn lại giữ ở buổi cũ, không tự xóa */
    later.forEach(({ g, w, bk, at, s, ids, parts, ch, het }) => {
      if (het) { giu.push(`${w}: OLMS không còn bài nào ở buổi này, app giữ nguyên buổi cũ`); return; }
      ids.forEach((id, i) => {
        if (placed.has(id)) return;
        giu.push(`${w} · ${name(s.parts[i])}: OLMS đã bỏ hoặc chuyển bài này sang chỗ chưa đưa lên, app vẫn giữ ở buổi cũ`);
        const prev = ids.slice(0, i).reverse().map((x) => parts.findIndex((p) => p._id === x)).find((x) => x >= 0); parts.splice(prev == null ? 0 : prev + 1, 0, { ...s.parts[i], _id: id });
      });
      const idn = parts.map((p) => p._id); if (JSON.stringify(idn) !== JSON.stringify(ids)) { if (!ch) doi.push(`${w}: xếp lại thứ tự phần theo OLMS`); ch = 1; }
      if (ch) { const used = {}; parts.forEach((p) => { if (used[p.key]) { let k = 2; const b = p.key.replace(/\d+$/, ''); while (used[b + k]) k++; p.key = b + k; } used[p.key] = 1; }); N.buoi[bk] = idn; L[at] = build(s, parts); }
    });
  });
  /* Đề luyện: mỗi đề một mã */
  const cur = repo.P, by = {}; cur.forEach((t) => { by[t.id] = t; });
  out.P = gen.P.length || !cur.length ? cur.slice() : cur;
  gen.P.forEach((t) => {
    const id = 'de:' + t.id, m = moc.bai[id], h = H(t), i = out.P.findIndex((x) => x.id === t.id);
    if (m && m.raw === h) return;
    if (!m) { if (i < 0) { out.P.push(t); N.bai[id] = { raw: h, out: h }; doi.push(`Đề luyện: thêm “${t.title}”`); } return; }
    if (i < 0) return;
    if (H(by[t.id]) !== m.out) { giu.push(`Đề luyện “${t.title}”: OLMS có bản mới nhưng app đã sửa tay, giữ bản trong app`); return; }
    if (t.qs.length < by[t.id].qs.length) { giu.push(`Đề luyện “${t.title}”: bản mới thiếu câu, giữ bản trong app`); return; }
    out.P[i] = t; N.bai[id] = { raw: h, out: h }; doi.push(`Đề luyện: cập nhật “${t.title}”`);
  });
  if (gen.P.length) cur.forEach((t) => { if (!gen.P.some((x) => x.id === t.id)) giu.push(`Đề luyện “${t.title}”: không còn trên OLMS, app vẫn giữ`); });
  return { ...out, doi, giu, nho };
}
/* r = dấu cấu trúc từng phần của buổi (tên, số trang, loại trang): phần nào đổi dấu thì app chỉ xóa tiến độ của phần đó, phần đổi chỗ thì tiến độ đi theo (src/js/demo.js) */
const dau = (P) => P.map((p) => H([p.title, p.pages.map((g) => g.kind + (g.qs || []).length)]).slice(0, 5)).join('.');
function build(s, parts) {
  const P = parts.map(({ _id: a, _raw: b, _hong: h, ...p }) => p), { parts: x, self, ...o } = s;
  return { ...o, mins: P.reduce((n, p) => n + p.mins, 0), src: 'olms', r: dau(P), parts: P, self };
}
module.exports = { dau, merge, hash, H };
if (require.main !== module) return;

const arg = (k) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : ''; };
global.window = { App: {}, addEventListener() {}, location: { hash: '', search: '' } }; global.localStorage = { getItem: () => null, setItem() {} };
global.document = { addEventListener() {}, querySelector: () => null, documentElement: { dataset: {} } };
const A = window.App; A.esc = String; A.views = {}; A.icon = new Proxy({}, { get: () => () => '' });
[...fs.readFileSync(path.join(root, 'dev.html'), 'utf8').matchAll(/src="(src\/js\/data\/[^"?]+)/g)].forEach((m) => require(path.join(root, m[1])));
const QT = require(path.join(root, 'src/js/qt.js')), { fixed } = require('./sua.js');
let thieuDau = 0; /* mọi buổi OLMS đều mang dấu, để lần đổi đầu tiên cũng giữ được tiến độ của phần không đổi */
const gen = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')), MF = path.join(__dirname, 'moc.json'), moc = JSON.parse(fs.readFileSync(MF, 'utf8'));
Object.values(gen.R).forEach((L) => L.forEach((s) => s.parts.forEach((p) => p.pages.forEach((g) => { if (g.kind === 'order') QT.migrate(g); }))));
const repo = { R: { ...A.COURSE_SESSIONS, 'vstep-b1': A.VSTEP_SESSIONS }, P: A.PRACTICE.filter((t) => /-olms-/.test(t.id)) };
const cu = JSON.parse(JSON.stringify(repo));
Object.values(repo.R).forEach((L) => L.forEach((s) => { if (s.src === 'olms' && !s.r) { s.r = dau(s.parts); thieuDau = 1; } }));
const R = merge({ gen, repo: JSON.parse(JSON.stringify(repo)), moc, fixed, err: (g) => { try { return QT.owns(g.kind) || ['mc', 'match', 'order'].includes(g.kind) ? QT.err(g, {}) : []; } catch (e) { return ['sai cấu trúc']; } } });
R.giu.unshift(...(gen.chua || []));
/* Bài đang giữ được nhắc lại mỗi lượt tới khi OLMS sửa: hoạt động thiếu tranh, thiếu tiếng chỉ phát hiện ở lượt bài đổi, nên nhớ theo mã bài */
{
  const con = {}, cu = moc.giu || {}, ten = {}; Object.values(gen.R).forEach((L) => L.forEach((s) => s.parts.forEach((p) => { ten[p._id] = p._raw; })));
  Object.keys(R.nho).forEach((id) => { con[id] = { raw: ten[id], ly: R.nho[id] }; });
  Object.keys(cu).forEach((id) => { if (!con[id] && ten[id] === cu[id].raw) { con[id] = cu[id]; cu[id].ly.forEach((x) => { if (!R.giu.includes(x)) R.giu.push(x); }); } });
  R.moc.giu = con;
}
R.moc.giuBam = H(R.giu);
if (process.env.OLMS_IDX) R.moc.idx = process.env.OLMS_IDX;
const md = ['', R.doi.length ? `**Đã đưa vào app (${R.doi.length}):**` : '**Không có gì mới để đưa vào app.**', ...R.doi.map((x) => '- ' + x), '', ...(R.giu.length ? [`**Đang giữ lại, cần xem trên OLMS (${R.giu.length}):**`, ...R.giu.map((x) => '- ' + x)] : ['Không có bài nào bị giữ lại.']), ''].join('\n');
console.log(md);
const BAO = arg('--bao'); if (BAO) fs.writeFileSync(BAO, md);
if (process.argv.includes('--ghi')) {
  require('./ghi.js').save(R.doi.length || thieuDau ? { R: R.repo, P: R.P, cu } : null, root);
  fs.writeFileSync(MF, JSON.stringify(R.moc, null, 0).replace(/("(?:[a-z]+:)?[^"]{6,}":(?:\{|\[))/g, '\n$1') + '\n');
}
console.log('SO_DOI=' + R.doi.length + '\nGIU_MOI=' + (R.moc.giuBam === moc.giuBam ? 0 : 1));
