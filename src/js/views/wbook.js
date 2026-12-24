/* Sổ câu sai riêng của Luyện tập và của Thi thử (sai ở đâu có sổ ở đó, không gom chung với sổ của buổi học).
   Màn sổ: next/man/luyen-tap/SoCauSaiDe.tsx. Cùng giao diện và cùng nút với Sổ câu sai buổi học: Làm lại câu sai, Làm lại câu này, Đã hiểu, Hỏi Mentor câu này.
   Mỗi câu sai lưu một bản chụp gọn (đề bài, phương án, đáp án, giải thích, chỗ lấy ngữ cảnh) để sổ không phụ thuộc màn làm bài.
   Làm lại ngay trong sổ: chọn lại đáp án (hoặc gõ lại với câu điền), đúng thì câu sang mục Đã xong.
   Dạng câu khác Trắc nghiệm giữ nguyên câu hỏi ở r.qx (A.wbSnap) để làm lại đúng dạng; r.pr = [số ý đúng, tổng ý] khi đúng một phần. */
(function (A) {
  const { esc, icon, store } = A;
  const BOOK = {
    p: { key: 'pwrong', url: () => A.url.practiceWrong() },
    m: { key: 'mwrong', url: () => A.url.mockWrong() }
  };
  const W = (b) => { const s = store.get(); return (s[BOOK[b].key] = s[BOOK[b].key] || {}); };
  /* Kỳ thi của một câu trong sổ: theo đề nguồn (src); câu Luyện nhanh, luyện theo dạng thuộc ngân hàng VSTEP */
  const exOf = (r) => { const T = A.practiceOf(r.src) || (A.MOCKS || []).find((x) => x.id === r.src); return T ? A.examOf(T) : 'VSTEP'; };
  const norm = (s) => String(s || '').toLowerCase().replace(/[’‘`´ʼ′']/g, '').replace(/[^a-z0-9.:, ]/g, ' ').replace(/\s+/g, ' ').trim();

  /* Ghi kết quả một câu: sai thì vào sổ (hoặc tăng số lần sai), đúng thì câu đang mở chuyển sang Đã xong */
  A.wbook = {
    note(b, key, ok, make) {
      const B = W(b), e = B[key];
      if (ok) { if (e && e.st === 'open') { e.st = 'fixed'; e.t = Date.now(); } return; }
      B[key] = Object.assign(make(), { st: 'open', n: ((e && e.n) || 0) + 1, t: Date.now() });
    },
    save: () => store.save(),
    count: (b, src, ex) => Object.values(W(b)).filter((x) => x.st === 'open' && (!src || x.src === src) && (!ex || exOf(x) === ex)).length,
    /* Trang Luyện tập, Thi thử gọi khi đổi kỳ thi: sổ mở ra lọc sẵn theo kỳ thi đang xem */
    exam(b, ex) { const SK = 'itts-wb-' + b; const f = JSON.parse(sessionStorage.getItem(SK) || '{}'); if (f.ex !== ex) { f.ex = ex; sessionStorage.setItem(SK, JSON.stringify(f)); } },
    /* Nút dẫn vào sổ, đã lọc sẵn theo một đề (dùng ở màn kết quả) */
    link(b, src, label) {
      const n = A.wbook.count(b, src); if (!n) return '';
      return `<button class="btn b-r" data-wbgo="${b}:${esc(src || '')}">${icon.redo(16)} ${label || 'Làm lại câu sai'} <i class="ws-badge">${n}</i></button>`;
    }
  };

  /* Cho màn sổ (next/man/luyen-tap/SoCauSaiDe.tsx) */
  Object.assign(A.wbook, {
    so: W, kyThi: exOf,
    /* Câu hỏi gốc của dạng khác Trắc nghiệm: bản chụp r.qx, câu ghi từ trước khi có bản chụp thì tìm theo khóa "<đề>:<số>" */
    cauGoc(r) { if (r.qx) return r.qx; const m = /^(.*):(\d+)$/.exec(r.k || ''), T = m && A.practiceOf(m[1]), q = T && T.qs && T.qs[+m[2]]; return A.qIsT(q) ? q : null; },
    dungChu: (r, go) => (r.ans || []).some((x) => norm(x) === norm(go))
  });

  /* Nút "Làm lại câu sai" ở màn kết quả: mở sổ, lọc sẵn theo đề vừa làm */
  document.addEventListener('click', (e) => {
    const g = e.target.closest && e.target.closest('[data-wbgo]'); if (!g) return;
    e.preventDefault(); e.stopPropagation();
    const [b, src] = g.dataset.wbgo.split(':'); if (!BOOK[b]) return;
    sessionStorage.setItem('itts-wb-' + b, JSON.stringify({ src: src || 'all', sk: 'all', st: 'open' }));
    A.loc.hash = BOOK[b].url();
  }, true);
})(window.App);
