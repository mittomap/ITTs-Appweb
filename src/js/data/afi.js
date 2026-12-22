/* Luồng [afi]: tài trợ thành viên đặc biệt (docs/luong/afi.md). Đường dẫn và chữ của trang; sửa ở admin › Bán hàng › Tài trợ thành viên › Đường dẫn & chữ.
   Chương trình, trưởng nhóm, suất tài trợ KHÔNG nằm ở đây: máy chủ giữ (scripts/apps-script/afi.gs), để trần số suất không sửa được từ trình duyệt.
   Biến dùng được trong chữ: {clb} câu lạc bộ, {ct} chương trình, {khoa} tên khóa, {thang} số tháng, {giam} mức tài trợ (%), {han} ngày hết hạn mã, {ten} thành viên, {ma} mã, {link} link kích hoạt, {duoi} 3 số cuối điện thoại */
(function (A) {
  A.AFI = {
    on: true,
    slug: 'thanh-vien-dac-biet',
    oldSlugs: '',
    root: 'https://mittomap.github.io/ITTs-Appweb/',
    api: '',
    text: {
      title: 'Thành viên đặc biệt',
      sub: 'Nhập mã câu lạc bộ gửi bạn để mở khóa học được tài trợ.',
      codeLabel: 'Mã kích hoạt', codePh: 'TV-XXXXXXXX', codeBtn: 'Xem suất của tôi',
      codeHelp: 'Mã nằm trong tin nhắn trưởng nhóm gửi bạn. Mỗi mã dành cho một người.',
      giftBy: '{clb} tài trợ cho bạn',
      pickAsk: 'Chọn một khóa bạn muốn học', pickNote: 'Kích hoạt rồi thì không đổi sang khóa khác được.',
      phoneLabel: 'Số điện thoại đã đăng ký với câu lạc bộ', phoneHint: 'Số có đuôi {duoi}',
      actBtn: 'Kích hoạt khóa học', claimBtn: 'Nhận mức tài trợ {giam}%', guestBtn: 'Tạo tài khoản để kích hoạt',
      guestNote: 'Bạn cần tài khoản để giữ khóa học và tiến độ. Đã có tài khoản thì chọn Đăng nhập trong hộp vừa mở.',
      doneTitle: 'Khóa học đã mở', doneExt: 'Đã cộng thêm {thang} tháng', doneSub: 'Chào mừng bạn đến với The Tutors. Khóa đã nằm trong tài khoản của bạn.',
      claimTitle: 'Đã nhận mức tài trợ {giam}%', claimSub: 'Thanh toán phần còn lại để mở khóa học.', payBtn: 'Thanh toán phần còn lại',
      errCode: 'Không tìm thấy mã này. Kiểm tra lại từng ký tự, hoặc hỏi trưởng nhóm đã gửi mã cho bạn.',
      errOff: 'Suất này đã được thu hồi. Bạn hỏi lại trưởng nhóm của {clb} nhé.',
      errExp: 'Mã đã quá hạn kích hoạt. Bạn nhờ trưởng nhóm của {clb} cấp lại suất mới nhé.',
      errPhone: 'Số điện thoại chưa khớp. Suất này đăng ký với số có đuôi {duoi}.',
      errDevs: 'Suất này đã mở trên đủ số máy cho phép. Bạn liên hệ trung tâm để được mở lại.',
      errNet: 'Chưa kết nối được máy chủ. Kiểm tra mạng rồi thử lại nhé.',
      errOld: 'Phần này đang được cập nhật. Bạn thử lại sau ít phút nhé.',
      offTitle: 'Chương trình đang tạm nghỉ', offSub: 'Trang thành viên đặc biệt hiện chưa mở. Bạn vẫn học các khóa đã có như bình thường.',
      leadLink: 'Bạn là trưởng nhóm? Vào trang cấp suất',
      leadTitle: 'Trang trưởng nhóm', leadSub: 'Cấp khóa học được tài trợ cho thành viên câu lạc bộ của bạn.',
      leadTok: 'Mã trưởng nhóm', leadBtn: 'Vào trang cấp suất', leadHelp: 'Mã do The Tutors gửi riêng cho bạn. Quên mã thì liên hệ trung tâm để nhận mã mới.',
      errTok: 'Mã trưởng nhóm chưa đúng, hoặc đã được đổi mã mới.', errLocked: 'Quyền cấp suất của bạn đang tạm khóa. Bạn liên hệ trung tâm nhé.', errEnded: 'Quyền cấp suất của bạn đã hết hạn. Bạn liên hệ trung tâm để gia hạn nhé.',
      consent: 'Chỉ nhập thông tin khi thành viên đã đồng ý. Họ tên và số điện thoại dùng để cấp và kiểm tra suất tài trợ.',
      msg: 'Chào {ten}, {clb} gửi bạn suất tài trợ {giam}% khóa {khoa} ({thang} tháng) trên app The Tutors.\nMở link này bằng Chrome hoặc Safari trên máy bạn sẽ dùng để học: {link}\nMã của bạn: {ma}. Dùng đúng số điện thoại đã đăng ký, có đuôi {duoi}.{han}',
      msgHan: ' Hạn kích hoạt: {han}.', msgHanPay: ' Kích hoạt và thanh toán phần còn lại trước {han}.',
      goneOff: 'Suất tài trợ của bạn đã được thu hồi, khóa được tài trợ đã đóng. Bạn liên hệ câu lạc bộ hoặc trung tâm nếu cần hỏi thêm.', goneMoved: 'Suất tài trợ đã được chuyển sang máy khác nên khóa ở máy này đã đóng. Muốn học lại ở đây, bạn mở lại link kích hoạt.',
      planName: 'Thành viên đặc biệt {thang} tháng', planSub: '{clb} tài trợ {giam}%'
    }
  };
})(window.App);
