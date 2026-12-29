/* Cách bán (bảng giá sale chốt, anh duyệt 28/12/2026): Mentor theo ngày, theo tháng; học 1 kèm 1; chiến dịch ưu đãi. Giá tháng của khóa app và giá App kèm Mentor ở data/goal.js (mTable, mCombo).
   Công thức: goal-calc.js (A.unitPrice, A.goalMonthPrice, A.campLive), web giới thiệu dùng chung. Thành phần giao diện: ban.js. Sửa ở admin › Bán hàng */
(function (A) {
  /* Mentor mua thêm: table = giá của 1, 2, 3... ngày (tháng), ô nào trống thì tính theo price (giá một ngày, tháng), mỗi ngày (tháng) mua thêm giảm thêm step %, nhiều nhất maxOff %. max: mua nhiều nhất. stars: các mốc giảm sâu, hiện dấu ★ dưới thanh trượt (theo bảng của sale).
     KHÔNG BÁN RIÊNG (anh 28/12/2026): đang có gói app còn hạn thì mua thêm được, Mentor theo tháng không dài hơn gói app (A.mentorCap, ban.js); chưa có app thì mua App kèm Mentor (GOAL.mCombo).
     day: theo ngày (29/12/2026, trước gọi là buổi; buổi nay chỉ là buổi học 1 kèm 1 dài 60 phút), hôm nào vào phòng mới trừ, hôm đó gọi video mấy lượt cũng được, dùng trong hạn MENTOR_ROOM.validMonths. month: ngày nào cũng gọi được, tính từ ngày mua. week: bảng giá mới không bán theo tuần nên tắt, gói đã mua vẫn dùng tới hết hạn.
     {n} số lượng, {hanMentor} hạn dùng ngày Mentor (tháng) */
  A.MENTOR_UNITS = {
    day: { on: true, tam: false, table: [120000, 230000, 320000, 425000, 530000, 570000, 665000, 760000, 790000], stars: '3, 6, 9', price: 120000, step: 2, maxOff: 20, max: 9, name: 'Mentor {n} ngày', sub: 'Hôm nào vào phòng mới trừ một ngày, hôm đó gọi video mấy lượt cũng được. Dùng trong {hanMentor} tháng, khi gói app còn hạn.' },
    week: { on: false, tam: false, price: 240000, step: 12, maxOff: 24, max: 3, name: 'Mentor {n} tuần', sub: 'Ngày nào cũng gọi video hỏi bài, chữa bài ngắn được. Tính từ ngày mua.' },
    month: { on: true, tam: false, table: [490000, 950000, 1260000, 1680000, 2100000, 2250000, 2625000, 3000000, 3150000, 3500000, 3850000, 3990000], stars: '3, 6, 9, 12', price: 490000, step: 3, maxOff: 33, max: 12, name: 'Mentor {n} tháng', sub: 'Ngày nào cũng gọi video hỏi bài, chữa bài ngắn được. Tính từ ngày mua.' }
  };
  /* Học 1 kèm 1 (anh duyệt 29/12/2026): bán riêng, không cần có gói app. Mỗi buổi {phut} phút, học với Mentor hoặc Giáo viên. Chưa thanh toán trong app: nút là nhắn tư vấn viên, buổi đã học ghi ở bảng của trung tâm.
     Hàm tính, khung hiện: A.k1* ở goal-calc.js (web chép nguyên file). Chỗ hiện: khối ở Tư vấn, Học phí, cửa sổ Mua thêm tab 1 kèm 1; gói thử (thu) hiện ở chỗ ghi trong ô at.
     gia: giá theo số buổi, một hàng một mức; ô 0 = không bán. b1, b2: Giáo viên dạy cho mục tiêu B1, B2 (kỳ thi tính điểm dùng giá B1).
     goi: mentor, gv = mục tiêu người đó nhận dạy ('B1', 'B1, B2', trống = không dạy); buoi = các số buổi bán; exams trống = mọi kỳ thi; giaB1 = mục tiêu nào cũng tính giá B1.
     need, tips: dòng mở đầu bằng [APTIS] hay [VSTEP, TOEIC] chỉ hiện với kỳ thi đó; need nhiều câu thì ngăn bằng dấu |, câu có tên kỳ thi được ưu tiên.
     thu: gói thử giá thấp; ai = mentor hoặc gv; at = kiem-tra (sau bài kiểm tra trình độ), bai-noi (sau bài Nói), cau-sai (Sổ câu sai), hoặc mã một gói ở goi (hiện dưới gói đó) */
  A.TUTOR = {
    on: true, tam: false, mins: 60, exams: 'VSTEP, APTIS, TOEIC', mucExams: 'VSTEP, APTIS',
    title: 'Học 1 kèm 1', sub: 'Mỗi buổi {phut} phút, một người dạy một học viên. Không cần có gói app.', btn: 'Hỏi tư vấn viên',
    ask: 'mình muốn hỏi gói {goi}, học 1 kèm 1 {kythi} {dau}', askS: 'Mình chọn {n} buổi với {ai}, giá {gia}',
    gia: [
      { buoi: 1, mentor: 199000, b1: 300000, b2: 330000 },
      { buoi: 5, mentor: 900000, b1: 1450000, b2: 1600000 },
      { buoi: 10, mentor: 1700000, b1: 2750000, b2: 3050000 },
      { buoi: 15, mentor: 2430000, b1: 4050000, b2: 4500000 }
    ],
    goi: [
      { id: 'len-bac', on: true, name: 'Lên một bậc', need: 'Cần cao hơn một bậc so với hiện tại | [TOEIC] Cần tăng một mốc điểm', mentor: '', gv: 'B1, B2', buoi: '15', exams: '', giaB1: false,
        tips: ['Buổi 1: lập kế hoạch theo chỗ bạn mất điểm nhiều nhất', 'Trước buổi 8: làm đề thi thử ở nhà, vào buổi học chữa đề đó', 'Buổi 15: chữa đề cuối'] },
      { id: 'ky-nang', on: true, name: 'Chữa kỹ năng yếu', need: 'Yếu một trong bốn kỹ năng | [TOEIC] Yếu Nghe hoặc Đọc', mentor: 'B1', gv: 'B1, B2', buoi: '5, 10', exams: '', giaB1: false,
        tips: ['Buổi 1: tìm lỗi lặp lại', 'Buổi 2 đến 4: luyện từng phần', 'Trước buổi 5: làm trọn đề kỹ năng đó ở nhà, vào buổi học chữa', 'Yếu hai kỹ năng thì chọn 10 buổi'] },
      { id: 'cham-chua', on: true, name: 'Chấm chữa bài', need: 'Đã làm bài, cần người chữa', mentor: 'B1', gv: 'B1, B2', buoi: '5, 10', exams: 'VSTEP, APTIS', giaB1: false,
        tips: ['Bạn gửi bài trước buổi học 24 giờ', '[APTIS] Mỗi buổi chữa một đề Viết hoặc một đề Nói', '[VSTEP] Mỗi buổi chữa một bài luận hoặc một đề Nói', 'Sửa lỗi ngay tại buổi học, có điểm ước tính'] },
      { id: 'thi-noi', on: true, name: 'Thi thử Nói', need: 'Sắp thi, muốn quen phòng thi', mentor: 'B1', gv: 'B1, B2', buoi: '5, 10', exams: 'VSTEP, APTIS', giaB1: false,
        tips: ['12 phút thi liền, không dừng, không nhắc', 'Khoảng 30 phút nhận điểm ước tính, nghe lại bản ghi và chữa', 'Thời gian còn lại làm lại phần yếu nhất'] },
      { id: 'phat-am', on: true, name: 'Phát âm rõ', need: 'Người nghe hay hỏi lại', mentor: 'B1, B2', gv: 'B1, B2', buoi: '10', exams: '', giaB1: true,
        tips: ['Luyện âm cuối và các cặp âm hay nhầm', 'Luyện trọng âm, nối âm, ngữ điệu', 'Ghi âm ở buổi 1 và buổi 10 để bạn so sánh'] },
      { id: 'noi-tu-tin', on: true, name: 'Nói tự tin', need: 'Biết từ mà không dám nói', mentor: 'B1, B2', gv: 'B1, B2', buoi: '10', exams: '', giaB1: true,
        tips: ['Mỗi buổi một chủ đề', 'Nói từ 30 giây, tăng dần lên 2 phút', '[VSTEP, APTIS] Hai buổi cuối nói theo đề thi'] },
      { id: 'nuoc-rut', on: true, name: 'Ôn nước rút', need: 'Còn 2 đến 4 tuần là thi', mentor: '', gv: 'B1, B2', buoi: '5', exams: '', giaB1: false,
        tips: ['Bạn làm đề ở nhà, 5 buổi học dành để chữa', 'Giáo viên chọn những phần dễ lấy điểm để ôn trước', 'Đã học buổi đầu thì gói này không hoàn học phí, buổi còn lại dời được trong 60 ngày'] },
      { id: 'lay-goc', on: true, name: 'Lấy lại gốc', need: 'Mất gốc, cần học lại từ đầu', mentor: 'B1', gv: 'B1', buoi: '15', exams: '', giaB1: false,
        tips: ['11 buổi ngữ pháp và từ vựng nền', '3 buổi viết câu, nói câu', '1 buổi kiểm tra lại'] }
    ],
    thu: [
      { id: 'kham', on: true, name: 'Khám trình độ với Giáo viên', short: 'Khám trình độ', need: 'Tìm 3 chỗ bạn mất điểm nhiều nhất và lập kế hoạch học.', ai: 'gv', buoi: 1, b1: 199000, b2: 199000, exams: '', at: 'kiem-tra', motLan: true },
      { id: 'thi-that', on: true, name: 'Thi Nói như thật với Mentor', short: 'Thi Nói như thật', need: 'Thi trọn đề Nói rồi chữa ngay trong buổi.', ai: 'mentor', buoi: 1, b1: 149000, b2: 0, exams: 'VSTEP, APTIS', at: 'bai-noi', motLan: true },
      { id: 'va-loi', on: true, name: 'Vá 3 lỗi hay sai với Mentor', short: 'Vá 3 lỗi', need: 'Mỗi buổi sửa một lỗi bạn sai nhiều nhất.', ai: 'mentor', buoi: 3, b1: 549000, b2: 0, exams: 'VSTEP, APTIS', at: 'cau-sai', motLan: true },
      { id: 'toi-thi', on: true, name: 'Kèm tới ngày thi', short: 'Kèm tới ngày thi', need: 'Có 3 lần thi thử, làm đề ở nhà và chữa trong buổi học', ai: 'gv', buoi: 25, b1: 6750000, b2: 7500000, exams: '', at: 'len-bac', motLan: false }
    ],
    text: {
      ky: 'Kỳ thi', muc: 'Mục tiêu của bạn', can: 'Bạn cần gì?', voi: 'Học với', so: 'Số buổi', mentor: 'Mentor', gv: 'Giáo viên',
      mentorS: 'Mentor: giá thấp hơn, hợp khi bạn cần luyện nhiều.', gvS: 'Giáo viên: tìm đúng chỗ mất điểm và chọn cách ôn cho bạn.', mot: 'Gói này do {ai} dạy.',
      buoi: '{n} buổi', moi: '{n} buổi, {gia} mỗi buổi', le: 'Đã có gói thì mua thêm từng buổi: {ds}.', khac: 'Cách học khác', motLan: 'Mỗi người mua một lần.', thuS: '{n} buổi, mỗi buổi {phut} phút.', thuS1: 'Một buổi {phut} phút.'
    }
  };
  /* Chiến dịch ưu đãi: từ from tới hết ngày to (năm-tháng-ngày, giờ Việt Nam), mua ĐÚNG số tháng ở marks thì học phí = số tháng × giá tháng đầu, giảm pct %, thay cho mức giảm mỗi tháng thêm.
     exams trống = mọi kỳ thi. renew: người đang học gia hạn cũng được giá này. promo: cho dùng chung mã giới thiệu (mã giảm 100% để dùng thử luôn dùng được).
     Trước ngày bắt đầu khách không thấy gì; hết ngày thì giá tự về như thường. Đơn đã tạo trước giờ hết ưu đãi giữ giá trong thời gian giữ đơn. {moc} các mốc tháng, {gia} giá mỗi tháng */
  /* Đang KHÔNG có chiến dịch nào: anh hủy chiến dịch đầu năm 2027 ngày 28/12/2026. Mở chiến dịch mới: admin › Bán hàng › Chiến dịch ưu đãi › Thêm, bắt đầu từ khung A.CAMP_NEW */
  A.CAMPS = [];
  A.CAMP_NEW = { id: 'chien-dich', on: false, name: '', from: '', to: '', marks: '', pct: 0, exams: '', renew: true, promo: false, text: 'Mua {moc} tháng, mỗi tháng {gia}.' };
})(window.App = window.App || {});
