/* Tuyến TOEIC (docs/luong/hoc-toeic.md): kỳ thi, 4 khóa theo đầu ra 450 / 550 / 650 / 750, giới thiệu khóa, lộ trình buổi, cấu trúc đề.
   Bài học là video YouTube tương tác (kind 'tvideo', src/js/views/tvideo.js); nội dung buổi ở sessions-toeic-<mức>.js.
   Số buổi, thời lượng, lộ trình là bản đầu do app đề xuất, chờ trung tâm chốt; sửa ở admin › Nội dung học và Thông tin kỳ thi.
   Giá riêng của TOEIC: trường priceBy trong A.APP_PLANS (src/js/account.js), sửa ở admin › Bảng giá. */
(function (A) {
  A.EXAMS.TOEIC = { color: '#1D4ED8', full: 'Bài thi TOEIC Listening & Reading (Nghe và Đọc), thang 10–990 điểm, do ETS xây dựng', scored: true, on: false, dot: 1 }; /* on: false = đang ẩn với khách, học viên (anh 30/12/2026); dot: đợt đặt công tắc, xem content.js. Mở lại: docs/luong/hoc-toeic.md mục Ẩn, mở lại */
  Object.assign(A.LEVEL_COLORS, { 450: '#0E7490', 550: '#15803D', 650: '#1D4ED8', 750: '#6D28D9' });
  const C = (lv, o) => Object.assign({ id: 'toeic-' + lv, exam: 'TOEIC', target: String(lv), title: 'TOEIC ' + lv, targetName: 'Mục tiêu ' + lv + '+', band: 'TOEIC Nghe và Đọc từ ' + lv + '/990', out: 'TOEIC ' + lv + '+', altOf: '', owned: false, content: false, format: 'video', cover: '', mins: 45, perWeek: 4, openDate: '' }, o);
  A.COURSES.forEach((c) => { if (c.openDate == null) c.openDate = ''; }); /* ô Ngày mở đủ bài có ở mọi khóa, để thêm kỳ thi khác vào RULES.termOpenEx là dùng được */
  A.COURSES.push(
    C(450, { sessions: 20, fit: 'Đang khoảng 250 đến 350 điểm', way: 'Bạn xem video và trả lời câu hỏi ngay trong video. Khi trả lời sai, video giảng lại đúng chỗ đó',
      short: 'Bạn học lại ngữ pháp nền và từ vựng công sở cơ bản, luyện chắc Part 1, 2, 5 và làm quen Part 3, 4, 7 qua video tương tác.' }),
    C(550, { sessions: 20, fit: 'Đang khoảng 400 đến 450 điểm', way: 'Video tương tác theo từng dạng câu, thêm hội thoại Part 3 và điền đoạn Part 6',
      short: 'Bạn luyện đủ 7 phần thi ở mức vừa, gồm hội thoại ngắn, điền đoạn văn, email và thông báo công việc.' }),
    C(650, { sessions: 24, fit: 'Đang khoảng 500 đến 550 điểm', way: 'Video tương tác về bẫy đáp án, diễn đạt lại (paraphrase) và quản lý 75 phút phần Đọc',
      short: 'Bạn luyện nghe, đọc nhanh hơn, nhận ra cách diễn đạt lại, tránh bẫy đáp án và làm kịp Part 7.' }),
    C(750, { sessions: 24, fit: 'Đang khoảng 600 đến 650 điểm', way: 'Video tương tác về câu khó: suy luận, hàm ý, bài đọc 2 đến 3 văn bản',
      short: 'Bạn luyện các câu khó về ý định người nói, suy luận, từ vựng nâng cao và bài đọc nhiều văn bản.' })
  );
  Object.assign(A.COURSE_INFO, {
    'toeic-450': { name: 'TOEIC 450 – Xây nền', from: '250', to: '450',
      who: 'Đang khoảng 250 đến 350 điểm hoặc đã lâu không học tiếng Anh, cần TOEIC 450 để xét tốt nghiệp hoặc đi làm. Nếu mới học tiếng Anh từ đầu, bạn nên học nền trước. Ngoài giờ học trên app, bạn nên tự luyện thêm 30 phút mỗi ngày. Kết quả còn tùy trình độ đầu vào và thời gian bạn luyện.',
      focus: ['Ngữ pháp nền: từ loại, thì cơ bản, giới từ, đại từ', 'Khoảng 600 từ công sở, mua bán, đi lại', 'Nghe tranh (Part 1), hỏi – đáp (Part 2), hội thoại dễ (Part 3, 4)', 'Điền câu (Part 5) theo vị trí từ loại'],
      can: ['Chọn đúng từ loại theo vị trí trong câu', 'Nghe ra người, việc và nơi chốn trong tranh', 'Phân biệt câu hỏi Who, When, Where, Why ở Part 2', 'Đọc hiểu thông báo, tin nhắn, email ngắn'],
      booksHead: 'Video tương tác trên app', books: 'Video bài giảng có câu hỏi xen giữa, bài luyện sau mỗi video', checks: [['Bài 10', 'Kiểm tra giữa khóa'], ['Bài 20', 'Đề rút gọn cuối khóa']],
      next: 'Lên chặng 450 → 550 khi làm đúng khoảng 55% đề rút gọn cuối khóa ở cả Nghe và Đọc (mức tham khảo).' },
    'toeic-550': { name: 'TOEIC 550 – Đủ 7 phần', from: '450', to: '550',
      who: 'Đã có khoảng 400 đến 450 điểm hoặc học xong chặng 250 → 450.',
      focus: ['Hội thoại và bài nói ngắn (Part 3, 4): bắt ý chính, chi tiết', 'Ngữ pháp hay gặp: bị động, câu điều kiện, mệnh đề quan hệ', 'Điền đoạn văn (Part 6)', 'Đọc một văn bản (Part 7)'],
      can: ['Đọc trước câu hỏi để biết cần nghe gì', 'Làm chắc các dạng ngữ pháp Part 5 hay ra', 'Chọn câu phù hợp để điền vào đoạn', 'Tìm nhanh thông tin trong email, quảng cáo, lịch trình'],
      booksHead: 'Video tương tác trên app', books: 'Video bài giảng có câu hỏi xen giữa, bài luyện sau mỗi video', checks: [['Bài 10', 'Kiểm tra giữa khóa'], ['Bài 20', 'Đề rút gọn cuối khóa']],
      next: 'Lên chặng 550 → 650 khi làm đúng khoảng 60% đề rút gọn cuối khóa ở cả Nghe và Đọc (mức tham khảo).' },
    'toeic-650': { name: 'TOEIC 650 – Tăng tốc', from: '550', to: '650',
      who: 'Đã có khoảng 500 đến 550 điểm, hay thiếu giờ ở phần Đọc hoặc bị đánh lừa ở phần Nghe.',
      focus: ['Nhận ra cách diễn đạt lại giữa bài và đáp án', 'Bẫy âm giống, bẫy nhắc lại từ ở Part 2, 3', 'Từ vựng theo cụm: hợp đồng, nhân sự, tài chính', 'Chia thời gian 75 phút cho Part 5, 6, 7'],
      can: ['Loại đáp án nhiễu có lý do', 'Trả lời câu có biểu đồ, bảng ở Part 3, 4', 'Hoàn thành Part 5, 6 trong khoảng 20 phút', 'Làm hết Part 7 trong giờ'],
      booksHead: 'Video tương tác trên app', books: 'Video bài giảng có câu hỏi xen giữa, bài luyện sau mỗi video', checks: [['Bài 12', 'Kiểm tra giữa khóa'], ['Bài 24', 'Đề rút gọn cuối khóa']],
      next: 'Lên chặng 650 → 750 khi làm đúng khoảng 70% đề rút gọn cuối khóa ở cả Nghe và Đọc (mức tham khảo).' },
    'toeic-750': { name: 'TOEIC 750 – Lấy câu khó', from: '650', to: '750',
      who: 'Đã có khoảng 600 đến 650 điểm, cần 750 cho vị trí dùng tiếng Anh thường xuyên.',
      focus: ['Câu hỏi ý định người nói, suy luận', 'Bài đọc 2 đến 3 văn bản: nối thông tin', 'Từ gần nghĩa, cụm từ cố định khó', 'Giọng Mỹ, Anh, Úc, Canada ở tốc độ thi'],
      can: ['Hiểu hàm ý của câu nói theo tình huống', 'Nối thông tin giữa email, bảng giá, lịch', 'Chọn đúng từ gần nghĩa theo cụm', 'Giữ độ chính xác khi mệt ở cuối bài thi'],
      booksHead: 'Video tương tác trên app', books: 'Video bài giảng có câu hỏi xen giữa, bài luyện sau mỗi video', checks: [['Bài 12', 'Kiểm tra giữa khóa'], ['Bài 24', 'Đề rút gọn cuối khóa']],
      next: 'Đăng ký thi khi làm đúng khoảng 80% đề rút gọn cuối khóa ở cả Nghe và Đọc (mức tham khảo).' }
  });
  /* Lộ trình buổi: "chủ đề | mục tiêu"; đầu dòng ! = kiểm tra, ~ = ôn tập */
  const S = (id, t) => { A.SYLLABUS[id] = t.trim().split('\n').map((l, i) => { const k = l.trim()[0], x = l.trim().replace(/^[!~]\s*/, '').split('|'); return [i + 1, x[0].trim(), (x[1] || '').trim(), k === '!' ? 'test' : k === '~' ? 'review' : 'learn']; }); };
  S('toeic-450', `
    Từ loại theo vị trí | Nhận ra chỗ cần danh từ, động từ, tính từ, trạng từ (Part 5)
    Part 1: tranh một người | Nghe động từ chỉ hành động đang diễn ra
    Danh từ và mạo từ | Số ít, số nhiều, a / an / the trong câu công việc
    Part 1: tranh đồ vật, nơi chốn | Nghe giới từ chỉ vị trí, thêm tranh nhiều người
    Đại từ | Chủ ngữ, tân ngữ, sở hữu, phản thân
    Part 2: câu hỏi Who, What | Chọn câu trả lời đúng người, đúng việc
    Hiện tại đơn và hiện tại tiếp diễn | Dấu hiệu thời gian trong câu Part 5
    Part 2: câu hỏi When, Where | Phân biệt thời gian và nơi chốn
    ~ Ôn tập 1 | Từ loại, đại từ, Part 1 và Part 2 đã học
    ! Kiểm tra giữa khóa | Bài rút gọn Part 1, 2, 5
    Quá khứ đơn và tương lai | Chọn thì theo mốc thời gian
    Part 2: câu hỏi Yes / No | Trả lời trực tiếp và gián tiếp
    Giới từ thời gian, nơi chốn | in, on, at, by, until
    Part 2: câu hỏi Why, How | Nghe lý do, cách làm, số lượng
    Part 3: hội thoại ngắn | Nghe ai đang nói, ở đâu, về việc gì
    Part 7: tin nhắn, thông báo ngắn | Tìm thông tin ai, khi nào, ở đâu
    Part 4: thông báo ngắn | Nghe người nói, nơi chốn, chủ đề
    Part 7: email ngắn | Mục đích email và chi tiết chính
    ~ Ôn tập 2 | Thì, giới từ, Part 2, 3, 4 và Part 7 đã học
    ! Đề rút gọn cuối khóa | Tự đo Nghe và Đọc, xét lên 550`);
  S('toeic-550', `
    Part 5: hòa hợp chủ ngữ và động từ | Tìm chủ ngữ thật trong câu dài
    Part 3: hội thoại nơi làm việc | Bắt chủ đề và nơi diễn ra
    Câu bị động | Nhận ra chủ thể làm hay chịu hành động
    Part 3: hội thoại mua bán, đặt chỗ | Nghe yêu cầu và đề nghị
    Hiện tại hoàn thành | since, for, recently, already
    Part 4: tin nhắn thoại | Ai gọi, gọi để làm gì, cần làm gì tiếp
    Part 1, 2: tranh nhiều chi tiết, câu hỏi đuôi | Loại đáp án nghe giống mà sai ý
    Part 4: thông báo nơi công cộng | Nghe giờ giấc, thay đổi, hướng dẫn
    ~ Ôn tập 1 | Ngữ pháp và Part 3, 4 đã học
    ! Kiểm tra giữa khóa | Bài rút gọn Part 1 đến 5
    Mệnh đề quan hệ | who, which, that, whose
    Part 6: chọn từ theo đoạn | Dựa vào câu trước và câu sau
    To V và V-ing | Động từ đi với to V, với V-ing
    Part 6: chọn câu điền vào đoạn | Mạch ý và từ nối
    Liên từ, giới từ, câu điều kiện | because và because of, although và despite, if và unless
    Part 7: quảng cáo, tuyển dụng | Yêu cầu, quyền lợi, cách liên hệ
    Từ vựng văn phòng theo cụm | meet a deadline, place an order
    Part 7: email và lịch trình | Đối chiếu thông tin
    ~ Ôn tập 2 | Part 6, Part 7 và ngữ pháp đã học
    ! Đề rút gọn cuối khóa | Tự đo đủ 7 phần, xét lên 650`);
  S('toeic-650', `
    Diễn đạt lại (paraphrase) | Nối từ trong bài với từ trong đáp án
    Part 2: câu trả lời gián tiếp | Nhận ra câu trả lời không dùng Yes / No
    Part 5: phân biệt từ cùng gốc | -tion, -ive, -ly và nghĩa thay đổi
    Part 3: hội thoại 3 người | Theo dõi ai nói gì
    Phân từ và mệnh đề rút gọn | V-ing, V-ed bổ nghĩa cho danh từ
    Part 3: câu hỏi có bảng, biểu đồ | Đọc bảng trước khi nghe
    Cụm từ hợp đồng, mua hàng | comply with, in advance, upon request
    Part 4: bài phát biểu, giới thiệu | Nghe bố cục và chi tiết
    Bẫy âm giống ở phần Nghe | work / walk, copy / coffee
    Part 5: làm nhanh trong 30 giây | Đọc chỗ trống trước, đọc cả câu khi cần
    ~ Ôn tập 1 | Paraphrase, Part 2 đến 5
    ! Kiểm tra giữa khóa | Nửa đề Nghe và Đọc có bấm giờ
    Đảo ngữ và câu nhấn mạnh | Should you need, Not only
    Part 6: từ nối và thì | therefore, however, meanwhile
    Part 7: bài báo ngắn | Ý chính và chi tiết
    Part 7: chuỗi tin nhắn | Hiểu câu nói theo ngữ cảnh
    Từ vựng nhân sự, tuyển dụng | candidate, qualify, promote
    Part 7: hai văn bản | Tìm thông tin nối giữa hai bài
    Từ vựng tài chính, hóa đơn | invoice, refund, balance
    Part 4: câu hỏi ý định người nói | Vì sao người nói câu này
    Chia thời gian phần Đọc | 20 phút Part 5, 6 và 55 phút Part 7
    Sửa lỗi hay mất điểm | Danh sách lỗi cá nhân
    ~ Ôn tập 2 | Part 6, 7 và quản lý thời gian
    ! Đề rút gọn cuối khóa | Tự đo tốc độ và độ đúng, xét lên 750`);
  S('toeic-750', `
    Ý định người nói | Hiểu câu "Well, the client is already here"
    Part 5: từ gần nghĩa | Chọn theo cụm từ đi kèm
    Suy luận ở Part 3 | Điều gì có thể đúng
    Giả định và câu yêu cầu | request that, It is essential that
    Part 7: suy luận và hàm ý | imply, suggest, most likely
    Giọng Anh, Úc ở phần Nghe | Âm khác giọng Mỹ
    Part 7: ba văn bản | Lập bảng thông tin nhanh
    Liên từ và trạng từ khó | provided that, otherwise, nonetheless
    Part 4: bài nói dài, nhiều số liệu | Ghi nhớ có chọn lọc
    Part 6: chọn câu khó | Đại từ và mạch ý
    ~ Ôn tập 1 | Câu suy luận và từ gần nghĩa
    ! Kiểm tra giữa khóa | Nửa đề mức khó có bấm giờ
    Part 2: câu nói không phải câu hỏi | Phản hồi tự nhiên
    Danh từ ghép và cụm danh từ | expense report, safety regulations
    Part 7: từ đồng nghĩa trong bài | Nghĩa theo ngữ cảnh
    Part 7: chọn vị trí chèn câu | Từ nối và đại từ chỉ định
    Từ vựng pháp lý, hợp đồng | terminate, liable, amendment
    Part 3: hội thoại nhiều chuyển ý | Theo dõi thay đổi kế hoạch
    Từ vựng sản xuất, kỹ thuật | assembly, malfunction, inspect
    Part 7: bài báo dài | Bố cục và thái độ tác giả
    Giữ sức ở 30 phút cuối | Thứ tự làm bài hợp với bạn
    Sửa lỗi cá nhân | Rà câu sai, nhóm lỗi theo dạng
    ~ Ôn tập 2 | Đủ 7 phần ở mức khó
    ! Đề rút gọn cuối khóa | Tự đo, lên kế hoạch ngày thi`);
  A.PATHS.TOEIC = ['toeic-450', 'toeic-550', 'toeic-650', 'toeic-750'];
  A.COURSE_MAP.examOrder = 'VSTEP, APTIS, TOEIC';
  /* Cấu trúc đề TOEIC Listening & Reading: 200 câu, 120 phút */
  A.TOEIC_FORMAT = [
    { skill: 'listening', time: '~45 phút', parts: 'Part 1 đến 4, 100 câu', what: 'Part 1: 6 câu tả tranh. Part 2: 25 câu hỏi – đáp. Part 3: 39 câu hội thoại. Part 4: 30 câu bài nói ngắn' },
    { skill: 'reading', time: '75 phút', parts: 'Part 5 đến 7, 100 câu', what: 'Part 5: 30 câu điền từ. Part 6: 16 câu điền đoạn. Part 7: 54 câu đọc hiểu' }
  ];
  Object.values(A.EXAMS).forEach((E) => { if (E.on == null) E.on = true; });
  /* Công tắc của kỳ thi (admin › Thông tin kỳ thi › Kỳ thi › Hiện trên app, trang bán): tắt thì khóa, đề, giá, gợi ý, chữ của kỳ thi đó biến khỏi app với khách, học viên, tài khoản demo,
     kể cả người đang có khóa (dữ liệu giữ nguyên, bật lại là hiện). Đăng nhập app bằng tài khoản quản trị, trang quản trị và khung xem trước (A.PV) luôn thấy đủ (anh 30/12/2026).
     Máy chụp ảnh (Sổ tay, web, video) đặt sessionStorage 'itts-nhu-hv' = '1' để thấy như học viên. */
  A.xemDu = () => !!(window.ITTS_ADMIN || window.ITTS_HIEN_THU /* bài kiểm: chu-thuong.js hienThu() */ || A.PV || (A.auth && A.auth.isAdmin && !A.auth.nhuHv));
  A.examOff = (ex) => ((A.EXAMS || {})[ex] || {}).on === false && !A.xemDu();
  A.shownCourses = () => (A.COURSES || []).filter((c) => c && !c.draft && !A.examOff(c.exam)); /* draft: chương trình tốc độ đang soạn */
  /* Danh sách kỳ thi theo thứ tự trong admin (COURSE_MAP.examOrder); code mới dùng hàm này, không viết cứng tên kỳ thi */
  A.examList = () => { const P = A.PATHS || {}, ord = String((A.COURSE_MAP || {}).examOrder || '').split(/[,\s]+/).filter((e) => P[e]); Object.keys(P).forEach((e) => { if (!ord.includes(e)) ord.push(e); }); return [...new Set(ord)].filter((e) => !A.examOff(e)); };
  A.examFormat = (ex) => ({ APTIS: A.APTIS_FORMAT, TOEIC: A.TOEIC_FORMAT }[ex] || A.VSTEP_FORMAT);
})(window.App);
