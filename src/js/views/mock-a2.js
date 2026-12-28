/* Thi thử dạng nhiều phần (secs): đề A2 (Đọc → Nghe → Viết), đề APTIS (Core → Đọc → Nghe → Viết → Nói), đề TOEIC. File này đánh số câu, so đáp án câu điền; màn thi: next/man/thi-thu/ThiNhieuPhan.tsx, mayNhieuPhan.ts.
   Loại phần 'qt': các dạng câu của qt.js (ghép danh sách, sắp xếp đoạn, điền bảng, tả tranh...) dùng trong đề thi. Mỗi câu chiếm số thứ tự bằng số ý (vd 6–10);
   điểm theo ý (A.qt.points, công tắc RULES.partial), tắt thì sai một ý là mất cả câu. Dạng tự chấm (mw, pic, rd) có trong P.list nhưng không vào P.items, không tính điểm. */
(function (A) {
  const norm = (s) => String(s || '').toLowerCase().replace(/[’‘`´ʼ′']/g, '').replace(/\b(a\.m\.|am|p\.m\.|pm|vnd|dong|weeks?)\b/g, '').replace(/[^a-z0-9.:, ]/g, ' ').replace(/\s+/g, ' ').trim();
  const numish = (s) => norm(s).replace(/[.,: ]/g, '');
  A.mockFill = (val, answers) => {
    const v = norm(val); if (!v) return false;
    return answers.some((x) => norm(x) === v || (/\d/.test(x) && numish(x) === numish(val)));
  };
  /* Đảo phương án trắc nghiệm cố định theo đề (giữ nguyên thứ tự nếu là số/giờ) */
  function seeded(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 10000) / 10000; }; }
  function mix(opts, a, seed, fixed) {
    const idx = opts.map((x, i) => i);
    if (!fixed && !opts.every((o) => /^\d/.test(o))) { const r = seeded(seed); for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; } }
    return { opts: idx.map((k) => opts[k]), a: idx.indexOf(a) };
  }

  /* Đánh số câu trong từng kỹ năng và chuẩn hóa thành danh sách câu hỏi */
  A.mockBuild = (T) => {
    return T.secs.map((S) => {
      let n = Math.max(1, +S.start || 1) - 1; const qs = []; /* start: số của câu đầu (TOEIC: phần Đọc bắt đầu từ câu 101) */
      const parts = S.parts.map((P, pi) => {
        const items = [], list = [];
        const add = (q) => { q.n = ++n; q.part = pi; items.push(q); qs.push(q); return q; };
        if (P.type === 'cloze') P.qs.forEach((q) => add({ kind: 'ch', opts: q[0], a: q[1], ex: q[2] }));
        if (P.type === 'match') P.qs.forEach((q) => add({ kind: 'mt', q: q[0], a: q[1], ex: q[2] }));
        if (P.type === 'fill') P.form.forEach((f) => add({ kind: 'fl', label: f[0], ans: f[1], ex: f[2], pre: f[3] || '', suf: f[4] || '' }));
        if (P.type === 'mcq' && P.qs) P.qs.forEach((q, i) => { const m = mix(q[1], q[2], T.id + S.k + pi + i, P.fixed || T.fixed); add({ kind: 'ch', q: q[0], opts: m.opts, a: m.a, ex: q[3], para: q[4], ev: q[5] }); });
        if (P.type === 'mcq' && P.items) P.items.forEach((it, i) => { const m = mix(it.opts, it.a, T.id + S.k + pi + i, P.fixed || T.fixed); add({ kind: 'ch', q: it.q, opts: m.opts, a: m.a, ex: it.ex, audio: it.audio, script: it.script, g: S.k + pi + '-' + i }); });
        if (P.type === 'mcq1') P.qs.forEach((q, i) => { const m = mix(q[1], q[2], T.id + S.k + pi + i, P.fixed || T.fixed); add({ kind: 'ch', q: q[0], opts: m.opts, a: m.a, ex: q[3] }); });
        if (P.type === 'sets') A.mockSets.build(P = Object.assign({}, P), add, mix, S.k + pi); /* đề TOEIC: views/mock-sets.js */
        if (P.type === 'qt') (P.qs || []).forEach((Q, i) => {
          const g = Q.audio ? { audio: Q.audio, script: Q.script, g: S.k + pi + '-' + i } : {}, w = A.qt.raw(Q, null).n;
          if (!w) return list.push(Object.assign({ kind: 'sf', Q, n: 'x' + pi + '-' + i, part: pi }, g));
          const q = add(Object.assign({ kind: 'qt', Q, w, ex: Q.ex }, g)); q.m = n = q.n + w - 1; list.push(q);
        });
        return Object.assign({}, P, { items, list, raw: P.items, g: S.k + pi });
      });
      return Object.assign({}, S, { parts, qs });
    });
  };
})(window.App);
