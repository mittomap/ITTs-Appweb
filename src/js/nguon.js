/* Nhãn OLMS / Demo cho đội The Tutors kiểm nội dung (anh yêu cầu 24/12/2026).
   OLMS = bài đã so và giống OLMS (tên, đủ phần, nội dung); Demo = bài tự soạn, hoặc chưa so, còn lệch.
   Danh sách ở A.NGUON (src/js/data/nguon.js) do công cụ kéo OLMS ghi mỗi lần chạy, nên OLMS có bài mới hay đổi bài thì nhãn tự đổi.
   Học viên thật không cần nhãn này: công tắc RULES.nguonOn ở admin, mục Sẵn sàng mở bán; bật Đang bán thật thì nhãn tự ẩn.
   Trình duyệt chạy tự động (chụp ảnh cho web, Sổ tay, quay video) không vẽ nhãn, trừ khi đặt localStorage itts-nhan = 1. */
(function (A) {
  const N = () => A.NGUON || {}, thuNhan = () => { try { return localStorage.getItem('itts-nhan') === '1'; } catch (e) { return false; } };
  A.nguonOn = () => (A.RULES || {}).nguonOn !== false && !(A.selling && A.selling()) && (!navigator.webdriver || thuNhan());
  const tag = (olms, n) => `<span class="tag ng-tag ${olms ? 't-blu' : 't-amb'}">${A.esc(A.uiTx(olms ? 'ngOlms' : 'ngDemo'))}${n ? ' ' + n : ''}</span>`;
  const laBai = (cid, no) => ((N().bai || {})[cid] || []).includes(+no);
  A.laOlms = (cid, no) => laBai(cid, no);
  /* Một bài học: s có no; cid là mã chặng */
  A.nguonBai = (cid, s) => (A.nguonOn() ? tag(laBai(cid, s.no)) : '');
  /* Một chặng: một nhãn nếu mọi bài cùng nguồn, hai nhãn kèm số bài nếu lẫn */
  A.nguonChang = (c) => { if (!A.nguonOn()) return ''; const L = A.sessionsOf(c.id); if (!L.length) return ''; const n = L.filter((s) => laBai(c.id, s.no)).length;
    return n && n < L.length ? tag(1, n) + ' ' + tag(0, L.length - n) : tag(n); };
  A.nguonDe = (id) => (A.nguonOn() ? tag((N().de || []).includes(id)) : '');
})(window.App);
