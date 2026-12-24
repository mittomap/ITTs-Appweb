/* Đề luyện Tổng hợp (#/luyen-tap/tong-hop/<đề>): một đề trộn nhiều dạng bài, làm từng phần, không bấm giờ, xem đáp án ngay.
   Mỗi phần chạy như một đề một kỹ năng qua một "đề con" (A.mixPart). Màn làm đề, chuyển phần, kết quả cả đề: next/man/luyen-tap/TongHop.tsx, mayTongHop.ts.
   Bài làm giữ ở hồ sơ học viên: S.mix[<mã đề>] = { p: { <phần>: bài làm }, fin: đã ghi kết quả cả đề }. Dữ liệu mẫu: data/practice-mix.js. */
(function (A) {
  const { store } = A;
  const bag = () => { const s = store.get(); return (s.mix = s.mix || {}); };
  /* Phần bi của đề P dưới dạng một đề một kỹ năng; mã "đề~phần" */
  A.mixPart = (P, bi) => { const B = P.blocks[bi]; return Object.assign({}, B, { id: P.id + '~' + bi, mixOf: P, bi, course: P.course, exam: P.exam, level: P.level, mins: P.mins, part: B.title || '', title: P.title + ' · ' + (B.title || A.skMeta(B.skill).name) }); };
  A.practiceOf = (id) => { const L = A.PRACTICE || [], m = /^(.*)~(\d+)$/.exec(String(id || '')), T = L.find((x) => x.id === (m ? m[1] : id)); return m ? (T && T.blocks && T.blocks[+m[2]] ? A.mixPart(T, +m[2]) : null) : T || null; };
  /* Tình trạng một đề: n phần đã xong, on = đang làm dở */
  A.mixState = (P) => { const D = bag()[P.id], tot = (P.blocks || []).length, n = D ? Object.keys(D.p).filter((k) => D.p[k].done && +k < tot).length : 0; return { n, tot, on: !!(D && Object.keys(D.p).length && n < tot) }; };
})(window.App);
