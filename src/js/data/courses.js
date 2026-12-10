/* Danh mục khóa học. VSTEP đang mở; IELTS và APTIS sẽ bổ sung sau. */
(function (A) {
  A.COURSES = [
    {
      id: 'vstep', name: 'VSTEP', status: 'open',
      full: 'Chứng chỉ tiếng Anh bậc 3–5 (B1–C1) theo khung năng lực ngoại ngữ 6 bậc dùng cho Việt Nam',
      short: 'Luyện 4 kỹ năng Nghe, Đọc, Viết, Nói theo đúng định dạng đề VSTEP.3-5.',
      color: '#E11D2A', levels: 'B1 · B2 · C1'
    },
    {
      id: 'ielts', name: 'IELTS', status: 'soon',
      full: 'International English Language Testing System',
      short: 'Lộ trình IELTS Academic & General theo band mục tiêu.',
      color: '#1D4ED8', levels: 'Band 4.0 – 8.0',
      plan: [['Listening', '4 phần, 40 câu'], ['Reading', '3 bài đọc, 40 câu'], ['Writing', 'Task 1 và Task 2'], ['Speaking', '3 phần, 11–14 phút']]
    },
    {
      id: 'aptis', name: 'APTIS', status: 'soon',
      full: 'Bài thi tiếng Anh APTIS của Hội đồng Anh',
      short: 'Ôn Core (Ngữ pháp & Từ vựng) cùng 4 kỹ năng theo bậc CEFR.',
      color: '#1E9E57', levels: 'A1 – C',
      plan: [['Core', 'Ngữ pháp & Từ vựng'], ['Listening', 'Nghe thông tin & ý chính'], ['Reading', 'Đọc hiểu theo cấp độ'], ['Writing & Speaking', 'Bài tập theo 4 phần']]
    }
  ];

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
