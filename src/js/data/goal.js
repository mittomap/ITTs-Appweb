/* Trang chọn lộ trình theo mục tiêu (bán khóa theo đầu ra, anh 21–22/12/2026): câu hỏi, cách tính giờ, khả năng đạt, cách rút ngắn, bài kiểm tra đầu vào.
   Sửa ở admin › Bán hàng › Trang chọn lộ trình. Phần tính: src/js/goal-calc.js (hàm thuần A.goalCalc, web giới thiệu chép nguyên file).
   Kỳ thi, đầu ra lấy từ A.PATHS + trường target của khóa (kỳ thi mới như TOEIC tự hiện); ladders / goals ở đây chỉ để đặt tên dễ hiểu và thứ tự.
   Mặc định của khả năng đạt và lý do chọn: docs/02 mục "Chọn lộ trình theo mục tiêu". */
(function (A) {
  A.GOAL = {
    tabName: 'Tư vấn đạt mục tiêu', /* anh 22/12/2026: tên tùy ngữ cảnh, tab này là "Tư vấn đạt mục tiêu" */
    title: 'Tư vấn đạt mục tiêu',
    intro: 'Bạn trả lời vài câu, app gợi ý lộ trình và gói học.',
    /* Câu hỏi (chữ). Câu "focus" phân biệt người chủ yếu tự học trên app với người muốn có thêm người kèm */
    q: {
      exam: 'Bạn thi gì?', goal: 'Bạn cần đạt mức nào?', now: 'Hiện bạn đang ở trình độ nào?', when: 'Khi nào bạn thi?',
      hpd: 'Mỗi ngày bạn học được bao lâu?', pace: 'Bạn muốn học theo tốc độ nào?', focus: 'Bạn muốn học theo cách nào?'
    },
    hint: {
      now: '',
      when: 'Sắp thi thì bạn chọn đúng ngày để app tính sát hơn.',
      hpd: 'Bạn nên chọn mức mình giữ đều được. App tính bạn học {ngay} ngày mỗi tuần.'
    },
    /* Nút mốc (anh chọn 23/12/2026, thay thanh kéo: ACA soạn 3 chương trình cố định, lịch của học viên chỉ để chọn 1 trong 3). whenWeeks: số tuần tới ngày thi, thêm Chọn ngày và Chưa có lịch; hpdOptions: số giờ mỗi ngày. App, màn khách, web dùng chung */
    whenWeeks: [4, 8, 13, 26],
    hpdOptions: [0.5, 1, 1.5, 2, 2.5, 3], whenDate: 'Chọn ngày', whenNone: 'Chưa có lịch',
    /* Bán theo tháng (anh chốt 22/12/2026): học viên chọn số tháng, trang gợi ý số tháng đủ cho lộ trình.
       BẢNG GIÁ (sale chốt, anh duyệt 28/12/2026): mTable = giá 1, 2, 3... tháng; mCombo = giá App kèm Mentor cùng số tháng, 0 = không bán mốc đó. 5 tháng cao hơn 6 tháng, 8 bằng 9 là CỐ Ý, không sửa; app tự mời mốc dài hơn khi không đắt hơn (A.campBetter).
       Ô nào trong bảng trống thì tính theo giá 1 tháng (mPrice), mỗi tháng thêm giảm thêm mStep %,
       tối đa mMaxOff %. mPrice theo kỳ thi; riêng một đầu ra thì thêm khóa "VSTEP B2". mOn false = quay về Khóa lẻ / Trọn bộ. Kỳ thi chung gói theo bảng của kỳ thi đứng đầu. Ưu đãi theo đợt: A.CAMPS (data/ban.js) */
    mOn: true, mTable: { VSTEP: [149000, 289000, 399000, 532000, 665000, 599000, 699000, 799000, 799000, 888000, 977000, 999000], TOEIC: [179000, 349000, 479000, 639000, 799000, 719000, 839000, 959000, 959000, 1069000, 1179000, 1199000] },
    mCombo: { VSTEP: [590000, 0, 1490000, 0, 0, 2490000, 0, 0, 3390000, 0, 0, 4290000], TOEIC: [619000, 0, 1560000, 0, 0, 2590000, 0, 0, 3530000, 0, 0, 4460000] },
    mPrice: { VSTEP: 149000, APTIS: 149000, TOEIC: 179000 }, mStep: 4, mMaxOff: 45, mMax: 12, mMarks: '1, 3, 6, 9, 12', mStars: '3, 6, 9, 12' /* mốc giảm sâu, dấu ★ dưới thanh số tháng (bảng của sale; anh 28/12/2026) */, mStart: 1,
    mPacks: 'VSTEP, APTIS' /* các kỳ thi chung một học phí, một thời hạn; TOEIC đang mua riêng */, mName: 'Gói {goi} {thang} tháng', mSub: 'Học được mọi đầu ra trong {thang} tháng',
    /* 3 tốc độ theo biên bản họp 21/12/2026 (anh duyệt áp dụng 23/12). Chặng nào cũng đủ 3 tốc độ (anh 28/12/2026): có khóa altOf thì lấy số của khóa, chưa có thì lấy số tạm paceTam. Khóa nằm trong classes là lớp có giáo viên, bán thêm riêng.
       {buoi} số buổi, {tuan} số tuần, {tong} tổng số giờ, {hocphi} học phí lớp. paceNeed: đầu vào riêng của khóa Nhanh, Cấp tốc; có khai thì app hỏi lại "đã có điểm chưa" trước khi nhận */
    paceOptions: [['mid', 'Bình thường', 'Tối thiểu {tong} giờ'], ['fast', 'Nhanh', 'Tối thiểu {tong} giờ'], ['rush', 'Cấp tốc', 'Tối thiểu {tong} giờ']],
    /* SỐ TẠM cho tốc độ chưa có chương trình riêng: % số bài so với bản Bình thường của cùng chặng, giờ mỗi bài theo tốc độ đã có gần nhất. Suy từ APTIS Nhanh (24 trên 36 bài). ACA nhập chương trình thật thì số tạm tự hết. Bảng chặng nào còn số tạm: docs/04 */
    dkNhieu: 33, /* học từ mức % này trở lên là đã học nhiều: app khuyên giữ tốc độ đang học, chỉ khuyên đổi khi không tới được ngày thi */
    paceTam: { fast: 67, rush: 44 },
    /* Mỗi tốc độ hợp với nhu cầu nào (anh 23/12/2026). MỘT nguồn: thẻ chọn, hộp chương trình, màn kết quả, trợ lý bé, web đều đọc ở đây (A.paceWhy). Khóa có ô why riêng thì dùng câu của khóa, để câu nói đúng bài học đang có */
    paceWhy: { mid: 'Học chắc từ gốc, đủ lý thuyết và luyện tập', fast: 'Vừa ôn kiến thức, vừa luyện đề', rush: 'Sắp thi, tập trung luyện đề và mẹo làm bài' },
    /* Mỗi ngày phải học ít nhất mấy giờ ở từng tốc độ (anh 30/12/2026: các tốc độ khác nhau ở chỗ này). SỐ TẠM Claude chọn, sửa ở admin. Dùng ở ô tốc độ trang khóa (A.phutItNhat), tư vấn app và web (goal-calc.js) */
    paceMinH: { mid: 1, fast: 1.5, rush: 2 },
    paceNeed: { 'vstep-b2ct': 'điểm VSTEP hoặc thi thử từ 5.0, không kỹ năng nào dưới 4.0' },
    focusOptions: [['app', 'Tự học trên app', 'Bạn tự học theo lộ trình, chi phí thấp nhất'], ['addon', 'Học trên app, có Mentor kèm', 'Vướng bài thì vào phòng hỏi, cùng thời hạn với app']],
    /* Thang trình độ hiện tại của từng kỳ thi, từ thấp lên cao: [mã, tên]. Mã khớp trường target của khóa.
       Kỳ thi không khai ở đây (vd. TOEIC) thì app tự dựng: "Mới bắt đầu" rồi lần lượt các target trong lộ trình */
    ladders: {
      VSTEP: [['A1', 'Mới bắt đầu (A1)'], ['A2', 'Đã có nền A2'], ['B1', 'Đã có B1']],
      APTIS: [['A1', 'Mới bắt đầu (A1)'], ['A2', 'Đã có nền A2'], ['B1', 'Đã có B1']],
      TOEIC: [['0', 'Mới bắt đầu, dưới 250', '250'], ['300', 'Khoảng 250–350', '300'], ['450', 'Đã có 450'], ['550', 'Đã có 550'], ['650', 'Đã có 650']]
    },
    /* Đầu ra chọn được: [mã, dòng phụ]. Không khai thì lấy mọi target trong lộ trình trừ mức nền A2 */
    goals: {
      VSTEP: [['B1', 'Bậc 3, thường dùng để xét tốt nghiệp'], ['B2', 'Bậc 4, thường cần cho cao học, giáo viên']],
      APTIS: [['B1', 'Cả 4 kỹ năng B1'], ['B2', 'Cả 4 kỹ năng B2']],
      TOEIC: [['450', 'Nghe, Đọc 450'], ['550', 'Nghe, Đọc 550'], ['650', 'Nghe, Đọc 650'], ['750', 'Nghe, Đọc 750']]
    },
    /* Cách tính giờ (ước tính) */
    hoursPerSession: 2, /* mỗi buổi = bài trên app + bài tập; khớp "2 giờ/buổi" của chính sách khóa */
    hoursPerMock: 3, /* làm một đề thi thử đủ các phần của kỳ thi + xem lại lỗi */
    mocksB1: 3, mocksB2: 4, mocksOther: 3, /* đề thi thử ngoài khóa theo đầu ra */
    daysPerWeek: 6, bufferWeeks: 2, /* học 6 ngày, chừa 2 tuần ôn trước ngày thi */
    /* Lớp có giáo viên, học phí riêng: { cid: mã khóa, selfMin: tự học thêm mỗi ngày (phút), fee: học phí lớp (đồng, 0 = "Được tư vấn") }.
       Đang trống: VSTEP B1, B2 Cấp tốc chuyển sang tự học theo gói tháng từ 29/12/2026. Mở lớp mới thì bật ở admin › Soạn bài › Chương trình theo tốc độ */
    classes: [],
    classPerWeek: 3, classWaitWeeks: 1, /* tuần chờ khai giảng: còn ít hơn thời gian lớp + số này thì không gợi ý lớp */
    /* Khả năng đạt (%), ước tính, không phải cam kết. Lý do chọn mặc định: docs/02.
       base: người tự học trên app, học đủ giờ app khuyến nghị, nhảy 1 bậc. Giờ có ít hơn giờ cần thì trừ dần (shortK), dư giờ thì cộng ít (extraK, tối đa extraMax). */
    askUpPct: 70, /* thanh tư vấn ở trang Khóa học: học xong từ mức % này của mục tiêu đang theo mới hỏi học tiếp lên mức cao hơn */
    advMaxH: 2, advMinWeeks: 4, advRushWeeks: 8, advReview: 8 /* học xong mà còn không quá từng này tuần tới ngày thi thì gói phải dùng được tới ngày thi */, advLongWeeks: 26 /* chưa có ngày thi mà lộ trình dài hơn từng này tuần thì gợi ý rút ngắn */, /* khuyến nghị (hội đồng 23/12/2026): app gợi ý thoải mái tới 2 giờ mỗi ngày, trên mức đó nói rõ là nặng; còn dưới 4 tuần cho một chặng thì khuyên dời ngày thi */
    moRestCut: 3, /* gói tháng thiếu vài ngày so với số tuần lộ trình: được bớt nhiều nhất từng này ngày nghỉ rồi mới gợi ý thêm một tháng (cứ 3 tuần học bớt 1 ngày) */
    mHpdMax: 4.5, /* giờ/ngày nhiều nhất app còn nêu thành một cách học (cần nhiều hơn thì chỉ khuyên dời ngày thi hoặc học 1-1) */
    mHpdCap: 3, /* giờ/ngày tối đa dùng để tính số tháng gợi ý (không lấy số giờ quá cao học viên nhập) */
    noMock: ['TOEIC'], /* kỳ thi chưa có đề Thi thử trên app: không tính, không hứa phần luyện đề */
    /* Khả năng đạt (A.goalOdds, anh 23/12/2026). SỐ TẠM, chưa có số liệu thật: tam bật thì có nhãn Số tạm, và khi Đang bán thật thì khối không hiện %. Có số thật: sửa base, gain từng gói rồi tắt tam */
    odds: { on: true, tam: true, base: 75, min: 25, max: 95, jump: 5, shortK: 55, extraK: 15, extraMax: 0, classBonus: 5, noDate: 1 },
    /* Cách rút ngắn / tăng khả năng đạt. buy: cách thêm vào đơn ở trang thanh toán (unit = Mentor theo day / week / month ở A.MENTOR_UNITS, qty = số lượng đặt sẵn; grade = gói Chấm Mock test).
       price: chỉ dùng khi không có buy (0 = "Được tư vấn"). soon: chưa có trên app (không tính vào khả năng đạt chính, không mua được). grp: cùng nhóm chỉ chọn 1.
       tips: các dòng trong popup nút chữ i (A.addonTips, web dùng chung), điền {phut} phút mỗi lượt, {han} tháng dùng ngày Mentor; tipT: tên hiện trong popup ở Mua thêm, Thanh toán (nơi có nhiều gói cùng loại).
       gain: điểm % cộng thêm; notFor: các kỳ thi không áp dụng (vd ['TOEIC']); cut: phần giờ tự học giảm (0.05 = 5%). bundlePlan: khi đang chọn Trọn bộ thì nâng lên gói này thay vì mua riêng */
    addons: [
      /* Mentor theo ngày, tháng: thanh Theo ngày / Theo tháng. Mua cùng gói app thì Mentor theo tháng bằng đúng số tháng của gói app, giá App kèm Mentor (mCombo). Tên, dòng lợi ích, giá lấy từ A.MENTOR_UNITS nên không viết lại ở đây.
         Cùng grp thì chỉ chọn được một. per: đủ per ngày (tuần, tháng) thì tính trọn gain, cut; {n} = số lượng */
      { id: 'mday', on: true, name: 'Mentor {n} ngày', buy: { unit: 'day', qty: 1 }, per: 5, gain: 3, cut: 0, grp: 'mt',
        tipT: 'Mentor theo ngày', tips: ['Gọi video với Mentor ngay trong app để hỏi chỗ chưa hiểu và chữa bài ngắn.', 'Hôm nào vào phòng mới trừ một ngày, hôm đó bạn gọi mấy lượt cũng được.', 'Dùng trong {han} tháng kể từ ngày mua, khi gói app còn hạn.', 'Hợp khi bạn tự học được, chỉ cần hỏi vài lần.'] },
      { id: 'mweek', on: true, name: 'Mentor {n} tuần', buy: { unit: 'week', qty: 1 }, per: 2, gain: 3, cut: 0, grp: 'mt' },
      { id: 'mmonth', on: true, name: 'Mentor {n} tháng', buy: { unit: 'month', qty: 1 }, per: 3, gain: 6, cut: 0, grp: 'mt',
        tipT: 'Mentor theo tháng', tips: ['Gọi video hỏi bài, chữa bài ngắn ngày nào cũng được, không giới hạn số lượt.', 'Mua cùng gói app thì hai gói cùng thời hạn. Mua thêm sau thì không dài hơn gói app đang có.', 'Hợp khi bạn muốn hỏi gần như mỗi ngày.'] },
    ],
    /* Thứ tự gợi ý theo cách học (câu focus); app tự tích sẵn bao nhiêu mục (auto) và dừng khi khả năng đạt tới autoTo */
    order: { app: ['mday', 'mmonth'], addon: ['mmonth', 'mday'], class: ['mday', 'mmonth'] },
    auto: { app: 0, addon: 1, class: 0 }, autoTo: 90,
    /* Chữ kết quả: {gio} {can} {co} {tuan} {con} {pct} {thang} {phut} */
    text: {
      /* Lời khuyên chọn gói (A.goalAdvise, app, màn khách và web dùng chung): {k} phần trăm chương trình học được, {co} giờ đang chọn, {tuan} số tuần cần học, {con} số tuần tới ngày thi, {thang} số tháng của gói, {du} còn để ôn hoặc phần dư, {truoc} hết trước ngày thi bao lâu */
      knOptLate: 'Bạn chọn một cách', knOptT: 'Bạn có thể đổi',
      knLateGoi: 'Gói {thang} tháng còn hết trước ngày thi khoảng {truoc}.', knBetter: 'Gói {thang} tháng đủ học hết lộ trình', knBetterS: 'Gói {dai} tháng dùng lâu hơn mà giá thấp hơn {gia}.', knRend: 'gói hết trước ngày thi khoảng {truoc}',
      knLateS: 'Tốc độ này cần tối thiểu {tong} giờ, nhiều hơn số giờ bạn có từ giờ tới ngày thi.',
      knShort: 'Hết gói {thang} tháng bạn học được khoảng {k}% chương trình', knShortS: 'Học {co} mỗi ngày thì cần khoảng {tuan}. Hết gói bạn vẫn gia hạn được.',
      knEnd: 'Gói {thang} tháng hết trước ngày thi khoảng {truoc}', knEndS: 'Bạn kịp học hết bài, nhưng không còn đề trên app để ôn tới lúc thi.',
      knLong: 'Học {co} mỗi ngày thì mất khoảng {tuan}, khá dài.', knLongS: 'Học càng lâu thì càng dễ quên bài cũ, dễ bỏ giữa chừng.', knOver: 'Cần khoảng {tuan} mới học hết', knOverS: 'Hết gói {thang} tháng bạn mới học được khoảng {k}% chương trình.',
      knDu: 'Gói {thang} tháng dư khoảng {du}', knDuS: 'Bạn học xong sau khoảng {tuan}. Muốn học thong thả thì bạn cứ giữ.', knDuExam: 'Gói ngắn hơn cũng dùng được tới ngày thi.',
      knTight: 'Vừa kịp ngày thi, còn khoảng {du} để ôn', knTight0: 'Học {co} mỗi ngày thì xong sát ngày thi, gần như không còn thời gian ôn.', knTightS: 'Nghỉ vài ngày là trễ, nên bạn học thật đều nhé.',
      knEarly: 'Kịp ngày thi, học xong sớm khoảng {du}', 
      knNen: 'Bạn nên học tốc độ {ten}{mua}', knDang: 'Bạn đang chọn tốc độ {ten}{mua}', knMua: 'đăng ký {thang} tháng', knMuaH: 'gia hạn {thang} tháng', knMua0: 'gói đang có là đủ', knMtCuoi: 'Bạn đã học được một phần dài. Giai đoạn cuối nên gửi bài Viết, Nói cho Mentor chữa.', doiNhip: 'Đổi tốc độ thì bạn học từ Bài 1 của chương trình mới. Chặng đã học xong vẫn tính là xong.', knMtNgan: 'Viết và Nói cần người chữa. Vài ngày hỏi Mentor là đủ cho lộ trình này.', moreT: 'Xem chi tiết lộ trình',
      knFreeSat: 'Gói {thang} tháng là vừa sát, bạn học đều thì đủ.', knMtHet: 'Bạn còn Mentor, có gói app còn hạn là vào phòng hỏi được.', knMtCo: 'Bạn đang có Mentor, vướng bài nào thì vào phòng hỏi.', knOk: 'Học {co} mỗi ngày thì xong trước ngày thi khoảng {du}.', knOkS: 'Gói {thang} tháng đủ dùng tới ngày thi.', knFree: 'Học {co} mỗi ngày thì xong sau khoảng {tuan}.', knFreeM: 'Gói {thang} tháng là đủ.', knFreeH: 'Bạn gia hạn thêm {thang} tháng là đủ.', knOkH: 'Gia hạn thêm {thang} tháng là dùng được tới ngày thi.', knFreeS: 'Có ngày thi thì bạn nhập vào để app xem có kịp không.', knOpen: 'Cần khoảng {tuan} khi bài đã mở đủ',
      knCls: 'Lớp có giáo viên, học xong sau khoảng {tuan}', knClsLate: 'Lớp này không kịp ngày thi của bạn', knClsLow: 'Bạn cần thêm giờ học cho lớp này',
      knHpd: 'Học {gio} mỗi ngày', knPace: 'Đổi sang tốc độ {ten}', knBoth: 'Tốc độ {ten}, học {gio} mỗi ngày', knMove: 'Dời ngày thi sang khoảng tháng {thang}', knMoveD: 'Dời ngày thi sang khoảng ngày {ngay}', knHpdP: 'Học {gio} mỗi ngày, tốc độ {ten}', knPlan: 'Chọn gói {thang} tháng',
      knRok: 'Học xong trước ngày thi khoảng {du}', knRtight: 'Học xong sát ngày thi', knRfree: 'Xong sau khoảng {tuan}', knRopen: 'Cần khoảng {tuan}', knRlate: 'Học được khoảng {k}%', knRexam: 'dùng được tới ngày thi', knRhpd: 'học {gio} mỗi ngày', knRpace: 'tốc độ {ten}', knHeavy: 'khá nặng',
      knDk: 'tối thiểu {thang} tháng', knDkNen: 'nên đăng ký {thang} tháng', knDkThem: 'gia hạn tối thiểu {thang} tháng', knDkThemNen: 'nên gia hạn {thang} tháng', knDkHon: 'hơn {thang} tháng', knDkGiu: 'giữ gói {thang} tháng', knDk0: 'không cần gia hạn', knDone: 'Đã đổi.', knUndo: 'Hoàn tác',
      knTut: 'Vẫn học {co} mỗi ngày và học 1 kèm 1', lopT: 'Lớp trực tuyến có giáo viên', lopS: '{buoi} buổi trong {tuan}, tự học thêm {phut} phút mỗi ngày.', knTutS: 'Giáo viên hướng dẫn và chọn lọc lại chương trình cho phù hợp với bạn.', knTutGia: 'buổi khám trình độ {gia}', knHpdS: 'Đủ để học hết trước ngày thi', knMin: 'Tốc độ này nên học ít nhất {toithieu} mỗi ngày.', paceUp: 'Tốc độ này cần học ít nhất {toithieu} mỗi ngày nên app đã đổi số giờ học của bạn.', knCan: 'Chỉ cần khoảng {gio} mỗi ngày', cotCan: 'Ít nhất mỗi ngày', cotLau: 'Xong sau',
      knMtTight: 'Thời gian sát, vướng bài nào thì hỏi Mentor cho đỡ kẹt lâu.', knMtLong: 'Lộ trình dài, vướng bài nào thì hỏi Mentor. Vài ngày là đủ.', knMtBtn: 'Thêm {n} ngày Mentor, {gia}', knKem: 'Nếu mỗi tháng bạn chỉ hỏi vài ngày thì app {thang} tháng và {n} ngày Mentor là {gia}.', knKemBtn: 'Chọn cách này',
      /* Phần đầu kết quả, app và web dùng chung (A.goalHead): {buoi} số buổi, {tong} tổng số giờ, {tu} {den} trình độ, {ten} tốc độ, {co} giờ đang chọn, {tuan} số tuần học, {du} số tuần còn dư, {lop} buổi mỗi tuần của lớp. fit*: nhãn kịp hay không, ở kết quả và trên thẻ tốc độ */
      resBigLeft: 'Còn {bai} bài học{kem}, khoảng {tong} giờ', resBig: '{buoi} bài học{kem}, tối thiểu {tong} giờ', resKem: ', {de} đề thi thử', resBigCls: '{buoi} buổi với giáo viên, khoảng {tong} giờ', resSub: '{kythi} từ {tu} lên {den}', resSubNo: '{kythi} {den}', resPace: ', tốc độ {ten}', resSay: 'Học {co} mỗi ngày thì xong sau khoảng {tuan}.', resSayLeft: 'Học {co} mỗi ngày thì xong phần còn lại sau khoảng {tuan}.', resSayCls: 'Lớp học {lop} buổi mỗi tuần, xong sau {tuan} rồi luyện đề.',
      resDu: 'Bạn còn khoảng {du} để ôn trước ngày thi.', resDu0: 'Bạn học xong sát ngày thi nên gần như không còn thời gian ôn.', paceT: 'So các tốc độ học', paceT1: 'Tốc độ đang học', paceMore: 'Xem tốc độ khác',
      fitOk: 'Kịp', fitTight: 'Vừa kịp', fitLate: 'Chưa kịp', fitLow: 'Thiếu giờ học', fitNeed: 'Cần {gio} mỗi ngày', fitNo: 'Chưa có ở chặng này', fitOpen: 'Tùy lịch mở bài', openNote: 'Bài học {kythi} đang mở dần. Thời gian ở đây tính như khi đã mở đủ bài.', fitFree: 'Chưa có lịch thi',
      waitT: 'Lộ trình của bạn hiện ở đây', waitNow: 'Bạn chọn trình độ hiện tại ở câu 3 nhé.', waitGoal: 'Bạn chọn mức cần đạt ở câu 2 nhé.', waitBoth: 'Bạn chọn mức cần đạt và trình độ hiện tại nhé.', gainNote: 'Số % là khả năng đạt tăng thêm.', buyMo: 'thời hạn học', planTitle: 'Đăng ký mấy tháng?', planTitleH: 'Gia hạn mấy tháng?', addTitle: 'Thêm để học hiệu quả hơn', addOn: 'đang chọn', tipBtn: 'Xem mỗi gói làm được gì', tipTitle: 'Mentor giúp bạn được gì?', tipNote: 'Với gói Mentor, mỗi lượt gọi tối đa {phut} phút, hỏi tiếp thì xếp hàng lại. Phòng Mentor đang mở là bạn gọi được. Lúc khác bạn nhắn câu hỏi kèm bài làm, Mentor trả lời trong app.', tipOk: 'Đã hiểu', total: 'Nếu thêm các phần này, khả năng đạt ước tính tăng từ {goc}% lên {pct}%', optBtn: 'Theo gợi ý tối ưu', optOn: 'Đang theo gợi ý tối ưu', optUndo: 'Hoàn tác',
      paceNeedLine: 'Cần {dauvao}', paceAskT: 'Bạn đã có điểm thi thật hoặc thi thử đủ mức này chưa?', paceAsk: 'App cần hỏi vì bài kiểm tra ngắn chưa đo được Nghe, Nói, Viết.', paceYes: 'Mình đủ điểm', paceNo: 'Chưa có điểm, học {thuong}', paceSugBtn: 'Xem tốc độ {ten}', paceName: 'Tốc độ {ten}',
      /* Khuyến nghị tốc độ và câu chưa kịp (A.goalSay, dùng chung app và web): {co} giờ đang chọn, {toithieu} giờ ít nhất, {con} còn lại, {tuan} cần học, {thang} tháng nên thi, {max} mức giờ cao nhất, {tong} tổng số giờ */
      advTag: 'App gợi ý', advSug: 'App gợi ý bạn học tốc độ {ten}.', advFree: 'Bạn chưa có ngày thi nên cứ học chắc từ gốc.', advOk: 'Bạn đủ thời gian học hết chương trình {nhip} trước ngày thi.',
      advTight: 'Bạn vừa kịp học hết chương trình {nhip}, nên học đều và hạn chế nghỉ.', advFaster: 'Với {co} mỗi ngày, bạn không kịp học hết chương trình {thuong}.', advMin: 'Tốc độ {nhip} cần học ít nhất {toithieu} mỗi ngày.', advMore: 'Bạn cần học ít nhất {toithieu} mỗi ngày để học hết trước ngày thi.', advNeed: 'Tốc độ {nhip} cần đủ điểm đầu vào.', advNeedElse: 'Chưa đủ điểm đầu vào thì bạn học {thuong}, ít nhất {toithieu} mỗi ngày.',
      advOr: 'Hoặc bạn tự học {thuong}, ít nhất {toithieu} mỗi ngày.', advHeavy: 'Mức này khá nặng nếu bạn còn đi học, đi làm. Nếu dời được, bạn nên thi từ khoảng tháng {thang}.',
      advShort: 'Còn {con} thì khó lên kịp {dau}. Nếu dời được, bạn nên thi từ khoảng tháng {thang}. Không dời được thì bạn hỏi tư vấn viên nên ôn phần nào trước.',
      advNone: 'Còn {con} thì học {max} mỗi ngày cũng chưa hết chương trình. Nếu dời được, bạn nên thi từ khoảng tháng {thang}. Không dời được thì bạn hỏi tư vấn viên nên ôn phần nào trước.',
      lateGap: 'Với {co} mỗi ngày, bạn cần khoảng {tuan} mà chỉ còn {con} tới ngày thi.', lateMin: 'Để học hết chương trình, bạn cần ít nhất {toithieu} mỗi ngày, {ngay} ngày mỗi tuần.', minBtn: 'Chọn {toithieu} mỗi ngày', whenBtn: 'Chọn lại ngày thi',
      classLowMin: 'Trong các tuần có lớp, bạn cần khoảng {toithieu} mỗi ngày, gồm giờ trên lớp và tự học. Bạn đang có {co}.',
      doneT: 'Bạn đã học hết các bài của chặng này', doneS: 'Bạn có thể làm lại các câu sai, hoặc chọn mức cao hơn ở câu 2.', doneBtn2: 'Vào Luyện tập', hoursRate: ' App tính giờ còn lại theo nhịp của bạn, mỗi bài khoảng {gio}.', hoursDe: ' và {de} đề thi thử', hoursLeft: 'Bạn đã học {hoc} bài.{nhip}', hoursApp: 'Học nhiều hơn mỗi ngày thì xong sớm hơn.', hoursPer: 'Chương trình khuyên học {nhip} mỗi ngày.', hoursMock: ' và {de} đề thi thử', hoursCls: 'Cả chương trình khoảng {tong} giờ, gồm giờ trên lớp, tự học và luyện đề. Lịch lớp cố định nên học thêm giờ cũng không xong sớm hơn.',
      freeWhy: 'Khi có ngày thi, bạn nhập vào để app xem có kịp không.',
      classOkWhy: 'Ngoài giờ học ở lớp, bạn tự học thêm {phut} phút mỗi ngày.',
      classTightWhy: 'Lịch khá sát ngày thi. Bạn nên đi học đủ mọi buổi và tự học thêm {phut} phút mỗi ngày.',
      classFree: 'Bạn chưa có ngày thi. Tư vấn viên sẽ báo lịch lớp gần nhất.', classFee: 'Học phí lớp', classWk: 'mỗi tuần {lop} buổi, tự học thêm {phut} phút mỗi ngày',
      classLate: 'Lớp và phần luyện đề cần khoảng {tuan} nên không kịp ngày thi', classLateWhy: 'Lớp học cố định {lop} buổi mỗi tuần. Bạn nên chọn đợt thi sau, hoặc hỏi tư vấn viên về lịch lớp gần nhất.',
      oddsT: 'Khả năng đạt {muc}', oddsHelpT: 'Thêm gói thì được gì', oddsTam: 'Số tạm', oddsApp: 'Chỉ học trên app', oddsCls: 'Chỉ học ở lớp', oddsAdd: 'Thêm {goi}', oddsHint: 'Chọn gói ở phần Bạn muốn thêm gì không để xem tỷ lệ tăng bao nhiêu.', oddsNote: 'Đây là ước tính, không phải cam kết.', advMock: 'Bạn đã học hết bài, chỉ thiếu giờ làm hết đề thi thử. Bạn làm được đề nào hay đề đó nhé.', oddsLateMine: 'Còn bài chưa kịp học trước ngày thi nên app chưa đoán được. Bạn thêm giờ học hoặc dời ngày thi nhé.', oddsMine: 'Tính từ điểm và tiến độ của bạn. Đây là ước tính, không phải cam kết.',
      perOk: 'Học {co} mỗi ngày là kịp ngày thi', paceLeft: 'Còn khoảng {gio} giờ', perFree: 'Học {co} mỗi ngày thì xong sau khoảng {tuan}', perCls: 'Cần khoảng {gio} mỗi ngày trong {tuan} có lớp',
      ifMore: 'Nếu bạn học {can} mỗi ngày thì khả năng đạt khoảng {pct}%', renewNote: 'Chặng {chang} của bạn còn {ngay} ngày, chưa đủ để học hết, nên app tính thêm thời gian cho chặng này.',
      /* Người đã có khóa (goal-left.js): {con} số ngày còn hạn, {can} số ngày lộ trình cần, {thieu} số ngày thiếu, {thieuT} phần thiếu ghi theo tháng, {tuan} thời gian lộ trình cần, {thang} số tháng gia hạn, {goi} gói đang có, {gio} giờ mỗi ngày */
      leftDuThi: 'Gói của bạn còn {con} ngày, đủ để học và ôn tới {toi}.', leftDu: 'Gói của bạn còn {con} ngày, đủ để học hết lộ trình khoảng {tuan} này.', leftDuSat: 'Gói của bạn còn {con} ngày, vừa đủ để học hết lộ trình này.', leftDuBot: 'Gói của bạn còn {con} ngày, vừa đủ để học hết lộ trình này nếu bạn bớt {bot} ngày nghỉ.', leftThieu: 'Gói của bạn còn {con} ngày, lộ trình này cần khoảng {tuan}.', leftThieuThi: 'Gói của bạn còn {con} ngày, đủ để học hết bài nhưng hết hạn trước ngày thi khoảng {thieuT}. Gia hạn thêm {thang} tháng thì bạn có đề để ôn tới lúc thi.', leftMini: 'còn thiếu khoảng {thieuT}', leftMiniDu: 'gói của bạn đủ', leftMiniTre: 'gói còn {con} ngày', leftHetTre: 'Khóa học của bạn đã hết hạn. Bạn chọn một cách ở phần gợi ý, app sẽ tính lại số tháng cần gia hạn.', leftTreHan: 'Gói của bạn còn {con} ngày, hết trước ngày thi nên bạn cần gia hạn để học tới lúc thi.', leftTre: 'Gói của bạn còn {con} ngày. Học như hiện tại thì xong sau ngày thi, bạn thêm giờ học hoặc dời ngày thi trước, app sẽ tính lại có cần gia hạn không.', leftHet: 'Khóa học của bạn đã hết hạn. Phần bạn đã học vẫn được giữ.', leftKhac: '{kythi} mua riêng, không nằm trong gói {goi} bạn đang có.', leftNhanh: 'Chưa muốn gia hạn thì bạn học {gio} mỗi ngày là vẫn kịp trong {con} ngày.', leftAccept: 'Học theo lộ trình này', leftAcceptLow: 'Học luôn, chưa gia hạn', leftRenew: 'Gia hạn {thang} tháng', leftBuy: 'Mua khóa {kythi}', leftExtra: 'Mua phần chọn thêm', leftNhanhBtn: 'Chọn {gio}', leftDone: 'Đã đổi mục tiêu sang {kythi} {muc}. Tiến độ cũ vẫn được giữ.',
      addSum: 'Phần chọn thêm {gia}', addAll: 'Tổng cộng',
      noteCls: 'Đây là số ước tính, mỗi buổi khoảng {hb} giờ, mỗi đề thi thử khoảng {hd} giờ.',
      note: 'Đây là số ước tính, mỗi bài học khoảng {hb} giờ, mỗi đề thi thử khoảng {hd} giờ.'
    },
    /* Bài kiểm tra đầu vào (mẫu, anh 22/12/2026: "làm thử 1 bài"). Đúng dưới cut[0] phần trăm số câu = bậc 1 của thang, dưới cut[1] = bậc 2, còn lại bậc 3 */
    test: {
      on: true, minutes: 5, title: 'Kiểm tra trình độ', cardT: 'Chưa chắc trình độ?', cardS: 'Làm bài {n} câu, khoảng {phut} phút',
      intro: 'Bài có {n} câu ngữ pháp, từ vựng và đọc hiểu từ dễ đến khó, làm trong khoảng {phut} phút. Làm xong, app sẽ ước lượng trình độ và gợi ý lộ trình ngay.',
      sideNote: 'Bạn làm bài ở khung bên phải, làm xong là có gợi ý ngay.', phoneNote: 'Bạn làm bài kiểm tra ở câu 3 phía trên, làm xong thì gợi ý lộ trình sẽ hiện ở đây. Nếu đã biết trình độ của mình, bạn bấm "Tự chọn" nhé.',
      resTitle: 'Bạn nên bắt đầu từ mức {muc}', resNote: 'App ước tính từ bài ngắn về ngữ pháp, từ vựng và đọc, chưa có phần nghe, nói, viết. Nếu muốn chắc hơn, bạn làm một đề Thi thử đủ 4 kỹ năng nhé.',
      doneBtn: 'Xem kết quả', useBtn: 'Dùng kết quả này', redoBtn: 'Làm đề khác', redoOne: 'Làm lại', againBtn: 'Làm lại bài kiểm tra', keepBtn: 'Giữ kết quả cũ', setTag: 'Đề {so}/{tong}',
      cut: [50, 85], /* % câu đúng; 4 lựa chọn, đoán bừa trung bình 25%: mốc 1 để 50% (chuyên gia đánh giá 22/12/2026) */
      /* Nhiều đề (anh 22/12/2026: "nên có nhiều đề chạy random"): mỗi lần làm lấy ngẫu nhiên một đề của kỳ thi đang chọn (exam trống = dùng cho mọi kỳ thi).
         Thêm, sửa đề ở admin › Trang chọn lộ trình › Bài kiểm tra đầu vào. Đề mẫu, chờ học thuật thay đề chuẩn. */
      sets: [
        { id: 'vstep-1', exam: 'VSTEP', name: 'Đề VSTEP 1', questions: [
          { q: 'She ___ a nurse at the city hospital.', o: ['is', 'are', 'am', 'be'], a: 0 },
          { q: 'I usually ___ breakfast at 6:30.', o: ['has', 'have', 'having', 'to have'], a: 1 },
          { q: 'Choose the word that means the opposite of "cheap".', o: ['small', 'expensive', 'easy', 'old'], a: 1 },
          { q: 'Yesterday we ___ to the museum by bus.', o: ['go', 'goes', 'went', 'gone'], a: 2 },
          { q: 'There isn\'t ___ milk left in the fridge.', o: ['some', 'many', 'any', 'a'], a: 2 },
          { q: 'I have lived in Da Nang ___ 2019.', o: ['for', 'since', 'from', 'during'], a: 1 },
          { q: 'If it ___ tomorrow, we will stay at home.', o: ['rains', 'rained', 'will rain', 'raining'], a: 0 },
          { q: 'Read: "The library closes at 8 p.m. on weekdays and at 5 p.m. on Saturdays. It is closed on Sundays." Can you visit the library at 6 p.m. on Saturday?', o: ['Yes, it is open', 'No, it closes at 5 p.m.', 'Only on Sundays', 'It opens at 8 p.m.'], a: 1 },
          { q: 'The new bridge ___ by the end of next year.', o: ['will complete', 'will be completed', 'is completing', 'completes'], a: 1 },
          { q: 'Had I known about the traffic, I ___ earlier.', o: ['would leave', 'will leave', 'would have left', 'had left'], a: 2 }
        ] },
        { id: 'vstep-2', exam: 'VSTEP', name: 'Đề VSTEP 2', questions: [
          { q: 'My brother ___ football every Sunday.', o: ['play', 'plays', 'playing', 'to play'], a: 1 },
          { q: '___ you like a cup of tea?', o: ['Do', 'Would', 'Are', 'Will'], a: 1 },
          { q: 'Choose the word that means the opposite of "early".', o: ['late', 'fast', 'soon', 'slow'], a: 0 },
          { q: 'She ___ TV when I called her.', o: ['watched', 'was watching', 'watches', 'has watched'], a: 1 },
          { q: 'This is the ___ film I have ever seen.', o: ['good', 'better', 'best', 'most good'], a: 2 },
          { q: 'You ___ wear a helmet when you ride a motorbike. It is the law.', o: ['must', 'might', 'could', 'would'], a: 0 },
          { q: 'He asked me where I ___ before I moved to Hue.', o: ['live', 'had lived', 'have lived', 'am living'], a: 1 },
          { q: 'Read: "Books must be returned within 14 days. Late books cost 2,000 VND per day." A student returns a book 3 days late. How much does he pay?', o: ['2,000 VND', '6,000 VND', '14,000 VND', 'Nothing'], a: 1 },
          { q: 'The work ___ by the time the director arrives.', o: ['will finish', 'will have been finished', 'finishes', 'has finished'], a: 1 },
          { q: 'Not until the end of the meeting ___ the real problem.', o: ['we realised', 'did we realise', 'we did realise', 'realised we'], a: 1 }
        ] },
        { id: 'aptis-1', exam: 'APTIS', name: 'Đề APTIS 1', questions: [
          { q: 'I ___ from Ha Noi.', o: ['am', 'is', 'are', 'be'], a: 0 },
          { q: 'Choose the word that does not belong with the others.', o: ['apple', 'banana', 'carrot', 'orange'], a: 2 },
          { q: 'We ___ dinner when the lights went out.', o: ['have', 'were having', 'are having', 'has had'], a: 1 },
          { q: 'Choose the correct sentence.', o: ['He don\'t like coffee.', 'He doesn\'t like coffee.', 'He not like coffee.', 'He doesn\'t likes coffee.'], a: 1 },
          { q: 'Read: "Dear Lan, I can\'t come to your party on Friday because I have an exam on Saturday morning. Minh" Why can\'t Minh go to the party?', o: ['He is ill', 'He has an exam the next day', 'He is working', 'He forgot'], a: 1 },
          { q: 'I\'m looking forward to ___ you next week.', o: ['see', 'seeing', 'saw', 'be seen'], a: 1 },
          { q: 'The weather was bad, ___ we still enjoyed the trip.', o: ['so', 'because', 'but', 'or'], a: 2 },
          { q: 'She suggested ___ a taxi because it was late.', o: ['take', 'taking', 'to take', 'took'], a: 1 },
          { q: 'By the time we got to the cinema, the film ___.', o: ['has started', 'has already started', 'had already started', 'starts'], a: 2 },
          { q: 'The manager was very ___ about the delay and promised it would not happen again.', o: ['apologetic', 'apology', 'apologise', 'apologetically'], a: 0 }
        ] },
        { id: 'aptis-2', exam: 'APTIS', name: 'Đề APTIS 2', questions: [
          { q: 'There ___ two chairs in the room.', o: ['is', 'are', 'be', 'am'], a: 1 },
          { q: 'What time does the shop ___?', o: ['open', 'opens', 'opening', 'opened'], a: 0 },
          { q: 'Which word means "very big"?', o: ['tiny', 'huge', 'narrow', 'short'], a: 1 },
          { q: 'I\'ve never ___ to Japan.', o: ['go', 'went', 'been', 'gone to'], a: 2 },
          { q: 'You look tired. You ___ go to bed early.', o: ['should', 'mustn\'t', 'can\'t', 'needn\'t'], a: 0 },
          { q: 'Read: "Swimming pool open 6 a.m. to 9 p.m. Children under 10 must swim with an adult." Can an 8-year-old swim alone at 7 p.m.?', o: ['Yes, the pool is open', 'No, the child needs an adult', 'No, the pool is closed', 'Only in the morning'], a: 1 },
          { q: 'The book ___ I borrowed from you was very interesting.', o: ['who', 'which', 'where', 'whose'], a: 1 },
          { q: 'If I ___ more time, I would learn another language.', o: ['have', 'had', 'will have', 'would have'], a: 1 },
          { q: 'The report needs ___ before Friday.', o: ['to finish', 'to be finished', 'finish', 'finished'], a: 1 },
          { q: 'Despite ___ hard, he didn\'t pass the exam.', o: ['study', 'studying', 'he studied', 'to study'], a: 1 }
        ] },
        { id: 'toeic-1', exam: 'TOEIC', name: 'Đề TOEIC 1', questions: [
          { q: 'Please send the report to Ms. Tran ___ Friday.', o: ['by', 'until', 'since', 'during'], a: 0 },
          { q: 'The meeting has been ___ until next Monday.', o: ['postponed', 'postpone', 'postponing', 'postpones'], a: 0 },
          { q: 'All employees must wear ___ ID badges at all times.', o: ['they', 'their', 'them', 'theirs'], a: 1 },
          { q: 'Mr. Lee is ___ for checking the monthly sales figures.', o: ['responsible', 'responsibility', 'responsibly', 'respond'], a: 0 },
          { q: 'Our new office is ___ located near the train station.', o: ['convenient', 'conveniently', 'convenience', 'more convenient'], a: 1 },
          { q: 'Read: "The cafeteria will be closed on Thursday for cleaning. Staff may use the coffee shop on the 2nd floor." Where can staff get food on Thursday?', o: ['In the cafeteria', 'In the coffee shop on the 2nd floor', 'Outside the building', 'Nowhere'], a: 1 },
          { q: '___ the heavy rain, the outdoor event went ahead as planned.', o: ['Although', 'Despite', 'Because', 'Unless'], a: 1 },
          { q: 'The manager asked that the documents ___ by noon.', o: ['be submitted', 'submit', 'submitting', 'to submit'], a: 0 },
          { q: 'Sales increased ___ 15 percent last quarter.', o: ['by', 'at', 'on', 'with'], a: 0 },
          { q: 'Had the shipment arrived on time, we ___ the order last week.', o: ['would complete', 'would have completed', 'will complete', 'completed'], a: 1 }
        ] },
        { id: 'toeic-2', exam: 'TOEIC', name: 'Đề TOEIC 2', questions: [
          { q: 'Could you ___ me the price list, please?', o: ['send', 'sending', 'sent', 'to send'], a: 0 },
          { q: 'The printer on the third floor is out of ___.', o: ['order', 'duty', 'charge', 'hand'], a: 0 },
          { q: 'Ms. Kim will ___ the training session tomorrow.', o: ['lead', 'leads', 'leading', 'led'], a: 0 },
          { q: 'The hotel offers free breakfast to ___ guests.', o: ['it', 'its', 'it\'s', 'theirs'], a: 1 },
          { q: 'Applications must be received ___ March 31.', o: ['no later than', 'as soon as', 'in case', 'so that'], a: 0 },
          { q: 'Read: "Hi Tom, the client moved our call from 2 p.m. to 4 p.m. today. Please update the calendar. Anna" What does Anna ask Tom to do?', o: ['Call the client at 2 p.m.', 'Change the calendar', 'Cancel the call', 'Email the client'], a: 1 },
          { q: 'The company is looking for an ___ accountant with at least five years of experience.', o: ['experience', 'experienced', 'experiencing', 'experiences'], a: 1 },
          { q: 'Neither the manager ___ his assistant was at the meeting.', o: ['or', 'nor', 'and', 'but'], a: 1 },
          { q: 'The budget ___ approved by the board before the project can start.', o: ['must be', 'must', 'has', 'must have'], a: 0 },
          { q: 'Only after the contract was signed ___ the full cost.', o: ['they discovered', 'did they discover', 'they did discover', 'discovered they'], a: 1 }
        ] },
        { id: 'vstep-3', exam: 'VSTEP', name: 'Đề VSTEP 3', questions: [
          { q: 'They ___ students at Hue University.', o: ['is', 'are', 'am', 'be'], a: 1 },
          { q: 'Where ___ your parents live?', o: ['do', 'does', 'are', 'is'], a: 0 },
          { q: 'Choose the word that means the opposite of "heavy".', o: ['light', 'big', 'strong', 'long'], a: 0 },
          { q: 'Last summer my family ___ a trip to Nha Trang.', o: ['take', 'takes', 'took', 'taken'], a: 2 },
          { q: 'How ___ money do you need for the course?', o: ['many', 'much', 'lot', 'few'], a: 1 },
          { q: 'She has worked here ___ five years.', o: ['since', 'for', 'ago', 'in'], a: 1 },
          { q: 'If you heat ice, it ___.', o: ['melt', 'melts', 'melted', 'will melted'], a: 1 },
          { q: 'Read: "Bus 12 leaves the city centre every 20 minutes from 6 a.m. The last bus is at 10 p.m." You arrive at the bus stop at 10:15 p.m. What happens?', o: ['You wait 5 minutes', 'You catch the last bus', 'There are no more buses', 'The bus is free'], a: 2 },
          { q: 'The results ___ to all candidates next week.', o: ['will send', 'will be sent', 'are sending', 'send'], a: 1 },
          { q: 'Rarely ___ such a beautiful sunset.', o: ['I have seen', 'have I seen', 'I saw', 'saw I'], a: 1 }
        ] },
        { id: 'vstep-4', exam: 'VSTEP', name: 'Đề VSTEP 4', questions: [
          { q: 'This bag is ___. It belongs to me.', o: ['my', 'mine', 'me', 'I'], a: 1 },
          { q: 'Look! The children ___ in the garden.', o: ['play', 'plays', 'are playing', 'played'], a: 2 },
          { q: 'Which word is a job?', o: ['kitchen', 'engineer', 'holiday', 'library'], a: 1 },
          { q: 'Lan is ___ than her sister.', o: ['tall', 'taller', 'tallest', 'more tall'], a: 1 },
          { q: 'We ___ go to school on Sundays. It is a day off.', o: ['don\'t have to', 'mustn\'t', 'can\'t to', 'haven\'t'], a: 0 },
          { q: 'I ___ my homework yet.', o: ['didn\'t finish', 'haven\'t finished', 'don\'t finish', 'wasn\'t finishing'], a: 1 },
          { q: 'The man ___ car was stolen called the police.', o: ['who', 'which', 'whose', 'whom'], a: 2 },
          { q: 'Read: "Free English club every Wednesday, 7–9 p.m., Room 204. Bring a friend! No registration needed." What do you need to do before joining?', o: ['Register online', 'Pay a fee', 'Nothing, just come', 'Bring a book'], a: 2 },
          { q: 'If I ___ you, I would accept the job offer.', o: ['am', 'was being', 'were', 'have been'], a: 2 },
          { q: 'The government is considering ___ the tax on plastic bags.', o: ['to raise', 'raising', 'raise', 'raised'], a: 1 }
        ] },
        { id: 'vstep-5', exam: 'VSTEP', name: 'Đề VSTEP 5', questions: [
          { q: 'My mother ___ cooking very much.', o: ['like', 'likes', 'liking', 'is like'], a: 1 },
          { q: 'There are ___ apples on the table.', o: ['a', 'an', 'some', 'much'], a: 2 },
          { q: 'Choose the word that means the opposite of "noisy".', o: ['quiet', 'busy', 'dirty', 'crowded'], a: 0 },
          { q: 'What ___ you doing at 8 o\'clock last night?', o: ['are', 'were', 'did', 'was'], a: 1 },
          { q: 'He is interested ___ learning Korean.', o: ['on', 'at', 'in', 'about'], a: 2 },
          { q: 'This house ___ in 1990.', o: ['built', 'was built', 'is building', 'has built'], a: 1 },
          { q: 'She told me that she ___ tired.', o: ['is', 'was', 'be', 'were being'], a: 1 },
          { q: 'Read: "Mai has worked at the bank for ten years. Before that, she was a teacher for three years." What was Mai\'s first job?', o: ['Bank worker', 'Teacher', 'Student', 'Manager'], a: 1 },
          { q: 'You\'d better ___ a doctor about that cough.', o: ['to see', 'seeing', 'see', 'saw'], a: 2 },
          { q: 'Had it not been for your help, I ___ the project on time.', o: ['wouldn\'t finish', 'won\'t finish', 'wouldn\'t have finished', 'hadn\'t finished'], a: 2 }
        ] },
        { id: 'aptis-3', exam: 'APTIS', name: 'Đề APTIS 3', questions: [
          { q: 'He ___ a teacher.', o: ['am', 'is', 'are', 'be'], a: 1 },
          { q: 'Which word does not belong with the others?', o: ['bus', 'train', 'bicycle', 'kitchen'], a: 3 },
          { q: 'I can\'t talk now. I ___ a shower.', o: ['have', 'am having', 'had', 'has'], a: 1 },
          { q: 'Choose the correct sentence.', o: ['She can to swim.', 'She can swims.', 'She can swim.', 'She cans swim.'], a: 2 },
          { q: 'Read: "Hi Nam, the meeting is now in Room 3, not Room 5. See you at 2. Hoa" Where is the meeting?', o: ['Room 2', 'Room 3', 'Room 5', 'Hoa\'s office'], a: 1 },
          { q: 'It was ___ cold that we stayed inside all day.', o: ['such', 'so', 'too', 'very'], a: 1 },
          { q: 'I would rather ___ at home tonight.', o: ['stay', 'to stay', 'staying', 'stayed'], a: 0 },
          { q: 'She has been waiting for the bus ___ half an hour.', o: ['since', 'for', 'ago', 'during'], a: 1 },
          { q: 'The tickets, ___ were very expensive, sold out in one hour.', o: ['that', 'which', 'what', 'who'], a: 1 },
          { q: 'The company\'s profits have risen ___ since the new director arrived.', o: ['significant', 'significance', 'significantly', 'signify'], a: 2 }
        ] },
        { id: 'aptis-4', exam: 'APTIS', name: 'Đề APTIS 4', questions: [
          { q: 'We ___ happy today.', o: ['is', 'am', 'are', 'be'], a: 2 },
          { q: 'Which word means "not difficult"?', o: ['easy', 'hard', 'heavy', 'busy'], a: 0 },
          { q: 'Did you ___ the email I sent you?', o: ['get', 'got', 'getting', 'gets'], a: 0 },
          { q: 'This is ___ restaurant in the city.', o: ['the most popular', 'more popular', 'popular', 'the more popular'], a: 0 },
          { q: 'Read: "SALE: all shoes 30% off this weekend only. Bags are full price." Which items are cheaper this weekend?', o: ['Bags', 'Shoes', 'Bags and shoes', 'Nothing'], a: 1 },
          { q: 'I\'m not used to ___ up so early.', o: ['get', 'getting', 'got', 'gets'], a: 1 },
          { q: 'You ___ smoke here. It is not allowed.', o: ['mustn\'t', 'don\'t have to', 'needn\'t', 'shouldn\'t to'], a: 0 },
          { q: 'If you had told me earlier, I ___ you.', o: ['would help', 'will help', 'would have helped', 'helped'], a: 2 },
          { q: 'The museum is worth ___.', o: ['visit', 'to visit', 'visiting', 'visited'], a: 2 },
          { q: 'Hardly had we arrived ___ it started to rain.', o: ['than', 'when', 'then', 'that'], a: 1 }
        ] },
        { id: 'aptis-5', exam: 'APTIS', name: 'Đề APTIS 5', questions: [
          { q: 'My sister and I ___ twins.', o: ['is', 'am', 'are', 'be'], a: 2 },
          { q: 'Which word is a colour?', o: ['table', 'green', 'happy', 'river'], a: 1 },
          { q: 'They ___ to the cinema last night.', o: ['go', 'goes', 'went', 'going'], a: 2 },
          { q: 'How often ___ you visit your grandparents?', o: ['are', 'do', 'does', 'is'], a: 1 },
          { q: 'Read: "Please do not park in front of the gate. Cars parked here will be moved." What does the sign say?', o: ['You can park here', 'Do not park at the gate', 'Parking is free', 'The gate is closed'], a: 1 },
          { q: 'I\'ll call you as soon as I ___ home.', o: ['get', 'will get', 'got', 'getting'], a: 0 },
          { q: 'She is good ___ drawing.', o: ['in', 'on', 'at', 'for'], a: 2 },
          { q: 'This bridge ___ more than a hundred years ago.', o: ['built', 'was built', 'has been built', 'is built'], a: 1 },
          { q: 'I wish I ___ speak French.', o: ['can', 'could', 'will', 'am able'], a: 1 },
          { q: 'The new policy has had a ___ effect on staff morale.', o: ['benefit', 'beneficial', 'beneficially', 'benefited'], a: 1 }
        ] },
        { id: 'toeic-3', exam: 'TOEIC', name: 'Đề TOEIC 3', questions: [
          { q: 'Mr. Park ___ the office at 6 p.m. every day.', o: ['leave', 'leaves', 'leaving', 'to leave'], a: 1 },
          { q: 'Please call the front desk ___ you need extra towels.', o: ['if', 'but', 'so', 'or'], a: 0 },
          { q: 'The conference room is reserved ___ the marketing team this afternoon.', o: ['for', 'at', 'of', 'by'], a: 0 },
          { q: 'Our sales team ___ very hard to reach this year\'s target.', o: ['is working', 'are work', 'working', 'work is'], a: 0 },
          { q: 'Customers can return items ___ 30 days of purchase.', o: ['within', 'among', 'between', 'along'], a: 0 },
          { q: 'Read: "Notice: The elevator in Building B will be out of service from May 3 to May 5. Please use the stairs or the elevator in Building A." What should staff do on May 4?', o: ['Use the elevator in Building B', 'Use the stairs or Building A elevator', 'Stay at home', 'Call maintenance'], a: 1 },
          { q: 'The new software will make the ordering process much more ___.', o: ['efficient', 'efficiently', 'efficiency', 'efficiencies'], a: 0 },
          { q: 'Ms. Nguyen has worked for the firm ___ fifteen years.', o: ['since', 'for', 'ago', 'by'], a: 1 },
          { q: 'The proposal will be reviewed ___ the board meets next month.', o: ['when', 'during', 'while that', 'until to'], a: 0 },
          { q: '___ the contract been signed earlier, the project would have started in May.', o: ['If', 'Had', 'Has', 'Should'], a: 1 }
        ] },
        { id: 'toeic-4', exam: 'TOEIC', name: 'Đề TOEIC 4', questions: [
          { q: 'Ms. Hoang ___ in the accounting department.', o: ['work', 'works', 'working', 'are working'], a: 1 },
          { q: 'The store is open ___ Monday to Saturday.', o: ['from', 'on', 'in', 'at'], a: 0 },
          { q: 'Please turn off the lights ___ you leave the room.', o: ['before', 'because', 'although', 'unless'], a: 0 },
          { q: 'The training session was ___ useful for new employees.', o: ['extreme', 'extremely', 'extremity', 'more extreme'], a: 1 },
          { q: 'We need to hire ___ staff for the holiday season.', o: ['addition', 'additional', 'additionally', 'add'], a: 1 },
          { q: 'Read: "Dear customer, your order #4521 has been shipped and should arrive in 3–5 business days." What is the purpose of the message?', o: ['To cancel an order', 'To confirm shipping', 'To ask for payment', 'To offer a discount'], a: 1 },
          { q: 'The director, ___ office is on the tenth floor, will meet you at 10 a.m.', o: ['who', 'whose', 'which', 'whom'], a: 1 },
          { q: 'The company is expected ___ its new product line in June.', o: ['launch', 'launching', 'to launch', 'launched'], a: 2 },
          { q: 'All visitors are required ___ at the reception desk.', o: ['sign in', 'to sign in', 'signing in', 'signed in'], a: 1 },
          { q: 'Not only ___ the deadline, but they also went over budget.', o: ['they missed', 'did they miss', 'they did miss', 'missed they'], a: 1 }
        ] },
        { id: 'toeic-5', exam: 'TOEIC', name: 'Đề TOEIC 5', questions: [
          { q: 'Our office ___ on the fifth floor.', o: ['is', 'are', 'be', 'am'], a: 0 },
          { q: 'Please ___ the form and return it to Human Resources.', o: ['complete', 'completes', 'completed', 'completing'], a: 0 },
          { q: 'The flight to Singapore was delayed ___ bad weather.', o: ['because of', 'because', 'so', 'although'], a: 0 },
          { q: 'Of all the candidates for the manager position, Ms. Lim is the ___.', o: ['strong', 'stronger', 'strongest', 'strongly'], a: 2 },
          { q: 'Employees who work overtime will be paid ___.', o: ['accord', 'accordingly', 'according', 'accordance'], a: 1 },
          { q: 'Read: "Reminder: The quarterly report is due on Friday. Please email it to finance@company.com, not to your manager." Who should receive the report?', o: ['Your manager', 'The finance team', 'The customer', 'Human Resources'], a: 1 },
          { q: 'The marketing plan has ___ been approved by the director.', o: ['yet', 'already', 'still', 'ever'], a: 1 },
          { q: 'The package should ___ by Thursday at the latest.', o: ['deliver', 'be delivered', 'delivering', 'have deliver'], a: 1 },
          { q: 'We are looking forward to ___ with your company.', o: ['work', 'working', 'worked', 'be working'], a: 1 },
          { q: 'Should you have any questions, please do not hesitate ___ us.', o: ['contact', 'contacting', 'to contact', 'contacted'], a: 2 }
        ] }
      ]
    }
  };
  /* Bản gốc các đề kiểm tra đầu vào: nháp cũ (trước 22/12/2026) chưa có test.sets thì dùng các đề này */
  A.GOAL_TEST_SETS = JSON.parse(JSON.stringify(A.GOAL.test.sets));
})(window.App);
