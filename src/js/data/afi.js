/* Luồng [afi] phía app (docs/luong/afi.md): chữ của trang mở khóa bằng mã tài trợ. Sửa ở admin app › Bán hàng › Tài trợ thành viên.
   Câu lạc bộ, trưởng nhóm, đợt, mã, voucher, trang nhận mã, trang trưởng nhóm KHÔNG nằm ở đây: Quản trị web giữ (repo itts-app-web-info, docs/luong/tai-tro.md).
   Biến dùng được trong chữ: {clb} câu lạc bộ, {ct} chương trình, {khoa} tên khóa, {thang} số tháng, {giam} mức tài trợ (%), {han} ngày hết hạn mã, {kythi} kỳ thi, {ma} mã, {duoi} 3 số cuối điện thoại của tài khoản đã dùng mã, {co} kỳ thi voucher dùng được, {kt} kỳ thi đang xem, {tk} tài khoản đang đăng nhập, {them} phần kèm theo gói */
(function (A) {
  A.AFI = {
    on: true,
    demo: true, /* nút điền mã nhanh ở trang nhập mã; tắt trước khi mở bán */
    oMa: true, /* dòng "Có mã giới thiệu?" ở hộp Tạo tài khoản; mã dùng chung như ITTs, máy chủ ma.gs */
    web: 'https://thetutors.edu.vn', /* web giữ danh sách mã; đổi khi web đổi tên miền */
    text: {
      veNote: 'Voucher giữ cho số {sdt} trong 3 ngày.', webGo: 'Đang mở trang nhận mã…', leadGo: 'Đang mở trang trưởng nhóm…', webBtn: 'Mở trang',
      title: 'Thành viên đặc biệt',
      sub: 'Nhập mã bạn nhận được để vào học.',
      codeLabel: 'Mã kích hoạt', codePh: 'TV-XXXXXXXX', codeBtn: 'Xem voucher',
      giftBy: '{clb} gửi bạn',
      ltName: 'Gói {kythi}',
      stMem: 'Các bước vào học', stCode: 'Nhập mã', stAcc: 'Tạo tài khoản', stPick: 'Chọn khóa học', stPhone: 'Nhập số điện thoại', stPay: 'Thanh toán', stGo: 'Vào học', mineTitle: 'Mã đang chờ thanh toán:', swapAcc: 'Đổi tài khoản',
      gotTitle: 'Đã nhận voucher', gotSub: 'Bạn chọn 1 khóa học nhé.', pickAsk: 'Chọn 1 khóa học', pickBtn: 'Mở khóa học đã chọn', pickNote: 'Chọn xong, bạn không đổi sang khóa khác được.', optExt: 'Bạn đang học, cộng thêm {thang} tháng', heldTitle: 'Voucher đang chờ bạn chọn khóa học', heldNote: 'Mã này được giữ cho số điện thoại đuôi {duoi}. Nếu đó là số của bạn, bạn đăng nhập để chọn nhé.', heldBtn: 'Đăng nhập', pickErr: 'Bạn chọn một khóa học trước nhé.', pickWait: 'Bạn có voucher chưa chọn khóa học.', pickGo: 'Chọn khóa học', pickGone: 'Khóa học bạn vừa chọn không còn trong đợt này. Bạn chọn lại nhé.',
      phoneLabel: 'Số điện thoại của bạn', phoneHint: 'Bạn sẽ cần số này để mở lại khóa khi đổi máy',
      actBtn: 'Mở khóa học', claimBtn: 'Nhận mức giảm {giam}%', guestBtn: 'Tạo tài khoản để nhận', guestHave: 'Mình đã có tài khoản',
      extNote: '{khoa} của bạn đang còn hạn. Khi dùng mã, bạn được cộng thêm {thang} tháng.', payLeft: 'Bạn trả', profLink: 'Nhập mã kích hoạt',
      signErrLen: 'Mã kích hoạt gồm TV- và 8 ký tự.',
      usedBtn: 'Tạo tài khoản bằng số đó', otherBtn: 'Nhập mã khác', sampleNote: 'Bạn đang dùng tài khoản mẫu nên chưa dùng mã được. Bạn đăng xuất rồi tạo tài khoản riêng nhé, mã vẫn được giữ nguyên.', sampleBtn: 'Đăng xuất để tạo tài khoản',
      signNote2: 'Voucher {ma} mở ngay sau khi bạn tạo tài khoản.', hasAcc: 'Số này đã có tài khoản. Bạn nhập mật khẩu để đăng nhập nhé.', signNote: 'Mã {ma} được đưa vào tài khoản sau khi bạn đăng nhập.', accNote: 'Dùng cho tài khoản {tk}', backApp: 'Về trang học',
      usedTitle: 'Mã đã có người dùng', usedNote: 'Mã này đã được dùng với số điện thoại có đuôi {duoi}. Nếu đó là số của bạn, bạn đăng nhập bằng đúng số và mật khẩu cũ để học tiếp.', usedNoteIn: 'Mã này đã được dùng với số điện thoại có đuôi {duoi}, khác với số của tài khoản bạn đang mở.',
      seeNote: 'Trung tâm thấy họ tên và số điện thoại của bạn. {clb} chỉ thấy họ tên và 3 số cuối.',
      doneTitle: 'Đã mở {khoa}', doneExt: 'Đã cộng thêm {thang} tháng', 
      claimTitle: 'Đã nhận mức giảm {giam}%', payBtn: 'Thanh toán phần còn lại',
      noteNo: 'Voucher của bạn dùng cho {co}, không áp dụng cho {kt}. Học phí {kt} tính như bình thường.', errExam: 'Mã này dùng cho {co}, không áp dụng cho {kt}. Đơn của bạn vẫn giữ nguyên.',
      errCode: 'Không tìm thấy mã này. Bạn kiểm tra lại từng ký tự, hoặc hỏi người đã gửi mã nhé.',
      errOff: 'Mã này đã được thu hồi. Bạn hỏi lại {clb} nhé.',
      errExp: 'Mã đã quá hạn kích hoạt. Bạn nhờ {clb} gửi mã mới nhé.',
      errPhone: 'Mã này đã dùng cho số điện thoại đuôi {duoi}. Bạn nhập đúng số đó, hoặc hỏi lại người gửi mã.',
      passLabel: 'Mật khẩu bạn đã tạo ở máy đầu tiên', passHint: 'Mã này đã mở trên một máy khác. Bạn nhập đúng mật khẩu đó để học tiếp ở đây.', passErr: 'Mật khẩu chưa đúng. Nếu quên, bạn nhờ trung tâm mở lại máy giúp nhé.', errPassLock: 'Mã này đã bị nhập sai mật khẩu nhiều lần nên tạm khóa. Bạn liên hệ trung tâm để được mở lại.',
      inclNote: 'Gồm khóa học trong app, chưa gồm buổi học với Mentor.', inclAdd: 'Gồm khóa học trong app và {them}.', vcAdd: 'Kèm {them}', addPay: 'Phần kèm theo mở sau khi bạn thanh toán.', addBuoi: 'Buổi học 1-1: bạn nhắn trung tâm để xếp lịch.', addMd: '{n} ngày Mentor', addMm: '{n} tháng Mentor', addM1: '{n} buổi Mentor 1-1', addG1: '{n} buổi Giáo viên 1-1', goiThem: 'Trung tâm vừa thêm vào gói của bạn. Hiện bạn có: {them}.',
      errDup: 'Số điện thoại này là của một người khác đã nhận suất. Bạn tạo lại tài khoản bằng đúng số của mình, hoặc hỏi {clb} nhé.',
      goneDevs: 'Suất học của bạn đã mở đủ số máy cho phép. Bạn học tiếp trên máy đã dùng, hoặc nhờ trung tâm mở cho máy này.',
      errDevs: 'Mã này đã mở trên đủ số máy cho phép. Bạn liên hệ trung tâm để được mở lại.',
      errNet: 'Chưa kết nối được máy chủ. Bạn kiểm tra mạng rồi thử lại nhé.',
      errOld: 'Phần này đang được cập nhật. Bạn thử lại sau ít phút nhé.',
      offTitle: 'Chương trình đang tạm nghỉ', offSub: 'Trang thành viên đặc biệt hiện chưa mở. Bạn vẫn học các khóa đã có như bình thường.',
      needHelp: 'Cần hỗ trợ?',
      demoMem: 'Bấm để điền:', demoMemBtn: 'Mã của nhóm Sao Mai', demoNone: 'Nhóm Sao Mai đã phát hết mã.',
      vcFree: 'Đã gồm học phí {thang} tháng', vcOff: 'Giảm {giam}% · học {thang} tháng', 
      vcHan: 'Dùng trước {han}', 
      goneOff: 'Mã kích hoạt của bạn đã được thu hồi nên khóa học đã đóng. Bạn hỏi người gửi mã hoặc trung tâm nếu cần nhé.', goneMoved: 'Mã kích hoạt đã được chuyển sang máy khác nên khóa ở máy này đã đóng. Nếu muốn học lại ở đây, bạn mở lại link kích hoạt nhé.',
      planName: 'Thành viên đặc biệt {thang} tháng', planSub: 'Mã từ {clb}, giảm {giam}%'
    }
  };
})(window.App);
