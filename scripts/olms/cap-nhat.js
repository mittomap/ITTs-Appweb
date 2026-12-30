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
const core = (p) => { const { _id: a, _raw: b, _hong: d, _cho: e, key: c, ...o } = p; return o; };
const hash = (p) => H(core(p));
const nx = (s) => String(s || '');
/* Trang nhắc tới tranh, đoạn nghe mà không có: chưa làm được, chưa cho hiện */
const says = (g) => [g.p, g.instr, g.prompt, g.q].map(nx).join('\n');
/* "Xếp các câu thành bài tả ảnh" chỉ nói loại bài, làm được không cần tranh; bài nghe người khác tả tranh cũng vậy */
const noPic = (g, before) => !/mô tả ở trên|Tranh(?: [A-D\d])?: \S/.test(says(g)) && !((g.kind !== 'speak' || g.audio) && !/nhìn|look at/i.test(says(g))) && /nhìn (?:vào )?(?:các )?(?:\d+ |hai )?(?:tranh|hình|ảnh)|look at the (?:picture|photo)|(?:tả|describe) (?:the |this |bức )?(?:tranh|ảnh|picture|photo)(?! bạn)/i.test(says(g)) && !g.img && !g.pic && !g.pics && !before.some((x) => x.img || x.pic) && !JSON.stringify(g).includes('"img"');
const noAudio = (g, before) => /(?:^|\n)\s*(?:\d+[.)]\s*)?(?:nghe (?!lại|\d)|listen\b)/i.test([g.p, g.instr].map(nx).join('\n')) && !['ar', 'speak', 'write'].includes(g.kind) && !g.audio && !(g.qs || []).some((q) => q.audio) && !before.some((x) => x.audio);

function merge({ gen, repo, moc, fixed, err, nguon: nguon0 }) {
  const doi = [], giu = [], nho = {}, out = { repo: {}, P: null, moc: { ...moc, bai: { ...moc.bai }, buoi: { ...moc.buoi } } };
  const N = out.moc, name = (p) => '“' + [p.name, p.title].filter(Boolean).join(': ').replace(/\s+/g, ' ') + '”';
  const check = (p, where, im) => { /* bỏ trang thiếu tranh, thiếu tiếng, sai luật; trả về phần còn làm được */
    if (p._cho) { if (!im) { const x = `${where} · ${name(p)}: chưa có file nghe trên OLMS`; giu.push(x); (nho[p._id] = nho[p._id] || []).push(x); } return { ...p, pages: [] }; }
    const pages = []; p.pages.forEach((g, i) => { const e = noPic(g, p.pages.slice(0, i)) ? ['thiếu tranh'] : noAudio(g, p.pages.slice(0, i)) ? ['thiếu file nghe'] : err(g); if (e.length && im) return; if (e.length) { const x = `${where} · ${name(p)}: hoạt động ${i + 1} ${e[0]}`; giu.push(x); (nho[p._id] = nho[p._id] || []).push(x); } else pages.push(g); });
    return { ...p, pages };
  };
  /* Tài khoản chỉ thấy các khóa đã mở cho nó: khóa hay kho đề mà tài khoản không thấy đủ thì KHÔNG coi là OLMS đã xóa, giữ nguyên cả khóa và báo rõ thiếu gì */
  const thieu = [], biet = {}; Object.keys(moc.buoi).forEach((k) => { const c = k.split('/')[0]; biet[c] = (biet[c] || []).concat(moc.buoi[k]); });
  const deCo = Object.keys(moc.bai).filter((k) => k.startsWith('de:')), thieuDe = !!deCo.length && gen.P.length < deCo.length * 0.5;
  if (thieuDe) thieu.push(`kho đề (thấy ${gen.P.length}/${deCo.length} đề): giữ nguyên đề luyện và bài về nhà lấy từ kho đề`);
  const G = { ...gen.R };
  Object.keys(biet).forEach((c) => {
    const la = (id) => !id.startsWith('hw:'), n = (G[c] || []).flatMap((s) => s.parts).filter((p) => la(p._id)).length, B = biet[c].filter(la); /* đếm số bài, không so mã: học thuật có thể nhập lại cả khóa với mã mới */
    if (B.length && n < B.length * 0.5) { thieu.push(`khóa ${(gen.ten || {})[c] || c} (thấy ${n}/${B.length} bài): giữ nguyên cả khóa`); delete G[c]; }
  });
  thieu.forEach((x) => giu.push(`Tài khoản OLMS không thấy đủ ${x}. Cần mở mục này cho tài khoản`));
  Object.keys(G).forEach((c) => {
    const cur = repo.R[c]; if (!cur) { giu.push(`${c}: app chưa có khóa này`); return; }
    const L = out.repo[c] = cur.slice(), placed = new Set(), later = [], coO = new Set(G[c].flatMap((x) => x.parts.map((p) => p._id))), pool = {}, bad = new Set();
    cur.forEach((s) => { const ids = moc.buoi[c + '/' + s.no]; if (!ids) return; if (ids.length !== s.parts.length) { bad.add(s.no); return; } ids.forEach((id, i) => { pool[id] = s.parts[i]; }); });
    /* Xét trước buổi nào phải giữ nguyên, để bài của buổi đó không bị buổi khác nhận thêm lần nữa */
    const la = (id) => !id.startsWith('hw:'), dem = (L2) => L2.reduce((k, p) => k + p.pages.reduce((x, a) => x + (a.qs ? a.qs.length : 1), 0), 0), xet = {}, khoa = new Set();
    G[c].forEach((g) => {
      const ids = moc.buoi[c + '/' + g.no], s = L.find((x) => x.no === g.no); if (!ids || !s) return;
      if (bad.has(g.no)) { ids.forEach((id) => khoa.add(id)); return; }
      const X = xet[g.no] = {}, cuL = ids.filter(la), mat = cuL.filter((id) => !coO.has(id)), moi = g.parts.filter((p) => la(p._id) && !moc.bai[p._id]);
      if (g._an) X.ly = `tài khoản OLMS không thấy ${g._an}/${g._so + g._an} bài của buổi này (chưa được mở, không phải bị xóa)`;
      else if (mat.length && mat.length >= cuL.length / 2 && moi.length) {
        /* Học thuật nhập lại cả buổi: quá nửa bài cũ biến mất, thay bằng bài mã mới. Bản mới đủ câu thì thay cả buổi; chưa đủ, hoặc app có phần sửa tay hay chỉnh riêng thì giữ cả buổi cũ */
        X.n1 = dem(g.parts.filter((p) => la(p._id) && !p._hong).map((p) => check(p, '', 1))); X.n0 = dem(cuL.map((id) => pool[id]));
        const ly = mat.some((id) => hash(pool[id]) !== moc.bai[id].out) ? 'app có phần đã sửa tay' : moi.length < cuL.length / 2 ? `bản mới mới có ${moi.length} bài, bản đang dùng ${cuL.length} bài` : X.n1 < X.n0 * 0.8 ? `bản mới mới có ${X.n1} câu, bản đang dùng ${X.n0} câu` : '';
        if (ly) X.ly = 'OLMS đang nhập lại cả buổi, ' + ly; else { X.thay = 1; X.mat = mat; }
      }
      if (X.ly) ids.forEach((id) => khoa.add(id));
    });
    Object.keys(moc.buoi).forEach((k) => { const [c2, no] = k.split('/'); if (c2 === c && !G[c].some((g) => g.no === +no)) giu.push(`${c} buổi ${no}: tài khoản OLMS không thấy buổi này, app giữ nguyên`); });
    G[c].forEach((g0) => {
      const cua = new Set(moc.buoi[c + '/' + g0.no] || []), g = { ...g0, parts: g0.parts.filter((p) => !khoa.has(p._id) || cua.has(p._id)) };
      const w = `${c} buổi ${g.no}`, bk = c + '/' + g.no, at = L.findIndex((s) => s.no === g.no), s = L[at], ids = moc.buoi[bk];
      if (at < 0) { giu.push(`${w}: lộ trình của app không có buổi này`); return; }
      if (bad.has(g.no)) { if (g.parts.some((p) => !moc.bai[p._id] || moc.bai[p._id].raw !== p._raw)) giu.push(`${w}: app đã thêm hoặc bớt phần bằng tay, giữ bản trong app`); return; }
      if (!ids) { /* buổi mới */
        if (g._an) { giu.push(`${w}: tài khoản OLMS không thấy ${g._an}/${g._so + g._an} bài của buổi này, chưa đưa lên`); return; }
        if (g._trong > Math.max(1, g._so * 0.2)) { giu.push(`${w}: OLMS đang nhập dở (${g._trong}/${g._so} bài chưa có nội dung), chưa đưa lên`); return; }
        g.parts.forEach((p) => { if (p._hong) giu.push(`${w} · ${name(p)}: ${typeof p._hong === 'string' ? 'gặp ' + p._hong + ', giữ bản đang có tới khi làm thêm vào app' : 'nhập kiểu lạ, công cụ chưa đọc được'}`); });
        const parts = g.parts.filter((p) => !p._hong).map((p) => check(p, w)).filter((p) => p.pages.length), n = parts.reduce((k, p) => k + p.pages.length, 0);
        if (parts.length < 3 || n < 8) { giu.push(`${w}: mới có ${n} hoạt động làm được, chưa đưa lên`); return; }
        parts.forEach((p) => { placed.add(p._id); const goc = g.parts.find((x) => x._id === p._id); N.bai[p._id] = { raw: goc._raw, out: hash(p) }; });
        N.buoi[bk] = parts.map((p) => p._id); L[at] = build(dat(s, null, parts), parts); doi.push(`${w}: đưa lên buổi mới từ OLMS, ${parts.length} phần, ${n} hoạt động`); return;
      }
      const thay = !!(xet[g.no] || {}).thay; if (xet[g.no] && xet[g.no].ly) { giu.push(`${w}: ${xet[g.no].ly}, giữ nguyên buổi trong app`); ids.forEach((id) => placed.add(id)); return; }
      if (thay) { xet[g.no].mat.forEach((id) => { placed.add(id); delete N.bai[id]; }); doi.push(`${w}: OLMS nhập lại cả buổi, thay bằng bản mới (${xet[g.no].n1} câu, bản cũ ${xet[g.no].n0} câu). Cần soát lại tên buổi và bảng Tự đánh giá (công cụ tự đặt theo tên bài)`); }
      let ch = 0; const parts = [];
      g.parts.forEach((p) => {
        const m = moc.bai[p._id], r = pool[p._id], keep = () => parts.push({ ...r, key: p.key, _id: p._id });
        if (p._hong) { if (!m || m.raw !== p._raw) giu.push(`${w} · ${name(p)}: ${typeof p._hong === 'string' ? 'gặp ' + p._hong + ', giữ bản đang có tới khi làm thêm vào app' : 'nhập kiểu lạ, công cụ chưa đọc được'}`); if (r) keep(); return; }
        if (!r) {
          if (m && !m.giu) { return; } /* đã từng có trong app rồi bị bỏ bằng tay: không thêm lại */
          if (m && m.raw === p._raw) return; /* đã báo lần trước, OLMS chưa sửa */
          const q = check(p, w); if (!q.pages.length) { N.bai[p._id] = { raw: p._raw, giu: 1 }; return; }
          /* Bài cũ vừa mất, bài mới cùng tên hay cùng nội dung: học thuật nhập lại một bài với mã mới → thay tại chỗ, không để hai bản */
          const mat1 = ids.filter((id) => la(id) && !coO.has(id)), moi1 = g.parts.filter((x) => la(x._id) && !moc.bai[x._id]), doi1 = mat1.length === 1 && moi1.length === 1 && pool[mat1[0]].name === q.name && ids.indexOf(mat1[0]) === g.parts.findIndex((x) => x._id === p._id);
          const cuId = thay ? null : doi1 ? mat1[0] : ids.find((id) => la(id) && !coO.has(id) && !placed.has(id) && (hash(pool[id]) === hash(q) || name(pool[id]) === name(q)));
          if (cuId) {
            placed.add(cuId); const o = pool[cuId], sua = hash(o) !== moc.bai[cuId].out, ngan = dem([q]) < dem([o]) * 0.8;
            if (sua || ngan) { giu.push(`${w} · ${name(o)}: OLMS nhập lại bài này, ${sua ? 'app đã sửa tay' : 'bản mới ngắn hẳn'}, giữ bản trong app`); parts.push({ ...o, key: p.key, _id: cuId }); return; }
            delete N.bai[cuId]; N.bai[p._id] = { raw: p._raw, out: hash(q) }; parts.push(q); ch = 1; doi.push(`${w}: cập nhật ${name(q)}`); return;
          }
          N.bai[p._id] = { raw: p._raw, out: hash(q) }; parts.push(q); ch = 1; if (!thay) doi.push(`${w}: thêm ${name(q)}`); return;
        }
        if (!m || (m.raw === p._raw && !process.env.LUAT_MOI)) return keep(); /* LUAT_MOI=1: vừa sửa luật trong sua.js, dọn lại cả bài OLMS không đổi */
        if (m.raw === p._raw) { const q = check(p, '', 1); check(p, w); /* chỉ để nhắc lại chỗ đang giữ */ if (hash(r) !== m.out || q.pages.length < r.pages.length || hash(q) === hash(r)) return keep(); }
        if (hash(r) !== m.out) { giu.push(`${w} · ${name(r)}: OLMS có bản mới nhưng app đã sửa tay, giữ bản trong app`); return keep(); }
        if (m.raw !== p._raw && fixed.has(c + '/' + g.no + '/' + p.key, p._id)) { giu.push(`${w} · ${name(r)}: OLMS có bản mới nhưng phần này được chỉnh theo từng trang (scripts/olms/sua.js), giữ bản trong app`); return keep(); }
        const q = check(p, w), n = (x) => x.pages.reduce((k, a) => k + (a.qs ? a.qs.length : 1), 0);
        if (n(q) < n(r) * 0.8) { giu.push(`${w} · ${name(r)}: bản mới ngắn hẳn (${n(q)} câu, đang có ${n(r)}), có thể đang sửa dở, giữ bản trong app`); return keep(); }
        N.bai[p._id] = { raw: p._raw, out: hash(q) }; if (hash(q) === hash(r)) return keep();
        parts.push(q); ch = 1; doi.push(`${w}: cập nhật ${name(q)}`);
      });
      if (parts.length) parts.forEach((p) => placed.add(p._id));
      later.push({ g, thay, w, bk, at, s, ids, parts, ch, het: !parts.length });
    });
    /* Chỉ coi một bài là đã chuyển chỗ khi buổi mới của nó thật sự được đưa lên; còn lại giữ ở buổi cũ, không tự xóa */
    later.forEach(({ g, thay, w, bk, at, s, ids, parts, ch, het }) => {
      if (het) { giu.push(`${w}: OLMS không còn bài nào ở buổi này, app giữ nguyên buổi cũ`); return; }
      ids.forEach((id, i) => {
        if (placed.has(id)) return;
        if (!(thieuDe && id.startsWith('hw:'))) giu.push(`${w} · ${name(s.parts[i])}: OLMS đã bỏ hoặc chuyển bài này sang chỗ chưa đưa lên, app vẫn giữ ở buổi cũ`);
        const prev = ids.slice(0, i).reverse().map((x) => parts.findIndex((p) => p._id === x)).find((x) => x >= 0); parts.splice(prev == null ? 0 : prev + 1, 0, { ...s.parts[i], _id: id });
      });
      const idn = parts.map((p) => p._id); if (JSON.stringify(idn) !== JSON.stringify(ids)) { if (!ch) doi.push(`${w}: xếp lại thứ tự phần theo OLMS`); ch = 1; }
      if (ch) { const used = {}; parts.forEach((p) => { if (used[p.key]) { let k = 2; const b = p.key.replace(/\d+$/, ''); while (used[b + k]) k++; p.key = b + k; } used[p.key] = 1; }); N.buoi[bk] = idn; L[at] = build(thay ? dat(s, g, parts) : s, parts); }
    });
  });
  /* Đề luyện: mỗi đề một mã */
  const cur = repo.P, by = {}; cur.forEach((t) => { by[t.id] = t; });
  out.P = cur.slice(); const deMoi = thieuDe || gen.deRieng ? [] : gen.P; /* deRieng: từ 28/12/2026 đề lấy từ kho đề thi (de.js), gen.P chỉ để biết tài khoản có thấy kho đề, vì bài về nhà lấy từ đó */
  deMoi.forEach((t) => {
    const id = 'de:' + t.id, m = moc.bai[id], h = H(t), i = out.P.findIndex((x) => x.id === t.id);
    if (m && m.raw === h) return;
    if (!m) { if (i < 0) { out.P.push(t); N.bai[id] = { raw: h, out: h }; doi.push(`Đề luyện: thêm “${t.title}”`); } return; }
    if (i < 0) return;
    if (H(by[t.id]) !== m.out) { giu.push(`Đề luyện “${t.title}”: OLMS có bản mới nhưng app đã sửa tay, giữ bản trong app`); return; }
    if (t.qs.length < by[t.id].qs.length) { giu.push(`Đề luyện “${t.title}”: bản mới thiếu câu, giữ bản trong app`); return; }
    out.P[i] = t; N.bai[id] = { raw: h, out: h }; doi.push(`Đề luyện: cập nhật “${t.title}”`);
  });
  Object.keys(out.repo).forEach((c) => { const L = out.repo[c]; let n = 0; L.forEach((s, i) => { if (!cuKy(s)) return; const d = dat(s, null, s.parts); if (cuKy(d) || d.self === s.self) return; L[i] = { ...s, focus: d.focus, self: d.self }; n++; }); if (n) doi.push(`${c}: đặt lại trọng tâm và bảng Tự đánh giá của ${n} buổi theo đúng tên bài`); });
  /* tên buổi, trọng tâm, bảng Tự đánh giá sửa riêng */
  require('./sua-cau-moi.js').BUOI.forEach(([k, x, y]) => { const [c, no] = k.split('/'), L = out.repo[c] || [], i = L.findIndex((s) => s.no === +no && s.src === 'olms'); if (i < 0) return; const s = L[i], o = { title: s.title, sub: s.sub, focus: s.focus, self: s.self }; if (typeof x === 'object' && x) { L[i] = { ...s, ...x }; return; } if (x === null) { if (!s.focus.some((f) => f[0] === y[0])) L[i] = { ...s, focus: s.focus.concat([y]) }; return; } const t = JSON.stringify(o); if (t.includes(x) && !t.includes(y)) L[i] = { ...s, ...JSON.parse(t.split(x).join(y)) }; });
  if (deMoi.length) cur.forEach((t) => { if (!gen.P.some((x) => x.id === t.id)) giu.push(`Đề luyện “${t.title}”: không còn trên OLMS, app vẫn giữ`); });
  /* Tên bài học luôn theo đúng tên buổi trên OLMS (anh dặn 24/12/2026: để tên tự đặt thì nhìn hai bên tưởng hai khóa khác nhau). Buổi app tự soạn, OLMS chưa có thì giữ tên của app.
     Đồng thời ghi danh sách bài giống OLMS (src/js/data/nguon.js, app không hiện): bài chỉ có tên khi đủ phần, đúng thứ tự, cùng tên và từng phần đúng là bản dựng từ nội dung OLMS lúc này; lệch hay chưa so được thì không */
  const nguon = { bai: {}, de: [] }, lech = Object.keys((nguon0 || {}).bai || {}).filter((c) => !G[c]).map((c) => `${c}: lần này không thấy khóa trên OLMS`); /* khóa, đề lần này không so được thì về Demo */
  Object.keys(G).forEach((c) => {
    const L = out.repo[c]; if (!L) return; let n = 0; nguon.bai[c] = [];
    G[c].forEach((g) => {
      const i = L.findIndex((s) => s.no === g.no), ids = N.buoi[c + '/' + g.no] || []; if (i < 0 || L[i].src !== 'olms') return;
      if (g._ten && (L[i].title !== g._ten || L[i].sub)) { L[i] = { ...L[i], title: g._ten, sub: '' }; const cu = (repo.R[c] || []).find((s) => s.no === g.no) || {}; if (cu.title !== g._ten || cu.sub) n++; }
      const s = L[i], ly = g._thay ? 'app thay tranh OLMS chưa có bằng hình khác' : g._an ? `tài khoản không thấy ${g._an} bài` : ids.join() !== g.parts.filter((p) => !(N.bai[p._id] || {}).giu).map((p) => p._id).join() ? 'thiếu, thừa hoặc khác thứ tự phần' : '';
      /* sửa tay trong app rồi cũng thành luật ở sua.js: bản dựng lại trùng hệt bản trong app thì coi như chưa sửa tay, lần OLMS đổi sau lại tự cập nhật */
      if (!ly) g.parts.forEach((p) => { const m = N.bai[p._id], r = s.parts[ids.indexOf(p._id)]; if (m && !m.giu && !p._hong && r && m.raw === p._raw && hash(r) !== m.out && hash(r) === hash(check(p, '', 1))) m.out = hash(r); });
      const x = ly || g.parts.map((p) => { const m = N.bai[p._id], r = s.parts[ids.indexOf(p._id)]; return p._hong ? name(p) + ': có dạng câu app chưa đọc được' : m && m.giu ? '' : !m || m.raw !== p._raw ? name(p) + ': OLMS đã đổi, app chưa theo' : !r || hash(r) !== m.out ? name(p) + ': app đã sửa tay' : ''; }).find(Boolean);
      if (x) lech.push(`${c} buổi ${g.no}: ${x}`); else nguon.bai[c].push(g.no);
    });
    if (n) doi.push(`${c}: đặt tên ${n} bài học theo đúng tên trên OLMS`);
  });
  /* tên mọi bài của chặng có bài OLMS: file nguồn chép vào A.SYLLABUS để hộp chương trình, web giới thiệu cũng theo */
  nguon.ten = {}; Object.keys(out.repo).forEach((c) => { const t = {}; if (!out.repo[c].some((s) => s.src === 'olms')) return; out.repo[c].forEach((s) => { t[s.no] = s.title; }); nguon.ten[c] = t; });
  if (!thieuDe) nguon.de = deMoi.filter((t) => { const m = N.bai['de:' + t.id], r = out.P.find((x) => x.id === t.id); return m && r && m.raw === H(t) && H(r) === m.out; }).map((t) => t.id);
  return { ...out, nguon, lech, doi, giu, nho, thieu, sua: doi.filter((x) => /: cập nhật /.test(x)).length };
}
/* Tên buổi (chỉ khi thay cả buổi) lấy từ danh mục OLMS; trọng tâm và bảng Tự đánh giá lấy theo tên bài, vì bản cũ nhắc bài không còn ("làm lại Practice 3") */
const CU = /(?:Vocabulary|Grammar|Ngữ pháp|Practice|VSTEP|APTIS|Nghe|Đọc) (?:\d|[A-D]\b)/, cuKy = (s) => s.src === 'olms' && (s.self || []).some((x) => CU.test(x[1]));
/* Phần khởi động, làm lại, đề mới lặp ở mọi buổi: không phải trọng tâm */
const LAP = /^(?:Core bấm giờ|Bấm giờ: Core|Về đích|Luyện lại|Làm lại|Đề mới)/;
function dat(s, g, parts) {
  const ten = (re) => [...new Set(parts.filter((p) => re.test(p.name)).map((p) => p.title))], thuong = (x) => x.replace(/^(?:VSTEP|APTIS)(?: [AB][12])? /, '').replace(/\s*·\s*◷.*$/, '').replace(/^Bấm giờ: /, ''), mock = parts.filter((p) => /^Mock /.test(p.title)).length > 4;
  const T = String((g && g._ten) || '').split(/\s+[-–]\s+/), LAM = { Grammar: 'Ngữ pháp', Vocabulary: 'Từ vựng', Pronunciation: 'Phát âm', Listening: 'Nghe', Speaking: 'Nói', Writing: 'Viết', Production: 'Viết', Strategy: 'Chiến thuật', 'Exam practice': 'Làm bài thi', 'Mini Test': 'Làm bài thi', Task: 'Bài chính' };
  const VN = /^(Từ vựng|Ngữ pháp|Nghe|Đọc|Nói|Viết|Phát âm) (?!và )(?=\S)/, kn = (p) => (p.name === 'Luyện tập' && (p.title.match(VN) || [])[1]) || '', bo = (p) => (kn(p) ? p.title.replace(VN, '').replace(/^./, (x) => x.toUpperCase()) : p.title); /* APTIS B1 ghi "Luyện tập: Ngữ pháp ..." */
  const nhieu = (p) => /,.*&/.test(p.name) && /Grammar|Vocabulary/.test(p.name), gop = parts.some(nhieu); /* bài gộp nhiều kỹ năng: tên bài không nói rõ điểm ngữ pháp, giữ trọng tâm cũ */
  const L0 = parts.map((p, i) => [nhieu(p) ? 'Từ vựng, ngữ pháp' : kn(p) || LAM[p.name] || LAM[p.name.split(/,? /)[0]], LAM[p.name] === 'Làm bài thi' ? thuong(p.title) : bo(p).replace(/^Chính: (.)/, (m, x) => x.toUpperCase()), i + 1, p]).filter((x) => x[0] && !(x[0] === 'Làm bài thi' && LAP.test(x[3].title)));
  /* đề thi thử nhiều phần: gom theo kỹ năng cho gọn */
  const KN = /(?:^|· )(Nghe|Đọc|Viết|Nói)(?= )/, de = L0.filter((x) => x[0] === 'Làm bài thi' && KN.test(x[1])), L = de.length < 5 ? L0 : L0.filter((x) => !de.includes(x)).concat(['Nghe', 'Đọc', 'Viết', 'Nói'].map((k) => [k, de.filter((x) => x[1].match(KN)[1] === k).map((x) => x[2])]).filter((x) => x[1].length).map(([k, n]) => ['Làm bài thi', k, n.length > 1 ? `${n[0]}–${n[n.length - 1]}` : n[0]])), M = L.length > 6 ? L.filter((x) => x[0] !== 'Phát âm') : L;
  const them = (k) => parts.filter((p) => kn(p) === k).map(bo), F = [['G', ten(/Grammar/).concat(them('Ngữ pháp'))], ['V', ten(/Vocabulary/).concat(them('Từ vựng'))], [((s.focus || []).find((x) => !/^[GV]$/.test(x[0])) || ['VSTEP'])[0], mock ? ['Core và đủ 4 kỹ năng: Nghe, Đọc, Viết, Nói'] : de.length < 5 ? ten(/^(?:Exam practice|Mini Test)/).filter((x) => !LAP.test(x)).map(thuong).concat(ten(/^Task$/).filter((x) => /^Chính: (?:Nói|Nghe|Đọc|Viết|Thư) Phần/.test(x)).map((x) => x.replace('Chính: ', ''))) : ['Đủ 4 kỹ năng: Nghe, Đọc, Viết, Nói']]].filter((x) => x[1].length).map(([k, v]) => [k, v.join('; ')]);
  /* tối đa 7 dòng, bài thi và bài chính luôn có mặt; bài thi mà cả phần là tự nói, tự viết thì dặn nói lại, viết lại */
  const CHINH = /^(?:Làm bài thi|Bài chính)$/, con = Math.max(0, 7 - M.filter((x) => CHINH.test(x[0])).length); let dem7 = 0;
  const lam = (p, k) => !!p && p.pages.filter((g) => g.kind === k).length > p.pages.length / 2, M7 = M.filter((x) => CHINH.test(x[0]) || dem7++ < con).slice(0, 7);
  const self = M7.map(([k, t, n, p]) => [t.startsWith(k + ' ') ? t : `${k}: ${t}`, k === 'Nói' || (CHINH.test(k) && lam(p, 'speak')) || (k === 'Làm bài thi' && /^(?:Nói|Speaking)/.test(t)) ? `Xem lại Phần ${n} rồi nói lại một lần` : k === 'Viết' || (CHINH.test(k) && lam(p, 'write')) || (k === 'Làm bài thi' && /^(?:Viết|Writing|Luận|Thư)/.test(t)) ? `Xem lại Phần ${n} rồi viết lại một lần` : `Xem lại Phần ${n} rồi làm lại các câu sai`]);
  return { ...s, ...(T[0] ? { title: T[0] } : {}), sub: (T[0] ? T.slice(1).join(' - ') : s.sub || '').replace(/ by the teacher(?=[.!]?$)/, ''), focus: F.length && !gop ? F : s.focus, self: self.length > 2 ? self : s.self };
}
/* r = dấu cấu trúc từng phần của buổi (tên, số trang, loại trang): phần nào đổi dấu thì app chỉ xóa tiến độ của phần đó, phần đổi chỗ thì tiến độ đi theo (src/js/demo.js) */
const dau = (P) => P.map((p) => H([p.title, p.pages.map((g) => g.kind + (g.qs || []).length)]).slice(0, 5)).join('.');
function build(s, parts) {
  const P = parts.map(({ _id: a, _raw: b, _hong: h, _cho: e, ...p }) => p), { parts: x, self, ...o } = s;
  return { ...o, mins: P.reduce((n, p) => n + p.mins, 0), src: 'olms', r: dau(P), parts: P, self };
}
module.exports = { dau, merge, hash, H };
if (require.main !== module) return;

const arg = (k) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : ''; };
global.window = { App: {}, addEventListener() {}, location: { hash: '', search: '' } }; global.localStorage = { getItem: () => null, setItem() {} };
global.document = { addEventListener() {}, querySelector: () => null, documentElement: { dataset: {} } };
const A = window.App; A.esc = String; A.views = {}; A.icon = new Proxy({}, { get: () => () => '' });
JSON.parse(fs.readFileSync(path.join(root, 'src/thu-tu-ma.json'), 'utf8')).app.filter((f) => f.startsWith('src/js/data/')).forEach((f) => require(path.join(root, f)));
const QT = require(path.join(root, 'src/js/qt.js')), MA = require('./sua-ma.json'), LUAT = require('./sua.js').fixed, fixed = { has: (k, id) => LUAT.has(k) && MA[k] === id };
let thieuDau = 0; /* mọi buổi OLMS đều mang dấu, để lần đổi đầu tiên cũng giữ được tiến độ của phần không đổi */
const gen = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')), MF = path.join(__dirname, 'moc.json'), moc = JSON.parse(fs.readFileSync(MF, 'utf8'));
Object.values(gen.R).forEach((L) => L.forEach((s) => s.parts.forEach((p) => p.pages.forEach((g) => { if (g.kind === 'order') QT.migrate(g); }))));
const repo = { R: { ...A.COURSE_SESSIONS, 'vstep-b1ft': A.VSTEP_SESSIONS }, P: A.PRACTICE.filter((t) => /-olms-/.test(t.id)) };
require('./tep.js').goc(repo); /* ảnh, file nghe đã nén trong app: so bài bằng địa chỉ OLMS */
/* Phần "Luyện thêm" (them: 1) là bài tự soạn thêm vào cuối buổi, không có trên OLMS: gỡ ra trước khi so, so xong gắn lại */
const THEM = {}; Object.keys(repo.R).forEach((c) => repo.R[c].forEach((s) => { const t = s.parts.filter((p) => p.them); if (!t.length) return; THEM[c + '/' + s.no] = t; s.parts = s.parts.filter((p) => !p.them); s.mins = s.parts.reduce((n, p) => n + p.mins, 0); }));
const ganThem = (Q) => Object.keys(Q).forEach((c) => (Q[c] || []).forEach((s) => { const t = THEM[c + '/' + s.no]; if (!t || s.parts.some((p) => p.them)) return; s.parts = s.parts.concat(t); s.mins = s.parts.reduce((n, p) => n + p.mins, 0); }));
const cu = JSON.parse(JSON.stringify(repo));
Object.values(repo.R).forEach((L) => L.forEach((s) => { if (s.src === 'olms' && !s.r) { s.r = dau(s.parts); thieuDau = 1; } }));
const R = merge({ gen, repo: JSON.parse(JSON.stringify(repo)), moc, fixed, nguon: A.NGUON, err: (g) => { try { return QT.owns(g.kind) || ['mc', 'match', 'order'].includes(g.kind) ? QT.err(g, {}) : []; } catch (e) { return ['sai cấu trúc']; } } });
R.giu = [...(gen.chua || []), ...new Set(R.giu)];
/* Bài đang giữ được nhắc lại mỗi lượt tới khi OLMS sửa: hoạt động thiếu tranh, thiếu tiếng chỉ phát hiện ở lượt bài đổi, nên nhớ theo mã bài */
{
  const con = {}, cu = moc.giu || {}, ten = {}; Object.values(gen.R).forEach((L) => L.forEach((s) => s.parts.forEach((p) => { ten[p._id] = p._raw; })));
  Object.keys(R.nho).forEach((id) => { con[id] = { raw: ten[id], ly: R.nho[id] }; });
  if (!process.env.LUAT_MOI) Object.keys(cu).forEach((id) => { if (!con[id] && ten[id] === cu[id].raw) { con[id] = cu[id]; cu[id].ly.forEach((x) => { if (!R.giu.includes(x)) R.giu.push(x); }); } });
  R.moc.giu = con;
}
ganThem(R.repo); ganThem(cu.R);
if (JSON.stringify(R.nguon) !== JSON.stringify(A.NGUON)) R.doi.push('Danh sách bài giống OLMS: xếp lại theo lần so này'); /* tên bài trong hộp chương trình đi theo file này nên cũng phải build */
R.moc.giuBam = H(R.giu);
if (process.env.OLMS_IDX) R.moc.idx = process.env.OLMS_IDX;
const md = ['', R.doi.length ? `**Đã đưa vào app (${R.doi.length}):**` : '**Không có gì mới để đưa vào app.**', ...R.doi.map((x) => '- ' + x), '', ...(R.giu.length ? [`**Đang giữ lại, cần xem trên OLMS (${R.giu.length}):**`, ...R.giu.map((x) => '- ' + x)] : ['Không có bài nào bị giữ lại.']), ''].join('\n');
console.log(md);
console.log(`Bài giống OLMS: ${Object.keys(R.nguon.bai).map((c) => c + ' ' + R.nguon.bai[c].length).join(', ')}, đề luyện ${R.nguon.de.length}` + (R.lech.length ? '\nChưa giống OLMS:\n- ' + R.lech.join('\n- ') : ''));
const BAO = arg('--bao'); if (BAO) fs.writeFileSync(BAO, md);
/* Cầu chì: gần nửa số bài đổi trong một lượt thì nhiều khả năng tài khoản đọc được ít hơn (vd bị ẩn đáp án), không phải học thuật sửa. Đúng là sửa thật thì chạy với DOI_NHIEU=1 */
const TONG = Object.values(moc.buoi).flat().length;
if (R.sua > Math.max(50, TONG * 0.4) && !process.env.DOI_NHIEU) { console.log(`DUNG=${R.sua}/${TONG} bài đổi cùng một lượt, có thể tài khoản OLMS không đọc được đủ đáp án. App giữ nguyên.`); process.exit(5); }
if (process.argv.includes('--ghi')) {
  require('./ghi.js').save(R.doi.length || thieuDau ? { R: R.repo, P: R.P, cu } : null, root);
  require('./ghi.js').nguon(R.nguon, root);
  fs.writeFileSync(MF, JSON.stringify(R.moc, null, 0).replace(/("(?:[a-z]+:)?[^"]{6,}":(?:\{|\[))/g, '\n$1') + '\n');
}
console.log('SO_DOI=' + R.doi.length + '\nGIU_MOI=' + (R.moc.giuBam === moc.giuBam ? 0 : 1));
