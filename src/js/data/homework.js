/* Tài liệu thầy gửi, bài thầy giao cuối mỗi buổi (docs/luong/bai-nop.md): chữ và thang điểm, sửa ở admin › Việc cần xử lý › Bài học viên nộp › Chữ & thang điểm.
   Tài liệu và bài giao của từng buổi nằm trong dữ liệu buổi: S.docs = [{ id, name, url, note }], S.tasks = [{ id, name, text, url }] (soạn ở trang buổi học).
   Biến trong chữ: {n}, {t} số đã xong / tổng, {ten} tên bài, {diem} điểm, {max} thang điểm, {ai} người chấm, {luc} thời điểm, {lan} lần nộp. */
(function (A) {
  A.HOMEWORK = {
    on: true,
    max: 10,
    text: {
      /* Tên mục cuối buổi (mục lục, đầu trang, nút sang mục này) theo thứ buổi đó có; buổi không có gì thì tên là UI_TEXT.lsSelf (Tự đánh giá) */
      title: 'Bài tập và tài liệu', titleT: 'Bài tập thầy giao', titleD: 'Tài liệu thầy gửi',
      sub: 'Bạn mở tài liệu, làm bài rồi nộp ngay ở đây. Khi thầy chấm xong, điểm và nhận xét sẽ hiện ở đây.',
      subDocs: 'Bạn mở tài liệu để xem hoặc tải về máy.',
      docs: 'Tài liệu thầy gửi', tasks: 'Bài thầy giao',
      docOpen: 'Mở tài liệu', docGot: 'Đã nhận', docTodo: 'Chưa nhận', docBtn: 'Đánh dấu đã nhận', docNote: 'Khi bạn mở tài liệu, app gửi tên bạn, tên tài liệu và giờ mở cho giáo viên của The Tutors.',
      stTodo: 'Chưa nộp', stSent: 'Đã nộp, chờ chấm', stDone: 'Đã chấm điểm', stAgain: 'Cần nộp lại',
      fText: 'Bài làm của bạn', fTextPh: 'Viết bài ở đây, hoặc dán link, chọn ảnh chụp bài viết tay bên dưới',
      fLink: 'Link bài làm (nếu có)', fLinkPh: 'https://docs.google.com/...', fPick: 'Chọn ảnh', fPickNote: 'Bạn chọn được tối đa 3 ảnh. Nhớ nộp trước khi đóng trang để khỏi phải chọn lại.', imgOld: '{n} ảnh đã nộp',
      send: 'Nộp bài', resend: 'Nộp lại', edit: 'Sửa bài đã nộp', cancel: 'Thôi', openTask: 'Mở đề bài', seeMine: 'Xem bài bạn đã nộp',
      privacy: 'Tên và bài làm của bạn được gửi tới giáo viên chấm bài của The Tutors.',
      sentAt: 'Đã nộp lúc {luc}', gradedBy: '{ai} chấm lúc {luc}', score: '{diem}/{max} điểm', noteOf: 'Nhận xét', oldTry: 'Lần trước: {diem}/{max} điểm',
      sentOk: 'Bạn đã nộp bài. Khi thầy chấm xong, điểm sẽ hiện ở đây.', gradedNew: 'Bài "{ten}" đã được chấm.', againNew: 'Thầy nhắn bạn nộp lại bài "{ten}".', view: 'Xem', dong: 'Đóng', againLock: 'Thầy nhắn bạn nộp lại bài này. Khóa học đã hết hạn, bạn gia hạn rồi vào bài học để nộp lại nhé.',
      guest: 'Bạn cần tạo tài khoản để nhận tài liệu và nộp bài.',
      sample: 'Xem mẫu một bài đã chấm', sampleText: '1. She speaks English clearly.\n2. He drives careful every day.', sampleScore: '8', sampleNote: 'Câu 1 đúng. Câu 2: sau động từ drives cần trạng từ carefully.', sampleBy: 'Giáo viên The Tutors',
      eEmpty: 'Bạn chưa viết gì. Hãy viết bài, dán link hoặc chọn ảnh rồi nộp nhé.', eSame: 'Bạn chưa sửa gì so với lần trước. Hãy sửa bài theo nhận xét rồi nộp lại nhé.', eLost: 'Thầy vừa chấm bài này nên bản sửa dưới đây chưa được gửi. Bạn chép lại nếu cần.', lostOk: 'Đã hiểu',
      eLong: 'Ảnh quá dài nên chữ sẽ bị mờ. Bạn chụp thành từng phần nhé.', eLink: 'Link cần bắt đầu bằng https://',
      eNet: 'Chưa nộp được vì mất kết nối. Bài vẫn còn ở đây, bạn thử lại nhé.', eOld: 'Phần nộp bài đang được cập nhật. Bài vẫn còn ở đây, bạn thử lại sau ít phút.',
      eImg: 'Không đọc được ảnh này, bạn chọn ảnh khác nhé.', eDoc: 'Chưa lưu được, bạn thử lại nhé.',
      navTodo: '{n} bài chưa nộp', navAgainN: '{n} bài cần nộp lại', navSent: 'Đã nộp, chờ chấm', navDone: 'Đã chấm điểm', navDocsN: '{n} tài liệu chưa mở', navGot: 'Đã nhận tài liệu', navGuest: 'Có {n} bài thầy giao',
      left: 'Bạn còn {x}.', leftGo: 'Xem bài'
    }
  };
})(window.App = window.App || {});
