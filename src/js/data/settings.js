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
    /* Mốc mở khóa chỉ là gợi ý: học viên mở trước được bất kỳ buổi/phần nào. Lời nhắc khi mở trước: {s} = buổi/phần định mở, {prev} = buổi/phần nên học trước, {pct} = mốc, {be} = tên bé */
    skipBadge: 'Gợi ý: học xong {prev} trước',
    skipBtn: 'Mở {s}',
    skipTitle: 'Mở {s} luôn nhé?',
    skipAsk: '{be} khuyên học xong {prev} trước (đúng từ {pct}%) để theo kịp bài. Bạn đã mua khóa nên vẫn mở được bất cứ lúc nào.',
    skipOk: 'Mở {s}',
    skipBack: 'Học {prev} trước',
    skipAll: 'Mở toàn bộ buổi và phần của khóa',
    /* Tự đánh giá cuối buổi: chữ trên 2 nút chọn của mỗi tiêu chí và nhãn trước gợi ý ôn lại (tiêu chí, gợi ý soạn trong từng buổi) */
    selfYes: 'Chắc chắn',
    selfNo: 'Chưa chắc',
    selfTip: 'Nếu chưa chắc:',
    /* Quyền vào bài: chưa mua hoặc khóa đã hết hạn thì chỉ học thử trialSes buổi đầu; buổi sau hiện trang mời mua / gia hạn. {khoa} = tên khóa, {ngay} = ngày hết hạn, {n} = số buổi học thử */
    trialSes: 1,
    lockNoneTitle: 'Buổi này dành cho học viên của khóa',
    lockNoneText: 'Bạn đang học thử {n} buổi đầu của {khoa}. Mua khóa để học tiếp toàn bộ, tiến độ đã làm vẫn giữ nguyên.',
    lockExpTitle: 'Khóa đã hết hạn',
    lockExpText: '{khoa} đã hết hạn từ {ngay}. Gia hạn để học tiếp, tiến độ và ghi chú của bạn vẫn còn nguyên.',
    titleHint: 80, /* Danh hiệu: khóa đã học từ bao nhiêu % số buổi thì thẻ khóa nhắc "còn n buổi nữa là nhận danh hiệu..." */
    odds: { wScore: 55, wProgress: 20, wHabit: 10, wTime: 15, minTests: 2, recent: 6, lv1: 40, lv2: 70, lv3: 90 }
  };
  /* Cỡ hiển thị: uiZoom = cỡ trên máy tính (%), 90 = như trình duyệt thu nhỏ 90%, app thoáng hơn. Điện thoại, máy tính bảng dọc (dưới 1024px) luôn 100% để chữ không quá nhỏ. Áp ở A.applyUiZoom (util.js) */
  A.DISPLAY = { uiZoom: 90 };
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
  /* Thông tin trung tâm (lấy từ ieltsthetutors.edu.vn, trang Giới thiệu, 12/12/2026; Zalo và hotline anh cập nhật 15/12/2026) */
  A.CONTACT = {
    company: 'Công ty TNHH Dịch vụ Giáo dục The Tutors', brand: 'The Tutors', hotline: '0907 345 178', zalo: '0359 253 864', email: 'meandyourstutor@gmail.com',
    website: 'https://ieltsthetutors.edu.vn', facebook: 'https://www.facebook.com/ieltsthetutors', facebook2: 'https://www.facebook.com/thetutorseducation',
    branches: [
      '04 Trần Văn Giáp, phường Phú Thạnh, TP. HCM (cũ: Q. Tân Phú)',
      '18 Thống Nhất, phường Phú Thọ Hòa, TP. HCM (cũ: Q. Tân Phú)',
      '60/2A Ung Văn Khiêm, phường Thạnh Mỹ Tây, TP. HCM (cũ: Q. Bình Thạnh)',
      '85 Trần Minh Quyền, phường Vườn Lài, TP. HCM (cũ: Q. 10)',
      '379 Nguyễn Trọng Tuyển, phường Tân Sơn Hòa, TP. HCM (cũ: Q. Tân Bình)'
    ]
  };
  /* Được tư vấn trước (hộp Mua thêm, src/js/account.js): lựa chọn đầu danh sách cho người chưa muốn chọn gói. Chọn nó thì thay nút Thanh toán
     bằng gửi họ tên + số điện thoại (Zalo) cho trung tâm; trang quản trị xem ở mục Yêu cầu tư vấn. on: false để ẩn lựa chọn. */
  A.CONSULT = {
    on: true,
    title: 'Được tư vấn trước',
    sub: 'Chưa chọn gói, cần hỏi thêm',
    intro: 'Để lại số điện thoại, trung tâm gọi lại tư vấn, chọn gói vừa sức, không tốn phí.',
    notePh: 'Ví dụ: nên gia hạn 6 hay 12 tháng, có cần Mentor không',
    ok: 'Gửi yêu cầu tư vấn',
    doneTitle: 'Đã gửi yêu cầu tư vấn',
    doneText: 'Trung tâm sẽ gọi hoặc nhắn Zalo cho bạn trong giờ làm việc. Bạn cứ học tiếp nhé!'
  };
  /* Hỏi Mentor qua Zoom (trang #/hoi-mentor, src/js/mentorq.js, src/js/views/mentor.js): mỗi ngày có các khung giờ trực, mỗi phòng Zoom một mentor.
     Học viên có gói Mentor ghi câu hỏi rồi xếp hàng; ai xếp trước vào trước. Mentor bấm mời người kế tiếp ở trang quản trị › Hàng chờ Mentor.
     Đến lượt mà không vào trong callSecs giây thì gọi lại, quá maxCalls lần thì chuyển người kế tiếp. Ngoài giờ trực thì gửi câu hỏi bằng chữ.
     days: ngày trực trong tuần (1 = Thứ 2 … 6 = Thứ 7, 0 = Chủ nhật). Giờ dạng 09:00, giờ Việt Nam.
     Tên mentor không nhập ở đây: lấy theo phòng Zoom (tên cuộc họp, tên chủ phòng) khi đã nối máy chủ; chưa nối thì chỉ hiện tên phòng.
     api: địa chỉ máy chủ chạy thử (Apps Script, đuôi /exec), để trống = bản demo trong trình duyệt. zoomVer: phiên bản Zoom Meeting SDK (npm @zoom/meetingsdk). */
  A.MENTOR_ROOM = {
    on: true,
    slots: [
      { name: 'Ca sáng', from: '09:00', to: '12:00', on: true },
      { name: 'Ca chiều tối', from: '15:00', to: '20:00', on: true }
    ],
    days: [1, 2, 3, 4, 5, 6, 0],
    rooms: [
      { id: 'p1', name: 'Phòng 1', on: true },
      { id: 'p2', name: 'Phòng 2', on: true },
      /* Phòng đặc biệt: có giờ riêng (slots), mở thêm ngoài 2 ca chung. Phòng không có slots thì theo các ca chung ở trên */
      { id: 'p3', name: 'Phòng đặc biệt', on: true, slots: [{ from: '12:00', to: '15:00', on: true }, { from: '20:00', to: '22:00', on: true }] }
    ],
    api: '',
    zoomVer: '6.10.5',
    turnMins: 15,
    warnMins: 2,
    callSecs: 60,
    maxCalls: 2,
    maxQueue: 20,
    freeAsks: 1,
    autoNext: false,
    skills: ['Viết', 'Nói', 'Đọc', 'Nghe', 'Ngữ pháp, từ vựng', 'Lộ trình, cách học'],
    intro: 'Gặp Mentor qua Zoom ngay trong app. Ghi câu hỏi, xếp hàng, đến lượt app báo bạn vào phòng.',
    offText: 'Ngoài giờ trực, bạn gửi câu hỏi bằng chữ. Mentor trả lời trong ca trực kế tiếp, câu trả lời hiện ngay ở trang này.',
    askPh: 'Ví dụ: Bài Viết task 2 của em bị trừ điểm mạch lạc, em nên sửa đoạn mở bài thế nào?',
    /* Nút Hỏi Mentor câu này trong bài học, Sổ câu sai: hộp hỏi nhanh kèm sẵn chỗ đang học */
    qBtn: 'Hỏi Mentor câu này',
    qPh: 'Bạn chưa hiểu chỗ nào? Ví dụ: vì sao không chọn đáp án B?',
    qBuy: 'Hỏi Mentor dành cho học viên có gói Mentor: gửi câu hỏi bằng chữ bất cứ lúc nào, trong giờ trực thì xếp hàng gặp Mentor qua Zoom.'
  };
  /* Danh hiệu ở màn cuối mỗi phần học, theo % hoạt động đúng (min). Dùng chung cho mọi phần nên lời không gắn với một kỹ năng */
  A.LESSON_RANKS = [
    { min: 90, title: 'Học Bá Chính Hiệu', desc: 'Gần như không trượt câu nào. Giữ phong độ này nhé!' },
    { min: 60, title: 'Cao Thủ Đang Lên', desc: 'Nắm được phần lớn rồi, xem lại vài câu sai là chắc.' },
    { min: 30, title: 'Tập Sự Chăm Chỉ', desc: 'Đã hiểu một phần, làm lại câu sai để nhớ lâu hơn.' },
    { min: 0, title: 'Chiến Binh Không Bỏ Cuộc', desc: 'Ai cũng từng vấp. Làm lại lượt nữa là khác ngay!' }
  ];
  /* Danh hiệu sưu tầm (trang Hồ sơ › Danh hiệu, src/js/titles.js): học viên mở khóa khi đạt điều kiện, nhận ở màn chúc mừng, chọn một cái để đeo
     (hiện cạnh tên ở Hồ sơ và Trang chủ). Khác Danh hiệu cuối phần ở trên: cái đó chỉ là lời nhận xét theo điểm từng phần, không sưu tầm.
     rule: ses = hoàn thành n buổi · pct = học xong n% số buổi của một khóa · done = hoàn thành trọn một khóa · ace = hoàn thành khóa với trung bình từ n% đúng
           · count = hoàn thành n khóa · mock = đạt từ n/10 ở một đề thi thử. course / exam: chỉ tính khóa đó / kỳ thi đó (để trống = mọi khóa).
     how: lời "cách mở" tự viết theo điều kiện, điền vào để thay. id: mã lưu tiến độ học viên, hạn chế đổi. pic: emoji minh họa. */
  A.COURSE_TITLES = [
    { id: 'tan-binh', title: 'Tân Binh Xuất Kích', desc: 'Buổi học đầu tiên xong rồi! Hành trình vạn dặm bắt đầu từ một cú bấm.', pic: '🐣', color: '#FFE08A', rule: 'ses', n: 1, course: '', exam: '', how: '', on: true },
    { id: 'muoi-buoi', title: 'Mười Buổi Bất Bại', desc: 'Mười buổi rồi đó! Học đã thành nếp, giữ lửa đều tay nhé.', pic: '🔥', color: '#FFC9A8', rule: 'ses', n: 10, course: '', exam: '', how: '', on: true },
    { id: 'nua-duong', title: 'Nửa Đường Không Quay Đầu', desc: 'Qua nửa khóa rồi. Giờ quay lại còn xa hơn đi tiếp!', pic: '🏃', color: '#BDE7FF', rule: 'pct', n: 50, course: '', exam: '', how: '', on: true },
    { id: 've-dich', title: 'Tốt Nghiệp Hạng Chăm', desc: 'Hoàn thành trọn một khóa. Chăm cỡ này thì phòng thi cũng phải nể!', pic: '🎓', color: '#C8F0D5', rule: 'done', n: 100, course: '', exam: '', how: '', on: true },
    { id: 'chien-than-vstep', title: 'Chiến Thần VSTEP', desc: 'Phá đảo trọn một khóa VSTEP. Phòng thi ơi, đợi đấy!', pic: '⚔️', color: '#FFD1D4', rule: 'done', n: 100, course: '', exam: 'VSTEP', how: '', on: true },
    { id: 'phu-thuy-aptis', title: 'Phù Thủy APTIS', desc: 'Xong trọn một khóa APTIS. Bốn kỹ năng, một cây đũa phép!', pic: '🧙', color: '#E2D4FF', rule: 'done', n: 100, course: '', exam: 'APTIS', how: '', on: true },
    { id: 'hoc-ba', title: 'Học Bá Không Rớt Mic', desc: 'Xong khóa với trung bình từ 90% câu đúng. Đỉnh của chóp!', pic: '🎤', color: '#FFE3F1', rule: 'ace', n: 90, course: '', exam: '', how: '', on: true },
    { id: 'pha-de', title: 'Thánh Phá Đề', desc: 'Đạt từ 6/10 ở một đề thi thử. Đề khó mấy cũng xử gọn!', pic: '💥', color: '#FFF1B8', rule: 'mock', n: 6, course: '', exam: '', how: '', on: true },
    { id: 'suu-tam', title: 'Nhà Sưu Tầm Khóa Học', desc: 'Hai khóa về đích. Kệ sách nhà bạn bắt đầu ghen tị rồi.', pic: '📚', color: '#D6ECFF', rule: 'count', n: 2, course: '', exam: '', how: '', on: true },
    { id: 'huyen-thoai', title: 'Huyền Thoại Bảng Vàng', desc: 'Ba khóa trọn vẹn. Tên bạn xứng đáng được khắc lên bảng vàng!', pic: '🏆', color: '#FFE6A3', rule: 'count', n: 3, course: '', exam: '', how: '', on: true }
  ];
  /* Chữ trên giao diện: lời chào Trang chủ, nhãn gói nên chọn (trang mua, gia hạn) */
  A.UI_TEXT = {
    heroTitle: 'Hôm nay học gì? Bấm vào là đi',
    heroNote: 'Mỗi buổi chừng 45 phút, từng phần ngắn đi lần lượt.',
    bestLabel: 'Nên chọn',
    otherNote: 'Học một khóa vừa cần, hay trọn lộ trình cho chắc phần.',
    bundleBtn: 'Học trọn lộ trình',
    cartEmptyTitle: 'Giỏ còn trống, chọn khóa đi bạn',
    cartEmptyText: 'Thấy khóa nào hợp thì bấm Thêm vào giỏ. Chọn xong vài khóa, thanh toán một lần là gọn.',
    swapNote: 'Chọn nhầm bậc? Được đổi sang khóa khác cùng giá trong 7 ngày đầu, nếu chưa học quá 3 buổi. Học phí không hoàn lại.',
    noRefund: 'Học phí không hoàn lại.',
    upEarly: '{label}: giá như người mới',
    upEarlyCard: '{label}: nâng cấp cùng giá người mới, không cần trừ tiền đã trả',
    inBundle: 'Đã gồm trong Trọn bộ',
    bundleInc: 'Gồm các khóa:',
    bundleTerm: '{thang} tháng, một hạn chung',
    whyEarly: '{label} · còn {con}',
    whyPromo: 'Mã {ma} · giảm {tien}',
    whyPromoNone: 'Mã {ma} · mã không giảm thêm',
    whyLocked: '{label} · giá đã giữ cho đơn này',
    holdExpired: 'Đơn đã hết thời gian giữ. Giá vừa được tính lại theo giờ hiện tại, kiểm tra rồi bấm Thanh toán để tạo đơn mới.',
    bundleSwap: 'Mỗi kỳ thi chỉ chọn một Trọn bộ: đã đổi các khóa {kythi} trong giỏ sang {goi}.'
  };

  /* Tour hướng dẫn dùng app (src/js/tour.js). page: trang có tour (A.TOUR_PAGES): tour Trang chủ là tour chính, tự chạy lần đầu vào app;
     tour các trang khác ngắn 2–3 bước, tự chạy lần đầu vào trang đó. Nút dấu hỏi trên thanh trên cùng mở lại tour của trang đang xem.
     at: chỗ chỉ vào (mã trong A.TOUR_AT, gắn bằng data-tour-at trên giao diện). Chỗ không có trên màn hình đang dùng thì bước đó tự bỏ qua.
     Trong lời: {be} = tên bé đang chọn, {pct} = mốc mở khóa. */
  /* Trang của tính năng mới: tour trang tự chạy một lần kể cả khi học viên đã bỏ qua tour chính (src/js/tour.js). Bước mới thêm vào trang đã xem thì tự chạy riêng bước mới. */
  A.TOUR_NEW = ['mentor', 'home:mentor-go', 'lesson:ask-mentor', 'mentor:mq-rooms']; /* mã trang, hoặc trang:chỗ chỉ của một bước mới (bản tour đã lưu trong admin tự được thêm bước này) */
  A.TOUR = [
    { page: 'home', at: 'pick', title: 'Chọn một bé học cùng bạn', text: 'Mỗi bé một tính cách và màu riêng. Bấm vào bé để xem thử, đổi lúc nào cũng được.', mood: 'hi', on: true },
    { page: 'home', at: 'resume', title: 'Mình là {be}, bắt đầu nhé!', text: 'Mỗi ngày chỉ cần bấm Học tiếp là vào đúng buổi bạn đang học.', mood: 'ok', on: true },
    { page: 'home', at: 'today', title: 'Việc hôm nay', text: 'App chia sẵn việc từng ngày tới ngày thi. Làm hết là bạn đang đi đúng lộ trình.', mood: 'think', on: true },
    { page: 'home', at: 'odds', title: 'Nhà tiên tri {be}', text: 'Mình đoán tỷ lệ bạn đậu mục tiêu từ điểm làm đề, tiến độ khóa và độ đều đặn. Bấm “Dựa vào gì?” để xem chi tiết.', mood: 'think', on: true },
    { page: 'home', at: 'nav', title: 'Các khu của app', text: 'Khóa học, Luyện tập, Thi thử, Module, Đăng ký thi. Có gói Mentor thì bấm Hỏi Mentor ở ô Mentor để gặp Mentor qua Zoom. Lần đầu mở mỗi khu, mình sẽ chỉ thêm vài chỗ cần biết.', mood: 'ok', on: true },
    { page: 'home', at: 'stats', title: 'Chuỗi ngày và XP', text: 'Học mỗi ngày để giữ chuỗi, làm đúng để nhận XP. Bấm vào để xem chi tiết.', mood: 'combo', on: true },
    { page: 'home', at: 'tutor', title: 'Cần hỏi thì bấm mình', text: 'Vướng chỗ nào, bấm vào mình ở góc này để ghi câu hỏi cho Tutor.', mood: 'hi', on: true },
    { page: 'home', at: 'mentor-go', title: 'Mới: Hỏi Mentor qua Zoom', text: 'Có gói Mentor thì bấm đây: ghi câu hỏi, xếp hàng gặp Mentor qua Zoom ngay trong app trong giờ trực. Ngoài giờ thì gửi câu hỏi bằng chữ.', mood: 'combo', on: true },
    { page: 'home', at: 'help', title: 'Xem lại hướng dẫn', text: 'Trang nào cũng có nút này để xem lại hướng dẫn của trang đó. Muốn xem kỹ từng màn hình có ảnh thì mở Sổ tay hướng dẫn ở menu (trên điện thoại: trong Hồ sơ). Chúc bạn học vui!', mood: 'win', on: true },

    { page: 'courses', at: 'owned', title: 'Khóa của bạn', text: 'Mỗi thẻ là một khóa bạn đã có, kèm tiến độ. Bấm Vào khóa học để học tiếp.', mood: 'ok', on: true },
    { page: 'courses', at: 'early', title: 'Early bird', text: 'Dải này chỉ hiện trong thời gian ưu đãi chung của trung tâm. Đồng hồ cho biết còn bao lâu, mua mới trong lúc này là được giá ưu đãi.', mood: 'combo', on: true },
    { page: 'courses', at: 'upsell', title: 'Nâng lên Trọn bộ', text: 'Thẻ viền đỏ nét đứt mời bạn nâng lên Trọn bộ cả lộ trình. Số tiền đã trả cho khóa lẻ được trừ vào giá, mọi khóa dùng chung một hạn.', mood: 'combo', on: true },
    { page: 'courses', at: 'bundle', title: 'Trọn bộ cả lộ trình', text: 'Học cả lộ trình một kỳ thi thì mua Trọn bộ: mở mọi khóa một lần, một hạn chung, rẻ hơn mua lẻ từng khóa.', mood: 'think', on: true },
    { page: 'courses', at: 'reco', title: 'Khóa gợi ý', text: 'Khóa có nhãn Gợi ý là bước tiếp theo để bạn đi hết lộ trình. Bấm để xem bài học và lộ trình của khóa.', mood: 'think', on: true },

    { page: 'course', at: 'sessions', title: 'Các buổi học', text: 'Mỗi buổi gồm vài phần ngắn. Mình gợi ý học lần lượt, đúng từ {pct}% rồi sang buổi sau. Muốn học trước thì bấm Mở trên thẻ buổi đó, khóa đã mua thì buổi nào cũng mở được.', mood: 'ok', on: true },
    { page: 'course', at: 'course-tabs', title: 'Thông tin khóa', text: 'Mục tiêu, cấu trúc đề và thang điểm của khóa xem ở các tab này.', mood: 'think', on: true },
    { page: 'course', at: 'wrongbook', title: 'Sổ câu sai', text: 'Câu làm sai trong các buổi tự vào đây. Làm lại tới khi đúng để nhớ lâu.', mood: 'think', on: true },

    { page: 'lesson', at: 'lesson-prog', title: 'Tiến trình phần học', text: 'Mỗi ô là một hoạt động: xanh là đúng, hồng là sai. Mỗi phần có 5 tim, sai mất 1 tim.', mood: 'think', on: true },
    { page: 'lesson', at: 'lesson-nav', title: 'Danh sách buổi và phần', text: 'Bấm để chuyển phần. Mình gợi ý làm lần lượt, đúng từ {pct}% rồi sang phần sau. Muốn làm trước thì cứ bấm vào phần đó, mình hỏi một câu rồi mở cho bạn.', mood: 'ok', on: true },
    { page: 'lesson', at: 'lesson-notes', title: 'Sổ tay của buổi', text: 'Từ mới, ngữ pháp và câu sai của buổi này gom ở đây để ôn lại.', mood: 'ok', on: true },
    { page: 'lesson', at: 'ask-mentor', title: 'Mới: Hỏi Mentor câu này', text: 'Đọc giải thích rồi vẫn chưa hiểu? Bấm nút này ngay trên câu: câu hỏi tự kèm buổi, câu và đáp án bạn chọn. Gửi bằng chữ, hoặc xếp hàng gặp Mentor qua Zoom trong giờ trực. Nút này cũng có ở đề Luyện tập, Luyện nhanh và màn xem lại sau khi nộp bài thi thử.', mood: 'combo', on: true },

    { page: 'practice', at: 'daily', title: 'Luyện nhanh 5 phút', text: '5 câu chọn theo dạng bạn còn yếu. Ngày bận thì làm cái này để giữ chuỗi.', mood: 'combo', on: true },
    { page: 'practice', at: 'weak', title: 'Điểm mạnh, yếu', text: 'Tỉ lệ đúng theo từng dạng câu. Bấm một dạng để luyện riêng dạng đó.', mood: 'think', on: true },
    { page: 'practice', at: 'timer', title: 'Có bấm giờ hay không', text: 'Mặc định không bấm giờ và xem đáp án ngay. Tích Bộ đếm nếu muốn làm như đi thi.', mood: 'think', on: true },

    { page: 'mock', at: 'mock-card', title: 'Thi như thật', text: 'Mỗi kỹ năng có đồng hồ riêng, bài nghe chỉ phát một lần, nộp phần nào là khóa phần đó. Đang làm dở có thể quay lại làm tiếp.', mood: 'think', on: true },
    { page: 'mock', at: 'wrongbook', title: 'Chữa câu sai', text: 'Câu sai trong đề thi thử gom ở đây kèm lời giải, để bạn làm lại.', mood: 'ok', on: true },
    { page: 'titles', at: 'titles-wear', title: 'Danh hiệu đang đeo', text: 'Danh hiệu bạn chọn hiện cạnh tên ở Hồ sơ và Trang chủ. Bấm một danh hiệu đã đạt để đổi.', mood: 'win', on: true },
    { page: 'titles', at: 'titles-grid', title: 'Mở thêm danh hiệu', text: 'Mỗi thẻ ghi cách mở và còn bao nhiêu nữa. Xong buổi, xong khóa hay đạt điểm thi thử là có quà!', mood: 'combo', on: true },
    { page: 'mentor', at: 'mq-status', title: 'Gói Mentor, giờ trực và phòng Zoom', text: 'Ô đầu trang là gói Mentor của bạn: còn bao nhiêu ngày, hoặc còn mấy buổi. Mỗi ngày Mentor trực theo các khung giờ ở đây, mỗi phòng một Mentor (tên phòng là tên Mentor). Phòng đặc biệt có giờ riêng, mở thêm ngoài các ca chung.', mood: 'hi', on: true },
    { page: 'mentor', at: 'mq-rooms', title: 'Mới: xem phòng nào chờ ít', text: 'Mỗi thẻ phòng cho biết có bao nhiêu người chọn phòng đó và phải chờ khoảng bao lâu. Chọn Phòng nào trống trước để vào sớm nhất, hoặc chọn đúng phòng của Mentor bạn muốn gặp. Đang chờ thì đổi phòng được một lần.', mood: 'think', on: true },
    { page: 'mentor', at: 'mq-main', title: 'Ghi câu hỏi rồi xếp hàng', text: 'Chọn kỹ năng, gõ câu hỏi, đính kèm bài làm. Xếp hàng xong bạn cứ học tiếp, đến lượt {be} báo ngay để bạn vào phòng. Ngoài giờ trực thì gửi câu hỏi bằng chữ.', mood: 'think', on: true },
    { page: 'mentor', at: 'mq-asks', title: 'Câu hỏi và câu trả lời', text: 'Câu hỏi bằng chữ và câu trả lời của Mentor nằm ở đây, cùng các lượt bạn đã gặp Mentor. Chưa được trả lời thì bạn còn Sửa, Bổ sung hoặc Rút lại; đã trả lời mà còn vướng thì bấm Hỏi thêm.', mood: 'ok', on: true }
  ];

  /* Mẹo lần đầu (src/js/tour.js, A.hintSay): lần đầu học viên gặp một dạng câu hỏi (kind:<mã dạng>) hoặc một loại phần học
     (part:<mã phần>), bé nói 1–2 câu cách làm ngay trên câu đó (thay câu cổ vũ thường lệ). Nút dấu hỏi cạnh nhãn dạng câu mở lại mẹo.
     Dạng hoặc loại phần mới thêm vào app mà chưa có mẹo thì scripts/smoke-test.js báo lỗi. */
  A.HINTS = [
    { id: 'kind:mc', name: 'Trắc nghiệm', text: 'Chọn một đáp án rồi bấm Kiểm tra. Sai thì mất 1 tim, đọc lời giải rồi làm tiếp.', on: true },
    { id: 'kind:ms', name: 'Chọn nhiều đáp án', text: 'Câu này có từ 2 đáp án đúng. Chọn đủ, không chọn thừa, rồi bấm Kiểm tra.', on: true },
    { id: 'kind:tf', name: 'Đúng / Sai', text: 'Đọc hoặc nghe ngữ cảnh, rồi chọn câu được hỏi là Đúng hay Sai.', on: true },
    { id: 'kind:fill', name: 'Điền vào chỗ trống', text: 'Điền từ còn thiếu vào từng chỗ trống. Có sẵn ô chữ thì bấm ô để điền.', on: true },
    { id: 'kind:match', name: 'Nối cặp', text: 'Bấm một ô bên trái, rồi bấm ô bên phải đi cùng. Nối hết các cặp là xong.', on: true },
    { id: 'kind:order', name: 'Sắp xếp câu', text: 'Bấm các ô chữ theo đúng thứ tự để ghép thành câu. Bấm lại ô đã chọn để bỏ ra.', on: true },
    { id: 'kind:open', name: 'Tự luận ngắn', text: 'Gõ câu trả lời của bạn rồi bấm Kiểm tra để so với đáp án gợi ý.', on: true },
    { id: 'kind:passage', name: 'Bài đọc / nghe', text: 'Đọc hoặc nghe bài trước, rồi trả lời lần lượt các câu hỏi bên dưới.', on: true },
    { id: 'kind:dd', name: 'Chọn từ thả xuống', text: 'Bấm vào từng ô thả xuống và chọn từ hợp với chỗ đó.', on: true },
    { id: 'kind:hot', name: 'Chạm chọn từ', text: 'Chạm vào từ hoặc cụm từ đúng theo yêu cầu. Chạm lại để bỏ chọn.', on: true },
    { id: 'kind:cat', name: 'Phân loại', text: 'Bấm một thẻ trước, rồi bấm nhóm để xếp thẻ vào. Bấm thẻ trong nhóm để đưa ra lại.', on: true },
    { id: 'kind:ar', name: 'Đọc to', text: 'Bấm Thu âm rồi đọc to câu mẫu. App nghe và chấm theo câu chuẩn. Lần đầu trình duyệt sẽ hỏi quyền dùng micro.', on: true },
    { id: 'kind:type', name: 'Gõ đáp án', text: 'Gõ đáp án vào ô rồi bấm Kiểm tra. Chú ý chính tả.', on: true },
    { id: 'kind:cards', name: 'Flashcard', text: 'Bấm từng thẻ để lật xem nghĩa và nghe đọc. Lật hết thẻ là qua bước tiếp.', on: true },
    { id: 'kind:theory', name: 'Lý thuyết', text: 'Đọc bảng tóm tắt bên cạnh, rồi chọn đáp án để kiểm tra mình đã hiểu chưa.', on: true },
    { id: 'kind:dialogue', name: 'Lời thoại', text: 'Nghe hoặc đọc đoạn hội thoại, rồi chọn đáp án đúng.', on: true },
    { id: 'kind:speak', name: 'Luyện nói', text: 'Bấm để bắt đầu tính giờ và nói to câu trả lời. Xong thì so với bài mẫu và tự chấm.', on: true },
    { id: 'kind:write', name: 'Luyện viết', text: 'Viết bài vào ô, đủ số từ tối thiểu thì nộp được. Nộp xong có bài mẫu và tiêu chí để tự chấm.', on: true },
    { id: 'part:vocab', name: 'Phần Vocabulary', text: 'Học từ mới của buổi: lật thẻ, nghe đọc, rồi làm bài để nhớ từ.', on: true },
    { id: 'part:notice', name: 'Phần Noticing', text: 'Đọc ví dụ và tự tìm ra quy tắc trước khi học lý thuyết. Sai cũng không sao, đó là cách nhớ lâu.', on: true },
    { id: 'part:grammar', name: 'Phần Grammar', text: 'Xem bảng ngữ pháp rồi làm bài áp dụng ngay.', on: true },
    { id: 'part:practice', name: 'Phần Practice', text: 'Luyện tổng hợp từ và ngữ pháp vừa học, có cả nghe, nói, viết.', on: true },
    { id: 'part:exam', name: 'Phần luyện dạng đề', text: 'Câu hỏi theo đúng dạng đề thi thật. Làm như đi thi, rồi đọc kỹ lời giải.', on: true },
    { id: 'part:listening', name: 'Phần Nghe', text: 'Nghe đoạn băng rồi trả lời. Khi luyện được nghe lại nhiều lần, cần thì bấm Xem lời thoại.', on: true },
    { id: 'part:reading', name: 'Phần Đọc', text: 'Đọc câu hỏi trước rồi mới đọc bài, tìm ý sẽ nhanh hơn.', on: true },
    { id: 'part:writing', name: 'Phần Viết', text: 'Viết theo đề, đủ số từ thì nộp được. Nộp xong so với bài mẫu và tự chấm theo tiêu chí.', on: true },
    { id: 'part:speaking', name: 'Phần Nói', text: 'Đọc đề, chuẩn bị ý rồi nói to câu trả lời. Xong so với bài mẫu.', on: true },
    { id: 'part:errors', name: 'Phần chữa lỗi', text: 'Đây là những lỗi hay gặp ở dạng này. Đọc kỹ câu sai và cách sửa trước khi làm bài.', on: true },
    { id: 'de:chon', name: 'Chọn đáp án', text: 'Chọn đáp án hợp nhất cho từng câu. Chưa chắc thì bấm Đánh dấu, trước khi nộp bấm số câu ở thanh trên để quay lại.', on: true },
    { id: 'de:nghe', name: 'Nghe rồi chọn đáp án', text: 'Đọc câu hỏi trước, rồi bấm nút phát để nghe và chọn đáp án. Số lần được nghe ghi ngay cạnh nút phát.', on: true },
    { id: 'de:doc', name: 'Đọc bài rồi chọn đáp án', text: 'Đọc câu hỏi trước rồi tìm ý trong bài. Trên điện thoại, bấm Bài đọc hoặc Câu hỏi để chuyển qua lại.', on: true },
    { id: 'de:cloze', name: 'Điền từ vào đoạn văn', text: 'Mỗi chỗ trống trong đoạn có số. Chọn đáp án ở câu cùng số, từ đã chọn hiện ngay trong đoạn để bạn đọc lại.', on: true },
    { id: 'de:match', name: 'Nối với thông báo', text: 'Đọc các thông báo có chữ cái A, B, C… Với mỗi câu, bấm chữ cái của thông báo phù hợp.', on: true },
    { id: 'de:fill', name: 'Điền thông tin', text: 'Nghe hoặc đọc rồi gõ vào từng ô. Viết không quá 3 từ và/hoặc một con số, chú ý chính tả.', on: true },
    { id: 'de:build', name: 'Viết câu từ gợi ý', text: 'Dùng các từ gợi ý, giữ đúng thứ tự, thêm từ và chia động từ để thành câu hoàn chỉnh.', on: true },
    { id: 'de:viet', name: 'Viết bài', text: 'Đọc đề rồi gõ bài vào ô, app đếm số từ giúp bạn. Có nhiều bài thì chuyển bằng các thẻ phía trên.', on: true },
    { id: 'de:noi', name: 'Nói', text: 'Bấm nút micro: có thời gian chuẩn bị thì đồng hồ chuẩn bị chạy trước, sau đó nói to tới hết giờ. Câu trả lời mẫu hiện sau khi nộp.', on: true },
    { id: 'part:strategy', name: 'Phần chiến lược', text: 'Mẹo làm bài và cách chia thời gian cho dạng đề này. Đọc xong áp dụng ngay vào câu luyện.', on: true }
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
