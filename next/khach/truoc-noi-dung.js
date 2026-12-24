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
