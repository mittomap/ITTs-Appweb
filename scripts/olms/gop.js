/* Gộp các câu nghe lẻ đứng liền nhau, cùng dạng, cùng yêu cầu vào một hoạt động nhiều câu (anh chốt 23/12/2026: Pre-VSTEP buổi 1 có 191 hoạt động vì mỗi câu có file nghe riêng là một trang).
   Mỗi câu giữ file nghe, lời thoại, lời giải của mình; câu lệnh chung đưa lên đầu trang. Gọi ở bước cuối của sua.js, sau loi-giai.js (khóa lời giải tính theo chữ đầy đủ của câu).
   Chạy riêng để gộp bài đang có trong app mà không cần tải lại OLMS: node scripts/olms/gop.js [--ghi] */
const LOAI = ['mc', 'dd', 'open', 'fill', 'tf'], TOI_DA = 15;
const boHinh = (t) => String(t || '').replace(/^(?:\p{Extended_Pictographic}[\uFE0F\u200D\p{Extended_Pictographic}]*\s*)+/u, '');
const so = (t) => String(t || '').replace(/(Đoạn|Câu|Từ số|Question) \d+(?:\/\d+)?/gi, '$1 #').trim(); /* chỉ bỏ số thứ tự; "Nghe 1 lần" khác "Nghe 2 lần" */
const le = (g) => !!g.audio && LOAI.includes(g.kind) && !g.img && !(g.text || []).length;
const cung = (a, b) => le(a) && le(b) && !/^Nhóm \d+\s*:/.test(b.p || b.s || '') && a.kind === b.kind && so(a.instr) === so(b.instr);
/* Đoạn mở đầu giống nhau ở các câu, cắt ở cuối câu hoặc sau dấu hai chấm */
function dauChung(L) {
  let n = 0; while (n < L[0].length && L.every((x) => x[n] === L[0][n])) n++;
  if (L.every((x) => x === L[0])) return L[0];
  let k = 0; for (const m of L[0].slice(0, n).matchAll(/[.?!:](?:\s+|$)|\n+/g)) if (m.index + m[0].length <= n) k = m.index + m[0].length;
  return k >= 14 ? L[0].slice(0, k) : '';
}
/* Câu lệnh đánh số theo từng trang ("Đoạn 1/6 ở câu lạc bộ…", "Question 1") nói lại cho cả trang */
function lenh(t, n, k) {
  t = String(t || '').trim(); if (/^(?:Đoạn|Câu|Từ số|Question)\s*\d+\.?$/.test(t)) return k === 'mc' ? 'Nghe từng đoạn rồi chọn đáp án đúng.' : 'Nghe từng câu rồi trả lời.';
  return t.replace(/(^|· )Đoạn \d+\/\d+(?=[ .])/, (m, a) => a + n + ' đoạn').replace(/^Đoạn \d+: nghe/, 'Nghe từng đoạn').replace(/^Nghe (đoạn|câu) này rồi/, 'Nghe từng $1 rồi').replace(/([^.?!:])$/, '$1.');
}
const VD = /Ví dụ(?: mẫu)?\s*:/, MO = /(?:^|\s)(?:Câu 1(?: \(\d+ từ\))?|(?:Số|Câu|Cụm|Người) thứ nhất)\s*:\s*/;
const TACH = /^([\s\S]*?)(Ví dụ(?: mẫu)?\s*:\s*[\s\S]+?)(?: · |\s*Câu của bạn:\s*|(?<=\.) (?=\p{Lu}[^→.]*(?:_{2,}|:|\(|$)))([\s\S]+)$/u;
const viet = (t) => (/^(?:trong|người|chữ|câu|đoạn) /.test(t) ? t[0].toUpperCase() + t.slice(1) : t); /* "trong từ “Chinese”…" sau khi cắt phần đầu; từ đơn thì giữ chữ thường */
function trang(G) {
  const dd = G[0].kind === 'dd', n = G.length, DUOI = /\s*\n\{\{1\}\}\s*$/, Q = G.map((g) => { const { instr: i, ...q } = g; return q; });
  /* dạng chọn từ (dd): đề nằm ở s, ô chọn {{1}} ở dòng cuối thì để riêng, không tính vào phần chữ chung */
  const co = dd && G.every((g) => DUOI.test(g.s || '')), T = G.map((g) => boHinh(dd ? (co ? g.s.replace(DUOI, '') : g.s) : g.p));
  let dau = '', vd = '', canh = '';
  const vi = (t) => { const m = TACH.exec(t); if (!m) return t; vd = m[2]; return [m[1].trim(), m[3].trim()].filter(Boolean).join(' '); };
  if (dd && !co) { /* ô chọn nằm giữa câu: giữ nguyên từng câu */ } else {
    /* "Nghe và viết lại cả câu (5 từ)." chỉ khác số từ: số từ để lại ở từng câu */
    const ST = T.map((t) => /^(.*\S) (\(\d+ từ\))\.?(?:\s*:?\s*_{2,})?$/.exec(t.trim())); if (ST.every((m) => m && m[1] === ST[0][1])) T.forEach((t, i) => { T[i] = ST[i][1] + '. ' + ST[i][2]; });
    const chungHet = dauChung(T), rieng = n > 2 && !chungHet ? dauChung(T.slice(1)) : '';
    if (rieng) { /* câu đầu kèm câu lệnh dài và ví dụ, các câu sau dùng chung một câu lệnh khác */
      dau = rieng; T.forEach((t, i) => { if (i) T[i] = t.slice(rieng.length); });
      const m = MO.exec(T[0]), v = VD.exec(T[0]), k = m ? T[0].slice(0, v && v.index < m.index ? v.index : m.index).trim() : ''; if (k && !k.startsWith(rieng.trim().slice(0, 14)) && !rieng.startsWith(k.slice(0, 14))) canh = k;
      if (m) { if (v && v.index < m.index) vd = T[0].slice(v.index, m.index); const c = /Câu 1 (\(\d+ từ\))/.exec(m[0]); T[0] = (c ? c[1] + ': ' : '') + T[0].slice(m.index + m[0].length); }
      else if (v) { canh = T[0].slice(0, v.index).trim(); T[0] = vi(T[0].slice(v.index)); }
    } else if (!chungHet && n > 2) { /* phần lớn các câu chung câu lệnh, vài câu có câu lệnh riêng: câu riêng giữ nguyên chữ của nó */
      T[0] = vi(T[0]); const c1 = T.map((t) => (/^[^\n]*?[.?](?=\s)/.exec(t) || [''])[0]), hay = c1.filter(Boolean).sort((x, y) => c1.filter((z) => z === y).length - c1.filter((z) => z === x).length)[0], ai = hay && !VD.test(hay) ? c1.map((x, i) => (x === hay ? i : -1)).filter((i) => i >= 0) : [];
      if (ai.length > 2 && ai.length >= n * 0.6) { dau = dauChung(ai.map((i) => T[i])); ai.forEach((i) => { T[i] = T[i].slice(dau.length); }); }
    } else {
      dau = chungHet; T.forEach((t, i) => { T[i] = t.slice(dau.length); }); T[0] = vi(T[0]);
      const x = VD.exec(dau); if (x) { vd = dau.slice(x.index); dau = dau.slice(0, x.index); }
    }
    Q.forEach((q, i) => { const t = viet(T[i].trim()); if (dd) { q.s = '{{1}}'; if (t) q.p = t; else if (!q.p) delete q.p; } else q.p = /^[_\s.]*$/.test(t) ? '' : t.replace(/^(\(\d+ từ\)):? _{2,}$/, '$1'); });
  }
  const I = lenh(G[0].instr, n, G[0].kind), p0 = dd && G.every((g) => g.p === G[0].p) ? String(G[0].p || '').trim() : ''; if (p0) Q.forEach((q, i) => { if (q.p === G[i].p) q.p = ''; });
  const thua = /^Nghe (?:rồi|từng (?:đoạn|câu) rồi) (?:chọn đáp án đúng|trả lời)\.$|^Nghe từ, chọn phiên âm\.$/, D = dau.replace(/\n\s*_{2,}\s*/g, '').trim().replace(/(?<=[?.])\s*(?:Từ|Cụm từ)\s*:$/, '').replace(/\s*:$/, '.');
  const bo = (x) => (D && thua.test(x) && /nghe|listen/i.test(D) ? '' : x), L = [D, canh, bo(I), bo(lenh(p0, n, 'mc')), (/nghe để kiểm tra/i.test(D) ? vd.replace(/\s*(?:Viết lại câu, rồi )?nghe để kiểm tra\.\s*$/i, '') : vd).trim()].filter((x, i, a) => x && a.indexOf(x) === i), o = { kind: 'passage' }; if (!L.length || VD.exec(L[0]) && VD.exec(L[0]).index === 0) L.unshift('Nghe từng câu rồi trả lời.'); o.p = L[0].replace(/(?<![\p{L}])(đoạn|thông tin|ngày lễ) này(?![\p{L}])/u, 'mỗi $1').replace(/^(Đổi|Viết lại|Chép lại) câu này/, '$1 mỗi câu');
  if (L.length > 1) o.instr = L.slice(1).join('\n');
  if (new Set(G.map((g) => g.audio)).size === 1) { o.audio = G[0].audio; if (G[0].script) o.script = G[0].script; Q.forEach((q) => { delete q.audio; delete q.script; }); }
  return { ...o, qs: Q };
}
function gop(pages) {
  const out = []; for (let i = 0; i < pages.length;) { let j = i + 1; while (j < pages.length && cung(pages[i], pages[j])) j++;
    /* dài quá thì chia đều thành nhiều trang, không để một trang đuôi có 1, 2 câu */
    for (let k = Math.ceil((j - i) / TOI_DA); k > 0; k--) { const n = Math.ceil((j - i) / k); out.push(n > 1 ? trang(pages.slice(i, i + n)) : pages[i]); i += n; } }
  return out;
}
module.exports = { gop, trang };

if (require.main !== module) return;
/* Gộp bài đang có trong app: chỉ các buổi lấy từ OLMS, bài ở khóa chính cũng vậy. Mốc so sánh (moc.json) đi theo nếu trước đó app chưa sửa tay bài đó, nên lần kéo sau vẫn nhận ra */
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '../..');
global.window = { App: {}, addEventListener() {}, location: { hash: '', search: '' } }; global.localStorage = { getItem: () => null, setItem() {} };
global.document = { addEventListener() {}, querySelector: () => null, documentElement: { dataset: {} } };
const A = window.App; A.esc = String; A.views = {}; A.icon = new Proxy({}, { get: () => () => '' });
[...fs.readFileSync(path.join(root, 'dev.html'), 'utf8').matchAll(/src="(src\/js\/data\/[^"?]+)/g)].forEach((m) => require(path.join(root, m[1])));
const QT = require(path.join(root, 'src/js/qt.js')), { dau, hash } = require('./cap-nhat.js'), MF = path.join(__dirname, 'moc.json'), moc = JSON.parse(fs.readFileSync(MF, 'utf8'));
const R = { ...A.COURSE_SESSIONS, 'vstep-b1': A.VSTEP_SESSIONS }, cu = JSON.parse(JSON.stringify(R)), dem = (P) => P.reduce((k, g) => k + (g.qs ? g.qs.length : 1), 0), loi = [];
Object.keys(R).forEach((c) => { let a = 0, b = 0; R[c].forEach((s) => {
  if (s.src !== 'olms') return; const ids = moc.buoi[c + '/' + s.no] || []; let doi = 0;
  s.parts.forEach((p, i) => {
    const P = gop(p.pages); a += p.pages.length; b += P.length; if (P.length === p.pages.length) return;
    if (dem(P) !== dem(p.pages)) loi.push(`${c} buổi ${s.no} ${p.key}: lệch số câu`);
    P.forEach((g, j) => { const e = p.pages.includes(g) ? [] : QT.err(g, {}); if (e.length) loi.push(`${c} buổi ${s.no} ${p.key} trang ${j + 1}: ${e[0]}`); });
    const m = ids.length === s.parts.length && moc.bai[ids[i]], giong = m && hash(p) === m.out; p.pages = P; if (giong) m.out = hash(p); doi = 1;
  });
  if (doi) s.r = dau(s.parts);
}); console.log(c, a, '→', b, 'hoạt động'); });
if (loi.length) { console.log(loi.join('\n')); process.exit(1); }
if (process.argv.includes('--ghi')) {
  require('./ghi.js').save({ R, P: [], cu: { R: cu, P: [] } }, root);
  fs.writeFileSync(MF, JSON.stringify(moc, null, 0).replace(/("(?:[a-z]+:)?[^"]{6,}":(?:\{|\[))/g, '\n$1') + '\n');
}
