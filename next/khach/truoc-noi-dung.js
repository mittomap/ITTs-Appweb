/* Chèn ngay TRƯỚC src/js/content.js (scripts/chuan-bi.mjs): bản Next.js luôn gọi máy chủ của chính nó (/api/may-chu), không bao giờ gọi Google Sheet của bản cũ,
   kể cả khi nội dung đã xuất bản hay bản nháp trên máy còn giữ địa chỉ cũ. */
window.ITTS_MAY_CHU = location.origin + '/api/may-chu';
(function (A) {
  A.mayChuEp = function (k, v) { /* v: giá trị của khóa k; trả về bản đã đúng địa chỉ */
    if (!v || typeof v !== 'object') return v;
    if (k === 'MENTOR_ROOM') v.api = window.ITTS_MAY_CHU; else if (k === 'AFI') v.api = '';
    return v;
  };
  ['MENTOR_ROOM', 'AFI'].forEach(function (k) { A.mayChuEp(k, A[k]); if (window.ITTS_CONTENT) A.mayChuEp(k, window.ITTS_CONTENT[k]); });
})(window.App);
/* Khóa, bài học, đề từ database (window.ITTS_BAI ở /content-data.js, lib/may-chu/kho.ts). App học viên: khung bài và thẻ đề, nội dung từng khóa tải sau ở /bai/<khóa>-<bản>.js.
   Trang quản trị: đủ nội dung (window.ITTS_BAI_DU, khach/kho.ts tải trước). Kho trống thì app mở được nhưng chưa có bài */
(function (A) {
  var K = window.ITTS_BAI, D = window.ITTS_BAI_DU, G = window.ITTS_GOI, C = {}, V = [];
  if (K) {
    A.COURSES = K.COURSES; A.COURSE_INFO = K.COURSE_INFO; A.SYLLABUS = K.SYLLABUS;
    Object.keys(D ? K.goi : K.khung).forEach(function (cid) { if (cid === 'de') return; var L = D ? D[cid] : K.mo(K.khung[cid]); if (cid === K.chinh) V = L; else C[cid] = L; });
    A.PRACTICE = D ? (D.de || {}).PRACTICE || [] : K.the.P; A.MOCKS = D ? (D.de || {}).MOCKS || [] : K.the.M;
    if (G) Object.keys(K.goi).forEach(function (t) { G[t === K.chinh ? 'main' : t] = '/bai/' + t + '-' + K.goi[t] + '.js'; });
  } else { A.PRACTICE = []; A.MOCKS = []; }
  A.COURSE_SESSIONS = C; A.VSTEP_SESSIONS = V;
  A.VSTEP_UPCOMING = ((A.SYLLABUS || {})[(K || {}).chinh || 'vstep-b1'] || []).slice(V.length).map(function (x) { return { no: x[0], title: x[1], focus: x[2] }; });
  /* Bài đã sửa trong admin: nhãn OLMS / Demo (nguon.js) */
  A.BAI_SUA = (K && K.sua) || [];
  window.ITTS_BAI_BAN = K ? K.rev : 0; try { delete window.ITTS_BAI; delete window.ITTS_BAI_DU; } catch (e) { /* bỏ qua */ }
})(window.App);
