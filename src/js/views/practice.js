/* Luyện tập: bài làm dở, bài đã nộp gần nhất của từng đề. Màn danh sách đề, màn làm đề: next/man/luyen-tap/ */
(function (A) {
  const { store } = A;

  /* Bài luyện đã nộp gần nhất của từng đề (store.last), để học viên xem lại đáp án, giải thích: link A.url.result(id) trên thẻ đề và ở Lịch sử (Tiến độ).
     Giữ 40 đề mới nhất. Đề sửa trong admin làm đổi số câu, hay phần Nói (không lưu câu trả lời) thì không có gì để xem: trả null */
  const lastMap = () => { const s = store.get(); return s.last && typeof s.last === 'object' ? s.last : (s.last = {}); };
  A.lastResult = (id) => { const R = (store.get().last || {})[id], T = R && A.PRACTICE.find((x) => x.id === id); return T && T.skill !== 'mixed' && T.skill !== 'speaking' && (R.n || 0) === (T.qs || []).length ? R : null; };
  A.saveLast = (T, o) => { const M = lastMap(); M[T.id] = JSON.parse(JSON.stringify(Object.assign({ at: Date.now(), n: (T.qs || []).length }, o))); Object.keys(M).sort((a, b) => M[b].at - M[a].at).slice(40).forEach((k) => delete M[k]); };

  /* Bài không bấm giờ đang làm dở: { n, tot } (tot = 0: bài Viết) hoặc null */
  A.practiceDraft = (t) => { let D = null; try { D = JSON.parse(localStorage.getItem('itts-exam-' + t.id + '-l') || 'null'); } catch (e) { D = null; } if (!D) return null;
    const n = Object.keys(D.picks || {}).filter((k) => D.picks[k] != null && D.picks[k] !== '').length; return n || String(D.text || '').trim() ? { n, tot: (t.qs || []).length } : null; };
})(window.App);
