/* Luồng [afi]: tài trợ thành viên đặc biệt (docs/luong/afi.md). Đường dẫn và chữ của trang; sửa ở admin › Bán hàng › Tài trợ thành viên › Đường dẫn & chữ.
   Chương trình, trưởng nhóm, suất tài trợ KHÔNG nằm ở đây: máy chủ giữ (scripts/apps-script/afi.gs), để trần số suất không sửa được từ trình duyệt.
   Biến dùng được trong chữ: {clb} câu lạc bộ, {ct} chương trình, {khoa} tên khóa, {thang} số tháng, {giam} mức tài trợ (%), {han} ngày hết hạn mã, {loai} "học" hoặc "giảm 50%", {ma} mã, {link} link kích hoạt, {duoi} 3 số cuối điện thoại của tài khoản đã dùng mã, {tk} tài khoản đang đăng nhập, {hh} % hoa hồng */
(function (A) {
  A.AFI = {
    on: true,
    slug: 'thanh-vien-dac-biet',
    oldSlugs: '',
    root: 'https://mittomap.github.io/ITTs-Appweb/',
    api: '',
    text: {
      title: 'Thành viên đặc biệt',
      sub: 'Nhập mã bạn nhận được để mở khóa học.',
      codeLabel: 'Mã kích hoạt', codePh: 'TV-XXXXXXXX', codeBtn: 'Dùng mã',
      codeHelp: 'Mỗi mã dùng cho một tài khoản.',
      giftBy: '{clb} gửi bạn',
      pickAsk: 'Chọn một khóa bạn muốn học', pickNote: 'Kích hoạt rồi thì không đổi sang khóa khác được.',
      phoneLabel: 'Số điện thoại của bạn', phoneHint: 'Dùng để mở lại khóa khi bạn đổi máy',
      actBtn: 'Kích hoạt khóa học', claimBtn: 'Nhận mức giảm {giam}%', guestBtn: 'Tạo tài khoản để kích hoạt',
      guestNote: 'Tạo xong là khóa tự mở. Đã có tài khoản thì chọn Đăng nhập trong hộp vừa mở.', guestPay: 'Tạo xong, bạn thanh toán phần còn lại để mở khóa. Đã có tài khoản thì chọn Đăng nhập trong hộp vừa mở.', profLink: 'Nhập mã kích hoạt',
      signErrLen: 'Mã kích hoạt gồm TV- và 8 ký tự.', signErrRef: 'Đây là mã giới thiệu, bạn nhập ở trang thanh toán nhé.',
      usedBtn: 'Tạo tài khoản bằng số đó', otherBtn: 'Nhập mã khác', sampleNote: 'Bạn đang dùng tài khoản mẫu nên chưa dùng mã được. Đăng xuất rồi tạo tài khoản của bạn, mã vẫn giữ nguyên.', sampleBtn: 'Đăng xuất để tạo tài khoản',
      signLabel: 'Mã kích hoạt (nếu có)', signNote: 'Mã {ma} được dùng ngay sau khi bạn đăng nhập.', accNote: 'Dùng cho tài khoản {tk}',
      usedNote: 'Mã này đã dùng cho tài khoản có số điện thoại đuôi {duoi}. Bạn dùng đúng số đó để học tiếp ở máy này nhé.',
      seeNote: 'Khi bạn dùng mã, trung tâm thấy họ tên và số điện thoại của tài khoản; người gửi mã chỉ thấy họ tên và 3 số cuối.',
      doneTitle: 'Khóa học đã mở', doneExt: 'Đã cộng thêm {thang} tháng', doneSub: 'Chào mừng bạn đến với The Tutors. Khóa đã nằm trong tài khoản của bạn.',
      claimTitle: 'Đã nhận mức giảm {giam}%', claimSub: 'Thanh toán phần còn lại để mở khóa học.', payBtn: 'Thanh toán phần còn lại',
      errCode: 'Không tìm thấy mã này. Kiểm tra lại từng ký tự, hoặc hỏi người đã gửi mã cho bạn.',
      errOff: 'Mã này đã được thu hồi. Bạn hỏi lại {clb} nhé.',
      errExp: 'Mã đã quá hạn kích hoạt. Bạn nhờ {clb} gửi mã mới nhé.',
      errPhone: 'Mã này đã dùng cho số điện thoại đuôi {duoi}. Bạn nhập đúng số đó, hoặc hỏi lại người gửi mã.',
      errDevs: 'Mã này đã mở trên đủ số máy cho phép. Bạn liên hệ trung tâm để được mở lại.',
      errNet: 'Chưa kết nối được máy chủ. Kiểm tra mạng rồi thử lại nhé.',
      errOld: 'Phần này đang được cập nhật. Bạn thử lại sau ít phút nhé.',
      offTitle: 'Chương trình đang tạm nghỉ', offSub: 'Trang thành viên đặc biệt hiện chưa mở. Bạn vẫn học các khóa đã có như bình thường.',
      leadLink: 'Bạn là trưởng nhóm? Vào trang lấy mã',
      leadTitle: 'Trang trưởng nhóm', leadSub: 'Lấy mã kích hoạt để gửi cho thành viên của bạn.',
      leadTok: 'Mã trưởng nhóm', leadBtn: 'Vào trang lấy mã', leadHelp: 'Mã do The Tutors gửi riêng cho bạn. Quên mã thì liên hệ trung tâm để nhận mã mới.',
      errTok: 'Mã trưởng nhóm chưa đúng, hoặc đã được đổi mã mới.', errLocked: 'Quyền cấp suất của bạn đang tạm khóa. Bạn liên hệ trung tâm nhé.', errEnded: 'Quyền cấp suất của bạn đã hết hạn. Bạn liên hệ trung tâm để gia hạn nhé.',
      giveTitle: 'Lấy mã', giveNum: 'Số mã cần lấy', giveMemo: 'Ghi chú (không bắt buộc)', giveMemoNote: 'Chỉ bạn và trung tâm thấy', giveBtn: 'Lấy mã',
      vidTitle: 'Video review của câu lạc bộ', vidSub: 'Quay màn hình lúc học trên app, kể ngắn cảm nhận thật của bạn, đăng lên story hoặc mạng xã hội rồi dán link vào đây. Bạn che số điện thoại và mã chưa dùng nhé.',
      vidLabel: 'Link video', vidAgree: 'Mình đồng ý cho The Tutors dùng video này để giới thiệu app, và người có mặt trong video cũng đã đồng ý.', vidBtn: 'Gửi link',
      comTitle: 'Hoa hồng của bạn', comNote: 'Tính {hh}% trên số tiền trung tâm đã nhận. Mã miễn phí thì không có hoa hồng.',
      giveNote: 'Mỗi mã dùng cho một người. Họ mở link, tạo tài khoản là dùng được mã, bạn không cần nhập thông tin của họ.',
      msg: '{clb} gửi bạn mã {loai} khóa {khoa} ({thang} tháng) trên app The Tutors.\nMã của bạn: {ma}\nMở link này bằng Chrome hoặc Safari trên máy bạn dùng để học rồi tạo tài khoản, mã đã điền sẵn: {link}{han}',
      msgHan: '\nDùng mã trước {han}.', msgHanPay: '\nDùng mã và thanh toán phần còn lại trước {han}.',
      goneOff: 'Mã kích hoạt của bạn đã được thu hồi nên khóa học đã đóng. Bạn liên hệ câu lạc bộ hoặc trung tâm nếu cần hỏi thêm.', goneMoved: 'Mã kích hoạt đã được chuyển sang máy khác nên khóa ở máy này đã đóng. Muốn học lại ở đây, bạn mở lại link kích hoạt.',
      planName: 'Thành viên đặc biệt {thang} tháng', planSub: 'Mã từ {clb}, giảm {giam}%'
    }
  };
})(window.App);
