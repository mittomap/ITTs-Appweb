/* Sổ tay hướng dẫn bằng ảnh (menu Sổ tay hướng dẫn của app, mục Sổ tay bằng ảnh của trang quản trị, bản in huong-dan/).
   Sửa được trong trang quản trị: Hướng dẫn nhân sự › Sổ tay bằng ảnh › thẻ Sửa nội dung.
   - A.GUIDEBOOK_BOOKS: tên, dành cho ai, lời mở đầu của hai cuốn: hoc-vien (học viên), quan-tri (người quản lý, nhân sự soạn nội dung).
     Sửa ở Hướng dẫn nhân sự › Sổ tay bằng ảnh › thẻ Tên các sổ tay.
   - A.GUIDEBOOK: các trang, mỗi trang một màn hình. Chương lấy theo ô chapter (các trang cùng chương đứng liền nhau).
     items: các số chú thích [tiêu đề, lời giải thích, chỗ chỉ trên ảnh]. Chỗ chỉ: tên chỗ tour (vd. resume), text:Chữ trên màn hình
     (ô nhỏ nhất chứa chữ đó), box:Chữ (cả khung/thẻ chứa chữ đó), css:bộ chọn; thêm "2|" phía trước để chỉ tìm ở ảnh thứ 2.
     Để trống chỗ chỉ: dòng giải thích không có số trên ảnh (hiện dấu chấm).
     open: link mở đúng màn hình (#/... của app; trang của cuốn quản trị dùng link trang quản trị).
   Ảnh chụp và vị trí số do scripts/guidebook/build.js tạo (src/js/data/guidebook-shots.js), chạy lại sau khi đổi giao diện. */
(function (A) {
  const P = (book, chapter, id, title, lead, items, tip, open) => ({ book, chapter, id, title, lead, items, tip: tip || '', open: open || '', on: true });
  const I = (title, text, at) => [title, text, at || ''];
  const H = 'hoc-vien', Q = 'quan-tri';
  A.GUIDEBOOK_BOOKS = [
      { id: H, name: 'Sổ tay học viên', who: 'Dành cho học viên, chỉ cách học, chỗ cần bấm và cách app tính điểm',
        intro: 'Mỗi trang có ảnh chụp thật của màn hình. Số đỏ trên ảnh chỉ chỗ cần xem, còn lời giải thích nằm ngay bên dưới. Nếu mới dùng app, bạn đọc chương 1 và 2 trước nhé.' },
      { id: Q, name: 'Sổ tay quản trị', who: 'Cho người quản lý, nhân sự soạn nội dung và chăm sóc học viên',
        intro: 'Chương 1 giúp làm quen trang quản trị và hiểu một thay đổi đi tới học viên thế nào (lưu nháp, xem trước, xuất bản). Các chương sau là những việc hay làm, mỗi việc một trang: khi nào cần, bấm vào đâu theo đúng thứ tự số trên ảnh. Trang quản trị cũng có nút Hướng dẫn ở thanh trên cùng để được dẫn từng bước ngay trên trang.' }
  ];
  A.GUIDEBOOK = [
      /* ============ SỔ TAY HỌC VIÊN ============ */
      P(H, 'Bắt đầu', 'hoc-thu-dang-nhap', 'Học thử, đăng nhập và tạo tài khoản',
        'Khi chưa đăng nhập, bạn thấy trang Tìm lộ trình đầu tiên. Bạn trả lời 4 câu để biết nên học gì, bắt đầu từ đâu và mất bao lâu. Mục Học thử có Buổi 1 của các khóa, vài đề luyện, đề thi thử và bài đầu của mọi module. Khi muốn lưu tiến độ, hỏi Mentor hoặc mua khóa, bạn tạo tài khoản miễn phí hoặc đăng nhập.', [
          I('Tìm lộ trình trong 4 câu', 'Bạn chọn kỳ thi, mức cần đạt, thời gian cần có chứng chỉ và trình độ hiện tại. Nếu chưa rõ nên thi gì, bạn chọn mục đích để app gợi ý kỳ thi. Lộ trình hiện ở khung bên phải (trên điện thoại là ngay bên dưới), cho biết bạn có kịp ngày cần không, học những chặng nào, mất khoảng mấy tuần và nên chọn gói nào.', 'css:.gf-qs'),
          I('Làm bài kiểm tra ngắn nếu chưa chắc trình độ', 'Bạn bấm Làm bài kiểm tra ở câu 4 và làm ngay trong khung. Mỗi lần làm, app lấy ngẫu nhiên một đề. Khi bạn làm xong, trình độ được điền sẵn và lộ trình được tính lại.', 'css:.gf-panel'),
          I('Học thử Buổi 1, mua theo gợi ý', 'Ngay trong khung lộ trình, bạn học thử miễn phí Buổi 1 của chặng đầu tiên, hoặc bấm Mua theo gợi ý để xem đơn. Nếu muốn đổi giờ học, tốc độ hay cách học, bạn bấm Chỉnh giờ học, tốc độ và cách học.', 'css:.gf-panel'),
          I('Học thử miễn phí', 'Trong mục Học thử trên menu, bạn chọn kỳ thi rồi thử Buổi 1 của từng chặng, đề luyện, đề thi thử và các module. Muốn xem các chặng và giá theo tháng, bạn vào mục Học phí.', 'css:.gf-more'),
          I('Đăng nhập', 'Nút này ở trên cùng bên phải. Nếu đã có tài khoản, bạn đăng nhập bằng số điện thoại và mật khẩu.', 'css:.chip-login'),
          I('Đăng nhập hoặc tạo tài khoản', 'Bạn chọn một trong hai thẻ để đăng nhập, hoặc tạo tài khoản mới bằng họ tên, số điện thoại và mật khẩu.', '2|css:.lg-seg')
        ], 'Khi muốn đăng xuất, bạn vào trang Hồ sơ và tìm thẻ Tài khoản đang đăng nhập.', '#/'),
      P(H, 'Bắt đầu', 'chon-be', 'Chọn bé học cùng bạn',
        'Lần đầu mở app, bạn chọn một bé đồng hành. Bé nhắc bạn học, chúc mừng khi bạn làm đúng và động viên khi bạn làm sai. Màu của app cũng đổi theo màu của bé.', [
          I('Ba bé, ba tính cách', 'Bé Cam nhây, hay đùa cho đỡ căng thẳng. Bé Đào ngọt ngào, khen từng tiến bộ nhỏ. Bé Dâu đanh đá, nói thẳng và nhắc liền khi bạn lười.', 'box:Bé Đào'),
          I('Bấm để nghe bé tự giới thiệu', 'Bạn bấm vào từng bé để đọc lời tự giới thiệu và xem thử màu của bé trên app rồi hãy chọn.', 'text:Chọn Cam đi'),
          I('Chốt lựa chọn', 'Bạn bấm nút Chọn ở cuối thẻ. Nếu muốn xem app trước, bạn bấm Để sau và app tạm chọn Bé Cam.', 'text:Chọn Bé Cam'),
          I('Đổi bé bất cứ lúc nào', 'Ở Trang chủ, bạn đổi bé ở ô ngay cạnh lời chào. Tiến độ học không bị ảnh hưởng.', '2|buddy')
        ], 'Khi đổi bé, bạn không mất tiến độ, XP hay danh hiệu.', '#/'),
      P(H, 'Bắt đầu', 'trang-chu', 'Trang chủ: mở app là biết hôm nay học gì',
        'Mỗi ngày, bạn chỉ cần mở Trang chủ để xem buổi đang học, việc hôm nay, số ngày còn lại tới ngày thi và khả năng đậu mục tiêu.', [
          I('Học tiếp', 'Đây là nút lớn nhất trang, bấm vào là tới đúng phần bạn đang học dở.', 'resume'),
          I('Dòng Mentor', 'Dòng này cho biết Mentor đang sẵn sàng (có chấm xanh) hay mấy giờ có mặt lại. Bạn bấm vào để xếp hàng gặp Mentor hoặc nhắn câu hỏi. Nếu gói Mentor đã hết, dòng này dẫn tới các gói Mentor. Nếu chưa có gói, bạn xem được mình còn mấy câu hỏi thử.', 'home-mentor'),
          I('Đếm ngược ngày thi', 'Ô này cho biết còn bao nhiêu ngày tới ngày thi. Nếu bạn chưa đặt ngày thi, ô này nhắc bạn đặt để app chia lộ trình.', 'text:ngày đến'),
          I('Việc hôm nay', 'App chia sẵn việc cần làm mỗi ngày cho tới ngày thi. Bạn bấm Làm ở từng việc, làm xong thì việc đó được đánh dấu. Muốn xem các ngày tới, bạn bấm Xem cả lộ trình.', 'today'),
          I('Nhà tiên tri', 'Bé đoán khả năng bạn đậu mục tiêu dựa vào điểm làm đề, tiến độ khóa và việc bạn học có đều không. Bấm Dựa vào gì? để xem từng phần.', 'odds'),
          I('Chọn bé đồng hành', 'Bạn đổi bé học cùng ngay tại đây. Màu của app sẽ đổi theo màu của bé.', 'buddy'),
          I('Menu các khu', 'Menu có Khóa học, Luyện tập, Thi thử, Module khác, Đăng ký thi, Tiến độ, Hồ sơ và Sổ tay hướng dẫn này.', 'nav'),
          I('Chuỗi ngày và XP', 'Ngọn lửa là số ngày bạn học liền nhau, tia sét là tổng XP. Bạn bấm vào để xem lịch học và XP từng ngày.', 'stats'),
          I('Nút xem lại hướng dẫn', 'Trang nào cũng có nút dấu hỏi này. Khi bạn bấm, bé sẽ chỉ lại những chỗ cần biết của trang đang xem.', 'help'),
          I('Hỏi Mentor qua bé', 'Khi có chỗ chưa hiểu, bạn bấm vào bé ở góc dưới để hỏi Mentor.', 'tutor')
        ], 'Hôm nào bận, bạn làm Luyện nhanh 5 phút để giữ chuỗi ngày học nhé.', '#/'),
      P(H, 'Bắt đầu', 'chuoi-ngay', 'Chuỗi ngày học, XP và lượt giữ chuỗi',
        'Bạn học mỗi ngày để giữ chuỗi và làm đúng để nhận XP. Muốn xem lịch học, bạn bấm ngọn lửa ở thanh trên cùng.', [
          I('Chuỗi hiện tại', 'Số ngày học liền nhau tính tới hôm nay, kèm chuỗi dài nhất và số ngày đã học trong tháng.', 'text:hiện tại'),
          I('Lịch tháng', 'Những ngày bạn có học được tô màu. Bấm mũi tên để xem tháng trước.', 'css:.dlg-streak table, .dlg-streak [class*=cal]'),
          I('Bảo vệ chuỗi', 'Nếu bạn lỡ một ngày, app tự dùng một lượt giữ chuỗi để chuỗi không về 0.', 'text:Bảo vệ chuỗi'),
          I('Chia sẻ', 'Tạo ảnh chuỗi ngày để khoe với bạn bè.', 'text:Chia sẻ')
        ], 'Một ngày được tính là có học khi bạn làm xong ít nhất một hoạt động có chấm điểm. Cách nhanh nhất là làm Luyện nhanh 5 phút.', '#/'),
      P(H, 'Bắt đầu', 'tren-dien-thoai', 'Dùng app trên điện thoại',
        'Trên điện thoại, menu nằm ở thanh dưới cùng và các nút nhỏ nằm ở thanh trên. Bạn vẫn dùng được mọi tính năng như trên máy tính.', [
          I('Thanh dưới cùng', 'Bạn chạm để chuyển giữa Trang chủ, Khóa học, Luyện tập, Thi thử, Module và Đăng ký. Khi có gói Mentor, mục Mentor thay chỗ mục Đăng ký, còn Đăng ký thi được mở từ Hồ sơ.', 'nav'),
          I('Chuỗi ngày và XP', 'Chạm để xem lịch chuỗi và XP.', 'stats'),
          I('Giỏ hàng', 'Các khóa bạn chọn mua nằm ở đây để thanh toán một lần.', 'cart'),
          I('Hướng dẫn', 'Bạn chạm vào để bé hướng dẫn lại trang đang xem.', 'help'),
          I('Hồ sơ', 'Hồ sơ, danh hiệu, thời hạn khóa, Tiến độ và Sổ tay hướng dẫn nằm trong này.', 'profile')
        ], 'Bạn nên dùng tai nghe khi làm bài nghe và cho phép dùng micro khi luyện nói.', '#/'),

      P(H, 'Khóa học và buổi học', 'khoa-hoc', 'Trang Khóa học: mục tiêu của bạn và chọn lộ trình',
        'Trang này có hai tab. Mục tiêu của tôi là lộ trình bạn đang học, kèm tiến độ và thời hạn. Tư vấn đạt mục tiêu giúp bạn chọn lộ trình mới. Bạn chỉ cần cho biết mức cần đạt, ngày thi và giờ học mỗi ngày, app sẽ gợi ý lộ trình, số tháng nên học và khả năng đạt.', [
          I('Hai tab', 'Tab Mục tiêu của tôi chỉ hiện khi bạn đã có khóa. Nếu chưa có khóa, trang mở thẳng vào Tư vấn đạt mục tiêu.', 'ctabs'),
          I('Mục tiêu của bạn', 'Mỗi kỳ thi có một thẻ, ghi mức bạn cần đạt, thời hạn, tiến độ và buổi nên học tiếp. Bạn bấm Học tiếp để vào bài, hoặc bấm vào từng chặng để xem kỹ hơn.', 'owned'),
          I('Gia hạn, chọn mục tiêu cao hơn', 'Khi bạn bấm Gia hạn thêm tháng, số tháng mới được cộng vào thời hạn của cả lộ trình. Mua nhiều tháng thì mỗi tháng rẻ hơn. Nếu muốn học lên mức cao hơn, bạn bấm Chọn mục tiêu cao hơn.', 'goal-more'),
          I('Tư vấn đạt mục tiêu', 'Bạn trả lời vài câu về kỳ thi, mức cần đạt, trình độ, ngày thi, giờ học mỗi ngày và cách học. Nếu chưa rõ trình độ, bạn làm bài kiểm tra ngay trong trang. App sẽ tính số giờ, số tuần, khả năng đạt và gói nên chọn.', '2|goalplan'),
          I('Tăng khả năng đạt', 'Khi thêm Mentor hoặc chấm Mock test, khả năng đạt tăng lên và thời gian học ngắn lại. Bạn tích hoặc bỏ tùy ý, số tiền và thời gian sẽ đổi theo. Khóa bạn đã có thì không tính tiền lại.', '2|text:Cách tăng khả năng đạt'),
          I('Gói học, Mua theo gợi ý', 'Gói học và tổng tiền nằm ở cuối phần gợi ý. Bạn bấm Mua theo gợi ý để tới trang thanh toán với đúng những gì đã chọn. Nếu bạn đã có đủ khóa, nút này là Vào học. Muốn hỏi thêm trước khi mua, bạn bấm Nhắn Zalo tư vấn.', '2|text:Gói học'),
          I('Thông tin từng khóa', 'Muốn xem nội dung, số buổi và mức đạt được của một khóa, bạn mở danh sách này rồi bấm tên khóa.', '3|cindex')
        ], 'Nếu chưa rõ trình độ, bạn bấm Làm bài kiểm tra ở câu hỏi về trình độ hiện tại.', '#/khoa-hoc'),
      P(H, 'Khóa học và buổi học', 'mot-khoa', 'Trang một khóa: các buổi học',
        'Ở trang khóa, bạn thấy toàn bộ các buổi, biết buổi nào đã đạt, buổi nào đang học và buổi nào chưa tới lượt.', [
          I('Đầu ra và tiến độ', 'Phần này cho biết khóa hướng tới trình độ nào và bạn đã hoàn thành bao nhiêu phần trăm.', 'text:hoàn thành'),
          I('Các tab thông tin', 'Tab Bài học là danh sách các buổi. Tab Thông tin khóa, Cấu trúc đề và Thang điểm giải thích mục tiêu và cách chấm điểm.', 'course-tabs'),
          I('Sổ câu sai của khóa', 'Mọi câu bạn làm sai trong khóa đều nằm ở đây. Số đỏ là số câu còn sai.', 'wrongbook'),
          I('Buổi đã đạt', 'Dấu tích xanh nghĩa là bạn đã đạt mốc. Khi muốn làm lại, bạn bấm Ôn lại.', 'css:.sess-row:has(.sess.passed)'),
          I('Buổi đang học', 'Vòng phần trăm cho biết bạn đã làm được bao nhiêu. Bạn bấm Học tiếp để vào bài.', 'css:.sess-row:has(.sess.doing)'),
          I('Buổi chưa tới lượt', 'Hình ổ khóa nghĩa là bạn nên học xong buổi trước đã. Nếu muốn, bạn vẫn mở được bằng nút Mở Buổi.', 'text:Mở Buổi 5'),
          I('Sổ từ vựng, Sổ ngữ pháp', 'Bạn mở nhanh từ mới và ngữ pháp của từng buổi để ôn mà không cần vào bài.', 'text:Sổ từ vựng')
        ], 'Mỗi buổi khoảng 45 phút. Bạn chia làm hai lần cũng được vì app nhớ chỗ đang làm.', '#/khoa-hoc/vstep-b1'),
      P(H, 'Khóa học và buổi học', 'mo-truoc', 'Học trước buổi chưa tới lượt',
        'Bạn nên học lần lượt và làm đúng từ {pct}% rồi hãy sang buổi sau. Với khóa đã mua, bạn mở được buổi nào cũng được, bé chỉ hỏi lại một câu cho chắc.', [
          I('Lời khuyên của bé', 'Bé nhắc bạn buổi nào nên học trước và cần làm đúng bao nhiêu.', 'text:khuyên học xong'),
          I('Mở buổi này', 'Chỉ mở buổi bạn chọn, các buổi khác giữ nguyên.', 'css:.dlg-skip .btn.b-r, .dlg-skip button:last-child'),
          I('Học buổi trước', 'Quay về buổi bé gợi ý.', 'text:Học Buổi 4 trước'),
          I('Mở toàn bộ khóa', 'Mở hết các buổi và phần, app không hỏi lại nữa. Bạn tắt lại bằng công tắc Mở khóa toàn bộ trong buổi học.', 'text:Mở toàn bộ buổi')
        ], 'Khi bạn học trước, tiến độ vẫn được tính như bình thường. Tuy vậy, học lần lượt sẽ giúp bạn không bị hổng kiến thức.', '#/khoa-hoc/vstep-b1'),
      P(H, 'Khóa học và buổi học', 'video-toeic', 'Khóa TOEIC: học bằng video tương tác',
        'Khi sắp tới câu hỏi, dưới video có dòng báo trước. Bài giảng dừng lại để bạn trả lời. Bạn chọn đáp án nào thì bài giảng giải thích đúng đáp án đó rồi mới đi tiếp.', [
          I('Bắt đầu xem', 'Bạn bấm vào video để phát. Nút tạm dừng, lùi 10 giây và tốc độ nằm dưới thanh hành trình.', 'css:.tv-vid'),
          I('Thanh hành trình', 'Mỗi chấm là một câu hỏi. Với câu đã trả lời, bạn bấm vào chấm để xem lại đoạn đó. Xem xong, app đưa bạn về chỗ đang học.', 'css:.tv-line'),
          I('Cho phép bấm nhanh', 'Ô này chỉ có ở bài demo. Khi bật, bạn kéo thanh để tua hoặc bấm số để tới thẳng câu hỏi chưa làm.', 'css:.tv-fast'),
          I('Đang xem đoạn nào', 'Ở đây có tên đoạn và ghi chú ngắn. Nhãn Giải thích cho câu trả lời của bạn nghĩa là video đang giảng riêng cho đáp án bạn vừa chọn. Nếu không mở được YouTube, bạn đọc ghi chú rồi vẫn trả lời câu hỏi được.', 'css:.tv-dock'),
          I('Bỏ qua', 'Bạn làm hoạt động khác trước cũng được. Khi quay lại, app nhớ chỗ bạn đang xem dở.', 'css:.foot .btn')
        ], 'Kết quả được tính theo lần trả lời đầu. Câu hỏi trong đoạn giảng lại chỉ để luyện thêm. Khi bạn xem lại video để ôn, kết quả cũ vẫn được giữ.', '#/khoa-hoc/toeic-450/buoi-1/phan-2'),
      P(H, 'Khóa học và buổi học', 'hoc-mot-buoi', 'Học một buổi: từng phần, từng hoạt động',
        'Buổi học VSTEP, APTIS được chia thành nhiều phần ngắn như ôn buổi trước, từ vựng, ngữ pháp, 4 kỹ năng, luyện dạng đề và bài về nhà. Buổi TOEIC gồm video tương tác và bài luyện. Mỗi trang có một hoạt động, làm xong bạn bấm Tiếp tục.', [
          I('Danh sách buổi và phần', 'Đây là các buổi và phần của khóa. Chấm màu cho biết phần nào đang làm, đúng, sai hay chưa làm. Bạn bấm vào để chuyển phần.', 'lesson-nav'),
          I('Tiến trình phần', 'Mỗi ô là một hoạt động, màu xanh là đúng và màu hồng là sai. Với phần dài, bạn bấm … để xem các hoạt động trước hoặc sau.', 'lesson-prog'),
          I('Bạn đồng hành', 'Bạn đổi bé ngay trong bài, lời nhắc sẽ đổi theo tính cách của bé.', 'text:Bạn đồng hành'),
          I('Tim và combo', 'Mỗi phần có 5 tim, mỗi lần sai mất một tim. Khi trả lời đúng liền từ 3 câu, bạn được combo và cộng thêm XP.', 'css:.qtop'),
          I('Hỏi Mentor câu này, Phản ánh', 'Nếu đọc giải thích mà vẫn chưa hiểu, bạn bấm Hỏi Mentor. App gửi kèm câu đang làm và đáp án bạn chọn. Nếu thấy đề hoặc đáp án bị sai, bạn bấm Phản ánh.', 'ask-mentor'),
          I('Sổ tay, Câu sai', 'Từ mới, ngữ pháp và câu sai của buổi nằm ở đây để bạn ôn lại.', 'lesson-notes'),
          I('Tiến độ buổi', 'Số hoạt động đã làm trên tổng số của buổi.', 'text:hoạt động đã làm')
        ], 'Khi bạn gặp một dạng câu lần đầu, bé sẽ chỉ cách làm ngay trên câu đó. Bấm Đã hiểu để ẩn.', '#/khoa-hoc/vstep-b1/buoi-4'),
      P(H, 'Khóa học và buổi học', 'dang-hoat-dong', 'Các dạng hoạt động trong buổi học',
        'Mỗi trang là một dạng hoạt động và luôn ghi rõ bạn cần làm gì. Lần đầu gặp dạng mới, bạn sẽ thấy lời hướng dẫn của bé ngay trên câu.', [
          I('Nhãn dạng câu', 'Cho biết dạng hoạt động. Bấm dấu hỏi cạnh nhãn để xem lại cách làm.', 'text:Lời thoại'),
          I('Lời thoại, bài nghe', 'Bạn bấm nút phát để nghe và đổi tốc độ 1x, 0.75x nếu cần. Khi luyện, bạn nghe lại bao nhiêu lần cũng được.', 'text:Bấm để nghe'),
          I('Chọn đáp án', 'Khi bạn bấm một phương án, app chấm ngay và hiện giải thích.', 'box:Tàu hỏa'),
          I('Thẻ từ, lý thuyết, gõ, nối, sắp xếp', 'Với thẻ từ, bạn bấm để lật xem nghĩa. Sau phần lý thuyết có câu kiểm tra. Các bài gõ đáp án, nối cặp, sắp xếp câu đều được chấm ngay.', ''),
          I('Speaking, Writing', 'Bài Speaking có đồng hồ, ghi âm được nếu trình duyệt cho phép và có tiêu chí để bạn tự chấm. Bài Writing có đếm số từ, bài mẫu và tiêu chí tự chấm.', '')
        ], 'Nếu đọc giải thích mà vẫn chưa hiểu, bạn bấm Hỏi Mentor câu này ở góc câu hỏi.', '#/khoa-hoc/vstep-b1/buoi-4'),
      P(H, 'Khóa học và buổi học', 'bai-thay-giao', 'Tài liệu thầy gửi, bài thầy giao',
        'Nếu buổi học có tài liệu hoặc bài làm thêm, bạn sẽ thấy ở trang cuối buổi, dưới phần tự đánh giá.', [
          I('Tài liệu thầy gửi', 'Bạn bấm Mở tài liệu để xem. Sau khi mở, nhãn đổi thành Đã nhận.', 'css:#hw-box .hw-g'),
          I('Trạng thái bài', 'Bài có thể ở một trong bốn trạng thái là Chưa nộp, Đã nộp chờ chấm, Đã chấm điểm hoặc Cần nộp lại.', 'css:#hw-box .hw-h .tag'),
          I('Bài làm', 'Bạn viết thẳng vào ô, dán link, hoặc chọn tối đa 3 ảnh chụp bài viết tay.', 'css:#hw-box textarea'),
          I('Nộp bài', 'Khi thầy chưa chấm, bạn vẫn sửa được bài đã nộp. Nếu mất mạng lúc nộp, bài vẫn còn trong ô để bạn nộp lại.', 'css:#hw-box [data-hw=send]')
        ], 'Khi thầy chấm xong, app sẽ báo lúc bạn mở lại. Điểm và nhận xét nằm ngay ở bài đó.', '#/khoa-hoc/toeic-450/buoi-1/tu-danh-gia'),
      P(H, 'Khóa học và buổi học', 'het-phan', 'Hết một phần: kết quả và mở phần sau',
        'Khi bạn làm hết một phần, app cho biết bạn đúng bao nhiêu, nhận được bao nhiêu XP và nên làm lại hay đi tiếp.', [
          I('Danh hiệu cuối phần', 'Lời nhận xét theo tỷ lệ đúng của phần vừa làm.', 'css:h3'),
          I('XP và combo', 'XP cộng thêm của phần và combo dài nhất bạn đạt.', 'text:Combo cao nhất'),
          I('Số hoạt động đúng', 'Thanh xanh là tỷ lệ đúng. Khi đạt {pct}%, phần sau tự mở.', 'text:Bạn làm đúng'),
          I('Làm lại câu sai', 'Chỉ làm lại những trang chưa đúng, nhanh hơn làm cả phần.', 'text:Làm lại 1 câu sai'),
          I('Làm lại cả phần', 'Bạn làm lại từ hoạt động 1. Kết quả cũ vẫn được giữ trong lúc làm lại. Làm xong, bạn xem điểm của hai lần rồi chọn dùng kết quả nào. Nếu muốn dừng giữa chừng, bạn chọn Bỏ lượt làm lại. Sổ câu sai và XP đã nhận vẫn được giữ.', 'text:Làm lại cả phần'),
          I('Mở phần tiếp', 'Nếu chưa đủ mốc, bạn vẫn đi tiếp được sau khi bé hỏi lại một lần.', 'text:Mở phần tiếp'),
          I('Lời gợi ý của bé', 'Bé cho biết phần này cần đúng bao nhiêu và bạn nên làm gì tiếp.', 'css:.hint-tip, .res-note, [class*=note]')
        ], '', '#/khoa-hoc/vstep-b1/buoi-4'),
      P(H, 'Khóa học và buổi học', 'so-tay-buoi', 'Sổ tay của buổi',
        'Khi bạn bấm Sổ tay ở thanh trên của buổi học, từ mới, ngữ pháp và câu sai của buổi đó hiện ngay bên phải. Bạn không phải rời bài đang làm.', [
          I('Ba ngăn', 'Sổ từ vựng, Sổ ngữ pháp, Sổ câu sai của buổi.', 'text:Sổ ngữ pháp'),
          I('Từ mới kèm ví dụ', 'Từ, nghĩa và câu ví dụ trong bài. Bấm để nghe đọc.', 'box:boarding pass'),
          I('Đã thuộc?', 'Bạn đánh dấu từ đã thuộc để lần sau chỉ ôn những từ còn lại.', 'text:Đã thuộc?'),
          I('Sổ tay của tôi', 'Mở sổ tay đầy đủ, có từ của mọi buổi và các chủ đề.', 'text:Mở toàn bộ Sổ tay')
        ], '', '#/khoa-hoc/vstep-b1/buoi-4'),
      P(H, 'Khóa học và buổi học', 'so-cau-sai', 'Sổ câu sai',
        'Mọi câu bạn làm sai trong các buổi học đều nằm ở đây, kèm đáp án đúng và giải thích. Bạn làm lại tới khi đúng để nhớ lâu hơn nhé.', [
          I('Lọc theo buổi', 'Xem câu sai của mọi buổi hoặc một buổi.', 'text:Mọi buổi'),
          I('Còn sai, đã xong', 'Mục Còn sai là những câu cần làm lại. Câu bạn đã làm đúng hoặc đã hiểu thì chuyển sang mục Đã xong.', 'text:Còn sai'),
          I('Lọc theo phần', 'Chỉ xem câu sai ở Vocabulary, Grammar, phần kỳ thi...', 'text:Noticing'),
          I('Bạn chọn và đáp án', 'Câu trả lời của bạn (gạch đỏ) và đáp án đúng kèm giải thích.', 'text:Bạn chọn'),
          I('Làm lại, Đã hiểu, Hỏi Mentor câu này', 'Bạn bấm Làm lại câu này để thử lại, bấm Đã hiểu nếu đọc giải thích là đủ, hoặc bấm Hỏi Mentor câu này khi còn thắc mắc.', 'text:Làm lại câu này')
        ], 'Luyện tập và Thi thử cũng có Sổ câu sai riêng, mở bằng nút Sổ câu sai ở đầu mỗi trang.', '#/khoa-hoc/vstep-b1/so-cau-sai'),

      P(H, 'Luyện tập', 'luyen-tap', 'Trang Luyện tập',
        'Ở đây có các đề rút gọn theo đúng dạng bài thi. Bạn luyện riêng từng kỹ năng, hoặc làm đề Tổng hợp có nhiều dạng bài. Phần Đọc và Nghe được chấm ngay theo thang 10, phần Viết và Nói có bài mẫu để bạn tự chấm. Khi có khóa còn hạn, bạn làm được mọi đề của kỳ thi đó. Khi chưa có khóa, bạn làm thử được vài đề.', [
          I('Chọn kỳ thi và kỹ năng', 'App chỉ hiện kỳ thi của khóa bạn đã mua. Nếu học nhiều kỳ thi, bạn có thêm hàng để chọn. Bạn lọc theo Nghe, Đọc, Viết, Nói hoặc Tổng hợp ngay trên danh sách đề.', 'css:#pr-filter'),
          I('Luyện nhanh 5 phút', 'App chọn 5 câu theo dạng bạn còn yếu, rất hợp để giữ chuỗi vào ngày bận. Dòng Nên luyện thêm bên dưới cho biết dạng câu yếu nhất, bạn bấm vào là luyện được ngay. Bảng điểm mạnh, yếu đầy đủ nằm ở trang Tiến độ.', 'daily'),
          I('Thẻ đề', 'Mỗi thẻ ghi thời gian, nội dung, mức độ và điểm cao nhất của bạn. Bấm Bắt đầu để làm.', 'box:Reading mini test 1'),
          I('Bộ đếm', 'Bình thường app không bấm giờ và bạn xem được đáp án ngay. Nếu muốn làm như đi thi, bạn tích Bộ đếm.', 'timer'),
          I('Sổ câu sai', 'Các câu sai trong đề luyện nằm ở đây, số bên cạnh là số câu còn sai.', 'text:Sổ câu sai')
        ], '', '#/luyen-tap'),
      P(H, 'Luyện tập', 'luyen-nhanh', 'Luyện nhanh 5 phút',
        '5 câu Đọc và Nghe trong 5 phút, chọn theo dạng câu bạn còn yếu. Bạn làm xong là giữ được chuỗi ngày học hôm nay.', [
          I('Luật làm bài', 'Đồng hồ chỉ chạy khi bấm Bắt đầu. Mỗi câu được chấm ngay khi bạn chọn, kèm giải thích.', '1|text:Đồng hồ chỉ chạy'),
          I('Bắt đầu, Hủy', 'Bạn bấm Bắt đầu để làm. Nếu chưa muốn làm, bạn bấm Hủy và lượt này không được tính.', '1|text:Bắt đầu'),
          I('Đồng hồ và tiến độ', 'Thời gian còn lại và câu đang làm.', '2|css:.ex-top, .exam-top, header'),
          I('Chọn đáp án', 'Chọn xong, bạn xem giải thích rồi sang câu tiếp.', '2|css:.opts, .opt')
        ], 'Bạn không nên chỉnh giờ máy hay thoát giữa chừng, vì kết quả sẽ ghi lại những thay đổi đó.', '#/luyen-tap/luyen-nhanh'),
      P(H, 'Luyện tập', 'dang-cau', 'Luyện riêng một dạng câu',
        'Bạn bấm dòng Nên luyện thêm ở trang Luyện tập, hoặc bấm một dạng ở bảng Điểm mạnh, yếu trong trang Tiến độ để luyện riêng dạng đó.', [
          I('Dạng đang luyện', 'Câu thứ mấy, tên dạng câu và kỹ năng.', 'text:Câu 1/8'),
          I('XP và combo', 'Mỗi câu đúng được cộng XP, đúng liền nhiều câu thì được combo.', 'css:.dr-pills'),
          I('Câu hỏi', 'Bạn làm từng câu và được chấm ngay. Câu sai vẫn được cộng XP vì bạn đang luyện.', 'css:.opts, .opt'),
          I('Bài đọc', 'Với câu Đọc, bài đọc mở sẵn ngay trên câu hỏi. Bạn bấm Thu gọn nếu muốn ẩn.')
        ], '', '#/luyen-tap/dang-cau/hoi-thoai'),
      P(H, 'Luyện tập', 'de-luyen', 'Làm một đề luyện',
        'Đây là đề luyện ngắn theo đúng dạng bài thi. Nếu bật bấm giờ, bạn làm như thi thật. Nếu không bấm giờ, bạn xem được đáp án ngay sau mỗi câu.', [
          I('Luật làm bài', 'Đồng hồ chạy khi bạn bấm Bắt đầu và bài tự nộp khi hết giờ. Nếu bạn thoát ra hoặc tải lại trang, bài vẫn được giữ nhưng đồng hồ vẫn chạy.', '1|text:Đồng hồ chỉ chạy'),
          I('Bắt đầu', 'Bấm để vào đề.', '1|text:Bắt đầu'),
          I('Bài đọc', 'Bài đọc ở một bên, câu hỏi ở bên kia. Trên điện thoại, bạn bấm Bài đọc hoặc Câu hỏi để chuyển qua lại.', '2|css:.passage, .ex-pass, article'),
          I('Câu hỏi', 'Chọn đáp án, chuyển câu bằng các ô số.', '2|css:.opts, .opt'),
          I('Hỏi Mentor câu này', 'Khi có câu chưa hiểu, bạn bấm nút này. App gửi kèm tên đề, số câu và đáp án bạn chọn.', '2|css:.ask-btn'),
          I('Nộp bài', 'Nộp xong, bạn xem được điểm theo thang 10, đáp án và giải thích từng câu.', '2|text:Nộp')
        ], '', '#/luyen-tap/doc/de-4'),

      P(H, 'Luyện tập', 'de-tong-hop', 'Làm đề Tổng hợp',
        'Mỗi đề có nhiều dạng bài quanh một chủ đề. Đề này khác thi thử ở chỗ không bấm giờ, xem được đáp án ngay và làm phần nào trước cũng được.', [
          I('Các phần của đề', 'Mỗi dòng là một dạng bài, bạn bấm vào để làm. Nhãn bên phải cho biết bạn chưa làm, đang làm hay đúng mấy câu.', 'css:.mx-list'),
          I('Bắt đầu, làm tiếp', 'Nút này mở phần kế tiếp bạn chưa làm. Khi thoát ra rồi vào lại, bài làm dở vẫn còn.', 'css:.mx-acts'),
          I('Chuyển phần', 'Trong lúc làm, bạn chuyển qua lại giữa các phần ở thanh trên cùng. Phần đã xong có dấu tích.')
        ], 'Phần Viết và Nói thì bạn tự chấm. Bài mẫu của phần Viết hiện sau khi bạn bấm Xong phần này.', '#/luyen-tap/tong-hop/mix-vstep-b1-1'),

      P(H, 'Thi thử', 'thi-thu', 'Trang Thi thử',
        'Đề thi thử có đủ 4 kỹ năng như bài thi thật. Mỗi kỹ năng có đồng hồ riêng, bài nghe chỉ phát một lần và phần đã nộp thì không sửa lại được. Khi có khóa còn hạn, bạn làm được mọi đề thi thử của kỳ thi đó.', [
          I('Cấu trúc đề', 'Thời gian, số phần, số câu và nội dung từng kỹ năng của kỳ thi.', 'css:table'),
          I('Thẻ đề', 'Trình độ, thời lượng, chủ đề, các kỹ năng của đề và điểm cao nhất bạn đạt.', 'mock-card'),
          I('Vào thi', 'Mở trang chuẩn bị của đề.', 'text:Vào thi'),
          I('Sổ câu sai', 'Câu sai trong các đề thi thử, kèm lời giải để làm lại.', 'wrongbook')
        ], 'Bạn nên bắt đầu thi thử khi đã học khoảng nửa khóa, sau đó cứ 1 đến 2 tuần làm một đề để xem mình tiến bộ tới đâu.', '#/thi-thu'),
      P(H, 'Thi thử', 'vao-thi', 'Chuẩn bị và làm đề thi thử',
        'Trang chuẩn bị cho biết đề có những phần nào, cách làm từng dạng câu và lưu ý khi thi. Bạn đọc kỹ rồi hãy bấm bắt đầu.', [
          I('Các kỹ năng của đề', 'Bạn làm lần lượt Nghe, Đọc, Viết, Nói. Khi đã nộp một phần, bạn không quay lại phần đó được.', 'text:1. Nghe'),
          I('Cách làm từng dạng câu', 'Mỗi dạng câu có một đoạn hướng dẫn ngắn.', 'text:CÁCH LÀM TỪNG DẠNG CÂU'),
          I('Lưu ý khi thi', 'Mỗi đoạn nghe chỉ phát một lần. Bài tự nộp khi hết giờ và đồng hồ vẫn chạy khi bạn thoát ra.', 'text:LƯU Ý KHI THI'),
          I('Phản ánh', 'Nếu thấy đề có lỗi, bạn báo cho trung tâm ở đây.', 'text:Phản ánh')
        ], 'Trước khi bắt đầu, bạn đeo tai nghe, chuẩn bị giấy nháp và cho phép dùng micro. Trong lúc thi không có nút Hỏi Mentor. Sau khi nộp bài, bạn hỏi được từng câu ở màn xem lại.', '#/thi-thu/de-2'),

      P(H, 'Module khác', 'module', 'Trang Module khác',
        'Module là phần học thêm ngoài khóa chính. Bạn dùng thử miễn phí được vài bài của mỗi module. Bạn mua một lần để mở toàn bộ và dùng khi có khóa học còn hạn. Nếu chưa có khóa còn hạn, bạn mua module cùng khóa trong một đơn.', [
          I('Thời hạn', 'Module dùng được khi bạn còn ít nhất một khóa còn hạn. Nếu module đang tạm khóa, bạn gia hạn một khóa bất kỳ là dùng lại được.', 'text:Bạn dùng module được trong bao lâu?'),
          I('Module đã sở hữu', 'Nhãn Đã sở hữu và nút Vào học.', 'box:Bộ sưu tập từ vựng'),
          I('Module dùng thử', 'Nhãn Dùng thử cho biết số bài miễn phí. Bấm để học thử.', 'box:Luyện gõ nhanh'),
          I('Giá', 'Giá mua một lần. Mua từ 2 module được giảm thêm.', 'text:/ module')
        ], '', '#/module'),
      P(H, 'Module khác', 'tu-vung', 'Bộ sưu tập từ vựng và Sổ tay của tôi',
        'Từ vựng được chia theo topic, có hình, phiên âm, nghĩa tiếng Anh, tiếng Việt và ví dụ. Sổ tay của tôi có từ trong các buổi học để bạn ôn lại.', [
          I('Sổ tay của tôi', 'Từ đã lưu và từ của các buổi học.', '1|text:Sổ tay của tôi'),
          I('Lọc theo mức', 'Cơ bản, Trung bình.', '1|css:.filters'),
          I('Một topic', 'Số từ đã thuộc trên tổng số từ của topic. Bấm để học.', '1|box:Applying for a job'),
          I('Tiến độ thuộc từ', 'Số từ đã thuộc trên tổng số từ trong sổ.', '2|text:từ đã thuộc'),
          I('Lọc theo nguồn', 'Từ của từng buổi hoặc từng chủ đề.', '2|text:Tất cả nguồn'),
          I('Danh sách, Flashcard', 'Học dạng danh sách hoặc lật thẻ.', '2|text:Flashcard'),
          I('Đánh dấu thuộc', 'Từ đã thuộc chuyển sang mục Đã thuộc.', '2|text:Đánh dấu thuộc')
        ], '', '#/module/tu-vung'),
      P(H, 'Module khác', 'luyen-go', 'Luyện gõ nhanh và Nghe chép chính tả',
        'Với Luyện gõ nhanh, bạn nhìn câu mẫu rồi chép lại. Với Nghe chép chính tả, bạn nghe rồi chép. Cả hai giúp bạn gõ nhanh hơn, nhớ chính tả và mẫu câu.', [
          I('Mức bài', 'Câu ngắn, Đoạn văn, Bài viết.', 'css:.filters'),
          I('Dùng thử', 'Số bài miễn phí và nút mua module.', 'text:Mua module'),
          I('Một bài', 'Câu mẫu và buổi học có câu đó. Bài khóa có nhãn Mua để mở.', 'box:grow up')
        ], 'Chữ gõ đúng có màu xanh, chữ sai có màu vàng. Đồng hồ chạy khi bạn bắt đầu gõ.', '#/module/luyen-go'),
      P(H, 'Module khác', 'nhin-tranh', 'Nhìn tranh gõ từ, Shadowing, Câu mẫu Writing',
        'Ba module luyện kỹ năng ngắn, mỗi bài vài phút.', [
          I('Nhìn tranh gõ từ', 'Mỗi bài có 8 từ cùng chủ đề. Bạn gõ xong thì bấm Enter, nếu chưa nhớ ra thì bấm Gợi ý để mở từng chữ.', '1|box:Đồ ăn'),
          I('Shadowing', 'Bạn nghe câu mẫu, ghi âm nói theo rồi nghe lại để so sánh. Bản ghi âm chỉ lưu tạm trên máy của bạn.', '2|box:Giới thiệu bản thân'),
          I('Câu mẫu Writing', 'Các câu mẫu cho thư và bài luận, kèm nghĩa và cách dùng. Học xong, bạn làm bài ghép câu.', '3|box:Mở thư')
        ], '', '#/module/nhin-tranh'),

      P(H, 'Lộ trình và tiến độ', 'lo-trinh', 'Lộ trình đến ngày thi',
        'Bạn đặt ngày thi và số phút học mỗi ngày, app sẽ xếp các buổi còn lại, đề luyện và đề thi thử vào từng ngày.', [
          I('Ngày thi và mục tiêu', 'Ngày thi, trình độ mục tiêu, số buổi và đề còn lại.', 'text:THI NGÀY'),
          I('Cảnh báo lộ trình', 'Khi lộ trình quá dày, app cho biết còn thiếu bao nhiêu thời gian và nên học thêm thế nào.', 'text:Lộ trình đang quá dày'),
          I('Các giai đoạn', 'Học nền tảng, rồi thi thử và nước rút.', 'text:Học nền tảng'),
          I('Việc hôm nay', 'Bấm Làm ở từng việc.', 'text:Việc hôm nay'),
          I('7 ngày học tới', 'Việc và thời gian từng ngày.', 'text:7 ngày học tới')
        ], 'Thời lượng mỗi buổi được tính theo tốc độ học thật của bạn, nên lộ trình sát với thực tế hơn.', '#/lo-trinh'),
      P(H, 'Lộ trình và tiến độ', 'tien-do', 'Trang Tiến độ',
        'Trang này có phần tổng quan ở trên cùng, sau đó là chỗ cần luyện thêm, thói quen học và lịch sử làm bài.', [
          I('Tổng quan', 'Bạn xem được tỷ lệ đậu bé đoán, phần trăm hoàn thành khóa, điểm thi thử gần nhất, điểm luyện tập trung bình và chuỗi ngày học. Nếu có nhiều khóa, bạn chọn khóa ở góc phải.', 'text:Tổng quan'),
          I('Điểm mạnh, yếu theo dạng câu', 'Đây là tỷ lệ đúng của từng dạng câu Đọc, Nghe trong Luyện tập. Dạng nào bạn làm chưa đủ câu thì có thanh sọc xám và chưa hiện %. Bấm vào một dạng để luyện riêng dạng đó.', 'weak'),
          I('Kỹ năng trong bài học', 'Tỷ lệ đúng Nghe, Đọc, Viết, Nói trong các buổi của khóa đang chọn.', 'text:Kỹ năng trong bài học'),
          I('Thói quen học', 'Bạn xem được XP 7 ngày qua. Bấm dòng XP hôm nay để xem chi tiết.', 'text:Thói quen học'),
          I('Nhịp học', 'App so thời gian làm bài của bạn với dự kiến, rồi cho biết dạng câu nào bạn làm chậm hoặc làm vội.', 'text:Nhịp học của bạn'),
          I('Lịch sử', '10 bài luyện tập, thi thử gần nhất kèm điểm.', 'text:Lịch sử luyện tập')
        ], 'App chỉ tính thời gian bạn đang học, không tính lúc bạn mở tab khác hay để máy đó.', '#/tien-do'),
      P(H, 'Lộ trình và tiến độ', 'nha-tien-tri', 'Nhà tiên tri: tỷ lệ đậu dựa vào gì',
        'Bé đoán khả năng bạn đậu mục tiêu. Bấm Dựa vào gì? để xem bé tính từ đâu và bạn cần cố thêm phần nào.', [
          I('Tỷ lệ đậu', 'Con số bé đoán cho trình độ mục tiêu.', 'odds'),
          I('Điểm làm đề gần đây', 'Trung bình các bài gần nhất, thi thử tính gấp đôi, so với mốc mục tiêu.', 'text:Điểm làm đề gần đây'),
          I('Tiến độ khóa', 'Số buổi đã xong của khóa đang học.', 'text:Đã xong'),
          I('Học đều theo lịch', 'Số ngày có học trong 14 ngày qua.', 'text:Học đều theo lịch'),
          I('Lộ trình kịp trước ngày thi', 'Phần này cho biết các việc còn lại có xếp đủ trước ngày thi không.', 'text:Lộ trình kịp')
        ], 'Đây là ước đoán để tham khảo, không phải kết quả thi. Bạn cần làm ít nhất vài bài có chấm điểm thì bé mới đoán được.', '#/'),

      P(H, 'Hồ sơ và mua khóa', 'ho-so', 'Hồ sơ của bạn',
        'Tên, mục tiêu, danh hiệu, thời hạn các khóa và lịch sử mua.', [
          I('Tên và mục tiêu', 'Mục tiêu và tổng XP.', 'css:.prof-head, .profile-head, h2'),
          I('Danh hiệu', 'Danh hiệu đang đeo và số danh hiệu đã sưu tầm. Xem bộ sưu tập để đổi.', 'text:Xem bộ sưu tập'),
          I('Thời hạn', 'Mỗi khóa, gói Mentor còn bao nhiêu ngày, bao nhiêu buổi.', 'text:Tài khoản của tôi'),
          I('Gia hạn', 'Bạn gia hạn sớm để việc học không bị gián đoạn. Thời hạn mới được cộng tiếp vào thời hạn cũ.', 'text:Gia hạn')
        ], 'Thời hạn được tính từ ngày mua. Riêng khóa đang mở dần (TOEIC) thì tính từ ngày mở đủ bài. Module đã mua là của bạn vĩnh viễn và dùng được khi bạn còn ít nhất một khóa còn hạn.', '#/ho-so'),
      P(H, 'Hồ sơ và mua khóa', 'danh-hieu', 'Danh hiệu',
        'Khi học xong một buổi, xong khóa hay đạt điểm thi thử, bạn nhận được danh hiệu. Bạn chọn một danh hiệu để đeo cạnh tên.', [
          I('Danh hiệu đang đeo', 'Hiện cạnh tên bạn ở Hồ sơ và Trang chủ.', 'titles-wear'),
          I('Đã đạt', 'Bấm một danh hiệu đã đạt để đeo.', 'text:Đã đạt'),
          I('Chưa đạt', 'Mỗi thẻ ghi cách nhận danh hiệu và bạn còn cần bao nhiêu nữa.', 'titles-grid')
        ], 'Nhận danh hiệu mới, bạn có thể chia sẻ ảnh danh hiệu với bạn bè.', '#/ho-so/danh-hieu'),
      P(H, 'Hồ sơ và mua khóa', 'thanh-toan', 'Mua khóa và thanh toán',
        'Bạn xem gói tháng, nhập mã giới thiệu nếu có rồi chọn cách thanh toán. Khi chuyển khoản, bạn quét mã QR đã điền sẵn số tiền và nội dung. Khóa học tự mở sau khi trung tâm xác nhận đã nhận tiền.', [
          I('Gói tháng', 'Với gói tháng, bạn học được cả lộ trình của kỳ thi trong số tháng đã chọn. Mua nhiều tháng thì giá mỗi tháng rẻ hơn.', 'text:Lộ trình VSTEP'),
          I('Người mua', 'Đây là thông tin tài khoản dùng cho đơn. Bạn bấm Sửa nếu cần đổi.', 'text:Người mua'),
          I('Mã giới thiệu', 'Nhập mã rồi bấm Áp dụng, tổng tiền giảm ngay.', 'text:Mã giới thiệu'),
          I('Cách thanh toán', 'Chuyển khoản, ví điện tử.', 'text:Thanh toán bằng'),
          I('Đơn hàng', 'Gói, hạn mới và tổng thanh toán.', 'text:Tổng thanh toán')
        ], 'Bản demo không trừ tiền thật. Khi có cổng thanh toán, bạn trả tiền trên trang của ngân hàng hoặc ví.', '#/thanh-toan/vstep-a2'),

      P(H, 'Đăng ký thi và hỗ trợ', 'dang-ky-thi', 'Đăng ký thi VSTEP, APTIS',
        'Bạn điền hồ sơ một lần, trung tâm nộp giúp và báo từng bước tới khi bạn nhận chứng chỉ.', [
          I('Đăng ký kỳ thi mới', 'Hồ sơ có 5 bước là chọn kỳ thi, chọn đơn vị và ngày, điền thông tin, thêm giấy tờ và xem lại.', '1|text:Đăng ký kỳ thi mới'),
          I('Hồ sơ của bạn', 'Kỳ thi, đơn vị, ngày thi và trạng thái hiện tại.', '1|text:Hồ sơ của bạn'),
          I('Các bước xử lý', 'Đã nhận hồ sơ, Đang đăng ký, Đã đăng ký thành công, Nhắc ngày thi, Đang chờ điểm, Đã có điểm, Đã nhận bằng.', '1|text:Đã nhận hồ sơ'),
          I('Lời nhắn của trung tâm', 'Ở đây ghi việc trung tâm đã làm và việc bạn cần bổ sung.', '1|text:Trung tâm nhắn'),
          I('Chọn kỳ thi', 'Bước 1: VSTEP hoặc APTIS, kèm lệ phí và cách thi.', '2|text:Bạn muốn đăng ký kỳ thi nào')
        ], 'Lịch thi do từng đơn vị công bố. Nếu hồ sơ thiếu giấy tờ, trung tâm sẽ báo Cần bổ sung.', '#/dang-ky-thi'),
      P(H, 'Đăng ký thi và hỗ trợ', 'hoi-tutor', 'Hỏi Mentor qua bé và báo lỗi nội dung',
        'Bạn bấm bé ở góc dưới để mở hộp Hỏi Mentor. Trên mỗi câu hỏi cũng có nút Hỏi Mentor câu này và nút Phản ánh.', [
          I('Hộp Hỏi Mentor', 'Bạn ghi chỗ chưa hiểu vào đây. App đã ghi sẵn trang bạn đang xem để Mentor biết bạn hỏi về phần nào.', 'text:Đang xem'),
          I('Gửi câu hỏi', 'Câu hỏi được gửi tới Mentor và câu trả lời hiện ở trang Hỏi Mentor. Nếu chưa có gói Mentor, bạn được gửi thử miễn phí.', 'text:Gửi câu hỏi'),
          I('Bé ở góc dưới', 'Bạn bấm bé để hỏi Mentor. Khi bạn làm bài trên điện thoại hoặc máy tính bảng, bé ẩn đi để không che đáp án. Lúc đó, bạn dùng nút Hỏi Mentor câu này.', 'tutor')
        ], 'Nếu thấy đề hoặc đáp án bị sai, bạn bấm Phản ánh ngay trên câu đó để trung tâm biết chính xác câu cần sửa.', '#/'),
      P(H, 'Đăng ký thi và hỗ trợ', 'hoi-mentor', 'Hỏi Mentor và gọi video với Mentor',
        'Khi có gói Mentor, bạn gọi video với Mentor ngay trong app vào giờ gặp Mentor mỗi ngày. Bạn chỉ cần xếp hàng, và ghi trước câu hỏi nếu muốn.', [
          I('Gói Mentor của bạn', 'Đầu trang cho biết gói Mentor của bạn còn bao nhiêu ngày hoặc mấy buổi. Khi cần thêm, bạn bấm Mua thêm.', 'mq-status'),
          I('Phòng Mentor lúc này', 'Ở đây, bạn biết Mentor nào đang sẵn sàng và ở phòng nào. Ảnh xám nghĩa là phòng chưa có Mentor. Mỗi phòng ghi rõ Mentor đang rảnh hay đang gặp học viên khác, có bao nhiêu người chờ và phải chờ khoảng bao lâu.', 'mq-rooms'),
          I('Ghi câu hỏi rồi xếp hàng', 'Bạn chọn Mentor nào rảnh trước, hoặc chọn phòng của Mentor muốn gặp, rồi bấm Xếp hàng. Nếu muốn Mentor chuẩn bị trước, bạn ghi câu hỏi và đính kèm bài. Lần đầu gửi, bạn cần tích ô đồng ý chia sẻ thông tin với Mentor. Trong lúc chờ, bạn được đổi phòng một lần.', 'mq-main'),
          I('Kiểm tra mic, camera', 'Dòng này cho biết mic, camera và thông báo đã dùng được chưa. Nếu chưa, bạn bấm Cho phép. Nếu bị chặn, bạn làm theo hướng dẫn hiện ngay ở đó.', 'mq-dev'),
          I('Câu hỏi, lượt đã gặp, cộng bù', 'Câu trả lời của Mentor, các lượt đã gặp và các buổi trung tâm cộng bù khi có sự cố đều ở đây.', 'mq-asks')
        ], 'Khi đến lượt, app hiện thông báo lớn và đổ chuông dù bạn đang ở trang nào. Bạn bấm Vào phòng Mentor để vào ngay. Nếu bạn không vào sau 2 lần gọi, lượt được chuyển cho người kế tiếp. Trong phòng, cạnh video có câu hỏi bạn đã gửi, tài liệu Mentor gửi và ghi chú riêng của bạn (Mentor không xem được ghi chú này). Nếu lỡ tắt trang hoặc mất mạng, bạn mở lại trang để vào phòng tiếp. Nếu lượt đã đóng, bạn bấm Xếp hàng lại, câu hỏi cũ đã được điền sẵn.', '#/hoi-mentor'),

      /* ============ SỔ TAY QUẢN TRỊ ============ */
      P(Q, 'Làm quen trang quản trị', 'bang-dieu-khien', 'Tổng quan và menu',
        'Mở trang quản trị là vào Tổng quan: nội dung đang có, thay đổi chưa xuất bản và lối đi nhanh tới mọi mục.', [
          I('Menu các mục', 'Xếp theo việc bạn làm: Hôm nay, Việc cần xử lý, Nội dung học (khóa học, luyện tập, thi thử, module), Kỳ thi, Bán hàng, Mentor, Trải nghiệm học viên, Hướng dẫn, Cài đặt. Mỗi khóa, mỗi module có trang riêng chia thẻ. Chấm màu cạnh tên là mục có thay đổi chưa xuất bản.', 'nav'),
          I('Hướng dẫn', 'Hai nhóm: Hướng dẫn học viên (Tour học viên, Mẹo lần đầu: những gì học viên thấy trong app) và Hướng dẫn nhân sự (Hướng dẫn sử dụng có nút Chỉ tôi làm, Tour quản trị & Mentor, Sổ tay bằng ảnh là cuốn bạn đang đọc). Nút dấu hỏi trên thanh trên cùng mở hướng dẫn của trang đang xem.', 'help'),
          I('Việc cần xử lý', 'Yêu cầu tư vấn, Phản ánh của học viên, Hồ sơ đăng ký thi, Sự cố Mentor báo, Câu học viên hay vấp; số đỏ là việc mới chưa xử lý.', 'm-consults'),
          I('Tìm nhanh', 'Gõ một từ, một câu hay tên đề để nhảy thẳng tới chỗ cần sửa.', 'search'),
          I('Xem trước bản nháp', 'Bật rồi bấm Mở app: app trên máy này hiện đúng bản đang sửa.', 'preview'),
          I('Mở app', 'Mở app học viên ở thẻ mới.', 'openapp'),
          I('Nội dung đang có', 'Số khóa, buổi, câu, đề, từ vựng. Bấm một ô để mở mục đó.', 'dash-stats'),
          I('Thay đổi chưa xuất bản', 'Mục đã lưu nháp nhưng học viên chưa thấy.', 'dash-draft')
        ], 'Nút Hướng dẫn ở thanh trên cùng mở hướng dẫn từng bước của trang đang xem.', '#/tong-quan'),
      P(Q, 'Làm quen trang quản trị', 'nhap-xuat-ban', 'Lưu nháp, xem trước, xuất bản: khi nào học viên thấy',
        'Mọi chỗ sửa đều qua ba bước. Hiểu ba bước này là tránh được hầu hết nhầm lẫn "sửa rồi mà học viên chưa thấy".', [
          I('Bước 1: Xem trước', 'Bật Xem trước bản nháp ở thanh trên rồi mở app trên máy này để kiểm tra. Học viên khác chưa bị ảnh hưởng.', 'pub-preview'),
          I('Bước 2: Xuất bản', 'Tải file content-data.js, đưa lên website (thường nhờ người phụ trách kỹ thuật), rồi bấm Đánh dấu đã xuất bản.', 'pub-file'),
          I('Bước 3: Sao lưu', 'Bản nháp chỉ nằm trong trình duyệt này. Tải bản sao lưu sau mỗi buổi làm việc; sang máy khác thì Nhập từ file sao lưu.', 'pub-backup'),
          I('Mục có thay đổi', 'Chấm màu trên menu cho biết mục nào đang có bản nháp.', 'm-publish')
        ], 'Bấm Lưu thay đổi là thành bản nháp, chỉ máy này thấy. Học viên chỉ thấy sau khi xuất bản.', '#/xuat-ban'),
      P(Q, 'Làm quen trang quản trị', 'gioi-han', 'Giới hạn hiện tại và trang Hướng dẫn sử dụng',
        'Bản hiện tại chưa có máy chủ. Đọc kỹ giới hạn trước khi làm việc thật, và dùng Sổ tay công việc khi quên cách làm.', [
          I('Xem lại tour, hiện lại hướng dẫn', 'Xem lại tour chính, hoặc bấm Hiện lại mọi hướng dẫn để mỗi trang dẫn lại như lần đầu (khi bàn giao cho người mới).', 'gd-start'),
          I('Giới hạn hiện tại', 'Bản nháp, phản ánh, hồ sơ thi chỉ nằm trên trình duyệt đang dùng; xuất bản bằng file.', 'gd-limits'),
          I('Sổ tay công việc', 'Mỗi việc có các bước, nút Mở trang và Chỉ tôi làm.', 'gd-tasks')
        ], '', '#/huong-dan'),
      P(Q, 'Làm quen trang quản trị', 'trang-sua', 'Trang sửa nội dung: bảng, dòng, ô, trạng thái',
        'Thông tin khóa, từ vựng, module, câu thoại, giá... đều sửa bằng cùng một kiểu trang: bảng các mục, bấm vào một dòng để sửa từng ô.', [
          I('Lọc và Thêm', 'Lọc nhanh khi bảng dài; Thêm tạo mục mới từ khung của mục đầu.', 'ed-add'),
          I('Một dòng', 'Bấm tên hoặc bút để mở chi tiết. Cuối dòng có đổi thứ tự, nhân bản, xóa.', 'ed-row'),
          I('Trạng thái', 'Nội dung gốc, Bản nháp hay Đã xuất bản. Về nội dung gốc đưa mục về như ban đầu.', 'ed-status')
        ], 'Sửa xong bấm Lưu thay đổi ở thanh hiện ra phía dưới; Hoàn tác để bỏ.', '#/bo-tu-vung'),

      P(Q, 'Soạn nội dung', 'sua-cau-trong-buoi', 'Sửa hoặc thêm câu trong một buổi học',
        'Khi phát hiện câu sai đáp án, lời giải thích chưa rõ, hoặc cần thêm hoạt động.', [
          I('Mở trình soạn', 'Menu Nội dung học › Khóa học, bấm khóa, rồi Mở trình soạn buổi học.', '1|m-courses'),
          I('Chọn khóa, buổi, phần', 'Ở cây bên trái mở khóa, buổi rồi phần. Ô tìm phía trên tìm được cả câu và từ (phím tắt /).', '2|st-tree'),
          I('Chọn câu trên dải', 'Mỗi ô là một câu theo đúng thứ tự học viên làm. Bấm để sửa, kéo để đổi chỗ, ô + để thêm câu từ mẫu.', '2|st-strip'),
          I('Sửa câu', 'Điền đề, phương án, bấm chữ cái để chọn đáp án đúng, viết lời giải thích. Thiếu thông tin thì có dòng cảnh báo đỏ.', '2|st-form'),
          I('Xem trước như học viên', 'Khung bên phải chạy chính app, sửa tới đâu thấy tới đó.', '2|st-pv'),
          I('Tự lưu nháp, Hoàn tác', 'Trình soạn tự lưu nháp; lỡ tay bấm Hoàn tác (Ctrl+Z).', '2|st-status'),
          I('Xuất bản', 'Không còn lỗi thì bấm Xuất bản.', '2|st-publish')
        ], 'Bấm số lỗi cạnh nút Xuất bản để nhảy tới từng câu còn thiếu.', '#/soan/khoa-hoc'),
      P(Q, 'Soạn nội dung', 'dan-handout', 'Dán nhanh cả bài từ handout Word, Excel',
        'Khi đã có handout và muốn đưa vào app thay vì gõ từng câu.', [
          I('Mở đúng phần', 'Trong trình soạn chọn buổi và phần cần thêm.', '1|st-tree'),
          I('Nhập nhiều câu', 'Bấm Nhập nhiều câu dưới dải câu.', '1|st-import'),
          I('Dán chữ hoặc chọn file', 'Dán từ Word, Excel, hoặc chọn file Word, Excel, CSV, TXT. App tự tách câu, phương án, đáp án.', '2|css:.st-imp textarea, dialog textarea, textarea'),
          I('Xem lại rồi thêm', 'Sửa câu tách sai trong bảng xem trước rồi bấm thêm.', '')
        ], 'Danh sách dài (từ vựng, phương án) còn có nút Dán nhiều dòng hoặc Dán từ Excel ngay trong ô.', '#/soan/khoa-hoc'),
      P(Q, 'Soạn nội dung', 'tao-buoi', 'Tạo buổi học mới',
        'Khi buổi trong lộ trình chưa có nội dung.', [
          I('Chọn buổi còn trống', 'Ở cây bên trái chọn khóa rồi buổi.', 'st-tree'),
          I('Các phần của buổi', 'Thêm phần hoặc Tạo khung 5 phần (Vocabulary, Noticing, Grammar, Practice, phần kỳ thi). Đổi tên phần, số phút cho đúng handout.', 'css:.st-parts, .st-ptabs, [role=tablist]'),
          I('Thêm câu', 'Thêm câu cho từng phần bằng ô + hoặc Nhập nhiều câu.', 'st-strip')
        ], '', '#/soan/khoa-hoc'),
      P(Q, 'Soạn nội dung', 'de-luyen-tap', 'Soạn đề luyện tập',
        'Khi thêm đề luyện Nghe, Đọc, Viết, Nói cho một khóa.', [
          I('Chọn khóa và kỹ năng', 'Đề xếp theo khóa rồi theo kỹ năng. Bấm một đề để sửa.', 'st-tree'),
          I('Thông tin đề', 'Tên, trình độ, thời gian, Thuộc khóa. Mã đề dùng để lưu kết quả, hạn chế đổi.', 'st-meta'),
          I('Các câu của đề', 'Kéo xuống dưới bài đọc: bấm số để sửa câu, kéo để đổi thứ tự, ô + để thêm. Đề nghe cần lời đọc hoặc link mp3.', '2|st-strip'),
          I('Nhập nhiều câu', 'Dán cả bộ câu hỏi từ Word hoặc Excel, app tự tách câu, phương án và đáp án.', '2|st-import'),
          I('Xem trước', 'Thử bấm giờ và chấm điểm như học viên.', '1|st-pv')
        ], '', '#/soan/luyen-tap/reading/0'),
      P(Q, 'Soạn nội dung', 'de-thi-thu', 'Soạn đề thi thử',
        'Khi thêm đề thi thử đủ kỹ năng.', [
          I('Các đề', 'Đề xếp theo khóa. Thêm đề (chọn dạng VSTEP, A2, APTIS) hoặc nhân bản đề có sẵn.', 'st-tree'),
          I('Thông tin đề', 'Tên, số thứ tự, chủ đề, khóa.', 'st-meta'),
          I('Kỹ năng của đề', 'Bấm một kỹ năng để vào phần, bài, câu. Bài đọc, bài nghe soạn một lần cho các câu con. Số đỏ là lỗi còn lại.', 'st-skills'),
          I('Kiểm tra lỗi', 'Đề dài dễ sót câu: nút này đếm lỗi cả đề; hết lỗi mới xuất bản được.', 'st-errs')
        ], '', '#/soan/thi-thu/0'),
      P(Q, 'Soạn nội dung', 'sua-tren-app', 'Sửa ngay trên app học viên',
        'Khi đang xem app và thấy chỗ cần sửa, không muốn đi tìm trong trang quản trị.', [
          I('Bật Sửa trực tiếp', 'Mở app trên máy này, bấm bánh răng Quản trị ở thanh trên cùng rồi bật Sửa trực tiếp tại giao diện.', '1|css:[data-admtog]'),
          I('Chọn chỗ để sửa, Sửa trang này', 'Nút Chọn chỗ để sửa có ở mọi trang: bấm vào bất kỳ chữ, ảnh nào để sửa (chữ nội dung mở đúng ô trong ngăn soạn, chữ giao diện sửa ngay tại chỗ). Trang có mục soạn riêng có thêm Sửa trang này.', '1|css:#adm-fab'),
          I('Sửa trong ngăn', 'Sửa tới đâu trang học viên đổi tới đó; bấm chữ trên trang để nhảy tới đúng ô, bấm vào ô thì trang tô sáng chỗ đó. Trong trang quản trị, ô đang sửa có nút Xem trên app. Vẫn là bản nháp cho tới khi xuất bản.', '2|css:#adm-drawer')
        ], 'Ở trang có tour, nút Thêm bước tour cho chỉ vào một chỗ trên trang để thêm bước hướng dẫn.', ''),
      P(Q, 'Soạn nội dung', 'thong-tin-khoa', 'Sửa thông tin khóa, giới thiệu khóa',
        'Khi đổi tên khóa, ảnh bìa, mô tả, phần dành cho ai, học xong làm được gì.', [
          I('Các khóa', 'Menu Nội dung học › Khóa học: mỗi khóa một thẻ, kèm số buổi đã có nội dung và số đề. Bấm thẻ để mở trang riêng của khóa; nút Soạn buổi học vào thẳng trình soạn.', 'course-list'),
          I('Thêm, xếp lại khóa', 'Mở bảng các khóa để thêm khóa mới hoặc đổi thứ tự.', 'text:Thêm hoặc xếp lại khóa'),
          I('Trang riêng của khóa', 'Thẻ Buổi học mở trình soạn, Trang giới thiệu (dành cho ai, trọng tâm, học xong làm được gì), Đề của khóa, Thông tin (tên, mục tiêu, số buổi, ảnh bìa). Giá khóa theo gói, ở Bán hàng › Bảng giá.', '')
        ], 'Lưu xong mở app để xem trước rồi mới xuất bản.', '#/khoa-hoc'),
      P(Q, 'Soạn nội dung', 'sua-module', 'Sửa nội dung và giá một module',
        'Khi thêm topic, bài chép, bài nói, câu mẫu, hoặc đổi giá, số bài dùng thử của một module.', [
          I('Các module', 'Menu Nội dung học › Module: mỗi module một thẻ, kèm giá, số bài dùng thử và số bài đang có. Bấm vào để mở trang riêng của module.', 'mod-list'),
          I('Trang riêng của module', 'Các thẻ đầu là nội dung (vd. Bộ sưu tập từ vựng có Topic, Từ cho Sổ tay, Hình flashcard); thẻ Thông tin & giá có tên, mô tả, giá, số bài dùng thử.', '')
        ], 'Giảm khi mua từ 2 module và giá cả bộ sửa ở Bán hàng › Bảng giá › thẻ Module.', '#/module'),

      P(Q, 'Bán hàng', 'doi-gia', 'Đổi giá gói học',
        'Khóa lẻ (gói ngắn hoặc dài) cho 1 khóa (cũng là giá gia hạn), Trọn bộ cho cả lộ trình kỳ thi.', [
          I('Các gói', 'Bấm gói để đổi tên, giá, số tháng, quà tặng, dòng mô tả dưới giá.', 'ed-row'),
          I('Thêm gói', 'Bật Trọn bộ để gói mở cả lộ trình; điền Tháng Mentor để gói kèm Mentor.', 'ed-add'),
          I('Các thẻ của Bảng giá', 'Thẻ Mentor: giá Mentor. Thẻ Module: giảm khi mua từ 2 module, giá cả bộ. Giá từng module sửa ở trang của module đó.', 'tabs')
        ], 'Sau khi lưu, mở app xem trang thanh toán rồi xuất bản.', '#/goi-app'),
      P(Q, 'Bán hàng', 'ma-gioi-thieu', 'Tạo mã giới thiệu',
        'Khi chạy ưu đãi hoặc cho học viên nội bộ.', [
          I('Các mã', 'Giảm % tính trên tổng đơn (100 là miễn phí), Giảm thêm là số tiền trừ thêm, Hạn dùng dạng năm-tháng-ngày.', 'ed-row'),
          I('Tạo mã mới', 'Bấm Thêm, điền mã, mức giảm, bật Đang nhận mã.', 'ed-add')
        ], 'Muốn ngừng một mã thì tắt chứ không xóa, để còn tra đơn cũ.', '#/ma-gioi-thieu'),
      P(Q, 'Bán hàng', 'uu-dai', 'Đổi gợi ý và thẻ nâng lên Trọn bộ',
        'Mời học viên có khóa lẻ nâng lên Trọn bộ (chỉ trả phần chênh lệch), và gợi ý khóa nên học.', [
          I('Giảm thêm', 'Số tiền giảm thêm khi nâng cấp trong thời hạn. 0 là không giảm thêm, thẻ không có đồng hồ.', 'css:.qtr-f:has([data-p=\'UPSELL:["off"]\'])'),
          I('Đồng hồ đếm ngược', 'Số giờ của phần giảm thêm, tính từ lần đầu học viên thấy thẻ; hoặc ngày kết thúc chung.', 'css:.qtr-f:has([data-p=\'UPSELL:["hours"]\'])'),
          I('Khóa gợi ý', 'Để trống là tự theo lộ trình; điền mã khóa để trung tâm tự chọn.', 'css:.qtr-f:has([data-p=\'UPSELL:["reco"]\'])')
        ], 'Tắt Đang mời nâng cấp để tạm ẩn thẻ.', '#/uu-dai-khoa-them'),
      P(Q, 'Bán hàng', 'tai-khoan-nhan-tien', 'Cài tài khoản nhận tiền',
        'Trước khi mở bán thật.', [
          I('Tài khoản nhận tiền', 'Ngân hàng, số tài khoản, chủ tài khoản: điền đủ thì app tự tạo mã VietQR có sẵn số tiền và nội dung.', 'css:.qtr-f:has([data-p=\'PAYMENT:["bankName"]\'])'),
          I('Nội dung chuyển khoản', 'Tiền tố trước mã đơn để kế toán đối soát.', 'css:.qtr-f:has([data-p=\'PAYMENT:["refPrefix"]\'])'),
          I('Giữ đơn', 'Số phút đơn chờ thanh toán trước khi tự hủy.', 'css:.qtr-f:has([data-p=\'PAYMENT:["holdMins"]\'])'),
          I('Cách thanh toán', 'Tắt Đang dùng để ẩn một cách, mũi tên để đổi thứ tự.', 'css:.qtr-tbl-wrap[data-key="PAYMENT"]')
        ], 'Lưu, xuất bản, rồi thử một đơn trên app.', '#/thanh-toan'),

      P(Q, 'Học viên và kỳ thi', 'phan-anh', 'Xử lý phản ánh của học viên',
        'Mỗi ngày, khi menu Phản ánh có số đỏ.', [
          I('Lọc theo trạng thái', 'Mặc định hiện phản ánh Mới.', 'rp-filter'),
          I('Bảng phản ánh', 'Chỗ học viên gặp lỗi và lời mô tả. Sửa nội dung mở đúng câu trong trình soạn.', 'rp-table'),
          I('Đổi trạng thái', 'Sửa xong chọn Đã sửa; phản ánh không đúng thì Bỏ qua.', 'css:.qtr-tbl select, td select')
        ], 'Nhớ xuất bản để học viên thấy bản đã sửa.', '#/phan-anh'),
      P(Q, 'Học viên và kỳ thi', 'ho-so-thi', 'Xử lý hồ sơ đăng ký thi',
        'Khi học viên gửi hồ sơ trong app (menu có số đỏ).', [
          I('Hồ sơ theo trạng thái', 'Đang xử lý gồm mọi hồ sơ chưa xong. Đổi trạng thái ngay trên dòng hoặc Mở hồ sơ.', 'er-filter'),
          I('Lịch thi, đơn vị tổ chức', 'Học viên chọn đợt thi từ danh sách này.', 'er-links'),
          I('Mở hồ sơ', 'Xem đủ thông tin và ảnh giấy tờ, cập nhật trạng thái, ghi lời nhắn.', 'text:Mở hồ sơ')
        ], 'Đi lần lượt: Đã nhận hồ sơ, Đang đăng ký, Đã đăng ký thành công, Nhắc ngày thi, Đang chờ điểm, Đã có điểm, Đã nhận bằng. Thiếu giấy tờ thì chọn Cần bổ sung.', '#/ho-so-thi'),
      P(Q, 'Học viên và kỳ thi', 'lich-thi', 'Cập nhật lịch thi và đơn vị tổ chức',
        'Khi đơn vị tổ chức công bố đợt thi mới hoặc đổi lệ phí.', [
          I('Các đợt thi', 'Ngày dạng năm-tháng-ngày. Đợt đã qua ngày thi tự ẩn với học viên.', 'ed-row'),
          I('Thêm đợt thi', 'Chọn đơn vị, ngày thi, hạn nộp nếu có.', 'ed-add')
        ], 'Lệ phí, địa chỉ, giấy tờ cần có sửa ở Đơn vị tổ chức thi, nhớ cập nhật Ngày cập nhật.', '#/lich-thi'),
      P(Q, 'Học viên và kỳ thi', 'mentor-dang-truc', 'Mentor đang trực: theo dõi, mời ra và khóa',
        'Trong ca trực, khi cần xem các phòng. Quản trị chỉ theo dõi: Mentor tự điều hành lượt ở Cổng Mentor.', [
          I('Máy chủ và Zoom', 'Mở ra khi chưa nối máy chủ, sai mật khẩu hay mất mạng. Nhập mật khẩu Mentor một lần trên máy này; phòng chưa có phòng Zoom thì bấm Nối phòng Zoom.', 'mq-server'),
          I('Số người chờ', 'Số học viên đang chờ và số tin nhắn hỏi Mentor chưa trả lời.', 'mq-sum'),
          I('Các phòng', 'Mỗi phòng một dòng: Mentor nào đang trực và đang làm gì (đang gặp, đang mời học viên, tạm nghỉ). Mentor làm sai quy định thì bấm Mời ra và khóa: Mentor rời phòng ngay, học viên đang gặp về đầu hàng chờ và giữ thời gian còn lại, tài khoản chuyển Tạm khóa.', 'mq-rooms'),
          I('Lượt đã gặp và cộng bù', 'Lượt vào phòng đầu tiên trong ngày trừ 1 buổi. Có sai sót thì bấm Cộng bù, ghi lý do và người cộng.', 'mq-turns')
        ], 'Mở lại cho Mentor đã bị khóa: thẻ Tài khoản, bật Đang dùng; nghi lộ mã thì tạo mã mới. Giờ trực, phòng, thời gian mỗi lượt sửa ở thẻ Khung giờ & phòng.', '#/hang-cho-mentor'),
      P(Q, 'Học viên và kỳ thi', 'hang-cho-mentor', 'Cổng Mentor: Điều hành buổi (việc của Mentor)',
        'Để quản trị biết Mentor làm gì ở Cổng Mentor (mentor.html), khi hướng dẫn Mentor mới. Một trang cho cả ca: phòng Mentor (Mentor là chủ trì) ngay trong trang, hàng chờ, hồ sơ học viên.', [
          I('Vào trực', 'Bấm Vào trực: app tự xếp bạn vào phòng còn trống, Phòng 1 trước rồi Phòng 2, và bật âm thanh để gọi bạn. Không cần phân ca trước. Hàng trống thì cứ để trang mở (trang luôn ghi Bạn đang trực); đóng trang thì trình duyệt hỏi lại. Đóng trang, máy ngủ hay mất mạng quá 3 phút thì ca tự kết thúc: người đang chờ được chuyển sang Mentor khác hoặc sang tin nhắn hỏi, lần mở lại cổng sẽ ghi ca kết thúc lúc nào và vì sao.', 'mqh-shift'),
          I('Hết giờ trực', 'Còn 10 phút hết giờ trực app báo trước (kèm giờ nhận lượt cuối, số người chờ). Hết giờ mà còn người chờ thì có thông báo với nút Kết thúc ca, bạn tiếp nốt hoặc kết thúc; đang trong lượt thì chỉ nhắc xong lượt rồi kết thúc. Hết giờ mà phòng rảnh 5 phút thì app đếm ngược khoảng 60 giây rồi tự kết thúc ca, bấm Vẫn trực để giữ (30 phút sau mới hỏi lại). Các khung giờ nối nhau tính là một ca. Số phút sửa ở Mentor › Khung giờ & phòng.', 'mqh-shift'),
          I('Các phòng', 'Phòng nào đang có ai trực (khi đang trực, thành dòng nhỏ trong dải Hàng chờ trên khung video).', 'mqh-rooms'),
          I('Thanh điều khiển', 'Phòng đang trực, kết nối, đồng hồ lượt, các nút Mời người kế tiếp, Xong lượt, mời tiếp (nút chính), Xong lượt, tạm nghỉ 30s (nghỉ 30 giây, hết giờ app tự mời người kế tiếp; học viên thấy thầy tạm nghỉ), Bỏ lượt và Kết thúc ca. Sẵn sàng sớm thì bấm Nhận lại ngay. Nhãn lượt đi từ Đang gọi, Đang vào phòng tới trong phòng; học viên rời Zoom thì nhãn báo đã rời phòng. Đồng hồ chỉ chạy khi cả Mentor và học viên cùng trong phòng.', '2|mqh-room'),
          I('Phòng Mentor ngay trong trang', 'Có học viên vào hàng, app phát câu gọi thầy một lần rồi đổ chuông mỗi 20 giây và tự mở phòng Mentor tại chỗ, bạn là chủ trì. Học viên chỉ được gọi khi phòng đã mở xong, nên thời gian chờ không tính vào lượt. Hàng trống 3 phút thì app tự rời phòng, bạn vẫn đang trực. Trình duyệt tắt tiếng thì trang hiện nút Bật âm thanh. Đúng học viên tới lượt tự vào phòng; người không khớp lượt nào hiện cảnh báo vàng và bị mời ra sau 20 giây nếu bạn không bấm Đúng học viên. Chưa có video thì khung là màn gọi: ảnh tròn, tên, dòng trạng thái (vòng sóng lan khi đang kết nối); mở phòng lỗi thì báo ngay trong khung kèm nút Thử lại.', '2|mqh-zoom'),
          I('Hàng chờ và Hôm nay', 'Hàng chờ là dải gọn dính ngay trên khung video: số người chờ, người kế tiếp và số phút chờ, dòng nhỏ về phòng khác; nhãn vàng "tin nhắn hỏi chờ trả lời" đưa xuống bảng trả lời (số đỏ trên menu = người chờ phòng bạn + tin nhắn chưa trả lời, rê chuột vào số để xem từng loại), Cột phải: đang gặp học viên hoặc có người chờ thì thẻ Hàng chờ lên đầu (dòng đầu là người đang trong phòng, dưới là đủ danh sách chờ), rồi hồ sơ học viên đang chăm sóc, thẻ Hôm nay xuống cuối; không còn học viên nào thì Hôm nay trở lại đầu cột (các lượt đã gặp xong trong ngày, bấm một tên để mở lại hồ sơ, sửa ghi chú, giao bài). Các thẻ trượt nhẹ khi đổi chỗ.', '2|mqh-next'),
          I('Hồ sơ học viên', 'Chỉ để đọc, xếp theo thứ tự nên xem: câu hỏi của người đang xem (người trong lượt, hoặc người bạn chọn ở thẻ Hôm nay), khóa đang học và tiến độ, tỷ lệ đậu và chuỗi ngày học, điểm 3 bài gần nhất (kỹ năng, tên đề, điểm trên 10), dạng câu yếu trước kèm mẹo nên nhắc, tối đa 3 lượt đã gặp trước. Tên và trạng thái nằm ở đầu thẻ Ghi chú dưới video.', '2|mqh-student'),
          I('Ghi chú lượt', 'Dưới khung video: chấm mức hiểu bài, gắn nhãn, một ô soạn có 2 thẻ Ghi chú riêng (chỉ Mentor thấy) và Lời dặn học viên (hiện trong app), mục Gửi kèm cho học viên để giao bài luyện, gửi tài liệu. Đầu thẻ xanh dương kèm nút Về nghĩa là đang ghi cho lượt cũ, không phải người trong video. Lượt đang diễn ra tự lưu (dòng nhỏ báo Đã lưu lúc mấy giờ), bài luyện chỉ đi khi bấm Giao bài; lượt đã xong mở lại thì sửa xong bấm Lưu.', '2|mqh-note'),
          I('Toàn bộ hàng chờ', 'Thứ tự theo giờ xếp hàng, kèm câu hỏi, file và phòng học viên chọn.', 'mq-wait'),
          I('Lượt đã gặp gần đây', 'Các lượt vừa gặp và lượt lỡ. Cộng bù do quản trị làm ở Mentor › Đang trực.', 'mq-turns'),
          I('Tin nhắn hỏi Mentor', 'Gửi ngoài giờ hoặc từ nút Hỏi Mentor câu này trong bài. Trả lời bằng tin nhắn, học viên thấy ở trang Hỏi Mentor.', 'mq-asks')
        ], 'Rớt mạng, F5, đổi máy: học viên giữ chỗ và thời gian còn lại; Mentor rớt quá 3 phút thì học viên về đầu hàng chờ. Có học viên vào hàng hay vào phòng, trang báo bằng tiếng, thông báo trình duyệt và nháy tiêu đề tab. Giờ trực, phòng, thời gian mỗi lượt do quản trị sửa ở Mentor › Khung giờ & phòng.', ''),
      P(Q, 'Học viên và kỳ thi', 'mentor-phan-ca', 'Tài khoản Mentor: token vào Cổng Mentor',
        'Khi có Mentor mới hoặc Mentor quên token. Mentor làm việc ở Cổng Mentor (mentor.html), không vào trang quản trị.', [
          I('Link Cổng Mentor', 'Chép link gửi Mentor. Mentor đăng nhập bằng token riêng, chỉ thấy Tổng quan, Điều hành buổi, Học viên đã gặp, Báo sự cố; không thấy mật khẩu, Zoom hay cài đặt.', 'mt-link'),
          I('Danh sách Mentor', 'Mỗi thẻ một Mentor: tên hiển thị (học viên thấy tên này). Tạm khóa khi Mentor nghỉ; Mentor bị Mời ra và khóa ở thẻ Đang trực cũng hiện Tạm khóa, bật Đang dùng để mở lại.', 'mt-list'),
          I('Tạo token đăng nhập', 'Bấm Tạo token, app lưu và hiện token kèm link để chép gửi Mentor. Máy chủ chỉ giữ bản mã hóa: quên token thì tạo token mới, token cũ hết dùng ngay. Kết thúc ca là cổng tự đăng xuất, ca sau nhập lại token.', 'mt-code'),
          I('Token dùng thử', 'Ô Token dùng thử (mặc định mentor-12345) hiện ở dòng gợi ý dưới khung đăng nhập Cổng Mentor, vào cổng với tên Mentor chọn bên cạnh. Ai có link cổng cũng vào được, nên xóa token rồi Lưu khi chạy thật.', 'mt-demo')
        ], 'Không cần phân ca: Mentor có token, đến giờ bấm Vào trực là được xếp phòng trống. Cần nhập mật khẩu quản trị Mentor ở thẻ Đang trực trước thì danh sách mới lưu lên máy chủ.', '#/mentor-phan-ca'),
      P(Q, 'Học viên và kỳ thi', 'su-co-mentor', 'Xử lý sự cố Mentor báo',
        'Khi menu Sự cố Mentor báo (nhóm Việc cần xử lý) có số đỏ.', [
          I('Sự cố chưa xử lý', 'Mentor báo phòng gọi video lỗi, mạng, học viên, hàng chờ ở Cổng Mentor. Xử lý xong bấm Đã xử lý; sự cố đã xử lý gập ở cuối trang.', 'mt-issues')
        ], '', '#/su-co-mentor'),
      P(Q, 'Học viên và kỳ thi', 'cai-dat-mentor', 'Cài đặt Hỏi Mentor và chữ trên trang',
        'Khi đổi giờ trực, ngày trực, số câu hỏi thử, hạn dùng buổi Mentor hoặc bất kỳ chữ nào học viên thấy ở Hỏi Mentor.', [
          I('Các ô cài đặt', 'Chữ trên nút Hỏi Mentor câu này (qBtn), gợi ý trong ô hỏi nhanh (qPh), lời mời mua gói (qBuy), số câu hỏi thử cho người chưa có gói trả phí, tính cả Hỏi thêm (freeAsks), hạn dùng buổi Mentor theo tháng (validMonths), thời lượng lượt, số giây chờ, số lần gọi.', 'mq-cfg'),
          I('Ngày trực', 'Tích các ngày có Mentor trực, bỏ tích hết là trực mọi ngày.', 'mq-days'),
          I('Nhận lượt cuối', 'Ô lastMins: gần hết khung giờ, app chỉ nhận thêm người còn kịp bắt đầu lượt trước giờ hết ít nhất ngần này phút (mặc định bằng một lượt, 5 phút). Người tới sau thấy lời mời quay lại giờ kế tiếp hoặc nhắn câu hỏi; có người rời hàng thì chỗ mở lại và người bị từ chối trước được báo trước. Ô histPer: số mục mỗi trang ở lịch sử của học viên.', 'mq-text'),
          I('Chữ trên trang Hỏi Mentor', 'Bấm để mở. Mỗi dòng có nhãn nói chữ hiện ở đâu; giữ nguyên {n}, {time}, {room} vì app tự điền.', 'mq-text')
        ], 'Sửa xong bấm Lưu rồi Xuất bản như nội dung khác. Đang ở app, bật Sửa trực tiếp tại giao diện rồi bấm Sửa trên hộp hỏi cũng mở đúng mục này.', '#/khung-gio-mentor'),
      P(Q, 'Học viên và kỳ thi', 'cau-nen-sua', 'Tìm câu nên sửa',
        'Hằng tuần, để nâng chất lượng bài: câu học viên làm lâu bất thường hoặc hay sai.', [
          I('Bảng câu nên xem lại', 'Mỗi dòng kèm Nhận xét gợi ý nên sửa gì; bấm Sửa nội dung để mở đúng câu.', 'css:.qtr-card table, table'),
          I('Số liệu mẫu', 'Chưa đủ số liệu thật thì bảng dùng số liệu mẫu và có nhãn ghi rõ.', '')
        ], '', '#/noi-dung-can-xem-lai'),

      P(Q, 'Cài đặt', 'quy-tac-hoc', 'Đổi quy tắc học, điểm XP, tài khoản mẫu',
        'Khi muốn học dễ hoặc khó hơn, hoặc trước khi dùng thật.', [
          I('Mốc mở khóa', '% đúng để mở phần sau, buổi sau.', 'css:.qtr-f:has([data-p=\'RULES:["unlockPct"]\'])'),
          I('Số tim', 'Số lần được sai trong một phần.', 'css:.qtr-f:has([data-p=\'RULES:["hearts"]\'])'),
          I('Mục tiêu XP', 'Mức mặc định cho học viên mới.', 'css:.qtr-f:has([data-p=\'RULES:["dailyGoal"]\'])'),
          I('Tài khoản mẫu', 'Bật tắt ở Cài đặt › Tài khoản mẫu. Tắt khi dùng thật để học viên không thấy dữ liệu demo.', '')
        ], 'Lưu, xem trước, rồi xuất bản.', '#/quy-tac-hoc'),
      P(Q, 'Cài đặt', 'thong-tin-trung-tam', 'Thông tin trung tâm, chữ giao diện, danh hiệu',
        'Khi đổi hotline, cơ sở, câu chào trang chủ.', [
          I('Thông tin trung tâm', 'Tên, hotline, Zalo, email, website, các cơ sở.', 'ed-form'),
          I('Chữ trên app', 'Câu chào trang chủ, nhãn gói nên chọn (thẻ Theo trang), chữ đã sửa trực tiếp trên app.', 'm-uitext'),
          I('Danh hiệu', 'Hai thẻ: Sưu tầm và Cuối phần.', 'm-COURSE_TITLES')
        ], '', '#/thong-tin-trung-tam'),

      P(Q, 'Bạn đồng hành và hướng dẫn', 'ban-dong-hanh', 'Sửa bé đồng hành và màu nhấn',
        'Khi đổi tính cách, câu thoại hay màu của các bé.', [
          I('Màu chính', 'Màu tên và thẻ của bé.', 'css:.qtr-f:has([data-p$=\'"color"]\'])'),
          I('Màu nhấn toàn trang', 'Màu nút, mục đang chọn khi học viên chọn bé này.', 'css:.qtr-f:has([data-p$=\'"accent"]\'])'),
          I('Câu tự giới thiệu', 'Câu bé nói ở màn chọn bé lần đầu.', 'css:.qtr-f:has([data-p$=\'"pitch"]\'])'),
          I('Câu thoại theo tình huống', 'Khi đúng, khi sai, combo... Mỗi tình huống nhiều câu, app chọn ngẫu nhiên.', 'css:.qtr-groups')
        ], '', '#/ban-dong-hanh/~cam'),
      P(Q, 'Bạn đồng hành và hướng dẫn', 'sua-tour', 'Sửa tour, mẹo và sổ tay bằng ảnh',
        'Khi đổi giao diện app, thêm dạng câu mới, hoặc muốn lời hướng dẫn dễ hiểu hơn.', [
          I('Các bước hướng dẫn', 'Mỗi dòng một bước: trang, chỗ chỉ vào, tiêu đề, lời. Tắt Đang dùng để ẩn bước.', 'ed-row'),
          I('Xem thử', 'Các nút Xem thử chạy hướng dẫn của trang đó như người mới.', 'css:.qtr-acts2, .qtr-ph .qtr-btn'),
          I('Các thẻ', 'Tour quản trị & Mentor có hai thẻ: Trang quản trị, Cổng Mentor (tour học viên ở nhóm Hướng dẫn học viên). Chữ của cuốn sổ tay này sửa ở Sổ tay bằng ảnh › thẻ Sửa nội dung.', 'tabs')
        ], 'Sửa chữ sổ tay thì học viên thấy ngay sau khi xuất bản. Đổi giao diện thì nhờ người phụ trách kỹ thuật chụp lại ảnh.', '#/huong-dan-quan-tri'),

      P(Q, 'Lưu và xuất bản', 'sao-luu', 'Sao lưu, chuyển máy, khôi phục',
        'Sau mỗi buổi làm việc, hoặc khi đổi máy, đổi trình duyệt.', [
          I('Tải bản sao lưu', 'File .json chứa mọi nội dung khác nội dung gốc.', 'pub-backup'),
          I('Lịch sử thay đổi', '50 lần lưu gần nhất trên trình duyệt này.', 'm-history')
        ], 'Nhập từ file sao lưu đưa nội dung vào bản nháp để xem lại trước khi xuất bản.', '#/xuat-ban')
  ];
})(window.App);
