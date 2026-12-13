/* Cài đặt chung chỉnh trong trang quản trị (mục Cài đặt app): quy tắc học, điểm XP, thanh toán, danh hiệu cuối phần, chữ trang chủ.
   Mọi chỗ trong app đọc qua A.rule(), A.payInfo()... lúc dùng (không chép ra hằng số khi tải trang), nên sửa trong admin là app đổi theo. */
(function (A) {
  /* Quy tắc học */
  A.RULES = {
    unlockPct: 90, /* % số hoạt động đúng để mở phần sau và buổi sau */
    hearts: 5, /* số tim mỗi phần học */
    dailyGoal: 50, /* mục tiêu XP mỗi ngày mặc định của học viên mới */
    goalOptions: [30, 50, 100, 150], /* lựa chọn mục tiêu XP trong Hồ sơ */
    planMins: [30, 45, 60, 90, 120], /* lựa chọn số phút học mỗi ngày trong Lộ trình */
    streakShields: 1, /* lượt giữ chuỗi tặng sẵn cho học viên mới */
    demoAccount: true, /* bản demo: người dùng có sẵn dữ liệu mẫu đầy đủ, tự làm mới mỗi ngày (src/js/demo.js). Tắt khi chạy thật */
    xp: { right: 10, combo: 5, session: 20, practiceQ: 5, practiceSubmit: 20, drillWrong: 1, drillBonus: 10, mockQ: 3, mockDone: 40 },
    /* Nhà tiên tri (thẻ Việc hôm nay ở Trang chủ): trọng số từng yếu tố khi tính tỷ lệ đậu, số bài có chấm điểm tối thiểu, các mốc đổi câu thoại */
    odds: { wScore: 55, wProgress: 20, wHabit: 10, wTime: 15, minTests: 2, recent: 6, lv1: 40, lv2: 70, lv3: 90 }
  };
  /* Thanh toán: tài khoản nhận tiền và các cách thanh toán. id của cách thanh toán là mã hệ thống (bank, momo, zalopay, vnpay), không đổi */
  /* Ngân hàng, số tài khoản, chủ tài khoản: trung tâm chưa công bố công khai, để trống cho admin điền (app báo "đang cập nhật" và chỉ hotline) */
  A.PAYMENT = {
    bankName: '', accountNo: '', accountName: '', refPrefix: 'TT', holdMins: 15,
    methods: [
      { id: 'bank', on: true, short: 'Chuyển khoản', name: 'Chuyển khoản ngân hàng (VietQR)', sub: 'Quét mã bằng app ngân hàng bất kỳ, số tiền và nội dung điền sẵn', ic: 'bank' },
      { id: 'momo', on: true, short: 'MoMo', name: 'Ví MoMo', sub: 'Quét mã bằng ứng dụng MoMo', ic: 'wallet' },
      { id: 'zalopay', on: true, short: 'ZaloPay', name: 'ZaloPay', sub: 'Quét mã bằng ứng dụng ZaloPay hoặc Zalo', ic: 'wallet' },
      { id: 'vnpay', on: true, short: 'VNPay', name: 'VNPay', sub: 'QR VNPay, thẻ ATM nội địa hoặc thẻ quốc tế trên trang của VNPay', ic: 'card' }
    ]
  };
  /* Thông tin trung tâm (lấy từ ieltsthetutors.edu.vn, trang Giới thiệu, 12/12/2026) */
  A.CONTACT = {
    company: 'Công ty TNHH Dịch vụ Giáo dục The Tutors', brand: 'The Tutors', hotline: '0907345178', email: 'meandyourstutor@gmail.com',
    website: 'https://ieltsthetutors.edu.vn', facebook: 'https://www.facebook.com/ieltsthetutors',
    branches: [
      '04 Trần Văn Giáp, phường Phú Thạnh, TP. HCM (cũ: Q. Tân Phú)',
      '18 Thống Nhất, phường Phú Thọ Hòa, TP. HCM (cũ: Q. Tân Phú)',
      '60/2A Ung Văn Khiêm, phường Thạnh Mỹ Tây, TP. HCM (cũ: Q. Bình Thạnh)',
      '85 Trần Minh Quyền, phường Vườn Lài, TP. HCM (cũ: Q. 10)',
      '379 Nguyễn Trọng Tuyển, phường Tân Sơn Hòa, TP. HCM (cũ: Q. Tân Bình)'
    ]
  };
  /* Danh hiệu ở màn cuối mỗi phần học, theo % hoạt động đúng (min). Dùng chung cho mọi phần nên lời không gắn với một kỹ năng */
  A.LESSON_RANKS = [
    { min: 90, title: 'Học Bá Chính Hiệu', desc: 'Gần như không trượt câu nào. Giữ phong độ này nhé!' },
    { min: 60, title: 'Cao Thủ Đang Lên', desc: 'Nắm được phần lớn rồi, xem lại vài câu sai là chắc.' },
    { min: 30, title: 'Tập Sự Chăm Chỉ', desc: 'Đã hiểu một phần, làm lại câu sai để nhớ lâu hơn.' },
    { min: 0, title: 'Chiến Binh Không Bỏ Cuộc', desc: 'Ai cũng từng vấp. Làm lại lượt nữa là khác ngay!' }
  ];
  /* Chữ trang chủ */
  A.UI_TEXT = {
    heroTitle: 'Hôm nay học gì nào?',
    heroNote: 'Mỗi buổi khoảng 45 phút, gồm nhiều hoạt động ngắn làm lần lượt.'
  };

  /* Tour hướng dẫn dùng app (src/js/tour.js): bé đồng hành dẫn học viên đi một vòng, tự chạy lần đầu vào Trang chủ,
     xem lại bằng nút dấu hỏi trên thanh trên cùng. Mỗi bước chỉ vào một chỗ trên giao diện (at: mã trong A.TOUR_AT).
     Chỗ không có trên màn hình đang dùng (vd. Tiến độ trên điện thoại) thì tự bỏ qua bước đó.
     Trong lời: {be} = tên bé đang chọn, {pct} = mốc mở khóa buổi sau. */
  A.TOUR = [
    { at: 'center', title: 'Chào bạn, mình là {be}!', text: 'Mình dẫn bạn đi một vòng app, chưa tới 1 phút. Bấm Tiếp nhé.', mood: 'hi', on: true },
    { at: 'resume', title: 'Học tiếp bài đang dở', text: 'Bấm đây để vào đúng buổi bạn đang học. Mỗi buổi gồm nhiều hoạt động ngắn, làm lần lượt từng trang.', mood: 'ok', on: true },
    { at: 'buddy', title: 'Chọn bạn đồng hành', text: 'Mỗi bé một tính cách. Bé cổ vũ khi bạn làm đúng và nhắc bài khi bạn sai. Đổi bé lúc nào cũng được.', mood: 'hi', on: true },
    { at: 'today', title: 'Việc hôm nay', text: 'App chia sẵn việc từng ngày đến ngày thi. Làm hết việc hôm nay là bạn đang đi đúng lộ trình.', mood: 'think', on: true },
    { at: 'odds', title: 'Nhà tiên tri {be}', text: 'Mình đoán tỷ lệ bạn đậu mục tiêu từ điểm làm đề, tiến độ khóa, độ đều đặn và lộ trình. Bấm “Dựa vào gì?” để xem chi tiết.', mood: 'think', on: true },
    { at: 'courses', title: 'Khóa học', text: 'Các khóa VSTEP, APTIS của bạn và danh sách buổi học. Làm đúng từ {pct}% là mở buổi sau.', mood: 'ok', on: true },
    { at: 'practice', title: 'Luyện tập', text: 'Luyện riêng Nghe, Đọc, Viết, Nói và từng dạng câu. Câu làm sai tự vào Sổ câu sai để ôn lại.', mood: 'think', on: true },
    { at: 'mock', title: 'Thi thử', text: 'Làm đề đủ kỹ năng, bấm giờ như thi thật. Xong có điểm quy đổi và lời giải từng câu.', mood: 'think', on: true },
    { at: 'modules', title: 'Module khác', text: 'Học thêm từ vựng theo chủ đề, luyện gõ, nghe chép, nhìn tranh đoán từ, shadowing.', mood: 'ok', on: true },
    { at: 'examreg', title: 'Đăng ký thi', text: 'Xem lịch thi, lệ phí và nộp hồ sơ đăng ký thi ngay trên app.', mood: 'ok', on: true },
    { at: 'progress', title: 'Tiến độ', text: 'Xem bạn đã học tới đâu, kỹ năng nào mạnh, kỹ năng nào cần luyện thêm.', mood: 'think', on: true },
    { at: 'stats', title: 'Chuỗi ngày và XP', text: 'Học mỗi ngày để giữ chuỗi, làm đúng để nhận XP. Bấm vào để xem lịch và chi tiết.', mood: 'combo', on: true },
    { at: 'profile', title: 'Hồ sơ', text: 'Tên, ngày thi, mục tiêu mỗi ngày, bé đồng hành và giao diện sáng hoặc tối.', mood: 'ok', on: true },
    { at: 'tutor', title: 'Hỏi Tutor', text: 'Vướng chỗ nào thì bấm vào bé ở góc này, ghi câu hỏi để Tutor trả lời.', mood: 'hi', on: true },
    { at: 'help', title: 'Xem lại hướng dẫn', text: 'Cần xem lại thì bấm nút này. Chúc bạn học vui!', mood: 'win', on: true }
  ];

  /* ---------- Đọc cài đặt (có giá trị dự phòng nếu bản nháp thiếu hoặc sai) ---------- */
  const DEF = JSON.parse(JSON.stringify({ RULES: A.RULES, PAYMENT: A.PAYMENT }));
  const num = (v, d) => (typeof v === 'number' && isFinite(v) ? v : d);
  A.rule = (k) => { const R = A.RULES || {}; return k in DEF.RULES && typeof DEF.RULES[k] === 'number' ? num(R[k], DEF.RULES[k]) : R[k] != null ? R[k] : DEF.RULES[k]; };
  A.xpRule = (k) => num(((A.RULES || {}).xp || {})[k], DEF.RULES.xp[k]);
  A.oddsRule = (k) => num(((A.RULES || {}).odds || {})[k], DEF.RULES.odds[k]);
  A.passPct = () => Math.max(0, Math.min(100, A.rule('unlockPct')));
  A.pass = () => A.passPct() / 100;
  A.dailyGoal = (p) => +(p && p.dailyGoal) || A.rule('dailyGoal');
  A.payInfo = () => Object.assign({}, DEF.PAYMENT, A.PAYMENT || {});
  A.payMethods = () => { const L = (A.payInfo().methods || []).filter((m) => m && m.id && m.on !== false); return L.length ? L : DEF.PAYMENT.methods; };
  A.contact = () => A.CONTACT || {};
  A.lessonRank = (r) => { const L = (A.LESSON_RANKS || []).filter((x) => x && x.title).slice().sort((a, b) => num(b.min, 0) - num(a.min, 0)); return L.find((x) => r * 100 >= num(x.min, 0)) || L[L.length - 1] || { title: 'Hoàn thành', desc: '' }; };
})(window.App);
