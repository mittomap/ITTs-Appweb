/* Công cụ tự học: Bộ sưu tập từ vựng và module Luyện gõ nhanh (chép theo mẫu, nghe chép) */
(function (A) {
  const { store } = A;

  /* ---------- Bộ sưu tập từ vựng ---------- */
  A.vtopic = (id) => A.VTOPICS.find((t) => t.id === id);
  A.khoSo = (k) => (A.KHO_SO || {})[k] || (A[k] || []).length; /* số topic, số bài chép: đúng cả khi gói 'khotu', 'khochep' chưa tải (sessionsload.js) */
  /* Ảnh trên OLMS nặng (bìa 100 KB đến vài MB): lấy bản thu nhỏ do chính máy chủ OLMS làm sẵn. Ảnh khác giữ nguyên địa chỉ */
  A.anhNho = (u, w) => { const m = /^(https:\/\/olms\.[\w.-]+)(\/api\/media\/file\/.+)$/.exec(String(u || '')); return m ? m[1] + '/_next/image?url=' + encodeURIComponent(m[2]) + '&w=' + w + '&q=75' : u; };
  A.vocabList = () => {
    const out = [], seen = new Set();
    A.VSTEP_SESSIONS.forEach((s) => s.parts.forEach((p) => p.pages.forEach((q) => {
      if (q.kind !== 'cards') return;
      (q.items || []).forEach((it) => { /* khung buổi chưa tải nội dung: chưa có thẻ từ */
        const k = it[0].toLowerCase(); if (seen.has(k)) return; seen.add(k);
        out.push({ w: it[0], m: it[1], ex: it[2] || '', sno: s.no, stitle: s.title, sid: s.id });
      });
    })));
    const NB = (store.get().notebook || {}), co = {};
    (A.VTOPICS || []).forEach((t) => t.words.forEach((w) => {
      if (!NB[w[0]]) return; const k = w[0].toLowerCase(), cu = co[k]; if (cu && !cu.m.toLowerCase().split('; ').includes(String(w[5]).toLowerCase())) cu.m += '; ' + w[5]; /* một từ ở hai topic, hai nghĩa (shower): giữ cả hai */
      if (seen.has(k)) return; seen.add(k);
      out.push(co[k] = { w: w[0], m: w[5], ex: w[9], topic: t.name, img: /[/.]/.test(w[3]) ? w[3] : '' });
    }));
    const PV = (store.get().pvocab || {});
    Object.keys(PV).forEach((w) => { const k = w.toLowerCase(); if (seen.has(k)) return; seen.add(k); out.push({ w, m: PV[w][0], ex: '', topic: 'Luyện tập' }); });
    (A.VOCAB_TOPICS || []).forEach((t) => t[1].forEach((it) => {
      const k = it[0].toLowerCase(); if (seen.has(k)) return; seen.add(k);
      out.push({ w: it[0], m: it[1], ex: it[2] || '', topic: t[0] });
    }));
    return out;
  };
  /* Màn Sổ tay từ vựng, Luyện gõ nhanh, Nghe chép: next/man/module/SoTayTu.tsx, LuyenGo.tsx (React) */

  /* ---------- Tập viết: chép theo mẫu ---------- */
  /* Bài mẫu viết phần lớn bằng tiếng Việt (vd bài tự sửa lỗi) thì không đưa vào Luyện gõ */
  const laTiengViet = (t) => { const w = String(t).split(/\s+/), v = w.filter((x) => /[ăđơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i.test(x)).length; return v > 3 && v / w.length > 0.1; };
  A.copyTexts = () => {
    const out = [];
    A.vocabList().filter((v) => v.ex).forEach((v, i) => out.push({ id: v.sno ? 'ex' + i : 'tu-' + v.w.toLowerCase().replace(/[^a-z0-9]+/g, '-') /* từ tự lưu: mã theo chính từ đó, lưu thêm từ khác thì kết quả cũ không nhảy sang câu khác */, lv: 'short', title: v.w, sub: v.sno ? 'Bài ' + v.sno : 'Topic ' + (v.topic || ''), text: v.ex }));
    A.VSTEP_SESSIONS.forEach((s) => s.parts.forEach((p) => p.pages.forEach((q, gi) => {
      if (q.kind === 'speak' && q.sample) out.push({ id: s.id + 'sp' + gi, lv: 'para', title: 'Đoạn nói mẫu', sub: 'Bài ' + s.no + ' · ' + s.title, text: q.sample });
      if (q.kind === 'write' && q.sample) out.push({ id: s.id + 'wr' + gi, lv: 'essay', title: 'Bài viết mẫu', sub: 'Bài ' + s.no + ' · ' + s.title, text: q.sample });
    })));
    for (let i = out.length - 1; i >= 0; i--) if (laTiengViet(out[i].text)) out.splice(i, 1);
    (A.COPY_EXTRA || []).forEach((x, i) => out.push({ id: 'x' + i, lv: x.lv, title: x.title, sub: 'Mẫu câu VSTEP', text: x.text }));
    /* Một buổi có nhiều đoạn nói, bài viết ở các phần khác nhau thì mã trùng nhau (bấm bài sau lại mở bài trước): bài trùng thêm đuôi, bài đầu giữ mã cũ để kết quả đã lưu còn đúng */
    const dem = {}; out.forEach((x) => { const n = dem[x.id] = (dem[x.id] || 0) + 1; if (n > 1) x.id += '-' + n; });
    return out;
  };
})(window.App);
