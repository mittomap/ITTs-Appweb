/* Cách bán (bảng giá sale chốt, anh duyệt 28/12/2026): Mentor theo ngày, tháng, buổi; Giáo viên theo buổi; chiến dịch ưu đãi. Giá tháng của khóa app ở data/goal.js (mTable).
   Công thức: goal-calc.js (A.unitPrice, A.goalMonthPrice, A.campLive), web giới thiệu dùng chung. Thành phần giao diện: ban.js. Sửa ở admin › Bán hàng */
(function (A) {
  /* Mentor mua thêm: table = giá của 1, 2, 3... ngày (tháng), ô nào trống thì tính theo price (giá một ngày, tháng), mỗi ngày (tháng) mua thêm giảm thêm step %, nhiều nhất maxOff %. max: mua nhiều nhất. stars: các mốc giảm sâu, hiện dấu ★ dưới thanh trượt (theo bảng của sale).
     CẦN CÓ GÓI APP (anh chốt 30/12/2026: Mentor gỡ câu, bài ngắn trong app nên phải vào được app): đang có gói app còn hạn thì mua được, Mentor theo tháng không dài hơn gói app (A.mentorCap, ban.js); chưa có app thì mua hai thứ cùng lúc. Không còn gói App kèm Mentor.
     day: theo ngày (29/12/2026, trước gọi là buổi; buổi nay là buổi học hẹn riêng dài 60 phút, ở A.TUTOR), hôm nào vào phòng mới trừ, hôm đó gọi video mấy lượt cũng được, dùng trong hạn MENTOR_ROOM.validMonths. month: ngày nào cũng gọi được, tính từ ngày mua. week: bảng giá mới không bán theo tuần nên tắt, gói đã mua vẫn dùng tới hết hạn.
     co, khong: hai cột Bao gồm, Không bao gồm; {phut} số phút một buổi học.
     {n} số lượng, {hanMentor} hạn dùng ngày Mentor (tháng) */
  A.MENTOR_UNITS = {
    day: { on: true, tam: false, table: [120000, 230000, 320000, 425000, 530000, 570000, 665000, 760000, 790000], stars: '3, 6, 9', price: 120000, step: 2, maxOff: 20, max: 9, name: 'Mentor {n} ngày', sub: 'Hôm nào vào phòng mới trừ một ngày, hôm đó gọi video mấy lượt cũng được. Dùng trong {hanMentor} tháng.',
      co: ['Gọi video hỏi bài {kythi} với Mentor', 'Giải thích câu sai, ngữ pháp, từ vựng', '[VSTEP, APTIS] Chữa đoạn viết, câu nói ngắn'], khong: ['[VSTEP, APTIS] Chấm chữa trọn bài Viết, bài Nói', '[VSTEP, APTIS] Thi thử Nói', 'Buổi học hẹn riêng {phut} phút'] },
    week: { on: false, tam: false, price: 240000, step: 12, maxOff: 24, max: 3, name: 'Mentor {n} tuần', sub: 'Ngày nào cũng gọi video hỏi bài, chữa bài ngắn được. Tính từ ngày mua.' },
    month: { on: true, tam: false, table: [490000, 950000, 1260000, 1680000, 2100000, 2250000, 2625000, 3000000, 3150000, 3500000, 3850000, 3990000], stars: '3, 6, 9, 12', price: 490000, step: 3, maxOff: 33, max: 12, name: 'Mentor {n} tháng', sub: 'Ngày nào cũng gọi video hỏi bài, chữa bài ngắn được. Tính từ ngày mua.',
      co: ['Gọi video hỏi bài {kythi} với Mentor', 'Giải thích câu sai, ngữ pháp, từ vựng', '[VSTEP, APTIS] Chữa đoạn viết, câu nói ngắn'], khong: ['[VSTEP, APTIS] Chấm chữa trọn bài Viết, bài Nói', '[VSTEP, APTIS] Thi thử Nói', 'Buổi học hẹn riêng {phut} phút'] }
  };
  /* Mentor và Giáo viên theo buổi (anh chốt 30/12/2026: bán ba nhóm App, Mentor, Giáo viên; không còn mục Học 1 kèm 1 riêng). Không cần có gói app. Mỗi buổi {phut} phút, một người dạy một học viên. Chưa thanh toán trong app: nút là nhắn tư vấn viên, buổi đã học ghi ở bảng của trung tâm.
     Tên gọi (anh chốt 30/12/2026 13:23): "Mentor 1-1" chỉ dùng cho mua theo buổi (text.mentor); theo ngày, theo tháng gọi là Mentor (text.nhomMentor).
     Hàm tính, khung hiện: A.k1* ở goal-calc.js (web chép nguyên file). Chỗ hiện: khối Mentor và Giáo viên ở Học phí, khối theo buổi ở Tư vấn, cửa sổ Mua thêm tab Mentor (Theo buổi) và tab Giáo viên, web.
     gia: các mốc của thanh số buổi, một hàng một mốc, tổng tiền của mốc đó; ô 0 = không bán. Số buổi nằm giữa hai mốc tính theo giá mỗi buổi của mốc đã qua. Mốc trên 1 buổi có dấu ★ (mốc giảm sâu). gv: Giáo viên, một giá cho mọi mục tiêu (anh chốt 30/12/2026). max: mua nhiều nhất mấy buổi.
     goi: các mục dùng buổi học được; mentor, gv = mục tiêu người đó nhận dạy ('B1', 'B1, B2', trống = không nhận); buoi = nên học mấy buổi (một số, hoặc hai số cách nhau dấu phẩy); exams trống = mọi kỳ thi.
     need, tips, co, khong (cả ở MENTOR_UNITS): dòng mở đầu bằng [APTIS] hay [VSTEP, TOEIC] chỉ hiện với kỳ thi đó; need nhiều câu thì ngăn bằng dấu |, câu có tên kỳ thi được ưu tiên.
     co, khong: hai cột Bao gồm, Không bao gồm của từng người dạy; mục người kia mới dạy thì app tự ghi vào cột Không bao gồm (text.khac).
     gap: khối Cách gặp Mentor ở Mentor theo ngày, theo tháng; {gio} giờ trực, {luot} số phút mỗi lượt lấy từ MENTOR_ROOM (admin › Hỏi Mentor), đổi ở đó thì app và web đổi theo.
     thu: gói thử giá thấp, đang tắt hết vì chỉ bán ba nhóm; ai = mentor hoặc gv; at = kiem-tra (sau bài kiểm tra trình độ), bai-noi (sau bài Nói), cau-sai (Sổ câu sai).
     v: kiểu dữ liệu; bản nháp admin kiểu cũ (chưa có v: 2) lấy mục, chữ mới, giữ giá đã sửa (content.js) */
  A.TUTOR = {
    v: 2, on: true, tam: false, mins: 60, max: 20, han: 6 /* dùng trong mấy tháng, {hanBuoi} */, doi: 24 /* dời lịch báo trước mấy giờ, {doiGio}. App, web, chính sách cùng đọc (A.hanV) */, exams: 'VSTEP, APTIS, TOEIC',
    title: 'Mentor và Giáo viên 1-1', sub: 'Thêm người hỏi bài, chữa bài hoặc dạy riêng cho bạn.', titleB: 'Học 1-1 theo buổi', subB: 'Mỗi buổi {phut} phút, một người dạy một học viên.', btn: 'Liên hệ tư vấn viên',
    ask: 'mình muốn học theo buổi với {ai}, {kythi}', askS: 'Mình quan tâm: {goi}. Mình chọn {n} buổi, giá {gia}', askS0: 'Mình chọn {n} buổi, giá {gia}', askU: 'mình muốn mua {goi}, {kythi}', askUS: 'Mình thấy giá {gia}', askThu: 'mình muốn hỏi gói {goi}, {kythi}',
    gia: [
      { buoi: 1, mentor: 199000, gv: 300000 },
      { buoi: 5, mentor: 900000, gv: 1450000 },
      { buoi: 10, mentor: 1700000, gv: 2750000 },
      { buoi: 15, mentor: 2430000, gv: 4050000 },
      { buoi: 20, mentor: 3100000, gv: 5200000 }
    ],
    goi: [
      { id: 'len-bac', on: true, icon: 'chart', mau: '#1D4ED8', name: 'Lên một bậc', need: 'Cần cao hơn một bậc so với hiện tại | [TOEIC] Cần tăng một mốc điểm', mentor: false, gv: true, buoi: '15, 20', exams: '',
        tips: ['Buổi đầu lập kế hoạch theo chỗ bạn mất điểm nhiều nhất', 'Giữa chừng làm đề thi thử ở nhà, vào buổi học chữa đề đó', 'Buổi cuối chữa thêm một đề'] },
      { id: 'ky-nang', on: true, icon: 'wrench', mau: '#C2410C', name: 'Chữa kỹ năng yếu', need: 'Yếu một trong bốn kỹ năng | [TOEIC] Yếu Nghe hoặc Đọc', mentor: true, gv: true, buoi: '5, 10', exams: '',
        tips: ['Buổi đầu tìm lỗi lặp lại', 'Các buổi sau luyện từng phần', 'Làm trọn đề kỹ năng đó ở nhà, vào buổi học chữa'] },
      { id: 'cham-chua', on: true, icon: 'pen', mau: '#7C3AED', name: 'Chấm chữa bài', need: 'Đã làm bài, cần người chữa', mentor: true, gv: true, buoi: '5, 10', exams: 'VSTEP, APTIS',
        tips: ['Bạn gửi bài trước buổi học 24 giờ', '[APTIS] Mỗi buổi chữa một đề Viết hoặc một đề Nói', '[VSTEP] Mỗi buổi chữa một bài luận hoặc một đề Nói', 'Sửa lỗi ngay tại buổi học, có điểm ước tính'] },
      { id: 'thi-noi', on: true, icon: 'mic', mau: '#BE185D', name: 'Thi thử Nói', need: 'Sắp thi, muốn quen phòng thi', mentor: true, gv: true, buoi: '5, 10', exams: 'VSTEP, APTIS',
        tips: ['12 phút thi liền, không dừng, không nhắc', 'Khoảng 30 phút nhận điểm ước tính, nghe lại bản ghi và chữa', 'Thời gian còn lại làm lại phần yếu nhất'] },
      { id: 'phat-am', on: true, icon: 'volume', mau: '#0F766E', name: 'Phát âm rõ', need: 'Người nghe hay hỏi lại', mentor: true, gv: true, buoi: '10', exams: '',
        tips: ['Luyện âm cuối và các cặp âm hay nhầm', 'Luyện trọng âm, nối âm, ngữ điệu', 'Ghi âm ở buổi đầu và buổi cuối để bạn so sánh'] },
      { id: 'noi-tu-tin', on: true, icon: 'smile', mau: '#A16207', name: 'Nói tự tin', need: 'Biết từ mà không dám nói', mentor: true, gv: true, buoi: '10', exams: '',
        tips: ['Mỗi buổi một chủ đề', 'Nói từ 30 giây, tăng dần lên 2 phút', '[VSTEP, APTIS] Hai buổi cuối nói theo đề thi'] },
      { id: 'nuoc-rut', on: true, icon: 'timer', mau: '#0369A1', name: 'Ôn nước rút', need: 'Còn 2 đến 4 tuần là thi', mentor: false, gv: true, buoi: '5', exams: '',
        tips: ['Bạn làm đề ở nhà, buổi học dành để chữa', 'Giáo viên chọn những phần dễ lấy điểm để ôn trước'] },
      { id: 'lay-goc', on: true, icon: 'layers', mau: '#4D7C0F', name: 'Lấy lại gốc', need: 'Mất gốc, cần học lại từ đầu', mentor: true, gv: true, buoi: '15, 20', exams: '',
        tips: ['Phần lớn thời gian học ngữ pháp và từ vựng nền', 'Sau đó viết câu, nói câu', 'Buổi cuối kiểm tra lại'] }
    ],
    co: { mentor: ['Buổi học riêng {phut} phút, hẹn giờ trước', 'Dùng trong {hanBuoi} tháng, dời lịch báo trước {doiGio} giờ'], gv: ['Buổi học riêng {phut} phút, hẹn giờ trước', 'Giáo viên lập kế hoạch học cho bạn', 'Mục tiêu nào cũng một giá', 'Dùng trong {hanBuoi} tháng, dời lịch báo trước {doiGio} giờ'] },
    gap: ['Cần có gói app còn hạn, vì Mentor gỡ câu sai và bài ngắn trong app', 'Giờ trực {gio}', 'Mỗi lượt gọi tối đa {luot} phút, hợp một câu hỏi hoặc một đoạn bài ngắn', 'Trong ngày hỏi bao nhiêu lượt cũng được, hỏi thêm thì xếp hàng lại', 'Vào phòng theo thứ tự, thời gian chờ tùy số người lúc đó'],
    khong: { mentor: ['Hỏi bài ngoài buổi học'], gv: ['Hỏi bài ngoài buổi học'] },
    thu: [
      { id: 'kham', on: false, name: 'Khám trình độ với Giáo viên', short: 'Khám trình độ', need: 'Tìm 3 chỗ bạn mất điểm nhiều nhất và lập kế hoạch học.', ai: 'gv', buoi: 1, gia: 199000, exams: '', at: 'kiem-tra', motLan: true },
      { id: 'thi-that', on: false, name: 'Thi Nói như thật với Mentor', short: 'Thi Nói như thật', need: 'Thi trọn đề Nói rồi chữa ngay trong buổi.', ai: 'mentor', buoi: 1, gia: 149000, exams: 'VSTEP, APTIS', at: 'bai-noi', motLan: true },
      { id: 'va-loi', on: false, name: 'Vá 3 lỗi hay sai với Mentor', short: 'Vá 3 lỗi', need: 'Mỗi buổi sửa một lỗi bạn sai nhiều nhất.', ai: 'mentor', buoi: 3, gia: 549000, exams: 'VSTEP, APTIS', at: 'cau-sai', motLan: true }
    ],
    /* Phần giới thiệu trước thẻ giá ở trang Giáo viên 1-1 (next/man/khach/GioiThieuGv.tsx). doan: [sai>đúng] vẽ chữ sai khoanh tròn, chữ đúng viết tay ở trên. nhan: dòng tô đỏ, mũi tên từ ghi chú trỏ vào dòng tô đầu tiên */
    gioi: {
      on: true, t: 'Học riêng với giáo viên, bạn được gì?', nut: 'Chọn số buổi, xem giá',
      y: [
        { t: 'Nắm rõ điểm yếu', s: 'Buổi đầu, giáo viên chỉ ra chỗ bạn mất điểm nhiều nhất.' },
        { t: 'Lộ trình cá nhân hóa', s: 'Kế hoạch theo mức bạn cần và ngày bạn thi, chỗ yếu học trước.' },
        { t: 'Hướng dẫn chi tiết từng bài', s: 'Giáo viên giảng từng bước. Chưa hiểu chỗ nào, hỏi ngay chỗ đó.' },
        { t: 'Sửa lỗi ngay trong buổi', s: 'Sai âm nào, câu nào, giáo viên chỉ ra ngay để bạn nói, viết lại.' },
        { t: 'Tiết kiệm thời gian học', s: 'Phần đã vững thì bỏ qua. Cả {phut} phút dành cho chỗ bạn còn sai.' },
        { t: 'Bận thì dời được lịch', s: 'Hẹn giờ trước từng buổi, cần dời thì báo trước {doiGio} giờ.' }
      ],
      vd: {
        t: 'Buổi đầu của Minh', nhan: 'Ví dụ minh họa', s: 'Đang A2, cần B1, còn 2 tháng là thi',
        doan: 'Last weekend I [go>went] to Da Lat with my family. The weather was nice and we [eat>ate] a lot of strawberries.',
        ghi: 'Việc đã xong thì chia quá khứ. Sai 2 lần, học phần này trước.', keT: 'Kế hoạch 15 buổi, mỗi tuần 2 buổi', cuoi: 'Nghe, Đọc ổn rồi, không học lại.',
        ke: [
          { b: 'Buổi 1', s: 'Xem bài, lập kế hoạch', nhan: false },
          { b: 'Buổi 2–6', s: 'Viết: thì quá khứ, nối câu', nhan: true },
          { b: 'Buổi 7', s: 'Chữa đề thi thử làm ở nhà', nhan: false },
          { b: 'Buổi 8–14', s: 'Nói: trả lời đủ ý phần 2, 3', nhan: false },
          { b: 'Buổi 15', s: 'Chữa thêm một đề', nhan: false }
        ]
      }
    },
    text: {
      nhom: 'Mentor hay Giáo viên', nhomMentor: 'Mentor', mentor: 'Mentor 1-1', gv: 'Giáo viên 1-1', cach: 'Cách mua Mentor', cach_day: 'Theo ngày', cach_month: 'Theo tháng', cach_buoi: 'Theo buổi', ngay: 'ngày', thang: 'tháng', dv: 'buổi',
      ky: 'Kỳ thi', can: 'Bạn quan tâm phần nào?', canS: 'Chọn được nhiều mục. Mua rồi thì hỏi phần nào của {kythi} cũng được.', canK: 'Bấm một mục để xem buổi học làm gì. Chưa rõ mình cần gì thì cứ nhắn, tư vấn viên hỏi thêm.', hoanB: 'Dừng giữa chừng thì được hoàn phần còn lại, buổi đã học tính theo giá 1 buổi.', hoanCs: 'Xem chính sách hoàn học phí', so: 'Số {dv}', nen: 'Mục này nên học khoảng {n} buổi.', nen2: 'Mục này nên học từ {n} đến {m} buổi.', nenN: 'Riêng mục này khoảng {n} buổi, tư vấn viên xếp giúp bạn.', nenN2: 'Riêng mục này khoảng {n} đến {m} buổi, tư vấn viên xếp giúp bạn.',
      moi: '{n} buổi, {gia} mỗi buổi', tong: 'Tổng cộng', co: 'Bao gồm', khong: 'Không bao gồm', gapT: 'Cách gặp Mentor', gapCs: 'Xem chính sách Mentor', khac: '{ds} ({ai})',
      motLan: 'Mỗi người mua một lần.', thuS: '{n} buổi, mỗi buổi {phut} phút.', thuS1: 'Một buổi {phut} phút.'
    }
  };
  /* Chiến dịch ưu đãi: từ from tới hết ngày to (năm-tháng-ngày, giờ Việt Nam), mua ĐÚNG số tháng ở marks thì học phí = số tháng × giá tháng đầu, giảm pct %, thay cho mức giảm mỗi tháng thêm.
     exams trống = mọi kỳ thi. renew: người đang học gia hạn cũng được giá này. promo: cho dùng chung mã giới thiệu (mã giảm 100% để dùng thử luôn dùng được).
     Trước ngày bắt đầu khách không thấy gì; hết ngày thì giá tự về như thường. Đơn đã tạo trước giờ hết ưu đãi giữ giá trong thời gian giữ đơn. {moc} các mốc tháng, {gia} giá mỗi tháng */
  /* Đang KHÔNG có chiến dịch nào: anh hủy chiến dịch đầu năm 2027 ngày 28/12/2026. Mở chiến dịch mới: admin › Bán hàng › Chiến dịch ưu đãi › Thêm, bắt đầu từ khung A.CAMP_NEW */
  A.CAMPS = [];
  A.CAMP_NEW = { id: 'chien-dich', on: false, name: '', from: '', to: '', marks: '', pct: 0, exams: '', renew: true, promo: false, text: 'Mua {moc} tháng, mỗi tháng {gia}.' };
})(window.App = window.App || {});
