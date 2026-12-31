/* Chỉ dùng cho bản xem thử (scripts/be-giang/ban-thu.sh): hai khóa này chưa có trên app, tạo khung khóa tạm để mở được bài. Mở trang trống thì vào thẳng bài của window.BAN_THU (nen | sw2). */
(function (A) {
  const C = A.COURSES.find((c) => c.id === 'toeic-450');
  A.COURSES.push(Object.assign({}, C, { id: 'toeic-nen', target: 'Nền', title: 'Khóa nền A1–A2', targetName: 'Nền tảng', band: 'Khóa nền A1–A2', out: 'A2', sessions: 1 }));
  A.COURSE_INFO['toeic-nen'] = Object.assign({}, A.COURSE_INFO['toeic-450'], { name: 'Khóa nền A1–A2', from: '', to: '' });
  A.SYLLABUS['toeic-nen'] = [];
  const chiNen = window.BAN_THU === 'nen'; /* bản nền không kèm video, tiếng của S+W 2 nên giấu khóa đó */
  if (!chiNen) {
  A.COURSES.push(Object.assign({}, C, { id: 'toeic-sw2', target: 'S+W 2', title: 'TOEIC S+W 2', targetName: 'Speaking và Writing', band: 'TOEIC Speaking và Writing', out: 'S+W 2', sessions: 1 }));
  A.COURSE_INFO['toeic-sw2'] = Object.assign({}, A.COURSE_INFO['toeic-450'], { name: 'TOEIC Speaking và Writing 2', from: '', to: '' });
  A.SYLLABUS['toeic-sw2'] = [];
  } else window.addEventListener('load', () => { delete A.COURSE_SESSIONS['toeic-sw2']; });
  const dau = chiNen ? '#/khoa-hoc/toeic-nen/buoi-1/phan-1' : '#/khoa-hoc/toeic-sw2/buoi-2/phan-1';
  if (!A.loc || !A.loc.hash || /^#\/?$/.test(A.loc.hash)) window.addEventListener('load', () => { if (/^(#\/?)?$/.test((A.loc || location).hash)) A.loc.hash = dau; });
})(window.App);
