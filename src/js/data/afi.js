/* Luồng [afi] tài trợ thành viên (docs/luong/afi.md): chữ của trang nhập mã, trang nhận voucher, trang trưởng nhóm, ảnh voucher, lời nhắn viết sẵn.
   Sửa ở trang quản trị › Bán hàng › Tài trợ thành viên › Chữ trên trang. Đơn vị, trưởng nhóm, đợt, mã nằm ở máy chủ, không nằm ở đây.
   Biến dùng được trong chữ: {clb} câu lạc bộ, {ct} chương trình, {khoa} tên khóa, {thang} số tháng, {giam} mức tài trợ (%), {han} ngày hết hạn mã, {kythi} kỳ thi, {ma} mã, {duoi} 3 số cuối điện thoại của tài khoản đã dùng mã, {co} kỳ thi voucher dùng được, {kt} kỳ thi đang xem, {tk} tài khoản đang đăng nhập, {them} phần kèm theo gói, {link} link nhận voucher, {n} số lượng, {ten} tên trưởng nhóm */
(function (A) {
  A.AFI = {
    on: true,
    demo: true, /* nút điền mã nhanh ở trang nhập mã; tắt trước khi mở bán */
    oMa: true, /* dòng "Có mã giới thiệu?" ở hộp Tạo tài khoản; mã dùng chung như ITTs, máy chủ ma.gs */
    goc: 'https://thetutors.edu.vn/', /* địa chỉ in trên voucher, QR, lời nhắn. Web tự chuyển sang app, nên app đổi tên miền thì voucher đã phát vẫn dùng được */
    text: {
      veNote: 'Voucher giữ cho số {sdt} trong 3 ngày.',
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
      demoMem: 'Bấm để điền:', demoNone: 'Nhóm này đã phát hết mã.',
      vcFree: 'Đã gồm học phí {thang} tháng', vcOff: 'Giảm {giam}% · học {thang} tháng', 
      vcHan: 'Dùng trước {han}', 
      goneOff: 'Mã kích hoạt của bạn đã được thu hồi nên khóa học đã đóng. Bạn hỏi người gửi mã hoặc trung tâm nếu cần nhé.', goneMoved: 'Mã kích hoạt đã được chuyển sang máy khác nên khóa ở máy này đã đóng. Nếu muốn học lại ở đây, bạn mở lại link kích hoạt nhé.',
      planName: 'Thành viên đặc biệt {thang} tháng', planSub: 'Mã từ {clb}, giảm {giam}%',
      /* Trang trưởng nhóm */
      isLead: 'Bạn là trưởng nhóm?', isLeadBtn: 'Mở trang lấy mã', leadTitle: 'Trang trưởng nhóm', leadSub: 'Lấy mã học để gửi cho từng người.', leadTok: 'Mã trưởng nhóm', leadBtn: 'Vào trang lấy mã', leadAsk: 'Chưa có hoặc quên mã?', wrongLead: 'Đây là mã trưởng nhóm nên bạn được đưa sang trang này.', errTok: 'Mã trưởng nhóm chưa đúng, hoặc đã được đổi mã mới.', errLocked: 'Quyền lấy mã của bạn đang tạm khóa. Bạn liên hệ trung tâm nhé.', errEnded: 'Bạn chưa phụ trách nơi nào. Bạn liên hệ trung tâm nhé.', stLead: 'Các bước phát mã', stTok: 'Nhập mã trưởng nhóm', stGet: 'Lấy mã', stSend: 'Gửi voucher', stSee: 'Xem ai đã kích hoạt',
      /* Popup chi tiết một mã */
      ctGui: 'Bạn gửi voucher hoặc lời nhắn cho người nhận là họ dùng được.', ctNhac: 'Còn {n} ngày, bạn nhắc người nhận kích hoạt nhé.', ctGiu: 'Mã giữ cho số này đến {ngay}, quá hạn thì tự nhả.', ctChon: 'Đã tạo tài khoản, còn chọn khóa trong app là học được.', ctCho: 'Đã nhận mức giảm, thanh toán xong thì khóa mở.', ctHet: 'Không ai kích hoạt kịp hạn, suất đã trả lại cho bạn.',
      /* Lấy mã */
      giveTitle: 'Lấy mã', giveNum: 'Số mã cần lấy', giveMemo: 'Ghi chú (không bắt buộc)', giveMemoPh: 'Ví dụ: đợt tháng 12', giveBtn: 'Lấy mã', giveNote: 'Mỗi mã dùng cho một người.', resNote: 'Voucher là ảnh có mã QR. Lời nhắn là đoạn chữ có sẵn mã và link.', noSuat: 'Nơi này chưa có suất. Bạn liên hệ trung tâm nhé.', hetSuat: 'Bạn đã dùng hết suất của đợt này. Thu hồi mã chưa dùng thì suất được trả lại, hoặc bạn nhắn trung tâm để xin thêm.', hetSuatClb: 'Nơi này đã nhận đủ số suất của đợt. Bạn nhắn trung tâm để xin thêm.',
      /* Ảnh voucher */
      vcTitle: 'Voucher học', vcFrom: '{clb} gửi bạn', vcPick: 'Chọn 1 trong', vcCode: 'Mã kích hoạt', vcSteps: '1. Quét QR hoặc bấm link\n2. Tạo tài khoản\n3. Vào học', vcStepsPick: '1. Quét QR hoặc bấm link\n2. Tạo tài khoản\n3. Chọn khóa học, vào học', vcStepsPay: '1. Quét QR hoặc bấm link\n2. Tạo tài khoản\n3. Thanh toán phần còn lại', vcFoot: 'App luyện thi The Tutors · mỗi mã dùng cho một người', vcHelp: '{web} · hỗ trợ {sdt}', vmTitle: 'Gửi {n} voucher', vmBusy: 'Đang tạo ảnh {i}/{n}…', vmBtn: 'Chia sẻ {m} ảnh', vmBtnGroup: 'Nhóm {i} · {m} ảnh', vmTip: 'Danh sách mã kèm link đã được chép sẵn để bạn dán theo sau ảnh. Mỗi voucher dành cho một bạn.', vmZip: 'Tải cả loạt về máy (.zip)', vcShare: 'Chia sẻ voucher', vcSave: 'Tải ảnh', vcTip: 'Bạn tải ảnh rồi gửi qua Zalo, Messenger, kèm lời nhắn để người nhận bấm thẳng vào link.', vcTipTouch: 'Khi bạn bấm chia sẻ, lời nhắn đã được chép sẵn để dán kèm ảnh.', vcTipHold: 'Nếu không tải được ảnh, bạn nhấn giữ ảnh để lưu, rồi gửi kèm lời nhắn.',
      /* Video review */
      vidTitle: 'Video review của nhóm', vidSub: 'Bạn quay màn hình lúc học trên app, kể cảm nhận thật rồi đăng lên mạng xã hội. Đăng xong, bạn dán link vào đây. Nhớ che số điện thoại và mã chưa dùng nhé.', vidLabel: 'Link video', vidAgree: 'Mình đồng ý cho The Tutors dùng video này để giới thiệu app, và người có mặt trong video cũng đã đồng ý.', vidBtn: 'Gửi link',
      /* Lời nhắn viết sẵn */
      leadMsg: 'Chào {ten}, The Tutors gửi bạn quyền lấy mã học cho {clb}.{suat}\nTrang lấy mã: {link}\nMã trưởng nhóm: {ma}\nMã này dành riêng cho bạn, bạn đừng chuyển cho người khác nhé.', leadMsgSuat: '\n{ct}: {n} suất, {khoa}, {muc}, học {thang} tháng{them}.', msgThem: ', kèm {them}', msg: '{clb} gửi bạn mã {loai} {khoa} ({thang} tháng{them}) trên app The Tutors.\nMã của bạn: {ma}\nBạn mở link này bằng Chrome hoặc Safari để nhận: {link}{han}', msgHan: '\nDùng mã trước {han}.', msgHanPay: '\nDùng mã và thanh toán phần còn lại trước {han}.'
    }
  };
})(window.App);
