/* Cách bán (bảng giá sale chốt, anh duyệt 28/12/2026): Mentor theo buổi, theo tháng; học 1-1; chiến dịch ưu đãi. Giá tháng của khóa app và giá App kèm Mentor ở data/goal.js (mTable, mCombo).
   Công thức: goal-calc.js (A.unitPrice, A.goalMonthPrice, A.campLive), web giới thiệu dùng chung. Thành phần giao diện: ban.js. Sửa ở admin › Bán hàng */
(function (A) {
  /* Mentor mua thêm: table = giá của 1, 2, 3... buổi (tháng), ô nào trống thì tính theo price (giá một buổi, tháng), mỗi buổi (tháng) mua thêm giảm thêm step %, nhiều nhất maxOff %. max: mua nhiều nhất. stars: các mốc giảm sâu, hiện dấu ★ dưới thanh trượt (theo bảng của sale).
     KHÔNG BÁN RIÊNG (anh 28/12/2026): đang có gói app còn hạn thì mua thêm được, Mentor theo tháng không dài hơn gói app (A.mentorCap, ban.js); chưa có app thì mua App kèm Mentor (GOAL.mCombo).
     day: theo buổi, mỗi buổi là một ngày vào phòng, gọi video mấy lượt cũng được, dùng trong hạn MENTOR_ROOM.validMonths. month: ngày nào cũng gọi được, tính từ ngày mua. week: bảng giá mới không bán theo tuần nên tắt, gói đã mua vẫn dùng tới hết hạn.
     {n} số lượng, {hanMentor} hạn dùng buổi Mentor (tháng) */
  A.MENTOR_UNITS = {
    day: { on: true, tam: false, table: [120000, 230000, 320000, 425000, 530000, 570000, 665000, 760000, 790000], stars: '3, 6, 9', price: 120000, step: 2, maxOff: 20, max: 9, name: 'Mentor {n} buổi', sub: 'Mỗi buổi là một ngày vào phòng, gọi video mấy lượt cũng được. Dùng trong {hanMentor} tháng, khi gói app còn hạn.' },
    week: { on: false, tam: false, price: 240000, step: 12, maxOff: 24, max: 3, name: 'Mentor {n} tuần', sub: 'Ngày nào cũng gọi video hỏi bài, chữa bài ngắn được. Tính từ ngày mua.' },
    month: { on: true, tam: false, table: [490000, 950000, 1260000, 1680000, 2100000, 2250000, 2625000, 3000000, 3150000, 3500000, 3850000, 3990000], stars: '3, 6, 9, 12', price: 490000, step: 3, maxOff: 33, max: 12, name: 'Mentor {n} tháng', sub: 'Ngày nào cũng gọi video hỏi bài, chữa bài ngắn được. Tính từ ngày mua.' }
  };
  /* Học 1-1: bán riêng, không cần có gói app. Giá theo đầu ra: first = buổi đầu tiên, p1 = 1 buổi, p5 = 5 buổi, p10 = 10 buổi (0 = không bán mức đó). Chưa thanh toán trong app: nút là nhắn tư vấn viên.
     Thêm kỳ thi, đầu ra: thêm dòng ở goals; goal trống = mọi đầu ra của kỳ thi; kỳ thi không có dòng nào thì không hiện khối này. {phut} phút mỗi buổi */
  A.TUTOR = {
    on: true, tam: false, mins: 90,
    title: 'Học 1-1 với giáo viên', sub: 'Một giáo viên, một học viên, mỗi buổi {phut} phút. Bạn nên học buổi đầu tiên rồi mới chọn gói 5 hay 10 buổi.',
    first: 'Buổi đầu tiên', many: '{buoi} buổi',
    btn: 'Hỏi tư vấn viên', ask: 'mình muốn hỏi về học 1-1 {kythi} {dau}',
    goals: [
      { exam: 'VSTEP', goal: 'B1', first: 350000, p1: 450000, p5: 2150000, p10: 4050000, on: true },
      { exam: 'VSTEP', goal: 'B2', first: 350000, p1: 500000, p5: 2400000, p10: 4500000, on: true },
      { exam: 'APTIS', goal: 'B1', first: 350000, p1: 450000, p5: 2150000, p10: 4050000, on: true },
      { exam: 'APTIS', goal: 'B2', first: 350000, p1: 500000, p5: 2400000, p10: 4500000, on: true },
      { exam: 'TOEIC', goal: '', first: 350000, p1: 450000, p5: 2150000, p10: 4050000, on: true }
    ]
  };
  /* Chiến dịch ưu đãi: từ from tới hết ngày to (năm-tháng-ngày, giờ Việt Nam), mua ĐÚNG số tháng ở marks thì học phí = số tháng × giá tháng đầu, giảm pct %, thay cho mức giảm mỗi tháng thêm.
     exams trống = mọi kỳ thi. renew: người đang học gia hạn cũng được giá này. promo: cho dùng chung mã giới thiệu (mã giảm 100% để dùng thử luôn dùng được).
     Trước ngày bắt đầu khách không thấy gì; hết ngày thì giá tự về như thường. Đơn đã tạo trước giờ hết ưu đãi giữ giá trong thời gian giữ đơn. {moc} các mốc tháng, {gia} giá mỗi tháng */
  /* Đang KHÔNG có chiến dịch nào: anh hủy chiến dịch đầu năm 2027 ngày 28/12/2026. Mở chiến dịch mới: admin › Bán hàng › Chiến dịch ưu đãi › Thêm, bắt đầu từ khung A.CAMP_NEW */
  A.CAMPS = [];
  A.CAMP_NEW = { id: 'chien-dich', on: false, name: '', from: '', to: '', marks: '', pct: 0, exams: '', renew: true, promo: false, text: 'Mua {moc} tháng, mỗi tháng {gia}.' };
})(window.App = window.App || {});
