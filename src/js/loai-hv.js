/* Loại học viên và bảng "ai thấy khối nào" (hội đồng chuyên gia 23/12/2026; docs/16-ai-thay-gi.md).
   Mọi chỗ hỏi "học viên này có nên thấy khối X không" gọi A.hien('<khối>'), không tự xét c.owned:
   c.owned vẫn đúng khi khóa ĐÃ HẾT HẠN, nên xét owned là lẫn người hết hạn với người đang học. */
(function (A) {
  const live = (c) => A.courseAccess(c.id) === 'on', own = () => (A.COURSES || []).filter((c) => c && c.owned);
  /* 'khach' chưa đăng nhập · 'moi' chưa mua khóa nào · 'het' mọi khóa đã hết hạn · 'hoc' còn ít nhất một khóa còn hạn */
  A.loaiHV = () => { if (A.auth && A.auth.guest) return 'khach'; const L = own(); return !L.length ? 'moi' : L.some(live) ? 'hoc' : 'het'; };
  /* Đã học hay làm bài lần nào chưa (kể cả học thử) */
  A.daLam = () => { const st = A.store.get(); return (st.tests || []).length > 0 || Object.keys(st.mix || {}).length > 0 || Object.keys(st.lessons || {}).some((id) => A.didSes(id)); };
  /* Kỳ thi người chưa mua đã tự chọn (lúc còn là khách, hoặc trong form tư vấn); '' là chưa chọn */
  A.kyDaChon = () => { const st = A.store.get(), P = A.planned ? A.planned() : {}; return P.ex || (st.gExPick && A.examList().includes(st.gExam) ? st.gExam : ''); };
  /* Kỳ thi còn hạn đứng trước, kỳ thi đã hết hạn đứng sau; cùng loại thì giữ thứ tự cũ */
  A.xepKy = (L) => { const on = (e) => (own().some((c) => c.exam === e && live(c)) ? 0 : own().some((c) => c.exam === e) ? 1 : 2); return L.map((e, i) => [e, on(e), i]).sort((a, b) => a[1] - b[1] || a[2] - b[2]).map((x) => x[0]); };

  /* Khối → loại học viên được thấy. Khối không có trong bảng thì ai cũng thấy */
  const BANG = {
    lotrinh: ['hoc'],          /* thẻ và mục Lộ trình đến ngày thi: chia việc từ các buổi của khóa còn hạn */
    thu: ['moi', 'het'],       /* khối học thử ở Trang chủ */
    moduleThu: ['hoc'],        /* thẻ module làm thử ngay trên Trang chủ; loại khác thấy hàng gọn */
    goiChuaMua: ['hoc', 'het'], /* Hồ sơ: ô Mentor, Module còn ghi "Chưa mua" */
    muaThem: ['hoc']           /* nút Mua thêm: hết hạn thì chỉ còn một nút Gia hạn */
  };
  A.hien = (k) => {
    const l = A.loaiHV();
    if (k === 'tiendo') return l !== 'moi' || A.daLam(); /* Tiến độ, Sổ câu sai: có bài rồi mới có gì để xem */
    if (k === 'dangkythi') return !(l === 'moi' && A.kyDaChon() === 'TOEIC'); /* người đã mua: A.examRegFor */
    return !BANG[k] || BANG[k].includes(l);
  };
})(window.App);
