/* Chức danh nhân viên: tên, mô tả, việc được làm, không được làm. Hiện ở trang quản trị › Nhân viên; chữ sửa ở thẻ Sửa mô tả.
   Đây chỉ là chữ cho người đọc. Quyền thật do máy chủ giữ (NV_VIEC ở nv.gs, VIEC ở nhan-vien.ts), menu ẩn hiện theo TRANG ở src/admin/nhan-vien.js: đổi quyền thì sửa cả ba nơi rồi sửa chữ ở đây.
   Mã: vai trò, thêm dấu + là leader của nhóm. Thứ tự là thứ tự trên cây nhân sự */
(function (A) {
  const C = (ten, mo, duoc, khong) => ({ ten, mo, duoc, khong });
  A.NHAN_SU = {
    director: C('Giám đốc', 'Điều hành trung tâm, là người duyệt cuối.', ['Mọi quyền của Admin', 'Duyệt hoặc từ chối chính sách giảm giá, tài trợ', 'Tạo, sửa, khóa Admin và các Leader'], []),
    admin: C('Admin', 'Vận hành app hằng ngày.', ['Mọi trang trong trang quản trị', 'Duyệt chính sách thay Giám đốc', 'Tạo, sửa, khóa nhân viên thường'], ['Tạo, sửa, khóa Giám đốc, Admin khác, các Leader']),
    'sales+': C('Leader tư vấn', 'Quản lý nhóm tư vấn, soạn ưu đãi.', ['Xem học viên của cả nhóm và người chưa có ai phụ trách', 'Chia học viên cho từng tư vấn viên', 'Xem và xử lý đăng ký thi', 'Soạn chiến dịch ưu đãi, Early bird, mã giảm giá, đợt tài trợ. Giám đốc hoặc Admin duyệt thì mới chạy'], ['Xem đơn, số tiền', 'Cấp, thu hồi gói học', 'Xem người nhận mã tài trợ']),
    sales: C('Tư vấn viên (Sale)', 'Tư vấn và theo sát học viên của mình.', ['Xem học viên mình phụ trách: lộ trình, khóa, hạn học', 'Xem và xử lý đăng ký thi của học viên mình phụ trách'], ['Xem học viên của người khác', 'Xem đơn, số tiền', 'Cấp, thu hồi gói học']),
    'sponsorship+': C('Leader tài trợ', 'Phụ trách tài trợ cho trường, câu lạc bộ.', ['Tạo trường, câu lạc bộ, trưởng nhóm', 'Soạn đợt tài trợ, số suất. Giám đốc hoặc Admin duyệt thì mới chạy', 'Xem mã đã phát, khóa mã'], ['Xem tiền đã nhận', 'Xem học viên ngoài phần tài trợ']),
    'mentor+': C('Leader Mentor', 'Quản lý lịch trực, chất lượng chấm bài.', ['Xếp lịch trực, phòng của Mentor', 'Theo dõi Mentor đang trực', 'Xem và chấm bài học viên nộp', 'Xử lý sự cố Mentor báo'], ['Xem số điện thoại học viên, số tiền', 'Thêm, bỏ Mentor']),
    teacher: C('Giáo viên', 'Chấm bài, dạy 1-1.', ['Chấm bài học viên nộp', 'Vào Cổng Mentor nếu có tên trong danh sách Mentor'], ['Xem số điện thoại học viên', 'Xem trang khác']),
    mentor: C('Mentor', 'Trực phòng, trả lời học viên.', ['Vào Cổng Mentor: gọi video, trả lời câu hỏi, chấm bài'], ['Vào trang quản trị']),
    'marketing+': C('Leader Marketing', 'Chạy chiến dịch, theo dõi hiệu quả.', ['Xem mã giới thiệu, số lượt đã dùng', 'Soạn chiến dịch ưu đãi. Giám đốc hoặc Admin duyệt thì mới chạy', 'Xem mục Đo lường quảng cáo'], ['Tạo, sửa mã giới thiệu', 'Xem học viên', 'Xem ai đã dùng mã']),
    marketing: C('Marketing', 'Theo dõi mã giới thiệu.', ['Xem mã giới thiệu, số lượt đã dùng'], ['Sửa mã', 'Xem học viên'])
  };
})(window.App);
