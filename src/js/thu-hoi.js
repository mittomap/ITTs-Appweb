/* Trung tâm thu hồi gói từ trang Học viên ở admin (src/admin/hoc-vien.js). Lệnh đi chung đường với lần cấp: tk.gs act cap (thu) → dong-bo.js nhanCap → hàm này, mỗi mã một lần.
   c.thu = { loai: 'app', kt } đóng gói học của kỳ thi đó (cả nhóm bán chung, vd VSTEP và APTIS), { loai: 'mentor' } đóng mọi gói Mentor đang có.
   dong = giờ thu hồi, ghi trên từng khóa, từng lần mua Mentor và trên store.mentor: A.account(), A.mentor() (account.js) coi là đã hết, dong-bo.js dùng để bản cũ ở máy khác không làm gói sống lại.
   Mua hay được cấp lại sau đó thì tính như người mới. Tiến độ học giữ nguyên. Máy chủ tính quyền Mentor theo cùng mốc: mentor.gs mqQuyenTk, next/lib/may-chu/quyen-mentor.ts */
(function (A) {
  A.thuHoi = (c) => {
    const st = A.store.get(), T = +c.at || Date.now(), W = c.thu || {}, sau = (x) => +x.at > T; /* mua, được cấp sau lúc thu hồi mà app mở trước khi nhận lệnh: giữ */
    if (W.loai === 'mentor') { A.mentor(); const M = st.mentor; M.buys.forEach((x) => { if (!x.demo && !x.dong && !sau(x)) x.dong = T; }); if (M.unl && !M.unl.demo && !sau(M.unl)) M.unl = null; Object.assign(M, { used: M.usedDemo || 0, pend: 0, dong: T }); return; }
    A.account(); const EX = A.packOf(W.kt), G = []; /* thu một kỳ thi là đóng cả nhóm bán chung */
    st.account.items.forEach((i) => { if (i.demo || sau(i) || !EX.includes((A.findCourse(i.cid) || {}).exam)) return; Object.assign(i, { months: 0, ext: 0, extD: 0, dong: T }); delete i.afi; G.push(i.cid); });
    /* Suất tài trợ đã mở các khóa này: quên phần đã cộng, để web thu hồi suất sau đó không trừ thêm vào gói học viên mua lại */
    Object.values(st.afi || {}).forEach((R) => { if (R && R.how) G.forEach((id) => { delete R.how[id]; }); });
  };
  /* Tên thứ vừa bị thu hồi, dùng cho câu báo */
  A.thuTen = (W) => (W.loai === 'mentor' ? A.uiTx('thuMt') : A.uiTx('thuApp', { goi: A.packName(W.kt) }));
})(window.App);
