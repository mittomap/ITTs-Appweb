/* Danh mục khóa học theo kỳ thi và mục tiêu đầu ra */
(function (A) {
  /* Mỗi kỳ thi có nhiều khóa theo mục tiêu đầu ra. owned: học viên đã mua (dữ liệu mẫu cho bản demo).
     content: khóa đã có bài học. Hiện chỉ VSTEP B1 có nội dung. */
  A.EXAMS = {
    VSTEP: { color: '#E11D2A', full: 'Chứng chỉ tiếng Anh bậc 3–5 theo khung năng lực ngoại ngữ 6 bậc dùng cho Việt Nam' },
    IELTS: { color: '#1E3A8A', full: 'International English Language Testing System' },
    APTIS: { color: '#0F766E', full: 'Bài thi tiếng Anh APTIS của Hội đồng Anh' }
  };
  A.LEVEL_COLORS = { A2: '#0E7490', B1: '#15803D', B2: '#1D4ED8', C1: '#6D28D9', '5.5': '#B45309', '6.5': '#1D4ED8' };
  A.COURSES = [
    { id: 'vstep-b1', exam: 'VSTEP', target: 'B1', targetName: 'Bậc 3 (B1)', band: 'Điểm VSTEP 4.0–5.5', owned: true, content: true, sessions: 8, mins: 45,
      short: 'Giao tiếp tự tin trong tình huống quen thuộc, làm chắc 4 kỹ năng theo đúng dạng đề VSTEP.3-5.' },
    { id: 'vstep-b2', exam: 'VSTEP', target: 'B2', targetName: 'Bậc 4 (B2)', band: 'Điểm VSTEP 6.0–8.0', owned: true, content: false, sessions: 10, mins: 60,
      short: 'Trình bày và lập luận rõ ràng, nâng điểm Viết và Nói lên bậc 4.' },
    { id: 'vstep-a2', price: 2500000, exam: 'VSTEP', target: 'A2', targetName: 'Nền tảng (A2)', band: 'Chuẩn bị trước khi vào B1', owned: false, content: false, sessions: 8, mins: 45,
      short: 'Lấy lại gốc ngữ pháp và từ vựng cơ bản trước khi luyện đề VSTEP.' },
    { id: 'vstep-c1', price: 5000000, exam: 'VSTEP', target: 'C1', targetName: 'Bậc 5 (C1)', band: 'Điểm VSTEP 8.5–10', owned: false, content: false, sessions: 10, mins: 60,
      short: 'Dùng tiếng Anh linh hoạt, học thuật, chinh phục bậc 5.' },
    { id: 'ielts-55', price: 6000000, exam: 'IELTS', target: '5.5', targetName: 'Band 5.5', band: 'IELTS Academic & General', owned: false, content: false, sessions: 12, mins: 60,
      short: 'Nắm chắc 4 kỹ năng và chiến thuật làm bài để đạt band 5.5.' },
    { id: 'ielts-65', price: 7500000, exam: 'IELTS', target: '6.5', targetName: 'Band 6.5', band: 'IELTS Academic & General', owned: false, content: false, sessions: 14, mins: 60,
      short: 'Tăng độ chính xác và độ đa dạng ngôn ngữ để lên band 6.5.' },
    { id: 'aptis-b2', price: 4000000, exam: 'APTIS', target: 'B2', targetName: 'CEFR B2', band: 'Core và 4 kỹ năng', owned: false, content: false, sessions: 10, mins: 45,
      short: 'Ôn Core (Ngữ pháp & Từ vựng) cùng 4 kỹ năng theo bậc CEFR.' }
  ];
  A.findCourse = (id) => A.COURSES.find((c) => c.id === id) || (id === 'vstep' ? A.COURSES[0] : null);
  A.courseName = (c) => c.exam + ' ' + c.target;
  A.MAIN_COURSE = 'vstep-b1';
  /* Giá mẫu (tạm) và ưu đãi */
  A.DISCOUNT = 0.3;
  A.money = (n) => n.toLocaleString('vi-VN') + 'đ';
  A.salePrice = (c) => Math.round(c.price * (1 - A.DISCOUNT) / 1000) * 1000;

  /* Định dạng đề VSTEP.3-5 (nguồn: vstep.vnu.edu.vn/test-format) */
  A.VSTEP_FORMAT = [
    { skill: 'listening', time: '~40 phút', parts: '3 phần, 35 câu trắc nghiệm', what: 'Thông báo ngắn, hội thoại, bài nói chuyện/bài giảng' },
    { skill: 'reading', time: '60 phút', parts: '4 bài đọc, 40 câu trắc nghiệm', what: 'Tổng độ dài khoảng 1.900–2.050 từ, độ khó tăng dần' },
    { skill: 'writing', time: '60 phút', parts: '2 bài', what: 'Bài 1: thư/email khoảng 120 từ (1/3 điểm). Bài 2: bài luận khoảng 250 từ (2/3 điểm)' },
    { skill: 'speaking', time: '12 phút', parts: '3 phần', what: 'Tương tác xã hội, thảo luận giải pháp, phát triển chủ đề' }
  ];
  A.VSTEP_LEVELS = [
    { band: 'Dưới 4.0', level: 'Không xét', note: 'Chưa đạt bậc 3' },
    { band: '4.0 – 5.5', level: 'Bậc 3 (B1)', note: 'Giao tiếp các tình huống quen thuộc' },
    { band: '6.0 – 8.0', level: 'Bậc 4 (B2)', note: 'Trình bày, lập luận rõ ràng' },
    { band: '8.5 – 10', level: 'Bậc 5 (C1)', note: 'Sử dụng linh hoạt, hiệu quả' }
  ];
  A.vstepLevel = (s) => s >= 8.5 ? 'C1' : s >= 6 ? 'B2' : s >= 4 ? 'B1' : 'Chưa đạt B1';
})(window.App);
