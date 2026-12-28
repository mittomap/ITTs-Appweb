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
  /* Bài sửa trong admin (kể cả đổi thứ tự, đổi số bài) thì không còn chắc giống OLMS nữa: về Demo */
  const la = (cid, s) => laBai(cid, s.no) && !(A.baiSuaTay && A.baiSuaTay(cid, s));
  A.laOlms = (cid, no) => { const s = A.sessionsOf(cid).find((x) => x.no === +no); return !!s && la(cid, s); };
  /* Một bài học: s có no; cid là mã chặng */
  A.nguonBai = (cid, s) => (A.nguonOn() ? tag(la(cid, s)) : '');
  /* Một chặng: một nhãn nếu mọi bài cùng nguồn, hai nhãn kèm số bài nếu lẫn */
  A.nguonChang = (c) => { if (!A.nguonOn()) return ''; const L = A.sessionsOf(c.id); if (!L.length) return ''; const n = L.filter((s) => la(c.id, s)).length;
    return n && n < L.length ? `<span class="ng-hai">${tag(1, n)} ${tag(0, L.length - n)}</span>` : tag(n); };
  /* Topic từ vựng, bài nghe chép (k: 'VTOPICS', 'CHEP') */
  A.nguonKho = (k, x) => (A.nguonOn() ? tag(x.src === 'olms' && A.khoGoc(k, x)) : '');
  /* Đề: src 'olms' do scripts/olms/de.js ghi; đã sửa trong admin thì về Demo. Đề Luyện tập trích từ đề Thi thử (_t) thì theo đề gốc */
  A.nguonDe = (id) => { if (!A.nguonOn()) return ''; const f = (L) => (L || []).find((x) => x && x.id === id), t = f(A.PRACTICE) || f(A.MOCKS), m = t && t._t ? (A.MOCKS || []).find((x) => x.id === t._t) : t; return tag(!!m && m.src === 'olms' && A.khoGoc('MOCKS', m)); };
})(window.App);
