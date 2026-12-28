/* Cách bán (anh 23/12/2026): Mentor theo ngày, tuần, tháng; học 1-1; chiến dịch ưu đãi. Giá tháng của khóa app ở data/goal.js (mPrice, mStep, mMaxOff).
   Công thức: goal-calc.js (A.unitPrice, A.goalMonthPrice, A.campLive), web giới thiệu dùng chung. Thành phần giao diện: ban.js. Sửa ở admin › Bán hàng */
(function (A) {
  /* Mentor: giá ngày / tuần / tháng đầu, mỗi đơn vị mua thêm giảm thêm step % trên cả tổng, giảm nhiều nhất maxOff %, mua nhiều nhất max.
     GIÁ TẠM (Claude đặt 23/12/2026, chờ anh gửi giá chính thức): tam = true thì app và web gắn nhãn Giá tạm. Đặt giá sao cho 2 ngày < 1 tuần < 3 ngày, 3 tuần < 1 tháng.
     day: mỗi ngày gọi video với Mentor, vào phòng mấy lượt cũng được, dùng trong hạn MENTOR_ROOM.validMonths. week, month: ngày nào cũng gọi được, tính từ ngày mua.
     {n} số lượng, {hanMentor} hạn dùng ngày Mentor (tháng) */
  A.MENTOR_UNITS = {
    day: { on: true, tam: true, price: 120000, step: 2, maxOff: 20, max: 10, name: 'Mentor {n} ngày', sub: 'Ngày nào cần thì dùng, trong ngày gọi video mấy lượt cũng được. Dùng trong {hanMentor} tháng.' },
    week: { on: true, tam: true, price: 240000, step: 12, maxOff: 24, max: 3, name: 'Mentor {n} tuần', sub: 'Ngày nào cũng gọi video hỏi bài, chữa bài ngắn được. Tính từ ngày mua.' },
    month: { on: true, tam: true, price: 590000, step: 5, maxOff: 25, max: 6, name: 'Mentor {n} tháng', sub: 'Ngày nào cũng gọi video hỏi bài, chữa bài ngắn được. Tính từ ngày mua.' }
  };
  /* Học 1-1: hình thức riêng, giá theo từng đầu ra, có cam kết đầu ra, kèm ngày hỏi Mentor ngoài giờ học và tặng app. Chưa thanh toán trong app: nút là nhắn tư vấn viên.
     SỐ TẠM, chờ anh gửi giá và điều kiện cam kết. Thêm kỳ thi, đầu ra: thêm dòng ở goals; kỳ thi không có dòng nào thì không hiện khối này.
     {buoi} số buổi, {phut} phút mỗi buổi, {ngay} số ngày Mentor, {app} thời gian tặng app */
  A.TUTOR = {
    on: true, tam: true, mins: 90, mentorDays: 8, appMonths: 24,
    title: 'Học 1-1 với giáo viên', sub: 'Lớp trực tuyến chỉ có bạn và giáo viên.', row: '{buoi} buổi, mỗi buổi {phut} phút',
    gifts: ['Có cam kết đầu ra. Tư vấn viên gửi bạn điều kiện trước khi đăng ký.', 'Hỏi Mentor {ngay} ngày ngoài giờ học 1-1', 'Tặng {app} dùng app'],
    btn: 'Hỏi tư vấn viên', ask: 'mình muốn hỏi về học 1-1 {kythi} {dau}',
    goals: [
      { exam: 'VSTEP', goal: 'B1', sessions: 10, price: 4000000, on: true },
      { exam: 'VSTEP', goal: 'B2', sessions: 12, price: 5500000, on: true },
      { exam: 'APTIS', goal: 'B1', sessions: 10, price: 4000000, on: true },
      { exam: 'APTIS', goal: 'B2', sessions: 12, price: 5500000, on: true }
    ]
  };
  /* Chiến dịch ưu đãi: từ from tới hết ngày to (năm-tháng-ngày, giờ Việt Nam), mua ĐÚNG số tháng ở marks thì học phí = số tháng × giá tháng đầu, giảm pct %, thay cho mức giảm mỗi tháng thêm.
     exams trống = mọi kỳ thi. renew: người đang học gia hạn cũng được giá này. promo: cho dùng chung mã giới thiệu (mã giảm 100% để dùng thử luôn dùng được).
     Trước ngày bắt đầu khách không thấy gì; hết ngày thì giá tự về như thường. Đơn đã tạo trước giờ hết ưu đãi giữ giá trong thời gian giữ đơn. {moc} các mốc tháng, {gia} giá mỗi tháng */
  /* Đang KHÔNG có chiến dịch nào: anh hủy chiến dịch đầu năm 2027 ngày 28/12/2026. Mở chiến dịch mới: admin › Bán hàng › Chiến dịch ưu đãi › Thêm, bắt đầu từ khung A.CAMP_NEW */
  A.CAMPS = [];
  A.CAMP_NEW = { id: 'chien-dich', on: false, name: '', from: '', to: '', marks: '', pct: 0, exams: '', renew: true, promo: false, text: 'Mua {moc} tháng, mỗi tháng {gia}.' };
})(window.App = window.App || {});
