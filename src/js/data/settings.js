/* Cài đặt chung chỉnh trong trang quản trị (mục Cài đặt app): quy tắc học, thanh toán, danh hiệu cuối phần, chữ trang chủ.
   Mọi chỗ trong app đọc qua A.rule(), A.payInfo()... lúc dùng (không chép ra hằng số khi tải trang), nên sửa trong admin là app đổi theo. */
(function (A) {
  /* Quy tắc học */
  A.RULES = {
    unlockPct: 90, /* % số hoạt động đúng để mở phần sau và buổi sau */
    typeMin: 5, /* Điểm mạnh, yếu theo dạng câu: cần ít nhất bấy nhiêu câu mới đánh giá (ít hơn ghi Chưa đủ dữ liệu) */
    typeRecent: 20, /* ... và chỉ tính bấy nhiêu câu gần nhất của mỗi dạng, để thấy tiến bộ */
    planMins: [30, 60, 90, 120, 180], /* lựa chọn số phút học mỗi ngày trong Lộ trình */
    streakShields: 1, /* lượt giữ chuỗi tặng sẵn cho học viên mới */
    offline: true, /* mất mạng giữa bài: máy giữ trang và phần đã tải để tải lại vẫn học tiếp (sw.js, mat-mang.js) */
    passageOpen: true, /* Luyện tập (Luyện nhanh, luyện theo dạng, bài Mentor giao): khối Bài đọc tự trượt mở sẵn ở mỗi câu Đọc. Tắt thì đóng sẵn, học viên bấm Xem bài đọc mới mở */
    ownExamsOnly: true, /* Luyện tập, Thi thử chỉ hiện kỳ thi của khóa học viên đã mua (mua mỗi VSTEP thì không thấy tab kho đề của kỳ thi khác). Chưa mua khóa nào thì thấy mọi kỳ thi */
    /* Tên học viên mẫu (anh 17/12/2026: "random theo mỗi máy"): mỗi trình duyệt bốc ngẫu nhiên một tên trong danh sách và giữ cố định trên máy đó (src/js/demo.js A.demoWho), để thử hàng chờ Mentor từ nhiều máy thấy nhiều học viên khác nhau. Bỏ khi chạy thật: docs/04 */
    demoNames: 'Nguyễn Minh Anh, Trần Gia Huy, Lê Thảo Vy, Phạm Quốc Bảo, Võ Ngọc Hân, Đặng Khánh Linh, Hoàng Đức Minh, Bùi Thu Trang, Ngô Tuấn Kiệt, Đỗ Bảo Ngọc, Huỳnh Anh Thư, Phan Nhật Nam',
    selling: false, /* Đang bán thật (admin › Tổng quan › Sẵn sàng mở bán, đọc bằng A.selling()): bỏ nút điền mẫu, tài khoản mẫu, mã giảm 100% */
    /* Đo lường quảng cáo (admin › Cài đặt › Đo lường quảng cáo, đọc ở src/js/do-luong.js): Meta Pixel; Tag Manager chỉ chạy ở app.thetutors.edu.vn; hai thẻ xác minh do máy chủ ghi vào trang (next/app/layout.tsx).
       Web giới thiệu lấy mã Pixel ở đây (repo web scripts/sync-from-app.js). Khóa Conversions API là bí mật, chỉ nằm ở biến môi trường của máy chủ */
    doLuong: { pixelOn: true, pixel: '1229117753094846', gtmOn: true, gtm: 'GTM-PDNMTF9N', fbVerify: 'fx917clsdjbh7lhc3oij7midmdv21c', ggVerify: '', sdtOn: true },
    googleOn: false, /* Cho Google hiện app (admin › Tổng quan › Sẵn sàng mở bán). Khác true thì mọi trang có noindex: chặn tới lúc mở bán vì đang giá tạm (23/12/2026). Bản Next đọc bản vừa xuất bản (next/lib/may-chu/google.ts), không cần build lại; bản GitHub Pages luôn chặn */
    /* Trang app được lên Google khi googleOn bật: [tiêu đề, mô tả], sửa ở admin › Sẵn sàng mở bán. CHỈ trang khách mở được, không cần đăng nhập, và KHÔNG trùng ý với web giới thiệu (anh 28/12/2026):
       web giữ từ khóa mua khóa (luyện thi, khóa học, học phí, lộ trình, kiểm tra trình độ), nên Trang chủ khách của app (cũng mời Luyện thi, Tư vấn lộ trình) không lên Google; app giữ từ khóa làm ngay (đề luyện, thi thử, học thử, công cụ luyện). Trang không có ở đây, hoặc để trống tiêu đề, luôn noindex. docs/luong/lien-ket-web.md */
    seo: {
      'hoc-thu': ['Học thử miễn phí, chưa cần tài khoản | App The Tutors', 'Học thử Bài 1 của từng chặng, làm đề luyện và đề thi thử mẫu ngay trên trình duyệt. Chưa cần tài khoản.'],
      'luyen-tap/kho-de-vstep': ['Đề luyện VSTEP 4 kỹ năng, có giải thích | App The Tutors', 'Luyện VSTEP B1, B2 theo từng dạng bài hoặc làm đề mini. Làm xong từng câu là xem được đáp án. Có đề mẫu làm được ngay, chưa cần tài khoản.'],
      'luyen-tap/kho-de-aptis': ['Đề luyện APTIS 4 kỹ năng, có giải thích | App The Tutors', 'Luyện APTIS Nghe, Đọc, Viết, Nói theo từng dạng bài hoặc làm đề mini. Làm xong từng câu là xem được đáp án. Có đề mẫu làm được ngay, chưa cần tài khoản.'],
      'luyen-tap/kho-de-toeic': ['Đề TOEIC theo dạng câu, xem đáp án ngay | App The Tutors', 'Đề TOEIC tổng hợp phần Nghe và Đọc: tả tranh, hỏi đáp, hội thoại, điền câu, đọc thông báo. Làm từng phần, xem đáp án ngay. Có đề mẫu cho khách.'],
      'thi-thu/kho-de-vstep': ['Thi thử VSTEP online 4 kỹ năng, bấm giờ | App The Tutors', 'Đề thi thử VSTEP bậc 3-5 đủ Nghe, Đọc, Viết, Nói. Vào thi là đồng hồ chạy. Nộp bài là có điểm Nghe, Đọc; phần Viết, Nói có bài mẫu để tự chấm. Có một đề cho khách.'],
      'thi-thu/kho-de-aptis': ['Thi thử APTIS online 4 kỹ năng, bấm giờ | App The Tutors', 'Đề thi thử APTIS gồm Nghe, Đọc, Viết, Nói. Vào thi là đồng hồ chạy, nộp bài là xem được đáp án. Có một đề cho khách.'],
      'thi-thu/kho-de-toeic': ['Thi thử TOEIC Nghe, Đọc online, bấm giờ | App The Tutors', 'Đề thi thử TOEIC đủ 200 câu Nghe và Đọc. Vào thi là đồng hồ chạy, nộp bài là xem được đáp án. Khách làm được ngay, chưa cần tài khoản.'],
      'module/tu-vung': ['Từ vựng tiếng Anh có hình và phiên âm | App The Tutors', 'Hơn 480 chủ đề từ vựng xếp từ A1 tới C2. Mỗi từ có phiên âm, nghĩa Anh Việt và câu ví dụ, hầu hết có hình.'],
      'module/luyen-go': ['Luyện gõ câu tiếng Anh nhanh và đúng | App The Tutors', 'Nhìn câu mẫu và gõ lại. Chữ đúng màu xanh, chữ sai màu vàng, có đồng hồ tính giờ.'],
      'module/nghe-chep': ['Nghe chép chính tả tiếng Anh online | App The Tutors', 'Nghe từng câu rồi gõ lại: hội thoại giao tiếp và câu chuyện ngắn từ dễ tới khó. App chỉ ra từ nghe sai, kèm bản dịch và từ mới. Bài xếp từ dễ tới khó.'],
      'module/nhin-tranh': ['Nhìn tranh gõ từ vựng tiếng Anh | App The Tutors', 'Nhìn hình rồi gõ từ tiếng Anh. Quên thì bấm Gợi ý để mở từng chữ cái.'],
      'module/shadowing': ['Shadowing tiếng Anh: nghe và nói theo | App The Tutors', 'Nghe câu mẫu, ghi âm nói theo rồi nghe lại để so sánh. Bản ghi âm chỉ nằm trên máy của bạn.'],
      'module/cau-mau': ['Câu mẫu viết thư, viết luận tiếng Anh | App The Tutors', 'Câu mẫu mở thư, nêu yêu cầu, kết thư, mở bài luận, kèm nghĩa và cách dùng. Học xong có bài ghép câu để nhớ lâu.']
    },
    demoAll: true, /* tài khoản mẫu (demo, admin, xem thử) sở hữu đủ mọi chặng của mọi kỳ thi, còn hạn (anh 22/12/2026: "cho tài khoản demo sở hữu đủ khoá học để có thể xem demo"); tắt để xem như học viên chỉ có VSTEP B1, B2. Chỉ còn cho phiên quản trị; bản học thử theo màn chọn lúc vào (hoc-thu-chon.js) */
    demoAccount: true, /* dữ liệu mẫu đầy đủ, tự làm mới mỗi ngày (src/js/demo.js), CHỈ cho bản học thử (#/hoc-thu) và phiên quản trị (auth.js); khách và tài khoản mới không bao giờ thấy */
    /* Nhà tiên tri (thẻ Việc hôm nay ở Trang chủ): trọng số từng yếu tố khi tính tỷ lệ đậu, số bài có chấm điểm tối thiểu, các mốc đổi câu thoại */
    /* Mốc mở khóa chỉ là gợi ý: học viên mở trước được bất kỳ buổi/phần nào. Lời nhắc khi mở trước: {s} = buổi/phần định mở, {prev} = buổi/phần nên học trước, {pct} = mốc, {be} = tên bé */
    skipBadge: 'Gợi ý: học xong {prev} trước',
    skipBtn: 'Mở {s}',
    skipTitle: 'Mở {s} luôn nhé?',
    skipAsk: '{be} khuyên học xong {prev} trước (đúng từ {pct}%) để theo kịp bài. Bạn vẫn mở được bất cứ lúc nào.',
    skipOk: 'Mở {s}',
    skipBack: 'Học {prev} trước',
    skipAll: 'Mở toàn bộ bài học và phần của chặng',
    /* Tự đánh giá cuối buổi: chữ trên 2 nút chọn của mỗi tiêu chí và nhãn trước gợi ý ôn lại (tiêu chí, gợi ý soạn trong từng buổi) */
    selfYes: 'Chắc chắn',
    selfNo: 'Chưa chắc',
    selfTip: 'Nếu chưa chắc:',
    /* Quyền vào bài: chưa mua hoặc khóa đã hết hạn thì chỉ học thử trialSes buổi đầu; buổi sau hiện trang mời mua / gia hạn. {khoa} = tên khóa, {ngay} = ngày hết hạn, {n} = số buổi học thử */
    trialSes: 1,
    deGiu: '3, 5, 8, 10, 13, 15, 18, 20, 23, 25, 28, 30, 33, 35, 38, 40, 43, 45, 48, 50', deMini: '4, 9, 14, 19, 24, 29, 34, 39, 44, 49', deTam: 'TOEIC', /* đề Luyện tập trích từ Thi thử (de-luyen.js): số đề để dành cho Thi thử, số đề làm đề mini, kỳ thi tạm khóa đề (cách nhau dấu phẩy) */
    termOpenEx: '', /* mặc định mọi kỳ thi đủ bài rồi mới bán (anh 28/12/2026). Nếu có kỳ thi có khóa đang mở dần: thời hạn tính từ ngày mở đủ bài (COURSES[].openDate); cách nhau dấu phẩy, để trống = mọi khóa tính từ ngày mua */
    /* Video tương tác (TOEIC, src/js/views/tvideo.js) */
    demoQ: 'vb2-8:11:2', /* link #/cau-mau (gửi người khác xem, không cần đăng nhập) mở câu nào: mã buổi:phần:câu */
    spkDraft: true, spkWpm: 110, /* chỗ soạn bài trước khi nói (soan-noi.js): bật / tắt; tốc độ nói để ước lượng thời gian (từ mỗi phút) */
    ansSound: true, ansVol: 60, /* tiếng báo đúng, sai khi chấm từng câu (tieng.js): bật / tắt; to nhỏ 0 đến 100, 0 là tắt */
    docChon: true, docPron: true, docVocab: true, docGrammar: true, docLuyen: true, docMax: 5, /* đọc đáp án khi bấm chọn (doc-chon.js): cả app; từng loại phần; đáp án dài nhất mấy từ */
    docAmDuoi: 't: worked, washed, helped; d: played, lived, opened; ɪd: wanted, needed, ended; id: wanted, needed, ended; s: cats, books, maps; z: dogs, pens, beds; ɪz: watches, boxes, buses; iz: watches, boxes, buses', /* câu hỏi đuôi -ed, -s */
    docAm: 'iː: tree, green; ɪ: fish, big; ʊ: bull, good; uː: boot, food; e: egg, bed; ə: about, ago; ɜː: bird, girl; ɔː: horse, ball; æ: cat, bag; ʌ: up, bus; ɑː: car, father; ɒ: clock, hot; ɪə: ear, beer; eɪ: train, day; ʊə: tour, sure; ɔɪ: boy, coin; əʊ: phone, boat; eə: chair, hair; aɪ: bike, five; aʊ: owl, house; p: parrot, pen; b: bag, book; t: tie, ten; d: dog, day; tʃ: chess, chair; dʒ: jazz, job; k: key, cat; g: girl, go; ɡ: girl, go; f: flower, five; v: vase, van; θ: thumb, three; ð: mother, this; s: snake, six; z: zebra, zoo; ʃ: shower, she; ʒ: television, usually; m: monkey, man; n: nose, nine; ŋ: singer, king; h: house, hat; l: leg, let; r: right, red; w: witch, we; j: yacht, yes; ɪz: watches, washes; ɪd: wanted, needed', /* ký hiệu âm: hai từ mẫu; từ thứ hai dùng khi câu hỏi đã có từ thứ nhất */
    partial: true, /* Chấm từng phần: câu nhiều ý (ghép, điền bảng, sắp xếp đoạn, chọn nhiều...) mỗi ý đúng được tính điểm riêng, ở buổi học, Luyện tập, đề Tổng hợp và Thi thử. Tắt = sai một ý là cả câu sai (docs/02) */
    kemGiang: true, /* bài học: câu viết, câu nói hiện kèm bài giảng đứng trước nó ở cột trái (A.kemGiang ở util.js). Tắt = bài giảng là một màn riêng như cũ */
    partialKeep: 60, /* buổi học: đúng từ bấy nhiêu % số ý thì bé không tính là sai liên tiếp (60: câu 3 ý đúng 2 là được) */
    tvPass: 60, setPass: 90, /* % câu trên mạch chính trả lời đúng ngay lần đầu để tính video là đạt (câu trong đoạn giảng lại không tính) */
    tvOkSecs: 6, /* trả lời đúng: sau bao nhiêu giây video tự chạy tiếp (0 = chờ học viên bấm) */
    tvBrSecs: 8, /* câu trả lời có đoạn giảng riêng: sau mấy giây bài giảng tự chuyển sang đoạn đó (0 = chờ bấm) */
    tvNoSecs: 0, /* trả lời sai: 0 = chờ học viên đọc giải thích rồi bấm Xem tiếp */
    tvCueSecs: 4, /* báo trước điểm chạm mấy giây (0 = không báo) */
    tvBeat: 0.8, /* video dừng xong nghỉ mấy giây rồi câu hỏi mới lên */
    tvBackSecs: 0, /* trả lời xong, video lùi lại mấy giây rồi chạy tiếp. Anh chốt 0: thầy đã ngừng một nhịp trước câu hỏi, chạy tiếp đúng chỗ dừng */
    tvLoop: 3, /* xem lại một đoạn tối đa mấy lần vì trả lời sai, quá số này thì video đi tiếp */
    /* Khách (chưa đăng nhập, src/js/auth.js): số đề Luyện tập (mỗi kỳ thi, mỗi đề một kỹ năng khác nhau) và số đề Thi thử mỗi kỳ thi được làm thử; còn lại hiện ổ khóa (anh 18/12/2026: chỉ mở 1-2 chỗ) */
    guestPractice: 2,
    guestMocks: 1,
    lockPartTitle: 'Chặng này chưa có trong gói của bạn', lockPartText: 'Bạn đang học một chặng khác của {kythi}. Khi mua thêm tháng, bạn học được mọi chặng của {kythi}, trong đó có chặng này.',
    lockNoneTitle: 'Bài này nằm ngoài phần học thử',
    lockNoneText: 'Bạn được học thử {n} bài đầu. Để học tiếp, bạn chọn lộ trình theo mục tiêu của mình nhé. Phần đã làm vẫn được giữ.',
    lockNoneBtn: 'Chọn lộ trình',
    lockExpTitle: 'Đã hết hạn học',
    lockExpBtn: 'Gia hạn',
    lockExpText: '{khoa} đã hết hạn từ {ngay}. Bạn gia hạn để học tiếp nhé, tiến độ và ghi chú vẫn còn nguyên.',
    titleHint: 80, /* Danh hiệu: khóa đã học từ bao nhiêu % số buổi thì thẻ khóa nhắc "còn n buổi nữa là nhận danh hiệu..." */
    bdTot: 80, bdKha: 70, /* biểu đồ kỹ năng ở Tiến độ: từ bao nhiêu điểm (trên 100) thì ghi Tốt, Khá */
    bdNgang: 2, /* biểu đồ điểm theo tuần: đổi ít hơn bao nhiêu điểm so với tuần trước thì coi là đi ngang */
    odds: { wScore: 55, wProgress: 20, wHabit: 10, wTime: 15, minTests: 2, recent: 6, lv1: 40, lv2: 70, lv3: 90 }
  };
  /* Cỡ hiển thị: uiZoom = cỡ trên máy tính (%), 90 = như trình duyệt thu nhỏ 90%, app thoáng hơn. Điện thoại, máy tính bảng dọc (dưới 1024px) luôn 100% để chữ không quá nhỏ. uiFill = màn hình rộng thì cả giao diện phóng theo cho đầy (app, trang quản trị, Cổng Mentor). Áp ở A.applyUiZoom (util.js) */
  A.DISPLAY = { defBuddy: 'dau' /* bé (và màu) của người chưa tự chọn bé, cả khách và học viên: cam, dao, dau */, uiZoom: 100 /* cỡ sẵn trên máy tính: anh nâng từ 90 lên 100 ngày 31/12/2026 (đội ngũ thấy chữ nhỏ) */, uiFill: true, coChu: true /* nút Cỡ chữ trên thanh trên (co-chu.js) */, coLon: 112, coRatLon: 125, coMax: 140, phongTron: true, phongViet: true, phongRo: true /* phông người học tự chọn thêm (phong.js); mặc định luôn là Plus Jakarta Sans */ /* thanh kéo cỡ chữ: hai điểm khuyến nghị và mức lớn nhất */, greetPhone: false, beAn: true, mentorTour: false /* hướng dẫn (tour) trong Cổng Mentor: anh cho tạm tắt 30/12/2026, sẽ sửa rồi mở lại */, perPage: 10, perGrid: 20, perPageAdmin: 15, toastSecs: 4, toastLongSecs: 10, toastNearSecs: 5,
    /* Màu biểu tượng ở menu trái, thanh dưới điện thoại, bảng Thêm: mỗi mục một màu (anh 30/12/2026), khóa là tên icon ở NAV (app.js). A.mauMuc (util.js) đọc */
    /* Ô đang chọn ở form tư vấn (app và web): ba nhóm câu, ba màu (docs/10 mục 77); loTrinh: thẻ lộ trình bên cạnh câu hỏi (mục 78) */
    tvMau: { mucTieu: '#1D4ED8', trinhDo: '#7C3AED', thoiGian: '#15803D', loTrinh: '#DB2777' },
    /* Ngày trong tuần đang chọn (Lộ trình, Ngày trực trong tuần ở admin): mỗi ngày một màu sáng (docs/10 mục 81), A.mauNgay (util.js) đọc */
    ngayMau: { t2: '#FFD43B', t3: '#FFA94D', t4: '#69DB7C', t5: '#4DD9E8', t6: '#74B9FF', t7: '#B9A0FF', cn: '#FF9AC8' },
    navMau: { home: '#0284C7', book: '#DC2626', flag: '#15803D', test: '#7C3AED', timer: '#EA580C', grid: '#0D9488', reg: '#DB2777', mentor: '#1D4ED8', chart: '#B08600', user: '#7C4A21', guide: '#A21CAF', redo: '#5F7A00', vstep: '#881337', aptis: '#16A34A', toeic: '#172554' },
    /* Menu trang quản trị và Cổng Mentor: khóa là tên icon ở SECTIONS (admin.js) */
    navMauQt: { dash: '#0284C7', flag: '#15803D', nguoi: '#7C4A21', inbox: '#0D9488', course: '#DC2626', cal: '#7C3AED', price: '#B08600', award: '#881337', chat: '#1D4ED8', buddy: '#DB2777', guide: '#5F7A00', help: '#EA580C', sys: '#475569', video: '#DC2626', test: '#7C3AED', users: '#A21CAF', con1: '#B078D0', con2: '#30A000', con3: '#004898', con4: '#D07088', con5: '#B05800', con6: '#7078F8', con7: '#005800', con8: '#E850D0', con9: '#603098', con10: '#985880' } }; /* toastSecs, toastLongSecs, toastNearSecs: số giây hiện thông báo nổi thường / quan trọng / bong bóng cạnh con trỏ (A.toast, docs/10 mục 22) */ /* perPage, perPageAdmin: số mục mỗi trang của danh sách dài ở app học viên / trang quản trị và Cổng Mentor (A.pager) */ /* beAn: đã đăng nhập thì ẩn nút bé ở góc, bé chỉ hiện khi có lời cần nhắn (tutor.js) */ /* greetPhone: trên điện thoại (dưới 600px) bé có tự hiện lời chào khi mở trang không; tắt thì chỉ hiện lời nhắn khi người học vừa làm gì đó (đúng, combo...) */
  /* Thanh toán: tài khoản nhận tiền và các cách thanh toán. id của cách thanh toán là mã hệ thống (bank, momo, zalopay, vnpay), không đổi */
  /* Tài khoản công ty, giám đốc ghi 28/12/2026. Trang Giá và thanh toán trên web lấy tên ngân hàng, số tài khoản từ đây khi đồng bộ */
  A.PAYMENT = {
    /* buyOn: học viên tự mua, đặt đơn, trả tiền trên app. Anh 30/12/2026: tạm tắt, mọi nút mua thành nút Liên hệ tư vấn viên (mở Zalo kèm gói đang chọn), giỏ hàng và màn thanh toán ẩn đi;
       mã của các màn đó giữ nguyên, bật lại ở admin › Bán hàng › Thanh toán là chạy như cũ. Đơn đã báo chuyển khoản, biên nhận, voucher 0đ không bị ảnh hưởng. Đọc bằng A.muaOn(); web đọc theo khi đồng bộ */
    buyOn: false,
    /* bankCode: mã ngân hàng VietQR (MB, VCB, TCB, ACB...). Đủ bankCode + accountNo + máy chủ và qrLive không tắt: QR quét được, đơn vào admin › Đơn chuyển khoản */
    bankName: 'Techcombank', bankCode: 'TCB', accountNo: '200088888', accountName: 'Công ty TNHH Dịch vụ Giáo dục The Tutors', refPrefix: 'TT', qrLive: true,
    /* Thời hạn hoàn tiền, đổi gói, bảo lưu: nguồn chung của app, trợ lý bé, web và 7 trang chính sách (A.hanV ở goal-calc.js) */
    hoanThang: 3, hoanNgay: 3, doiNgay: 7, doiBai: 3, luuNgay: 30,
    methods: [
      { id: 'bank', on: true, short: 'Chuyển khoản', name: 'Chuyển khoản ngân hàng (VietQR)', sub: 'Quét mã bằng app ngân hàng bất kỳ, số tiền và nội dung đã được điền sẵn', ic: 'bank' },
      /* ví điện tử chưa nối cổng: tắt (anh 22/12/2026 chốt chuyển khoản QR, nhân viên xác nhận) */
      { id: 'momo', on: false, short: 'MoMo', name: 'Ví MoMo', sub: 'Quét mã bằng ứng dụng MoMo', ic: 'wallet' },
      { id: 'zalopay', on: false, short: 'ZaloPay', name: 'ZaloPay', sub: 'Quét mã bằng ứng dụng ZaloPay hoặc Zalo', ic: 'wallet' },
      { id: 'vnpay', on: false, short: 'VNPay', name: 'VNPay', sub: 'QR VNPay, thẻ ATM nội địa hoặc thẻ quốc tế trên trang của VNPay', ic: 'card' }
    ]
  };
  /* Thông tin trung tâm (lấy từ ieltsthetutors.edu.vn, trang Giới thiệu, 12/12/2026; Zalo và hotline anh cập nhật 15/12/2026) */
  A.CONTACT = {
    techWho: '', /* người phụ trách kỹ thuật: giữ mật khẩu admin, nhận file xuất bản. Trống: trang quản trị ghi "người quản lý trung tâm" */
    company: 'Công ty TNHH Dịch vụ Giáo dục The Tutors', brand: 'The Tutors', hotline: '0907 345 178', zalo: '0359 253 864', hours: '9:00 đến 21:00, thứ Hai đến thứ Bảy' /* giờ làm việc của trung tâm (anh chốt 30/12/2026): chân trang app, web, câu giờ xác nhận đơn; khác giờ trực Mentor (MENTOR_ROOM.slots); trống thì app không ghi giờ */, email: 'meandyourstutor@gmail.com',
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
    title: 'Hỏi tư vấn trước',
    sub: 'Bạn chưa muốn chọn gói và cần hỏi thêm',
    intro: 'Bạn để lại số điện thoại, trung tâm sẽ nhắn Zalo tư vấn miễn phí.',
    notePh: 'Ví dụ: mình nên học mấy tháng, có cần Mentor không',
    ok: 'Gửi yêu cầu tư vấn',
    doneTitle: 'Đã gửi yêu cầu tư vấn',
    doneText: 'Trung tâm sẽ nhắn Zalo cho bạn trong giờ làm việc. Nếu không tìm thấy bạn trên Zalo, trung tâm sẽ gọi điện. Bạn cứ học tiếp nhé!',
    /* Tư vấn qua Zalo (anh 22/12/2026: "chỗ này bay qua zalo nhé, các chỗ cần tư vấn trước khác cũng như vậy, gửi kèm bản tóm tắt thứ học viên chọn"):
       mode 'zalo' = mọi nút tư vấn mở Zalo trung tâm, bản tóm tắt chép sẵn để dán; 'form' = hộp để lại số điện thoại như cũ. zalo trống = số Zalo ở Thông tin trung tâm */
    mode: 'zalo', zalo: '',
    /* Tin viết sẵn như người nhắn thật: zaloHi + câu hỏi (zaloAsk) + các câu kể (UI_TEXT zs..., zm..., zo...) + zaloEnd */
    zaloHi: 'Chào trung tâm,', zaloAsk: 'mình muốn hỏi về {chude}', zaloEnd: 'Trung tâm tư vấn giúp mình nhé.',
    zaloIntro: 'App viết sẵn tin nhắn. Bạn dán vào Zalo của trung tâm rồi gửi.',
    zaloBtn: 'Nhắn Zalo tư vấn',
    zaloToast: 'App đã chép tin nhắn. Bạn dán vào khung chat Zalo rồi gửi nhé.',
    zaloTitle: 'Nhắn tư vấn viên qua Zalo',
    zaloHowPc: 'Bạn bấm "Mở Zalo". Trong khung chat, bạn bấm vào ô nhập tin, nhấn {phim} để dán rồi gửi.',
    zaloHowMb: 'Bạn bấm "Mở Zalo". Trong khung chat, bạn nhấn giữ ô nhập tin, chọn Dán rồi gửi.',
    zaloOpen: 'Mở Zalo', zaloCopy: 'Chép lại'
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
    ['heroImg', 'Trang: hình minh họa ở khối đầu trang (đường dẫn ảnh, trống thì ẩn)', 'assets/mentor/hoi-mentor.webp'],
    ['pkBuy', 'Trang: nút mua thêm gói Mentor', 'Mua thêm'],
    ['roomsShow', 'Trang: dòng bấm mở các phòng khi ngoài giờ', 'Xem các phòng Mentor'],
    ['liveTitle', 'Trang: tiêu đề khu phòng và hàng chờ', 'Phòng Mentor lúc này'],
    ['stPaused', 'Giờ trực: nhãn khi tạm dừng', 'Tạm dừng'],
    ['stPausedText', 'Giờ trực: lời báo khi tạm dừng', 'Trung tâm đang tạm dừng gọi video với Mentor.'],
    ['stOn', 'Phòng Mentor: nhãn khi có phòng đang mở', 'Có phòng đang mở'],
    ['stOff', 'Phòng Mentor: nhãn khi chưa có phòng nào mở', 'Chưa có phòng nào mở'],
    ['stReopen', 'Phòng Mentor: dòng phụ khi chưa có phòng nào mở', 'Bạn nhắn câu hỏi trước nhé.'],
    ['stNone', 'Phòng Mentor: dòng phụ khi chưa có phòng nào mở, học viên không nhắn hỏi được (hết câu thử)', 'Khi có phòng mở, bạn xếp hàng được ngay.'],
    ['today', 'Chữ "hôm nay" sau giờ', 'hôm nay'],
    ['nextAt', 'Ca kế tiếp: {time}, {day} (dùng trong lời "Mentor trả lời...")', 'từ {time} {day}'],
    ['nextNow', 'Lời hẹn khi gửi câu hỏi trong giờ trực · {time} = giờ hết ca', 'trước {time} hôm nay'],
    ['nextNone', 'Ca kế tiếp: khi chưa có lịch', 'khi phòng mở lại'],
    ['rLiveTag', 'Phòng: nhãn khi phòng chưa mở', 'Chưa mở'],
    ['rDuty', 'Phòng: ai đang trực · {name} = tên Mentor đang trực', '{name} đang sẵn sàng'],
    ['loading', 'Màn chờ khi đang tải phòng Mentor từ máy chủ', 'Đang tải phòng Mentor…'],
    ['offT', 'Màn chờ khi chưa nối được máy chủ Mentor: dòng đậm', 'Chưa nối được với phòng Mentor'],
    ['offS', 'Màn chờ khi chưa nối được máy chủ Mentor: dòng phụ', 'Phòng Mentor phản hồi chậm. App tự thử lại, bạn chờ chút nhé.'],
    ['netOld', 'Mất mạng khi đang xem phòng Mentor', 'Mất kết nối, app đang nối lại. Số lượt chờ có thể chưa đúng.'],
    ['noteAns', 'Dòng báo trên khu phòng: có câu trả lời mới', 'Mentor đã trả lời câu hỏi của bạn'],
    ['noteAnsGo', 'Nút cạnh dòng báo có câu trả lời mới', 'Đọc câu trả lời'],
    ['noteLate', 'Dòng báo trên khu phòng: có câu hỏi trả lời trễ', 'Câu hỏi của bạn đang chờ lâu hơn hẹn'],
    ['noteLateGo', 'Nút cạnh dòng báo có câu hỏi chờ lâu hơn hẹn', 'Xem câu hỏi'],
    ['stDuty', 'Giờ trực: ai đang trực · {who} = tên Mentor (phòng)', '{who} đang sẵn sàng'],
    ['stLive', 'Phòng Mentor: dòng phụ khi có phòng đang mở', 'Bạn xếp hàng được ngay.'],
    ['rFree', 'Thẻ phòng: Mentor đang rảnh, chưa gặp ai (góc nhìn học viên, đừng ghi Đang trống: dễ hiểu là phòng không có thầy)', 'Mentor đang rảnh'],
    ['rOnline', 'Thẻ phòng: dòng dưới tên phòng khi phòng đang mở', 'Mentor đang sẵn sàng'],
    ['rEta', 'Thẻ phòng: nhãn ô giờ chờ', 'Thời gian chờ'],
    ['rEtaNow', 'Thẻ phòng: giờ chờ khi vào được ngay', 'Vào ngay'],
    ['rEtaMin', 'Thẻ phòng: giờ chờ · {n} phút', 'Khoảng {n} phút'],
    ['rPickL', 'Thẻ phòng: nhãn ô số người đang chờ riêng phòng này', 'Đang chờ phòng này'],
    ['rPickV', 'Thẻ phòng: số người đang chờ riêng phòng này · {n}', '{n} người'],
    ['rPickV0', 'Thẻ phòng: khi chưa ai chờ riêng phòng này', 'Chưa có ai'],
    ['rGo', 'Thẻ phòng: nút xếp hàng vào phòng này', 'Xếp hàng phòng này'],
    ['stBreak', 'Giờ trực: nhãn khi Mentor đang trực đều tạm nghỉ', 'Mentor đang tạm nghỉ'],
    ['stFix', 'Giờ trực: nhãn khi phòng Mentor đang lỗi, Mentor đang mở lại', 'Phòng đang mở lại'],
    ['stBreakS', 'Giờ trực: dòng phụ khi Mentor đang tạm nghỉ', 'Bạn cứ xếp hàng trước, Mentor quay lại sẽ gọi bạn.'],
    ['rPause', 'Thẻ phòng: Mentor đang giải lao (đi đâu đó một lát)', 'Mentor tạm nghỉ một lát, sẽ quay lại'],
    ['rEtaPause', 'Thẻ phòng: chờ dự kiến khi Mentor tạm nghỉ', 'Khi Mentor quay lại'],
    ['rClosed', 'Thẻ phòng: lời khi chưa có Mentor trực', 'Khi Mentor vào phòng, bạn xếp hàng để gọi video.'],
    ['qLabel', 'Thẻ hàng chờ: chữ dưới số người đang chờ', 'người đang chờ'],
    ['rCall', 'Phòng: nhãn đang mời người khác', 'Đang mời người kế tiếp'],
    ['rCallMe', 'Phòng: nhãn khi phòng đang mời chính bạn', 'Đến lượt bạn, mời bạn sẵn sàng'],
    ['rBusy', 'Phòng: nhãn đang hỗ trợ · {n} phút', 'Đang gặp học viên khác · còn {n} phút'],
    ['rBusyMe', 'Phòng: nhãn khi bạn đang trong phòng này', 'Bạn đang trong phòng'],
    ['rPick', 'Phòng: số người chọn phòng · {n}', '{n} người chọn phòng này'],
    ['rWait', 'Phòng: giờ chờ · {n} phút', 'chờ khoảng {n} phút'],
    ['rNow', 'Phòng: vào được ngay', 'vào được ngay'],
    ['qCount', 'Hàng chờ: số người · {n}', '{n} người đang chờ'],
    ['qHint', 'Thẻ hàng chờ: dòng giải thích hàng chờ chung', 'Khi tới lượt bạn, app sẽ đưa bạn vào phòng của Mentor đang rảnh.'],
    ['qClosed', 'Hàng chờ: chưa có Mentor trực', 'Hàng chờ mở khi Mentor vào phòng'],
    ['qAny', 'Hàng chờ: chọn phòng nào trống trước · {n}', '{n} người chọn Mentor nào rảnh trước'],
    ['qTurn', 'Hàng chờ: thời lượng lượt · {n}', 'Mỗi lượt tối đa {n} phút'],
    ['wAny', 'Chọn phòng: lựa chọn hàng chung', 'Mentor nào rảnh trước'],
    ['wLabel', 'Chọn phòng: nhãn', 'Chọn phòng'],
    ['wHint', 'Chọn phòng: gợi ý cạnh nhãn', '(muốn gặp Mentor nào thì bạn chọn phòng của Mentor đó)'],
    ['wAbout', 'Chọn phòng: giờ chờ · {n}', 'khoảng {n} phút'],
    ['wNow', 'Chọn phòng: vào ngay', 'vào ngay'],
    ['hJoin', 'Ô ghi câu hỏi: tiêu đề trong giờ trực', 'Ghi câu hỏi rồi xếp hàng'],
    ['hAsk', 'Ô ghi câu hỏi: tiêu đề ngoài giờ', 'Nhắn câu hỏi cho Mentor'],
    ['hEdit', 'Ô ghi câu hỏi: tiêu đề khi sửa', 'Sửa câu hỏi'],
    ['fSkill', 'Ô ghi câu hỏi: nhãn kỹ năng', 'Bạn cần hỏi về'],
    ['fText', 'Ô ghi câu hỏi: nhãn ô chữ (nhắn hỏi)', 'Câu hỏi của bạn'],
    ['fTextLive', 'Ô ghi câu hỏi: nhãn ô chữ khi xếp hàng gặp Zoom', 'Bạn muốn hỏi gì? (không bắt buộc, nhưng giúp Mentor chuẩn bị trước)'],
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
    ['qNone', 'Học viên: thay câu hỏi khi học viên xếp hàng không ghi câu hỏi (thẻ đang chờ, thẻ câu hỏi trong phòng)', 'Bạn chưa ghi câu hỏi. Bạn cứ hỏi trực tiếp khi vào phòng nhé.'],
    ['qNoneH', 'Học viên: thay câu hỏi trong lịch sử các lượt khi không ghi câu hỏi', 'Không ghi câu hỏi trước'],
    ['noQ', 'Nhãn phía mentor khi học viên không ghi câu hỏi (chữ phụ)', 'Không ghi câu hỏi trước'],
    ['pGoal', 'Hồ sơ học viên (Cổng Mentor): mục tiêu · {s} = kỳ thi và đầu ra', 'Mục tiêu {s}'],
    ['pGoal0', 'Hồ sơ học viên (Cổng Mentor): học viên chưa chọn đầu ra · {s} = kỳ thi', '{s}, chưa chọn mục tiêu'],
    ['pExam', 'Hồ sơ học viên (Cổng Mentor): ngày thi · {d} ngày · {n} số ngày còn lại', 'Thi {d}, còn {n} ngày'],
    ['pExam0', 'Hồ sơ học viên (Cổng Mentor): chưa đặt ngày thi', 'Chưa đặt ngày thi'],
    ['pPace', 'Hồ sơ học viên (Cổng Mentor): tốc độ học · {s}', 'Tốc độ {s}'],
    ['pNoCourse', 'Hồ sơ học viên (Cổng Mentor): chưa mua khóa nào', 'Chưa có khóa học nào'],
    ['pLast', 'Hồ sơ học viên (Cổng Mentor): bài học gần nhất · {s} = tên bài', 'Gần nhất: {s}'],
    ['pNoLesson', 'Hồ sơ học viên (Cổng Mentor): chưa học bài nào', 'Chưa học bài nào'],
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
    ['qxAsk', 'Ô câu hỏi thu gọn: câu hỏi học viên (khi chưa có Mentor trực)', 'Bạn đang vướng ở bài nào?'],
    ['qxHint', 'Ô câu hỏi thu gọn: dòng giải thích nhỏ', 'Bạn viết câu hỏi và đính kèm bài nếu cần. Mentor trả lời ngay ở trang này.'],
    ['qxBtn', 'Ô câu hỏi thu gọn: nút mở ô câu hỏi', 'Nhắn câu hỏi'],
    ['qxLive', 'Khi xếp hàng gặp Zoom: nút mở ô ghi trước câu hỏi', 'Ghi trước câu hỏi cho Mentor (không bắt buộc)'],
    ['fUnl', 'Ô ghi câu hỏi: đang có Mentor theo tuần, tháng · {goi} · {n} ngày', 'Bạn đang có {goi}, còn {n} ngày. Gọi video không tính lượt.'],
    ['fUnlDay', 'Ô ghi câu hỏi: vừa có gói tuần, tháng vừa còn ngày lẻ · {n} ngày · {ngay} hạn dùng', '{n} ngày mua theo ngày vẫn còn nguyên, dùng trước {ngay}.'],
    ['fUsed', 'Ô ghi câu hỏi: hôm nay đã trừ ngày · {n} ngày còn', 'Hôm nay bạn đã dùng 1 ngày Mentor, nên các lượt tiếp theo trong hôm nay không bị trừ thêm. Bạn còn {n} ngày.'],
    ['fFirst', 'Ô ghi câu hỏi: lượt đầu trong ngày · {n} ngày còn', 'Lượt vào phòng đầu tiên hôm nay sẽ trừ 1 ngày Mentor, các lượt sau trong hôm nay không trừ thêm. Bạn còn {n} ngày.'],
    ['fTrial', 'Ô ghi câu hỏi: nhắn hỏi dùng câu thử · {n}', 'Câu này dùng 1 câu hỏi thử miễn phí (còn {n}).'],
    ['fSave', 'Nút lưu khi sửa', 'Lưu câu hỏi'],
    ['fCancel', 'Nút hủy', 'Hủy'],
    ['fJoin', 'Nút xếp hàng', 'Xếp hàng'],
    ['fJoinAny', 'Nút xếp hàng: phần sau dấu chấm khi chưa chọn phòng riêng', 'phòng ngẫu nhiên'],
    ['fAsk', 'Nút nhắn câu hỏi cho Mentor', 'Gửi câu hỏi'],
    ['eSkill', 'Lỗi: chưa chọn kỹ năng', 'Bạn chọn kỹ năng cần hỏi nhé.'],
    ['eText', 'Lỗi: câu hỏi quá ngắn', 'Bạn viết câu hỏi rõ hơn một chút (ít nhất 10 ký tự) để Mentor chuẩn bị trước nhé.'],
    ['eShort', 'Lỗi: hộp hỏi nhanh quá ngắn', 'Bạn ghi thêm vài chữ về chỗ chưa hiểu để Mentor trả lời đúng ý nhé.'],
    ['tSaved', 'Báo: đã lưu câu hỏi trong hàng', 'Đã lưu câu hỏi, bạn vẫn giữ chỗ trong hàng'],
    ['tNotSent', 'Báo: câu hỏi chưa gửi được', 'Chưa gửi được. Câu hỏi của bạn vẫn còn trong ô nhập ở trang Hỏi Mentor. Bạn kiểm tra mạng rồi gửi lại nhé.'],
    ['tNotSent2', 'Báo: phần hỏi thêm, bổ sung chưa gửi được', 'Chưa gửi được. Bạn kiểm tra mạng rồi gửi lại nhé.'],
    ['tNotOff', 'Báo: chưa rút được câu hỏi', 'Chưa rút được câu này. Mentor có thể vừa trả lời, bạn xem lại nhé.'],
    ['tAsked', 'Báo: đã nhắn hỏi · {next}', 'Đã gửi câu hỏi. Mentor trả lời {next}'],
    ['tSent', 'Báo: đã gửi từ hộp hỏi nhanh', 'Đã gửi câu hỏi cho Mentor. Câu trả lời hiện ở trang Hỏi Mentor'],
    ['tQueued', 'Báo: đã xếp hàng', 'Bạn đã vào hàng chờ. Đến lượt, app sẽ gọi bạn'],
    ['tBig', 'Báo: tệp quá lớn · {s}', 'Tệp này nặng hơn 10 MB nên chưa đính kèm được: {s}'],
    ['nDone', 'Sau lượt: xong lượt · {room}, {time}', 'Xong lượt ở {room} lúc {time}.'],
    ['nDoneSes', 'Sau lượt: đã trừ ngày hôm nay', 'Bạn đã dùng 1 ngày Mentor cho hôm nay. Các lượt sau trong hôm nay không bị trừ thêm.'],
    ['nTime', 'Sau lượt: hết thời gian', 'Lượt kết thúc vì hết thời gian.'],
    ['nAgain', 'Sau lượt: mời hỏi tiếp', 'Nếu còn thắc mắc, bạn xếp hàng lại hoặc nhắn câu hỏi cho Mentor nhé.'],
    ['doneTitle', 'Popup khi Mentor kết thúc lượt: tiêu đề', 'Lượt gặp Mentor đã xong'],
    ['skipTitle', 'Popup khi lượt kết thúc không gặp được: tiêu đề', 'Lượt gặp Mentor đã kết thúc'],
    ['doneOk', 'Popup khi Mentor kết thúc lượt: nút', 'Đã hiểu'],
    ['tlAria', 'Phòng Mentor: tên vùng công cụ cạnh video (cho trình đọc màn hình)', 'Công cụ trong lượt'],
    ['tlQ', 'Phòng Mentor, cột công cụ: thẻ câu hỏi học viên đã ghi', 'Câu hỏi'],
    ['tlM', 'Phòng Mentor, cột công cụ: thẻ tài liệu, bài luyện Mentor gửi trong lượt', 'Từ Mentor'],
    ['tlNote', 'Phòng Mentor, cột công cụ: thẻ ghi chú riêng của học viên', 'Ghi chú'],
    ['tlNew', 'Phòng Mentor, cột công cụ: chú thích chấm đỏ khi Mentor vừa gửi', 'Mentor vừa gửi'],
    ['tlMEmpty', 'Phòng Mentor, thẻ Từ Mentor khi chưa có gì', 'Tài liệu và bài luyện Mentor gửi trong lúc gọi sẽ hiện ở đây. Lời dặn của Mentor hiện sau khi gọi xong.'],
    ['tlNotePh', 'Phòng Mentor, ô ghi chú riêng: chữ mờ gợi ý', 'Bạn ghi nhanh điều Mentor gợi ý ở đây. Chỉ bạn xem được ghi chú này, và có thể xem lại ở mục Lượt gặp Mentor bên dưới.'],
    ['tlSaved', 'Phòng Mentor, ô ghi chú riêng: đã lưu lên máy chủ', 'Đã lưu'],
    ['tlSaving', 'Phòng Mentor, ô ghi chú riêng: đang gửi lên máy chủ', 'Đang lưu…'],
    ['tlFail', 'Phòng Mentor, ô ghi chú riêng: chưa gửi được (mất mạng), app tự thử lại', 'Mạng đang trục trặc nên ghi chú tạm giữ trên máy này. App sẽ tự lưu lại sau.'],
    ['tlSavedLocal', 'Phòng Mentor, ô ghi chú riêng: bản demo chưa nối máy chủ', 'Đã lưu trên máy này'],
    ['tlNoteH', 'Lịch sử lượt: tiêu đề ghi chú riêng học viên tự ghi trong lượt', 'Ghi chú của bạn'],
    ['lostTitle', 'Popup khi lượt bị đóng lúc học viên đang mất kết nối (tắt tab, rớt mạng): tiêu đề', 'Lượt của bạn đã gặp sự cố'],
    ['lostTurn', 'Popup lượt gặp sự cố: lời giải thích', 'Kết nối bị gián đoạn nên cuộc gọi với Mentor đã kết thúc. Bạn xếp hàng lại nhé, câu hỏi cũ đã được điền sẵn.'],
    ['lostBtn', 'Popup lượt gặp sự cố: nút xếp hàng lại', 'Xếp hàng lại'],
    ['lostLater', 'Popup lượt gặp sự cố: nút để sau', 'Để sau'],
    ['lostNoJoin', 'Lượt gặp sự cố: báo khi bấm Xếp hàng lại mà lúc này chưa xếp hàng được (ngoài giờ, chưa có Mentor)', 'Lúc này chưa xếp hàng được. Câu hỏi cũ đã điền sẵn, bạn xếp hàng khi có phòng mở nhé.'],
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
    ['sayOpenRoom', 'Chuông gọi Mentor (chữ trên dải chuông; lần đầu phát câu gọi ghi âm, sau đó chuông mỗi 20 giây) khi có học viên chờ mà Mentor chưa vào phòng Mentor · {n} = số người chờ', 'Có {n} học viên đang chờ. Mời Mentor chuẩn bị, app đang mở phòng Mentor.'],
    ['sayResume', 'Chuông gọi Mentor (chữ trên dải chuông; lần đầu phát câu gọi ghi âm, sau đó chuông mỗi 20 giây) khi có học viên chờ mà Mentor đang giải lao · {n} = số người chờ', 'Có {n} học viên đang chờ. Mời Mentor chuẩn bị.'],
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
    ['nClosed', 'Phòng đóng trước khi tới lượt · {next} = lúc Mentor trả lời', 'Phòng đã đóng trước khi tới lượt bạn. App đã chuyển câu hỏi thành tin nhắn, Mentor trả lời {next}.'],
    ['nClosedNo', 'Phòng đóng trước khi tới lượt, học viên chưa ghi câu hỏi · {next} = lúc Mentor trả lời', 'Phòng đã đóng trước khi tới lượt bạn. Bạn nhắn câu hỏi, Mentor trả lời {next}.'],
    ['nBackOpen', 'Phòng đóng trước khi tới lượt, nay đã mở lại', 'Phòng Mentor đã mở lại, bạn xếp hàng lại được.'],
    ['wShut', 'Đang chờ mà phòng đã chọn hết ca, còn phòng khác mở · {room}', '{room} vừa đóng. Bạn vẫn giữ chỗ, và Mentor phòng khác sẽ mời bạn khi tới lượt.'],
    ['bShutGo', 'Phòng đã chọn hết ca: nút sang phòng khác · {room}', 'Chuyển sang {room}'],
    ['tShutGo', 'Thông báo sau khi chuyển vì phòng cũ hết ca · {room}', 'Đã chuyển sang {room}, bạn vẫn giữ chỗ cũ'],
    ['wlTitle', 'Đã xếp hàng: tiêu đề thẻ Phòng Mentor lúc này', 'Bạn đã xếp hàng'],
    ['wlAhead', 'Đã xếp hàng: nhãn ô số lượt trước mình', 'Còn trước bạn'],
    ['wlAheadV', 'Đã xếp hàng: số lượt trước mình · {n}', '{n} lượt'],
    ['wlAhead0', 'Đã xếp hàng: khi mình là người kế tiếp', 'Không còn ai'],
    ['wlEta', 'Đã xếp hàng: nhãn ô thời gian dự kiến', 'Dự kiến'],
    ['wlFix', 'Đã xếp hàng: phòng Mentor đang lỗi, Mentor đang mở lại', 'Mentor đang sửa phòng, bạn chờ thêm chút nhé. Chỗ của bạn vẫn được giữ.'],
    ['wlEtaFix', 'Đã xếp hàng: ô Dự kiến khi phòng Mentor đang lỗi', 'Chờ phòng mở lại'],
    ['wlEtaV', 'Đã xếp hàng: thời gian dự kiến · {n} phút', 'Khoảng {n} phút'],
    ['wlEta0', 'Đã xếp hàng: sắp tới lượt', 'Sắp tới lượt'],
    ['wlTip', 'Đã xếp hàng: lời dặn chờ', 'Bạn cứ để trang này mở và làm việc khác ở tab khác. Đến lượt, app sẽ gọi bạn, nên bạn nhớ bật loa nhé.'],
    ['wlTipM', 'Đã xếp hàng: lời dặn chờ trên điện thoại', 'Bạn để app mở và giữ màn hình sáng nhé. Đến lượt, app sẽ gọi bạn, nên bạn nhớ bật loa.'],
    ['wiTitle', 'Đang trong phòng: dòng trạng thái thay thẻ phòng', 'Bạn đang trong phòng'],
    ['wiWith', 'Đang trong phòng / đang được gọi: gặp ai, phòng nào · {who}, {room}', 'Gặp {who} · {room}'],
    ['wiLeft', 'Đang trong phòng: nhãn thời gian còn lại', 'Còn lại'],
    ['wcTitle', 'Đang được gọi: dòng trạng thái thay thẻ phòng', 'Đến lượt bạn'],
    ['wcTag', 'Đang được gọi: nhãn nhắc bấm vào phòng', 'Bấm Vào phòng'],
    ['wPos', 'Đang chờ: chữ trên số thứ tự', 'Bạn đứng thứ'],
    ['wEst', 'Đang chờ: giờ dự kiến · {time}, {n} phút', 'Dự kiến vào phòng khoảng {time}, còn chừng {n} phút'],
    ['wSoon', 'Đang chờ: sắp tới lượt', 'Sắp tới lượt bạn'],
    ['wBack', 'Đang chờ lại sau khi Mentor mất kết nối giữa lượt', 'Bạn vẫn đứng đầu hàng, và thời gian còn lại của lượt trước vẫn được giữ.'],
    ['wHow', 'Đang chờ: cách báo đến lượt · {s} giây, {n} lần', 'Đến lượt, app sẽ hiện thông báo lớn và đổ chuông. Bạn có {s} giây để bấm Vào phòng. Mentor gọi tối đa {n} lần.'],
    ['wLate', 'Đang chờ: có thể hết ca · {time}', 'Phòng đóng lúc {time} nên có thể chưa kịp tới lượt bạn. Khi đó, app sẽ chuyển câu hỏi thành tin nhắn và Mentor trả lời {next}.'],
    ['wRoom', 'Đang chờ: phòng đã chọn · {room}', 'Phòng: {room}'],
    ['wMoved', 'Đang chờ: đã đổi phòng', 'đã đổi phòng một lần'],
    ['bEditQ', 'Nút sửa câu hỏi khi đang chờ', 'Sửa câu hỏi'],
    ['bMove', 'Nút đổi phòng', 'Đổi phòng'],
    ['bLeave', 'Nút rời hàng chờ', 'Rời hàng chờ'],
    ['mvTitle', 'Đổi phòng: tiêu đề', 'Đổi phòng?'],
    ['mvText', 'Đổi phòng: giải thích', 'Bạn chỉ đổi phòng được một lần. Khi đổi, bạn sẽ xếp cuối hàng của phòng mới.'],
    ['mvKeep', 'Đổi phòng: nút giữ', 'Giữ phòng cũ'],
    ['tMoved', 'Báo: đã đổi phòng · {room}', 'Đã đổi sang {room}, bạn xếp cuối hàng phòng này'],
    ['lvTitle', 'Rời hàng: tiêu đề', 'Rời hàng chờ?'],
    ['lvText', 'Rời hàng: giải thích', 'Bạn sẽ mất chỗ hiện tại. Nếu muốn gặp Mentor sau đó, bạn phải xếp hàng lại từ cuối.'],
    ['lvOk', 'Rời hàng: nút đồng ý', 'Rời hàng'],
    ['stay', 'Nút ở lại', 'Ở lại'],
    ['cEyebrow', 'Đến lượt: dòng nhỏ · {n}/{m} lần gọi', 'Đến lượt bạn · lần gọi {n}/{m}'],
    ['cTitle', 'Đến lượt: tiêu đề · {room}', 'Mentor đang chờ bạn ở {room}'],
    ['cText', 'Đến lượt: giải thích · {s} giây đếm ngược, {n} lần gọi', 'Bạn bấm Vào phòng trong {s} giây nhé. Nếu bạn chưa vào kịp, Mentor sẽ gọi lại. Sau {n} lần gọi, lượt được chuyển cho người kế tiếp.'],
    ['cEnter', 'Nút vào phòng Mentor', 'Vào phòng Mentor'],
    ['cOpening', 'Nút vào phòng khi đang mở', 'Đang mở phòng…'],
    ['qSent', 'Thẻ câu hỏi đã gửi: dòng nhỏ', 'Câu hỏi bạn đã gửi'],
    ['tEntering', 'Đồng hồ lượt: đang vào', 'Đang vào phòng…'],
    ['tPauseM', 'Đồng hồ lượt: Mentor đang mất kết nối ({s} = thời gian còn lại)', 'Mentor đang kết nối lại, thời gian của bạn được giữ nguyên (còn {s})'],
    ['tPauseS', 'Đồng hồ lượt: học viên chưa ở trong phòng ({s} = thời gian còn lại)', 'Đồng hồ tạm dừng khi bạn chưa ở trong phòng (còn {s})'],
    ['backTitle', 'Mentor mất kết nối lâu: tiêu đề hộp báo', 'Bạn được giữ chỗ đầu hàng'],
    ['backText', 'Mentor mất kết nối lâu hoặc phòng đóng giữa lượt: nội dung hộp báo', 'Mentor vừa mất kết nối nên lượt của bạn tạm dừng. Bạn vẫn đứng đầu hàng và thời gian còn lại vẫn được giữ. Khi có Mentor rảnh, app sẽ gọi bạn trước. Bạn không bị trừ thêm ngày.'],
    ['backOk', 'Mentor mất kết nối lâu: nút đóng hộp báo', 'Đã hiểu'],
    ['tHeld', 'Đồng hồ lượt: học viên đang ở phòng chờ Zoom, Mentor chưa cho vào', 'Đang chờ Mentor cho vào'],
    ['zConn', 'Khung phòng Mentor: lời nhắn khi đang kết nối (chưa tính giờ)', 'Đang kết nối vào phòng Mentor… Thời gian chỉ bắt đầu tính khi bạn đã thấy hình trong phòng.'],
    ['zNoVid', 'Lỗi: đã vào phòng nhưng khung hình không hiện (mã lỗi hiện kèm)', 'khung hình chưa hiện'],
    ['zSound', 'Khung Zoom: dải nhắc bật tiếng (iPhone, iPad và máy chưa kết nối âm thanh)', 'Bạn chưa nghe được tiếng trong phòng. Bấm Bật âm thanh để nghe và nói nhé.'],
    ['zSoundBtn', 'Khung Zoom: nút bật âm thanh', 'Bật âm thanh'],
    ['mpLoading', 'Cổng Mentor, màn đăng nhập: chữ khi đang mở cổng', 'Đang mở cổng…'],
    ['mpUserLabel', 'Cổng Mentor, màn đăng nhập: nhãn ô tên đăng nhập (số điện thoại)', 'Tên đăng nhập'],
    ['mpPassLabel', 'Cổng Mentor, màn đăng nhập: nhãn ô mật khẩu', 'Mật khẩu'],
    ['mpMaCu', 'Cổng Mentor, màn đăng nhập: báo khi ô tên đăng nhập không phải số điện thoại', 'Tên đăng nhập là số điện thoại, đủ 10 số. Đang dùng mã Mentor cũ thì bạn để trống ô này.'],
    ['mpPassNote', 'Cổng Mentor, màn đăng nhập: dòng nhỏ dưới nút', 'Chưa có tài khoản hoặc quên mật khẩu thì bạn nhờ người quản lý cấp ở trang Nhân viên. Đang dùng mã Mentor cũ: bạn để trống tên đăng nhập, dán mã vào ô mật khẩu.'],
    ['mpTokBtn', 'Cổng Mentor, màn đăng nhập: nút vào cổng', 'Đăng nhập'],
    ['mpTokHint', 'Cổng Mentor, màn đăng nhập: dòng gợi ý mã dùng thử, {token} = mã đặt ở Tài khoản Mentor, bấm vào mã là tự điền ô (tắt mã ở đó hoặc để trống dòng này = ẩn)', 'Mã dùng thử: {token}'],
    ['mpTokShort', 'Cổng Mentor, màn đăng nhập: báo khi mã quá ngắn', 'Mã có ít nhất 8 ký tự. Bạn nhập đúng như quản trị đã gửi nhé.'],
    ['mpTokBad', 'Cổng Mentor, màn đăng nhập: báo khi mã sai hoặc đã đổi', 'Mã không đúng, hoặc quản trị đã đổi mã. Bạn hỏi quản trị để lấy mã mới nhé.'],
    ['mpTokLocked', 'Cổng Mentor: báo khi bị quản trị tạm khóa hoặc đổi mã giữa ca', 'Quản trị đã tạm khóa tài khoản hoặc đổi mã của bạn nên ca trực đã dừng. Nếu cần vào lại, bạn liên hệ quản trị nhé.'],
    ['mpSrvWait', 'Cổng Mentor: chữ khi đang kiểm tra máy chủ hàng chờ', 'Đang kiểm tra máy chủ…'],
    ['mpDraft', 'Cổng Mentor: dòng nhỏ cạnh ô ghi chú, câu trả lời có nháp chưa gửi', 'Nháp đã lưu trên máy này'],
    ['mpNavBadge', 'Cổng Mentor: chú thích khi rê chuột vào số đỏ trên mục Điều hành buổi ({w}: học viên đang chờ, {a}: tin nhắn chưa trả lời)', '{w} học viên đang chờ phòng bạn, {a} tin nhắn chưa trả lời'],
    ['mqDockBackS', 'Cổng Mentor, Điều hành buổi: nút trên thanh kéo của khung video nổi, về khung video', 'Về khung'],
    ['mqDockMove', 'Cổng Mentor, Điều hành buổi: gợi ý khi rê chuột vào thanh trên của khung video nổi', 'Kéo thanh này để di chuyển khung video (bàn phím: mũi tên để dời, + và - để đổi cỡ)'],
    ['mqDockSize', 'Cổng Mentor, Điều hành buổi: gợi ý khi rê chuột vào góc, cạnh của khung video nổi', 'Kéo góc hoặc cạnh để phóng to, thu nhỏ khung video'],
    ['mqDockBack', 'Cổng Mentor, Điều hành buổi: gợi ý trên khung video nhỏ ở góc khi cuộn xa', 'Bấm để về khung video'],
    ['mpNoZoom', 'Cổng Mentor: báo khi chưa phòng nào nối Zoom nên chưa vào trực được', 'Chưa có phòng nào nối với Zoom nên bạn chưa vào trực được. Bạn báo quản trị giúp nhé.'],
    ['mpNoZoomQt', 'Trang quản trị: báo khi chưa phòng nào nối Zoom', 'Bạn nối Zoom cho ít nhất một phòng thì Mentor mới vào trực được và học viên mới xếp hàng được.'],
    ['mpFullShort', 'Cổng Mentor, Điều hành buổi: báo ngắn khi mọi phòng đã có Mentor trực', 'Tất cả các phòng đã đủ người trực. Bạn thử lại sau nhé.'],
    ['zHeld', 'Khung Zoom: lời nhắn khi học viên đang ở phòng chờ', 'Mentor sẽ cho bạn vào phòng trong giây lát. Bạn cứ để trang này mở nhé. Thời gian chỉ bắt đầu tính khi bạn đã vào phòng.'],
    ['tLeft', 'Đồng hồ lượt: còn lại · {s}', 'Còn {s}'],
    ['tWarn', 'Báo: sắp hết lượt · {n} phút', 'Còn {n} phút nữa là hết lượt, bạn hỏi nốt ý chính nhé'],
    ['zEnd', 'Phòng Zoom trong trang: nút rời', 'Rời phòng, xong lượt'],
    ['zLinkEyebrow', 'Zoom chưa mở trong trang (đang trong lượt): dòng nhỏ · {room}', 'Đang trong lượt · {room}'],
    ['zLinkTitle', 'Zoom chưa mở trong trang (đang trong lượt): tiêu đề', 'Vào lại phòng Mentor để tiếp tục'],
    ['zLinkText', 'Zoom chưa mở trong trang (đang trong lượt): giải thích', 'Bạn bấm Vào lại phòng để gặp lại Mentor ngay ở trang này. Vào lại trong cùng lượt thì không bị trừ thêm ngày.'],
    ['zErr', 'Lỗi mở Zoom trong trang: lời báo', 'Chưa mở được phòng Mentor. Bạn bấm Thử lại nhé, lượt của bạn vẫn được giữ.'],
    ['zErrTip', 'Lỗi mở Zoom trong trang: gợi ý cách xử lý', 'Nếu vẫn chưa được, bạn dùng Chrome hoặc Safari bản mới, tắt trình chặn quảng cáo cho trang này rồi thử lại nhé.'],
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
    ['tNoZoom', 'Báo: chưa mở được phòng Zoom', 'Chưa mở được phòng Mentor vì trung tâm chưa kết nối phòng này. Bạn báo trung tâm giúp nhé'],
    ['tZoomLink', 'Báo: chưa mở được Zoom trong trang', 'Chưa mở được phòng Mentor. Bạn bấm Thử lại nhé, lượt của bạn vẫn được giữ'],
    ['tZoomCode', 'Báo: mã lỗi Zoom kèm theo · {code}', 'mã lỗi {code}'],
    ['tZoomWait', 'Báo: phòng Zoom chưa bắt đầu (Mentor chưa mở phòng)', 'Mentor chưa sẵn sàng trong phòng. Bạn chờ một chút rồi bấm Vào phòng lại nhé, lượt của bạn vẫn được giữ.'],
    ['endTitle', 'Kết thúc lượt: tiêu đề', 'Rời phòng và kết thúc lượt?'],
    ['endText', 'Kết thúc lượt: giải thích', 'Lượt này sẽ kết thúc và Mentor mời người kế tiếp. Nếu còn thắc mắc, bạn có thể xếp hàng lại.'],
    ['endOk', 'Kết thúc lượt: nút đồng ý', 'Kết thúc lượt'],
    ['guardIn', 'Rời trang khi đang trong phòng', 'Bạn đang gọi với Mentor. Nếu rời trang này, khung gọi sẽ đóng nhưng thời gian vẫn tiếp tục tính.'],
    ['hzTry', 'Chưa có gói, còn câu hỏi thử: câu to ({n} số câu)', 'Hỏi thử {n} câu miễn phí'],
    ['hzTryS', 'Chưa có gói, còn câu hỏi thử: dòng phụ', 'Mentor đọc và trả lời ngay trong app.'],
    ['hzTryOff', 'Chưa có gói, ngoài giờ trực: dòng phụ ({next} giờ mở lại)', 'Bạn gửi trước, Mentor đọc và trả lời trong app {next}.'],
    ['hanTitle', 'Còn ngày mà gói app hết hạn: tiêu đề ({n} = số ngày)', 'Bạn còn {n} ngày Mentor'],
    ['hanText', 'Còn ngày mà gói app hết hạn: dòng dưới ({han} = hạn dùng ngày Mentor)', 'Gói app của bạn đã hết hạn. Gia hạn app là dùng tiếp được, trong {han} tháng kể từ lúc mua.'],
    ['hanTextM', 'Còn gói Mentor theo tháng mà gói app hết hạn: dòng dưới', 'Gói app của bạn đã hết hạn. Gia hạn app là dùng tiếp được, tới hết hạn gói Mentor.'],
    ['hanBtn', 'Còn ngày mà gói app hết hạn: nút', 'Gia hạn app'],
    ['hanText0', 'Còn ngày mà chưa từng có gói app: dòng dưới', 'Ngày Mentor dùng cùng gói app. Bạn có gói app là vào phòng được.'],
    ['hanBtn0', 'Còn ngày mà chưa từng có gói app: nút', 'Chọn lộ trình'],
    ['nrOver', 'Đã dùng hết gói hoặc hết hạn: tiêu đề', 'Gói Mentor của bạn đã hết'],
    ['nrTitle', 'Chưa có gói: tiêu đề', 'Hỏi Mentor dành cho học viên có gói Mentor'],
    ['nrNone', 'Chưa có gói: giải thích', 'Bạn chưa có gói Mentor còn hạn, hoặc đã dùng hết ngày Mentor.'],
    ['nrHow', 'Chưa có gói: cách có gói ({han} = hạn dùng ngày Mentor, tự lấy theo cài đặt)', 'Đang có gói app thì bạn mua thêm Mentor theo ngày hoặc theo tháng. Mua theo ngày thì hôm nào vào phòng mới trừ, dùng trong {han} tháng. Gói nào cũng nhắn hỏi được, không tính lượt.'],
    ['nrFree', 'Chưa có gói: còn câu thử · {n}', 'Bạn được gửi miễn phí {n} tin nhắn hỏi Mentor, tính cả câu hỏi thêm, để xem Mentor trả lời thế nào.'],
    ['nrFreeOut', 'Chưa có gói: hết câu thử', 'Bạn đã dùng hết câu hỏi thử miễn phí.'],
    ['nrPend', 'Có Mentor chưa bắt đầu · {n} tháng', 'Bạn có Mentor {n} tháng chưa bắt đầu. Bấm Bắt đầu Mentor để dùng ngay.'],
    ['grTitle', 'Chỉ có ngày được tặng, ngoài giờ: tiêu đề', 'Ngày Mentor được tặng dùng để gọi video'],
    ['grText', 'Chỉ có ngày được tặng, ngoài giờ: giải thích · {n} ngày', 'Bạn được tặng {n} ngày để gọi video khi có phòng mở. Khi chưa có phòng, bạn dùng các câu hỏi thử miễn phí để nhắn Mentor, hoặc mua Mentor theo ngày, theo tháng để nhắn hỏi thoải mái.'],
    ['bTry', 'Nút gửi câu hỏi thử', 'Gửi câu hỏi thử'],
    ['bShop', 'Nút chọn gói', 'Chọn gói Mentor'],
    ['bStart', 'Nút bắt đầu Mentor', 'Bắt đầu Mentor'],
    ['pausedMain', 'Tạm dừng: lời mời nhắn hỏi · {btn} = chữ nút hỏi trong bài', 'Phần gọi video với Mentor đang tạm dừng. Bạn vẫn nhắn hỏi được bằng cách bấm {btn} ngay trong bài học.'],
    ['qBtnS', 'Nút hỏi trong bài: chữ ngắn trên điện thoại', 'Hỏi Mentor'],
    ['selfTitle', 'Cuối bài học: tiêu đề ô hỏi Mentor', 'Bạn còn chỗ nào chưa hiểu?'],
    ['selfText', 'Cuối bài học: lời mời hỏi · {btn} = chữ nút hỏi trong bài', 'Nếu đọc lại giải thích và làm lại câu sai mà vẫn vướng, bạn hỏi Mentor nhé. Muốn hỏi về một câu, bạn bấm {btn} ngay trên câu đó. Muốn hỏi chung về cả bài học, bạn bấm nút bên dưới.'],
    ['selfBtn', 'Cuối bài học: nút hỏi về bài học', 'Hỏi Mentor về bài này'],
    ['aBadge', 'Hộp hỏi nhanh: nhãn trên đầu', 'Hỏi Mentor'],
    ['aPend', 'Hộp hỏi nhanh: có Mentor chưa bắt đầu · {n} tháng', 'Bạn có Mentor {n} tháng chưa bắt đầu. Bấm Bắt đầu Mentor để hỏi ngay.'],
    ['aGift', 'Hộp hỏi nhanh: chỉ còn ngày được tặng', 'Ngày Mentor được tặng dùng để gọi video khi Mentor sẵn sàng. Muốn nhắn hỏi thoải mái, bạn mua Mentor theo ngày hoặc theo tháng.'],
    ['aFree', 'Hộp hỏi nhanh: còn câu thử · {n}', 'Bạn được gửi miễn phí {n} tin nhắn hỏi Mentor.'],
    ['aFreeOut', 'Hộp hỏi nhanh: hết câu thử', 'Bạn đã dùng hết câu hỏi thử miễn phí.'],
    ['aUnl', 'Hộp hỏi nhanh: đang có Mentor theo tuần, tháng · {goi} · {n} ngày', 'Bạn đang có {goi}, còn {n} ngày.'],
    ['aSes', 'Hộp hỏi nhanh: còn ngày · {n}', 'Bạn còn {n} ngày Mentor. Nhắn hỏi thì không bị trừ. Hôm nào gọi video thì trừ 1 ngày, dù bạn vào phòng mấy lượt.'],
    ['aGiftUse', 'Hộp hỏi nhanh: ngày được tặng · {n}', 'Bạn còn {n} ngày Mentor được tặng. Hôm nào vào phòng Mentor thì mới trừ.'],
    ['aQueued', 'Hộp hỏi nhanh: đang trong hàng chờ', 'Bạn đang trong hàng chờ gọi video, nên câu này sẽ được gửi dưới dạng tin nhắn.'],
    ['aOff', 'Hộp hỏi nhanh: ngoài giờ · {next}', 'Hiện chưa có phòng Mentor nào mở. Mentor sẽ nhắn trả lời {next}.'],
    ['bSend', 'Hộp hỏi nhanh: nút gửi', 'Gửi câu hỏi'],
    ['bTrial', 'Hộp hỏi nhanh: nút gửi thử', 'Gửi thử miễn phí'],
    ['bZoom', 'Hộp hỏi nhanh: nút xếp hàng Zoom', 'Xếp hàng gọi video'],
    ['pTitle', 'Mentor mua kèm gói cũ, chưa bắt đầu: tiêu đề', 'Bắt đầu gói Mentor trước?'],
    ['pText', 'Mentor mua kèm gói cũ, chưa bắt đầu: giải thích · {n} tháng', 'Bạn có gói Mentor {n} tháng nhưng chưa bắt đầu dùng. Nếu bắt đầu ngay, lượt gọi video này không bị trừ vào ngày được tặng.'],
    ['pOk', 'Mentor mua kèm gói cũ, chưa bắt đầu: nút bắt đầu', 'Bắt đầu Mentor rồi xếp hàng'],
    ['pGift', 'Mentor mua kèm gói cũ, chưa bắt đầu: nút dùng ngày được tặng', 'Dùng ngày được tặng'],
    ['kEdit', 'Sửa câu hỏi đã gửi: tiêu đề', 'Sửa câu hỏi'],
    ['kEditOk', 'Sửa câu hỏi đã gửi: nút lưu', 'Lưu'],
    ['kAdd', 'Bổ sung: tiêu đề', 'Bổ sung câu hỏi'],
    ['kAddOk', 'Bổ sung: nút gửi', 'Gửi bổ sung'],
    ['kMore', 'Hỏi thêm: tiêu đề', 'Hỏi thêm Mentor'],
    ['kMoreOk', 'Hỏi thêm: nút gửi', 'Gửi câu hỏi thêm'],
    ['kMoreTrial', 'Hỏi thêm khi chưa có gói · {n} câu thử còn', 'Câu hỏi thêm này dùng 1 câu hỏi thử miễn phí (còn {n}).'],
    ['kMoreOut', 'Hỏi thêm khi hết câu thử', 'Bạn đã dùng hết câu hỏi thử miễn phí. Mua gói Mentor để hỏi thêm.'],
    ['kAttach', 'Nút đính kèm', 'Đính kèm'],
    ['tEdited', 'Báo: đã sửa', 'Đã sửa. Mentor sẽ thấy câu hỏi có ghi Đã sửa'],
    ['tShort', 'Báo: câu hỏi quá ngắn', 'Bạn viết ít nhất vài chữ nhé'],
    ['tAdded', 'Báo: đã bổ sung', 'Đã gửi phần bổ sung'],
    ['tMore', 'Báo: đã hỏi thêm', 'Đã gửi. Câu hỏi thêm nằm ngay dưới câu trả lời của Mentor'],
    ['offTitle', 'Rút lại: tiêu đề', 'Rút lại câu hỏi?'],
    ['offMore', 'Rút lại câu hỏi thêm', 'Câu hỏi thêm này sẽ bị bỏ, còn phần Mentor đã trả lời vẫn được giữ.'],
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
    ['hPrev', 'Cổng Mentor › Học viên đã gặp: nút trang mới hơn', 'Mới hơn'],
    ['hNext', 'Cổng Mentor › Học viên đã gặp: nút trang cũ hơn', 'Cũ hơn'],
    ['hEmpty', 'Lịch sử: khi trống', 'Bạn chưa có câu hỏi nào.'],
    ['sAns', 'Lịch sử: nhãn đã trả lời', 'Đã trả lời'],
    ['sOff', 'Lịch sử: nhãn đã rút lại', 'Đã rút lại'],
    ['sNew', 'Lịch sử: nhãn chờ trả lời', 'Chờ trả lời'],
    ['aWhen', 'Lịch sử: khi nào được trả lời · {next}', 'Mentor trả lời {next}'],
    ['hSent', 'Lịch sử: giờ gửi · {time}', 'Gửi {time}'],
    ['hFromQ', 'Lịch sử: chuyển từ hàng chờ', 'chuyển từ hàng chờ khi phòng đóng'],
    ['hFromNote', 'Lịch sử: chuyển từ ghi chú cũ', 'chuyển từ ghi chú cuối bài học cũ'],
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
    ['mOnDuty', 'Cổng Mentor: dòng "Bạn đang trực." khi phòng đang chờ học viên', 'Bạn cứ để trang này mở và có thể làm việc khác ở tab khác. Khi có học viên vào hàng, app sẽ đổ chuông và tự mở phòng Mentor. Nếu bạn đóng trang quá 3 phút, ca sẽ tự kết thúc. Nếu mất mạng quá 3 phút, phòng tạm đóng cho tới khi có mạng lại.'],
    ['mEndSoon', 'Cổng Mentor: báo trước khi hết giờ trực · {n} = số phút còn lại, {time} = giờ hết ca, {cut} = giờ nhận lượt cuối, {wait} = câu số người chờ (để trống nếu không ai chờ)', 'Còn {n} phút nữa là hết giờ trực ({time}). Học viên được vào hàng chờ đến {cut}{wait}.'],
    ['mEndSoonX', 'Cổng Mentor: báo trước khi hết giờ trực, khi đã qua giờ nhận lượt cuối · {n}, {time}, {wait} như dòng trên', 'Còn {n} phút nữa là hết giờ trực ({time}). App đã ngừng nhận thêm người vào hàng chờ{wait}.'],
    ['mEndInTurn', 'Cổng Mentor: báo khi đã hết giờ trực mà đang trong lượt với học viên · {time} = giờ hết ca', 'Đã hết giờ trực ({time}). Bạn cứ hỗ trợ xong học viên này rồi hãy kết thúc ca nhé.'],
    ['mEndEmpty0', 'Cổng Mentor: báo khi đã hết giờ trực, không còn ai chờ và đã tắt tự kết thúc (số phút rảnh = 0) · {time} = giờ hết ca', 'Đã hết giờ trực ({time}) và không còn ai chờ. Bạn bấm Kết thúc ca để nghỉ nhé.'],
    ['mKeepDone', 'Cổng Mentor: báo sau khi bấm Vẫn trực', 'Đã giữ ca. 30 phút nữa app mới hỏi lại.'],
    ['mAutoYou', 'Cổng Mentor: chữ thay cho {who} khi đúng Mentor đang xem', 'bạn'],
    ['mEndWait', 'Cổng Mentor: phần "{wait}" trong các báo hết ca · {n} = số học viên đang chờ', ', đang có {n} học viên chờ'],
    ['mEndNow', 'Cổng Mentor: báo khi đã hết giờ trực mà còn người chờ · {time} = giờ hết ca, {n} = số người chờ', 'Đã hết giờ trực ({time}) nhưng còn {n} học viên đang chờ. Bạn có thể gặp nốt hoặc bấm Kết thúc ca. Khi đó, người còn chờ được chuyển sang Mentor khác hoặc sang hỏi qua tin nhắn.'],
    ['mEndEmpty', 'Cổng Mentor: báo khi đã hết giờ trực và không còn ai chờ · {time} = giờ hết ca, {m} = số phút rảnh thì tự kết thúc', 'Đã hết giờ trực ({time}) và không còn ai chờ. Bạn bấm Kết thúc ca để nghỉ nhé. Nếu phòng rảnh {m} phút, app sẽ tự kết thúc ca.'],
    ['mEndAskT', 'Cổng Mentor: hỏi lại khi bấm Kết thúc ca mà còn người', 'Kết thúc ca bây giờ?'],
    ['mEndAskN', 'Hỏi lại khi kết thúc ca: số người chờ · {n}', 'Còn {n} học viên đang chờ bạn.'],
    ['mEndAskIn', 'Hỏi lại khi kết thúc ca: đang trong lượt · {name}', '{name} đang trong lượt với bạn và sẽ phải rời phòng.'],
    ['mEndAskOther', 'Hỏi lại khi kết thúc ca: còn phòng khác đang mở', 'Học viên vẫn giữ chỗ và chờ Mentor ở phòng khác.'],
    ['mEndAskMsg', 'Hỏi lại khi kết thúc ca: không còn phòng nào mở', 'Không còn phòng nào mở nên họ chưa gặp được Mentor trong ca này. Câu hỏi sẽ thành tin nhắn để trả lời sau.'],
    ['mEndAsk0', 'Hỏi lại khi kết thúc ca: không có ai chờ', 'Phòng sẽ đóng với học viên. Muốn trực lại, bạn bấm Vào trực.'],
    ['mEndAskNo', 'Hỏi lại khi kết thúc ca: không còn phòng nào mở, người chờ chưa viết câu hỏi', 'Không còn phòng nào mở nên họ chưa gặp được Mentor trong ca này. Họ chưa viết câu hỏi nên app sẽ mời họ viết để bạn trả lời sau.'],
    ['mEndAskMix', 'Hỏi lại khi kết thúc ca: không còn phòng nào mở, có người đã viết câu hỏi, có người chưa', 'Không còn phòng nào mở nên họ chưa gặp được Mentor trong ca này. Câu hỏi đã viết sẽ thành tin nhắn để trả lời sau. Ai chưa viết thì app mời viết.'],
    ['mByeT', 'Cổng Mentor, màn Sẵn sàng vào trực: dòng tổng kết sau khi kết thúc ca · {time} = giờ kết thúc', 'Đã kết thúc ca lúc {time}'],
    ['mByeMet', 'Tổng kết ca: số lượt đã gặp hôm nay · {n}', 'Hôm nay bạn đã gặp {n} lượt học viên.'],
    ['mByeMet0', 'Tổng kết ca: hôm nay chưa gặp lượt nào', 'Hôm nay chưa có lượt gặp nào.'],
    ['mByeInv', 'Tổng kết ca: người chờ chưa viết câu hỏi, app mời viết · {n}', '{n} học viên đang chờ được mời viết câu hỏi để bạn trả lời sau.'],
    ['mByeAsk', 'Tổng kết ca: câu hỏi của người chờ thành tin nhắn · {n}', '{n} câu hỏi của người đang chờ đã thành tin nhắn để bạn trả lời sau.'],
    ['mByeKeep', 'Tổng kết ca: người chờ chuyển sang phòng khác · {n}', '{n} học viên giữ chỗ và chờ Mentor ở phòng khác.'],
    ['mByeShare', 'Tổng kết ca: nhắc người dùng máy chung (để trống là ẩn)', 'Dùng máy chung thì bạn nhớ bấm Đăng xuất.'],
    ['mEndStay', 'Hỏi lại khi kết thúc ca: nút ở lại', 'Ở lại trực'],
    ['mEndBtn', 'Cổng Mentor: nút trên các báo hết ca', 'Kết thúc ca'],
    ['mIdleEnd', 'Cổng Mentor: đếm ngược trước khi tự kết thúc ca (hết giờ, phòng rảnh) · {s} = số giây', 'Ca sẽ tự kết thúc sau {s} giây vì đã hết giờ trực và không còn ai chờ.'],
    ['mIdleKeep', 'Cổng Mentor: nút giữ ca trên báo đếm ngược', 'Vẫn trực'],
    ['mAutoConn', 'Cổng Mentor, màn đăng nhập, Tổng quan, Vào trực: ca tự kết thúc vì đóng trang hoặc mất kết nối · {time} = giờ, {who} = "bạn" hoặc tên Mentor (màn đăng nhập)', 'Ca trực của {who} đã tự kết thúc lúc {time} vì trang Điều hành bị đóng hoặc mất kết nối quá 3 phút. Học viên đang chờ lúc đó (nếu có) đã được chuyển sang Mentor khác hoặc sang hỏi qua tin nhắn.'],
    ['mOffHrs', 'Cổng Mentor, Tổng quan và Vào trực: chưa tới giờ trực chung · {next} = giờ trực kế tiếp', 'Đang ngoài giờ trực chung nên có thể chưa ai vào hỏi. Giờ trực chung mở {next}.'],
    ['mAutoIdle', 'Cổng Mentor, thông báo lúc tự kết thúc và màn đăng nhập, Tổng quan, Vào trực: ca tự kết thúc vì hết giờ và không ai chờ · {time} = giờ, {who} = "bạn" hoặc tên Mentor', 'Ca trực của {who} đã tự kết thúc lúc {time} vì hết giờ trực và không còn ai chờ.'],
    ['cAgree', 'Ô đồng ý (luật bảo vệ dữ liệu cá nhân): hiện lần đầu gửi câu hỏi hoặc xếp hàng gặp Mentor, ngay trên nút', 'Mình đồng ý chia sẻ tên, câu hỏi, tệp đính kèm, mục tiêu, ngày thi và kết quả học với Mentor của The Tutors để được hỗ trợ.'],
    ['cPolicy', 'Ô đồng ý: chữ của liên kết chính sách', 'Xem chính sách'],
    ['cPolicyUrl', 'Ô đồng ý: địa chỉ trang chính sách bảo mật', 'https://thetutors.edu.vn/chinh-sach-bao-mat/'],
    ['cWhen', 'Hỏi Mentor hoạt động thế nào: dòng cho biết đã đồng ý chia sẻ · {d} = ngày đồng ý', 'Bạn đã đồng ý chia sẻ thông tin với Mentor từ {d}.'],
    ['cOff', 'Nút rút đồng ý chia sẻ với Mentor', 'Rút đồng ý'],
    ['cOffDone', 'Báo sau khi rút đồng ý', 'Bạn đã rút đồng ý. Lần sau gửi câu hỏi, app sẽ hỏi lại bạn.'],
    ['cNeed', 'Ô đồng ý: nhắc khi bấm gửi mà chưa tích', 'Bạn tích ô đồng ý để gửi cho Mentor nhé.'],
    ['hUnder1', 'Lịch sử, dòng tổng: khi tổng thời gian dưới 1 phút (thay cho số phút)', 'dưới 1'],
    ['hTabAll', 'Lịch sử: nút lọc tất cả', 'Tất cả'],
    ['hTabTurn', 'Lịch sử: nút lọc lượt gặp Mentor qua video', 'Gặp Mentor'],
    ['hTabAsk', 'Lịch sử: nút lọc tin nhắn hỏi Mentor', 'Hỏi qua tin nhắn'],
    ['hSum', 'Lịch sử, lọc Lượt gặp Mentor: dòng tổng ({n} số lượt, {m} tổng phút)', '{n} lượt gặp Mentor · tổng {m} phút'],
    ['hTurnEmpty', 'Lịch sử, lọc Lượt gặp Mentor: khi chưa có lượt nào', 'Bạn chưa gặp Mentor lần nào. Sau mỗi lượt gặp, app ghi lại ngày, tên Mentor, số phút, bài được giao và ghi chú của bạn ở đây.'],
    ['hAskEmpty', 'Lịch sử, lọc Hỏi qua tin nhắn: khi chưa có tin nào', 'Bạn chưa nhắn hỏi Mentor lần nào. Câu hỏi của bạn và câu trả lời sẽ hiện ở đây.'],
    ['hMissed', 'Lịch sử: nhãn lỡ lượt', 'Lỡ lượt'],
    ['skipNoCall', 'Lượt bị bỏ vì gọi đủ số lần mà học viên chưa vào ({n} = số lần gọi), hiện ở Hôm nay, lịch sử', 'Bỏ lượt sau {n} lần gọi'],
    ['skipMentor', 'Lượt bị Mentor bỏ (bấm Bỏ lượt), hiện ở Hôm nay, lịch sử', 'Mentor bỏ lượt'],
    ['hUsed', 'Lịch sử: nhãn trừ ngày', 'Trừ 1 ngày'],
    ['hCred', 'Lịch sử: cộng bù · {n}', 'Cộng bù {n} ngày Mentor'],
    ['thEdited', 'Chuỗi câu hỏi: đã sửa · {time}', 'Đã sửa lúc {time}'],
    ['thAdd', 'Chuỗi câu hỏi: bổ sung · {time}', 'Bổ sung lúc {time}'],
    ['thAns', 'Chuỗi câu hỏi: người trả lời · {who}', '{who} trả lời'],
    ['thMore', 'Chuỗi câu hỏi: hỏi thêm · {time}', 'Bạn hỏi thêm lúc {time}'],
    ['ctxMine', 'Ngữ cảnh câu hỏi: đáp án đã chọn', 'Bạn chọn'],
    ['ctxRight', 'Ngữ cảnh câu hỏi: đáp án đúng', 'đáp án đúng'],
    ['ctxOpen', 'Cổng Mentor, dưới tin hỏi: nút mở đúng câu trong app', 'Mở câu này'],
    ['eQueued', 'Lỗi: đã trong hàng', 'Bạn đang trong hàng chờ rồi.'],
    ['srvGoi', 'Lỗi: máy chủ kiểm thấy không còn gói Mentor', 'Tài khoản này chưa có gói Mentor hoặc đã dùng hết ngày. Bạn vừa thanh toán thì chờ trung tâm xác nhận đơn nhé.'],
    ['srvThu', 'Lỗi: đã dùng hết câu hỏi thử miễn phí', 'Bạn đã dùng hết câu hỏi thử. Có gói Mentor thì hỏi tiếp được ngay.'],
    ['srvTk', 'Lỗi: máy chủ chưa nhận ra tài khoản', 'Máy chủ chưa nhận ra tài khoản này. Bạn đăng xuất, đăng nhập lại rồi gửi lần nữa nhé.'],
    ['lateNo', 'Nhận lượt cuối: báo khi ca trực sắp kết thúc, hàng chờ đã đủ người · {next} = ca kế tiếp', 'Phòng Mentor sắp đóng và hàng chờ đã đủ người. Bạn quay lại {next} nhé, hoặc nhắn câu hỏi cho Mentor ngay bây giờ.'],
    ['lateOk', 'Nhận lượt cuối: báo khi vừa có chỗ trống (người bị từ chối trước được báo trước)', 'Có chỗ trống rồi, bạn vào hàng chờ gặp Mentor được ngay.'],
    ['eFull', 'Lỗi: hàng chờ đầy · {n}', 'Hàng chờ đã đủ {n} người. Bạn thử lại sau ít phút, hoặc nhắn câu hỏi cho Mentor nhé.'],
    ['cbTitle', 'Báo đến lượt (mọi trang): nhãn đỏ trên hộp báo, thanh báo và thông báo máy', 'Đến lượt bạn gặp Mentor'],
    ['alText', 'Hộp báo đến lượt: giải thích · {s} giây, {n}/{m} lần gọi', 'Bạn bấm Vào phòng ngay nhé, còn {s} giây (lần gọi {n}/{m}). Nếu bạn chưa vào kịp, Mentor sẽ gọi lại. Sau lần gọi cuối, lượt được chuyển cho người kế tiếp.'],
    ['alSecs', 'Hộp báo đến lượt: chữ dưới số giây', 'giây để vào phòng'],
    ['alReady', 'Hộp báo đến lượt: dòng cuối khi mic đã sẵn sàng', 'Mic đã sẵn sàng, bạn vào phòng là nói được ngay.'],
    ['alNoMic', 'Hộp báo đến lượt: dòng cuối khi chưa cho phép mic', 'Trình duyệt sẽ hỏi quyền dùng mic và camera. Bạn chọn Cho phép để Mentor nghe được bạn nhé.'],
    ['alHide', 'Hộp báo đến lượt: chữ nút đóng (đọc cho máy đọc màn hình)', 'Ẩn hộp báo, vẫn giữ lượt'],
    ['alTab', 'Tiêu đề tab nhấp nháy khi đến lượt', 'Đến lượt bạn, mời bạn sẵn sàng'],
    ['cbSub', 'Thanh báo nhỏ (sau khi ẩn hộp báo) và thông báo máy: dòng phụ · {room}, {s} giây, {n}/{m}', '{room} · còn {s} giây để vào (lần gọi {n}/{m})'],
    ['cbBtn', 'Thanh báo nhỏ: nút', 'Vào phòng'],
    ['dTitle', 'Kiểm tra thiết bị: tiêu đề', 'Kiểm tra mic và camera trước'],
    ['dText', 'Kiểm tra thiết bị: giải thích', 'Bạn cần có mic để nói chuyện với Mentor, còn camera thì bật hay không tùy bạn. Bạn nên cho phép trước khi xếp hàng để tới lượt là vào được ngay.'],
    ['dMobile', 'Kiểm tra thiết bị: thêm trên điện thoại', 'Trên điện thoại, bạn vào Cài đặt của máy và cho trình duyệt dùng Micrô, Máy ảnh để gọi video với Mentor.'],
    ['dReady', 'Kiểm tra thiết bị: dòng khi đã đủ quyền', 'Mic, camera, thông báo đã sẵn sàng'],
    ['dReadyMc', 'Kiểm tra thiết bị: dòng khi đủ mic, camera (chưa bật thông báo)', 'Mic, camera đã sẵn sàng'],
    ['dNeed', 'Kiểm tra thiết bị: dòng khi chưa cho phép', 'Cho phép dùng mic và camera để tới lượt là vào phòng ngay'],
    ['dAllow', 'Kiểm tra thiết bị: nút cho phép', 'Cho phép'],
    ['dReadyNoCam', 'Kiểm tra thiết bị: đủ mic nhưng máy không có camera', 'Mic đã sẵn sàng. Máy không có camera nhưng bạn vẫn nói chuyện được'],
    ['dNotiBlk', 'Kiểm tra thiết bị: chữ nhỏ khi thông báo bị tắt', 'Trình duyệt đang chặn thông báo. Muốn bật lại, bạn bấm biểu tượng bên trái thanh địa chỉ, chọn Cho phép ở Thông báo rồi tải lại trang. Khi trang này đang mở, bạn vẫn nghe chuông.'],
    ['dBlkBoth', 'Kiểm tra thiết bị: tiêu đề khi mic và camera bị chặn', 'Mic và camera đang bị chặn'],
    ['dNoneT', 'Kiểm tra thiết bị: tiêu đề khi không dùng được mic', 'Không dùng được mic'],
    ['dBlkMic', 'Kiểm tra thiết bị: tiêu đề khi chỉ mic bị chặn', 'Mic đang bị chặn'],
    ['dBlkCam', 'Kiểm tra thiết bị: tiêu đề khi chỉ camera bị chặn', 'Camera đang bị chặn'],
    ['dUnsupT', 'Kiểm tra thiết bị: tiêu đề khi trình duyệt không dùng được mic', 'Trình duyệt này chưa dùng được mic'],
    ['dUnsup', 'Kiểm tra thiết bị: hướng dẫn khi trình duyệt không dùng được mic', 'Bạn mở trang bằng Chrome, Edge hoặc Safari bản mới, đừng mở ngay trong Zalo hay Messenger nhé.'],
    ['dNeedM', 'Kiểm tra thiết bị (Cổng Mentor): dòng khi chưa cho phép', 'Cho phép dùng mic và camera để gặp học viên trong phòng'],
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
    ['dNotiOk', 'Kiểm tra thiết bị: dòng khi đã bật thông báo', 'Khi bạn ở trang khác hoặc thu nhỏ trình duyệt, máy vẫn báo khi tới lượt.'],
    ['dSound', 'Kiểm tra thiết bị: nhắc âm lượng', 'Tới lượt, app sẽ hiện thông báo lớn và đổ chuông. Điện thoại Android còn rung. Bạn nhớ bật âm lượng để nghe chuông nhé.'],
    ['dNoneText', 'Kiểm tra thiết bị: khi không dùng được mic', 'App không tìm thấy mic, hoặc mic đang được app khác dùng. Bạn cắm tai nghe có mic hoặc tắt app kia nhé.'],
    ['dHelpPc', 'Hướng dẫn bật lại quyền: máy tính', 'Bật lại trên máy tính: bấm biểu tượng ổ khóa hoặc nút cài đặt bên trái thanh địa chỉ, chọn Cho phép ở Micrô và Máy ảnh, rồi tải lại trang.'],
    ['dHelpIos', 'Hướng dẫn bật lại quyền: iPhone, iPad', 'Bật lại trên iPhone, iPad: bấm "aA" (Safari) hoặc biểu tượng bên trái thanh địa chỉ, chọn Cài đặt trang web, đặt Micrô và Máy ảnh là Cho phép; hoặc vào Cài đặt › Safari › Micrô, Máy ảnh. Rồi tải lại trang.'],
    ['dHelpAnd', 'Hướng dẫn bật lại quyền: Android', 'Bật lại trên Android: bấm biểu tượng bên trái thanh địa chỉ › Quyền, bật Micrô và Máy ảnh; hoặc Cài đặt › Ứng dụng › Chrome › Quyền. Rồi tải lại trang.'],
    ['dBlkTitle', 'Hộp nhắc khi mic bị chặn lúc xếp hàng: tiêu đề', 'Mic đang bị chặn'],
    ['dBlkText', 'Hộp nhắc khi mic bị chặn: giải thích', 'Khi mic bị chặn, Mentor không nghe được bạn. Bạn bật lại theo hướng dẫn dưới đây, hoặc cứ xếp hàng rồi bật trước khi tới lượt.'],
    ['dBlkOk', 'Hộp nhắc khi mic bị chặn: nút vẫn xếp hàng', 'Vẫn xếp hàng'],
    ['dBlkNo', 'Hộp nhắc khi mic bị chặn: nút để bật lại', 'Để mình bật lại'],
    ['howTitle', 'Hướng dẫn cuối trang: tiêu đề', 'Hỏi Mentor hoạt động thế nào?'],
    ['howSub', 'Hướng dẫn cuối trang: dòng phụ dưới tiêu đề (trống thì ẩn)', 'Hướng dẫn 5 bước kết nối trực tiếp với Mentor'],
    ['how1T', 'Hướng dẫn 1: tên bước', 'Vào phòng chờ'],
    ['how1', 'Hướng dẫn 1', 'Có phòng đang mở thì bạn xếp hàng được ngay, ai xếp trước vào trước. Mỗi phòng có một Mentor.'],
    ['how2T', 'Hướng dẫn 2: tên bước', 'Chọn kỹ năng, đặt câu hỏi'],
    ['how2', 'Hướng dẫn 2', 'Bạn ghi câu hỏi, đính kèm bài rồi bấm Xếp hàng.'],
    ['how2b', 'Hướng dẫn 2 (khi có nhiều phòng)', 'Chọn "Mentor nào rảnh trước" để vào sớm nhất. Khi đang chờ, bạn được đổi phòng một lần.'],
    ['how3T', 'Hướng dẫn 3: tên bước', 'Nhận chuông báo đến lượt'],
    ['how3', 'Hướng dẫn 3 · {s} giây, {n} lần', 'App đổ chuông dù bạn đang ở trang nào, bạn bấm Vào phòng trong {s} giây nhé. Gọi {n} lần chưa vào thì lượt chuyển cho người kế tiếp.'],
    ['how4T', 'Hướng dẫn 4: tên bước · {n} phút mỗi lượt', 'Trao đổi tối đa {n} phút'],
    ['how4', 'Hướng dẫn 4 · {n} phút', 'Muốn hỏi tiếp thì bạn xếp hàng lại. Mua Mentor theo ngày thì hỏi mấy lượt trong ngày cũng chỉ tính một ngày.'],
    ['how5T', 'Hướng dẫn 5: tên bước', 'Nhắn tin khi chưa mở phòng'],
    ['how5', 'Hướng dẫn 5', 'Chưa có phòng nào mở thì bạn nhắn câu hỏi, Mentor trả lời trong app. Ngày Mentor được tặng chỉ dùng để gọi video.'],
    ['demoTitle', 'Bản demo: tiêu đề thanh thử', 'Bản demo: thử các tình huống'],
    ['demoReal', 'Bản demo: theo giờ thật', 'Theo giờ thật'],
    ['demoOpen', 'Bản demo: trong giờ trực', 'Có phòng đang mở'],
    ['demoClosed', 'Bản demo: ngoài giờ', 'Chưa có phòng mở'],
    ['demoNext', 'Bản demo: mời người kế tiếp', 'Mentor xong lượt, mời người kế tiếp'],
    ['demoReset', 'Bản demo: làm lại hàng chờ', 'Làm lại hàng chờ'],
    ['demoBusy', 'Bản demo: phòng đều bận', 'Phòng nào cũng đang có bạn ở trong, bấm Rời phòng trước'],
    ['demoDay', 'Bản demo: hết ngày', 'hết ngày (bản demo)']
  ];
  A.MENTOR_ROOM = {
    on: true,
    slots: [
      { name: 'Ca tối', from: '18:00', to: '20:00', on: true } /* anh chốt 30/12/2026: thứ Hai đến Chủ nhật, 18:00 đến 20:00 */
    ],
    days: [1, 2, 3, 4, 5, 6, 0],
    rooms: [
      /* Mỗi phòng một Mentor. Phòng mở khi có Mentor bấm Bắt đầu ca trực ở admin › Điều hành buổi (trong hay ngoài khung giờ đều được) */
      /* img: ảnh thay Mentor trong phòng gọi video khi Mentor tắt camera; trống thì hiện vòng chữ viết tắt tên. Chỉ tải ảnh thật của Mentor ở admin; hình nhân vật mẫu anh đã bỏ mọi nơi 30/12/2026 */
      { id: 'p1', name: 'Phòng 1', on: true, img: '' },
      { id: 'p2', name: 'Phòng 2', on: true, img: '' }
    ],

    api: 'https://script.google.com/macros/s/AKfycbyb1NDmhkjAStIghZ2erJeifrQPQtnjHZua6WvPskKqfblc41vWR8cm_XHBYREFnGvUlg/exec',
    zoomVer: '6.10.5',
    zoomW: 640,
    zoomTrim: true, /* thanh công cụ Zoom chỉ giữ mic và camera; ẩn chia sẻ, chat, phụ đề, phản ứng, ghi hình, AI, nút đổi bố cục... (rời phòng dùng nút của app) */
    hvVoice: 'nu', /* giọng câu gọi học viên: 'nu' (nữ) hoặc 'nam'. Câu gọi Mentor chọn Thầy/Cô và giọng trên thẻ từng Mentor (Tài khoản Mentor) */
    autoAV: true, /* Mentor: phòng không có học viên thì tự tắt mic, camera; có học viên được gọi hoặc vào phòng thì tự bật. Học viên: vào phòng tự bật mic, camera */ /* khung video Zoom rộng tối đa (px), căn giữa; khung chính là người kia, hình mình là ô nhỏ */
    turnMins: 10, /* anh chốt 30/12/2026 (trước là 5) */
    lastMins: 10, /* nhận lượt cuối: người mới chỉ vào hàng chờ khi còn kịp bắt đầu lượt trước giờ hết khung trực ít nhất ngần này phút */
    warnMins: 1,
    callSecs: 30, /* anh đổi 17/12/2026: mỗi lần gọi chờ 30 giây */
    ringSecs: 10, /* đọc câu gọi học viên một lần, sau đó nhắc bằng tiếng chuông mỗi ngần này giây (24/12/2026) */
    endWarnMins: 10, /* Cổng Mentor: báo trước khi hết giờ trực (phút) (anh hỏi 18/12/2026) */
    idleEndMins: 5, /* Hết giờ trực mà phòng rảnh, không ai chờ: sau ngần này phút app tự kết thúc ca (có đếm ngược 60 giây) */
    breakSecs: 30, /* Tạm nghỉ giữa các lượt (giây). Hết giờ app tự mời người kế tiếp (anh chốt 16/12/2026) */
    maxCalls: 2,
    maxQueue: 20,
    turnSound: '', /* câu báo học viên khi tới lượt (file ghi âm). Trống: assets/mentor/toi-luot.mp3 */
    lastSound: '', /* câu báo học viên ở lần gọi cuối (file ghi âm). Trống: assets/mentor/goi-cuoi.mp3 */
    callSound: '', /* câu gọi thầy (file ghi âm). Trống: assets/mentor/goi-thay.mp3. Lần nhắc sau chỉ phát assets/mentor/chuong.mp3 */
    histPer: 5, /* trang Hỏi Mentor: số mục mỗi lần hiện ở Câu hỏi và các lượt của bạn */
    freeAsks: 1,
    validMonths: 6, /* ngày Mentor (kể cả ngày quà Trọn bộ) dùng trong bao nhiêu tháng kể từ ngày mua */
    autoNext: true, /* phòng đã mở và trống thì app tự mời người kế tiếp (16/12/2026: hàng chờ chung, tới lượt app tự đưa vào phòng trống) */
    rateLabels: ['Chưa hiểu', 'Hiểu một phần', 'Tạm ổn', 'Hiểu tốt', 'Rất tốt'], /* đánh giá nhanh 1–5 sau mỗi lượt (Mentor bấm ở trang Điều hành) */
    noteTags: ['Tiến bộ', 'Cần luyện thêm', 'Hỏi lại lần sau', 'Cần tư vấn lộ trình', 'Nên học kèm 1-1'], /* nhãn bấm nhanh khi ghi chú lượt */
    /* Cổng Mentor (mentor.html): mẫu lời dặn bấm chèn nhanh, thư viện tài liệu gửi học viên, loại sự cố khi Mentor báo quản trị, link cổng gửi cho Mentor */
    noteTpl: ['Luyện 2 bài Part 3 mỗi ngày, gạch từ khóa trước khi nghe.', 'Viết lại đoạn mở bài theo dàn ý Mentor gợi ý rồi gửi lại ở lượt sau.', 'Ôn lại các mẫu câu trong tài liệu đính kèm, đọc to mỗi mẫu 3 lần.', 'Làm 1 đề thi thử trong app trước lượt sau để Mentor xem điểm.'],
    docLib: [],
    issueKinds: ['Zoom lỗi', 'Mạng, thiết bị', 'Học viên', 'Hàng chờ, app', 'Khác'],
    portalUrl: 'https://mittomap.github.io/ITTs-Appweb/mentor/',
    /* Danh sách Mentor gợi ý khi máy chủ chưa có ai (anh phân 16/12/2026). admin › Tài khoản Mentor điền sẵn, anh tạo mã rồi Lưu */
    team: [{ name: 'Thầy Danh', rooms: ['p1'] }, { name: 'Thầy Tín', rooms: ['p2'] }],
    speak: true, /* phát câu báo ghi âm (học viên: tới lượt; Mentor: có người chờ). Tắt thì chỉ phát tiếng chuông */
    autoKick: true, /* người trong Zoom không khớp học viên đang tới lượt quá 20 giây thì trang Điều hành tự mời ra */
    autoAdmit: true, /* học viên đang tới lượt vào phòng chờ Zoom thì trang Điều hành tự cho vào */
    askSkill: false, /* bật thì học viên chọn kỹ năng khi hỏi; mặc định tắt cho gọn */
    skills: ['Viết', 'Nói', 'Đọc', 'Nghe', 'Ngữ pháp, từ vựng', 'Lộ trình, cách học'],
    intro: 'Bạn ghi câu hỏi rồi xếp hàng, đến lượt app sẽ báo bạn vào phòng.',
    offText: 'Mentor chưa vào phòng. Bạn cứ nhắn câu hỏi trước, Mentor sẽ trả lời khi vào phòng và câu trả lời hiện ở trang này.',
    text: Object.fromEntries(A.MQ_TEXT.map((x) => [x[0], x[2]])),
    askPh: 'Ví dụ: Bài Viết task 2 của em bị trừ điểm mạch lạc, em nên sửa đoạn mở bài thế nào?',
    /* Nút Hỏi Mentor câu này trong bài học, Sổ câu sai: hộp hỏi nhanh kèm sẵn chỗ đang học */
    qBtn: 'Hỏi Mentor câu này',
    qPh: 'Bạn chưa hiểu chỗ nào? Bạn ghi rõ để Mentor trả lời đúng ý nhé.',
    qBuy: 'Hỏi Mentor dành cho học viên có gói Mentor. Bạn nhắn câu hỏi bất cứ lúc nào, và khi Mentor sẵn sàng thì xếp hàng để gọi video.'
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
    { id: 'tan-binh', title: 'Tân Binh Xuất Kích', desc: 'Bài học đầu tiên xong rồi! Hành trình vạn dặm bắt đầu từ một cú bấm.', pic: '🐣', color: '#FFE08A', rule: 'ses', n: 1, course: '', exam: '', how: '', on: true },
    { id: 'muoi-buoi', title: 'Mười Bài Bất Bại', desc: 'Mười bài học rồi đó! Học đã thành nếp, giữ lửa đều tay nhé.', pic: '🔥', color: '#FFC9A8', rule: 'ses', n: 10, course: '', exam: '', how: '', on: true },
    { id: 'nua-duong', title: 'Nửa Đường Không Quay Đầu', desc: 'Qua nửa chặng rồi. Giờ quay lại còn xa hơn đi tiếp!', pic: '🏃', color: '#BDE7FF', rule: 'pct', n: 50, course: '', exam: '', how: '', on: true },
    { id: 've-dich', title: 'Tốt Nghiệp Hạng Chăm', desc: 'Hoàn thành trọn một chặng. Chăm cỡ này thì phòng thi cũng phải nể!', pic: '🎓', color: '#C8F0D5', rule: 'done', n: 100, course: '', exam: '', how: '', on: true },
    { id: 'chien-than-vstep', title: 'Chiến Thần VSTEP', desc: 'Phá đảo trọn một chặng VSTEP. Phòng thi ơi, đợi đấy!', pic: '⚔️', color: '#FFD1D4', rule: 'done', n: 100, course: '', exam: 'VSTEP', how: '', on: true },
    { id: 'phu-thuy-aptis', title: 'Phù Thủy APTIS', desc: 'Xong trọn một chặng APTIS. Bốn kỹ năng, một cây đũa phép!', pic: '🧙', color: '#E2D4FF', rule: 'done', n: 100, course: '', exam: 'APTIS', how: '', on: true },
    { id: 'cao-thu-toeic', title: 'Cao Thủ TOEIC', desc: 'Xong trọn một chặng TOEIC. Tai thính, mắt nhanh, tay bấm chuẩn!', pic: '🎧', color: '#CDEFEA', rule: 'done', n: 100, course: '', exam: 'TOEIC', how: '', on: true },
    { id: 'hoc-ba', title: 'Học Bá Không Rớt Mic', desc: 'Xong chặng với trung bình từ 90% câu đúng. Đỉnh của chóp!', pic: '🎤', color: '#FFE3F1', rule: 'ace', n: 90, course: '', exam: '', how: '', on: true },
    { id: 'pha-de', title: 'Thánh Phá Đề', desc: 'Đạt từ 6/10 ở một đề thi thử. Đề khó mấy cũng xử gọn!', pic: '💥', color: '#FFF1B8', rule: 'mock', n: 6, course: '', exam: '', how: '', on: true },
    { id: 'suu-tam', title: 'Nhà Sưu Tầm Chặng Đường', desc: 'Hai chặng về đích. Kệ sách nhà bạn bắt đầu ghen tị rồi.', pic: '📚', color: '#D6ECFF', rule: 'count', n: 2, course: '', exam: '', how: '', on: true },
    { id: 'huyen-thoai', title: 'Huyền Thoại Bảng Vàng', desc: 'Ba chặng trọn vẹn. Tên bạn xứng đáng được khắc lên bảng vàng!', pic: '🏆', color: '#FFE6A3', rule: 'count', n: 3, course: '', exam: '', how: '', on: true }
  ];
  /* Chữ & ảnh sửa trên app (liveedit.js): chữ, ảnh nằm trong code giao diện được thay theo danh sách này.
     text: [{ from: chữ gốc, to: chữ mới, at: trang đã sửa, attr: 'placeholder' nếu là chữ gợi ý trong ô }], img: [{ from: link ảnh gốc, to: ảnh mới, at }] */
  A.UI_EDITS = { text: [], img: [] };
  /* Chữ trên giao diện: lời chào Trang chủ, nhãn gói nên chọn (trang mua, gia hạn) */
  A.UI_TEXT = {
    /* Đang tắt mua trên app (PAYMENT.buyOn = false): nút liên hệ, màn thay giỏ hàng và thanh toán, tên cửa sổ chọn gói */
    tvBtn: 'Liên hệ tư vấn viên', tvT: 'Liên hệ tư vấn viên để đăng ký', tvS: 'Bạn nhắn qua Zalo, tư vấn viên hướng dẫn bạn đăng ký và mở khóa học.', tvPick: 'Gói bạn đang chọn', tvShopT: 'Chọn gói', tvNone: 'Bạn chưa chọn gói nào', tvCourses: 'Xem khóa học', tvAsk: 'mình muốn đăng ký {goi}', tvAsk0: 'mình muốn đăng ký học trên app', tvEnd: 'Trung tâm hướng dẫn mình đăng ký nhé.',
    /* Bản thay cho câu cùng tên (bỏ tv_) khi đang tắt mua */
    tv_shopMoNoteX: 'Thời hạn mới tính từ ngày trung tâm mở lại gói.', tvVou: 'mình có mã voucher {ma}', tv_buyMo: 'Liên hệ tư vấn viên', tv_gxBuy: 'Liên hệ tư vấn viên', tv_gxBuyKem: 'Liên hệ tư vấn viên', tv_gfBuy: 'Liên hệ tư vấn viên', tv_limBuy: 'Thêm gói',
    tv_gxFeeS: 'Trả một lần, hết hạn không tự trừ tiền.', tv_guestLockPaid: 'Mở khi có gói học', tv_guestMorePaid: '+{n} {dv} nữa, mở khi bạn có gói học',
    tv_signupLead: 'Tạo tài khoản miễn phí để lưu tiến độ và hỏi Mentor.', tv_loginLead: 'Bạn đăng nhập để lưu tiến độ và hỏi Mentor.', tv_loginWhy_buy: 'Bạn đăng nhập hoặc tạo tài khoản để lưu lộ trình đang chọn.', tv_tryLockS: 'Các bài sau mở khi bạn có gói học. Bạn thoát học thử để tìm lộ trình hợp với mình.', tv_mtNoApp1S: 'Mentor dùng cùng gói app. Tư vấn viên thêm được Mentor cho cùng số tháng.',
    /* Lối đi chung: hộp Liên hệ, hộp Hướng dẫn, hộp Thêm, Sổ câu sai, Bài thầy giao (views/hub.js) */
    /* Trang chủ, Lộ trình, Luyện nhanh (22/12/2026, người dùng thử) */
    ndT: 'Toàn bộ lộ trình', ndS: 'Còn {n} ngày học đến ngày thi, mỗi nút là một ngày.', ndRe: 'Rê chuột vào nút để xem ngày đó học gì.', ndCham: 'Chạm vào nút để xem ngày đó học gì.', ndNgay: 'Ngày {n}', ndTu: 'Ngày {a} đến {b}', ndMot: 'Ngày {a}', ndChang: 'Chặng {ten}', ndDe: 'Luyện đề theo kỹ năng', ndThi: 'Thi thử, nước rút', ndOn: 'Ôn tập', ndQua: 'Đã học', ndQuaN: '{n} ngày', ndQuaCuoi: '{n} ngày, đây là {m} ngày gần nhất', ndXong: 'Xong chặng {ten}', ndDich: 'Ngày thi', ndDichN: 'Thi', ndNay: 'Hôm nay', ndHoc: 'Học ngay', ndDaHoc: 'Đã học', ndBam: 'Bấm vào nút để học ngay', ndThieu: 'Chưa kịp xếp trước ngày thi: {bai}. Bạn học thêm mỗi ngày hoặc đổi ngày thi ở Cài đặt lộ trình bên dưới nhé.', ndHet: 'Không còn ngày học nào trước ngày thi.', ndHetNay: 'Hôm nay là ngày học cuối trước ngày thi.', ndTrong: 'Chưa xếp việc, bạn ôn lại bài đã học', ndNhanh: 'Luyện nhanh 5 phút',
    plTight: 'Vừa kịp với {gio} mỗi ngày. Muốn có thêm thời gian ôn trước ngày thi thì học {them}.', kpMkPhan: 'Lần làm gần nhất chưa tới nửa đề nên chưa tính điểm', kpMk0: 'Chưa thi lần nào', offWait: 'Đang mất mạng. Có mạng lại là app tự vào tiếp.', oddsSoBo: 'Ước tính sơ bộ, làm một đề thi thử đủ phần để sát hơn.', oddsEst: 'Đây là ước tính, không phải cam kết.', oddsRe: 'Bé tính lại mỗi khi bạn làm bài.', plSave: 'Lưu lộ trình', modGo: 'Vào học', modSo: '{n} {don}', modSoGo: '3 mức độ dài', plNoDate: 'Bạn chọn ngày thi nhé', plNoGoal: 'Bạn chọn mục tiêu nhé', erNgayKhac: 'Đã lưu ngày thi {kythi}. Lộ trình đang tính theo {dang}, kỳ thi bạn đang học.', plMoiKy: 'Lộ trình đang tính theo ngày thi {kythi}. Khi bạn làm bài của kỳ thi khác, lộ trình tự tính theo ngày thi của kỳ đó.', plFromAsk: 'Tạm tính theo câu trả lời lúc tư vấn. Có ngày thi thật thì bạn sửa lại.',
gtWrong: 'Xem {n} câu sai', gtPicked: 'Bạn chọn:', gtRight: 'Đáp án đúng:', mqLate: 'Câu này trả lời trễ hơn đã hẹn. Bạn nhắn trung tâm để nhắc giúp nhé.', mqLateZ: 'câu hỏi gửi Mentor chưa được trả lời', hmMAnsT: 'Mentor đã trả lời bạn', hmMAnsS: '{n} câu trả lời mới, bấm để đọc', hmMLateT: 'Mentor trả lời trễ', hmMLateS: 'Bạn bấm vào để nhắn trung tâm nhắc giúp nhé', hzBack: 'Lâu rồi mới gặp. Bạn nghỉ {n} ngày, giờ làm 5 phút cho quen lại trước nhé', hzBack5: 'Luyện nhanh 5 phút', hzExpSay: 'Hết hạn mất rồi. Bài bạn đã làm mình vẫn giữ, gia hạn là học tiếp được.',
    exAskT: 'Bạn thi thế nào rồi?', exAskS: 'Bạn cho app biết để xếp việc tiếp theo cho đúng.', exOk: 'Đạt rồi', exNo: 'Chưa đạt', exOkT: 'Chúc mừng bạn!', exOkS: 'Nếu muốn học lên nữa, bạn chọn mục tiêu mới nhé.', exNoT: 'Mình học tiếp nhé', exNoS: 'Bạn đặt ngày thi mới, app xếp lại lịch từ bài học bạn đang học.',
    mlMoreUp: '+ {n} bài nữa sắp mở · xem cả khóa', rdDone: 'Đã học', rdDoing: 'Đang học · xong {lam}/{tong} phần', rdNext: 'Bài tiếp theo', rdNew: 'Chưa học', rdOpen: 'Mở bài học', rdMore: '+{n}', rdMoreT: 'Xem cả {n} bài', rdFold: 'Thu gọn', fxG: 'Ngữ pháp', fxV: 'Từ vựng', drMidT: 'Bạn đúng {r}/{n} câu', drMidS: 'Bạn đọc lại giải thích của các câu sai rồi làm thêm một lượt nhé.', drGo: 'Làm tiếp lượt đang dở',
    plExp: '{khoa} đã hết hạn nên các bài học chưa được xếp vào lộ trình.', plExpBtn: 'Gia hạn', plLack: 'Bạn học tới ngày {ngay}, hết hạn trước ngày thi {n} ngày.', plOver: 'Còn {n} chưa học kịp trước ngày thi.', plShort: 'Với {gio} mỗi ngày, bạn học hết bài nhưng chưa kịp làm hết đề thi thử.', plLateS: 'Với {gio} mỗi ngày thì chưa kịp học hết bài', plShortS: 'Với {gio} mỗi ngày thì kịp học hết bài, chưa kịp làm hết đề thi thử', plTightS: 'Vừa kịp với {gio} mỗi ngày', plOkS: 'Kịp với {gio} mỗi ngày', plOverUp: 'Học {gio} mỗi ngày là kịp.', plOverUpS: 'Học {gio} mỗi ngày thì hết bài, vẫn thiếu giờ làm đề thi thử.', plOkAll: 'Kịp lộ trình với {gio} mỗi ngày, {ngay} ngày một tuần.', plOkTight: 'Vừa kịp với {gio} mỗi ngày, {ngay} ngày một tuần.', plOverNo: 'Bạn chọn một cách dưới đây để lộ trình vừa sức hơn.', plOverOne: 'Lịch đã kín, bạn dời ngày thi thì mới học đủ được.', plApp: 'Lịch này tính tròn {gio} mỗi bài, gồm cả ôn lại và làm bài tập.', oddsLate: 'Còn {n} chưa kịp trước ngày thi. Xếp lại lộ trình xong mình mới đoán được khả năng đạt.', oddsLateGo: 'Xem cách xếp lại', paceHalf: 'Mỗi bài bạn học mất khoảng {phut} phút, lộ trình đã tính theo số này. Làm thêm {n} hoạt động là app chỉ ra dạng câu còn chậm.', plOverTest: 'Còn vài đề luyện chưa xếp vào lịch, bạn làm thêm khi rảnh nhé.', plFixMins: 'Học {gio} mỗi ngày', plFixDays: 'Học cả tuần', plFixDate: 'Đổi ngày thi', plGap: 'Bạn nghỉ {n} ngày rồi. App đã xếp lại lịch từ hôm nay, bạn bắt đầu bằng việc ngắn nhất nhé.', saveFull: 'Máy bạn đã đầy bộ nhớ nên tiến độ mới chưa lưu được.',
    thuHoi: 'Nhắn Zalo', thuHoiChu: 'tài khoản học trên app', thuHoiAsk: 'mình cần hỏi về tài khoản học trên app', thuHoiEnd: 'Trung tâm xem giúp mình nhé.',
    thuGot: 'The Tutors đã dừng {gi} của bạn. Lý do: {ly}. Bạn cần hỏi thêm thì nhắn Zalo cho trung tâm nhé.', thuApp: 'gói {goi}', thuMt: 'gói Mentor',
    capGot: 'The Tutors vừa mở cho bạn {gi}.', capApp: '{thang} tháng học {goi}', capMt: '{ngay} ngày Mentor', capMm: '{thang} tháng Mentor', capLine: 'The Tutors mở {thang} tháng', expRenewBtn: 'Gia hạn để học tiếp', limBuy: 'Mua thêm', hbMore: 'Thêm', cuonTiep: 'Xem tiếp bên dưới', nfT: 'Không tìm thấy trang', nfS: 'Đường dẫn này bị sai, hoặc nội dung đã được gỡ.', nfOwn: 'Đường dẫn này thuộc tài khoản khác hoặc đã hết hạn. Bạn đăng nhập đúng tài khoản rồi mở lại nhé.', nfUp: 'Về {trang}', pfData: 'Dữ liệu và tài khoản trên máy này', pfMore: 'Cài đặt và hỗ trợ', pfTitles: 'Danh hiệu', pfTitlesN: 'Đã sưu tầm {n}/{tong}', pfBuddy: 'Bạn đồng hành', pfLook: 'Giao diện', pfContact: 'Liên hệ', accMore: 'Chi tiết từng gói đã mua', passT: 'Đổi mật khẩu', passOld: 'Mật khẩu hiện tại', passNew: 'Mật khẩu mới (ít nhất 5 ký tự)', passNew2: 'Nhập lại mật khẩu mới', passBtn: 'Đổi mật khẩu', passOk: 'Bạn đã đổi mật khẩu. Lần sau, bạn đăng nhập bằng mật khẩu mới nhé.', hbHelpT: 'Liên hệ', hbHelpS: 'Nhắn Zalo, gọi hotline', hbTourDone: 'Xong rồi! Muốn xem lại, bạn bấm nút Hướng dẫn trên cùng', hbGuideT: 'Hướng dẫn', hbGuideS: 'Cách dùng trang này, hỏi bé', hbHelpTour: 'Xem hướng dẫn trang này', hbHelpTourA: 'Xem hướng dẫn dùng app', hbHelpTourS: 'Bé chỉ từng chỗ trên màn hình', hbHelpBe: 'Hỏi {be}', hbHelpBeS: 'Trả lời tự động về cách dùng app, học phí, hạn gói', hbHelpMentor: 'Hỏi Mentor', hbHelpMentorS: 'Hỏi bài hoặc nhờ giải thích câu chưa hiểu', hbZalo: 'Nhắn Zalo trung tâm', hbCall: 'Gọi hotline', hbZaloTopic: 'việc học trên app', hbZaloPage: 'mình đang mở {trang}', hbProg: 'Tiến độ', hbProgS: 'Kết quả và kỹ năng cần luyện thêm', hbMod: 'Module khác', hbModS: 'Từ vựng, nghe chép, shadowing', hbReg: 'Đăng ký thi', hbRegS: 'Gửi thông tin, trung tâm tìm lịch thi giúp', hbProf: 'Hồ sơ', hbProfS: 'Thông tin, gói học, mật khẩu, đăng xuất', hbWrongT: 'Sổ câu sai', hbWrongS: 'Câu sai kèm đáp án và giải thích', hbWrongN: '{n} câu sai ở bài học, luyện tập, thi thử', hbPlan: 'Lộ trình', hbPlanS: 'Việc mỗi ngày tới ngày thi', accT: 'Tài khoản của bạn', accAll: 'Xem tất cả gói đã mua', noGoal: 'Chưa đặt mục tiêu', goalNone: 'Chưa chọn', histRaw: 'Đúng {dung}/{tong}', wbBtnP: 'Câu sai Luyện tập', wbBtnM: 'Câu sai Thi thử', tkPull: 'Đã lấy bài bạn vừa học ở máy khác.', forgotBtn: 'Quên mật khẩu?', forgotTopic: 'đặt lại mật khẩu', forgotLine: 'số điện thoại tài khoản của mình là {sdt}', signupLead: 'Tạo tài khoản miễn phí để lưu tiến độ, mua khóa và hỏi Mentor.', hbWrongAria: 'Chọn sổ câu sai', hbWrongL: 'Bài học', hbWrongP: 'Luyện tập', hbWrongM: 'Thi thử', hbHwT: 'Bài thầy giao', hbHwTodo: 'Cần làm', hbHwSent: 'Chờ chấm', hbHwDone: 'Đã chấm', hbHwNone: 'Bạn chưa có bài nào. Khi bạn học tới bài học có bài thầy giao, bài sẽ hiện ở đây.', hbHwNew: '{ai} đã chấm bài của bạn', hbHwBack: '{ai} nhờ bạn nộp lại bài', hbHwAgain: '{n} bài cần nộp lại', hbHwN: '{n} bài chưa nộp', hbHwWait: '{n} bài đang chờ chấm', hbHwAll: 'Đã chấm xong mọi bài', hbHwDocs: 'Tài liệu thầy gửi', sesNext: 'Bài tiếp theo', sesShowAll: 'Xem đủ {n} bài',
    /* Bán theo tháng, thẻ Mục tiêu của tôi, thanh toán chuyển khoản (22/12/2026) */
    /* Số tháng so với lộ trình (A.moFit, account.js), thay nhãn tiết kiệm (anh 22/12/2026: tư vấn cá nhân hóa, không khuyến khích mua nhiều) */
    moFitShortHave: '{thang} tháng cộng với {ngay} ngày bạn còn hạn vẫn chưa đủ cho lộ trình khoảng {tuan} của bạn. Bạn có thể học trước rồi gia hạn thêm khi cần.',
    moFitEarly: '{thang} tháng là vừa đủ để bạn học hết lộ trình.', moFitRest: '{thang} tháng là vừa đủ để học hết lộ trình, nếu bạn bớt {bot} ngày nghỉ.', moFitRestHave: '{thang} tháng, cộng với {ngay} ngày bạn còn hạn, vừa đủ để học hết lộ trình nếu bạn bớt {bot} ngày nghỉ.', moFitOk: '{thang} tháng vừa với lộ trình khoảng {tuan} của bạn (học {gio} mỗi ngày).', moFitOkHave: '{thang} tháng, cộng với {ngay} ngày bạn còn hạn, vừa với lộ trình khoảng {tuan} của bạn (học {gio} mỗi ngày).', moFitShort: '{thang} tháng chưa đủ cho lộ trình khoảng {tuan} của bạn (học {gio} mỗi ngày). Bạn có thể học trước rồi gia hạn thêm khi cần.',
    moFitLong: '{thang} tháng dài hơn lộ trình của bạn khoảng {duT}. Bạn có thêm thời gian để ôn lại hoặc học chậm hơn.', moTier: 'Chưa biết cần mấy tháng? Trả lời vài câu tư vấn, app gợi ý số tháng theo lộ trình của bạn.', moFitUnlock: '{thang} tháng cộng với {ngay} ngày gói còn hạn là đủ cho lộ trình khoảng {tuan}, học được mọi đầu ra.', moFitEnoughRest: 'Hạn bạn đang có ({ngay} ngày) vừa đủ để học hết lộ trình nếu bạn bớt {bot} ngày nghỉ. Bạn chưa cần mua thêm.', moFitEnough: 'Hạn bạn đang có ({ngay} ngày) đã đủ cho lộ trình khoảng {tuan}. Bạn chưa cần mua thêm; {thang} tháng này là thời gian dư để ôn lại.', moFitLongHave: '{thang} tháng, cộng với {ngay} ngày bạn còn hạn, dài hơn lộ trình của bạn khoảng {duT}. Bạn có thêm thời gian để ôn lại hoặc học chậm hơn.', moFitLate: '{thang} tháng dùng được tới ngày thi.', moFitLateLong: '{thang} tháng dài hơn thời gian tới ngày thi. Bạn chỉ cần khi định dời ngày thi.', moFitExamHave: '{thang} tháng cộng với {ngay} ngày gói còn hạn là đủ để học hết lộ trình khoảng {tuan} và ôn tới {toi}.', moFitOkOn: '{thang} tháng đủ để học hết lộ trình khoảng {tuan}, còn lại để ôn.', moFitExamOk: '{thang} tháng đủ để học hết lộ trình khoảng {tuan} và ôn tới {toi}.', moFitLongExam: '{thang} tháng dài hơn thời gian tới ngày thi khoảng {duT}.', moFitShortExam: '{thang} tháng đủ để học hết bài, nhưng hết hạn trước ngày thi khoảng {truocT}.', moFitShortDay: 'Gói này hết hạn trước ngày thi khoảng {truocT}, lúc đó bạn chưa học hết bài. Hết hạn bạn vẫn gia hạn được.',
    shopMoNote: 'Số tháng bạn mua được cộng vào thời hạn đang có.', shopMoNoteX: 'Thời hạn mới tính từ ngày trung tâm xác nhận đơn.',
    gMoBase: 'giá gốc mỗi tháng',
    gMoBtn: 'Tư vấn lộ trình cho bạn',
    gMoNote: 'Bạn trả lời vài câu, app gợi ý số tháng nên học.',
    tabMine: 'Mục tiêu của tôi',
    goalNewT: 'Tư vấn đạt mục tiêu mới', goalNewBtn: 'Bắt đầu tư vấn', goalAskUp: 'Bạn có muốn học tiếp lên {daura} không?', goalAskEx: 'Bạn có muốn thi thêm {kythi} không?', goalAskAny: 'Bạn có muốn đổi mục tiêu không?', goalAskBtn: 'Xem lộ trình', goalBack: 'Về khóa đang học', goalBackN: 'Về các khóa đang học', /* trang Khóa học: khối tư vấn trên cùng khi đã có khóa (23/12/2026) */
    khTitle: 'Khóa học của bạn', khTitle0: 'Khóa bạn đang xem', khGo: 'Xem khóa', khNew: 'Chưa học', khTry: 'Đang học thử', ckTitle: 'Khóa {kythi}', ckAt: 'Đang ở Bài {n}', ckTab: 'Bài học', ckSum: '{n} chặng, {bai} bài', ckLook: 'Bạn chọn chặng và tốc độ bên dưới để xem trước các bài.', ckSumR: '{n} chặng, mỗi chặng {tu} đến {den} bài', ckHero: 'Khóa {kythi} toàn diện', ckHeroS: 'Lộ trình từ {tu} lên {den}, bạn chọn tốc độ hợp với mình.', ckGoi: 'Gói {goi}', ckStep: 'Chặng {n}', ckPicked: 'Đang chọn', ckSpeed: 'Tốc độ học', ckSug: 'Gợi ý', ckDur: 'Thời lượng', ckLevel: 'Trình độ', ckBook: 'Học liệu', ckFit: 'Phù hợp', ckList: 'Danh sách bài học', ckAll: 'Xem tất cả {n} bài', ckLess: 'Thu gọn danh sách', ckEnd: 'Mốc cuối: {ten}', ckDone: 'Đã xong', ckNavAll: 'Xem cả chặng', /* trang khóa: mọi chặng trên một trang (views/khoa.js) */
    ownPast: 'Sau mục tiêu {daura}', ownPre: 'Trước mức bắt đầu', /* thẻ mục tiêu: chặng đã có nhưng nằm sau đích đang chọn / trước chặng bắt đầu */
    ownGoal: 'Mục tiêu {kythi} {daura}', ownGoalX: 'Mục tiêu {daura}', ownGoalChg: 'Đổi mục tiêu', ownCur: 'Chặng đang học',
    ownOn: 'Đang học',
    ownTerm: 'Học tới ngày',
    ownAll: 'Cả lộ trình',
    ownProg: 'Tiến độ lộ trình',
    ownStage: 'Chặng {chang}',
    ownGo: 'Vào học',
    ownMore: 'Gia hạn',
    ownUp: 'Chọn mục tiêu cao hơn',
    coWait: 'Bạn chuyển đúng số tiền, giữ nguyên nội dung, xong thì bấm nút bên dưới để báo trung tâm.',
    coPaidBtn: 'Tôi đã chuyển khoản',
    coSaid: 'Bạn đóng trang này được rồi, đơn vẫn nằm ở Trang chủ.', coHowM: 'Bạn lưu ảnh QR rồi chọn ảnh đó trong app ngân hàng, hoặc chép số tài khoản bên dưới. Nhớ giữ nguyên nội dung chuyển khoản.', coMentGi: 'Mentor gọi video gỡ câu sai, bài ngắn trong app cho bạn.', coMentTurn: 'Mỗi lượt gọi video dài tối đa {n} phút.',
    coHomeBtn: 'Về Trang chủ',
    coPaidLess: 'Đơn {ma} đã được xác nhận, nhưng số tiền không khớp với đơn trên máy này. Bạn liên hệ trung tâm và gửi kèm mã đơn để được mở khóa.',
    moOne: 'cho 1 tháng',
    /* Bản học thử (hoc-thu-chon.js, tour.js, KhoaModule.tsx, hang-cho.ts), thay tài khoản demo 31/12/2026 */
    demoDoi: 'Tài khoản mẫu nay ở trang Học thử, bạn vào xem không cần đăng nhập.', demoDoiB: 'Tới trang Học thử', tryGo: 'Vào xem app của học viên mẫu', tryChT: 'Học viên mẫu đang có những gì?', tryChKhoa: 'Gói app', tryCh_vstep: 'Đang ôn VSTEP', tryCh_vstepS: 'Học 12 ngày liền, đã thi thử một lần', tryCh_aptis: 'Đang ôn APTIS', tryCh_aptisS: 'Học được hơn một tuần, xong 2 bài', 'tryCh_ca-hai': 'Ôn cả VSTEP và APTIS', 'tryCh_ca-haiS': 'Ôn VSTEP trước, vừa mở thêm APTIS', tryCh_moi: 'Chưa mua gói app', tryCh_moiS: 'Vừa tạo tài khoản, chưa học bài nào', tryChThem: 'Mua thêm', tryChThemS: 'Những phần này không nằm trong gói app. Phần bạn không chọn sẽ hiện như chưa mua.', tryChThemMoi: 'Có gói app thì mới mua thêm được các phần này.', tryChMentor: 'Mentor', tryChMod: 'Module luyện thêm', tryChTu: '{gia} cho 1 {dv}', tryDoiHv: 'Đổi học viên mẫu', tryChBuoi: 'Học riêng, mua theo buổi', tryKhongGui: 'Đây là bản học thử nên app không gửi gì đi. Bạn tạo tài khoản rồi gửi thật nhé.', tryMqMau: 'Phòng, hàng chờ và câu trả lời ở đây là mẫu để bạn xem trước. Không có Mentor thật nhận câu hỏi hay gọi bạn.', tryMqTag: 'Câu hỏi mẫu, không gửi đi', tryMqNote: 'Bản học thử không gửi câu hỏi tới Mentor. Muốn được trả lời, bạn tạo tài khoản rồi hỏi nhé.', tryTkNote: 'Bài làm trong bản học thử không chuyển sang tài khoản mới.', tryChThang: 'tháng', tryChGo: 'Vào xem app', tryChDoi: 'Đổi', tryTourTiep: 'Xem tiếp hướng dẫn', tryTourLai: 'Xem hướng dẫn', tryAcc: 'Học viên mẫu của bản học thử', tryExitL: 'Thoát học thử', tryCo: 'Học viên mẫu đang có', tryDoi: 'Đổi', tryLam: 'Làm thử câu này', tryLamS: 'Bạn chọn đáp án rồi bấm kiểm tra. Xong thì xem tiếp hướng dẫn ở thanh trên cùng.', tryLamX: 'Bạn vừa làm xong một câu. Xem tiếp các phần còn lại của app nhé?', tryKetTv: 'Tư vấn lộ trình', tryKetX: 'Tự xem tiếp', thuHoiV: 'Viết thư mở đầu bằng Dear Sir or Madam thì kết thư ghi gì? Mình hay lẫn Yours faithfully với Yours sincerely.', thuTraV: 'Chưa biết tên người nhận, mở bằng Dear Sir or Madam thì kết bằng Yours faithfully. Biết tên rồi, như Dear Mr Brown, thì kết bằng Yours sincerely.', thuHoiA: 'Speaking Part 2 tả ảnh trong 45 giây, mình nói được 20 giây là hết ý. Nên nói thêm gì?', thuTraA: 'Bạn tả ai, đang làm gì, ở đâu, rồi đoán vì sao. Ý đoán mở bằng Maybe, ví dụ Maybe they are waiting for a bus. Mỗi ý hai câu.', modThem: 'Mua thêm', modThemXem: 'Xem module', modThemThu: 'Học viên mẫu này chưa mua module. Đây là phần mua thêm, không nằm trong gói app.', modThemS: 'Module này là phần mua thêm, không nằm trong gói app.', modThemMo: 'Mở module để xem thử', modThemHoi: 'Liên hệ tư vấn viên', modThemVe: 'Xem các module khác',
logoutDone: 'Bạn đã đăng xuất. Đăng nhập lại bằng nút ở góc trên.',
    cdMonthBtn: 'Chọn lộ trình',
    stageOpen: 'Đang mở', stageSoon: 'Đang soạn bài', homeMine: 'Chặng đang học',
    heroTitle: 'Hôm nay bạn học gì?',
    wkTitle: 'Điểm mạnh, yếu theo dạng câu',
    wkHint: 'Tính trên {n} câu gần nhất của mỗi dạng. Bấm vào một dạng để luyện riêng.',
    wkEmpty: 'Bạn làm vài bài Luyện tập, app sẽ cho biết dạng nào bạn làm tốt và dạng nào cần luyện thêm.',
    wkCount: 'đúng {r}/{n} câu',
    wkFew: 'Mới {n} câu, chưa đủ để đánh giá',
    wkNone: 'Chưa làm câu nào',
    wkTip: 'Nên luyện thêm: {dang}',
    wkMore: 'Xem điểm mạnh, yếu ở Tiến độ',
    wkTry: 'Bạn chưa làm đủ câu dạng {dang}. Bạn thử luyện vài câu nhé.',
    hwTitle: 'Bài Mentor giao',
    hwItem: '{dang} · {n} câu',
    hwBadge: '{n} bài Mentor giao chưa làm',
    hwDue: 'Hạn {ngay}', hwLate: 'Quá hạn {ngay}',
    hwMsg: 'Lời dặn của Mentor: {loi}',
    hwGo: 'Làm bài',
    hwDone: 'Đã làm: đúng {r}/{n} câu',
    hwRedo: 'Làm lại',
    heroMine: 'Đang học: {khoa}', /* Trang chủ, học viên có khóa: {khoa} = tên khóa */
    heroDays: ', còn {n} ngày đến ngày thi', /* nối sau heroMine khi học viên đã đặt ngày thi */
    heroDone: 'Bạn đã học xong {khoa}. Làm đề thi thử để biết mình đang ở đâu', heroDoneBtn: 'Vào thi thử', heroDoneSide: 'Đã học xong',
    heroWait: 'Bạn đã học xong các bài đang mở của {khoa}. Bài mới sẽ mở dần', heroWaitBtn: 'Xem các bài', heroWaitSide: 'Chờ bài mới',
    heroSoon: 'Bạn đang học {khoa}. Bài học đang được soạn, trong lúc chờ bạn cứ luyện đề và thi thử nhé', heroSoonBtn: 'Xem chặng này', heroSoonSide: 'Bài học đang được soạn',
    heroExp: '{khoa} đã hết hạn. Bạn gia hạn để học tiếp nhé', heroExpBtn: 'Gia hạn',
    heroNone: 'Bạn học thử miễn phí được bài đầu. Nếu muốn, bạn trả lời vài câu để app gợi ý lộ trình theo mục tiêu của mình', heroNoneBtn: 'Học thử Bài {n}', heroPlan: 'Học thử miễn phí, chặng đầu {chang} trong lộ trình {kythi} {dau} của bạn', heroTry: 'Bạn đang học thử chặng {kythi} {chang}', heroPend: 'Trong lúc chờ mở khóa, bạn học thử bài đầu của chặng {chang} nhé', heroPendDone: 'Bạn đã học thử xong. Trung tâm xác nhận đơn là app mở các bài tiếp theo', heroNoneSide: 'Học thử miễn phí',
    heroTrialDone: 'Bạn đã học thử xong. Để học tiếp, bạn cho app biết mục tiêu và ngày thi, app sẽ gợi ý lộ trình', heroNoCourse: 'Bạn chọn mức cần đạt, app gợi ý chặng và số tháng cần học', heroPickBtn: 'Chọn lộ trình',
    /* Đăng nhập (bản demo, src/js/auth.js, login.js; anh 18/12/2026). loginWhy_*: dòng giải thích theo lý do mở hộp */
    ccT: 'Cỡ chữ', ccGoc: 'Mặc định', ccLon: 'Lớn', ccRat: 'Rất lớn', ccMau: 'Chữ sẽ to cỡ này', phT: 'Phông chữ', phGoc: 'Mặc định', phTron: 'Tròn, mềm', phViet: 'Gọn, hiện đại', phRo: 'Dễ phân biệt I, l, 1', /* thanh kéo Cỡ chữ (co-chu.js) */
    followFb: 'Theo dõi fanpage', /* khách: nút hình Facebook cạnh Đăng nhập, chữ hiện khi rê chuột và cho trình đọc màn hình */
    loginTitle: 'Đăng nhập', loginTab: 'Đăng nhập', signupTab: 'Tạo tài khoản', signupTitle: 'Tạo tài khoản', loginBtn: 'Đăng nhập', signupBtn: 'Tạo tài khoản',
    admMaNote: 'Chỉ cần một lần. Mã do người phụ trách kỹ thuật giữ.',
    loginLead: 'Bạn đăng nhập để mua khóa, lưu tiến độ và hỏi Mentor.', loginUser: 'Tài khoản hoặc số điện thoại', loginPass: 'Mật khẩu',
    loginWhy_buy: 'Bạn đăng nhập hoặc tạo tài khoản để thanh toán. Đơn đang chọn vẫn được giữ.', loginWhy_mentor: 'Bạn đăng nhập để gửi câu hỏi cho Mentor. Số câu hỏi miễn phí được tính theo tài khoản.',
    loginWhy_more: 'Để làm các đề còn lại, bạn cần có khóa học của kỳ thi này. Bạn đăng nhập hoặc tạo tài khoản để chọn khóa, phần đã học thử vẫn được giữ.', loginWhy_page: 'Phần này cần tài khoản để lưu tiến độ. Tạo tài khoản miễn phí.',
    loginWhy_afi: 'Bạn tạo tài khoản để nhận voucher.',
    signupName: 'Họ và tên', signupPhone: 'Số điện thoại', signupPass: 'Mật khẩu (ít nhất 5 ký tự)', signupPass2: 'Nhập lại mật khẩu', pass2None: 'Bạn nhập lại mật khẩu nhé.', pass2Bad: 'Hai lần nhập mật khẩu chưa giống nhau.', signupMa: 'Mã giới thiệu', signupMaMo: 'Có mã giới thiệu?', signupMaLead: 'Mã {ma} đã điền sẵn. Tạo tài khoản xong, app mở khóa học cho bạn.', loginMa: 'Đăng nhập xong, app mở khóa theo mã {ma}.', maTaken: 'Số này đã có tài khoản. Bạn nhập mật khẩu để đăng nhập nhé.', maSai: 'Mã chưa đúng. Bạn xem lại hoặc để trống ô này.', maTat: 'Mã này đã ngừng nhận.', maHet: 'Mã này đã hết hạn nhập.', maDay: 'Mã này đã đủ số người dùng.', maNet: 'Chưa kiểm tra được mã vì mạng trục trặc. Bạn thử lại nhé.', maDang: 'App đang mở khóa theo mã {ma}…', maRoi: 'Tài khoản này đã dùng mã {ma} rồi. Mỗi tài khoản dùng một lần.', maThuLai: 'Thử lại', maHong: 'Chưa mở được khóa theo mã {ma}. Bạn nhắn trung tâm để được hỗ trợ.', maLau: 'Chưa mở được khóa theo mã {ma}. App tự thử lại khi có mạng.', signupNote: 'Phần bạn đã học thử trên máy này sẽ được chuyển sang tài khoản mới.',
    testTryExpP: 'Khóa {ky} của bạn đã hết hạn. Bạn vẫn làm được {luyen} đề luyện miễn phí và mở lại các đề đã làm.', guestTryNoteP: 'Bạn đang dùng thử {luyen} đề luyện {ky}. Khi có khóa {ky}, bạn làm được mọi đề.', logoutTitle: 'Đăng xuất?', logoutText: 'Lần sau bạn đăng nhập bằng số điện thoại là học tiếp được, ở máy nào cũng vậy.',
    tkTaken: 'Số này đã có tài khoản. Bạn bấm Đăng nhập nhé.', tkBad: 'Mật khẩu chưa đúng. Quên mật khẩu thì bạn nhắn Zalo cho trung tâm để đặt lại nhé.', tkLock: 'Mật khẩu sai quá nhiều lần. Bạn thử lại sau 1 giờ, hoặc nhắn trung tâm nhé.', tkNone: 'Chưa có tài khoản với số này. Bạn bấm Tạo tài khoản nhé.', tkNet: 'Chưa kiểm tra được số điện thoại này vì mạng trục trặc. Bạn thử lại nhé.', tkPass: 'Mật khẩu của số này đã đổi ở máy khác. Máy này chưa lưu được tiến độ mới.', tkPassBtn: 'Nhập lại', tkNew: 'Lưu tiến độ lên tài khoản để học tiếp được trên máy khác.', tkNewBtn: 'Lưu', tkSaveErr: 'Tiến độ mới đang nằm trên máy này, chưa lưu lên tài khoản được. Bạn nhắn trung tâm để được hỗ trợ.', tkTam: 'Bạn đang dùng mật khẩu tạm. Đổi ngay để còn vào được trên máy khác.', tkHet: 'Mật khẩu tạm đã hết hạn. Bạn nhắn trung tâm để lấy mật khẩu mới nhé.', tkCu: 'Trình duyệt này cũ quá, chưa mở được tài khoản của bạn. Bạn cập nhật trình duyệt rồi thử lại nhé.', tkSaving: 'Đang lưu tiến độ…', tkReT: 'Nhập mật khẩu', tkReS: 'Mật khẩu của tài khoản {sdt}', tkReGo: 'Tiếp tục', tkReNone: 'Bạn nhập mật khẩu nhé.', tkReOk: 'Xong, tiến độ đã lưu lên tài khoản.', tkSaved: 'Đã lưu lên tài khoản lúc {luc}', logoutBtn: 'Đăng xuất', acctTitle: 'Tài khoản', profEditBtn: 'Cập nhật thông tin', profEditDone: 'Xong', profEditNote: 'Bạn sửa xong ô nào, app lưu ngay ô đó.', logoutDraft: 'Bạn còn bài luyện tập chưa nộp. Nếu đăng xuất, bài này sẽ mất.',
    guestWallTitle: 'Đăng nhập để dùng phần này', guestLockBtn: 'Dùng được khi có khóa còn hạn', guestLockTag: 'Cần tài khoản', coLoginBtn: 'Tiếp tục thanh toán', guestTryNote: 'Bạn đang dùng thử {luyen} đề luyện và {thithu} đề thi thử {ky}. Khi có khóa {ky}, bạn làm được mọi đề.', guestLockLine: 'Dùng được khi có khóa còn hạn', tryTestNote: 'Bản học thử mở {luyen} đề luyện và {thithu} đề thi thử {ky}. Người có gói app làm được mọi đề.', tryTestNoteP: 'Bản học thử mở {luyen} đề luyện {ky}. Người có gói app làm được mọi đề.', tryDeL: 'Chưa mở trong bản học thử', tryDeT: 'Đề này chưa mở trong bản học thử', tryDeX: 'Người có gói app làm được mọi đề {ky}. Ở bản học thử, bạn chọn đề không có ổ khóa nhé.', guestLockPaid: 'Mở khi mua lộ trình', guestMore: '+{n} {dv} nữa, dùng được khi có khóa còn hạn', guestMorePaid: '+{n} {dv} nữa, mở khi bạn mua lộ trình', guestLessonSub: 'Học thử Bài 1, chưa cần tài khoản', guestFmt: 'Cấu trúc đề',
    /* Trang chủ của khách: {khoa} = khóa học thử, {kythi} = kỳ thi, {thithu} {luyen} = số đề khách làm thử (Quy tắc học) */
    gExamQ: 'Bạn thi gì?', gUnsure: 'Chưa rõ', 
    hmMT: 'Hỏi Mentor', hmMOnT: 'Có phòng Mentor đang mở', hmMOn: 'Vào hàng chờ để gọi video với Mentor, hoặc nhắn câu hỏi', hmMOnGift: 'Vào hàng chờ để gọi video với Mentor. Hôm nào gọi thì trừ một buổi bạn đang có', hmMText: 'Bạn vẫn nhắn câu hỏi được.', hmMWait: 'Phòng Mentor hiện chưa nhận thêm người. Bấm để xem hàng chờ.', hmMExpT: 'Gói Mentor đã hết', hmMExp: 'Nếu cần hỏi tiếp, bạn xem các gói Mentor nhé', hmMFree: 'Bạn được hỏi thử {n} câu miễn phí', hmMNone: 'Bạn có thể hỏi bài và nhờ Mentor chữa bài Viết, Nói. Xem các gói Mentor',
    gxWhenD: 'ngày {ngay}', gxDateL: 'Ngày thi', gxDateB: 'Dùng ngày này', gxDateBad: 'Bạn chọn ngày thi sắp tới nhé',
    gfTestT: 'Kiểm tra trình độ', gfTestN: 'Câu {i}/{n}', gfPrev: 'Câu trước', gfNextQ: 'Câu tiếp', gfQuit: 'Dừng bài để tự chọn trình độ', gfTestNote: 'Câu hỏi đi từ dễ đến khó. Câu nào không biết, bạn cứ chọn đáp án thấy hợp lý nhất.', gfPurposes: 'Tốt nghiệp đại học = VSTEP B1 | Công chức, viên chức (thường là bậc 3) = VSTEP B1 | Tốt nghiệp thạc sĩ, giáo viên tiếng Anh = VSTEP B2 | Đi làm ở công ty nước ngoài = TOEIC 550 | Trường hoặc nơi làm yêu cầu APTIS = APTIS B1', gfWhyQ: 'Bạn cần chứng chỉ để làm gì?', gfWhyHint: 'Mỗi nơi có yêu cầu riêng, bạn nên hỏi lại nơi nhận chứng chỉ.', gfStart: 'Trình độ ước lượng: {muc}', gfRetest: 'Làm đề khác', gfTestBtn: 'Chưa chắc? Làm bài kiểm tra {phut} phút', gfWhenQ: 'Khi nào bạn thi?', gfNowQ: 'Hiện bạn đang ở trình độ nào?', gfWaitT: 'Lộ trình của bạn sẽ hiện ở đây', gfWait: 'Bạn trả lời {n} câu nữa là xem được lộ trình.', gfHaveT: 'Bạn đã đạt mức này', gfHave: 'Trình độ của bạn đã bằng mức này. Bạn chọn mục tiêu cao hơn nhé.', gfVFree: 'Chưa gấp, bạn cứ học vừa sức', gfVLate: 'Chưa kịp trong {han}', gfVTight: 'Kịp trong {han} nhưng khá sát', gfVOk: 'Kịp trong {han} nếu bạn học đều', gfFeeCls: 'Tư vấn viên sẽ báo riêng học phí và lịch lớp.', gfFeeCls1: 'Học phí lớp {gia}. Tư vấn viên sẽ báo lịch học.', gfFee: 'Gói gợi ý là {thang} tháng, giá {gia}', gfFix: 'Để kịp ngày bạn cần, bạn có thể tăng giờ học mỗi ngày ở trên. Nếu lịch của bạn đã kín, bạn nên chọn đợt thi sau.', gfZalo: 'Nhờ tư vấn viên xem giúp qua Zalo', gfResT: 'Lộ trình {kythi} {dau} của bạn', gfWeeks: 'tháng', gfWeeksS: 'tức khoảng {thang} tháng, nếu bạn học {gio} giờ mỗi ngày.', gfFeeS: 'cho {thang} tháng, chưa gồm lệ phí thi.', gfBuy: 'Mua theo gợi ý', gfMore: 'Tùy chỉnh chi tiết giờ học, tốc độ, người kèm', gfReset: 'Làm lại từ đầu', gfTitle: 'Tư vấn lộ trình', gfHeadT: 'Bạn nên học gì và bắt đầu từ đâu?', gfHeadS: 'Bạn trả lời 4 câu, app gợi ý lộ trình và học phí.', gfShort: 'Đã biết mình cần học chặng nào? Xem học phí tại đây', gfQsL: 'Câu hỏi tìm lộ trình', gfTryT: 'Học thử miễn phí', gfTryS: 'Bạn thử được Bài 1, đề luyện, đề thi thử và module mà chưa cần tài khoản.', gfFeeT: 'Học phí', gfFeeS2: 'Xem từng chặng và giá theo số tháng học.', gtSesT: 'Lộ trình học', gtSesDone: 'Đã học thử Bài 1', gtSesN: 'Cả chặng {n} bài', gtSesGo: 'Học ngay', gtSesAgain: 'Học lại', gfLegSp: 'Tốc độ {ten}', gtSes1: 'Bài 1: {ten}', gtHubS: 'Bạn học thử được ngay, chưa cần tài khoản.', gNavFind: 'Tư vấn lộ trình', gNavTry: 'Học thử', gNavFee: 'Học phí', gNavMen: 'Học cùng Mentor', gNavGv: 'Giáo viên 1-1', gNavFindS: 'Tư vấn', gNavMenS: 'Mentor', gNavGvS: 'Giáo viên',
    ndMS: 'Vướng bài thì gọi video hỏi Mentor, hoặc hẹn buổi học riêng.', ndMQ: 'Cần người lập kế hoạch học cho bạn?', ndMQb: 'Xem Giáo viên 1-1', ndMT: 'Nên chọn cách nào?',
    ndM1T: 'Theo ngày', ndM1S: 'Hợp khi chỉ vướng bài vài hôm. Hôm nào vào phòng mới trừ một ngày.', ndM2T: 'Theo tháng', ndM2S: 'Hợp khi muốn hỏi bài thường xuyên. Ngày nào cũng vào phòng được.', ndM3T: 'Theo buổi', ndM3S: 'Hợp khi cần chữa kỹ một phần. Bạn hẹn giờ trước, Mentor kèm riêng bạn {phut} phút.',
    ndMApp: 'Cần có gói app', ndMKo: 'Không cần gói app', ndMCan: 'Cần có gói app còn hạn.', ndMCanB: 'Xem học phí',
    ndGS: 'Giáo viên lập kế hoạch và dạy riêng bạn, mỗi buổi {phut} phút.', ndGQ: 'Chỉ cần hỏi bài khi vướng?', ndGQb: 'Xem Học cùng Mentor', ndGT: 'Học thế nào?',
    ndG1T: 'Nhắn tư vấn viên', ndG1S: 'Bạn cho biết mục tiêu, ngày thi và giờ rảnh.', ndG2T: 'Hẹn giờ học', ndG2S: 'Tư vấn viên xếp giáo viên và giờ học cho bạn.', ndG3T: 'Học từng buổi', ndG3S: 'Giáo viên xem bạn mất điểm ở đâu, rồi dạy theo kế hoạch của riêng bạn.',
    ndHT: 'Cần người kèm thêm?', ndHM: 'Hỏi bài qua video khi vướng.', ndHMg: '{gia} mỗi {dv}, cần có gói app', ndHG: 'Dạy riêng theo kế hoạch của bạn, không cần gói app.', ndHGg: '{gia} một buổi, học nhiều buổi giá thấp hơn', ndHX: 'Xem chi tiết', 
    gfScore: 'đúng {s} câu', gfRetest1: 'Làm lại', gfErrT: 'Chưa tính được lộ trình', gfErr: 'App chưa có chặng học cho mức này. Bạn chọn lại hoặc hỏi tư vấn viên nhé.', gfBelow: 'Chặng đầu tiên dành cho người ở mức {muc} nên vài bài đầu có thể hơi khó.', gfClsT: 'Lớp cấp tốc', gfClsBtn: 'Hỏi lịch lớp qua Zalo', gfSaveHint: 'Lộ trình của bạn được giữ lại', gfSaveLink: 'Tạo tài khoản miễn phí', gtTestT: 'Đề luyện và thi thử', gtS2: 'Luyện tập', gtS3: 'Thi thử', gtFit: 'Trong lộ trình',
    gfWhyZalo: 'Hỏi tư vấn viên qua Zalo', zsExamNo: 'mình chưa biết nên thi gì', zsExam: 'mình muốn thi {v}', zsWhen: 'cần có chứng chỉ trong {v}', zsWhenNo: 'chưa có ngày thi', zsNow: 'hiện mình {v}', zsTest: '(bài kiểm tra trên app đúng {d} câu)',
    zmTopic: 'khóa học trên app', zmAsk: 'cho mình hỏi:', zmAnswer: 'Trung tâm trả lời giúp mình nhé.', zmCheck: 'Trung tâm kiểm tra giúp mình nhé.', zmSee: 'mình đang xem {khoa}', zmLearn: 'mình đang học {ky}', zmLeft: 'gói của mình còn {ngay} ngày', zmEnded: 'gói của mình đã hết hạn', zmTested: '(theo bài kiểm tra trên app)', zmDay: 'thi ngày {ngay}', zmWeeks: 'còn khoảng {tuan} nữa là thi', zmFocus: 'mình muốn {cach}', zmPace: 'mình muốn học với tốc độ {nhip}', zmToeic: 'điểm TOEIC', zmFee: 'học phí app báo là {gia}', zmPct: 'khả năng đạt ước tính {pt}%', zmPlan: 'gói {thang} tháng', zmPrice: 'giá {gia}', zmCls: 'mình đang xem lớp cấp tốc {lop}', zmClsAsk: 'mình muốn đăng ký lớp cấp tốc {lop}', zmAdd: 'thêm {them}', zmTotal: 'tổng khoảng {gia}',
    zoSaid: 'mình đã chuyển khoản {tien} cho đơn {ma} lúc {gio}', zoSaid0: 'mình đã chuyển khoản cho đơn {ma} lúc {gio}', zoWhat: 'đơn này mình mua {goi}', zoTot: 'số tiền {tien}', zoGot: 'app báo trung tâm mới nhận {tien}', zoOff: 'app báo đơn đã hủy', zoAcc: 'tài khoản của mình tên {ten}, số điện thoại {sdt}', zoAccN: 'tài khoản của mình tên {ten}', zoAcc0: 'mình tên {ten}, số điện thoại {sdt}', zoMeN: 'mình tên {ten}', zoMeP: 'số điện thoại của mình là {sdt}', zoBuy: 'mình muốn đặt mua {goi}', zoSum: 'tổng tiền trên app là {tien}', zoBuyEnd: 'Trung tâm hướng dẫn mình thanh toán nhé.',
    forgotAsk: 'mình quên mật khẩu đăng nhập app', forgotNo: 'mình gửi số điện thoại tài khoản ngay sau tin này', forgotEnd: 'Trung tâm đặt lại giúp mình nhé.', mqLateAsk: 'mình gửi câu hỏi cho Mentor mà chưa thấy trả lời', hbZaloEnd: 'Trung tâm hỗ trợ mình nhé.', rpZaloAt: 'lỗi ở {cho}', rpZaloEnd: 'Trung tâm xem giúp mình nhé.',
    erZaloAt: 'thi ở {noi}', erZaloNext: 'mình chưa rõ nên thi lúc nào', gfLeg: 'Chặng {ten}', gModsTry: 'Module luyện thêm', ghiPlay: 'Bài nói của bạn', ghiNone: 'Trình duyệt này không ghi âm được. Bạn vẫn nói theo đồng hồ nhé.', ghiDeny: 'App chưa được dùng micro nên không có bản ghi. Bạn vẫn nói theo đồng hồ nhé.', ghiKeep: 'Nghe lại rồi tự chấm. Bản ghi mất khi bạn đóng trang.', ghiEmpty: 'Bản ghi chỉ giữ khi trang còn mở, giờ không còn bài nào để nghe lại.', ghiSample: 'Xem câu trả lời mẫu', stChange: 'Đổi chặng, tốc độ', stChangeT: 'Đổi chặng, tốc độ học {kythi}', stChangeS: 'Lộ trình xếp lại theo lựa chọn mới. Bài đã học vẫn giữ nguyên.', stOfferT: 'Học từ chặng {chang}?', stOfferOk: 'Xếp lại lộ trình', stOfferNo: 'Giữ như cũ', stAskT: 'Bạn muốn học {kythi} từ đâu?', stAskTest: 'Chưa chắc? Làm bài kiểm tra ngắn', stAskDone: 'Bạn đang học chặng {chang}.', stAskEx: 'Bạn học kỳ thi nào trước?', endWait: 'Học đủ {thang} tháng, chỉ bắt đầu tính khi các chặng {kythi} mở đủ bài.', endOpen: 'Học {thang} tháng, tính từ {ngay} khi các chặng {kythi} mở đủ bài.', coAskBtn: 'Nhắn tư vấn viên để đặt mua', gMoPick: 'Kéo để chọn số tháng', zsCat: 'học phí {kythi}',
    gCcMoreMo: 'Xem chi tiết chặng', gCcTitleMo: 'Các chặng {kythi}',
    gfEnd: 'Xem kết quả', gfTestHint: 'Bài này chưa kiểm tra Nghe, Nói, Viết.', gfHpdQ: 'Mỗi ngày bạn học được bao lâu?', gxH05s: 'Ngày bận, học ít mà đều', gfLateZalo: 'Hỏi tư vấn viên qua Zalo cách kịp ngày thi', gtWhich: 'Chưa biết nên bắt đầu từ chặng nào?', gtWhichA: 'Trả lời vài câu để biết', 
    zaloTopic: 'lộ trình học',
    curOnly: 'Bạn chọn được tốc độ này khi trình độ hiện tại là {muc}.', curBtn: 'Xem {n} bài học', curCmp: 'So sánh chương trình từng tốc độ', curT: 'Chương trình {kythi} chặng {chang}', curSum: '{buoi} bài, khoảng {tuan}', curSum0: '{buoi} bài', curHpd: 'Tính theo mức học {gio} mỗi ngày, chưa gồm luyện đề', curClass: 'Lớp {lop} buổi mỗi tuần, tự học thêm {phut} phút mỗi ngày', curLearn: '{n} bài học mới', curReview: '{n} bài ôn', curTest: '{n} bài kiểm tra', curStage: 'Giai đoạn {so}, bài {tu} đến {den}', curPick: 'Chọn tốc độ {ten}',
    gfLegW: 'khoảng {tuan}', gfMockLeg: 'Luyện đề trước khi thi', gCcDurMo: '{buoi} bài · khoảng {tuan}', gCcWkNote: 'Thời gian tính theo mức học {gio} giờ mỗi ngày',
    vdMentor: 'Xem cách hỏi Mentor', vdNhan: 'Xem cách nhận voucher', vdCap: 'Xem cách cấp mã', vdDung: 'Dừng', vdChay: 'Chạy tiếp', vdLai: 'Xem lại', vdNote: 'Video không có tiếng.', vdErr: 'Chưa mở được video. Bạn thử lại sau nhé.', vdGoc: 'https://thetutors.edu.vn/assets/vd/',
    ckText: 'App dùng cookie để đo lượt xem và hiệu quả quảng cáo.', ckNo: 'Từ chối', ckYes: 'Đồng ý', ckOpen: 'Cài đặt cookie', ckO: 'Cho app dùng cookie để đo lượt xem và hiệu quả quảng cáo', ckLuu: 'Lưu', ckHuy: 'Đóng', ckXong: 'Đã lưu lựa chọn của bạn.',
    qcO: 'Đồng ý gửi số điện thoại đã mã hóa cho Facebook để đo quảng cáo. Không bắt buộc, từ 16 tuổi.',
    signupPrivacy: 'Họ tên, số điện thoại dùng để lưu tiến độ và hỗ trợ bạn. Tạo tài khoản là bạn đồng ý với {dieukhoan} và {baomat}. Dưới 16 tuổi cần cha mẹ đồng ý.', privacyLink: 'Chính sách bảo mật', privacyUrl: 'https://thetutors.edu.vn/chinh-sach-bao-mat/', acctDel: 'Gỡ tài khoản khỏi máy này', acctDelNote: 'Gỡ tài khoản khỏi trình duyệt này. Khóa đã mua và tiến độ vẫn giữ theo số điện thoại của bạn. Muốn xóa hẳn, bạn nhắn trung tâm nhé.', acctDelBtn: 'Gỡ tài khoản', acctDelSure: 'Bấm lần nữa để gỡ', gCcMonth: 'tháng', gtListen: "Nghe", gtFlip: "Xem nghĩa", gtNextW: "Từ tiếp", gtTypeL: "Gõ lại câu trên", gtTypeP: "Bạn gõ lại câu trên để đo tốc độ", gtNoTts: "Trình duyệt này chưa đọc được câu mẫu. Bạn vẫn thử được module trong app trên Chrome, Safari hoặc Edge.", gtDictH: "Bạn bấm nghe rồi gõ lại câu nghe được", gtDictL: "Gõ câu vừa nghe", gtCheck: "Kiểm tra", gtPicL: "Gõ từ tiếng Anh của hình", gtPicP: "Từ tiếng Anh là…", gtHint: "Gợi ý 1 chữ", gtNoMic2: "Bạn nghe câu mẫu rồi đọc to theo. Trình duyệt này chưa ghi âm được nên bạn chưa nghe lại được giọng mình.", gtRec: "Nói theo (5 giây)", gtMine: "Nghe lại giọng bạn", gtShH: "Bạn nghe câu mẫu, bấm Nói theo rồi đọc to. Bản ghi âm chỉ lưu trên máy này.", gtRedo: "Ghép lại", gtDone: "Bạn đã thử", gtOpen: "Vào module", guestMoreExp: "+{n} {dv} nữa · mở khi gia hạn khóa", testLockQ: "Dạng câu này nằm trong các đề của khóa {ky}", testTryExp: "Khóa {ky} của bạn đã hết hạn. Bạn vẫn làm được {luyen} đề luyện, {thithu} đề thi thử miễn phí và mở lại các đề đã làm.", lockLineExp: "Mở khi gia hạn khóa", testLockT: "Đề này mở khi bạn có khóa {ky} còn hạn", testLockX: "Bạn đang dùng thử vài đề {ky}. Các đề còn lại nằm trong khóa học.", testLockExpT: "Khóa {ky} của bạn đã hết hạn", testLockExpX: "Bài đã làm vẫn được giữ. Bạn gia hạn khóa để làm tiếp nhé.", testLockB: "Xem khóa {ky}", testLockExpB: "Gia hạn khóa", testLockBack: "Về danh sách đề", gtT2btn: "Tạo tài khoản miễn phí", gtNudge: "Bạn đã thử {n} module. Bạn tạo tài khoản miễn phí để lưu lại phần đã làm nhé.", gtHide: "Ẩn nghĩa", gtVocEnd: "Bạn đã xem hết {n} từ mẫu. Bạn vào module để học tiếp các topic khác nhé.", gtAllOk: "Đúng hết cả câu!", gtDictR: "Đúng {a}/{b} từ. Đáp án: {s}", gtPhOk: "Ghép đúng câu mở thư trang trọng!", gtPhNo: "Chưa đúng thứ tự. Bạn bấm Ghép lại để thử lần nữa nhé.", gtShDone: "Xong rồi. Bạn nghe lại giọng mình và so với câu mẫu nhé.", gtRecing: "Đang ghi…", gtMicNo: "App chưa được dùng micro. Bạn cho phép micro trên trình duyệt rồi bấm lại nhé.", gtWpm: "Bạn gõ {n} từ mỗi phút. Module có lưu kỷ lục để bạn tự vượt mình.", gtTypeOk: "Bạn chép đúng cả câu rồi. Module sẽ đo tốc độ và lưu kỷ lục của bạn.", gtPicEnd: "Bạn đã làm xong {n} hình dùng thử. Bạn vào module để luyện tiếp nhé.", 
    gAsk: 'Hoặc nhắn Zalo ngay', gHaveAcc: 'Đã có tài khoản?', gBuddy: 'Học thử một bài với mình nhé, chưa cần tài khoản đâu!',
    sideDoneS: 'Đã học thử xong', sideDoneB: 'Chọn lộ trình để học tiếp', sideTopic: 'Chủ đề', fHomeT: 'Học thử miễn phí', fHomeTExp: 'Bạn vẫn làm được', fHomeAExp: 'Đề luyện tập miễn phí', fHomeBExp: 'Đề thi thử miễn phí', gmRowAll: 'Xem tất cả', homeMineExp: 'Chặng đã học', homeMineExp0: 'Chặng của bạn', ccGo: 'Vào học', ccSeeExp: 'Xem lại', plLockT: 'Có khóa học thì app chia việc từng ngày', plLockS: 'Bạn chọn lộ trình trước, rồi đặt ngày thi ở đây.', plLockOrd: 'Trung tâm xác nhận đơn xong là bạn đặt được ngày thi ở đây.', plLockExp: 'Khóa của bạn đã hết hạn. Gia hạn xong, lịch học hiện lại ở đây.', plSoon: 'Lịch này tính các bài đã mở. Có bài mới, app xếp tiếp cho bạn.', erNoT: 'Trung tâm nhận đăng ký thi VSTEP và APTIS', erNoS: 'Với TOEIC, bạn đăng ký thẳng với đơn vị tổ chức thi nhé.', erNoGo: 'Đăng ký VSTEP, APTIS', ohCodeT: 'Bạn có mã kích hoạt?', hmMNot: 'Chưa có phòng Mentor nào mở.', fHomeA: 'Làm thử đề luyện tập', fHomeB: 'Làm thử đề thi thử', fHomeD: 'Hỏi Mentor {n} câu miễn phí', fHomeAS: '{n} đề {ky}. Làm xong là xem được đáp án và giải thích từng câu.', fHomeAG: 'Luyện đề', fHomeBS: '{n} đề {ky} đủ các phần thi, có bấm giờ như lúc thi thật.', fHomeBG: 'Vào thi thử', fHomeDS: 'Mentor là người thật, giúp bạn gỡ chỗ khó hoặc chữa một bài ngắn.', fHomeDG: 'Gửi câu hỏi', fHomeEmpty: 'Bạn chưa mua lộ trình nào.', mineMods: 'Module luyện thêm', mineModsSub: 'Bạn làm thử ngay tại đây, hoặc mở module để học đủ bài.',
    sideMine: 'Tiếp tục học', sideMineC: 'Chặng đang học', stageName: '{kythi} chặng {chang}', stageFast: 'tốc độ nhanh', stageRush: 'cấp tốc', grpMine: 'Mục tiêu của bạn', expNone: 'Bạn chưa mua lộ trình nào.', expAn: 'Một khóa của bạn đang tạm đóng để cập nhật. Bài đã học vẫn còn nguyên. Bạn nhắn tư vấn viên để được hỗ trợ.', grpNow: 'Bạn đang học', grpGoal: '{kythi} {dich}', grpAll: 'Cho mọi mục tiêu', progFresh: 'Bạn học một bài hoặc làm một đề luyện để xem kỹ năng cần luyện thêm.', progFreshLes: 'Bạn học một bài để xem kỹ năng cần luyện thêm.', progNoHist: 'Bạn chưa làm bài nào. Bạn vào Luyện tập để làm đề đầu tiên nhé.', /* thanh bên; nhãn nhóm đề ở Luyện tập, Thi thử */
    
    durHead: '{buoi} bài · {gio} giờ · {tuan}', durSub: 'Mỗi bài {moiBuoi}, {soBuoi} bài/tuần.', durWk: '{buoi} bài · khoảng {tuan}', durWkCls: '{buoi} buổi · khoảng {tuan}', durWkSub: 'Thời lượng tính theo {gio} học mỗi ngày, {ngay} ngày một tuần.', durWkApp: 'Mỗi bài khoảng {phut} phút học trên app, còn lại để ôn và làm bài tập, tính tròn {tong} giờ.', /* trang khóa › Thời lượng (khóa có số phút và số buổi/tuần theo chính sách sale): {buoi} số buổi, {gio} tổng giờ, {tuan} số tuần, {moiBuoi} thời lượng một buổi, {soBuoi} số buổi mỗi tuần */
    heroNoteFixed: 'Mỗi bài dài {thoiluong}. Riêng phần học trên app, bạn cần khoảng {tuhoc}.', /* khóa tính cố định thời lượng buổi (vd 2 giờ theo chính sách sale): tách rõ buổi của khóa với phần học trên app (anh chốt 18/12/2026: "Buổi" = buổi của khóa; số phút trên app luôn ghi kèm "học trên app") */
    profProgT: 'Tiến độ', profProgS: 'Xem kết quả, thời gian học và kỹ năng còn yếu', /* thẻ vào trang Tiến độ ở Hồ sơ (chỉ hiện trên điện thoại: thanh dưới không có mục Tiến độ; anh chốt 18/12/2026) */
    appPart: 'gồm cả ôn lại và làm bài tập', partRange: '{a} đến {b}', cdParts: 'Mỗi bài có {n} phần ngắn, kèm đáp án giải thích và tự đánh giá.', buyMo: 'Mua {thang} tháng · {gia}', /* nhãn đi kèm số phút phần học trên app của một buổi, ở khóa tính cố định thời lượng buổi (Lộ trình, danh sách buổi trong bài học) */
    /* Buổi học: bài giảng dạng chữ, bộ câu hỏi, bài nói, bài viết (next/man/bai-hoc/) */
    tourMoi: 'Muốn biết Trang chủ có gì?', tourMoiB: 'Xem nhanh', histPhan: 'Chưa đủ nửa đề, không tính', rdoLeft: 'Bài này còn {n} câu sai.', rdoAll: 'Bạn đã sửa hết câu sai của bài này.', boQuaT: 'Chấm câu bạn đã chọn?', boQuaX: 'Bạn đã chọn đáp án mà chưa bấm Kiểm tra.', boQuaCham: 'Chấm luôn', boQuaBo: 'Bỏ qua', coGonDoi: 'Đổi gói khác', hanCon: 'hạn học còn {n} ngày', lsSo: 'Bạn đúng {dung}/{tong} câu', lsFbQ: 'Đúng {dung}/{tong}', lsFbOk: 'Đúng rồi', lsFbNo: 'Chưa đúng', lsFbDone: 'Đã làm xong', lsFbMore: 'Mở lại nhận xét', lsSc: 'Lời thoại mở khi chấm xong', lsNgheCau: 'Mỗi câu một đoạn nghe riêng.', lsNgheSau: 'Bạn viết xong, bấm Kiểm tra thì nút nghe hiện ở đây.', lsNgheKt: 'Bạn tự làm từng câu trước, xong rồi mới bấm nghe để kiểm tra.', lsNgheCauT: 'Kiểm tra xong là xem được lời thoại.', lsScXem: 'Lời thoại', lsScAn: 'Ẩn lời thoại', lsScLock: 'Kiểm tra xong là xem được lời thoại',
    tcLv: 'Xếp bậc từ B1 đến C1', histTrang: 'Chưa làm câu nào', lsSoBo: 'Đúng {dung}/{lam} câu đã làm, còn {con} câu chưa làm', durMock: 'thêm {tuan} luyện đề', heroPart: 'Bạn đang dở Phần {i}/{n}: {ten}', heroWrong: 'Còn {n} câu sai chờ làm lại', plAskT: 'Bạn dự định thi khoảng {ngay}', plAskS: 'App lấy từ câu trả lời lúc tư vấn. Bạn xác nhận ngày này để có việc cần làm từng ngày.', plAskBtn: 'Xác nhận ngày thi', heroNewT: 'Bắt đầu từ mục tiêu của bạn', lsTodo: 'Bạn còn {n} câu chưa làm', lsPhanN: 'Xong {a}/{b} phần', lsPrevAria: 'Câu trước', lsNextAria: 'Câu tiếp theo', lsTodoX: 'Bạn làm nốt để biết mình nắm phần này tới đâu nhé.', lsPartDone: 'Bạn đã làm xong phần này', lsSelfDone: 'Phần này bạn tự chấm nên app không tính câu đúng, sai.', lsNeed: 'Bạn nên làm đúng từ {pct}% rồi hãy sang phần sau. Muốn học tiếp ngay cũng được.',
    
    docChonL: 'Đọc khi chọn', docChonLai: 'Nghe đáp án',
    lsTruoc: 'Học trước', lsTruocX: 'Ít thời gian thì học {n} phần có nhãn Học trước, khoảng {gio}. Phần còn lại học sau.',
    lsThem: 'Luyện thêm', lsThemGo: 'Học phần luyện thêm', lsThemX: 'Bạn đã học xong phần chính của bài. Còn {n} phần luyện thêm (khoảng {phut} phút), bạn làm ngay hoặc để dịp khác, bài sau vẫn mở bình thường.', lsThemBo: 'Để sau, sang cuối bài',
    lsEndK: 'Cuối bài học', lsSelf: 'Tự đánh giá', lsEndSelf: 'Còn phần tự đánh giá', lsEndDone: 'Đã hoàn thành', lsEndNew: 'Sẵn sàng', lsSkipN: '{n} câu chưa làm',
    kcDau: '{n} câu chấm điểm', kcDuoi: 'chấm điểm', kcSo: 'Bạn đúng {dung}/{tong} câu chấm điểm', kcDong: 'Phần này có {n} câu không chấm điểm: {ds}.', kcThe: 'bộ thẻ từ', kcNoi: 'bài nói', kcViet: 'bài viết', kcGiang: 'bài giảng', /* phần có câu không chấm điểm (docs/10 mục 60) */
    lsSesDone: 'Bạn đã hoàn thành Bài {n}', lsHome: 'Về Trang chủ', lsToCourse: 'Xem các bài của khóa',
    lsSome: 'Bạn đạt mốc rồi. Vẫn còn {n} câu sai, làm lại cho chắc nhé.', audioFail: 'Chưa mở được file nghe. Bạn kiểm tra mạng rồi bấm nghe lại nhé.', lsTheory: 'Bài giảng', lsKemQ: 'Bài làm', lsSangLam: 'Sang bài làm', lsDe: 'Đề bài', lsClock: 'Bấm giờ {n} phút', lsClockLeft: 'Còn {x}', lsClockEnd: 'Hết giờ', lsClockStop: 'Dừng bấm giờ', lsClockSay: 'Hết giờ rồi. Bạn bấm Kiểm tra để xem mình làm được bao nhiêu nhé.', lsRich: 'Bài đọc', lsSetAsk: 'Làm câu sau.', lsNgheT: 'Bài nghe', lsNgheAsk: 'Nghe rồi trả lời các câu bên dưới.', lsCanCau: 'Còn {n} câu chưa làm', lsGomX: 'Lời giải nằm ngay dưới từng câu.', lsReadAsk: 'Bạn đọc bài rồi trả lời các câu hỏi.', lsRead: 'Đã đọc xong', lsReadDone: 'Đọc xong bài giảng rồi!', lsHints: 'Gợi ý triển khai', lsNoSample: 'Bạn nghe lại phần ghi âm rồi so với tiêu chí tự chấm nhé.', lsWritePh: 'Viết bài của bạn ở đây…',
    coPriceNew: 'Ưu đãi vừa thay đổi. Học phí hiện là {gia}, bạn xem lại rồi bấm Thanh toán nhé.',
    lsMauDung: 'Dừng', lsMauNghe: 'Nghe bài mẫu', lsNgheBo: 'Nghe cả bộ', lsSkip: 'Chưa làm', nopT: 'Nộp phần {ten}?', nopX: 'Nộp rồi thì không quay lại sửa được.', nopViet: '{ten} mới có {n}/{min} từ.', nopNoi: 'Còn {n} câu bạn chưa nói.', nopNo: 'Làm tiếp', lsCanDien: 'Còn {n} ô chưa điền', ownShort: 'Hạn còn {con} ngày, lộ trình này cần khoảng {can} ngày. Bạn cứ học, khi gần hết thì gia hạn.', spName: 'Tốc độ {ten}', spMin: 'Ít nhất {gio} mỗi ngày', spSoon: 'Đang soạn', spClass: 'Lớp có giáo viên', spFee: 'Lớp trực tuyến có giáo viên, học phí riêng {gia}.', spGroup: 'Các tốc độ học của chặng {chang}', spNow: 'Bạn đang học {tocdo}. Đổi qua lại lúc nào cũng được, bài đã học vẫn giữ.', spFollow: 'Đang theo', spPick: 'Học theo tốc độ này', stNow: 'Bạn đang học chặng {chang}. Đổi lại lúc nào cũng được, bài đã học vẫn giữ.', stPick: 'Học chặng này', stLift: 'Mục tiêu của bạn sẽ đổi thành {daura}.', stLifted: 'Mục tiêu đổi thành {daura}.', chStage: 'Chọn chặng', chSpeed: 'Chọn tốc độ học', chGo: 'Học chặng {chang}, {tocdo}', chGo0: 'Chọn chặng trước', passTamT: 'Đặt mật khẩu mới của bạn', passTam: 'Mật khẩu tạm bạn vừa dùng', ordLockT: 'Đơn của bạn đang chờ xác nhận', ordLockP: 'Trung tâm xác nhận xong, bạn vào học được ngay.', picLoi: 'Chưa tải được tranh của câu này.', picTai: 'Tải lại', lsLamNot: 'Làm nốt {n} câu', lsCanXep: 'Còn {n} mảnh chưa xếp', lsReadDe: 'Đọc xong đề rồi, giờ làm nhé!', lsNghe: 'Bấm để nghe, nghe lại được nhiều lần.', lsSpeakDone: 'Xong! Bạn so với bài mẫu rồi tự chấm nhé.', lsSampleT: 'Bài mẫu', lsSqT: 'Câu', lsHintLine: 'Gợi ý: {x}', lsMatchBtn: 'Còn {n} cặp chưa nối', lsMatchA: '1. Chọn một câu ở nhóm này', lsMatchB: '2. Chọn câu đi cùng ở nhóm này', lsWriteTag: 'Bài viết', qxWcDu: '{n} từ, dài hơn đề yêu cầu ({a} đến {b})', lsNote: 'Lưu ý', arChecks: 'Tự nghe lại theo từng ý', arGuide: 'Cách đọc',
    lsTrongT: 'Còn {n} câu chưa làm', lsTrongX: 'Bạn chưa làm câu {ds}. Câu để trống không có điểm và không vào Sổ câu sai.', lsTrongNop: 'Nộp luôn', rlDoan: 'Đọc {doan} ngay ở đây', lsTrongXem: 'Xem kết quả luôn', lsBoDung: 'Các câu đã làm đều đúng. Còn {n} câu chưa làm.', lsRedoN: 'Làm lại {n} câu sai', lsRedoBo: 'Làm nốt {n} câu', lsRedoCa: 'Làm {n} câu sai và chưa làm', lsRank: 'Xếp loại phần này', lsDau: 'Đây là mức bạn đang có. Học hết khóa, bạn so lại để thấy mình tiến tới đâu.', lsDauYeu: 'Đây là mức bạn đang có. Bạn xem qua khóa {khoa} trước thì học khóa này đỡ hụt hơn.', lsDauYeu0: 'Đây là mức bạn đang có. Bạn học chậm các bài đầu và xem kỹ lời giải nhé.', lsDau1: 'Lần đầu bạn đúng {a}/{b} câu.', lsDauXem: 'Xem khóa {khoa}', lsTrongNo: 'Làm nốt', lsLamLai: 'Làm lại', lsCanLat: 'Còn {n} thẻ chưa lật', lsCanViet: 'Viết từ {n} từ là nộp được', lsCanNoi: 'Bấm ghi âm và nói để xem bài mẫu', lsCanLam: 'Làm xong rồi bấm nút này', lsSangCau: 'Sang câu hỏi', lsAnsAll: 'đáp án từng câu', lsProgAria: 'Câu {i} trên {n}, bấm để chọn câu khác', qxNoGap: 'Chưa đúng', lsMatchFix: 'Cặp đúng', lsMatchNo: 'Chưa cặp nào đúng. Cặp đúng ghi ngay dưới từng câu.', lsRecGo: 'Nói tiếp', lsRecFirst: 'Nói xong mới xem mẫu', lsRecFirst0: 'Bạn nói thử trước nhé', prNote: 'Bấm vào một đề, app hỏi bạn muốn bấm giờ hay không.', 
    /* Soạn bài trước khi nói (src/js/soan-noi.js) */
    snOpen: 'Soạn bài trước khi nói', snOpenX: 'Không bắt buộc, không tính giờ. Viết xong vừa nhìn vừa nói.', snTitle: 'Bài soạn của bạn', snMine: 'Bài soạn của bạn', snPh: 'Viết ý chính hoặc cả câu trả lời. Lúc ghi âm, bài soạn vẫn hiện ở đây để bạn nhìn theo.', snHints: 'Chèn gợi ý', snShut: 'Thu gọn',
    snFree: 'Không tính giờ, app tự lưu.', snCount: '{n} từ, nói khoảng {phut} / {gioihan}', snLong: '{n} từ, nói khoảng {phut}, hơi dài so với {gioihan}', snMore: 'Viết thêm {n} từ hoặc bấm nói để xong câu này', snHide: 'Ẩn để tự nói', snShow: 'Hiện bài soạn',
    snDone: 'Viết xong, xem bài mẫu', snDone0: 'Viết xong', snWrote: 'Viết xong rồi!', snWroteX: 'Bạn chưa ghi âm câu này. Khi tiện, bấm nút nói ở trên và đọc theo bài soạn nhé.',
    /* Dạng câu hỏi thêm (src/js/qt-them.js) */
    qxReuse: 'Một mục có thể dùng nhiều lần.', qxFirst: 'câu cho sẵn', qxNext: 'Bấm câu tiếp theo ở dưới', qxSample: 'Bài mẫu', qxPicN: 'Tranh {n}',
    qxWc: '{n} từ, đề yêu cầu {a} đến {b}', qxWcMin: '{n} từ, đề yêu cầu từ {a}', qxMwDone: 'Bài mẫu hiện dưới từng ô để bạn so sánh.', qxRdDone: 'Bạn nghe giọng mẫu, rồi nghe lại bài của mình để so sánh.', qxFix: 'Đáp án đúng được ghi ngay cạnh chỗ sai.',
    ptTitle: 'Đúng {dung}/{tong} ý', ptKeep: 'Bạn xem lại {con} ý còn lại nhé.', ptEach: 'Lời giải nằm ở trên.', ptNo: 'Bạn đúng {dung}/{tong} ý.', ptBook: 'Đúng {dung}/{tong} ý',
    ptEnd: 'Có {n} câu bạn đúng một phần.',
    qxStart: 'Bắt đầu', qxAsk: 'Đang mở micro…', qxSkip: 'Nói luôn', qxStop: 'Dừng', qxAgain: 'Làm lại', qxIdle: 'Bạn có {b} để nói.', qxIdleP: 'Bạn có {a} để chuẩn bị, rồi {b} để nói.', qxAskX: 'Khi trình duyệt hỏi quyền dùng micro, bạn bấm Cho phép nhé.',
    qxPrepX: 'Bạn đang có thời gian chuẩn bị. Khi hết giờ, app sẽ tự chuyển sang phần nói.', qxGoX: 'Đang ghi âm, bạn nói to nhé.', qxEndX: 'Bạn nghe lại bài của mình rồi tự chấm theo các ý dưới đây.', qxGoN: 'Bạn nói to nhé, đồng hồ đang chạy.', qxShort: 'Bạn mới nói rất ngắn. Bạn bấm Làm lại để nói thêm nhé.', qxEndN: 'Hết giờ. Bạn tự chấm theo các ý dưới đây.', qxNoMic: 'Chưa ghi âm được trên máy này. Bạn cứ nói to theo đồng hồ rồi tự chấm.',
    /* Video tương tác (src/js/views/tvideo.js) */
    tvDesc: 'Video sẽ dừng lại {n} lần để hỏi bạn. Muốn xem lại đoạn nào, bạn bấm vào chấm của đoạn đó trên thanh ngay dưới video.', tvStart: 'Bắt đầu xem', tvFast: 'Cho phép bấm nhanh', tvFastX: 'Chỉ có ở bài demo', tvBoQua: 'Bỏ qua phần này', tvNextQ: 'Tới câu kế tiếp', tvSkim: 'Bạn mới xem lướt, chưa làm câu nào', tvSkimX: 'Khi bạn làm hết các câu, app mới tính được kết quả.', tvSkimN: 'Bạn đã làm {n}/{t} câu', tvSkimGoN: 'Làm câu còn lại', tvBrTagA: 'Xem xong đoạn này, bạn học tiếp nhé', tvSkimGo: 'Tới câu 1', tvSkipN: 'Còn {n} câu chưa làm.', tvSeek: 'Tua bài giảng', tvMarkTo: 'Bấm để tới câu này', tvLoad: 'Đang mở bài giảng', tvTitle: 'Bài {buoi} · Phần {phan}', tvResume: 'Xem tiếp', tvLen: '{n} câu hỏi · khoảng {phut} phút cả nghe và trả lời', tvPaused: 'Bài giảng đang dừng', tvTap: 'Bạn chạm vào khung hình để phát. Nếu đang có quảng cáo, bài học sẽ chạy ngay sau đó.',
    tvSeg: 'Đoạn {n}', tvCue: 'Sắp tới câu {n}', tvCueStop: 'Dừng một chút, tới câu {n}', tvCueX: 'Sắp có câu hỏi', tvQx: 'Câu luyện thêm', tvHome: 'Về chỗ đang học', tvCnt: '{n}/{t} câu', tvMark: 'Câu {n}, phút {t}', tvMarkGo: 'Bấm để xem lại đoạn này', tvQ: 'Câu {n}', tvAskL: 'Câu hỏi trong bài giảng', tvSend: 'Trả lời', tvReplay: 'Xem lại đoạn này', tvOk: 'Đúng rồi', tvNo: 'Chưa đúng', tvAns: 'Đáp án: {a}', tvYou: 'Bạn chọn: {a}',
    tvNext: 'Xem tiếp', tvAgain: 'Xem lại đoạn này', tvToEnd: 'Xem kết quả', tvNextIs: 'Tiếp theo: {ten}', tvHold: 'Dừng để đọc', tvHint: 'Bạn xem lại đoạn này rồi thử lần nữa nhé. Kết quả chỉ tính lần đầu.', tvSkip: 'Đi tiếp', tvAnsLock: 'Đáp án mở khi bạn xem xong bài giảng.', tvRv: 'Ôn xong bài giảng!', tvRvX: 'Kết quả vẫn tính theo lần làm đầu.', tvFoot: 'Bạn xem hết bài giảng thì kết quả mới được lưu', tvNoAsk: 'Bạn đã xem hết bài giảng.', tvWatchAgain: 'Xem lại bài giảng từ đầu',
    tvBr: 'Tiếp theo là phần giải thích cho: {a}', tvBrOk: 'Tiếp theo là phần giải thích vì sao câu này đúng', tvBrGo: 'Xem giải thích', tvBrTime: 'Giải thích {a} / {b}', tvTapF: 'Bấm để xem tiếp', tvBrX: 'Tiếp theo là phần giải thích chỗ chưa đúng', tvBrTag: 'Giải thích cho câu trả lời của bạn',
    tvPlay: 'Phát', tvPause: 'Tạm dừng', tvBack: 'Lùi 10 giây', tvRate: 'Tốc độ phát',
    tvSkipT: 'Bỏ qua bài giảng?', tvSkipX: 'Bạn chưa xem hết nên phần này chưa được tính. App nhớ chỗ đang xem để bạn quay lại sau.', tvSkipBack: 'Xem tiếp', tvSkipGo: 'Vẫn bỏ qua', tvLeftT: 'Bạn chưa xem hết bài giảng', tvLeftX: 'App đã nhớ chỗ bạn đang xem. Xem hết rồi phần này mới được tính.', tvLeftGo: 'Xem tiếp bài giảng', tvNoneT: 'Bài giảng đang được cập nhật', tvNoneX: 'Bạn bấm Bỏ qua để làm câu khác trước nhé. Khi có bài giảng, app sẽ hiện ở đây.',
    tvErrGone: 'Bài giảng này đang không mở được', tvErrGoneX: 'Video có thể đã bị gỡ hoặc không cho phát trong app. Bạn vẫn làm được các câu hỏi của bài.', tvErrNet: 'Chưa tải được bài giảng', tvErrNetX: 'Bạn kiểm tra mạng rồi thử lại nhé. Nếu mạng bạn đang dùng chặn YouTube, bạn vẫn làm được các câu hỏi của bài.',
    tvOpenYt: 'Mở trên YouTube', tvNoVid: 'Làm câu hỏi, không xem bài giảng', tvRetry: 'Thử lại', tvNoNote: 'Đoạn này chỉ có trong video, không có ghi chú.',
    fmtNote: 'Tổng thời gian làm bài khoảng 172 phút. Thông tin theo định dạng đề VSTEP.3-5 của Trung tâm Khảo thí ĐHQGHN.',
    /* Đề thi thử TOEIC (views/mock-sets.js). tsScaleL, tsScaleR: bảng quy điểm ước lượng, "số câu đúng trên 100:điểm" */
    tsNghe: 'Câu {cau}', tsNghe2: 'Câu {cau}', tsCau: 'Câu {cau}', tsCau2: 'Câu {cau}', tsPlay: 'Bấm để nghe. Còn {n} lượt.', tsHeard: 'Đã nghe xong', tsCut: 'Bài nghe bị ngắt, bấm để nghe tiếp', tsQ1: 'Chọn câu tả đúng bức tranh', tsQ2: 'Chọn câu đáp hợp nhất',
    tsAuto: 'Tự phát câu kế như phòng thi', tsWait: 'Câu {cau} phát sau {giay} giây', tsNow: 'Phát ngay', tsHold: 'Tạm dừng',
    tsEst: 'Điểm TOEIC ước lượng', tsEstLR: 'Nghe khoảng {nghe}, Đọc khoảng {doc}', tsEstNote: 'Mỗi đợt thi quy điểm hơi khác nhau, nên bạn chỉ dùng số này để biết mình đang ở khoảng nào.',
    tsScaleL: '0:5, 10:20, 20:75, 30:130, 40:185, 50:245, 60:300, 70:355, 80:410, 90:465, 96:495, 100:495', tsScaleR: '0:5, 10:10, 20:50, 30:100, 40:155, 50:215, 60:275, 70:330, 80:385, 90:440, 100:495',
    mkNoteToeic: 'Đề do The Tutors tự soạn theo cấu trúc TOEIC Listening & Reading, không phải đề của ETS. Độ khó ở mức vừa.',
    fmtNoteToeic: 'Tổng 200 câu, khoảng 120 phút, thang điểm 10–990 (Nghe 5–495, Đọc 5–495). Bài thi do ETS xây dựng. The Tutors không đại diện cho ETS.',
    earlyOther: 'Khóa {kythi} cũng được giảm đúng số tiền này.', /* dòng thêm ở dải Early bird khi có kỳ thi bán giá riêng */
    testEmptyT: 'Chưa có đề {loai} {kythi}', testEmptyXP: 'Đề thi thử {kythi} đang được soạn. Trong lúc chờ, bạn luyện bằng video bài học và các đề ở trang Luyện tập nhé.', testEmptyX: 'Đề {kythi} đang được soạn. Trong lúc chờ, bạn luyện bằng các câu hỏi có sẵn trong video bài học nhé.', testEmptyB: 'Mở bài học video', testEmptyC: 'Xem lộ trình',
    tvCourse: 'Mỗi bài là một video có câu hỏi xen giữa.',
    heroNote: 'Mỗi bài {thoiluong}.', /* {thoiluong}: thời lượng một buổi của khóa đang học ("2 giờ" nếu khóa ghi cố định, không thì "khoảng N phút"); {phut}: số phút */
    lessonLoading: 'Đang mở bài học…', pageLoading: 'Đang mở trang…', pageLoadFail: 'Chưa mở được trang. Kiểm tra mạng rồi thử lại.',
    lessonLoadFail: 'Chưa tải được bài học. Bạn kiểm tra mạng rồi thử lại nhé.',
    lessonLoadRetry: 'Thử lại', manLoi: 'Màn này vừa gặp lỗi. Bạn bấm Thử lại nhé, kết quả đã làm vẫn còn.',
    toastClose: 'Đóng thông báo', /* chữ đọc cho trình đọc màn hình và chú thích khi rê chuột vào nút X của thông báo nổi */
    
    ownedNext: 'Học tiếp',
    ownedStart: 'Bắt đầu từ',
    ownedAllDone: 'Đã học xong chặng này',
    ownedDone: 'Đã học {n}/{tong} bài',
    
    /* Đề Luyện tập trích từ Thi thử (de-luyen.js, TheoDang.tsx, 28/12/2026). deGoc: kho file nghe, ảnh của đề (tạm phát từ OLMS). dl<Mã>: tên dạng, dl<Mã>T: mô tả */
    deGoc: 'https://olms.ieltsthetutors.edu.vn/api/media/file/', ltTab: 'Cách luyện', ltDang: 'Theo dạng', ltMini: 'Đề mini', ltDangS: 'Mỗi thẻ là một dạng bài. Bạn yếu dạng nào thì làm dạng đó.', ltMiniS: 'Mỗi đề là một kỹ năng, gồm các dạng chính của đề thật nhưng ngắn hơn.', ltXong: 'xong {n}/{tong} {don}', ltThu: 'làm thử {n}/{tong} {don}', ltLam: 'Làm {don} {n}', ltTiep: 'Làm tiếp {don} {n}', ltLai: 'Làm lại {don} {n}', ltChon: 'Chọn {don}', ltChonS: 'Bấm một số để làm {don} đó.', ltChonKhoa: 'Bạn đang dùng thử. Các {don} còn lại mở khi bạn có khóa {ky} còn hạn.', ltKhoa: 'chưa mở', cgT: 'Bạn muốn làm bài kiểu nào?', cgCo: 'Có bấm giờ', cgCoS: '{phut} phút, làm như đi thi. Nộp bài mới xem đáp án, hết giờ thì bài tự nộp.', cgCoViet: '{phut} phút, làm như đi thi. Nộp bài mới xem bài mẫu, hết giờ thì bài tự nộp.', cgCoNoi: 'Chuẩn bị và nói theo đồng hồ như đi thi, không soạn bài trước.', cgKhong: 'Không bấm giờ', cgKhongS: 'Làm thoải mái, xong từng câu là xem được đáp án.', cgKhongViet: 'Làm thoải mái, xem bài mẫu lúc nào cũng được.', cgKhongNoi: 'Được soạn bài trước, nhìn bài soạn khi nói.', cgPlan: 'Lúc vào bài, bạn chọn có bấm giờ hay không', cgMau: 'Bài mẫu hiện sau khi bạn nộp bài.', cgThoat: 'Bài làm dở được giữ trong tab này nhưng đồng hồ vẫn chạy khi bạn thoát. Khi hết giờ, bài tự nộp.', ltTrich: 'Trích từ {de}', ltDaGap: 'đã gặp ở Thi thử', ltKhac: 'Đề khác', ltTrong: 'Chưa có đề {ky} cho phần này.', ltVietXong: 'Đã nộp bài', ltVietSo: 'App chưa chấm bài viết. Bạn so bài của mình với bài mẫu ở từng câu nhé.', deTamT: 'Đề {ky} đang tạm khóa', deTamS: 'Các đề {ky} đang được cập nhật nên tạm khóa. Bài bạn đã làm vẫn xem lại được.', mkEv: 'Câu chứa đáp án', mkIntro: 'Đề có đủ các phần như đề thi thật.', mkThieu: '{kynang} chưa có {phan}. Điểm tính trên các phần đang có.', mkGiu: 'Đề thi thử trọn vẹn', mkGiuS: 'Các đề này không đưa sang Luyện tập, hợp để thử sức trước ngày thi.', mkCon: 'Đề có câu trong Luyện tập', mkConS: 'Bạn có thể đã gặp một số câu khi luyện.', mkDaLuyen: 'đã luyện {n}%', mkNoteVstep: 'Đề do đội ngũ IELTS The Tutors biên soạn theo định dạng VSTEP bậc 3-5 của Bộ GD&ĐT (Quyết định 729/QĐ-BGDĐT), không phải đề thi chính thức. Điểm chỉ mang tính tham khảo.', mkNoteAptis: 'Đề do đội ngũ IELTS The Tutors biên soạn theo dạng đề APTIS General, không phải đề thi chính thức. Kết quả chỉ mang tính tham khảo.', dlTrong: 'Chỗ trống {n}',
    dlVTb: 'Thông báo ngắn', dlVTbT: 'Part 1, 8 câu. Mỗi câu một đoạn nghe ngắn.', dlVHt: 'Hội thoại', dlVHtT: 'Part 2, một cuộc nói chuyện, 4 câu.', dlVBn: 'Bài nói dài', dlVBnT: 'Part 3, một bài nói, 5 câu.', dlVDoc: 'Bài đọc', dlVDocT: 'Một bài đọc, 10 câu.', dlVThu: 'Viết thư', dlVThuT: 'Task 1, viết thư ít nhất 120 từ.', dlVLuan: 'Viết luận', dlVLuanT: 'Task 2, viết bài luận ít nhất 250 từ.', dlVN1: 'Giao tiếp xã hội', dlVN1T: 'Part 1, trả lời các câu hỏi về đời sống.', dlVN2: 'Thảo luận giải pháp', dlVN2T: 'Part 2, chọn một trong ba phương án và nói lý do.', dlVN3: 'Phát triển chủ đề', dlVN3T: 'Part 3, nói theo gợi ý rồi trả lời câu hỏi thêm.', dlAD1: 'Điền từ', dlAD1T: 'Part 1, chọn từ cho 5 chỗ trống trong một đoạn ngắn.', dlAD2: 'Sắp xếp câu', dlAD2T: 'Part 2, xếp các câu thành đoạn văn đúng thứ tự.', dlAD3: 'Đọc ý kiến bốn người', dlAD3T: 'Part 3, đọc bốn người viết, chọn đúng người cho 7 câu.', dlAD4: 'Ghép tiêu đề', dlAD4T: 'Part 4, chọn tiêu đề cho 7 đoạn của một bài dài.', dlAC1: 'Ngữ pháp', dlAC1T: '25 câu, mỗi câu 3 phương án.', dlAC2: 'Từ vựng', dlAC2T: '25 câu về nghĩa của từ và từ hay đi cùng nhau.', dlAN1: 'Thông tin ngắn', dlAN1T: 'Part 1, mỗi câu một đoạn nghe ngắn.', dlAN2: 'Ghép người nói', dlAN2T: 'Part 2, nghe bốn người, ghép mỗi người với một ý.', dlAN3: 'Nam, nữ hay cả hai', dlAN3T: 'Part 3, nghe hai người, chọn ai có ý đó.', dlAN4: 'Độc thoại', dlAN4T: 'Part 4, nghe hai bài nói, mỗi bài 2 câu.', dlAV1: 'Trả lời ngắn', dlAV1T: 'Part 1, trả lời 5 tin nhắn, mỗi câu 1 đến 5 từ.', dlAV2: 'Điền mẫu đơn', dlAV2T: 'Part 2, viết 20 đến 30 từ.', dlAV3: 'Nhóm chat', dlAV3T: 'Part 3, trả lời ba câu, mỗi câu 30 đến 40 từ.', dlAV4: 'Hai email', dlAV4T: 'Part 4, viết một email cho bạn và một email trang trọng.', dlAN5: 'Nói về bản thân', dlAN5T: 'Part 1, trả lời ba câu hỏi, mỗi câu 30 giây.', dlAN6: 'Tả ảnh', dlAN6T: 'Part 2, tả một ảnh rồi trả lời hai câu hỏi.', dlAN7: 'So sánh hai ảnh', dlAN7T: 'Part 3, so sánh hai ảnh rồi trả lời hai câu hỏi.', dlAN8: 'Nói về một chủ đề', dlAN8T: 'Part 4, trả lời ba câu trong một lượt nói 2 phút.', dlMVN: 'Đề mini Nghe', dlMVNT: 'Đủ 3 part, 13 câu.', dlMVD: 'Đề mini Đọc', dlMVDT: 'Hai bài đọc, 20 câu.', dlMVS: 'Đề mini Nói', dlMVST: 'Đủ 3 part.', dlMAC: 'Đề mini Core', dlMACT: '12 đến 13 câu ngữ pháp và 10 đến 15 câu từ vựng.', dlMAD: 'Đề mini Đọc', dlMADT: 'Điền từ, sắp xếp câu, ý kiến bốn người.', dlMAN: 'Đề mini Nghe', dlMANT: 'Ba trong bốn dạng nghe, 10 đến 12 câu.', dlMAV: 'Đề mini Viết', dlMAVT: 'Trả lời ngắn, mẫu đơn, nhóm chat.', dlMAS: 'Đề mini Nói', dlMAST: 'Đủ 4 part.',
    navKho: 'Luyện tập', prKho: 'Luyện tập {kythi}', prKhoAria: 'Chọn kỳ thi', prKhoNo: 'Bạn chưa có khóa {can} nên app mở phần luyện tập {kythi}.', prKhoNoB: 'Xem khóa {can}', /* tab ở trang Luyện tập, mỗi kỳ thi một kho */
    mkKho: 'Thi thử {kythi}', mkKhoAria: 'Chọn kỳ thi', mkKhoNo: 'Bạn chưa có khóa {can} nên app mở đề thi thử {kythi}.', /* tab ở trang Thi thử */
    practiceMore: 'Xem đủ {n} đề',
    practiceLess: 'Thu gọn',
    prIntro: 'Bạn luyện theo từng dạng bài, hoặc làm đề mini.', /* câu đầu trang Luyện tập */
    prIntroAptis: 'Bạn luyện theo từng dạng bài, hoặc làm đề mini.',
    /* Đề luyện Tổng hợp (next/man/luyen-tap/TongHop.tsx) */
    mixNote: 'Bạn làm phần nào trước cũng được và xem đáp án ngay.', mixNoteGio: 'Bạn làm phần nào trước cũng được. Xong cả đề mới xem kết quả.', mixGioPhan: 'Phần này bạn đã làm xong. Xong cả đề mới xem kết quả.', testNoTry: 'Khi có khóa {ky} còn hạn, bạn làm được các đề {ky}.', auShared: 'Đoạn chung câu {tu} đến {den}', mixNoteViet: 'Viết xong thì có bài mẫu để so sánh.', mixNoteNoi: 'Có đồng hồ để bạn tập nói đủ dài, nói xong thì so với câu mẫu.', mixNoteOwn: 'Phần Nói có đồng hồ để bạn tập nói đủ dài. Phần Viết và Nói có bài mẫu để so sánh.',
    /* Đăng ký thi (views/examreg.js): er... */
    erNew: 'Gửi đăng ký thi', erSeeOld: 'Xem đăng ký đó', erDelOk: 'Đã xóa đăng ký', erGoOn: 'Điền tiếp đăng ký {ky}', erPrivDemo: 'Tài khoản mẫu: đăng ký gửi tới trung tâm thật, có nhãn Mẫu.', erPrivTry: 'Đây là bản học thử, thông tin bạn điền không gửi tới trung tâm.', erMau: 'Điền thông tin mẫu', erDReceived: 'Trung tâm sẽ gọi hoặc nhắn Zalo số {sdt} để tư vấn lịch thi.', erDFinding: 'Trung tâm đang hỏi lịch các nơi tổ chức thi. Có lịch hợp thì trung tâm báo bạn.', erDAgree: 'Trung tâm đã tìm được lịch. Bạn đồng ý thì trung tâm đăng ký, chưa hợp thì chọn tuần khác nhé.', erDOk: 'Bạn đã đồng ý lịch này. Trung tâm đang đăng ký cho bạn.', erOkBtn: 'Đồng ý lịch này', erOkNo: 'Chọn tuần khác', erDLocal: 'Đăng ký này chưa gửi tới trung tâm. Bạn bấm Sửa thông tin, xem lại rồi gửi nhé.', erDLate: 'Tuần bạn chọn đã qua. Bạn sửa sang tuần khác hoặc nhắn trung tâm nhé.', erTeen: 'Bạn chưa đủ 16 tuổi nên nhờ cha mẹ hoặc người giám hộ đồng ý trước khi gửi nhé.', erOkNew: 'Trung tâm vừa đổi lịch, bạn xem lại rồi bấm đồng ý nhé.', erZaloHas: 'mình thấy trung tâm báo lịch thi {ngay} ở {noi}', erZaloAsk: 'Mình muốn hỏi thêm về lịch này.', erDRegistered: 'Trung tâm đã đăng ký xong cho bạn. Hôm thi bạn mang giấy tờ bản gốc và tới sớm 30 phút.', erDPast: 'Bạn đã thi xong. Có điểm thì trung tâm cập nhật ở đây.', erDScored: 'Bạn đã có điểm thi. Cần nhận chứng chỉ thì bạn nhắn trung tâm.', erDFix: 'Trung tâm cần bạn sửa hoặc thêm thông tin.', erDCancelled: 'Trung tâm đã ngừng tìm lịch cho đăng ký này.', erNearS: 'Bạn mang giấy tờ bản gốc và tới sớm 30 phút.', erQExam: 'Bạn thi gì?', erQMonth: 'Bạn muốn thi tháng nào?', erQWeek: 'Tuần nào trong {thang}? Chọn được nhiều tuần', erMonthNo: 'Chưa rõ, nhờ tư vấn', erWeekAny: 'Tuần nào cũng được', erWantNo: 'Chưa rõ, nhờ tư vấn', erSoon: 'Tuần này khá gần. Nơi thi {ky} có thể đã hết hạn nhận hồ sơ, trung tâm sẽ báo bạn đợt gần nhất.', erTaken: 'Bạn đã gửi đăng ký, bấm để xem', erNeedS: 'Để trung tâm chọn đợt thi kịp có kết quả', erNotePh: 'Ví dụ: mình chỉ thi được cuối tuần', erG1: 'Thông tin của bạn', erG2: 'Giấy tờ tùy thân', erG3: 'Liên hệ', erG4: 'Học tập, công việc', erLatin: 'Tên trên chứng chỉ Aptis: {ten}', erId12: 'Đủ 12 số', erIdKeep: 'Để trống nếu số này không đổi', erExpS: 'Thẻ ghi không thời hạn thì để trống', erPhoneS: 'Trung tâm gọi hoặc nhắn Zalo số này', erSpecPh: 'Ví dụ: mình nghe kém một bên tai', erTip2: 'Bạn ghi đúng như trên giấy tờ. Đang điền mà nghỉ thì app giữ giúp trên máy này.', erTip3: 'Bạn xem lại lần cuối rồi gửi nhé.', erAgree: 'Thông tin trên đúng với giấy tờ của tôi. Tôi đồng ý để The Tutors dùng thông tin này, gồm số giấy tờ, để tìm lịch và gửi cho nơi tổ chức thi.', erAgreeNo: 'Bạn đánh dấu ô đồng ý rồi gửi nhé.', erFree: 'Gửi đăng ký chưa mất phí. Trung tâm báo lịch và lệ phí, bạn đồng ý rồi mới đăng ký thi.', erDraft: 'Đây là đăng ký bạn đang điền dở.', erSend: 'Gửi cho trung tâm', erSendEdit: 'Gửi thông tin mới', erSentOk: 'Trung tâm đã nhận thông tin của bạn', erSavedDemo: 'Đã lưu trong bản học thử', erEdited: 'Đã gửi thông tin mới', erNeedF: 'Bạn cần điền ô này', erNeedExam: 'Bạn chọn kỳ thi nhé', erNeedMonth: 'Bạn chọn tháng muốn thi nhé', erNeedWeek: 'Bạn chọn ít nhất một tuần, hoặc Tuần nào cũng được', erBadDate: 'Ngày này đã qua', erExpBad: 'Giấy tờ hết hạn trước lúc bạn muốn thi', erNet: 'Chưa gửi được, có thể do mạng. Thông tin vẫn còn trên máy này, bạn bấm gửi lại nhé.', erMany: 'Bạn gửi hơi nhiều lần. Bạn thử lại sau vài giờ hoặc nhắn Zalo nhé.', erData: 'Có ô chưa đúng. Bạn quay lại xem giúp nhé.', erOpen: 'Bạn đang có một đăng ký kỳ thi này rồi. Bạn mở đăng ký đó để sửa nhé.', erLateEdit: 'Trung tâm đã đăng ký thi hoặc đã đóng đăng ký này. Cần đổi thì bạn nhắn trung tâm nhé.', erFull: 'Máy hết chỗ lưu. Bạn xóa bớt dữ liệu trình duyệt rồi thử lại nhé.', erZaloWant: 'mình muốn thi {luc}',
    erSub: 'Bạn gửi thông tin và tuần muốn thi, trung tâm tìm lịch rồi liên hệ lại.', erPriv: 'Trung tâm chỉ dùng thông tin này để tìm lịch và đăng ký thi cho bạn.', erZalo: 'Nhắn Zalo cho trung tâm', erZaloT: 'Nhờ đăng ký thi {ky}', erZaloDoc: 'Bạn tìm lịch giúp mình nhé.', rpNote: 'Phản ánh gửi kèm tên và số điện thoại trong tài khoản của bạn để The Tutors hỏi lại khi cần.', rpNoteLocal: 'Phản ánh được lưu trên máy này.', rpSend: 'Gửi phản ánh', rpSent: 'Đã gửi phản ánh cho The Tutors. Cảm ơn bạn.', rpTopic: 'Phản ánh lỗi nội dung', rpSaved: 'Phản ánh mới lưu trên máy này, chưa gửi.',
    wbSee: 'Xem đáp án', wbOk: 'Đúng rồi, câu đã chuyển sang Đã xong', passShow: 'Hiện mật khẩu',
    erZaloIn: 'mình muốn nhờ trung tâm đăng ký thi {ky}', rpTitle: 'Gửi phản ánh qua Zalo', rpIntro: 'mình thấy có lỗi trong bài',
    oddsNeed: 'Còn {n} bài có chấm điểm nữa là mình đoán được khả năng bạn đạt {dich}.', 
    /* Module tạm khóa, Bộ sưu tập từ vựng, Nghe chép chính tả (next/man/module/) */
    modTam: 'Tạm khóa', vtFind: 'Tìm chủ đề hoặc từ', vtNone: 'Không có chủ đề hay từ nào khớp "{q}".', ncTalk: 'Giao tiếp', ncStory: 'Câu chuyện', ncFind: 'Tìm tên bài', ncNone: 'Không có bài nào khớp "{q}".', ncDo: 'Đang làm {a}/{b} câu', ncBest: 'Đúng {n}%', ncCau: 'Câu {a}/{b}', ncTu: 'Câu này có {n} từ', ncPh: 'Bạn nghe được gì? Gõ lại ở đây', ncPhim: 'Enter: kiểm tra. Ctrl + Enter: nghe lại.', ncGoi: 'Gợi ý từng từ', ncGoiAn: 'Ẩn gợi ý', ncCheck: 'Kiểm tra', ncOk: 'Đúng cả câu!', ncSai: 'Đúng {a}/{b} từ', ncThua: ', gõ thừa {n} từ', ncDang: 'Đang làm', ncChuGiai: 'Nền vàng là từ nghe sai, gạch chân là từ đã mở gợi ý.', ncRedo: 'Làm lại câu này', ncNext: 'Câu tiếp', ncEnd: 'Xem kết quả', ncList: 'Các câu', ncXong: 'Xong {a}/{b}', ncKq: 'Bạn nghe đúng {n}% số từ', ncLan1: 'Lần đầu bạn chép bài này.', ncHon: 'Cao hơn lần tốt nhất trước đó ({n}%).', ncKem: 'Lần tốt nhất trước đó của bạn: {n}%.', ncOn: 'Câu nên nghe lại', ohShow: 'Xem {n} lần mua',
    sesOpen: 'Đã mở', sesOpenNote: 'Đã mở {n}/{tong} bài, các bài còn lại sắp mở', sesSoonT: 'Bài {n} sắp mở', sesSoonGo: 'Xem danh sách bài', sesSoonAlt: 'Bài này đang được soạn. Trong lúc chờ, bạn có thể học chặng này ở tốc độ {tocdo}, đã mở đủ {n} bài.', sesSoonAltGo: 'Học tốc độ {tocdo}', sesTry: 'Học thử', sesTryNote: 'Mở {n}/{tong} bài để học thử, chưa cần tài khoản. Các bài còn lại mở dần', sesDemoNote: 'Mở {n}/{tong} bài: {demo} bài demo, {hoc} bài học thử, chưa cần tài khoản. Các bài còn lại mở dần', sesDemoNote2: 'Mở {n}/{tong} bài: {demo} bài demo, {hoc} bài học. Các bài còn lại mở dần', sesDemoGo: 'Xem demo', sesSoonTry: 'Học thử Bài {n}', sesDemoTag: 'Demo', sesDemoSub: 'Bài học thật sẽ học: {ten}', sesTryNote2: 'Mở {n}/{tong} bài để học thử. Các bài còn lại mở dần', tcQs: '{n} câu', hzBuddy: 'Đổi bé', hzSoon: 'sắp mở', hzExam: 'Thi {ngay}', hzSkill: 'Kỹ năng của bạn', cpEar: 'Bấm để nghe và chép lại', wsRedo: 'Làm lại {n} câu của Bài {b}', wsKey: 'Xem đáp án', mkHow: 'Cách làm từng phần',
    /* Khối mở đầu các trang (A.hz) */ hzLesson: 'Bài {n}', thcNay: 'Đang học', thcTiep: 'Bài tiếp theo', thcThu: 'Học thử', thcDung: 'Đang dừng', thcMoc: 'Mốc {n}', thcDich: 'Đích:', thcXong: 'Đã học hết', thcChang: 'Chặng {muc}', thcDuong: 'Con đường học chặng {muc}', thcTen: 'Revise and Check, Kiểm tra, Mini Test, Mini Mock, Full Mock, Progress Test, Thi thử, Mock', hzStart: 'Bắt đầu', hzGoOn: 'Học tiếp', hzNoScore: 'Chưa có điểm', hzTry1: 'Làm bài đầu tiên', hzExpired: 'Đã hết hạn học', hzExpiredS: 'Gia hạn để học tiếp. Bài đã làm vẫn còn.', hzAllDone: 'Bạn đã học hết các bài', hzOpenDone: 'Bạn đã học hết bài đang mở', hzAllSes: 'Xem tất cả bài học', lsTip: 'Mẹo làm bài', hzGoalDone: 'Bạn đã học xong tới {muc}', ownTill: 'học tới {ngay}', ownLeft: 'còn {n} ngày', ownNextLeg: 'Rồi tới {muc}', hzNextT: 'Các bài tiếp theo', hzNoData: 'Chưa có điểm nào để vẽ biểu đồ', hzNoDataS: 'Làm một đề Đọc hoặc Nghe, bạn sẽ thấy dạng câu nào mình còn yếu.', hzFirst: 'Làm bài đầu tiên để xem tiến độ', hzPrac: 'Chọn đề luyện', hzTestK: 'Nên làm trước',
    prIntroMix: 'Mỗi đề Tổng hợp có nhiều dạng bài của kỳ thi, mỗi phần là một dạng.', mixLeadNoMock: 'Bạn làm từng phần và xem đáp án ngay.', mixLead: 'Bạn làm từng phần và xem đáp án ngay. Muốn thử như đi thi, bạn vào mục Thi thử nhé.', mixAbout: 'khoảng {phut} phút', mixParts: '{n} phần', mixGoing: 'Đang làm {n}/{tong}', tcStart: 'Bắt đầu', tcAgain: 'Làm lại', tcSee: 'Xem kết quả', tcMock: 'Vào thi', tcGo: 'Làm tiếp phần {phan}', tcGoing: 'Đang làm dở', tcBest: 'Cao nhất {diem}/10', tcMins: '{phut} phút', tcAbout: '~{phut} phút', tcFull: '~3 giờ', tcTheme: 'Chủ đề: {chude}', tcSkills: '{n} kỹ năng', tcView: 'Xem bài', mixStart: 'Bắt đầu {phan}', mixGo: 'Làm tiếp', mixGoPart: 'Làm tiếp {phan}', mixPartNo: 'Phần {n}/{tong}',
    mixDoing: 'Đang làm', mixOkOf: 'Đúng {dung}/{tong}', mixSelf: 'Đã làm', mixSkip: 'Bỏ qua', mixSkipped: 'Còn {n} phần Viết, Nói bạn bỏ qua.', mixLast: 'Kết quả lần trước: {diem}/10', spkSkip: 'Bạn chưa nói câu nào', mixWeak: 'Bạn nên xem lại {phan}.', mixRedoPartAsk: 'Làm lại phần này?', mixRedoPartText: 'Câu trả lời của phần này sẽ được xóa. Kết quả cũ vẫn được giữ.', spkDone: 'Bạn so câu trả lời của mình với câu mẫu theo 3 tiêu chí là trôi chảy, từ vựng và ngữ pháp.',
    mixPartDone: 'Xong phần này', mixNext: 'Sang {phan}', mixEnd: 'Xem kết quả cả đề', mixBack: 'Về các phần của đề', mixRedoPart: 'Làm lại phần này', mixRedoAll: 'Làm lại cả đề', mixOther: 'Đề khác',
    mixSample: 'Bài mẫu hiện sau khi bạn bấm Xong phần này.', mixShort: 'Bạn mới viết {n}/{min} từ. Bấm lần nữa để xong phần này',
    mixResult: 'Điểm tính trên phần app chấm được. Phần Viết và Nói, bạn tự so với bài mẫu nhé.', mixAll: 'Bạn đã làm xong cả đề', mixPlan: 'Bạn làm từng phần, không bấm giờ',
    mixRedoAsk: 'Làm lại cả đề từ đầu?', mixRedoText: 'Lượt mới thay các câu trả lời của lần này. Điểm đã lưu và Sổ câu sai vẫn được giữ.',
    bestLabel: 'Nên chọn',
    tabOwned: 'Đã sở hữu', tabsAria: 'Nhóm khóa học', /* trang Khóa học: tab đầu (chỉ hiện khi đã có khóa) và tên thanh tab cho trình đọc màn hình */
    mapExp: 'Đã hết hạn', mapRenew: 'Gia hạn', /* thẻ khóa ở Trang chủ khách và tab Đã sở hữu (các chữ của sơ đồ lộ trình cũ đã gỡ 22/12/2026) */
    cdGoal: 'Chưa chắc khóa này có hợp không? Bấm để app tư vấn lộ trình và gói cho bạn', /* trang một khóa chưa mua: lối sang trang chọn lộ trình */
    shopNoCourse: 'Bạn chưa có lộ trình nào. Bạn chọn mục tiêu để xem nhé.', shopGoalBtn: 'Chọn lộ trình', shopGoalUp: 'Bạn muốn học lên mức cao hơn?', shopGoalLink: 'Tư vấn đạt mục tiêu mới', /* hộp Mua thêm, tab Gói app */
    ckhVe: 'Học phí {kythi}', ckhH: '{kythi}, chặng {ten}', ckhTd: 'Tốc độ học', ckhBai: 'Số bài', ckhLau: 'Thời gian', ckhLauV: 'Khoảng {lau}', ckhCan: 'Học xong, bạn có thể', ckhBaiT: '{n} bài trong chặng', ckhBaiN: 'Bài {n}', ckhDu: 'Xem đủ {n} bài', ckhGon: 'Thu gọn', ckhDang: 'Bạn đang xem', ckhDangTd: 'Bạn đang xem, tốc độ {ten}', lsVeThu: 'Thoát về Học thử, kết quả vẫn được giữ', lsVeChang: 'Thoát về trang chặng, kết quả vẫn được giữ', kdKhachP: 'Luyện tập', kdKhachM: 'Thi thử', kdKhachVe: 'Học thử',
    bdMoi: 'mỗi bài khoảng {n} giờ', bdTong: 'cả {n} chặng khoảng {lau}', bdHoc: 'học {gio} mỗi ngày', bdGom: 'Số giờ mỗi bài gồm cả phần luyện tập.', bdBai: '{n} bài', bdLau: '{ten}: {lau}', bdKhoang: ', khoảng {lau}', bdGio: 'Thời gian tính khi bạn học {gio} mỗi ngày.', bdChon: 'Chọn tốc độ học', /* biểu đồ chặng ở Học thử, Học phí. {n}: số; {lau}: thời gian; {gio}: số giờ mỗi ngày */
    cIndexT: 'Xem thông tin từng chặng', cIndexS: 'Xem nội dung, số bài và mức đạt được của mỗi chặng', cBacTd: 'Tốc độ học', cBacGio: 'Thời gian tính khi bạn học {gio} mỗi ngày.', cBacIt: 'Thời gian tính khi bạn học {gio} mỗi ngày, mức ít nhất của tốc độ này.', cBacThang: 'điểm trên thang 10', cBacDat: 'Đạt {muc}', /* trang Khóa học: biểu đồ cột từng chặng dưới bộ câu hỏi Theo mục tiêu. {gio}: số giờ, {muc}: trình độ */
    priceLe: '/ khóa · học trong {thang} tháng', priceLeOr: 'hoặc {gia} nếu học trong {thang} tháng', priceGoi: '/ cả lộ trình · học trong {thang} tháng', priceUp: 'trả thêm', /* chữ nhỏ sau giá: trả một lần, {thang} = thời hạn học */
    cartFee: 'Xem học phí', cartEmptyTitle: 'Bạn chưa chọn gói nào',
    cartEmptyText: 'Bạn chọn mục tiêu và số tháng muốn học trước, sau đó app sẽ mở đơn thanh toán cho bạn.',
    swapNote: 'Mua nhầm gói thì bạn được đổi trong {doiNgay} ngày, khi chưa học quá {doiBai} bài.', packT: 'Gói {goi}', packSub: 'Mọi đầu ra {goi}', packNote: 'Học được mọi đầu ra {goi}, đổi mục tiêu lúc nào cũng được.', packNote1: 'Học được mọi đầu ra {goi}.', packOther: '{kythi} mua riêng.', packMore: 'Với gói đang có, bạn học được cả {kythi}.', packMoreBtn: 'Xem lộ trình {kythi}' /* gói chung nhiều kỳ thi: GOAL.mPacks */,
    noRefund: 'Gói từ {hoanThang} tháng được hoàn học phí nếu bạn báo trong {hoanNgay} ngày và chưa dùng.', refundLink: 'Chính sách hoàn tiền', refundUrl: 'https://thetutors.edu.vn/chinh-sach-hoan-tien/', termsLink: 'Điều khoản sử dụng', termsUrl: 'https://thetutors.edu.vn/dieu-khoan-su-dung/',
    ftHours: 'Giờ làm việc: {gio}', /* chân trang khách, chỉ hiện khi đã điền CONTACT.hours */ bizLink: 'Thông tin doanh nghiệp', bizUrl: 'https://thetutors.edu.vn/thong-tin-doanh-nghiep/',
    coAgree: 'Tôi đồng ý với {dieukhoan} và {hoantien}. Nếu tôi chưa đủ 18 tuổi, cha mẹ tôi đã đồng ý cho mua gói này.', coAgreeErr: 'Bạn đọc rồi đánh dấu vào ô này để tiếp tục nhé.', coMau: 'Tài khoản dùng thử không mua gói được. Bạn đăng xuất rồi tạo tài khoản của mình nhé.',
    hdBtn: 'Hợp đồng', hdT: 'Hợp đồng cung cấp dịch vụ', hdSo: 'Mã đơn: {ma}', hdIn: 'In hoặc lưu PDF', hdCap: 'Gói do The Tutors mở, số tiền theo tin xác nhận đơn trên Zalo', hdMua: 'Khách hàng', hdGoi: 'Gói đã mua', hdCho: 'Đang mở hợp đồng…', hdLoi: 'Chưa mở được hợp đồng. Bạn kiểm tra mạng rồi thử lại nhé.',
    dsT: 'Đổi, bảo lưu, dừng gói', dsDoi: 'Đổi gói', dsDoiS: 'Trong {doiNgay} ngày sau khi mở gói, chưa học quá {doiBai} bài', dsDoiZ: 'mình muốn đổi gói đang học', dsLuu: 'Bảo lưu', dsLuuS: 'Gói từ {hoanThang} tháng, một lần, tối đa {luuNgay} ngày', dsLuuZ: 'mình muốn bảo lưu gói đang học', dsDung: 'Dừng gói, hoàn tiền', dsDungS: 'Gói từ {hoanThang} tháng, báo trong {hoanNgay} ngày, chưa dùng thì hoàn 100%', dsDungZ: 'mình muốn dừng gói đang học và hỏi về phần hoàn tiền', dsCo: 'Mình đang có {goi}', dsDon: 'Đơn gần nhất của mình là {ma}', dsEnd: 'Trung tâm xem giúp mình nhé.', dsLink: 'Đủ điều kiện từng trường hợp ở {hoantien}.',
    tkKhoa: 'Tài khoản này đang tạm khóa. Lý do: {ly}. Bạn nhắn Zalo cho trung tâm để được mở lại nhé.', tkKhoaRa: 'Máy này đã đăng xuất vì tài khoản đang tạm khóa. Lý do: {ly}. Bài đã học vẫn còn, bạn nhắn Zalo cho trung tâm để được mở lại nhé.',
    tkDev: 'Máy này đã đăng xuất vì tài khoản đang dùng trên 3 thiết bị khác. Bài đã học vẫn còn, bạn đăng nhập lại là có.',
    sesFull: '{tong} bài', sesPart: 'dự kiến {tong} bài, đang mở dần (hiện có {co} bài)', sesSoon: 'dự kiến {tong} bài học, đang soạn bài',
    termNote: 'thời hạn tính từ ngày mua', termFull: 'Có {n} ngày', termNoteOpen: 'thời hạn tính từ ngày khóa mở đủ bài', termWait: 'bắt đầu tính khi khóa mở đủ bài', termFrom: 'tính từ {ngay}', termRuleOpen: ' (nếu khóa đang mở dần thì tính từ ngày mở đủ bài)', /* thời hạn khóa đang mở dần (RULES.termOpenEx) */
    upEarly: '{label}, giá như người mới mua',
    upEarlyCard: '{label}, bạn nâng cấp với giá như người mới mua',
    inBundle: 'Đã gồm trong Trọn bộ',
    bundleInc: 'Gồm các khóa:',
    mkScoreNote: 'Điểm Nghe, Đọc có thể lệch đôi chút so với bảng chính thức. Viết và Nói, bạn tự chấm theo bài mẫu, hoặc học theo buổi để có người chấm và chữa.',
    limMtName: 'Mentor theo ngày', limMtUsed: 'Đã dùng {n}/{tong} ngày', limMtNone: 'Chưa mua', limMtNoneSub: 'Gọi video với Mentor, mua theo ngày', giaTam: 'Giá tạm',
    /* Mentor theo ngày, tháng, kèm gói app (28/12/2026); mốc tháng không đắt hơn; chiến dịch ưu đãi (ban.js, 23/12/2026) */
    moStar: 'Mốc giảm sâu', mtHow: 'Cách mua Mentor', k1ChamBtn: 'Xem gói Chấm chữa bài', mtDay: 'Theo ngày', mtDayU: 'ngày', mtWeek: 'Theo tuần', mtWeekU: 'tuần', mtMonth: 'Theo tháng', mtMix: 'Theo tuần, tháng', mtMonthU: 'tháng', mtQty: 'Số {dv} hỏi Mentor', mtLeft: 'Bạn đang còn {n} ngày Mentor.',
    mtKemSub: 'Cùng thời hạn với gói app. Ngày nào cũng gọi video hỏi bài được.', mtCap: 'Gói app của bạn còn đủ cho {n} tháng Mentor. Muốn dài hơn thì bạn gia hạn app trước.', mtCap0: 'Gói app của bạn còn {n} ngày nên chỉ mua được Mentor theo ngày. Ngày Mentor chưa dùng hết mà app hết hạn thì gia hạn app để dùng tiếp.',
    mtNoApp0: 'Mentor theo ngày, theo tháng cần có gói app', mtNoApp0S: 'Mentor gỡ câu sai và bài ngắn ngay trong app. Bạn chọn gói app trước, rồi thêm Mentor sau.', mtNoApp1: 'Bạn gia hạn app trước nhé', mtNoApp1S: 'Mentor theo ngày, theo tháng cần gói app còn hạn. Gia hạn xong, bạn quay lại đây chọn Mentor.', mtNoApp1B: 'Gia hạn app',
    moBetter: '{moc} tháng là {gia}, thấp hơn {thang} tháng {hon}.', moSame: '{moc} tháng cũng giá {gia}.', moNeedLow: 'Lộ trình cần {thang} tháng, giá {gia}. Gói {moc} tháng không đắt hơn nên app gợi ý {moc} tháng.',
    campEnd: 'đến hết {ngay}', campOr: 'hoặc', campBetter: '{moc} tháng đang ưu đãi còn {gia}, thấp hơn {thang} tháng.', campPick: 'Chọn {moc} tháng', campNeed: 'Lộ trình cần {thang} tháng, giá {gia}. Gói {moc} tháng đang ưu đãi còn {giaMoc}.', campIdle: 'Mua {moc} tháng đang có giá ưu đãi {het}.', campUntil: 'Áp dụng {het}.', campBtn: 'Xem học phí', whyPromoCamp: 'Mã {ma} không dùng chung với giá ưu đãi',
    bundleTerm: '{thang} tháng, dùng chung một thời hạn',
    whyEarly: '{label} · còn {con}',
    coCode: 'Mã giới thiệu hoặc mã kích hoạt',
    whyPromo: 'Mã {ma} · giảm {tien}',
    whyPromoNone: 'Mã {ma} · mã không giảm thêm',
    whyLocked: '{label} · giá đã giữ cho đơn này',
    ordOff: 'Đơn {ma} đã được hủy nên bạn đừng chuyển tiền cho đơn này nữa. Lỡ chuyển rồi thì bạn nhắn trung tâm kèm mã đơn.', ordOffBtn: 'Đặt đơn mới', ordPaidHold: 'Trung tâm đã xác nhận đơn {ma}. Rời bài này là app mở khóa cho bạn.',
    ordLackK: 'Còn thiếu', ordOffWhy: 'Lý do: {lydo}.', ordOffK: 'Đơn {ma} đã được hủy nên bạn đừng chuyển thêm tiền cho đơn này.', ordOffGot: 'Trung tâm đã nhận {tien} và sẽ hoàn lại cho bạn.', ordOffBack: 'Trung tâm đã hoàn {tien} cho bạn.', ordWaitTitle: 'Đơn đang chờ xác nhận', ordSaidAt: 'Bạn báo đã chuyển khoản lúc {gio} ngày {ngay}.', ordSaidS: 'Nhân viên trung tâm xác nhận, thường trong ngày làm việc. Xong là app tự mở khóa.', ordLackT: 'Đơn còn thiếu {tien}', ordMoreBtn: 'Tôi đã chuyển thêm {tien}', ordLackGo: 'Chuyển phần còn thiếu', ordLackS: 'Trung tâm đã nhận {co}. Bạn chuyển thêm {tien} với đúng nội dung cũ, nhận đủ là app mở khóa.', ordOffT: 'Đơn đã được hủy', ordOffS: 'Bạn đừng chuyển tiền cho đơn này nữa. Lỡ chuyển rồi thì nhắn trung tâm kèm mã đơn nhé.', ordOffX: 'Đóng', ordLateT: 'Đơn chờ lâu hơn thường lệ', ordLateS: 'Bạn nhắn hoặc gọi để trung tâm kiểm tra ngay nhé.', ordHours: 'Giờ xác nhận đơn: {gio}.', ordNo: 'Mã đơn {ma}', ordSee: 'Xem đơn đang chờ', ordWaitSub: 'Mã đơn {ma}{tien}. Nhân viên trung tâm xác nhận, thường trong ngày làm việc. Xong là app tự mở khóa.', ordWaitZalo: 'Nhắn Zalo kèm mã đơn', coDraftT: 'Bạn đang chọn dở một đơn', coDraftGo: 'Thanh toán tiếp', coDraftX: 'Bỏ đơn này', coQrSave: 'Lưu ảnh QR', coQrSaved: 'Đã lưu ảnh QR. Bạn mở app ngân hàng, chọn Quét QR rồi chọn ảnh này.', ordWaitBtn: 'Xem mã chuyển khoản',
    bundleSwap: 'Mỗi kỳ thi chỉ chọn được một gói cả lộ trình, nên app đã đổi các khóa {kythi} trong giỏ sang {goi}.',
    /* Biểu đồ ở Tiến độ */ tdT: 'Thống kê & Biểu đồ tiến độ', tdS: 'Phân tích quá trình học tập của bạn', tdMau: 'Dữ liệu mẫu', tdBai: 'Tiến độ hoàn thành & Phân bổ', tdXong: 'Đã hoàn thành', tdDang: 'Đang học', tdChua: 'Chưa học', tdGiua: 'Hoàn thành', tdN: '{n} bài', tdPhut: 'Thời gian học theo ngày (phút)', tdMuc: 'Mục tiêu: {n} phút', tdDat: 'Đạt mục tiêu', tdKhongDat: 'Chưa đạt', tdTang: 'Tăng', tdGiam: 'Giảm', tdNgang: 'Đi ngang', tdTuan: 'Tiến độ điểm số & Xu hướng', tdDiem: '{n} điểm', tdKn: 'Kỹ năng của bạn · Biểu đồ điểm số', tdKnS: 'So sánh điểm số giữa các kỹ năng', tdTot: 'Tốt', tdKha: 'Khá', tdSk2: 'Theo dạng câu và bài học',
    wkT: 'Bạn học {n}/7 ngày qua', wkBtn: 'Xem lịch', wkOn: 'Chuỗi hiện tại là {n} ngày. Hôm nay bạn đã học rồi.', wkCho: 'Chuỗi hiện tại là {n} ngày. Bạn làm một câu hôm nay để giữ chuỗi.', wk0: 'Bạn làm một câu hôm nay để bắt đầu chuỗi ngày học.', wkT0: '7 ngày qua', stkSh: 'Lượt giữ chuỗi: {n}', stkShS: 'Lỡ 1 ngày vẫn giữ được chuỗi. Học 7 ngày liền, bạn được thêm 1 lượt.', stkShMax: 'Lỡ 1 ngày vẫn giữ được chuỗi. Bạn đang có đủ {max} lượt.',
    pgPrev: 'Trước', pgNext: 'Sau', pgPage: 'Trang {p}/{n}', pgRange: '{a}–{b} trong {n}', pgMore: 'Xem thêm', pgMoreN: 'Đang hiện {a} trên {n} {k}', pgMoreAll: 'Đã hiện hết {n} {k}', pgkBai: 'bài', pgkChuDe: 'chủ đề', pgkTu: 'từ', pgkCau: 'câu', pgkLuot: 'lượt', pgkMuc: 'mục', pgkDon: 'đơn', pgPrevAria: 'Trang trước', pgNextAria: 'Trang sau', pgAria: 'Chia trang', sqPrevAria: 'Hiện các câu trước', sqNextAria: 'Hiện các câu sau', sqShown: 'Đang hiện câu {a}–{b} trong {n}', mkLam: 'Đã làm', mkBenT: 'Các phần thi', mkBenXong: 'Đã nộp bài', ltBenAria: 'Danh sách bài luyện', ltBenT: 'Luyện tập {kythi}', ltBenS: 'Chọn kỹ năng, chọn bài', ltBenKn: 'Chọn kỹ năng', mkLui: 'Quay lại', mkTiep: 'Phần tiếp ›', mkTuLuu: 'Bài làm tự lưu', mkConLai: 'còn lại phần {ten}', mkConLai1: 'còn lại', mkNghe1: 'Mỗi đoạn nghe một lần', mkNgheBam: 'Bấm để nghe. Đoạn này chỉ phát một lần.', mkNgheDang: 'Đang phát, bạn nghe kỹ nhé', mkNgheXong: 'Bạn đã nghe đoạn này', mkNgheKhac: 'Đoạn ở phần trước đang phát, bạn đợi hết đoạn nhé', mkDeBai: 'Đề bài', mkBaiViet: 'Bài viết', mkNoiCb: 'chuẩn bị', mkNoiCon: 'còn lại', mkNoiDe: 'để nói', mkDung: 'Đúng', sqTally: 'Đúng {ok}, sai {no}, chưa làm {todo}', lsExit: 'Thoát về trang khóa học, kết quả vẫn được giữ', lsExitShort: 'Thoát', rsTitle: 'Làm lại phần này từ đầu?', rsBody: 'Kết quả hiện tại ({ok}/{n}) vẫn được giữ. Làm xong, bạn chọn kết quả mới hoặc cũ.', rsBodyAgain: 'Nếu bắt đầu lại, bạn làm từ câu 1. Kết quả hiện tại ({ok}/{n}) vẫn được giữ.', rsOk: 'Làm lại từ đầu', rsCancel: 'Thôi, giữ nguyên', rsToast: 'Kết quả cũ vẫn được giữ. Làm xong, bạn chọn dùng kết quả mới hay giữ kết quả cũ.', rsSide: 'Đang làm lại · kết quả cũ {ok}/{n}', rsPick: 'Bạn muốn dùng kết quả của lần nào?', rsPrev: 'Lần trước', rsNow: 'Lần này', rsPickHint: 'App tính tiến độ theo kết quả bạn chọn.', rsKeepOld: 'Giữ kết quả cũ ({old}/{n})', rsUseNew: 'Dùng kết quả mới ({new}/{n})', rsKeptOld: 'Đã giữ kết quả cũ', rsKeptNew: 'Đã dùng kết quả mới', rsDoneTitle: 'Bạn đã làm lại xong', rsPickLock: 'Lần này bạn chưa đạt mốc gợi ý {need}/{n}. Nếu dùng kết quả mới, phần sau sẽ hiện là chưa đạt mốc.', rsLeftHead: 'Bạn đang làm lại phần này', rsLeftTitle: 'Lượt làm lại chưa xong', rsLeft: 'Bạn còn {left} câu chưa làm. Kết quả cũ ({old}/{n}) vẫn được giữ.', rsGo: 'Làm tiếp', rsQuit: 'Bỏ lượt làm lại, giữ kết quả cũ' /* thanh chia trang dưới danh sách dài (app, trang quản trị, Cổng Mentor) */,
    /* Khách, thiết kế lại 22/12/2026 (views/guest.js) */
    gxPickEdit: 'Bấm để sửa', gxProgGo: 'Về câu {i}',
    gxMixT: 'Đề Tổng hợp', gxMixV: 'Nhiều dạng bài trong một đề, chấm ngay', gxPracV: '{n} đề luyện {kythi}, chấm ngay từng câu', gxMockV: '{n} đề thi thử {kythi}, có giờ như thi thật', gxImg_tong_hop: 'assets/gioi-thieu/tong-hop.webp',
    gxOpenLeadM: 'Bài học, thi thử, sổ câu sai trong một app.', gxTeamS: 'Bài học, đề luyện do đội ngũ IELTS The Tutors biên soạn', gxGv1N: 'Nguyễn Lê Minh Chí', gxGv1I: 'CEO & Founder IELTS The Tutors', gxGv1F: '8.0 IELTS Overall', gxGv2N: 'Nguyễn Thị Ngọc Huyền', gxGv2I: 'Giáo viên tại IELTS The Tutors', gxGv2F: '8.0 IELTS Listening', gxGv3N: 'Lê Trọng Tín', gxGv3I: 'Giáo viên tại IELTS The Tutors', gxGv3F: '8.0 IELTS Overall', gxGv4N: 'Lê Thuỷ Nguyên', gxGv4I: 'Cố vấn học tập', gxGv4F: '8.5 IELTS Listening', gxExRange: '{a} đến {b}', gxRowEx: 'Kỳ thi', gxRowGoal: 'Mức cần đạt', gxTestResT: 'Kết quả: đúng {s} câu', gxTestRes: 'App xếp bạn ở mức {muc}. Bạn vẫn đổi được ở danh sách bên dưới.', gxTestGo: 'Dùng mức này, đi tiếp', gxTestDiff: 'Bạn tự chọn {tu}, bài kiểm tra xếp {muc}.', gxTestNeed: 'Đúng từ {can} câu thì app xếp {tren}.', gxTestWhy: 'Mức đang có khác thì số chặng khác, nên thời gian và học phí đổi theo. Bạn chọn mức nào cũng được.', gxTestUse: 'Theo bài kiểm tra: {muc}', gxTestKeep: 'Giữ mức tôi chọn: {tu}', gxRowNow: 'Đang ở', gxOpenGoalQ: 'Bạn cần đạt mức nào?', gxOpenNowQ: 'Bây giờ bạn đang ở mức nào?', gxOpenLead: 'Bài học, đề thi thử, sổ câu sai trong một app. Chọn kỳ thi, mức cần đạt, mức đang có là biết bạn cần học bao lâu, hết bao nhiêu.', gxCap: 'Quay từ app thật, không phải hình minh họa', gxShowH: 'Mở app ra là thấy gì', gxShow1T: 'Video tương tác', gxShow1S: 'Video dừng lại hỏi, bạn trả lời rồi học tiếp.', gxShow1bT: 'Lộ trình tới ngày thi', gxShow1bS: 'Mở app là biết hôm nay học gì.', gxShow2T: 'Thi thử có điểm ngay', gxShow2S: 'Nghe, Đọc có điểm ngay. Viết, Nói tự chấm.', gxShow3T: 'Sổ câu sai', gxShow3S: 'Câu nào sai, app gom lại cho bạn ôn.', tryOpenS: 'Tiến độ, bài hôm nay, Hỏi Mentor. Không cần tài khoản.',
    gxGet1T: 'Mọi chặng {goi}', gxGet1S: '{kythi} có {so} chặng, từ {tu} tới {den}.', gxSelfX: 'Ẩn phần chọn số tháng', gxMoSum: 'Gói app {thang} tháng', gxGetH: 'Học phí gồm', gxSelf: 'Tự chọn số tháng', gxGet2T: 'Đề luyện, đề thi thử', gxGet2S: 'Đủ các phần, có bấm giờ.', gxGet3T: 'Sổ câu sai', gxGet3S: 'Câu nào sai, app gom lại cho bạn ôn.', gxGet4T: 'Bé kèm từng câu', gxGet4S: 'Bí chỗ nào thì hỏi bé ngay trên app.',
    gxSay_be1: 'Xem nè, bạn ấy đang làm câu hỏi trong bài học.', gxSay_be2: 'Chọn sai là mình giải thích liền, khỏi đoán mò!', gxSay_vh1: 'Bài giảng TOEIC chạy như video bình thường.', gxSay_vh2: 'Tới chỗ quan trọng, video dừng lại hỏi bạn.', gxSay_vh3: 'Trả lời xong mới học tiếp, nhớ lâu hơn hẳn!', gxSay_lt1: 'Có ngày thi, app chia việc tới đúng hôm đó.', gxSay_lt2: 'Mở app ra là biết hôm nay học gì.', gxSay_tt1: 'Nộp bài thi thử là có điểm liền.', gxSay_tt2: 'Có điểm từng kỹ năng, biết mình yếu chỗ nào.', gxSay_sc1: 'Câu nào sai, app ghi vào sổ cho bạn.', gxSay_sc2: 'Bấm Làm lại câu này, ôn đúng chỗ còn yếu.', gxCapLt: 'Lộ trình thật trong app của một bạn đang học',
    gxOpenCont: 'Xem tiếp lộ trình của bạn', gxExit: 'Về trang chủ', gxOpenPack: 'Xem gói gợi ý cho bạn', gxOpenRes: 'Xem lại lộ trình đầy đủ của bạn', gxOpenCardT: 'Tính toán lộ trình', gxOpenPlanT: 'Lộ trình dự kiến', gxOpenPick: 'Bạn đồng hành học tập', gxOpenGoal: 'Cần đạt', gxOpenNow: 'Bạn đang ở', gxOpenWk: '{tuan}', gxOpenWkS: 'mỗi ngày học {gio}', gxOpenFee: 'Học phí {thang} tháng', gxOpenFeeMax: 'Học phí {thang} tháng đầu', gxOpenMock: 'Luyện đề', gxOpenSay2: 'Từ {co} lên {dau} mất khoảng {tuan}. Bấm Xem gói gợi ý để coi kỹ hơn nha!', gxOpenHpd: 'Mỗi ngày bạn học được', gxOpenHpdS: 'Đang tính theo mức nhiều bạn chọn, bấm để đổi', gxOpenWait: 'Chọn xong là thấy số tháng và học phí. Chưa cần tài khoản.', gxOpenAsk1: 'Đây là bài học thật trong app nè. Bạn thi gì để mình mở đúng phần cho bạn xem?', gxOpenLate: 'Bạn thi sau {w}, học {gio} mỗi ngày thì chưa kịp.', gxOpenLateB: 'Đổi ngày thi', gxOpenDu: 'Bạn thi sau {w}. Gói {thang} tháng chừa thêm thời gian ôn.', gxOpenSay3: 'Bạn thi sau {w} mà lộ trình này cần {tuan}. Bấm Xem gói gợi ý để coi cách học hợp hơn nha!', gxOpenAsk2: 'Bạn cần đạt mức nào của {kythi}?', gxOpenAsk3: 'Còn bây giờ bạn đang ở mức nào?', gxOpenAsk4: 'Mức này cần tư vấn kỹ hơn một chút nha.', gxOpenMore: 'Tính theo ngày thi', gxOpenNoRoute: 'Mức này cần tư vấn riêng. Bạn trả lời thêm vài câu để app tính kỹ hơn nhé.', gxOpenCls: 'Cấp tốc là lớp có giáo viên. Tư vấn viên sẽ báo lịch học.', tryBuyT: 'Thoát học thử để xem học phí?', tryBuyS: 'Phần bạn làm trong bản học thử sẽ không được giữ lại.', tryBuyOk: 'Xem học phí', tryBuyNo: 'Ở lại học thử', tryOpenLink: 'Xem app của một bạn đang học', tryCardBtn: 'Xem thử', tryDangVao: 'Đang mở bản học thử…', tryThem: 'Phần mua thêm', tryBarT: 'Bản học thử', tryBarS: 'Dữ liệu của một học viên mẫu, bài bạn làm ở đây không được lưu.', trySignup: 'Tạo tài khoản', tryExit: 'Thoát', tryLockT: 'Bản học thử mở tới đây', tryLockS: 'Các bài sau mở khi bạn mua gói app. Bạn thoát học thử để tìm lộ trình hợp với mình.', tryLockFind: 'Tư vấn lộ trình', tryLockFee: 'Xem học phí', tryLeftBuy: 'Bạn đã thoát bản học thử. Đây là học phí của app.', gxOpenH: 'Học từng bài, có\u00a0bé kèm từng câu', gxBe_exam: 'Mình hỏi vài câu ngắn thôi, xong là có lộ trình cho bạn.', gxBe_goal: 'Biết mức cần đạt thì mình mới chọn đúng chặng.', gxBe_when: 'Có hạn thì mình chia bài cho vừa sức bạn.', gxBe_now: 'Làm 10 câu là biết bạn đang ở đâu. Hoặc bạn tự chọn cũng được.', gxBe_hpd: 'Bạn chọn mức mình giữ đều được nha.', gxHello: 'Chào bạn! App giúp bạn biết mình cần học chặng nào và mất khoảng bao lâu.',
    gxH1s: 'Vừa đi làm, vừa học', gxH15s: 'Nhiều bạn chọn mức này', gxH2s: 'Nhanh hơn một chút', gxH3s: 'Khi bạn có nhiều thời gian', gxHpdV: '{gio} mỗi ngày', gxPicksL: 'Bạn đã chọn, bấm để sửa', gxBackEx: 'Chọn lại kỳ thi', gxExV: 'Bậc 3, bậc 4 để tốt nghiệp, thi công chức, học thạc sĩ', gxExA: 'Kỳ thi của British Council, cho người cần B1 hoặc B2', gxExT: 'Thường dùng khi đi làm, từ 450 đến 750 điểm', gxExU: 'Bạn cho biết mục đích, app gợi ý kỳ thi', gxTestT: 'Làm bài {n} câu, khoảng {phut} phút', gxTestDone: 'Đề mới khác đề vừa làm.', gxTestS: 'Mất thêm khoảng {phut} phút, nhưng app chọn được chặng bắt đầu sát với bạn hơn.', gxOr: 'Hoặc bạn tự chọn', gfHpdQ2: 'Mỗi ngày bạn học được bao lâu?', gxPvT: 'Lộ trình của bạn sẽ hiện ở đây', gxPvS: 'Bạn trả lời đến đâu, các chặng, thời gian và học phí hiện ra đến đó.', gxShotAlt: 'Một bài học trên app', gxLegN: '{so} chặng học', gxLegA2: 'Chặng nền tảng cơ bản', gxLegB1: 'Mục tiêu đạt chuẩn B1', gxLegB2: 'Nâng cao lên B2', gxLegKhac: 'Mục tiêu đạt {dau}', gxLegMock: 'Làm quen đề và canh giờ', gxPvLv: 'Chặng bắt đầu tùy vào trình độ của bạn.', gxPvWk: 'Tổng cộng khoảng {tuan} nếu bạn học {gio} mỗi ngày.', gxPvHpd: 'Thời gian sẽ hiện khi bạn chọn giờ học mỗi ngày.', gxMoEnd: 'Học tới {ngay}.', gxMoEndT: 'Học tới {ngay}, trước ngày thi {truoc}.', gxMoT: 'Chọn số tháng học', gxMoLess: 'Bớt một tháng', gxMoMore: 'Thêm một tháng', gxBuy: 'Mua {thang} tháng', zsHpd: 'mỗi ngày học được khoảng {v}', zsCls: 'mình muốn hỏi lịch lớp cấp tốc {lop}', zsLegs: 'app gợi ý mình học chặng {chang}', zsWeeks: 'khoảng {tuan}', zsLate: 'app báo học như vậy thì chưa kịp ngày thi', zsMo: 'mình đang xem gói {thang} tháng, giá {gia}', gxPickGoal: 'Chọn mục tiêu khác', gxTrial: 'Học thử Bài 1 chặng {ten}', gxTrialS: 'Miễn phí, chưa cần tài khoản.', gxFeeT: 'Học phí', gxFeeNote: 'Chưa gồm lệ phí thi.', gxZalo: 'Hỏi thêm tư vấn viên qua Zalo', gxRealT: 'Một giờ học trên app diễn ra thế nào?', gxRealS: 'Ảnh chụp từ app. Bài 1 học thử miễn phí.', gxSeeRes: 'Xem lộ trình', gxProg: 'Câu {i} trên {n}', gxQ1Eb: 'Khoảng 1 phút, không cần tài khoản', gxQEb: 'Câu {i}/{n}', gxSkip: 'Muốn xem trước?', gxSkipTry: 'Học thử ngay', gxSkipFee: 'Xem học phí', gxHomeWk: 'khoảng {tuan}', gxHomeBuy: 'Xem lại lộ trình', gxTryTitle: 'Học thử', gxTryFind: 'Tư vấn lộ trình', gxTryEb: 'Học thử miễn phí, chưa cần tài khoản', gxTryH: 'Thử app như một học viên thật', gxTryS: 'Vào app của một học viên mẫu để xem đủ các màn, hoặc học ngay Bài 1. Chưa cần tài khoản.', gxFitFor: 'Hợp với: {v}', gxFeeEb: '', gxFeeH: 'Học phí {kythi}', gxFeeS: 'Mua theo tháng. Trả một lần, hết hạn không tự trừ tiền.', gxMoBack: 'Về {thang} tháng', gxFeeNoT: 'Chưa biết cần mấy tháng?', gxFeeNoS: 'Bạn trả lời vài câu, app tính theo trình độ và ngày thi.',
    gxImg_thi_thu_vstep: 'assets/gioi-thieu/thi-thu-vstep.webp', gxImg_thi_thu_aptis: 'assets/gioi-thieu/thi-thu-aptis.webp', gxImg_luyen_tap_vstep: 'assets/gioi-thieu/luyen-tap-vstep.webp', gxImg_luyen_tap_aptis: 'assets/gioi-thieu/luyen-tap-aptis.webp', gxImg_so_cau_sai: 'assets/gioi-thieu/so-cau-sai.webp', gxImg_buoi_hoc: 'assets/gioi-thieu/buoi-hoc.webp', gxImg_toeic_video: 'assets/gioi-thieu/toeic-video.webp', gxImg_hoi_mentor: 'assets/gioi-thieu/hoi-mentor.webp', gxImg_toeic_khoa: 'assets/gioi-thieu/toeic-khoa.webp', gxImg_tong_hop_aptis: 'assets/gioi-thieu/tong-hop-aptis.webp', gxImg_tong_hop_toeic: 'assets/gioi-thieu/tong-hop-toeic.webp', gxImg_luyen_tap_toeic: 'assets/gioi-thieu/luyen-tap-toeic.webp', gxImg_thi_thu_toeic: 'assets/gioi-thieu/thi-thu-toeic.webp',
    gxSug: 'Gợi ý: {v}', gxSkLeg: 'Chặng ? → ?', gxS4: 'Sổ câu sai', gxS4v: 'App lưu lại câu sai để bạn ôn', gxModsS: 'Bạn làm thử ngay trong thẻ, chưa cần tài khoản.', gxModsMore: 'Xem thêm {n} module', 
    gxGoalQ: 'Bạn cần đạt mức nào?'
  };

  /* Tour hướng dẫn dùng app (src/js/tour.js). page: trang có tour (A.TOUR_PAGES): tour Trang chủ là tour chính, tự chạy lần đầu vào app;
     tour các trang khác ngắn 2–3 bước, chỉ mở bằng nút. Nút Hướng dẫn trên thanh trên cùng mở lại tour của trang đang xem.
     22/12/2026: chỉ tour Trang chủ tự chạy, một lần cho mỗi tài khoản, gồm 4 bước; các bước on: false và tour trang khác chỉ mở khi bấm Hướng dẫn.
     at: chỗ chỉ vào (mã trong A.TOUR_AT, gắn bằng data-tour-at trên giao diện). Chỗ không có trên màn hình đang dùng thì bước đó tự bỏ qua.
     Trong lời: {be} = tên bé đang chọn, {pct} = mốc mở khóa. */
  /* Trang của tính năng mới: bước mới được thêm vào bản tour đã lưu trong admin; không tự chạy lại với người đã xem (src/js/tour.js). */
  A.TOUR_NEW = ['thu', 'thumoi', 'progress:weak', 'mentor', 'home:home-mentor', 'lesson:ask-mentor', 'mentor:mq-rooms', 'lesson:ask-mentor-self', 'lesson:homework', 'mistakes', 'mentor:mq-dev', 'courses:ctabs', 'courses:kh-list', 'courses:goalplan', 'courses:cindex', 'practice:mix', 'practice:kho', 'mock:kho', 'home:tutor']; /* mã trang, hoặc trang:chỗ chỉ của một bước mới (bản tour đã lưu trong admin tự được thêm bước này) */
  A.TOUR = [
    { page: 'home', at: 'pick', title: 'Chọn một bé học cùng bạn', text: 'Mỗi bé có tính cách và màu riêng. Bạn bấm vào bé để xem thử, sau này muốn đổi lúc nào cũng được.', mood: 'hi', on: true },
    { page: 'home', at: 'resume', title: 'Mình là {be}, bắt đầu nhé!', text: 'Mỗi ngày chỉ cần bấm Học tiếp là vào đúng bài học bạn đang học.', mood: 'ok', on: true },
    { page: 'home', at: 'today', title: 'Việc hôm nay', text: 'App chia sẵn việc cho từng ngày tới ngày thi. Bạn làm hết việc hôm nay là đang đi đúng lộ trình.', mood: 'think', on: true },
    { page: 'home', at: 'odds', title: 'Nhà tiên tri {be}', text: 'Mình đoán từ điểm làm đề, tiến độ và độ đều đặn. Bấm “Dựa vào gì?” để xem chi tiết.', mood: 'think', on: false },
    { page: 'home', at: 'nav', title: 'Các khu của app', text: 'Khóa học, Luyện tập, Thi thử nằm ở menu. Trên điện thoại, bấm Thêm để mở các trang còn lại.', mood: 'ok', on: false },
    { page: 'home', at: 'stats', title: 'Chuỗi ngày học', text: 'Ngày nào bạn làm bài thì ngày đó được tính vào chuỗi. Bấm vào đây để xem lịch học.', mood: 'combo', on: false },
    { page: 'home', at: 'home-mentor', title: 'Hỏi Mentor', text: 'Dòng này cho biết có phòng Mentor nào đang mở không. Bấm vào để gọi video hoặc nhắn câu hỏi.', mood: 'combo', on: false },
    { page: 'home', at: 'co-chu', title: 'Chữ nhỏ quá?', text: 'Bấm vào đây rồi kéo tới cỡ bạn thấy dễ đọc. Cả bài học và đề thi thử đều đổi theo.', mood: 'ok', on: true },
    { page: 'home', at: 'help', title: 'Cần giúp thì bấm đây', text: 'Hướng dẫn để xem lại cách dùng trang và hỏi bé. Liên hệ để nhắn Zalo, gọi trung tâm.', mood: 'win', on: true },

    { page: 'courses', at: 'ctabs', title: 'Tư vấn đạt mục tiêu mới', text: 'Muốn học lên mức cao hơn hay thêm kỳ thi khác thì bấm đây.', mood: 'think', on: true },
    { page: 'courses', at: 'kh-list', title: 'Khóa học của bạn', text: 'Bấm một khóa để vào trang của khóa đó, xem đủ các chặng và mọi bài học.', mood: 'happy', on: true },
    { page: 'courses', at: 'goalplan', title: 'Tư vấn đạt mục tiêu', text: 'Trả lời vài câu, app tính số giờ học, số tháng và học phí cho bạn.', mood: 'ok', on: true },
    { page: 'courses', at: 'owned', title: 'Con đường tới mục tiêu', text: 'Mỗi ô là một bài. {be} đứng ở bài nên học tiếp, lá cờ là đầu ra. Bấm ô có dấu + để xem hết các bài.', mood: 'ok', on: true },
    { page: 'courses', at: 'early', title: 'Early bird', text: 'Dải này chỉ hiện khi có ưu đãi. Đồng hồ cho biết còn bao lâu.', mood: 'combo', on: true },
    { page: 'courses', at: 'goal-more', title: 'Gia hạn, chọn mục tiêu cao hơn', text: 'Gia hạn thêm tháng để học tiếp. Muốn lên mức cao hơn thì bấm Chọn mục tiêu cao hơn.', mood: 'combo', on: true },
    { page: 'courses', at: 'cindex', title: 'Thông tin từng chặng', text: 'Mỗi cột là một chặng, cột cao dần theo trình độ. Bấm vào cột để xem nội dung chặng đó.', mood: 'think', on: true },
    { page: 'courses', at: 'reco', title: 'Khóa gợi ý', text: 'Khóa có nhãn Gợi ý là bước tiếp theo trong lộ trình của bạn. Bạn bấm tên khóa để xem các bài học.', mood: 'think', on: true },

    { page: 'course', at: 'stages', title: 'Chọn chặng, chọn tốc độ', text: 'Bạn bấm vào một chặng, rồi một tốc độ. Danh sách bài đổi theo để bạn xem trước.', mood: 'happy', on: true },
    { page: 'course', at: 'sessions', title: 'Các bài học', text: 'Bạn nên học lần lượt, đúng từ {pct}% rồi sang bài sau. Muốn học trước thì bấm Mở trên thẻ bài đó.', mood: 'ok', on: true },
    { page: 'course', at: 'course-tabs', title: 'Đề thi và thang điểm', text: 'Bạn xem cấu trúc đề và thang điểm ở các thẻ này.', mood: 'think', on: true },
    { page: 'course', at: 'wrongbook', title: 'Sổ câu sai', text: 'Các câu bạn làm sai được lưu ở đây. Bạn làm lại cho tới khi đúng để nhớ lâu hơn nhé.', mood: 'think', on: true },

    { page: 'lesson', at: 'lesson-prog', title: 'Tiến trình phần học', text: 'Chỗ này cho biết bạn đang ở câu nào. Mỗi màn là một câu. Trên điện thoại, bấm vào để chọn câu khác.', mood: 'think', on: true },
    { page: 'lesson', at: 'lesson-nav', title: 'Danh sách bài học và phần', text: 'Bấm vào đây để chuyển phần. Nên đúng từ {pct}% rồi hãy sang phần sau.', mood: 'ok', on: true },
    { page: 'lesson', at: 'lesson-notes', title: 'Sổ tay của bài học', text: 'Từ mới, ngữ pháp và câu sai của bài này đều nằm ở đây để bạn ôn lại.', mood: 'ok', on: true },
    { page: 'lesson', at: 'ask-mentor', title: 'Mới: Hỏi Mentor câu này', text: 'Đọc giải thích mà vẫn chưa hiểu thì bấm nút này. App gửi Mentor câu bạn đang làm và đáp án bạn chọn.', mood: 'combo', on: true },
    { page: 'lesson', at: 'ask-mentor-self', title: 'Mới: hỏi Mentor về cả bài học', text: 'Tự đánh giá xong, nếu còn chỗ chưa chắc, bạn bấm vào đây để hỏi Mentor. App sẽ ghi sẵn bài bạn đang học.', mood: 'hi', on: true },
    { page: 'lesson', at: 'homework', title: 'Bài tập và tài liệu của bài học', text: 'Bài thầy giao và tài liệu nằm ở đây. Làm xong, bạn viết vào ô, dán link hoặc chọn ảnh rồi bấm Nộp bài.', mood: 'hi', on: true },
    { page: 'mistakes', at: 'ws-head', title: 'Sổ câu sai của chặng', text: 'Mọi câu bạn làm sai đều ở đây, kèm đáp án và giải thích. Hàng nút bên dưới để lọc theo bài học.', mood: 'think', on: true },
    { page: 'mistakes', at: 'ws-redo', title: 'Làm lại cho tới khi đúng', text: 'Bấm Làm lại câu này, làm đúng thì câu tự chuyển sang Đã xong.', mood: 'combo', on: true },
    { page: 'mistakes', at: 'ask-mentor', title: 'Vẫn chưa hiểu thì hỏi Mentor', text: 'Bấm nút này để gửi Mentor câu bạn sai. Câu trả lời hiện ở trang Hỏi Mentor.', mood: 'hi', on: true },

    { page: 'practice', at: 'kho', title: 'Mỗi kỳ thi một tab', text: 'Bấm tên kỳ thi để đổi. Đề và câu sai của từng kỳ thi tính riêng.', mood: 'hi', on: true }, /* chỉ có một kho thì tour tự bỏ bước này */
    { page: 'progress', at: 'weak', title: 'Điểm mạnh, yếu', text: 'Tỷ lệ đúng theo từng dạng câu Đọc, Nghe. Bấm vào một dạng để luyện riêng dạng đó.', mood: 'think', on: true },
    { page: 'practice', at: 'mix', title: 'Theo dạng hay đề mini', text: 'Bạn yếu dạng nào thì luyện riêng dạng đó. Muốn làm trọn một kỹ năng mà ngắn hơn đề thật thì chọn Đề mini.', mood: 'ok', on: true },
    { page: 'practice', at: 'timer', title: 'Có bấm giờ hay không', text: 'Bấm Làm bài, app hỏi bạn muốn bấm giờ hay không. Có bấm giờ thì làm như đi thi, nộp bài mới xem đáp án.', mood: 'think', on: true },

    { page: 'mock', at: 'kho', title: 'Mỗi kỳ thi một tab', text: 'Bấm tên kỳ thi để đổi. Cấu trúc đề, danh sách đề và câu sai của từng kỳ thi tính riêng.', mood: 'hi', on: true }, /* chỉ có một kỳ thi thì tour tự bỏ bước này */
    { page: 'mock', at: 'mock-card', title: 'Thi như thật', text: 'Mỗi kỹ năng có đồng hồ riêng, bài nghe chỉ phát một lần. Nộp phần nào rồi thì không sửa phần đó được nữa.', mood: 'think', on: true },
    { page: 'mock', at: 'wrongbook', title: 'Chữa câu sai', text: 'Các câu sai trong đề thi thử nằm ở đây, có kèm lời giải để bạn làm lại.', mood: 'ok', on: true },
    { page: 'titles', at: 'titles-wear', title: 'Danh hiệu đang đeo', text: 'Danh hiệu bạn chọn sẽ hiện cạnh tên ở Hồ sơ và Trang chủ. Muốn đổi, bạn bấm vào một danh hiệu đã đạt.', mood: 'win', on: true },
    { page: 'titles', at: 'titles-grid', title: 'Mở thêm danh hiệu', text: 'Mỗi thẻ ghi cách mở danh hiệu và bạn còn thiếu bao nhiêu.', mood: 'combo', on: true },
    { page: 'mentor', at: 'mq-status', title: 'Gói Mentor của bạn', text: 'Ở đầu trang, bạn xem được gói Mentor của mình còn bao nhiêu ngày. Khi cần thêm, bạn bấm nút ngay bên cạnh.', mood: 'hi', on: true },
    { page: 'mentor', at: 'mq-rooms', title: 'Phòng Mentor lúc này', text: 'Mỗi thẻ là một phòng, ghi tên Mentor và phải chờ khoảng bao lâu. Xếp hàng xong bạn cứ học tiếp, tới lượt app sẽ gọi.', mood: 'think', on: true },
    { page: 'mentor', at: 'mq-main', title: 'Ghi câu hỏi rồi xếp hàng', text: 'Chọn phòng rồi bấm Xếp hàng, tới lượt app đổ chuông gọi bạn. Chưa có phòng nào mở thì bấm Nhắn câu hỏi.', mood: 'think', on: true },
    { page: 'mentor', at: 'mq-dev', title: 'Cho phép mic, camera trước', text: 'Bấm Cho phép để app dùng mic, camera và báo khi tới lượt. Có dấu tích xanh là được.', mood: 'think', on: true },
    { page: 'mentor', at: 'mq-asks', title: 'Câu hỏi và câu trả lời', text: 'Câu hỏi, câu trả lời và các lượt gọi video đều ở đây. Đọc mà còn vướng thì bấm Hỏi thêm.', mood: 'ok', on: true },
    /* Bản học thử (tour.js THU_O): mỗi bước tự mở đúng màn của nó */
    { page: 'thu', at: 'center', title: 'Chào bạn, mình là {be}', text: 'Đây là app của một học viên mẫu đang ôn thi. Mình dẫn bạn qua các phần chính, khoảng một phút. Bạn đóng lúc nào cũng được.', mood: 'hi', on: true },
    { page: 'thu', at: 'resume', title: 'Mở app là biết học gì', text: 'Bạn ấy học dở một bài. Bấm Học tiếp là vào đúng chỗ hôm trước dừng lại.', mood: 'ok', on: true },
    { page: 'thu', at: 'today', title: 'Việc của hôm nay', text: 'App chia bài học, đề luyện theo ngày thi. Mỗi hôm bạn chỉ cần làm hết phần này.', mood: 'think', on: true },
    { page: 'thu', at: 'cau', title: 'Đây là một câu trong bài', text: 'Bạn chọn đáp án, app chấm ngay và giải thích vì sao đúng, vì sao sai. Bạn làm thử một câu nhé?', mood: 'ok', on: true },
    { page: 'thu', at: 'mock-card', title: 'Thi thử như thi thật', text: 'Đề chia đủ phần như đề thật và có đếm giờ. Nộp bài xong, bạn xem điểm rồi so từng câu với đáp án.', mood: 'think', on: true },
    { page: 'thu', at: 'ws-redo', title: 'Câu sai được gom lại', text: 'Câu nào từng làm sai đều nằm ở Sổ câu sai. Bấm Làm lại, đúng rồi thì câu đó chuyển sang Đã xong.', mood: 'think', on: true },
    { page: 'thu', at: 'bieudo', title: 'Nhìn lại mấy tuần đã học', text: 'Mỗi ngày học bao lâu, điểm đề luyện từng tuần ra sao đều có ở trang Tiến độ. Số liệu này tính từ bài học viên mẫu đã làm.', mood: 'combo', on: true },
    { page: 'thu', at: 'mq-asks', title: 'Bí thì hỏi Mentor', text: 'Bạn nhắn câu hỏi, Mentor trả lời ngay tại đây. Mentor là phần mua thêm, không nằm trong gói app.', mood: 'ok', on: true },
    { page: 'thu', at: 'mod-mua', title: 'Module luyện thêm', text: 'Từ vựng, nghe chép, luyện gõ nằm ở đây. Module là phần mua thêm. Muốn xem thử khi đã mua, bạn bấm Phần mua thêm ở thanh trên cùng.', mood: 'ok', on: true },
    { page: 'thu', at: 'ket', title: 'Giờ tới lượt bạn', text: 'Bạn cứ bấm xem tiếp thoải mái, không ảnh hưởng gì. Muốn biết mình cần học bao lâu thì vào Tư vấn lộ trình, trả lời vài câu là có.', mood: 'win', on: true },
    { page: 'thumoi', at: 'center', title: 'Chào bạn, mình là {be}', text: 'Đây là app khi bạn vừa tạo tài khoản, chưa mua gì. Mình chỉ cho bạn vài chỗ nên bấm trước.', mood: 'hi', on: true },
    { page: 'thumoi', at: 'nav', title: 'Các phần của app', text: 'Khóa học, Luyện tập, Thi thử nằm ở menu. Phần nào cũng có bài mở sẵn để bạn thử.', mood: 'ok', on: true },
    { page: 'thumoi', at: 'goalplan', title: 'Bắt đầu từ mục tiêu', text: 'Bạn cho biết cần đạt mức nào, thi ngày nào. App tính số tuần học và chặng nên bắt đầu.', mood: 'think', on: true },
    { page: 'thumoi', at: 'cau', title: 'Bài 1 học miễn phí', text: 'Chưa mua gói vẫn học được Bài 1. Bạn làm thử một câu nhé?', mood: 'ok', on: true },
    { page: 'thumoi', at: 'ket', title: 'Giờ tới lượt bạn', text: 'Bạn tạo tài khoản của mình để lưu bài, hoặc vào Tư vấn lộ trình xem mình cần học bao lâu.', mood: 'win', on: true }
  ];

  /* Mẹo lần đầu (src/js/tour.js, A.hintSay): lần đầu học viên gặp một dạng câu hỏi (kind:<mã dạng>) hoặc một loại phần học
     (part:<mã phần>), bé nói 1–2 câu cách làm ngay trên câu đó (thay câu cổ vũ thường lệ). Nút dấu hỏi cạnh nhãn dạng câu mở lại mẹo.
     Dạng hoặc loại phần mới thêm vào app mà chưa có mẹo thì scripts/smoke-test.js báo lỗi. */
  A.HINTS = [
    { id: 'kind:mc', name: 'Trắc nghiệm', text: 'Chọn đáp án rồi bấm Kiểm tra. App giải thích ngay sau khi chấm.', on: true },
    { id: 'kind:ms', name: 'Chọn nhiều đáp án', text: 'Câu này có từ 2 đáp án đúng. Chọn đủ, không chọn thừa, rồi bấm Kiểm tra.', on: true },
    { id: 'kind:tf', name: 'Đúng / Sai', text: 'Đọc hoặc nghe ngữ cảnh, rồi chọn câu được hỏi là Đúng hay Sai.', on: true },
    { id: 'kind:fill', name: 'Điền vào chỗ trống', text: 'Điền từ còn thiếu vào từng chỗ trống. Nếu có sẵn ô chữ, bạn bấm vào ô để điền.', on: true },
    { id: 'kind:match', name: 'Nối cặp', text: 'Bấm một ô bên trái, rồi bấm ô bên phải đi cùng. Nối nhầm thì bấm lại để gỡ. Xong thì bấm Kiểm tra.', on: true },
    { id: 'kind:order', name: 'Sắp xếp câu', text: 'Bấm các ô chữ theo đúng thứ tự để ghép thành câu. Bấm lại ô đã chọn để bỏ ra.', on: true },
    { id: 'kind:open', name: 'Tự luận ngắn', text: 'Gõ câu trả lời của bạn rồi bấm Kiểm tra để so với đáp án gợi ý.', on: true },
    { id: 'kind:passage', name: 'Bài đọc / nghe', text: 'Đọc hoặc nghe bài trước, rồi trả lời lần lượt các câu hỏi bên dưới.', on: true },
    { id: 'kind:dd', name: 'Chọn từ thả xuống', text: 'Bấm vào từng ô thả xuống và chọn từ hợp với chỗ đó.', on: true },
    { id: 'kind:hot', name: 'Chạm chọn từ', text: 'Chạm vào từ hoặc cụm từ đúng theo yêu cầu. Chạm lại để bỏ chọn.', on: true },
    { id: 'kind:cat', name: 'Phân loại', text: 'Bấm một thẻ trước, rồi bấm nhóm để xếp thẻ vào. Bấm thẻ trong nhóm để đưa ra lại.', on: true },
    { id: 'kind:ar', name: 'Đọc to', text: 'Bấm Thu âm rồi đọc to câu mẫu. App nghe và chấm theo câu chuẩn. Lần đầu trình duyệt sẽ hỏi quyền dùng micro.', on: true },
    { id: 'kind:tvideo', name: 'Video tương tác', text: 'Tới chỗ có câu hỏi, video dừng để bạn trả lời rồi giảng tiếp theo đáp án đó. Điểm tính theo lần trả lời đầu.', on: true },
    { id: 'kind:tn', name: 'Đúng / Sai / Không có thông tin', text: 'Nếu bài đọc nói đúng như vậy, bạn chọn True (Yes). Nếu bài nói ngược lại, bạn chọn False (No). Nếu bài không nhắc tới, bạn chọn Not Given.', on: true },
    { id: 'kind:lm', name: 'Ghép với danh sách', text: 'Đọc danh sách A, B, C trước, rồi chọn mục hợp với từng câu. Có thể sẽ có mục không dùng tới.', on: true },
    { id: 'kind:tb', name: 'Điền bảng, sơ đồ, ghi chú', text: 'Đọc tên cột và các dòng quanh chỗ trống để đoán loại từ, rồi điền. Nếu có sẵn ô chữ, bạn bấm vào ô để điền.', on: true },
    { id: 'kind:lb', name: 'Điền nhãn trên hình', text: 'Tìm số trên hình, rồi điền hoặc chọn tên cho số đó ở danh sách bên cạnh.', on: true },
    { id: 'kind:seq', name: 'Sắp xếp đoạn văn', text: 'Bấm từng câu theo thứ tự. Nhìn từ nối (then, after that) để biết câu nào đi sau. Dùng mũi tên để đổi chỗ.', on: true },
    { id: 'kind:mw', name: 'Viết nhiều ô', text: 'Mỗi ô là một câu trả lời, số từ ghi dưới ô. Nộp xong thì xem được bài mẫu.', on: true },
    { id: 'kind:pic', name: 'Tả tranh', text: 'Bấm Bắt đầu, hết giờ chuẩn bị app tự ghi âm. Nói xong, bạn nghe lại và tự chấm.', on: true },
    { id: 'kind:rd', name: 'Đọc đoạn văn', text: 'Đọc thầm trong giờ chuẩn bị, rồi đọc to cả đoạn khi app ghi âm. Nghe giọng mẫu để so cách phát âm.', on: true },
    { id: 'kind:type', name: 'Gõ đáp án', text: 'Gõ đáp án vào ô rồi bấm Kiểm tra. Chú ý chính tả.', on: true },
    { id: 'kind:cards', name: 'Flashcard', text: 'Bấm từng thẻ để lật xem nghĩa và nghe đọc. Lật hết thẻ là qua bước tiếp.', on: true },
    { id: 'kind:theory', name: 'Lý thuyết', text: 'Đọc bảng tóm tắt, rồi chọn đáp án để xem mình đã hiểu chưa.', on: true },
    { id: 'kind:dialogue', name: 'Lời thoại', text: 'Nghe hoặc đọc đoạn hội thoại, rồi chọn đáp án đúng.', on: true },
    { id: 'kind:speak', name: 'Luyện nói', text: 'Bấm để tính giờ và nói. Cần chuẩn bị thì soạn bài trước. Xong thì so với bài mẫu và tự chấm.', on: true },
    { id: 'kind:write', name: 'Luyện viết', text: 'Viết bài vào ô. Khi đủ số từ tối thiểu, bạn nộp được bài rồi xem bài mẫu và tiêu chí để tự chấm.', on: true },
    { id: 'part:vocab', name: 'Phần Vocabulary', text: 'Học từ mới của bài học: lật thẻ, nghe đọc, rồi làm bài để nhớ từ.', on: true },
    { id: 'part:notice', name: 'Phần Noticing', text: 'Đọc ví dụ và thử tự đoán quy tắc trước. Đoán sai cũng không sao.', on: true },
    { id: 'part:grammar', name: 'Phần Grammar', text: 'Xem bảng ngữ pháp rồi làm bài áp dụng ngay.', on: true },
    { id: 'part:practice', name: 'Phần Practice', text: 'Bạn dùng lại những gì vừa học để làm bài. Quên chỗ nào thì mở sổ ở góc trên xem lại.', on: true },
    { id: 'part:minitest', name: 'Phần Mini-test', text: 'Vài câu ngắn để xem bạn đang nhớ tới đâu. Câu nào sai, bạn làm lại được sau.', on: true },
    { id: 'part:pron', name: 'Phần Pronunciation', text: 'Nghe mẫu rồi đọc to theo. Chú ý âm cuối và trọng âm.', on: true },
    { id: 'part:homework', name: 'Phần Bài về nhà', text: 'Đây là bài để bạn tự làm sau bài học. Bạn có thể làm từng câu, app nhớ chỗ bạn đang dở.', on: true },
    { id: 'part:exam', name: 'Phần luyện dạng đề', text: 'Phần này nói về dạng đề thi thật: cách làm trước, câu luyện sau. Làm xong, bạn đọc kỹ lời giải.', on: true },
    { id: 'part:listening', name: 'Phần Nghe', text: 'Nghe rồi trả lời. Khi luyện, bạn được nghe lại nhiều lần.', on: true },
    { id: 'part:reading', name: 'Phần Đọc', text: 'Đọc câu hỏi trước rồi mới đọc bài, tìm ý sẽ nhanh hơn.', on: true },
    { id: 'part:writing', name: 'Phần Viết', text: 'Viết theo đề. Khi đủ số từ, bạn nộp bài rồi so với bài mẫu và tự chấm theo tiêu chí.', on: true },
    { id: 'part:speaking', name: 'Phần Nói', text: 'Đọc đề, chuẩn bị ý rồi nói to câu trả lời. Sau đó bạn so với bài mẫu.', on: true },
    { id: 'part:errors', name: 'Phần chữa lỗi', text: 'Đây là những lỗi hay gặp ở dạng này. Đọc kỹ câu sai và cách sửa trước khi làm bài.', on: true },
    { id: 'part:correction', name: 'Phần Chữa bài', text: 'Bạn xem lại đề vừa làm: vì sao đáp án kia sai, câu nào trong bài cho ra đáp án. Ghi lại lỗi hay gặp để lần sau tránh.', on: true },
    { id: 'de:chon', name: 'Chọn đáp án', text: 'Chọn đáp án cho từng câu. Câu nào chưa chắc thì bấm Đánh dấu để lát quay lại.', on: true },
    { id: 'de:nghe', name: 'Nghe rồi chọn đáp án', text: 'Đọc câu hỏi trước, rồi bấm nút phát để nghe và chọn đáp án. Số lần được nghe ghi ngay cạnh nút phát.', on: true },
    { id: 'de:nghe1', name: 'Nghe một lần rồi chọn', text: 'Mỗi đoạn chỉ phát một lần. Nghe xong, đoạn kế tự phát sau vài giây, nên bạn tranh thủ đọc trước câu hỏi. Muốn làm chậm hơn thì tắt Tự phát câu kế.', on: true },
    { id: 'de:doc', name: 'Đọc bài rồi chọn đáp án', text: 'Đọc câu hỏi trước rồi tìm ý trong bài. Trên điện thoại, bấm Bài đọc hoặc Câu hỏi để chuyển qua lại.', on: true },
    { id: 'de:cloze', name: 'Điền từ vào đoạn văn', text: 'Mỗi chỗ trống trong đoạn có số. Chọn đáp án ở câu cùng số, từ đã chọn hiện ngay trong đoạn để bạn đọc lại.', on: true },
    { id: 'de:match', name: 'Nối với thông báo', text: 'Đọc các thông báo có chữ cái A, B, C… Với mỗi câu, bấm chữ cái của thông báo phù hợp.', on: true },
    { id: 'de:fill', name: 'Điền thông tin', text: 'Nghe hoặc đọc rồi gõ vào từng ô. Viết không quá 3 từ và/hoặc một con số, chú ý chính tả.', on: true },
    { id: 'de:build', name: 'Viết câu từ gợi ý', text: 'Dùng các từ gợi ý, giữ đúng thứ tự, thêm từ và chia động từ để thành câu hoàn chỉnh.', on: true },
    { id: 'de:viet', name: 'Viết bài', text: 'Đọc đề rồi gõ bài vào ô, app đếm số từ giúp bạn. Có nhiều bài thì chuyển bằng các thẻ phía trên.', on: true },
    { id: 'de:noi', name: 'Nói', text: 'Bấm nút micro để bắt đầu. Có giờ chuẩn bị thì app đếm giờ đó trước. Câu trả lời mẫu hiện sau khi nộp.', on: true },
    { id: 'part:strategy', name: 'Phần chiến lược', text: 'Đây là mẹo làm bài và cách chia thời gian cho dạng đề này. Đọc xong, bạn áp dụng ngay vào các câu luyện nhé.', on: true },
    { id: 'part:lt', name: 'Phần Luyện thêm', text: 'Phần này không bắt buộc. Có thời gian thì bạn làm thêm, bận thì học tiếp bài sau vẫn được.', on: true },
    { id: 'part:ltonlai', name: 'Phần Ôn câu sai', text: 'Phần này ôn vài bài gần đây và những câu bạn từng làm sai. Phần không bắt buộc, làm cách ngày thì nhớ lâu hơn.', on: true },
    { id: 'part:review', name: 'Phần Ôn tập', text: 'Phần này ôn lại những gì đã học ở các bài trước. Câu nào còn quên, bạn mở lại bài đó xem thêm.', on: true },
    { id: 'part:task', name: 'Phần Task', text: 'Bạn dùng điều vừa học để làm một việc cụ thể: hỏi, giải thích hoặc thuyết phục người khác.', on: true },
    { id: 'part:production', name: 'Phần Production', text: 'Bạn tự nói hoặc tự viết bằng những gì vừa học, rồi so với bài mẫu và tự chấm.', on: true }
  ];

  /* ---------- Đọc cài đặt (có giá trị dự phòng nếu bản nháp thiếu hoặc sai) ---------- */
  const DEF = JSON.parse(JSON.stringify({ RULES: A.RULES, PAYMENT: A.PAYMENT }));
  const num = (v, d) => (typeof v === 'number' && isFinite(v) ? v : d);
  A.selling = () => (A.RULES || {}).selling === true;
  A.rule = (k) => { if (k === 'demoAccount' && ((A.auth && !A.auth.sample) || (A.selling() && !(A.auth && A.auth.trial)))) return false; /* tài khoản mẫu chỉ khi đăng nhập demo / admin (auth.js) */ const R = A.RULES || {}; return k in DEF.RULES && typeof DEF.RULES[k] === 'number' ? num(R[k], DEF.RULES[k]) : R[k] != null ? R[k] : DEF.RULES[k]; };
  A.oddsRule = (k) => num(((A.RULES || {}).odds || {})[k], DEF.RULES.odds[k]);
  A.passPct = () => Math.max(0, Math.min(100, A.rule('unlockPct')));
  A.pass = () => A.passPct() / 100;
  A.payInfo = () => Object.assign({}, DEF.PAYMENT, A.PAYMENT || {});
  /* Học viên có tự mua trên app được không (PAYMENT.buyOn). window.ITTS_MUA_THU chỉ dành cho trình duyệt tự động: bộ kiểm vẫn thử được luồng mua khi đang tắt */
  A.muaOn = () => A.payInfo().buyOn !== false || !!(typeof navigator !== 'undefined' && navigator.webdriver && window.ITTS_MUA_THU);
  /* Chữ trên app: đang tắt mua thì câu nào có bản 'tv_<khóa>' dùng bản đó (admin › Chữ trên app, nhóm Khi tắt mua trên app). Mọi chỗ đọc UI_TEXT cho nút, câu về mua đi qua đây */
  A.uiRaw = (k) => { const T = A.UI_TEXT || {}; return !A.muaOn() && T['tv_' + k] ? T['tv_' + k] : T[k]; };
  A.payMethods = () => { const L = (A.payInfo().methods || []).filter((m) => m && m.id && m.on !== false && (!A.selling() || m.id === 'bank')); /* bán thật: chỉ chuyển khoản QR là thu tiền thật, cổng khác chưa nối */ if (!L.length && A.selling()) return DEF.PAYMENT.methods.filter((m) => m.id === 'bank'); return L.length ? L : DEF.PAYMENT.methods; };
  A.contact = () => A.CONTACT || {};
  A.lessonRank = (r) => { const L = (A.LESSON_RANKS || []).filter((x) => x && x.title).slice().sort((a, b) => num(b.min, 0) - num(a.min, 0)); return L.find((x) => r * 100 >= num(x.min, 0)) || L[L.length - 1] || { title: 'Hoàn thành', desc: '' }; };
})(window.App);
