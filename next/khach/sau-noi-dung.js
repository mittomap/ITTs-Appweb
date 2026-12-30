/* Chèn ngay SAU src/js/content.js: bản nháp, bản xuất bản, bản sao lưu mở sau này đều đi qua A.contentFill nên cũng được sửa địa chỉ */
(function (A) {
  const f = A.contentFill; A.contentFill = function (k) { return A.mayChuEp(k, f.apply(A, arguments)); };
  ['MENTOR_ROOM', 'AFI'].forEach(function (k) { A.mayChuEp(k, A[k]); if (A.CONTENT_PUBLISHED) A.mayChuEp(k, A.CONTENT_PUBLISHED[k]); });
})(window.App);
