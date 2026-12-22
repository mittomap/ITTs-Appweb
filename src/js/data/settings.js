/* Cài đặt chung chỉnh trong trang quản trị (mục Cài đặt app): quy tắc học, điểm XP, thanh toán, danh hiệu cuối phần, chữ trang chủ.
   Mọi chỗ trong app đọc qua A.rule(), A.payInfo()... lúc dùng (không chép ra hằng số khi tải trang), nên sửa trong admin là app đổi theo. */
(function (A) {
  /* Quy tắc học */
  A.RULES = {
    unlockPct: 90, /* % số hoạt động đúng để mở phần sau và buổi sau */
    hearts: 5, /* số tim mỗi phần học */
    dailyGoal: 50, /* mục tiêu XP mỗi ngày mặc định của học viên mới */
    typeMin: 5, /* Điểm mạnh, yếu theo dạng câu: cần ít nhất bấy nhiêu câu mới đánh giá (ít hơn ghi Chưa đủ dữ liệu) */
    typeRecent: 20, /* ... và chỉ tính bấy nhiêu câu gần nhất của mỗi dạng, để thấy tiến bộ */
    goalOptions: [30, 50, 100, 150], /* lựa chọn mục tiêu XP trong Hồ sơ */
    planMins: [30, 45, 60, 90, 120], /* lựa chọn số phút học mỗi ngày trong Lộ trình */
    streakShields: 1, /* lượt giữ chuỗi tặng sẵn cho học viên mới */
    passageOpen: true, /* Luyện tập (Luyện nhanh, luyện theo dạng, bài Mentor giao): khối Bài đọc tự trượt mở sẵn ở mỗi câu Đọc. Tắt thì đóng sẵn, học viên bấm Xem bài đọc mới mở */
    ownExamsOnly: true, /* Luyện tập, Thi thử chỉ hiện kỳ thi của khóa học viên đã mua (mua mỗi VSTEP thì không thấy hàng chọn VSTEP/APTIS). Chưa mua khóa nào thì thấy mọi kỳ thi */
    /* Tên học viên mẫu (anh 17/12/2026: "random theo mỗi máy"): mỗi trình duyệt bốc ngẫu nhiên một tên trong danh sách và giữ cố định trên máy đó (src/js/demo.js A.demoWho), để thử hàng chờ Mentor từ nhiều máy thấy nhiều học viên khác nhau. Bỏ khi chạy thật: docs/04 */
    demoNames: 'Nguyễn Minh Anh, Trần Gia Huy, Lê Thảo Vy, Phạm Quốc Bảo, Võ Ngọc Hân, Đặng Khánh Linh, Hoàng Đức Minh, Bùi Thu Trang, Ngô Tuấn Kiệt, Đỗ Bảo Ngọc, Huỳnh Anh Thư, Phan Nhật Nam',
    demoAccount: true, /* dữ liệu mẫu đầy đủ, tự làm mới mỗi ngày (src/js/demo.js), CHỈ cho tài khoản demo / admin (từ 18/12/2026, auth.js); khách và tài khoản mới không bao giờ thấy. Tắt khi chạy thật */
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
    termOpenEx: 'TOEIC', /* kỳ thi có khóa đang mở dần: thời hạn tính từ ngày mở đủ bài (COURSES[].openDate); cách nhau dấu phẩy, để trống = mọi khóa tính từ ngày mua */
    /* Video tương tác (TOEIC, src/js/views/tvideo.js) */
    tvPass: 60, /* % câu trên mạch chính trả lời đúng ngay lần đầu để tính video là đạt (câu trong đoạn giảng lại không tính) */
    tvOkSecs: 6, /* trả lời đúng: sau bao nhiêu giây video tự chạy tiếp (0 = chờ học viên bấm) */
    tvBrSecs: 3, /* câu trả lời có đoạn giảng riêng: sau mấy giây bài giảng tự chuyển sang đoạn đó (0 = chờ bấm) */
    tvNoSecs: 0, /* trả lời sai: 0 = chờ học viên đọc giải thích rồi bấm Xem tiếp */
    tvCueSecs: 4, /* báo trước điểm chạm mấy giây (0 = không báo) */
    tvBeat: 0.8, /* video dừng xong nghỉ mấy giây rồi câu hỏi mới lên */
    tvBackSecs: 0, /* trả lời xong, video lùi lại mấy giây rồi chạy tiếp. Anh chốt 0: thầy đã ngừng một nhịp trước câu hỏi, chạy tiếp đúng chỗ dừng */
    tvLoop: 3, /* xem lại một đoạn tối đa mấy lần vì trả lời sai, quá số này thì video đi tiếp */
    /* Khách (chưa đăng nhập, src/js/auth.js): số đề Luyện tập (mỗi kỳ thi, mỗi đề một kỹ năng khác nhau) và số đề Thi thử mỗi kỳ thi được làm thử; còn lại hiện ổ khóa (anh 18/12/2026: chỉ mở 1-2 chỗ) */
    guestPractice: 2,
    guestMocks: 1,
    lockNoneTitle: 'Buổi này dành cho học viên của khóa',
    lockNoneText: 'Bạn đang học thử {n} buổi đầu của {khoa}. Mua khóa để học tiếp toàn bộ, tiến độ đã làm vẫn giữ nguyên.',
    lockExpTitle: 'Khóa đã hết hạn',
    lockExpText: '{khoa} đã hết hạn từ {ngay}. Gia hạn để học tiếp, tiến độ và ghi chú của bạn vẫn còn nguyên.',
    titleHint: 80, /* Danh hiệu: khóa đã học từ bao nhiêu % số buổi thì thẻ khóa nhắc "còn n buổi nữa là nhận danh hiệu..." */
    odds: { wScore: 55, wProgress: 20, wHabit: 10, wTime: 15, minTests: 2, recent: 6, lv1: 40, lv2: 70, lv3: 90 }
  };
  /* Cỡ hiển thị: uiZoom = cỡ trên máy tính (%), 90 = như trình duyệt thu nhỏ 90%, app thoáng hơn. Điện thoại, máy tính bảng dọc (dưới 1024px) luôn 100% để chữ không quá nhỏ. Áp ở A.applyUiZoom (util.js) */
  A.DISPLAY = { uiZoom: 90, greetPhone: false, perPage: 10, perPageAdmin: 15, toastSecs: 4, toastLongSecs: 10, toastNearSecs: 5 }; /* toastSecs, toastLongSecs, toastNearSecs: số giây hiện thông báo nổi thường / quan trọng / bong bóng cạnh con trỏ (A.toast, docs/10 mục 22) */ /* perPage, perPageAdmin: số mục mỗi trang của danh sách dài ở app học viên / trang quản trị và Cổng Mentor (A.pager) */ /* greetPhone: trên điện thoại (dưới 600px) bé có tự hiện lời chào khi mở trang không; tắt thì chỉ hiện lời nhắn khi người học vừa làm gì đó (đúng, combo...) */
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
    intro: 'Để lại số điện thoại, trung tâm nhắn Zalo tư vấn, chọn gói vừa sức, không tốn phí.',
    notePh: 'Ví dụ: nên gia hạn 6 hay 12 tháng, có cần Mentor không',
    ok: 'Gửi yêu cầu tư vấn',
    doneTitle: 'Đã gửi yêu cầu tư vấn',
    doneText: 'Trung tâm sẽ nhắn Zalo cho bạn trong giờ làm việc (chưa thấy bạn trên Zalo thì gọi điện). Bạn cứ học tiếp nhé!'
  };
  /* Hỏi Mentor qua Zoom (trang #/hoi-mentor, src/js/mentorq.js, src/js/views/mentor.js): mỗi ngày có các khung giờ trực, mỗi phòng Zoom một mentor.
     Học viên có gói Mentor ghi câu hỏi rồi xếp hàng; ai xếp trước vào trước. Mentor bấm mời người kế tiếp ở trang quản trị › Điều hành buổi.
     Đến lượt mà không vào trong callSecs giây thì gọi lại, quá maxCalls lần thì chuyển người kế tiếp. Ngoài giờ trực thì nhắn câu hỏi cho Mentor.
     days: ngày trực trong tuần (1 = Thứ 2 … 6 = Thứ 7, 0 = Chủ nhật). Giờ dạng 09:00, giờ Việt Nam.
     Tên mentor không nhập ở đây: lấy theo phòng Zoom (tên cuộc họp, tên chủ phòng) khi đã nối máy chủ; chưa nối thì chỉ hiện tên phòng.
     api: địa chỉ máy chủ chạy thử (Apps Script, đuôi /exec), điền sẵn link Sheet đăng ký; app chỉ dùng khi máy chủ trả lời ping như máy chủ Hỏi Mentor (mentor.gs), chưa thì chạy như bản demo; gõ "demo" để ép bản demo. zoomVer: phiên bản Zoom Meeting SDK (npm @zoom/meetingsdk). */
  /* Chữ trên trang Hỏi Mentor, hộp Hỏi Mentor câu này, thanh báo đến lượt: sửa trong admin › Khung giờ & phòng Mentor › Chữ trên trang.
     Mỗi dòng: [mã, nhãn trong admin, chữ mặc định]. {n}, {m}, {s}, {time}, {room}, {next}... là chỗ app tự điền số, giờ, tên phòng */
  A.MQ_TEXT = [
    ['eyebrow', 'Trang: dòng nhỏ trên tiêu đề', 'Gọi video trực tiếp với Mentor'],
    ['title', 'Trang: tiêu đề', 'Hỏi Mentor'],
    ['pkTitle', 'Trang: tiêu đề phần gói Mentor của học viên', 'Gói Mentor:'],
    ['pkBuy', 'Trang: nút mua thêm gói Mentor', 'Mua thêm'],
    ['liveTitle', 'Trang: tiêu đề khu phòng và hàng chờ', 'Phòng Mentor lúc này'],
    ['stPaused', 'Giờ trực: nhãn khi tạm dừng', 'Tạm dừng'],
    ['stPausedText', 'Giờ trực: lời báo khi tạm dừng', 'Trung tâm đang tạm dừng gọi video với Mentor.'],
    ['stOn', 'Giờ trực: nhãn đang trong giờ', 'Mentor đang sẵn sàng'],
    ['stUntil', 'Giờ trực: ca đang mở · {slot} = tên ca, {time} = giờ hết ca', 'Gặp được đến {time}'],
    ['stOff', 'Giờ trực: nhãn ngoài giờ', 'Ngoài giờ gặp Mentor'],
    ['stReopen', 'Giờ trực: giờ mở lại · {time}, {day}', 'Mở lại lúc {time} {day}'],
    ['stNone', 'Giờ trực: chưa có lịch', 'Chưa có lịch gặp Mentor'],
    ['stDaily', 'Giờ trực: các khung giờ mỗi ngày · {s}', 'Giờ gặp Mentor mỗi ngày: {s}'],
    ['today', 'Chữ "hôm nay" sau giờ', 'hôm nay'],
    ['nextAt', 'Ca kế tiếp: {time}, {day} (dùng trong lời "Mentor trả lời...")', 'từ {time} {day}'],
    ['nextNone', 'Ca kế tiếp: khi chưa có lịch', 'trong giờ gặp Mentor kế tiếp'],
    ['rOff', 'Phòng: nhãn ngoài giờ', 'Ngoài giờ'],
    ['rLiveTag', 'Phòng: nhãn khi chưa có Mentor trực', 'Chưa có Mentor'],
    ['rDuty', 'Phòng: ai đang trực · {name} = tên Mentor đang trực', '{name} đang sẵn sàng'],
    ['loading', 'Màn chờ khi đang tải phòng Mentor từ máy chủ', 'Đang tải phòng Mentor…'],
    ['liveSlot', 'Giờ trực: tên ca khi Mentor trực ngoài khung giờ', 'Giờ gặp thêm'],
    ['stDuty', 'Giờ trực: ai đang trực · {who} = tên Mentor (phòng)', '{who} đang sẵn sàng'],
    ['stNoMentor', 'Giờ trực: nhãn trong giờ mà chưa có Mentor trực', 'Mentor chưa vào phòng'],
    ['stNoMentorText', 'Giờ trực: giải thích khi trong giờ mà chưa có Mentor trực', 'Đang trong giờ gặp Mentor nhưng Mentor chưa vào phòng. Bạn nhắn câu hỏi cho Mentor, hoặc chờ Mentor vào rồi xếp hàng.'],
    ['stLive', 'Giờ trực: dòng khi Mentor trực ngoài khung giờ · {who} = tên Mentor (phòng)', '{who} đang sẵn sàng, bạn xếp hàng gặp Mentor được'],
    ['rFree', 'Thẻ phòng: Mentor đang rảnh, chưa gặp ai (góc nhìn học viên, đừng ghi Đang trống: dễ hiểu là phòng không có thầy)', 'Mentor đang rảnh'],
    ['rOnline', 'Thẻ phòng: dòng dưới tên phòng khi phòng đang mở', 'Mentor đang sẵn sàng'],
    ['rEta', 'Thẻ phòng: nhãn ô giờ chờ', 'Thời gian chờ'],
    ['rEtaNow', 'Thẻ phòng: giờ chờ khi vào được ngay', 'Vào ngay'],
    ['rEtaMin', 'Thẻ phòng: giờ chờ · {n} phút', 'Khoảng {n} phút'],
    ['rPickL', 'Thẻ phòng: nhãn ô số người đang chờ riêng phòng này', 'Đang chờ phòng này'],
    ['rPickV', 'Thẻ phòng: số người đang chờ riêng phòng này · {n}', '{n} người'],
    ['rPickV0', 'Thẻ phòng: khi chưa ai chờ riêng phòng này', 'Chưa có ai'],
    ['rGo', 'Thẻ phòng: nút xếp hàng vào phòng này', 'Xếp hàng phòng này'],
    ['rPause', 'Thẻ phòng: Mentor đang giải lao (đi đâu đó một lát)', 'Mentor tạm nghỉ một lát, sẽ quay lại'],
    ['rEtaPause', 'Thẻ phòng: chờ dự kiến khi Mentor tạm nghỉ', 'Khi Mentor quay lại'],
    ['rClosed', 'Thẻ phòng: lời khi chưa có Mentor trực', 'Phòng mở khi Mentor vào phòng. Lúc đó bạn xếp hàng là gọi video được với Mentor.'],
    ['qLabel', 'Thẻ hàng chờ: chữ dưới số người đang chờ', 'người đang chờ'],
    ['rCall', 'Phòng: nhãn đang mời người khác', 'Đang mời người kế tiếp'],
    ['rCallMe', 'Phòng: nhãn khi phòng đang mời chính bạn', 'Đến lượt bạn, mời bạn sẵn sàng'],
    ['rBusy', 'Phòng: nhãn đang hỗ trợ · {n} phút', 'Đang gặp học viên khác · còn {n} phút'],
    ['rBusyMe', 'Phòng: nhãn khi bạn đang trong phòng này', 'Bạn đang trong phòng'],
    ['rPick', 'Phòng: số người chọn phòng · {n}', '{n} người chọn phòng này'],
    ['rWait', 'Phòng: giờ chờ · {n} phút', 'chờ khoảng {n} phút'],
    ['rNow', 'Phòng: vào được ngay', 'vào được ngay'],
    ['rOwnHrs', 'Phòng giờ riêng: giờ mở · {s}', 'Phòng giờ riêng, mở {s} mỗi ngày'],
    ['rHrs', 'Phòng: giờ mở · {s}', 'Mở {s} mỗi ngày'],
    ['qCount', 'Hàng chờ: số người · {n}', '{n} người đang chờ'],
    ['qHint', 'Thẻ hàng chờ: dòng giải thích hàng chờ chung', 'Tới lượt, app tự đưa bạn vào phòng của Mentor rảnh trước (Phòng 1 rồi Phòng 2).'],
    ['qClosed', 'Hàng chờ: chưa có Mentor trực', 'Hàng chờ mở khi Mentor vào phòng'],
    ['qAny', 'Hàng chờ: chọn phòng nào trống trước · {n}', '{n} người chọn Mentor nào rảnh trước'],
    ['qTurn', 'Hàng chờ: thời lượng lượt · {n}', 'Mỗi lượt tối đa {n} phút'],
    ['wAny', 'Chọn phòng: lựa chọn hàng chung', 'Mentor nào rảnh trước'],
    ['wLabel', 'Chọn phòng: nhãn', 'Chọn phòng'],
    ['wHint', 'Chọn phòng: gợi ý cạnh nhãn', '(muốn gặp đúng Mentor nào thì chọn phòng đó)'],
    ['wAbout', 'Chọn phòng: giờ chờ · {n}', 'khoảng {n} phút'],
    ['wNow', 'Chọn phòng: vào ngay', 'vào ngay'],
    ['hJoin', 'Ô ghi câu hỏi: tiêu đề trong giờ trực', 'Ghi câu hỏi rồi xếp hàng'],
    ['hAsk', 'Ô ghi câu hỏi: tiêu đề ngoài giờ', 'Nhắn câu hỏi cho Mentor'],
    ['hEdit', 'Ô ghi câu hỏi: tiêu đề khi sửa', 'Sửa câu hỏi'],
    ['fSkill', 'Ô ghi câu hỏi: nhãn kỹ năng', 'Bạn cần hỏi về'],
    ['fText', 'Ô ghi câu hỏi: nhãn ô chữ (nhắn hỏi)', 'Câu hỏi của bạn'],
    ['fTextLive', 'Ô ghi câu hỏi: nhãn ô chữ khi xếp hàng gặp Zoom', 'Muốn hỏi gì? (không bắt buộc, giúp Mentor chuẩn bị trước)'],
    ['noText', 'Câu hỏi mặc định khi học viên xếp hàng không ghi gì', 'Em hỏi trực tiếp khi vào phòng.'],
    ['hConn', 'Thanh trên trang Điều hành buổi: học viên đã nhận lời, đang vào phòng ({name})', '{name} đã nhận lời'],
    ['hConnB', 'Chữ lớn bên cạnh khi học viên đang vào phòng', 'Đang vào phòng'],
    ['hLeft', 'Thanh trên trang Điều hành buổi: học viên vừa rời Zoom (dưới 30 giây, vd. tải lại trang), đồng hồ dừng ({name})', '{name} vừa rời phòng · đang chờ vào lại'],
    ['hLeftLong', 'Thanh trên trang Điều hành buổi: học viên vắng quá 30 giây, đồng hồ dừng ({name})', '{name} vắng · đồng hồ dừng'],
    ['goneT', 'Khối vàng ở thanh lượt khi học viên vắng quá 30 giây: tiêu đề ({name})', '{name} vắng hơn 30 giây'],
    ['goneS', 'Khối vàng khi học viên vắng: dòng phụ', 'Lượt vẫn giữ, đồng hồ đã dừng'],
    ['goneAway', 'Khối vàng khi học viên vắng: chữ trước số phút đã vắng (máy chủ tự đóng lượt sau 5 phút vắng)', 'đã vắng'],
    ['goneWaitBtn', 'Khối vàng khi học viên vắng: nút chờ thêm (thu gọn khối, không đóng lượt)', 'Chờ thêm'],
    ['goneWaitT', 'Khối vàng sau khi Mentor bấm Chờ thêm: tiêu đề ({name})', 'Đang chờ {name} vào lại'],
    ['hLeftS', 'Nhãn ngắn (Hôm nay, hồ sơ) khi học viên đã rời Zoom', 'Đã rời phòng'],
    ['qNone', 'Học viên: thay câu hỏi khi học viên xếp hàng không ghi câu hỏi (thẻ đang chờ, thẻ câu hỏi trong phòng)', 'Bạn không ghi câu hỏi trước, cứ hỏi trực tiếp với Mentor trong phòng.'],
    ['qNoneH', 'Học viên: thay câu hỏi trong lịch sử các lượt khi không ghi câu hỏi', 'Không ghi câu hỏi trước'],
    ['noQ', 'Nhãn phía mentor khi học viên không ghi câu hỏi (chữ phụ)', 'Không ghi câu hỏi trước'],
    ['pNoCourse', 'Hồ sơ học viên (Cổng Mentor): chưa mua khóa nào', 'Chưa có khóa học nào'],
    ['pLast', 'Hồ sơ học viên (Cổng Mentor): buổi học gần nhất · {s} = tên buổi', 'Gần nhất: {s}'],
    ['pNoLesson', 'Hồ sơ học viên (Cổng Mentor): chưa học buổi nào', 'Chưa học buổi nào'],
    ['pOdds', 'Hồ sơ học viên (Cổng Mentor): nhãn ô tỷ lệ đậu (Nhà tiên tri, chỉ hiện với học viên có VSTEP)', 'Tỷ lệ đậu'],
    ['pOddsWait', 'Hồ sơ học viên (Cổng Mentor): ô tỷ lệ đậu khi chưa đủ bài · {n} = số bài VSTEP cần làm thêm', 'Cần thêm {n} bài'],
    ['pOddsNone', 'Hồ sơ học viên (Cổng Mentor): ô tỷ lệ đậu khi chưa có số (hồ sơ từ bản app cũ)', 'Chưa đủ bài'],
    ['pStreak', 'Hồ sơ học viên (Cổng Mentor): nhãn ô chuỗi ngày học', 'Chuỗi ngày học'],
    ['pStreakN', 'Hồ sơ học viên (Cổng Mentor): chuỗi ngày học · {n} = số ngày', '{n} ngày'],
    ['pStreak0', 'Hồ sơ học viên (Cổng Mentor): chưa có chuỗi ngày học', 'Chưa có'],
    ['pTests', 'Hồ sơ học viên (Cổng Mentor): tiêu đề mục điểm gần đây', 'Điểm gần đây'],
    ['pNoTests', 'Hồ sơ học viên (Cổng Mentor): chưa có bài có điểm', 'Chưa có bài Đọc, Nghe hay đề thi thử nào có điểm. Bài Viết, Nói không chấm điểm số.'],
    ['pTypes', 'Hồ sơ học viên (Cổng Mentor): tiêu đề mục dạng câu', 'Dạng câu, yếu trước'],
    ['pPrev', 'Hồ sơ học viên (Cổng Mentor): tiêu đề mục lượt đã gặp', 'Lượt trước'],
    ['pFirst', 'Hồ sơ học viên (Cổng Mentor): chưa gặp Mentor lần nào', 'Lần đầu gặp Mentor.'],
    ['pOld', 'Hồ sơ học viên (Cổng Mentor): học viên xếp hàng từ bản app cũ (không có hồ sơ)', 'Học viên xếp hàng từ bản app cũ nên chưa có thông tin quá trình học.'],
    ['skillAny', 'Kỹ năng mặc định khi không chọn', 'Câu hỏi'],
    ['fFiles', 'Ô ghi câu hỏi: nhãn đính kèm', 'Đính kèm bài làm'],
    ['fFilesHint', 'Gợi ý khi rê chuột vào nút đính kèm', 'Ảnh, PDF hoặc Word, tối đa 3 tệp, mỗi tệp dưới 10 MB'],
    ['fPick', 'Nút đính kèm bài làm', 'Đính kèm bài'],
    ['qxAsk', 'Ô câu hỏi thu gọn: câu hỏi học viên (khi chưa có Mentor trực)', 'Bạn có câu hỏi muốn nhắn Mentor không?'],
    ['qxHint', 'Ô câu hỏi thu gọn: dòng giải thích nhỏ', 'Viết câu hỏi, đính kèm bài nếu cần. Mentor trả lời ngay ở trang này.'],
    ['qxBtn', 'Ô câu hỏi thu gọn: nút mở ô câu hỏi', 'Nhắn câu hỏi'],
    ['qxLive', 'Khi xếp hàng gặp Zoom: nút mở ô ghi trước câu hỏi', 'Ghi trước câu hỏi cho Mentor (không bắt buộc)'],
    ['fUnl', 'Ô ghi câu hỏi: dùng Mentor không giới hạn · {n} ngày', 'Lượt này dùng Mentor không giới hạn của bạn (còn {n} ngày).'],
    ['fUsed', 'Ô ghi câu hỏi: hôm nay đã trừ buổi · {n} buổi còn', 'Hôm nay bạn đã dùng 1 buổi Mentor, các lượt tiếp theo trong ngày không trừ thêm. Bạn còn {n} buổi.'],
    ['fFirst', 'Ô ghi câu hỏi: lượt đầu trong ngày · {n} buổi còn', 'Lượt vào phòng đầu tiên hôm nay trừ 1 buổi Mentor, các lượt sau trong ngày không trừ thêm. Bạn còn {n} buổi.'],
    ['fTrial', 'Ô ghi câu hỏi: nhắn hỏi dùng câu thử · {n}', 'Câu này dùng 1 câu hỏi thử miễn phí (còn {n}).'],
    ['fSave', 'Nút lưu khi sửa', 'Lưu câu hỏi'],
    ['fCancel', 'Nút hủy', 'Hủy'],
    ['fJoin', 'Nút xếp hàng', 'Xếp hàng'],
    ['fJoinAny', 'Nút xếp hàng: phần sau dấu chấm khi chưa chọn phòng riêng', 'phòng ngẫu nhiên'],
    ['fAsk', 'Nút nhắn câu hỏi cho Mentor', 'Gửi câu hỏi'],
    ['eSkill', 'Lỗi: chưa chọn kỹ năng', 'Chọn bạn cần hỏi về kỹ năng nào.'],
    ['eText', 'Lỗi: câu hỏi quá ngắn', 'Viết câu hỏi rõ hơn một chút (ít nhất 10 ký tự) để Mentor chuẩn bị trước.'],
    ['eShort', 'Lỗi: hộp hỏi nhanh quá ngắn', 'Ghi thêm chỗ bạn chưa hiểu (ít nhất vài chữ) để Mentor trả lời đúng ý.'],
    ['tSaved', 'Báo: đã lưu câu hỏi trong hàng', 'Đã lưu câu hỏi, vị trí trong hàng giữ nguyên'],
    ['tAsked', 'Báo: đã nhắn hỏi · {next}', 'Đã gửi câu hỏi. Mentor trả lời {next}'],
    ['tSent', 'Báo: đã gửi từ hộp hỏi nhanh', 'Đã gửi câu hỏi cho Mentor. Câu trả lời hiện ở trang Hỏi Mentor'],
    ['tQueued', 'Báo: đã xếp hàng', 'Đã xếp hàng. Đến lượt, app sẽ gọi bạn'],
    ['tBig', 'Báo: tệp quá lớn · {s}', 'Tệp trên 10 MB chưa đính kèm được: {s}'],
    ['nDone', 'Sau lượt: xong lượt · {room}, {time}', 'Xong lượt ở {room} lúc {time}.'],
    ['nDoneSes', 'Sau lượt: đã trừ buổi hôm nay', 'Đã dùng buổi Mentor của hôm nay, các lượt sau trong ngày không trừ thêm.'],
    ['nTime', 'Sau lượt: hết thời gian', 'Lượt kết thúc vì hết thời gian.'],
    ['nAgain', 'Sau lượt: mời hỏi tiếp', 'Còn thắc mắc thì xếp hàng lại hoặc nhắn câu hỏi cho Mentor.'],
    ['doneTitle', 'Popup khi Mentor kết thúc lượt: tiêu đề', 'Lượt gặp Mentor đã xong'],
    ['skipTitle', 'Popup khi lượt kết thúc không gặp được: tiêu đề', 'Lượt gặp Mentor đã kết thúc'],
    ['doneOk', 'Popup khi Mentor kết thúc lượt: nút', 'Đã hiểu'],
    ['tlAria', 'Phòng Mentor: tên vùng công cụ cạnh video (cho trình đọc màn hình)', 'Công cụ trong lượt'],
    ['tlQ', 'Phòng Mentor, cột công cụ: thẻ câu hỏi học viên đã ghi', 'Câu hỏi'],
    ['tlM', 'Phòng Mentor, cột công cụ: thẻ tài liệu, bài luyện Mentor gửi trong lượt', 'Từ Mentor'],
    ['tlNote', 'Phòng Mentor, cột công cụ: thẻ ghi chú riêng của học viên', 'Ghi chú'],
    ['tlNew', 'Phòng Mentor, cột công cụ: chú thích chấm đỏ khi Mentor vừa gửi', 'Mentor vừa gửi'],
    ['tlMEmpty', 'Phòng Mentor, thẻ Từ Mentor khi chưa có gì', 'Tài liệu hay bài luyện Mentor gửi trong lượt sẽ hiện ở đây. Lời dặn của Mentor hiện sau khi xong lượt.'],
    ['tlNotePh', 'Phòng Mentor, ô ghi chú riêng: chữ mờ gợi ý', 'Ghi nhanh điều Mentor gợi ý. Mentor không xem được ghi chú này, xem lại ở Lượt gặp Mentor bên dưới.'],
    ['tlSaved', 'Phòng Mentor, ô ghi chú riêng: đã lưu lên máy chủ', 'Đã lưu'],
    ['tlSaving', 'Phòng Mentor, ô ghi chú riêng: đang gửi lên máy chủ', 'Đang lưu…'],
    ['tlFail', 'Phòng Mentor, ô ghi chú riêng: chưa gửi được (mất mạng), app tự thử lại', 'Chưa lưu được lên máy chủ, đã giữ trên máy này và sẽ thử lại.'],
    ['tlSavedLocal', 'Phòng Mentor, ô ghi chú riêng: bản demo chưa nối máy chủ', 'Đã lưu trên máy này'],
    ['tlNoteH', 'Lịch sử lượt: tiêu đề ghi chú riêng học viên tự ghi trong lượt', 'Ghi chú của bạn'],
    ['lostTitle', 'Popup khi lượt bị đóng lúc học viên đang mất kết nối (tắt tab, rớt mạng): tiêu đề', 'Lượt của bạn đã gặp sự cố'],
    ['lostTurn', 'Popup lượt gặp sự cố: lời giải thích', 'Kết nối bị gián đoạn nên lượt gặp Mentor đã kết thúc. Bạn xếp hàng lại nhé, câu hỏi cũ đã được điền sẵn.'],
    ['lostBtn', 'Popup lượt gặp sự cố: nút xếp hàng lại', 'Xếp hàng lại'],
    ['lostLater', 'Popup lượt gặp sự cố: nút để sau', 'Để sau'],
    ['lostNoJoin', 'Lượt gặp sự cố: báo khi bấm Xếp hàng lại mà lúc này chưa xếp hàng được (ngoài giờ, chưa có Mentor)', 'Lúc này chưa xếp hàng được. Câu hỏi cũ đã điền sẵn, bạn xếp hàng khi có Mentor trực nhé.'],
    ['hLost', 'Lịch sử lượt: nhãn lượt bị đóng vì mất kết nối', 'Gặp sự cố'],
    ['hTip', 'Các lượt của bạn: tiêu đề lời dặn và tài liệu Mentor gửi ({who})', '{who} dặn bạn'],
    ['tSee', 'Nút trên thông báo nhỏ khi Mentor gửi lời dặn hoặc giao bài luyện: mở trang liên quan', 'Xem'],
    ['tipNew', 'Thông báo nhỏ khi Mentor vừa gửi lời dặn hoặc tài liệu ({who})', '{who} vừa gửi lời dặn cho bạn, xem ở trang Hỏi Mentor'],
    ['hwNew', 'Thông báo nhỏ khi Mentor vừa giao bài luyện ({who}, {dang} = dạng câu)', '{who} vừa giao bài luyện {dang}, làm ở trang Luyện tập'],
    ['hwLabel', 'Lịch sử lượt: nhãn bài luyện Mentor giao', 'Bài luyện Mentor giao'],
    ['wqEmpty', 'Cột Hàng chờ (Điều hành buổi): khi đang có người trong phòng nhưng chưa ai chờ sau', 'Chưa có ai chờ sau lượt này.'],
    ['wqMore', 'Cột Hàng chờ: dòng cuối khi danh sách dài hơn 20 người ({n})', 'và {n} người nữa'],
    ['sayAutoLeave', 'Báo Mentor khi phòng video tự mở lúc có người chờ, rồi tự rời vì người đó đã rời hàng', 'Đã rời phòng Mentor vì không còn ai chờ. Có người mới xếp hàng, phòng sẽ tự mở lại.'],
    ['sayLeftQ', 'Báo Mentor khi học viên tự rời hàng chờ trước khi được gọi ({name})', '{name} đã rời hàng chờ'],
    ['sayNew', 'Báo Mentor (chữ kèm tiếng bíp) khi có học viên mới vào hàng chờ ({name})', 'Có học viên mới vào hàng chờ: {name}'],
    ['hSeeBelow', 'Cổng Mentor: bong bóng cạnh dòng vừa chọn ở Hôm nay ({name})', 'Hồ sơ đã đổi sang {name}'],
    ['hSavedSee', 'Cổng Mentor: chọn lượt khác khi ghi chú đang sửa dở ({name}: người trước, {to}: người vừa chọn)', 'Đã lưu ghi chú của {name}, hồ sơ đã đổi sang {to}'],
    ['zAdmitted', 'Cổng Mentor: xác nhận sau khi bấm Cho vào phòng ({name})', 'Đã cho {name} vào phòng'],
    ['zMuted', 'Cổng Mentor: xác nhận sau khi bấm Tắt mic ({name})', 'Đã tắt mic của {name}'],
    ['zMutedAll', 'Cổng Mentor: xác nhận sau khi bấm Tắt mic tất cả', 'Đã tắt mic mọi người'],
    ['zExpelled', 'Cổng Mentor: xác nhận sau khi bấm Mời ra ({name})', 'Đã mời {name} ra khỏi phòng'],
    ['tDone', 'Cổng Mentor: xác nhận cạnh nút sau khi bấm Xong lượt ({name})', 'Đã xong lượt của {name}'],
    ['tDoneNext', 'Cổng Mentor: xác nhận sau khi bấm Xong lượt và mời người kế tiếp ({name}, {next})', 'Đã xong lượt của {name}, đang mời {next}'],
    ['tInvited', 'Cổng Mentor: xác nhận sau khi bấm Mời ({next})', 'Đã mời {next}'],
    ['sayKick', 'Báo Mentor khi app tự mời người lạ ra khỏi phòng Zoom ({name})', 'Đã mời {name} ra khỏi phòng vì không khớp học viên đang tới lượt'],
    ['sayOpenRoom', 'Chuông gọi Mentor (chữ trên dải chuông; lần đầu phát câu gọi ghi âm, sau đó chuông mỗi 20 giây) khi có học viên chờ mà Mentor chưa vào phòng Mentor · {n} = số người chờ', 'Có {n} học viên đang chờ. Mời thầy chuẩn bị, app đang mở phòng Mentor.'],
    ['sayResume', 'Chuông gọi Mentor (chữ trên dải chuông; lần đầu phát câu gọi ghi âm, sau đó chuông mỗi 20 giây) khi có học viên chờ mà Mentor đang giải lao · {n} = số người chờ', 'Có {n} học viên đang chờ. Mời thầy chuẩn bị.'],
    ['sayEnd', 'Báo Mentor (thẻ + bíp) khi học viên tự bấm Rời phòng, xong lượt ({name})', '{name} đã tự rời phòng, lượt đã kết thúc'],
    ['sayGoneEnd', 'Báo Mentor khi máy chủ tự kết thúc lượt vì học viên vắng quá lâu ({name})', 'Lượt của {name} đã tự kết thúc vì học viên vắng quá lâu'],
    ['sayGone', 'Thông báo máy (bíp, thông báo trình duyệt khi ở tab khác) khi học viên vắng quá 30 giây ({name})', '{name} vắng hơn 30 giây. Lượt vẫn giữ, đồng hồ đã dừng'],
    ['sayGoneBtn', 'Khối vàng khi học viên vắng: nút đóng lượt này (không mời người kế tiếp)', 'Xong lượt'],
    ['sayBack', 'Báo Mentor (thẻ + bíp) khi học viên vào lại phòng ({name})', '{name} đã vào lại phòng'],
    ['sayIn', 'Báo Mentor (chữ kèm tiếng bíp) khi học viên vào phòng ({name})', '{name} đã vào phòng'],
    ['bDoneNext', 'Nút ở trang Điều hành buổi: xong lượt và mời ngay người kế tiếp', 'Xong lượt, mời tiếp'],
    ['bDoneBreak', 'Nút ở trang Điều hành buổi: xong lượt rồi tạm nghỉ {s} giây, hết giờ app tự mời người kế tiếp', 'Xong lượt, tạm nghỉ {s}s'],
    ['bBreak', 'Nút tạm nghỉ khi không có lượt ({s} = số giây trong cài đặt)', 'Tạm nghỉ {s}s'],
    ['bResume', 'Nút khi đang tạm nghỉ: nhận học viên lại ngay', 'Nhận lại ngay'],
    ['hBreakC', 'Đồng hồ trên thanh khi đang tạm nghỉ', 'Tạm nghỉ, còn'],
    ['hBreak', 'Dòng giải thích khi đang tạm nghỉ ({s} giây)', 'Bạn đang tạm nghỉ {s} giây. Hết giờ app tự mời người kế tiếp; bấm Nhận lại ngay nếu đã sẵn sàng.'],
    ['tBreak', 'Thông báo khi bắt đầu tạm nghỉ', 'Tạm nghỉ {s} giây, hết giờ app tự mời người kế tiếp'],
    ['tBreakEnd', 'Thông báo khi hết giờ tạm nghỉ (kèm tiếng chuông nhẹ)', 'Hết tạm nghỉ, app đang mời người kế tiếp'],
    ['tResume', 'Thông báo khi bấm Nhận lại ngay', 'Đã nhận lại, app tự mời người kế tiếp'],
    ['sayOdd', 'Báo Mentor (chữ kèm tiếng bíp) khi có người không có trong hàng chờ ở phòng chờ Zoom ({name})', 'Chú ý: {name} không có trong hàng chờ, đang {where}'],
    ['whereHold', 'Chỗ của người lạ trong câu trên ({where}) khi ở phòng chờ Zoom', 'ở phòng chờ Zoom'],
    ['whereIn', 'Chỗ của người lạ ({where}) khi đã ở trong phòng', 'ở trong phòng'],
    ['nNoCall', 'Lỡ lượt: gọi không vào · {n} lần', 'Mentor đã gọi {n} lần mà bạn chưa vào phòng, nên lượt đã chuyển cho người kế tiếp. Khi sẵn sàng, bạn xếp hàng lại nhé.'],
    ['nSkip', 'Lỡ lượt: Mentor bỏ lượt', 'Mentor đã bỏ lượt này khỏi hàng chờ. Khi sẵn sàng, bạn xếp hàng lại nhé.'],
    ['nClosed', 'Hết ca trước khi tới lượt', 'Hết giờ gặp Mentor trước khi tới lượt bạn. Câu hỏi đã chuyển thành tin nhắn hỏi Mentor, Mentor trả lời {next} (xem bên dưới).'],
    ['wlTitle', 'Đã xếp hàng: tiêu đề thẻ Phòng Mentor lúc này', 'Bạn đã xếp hàng'],
    ['wlAhead', 'Đã xếp hàng: nhãn ô số lượt trước mình', 'Còn trước bạn'],
    ['wlAheadV', 'Đã xếp hàng: số lượt trước mình · {n}', '{n} lượt'],
    ['wlAhead0', 'Đã xếp hàng: khi mình là người kế tiếp', 'Không còn ai'],
    ['wlEta', 'Đã xếp hàng: nhãn ô thời gian dự kiến', 'Dự kiến'],
    ['wlEtaV', 'Đã xếp hàng: thời gian dự kiến · {n} phút', 'Khoảng {n} phút'],
    ['wlEta0', 'Đã xếp hàng: sắp tới lượt', 'Sắp tới lượt'],
    ['wlTip', 'Đã xếp hàng: lời dặn chờ', 'Bạn cứ để nguyên trang này, mở tab khác làm việc khác. Đến lượt, hệ thống sẽ gọi bạn. Nhớ bật loa nhé.'],
    ['wlTipM', 'Đã xếp hàng: lời dặn chờ trên điện thoại', 'Bạn giữ màn hình sáng và để app mở. Đến lượt, hệ thống sẽ gọi bạn. Nhớ bật loa nhé.'],
    ['wiTitle', 'Đang trong phòng: dòng trạng thái thay thẻ phòng', 'Bạn đang trong phòng'],
    ['wiWith', 'Đang trong phòng / đang được gọi: gặp ai, phòng nào · {who}, {room}', 'Gặp {who} · {room}'],
    ['wiLeft', 'Đang trong phòng: nhãn thời gian còn lại', 'Còn lại'],
    ['wcTitle', 'Đang được gọi: dòng trạng thái thay thẻ phòng', 'Đến lượt bạn'],
    ['wcTag', 'Đang được gọi: nhãn nhắc bấm vào phòng', 'Bấm Vào phòng'],
    ['wPos', 'Đang chờ: chữ trên số thứ tự', 'Bạn đứng thứ'],
    ['wEst', 'Đang chờ: giờ dự kiến · {time}, {n} phút', 'Dự kiến vào phòng khoảng {time}, còn chừng {n} phút'],
    ['wSoon', 'Đang chờ: sắp tới lượt', 'Sắp tới lượt bạn'],
    ['wBack', 'Đang chờ lại sau khi Mentor mất kết nối giữa lượt', 'Bạn được giữ chỗ đầu hàng và giữ nguyên thời gian còn lại của lượt trước.'],
    ['wHow', 'Đang chờ: cách báo đến lượt · {s} giây, {n} lần', 'Đến lượt, app hiện hộp báo lớn, đổ chuông và nháy tiêu đề tab. Bạn có {s} giây để bấm Vào phòng, Mentor gọi tối đa {n} lần.'],
    ['wLate', 'Đang chờ: có thể hết ca · {time}', 'Có thể hết giờ gặp Mentor ({time}) trước khi tới lượt bạn. Khi đó câu hỏi tự chuyển thành tin nhắn hỏi Mentor, Mentor trả lời {next}.'],
    ['wRoom', 'Đang chờ: phòng đã chọn · {room}', 'Phòng: {room}'],
    ['wMoved', 'Đang chờ: đã đổi phòng', 'đã đổi phòng một lần'],
    ['bEditQ', 'Nút sửa câu hỏi khi đang chờ', 'Sửa câu hỏi'],
    ['bMove', 'Nút đổi phòng', 'Đổi phòng'],
    ['bLeave', 'Nút rời hàng chờ', 'Rời hàng chờ'],
    ['mvTitle', 'Đổi phòng: tiêu đề', 'Đổi phòng?'],
    ['mvText', 'Đổi phòng: giải thích', 'Bạn chỉ đổi phòng được một lần. Đổi xong bạn xếp lại cuối hàng của phòng mới.'],
    ['mvKeep', 'Đổi phòng: nút giữ', 'Giữ phòng cũ'],
    ['tMoved', 'Báo: đã đổi phòng · {room}', 'Đã đổi sang {room}, bạn xếp cuối hàng phòng này'],
    ['lvTitle', 'Rời hàng: tiêu đề', 'Rời hàng chờ?'],
    ['lvText', 'Rời hàng: giải thích', 'Bạn sẽ mất vị trí hiện tại. Muốn hỏi lại thì xếp hàng từ cuối.'],
    ['lvOk', 'Rời hàng: nút đồng ý', 'Rời hàng'],
    ['stay', 'Nút ở lại', 'Ở lại'],
    ['cEyebrow', 'Đến lượt: dòng nhỏ · {n}/{m} lần gọi', 'Đến lượt bạn · lần gọi {n}/{m}'],
    ['cTitle', 'Đến lượt: tiêu đề · {room}', 'Mentor đang chờ bạn ở {room}'],
    ['cText', 'Đến lượt: giải thích · {s} giây đếm ngược, {n} lần gọi', 'Bấm Vào phòng trong {s} giây. Quá giờ thì Mentor gọi lại, gọi {n} lần không vào thì lượt chuyển cho người kế tiếp.'],
    ['cEnter', 'Nút vào phòng Mentor', 'Vào phòng Mentor'],
    ['cOpening', 'Nút vào phòng khi đang mở', 'Đang mở phòng…'],
    ['qSent', 'Thẻ câu hỏi đã gửi: dòng nhỏ', 'Câu hỏi bạn đã gửi'],
    ['tEntering', 'Đồng hồ lượt: đang vào', 'Đang vào phòng…'],
    ['tPauseM', 'Đồng hồ lượt: Mentor đang mất kết nối ({s} = thời gian còn lại)', 'Mentor đang kết nối lại, thời gian của bạn được giữ nguyên (còn {s})'],
    ['tPauseS', 'Đồng hồ lượt: học viên chưa ở trong phòng ({s} = thời gian còn lại)', 'Đồng hồ tạm dừng khi bạn chưa ở trong phòng (còn {s})'],
    ['backTitle', 'Mentor mất kết nối lâu: tiêu đề hộp báo', 'Bạn được giữ chỗ đầu hàng'],
    ['backText', 'Mentor mất kết nối lâu hoặc phòng đóng giữa lượt: nội dung hộp báo', 'Mentor vừa mất kết nối nên lượt của bạn tạm dừng. Bạn được giữ chỗ đầu hàng và giữ nguyên thời gian còn lại, có Mentor rảnh là app gọi bạn trước, bạn chỉ cần sẵn sàng. Không trừ thêm buổi.'],
    ['backOk', 'Mentor mất kết nối lâu: nút đóng hộp báo', 'Đã hiểu'],
    ['tHeld', 'Đồng hồ lượt: học viên đang ở phòng chờ Zoom, Mentor chưa cho vào', 'Đang chờ Mentor cho vào'],
    ['zConn', 'Khung phòng Mentor: lời nhắn khi đang kết nối (chưa tính giờ)', 'Đang kết nối vào phòng Mentor… Thời gian lượt chưa tính cho tới khi bạn thấy hình trong phòng.'],
    ['zNoVid', 'Lỗi: đã vào phòng nhưng khung hình không hiện (mã lỗi hiện kèm)', 'khung hình chưa hiện'],
    ['zSound', 'Khung Zoom: dải nhắc bật tiếng (iPhone, iPad và máy chưa kết nối âm thanh)', 'Chưa nghe được tiếng trong phòng. Bấm Bật âm thanh để nghe và nói.'],
    ['zSoundBtn', 'Khung Zoom: nút bật âm thanh', 'Bật âm thanh'],
    ['mpLoading', 'Cổng Mentor, màn đăng nhập: chữ khi đang mở cổng', 'Đang mở cổng…'],
    ['mpTokLabel', 'Cổng Mentor, màn đăng nhập: nhãn ô token', 'Token đăng nhập'],
    ['mpTokPh', 'Cổng Mentor, màn đăng nhập: chữ mờ trong ô token', 'Dán token quản trị gửi bạn'],
    ['mpTokBtn', 'Cổng Mentor, màn đăng nhập: nút vào cổng', 'Vào cổng'],
    ['mpTokNote', 'Cổng Mentor, màn đăng nhập: dòng nhỏ dưới nút', 'Chưa có token? Hỏi quản trị trung tâm. Kết thúc ca là tự đăng xuất.'],
    ['mpTokHint', 'Cổng Mentor, màn đăng nhập: dòng gợi ý token dùng thử, {token} = token đặt ở Tài khoản Mentor, bấm vào token là tự điền ô (tắt token ở đó hoặc để trống dòng này = ẩn)', 'Token dùng thử: {token}'],
    ['mpTokShort', 'Cổng Mentor, màn đăng nhập: báo khi token quá ngắn', 'Token có ít nhất 8 ký tự, nhập đúng như quản trị gửi.'],
    ['mpTokBad', 'Cổng Mentor, màn đăng nhập: báo khi token sai hoặc đã đổi', 'Token không đúng, hoặc quản trị đã đổi token. Hỏi quản trị token mới nhé.'],
    ['mpTokLocked', 'Cổng Mentor: báo khi bị quản trị tạm khóa hoặc đổi token giữa ca', 'Tài khoản của bạn đã bị quản trị tạm khóa hoặc đổi token nên ca trực đã dừng. Liên hệ quản trị nếu cần vào lại.'],
    ['mpShiftOut', 'Cổng Mentor: thông báo sau khi kết thúc ca (tự đăng xuất)', 'Đã kết thúc ca và đăng xuất. Ca sau nhập lại token nhé.'],
    ['mpSrvWait', 'Cổng Mentor: chữ khi đang kiểm tra máy chủ hàng chờ', 'Đang kiểm tra máy chủ…'],
    ['mpDraft', 'Cổng Mentor: dòng nhỏ cạnh ô ghi chú, câu trả lời có nháp chưa gửi', 'Nháp đã lưu trên máy này'],
    ['mpNavBadge', 'Cổng Mentor: chú thích khi rê chuột vào số đỏ trên mục Điều hành buổi ({w}: học viên đang chờ, {a}: tin nhắn chưa trả lời)', '{w} học viên đang chờ phòng bạn, {a} tin nhắn chưa trả lời'],
    ['mqDockBackS', 'Cổng Mentor, Điều hành buổi: nút trên thanh kéo của khung video nổi, về khung video', 'Về khung'],
    ['mqDockMove', 'Cổng Mentor, Điều hành buổi: gợi ý khi rê chuột vào thanh trên của khung video nổi', 'Kéo thanh này để di chuyển khung video (bàn phím: mũi tên để dời, + và - để đổi cỡ)'],
    ['mqDockSize', 'Cổng Mentor, Điều hành buổi: gợi ý khi rê chuột vào góc, cạnh của khung video nổi', 'Kéo góc hoặc cạnh để phóng to, thu nhỏ khung video'],
    ['mqDockBack', 'Cổng Mentor, Điều hành buổi: gợi ý trên khung video nhỏ ở góc khi cuộn xa', 'Bấm để về khung video'],
    ['mpFullShort', 'Cổng Mentor, Điều hành buổi: báo ngắn khi mọi phòng đã có Mentor trực', 'Tất cả các phòng đã đủ người trực. Bạn thử lại sau nhé.'],
    ['zHeld', 'Khung Zoom: lời nhắn khi học viên đang ở phòng chờ', 'Mentor sẽ cho bạn vào phòng trong giây lát. Giữ trang này mở nhé, thời gian lượt chỉ bắt đầu tính khi bạn đã vào phòng.'],
    ['tLeft', 'Đồng hồ lượt: còn lại · {s}', 'Còn {s}'],
    ['tWarn', 'Báo: sắp hết lượt · {n} phút', 'Còn {n} phút nữa là hết lượt, bạn hỏi nốt ý chính nhé'],
    ['zEnd', 'Phòng Zoom trong trang: nút rời', 'Rời phòng, xong lượt'],
    ['zLinkEyebrow', 'Zoom chưa mở trong trang (đang trong lượt): dòng nhỏ · {room}', 'Đang trong lượt · {room}'],
    ['zLinkTitle', 'Zoom chưa mở trong trang (đang trong lượt): tiêu đề', 'Vào lại phòng Mentor để tiếp tục'],
    ['zLinkText', 'Zoom chưa mở trong trang (đang trong lượt): giải thích', 'Bấm Vào lại phòng là gặp lại Mentor ngay trong trang này. Vào lại trong lượt này không trừ thêm buổi.'],
    ['zErr', 'Lỗi mở Zoom trong trang: lời báo', 'Chưa mở được phòng Mentor. Bạn bấm Thử lại nhé, lượt của bạn vẫn giữ.'],
    ['zErrTip', 'Lỗi mở Zoom trong trang: gợi ý cách xử lý', 'Nếu vẫn chưa được: dùng Chrome hoặc Safari bản mới, tắt trình chặn quảng cáo cho trang này, rồi thử lại.'],
    ['zRetry', 'Nút thử mở lại Zoom trong trang', 'Thử lại'],
    ['zReopen', 'Nút vào lại phòng Zoom (trong trang)', 'Vào lại phòng'],
    ['zDone', 'Nút xong lượt', 'Xong lượt'],
    ['zYou', 'Khung gọi demo: chữ "Bạn"', 'Bạn'],
    ['zMicOff', 'Khung gọi demo: đang tắt mic', 'tắt mic'],
    ['zMic', 'Nút tắt mic', 'Tắt mic'],
    ['zMicOn', 'Nút bật mic', 'Bật mic'],
    ['zCam', 'Nút tắt camera', 'Tắt camera'],
    ['zCamOn', 'Nút bật camera', 'Bật camera'],
    ['zLeave', 'Nút rời phòng (demo)', 'Rời phòng'],
    ['zDemo', 'Khung gọi demo: ghi chú', 'Bản demo: khung gọi video mô phỏng. Khi trung tâm nối máy chủ, phòng gọi video thật hiện đúng chỗ này.'],
    ['tNoZoom', 'Báo: chưa mở được phòng Zoom', 'Chưa mở được phòng Mentor: trung tâm chưa nối phòng này. Bạn báo trung tâm giúp nhé'],
    ['tZoomLink', 'Báo: chưa mở được Zoom trong trang', 'Chưa mở được phòng Mentor. Bấm Thử lại nhé, lượt của bạn vẫn giữ'],
    ['tZoomCode', 'Báo: mã lỗi Zoom kèm theo · {code}', 'mã lỗi {code}'],
    ['tZoomWait', 'Báo: phòng Zoom chưa bắt đầu (Mentor chưa mở phòng)', 'Mentor chưa sẵn sàng trong phòng. Bạn chờ chút rồi bấm Vào phòng lại nhé, lượt của bạn vẫn giữ.'],
    ['endTitle', 'Kết thúc lượt: tiêu đề', 'Rời phòng và kết thúc lượt?'],
    ['endText', 'Kết thúc lượt: giải thích', 'Lượt này sẽ kết thúc, Mentor mời người kế tiếp. Còn thắc mắc thì bạn xếp hàng lại.'],
    ['endOk', 'Kết thúc lượt: nút đồng ý', 'Kết thúc lượt'],
    ['guardIn', 'Rời trang khi đang trong phòng', 'Bạn đang trong phòng với Mentor. Rời trang này thì khung gọi đóng lại, lượt vẫn tiếp tục tính giờ.'],
    ['nrTitle', 'Chưa có gói: tiêu đề', 'Hỏi Mentor dành cho học viên có gói Mentor'],
    ['nrNone', 'Chưa có gói: giải thích', 'Bạn chưa có gói Mentor còn hạn, hoặc đã dùng hết buổi Mentor.'],
    ['nrHow', 'Chưa có gói: cách có gói ({han} = hạn dùng buổi Mentor, tự lấy theo cài đặt)', 'Bấm Chọn gói Mentor để chọn gói theo buổi (mỗi buổi là một ngày gọi video với Mentor, dùng trong {han} tháng) hoặc gói không giới hạn theo tháng. Thanh toán xong là dùng được ngay. Có gói trả phí thì nhắn hỏi Mentor không giới hạn.'],
    ['nrFree', 'Chưa có gói: còn câu thử · {n}', 'Bạn được gửi thử miễn phí {n} tin nhắn hỏi Mentor (tính cả câu hỏi thêm) để xem Mentor trả lời thế nào.'],
    ['nrFreeOut', 'Chưa có gói: hết câu thử', 'Bạn đã dùng hết câu hỏi thử miễn phí.'],
    ['nrPend', 'Có Mentor chưa bắt đầu · {n} tháng', 'Bạn có Mentor không giới hạn {n} tháng chưa bắt đầu. Bấm Bắt đầu Mentor để dùng ngay.'],
    ['grTitle', 'Chỉ có buổi quà, ngoài giờ: tiêu đề', 'Buổi Mentor quà tặng dùng trong giờ gặp Mentor'],
    ['grText', 'Chỉ có buổi quà, ngoài giờ: giải thích · {n} buổi', 'Bạn có {n} buổi Mentor quà tặng để gọi video với Mentor trong giờ Mentor sẵn sàng. Ngoài giờ, bạn nhắn câu hỏi cho Mentor theo số câu hỏi thử miễn phí, hoặc chọn gói Mentor để nhắn hỏi không giới hạn.'],
    ['bTry', 'Nút gửi câu hỏi thử', 'Gửi câu hỏi thử'],
    ['bShop', 'Nút chọn gói', 'Chọn gói Mentor'],
    ['bStart', 'Nút bắt đầu Mentor', 'Bắt đầu Mentor'],
    ['pausedMain', 'Tạm dừng: lời mời nhắn hỏi · {btn} = chữ nút hỏi trong bài', 'Gọi video với Mentor đang tạm dừng. Bạn vẫn nhắn câu hỏi cho Mentor được: bấm {btn} ngay trong bài học.'],
    ['qBtnS', 'Nút hỏi trong bài: chữ ngắn trên điện thoại', 'Hỏi Mentor'],
    ['selfTitle', 'Cuối buổi học (Tự đánh giá): tiêu đề', 'Còn chỗ nào chưa hiểu?'],
    ['selfText', 'Cuối buổi học: lời mời hỏi · {btn} = chữ nút hỏi trong bài', 'Đọc lại giải thích, làm lại câu sai mà vẫn vướng thì hỏi Mentor: trong bài, bấm {btn} ngay trên câu đó; câu hỏi chung về buổi này thì bấm nút bên dưới.'],
    ['selfBtn', 'Cuối buổi học: nút hỏi về buổi', 'Hỏi Mentor về buổi này'],
    ['aBadge', 'Hộp hỏi nhanh: nhãn trên đầu', 'Hỏi Mentor'],
    ['aPend', 'Hộp hỏi nhanh: có Mentor chưa bắt đầu · {n} tháng', 'Bạn có Mentor không giới hạn {n} tháng chưa bắt đầu. Bấm Bắt đầu Mentor để hỏi không giới hạn.'],
    ['aGift', 'Hộp hỏi nhanh: chỉ còn buổi quà', 'Buổi Mentor quà tặng dùng để gọi video với Mentor trong giờ Mentor sẵn sàng. Nhắn hỏi Mentor không giới hạn dành cho gói Mentor trả phí.'],
    ['aFree', 'Hộp hỏi nhanh: còn câu thử · {n}', 'Bạn được gửi thử miễn phí {n} tin nhắn hỏi Mentor.'],
    ['aFreeOut', 'Hộp hỏi nhanh: hết câu thử', 'Bạn đã dùng hết câu hỏi thử miễn phí.'],
    ['aUnl', 'Hộp hỏi nhanh: Mentor không giới hạn · {n} ngày', 'Mentor không giới hạn, còn {n} ngày.'],
    ['aSes', 'Hộp hỏi nhanh: còn buổi · {n}', 'Bạn còn {n} buổi Mentor. Nhắn hỏi không trừ buổi; lượt vào phòng Mentor đầu tiên trong ngày trừ 1 buổi, các lượt sau cùng ngày không trừ.'],
    ['aGiftUse', 'Hộp hỏi nhanh: buổi quà · {n}', 'Bạn còn {n} buổi Mentor quà tặng, trừ khi vào phòng Mentor.'],
    ['aQueued', 'Hộp hỏi nhanh: đang trong hàng chờ', 'Bạn đang trong hàng chờ gọi video, câu này gửi dạng tin nhắn.'],
    ['aOff', 'Hộp hỏi nhanh: ngoài giờ · {next}', 'Ngoài giờ gặp Mentor, Mentor nhắn trả lời {next}.'],
    ['bSend', 'Hộp hỏi nhanh: nút gửi', 'Gửi câu hỏi'],
    ['bTrial', 'Hộp hỏi nhanh: nút gửi thử', 'Gửi thử miễn phí'],
    ['bZoom', 'Hộp hỏi nhanh: nút xếp hàng Zoom', 'Xếp hàng gọi video'],
    ['pTitle', 'Trọn bộ + Mentor chưa bắt đầu: tiêu đề', 'Bắt đầu Mentor không giới hạn trước?'],
    ['pText', 'Trọn bộ + Mentor chưa bắt đầu: giải thích · {n} tháng', 'Bạn có Mentor không giới hạn {n} tháng mua kèm Trọn bộ nhưng chưa bắt đầu. Bắt đầu ngay thì lượt gọi video này không trừ buổi quà tặng.'],
    ['pOk', 'Trọn bộ + Mentor chưa bắt đầu: nút bắt đầu', 'Bắt đầu Mentor rồi xếp hàng'],
    ['pGift', 'Trọn bộ + Mentor chưa bắt đầu: nút dùng buổi quà', 'Dùng buổi quà tặng'],
    ['kEdit', 'Sửa câu hỏi đã gửi: tiêu đề', 'Sửa câu hỏi'],
    ['kEditOk', 'Sửa câu hỏi đã gửi: nút lưu', 'Lưu'],
    ['kAdd', 'Bổ sung: tiêu đề', 'Bổ sung câu hỏi'],
    ['kAddOk', 'Bổ sung: nút gửi', 'Gửi bổ sung'],
    ['kMore', 'Hỏi thêm: tiêu đề', 'Hỏi thêm Mentor'],
    ['kMoreOk', 'Hỏi thêm: nút gửi', 'Gửi câu hỏi thêm'],
    ['kMoreTrial', 'Hỏi thêm khi chưa có gói · {n} câu thử còn', 'Câu hỏi thêm này dùng 1 câu hỏi thử miễn phí (còn {n}).'],
    ['kMoreOut', 'Hỏi thêm khi hết câu thử', 'Bạn đã dùng hết câu hỏi thử miễn phí. Chọn gói Mentor để hỏi thêm không giới hạn.'],
    ['kAttach', 'Nút đính kèm', 'Đính kèm'],
    ['tEdited', 'Báo: đã sửa', 'Đã sửa. Mentor thấy dấu Đã sửa'],
    ['tShort', 'Báo: câu hỏi quá ngắn', 'Câu hỏi cần ít nhất vài chữ'],
    ['tAdded', 'Báo: đã bổ sung', 'Đã gửi phần bổ sung'],
    ['tMore', 'Báo: đã hỏi thêm', 'Đã gửi. Câu hỏi thêm nằm chung chuỗi với câu trả lời'],
    ['offTitle', 'Rút lại: tiêu đề', 'Rút lại câu hỏi?'],
    ['offMore', 'Rút lại câu hỏi thêm', 'Câu hỏi thêm này sẽ bị bỏ, phần đã trả lời vẫn giữ.'],
    ['offText', 'Rút lại: giải thích', 'Mentor sẽ không thấy câu hỏi này nữa.'],
    ['offTrial', 'Rút lại câu hỏi thử', 'Câu hỏi thử miễn phí được trả lại cho bạn.'],
    ['offOk', 'Rút lại: nút đồng ý', 'Rút lại'],
    ['offKeep', 'Rút lại: nút giữ', 'Giữ lại'],
    ['tOff', 'Báo: đã rút lại', 'Đã rút lại câu hỏi'],
    ['hTitle', 'Lịch sử: tiêu đề', 'Câu hỏi và các lượt của bạn'],
    ['hCount', 'Lịch sử: tổng số mục cạnh tiêu đề, {n} = số mục', '{n} mục'],
    ['gToday', 'Lịch sử: nhóm hôm nay', 'Hôm nay'],
    ['gYest', 'Lịch sử: nhóm hôm qua', 'Hôm qua'],
    ['gWeek', 'Lịch sử: nhóm 2 đến 6 ngày trước', '7 ngày qua'],
    ['gMonth', 'Lịch sử: nhóm 1 đến 4 tuần trước', '30 ngày qua'],
    ['gOld', 'Lịch sử: nhóm cũ hơn 30 ngày', 'Cũ hơn'],
    ['hPrev', 'Lịch sử (và Cổng Mentor › Học viên đã gặp): nút trang mới hơn', 'Mới hơn'],
    ['hNext', 'Lịch sử (và Cổng Mentor › Học viên đã gặp): nút trang cũ hơn', 'Cũ hơn'],
    ['hPage', 'Lịch sử: số trang, {p} = trang đang xem, {n} = số trang', 'Trang {p}/{n}'],
    ['hEmpty', 'Lịch sử: khi trống', 'Chưa có câu hỏi nào. Tin nhắn hỏi Mentor, câu trả lời của Mentor và các lượt bạn đã gặp Mentor sẽ hiện ở đây.'],
    ['sAns', 'Lịch sử: nhãn đã trả lời', 'Đã trả lời'],
    ['sOff', 'Lịch sử: nhãn đã rút lại', 'Đã rút lại'],
    ['sNew', 'Lịch sử: nhãn chờ trả lời', 'Chờ trả lời'],
    ['hSent', 'Lịch sử: giờ gửi · {time}', 'Gửi {time}'],
    ['hFromQ', 'Lịch sử: chuyển từ hàng chờ', 'chuyển từ hàng chờ khi hết giờ gặp Mentor'],
    ['hFromNote', 'Lịch sử: chuyển từ ghi chú cũ', 'chuyển từ ghi chú cuối buổi cũ'],
    ['hFromTutor', 'Lịch sử: nhãn tin nhắn cũ (trước khi có Mentor) đã chuyển sang Mentor', 'tin nhắn cũ, đã chuyển cho Mentor'],
    ['fabWhere', 'Bé góc dưới: ngữ cảnh câu hỏi · {page}', 'Đang xem: {page}'],
    ['fabTitle', 'Bé góc dưới: tiêu đề hộp hỏi', 'Hỏi Mentor'],
    ['hTrial', 'Lịch sử: câu hỏi thử', 'câu hỏi thử miễn phí'],
    ['bEdit', 'Lịch sử: nút sửa', 'Sửa'],
    ['bAdd', 'Lịch sử: nút bổ sung', 'Bổ sung'],
    ['bOff', 'Lịch sử: nút rút lại', 'Rút lại'],
    ['bMore', 'Lịch sử: nút hỏi thêm', 'Hỏi thêm'],
    ['hMet', 'Lịch sử: nhãn đã gặp', 'Đã gặp Mentor'],
    ['hWith', 'Lịch sử lượt gặp: tên Mentor đã gặp ({who})', 'Gặp {who}'],
    ['hDur', 'Lịch sử lượt gặp: thời lượng đã gặp ({t} dạng phút:giây)', 'thời lượng {t}'],
    ['mOnDuty', 'Cổng Mentor: dòng "Bạn đang trực." khi phòng đang chờ học viên', 'Cứ để trang này mở (có thể làm việc khác ở tab khác). Có học viên vào hàng, app đổ chuông và tự mở phòng Mentor. Đóng trang quá 3 phút thì ca tự kết thúc; mất mạng quá 3 phút thì phòng tạm đóng với học viên tới khi có mạng lại.'],
    ['mEndSoon', 'Cổng Mentor: báo trước khi hết giờ trực · {n} = số phút còn lại, {time} = giờ hết ca, {cut} = giờ nhận lượt cuối, {wait} = câu số người chờ (để trống nếu không ai chờ)', 'Còn {n} phút hết giờ trực ({time}). Học viên được nhận lượt cuối đến {cut}{wait}.'],
    ['mEndSoonX', 'Cổng Mentor: báo trước khi hết giờ trực, khi đã qua giờ nhận lượt cuối · {n}, {time}, {wait} như dòng trên', 'Còn {n} phút hết giờ trực ({time}), đã ngừng nhận lượt mới{wait}.'],
    ['mEndInTurn', 'Cổng Mentor: báo khi đã hết giờ trực mà đang trong lượt với học viên · {time} = giờ hết ca', 'Đã hết giờ trực ({time}). Bạn xong lượt đang dở rồi hẵng kết thúc ca nhé.'],
    ['mEndEmpty0', 'Cổng Mentor: báo khi đã hết giờ trực, không còn ai chờ và đã tắt tự kết thúc (số phút rảnh = 0) · {time} = giờ hết ca', 'Đã hết giờ trực ({time}), không còn ai chờ. Bấm Kết thúc ca để nghỉ.'],
    ['mKeepDone', 'Cổng Mentor: báo sau khi bấm Vẫn trực', 'Đã giữ ca. 30 phút nữa app mới hỏi lại.'],
    ['mAutoYou', 'Cổng Mentor: chữ thay cho {who} khi đúng Mentor đang xem', 'bạn'],
    ['mEndWait', 'Cổng Mentor: phần "{wait}" trong các báo hết ca · {n} = số học viên đang chờ', ', đang có {n} học viên chờ'],
    ['mEndNow', 'Cổng Mentor: báo khi đã hết giờ trực mà còn người chờ · {time} = giờ hết ca, {n} = số người chờ', 'Đã hết giờ trực ({time}). Còn {n} học viên đang chờ: bạn tiếp nốt, hoặc bấm Kết thúc ca (người còn chờ chuyển sang Mentor khác hoặc sang hỏi qua tin nhắn).'],
    ['mEndEmpty', 'Cổng Mentor: báo khi đã hết giờ trực và không còn ai chờ · {time} = giờ hết ca, {m} = số phút rảnh thì tự kết thúc', 'Đã hết giờ trực ({time}), không còn ai chờ. Bấm Kết thúc ca để nghỉ; phòng rảnh {m} phút thì app tự kết thúc ca.'],
    ['mEndBtn', 'Cổng Mentor: nút trên các báo hết ca', 'Kết thúc ca'],
    ['mIdleEnd', 'Cổng Mentor: đếm ngược trước khi tự kết thúc ca (hết giờ, phòng rảnh) · {s} = số giây', 'Ca sẽ tự kết thúc sau {s} giây vì đã hết giờ trực và không còn ai chờ.'],
    ['mIdleKeep', 'Cổng Mentor: nút giữ ca trên báo đếm ngược', 'Vẫn trực'],
    ['mAutoConn', 'Cổng Mentor, màn đăng nhập, Tổng quan, Vào trực: ca tự kết thúc vì đóng trang hoặc mất kết nối · {time} = giờ, {who} = "bạn" hoặc tên Mentor (màn đăng nhập)', 'Ca trực của {who} đã tự kết thúc lúc {time} vì trang Điều hành bị đóng hoặc mất kết nối quá 3 phút. Học viên đang chờ lúc đó (nếu có) đã được chuyển sang Mentor khác hoặc sang hỏi qua tin nhắn.'],
    ['mAutoIdle', 'Cổng Mentor, thông báo lúc tự kết thúc và màn đăng nhập, Tổng quan, Vào trực: ca tự kết thúc vì hết giờ và không ai chờ · {time} = giờ, {who} = "bạn" hoặc tên Mentor', 'Ca trực của {who} đã tự kết thúc lúc {time} vì hết giờ trực và không còn ai chờ.'],
    ['cAgree', 'Ô đồng ý (luật bảo vệ dữ liệu cá nhân): hiện lần đầu gửi câu hỏi hoặc xếp hàng gặp Mentor, ngay trên nút', 'Mình đồng ý chia sẻ tên, câu hỏi, tệp kèm và kết quả học với Mentor The Tutors để được hỗ trợ.'],
    ['cPolicy', 'Ô đồng ý: chữ của liên kết chính sách', 'Xem chính sách'],
    ['cPolicyUrl', 'Ô đồng ý: địa chỉ trang chính sách bảo mật', 'https://thetutors.edu.vn/chinh-sach-bao-mat/'],
    ['cWhen', 'Hỏi Mentor hoạt động thế nào: dòng cho biết đã đồng ý chia sẻ · {d} = ngày đồng ý', 'Bạn đã đồng ý chia sẻ thông tin với Mentor từ {d}.'],
    ['cOff', 'Nút rút đồng ý chia sẻ với Mentor', 'Rút đồng ý'],
    ['cOffDone', 'Báo sau khi rút đồng ý', 'Đã rút đồng ý. Lần gửi câu hỏi sau, app sẽ hỏi lại bạn.'],
    ['cNeed', 'Ô đồng ý: nhắc khi bấm gửi mà chưa tích', 'Bạn tích ô đồng ý để gửi cho Mentor nhé.'],
    ['hUnder1', 'Lịch sử, dòng tổng: khi tổng thời gian dưới 1 phút (thay cho số phút)', 'dưới 1'],
    ['hTabAll', 'Lịch sử: nút lọc tất cả', 'Tất cả'],
    ['hTabTurn', 'Lịch sử: nút lọc lượt gặp Mentor qua video', 'Gặp Mentor'],
    ['hTabAsk', 'Lịch sử: nút lọc tin nhắn hỏi Mentor', 'Hỏi qua tin nhắn'],
    ['hSum', 'Lịch sử, lọc Lượt gặp Mentor: dòng tổng ({n} số lượt, {m} tổng phút)', '{n} lượt gặp Mentor · tổng {m} phút'],
    ['hTurnEmpty', 'Lịch sử, lọc Lượt gặp Mentor: khi chưa có lượt nào', 'Chưa có lượt gặp Mentor nào. Mỗi lượt bạn gặp sẽ ghi lại ngày, Mentor, số phút, bài được giao và ghi chú của bạn ở đây.'],
    ['hAskEmpty', 'Lịch sử, lọc Hỏi qua tin nhắn: khi chưa có tin nào', 'Chưa có tin nhắn hỏi Mentor nào. Câu bạn nhắn cho Mentor và câu trả lời sẽ hiện ở đây.'],
    ['hMissed', 'Lịch sử: nhãn lỡ lượt', 'Lỡ lượt'],
    ['skipNoCall', 'Lượt bị bỏ vì gọi đủ số lần mà học viên chưa vào ({n} = số lần gọi), hiện ở Hôm nay, lịch sử', 'Bỏ lượt sau {n} lần gọi'],
    ['skipMentor', 'Lượt bị Mentor bỏ (bấm Bỏ lượt), hiện ở Hôm nay, lịch sử', 'Mentor bỏ lượt'],
    ['hUsed', 'Lịch sử: nhãn trừ buổi', 'Trừ 1 buổi'],
    ['hCred', 'Lịch sử: cộng bù · {n}', 'Cộng bù {n} buổi Mentor'],
    ['thEdited', 'Chuỗi câu hỏi: đã sửa · {time}', 'Đã sửa lúc {time}'],
    ['thAdd', 'Chuỗi câu hỏi: bổ sung · {time}', 'Bổ sung lúc {time}'],
    ['thAns', 'Chuỗi câu hỏi: người trả lời · {who}', '{who} trả lời'],
    ['thMore', 'Chuỗi câu hỏi: hỏi thêm · {time}', 'Bạn hỏi thêm lúc {time}'],
    ['ctxMine', 'Ngữ cảnh câu hỏi: đáp án đã chọn', 'Bạn chọn'],
    ['ctxRight', 'Ngữ cảnh câu hỏi: đáp án đúng', 'đáp án đúng'],
    ['eQueued', 'Lỗi: đã trong hàng', 'Bạn đang trong hàng chờ rồi.'],
    ['lateNo', 'Nhận lượt cuối: báo khi ca trực sắp kết thúc, hàng chờ đã đủ người · {next} = ca kế tiếp', 'Sắp hết giờ gặp Mentor, hàng chờ đã đủ người kịp gặp. Bạn quay lại {next} nhé, hoặc nhắn câu hỏi cho Mentor ngay bây giờ.'],
    ['lateOk', 'Nhận lượt cuối: báo khi vừa có chỗ trống (người bị từ chối trước được báo trước)', 'Có chỗ trống rồi, bạn vào hàng chờ gặp Mentor được ngay.'],
    ['eFull', 'Lỗi: hàng chờ đầy · {n}', 'Hàng chờ đã đủ {n} người. Bạn nhắn câu hỏi cho Mentor, hoặc thử lại sau ít phút nhé.'],
    ['cbTitle', 'Báo đến lượt (mọi trang): nhãn đỏ trên hộp báo, thanh báo và thông báo máy', 'Đến lượt bạn gặp Mentor'],
    ['alText', 'Hộp báo đến lượt: giải thích · {s} giây, {n}/{m} lần gọi', 'Bấm Vào phòng ngay, còn {s} giây (lần gọi {n}/{m}). Quá giờ thì Mentor gọi lại, gọi đủ số lần không vào thì lượt chuyển cho người kế tiếp.'],
    ['alSecs', 'Hộp báo đến lượt: chữ dưới số giây', 'giây để vào phòng'],
    ['alReady', 'Hộp báo đến lượt: dòng cuối khi mic đã sẵn sàng', 'Mic đã được cho phép. Vào phòng là nói được ngay.'],
    ['alNoMic', 'Hộp báo đến lượt: dòng cuối khi chưa cho phép mic', 'Trình duyệt sẽ hỏi quyền dùng mic, camera: chọn Cho phép để Mentor nghe được bạn.'],
    ['alHide', 'Hộp báo đến lượt: chữ nút đóng (đọc cho máy đọc màn hình)', 'Ẩn hộp báo, vẫn giữ lượt'],
    ['alTab', 'Tiêu đề tab nhấp nháy khi đến lượt', 'Đến lượt bạn, mời bạn sẵn sàng'],
    ['cbSub', 'Thanh báo nhỏ (sau khi ẩn hộp báo) và thông báo máy: dòng phụ · {room}, {s} giây, {n}/{m}', '{room} · còn {s} giây để vào (lần gọi {n}/{m})'],
    ['cbBtn', 'Thanh báo nhỏ: nút', 'Vào phòng'],
    ['dTitle', 'Kiểm tra thiết bị: tiêu đề', 'Kiểm tra mic và camera trước'],
    ['dText', 'Kiểm tra thiết bị: giải thích', 'Phòng Mentor cần mic để bạn hỏi, camera bật hay không tùy bạn. Cho phép trước khi xếp hàng để tới lượt là vào được ngay, không mất giây chờ.'],
    ['dMobile', 'Kiểm tra thiết bị: thêm trên điện thoại', 'Trên điện thoại, cho trình duyệt dùng Micrô và Máy ảnh trong Cài đặt của máy để gọi video với Mentor.'],
    ['dReady', 'Kiểm tra thiết bị: dòng khi đã đủ quyền', 'Mic, camera, thông báo đã sẵn sàng'],
    ['dReadyMc', 'Kiểm tra thiết bị: dòng khi đủ mic, camera (chưa bật thông báo)', 'Mic, camera đã sẵn sàng'],
    ['dNeed', 'Kiểm tra thiết bị: dòng khi chưa cho phép', 'Cho phép mic, camera để tới lượt vào phòng ngay'],
    ['dAllow', 'Kiểm tra thiết bị: nút cho phép', 'Cho phép'],
    ['dReadyNoCam', 'Kiểm tra thiết bị: đủ mic nhưng máy không có camera', 'Mic đã sẵn sàng (không thấy camera, vẫn nói chuyện được bằng giọng)'],
    ['dNotiBlk', 'Kiểm tra thiết bị: chữ nhỏ khi thông báo bị tắt', 'Thông báo đang tắt, nhớ để mắt tới trang này'],
    ['dBlkBoth', 'Kiểm tra thiết bị: tiêu đề khi mic và camera bị chặn', 'Mic và camera đang bị chặn'],
    ['dNoneT', 'Kiểm tra thiết bị: tiêu đề khi không dùng được mic', 'Không dùng được mic'],
    ['dBlkMic', 'Kiểm tra thiết bị: tiêu đề khi chỉ mic bị chặn', 'Mic đang bị chặn'],
    ['dBlkCam', 'Kiểm tra thiết bị: tiêu đề khi chỉ camera bị chặn', 'Camera đang bị chặn'],
    ['dUnsupT', 'Kiểm tra thiết bị: tiêu đề khi trình duyệt không dùng được mic', 'Trình duyệt này chưa dùng được mic'],
    ['dUnsup', 'Kiểm tra thiết bị: hướng dẫn khi trình duyệt không dùng được mic', 'Mở trang bằng Chrome, Edge hoặc Safari bản mới (không mở trong Zalo, Messenger).'],
    ['dNeedM', 'Kiểm tra thiết bị (Cổng Mentor): dòng khi chưa cho phép', 'Cho phép mic, camera để gặp học viên trong phòng'],
    ['dAsking', 'Kiểm tra thiết bị: lúc trình duyệt đang hỏi quyền mic, camera', 'Trình duyệt đang hỏi quyền. Bấm Cho phép ở ô vừa hiện ra'],
    ['dAskNoti', 'Kiểm tra thiết bị: lúc trình duyệt đang hỏi quyền thông báo', 'Trình duyệt đang hỏi quyền thông báo. Bấm Cho phép ở ô vừa hiện ra'],
    ['dBtn', 'Kiểm tra thiết bị: nút kiểm tra', 'Kiểm tra mic, camera'],
    ['dAgain', 'Kiểm tra thiết bị: nút kiểm tra lại', 'Kiểm tra lại'],
    ['dNotiBtn', 'Kiểm tra thiết bị: nút bật thông báo', 'Bật thông báo'],
    ['dMic', 'Kiểm tra thiết bị: tên mục mic', 'Mic'],
    ['dCam', 'Kiểm tra thiết bị: tên mục camera', 'Camera'],
    ['dNoti', 'Kiểm tra thiết bị: tên mục thông báo', 'Báo khi tới lượt'],
    ['dOk', 'Kiểm tra thiết bị: trạng thái đã cho phép', 'Đã cho phép'],
    ['dBlock', 'Kiểm tra thiết bị: trạng thái bị chặn', 'Đang bị chặn'],
    ['dNone', 'Kiểm tra thiết bị: không có thiết bị hoặc đang bị app khác dùng', 'Không dùng được'],
    ['dNa', 'Kiểm tra thiết bị: trình duyệt không hỗ trợ', 'Trình duyệt không hỗ trợ'],
    ['dUnk', 'Kiểm tra thiết bị: chưa kiểm tra', 'Chưa kiểm tra'],
    ['dNotiOk', 'Kiểm tra thiết bị: dòng khi đã bật thông báo', 'Đang ở trang khác hay thu nhỏ trình duyệt, máy vẫn báo khi tới lượt.'],
    ['dSound', 'Kiểm tra thiết bị: nhắc âm lượng', 'Tới lượt, app hiện hộp báo lớn, đổ chuông, rung (điện thoại Android) và nháy tiêu đề tab. Bật âm lượng máy để nghe chuông.'],
    ['dNoneText', 'Kiểm tra thiết bị: khi không dùng được mic', 'Không tìm thấy mic, hoặc mic đang bị app khác dùng. Cắm tai nghe có mic hoặc tắt app kia.'],
    ['dHelpPc', 'Hướng dẫn bật lại quyền: máy tính', 'Bật lại trên máy tính: bấm biểu tượng ổ khóa hoặc nút cài đặt bên trái thanh địa chỉ, chọn Cho phép ở Micrô và Máy ảnh, rồi tải lại trang.'],
    ['dHelpIos', 'Hướng dẫn bật lại quyền: iPhone, iPad', 'Bật lại trên iPhone, iPad: bấm "aA" (Safari) hoặc biểu tượng bên trái thanh địa chỉ, chọn Cài đặt trang web, đặt Micrô và Máy ảnh là Cho phép; hoặc vào Cài đặt › Safari › Micrô, Máy ảnh. Rồi tải lại trang.'],
    ['dHelpAnd', 'Hướng dẫn bật lại quyền: Android', 'Bật lại trên Android: bấm biểu tượng bên trái thanh địa chỉ › Quyền, bật Micrô và Máy ảnh; hoặc Cài đặt › Ứng dụng › Chrome › Quyền. Rồi tải lại trang.'],
    ['dBlkTitle', 'Hộp nhắc khi mic bị chặn lúc xếp hàng: tiêu đề', 'Mic đang bị chặn'],
    ['dBlkText', 'Hộp nhắc khi mic bị chặn: giải thích', 'Chưa có mic thì Mentor không nghe được bạn. Bật lại theo hướng dẫn dưới đây, hoặc cứ xếp hàng rồi bật trước khi tới lượt.'],
    ['dBlkOk', 'Hộp nhắc khi mic bị chặn: nút vẫn xếp hàng', 'Vẫn xếp hàng'],
    ['dBlkNo', 'Hộp nhắc khi mic bị chặn: nút để bật lại', 'Để mình bật lại'],
    ['howTitle', 'Hướng dẫn cuối trang: tiêu đề', 'Hỏi Mentor hoạt động thế nào?'],
    ['how1', 'Hướng dẫn 1 · {s} = giờ trực', 'Giờ gặp Mentor mỗi ngày: {s}, mỗi phòng một Mentor.'],
    ['how2', 'Hướng dẫn 2', 'Bạn chọn kỹ năng, ghi câu hỏi, đính kèm bài rồi bấm Xếp hàng. Ai xếp trước vào trước.'],
    ['how2b', 'Hướng dẫn 2 (khi có nhiều phòng)', 'Chọn "Mentor nào rảnh trước" để vào sớm nhất, hoặc chọn đúng phòng của Mentor bạn muốn gặp (xem số người chờ và giờ chờ của từng phòng). Đang chờ thì đổi phòng được một lần, đổi xong xếp lại cuối hàng phòng mới.'],
    ['how3', 'Hướng dẫn 3 · {s} giây, {n} lần', 'Đến lượt, app hiện hộp báo lớn ở mọi trang, đổ chuông, rung và nháy tiêu đề tab. Bấm Vào phòng trong {s} giây; gọi {n} lần không vào thì lượt chuyển cho người kế tiếp.'],
    ['how4', 'Hướng dẫn 4 · {n} phút', 'Mỗi lượt tối đa {n} phút, có đồng hồ đếm. Hết lượt muốn hỏi tiếp thì xếp hàng lại. Mentor theo buổi tính theo ngày: lượt vào phòng đầu tiên trong ngày trừ 1 buổi, các lượt sau cùng ngày không trừ, hết ngày là hết buổi. Có sự cố (mất kết nối, trừ nhầm), trung tâm cộng bù và bạn thấy ở danh sách bên trên.'],
    ['how5', 'Hướng dẫn 5', 'Ngoài giờ gặp Mentor, hoặc hết giờ khi chưa tới lượt: câu hỏi thành tin nhắn hỏi Mentor, Mentor trả lời trong giờ gặp kế tiếp. Có gói Mentor trả phí thì nhắn hỏi không giới hạn; buổi quà tặng của Trọn bộ chỉ dùng gọi video với Mentor.'],
    ['demoTitle', 'Bản demo: tiêu đề thanh thử', 'Bản demo: thử các tình huống'],
    ['demoReal', 'Bản demo: theo giờ thật', 'Theo giờ thật'],
    ['demoOpen', 'Bản demo: trong giờ trực', 'Mentor đang sẵn sàng'],
    ['demoClosed', 'Bản demo: ngoài giờ', 'Ngoài giờ'],
    ['demoNext', 'Bản demo: mời người kế tiếp', 'Mentor xong lượt, mời người kế tiếp'],
    ['demoReset', 'Bản demo: làm lại hàng chờ', 'Làm lại hàng chờ'],
    ['demoBusy', 'Bản demo: phòng đều bận', 'Phòng nào cũng đang có bạn ở trong, bấm Rời phòng trước'],
    ['demoDay', 'Bản demo: hết ngày', 'hết ngày (bản demo)']
  ];
  A.MENTOR_ROOM = {
    on: true,
    slots: [
      { name: 'Ca sáng', from: '09:00', to: '12:00', on: true },
      { name: 'Ca chiều tối', from: '15:00', to: '20:00', on: true }
    ],
    days: [1, 2, 3, 4, 5, 6, 0],
    rooms: [
      /* Mỗi phòng một Mentor. Phòng mở khi có Mentor bấm Bắt đầu ca trực ở admin › Điều hành buổi (trong hay ngoài khung giờ đều được) */
      /* img: ảnh minh họa góc phải thẻ phòng (Mentor đeo tai nghe), xám khi chưa có Mentor trực; thay bằng ảnh thật của Mentor ở admin */
      { id: 'p1', name: 'Phòng 1', on: true, img: 'assets/mentor/mentor-1.png' },
      { id: 'p2', name: 'Phòng 2', on: true, img: 'assets/mentor/mentor-2.png' }
    ],

    api: 'https://script.google.com/macros/s/AKfycbyb1NDmhkjAStIghZ2erJeifrQPQtnjHZua6WvPskKqfblc41vWR8cm_XHBYREFnGvUlg/exec',
    zoomVer: '6.10.5',
    zoomW: 640,
    zoomTrim: true, /* thanh công cụ Zoom chỉ giữ mic và camera; ẩn chia sẻ, chat, phụ đề, phản ứng, ghi hình, AI, nút đổi bố cục... (rời phòng dùng nút của app) */
    hvVoice: 'nu', /* giọng câu gọi học viên: 'nu' (nữ) hoặc 'nam'. Câu gọi Mentor chọn Thầy/Cô và giọng trên thẻ từng Mentor (Tài khoản Mentor) */
    autoAV: true, /* Mentor: phòng không có học viên thì tự tắt mic, camera; có học viên được gọi hoặc vào phòng thì tự bật. Học viên: vào phòng tự bật mic, camera */ /* khung video Zoom rộng tối đa (px), căn giữa; khung chính là người kia, hình mình là ô nhỏ */
    turnMins: 5,
    lastMins: 5, /* nhận lượt cuối: người mới chỉ vào hàng chờ khi còn kịp bắt đầu lượt trước giờ hết khung trực ít nhất ngần này phút */
    warnMins: 1,
    callSecs: 30, /* anh đổi 17/12/2026: mỗi lần gọi chờ 30 giây */
    endWarnMins: 10, /* Cổng Mentor: báo trước khi hết giờ trực (phút) (anh hỏi 18/12/2026) */
    idleEndMins: 5, /* Hết giờ trực mà phòng rảnh, không ai chờ: sau ngần này phút app tự kết thúc ca (có đếm ngược 60 giây) */
    breakSecs: 30, /* Tạm nghỉ giữa các lượt (giây). Hết giờ app tự mời người kế tiếp (anh chốt 16/12/2026) */
    maxCalls: 2,
    maxQueue: 20,
    turnSound: '', /* câu báo học viên khi tới lượt (file ghi âm). Trống: assets/mentor/toi-luot.mp3 */
    lastSound: '', /* câu báo học viên ở lần gọi cuối (file ghi âm). Trống: assets/mentor/goi-cuoi.mp3 */
    callSound: '', /* câu gọi thầy (file ghi âm). Trống: assets/mentor/goi-thay.mp3. Lần nhắc sau chỉ phát assets/mentor/chuong.mp3 */
    histPer: 5, /* trang Hỏi Mentor: số mục mỗi trang ở Câu hỏi và các lượt của bạn */
    freeAsks: 1,
    validMonths: 6, /* buổi Mentor (kể cả buổi quà Trọn bộ) dùng trong bao nhiêu tháng kể từ ngày mua */
    autoNext: true, /* phòng đã mở và trống thì app tự mời người kế tiếp (16/12/2026: hàng chờ chung, tới lượt app tự đưa vào phòng trống) */
    rateLabels: ['Chưa hiểu', 'Hiểu một phần', 'Tạm ổn', 'Hiểu tốt', 'Rất tốt'], /* đánh giá nhanh 1–5 sau mỗi lượt (Mentor bấm ở trang Điều hành) */
    noteTags: ['Tiến bộ', 'Cần luyện thêm', 'Hỏi lại lần sau', 'Cần tư vấn lộ trình', 'Nên học kèm 1-1'], /* nhãn bấm nhanh khi ghi chú lượt */
    /* Cổng Mentor (mentor.html): mẫu lời dặn bấm chèn nhanh, thư viện tài liệu gửi học viên, loại sự cố khi Mentor báo quản trị, link cổng gửi cho Mentor */
    noteTpl: ['Luyện 2 bài Part 3 mỗi ngày, gạch từ khóa trước khi nghe.', 'Viết lại đoạn mở bài theo dàn ý Mentor gợi ý rồi gửi lại ở lượt sau.', 'Ôn lại các mẫu câu trong tài liệu đính kèm, đọc to mỗi mẫu 3 lần.', 'Làm 1 đề thi thử trong app trước lượt sau để Mentor xem điểm.'],
    docLib: [{ t: 'Sổ tay hướng dẫn học trên app', u: 'https://mittomap.github.io/ITTs-Appweb/huong-dan/' }],
    issueKinds: ['Zoom lỗi', 'Mạng, thiết bị', 'Học viên', 'Hàng chờ, app', 'Khác'],
    portalUrl: 'https://mittomap.github.io/ITTs-Appweb/mentor.html',
    /* Danh sách Mentor gợi ý khi máy chủ chưa có ai (anh phân 16/12/2026). admin › Tài khoản Mentor điền sẵn, anh tạo mã rồi Lưu */
    team: [{ name: 'Thầy Danh', rooms: ['p1'] }, { name: 'Thầy Tín', rooms: ['p2'] }],
    speak: true, /* phát câu báo ghi âm (học viên: tới lượt; Mentor: có người chờ). Tắt thì chỉ phát tiếng chuông */
    autoKick: true, /* người trong Zoom không khớp học viên đang tới lượt quá 20 giây thì trang Điều hành tự mời ra */
    autoAdmit: true, /* học viên đang tới lượt vào phòng chờ Zoom thì trang Điều hành tự cho vào */
    askSkill: false, /* bật thì học viên chọn kỹ năng khi hỏi; mặc định tắt cho gọn */
    skills: ['Viết', 'Nói', 'Đọc', 'Nghe', 'Ngữ pháp, từ vựng', 'Lộ trình, cách học'],
    intro: 'Gọi video với Mentor ngay trong app. Ghi câu hỏi, xếp hàng, đến lượt app báo bạn vào phòng.',
    offText: 'Mentor chưa vào phòng, bạn nhắn câu hỏi cho Mentor. Mentor trả lời khi vào phòng, câu trả lời hiện ngay ở trang này.',
    text: Object.fromEntries(A.MQ_TEXT.map((x) => [x[0], x[2]])),
    askPh: 'Ví dụ: Bài Viết task 2 của em bị trừ điểm mạch lạc, em nên sửa đoạn mở bài thế nào?',
    /* Nút Hỏi Mentor câu này trong bài học, Sổ câu sai: hộp hỏi nhanh kèm sẵn chỗ đang học */
    qBtn: 'Hỏi Mentor câu này',
    qPh: 'Bạn chưa hiểu chỗ nào? Ghi rõ để Mentor trả lời đúng ý.',
    qBuy: 'Hỏi Mentor dành cho học viên có gói Mentor: nhắn câu hỏi cho Mentor bất cứ lúc nào, khi Mentor sẵn sàng thì xếp hàng gọi video.'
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
  /* Chữ & ảnh sửa trên app (liveedit.js): chữ, ảnh nằm trong code giao diện được thay theo danh sách này.
     text: [{ from: chữ gốc, to: chữ mới, at: trang đã sửa, attr: 'placeholder' nếu là chữ gợi ý trong ô }], img: [{ from: link ảnh gốc, to: ảnh mới, at }] */
  A.UI_EDITS = { text: [], img: [] };
  /* Chữ trên giao diện: lời chào Trang chủ, nhãn gói nên chọn (trang mua, gia hạn) */
  A.UI_TEXT = {
    heroTitle: 'Hôm nay học gì? Bấm vào là đi',
    wkTitle: 'Điểm mạnh, yếu theo dạng câu',
    wkHint: 'Tính trên tối đa {n} câu gần nhất mỗi dạng, từ {min} câu trở lên mới đánh giá. Bấm một dạng để luyện riêng.',
    wkEmpty: 'Làm vài bài Luyện tập để xem dạng nào bạn mạnh, dạng nào cần luyện thêm.',
    wkCount: 'đúng {r}/{n} câu',
    wkFew: 'Mới {n} câu, chưa đủ để đánh giá',
    wkNone: 'Chưa làm câu nào',
    wkTip: 'Nên luyện thêm: {dang}',
    wkMore: 'Xem điểm mạnh, yếu ở Tiến độ',
    wkTry: 'Bạn chưa làm đủ câu dạng {dang}, thử luyện vài câu nhé.',
    hwTitle: 'Bài Mentor giao',
    hwItem: '{dang} · {n} câu',
    hwBadge: '{n} bài Mentor giao chưa làm',
    hwDue: 'Hạn {ngay}',
    hwMsg: 'Lời dặn của Mentor: {loi}',
    hwGo: 'Làm bài',
    hwDone: 'Đã làm: đúng {r}/{n} câu',
    hwRedo: 'Làm lại',
    heroMine: 'Khóa đang học: {khoa}', /* Trang chủ, học viên có khóa: {khoa} = tên khóa */
    heroDays: ', còn {n} ngày đến ngày thi', /* nối sau heroMine khi học viên đã đặt ngày thi */
    heroSoon: 'Khóa đang học: {khoa}. Bài học trên app đang soạn, trong lúc chờ bạn cứ luyện đề và thi thử', heroSoonBtn: 'Xem khóa học', heroSoonSide: 'Bài học trên app đang soạn',
    heroExp: 'Khóa {khoa} đã hết hạn. Gia hạn để học tiếp các buổi', heroExpBtn: 'Gia hạn khóa',
    heroNone: 'Bạn chưa có khóa học nào. Học thử miễn phí buổi đầu khóa {khoa}, hoặc chọn khóa theo kỳ thi của bạn', heroNoneBtn: 'Học thử Buổi {n}', heroNoneSide: 'Học thử miễn phí',
    heroTrialDone: 'Bạn đã học thử xong. Chọn khóa theo kỳ thi và trình độ mục tiêu để học tiếp', heroNoCourse: 'Bạn chưa có khóa học nào. Chọn khóa theo kỳ thi và trình độ mục tiêu để bắt đầu', heroPickBtn: 'Xem các khóa học',
    /* Đăng nhập (bản demo, src/js/auth.js, login.js; anh 18/12/2026). loginHint: dòng gợi ý dưới khung đăng nhập (để trống = ẩn). loginWhy_*: dòng giải thích theo lý do mở hộp */
    loginTitle: 'Đăng nhập', loginTab: 'Đăng nhập', signupTab: 'Tạo tài khoản', signupTitle: 'Tạo tài khoản', loginBtn: 'Đăng nhập', signupBtn: 'Tạo tài khoản',
    loginLead: 'Đăng nhập để mua khóa, giữ tiến độ trên tài khoản và hỏi Mentor.', loginUser: 'Tài khoản hoặc số điện thoại', loginPass: 'Mật khẩu',
    loginWhy_buy: 'Đăng nhập hoặc tạo tài khoản để thanh toán. Đơn đang chọn và tiến độ học thử vẫn giữ nguyên.', loginWhy_mentor: 'Đăng nhập để gửi câu hỏi cho Mentor. Lượt hỏi thử tính theo tài khoản.',
    loginWhy_more: 'Các đề còn lại mở khi bạn có khóa còn hạn của kỳ thi này. Đăng nhập hoặc tạo tài khoản để chọn khóa, phần đã học thử vẫn được giữ.', loginWhy_page: 'Phần này cần tài khoản để lưu tiến độ của bạn. Tạo tài khoản miễn phí, phần đã học thử được giữ lại.',
    loginWhy_afi: 'Mã đã điền sẵn, tạo tài khoản xong là dùng được ngay.',
    loginWhy_module: 'Module dùng được khi bạn có tài khoản và một khóa học còn hạn. Đăng nhập để xem module của bạn.',
    signupName: 'Họ và tên', signupPhone: 'Số điện thoại', signupPass: 'Mật khẩu (ít nhất 5 ký tự)', signupNote: 'Tiến độ bạn đã học thử trên máy này được chuyển sang tài khoản mới.',
    loginHint: 'Bản demo: tài khoản demo / 12345', admLoginHint: 'Bản demo: admin / 12345', logoutTitle: 'Đăng xuất?', logoutText: 'Tiến độ vẫn nằm trong tài khoản trên máy này. Đăng nhập lại là thấy đủ.', logoutBtn: 'Đăng xuất', acctTitle: 'Tài khoản đang đăng nhập',
    guestWallTitle: 'Đăng nhập để dùng phần này', guestLockBtn: 'Mở khi có khóa còn hạn', guestLockTag: 'Cần tài khoản', coLoginBtn: 'Đăng nhập để thanh toán', guestTryNote: 'Bạn đang dùng thử {luyen} đề luyện, {thithu} đề thi thử mỗi kỳ thi. Các đề còn lại mở khi bạn có khóa còn hạn của kỳ thi đó.', guestLockLine: 'Mở khi có khóa còn hạn', guestLockPaid: 'Mở khi mua khóa', guestMore: '+{n} {dv} nữa · mở khi có khóa còn hạn', guestMorePaid: '+{n} {dv} nữa · mở khi mua khóa', guestLessonSub: 'Học thử Buổi 1, chưa cần tài khoản', guestFmt: 'Cấu trúc đề',
    /* Trang chủ của khách: {khoa} = khóa học thử, {kythi} = kỳ thi, {thithu} {luyen} = số đề khách làm thử (Quy tắc học) */
    gEyebrow: 'Chào bạn', gHeroTitle: 'Học thử Buổi 1 miễn phí trước khi chọn khóa', gExamQ: 'Bạn thi gì?', gUnsure: 'Chưa rõ', gPick: 'Chọn kỳ thi để xem buổi học thử và các khóa phù hợp.',
    gHeroText: 'Bạn học được ngay Buổi 1 khóa {khoa}, chưa cần tài khoản. Học xong, xem cách học có hợp không rồi mới chọn gói.', gHeroSoon: 'Bài học khóa {khoa} đang được soạn. Bạn xem trước lộ trình và các khóa bên dưới.', gHeroDone: 'Bạn đã học thử xong Buổi 1 khóa {khoa}. Chọn gói để học tiếp, tiến độ được giữ lại khi bạn tạo tài khoản.',
    hmMT: 'Hỏi Mentor', hmMOnT: 'Mentor đang trực', hmMOn: 'Vào hàng chờ gặp Mentor qua Zoom, hoặc nhắn câu hỏi', hmMOnGift: 'Vào hàng chờ gặp Mentor qua Zoom bằng buổi bạn đang có', hmMOff: 'Mentor trực lại {luc}.', hmMText: 'Bạn vẫn nhắn câu hỏi được.', hmMWait: 'Đang trong giờ gặp Mentor, hiện chưa nhận thêm người. Bấm để xem hàng chờ.', hmMOffNone: 'Giờ gặp Mentor sắp tới sẽ báo ở trang Hỏi Mentor.', hmMExpT: 'Gói Mentor đã hết', hmMExp: 'Xem các gói Mentor khi bạn cần hỏi tiếp', hmMFree: 'Bạn được hỏi thử {n} câu miễn phí', hmMNone: 'Hỏi bài, chữa bài Viết và Nói với Mentor. Xem các gói Mentor',
    gAdvTitle: 'Chọn khóa theo đầu ra bạn cần, học thử trước khi mua', gAdvGoalQ: 'Bạn cần đầu ra nào?', gAdvPick: 'Chọn đầu ra, app gợi ý khóa nên học, số tuần và học phí. Muốn xem cách học trước thì học thử Buổi 1.', gAdvFor: 'Gợi ý cho đầu ra {dau} {mota}', gAdvInfo: 'Ước tính khoảng {tuan} tuần nếu học {gio} giờ mỗi ngày · học phí {gia}', gAdvSoon: '(có khóa đang soạn bài, mở dần theo lịch)', gAdvNone: 'Với trình độ đang tính, bạn đã có đầu ra này. Xem lộ trình đầy đủ để chọn lại trình độ hoặc đầu ra cao hơn.', gAdvCls: 'Lớp có giáo viên, khoảng {tuan} tuần. Học phí được tư vấn.', gAdvNow: 'Tính cho người đang ở mức {muc}.', gAdvTest: 'Chưa chắc trình độ? Làm bài kiểm tra ngắn', gAdvTrial: 'Học thử Buổi 1 {khoa}', gAdvFull: 'Xem lộ trình đầy đủ', gAdvCcTitle: 'Khóa trong gợi ý của bạn', gAdvAll: 'Xem tất cả khóa {kythi}',
    gTrialBtn: 'Học thử Buổi 1', gCoursesBtn: 'Xem các khóa', gCcTitle: 'Các khóa {kythi}', gCcSub: 'Chưa rõ nên học khóa nào?', gCcUnsure: 'Làm đề thi thử để biết trình độ', gFastTitle: 'Cần chứng chỉ sớm: khóa cấp tốc', gFastSub: 'Ít buổi hơn, bỏ phần học nền, cần đầu vào cao hơn', gCcNoBundle: 'Bán riêng, không thuộc Trọn bộ', gSeeExam: 'Xem khóa {kythi}', signupPrivacy: 'Họ tên và số điện thoại dùng để quản lý tài khoản, giữ tiến độ học và hỗ trợ bạn khi mua khóa.', privacyLink: 'Chính sách bảo mật', privacyUrl: 'https://thetutors.edu.vn/chinh-sach-bao-mat/', acctDel: 'Xóa tài khoản trên máy này', acctDelNote: 'Xóa họ tên, số điện thoại, mật khẩu và mọi tiến độ của tài khoản này khỏi trình duyệt. Không khôi phục được.', acctDelBtn: 'Xóa tài khoản', acctDelSure: 'Bấm lần nữa để xóa', gBuddyUnsure: 'Làm một đề thi thử với mình nhé, xong mình gợi ý khóa vừa sức!', gPlMentorCmp: 'Thêm {gia} so với Trọn bộ để có Mentor {thang} tháng.', gPlTermM: 'Khóa {thang} tháng · Mentor {mentor} tháng, tính khi bạn bắt đầu', gCcStep: 'Bước {n} trong lộ trình', gCcFast: 'Bản cấp tốc của {khoa}', gCcTrial: 'Học thử Buổi 1', gCcSoonTx: 'Bài đang soạn', gCcWho: 'Hợp với', gCcMonth: 'tháng', gCcDur: '{buoi} buổi · {tuan} tuần', gCcMore: 'Xem chi tiết khóa', gCmpOut: 'Đầu ra', gCmpLen: 'Thời lượng', gModTrial: 'Dùng thử {n} {don} miễn phí', gtListen: "Nghe", gtFlip: "Xem nghĩa", gtNextW: "Từ tiếp", gtTypeL: "Gõ lại câu trên", gtTypeP: "Gõ lại câu trên, app đo tốc độ", gtNoTts: "Trình duyệt này chưa đọc được câu mẫu. Bạn vẫn thử được module trong app trên Chrome, Safari hoặc Edge.", gtDictH: "Bấm nghe, rồi gõ lại câu bạn nghe được", gtDictL: "Gõ câu vừa nghe", gtCheck: "Kiểm tra", gtPicL: "Gõ từ tiếng Anh của hình", gtPicP: "Từ tiếng Anh là…", gtHint: "Gợi ý 1 chữ", gtNoMic2: "Nghe câu mẫu rồi đọc to theo. Trình duyệt này chưa ghi âm được nên chưa nghe lại giọng bạn.", gtRec: "Nói theo (5 giây)", gtMine: "Nghe lại giọng bạn", gtShH: "Nghe câu mẫu, bấm Nói theo rồi đọc to. Giọng bạn chỉ ghi trên máy này.", gtRedo: "Ghép lại", gtDone: "Bạn đã thử", gtOpen: "Vào module", gtBuy: "Mua {gia}", guestMoreExp: "+{n} {dv} nữa · mở khi gia hạn khóa", testLockQ: "Dạng câu này nằm trong các đề của khóa {ky}", testTryExp: "Khóa {ky} của bạn đã hết hạn. Bạn vẫn làm được {luyen} đề luyện, {thithu} đề thi thử dùng thử và mở lại các đề đã làm; gia hạn để mở tất cả.", modPriceWith: "/ module, mua kèm khóa", gtBuyWith: "Mua kèm khóa · +{gia}", lockLineExp: "Mở khi gia hạn khóa", testLockT: "Đề này mở khi bạn có khóa {ky} còn hạn", testLockX: "Bạn đang dùng thử vài đề {ky}. Các đề còn lại là một phần của khóa học.", testLockExpT: "Khóa {ky} của bạn đã hết hạn", testLockExpX: "Bài bạn đã làm và kết quả vẫn được giữ. Gia hạn khóa để làm tiếp các đề {ky}.", testLockB: "Xem khóa {ky}", testLockExpB: "Gia hạn khóa", testLockBack: "Về danh sách đề", modShopNoCourse: "Module dùng kèm khóa học còn hạn. Bấm Thanh toán, trang sau có sẵn khóa học để bạn mua cùng.", coModWith: "Module dùng kèm khóa học còn hạn, nên được mua cùng khóa ở trên.", modBuyWith: "Mua kèm khóa", modTrialWith: "Module dùng kèm khóa học còn hạn, bạn mua cùng khóa trong một đơn.", modPageSub: "Học thêm ngoài khóa chính: dùng thử vài bài đầu miễn phí. Mua module ({gia} một module) để mở toàn bộ bài, dùng kèm khóa học còn hạn.", gtS1: "Khóa học", gtS1v: "Học thử Buổi 1", gtS1d: "Đã học thử, xem các khóa", gtS2: "Luyện tập", gtS2v: "{n} đề mỗi kỳ thi", gtS3: "Thi thử", gtS3v: "{n} đề đủ 4 kỹ năng", gtS4: "Module", gtS4v: "Bài đầu của {n} module", gtStripL: "Bạn được thử miễn phí", gtStripT: "Bạn được thử miễn phí", gtNoAcc: "Không cần tài khoản", gtTiersT: "Khách, tài khoản, khóa đã mua: dùng được gì", gtT1: "Bây giờ", gtT1s: "Không cần tài khoản", gtT1a: "Buổi 1 của các khóa đã có bài", gtT1b: "{p} đề luyện, {m} đề thi thử mỗi kỳ thi", gtT1c: "Các bài đầu của {n} module", gtT2: "Tài khoản miễn phí", gtT2s: "Tạo trong 1 phút, giữ phần đã thử", gtT2a: "Kết quả đề thử lưu trên tài khoản", gtT2b: "Lưu tiến độ, Sổ câu sai, Lộ trình", gtT2c: "Hỏi Mentor 1 câu miễn phí", gtT2btn: "Tạo tài khoản miễn phí", gtT3: "Khi mua khóa", gtT3s: "Từ {gia}", gtT3a: "Mọi buổi học, đề luyện và thi thử của kỳ thi đã mua", gtT3b: "Mua thêm module, dùng khi khóa còn hạn", gtT3c: "Gói có Mentor: hỏi bài, chữa bài", gtT3btn: "Xem các khóa", gtNudge: "Bạn đã thử {n} module. Tạo tài khoản miễn phí để giữ phần đã làm khi đổi máy.", gtHide: "Ẩn nghĩa", gtVocEnd: "Bạn đã xem hết {n} từ thử. Vào module để học tiếp các topic dùng thử.", gtAllOk: "Đúng hết cả câu!", gtDictR: "Đúng {a}/{b} từ. Đáp án: {s}", gtPhOk: "Ghép đúng câu mở thư trang trọng!", gtPhNo: "Chưa đúng thứ tự, bấm Ghép lại để thử lần nữa.", gtShDone: "Xong. Nghe lại giọng bạn rồi so với câu mẫu.", gtRecing: "Đang ghi…", gtMicNo: "Bạn chưa cho dùng micro. Cho phép micro trên trình duyệt rồi bấm lại.", gtWpm: "{n} từ/phút. Module có kỷ lục riêng để bạn vượt.", gtTypeOk: "Chép đúng cả câu. Module đo tốc độ và lưu kỷ lục của bạn.", gtPicEnd: "Bạn đã gõ hết {n} hình thử. Vào module để chơi tiếp.", gtaBub: "Nhìn hình, gõ từ tiếng Anh với mình nhé!", gModsTry: "Thử ngay module luyện thêm", gModsSub2: "Thử ngay trong thẻ, chưa cần tài khoản · {gia} một module, mua kèm khóa còn hạn", gUnsureText: 'Chưa rõ trình độ? Làm một đề thi thử để biết bậc của bạn, rồi chọn khóa vừa sức.', gUnsureBtn: 'Làm đề thi thử',
    gBundleTitle: 'Học trọn lộ trình {kythi}', gPlTotal: 'Tổng', gPlTotalV: '{buoi} buổi', gPlTerm: 'Hạn dùng', gPlTermV: '{thang} tháng, chung cho cả bộ', gPlCmp: 'Mua lẻ {n} khóa: từ {gia} (mỗi khóa {thang} tháng riêng).', gPlanBtn: 'Chọn gói', gPlansNote: 'Bấm Chọn gói để xem đơn. Đến bước thanh toán, bạn đăng nhập hoặc tạo tài khoản; hạn dùng tính từ ngày mua.',
    gTrialIncl: 'Học thử gồm: Buổi 1 của các khóa đã có bài, {luyen} đề luyện và {thithu} đề thi thử mỗi kỳ thi, các bài đầu của mọi module. Tài khoản miễn phí giữ tiến độ; các đề còn lại mở khi bạn có khóa còn hạn của kỳ thi đó.', gAsk: 'Cần hỏi trước? Nhắn tư vấn viên qua Zalo', gHaveAcc: 'Đã có tài khoản?', gNoAcc: 'Chưa có?', gSignupFree: 'Tạo tài khoản miễn phí', gBuddy: 'Học thử một buổi với mình nhé, chưa cần tài khoản đâu!',
    dailyGuest: 'Làm xong, app gợi ý dạng câu bạn nên luyện thêm.', sideDoneS: 'Đã học thử xong', sideDoneB: 'Chọn khóa để học tiếp', sideTopic: 'Chủ đề', fHomeT: 'Tài khoản của bạn đang có', fHomeA: 'Đề luyện tập dùng thử', fHomeB: 'Đề thi thử dùng thử', fHomeC: 'Sổ câu sai, Lộ trình, Tiến độ', fHomeD: 'Hỏi Mentor {n} câu miễn phí', fHomeEmpty: 'Bạn chưa có khóa học nào. Chọn khóa theo kỳ thi và trình độ mục tiêu để học tiếp sau buổi học thử.', mineMods: 'Module luyện thêm', mineModsSub: 'Thử ngay trong thẻ · {gia} một module, mua kèm khóa còn hạn',
    sideMine: 'Tiếp tục học', sideMineC: 'Khóa đang học', grpMine: 'Khóa đang học', /* thanh bên; nhãn nhóm đề ở Luyện tập, Thi thử */
    topVstep: 'Câu hỏi VSTEP', /* nhãn nhỏ trên khối Luyện nhanh khi học viên đang xem kỳ thi khác */
    durHead: '{buoi} buổi · {gio} giờ · {tuan} tuần', durSub: 'Mỗi buổi {moiBuoi}, {soBuoi} buổi/tuần.', /* trang khóa › Thời lượng (khóa có số phút và số buổi/tuần theo chính sách sale): {buoi} số buổi, {gio} tổng giờ, {tuan} số tuần, {moiBuoi} thời lượng một buổi, {soBuoi} số buổi mỗi tuần */
    heroNoteFixed: 'Mỗi buổi {thoiluong} theo khóa; phần học trên app khoảng {tuhoc}, từng phần ngắn đi lần lượt.', /* khóa tính cố định thời lượng buổi (vd 2 giờ theo chính sách sale): tách rõ buổi của khóa với phần học trên app (anh chốt 18/12/2026: "Buổi" = buổi của khóa; số phút trên app luôn ghi kèm "học trên app") */
    profProgT: 'Tiến độ', profProgS: 'Kết quả, thời gian học, kỹ năng còn yếu', /* thẻ vào trang Tiến độ ở Hồ sơ (chỉ hiện trên điện thoại: thanh dưới không có mục Tiến độ; anh chốt 18/12/2026) */
    appPart: 'trên app', /* nhãn đi kèm số phút phần học trên app của một buổi, ở khóa tính cố định thời lượng buổi (Lộ trình, danh sách buổi trong bài học) */
    /* Dạng câu hỏi thêm (src/js/qt-them.js) */
    qxReuse: 'Một mục có thể dùng nhiều lần.', qxFirst: 'câu cho sẵn', qxNext: 'Bấm câu tiếp theo ở dưới', qxSample: 'Bài mẫu', qxPicN: 'Tranh {n}',
    qxWc: '{n} từ, đề yêu cầu {a} đến {b}', qxWcMin: '{n} từ, đề yêu cầu từ {a}', qxMwDone: 'Bài mẫu hiện dưới từng ô để bạn so.', qxRdDone: 'Nghe giọng mẫu rồi nghe lại bài của bạn để so.', qxFix: 'Đáp án đúng ghi ngay cạnh chỗ sai.',
    qxStart: 'Bắt đầu', qxAsk: 'Đang mở micro…', qxSkip: 'Nói luôn', qxStop: 'Dừng', qxAgain: 'Làm lại', qxIdle: 'Bạn có {b} để nói.', qxIdleP: 'Có {a} chuẩn bị, rồi {b} để nói.', qxAskX: 'Trình duyệt hỏi quyền dùng micro thì bấm Cho phép.',
    qxPrepX: 'Đang chuẩn bị, hết giờ app tự chuyển sang phần nói.', qxGoX: 'Đang ghi âm, bạn nói to nhé.', qxEndX: 'Nghe lại bài của bạn, tự chấm theo các ý dưới đây.', qxGoN: 'Bạn nói to nhé, đồng hồ đang chạy.', qxEndN: 'Hết giờ. Bạn tự chấm theo các ý dưới đây.', qxNoMic: 'Chưa ghi âm được trên máy này. Bạn cứ nói to theo đồng hồ rồi tự chấm.',
    /* Video tương tác (src/js/views/tvideo.js) */
    tvDesc: 'Bài học có {n} điểm tương tác đang chờ bạn. Muốn xem lại đoạn nào, bấm vào chấm của đoạn đó trên hành trình ngay bên dưới video.', tvIntro: 'Bạn trả lời thế nào, bài giảng đi tiếp theo hướng đó.', tvStart: 'Bắt đầu xem', tvResume: 'Xem tiếp', tvLen: 'Khoảng {phut} phút · có câu hỏi xen giữa', tvPaused: 'Bài giảng đang dừng', tvTap: 'Chạm vào khung hình để phát. Nếu đang có quảng cáo thì bài học chạy ngay sau đó.',
    tvSeg: 'Đoạn {n}', tvCue: 'Sắp tới câu {n}', tvCueStop: 'Dừng một chút, tới câu {n}', tvCueX: 'Sắp có câu hỏi', tvQx: 'Câu luyện thêm', tvHome: 'Về chỗ đang học', tvCnt: '{n}/{t} câu', tvMark: 'Câu {n}, phút {t}', tvMarkGo: 'Bấm để xem lại đoạn này', tvQ: 'Câu {n}', tvAskL: 'Câu hỏi trong bài giảng', tvSend: 'Trả lời', tvReplay: 'Xem lại đoạn này', tvOk: 'Đúng rồi', tvNo: 'Chưa đúng', tvAns: 'Đáp án: {a}', tvYou: 'Bạn chọn: {a}',
    tvNext: 'Xem tiếp', tvAgain: 'Xem lại đoạn này', tvToEnd: 'Xem kết quả', tvNextIs: 'Tiếp theo: {ten}', tvHold: 'Dừng để đọc', tvHint: 'Xem lại đoạn này rồi thử lần nữa. Kết quả tính theo lần trả lời đầu, nên bạn cứ thử thoải mái.', tvSkip: 'Đi tiếp', tvAnsLock: 'Đáp án mở khi bạn xem xong bài giảng.', tvRv: 'Ôn xong bài giảng!', tvRvX: 'Kết quả ghi nhận vẫn là lần làm đầu.', tvFoot: 'Xem hết bài giảng để ghi nhận kết quả', tvNoAsk: 'Bạn đã xem hết bài giảng.', tvWatchAgain: 'Xem lại bài giảng từ đầu',
    tvBr: 'Bài giảng chuyển sang phần giải thích cho: {a}', tvBrOk: 'Bài giảng chuyển sang phần nói rõ vì sao đúng', tvBrGo: 'Xem giải thích', tvBrTime: 'Giải thích {a} / {b}', tvTapF: 'Bấm để xem tiếp', tvBrX: 'Bài giảng chuyển sang phần giải thích chỗ chưa đúng', tvBrTag: 'Giải thích cho câu trả lời của bạn',
    tvPlay: 'Phát', tvPause: 'Tạm dừng', tvBack: 'Lùi 10 giây', tvRate: 'Tốc độ phát',
    tvNoneT: 'Bài giảng đang được cập nhật', tvNoneX: 'Bạn bấm Bỏ qua để làm hoạt động khác trước, bài giảng xong sẽ hiện ở đây.',
    tvErrGone: 'Bài giảng này đang không mở được', tvErrGoneX: 'Video có thể đã bị gỡ hoặc không cho phát trong app. Bạn vẫn làm được các câu hỏi của bài.', tvErrNet: 'Chưa tải được bài giảng', tvErrNetX: 'Bạn kiểm tra mạng rồi thử lại. Nếu mạng ở nơi bạn chặn YouTube, bạn vẫn làm được các câu hỏi của bài.',
    tvOpenYt: 'Mở trên YouTube', tvNoVid: 'Làm câu hỏi, không xem bài giảng', tvRetry: 'Thử lại', tvNoNote: 'Đoạn này chỉ có trong bài giảng.',
    fmtNote: 'Tổng thời gian khoảng 172 phút. Nguồn: định dạng đề VSTEP.3-5 của Trung tâm Khảo thí ĐHQGHN.',
    fmtNoteToeic: 'Tổng 200 câu, khoảng 120 phút, thang điểm 10–990 (Nghe 5–495, Đọc 5–495). Bài thi do ETS xây dựng; The Tutors không đại diện cho ETS.',
    earlyOther: 'Khóa {kythi} được giảm cùng số tiền này.', /* dòng thêm ở dải Early bird khi có kỳ thi bán giá riêng */
    testEmptyT: 'Chưa có đề {loai} {kythi}', testEmptyX: 'Đề {kythi} đang được soạn. Hiện bạn luyện {kythi} bằng câu hỏi nằm ngay trong video bài học.', testEmptyB: 'Mở bài học video', testEmptyC: 'Xem lộ trình khóa',
    tvCourse: 'Mỗi buổi là một video có câu hỏi xen giữa: bạn trả lời, video chạy tiếp theo câu trả lời đó.',
    heroNote: 'Mỗi buổi {thoiluong}, từng phần ngắn đi lần lượt.', /* {thoiluong}: thời lượng một buổi của khóa đang học ("2 giờ" nếu khóa ghi cố định, không thì "khoảng N phút"); {phut}: số phút */
    lessonLoading: 'Đang mở bài học…',
    lessonLoadFail: 'Chưa tải được bài học. Kiểm tra mạng rồi thử lại.',
    lessonLoadRetry: 'Thử lại',
    toastClose: 'Đóng thông báo', /* chữ đọc cho trình đọc màn hình và chú thích khi rê chuột vào nút X của thông báo nổi */
    modOwned: 'Sở hữu vĩnh viễn',
    ownedNext: 'Học tiếp',
    ownedStart: 'Bắt đầu từ',
    ownedAllDone: 'Đã học xong cả khóa',
    ownedDone: 'Đã học {n}/{tong} buổi',
    modPaused: 'Tạm khóa: chưa có khóa học còn hạn',
    practiceMore: 'Xem đủ {n} đề',
    practiceLess: 'Thu gọn',
    bestLabel: 'Nên chọn',
    tabOwned: 'Đã sở hữu', tabsAria: 'Nhóm khóa học', /* trang Khóa học: tab đầu (chỉ hiện khi đã có khóa) và tên thanh tab cho trình đọc màn hình */
    mapSelf: '{buoi} buổi tự học', mapExp: 'Đã hết hạn', mapRenew: 'Gia hạn', /* thẻ khóa ở Trang chủ khách và tab Đã sở hữu (các chữ của sơ đồ lộ trình cũ đã gỡ 22/12/2026) */
    cdGoal: 'Chưa chắc khóa này hợp? Chọn theo mục tiêu, app gợi ý khóa và gói cho bạn', /* trang một khóa chưa mua: lối sang trang chọn lộ trình */
    shopNoCourse: 'Bạn chưa có khóa nào. Trả lời vài câu (đầu ra, ngày thi, giờ học mỗi ngày), app gợi ý khóa và gói hợp với bạn.', shopGoalBtn: 'Chọn lộ trình', shopGoalUp: 'Muốn học lên đầu ra cao hơn?', shopGoalLink: 'Chọn lộ trình theo mục tiêu', /* hộp Mua thêm, tab Gói app */
    cIndexT: 'Xem thông tin từng khóa', cIndexS: 'Nội dung, số buổi, đầu ra của mỗi khóa', /* trang Khóa học: danh sách gọn dưới bộ câu hỏi Theo mục tiêu */
    priceLe: '/ khóa · học trong {thang} tháng', priceLeOr: 'hoặc {gia} nếu học trong {thang} tháng', priceGoi: '/ cả lộ trình · học trong {thang} tháng', priceUp: 'trả thêm', /* chữ nhỏ sau giá: trả một lần, {thang} = thời hạn học */
    cartEmptyTitle: 'Giỏ còn trống, chọn khóa đi bạn',
    cartEmptyText: 'Thấy khóa nào hợp thì bấm Thêm vào giỏ. Chọn xong vài khóa, thanh toán một lần là gọn.',
    swapNote: 'Chọn nhầm bậc? Được đổi sang khóa khác cùng giá trong 7 ngày đầu, nếu chưa học quá 3 buổi. Học phí không hoàn lại.',
    noRefund: 'Học phí không hoàn lại.',
    termNote: 'hạn tính từ ngày mua', termFull: 'Còn nguyên {n} ngày', termNoteOpen: 'hạn tính từ ngày khóa mở đủ bài', termWait: 'chưa tính, chờ khóa mở đủ bài', termFrom: 'tính từ {ngay}', termRuleOpen: ' (khóa đang mở dần thì tính từ ngày mở đủ bài)', /* thời hạn khóa đang mở dần (RULES.termOpenEx) */
    upEarly: '{label}: giá như người mới',
    upEarlyCard: '{label}: nâng cấp cùng giá người mới, không cần trừ tiền đã trả',
    inBundle: 'Đã gồm trong Trọn bộ',
    bundleInc: 'Gồm các khóa:',
    mkScoreNote: 'Nghe và Đọc quy đổi tuyến tính sang thang 10 (bảng quy đổi chính thức có thể khác đôi chút). Viết và Nói hãy tự chấm theo tiêu chí và bài mẫu bên dưới, hoặc dùng gói Chấm Mock test 1-1 để Mentor chấm.',
    limMtName: 'Mentor theo buổi', limMtUsed: 'Đã dùng {n}/{tong} buổi', limMtNone: 'Chưa mua', limMtNoneSub: 'Gọi video với Mentor, mua theo buổi',
    bundleTerm: '{thang} tháng, một hạn chung',
    whyEarly: '{label} · còn {con}',
    coCode: 'Mã giới thiệu hoặc mã kích hoạt',
    whyPromo: 'Mã {ma} · giảm {tien}',
    whyPromoNone: 'Mã {ma} · mã không giảm thêm',
    whyLocked: '{label} · giá đã giữ cho đơn này',
    holdExpired: 'Đơn đã hết thời gian giữ. Giá vừa được tính lại theo giờ hiện tại, kiểm tra rồi bấm Thanh toán để tạo đơn mới.',
    bundleSwap: 'Mỗi kỳ thi chỉ chọn một Trọn bộ: đã đổi các khóa {kythi} trong giỏ sang {goi}.',
    pgPrev: 'Trước', pgNext: 'Sau', pgPage: 'Trang {p}/{n}', pgRange: '{a}–{b} trong {n}', pgRangeOrders: 'Đơn {a}–{b} trong {n}', pgPrevAria: 'Trang trước', pgNextAria: 'Trang sau', pgAria: 'Chia trang', sqPrevAria: 'Hiện các hoạt động trước', sqNextAria: 'Hiện các hoạt động sau', sqShown: 'Đang hiện hoạt động {a}–{b} trong {n}', sqTally: 'Đúng {ok}, sai {no}, chưa làm {todo}', lsExit: 'Thoát về trang khóa học, kết quả được giữ', lsExitShort: 'Thoát', rsTitle: 'Làm lại phần này từ đầu?', rsBody: 'Kết quả hiện tại ({ok}/{n}) vẫn được giữ trong lúc bạn làm lại. Làm xong, bạn chọn dùng kết quả mới hay giữ kết quả cũ. Câu sai vẫn nằm trong Sổ câu sai, XP đã nhận vẫn giữ.', rsBodyAgain: 'Lượt làm lại đang dở sẽ bắt đầu lại từ hoạt động 1. Kết quả đang ghi nhận ({ok}/{n}) vẫn giữ; làm xong bạn chọn dùng kết quả mới hay giữ kết quả cũ.', rsOk: 'Làm lại từ đầu', rsCancel: 'Thôi, giữ nguyên', rsToast: 'Kết quả cũ vẫn được giữ. Làm xong, bạn chọn dùng kết quả mới hay giữ kết quả cũ.', rsSide: 'Đang làm lại · kết quả cũ {ok}/{n}', rsPick: 'Bạn muốn ghi nhận lần nào?', rsPrev: 'Lần trước', rsNow: 'Lần này', rsPickHint: 'Kết quả được ghi nhận dùng để tính tiến độ và mở phần sau. Câu sai của cả hai lần vẫn nằm trong Sổ câu sai.', rsKeepOld: 'Giữ kết quả cũ ({old}/{n})', rsUseNew: 'Dùng kết quả mới ({new}/{n})', rsKeptOld: 'Đã giữ kết quả cũ', rsKeptNew: 'Đã ghi nhận kết quả mới', rsDoneTitle: 'Xong lượt làm lại', rsPickLock: 'Lần này chưa đạt mốc gợi ý {need}/{n}: dùng kết quả mới thì phần sau sẽ hiện là chưa đạt mốc.', rsLeftHead: 'Bạn đang làm lại phần này', rsLeftTitle: 'Lượt làm lại chưa xong', rsLeft: 'Còn {left} hoạt động chưa làm. Làm hết để so với kết quả cũ; trong lúc đó kết quả cũ ({old}/{n}) vẫn được ghi nhận.', rsGo: 'Làm tiếp', rsQuit: 'Bỏ lượt làm lại, giữ kết quả cũ' /* thanh chia trang dưới danh sách dài (app, trang quản trị, Cổng Mentor) */
  };

  /* Tour hướng dẫn dùng app (src/js/tour.js). page: trang có tour (A.TOUR_PAGES): tour Trang chủ là tour chính, tự chạy lần đầu vào app;
     tour các trang khác ngắn 2–3 bước, tự chạy lần đầu vào trang đó. Nút dấu hỏi trên thanh trên cùng mở lại tour của trang đang xem.
     at: chỗ chỉ vào (mã trong A.TOUR_AT, gắn bằng data-tour-at trên giao diện). Chỗ không có trên màn hình đang dùng thì bước đó tự bỏ qua.
     Trong lời: {be} = tên bé đang chọn, {pct} = mốc mở khóa. */
  /* Trang của tính năng mới: tour trang tự chạy một lần kể cả khi học viên đã bỏ qua tour chính (src/js/tour.js). Bước mới thêm vào trang đã xem thì tự chạy riêng bước mới. */
  A.TOUR_NEW = ['progress:weak', 'mentor', 'home:home-mentor', 'lesson:ask-mentor', 'mentor:mq-rooms', 'lesson:ask-mentor-self', 'mistakes', 'mentor:mq-dev', 'courses:ctabs', 'courses:goalplan', 'courses:cindex']; /* mã trang, hoặc trang:chỗ chỉ của một bước mới (bản tour đã lưu trong admin tự được thêm bước này) */
  A.TOUR = [
    { page: 'home', at: 'pick', title: 'Chọn một bé học cùng bạn', text: 'Mỗi bé một tính cách và màu riêng. Bấm vào bé để xem thử, đổi lúc nào cũng được.', mood: 'hi', on: true },
    { page: 'home', at: 'resume', title: 'Mình là {be}, bắt đầu nhé!', text: 'Mỗi ngày chỉ cần bấm Học tiếp là vào đúng buổi bạn đang học.', mood: 'ok', on: true },
    { page: 'home', at: 'today', title: 'Việc hôm nay', text: 'App chia sẵn việc từng ngày tới ngày thi. Làm hết là bạn đang đi đúng lộ trình.', mood: 'think', on: true },
    { page: 'home', at: 'odds', title: 'Nhà tiên tri {be}', text: 'Mình đoán tỷ lệ bạn đậu mục tiêu từ điểm làm đề, tiến độ khóa và độ đều đặn. Bấm “Dựa vào gì?” để xem chi tiết.', mood: 'think', on: true },
    { page: 'home', at: 'nav', title: 'Các khu của app', text: 'Khóa học, Luyện tập, Thi thử, Module, Đăng ký thi. Có gói Mentor thì bấm Hỏi Mentor ở ô Mentor để gọi video với Mentor. Lần đầu mở mỗi khu, mình sẽ chỉ thêm vài chỗ cần biết.', mood: 'ok', on: true },
    { page: 'home', at: 'stats', title: 'Chuỗi ngày và XP', text: 'Học mỗi ngày để giữ chuỗi, làm đúng để nhận XP. Bấm vào để xem chi tiết.', mood: 'combo', on: true },
    { page: 'home', at: 'tutor', title: 'Cần hỏi thì bấm mình', text: 'Vướng chỗ nào, bấm vào mình ở góc này để hỏi Mentor. Câu hỏi kèm sẵn trang bạn đang xem, câu trả lời hiện ở trang Hỏi Mentor.', mood: 'hi', on: true },
    { page: 'home', at: 'home-mentor', title: 'Hỏi Mentor', text: 'Dòng này báo Mentor đang trực hay khi nào trực lại. Bấm để xếp hàng gặp Mentor qua Zoom, hoặc nhắn câu hỏi khi gói của bạn có phần nhắn hỏi.', mood: 'combo', on: true },
    { page: 'home', at: 'help', title: 'Xem lại hướng dẫn', text: 'Trang nào cũng có nút này để xem lại hướng dẫn của trang đó. Muốn xem kỹ từng màn hình có ảnh thì mở Sổ tay hướng dẫn ở menu (trên điện thoại: trong Hồ sơ). Chúc bạn học vui!', mood: 'win', on: true },

    { page: 'courses', at: 'ctabs', title: 'Hai tab', text: 'Đã sở hữu là các khóa bạn đang có. Theo mục tiêu giúp bạn chọn khóa, gói chỉ từ đầu ra và ngày thi.', mood: 'think', on: true },
    { page: 'courses', at: 'goalplan', title: 'Chọn theo mục tiêu', text: 'Trả lời vài câu: đầu ra, trình độ, ngày thi, giờ học mỗi ngày. App tính số giờ, khả năng đạt và gói nên chọn; bạn giữ gợi ý hoặc tự chọn.', mood: 'ok', on: true },
    { page: 'courses', at: 'owned', title: 'Khóa của bạn', text: 'Mỗi thẻ là một khóa bạn đã có: buổi nên học tiếp và số buổi đã học xong. Bấm Vào khóa học để học tiếp.', mood: 'ok', on: true },
    { page: 'courses', at: 'early', title: 'Early bird', text: 'Dải này chỉ hiện trong thời gian ưu đãi chung của trung tâm. Đồng hồ cho biết còn bao lâu, mua mới trong lúc này là được giá ưu đãi.', mood: 'combo', on: true },
    { page: 'courses', at: 'upsell', title: 'Nâng lên Trọn bộ', text: 'Thẻ viền đỏ nét đứt mời bạn nâng lên Trọn bộ cả lộ trình. Số tiền đã trả cho khóa lẻ được trừ vào giá, mọi khóa dùng chung một hạn.', mood: 'combo', on: true },
    { page: 'courses', at: 'cindex', title: 'Thông tin từng khóa', text: 'Muốn xem kỹ một khóa (nội dung, số buổi, đầu ra) thì mở danh sách này. Chọn khóa nào để bộ câu hỏi phía trên lo giúp bạn.', mood: 'think', on: true },
    { page: 'courses', at: 'reco', title: 'Đường gợi ý', text: 'Đường có nhãn Gợi ý là bước tiếp theo để bạn đi hết lộ trình. Bấm tên khóa để xem các buổi học.', mood: 'think', on: true },

    { page: 'course', at: 'sessions', title: 'Các buổi học', text: 'Mỗi buổi gồm vài phần ngắn. Mình gợi ý học lần lượt, đúng từ {pct}% rồi sang buổi sau. Muốn học trước thì bấm Mở trên thẻ buổi đó, khóa đã mua thì buổi nào cũng mở được.', mood: 'ok', on: true },
    { page: 'course', at: 'course-tabs', title: 'Thông tin khóa', text: 'Mục tiêu, cấu trúc đề và thang điểm của khóa xem ở các tab này.', mood: 'think', on: true },
    { page: 'course', at: 'wrongbook', title: 'Sổ câu sai', text: 'Câu làm sai trong các buổi tự vào đây. Làm lại tới khi đúng để nhớ lâu.', mood: 'think', on: true },

    { page: 'lesson', at: 'lesson-prog', title: 'Tiến trình phần học', text: 'Mỗi ô là một hoạt động: xanh là đúng, hồng là sai. Phần dài thì chỉ hiện các số quanh hoạt động đang làm, bấm … để xem số trước hoặc sau. Mỗi phần có 5 tim, sai mất 1 tim.', mood: 'think', on: true },
    { page: 'lesson', at: 'lesson-nav', title: 'Danh sách buổi và phần', text: 'Bấm để chuyển phần. Mình gợi ý làm lần lượt, đúng từ {pct}% rồi sang phần sau. Muốn làm trước thì cứ bấm vào phần đó, mình hỏi một câu rồi mở cho bạn.', mood: 'ok', on: true },
    { page: 'lesson', at: 'lesson-notes', title: 'Sổ tay của buổi', text: 'Từ mới, ngữ pháp và câu sai của buổi này gom ở đây để ôn lại.', mood: 'ok', on: true },
    { page: 'lesson', at: 'ask-mentor', title: 'Mới: Hỏi Mentor câu này', text: 'Đọc giải thích rồi vẫn chưa hiểu? Bấm nút này ngay trên câu: câu hỏi tự kèm buổi, câu và đáp án bạn chọn. Nhắn câu hỏi, hoặc xếp hàng gọi video với Mentor trong giờ Mentor sẵn sàng. Nút này cũng có ở đề Luyện tập, Luyện nhanh và màn xem lại sau khi nộp bài thi thử.', mood: 'combo', on: true },
    { page: 'lesson', at: 'ask-mentor-self', title: 'Mới: hỏi Mentor về cả buổi', text: 'Tự đánh giá xong mà còn chỗ chưa chắc, bấm đây để hỏi Mentor về buổi học này. Câu hỏi tự ghi sẵn buổi đang học.', mood: 'hi', on: true },
    { page: 'mistakes', at: 'ws-head', title: 'Sổ câu sai của khóa', text: 'Mọi câu bạn làm sai trong các buổi học nằm ở đây, kèm đáp án đúng và giải thích. Lọc theo buổi ở hàng nút bên dưới.', mood: 'think', on: true },
    { page: 'mistakes', at: 'ws-redo', title: 'Làm lại cho tới khi đúng', text: 'Bấm Làm lại câu này để làm lại ngay. Làm đúng thì câu tự sang mục đã xong; đã hiểu rồi thì bấm Đã hiểu.', mood: 'combo', on: true },
    { page: 'mistakes', at: 'ask-mentor', title: 'Vẫn chưa hiểu thì hỏi Mentor', text: 'Bấm nút này trên câu sai: câu hỏi kèm sẵn buổi, câu và đáp án bạn đã chọn, Mentor trả lời ở trang Hỏi Mentor.', mood: 'hi', on: true },

    { page: 'practice', at: 'daily', title: 'Luyện nhanh 5 phút', text: '5 câu chọn theo dạng bạn còn yếu. Ngày bận thì làm cái này để giữ chuỗi.', mood: 'combo', on: true },
    { page: 'progress', at: 'weak', title: 'Điểm mạnh, yếu', text: 'Tỉ lệ đúng theo từng dạng câu Đọc, Nghe trong Luyện tập. Dạng chưa đủ câu thì thanh sọc xám, chưa có %. Bấm một dạng để luyện riêng dạng đó.', mood: 'think', on: true },
    { page: 'practice', at: 'timer', title: 'Có bấm giờ hay không', text: 'Mặc định không bấm giờ và xem đáp án ngay. Tích Bộ đếm nếu muốn làm như đi thi.', mood: 'think', on: true },

    { page: 'mock', at: 'mock-card', title: 'Thi như thật', text: 'Mỗi kỹ năng có đồng hồ riêng, bài nghe chỉ phát một lần, nộp phần nào là khóa phần đó. Đang làm dở có thể quay lại làm tiếp.', mood: 'think', on: true },
    { page: 'mock', at: 'wrongbook', title: 'Chữa câu sai', text: 'Câu sai trong đề thi thử gom ở đây kèm lời giải, để bạn làm lại.', mood: 'ok', on: true },
    { page: 'titles', at: 'titles-wear', title: 'Danh hiệu đang đeo', text: 'Danh hiệu bạn chọn hiện cạnh tên ở Hồ sơ và Trang chủ. Bấm một danh hiệu đã đạt để đổi.', mood: 'win', on: true },
    { page: 'titles', at: 'titles-grid', title: 'Mở thêm danh hiệu', text: 'Mỗi thẻ ghi cách mở và còn bao nhiêu nữa. Xong buổi, xong khóa hay đạt điểm thi thử là có quà!', mood: 'combo', on: true },
    { page: 'mentor', at: 'mq-status', title: 'Gói Mentor của bạn', text: 'Đầu trang là gói Mentor bạn đang có: còn bao nhiêu ngày, hoặc còn mấy buổi. Cần thêm thì bấm Mua thêm.', mood: 'hi', on: true },
    { page: 'mentor', at: 'mq-rooms', title: 'Phòng Mentor lúc này', text: 'Khung này cho biết Mentor đang sẵn sàng hay ngoài giờ gặp Mentor. Mỗi thẻ là một phòng, ảnh Mentor ở góc phải (ảnh xám là phòng Mentor chưa vào), kèm giờ chờ dự kiến và nút Xếp hàng phòng này. Thẻ cũng cho biết Mentor nào đang ở phòng, bao nhiêu người chọn phòng đó và phải chờ khoảng bao lâu. Phòng chỉ mở khi có Mentor trực, kể cả ngoài khung giờ. Chọn Mentor nào rảnh trước để vào sớm nhất, hoặc chọn đúng phòng của Mentor bạn muốn gặp. Đang chờ thì đổi phòng được một lần. Xếp hàng xong, khung này đổi thành số lượt còn trước bạn và thời gian dự kiến: cứ để trang mở, làm việc khác ở tab khác, đến lượt app sẽ gọi.', mood: 'think', on: true },
    { page: 'mentor', at: 'mq-main', title: 'Ghi câu hỏi rồi xếp hàng', text: 'Chọn phòng rồi bấm Xếp hàng. Muốn Mentor chuẩn bị trước thì bấm Ghi trước câu hỏi, đính kèm bài nếu cần (không bắt buộc, vào phòng hỏi trực tiếp cũng được). Bạn cứ học tiếp, đến lượt app hiện hộp báo lớn ở mọi trang, đổ chuông và nháy tab để bạn vào phòng. Trong phòng, cột cạnh video có câu hỏi của bạn, tài liệu Mentor gửi và ô ghi chú riêng. Chưa có Mentor trực thì bấm Nhắn câu hỏi để mở ô viết và gửi cho Mentor.', mood: 'think', on: true },
    { page: 'mentor', at: 'mq-dev', title: 'Cho phép mic, camera trước', text: 'Bấm Cho phép để app dùng mic, camera và báo khi tới lượt (bấm Xếp hàng app cũng tự hỏi). Đủ quyền thì chỉ còn một dòng tick xanh. Bị chặn thì làm theo hướng dẫn hiện ngay ở dòng đó.', mood: 'think', on: true },
    { page: 'mentor', at: 'mq-asks', title: 'Câu hỏi và câu trả lời', text: 'Tin nhắn hỏi Mentor và câu trả lời của Mentor nằm ở đây, cùng các lượt bạn đã gặp Mentor (lời dặn, tài liệu, thời lượng và ghi chú riêng của bạn; bấm Gặp Mentor để chỉ xem các lượt này). Chưa được trả lời thì bạn còn Sửa, Bổ sung hoặc Rút lại; đã trả lời mà còn vướng thì bấm Hỏi thêm.', mood: 'ok', on: true }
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
    { id: 'kind:tvideo', name: 'Video tương tác', text: 'Bấm phát để xem. Tới chỗ có câu hỏi, bài giảng dừng lại. Bạn chọn đáp án nào, bài giảng giải thích đúng đáp án đó rồi đi tiếp. Điểm tính theo lần trả lời đầu.', on: true },
    { id: 'kind:tn', name: 'Đúng / Sai / Không có thông tin', text: 'Bài đọc nói đúng như vậy thì chọn True (Yes), nói ngược lại thì False (No). Bài không nhắc tới thì chọn Not Given.', on: true },
    { id: 'kind:lm', name: 'Ghép với danh sách', text: 'Đọc danh sách A, B, C trước, rồi chọn mục hợp với từng câu. Có thể còn thừa mục.', on: true },
    { id: 'kind:tb', name: 'Điền bảng, sơ đồ, ghi chú', text: 'Đọc tên cột và các dòng quanh chỗ trống để đoán loại từ, rồi điền. Có sẵn ô chữ thì bấm ô để điền.', on: true },
    { id: 'kind:lb', name: 'Điền nhãn trên hình', text: 'Tìm số trên hình, rồi điền hoặc chọn tên cho số đó ở danh sách bên cạnh.', on: true },
    { id: 'kind:seq', name: 'Sắp xếp đoạn văn', text: 'Bấm từng câu theo đúng trình tự. Nhìn từ nối (then, after that) và từ thay thế (it, there) để biết câu nào đi sau. Dùng mũi tên để đổi chỗ.', on: true },
    { id: 'kind:mw', name: 'Viết nhiều ô', text: 'Mỗi ô là một câu trả lời, số từ yêu cầu ghi ngay dưới ô. Viết xong các ô thì nộp để xem bài mẫu.', on: true },
    { id: 'kind:pic', name: 'Tả tranh', text: 'Bấm Bắt đầu. Đề có giờ chuẩn bị thì app đếm giờ trước, rồi tự chuyển sang phần nói và ghi âm. Nói xong thì nghe lại và tự chấm.', on: true },
    { id: 'kind:rd', name: 'Đọc đoạn văn', text: 'Đọc thầm trong giờ chuẩn bị, rồi đọc to cả đoạn khi app ghi âm. Nghe giọng mẫu để so cách phát âm.', on: true },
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
  A.rule = (k) => { if (k === 'demoAccount' && A.auth && !A.auth.sample) return false; /* tài khoản mẫu chỉ khi đăng nhập demo / admin (auth.js) */ const R = A.RULES || {}; return k in DEF.RULES && typeof DEF.RULES[k] === 'number' ? num(R[k], DEF.RULES[k]) : R[k] != null ? R[k] : DEF.RULES[k]; };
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
