/* Xếp bài OLMS vào buổi của app, thêm bài về nhà và đề luyện Đọc, Nghe; ghi file dữ liệu. Gọi từ chuyen.js. */
const fs = require('fs'), path = require('path');
module.exports = ({ A, G, part, T, W, root }) => {
  const M = require('./chuyen.js');
  /* ---------- Kho đề VSTEP: 50 đề mỗi kỹ năng ---------- */
  const no = (t) => +String(t.name).match(/(\d+)\s*$/)[1];
  const bank = {}; const tests = M.read('vt'); ['reading', 'listening'].forEach((k) => { bank[k] = []; tests.filter((t) => t.type === k).forEach((t) => { bank[k][no(t)] = t[k]; }); });
  const cutNo = (x) => T(x).replace(/^\d+\.\s*/, '');
  const mc = (q) => { const o = q.answer.map((x) => T(x.answer).replace(/^[A-D][.)]\s+/, '')); const r = { p: cutNo(q.question), opts: o, a: q.answer.findIndex((x) => x.correctAnswer), ex: T(q.explanation) }; if (T(q.answerLocation)) r.ex = T(q.answerLocation) + '\n' + r.ex; return r; };
  const paras = (t) => String(t).split(/\n\s*\n|\s+(?=\[\d+\]\s)/).map(T).filter(Boolean).map((x) => x.replace(/^\[\d+\]\s*/, ''));
  const reading = (n, p) => { /* OLMS nhập bài đọc hai kiểu: một phần chứa 4 bài, hoặc 4 phần mỗi phần 1 bài */ const c = (bank.reading[n] || []).flatMap((x) => x.content || [])[p]; if (!c) throw new Error(`đề Đọc ${n} thiếu bài ${p + 1}`); return { title: T(c.passageTitle), text: paras(c.passageContent), qs: c.questions.map((q) => { const o = ['A', 'B', 'C', 'D'].map((k) => T(q['option' + k]).replace(/^[A-D][.)]\s+/, '')); return { p: cutNo(q.question), opts: o, a: 'ABCD'.indexOf(T(q.correctOption)), ex: T(q.explanation) }; }) }; };
  const talk = (n, p, i) => { const c = bank.listening[n][p].content[i]; return { title: T(c.title).replace(/\s*·\s*Questions.*$/, ''), audio: M.media(c.audio), script: T(c.transcript).replace(/\n{2,}/g, '\n'), qs: c.questions.map(mc) }; };
  const kind = (q) => ({ kind: 'mc', ...q });
  const homework = (n, lv) => {
    const r = reading(n, lv === 'B1' ? 0 : 2), pages = [{ kind: 'passage', p: 'Đọc bài, chọn đáp án đúng cho 10 câu.', title: r.title, text: r.text, qs: r.qs.map(kind) }];
    if (lv === 'B1') { bank.listening[n][0].content[0].questions.slice(0, 5).forEach((q) => pages.push({ kind: 'mc', instr: 'Nghe thông báo hoặc hướng dẫn ngắn, chọn đáp án đúng.', audio: M.media(q.audio), ...(T(q.transcript) ? { script: T(q.transcript) } : {}), ...mc(q) })); }
    const t = lv === 'B1' ? talk(n, 1, 0) : talk(n, 2, 0);
    pages.push({ kind: 'passage', p: lv === 'B1' ? 'Nghe hội thoại, chọn đáp án đúng cho 4 câu.' : 'Nghe bài nói, chọn đáp án đúng cho 5 câu.', title: t.title, audio: t.audio, script: t.script, qs: t.qs.map(kind) });
    return { _id: 'hw:' + lv + ':' + n, key: 'homework', name: 'Bài về nhà', title: 'Đọc và Nghe dạng đề VSTEP', mins: 25, tips: ['Đọc: xem câu hỏi trước, rồi tìm đoạn có chứa ý đó.', 'Nghe: nghe một lần như đi thi, làm xong mới nghe lại chỗ mình sai.', 'Không cần làm hết trong một lần. Sai câu nào, đọc giải thích rồi tìm lại chỗ có đáp án trong bài.'], pages };
  };
  const practice = () => {
    if (!bank.reading.length || !bank.listening.length) return []; /* tài khoản không xem được kho đề */
    const out = [], N = 8, z = (n) => String(n).padStart(2, '0');
    for (let i = 1; i <= N; i++) [['B1', 1, 'vstep-b1'], ['B2', 3, 'vstep-b2']].forEach(([lv, p, c]) => {
      const r = reading(i, p); out.push({ id: `reading-olms-${lv.toLowerCase()}-${i}`, course: c, skill: 'reading', title: `Đọc ${lv} · ${r.title}`, mins: 15, level: lv, desc: `Đề ${z(i)}: 1 bài đọc, 10 câu hỏi dạng đề VSTEP.`, passage: { title: r.title, text: r.text }, qs: r.qs });
    });
    for (let i = 1; i <= N; i++) [['B1', 1, 'vstep-b1'], ['B2', 2, 'vstep-b2']].forEach(([lv, p, c]) => {
      /* hội thoại, bài nói đầu tiên của mỗi đề đã nằm trong bài về nhà: lấy bài thứ hai và thứ ba */
      const L = [1, 2].map((k) => talk(i, p, k)); out.push({ id: `listening-olms-${lv.toLowerCase()}-${i}`, course: c, skill: 'listening', title: `Nghe ${lv} · Đề ${z(i)}`, mins: 12, level: lv, desc: lv === 'B1' ? '2 đoạn hội thoại, 8 câu hỏi dạng đề VSTEP Phần 2.' : '2 bài nói, 10 câu hỏi dạng đề VSTEP Phần 3.', qs: L.flatMap((t) => t.qs.map((q) => ({ audio: t.audio, script: t.script, ...q }))) });
    });
    /* đáp án sai trong kho đề OLMS (chuyên gia VSTEP soát 22/12/2026): bài nói rõ "it would be wrong to exaggerate" */
    const x = out.find((t) => t.id === 'reading-olms-b1-8'), q = x && x.qs[9]; if (q && q.a === 1 && /Balanced/.test(q.opts[0])) { q.a = 0; q.ex = q.ex.replace(/\bB\b(?=[^B]*$)/, 'A'); }
    return out;
  };

  /* ---------- Buổi học ---------- */
  const NAMES = require('./ten-buoi.json');
  const old = (c) => (c === 'vstep-b1' ? Object.keys(NAMES[c]).map((no) => ({ no: +no })) : A.COURSE_SESSIONS[c] || []); /* tên, mục tiêu, bảng Tự đánh giá của khóa chính: ten-buoi.json */
  /* Bài đọc của phần Đọc đứng riêng ở OLMS (cả bài hiện trên một trang): gắn vào từng khối câu hỏi theo sau để học viên vừa đọc vừa làm */
  const EN = /[a-z]{3,}/gi, vi = /[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệịỉọỏốồổỗộớờởỡợụủứừửữự]/gi;
  function glue(p) {
    const out = []; let hold = null, used = false;
    const flush = () => { if (hold && !used) out.push(hold); hold = null; used = false; };
    const up = (g) => /ở trên/.test((g && (g.p || g.instr)) || '');
    p.pages.forEach((g, gi) => {
      const txt = (g.text || []).join(' ');
      if (g.kind === 'passage' && g.plain && !g.qs.length && (/read|đọc/i.test(p.name + p.title) || up(p.pages[gi + 1])) && M.words(txt) >= 60 && (txt.match(vi) || []).length < (txt.match(EN) || []).length * 0.35) { flush(); hold = g; return; }
      if (hold && g.kind === 'passage' && !g.text && (!g.audio || up(g)) && g.qs.length) { const rich = hold.text.some((x) => /^(##|- |\|)/m.test(x)); out.push({ ...g, ...(rich ? { plain: 1 } : {}), title: hold.title, ...(g.p ? { p: g.p.replace(/ ở trên/g, '') } : {}), text: rich ? hold.text : hold.text.map((x) => x.replace(/\*\*/g, '')), ...(hold.img ? { img: hold.img } : {}), ...(rich && hold._mau ? { _mau: hold._mau } : {}) }); used = true; return; }
      out.push(g);
    });
    flush(); p.pages = out; return p;
  }
  function session(o, gs, rev, w, onTen) {
    const used = {}, parts = gs.map((d) => glue(part(d, used, w))).filter((p) => { if (!p.pages.length) W('phần không có nội dung, bỏ', w + ' · ' + p.name + ' ' + p.title); return p.pages.length; });
    if (rev) { const u = {}, ps = rev.map((d) => glue(part(d, u, w + ' ôn'))); parts.push({ _id: 'on:' + rev[0].id, key: 'homework', name: 'Bài về nhà', title: String(onTen || '').replace(/,(?=\d)/g, ', ') || 'Ôn tập các buổi vừa học', mins: ps.reduce((n, p) => n + p.mins, 0), tips: ['Làm khi đã học xong các buổi trước, không cần làm hết một lần.', 'Câu sai được lưu trong Sổ câu sai để ôn lại.'], pages: ps.flatMap((p) => p.pages) }); }
    const s = { id: o.id, no: o.no, title: o.title, sub: o.sub, mins: parts.reduce((n, p) => n + p.mins, 0), focus: o.focus, src: 'olms', parts, self: o.self };
    return s;
  }
  /* Bài về nhà dạng đề VSTEP: buổi kiểm tra không có */
  const HW = { 'vstep-b1': ['B1', [15, 25, 26, 27]], 'vstep-b2': ['B2', [12, 18, 30, 35]] };
  const build = () => {
    const R = {};
    Object.keys(G).forEach((c) => {
      R[c] = G[c].map((g) => {
        const o = { ...(old(c).find((x) => x.no === g.no) || { no: g.no }), ...((NAMES[c] || {})[g.no] || {}) };
        const s = session(o, g.ds, g.on, c + ' buổi ' + g.no, g.onTen), h = HW[c];
        s._so = g.ds.length; s._an = g.an; s._ten = g.ten; s._trong = g.ds.filter(M.trong).length;
        if (h && !h[1].includes(g.no)) { try { s.parts.push(homework(g.no, h[0])); } catch (e) { W('kho đề thiếu đề cho bài về nhà', c + ' buổi ' + g.no); } }
        return s;
      });
    });
    Object.values(R).forEach((L) => L.forEach((s) => s.parts.forEach((p) => { if (p._id && !p._raw) p._raw = M.sha(p.pages); }))); /* bài về nhà: băm nội dung trước khi dọn */
    return require('./sua.js')(R, W);
  };
  return { build, practice };
};
/* Ghi file dữ liệu của những khóa có thay đổi (gọi từ cap-nhat.js) */
const HEAD = (x) => `/* ${x}\n   File do scripts/olms/ ghi từ nội dung bộ phận học thuật nhập trên OLMS (docs/06, mục "Nội dung lấy từ OLMS"). Phần nào sửa trong admin hay sửa tay thì lần cập nhật sau giữ nguyên phần đó. */\n`;
const J = (x) => JSON.stringify(x).replace(/\u2028|\u2029/g, ' ');
const TEP = require('./tep.js'), viet = (f, s) => fs.writeFileSync(f, TEP.xuong(s)); /* tệp đã nén thì ghi địa chỉ trong app (tep.js) */
module.exports.save = (x, root) => {
  if (!x) return;
  const D = path.join(root, 'src/js/data');
  Object.keys(x.R).forEach((c) => {
    if (J(x.R[c]) === J(x.cu.R[c])) return;
    const main = c === 'vstep-b1', body = x.R[c].map((s) => '    ' + J(s)).join(',\n');
    viet(path.join(D, `sessions-${c}.js`), HEAD(`Nội dung buổi học khóa ${c} (${x.R[c].length} buổi).`) + (main ? `(function (A) {\n  A.VSTEP_SESSIONS = [\n${body}\n  ];\n})(window.App);\n` : `(function (A) {\n  A.COURSE_SESSIONS = A.COURSE_SESSIONS || {};\n  A.COURSE_SESSIONS['${c}'] = [\n${body}\n  ];\n})(window.App);\n`));
  });
  if (J(x.P) !== J(x.cu.P)) viet(path.join(D, 'practice-olms.js'), HEAD(`Đề luyện Đọc, Nghe VSTEP B1, B2 (${x.P.length} đề).`) + `(function (A) {\n  A.PRACTICE.push(\n${x.P.map((t) => '    ' + J(t)).join(',\n')}\n  );\n})(window.App);\n`);
};
/* Bài, đề được nhãn OLMS (đã so, giống OLMS). Bài không có tên trong danh sách là Demo */
module.exports.nguon = (x, root) => fs.writeFileSync(path.join(root, 'src/js/data/nguon.js'), `/* Bài học, đề luyện đã so và giống OLMS. File do scripts/olms/cap-nhat.js ghi, không sửa tay. Dùng ở src/js/nguon.js để gắn nhãn OLMS / Demo. */\n(function (A) {\n  A.NGUON = ${JSON.stringify(x)};\n  /* Danh sách bài của chặng (hộp chương trình ở Tư vấn, web giới thiệu) dùng đúng tên bài OLMS */\n  Object.keys(A.NGUON.ten || {}).forEach((c) => ((A.SYLLABUS || {})[c] || []).forEach((r) => { if (A.NGUON.ten[c][r[0]]) r[1] = A.NGUON.ten[c][r[0]]; }));\n})(window.App);\n`);
