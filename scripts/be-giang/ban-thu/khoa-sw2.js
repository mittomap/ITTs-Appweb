/* Chỉ dùng cho bản xem thử (scripts/be-giang/ban-thu.sh): khóa TOEIC Speaking và Writing chưa có trên app, tạo khung khóa tạm để mở được Bài 2. */
(function (A) {
  const C = A.COURSES.find((c) => c.id === 'toeic-450');
  A.COURSES.push(Object.assign({}, C, { id: 'toeic-sw2', target: 'S+W 2', title: 'TOEIC S+W 2', targetName: 'Speaking và Writing', band: 'TOEIC Speaking và Writing', out: 'S+W 2', sessions: 1 }));
  A.COURSE_INFO['toeic-sw2'] = Object.assign({}, A.COURSE_INFO['toeic-450'], { name: 'TOEIC Speaking và Writing 2', from: '', to: '' });
  A.SYLLABUS['toeic-sw2'] = [];
  if (!A.loc || !A.loc.hash || /^#\/?$/.test(A.loc.hash)) window.addEventListener('load', () => { if (/^(#\/?)?$/.test((A.loc || location).hash)) A.loc.hash = '#/khoa-hoc/toeic-sw2/buoi-2/phan-1'; });
})(window.App);
