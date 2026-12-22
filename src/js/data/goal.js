/* Trang chọn lộ trình theo mục tiêu (bán khóa theo đầu ra, anh 21–22/12/2026): câu hỏi, cách tính giờ, khả năng đạt, cách rút ngắn, bài kiểm tra đầu vào.
   Sửa ở admin › Bán hàng › Trang chọn lộ trình. Phần tính: src/js/goal-calc.js (hàm thuần A.goalCalc, web giới thiệu chép nguyên file).
   Kỳ thi, đầu ra lấy từ A.PATHS + trường target của khóa (kỳ thi mới như TOEIC tự hiện); ladders / goals ở đây chỉ để đặt tên dễ hiểu và thứ tự.
   Mặc định của khả năng đạt và lý do chọn: docs/02 mục "Chọn lộ trình theo mục tiêu". */
(function (A) {
  A.GOAL = {
    tabName: 'Theo mục tiêu',
    title: 'Chọn lộ trình theo mục tiêu',
    intro: 'Chọn đầu ra và thời gian bạn có. App tính số giờ cần học, khả năng đạt, gói nên chọn và cách rút ngắn. Bạn giữ gợi ý của app hoặc tự chọn.',
    /* Câu hỏi (chữ). Câu "focus" phân biệt người chủ yếu tự học trên app với người muốn có thêm người kèm */
    q: {
      exam: 'Bạn thi gì?', goal: 'Bạn cần đầu ra nào?', now: 'Bây giờ bạn đang ở đâu?', when: 'Khi nào bạn thi?',
      hpd: 'Mỗi ngày bạn có thể dành bao nhiêu thời gian để học?', pace: 'Bạn muốn đi thế nào?', focus: 'Bạn muốn học theo cách nào?'
    },
    hint: {
      now: 'Chưa chắc trình độ? Làm bài kiểm tra đầu vào khoảng 10 phút, app tự xếp cho bạn.',
      when: 'Kéo tới khoảng thời gian còn lại trước ngày thi; chưa chắc thì chọn mốc sớm để không trễ.',
      hpd: 'Kéo tới mức bạn giữ được đều đặn, tính {ngay} ngày mỗi tuần. App sẽ khuyến nghị con số vừa đủ.'
    },
    /* Thanh trượt (anh 22/12/2026: kéo theo mốc thay cho bấm chọn). Các mốc dừng của thanh: số tuần tới ngày thi, số giờ mỗi ngày */
    whenWeeks: [2, 3, 4, 6, 8, 10, 13, 17, 22, 26, 35, 52],
    hpdOptions: [0.25, 0.5, 0.75, 1, 1.25, 1.5, 2, 2.5, 3, 4],
    /* Bán theo tháng (anh chốt 22/12/2026): học viên chọn số tháng, trang gợi ý số tháng đủ cho lộ trình. Giá 1 tháng hơi cao, mỗi tháng thêm giảm thêm mStep %,
       tối đa mMaxOff %. mPrice theo kỳ thi; riêng một đầu ra thì thêm khóa "VSTEP B2". mOn false = quay về Khóa lẻ / Trọn bộ. Giá tạm, chờ bảng giá chốt 24/12 */
    mOn: true, mPrice: { VSTEP: 149000, APTIS: 149000, TOEIC: 229000 }, mStep: 2, mMaxOff: 30, mMax: 12, mMarks: '1, 3, 6, 12', mBest: 6,
    mName: 'Lộ trình {kythi} {thang} tháng', mSub: 'Cả lộ trình {kythi}, mọi chặng tới đầu ra, học trong {thang} tháng',
    paceOptions: [['fast', 'Nhanh', 'Vào thẳng dạng đề nếu đủ nền'], ['mid', 'Vừa phải', ''], ['slow', 'Chậm mà chắc', 'Ôn kỹ, thêm đề thi thử']],
    focusOptions: [['app', 'Tự học trên app là chính', 'Theo lộ trình, chi phí gọn'], ['addon', 'App + có người kèm', 'Mentor hỏi bài, chấm chữa 1-1'], ['class', 'Học lớp có giáo viên', 'Lớp trực tuyến, lịch cố định']],
    /* Thang trình độ hiện tại của từng kỳ thi, từ thấp lên cao: [mã, tên]. Mã khớp trường target của khóa.
       Kỳ thi không khai ở đây (vd. TOEIC) thì app tự dựng: "Mới bắt đầu" rồi lần lượt các target trong lộ trình */
    ladders: {
      VSTEP: [['A1', 'Mất gốc, A1'], ['A2', 'Có nền A2'], ['B1', 'Đã có B1']],
      APTIS: [['A1', 'Mất gốc, A1'], ['A2', 'Có nền A2'], ['B1', 'Đã có B1']],
      TOEIC: [['0', 'Mới bắt đầu, dưới 250'], ['300', 'Khoảng 250–350'], ['450', 'Đã có 450'], ['550', 'Đã có 550'], ['650', 'Đã có 650']]
    },
    /* Đầu ra chọn được: [mã, dòng phụ]. Không khai thì lấy mọi target trong lộ trình trừ mức nền A2 */
    goals: {
      VSTEP: [['B1', 'Bậc 3, phổ biến cho tốt nghiệp'], ['B2', 'Bậc 4, cao học, giáo viên']],
      APTIS: [['B1', 'Cả 4 kỹ năng B1'], ['B2', 'Cả 4 kỹ năng B2']],
      TOEIC: [['450', 'Nghe, Đọc 450'], ['550', 'Nghe, Đọc 550'], ['650', 'Nghe, Đọc 650'], ['750', 'Nghe, Đọc 750']]
    },
    /* Cách tính giờ (ước tính) */
    hoursPerSession: 2, /* mỗi buổi = bài trên app + bài tập; khớp "2 giờ/buổi" của chính sách khóa */
    hoursPerMock: 3, /* làm một đề thi thử đủ các phần của kỳ thi + xem lại lỗi */
    mocksB1: 3, mocksB2: 4, mocksOther: 3, slowMocks: 1, /* đề thi thử ngoài khóa theo đầu ra; "Chậm mà chắc" thêm 1 đề */
    slowExtra: 0.15, /* "Chậm mà chắc": thêm 15% giờ ôn */
    daysPerWeek: 6, bufferWeeks: 2, /* học 6 ngày, chừa 2 tuần ôn trước ngày thi */
    /* Lớp có giáo viên (khóa Cấp tốc): mã khóa, tự học thêm mỗi ngày (phút), học phí lớp (đồng, 0 = "Được tư vấn") */
    classes: [
      { cid: 'vstep-b1ct', selfMin: 45, fee: 2990000 },
      { cid: 'vstep-b2ct', selfMin: 60, fee: 3490000 }
    ],
    classPerWeek: 3,
    /* Khả năng đạt (%), ước tính, không phải cam kết. Lý do chọn mặc định: docs/02.
       base: người tự học trên app, học đủ giờ app khuyến nghị, nhảy 1 bậc. Giờ có ít hơn giờ cần thì trừ dần (shortK), dư giờ thì cộng ít (extraK, tối đa extraMax). */
    odds: { base: 80, min: 25, max: 95, jump: 5, shortK: 55, extraK: 15, extraMax: 5, slow: 3, classBonus: 5, noDate: 1.1 },
    /* Cách rút ngắn / tăng khả năng đạt. buy: cách thêm vào đơn ở trang thanh toán (mentor = mã gói Mentor, qty = số buổi lẻ, grade = gói Chấm Mock test).
       price: chỉ dùng khi không có buy (0 = "Được tư vấn"). soon: chưa có trên app (không tính vào khả năng đạt chính, không mua được). grp: cùng nhóm chỉ chọn 1.
       gain: điểm % cộng thêm; notFor: các kỳ thi không áp dụng (vd ['TOEIC']); cut: phần giờ tự học giảm (0.05 = 5%). bundlePlan: khi đang chọn Trọn bộ thì nâng lên gói này thay vì mua riêng */
    addons: [
      { id: 'm10', on: true, name: 'Mentor 10 buổi', desc: 'Gọi video hỏi bài, chữa lỗi sai ngay khi vướng', buy: { mentor: 'mt1', qty: 10 }, gain: 5, cut: 0.05, grp: 'mt' },
      { id: 'mu3', on: true, name: 'Mentor không giới hạn 3 tháng', desc: 'Hỏi bài, chữa bài ngắn mỗi ngày trong giờ Mentor sẵn sàng', buy: { mentor: 'mu3' }, bundlePlan: 'fullm', gain: 7, cut: 0.08, grp: 'mt' },
      { id: 'mock', on: true, name: 'Chấm Mock test 1-1 (10 bài)', desc: 'Mentor chấm, chữa full đề Viết, Nói 1-1 với bạn', buy: { grade: true }, gain: 6, cut: 0.04, notFor: ['TOEIC'] }, /* TOEIC ở app chỉ Nghe, Đọc: không có bài Viết, Nói để chấm */
      { id: 'tutor', on: true, name: 'Học 1-1 với giảng viên trực tuyến', desc: '10 buổi kèm riêng phần bạn yếu nhất', price: 3000000, soon: true, gain: 8, cut: 0.15 }
    ],
    /* Thứ tự gợi ý theo cách học (câu focus); app tự tích sẵn bao nhiêu mục (auto) và dừng khi khả năng đạt tới autoTo */
    order: { app: ['m10', 'mock', 'tutor', 'mu3'], addon: ['mu3', 'mock', 'm10', 'tutor'], class: ['mock', 'm10', 'mu3', 'tutor'] },
    auto: { app: 0, addon: 1, class: 0 }, autoTo: 90,
    /* Chữ kết quả: {gio} {can} {co} {tuan} {con} {pct} {thang} {phut} */
    text: {
      ok: 'Kịp thi nếu học {can} mỗi ngày', okWhy: 'Bạn có tối đa {co}, chỉ cần {can} là xong trước ngày thi khoảng {du} tuần để ôn.',
      okEqWhy: 'Học đều {can} mỗi ngày là xong lộ trình, còn khoảng {du} tuần để ôn trước ngày thi.', /* khi giờ khuyến nghị bằng giờ bạn có */
      tight: 'Vừa kịp với {co} mỗi ngày', tightWhy: 'App khuyến nghị {can} để còn tuần ôn; với {co} bạn xong sát ngày thi.',
      late: 'Cần {can} mỗi ngày, bạn có {co}', lateWhy: 'Với {co} mỗi ngày bạn cần khoảng {tuan} tuần, ngày thi còn {con} tuần. Tăng giờ học, thêm cách rút ngắn bên dưới hoặc chọn đợt thi sau.',
      free: 'Khoảng {tuan} tuần, học {can} mỗi ngày', freeWhy: 'Có ngày thi thì nhập vào để app xem bạn có kịp không.',
      hopeless: 'Chưa kịp với đợt thi này', hopelessWhy: 'Kể cả thêm mọi cách rút ngắn vẫn cần nhiều hơn số tuần còn lại. Đợt thi hợp lý: khoảng tháng {thang} với {co} mỗi ngày.',
      classOk: 'Kịp thi với lớp {lop} buổi mỗi tuần', classOkWhy: 'Lớp xong khoảng tuần {tuan}, ngoài giờ lớp tự học {phut} phút mỗi ngày.',
      classTight: 'Vừa kịp với lớp {lop} buổi mỗi tuần', classTightWhy: 'Lớp xong khoảng tuần {tuan}, sát ngày thi, gần như không còn tuần ôn. Nên đi đủ mọi buổi, ngoài giờ lớp tự học {phut} phút mỗi ngày.',
      classLow: 'Lớp cần tự học {phut} phút mỗi ngày', classLowWhy: 'Ngoài giờ lớp, mỗi ngày cần tự học khoảng {phut} phút; bạn có {co}. Tăng thời gian, hoặc chọn Tự học trên app để học theo nhịp của bạn.',
      classLate: 'Lớp cần khoảng {tuan} tuần, dài hơn lịch thi', classLateWhy: 'Lớp chạy cố định {lop} buổi mỗi tuần. Nên chọn đợt thi sau, hoặc hỏi tư vấn lịch lớp gần nhất.',
      oddsNote: 'Ước tính nếu bạn học theo lộ trình, từ thời gian bạn có, khoảng cách trình độ và cách học bạn chọn. Không phải cam kết điểm.',
      ifMore: 'Nếu học {can} mỗi ngày: khoảng {pct}%',
      mNote: 'Gợi ý {goi} tháng: đủ cho lộ trình{toi}. Gói tháng mở cả lộ trình {kythi}; mua càng nhiều tháng càng rẻ, mỗi tháng thêm giảm thêm {buoc}%.', mSave: '{thang} tháng: tiết kiệm {pct}%',
      note: 'Giờ học là ước tính: mỗi buổi khoảng {hb} giờ gồm bài trên app và bài tập, mỗi đề thi thử khoảng {hd} giờ kể cả xem lại lỗi, chừa {du} tuần ôn trước ngày thi.'
    },
    /* Bài kiểm tra đầu vào (mẫu, anh 22/12/2026: "làm thử 1 bài"). Đúng dưới cut[0] phần trăm số câu = bậc 1 của thang, dưới cut[1] = bậc 2, còn lại bậc 3 */
    test: {
      on: true, minutes: 10, title: 'Kiểm tra đầu vào',
      intro: '{n} câu ngữ pháp, từ vựng và đọc hiểu từ dễ đến khó, khoảng {phut} phút. Xong bài, app xếp trình độ và mang kết quả về trang chọn lộ trình.',
      cut: [40, 85],
      questions: [
        { q: 'She ___ a nurse at the city hospital.', o: ['is', 'are', 'am', 'be'], a: 0 },
        { q: 'I usually ___ breakfast at 6:30.', o: ['has', 'have', 'having', 'to have'], a: 1 },
        { q: 'Choose the word that means the opposite of "cheap".', o: ['small', 'expensive', 'easy', 'old'], a: 1 },
        { q: 'Yesterday we ___ to the museum by bus.', o: ['go', 'goes', 'went', 'gone'], a: 2 },
        { q: 'This road is ___ than the one near my house.', o: ['narrow', 'narrower', 'narrowest', 'more narrow'], a: 1 },
        { q: 'There isn\'t ___ milk left in the fridge.', o: ['some', 'many', 'any', 'a'], a: 2 },
        { q: 'I have lived in Da Nang ___ 2019.', o: ['for', 'since', 'from', 'during'], a: 1 },
        { q: 'If it ___ tomorrow, we will stay at home.', o: ['rains', 'rained', 'will rain', 'raining'], a: 0 },
        { q: 'Read: "The library closes at 8 p.m. on weekdays and at 5 p.m. on Saturdays. It is closed on Sundays." When can you visit the library on Saturday evening at 6 p.m.?', o: ['Yes, it is open', 'No, it closes at 5 p.m.', 'Only on Sundays', 'It opens at 8 p.m.'], a: 1 },
        { q: 'The new bridge ___ by the end of next year.', o: ['will complete', 'will be completed', 'is completing', 'completes'], a: 1 },
        { q: 'Had I known about the traffic, I ___ earlier.', o: ['would leave', 'will leave', 'would have left', 'had left'], a: 2 },
        { q: 'Choose the best word: The company decided to ___ the meeting until next week because the manager was ill.', o: ['put off', 'put on', 'take off', 'give up'], a: 0 }
      ]
    }
  };
})(window.App);
