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
      P(H, 'Bắt đầu', 'hoc-thu-dang-nhap', 'Tư vấn lộ trình, trải nghiệm và tạo tài khoản',
        'Khi chưa đăng nhập, bạn thấy ba mục là Tư vấn lộ trình, Học thử và Học phí ở thanh phía trên (trên điện thoại là thanh dưới). Vừa mở app, bạn chọn ba câu là thấy lộ trình của mình. Ở mục Tư vấn lộ trình, app hỏi từng câu để gợi ý lộ trình hợp với bạn. Ở mục Học thử, bạn học thử trước khi mua. Mục Học phí ghi giá 1 tháng và học phí gồm những gì. Muốn lưu lộ trình và tiến độ, bạn tạo tài khoản miễn phí.', [
          I('Lộ trình ngay ở màn đầu', 'Màn đầu có thẻ Lộ trình của bạn. Bạn chọn kỳ thi, mức cần đạt và mức đang có, bên dưới hiện các chặng, thời gian học và học phí. Giờ học mỗi ngày bạn đổi được ngay tại đó. Bé đồng hành đọc lộ trình cho bạn và mời học thử Bài 1. Muốn tính theo ngày thi, bạn bấm Tính theo ngày thi của bạn.', 'css:.gx-oroute'),
          I('Mỗi màn một câu', 'Bạn trả lời vài câu về kỳ thi, mức cần đạt, thời gian cần có chứng chỉ, trình độ hiện tại và giờ học mỗi ngày. Chưa chắc trình độ thì bạn làm bài kiểm tra ngắn ngay tại đó. Câu đã trả lời hiện thành nút nhỏ phía trên, bạn bấm vào để sửa. Trên máy tính, lộ trình hiện dần ở cột bên phải.', 'css:.gx-qcol'),
          I('Chưa chắc trình độ? Làm bài 10 câu', 'Ở câu hỏi về trình độ, bạn bấm Làm bài 10 câu và làm ngay tại đó. Đề được lấy ngẫu nhiên, không trùng đề bạn đã làm. Khi bạn làm xong, app tự điền trình độ ước lượng.', '2|css:.gx-test'),
          I('Lộ trình của bạn', 'Màn kết quả cho biết chương trình có bao nhiêu bài, khoảng bao nhiêu giờ và bạn học xong lúc nào. App chọn sẵn tốc độ và số tháng hợp với bạn. Bạn đổi tốc độ, kéo thanh trượt để đổi số tháng, chọn thêm Mentor rồi bấm nút chính bên dưới. Khối Học 1 kèm 1 nằm ngay bên dưới.', '3|css:.gx-res'),
          I('Học thử', 'Mục Học thử bắt đầu bằng một câu hỏi thật trong bài học. Phía dưới có Bài 1 của từng chặng, đề luyện, đề thi thử và các module để bạn làm thử.', '4|css:.gx-thero'),
          I('Xem app của một bạn đang học', 'Ở Học thử, bạn bấm Xem thử để dùng app như một học viên mẫu đang học: Trang chủ, sổ câu sai, kết quả thi thử, Hỏi Mentor. Thanh trên cùng ghi Bạn đang dùng thử. Bấm Thoát là về lại, phần bạn làm lúc dùng thử không được giữ.', '4|css:.gx-thu'),
          I('Đăng nhập', 'Nút này ở trên cùng bên phải. Nếu đã có tài khoản, bạn đăng nhập bằng số điện thoại và mật khẩu. Sau khi đăng nhập, lộ trình bạn đã tìm hiện ở đầu Trang chủ.', 'css:.chip-login'),
          I('Đăng nhập hoặc tạo tài khoản', 'Bạn chọn một trong hai thẻ để đăng nhập, hoặc tạo tài khoản mới bằng họ tên, số điện thoại và mật khẩu.', '5|css:.lg-seg')
        ], 'Câu trả lời được lưu trên máy của bạn. Lần sau mở app, bạn làm tiếp câu đang dở hoặc xem lại lộ trình.', '#/'),
      P(H, 'Bắt đầu', 'chon-be', 'Chọn bé học cùng bạn',
        'Lần đầu mở app, bạn chọn một bé đồng hành. Bé nhắc bạn học, chúc mừng khi bạn làm đúng và động viên khi bạn làm sai. Màu của app cũng đổi theo màu của bé.', [
          I('Ba bé, ba tính cách', 'Bé Cam nhây, hay đùa cho đỡ căng thẳng. Bé Đào ngọt ngào, khen từng tiến bộ nhỏ. Bé Dâu đanh đá, nói thẳng và nhắc liền khi bạn lười.', 'box:Bé Đào'),
          I('Bấm để nghe bé tự giới thiệu', 'Bạn bấm vào từng bé để đọc lời tự giới thiệu và xem thử màu của bé trên app rồi hãy chọn.', 'text:Chọn Cam đi'),
          I('Chốt lựa chọn', 'Bạn bấm nút Chọn ở cuối thẻ. Nếu muốn xem app trước, bạn bấm Để sau và app tạm chọn Bé Cam.', 'text:Chọn Bé Cam'),
          I('Đổi bé bất cứ lúc nào', 'Ở Trang chủ, bấm Đổi bé cạnh lời bé nói, hoặc vào Hồ sơ, mục Bạn đồng hành. Tiến độ học không bị ảnh hưởng.', '2|buddy')
        ], 'Khi đổi bé, bạn không mất tiến độ hay danh hiệu.', '#/'),
      P(H, 'Bắt đầu', 'trang-chu', 'Trang chủ: mở app là biết hôm nay học gì',
        'Mỗi ngày, bạn chỉ cần mở Trang chủ để xem bài đang học, việc hôm nay, số ngày còn lại tới ngày thi và khả năng đạt mục tiêu.', [
          I('Học tiếp', 'Đây là nút lớn nhất trang, bấm vào là tới đúng phần bạn đang học dở.', 'resume'),
          I('Dòng Mentor', 'Dòng này cho biết Mentor đang sẵn sàng (có chấm xanh) hay mấy giờ có mặt lại. Bạn bấm vào để xếp hàng gặp Mentor hoặc nhắn câu hỏi. Nếu gói Mentor đã hết, dòng này dẫn tới các gói Mentor. Nếu chưa có gói, bạn xem được mình còn mấy câu hỏi thử.', 'home-mentor'),
          I('Đếm ngược ngày thi', 'Ô này cho biết còn bao nhiêu ngày tới ngày thi. Nếu bạn chưa đặt ngày thi, ô này nhắc bạn đặt để app chia lộ trình.', 'text:ngày đến'),
          I('Việc hôm nay', 'App chia sẵn việc cần làm mỗi ngày cho tới ngày thi. Bạn bấm Làm ở từng việc, làm xong thì việc đó được đánh dấu. Muốn xem các ngày tới, bạn bấm Xem cả lộ trình.', 'today'),
          I('Nhà tiên tri', 'Bé đoán khả năng bạn đạt mục tiêu dựa vào điểm làm đề, tiến độ khóa và việc bạn học có đều không. Bấm Dựa vào gì? để xem từng phần.', 'odds'),
          I('Chọn bé đồng hành', 'Bạn đổi bé học cùng ngay tại đây. Màu của app sẽ đổi theo màu của bé.', 'buddy'),
          I('Menu các khu', 'Menu có Khóa học, Lộ trình, Luyện tập, Thi thử, Module khác, Đăng ký thi, Tiến độ, Hồ sơ và Sổ tay hướng dẫn này. Trên máy tính, mục nào có mũi tên thì bạn bấm vào để mở các mục bên trong.', 'nav'),
          I('Chuỗi ngày học', 'Ngọn lửa là số ngày bạn học liền nhau. Bạn bấm vào để xem lịch học.', 'stats'),
          I('Nút dấu hỏi', 'Trang nào cũng có nút này. Bạn bấm vào để xem lại hướng dẫn của trang, mở Sổ tay này, hoặc nhắn, gọi cho trung tâm.', 'help'),
          I('Hỏi bé', 'Muốn hỏi về khóa học, học phí hay cách dùng app, bạn bấm bé ở góc dưới.', 'tutor')
        ], 'Hôm nào bận, bạn làm Luyện nhanh 5 phút để giữ chuỗi ngày học nhé.', '#/'),
      P(H, 'Bắt đầu', 'chuoi-ngay', 'Chuỗi ngày học và lượt giữ chuỗi',
        'Ngày nào bạn làm bài thì ngày đó được tính vào chuỗi. Muốn xem lịch học, bạn bấm ngọn lửa ở thanh trên cùng.', [
          I('Chuỗi hiện tại', 'Số ngày học liền nhau tính tới hôm nay, kèm chuỗi dài nhất và số ngày đã học trong tháng.', 'text:hiện tại'),
          I('Lịch tháng', 'Những ngày bạn có học được tô màu. Bấm mũi tên để xem tháng trước.', 'css:.dlg-streak table, .dlg-streak [class*=cal]'),
          I('Lượt giữ chuỗi', 'Nếu bạn lỡ một ngày, app tự dùng một lượt giữ chuỗi để chuỗi không về 0. Học 7 ngày liền, bạn được thêm một lượt, giữ nhiều nhất 3 lượt.', 'css:.stk-shield'),
          I('Chia sẻ', 'Tạo ảnh chuỗi ngày để khoe với bạn bè.', 'text:Chia sẻ')
        ], 'Một ngày được tính là có học khi bạn làm xong ít nhất một câu, đúng hay sai đều tính. Cách nhanh nhất là làm Luyện nhanh 5 phút.', '#/'),
      P(H, 'Bắt đầu', 'tren-dien-thoai', 'Dùng app trên điện thoại',
        'Trên điện thoại, menu nằm ở thanh dưới cùng và các nút nhỏ nằm ở thanh trên. Bạn vẫn dùng được mọi tính năng như trên máy tính.', [
          I('Thanh dưới cùng', 'Bạn chạm để chuyển giữa Trang chủ, Khóa học, Luyện tập và Thi thử. Khi có gói Mentor, bạn thấy thêm mục Mentor. Module, Đăng ký thi, Tiến độ và Sổ tay hướng dẫn nằm trong nút Thêm.', 'nav'),
          I('Chuỗi ngày học', 'Chạm để xem lịch chuỗi.', 'stats'),
          I('Giỏ hàng', 'Các khóa bạn chọn mua nằm ở đây để thanh toán một lần.', 'cart'),
          I('Nút dấu hỏi', 'Bạn chạm vào để xem lại hướng dẫn của trang, mở Sổ tay, nhắn hoặc gọi cho trung tâm.', 'help'),
          I('Hồ sơ', 'Ở đây bạn xem mục tiêu, thời hạn khóa, đơn hàng, danh hiệu, đổi mật khẩu và chỉnh cài đặt.', 'profile')
        ], 'Bạn nên dùng tai nghe khi làm bài nghe và cho phép dùng micro khi luyện nói.', '#/'),

      P(H, 'Khóa học và bài học', 'khoa-hoc', 'Trang Khóa học: mục tiêu của bạn và chọn lộ trình',
        'Trang này có một thẻ cho kỳ thi bạn đang theo: lộ trình, kèm tiến độ và thời hạn. Khối Tư vấn đạt mục tiêu mới ở trên cùng giúp bạn chọn lộ trình mới. Bạn chỉ cần cho biết mức cần đạt, ngày thi và giờ học mỗi ngày, app sẽ khuyên tốc độ học và số tháng nên đăng ký.', [
          I('Tư vấn đạt mục tiêu mới', 'Khi đã có khóa, thanh này luôn nằm trên cùng, cuộn trang vẫn thấy, kèm một câu gợi ý theo mục tiêu của bạn. Bấm nút trên thanh để mở bộ câu hỏi, bấm Về khóa đang học để quay lại. Nếu chưa có khóa, trang mở thẳng vào bộ tư vấn.', 'ctabs'),
          I('Khóa học của bạn', 'Mỗi khóa bạn đang có hoặc đang học thử là một thẻ. Bấm vào thẻ để mở trang khóa, xem đủ các chặng và mọi bài học.', 'kh-list'),
          I('Mục tiêu của bạn', 'Kỳ thi bạn đang theo có một thẻ, ghi mức bạn cần đạt, thời hạn, tiến độ và bài học nên học tiếp. Trên đường đi, mỗi ô là một bài, chọn một ô để xem bài đó học gì. Bấm ô có dấu + để xem hết các bài. Bạn bấm Học tiếp để vào bài, hoặc bấm vào từng chặng để xem kỹ hơn.', 'owned'),
          I('Gia hạn, chọn mục tiêu cao hơn', 'Bấm Gia hạn thì số tháng mới được cộng vào thời hạn đang có. Dưới thanh trượt, app cho biết số tháng bạn chọn vừa, thiếu hay dư so với lộ trình của bạn. Gói VSTEP và APTIS cho bạn đổi mục tiêu lúc nào cũng được, bạn bấm Đổi mục tiêu để chọn lại.', 'goal-more'),
          I('Tư vấn đạt mục tiêu', 'Bạn trả lời vài câu về kỳ thi, mức cần đạt, trình độ, ngày thi và giờ học mỗi ngày. App khuyên bạn nên học tốc độ nào, rồi so ba tốc độ: mỗi ngày cần học bao lâu, học bao lâu thì xong. Bạn đổi tốc độ lúc nào cũng được. Nếu chưa rõ trình độ, bạn làm bài kiểm tra ngay trong trang.', '2|goalplan'),
          I('Đăng ký mấy tháng?', 'App chọn sẵn số tháng vừa với lộ trình, bạn kéo thanh để đổi. Mốc có dấu sao là mốc giảm sâu. Gói đang có đủ dùng thì phần này không hiện.'),
          I('Thêm để học hiệu quả hơn', 'Bạn chọn Mentor theo ngày hoặc theo tháng, rồi tích vào gói cần thêm. Không cần thì để trống. Bấm nút chữ i để xem mỗi gói làm được gì. Tổng tiền nằm ngay bên dưới. Cần hỏi thêm, bạn nhắn tư vấn viên qua Zalo.', '2|text:Thêm để học hiệu quả hơn'),
          I('Thông tin từng khóa', 'Muốn xem nội dung, số bài và mức đạt được của một khóa, bạn mở danh sách này rồi bấm tên khóa.', '3|cindex')
        ], 'Nếu chưa rõ trình độ, bạn bấm Làm bài kiểm tra ở câu hỏi về trình độ hiện tại.', '#/khoa-hoc'),
      P(H, 'Khóa học và bài học', 'mot-khoa', 'Trang một khóa: các chặng và bài học',
        'Mỗi kỳ thi có một trang khóa, gồm mọi chặng. Dưới mỗi chặng có 3 tốc độ học, mỗi tốc độ là một chương trình riêng. Bạn bấm vào tốc độ nào thì thấy bài của tốc độ đó, muốn chuyển sang thì bấm Học theo tốc độ này.', [
          I('Chặng đang học', 'Đầu trang ghi chặng bạn đang học, số bài đã xong và nút vào bài tiếp theo.', 'course-go'),
          I('Các chặng', 'Bấm tên một chặng để mở danh sách bài, bấm lần nữa để thu gọn. Chặng chưa tới bạn vẫn mở xem trước được. Trong chặng có nút Thông tin chặng nói rõ chặng dành cho ai, học xong làm được gì.', 'stages'),
          I('Cấu trúc đề, Thang điểm', 'Có ở khóa VSTEP và TOEIC. Thẻ Cấu trúc đề, Thang điểm nói đề thi gồm những phần nào, chấm điểm ra sao.', 'course-tabs'),
          I('Sổ câu sai của chặng', 'Mọi câu bạn làm sai trong chặng đều nằm ở đây. Số đỏ là số câu còn sai.', 'wrongbook'),
          I('Bài đã đạt', 'Dấu tích xanh nghĩa là bạn đã đạt mốc. Khi muốn làm lại, bạn bấm Ôn lại.', 'css:.sess-row:has(.sess.passed)'),
          I('Bài đang học', 'Vòng phần trăm cho biết bạn đã làm được bao nhiêu. Bạn bấm Học tiếp để vào bài.', 'css:.sess-row:has(.sess.doing)'),
          I('Bài học chưa tới lượt', 'Hình ổ khóa nghĩa là bạn nên học xong bài trước đã. Nếu muốn, bạn vẫn mở được bằng nút Mở Bài.', 'text:Mở Bài 5'),
          I('Sổ từ vựng, Sổ ngữ pháp', 'Bạn mở nhanh từ mới và ngữ pháp của từng bài học để ôn mà không cần vào bài.', 'text:Sổ từ vựng')
        ], 'Mỗi bài khoảng 45 phút. Bạn chia làm hai lần cũng được vì app nhớ chỗ đang làm.', '#/khoa-hoc/vstep-b1ft'),
      P(H, 'Khóa học và bài học', 'mo-truoc', 'Học trước bài học chưa tới lượt',
        'Bạn nên học lần lượt và làm đúng từ {pct}% rồi hãy sang bài sau. Với khóa đã mua, bạn mở được bài nào cũng được, bé chỉ hỏi lại một câu cho chắc.', [
          I('Lời khuyên của bé', 'Bé nhắc bạn bài nào nên học trước và cần làm đúng bao nhiêu.', 'text:khuyên học xong'),
          I('Mở bài này', 'Chỉ mở bài học bạn chọn, các bài khác giữ nguyên.', 'css:.dlg-skip .btn.b-r, .dlg-skip button:last-child'),
          I('Học bài trước', 'Quay về bài học bé gợi ý.', 'text:Học Bài 4 trước'),
          I('Mở toàn bộ khóa', 'Mở hết các bài và phần, app không hỏi lại nữa. Bạn tắt lại bằng công tắc Mở khóa toàn bộ trong bài học.', 'text:Mở toàn bộ bài học')
        ], 'Khi bạn học trước, tiến độ vẫn được tính như bình thường. Tuy vậy, học lần lượt sẽ giúp bạn không bị hổng kiến thức.', '#/khoa-hoc/vstep-b1ft'),
      P(H, 'Khóa học và bài học', 'video-toeic', 'Khóa TOEIC: học bằng video tương tác',
        'Khi sắp tới câu hỏi, dưới video có dòng báo trước. Bài giảng dừng lại để bạn trả lời. Bạn chọn đáp án nào thì bài giảng giải thích đúng đáp án đó rồi mới đi tiếp.', [
          I('Bắt đầu xem', 'Bạn bấm vào video để phát. Nút tạm dừng, lùi 10 giây và tốc độ nằm dưới thanh hành trình.', 'css:.tv-vid'),
          I('Thanh hành trình', 'Mỗi chấm là một câu hỏi. Với câu đã trả lời, bạn bấm vào chấm để xem lại đoạn đó. Xem xong, app đưa bạn về chỗ đang học.', 'css:.tv-line'),
          I('Cho phép bấm nhanh', 'Ô này chỉ có ở bài demo. Khi bật, bạn kéo thanh để tua hoặc bấm số để tới thẳng câu hỏi chưa làm.', 'css:.tv-fast'),
          I('Đang xem đoạn nào', 'Ở đây có tên đoạn và ghi chú ngắn. Nhãn Giải thích cho câu trả lời của bạn nghĩa là video đang giảng riêng cho đáp án bạn vừa chọn. Nếu không mở được YouTube, bạn đọc ghi chú rồi vẫn trả lời câu hỏi được.', 'css:.tv-dock'),
          I('Bỏ qua', 'Bạn làm câu khác trước cũng được. Khi quay lại, app nhớ chỗ bạn đang xem dở.', 'css:.foot .btn')
        ], 'Kết quả được tính theo lần trả lời đầu. Câu hỏi trong đoạn giảng lại chỉ để luyện thêm. Khi bạn xem lại video để ôn, kết quả cũ vẫn được giữ.', '#/khoa-hoc/toeic-450/buoi-1/phan-2'),
      P(H, 'Khóa học và bài học', 'hoc-mot-buoi', 'Học một bài: từng phần, từng câu',
        'Bài học VSTEP, APTIS được chia thành nhiều phần ngắn như ôn bài trước, từ vựng, ngữ pháp, 4 kỹ năng, luyện dạng đề và bài về nhà. Bài học TOEIC gồm video tương tác và bài luyện. Mỗi màn có một câu, làm xong bạn bấm Tiếp tục. Bài đọc có nhiều câu thì bài vẫn ở cạnh từng câu. Các câu nghe chung một đoạn nằm chung một màn, bạn làm hết rồi bấm Kiểm tra một lần.', [
          I('Danh sách bài học và phần', 'Đây là các bài và phần của chặng đang học. Bạn bấm vào chặng hoặc tốc độ khác để xem bài. Chấm màu cho biết phần nào đang làm, đúng, đúng một phần, sai hay chưa làm.', 'lesson-nav'),
          I('Tiến trình phần', 'Mỗi ô là một câu (trên điện thoại, bấm số như 2/6 để mở các ô). Màu xanh là đúng, vàng là đúng một phần, hồng là sai. Với phần dài, bạn bấm … để xem các số khác.', 'lesson-prog'),
          I('Combo', 'Bạn đúng liền 3 câu thì được combo. Câu có nhiều ý thì được điểm từng ý.', 'css:.qtop'),
          I('Hỏi Mentor câu này, Phản ánh', 'Nếu đọc giải thích mà vẫn chưa hiểu, bạn bấm Hỏi Mentor. App gửi kèm câu đang làm và đáp án bạn chọn. Nếu thấy đề hoặc đáp án bị sai, bạn bấm Phản ánh.', 'ask-mentor'),
          I('Sổ tay, Câu sai', 'Từ mới, ngữ pháp và câu sai của bài học nằm ở đây để bạn ôn lại.', 'lesson-notes'),
          I('Tiến độ bài học', 'Số phần đã xong trên tổng số phần của bài học. Vòng tròn là phần trăm câu đã làm.', 'css:.l-top .vong-pt')
        ], 'Khi bạn gặp một dạng câu lần đầu, bé sẽ chỉ cách làm ngay trên câu đó. Bấm Đã hiểu để ẩn.', '#/khoa-hoc/vstep-b1ft/buoi-4'),
      P(H, 'Khóa học và bài học', 'dang-hoat-dong', 'Các dạng câu trong bài học',
        'Mỗi màn là một câu, hoặc các câu nghe chung một đoạn, và luôn ghi rõ bạn cần làm gì. Lần đầu gặp dạng mới, bạn sẽ thấy lời hướng dẫn của bé ngay trên câu.', [
          I('Nhãn dạng câu', 'Cho biết dạng câu. Bấm dấu hỏi cạnh nhãn để xem lại cách làm.', 'css:.qb .tag.up'),
          I('Lời thoại, bài nghe', 'Bạn bấm nút phát để nghe và đổi tốc độ 1x, 0.75x nếu cần. Khi luyện, bạn nghe lại bao nhiêu lần cũng được. Kiểm tra xong, lời thoại mở ra và đánh dấu chỗ chứa đáp án.', ''),
          I('Dãy số câu', 'Bấm một số để sang câu đó. Bài đọc có nhiều câu thì bài luôn nằm cạnh từng câu. Câu nằm sẵn trên màn thì app cuộn tới câu đó. Bạn thoát giữa chừng, các câu đã làm vẫn còn.', 'css:.sq'),
          I('Thẻ từ, lý thuyết, gõ, nối, sắp xếp', 'Với thẻ từ, bạn bấm để lật xem nghĩa. Sau phần lý thuyết có câu kiểm tra. Các bài gõ đáp án, nối cặp, sắp xếp câu đều được chấm ngay.', ''),
          I('Speaking, Writing', 'Speaking có chỗ soạn bài trước khi nói (không bắt buộc, không tính giờ), có đồng hồ, ghi âm nếu trình duyệt cho phép, tự chấm theo tiêu chí. Writing đếm số từ, có bài mẫu và tiêu chí tự chấm.', '')
        ], 'Nếu đọc giải thích mà vẫn chưa hiểu, bạn bấm Hỏi Mentor câu này ở góc câu hỏi.', '#/khoa-hoc/vstep-b1ft/buoi-4'),
      P(H, 'Khóa học và bài học', 'bai-thay-giao', 'Tài liệu thầy gửi, bài thầy giao',
        'Bài học có bài thầy giao hoặc tài liệu thì mục cuối cùng của bài học tên là Bài tập và tài liệu. Nhãn ở mục đó báo bạn còn mấy bài chưa nộp.', [
          I('Tài liệu thầy gửi', 'Bạn bấm Mở tài liệu để xem. Sau khi mở, nhãn đổi thành Đã nhận.', 'css:#hw-box .hw-g'),
          I('Trạng thái bài', 'Bài có thể ở một trong bốn trạng thái là Chưa nộp, Đã nộp chờ chấm, Đã chấm điểm hoặc Cần nộp lại.', 'css:#hw-box .hw-h .tag'),
          I('Bài làm', 'Bạn viết thẳng vào ô, dán link, hoặc chọn tối đa 3 ảnh chụp bài viết tay.', 'css:#hw-box textarea'),
          I('Nộp bài', 'Khi thầy chưa chấm, bạn vẫn sửa được bài đã nộp. Nếu mất mạng lúc nộp, bài vẫn còn trong ô để bạn nộp lại.', 'css:#hw-box [data-hw=send]')
        ], 'Khi thầy chấm xong, app sẽ báo lúc bạn mở lại. Điểm và nhận xét nằm ngay ở bài đó.', '#/khoa-hoc/toeic-450/buoi-1/tu-danh-gia'),
      P(H, 'Khóa học và bài học', 'het-phan', 'Hết một phần: kết quả và mở phần sau',
        'Khi bạn làm hết một phần, app cho biết bạn đúng bao nhiêu và nên làm lại hay đi tiếp.', [
          I('Việc nên làm tiếp', 'Nút đậm là việc app gợi ý: làm lại các câu sai, hoặc sang phần sau khi bạn đã đạt mốc.', 'css:.end .done-acts'),
          I('Đúng liền nhau', 'Số lần bạn làm đúng liền nhau nhiều nhất trong phần.', 'css:.end .chips'),
          I('Số câu đúng', 'Thẻ từ, bài giảng, bài nói, bài viết không chấm điểm nên không tính vào đây. Khi đạt {pct}%, phần sau tự mở.', 'css:.end h3'),
          I('Làm lại câu sai', 'Chỉ làm lại đúng những câu còn sai. Câu đã đúng được giữ nguyên.', 'css:.done-acts [data-act=redo]'),
          I('Làm lại cả phần', 'Bạn làm lại từ câu 1. Kết quả cũ vẫn được giữ trong lúc làm lại. Làm xong, bạn xem điểm của hai lần rồi chọn dùng kết quả nào. Nếu muốn dừng giữa chừng, bạn chọn Bỏ lượt làm lại. Sổ câu sai vẫn được giữ.', 'text:Làm lại cả phần'),
          I('Sang phần sau', 'Nếu chưa đủ mốc, bạn vẫn đi tiếp được sau khi bé hỏi lại một lần.', 'css:.done-acts [data-act=nextpart]'),
          I('Lời gợi ý của bé', 'Bé cho biết phần này cần đúng bao nhiêu và bạn nên làm gì tiếp.', 'css:.hint-tip, .res-note, [class*=note]')
        ], '', '#/khoa-hoc/vstep-b1ft/buoi-4'),
      P(H, 'Khóa học và bài học', 'so-tay-buoi', 'Sổ tay của bài học',
        'Khi bạn bấm Sổ tay ở thanh trên của bài học, từ mới, ngữ pháp và câu sai của bài đó hiện ngay bên phải. Bạn không phải rời bài đang làm.', [
          I('Ba ngăn', 'Sổ từ vựng, Sổ ngữ pháp, Sổ câu sai của bài học.', 'text:Sổ ngữ pháp'),
          I('Từ mới kèm ví dụ', 'Mỗi từ có nghĩa và câu ví dụ nếu trong bài có. Bạn bấm loa để nghe đọc.', 'box:go abroad'),
          I('Đã thuộc?', 'Bạn đánh dấu từ đã thuộc để lần sau chỉ ôn những từ còn lại.', 'text:Đã thuộc?'),
          I('Sổ tay của tôi', 'Mở sổ tay đầy đủ, có từ của mọi bài học và các chủ đề.', '')
        ], '', '#/khoa-hoc/vstep-b1ft/buoi-1'),
      P(H, 'Khóa học và bài học', 'so-cau-sai', 'Sổ câu sai',
        'Mọi câu bạn làm sai trong các bài học đều nằm ở đây, kèm đáp án đúng và giải thích. Bạn làm lại tới khi đúng để nhớ lâu hơn nhé.', [
          I('Ba sổ câu sai', 'Bạn bấm để xem câu sai trong bài học, khi luyện tập hoặc khi thi thử.', 'css:.ws-books'),
          I('Lọc theo bài học', 'Xem câu sai của mọi bài học hoặc một bài.', 'text:Mọi bài học'),
          I('Còn sai, đã xong', 'Mục Còn sai là những câu cần làm lại. Câu bạn đã làm đúng hoặc đã hiểu thì chuyển sang mục Đã xong.', 'text:Còn sai'),
          I('Lọc theo phần', 'Chỉ xem câu sai của một phần như Vocabulary hay Grammar. Hàng này hiện khi bạn có câu sai ở nhiều phần.', ''),
          I('Bạn chọn và đáp án', 'Câu trả lời của bạn (gạch đỏ) và đáp án đúng kèm giải thích.', 'text:Đáp án'),
          I('Làm lại, Đã hiểu, Hỏi Mentor câu này', 'Bạn bấm Làm lại để thử lại, bấm Đã hiểu nếu đọc giải thích là đủ, hoặc bấm Hỏi Mentor câu này khi còn thắc mắc.', 'css:[data-tour-at="ws-redo"]')
        ], 'Bạn cũng mở được sổ này bằng nút Sổ câu sai ở trang khóa học, Luyện tập và Thi thử.', '#/khoa-hoc/vstep-b1ft/so-cau-sai'),

      P(H, 'Luyện tập', 'luyen-tap', 'Trang Luyện tập',
        'Bạn luyện riêng từng dạng bài, hoặc làm đề mini đủ các dạng của một kỹ năng. Phần Đọc và Nghe được chấm ngay theo thang 10, phần Viết và Nói có bài mẫu để bạn tự chấm. Khi có khóa còn hạn, bạn làm được mọi đề của kỳ thi đó. Khi chưa có khóa, bạn làm thử được vài đề.', [
          I('Chọn kỳ thi', 'Mỗi kỳ thi có một tab riêng, bấm để đổi. Hàng này đứng yên khi bạn trượt trang. Trên máy tính, menu bên trái có nhánh Luyện tập, bấm mũi tên để mở hoặc gập. Nếu bạn chỉ có khóa TOEIC thì trang mở thẳng đề TOEIC, không có hàng này.', 'kho'),
          I('Theo dạng, Đề mini', 'Theo dạng là luyện riêng một dạng bài. Đề mini là một kỹ năng đủ các dạng nhưng ngắn hơn đề thật.', 'css:.ltd-dau .sh-seg'),
          I('Lọc theo kỹ năng', 'Bạn chọn Nghe, Đọc, Viết hoặc Nói.', 'css:#pr-filter .filters'),
          I('Luyện nhanh 5 phút', 'App chọn 5 câu theo dạng bạn còn yếu, rất hợp để giữ chuỗi vào ngày bận. Dòng Nên luyện thêm bên dưới cho biết dạng câu yếu nhất, bạn bấm vào là luyện được ngay. Bảng điểm mạnh, yếu đầy đủ nằm ở trang Tiến độ.', 'daily'),
          I('Thẻ dạng bài', 'Mỗi thẻ là một dạng bài, ghi số câu, thời gian mỗi bài và số bài bạn đã làm. Bấm Làm bài để vào bài kế tiếp, bấm Chọn bài để chọn bài khác.', 'css:.ltd .g-auto > :first-child'),
          I('Bấm giờ', 'Bình thường app không tính giờ, làm câu nào bạn bấm Kiểm tra là xem được lời giải câu đó. Nếu muốn làm như đi thi, bạn tích ô Bấm giờ.', 'timer'),
          I('Câu sai Luyện tập', 'Các câu sai trong đề luyện nằm ở đây, số bên cạnh là số câu còn sai.', 'text:Câu sai Luyện tập')
        ], '', '#/luyen-tap'),
      P(H, 'Luyện tập', 'luyen-nhanh', 'Luyện nhanh 5 phút',
        '5 câu Đọc và Nghe trong 5 phút, chọn theo dạng câu bạn còn yếu. Bạn làm xong là giữ được chuỗi ngày học hôm nay.', [
          I('Đồng hồ và tiến độ', 'Bạn vào là làm câu 1 ngay, đồng hồ chạy luôn.', 'css:.ex-top, .exam-top, header'),
          I('Chọn đáp án', 'Bạn chọn đáp án rồi bấm Kiểm tra để xem đúng hay sai và lời giải.', 'css:.opts, .opt')
        ], 'Bạn không nên chỉnh giờ máy hay thoát giữa chừng, vì kết quả sẽ ghi lại những thay đổi đó.', '#/luyen-tap/luyen-nhanh'),
      P(H, 'Luyện tập', 'dang-cau', 'Luyện riêng một dạng câu',
        'Bạn bấm dòng Nên luyện thêm ở trang Luyện tập, hoặc bấm một dạng ở bảng Điểm mạnh, yếu trong trang Tiến độ để luyện riêng dạng đó.', [
          I('Dạng đang luyện', 'Câu thứ mấy, tên dạng câu và kỹ năng.', 'text:Câu 1/8'),
          I('Combo', 'Số câu bạn đúng liền nhau trong lượt này.', 'css:.dr-pills'),
          I('Câu hỏi', 'Bạn làm từng câu và được chấm ngay.', 'css:.opts, .opt'),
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
        ], '', '#/luyen-tap/doc/vstep-bai-doc-01-1'),

      P(H, 'Luyện tập', 'de-tong-hop', 'Làm đề mini',
        'Mỗi đề mini là một kỹ năng, gồm các dạng chính của đề thật nhưng ngắn hơn. Đề không bấm giờ, xong từng câu là xem được đáp án.', [
          I('Các phần của đề', 'Mỗi dòng là một dạng bài, bạn bấm vào để làm. Nhãn bên phải cho biết bạn chưa làm, đang làm hay đúng mấy câu.', 'css:.mx-list'),
          I('Bắt đầu, làm tiếp', 'Nút này mở phần kế tiếp bạn chưa làm. Khi thoát ra rồi vào lại, bài làm dở vẫn còn.', 'css:.mx-acts'),
          I('Chuyển phần', 'Trong lúc làm, bạn chuyển qua lại giữa các phần ở thanh trên cùng. Phần đã xong có dấu tích.')
        ], 'Phần Viết và Nói thì bạn tự chấm. Bài mẫu của phần Viết hiện sau khi bạn bấm Xong phần này.', '#/luyen-tap/tong-hop/aptis-mini-doc-04'),

      P(H, 'Thi thử', 'thi-thu', 'Trang Thi thử',
        'Đề thi thử có đủ 4 kỹ năng như bài thi thật. Mỗi kỹ năng có đồng hồ riêng, bài nghe chỉ phát một lần và phần đã nộp thì không sửa lại được. Khi có khóa còn hạn, bạn làm được mọi đề thi thử của kỳ thi đó.', [
          I('Chọn kỳ thi', 'Mỗi kỳ thi có một tab riêng, bấm để đổi. Hàng này đứng yên khi bạn trượt trang. Nếu bạn chỉ có khóa TOEIC thì trang mở thẳng đề TOEIC, không có hàng này.', 'kho'),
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
        'Module là phần học thêm ngoài khóa chính. Bạn dùng thử miễn phí được vài bài của mỗi module. Bạn mua một lần để mở toàn bộ và dùng khi có khóa học còn hạn. Nếu chưa có khóa còn hạn, bạn đăng ký module cùng với khóa.', [
          I('Thời hạn', 'Module dùng được khi bạn còn ít nhất một khóa còn hạn. Nếu module đang tạm khóa, bạn gia hạn một khóa bất kỳ là dùng lại được.', 'text:Bạn dùng module được trong bao lâu?'),
          I('Module đã sở hữu', 'Nhãn Đã sở hữu và nút Vào học.', 'box:Bộ sưu tập từ vựng'),
          I('Module dùng thử', 'Nhãn Dùng thử cho biết số bài miễn phí. Bấm để học thử. Lúc mua, bạn bấm nút chữ i cuối mỗi module để xem module đó học gì.', 'box:Nghe chép chính tả'),
          I('Module tạm khóa', 'Thẻ có hình ổ khóa và nhãn Tạm khóa là module đang được cập nhật nội dung, chưa vào học và chưa mua được.', 'css:.mod-tam'),
          I('Giá', 'Giá mua một lần. Mua từ 2 module được giảm thêm.', 'text:/ module')
        ], '', '#/module'),
      P(H, 'Module khác', 'tu-vung', 'Bộ sưu tập từ vựng và Sổ tay của tôi',
        'Từ vựng được chia theo topic và xếp theo trình độ từ A1 tới C2, có hình, phiên âm, nghĩa tiếng Anh, tiếng Việt và ví dụ. Sổ tay của tôi có từ trong các bài học và từ bạn tự thêm để ôn lại.', [
          I('Sổ tay của tôi', 'Từ đã lưu và từ của các bài học.', '1|text:Sổ tay của tôi'),
          I('Lọc theo trình độ', 'A1, A2, B1, B2, C1, C2. Ô bên cạnh tìm theo tên topic hoặc theo một từ.', '1|css:.filters'),
          I('Một topic', 'Số từ đã thuộc trên tổng số từ của topic. Bấm để học.', '1|css:.vt-card'),
          I('Tiến độ thuộc từ', 'Số từ đã thuộc trên tổng số từ trong sổ.', '2|text:từ đã thuộc'),
          I('Lọc theo nguồn', 'Từ của từng bài học hoặc từng chủ đề.', '2|text:Tất cả nguồn'),
          I('Danh sách, Flashcard', 'Học dạng danh sách hoặc lật thẻ.', '2|text:Flashcard'),
          I('Đánh dấu thuộc', 'Từ đã thuộc chuyển sang mục Đã thuộc.', '2|text:Đánh dấu thuộc')
        ], '', '#/module/tu-vung'),
      P(H, 'Module khác', 'nghe-chep', 'Nghe chép chính tả',
        'Bạn nghe từng câu rồi gõ lại. Có hội thoại giao tiếp và câu chuyện ngắn, đi từ dễ tới khó. Chép xong mỗi câu, bạn thấy từ nghe sai, bản dịch và từ mới.', [
          I('Loại bài', 'Giao tiếp hoặc Câu chuyện. Ô bên cạnh tìm theo tên bài.', '1|css:.filters'),
          I('Một bài', 'Nhãn dưới tên bài cho biết số câu, bài đang làm dở hoặc kết quả tốt nhất.', '1|css:.vt-card'),
          I('Nghe câu', 'Bấm để nghe, bấm lại để nghe lần nữa. Nút 1x bên cạnh đổi tốc độ. Trên máy tính, Ctrl + Enter là nghe lại.', '2|css:.audio'),
          I('Ô gõ', 'Gõ câu bạn nghe được. App không tính viết hoa và dấu câu. I am hay I\'m đều được.', '2|css:.cp-in'),
          I('Gợi ý từng từ', 'Hiện số từ của câu. Bấm vào một ô để xem từ đó. Từ đã mở thì không tính là tự nghe được.', '2|css:[data-hint]'),
          I('Các câu', 'Màu cho biết câu nào đúng, câu nào sai. Bấm số để tới câu đó.', '2|css:.nc-so')
        ], 'Điểm tính theo lần kiểm tra đầu của mỗi câu. Bài làm dở được lưu lại, lần sau vào là làm tiếp đúng câu đó.', '#/module/nghe-chep'),
      /* module đang tạm khóa (28/12/2026): mở lại module thì bật trang này trong admin, mục Sổ tay bằng ảnh */
      Object.assign(P(H, 'Module khác', 'luyen-go', 'Luyện gõ nhanh',
        'Bạn nhìn câu mẫu rồi chép lại để gõ nhanh hơn, nhớ chính tả và mẫu câu.', [
          I('Mức bài', 'Câu ngắn, Đoạn văn, Bài viết.', 'css:.filters'),
          I('Dùng thử', 'Số bài miễn phí và nút mở cả module.', 'css:.mod-trial .btn'),
          I('Một bài', 'Câu mẫu và bài học có câu đó. Bài khóa có nhãn Mua để mở.', 'box:go abroad')
        ], 'Chữ gõ đúng có màu xanh, chữ sai có màu vàng. Đồng hồ chạy khi bạn bắt đầu gõ.', '#/module/luyen-go'), { on: false }),
      /* module đang tạm khóa (28/12/2026): mở lại module thì bật trang này trong admin, mục Sổ tay bằng ảnh */
      Object.assign(P(H, 'Module khác', 'nhin-tranh', 'Nhìn tranh gõ từ, Shadowing, Câu mẫu Writing',
        'Ba module luyện kỹ năng ngắn, mỗi bài vài phút.', [
          I('Nhìn tranh gõ từ', 'Mỗi bài có 8 từ cùng chủ đề. Bạn gõ xong thì bấm Enter, nếu chưa nhớ ra thì bấm Gợi ý để mở từng chữ.', '1|box:Đồ ăn'),
          I('Shadowing', 'Bạn nghe câu mẫu, ghi âm nói theo rồi nghe lại để so sánh. Bản ghi âm chỉ lưu tạm trên máy của bạn.', '2|box:Giới thiệu bản thân'),
          I('Câu mẫu Writing', 'Các câu mẫu cho thư và bài luận, kèm nghĩa và cách dùng. Học xong, bạn làm bài ghép câu.', '3|box:Mở thư')
        ], '', '#/module/nhin-tranh'), { on: false }),

      P(H, 'Lộ trình và tiến độ', 'lo-trinh', 'Lộ trình đến ngày thi',
        'Bạn đặt ngày thi và số phút học mỗi ngày, app sẽ xếp các bài còn lại, đề luyện và đề thi thử vào từng ngày.', [
          I('Ngày thi và mục tiêu', 'Ngày thi, trình độ mục tiêu, số bài và đề còn lại.', 'text:THI NGÀY'),
          I('Kịp hay quá dày', 'App cho biết lộ trình có kịp ngày thi không. Nếu lộ trình quá dày, bạn xem được còn bao nhiêu việc chưa xếp vừa và nên học thêm thế nào.', 'css:.pl-ok, .pl-warn'),
          I('Các giai đoạn', 'Học nền tảng, rồi thi thử và nước rút.', 'text:Học nền tảng'),
          I('Việc hôm nay', 'Bấm Làm ở từng việc.', 'text:Việc hôm nay'),
          I('7 ngày học tới', 'Việc và thời gian từng ngày.', 'text:7 ngày học tới')
        ], 'Thời lượng mỗi bài được tính theo tốc độ học thật của bạn, nên lộ trình sát với thực tế hơn.', '#/lo-trinh'),
      P(H, 'Lộ trình và tiến độ', 'tien-do', 'Trang Tiến độ',
        'Trang này có phần tổng quan ở trên cùng, sau đó là chỗ cần luyện thêm, thói quen học và lịch sử làm bài.', [
          I('Tổng quan', 'Bạn xem được khả năng đạt do bé đoán, phần trăm hoàn thành khóa, điểm thi thử gần nhất, điểm luyện tập trung bình và chuỗi ngày học. Nếu có nhiều khóa, bạn chọn khóa ở góc phải.', 'text:Tổng quan'),
          I('Điểm mạnh, yếu theo dạng câu', 'Đây là tỷ lệ đúng của từng dạng câu Đọc, Nghe trong Luyện tập. Dạng nào bạn làm chưa đủ câu thì có thanh sọc xám và chưa hiện %. Bấm vào một dạng để luyện riêng dạng đó.', 'weak'),
          I('Kỹ năng trong bài học', 'Tỷ lệ đúng Nghe, Đọc, Viết, Nói trong các bài của khóa đang chọn.', 'text:Kỹ năng trong bài học'),
          I('Thói quen học', 'Bạn thấy 7 ngày qua mình học những ngày nào. Bấm Xem lịch để xem cả tháng.', 'text:Thói quen học'),
          I('Nhịp học', 'App so thời gian làm bài của bạn với dự kiến, rồi cho biết dạng câu nào bạn làm chậm hoặc làm vội.', 'text:Nhịp học của bạn'),
          I('Lịch sử', '10 bài luyện tập, thi thử gần nhất kèm điểm.', 'text:Lịch sử luyện tập')
        ], 'App chỉ tính thời gian bạn đang học, không tính lúc bạn mở tab khác hay để máy không dùng.', '#/tien-do'),
      P(H, 'Lộ trình và tiến độ', 'nha-tien-tri', 'Nhà tiên tri: khả năng đạt dựa vào gì',
        'Bé đoán khả năng bạn đạt mục tiêu. Bấm Dựa vào gì? để xem bé tính từ đâu và bạn cần cố thêm phần nào.', [
          I('Khả năng đạt', 'Số ước tính cho trình độ mục tiêu, không phải cam kết.', 'odds'),
          I('Điểm làm đề gần đây', 'Trung bình các bài gần nhất, thi thử tính gấp đôi, so với mốc mục tiêu.', 'text:Điểm làm đề gần đây'),
          I('Tiến độ khóa', 'Số bài đã xong của khóa đang học.', 'text:Đã xong'),
          I('Học đều theo lịch', 'Số ngày có học trong 14 ngày qua.', 'text:Học đều theo lịch'),
          I('Lộ trình kịp trước ngày thi', 'Phần này cho biết các việc còn lại có xếp đủ trước ngày thi không.', 'text:Lộ trình kịp')
        ], 'Bạn cần làm ít nhất vài bài có chấm điểm thì bé mới đoán được. Lộ trình chưa kịp ngày thi thì bé mời bạn xếp lại trước.', '#/'),

      P(H, 'Hồ sơ và khóa học', 'ho-so', 'Hồ sơ của bạn',
        'Bạn xem tên, mục tiêu, thời hạn các khóa, đơn hàng, và đổi mật khẩu, cài đặt ở đây.', [
          I('Tên và mục tiêu', 'Mục tiêu và tài khoản đang dùng.', 'css:.pf-head h2'),
          I('Cập nhật thông tin, Đăng xuất', 'Bấm Cập nhật thông tin để sửa tên, số điện thoại, email, mục tiêu và ngày thi ngay bên dưới. Nút Đăng xuất nằm bên cạnh.', 'css:.pf-acts'),
          I('Cài đặt và hỗ trợ', 'Gồm danh hiệu, bé đồng hành, giao diện, bật tắt tiếng báo đúng sai, bật tắt Đọc khi chọn và liên hệ trung tâm. Bạn bấm từng dòng để mở.', 'text:Cài đặt và hỗ trợ'),
          I('Thời hạn', 'Mỗi khóa, gói Mentor còn bao nhiêu ngày.', 'text:Tài khoản của bạn'),
          I('Gia hạn', 'Thời hạn mới được cộng tiếp vào thời hạn cũ, gia hạn sớm không mất ngày nào.', 'text:Gia hạn')
        ], 'Thời hạn được tính từ ngày mua. Module mua một lần, không phải mua lại, và mở được khi bạn còn ít nhất một khóa còn hạn.', '#/ho-so'),
      P(H, 'Hồ sơ và khóa học', 'danh-hieu', 'Danh hiệu',
        'Khi học xong một bài, xong khóa hay đạt điểm thi thử, bạn nhận được danh hiệu. Bạn chọn một danh hiệu để đeo cạnh tên.', [
          I('Danh hiệu đang đeo', 'Hiện cạnh tên bạn ở Hồ sơ và Trang chủ.', 'titles-wear'),
          I('Đã đạt', 'Bấm một danh hiệu đã đạt để đeo.', 'text:Đã đạt'),
          I('Chưa đạt', 'Mỗi thẻ ghi cách nhận danh hiệu và bạn còn cần bao nhiêu nữa.', 'titles-grid')
        ], 'Nhận danh hiệu mới, bạn có thể chia sẻ ảnh danh hiệu với bạn bè.', '#/ho-so/danh-hieu'),
      /* Đang tắt mua trên app (A.muaOn): Sổ tay hiện trang này, trang Mua khóa và thanh toán ẩn đi; bật lại thì ngược lại (guidebook.js đọc trường mua) */
      Object.assign(P(H, 'Hồ sơ và khóa học', 'lien-he-tu-van', 'Đăng ký và gia hạn khóa học',
        'Bạn chọn gói trên app rồi bấm Liên hệ tư vấn viên. App soạn sẵn tin nhắn có gói bạn chọn để gửi qua Zalo. Tư vấn viên hướng dẫn bạn đăng ký và mở khóa học.', [
          I('Gói đang chọn', 'App hiện gói và học phí bạn vừa chọn. Chưa chọn gói nào thì bạn vẫn nhắn được, tư vấn viên sẽ hỏi thêm.'),
          I('Liên hệ tư vấn viên', 'Bấm để xem tin nhắn app soạn sẵn, rồi bấm Mở Zalo, dán và gửi.', 'text:Liên hệ tư vấn viên'),
          I('Gọi hotline', 'Bạn muốn hỏi nhanh thì gọi thẳng cho trung tâm.', 'text:Gọi hotline')
        ], 'Bạn dùng một số điện thoại để nhắn tư vấn viên và để tạo tài khoản, khóa học được mở vào đúng số đó.', '#/thanh-toan'), { mua: 0 }),
      Object.assign(P(H, 'Hồ sơ và khóa học', 'thanh-toan', 'Mua khóa và thanh toán',
        'Bạn xem gói tháng, nhập mã giới thiệu nếu có rồi chọn cách thanh toán. Khi chuyển khoản, bạn quét mã QR đã điền sẵn số tiền và nội dung. Khóa học tự mở sau khi trung tâm xác nhận đã nhận tiền.', [
          I('Gói tháng', 'Một học phí học được mọi đầu ra của VSTEP và APTIS trong số tháng đã chọn. TOEIC mua riêng.', 'text:Gói VSTEP và APTIS'),
          I('Người mua', 'Đây là thông tin tài khoản dùng cho đơn. Bạn bấm Sửa nếu cần đổi.', 'text:Người mua'),
          I('Mã giới thiệu', 'Nhập mã rồi bấm Áp dụng, tổng tiền giảm ngay.', 'text:Mã giới thiệu'),
          I('Cách thanh toán', 'Chuyển khoản bằng mã QR. Khi trung tâm chưa mở nhận tiền trên app, nút cuối trang là Nhắn tư vấn viên để đặt mua.'),
          I('Đơn hàng', 'Gói, hạn mới và tổng thanh toán.', 'text:Tổng thanh toán')
        ], 'Sau khi bạn chuyển khoản, trung tâm kiểm tra và xác nhận đơn, rồi khóa học tự mở trong tài khoản của bạn.', '#/thanh-toan/vstep-a2'), { mua: 1 }),

      P(H, 'Đăng ký thi và hỗ trợ', 'dang-ky-thi', 'Đăng ký thi VSTEP, APTIS',
        'Bạn gửi thông tin và tuần muốn thi, trung tâm tìm lịch rồi liên hệ lại.', [
          I('Gửi đăng ký thi', 'Có 3 bước là chọn kỳ thi và tuần, điền thông tin, xem lại.', '1|text:Gửi đăng ký thi'),
          I('Đăng ký của bạn', 'Kỳ thi, tuần muốn thi hoặc ngày thi đã chốt, và đang tới bước nào.', '1|text:Đăng ký của bạn'),
          I('Lời nhắn của trung tâm', 'Ở đây ghi việc trung tâm cần bạn biết hoặc bổ sung.', '1|text:Trung tâm nhắn'),
          I('Chọn kỳ thi, tuần', 'Chưa rõ nên thi lúc nào thì chọn Chưa rõ, nhờ tư vấn.', '2|text:Bạn thi gì')
        ], 'Trung tâm tìm được lịch thì app báo ở Trang chủ. Bạn bấm Đồng ý lịch này thì trung tâm mới đăng ký thi.', '#/dang-ky-thi'),
      P(H, 'Đăng ký thi và hỗ trợ', 'hoi-tutor', 'Hỏi bé và báo lỗi nội dung',
        'Bấm bé ở góc dưới để hỏi về khóa học, học phí, hạn gói hay cách dùng app. Bé trả lời tự động từ thông tin của trung tâm; câu nào không chắc, bé chuyển bạn qua tư vấn viên hoặc Mentor.', [
          I('Câu gợi ý', 'Bấm một câu là có câu trả lời ngay. Gợi ý đổi theo trang bạn đang xem.', 'css:.as-chips'),
          I('Ô gõ câu hỏi', 'Gõ không dấu, viết tắt cũng được. Dưới câu trả lời có nút đi thẳng tới trang cần xem.', 'css:.as-form'),
          I('Nhắn tư vấn viên', 'Mở Zalo của trung tâm, câu bạn vừa hỏi được soạn sẵn.', 'css:.as-foot button')
        ], 'Nếu thấy đề hoặc đáp án bị sai, bạn bấm Phản ánh ngay trên câu đó để trung tâm biết chính xác câu cần sửa.', '#/'),
      P(H, 'Đăng ký thi và hỗ trợ', 'hoi-mentor', 'Hỏi Mentor và gọi video với Mentor',
        'Khi có gói Mentor, bạn gọi video với Mentor ngay trong app khi có phòng đang mở. Bạn chỉ cần xếp hàng, và ghi trước câu hỏi nếu muốn.', [
          I('Gói Mentor của bạn', 'Đầu trang cho biết gói Mentor của bạn còn bao nhiêu ngày. Khi cần thêm, bạn bấm nút ngay bên cạnh.', 'mq-status'),
          I('Phòng Mentor lúc này', 'Ở đây, bạn biết Mentor nào đang sẵn sàng và ở phòng nào. Ảnh xám nghĩa là phòng chưa có Mentor. Mỗi phòng ghi rõ Mentor đang rảnh hay đang gặp học viên khác, có bao nhiêu người chờ và phải chờ khoảng bao lâu.', 'mq-rooms'),
          I('Ghi câu hỏi rồi xếp hàng', 'Bạn chọn Mentor nào rảnh trước, hoặc chọn phòng của Mentor muốn gặp, rồi bấm Xếp hàng. Nếu muốn Mentor chuẩn bị trước, bạn ghi câu hỏi và đính kèm bài. Lần đầu gửi, bạn cần tích ô đồng ý chia sẻ thông tin với Mentor. Trong lúc chờ, bạn được đổi phòng một lần.', 'mq-main'),
          I('Kiểm tra mic, camera', 'Dòng này cho biết mic, camera và thông báo đã dùng được chưa. Nếu chưa, bạn bấm Cho phép. Nếu bị chặn, bạn làm theo hướng dẫn hiện ngay ở đó.', 'mq-dev'),
          I('Câu hỏi, lượt đã gặp, cộng bù', 'Câu trả lời của Mentor, các lượt đã gặp và các ngày trung tâm cộng bù khi có sự cố đều ở đây.', 'mq-asks')
        ], 'Khi đến lượt, app hiện thông báo lớn và đổ chuông dù bạn đang ở trang nào. Bạn bấm Vào phòng Mentor để vào ngay. Nếu bạn không vào sau 2 lần gọi, lượt được chuyển cho người kế tiếp. Trong phòng, cạnh video có câu hỏi bạn đã gửi, tài liệu Mentor gửi và ghi chú riêng của bạn (Mentor không xem được ghi chú này). Nếu lỡ tắt trang hoặc mất mạng, bạn mở lại trang để vào phòng tiếp. Nếu lượt đã đóng, bạn bấm Xếp hàng lại, câu hỏi cũ đã được điền sẵn.', '#/hoi-mentor'),

      /* ============ SỔ TAY QUẢN TRỊ ============ */
      P(Q, 'Làm quen trang quản trị', 'bang-dieu-khien', 'Tổng quan và menu',
        'Khi mở trang quản trị, bạn vào Tổng quan đầu tiên. Việc đang chờ xử lý ở trên cùng, bên dưới là nội dung đang có và các thay đổi chưa xuất bản.', [
          I('Đang chờ xử lý', 'Gồm học viên đang chờ Mentor, đơn chưa xác nhận tiền, sự cố, phản ánh, yêu cầu tư vấn và hồ sơ thi. Bạn bấm một dòng để tới đúng chỗ.', 'dash-todo'),
          I('Menu các mục', 'Các mục được xếp theo việc bạn hay làm, từ Hôm nay, Việc cần xử lý, Nội dung học cho tới Bán hàng, Mentor và Cài đặt. Mỗi khóa, mỗi module có một trang riêng. Chấm màu cạnh tên nghĩa là mục đó có thay đổi chưa xuất bản.', 'nav'),
          I('Hướng dẫn', 'Nhóm Hướng dẫn học viên có Tour học viên và Mẹo lần đầu, là những gì học viên thấy trong app. Nhóm Hướng dẫn nhân sự có Hướng dẫn sử dụng, Tour quản trị & Mentor và Sổ tay bằng ảnh bạn đang đọc. Muốn xem hướng dẫn của trang đang mở, bạn bấm nút dấu hỏi trên thanh trên cùng.', 'help'),
          I('Việc cần xử lý', 'Ở đây có đơn chuyển khoản, bài học viên nộp, yêu cầu tư vấn, phản ánh của học viên, đăng ký thi, sự cố Mentor báo và câu học viên hay vấp. Số đỏ là số việc mới chưa xử lý.', 'm-consults'),
          I('Tìm nhanh', 'Bạn gõ tên hoặc số điện thoại học viên, mã đơn, một câu hay tên đề để tới thẳng chỗ đó.', 'search'),
          I('Xem trước bản nháp', 'Bạn bật ô này rồi bấm Mở app để xem đúng bản đang sửa.', 'preview'),
          I('Mở app', 'Mở app học viên ở thẻ mới.', 'openapp'),
          I('Nội dung đang có', 'Số khóa, bài học, câu, đề và từ vựng đang có. Bạn bấm vào một ô để mở mục đó.', 'dash-stats'),
          I('Thay đổi chưa xuất bản', 'Những mục đã lưu nháp nhưng học viên chưa thấy.', 'dash-draft')
        ], 'Nút Hướng dẫn ở thanh trên cùng mở hướng dẫn từng bước của trang đang xem.', '#/tong-quan'),
      P(Q, 'Làm quen trang quản trị', 'nhap-xuat-ban', 'Lưu nháp, xem trước và xuất bản',
        'Mọi thay đổi đều đi qua ba bước dưới đây. Nếu bạn đã sửa mà học viên chưa thấy, thường là do còn thiếu bước xuất bản.', [
          I('Bước 1: Xem trước', 'Bạn bật Xem trước bản nháp ở thanh trên rồi mở app trên máy này để kiểm tra. Học viên khác chưa bị ảnh hưởng.', 'pub-preview'),
          I('Bước 2: Tải file xuất bản', 'Bạn bấm Tải file xuất bản, gửi file cho người phụ trách kỹ thuật đưa lên website, xong thì bấm Đánh dấu đã xuất bản. Trước đó học viên vẫn thấy bản cũ.', 'pub-file'),
          I('Bước 3: Sao lưu', 'Bản nháp chỉ nằm trong trình duyệt này nên bạn nên tải bản sao lưu sau mỗi buổi làm việc. Khi sang máy khác, bạn chọn Nhập từ file sao lưu.', 'pub-backup'),
          I('Mục có thay đổi', 'Chấm màu trên menu cho biết mục nào đang có bản nháp.', 'm-publish')
        ], 'Khi bạn bấm Lưu thay đổi, nội dung thành bản nháp và chỉ máy này thấy. Học viên thấy sau khi bạn xuất bản.', '#/xuat-ban'),
      P(Q, 'Làm quen trang quản trị', 'gioi-han', 'Giới hạn hiện tại và trang Hướng dẫn sử dụng',
        'Bản hiện tại chưa có máy chủ, bạn đọc kỹ các giới hạn trước khi làm việc thật nhé. Khi quên cách làm một việc, bạn mở Sổ tay công việc.', [
          I('Xem lại tour, hiện lại hướng dẫn', 'Bạn xem lại tour chính ở đây. Khi bàn giao cho người mới, bạn bấm Hiện lại mọi hướng dẫn để mỗi trang chạy hướng dẫn như lần đầu.', 'gd-start'),
          I('Giới hạn hiện tại', 'Bản nháp và hồ sơ thi chỉ nằm trên trình duyệt đang dùng, và bạn xuất bản bằng cách tải file.', 'gd-limits'),
          I('Sổ tay công việc', 'Mỗi việc có các bước, nút Mở trang và Chỉ tôi làm.', 'gd-tasks')
        ], '', '#/huong-dan'),
      P(Q, 'Làm quen trang quản trị', 'trang-sua', 'Trang sửa nội dung: bảng, dòng, ô, trạng thái',
        'Thông tin khóa, từ vựng, module, câu thoại hay giá đều được sửa theo cùng một cách. Bạn bấm vào một dòng trong bảng rồi sửa từng ô.', [
          I('Lọc và Thêm', 'Khi bảng dài, bạn lọc nhanh ở đây. Nút Thêm tạo một mục mới theo khung của mục đầu.', 'ed-add'),
          I('Một dòng', 'Bạn bấm vào tên hoặc hình cây bút để mở chi tiết. Ở cuối dòng có nút đổi thứ tự, nhân bản và xóa.', 'ed-row'),
          I('Trạng thái', 'Cho biết mục đang là Nội dung gốc, Bản nháp hay Đã xuất bản. Muốn trả về như ban đầu, bạn bấm Về nội dung gốc.', 'ed-status')
        ], 'Sửa xong bấm Lưu thay đổi ở thanh hiện ra phía dưới; Hoàn tác để bỏ.', '#/bo-tu-vung'),

      P(Q, 'Soạn nội dung', 'sua-cau-trong-buoi', 'Sửa hoặc thêm câu trong một bài học',
        'Khi phát hiện câu sai đáp án, lời giải thích chưa rõ, hoặc cần thêm hoạt động.', [
          I('Mở trình soạn', 'Menu Nội dung học › Khóa học, bấm khóa, rồi Mở trình soạn bài học.', '1|m-courses'),
          I('Chọn khóa, bài học, phần', 'Ở cây bên trái mở khóa, bài học rồi phần. Ô tìm phía trên tìm được cả câu và từ (phím tắt /).', '2|st-tree'),
          I('Chọn câu trên dải', 'Mỗi ô là một câu, xếp đúng thứ tự học viên làm. Bạn bấm để sửa, kéo để đổi chỗ, hoặc bấm ô + để thêm câu từ mẫu.', '2|st-strip'),
          I('Sửa câu', 'Bạn điền đề, phương án và lời giải thích, rồi bấm chữ cái để chọn đáp án đúng. Câu nào thiếu thông tin sẽ có cảnh báo màu đỏ.', '2|st-form'),
          I('Xem trước như học viên', 'Khung bên phải chạy đúng app của học viên, bạn sửa tới đâu là thấy tới đó.', '2|st-pv'),
          I('Tự lưu nháp, Hoàn tác', 'Trình soạn tự lưu nháp. Nếu lỡ tay, bạn bấm Hoàn tác (Ctrl+Z).', '2|st-status'),
          I('Xuất bản', 'Khi không còn lỗi, bạn bấm đây để sang trang Xuất bản, tải file và gửi cho người phụ trách kỹ thuật.', '2|st-publish')
        ], 'Bấm số lỗi cạnh nút Xuất bản để nhảy tới từng câu còn thiếu.', '#/soan/khoa-hoc'),
      P(Q, 'Soạn nội dung', 'dan-handout', 'Dán nhanh cả bài từ handout Word, Excel',
        'Khi đã có handout và muốn đưa vào app thay vì gõ từng câu.', [
          I('Mở đúng phần', 'Trong trình soạn chọn bài và phần cần thêm.', '1|st-tree'),
          I('Nhập nhiều câu', 'Bấm Nhập nhiều câu dưới dải câu.', '1|st-import'),
          I('Dán chữ hoặc chọn file', 'Bạn dán chữ từ Word, Excel hoặc chọn file (Word, Excel, CSV, TXT). App tự tách câu, phương án và đáp án.', '2|css:.st-imp textarea, dialog textarea, textarea'),
          I('Xem lại rồi thêm', 'Bạn sửa những câu tách sai trong bảng xem trước rồi bấm thêm.', '')
        ], 'Danh sách dài (từ vựng, phương án) còn có nút Dán nhiều dòng hoặc Dán từ Excel ngay trong ô.', '#/soan/khoa-hoc'),
      P(Q, 'Soạn nội dung', 'tao-buoi', 'Tạo bài học mới',
        'Khi bài học trong lộ trình chưa có nội dung.', [
          I('Chọn bài còn trống', 'Ở cây bên trái chọn khóa rồi bài học.', 'st-tree'),
          I('Các phần của bài học', 'Bạn bấm Thêm phần, hoặc Tạo khung 5 phần (Vocabulary, Noticing, Grammar, Practice, phần kỳ thi), rồi đổi tên và số phút cho đúng handout.', 'css:.st-parts, .st-ptabs, [role=tablist]'),
          I('Thêm câu', 'Bạn thêm câu cho từng phần bằng ô + hoặc nút Nhập nhiều câu.', 'st-strip')
        ], '', '#/soan/khoa-hoc'),
      P(Q, 'Soạn nội dung', 'de-luyen-tap', 'Soạn đề luyện tập',
        'Khi thêm đề luyện Nghe, Đọc, Viết, Nói cho một khóa. Các đề theo dạng và đề mini VSTEP, APTIS app tự tách từ đề thi thử, bạn sửa ở đề thi thử gốc.', [
          I('Chọn khóa và kỹ năng', 'Đề xếp theo khóa rồi theo kỹ năng. Bấm một đề để sửa.', 'st-tree'),
          I('Thông tin đề', 'Tên, trình độ, thời gian, Kỳ thi, Thuộc khóa. Mã đề dùng để lưu kết quả, hạn chế đổi.', 'st-meta'),
          I('Các câu của đề', 'Dưới bài đọc là các câu của đề. Bạn bấm vào số để sửa câu, kéo để đổi thứ tự, bấm ô + để thêm. Đề nghe cần có lời đọc hoặc link mp3.', '2|st-strip'),
          I('Nhập nhiều câu', 'Dán cả bộ câu hỏi từ Word hoặc Excel, app tự tách câu, phương án và đáp án.', '2|st-import'),
          I('Xem trước', 'Thử bấm giờ và chấm điểm như học viên.', '1|st-pv')
        ], '', '#/soan/luyen-tap/mixed/0/0'),
      P(Q, 'Soạn nội dung', 'de-thi-thu', 'Soạn đề thi thử',
        'Khi thêm đề thi thử đủ kỹ năng.', [
          I('Các đề', 'Đề được xếp theo khóa. Bạn bấm Thêm đề rồi chọn dạng VSTEP, A2 hoặc APTIS, hoặc nhân bản một đề có sẵn.', 'st-tree'),
          I('Thông tin đề', 'Tên, số thứ tự, chủ đề, Kỳ thi, Thuộc khóa.', 'st-meta'),
          I('Kỹ năng của đề', 'Bạn bấm vào một kỹ năng để soạn phần, bài và câu. Bài đọc, bài nghe chỉ cần soạn một lần cho các câu hỏi đi kèm. Số đỏ là số lỗi còn lại.', 'st-skills'),
          I('Kiểm tra lỗi', 'Nút này đếm lỗi của cả đề để bạn không bỏ sót câu nào. Khi hết lỗi, bạn mới xuất bản được.', 'st-errs')
        ], '', '#/soan/thi-thu/0'),
      P(Q, 'Soạn nội dung', 'sua-tren-app', 'Sửa ngay trên app học viên',
        'Khi đang xem app và thấy chỗ cần sửa, không muốn đi tìm trong trang quản trị.', [
          I('Bật Sửa trực tiếp', 'Bạn mở app trên máy này, bấm bánh răng Quản trị ở thanh trên cùng rồi bật Sửa trực tiếp tại giao diện.', '1|css:[data-admtog]'),
          I('Chọn chỗ để sửa, Sửa trang này', 'Trang nào cũng có nút Chọn chỗ để sửa. Bạn bấm nút này rồi bấm vào chữ hoặc ảnh cần sửa. Những trang có mục soạn riêng còn có thêm nút Sửa trang này.', '1|css:#adm-fab'),
          I('Sửa trong ngăn', 'Bạn sửa tới đâu, trang học viên đổi tới đó. Khi bạn bấm vào chữ trên trang, ngăn soạn mở đúng ô đó. Khi bạn bấm vào ô, trang tô sáng đúng chỗ đó. Mọi thay đổi vẫn là bản nháp cho tới khi bạn xuất bản.', '2|css:#adm-drawer')
        ], 'Ở trang có tour, nút Thêm bước tour cho chỉ vào một chỗ trên trang để thêm bước hướng dẫn.', ''),
      P(Q, 'Soạn nội dung', 'thong-tin-khoa', 'Sửa thông tin khóa, giới thiệu khóa',
        'Khi đổi tên khóa, ảnh bìa, mô tả, phần dành cho ai, học xong làm được gì.', [
          I('Các khóa', 'Mỗi khóa có một thẻ, ghi số bài đã có nội dung và số đề. Bạn bấm vào thẻ để mở trang riêng của khóa, hoặc bấm Soạn bài học để vào thẳng trình soạn.', 'course-list'),
          I('Thêm, xếp lại khóa', 'Mở bảng các khóa để thêm khóa mới hoặc đổi thứ tự.', 'text:Thêm hoặc xếp lại khóa'),
          I('Trang riêng của khóa', 'Trang của khóa có bốn thẻ là Bài học, Trang giới thiệu, Đề của khóa và Thông tin. Giá gói tháng được đặt ở Bán hàng › Trang chọn lộ trình.', '')
        ], 'Lưu xong mở app để xem trước rồi mới xuất bản.', '#/khoa-hoc'),
      P(Q, 'Soạn nội dung', 'sua-module', 'Sửa nội dung và giá một module',
        'Khi thêm topic, bài chép, bài nói, câu mẫu, hoặc đổi giá, số bài dùng thử của một module.', [
          I('Các module', 'Mỗi module có một thẻ, ghi giá, số bài dùng thử và số bài đang có. Bạn bấm vào để mở trang riêng của module.', 'mod-list'),
          I('Trang riêng của module', 'Các thẻ đầu là nội dung của module. Thẻ Thông tin & giá có tên, mô tả, giá và số bài dùng thử.', '')
        ], 'Giảm khi mua từ 2 module và giá cả bộ sửa ở Bán hàng › Bảng giá › thẻ Module.', '#/module'),

      P(Q, 'Bán hàng', 'doi-gia', 'Đổi giá gói học',
        'Giá của từng số tháng nằm trong một bảng ở Bán hàng › Trang chọn lộ trình. Bạn gõ số mới vào ô là được.', [
          I('Giá gói app', 'Mỗi dòng một số tháng, mỗi cột một học phí. VSTEP và APTIS chung một cột; nhóm này sửa ở ô Kỳ thi chung một học phí.', 'css:tr:has([data-p=\'GOAL:["mTable","VSTEP",0]\'])'),
          I('Giá App kèm Mentor', 'Bảng nằm ngay dưới bảng giá gói app. Giá trọn gói app và Mentor cùng số tháng. Mốc nào để 0 thì app không bán mốc đó.', ''),
          I('Giá Mentor, module', 'Bạn sửa ở Bán hàng › Bảng giá, thẻ Mentor và thẻ Module. Giá của từng module được sửa ở trang của module đó.', '')
        ], 'Sau khi lưu, mở app xem trang thanh toán rồi xuất bản.', '#/chon-lo-trinh'),
      P(Q, 'Bán hàng', 'ma-gioi-thieu', 'Tạo mã giới thiệu',
        'Khi chạy ưu đãi hoặc cho học viên nội bộ.', [
          I('Các mã', 'Giảm % tính trên tổng đơn (100 là miễn phí), Giảm thêm là số tiền trừ thêm. Hạn dùng được viết theo dạng năm-tháng-ngày.', 'ed-row'),
          I('Tạo mã mới', 'Bấm Thêm, điền mã, mức giảm, bật Đang nhận mã.', 'ed-add')
        ], 'Muốn ngừng một mã, bạn chỉ cần tắt, không nên xóa để sau này còn tra được đơn cũ.', '#/ma-gioi-thieu'),
      P(Q, 'Bán hàng', 'uu-dai', 'Gợi ý và thẻ nâng lên Trọn bộ (cách bán cũ)',
        'Mục này chỉ dùng khi tắt Bán theo tháng. Bạn mời học viên có khóa lẻ nâng lên Trọn bộ với phần chênh lệch, và gợi ý khóa nên học.', [
          I('Giảm thêm', 'Đây là số tiền giảm thêm khi học viên nâng cấp trong thời hạn. Nếu điền 0, học viên không được giảm thêm và thẻ không có đồng hồ.', 'css:.qtr-f:has([data-p=\'UPSELL:["off"]\'])'),
          I('Đồng hồ đếm ngược', 'Đây là số giờ của phần giảm thêm, tính từ lần đầu học viên thấy thẻ. Bạn cũng có thể đặt một ngày kết thúc chung.', 'css:.qtr-f:has([data-p=\'UPSELL:["hours"]\'])'),
          I('Khóa gợi ý', 'Nếu để trống, app tự gợi ý theo lộ trình. Muốn tự chọn, bạn điền mã khóa.', 'css:.qtr-f:has([data-p=\'UPSELL:["reco"]\'])')
        ], 'Tắt Đang mời nâng cấp để tạm ẩn thẻ.', '#/uu-dai-khoa-them'),
      P(Q, 'Bán hàng', 'tai-khoan-nhan-tien', 'Cài tài khoản nhận tiền',
        'Trước khi mở bán thật.', [
          I('Cho học viên tự mua trên app', 'Tắt thì mọi nút mua thành nút Liên hệ tư vấn viên, giỏ hàng và màn thanh toán được ẩn. Học viên đóng tiền xong, bạn mở khóa ở Đơn chuyển khoản › Cấp khóa. Bật lại thì các màn mua hiện như cũ.', 'css:.qtr-f:has([data-p=\'PAYMENT:["buyOn"]\'])'),
          I('Tài khoản nhận tiền', 'Khi bạn điền đủ ngân hàng, số tài khoản và chủ tài khoản, app tự tạo mã VietQR có sẵn số tiền và nội dung.', 'css:.qtr-f:has([data-p=\'PAYMENT:["bankName"]\'])'),
          I('Nội dung chuyển khoản', 'Tiền tố trước mã đơn để kế toán đối soát.', 'css:.qtr-f:has([data-p=\'PAYMENT:["refPrefix"]\'])'),
          I('Cách thanh toán', 'Tắt Đang dùng để ẩn một cách, mũi tên để đổi thứ tự.', 'css:.qtr-tbl-wrap[data-key="PAYMENT"]')
        ], 'Lưu, xuất bản, rồi thử một đơn trên app.', '#/thanh-toan'),

      P(Q, 'Học viên và kỳ thi', 'phan-anh', 'Xử lý phản ánh của học viên',
        'Mỗi ngày, khi menu Phản ánh có số đỏ.', [
          I('Lọc theo trạng thái', 'Mặc định hiện phản ánh Mới.', 'rp-filter'),
          I('Bảng phản ánh', 'Mỗi dòng ghi chỗ học viên gặp lỗi và lời mô tả. Nút Sửa câu này mở đúng câu đó trong trình soạn.', 'rp-table'),
          I('Đổi trạng thái', 'Sửa xong, bạn chọn Đã sửa, hoặc bấm Đã sửa ở lời phản ánh ghim đầu trình soạn. Trạng thái dùng chung cho mọi máy quản trị. Nếu phản ánh không đúng, bạn chọn Bỏ qua.', 'css:.qtr-tbl select, td select')
        ], 'Nhớ xuất bản để học viên thấy bản đã sửa.', '#/phan-anh'),
      P(Q, 'Học viên và kỳ thi', 'ho-so-thi', 'Xử lý đăng ký thi',
        'Khi học viên gửi thông tin thi (menu có số đỏ).', [
          I('Đăng ký theo trạng thái', 'Mục Đang xử lý có mọi đăng ký chưa xong, đăng ký gấp nằm trên cùng.', 'er-filter'),
          I('Đơn vị tổ chức thi', 'Danh bạ có link lịch thi của từng nơi để bạn tra. Học viên không thấy.', 'er-links'),
          I('Mở', 'Bạn xem thông tin, gọi hoặc nhắn Zalo, rồi ghi nơi thi, ngày thi và lời nhắn cho học viên.', 'css:[data-pgl=examregs] td.act')
        ], 'Tìm được lịch thì chọn Chờ học viên chốt lịch. Học viên bấm đồng ý trong app thì bạn đăng ký với đơn vị thi rồi chuyển sang Đã đăng ký thi. Cần học viên sửa thông tin thì chọn Cần bổ sung.', '#/ho-so-thi'),
      P(Q, 'Học viên và kỳ thi', 'mentor-dang-truc', 'Mentor đang trực: theo dõi, mời ra và khóa',
        'Bạn dùng trang này để theo dõi các phòng trong ca trực. Mentor tự gặp học viên ở Cổng Mentor.', [
          I('Máy chủ và Zoom', 'Phần này tự mở khi chưa nối máy chủ, sai mật khẩu hoặc mất mạng. Bạn nhập mật khẩu máy chủ một lần trên máy này. Nếu một phòng chưa có Zoom, bạn bấm Nối phòng Zoom.', 'mq-server'),
          I('Số người chờ', 'Số học viên đang chờ và số tin nhắn hỏi Mentor chưa trả lời.', 'mq-sum'),
          I('Các phòng', 'Mỗi phòng một dòng: Mentor nào đang trực và đang làm gì (đang gặp, đang mời học viên, tạm nghỉ). Mentor làm sai quy định thì bấm Mời ra và khóa: Mentor rời phòng ngay, học viên đang gặp về đầu hàng chờ và giữ thời gian còn lại, tài khoản chuyển Tạm khóa.', 'mq-rooms'),
          I('Lượt đã gặp và cộng bù', 'Mỗi ngày, lượt vào phòng đầu tiên trừ 1 ngày Mentor. Nếu có sai sót, bạn bấm Cộng bù, ghi lý do và tên người cộng.', 'mq-turns')
        ], 'Muốn mở lại cho Mentor đã bị khóa, bạn vào thẻ Tài khoản và bật Đang dùng. Nếu nghi lộ mã, bạn tạo mã mới. Giờ trực, phòng, thời gian mỗi lượt sửa ở thẻ Khung giờ & phòng.', '#/hang-cho-mentor'),
      P(Q, 'Học viên và kỳ thi', 'hang-cho-mentor', 'Cổng Mentor: Điều hành buổi (việc của Mentor)',
        'Phần này giúp bạn hướng dẫn Mentor mới. Trong một ca trực, Mentor làm mọi việc trên cùng một trang, gồm gọi video, xem hàng chờ và hồ sơ học viên.', [
          I('Vào trực', 'Bạn bấm Vào trực, app sẽ xếp bạn vào phòng còn trống và bật âm thanh để gọi bạn. Khi chưa có học viên, bạn cứ để trang mở. Nếu bạn đóng trang, máy ngủ hoặc mất mạng quá 3 phút, ca trực tự kết thúc và người đang chờ được chuyển sang Mentor khác hoặc sang tin nhắn hỏi.', 'mqh-shift'),
          I('Hết giờ trực', 'Khi còn 10 phút, app báo trước cho bạn. Nếu hết giờ mà vẫn có người chờ, bạn có thể tiếp nốt hoặc bấm Kết thúc ca. App hỏi lại và cho biết còn bao nhiêu người chờ. Nếu phòng không có ai trong 5 phút, app đếm ngược khoảng 60 giây rồi tự kết thúc ca. Muốn ở lại, bạn bấm Vẫn trực. Số phút này được sửa ở Mentor › Khung giờ & phòng.', 'mqh-shift'),
          I('Các phòng', 'Mỗi dòng cho biết phòng nào đang có Mentor trực.', 'mqh-rooms'),
          I('Thanh điều khiển', 'Ở đây có tên phòng, tình trạng kết nối, đồng hồ của lượt và các nút điều khiển. Khi gặp xong một học viên, bạn bấm Xong lượt, mời tiếp. Nếu cần nghỉ, bạn bấm Xong lượt, tạm nghỉ 30s, hết 30 giây app tự mời người kế tiếp. Đồng hồ chỉ chạy khi cả bạn và học viên cùng ở trong phòng.', '2|mqh-room'),
          I('Phòng Mentor ngay trong trang', 'Khi có học viên vào hàng, app gọi bạn, đổ chuông và tự mở phòng ngay trong trang. App chỉ gọi học viên sau khi phòng đã mở xong, nên thời gian chờ không tính vào lượt. Nếu có người lạ vào phòng, app cảnh báo và mời ra sau 20 giây. Nếu đó đúng là học viên của bạn, bạn bấm Đúng học viên. Khi trình duyệt tắt tiếng, bạn bấm Bật âm thanh.', '2|mqh-zoom'),
          I('Hàng chờ và Hôm nay', 'Dải Hàng chờ ngay trên video cho biết số người chờ, người kế tiếp và số phút đã chờ. Nhãn vàng báo có tin nhắn hỏi đang chờ bạn trả lời. Cột bên phải có danh sách chờ đầy đủ, hồ sơ học viên và thẻ Hôm nay. Trong thẻ Hôm nay, bạn bấm vào một tên để xem lại hồ sơ, sửa ghi chú hoặc giao bài.', '2|mqh-next'),
          I('Hồ sơ học viên', 'Phần này chỉ để đọc, có câu hỏi học viên gửi, khóa đang học, tiến độ, điểm 3 bài gần nhất, dạng câu còn yếu và tối đa 3 lượt gặp trước.', '2|mqh-student'),
          I('Ghi chú lượt', 'Ở dưới video, bạn chấm mức hiểu bài, viết ghi chú riêng (chỉ Mentor thấy) và lời dặn cho học viên. Bạn cũng giao bài luyện và gửi tài liệu ở đây. Ghi chú của lượt đang gặp được tự lưu, còn bài luyện chỉ được gửi khi bạn bấm Giao bài. Nếu đầu thẻ có màu xanh dương và nút Về, bạn đang ghi cho một lượt cũ.', '2|mqh-note'),
          I('Toàn bộ hàng chờ', 'Danh sách xếp theo giờ vào hàng, kèm câu hỏi, file và phòng học viên chọn.', 'mq-wait'),
          I('Lượt đã gặp gần đây', 'Các lượt vừa gặp và lượt lỡ. Cộng bù do quản trị làm ở Mentor › Đang trực.', 'mq-turns'),
          I('Tin nhắn hỏi Mentor', 'Đây là câu hỏi học viên gửi ngoài giờ hoặc gửi từ nút Hỏi Mentor câu này trong bài. Bạn trả lời bằng tin nhắn, học viên xem ở trang Hỏi Mentor.', 'mq-asks')
        ], 'Nếu học viên rớt mạng hoặc đổi máy, chỗ và thời gian còn lại vẫn được giữ. Nếu Mentor rớt mạng quá 3 phút, học viên trở về đầu hàng chờ. Giờ trực, phòng và thời gian mỗi lượt được sửa ở Mentor › Khung giờ & phòng.', ''),
      P(Q, 'Học viên và kỳ thi', 'mentor-phan-ca', 'Tài khoản Mentor: mã vào Cổng Mentor',
        'Khi có Mentor mới hoặc Mentor quên mã. Mentor làm việc ở Cổng Mentor (mentor.html), không vào trang quản trị.', [
          I('Link Cổng Mentor', 'Bạn chép link này gửi cho Mentor. Mentor đăng nhập bằng mã riêng và chỉ thấy các trang phục vụ việc gặp học viên, không thấy mật khẩu hay phần cài đặt.', 'mt-link'),
          I('Danh sách Mentor', 'Mỗi Mentor có một thẻ với tên học viên nhìn thấy. Khi Mentor nghỉ, bạn chọn Tạm khóa. Muốn mở lại, bạn bật Đang dùng.', 'mt-list'),
          I('Tạo mã đăng nhập', 'Khi bạn bấm Tạo mã, app hiện mã và link để gửi cho Mentor. Bạn không xem lại mã được về sau. Nếu Mentor quên, bạn tạo mã mới và mã cũ sẽ ngừng dùng được ngay. Mentor nhập lại mã ở mỗi ca trực.', 'mt-code'),
          I('Mã dùng thử', 'Mã này (mặc định là mentor-12345) hiện ở dưới khung đăng nhập Cổng Mentor để người xem thử vào được. Khi chạy thật, bạn nhớ xóa mã này rồi bấm Lưu.', 'mt-demo')
        ], 'Bạn không cần phân ca. Đến giờ, Mentor bấm Vào trực và được xếp vào phòng trống. Trước khi lưu danh sách, bạn nhập mật khẩu quản trị Mentor ở thẻ Đang trực.', '#/mentor-phan-ca'),
      P(Q, 'Học viên và kỳ thi', 'su-co-mentor', 'Xử lý sự cố Mentor báo',
        'Khi menu Sự cố Mentor báo (nhóm Việc cần xử lý) có số đỏ.', [
          I('Sự cố chưa xử lý', 'Mentor báo các sự cố như video lỗi, mạng yếu hay học viên vào nhầm phòng. Xử lý xong, bạn bấm Đã xử lý. Các sự cố đã xử lý nằm ở cuối trang.', 'mt-issues')
        ], '', '#/su-co-mentor'),
      P(Q, 'Học viên và kỳ thi', 'cai-dat-mentor', 'Cài đặt Hỏi Mentor và chữ trên trang',
        'Khi đổi giờ trực, ngày trực, số câu hỏi thử, hạn dùng ngày Mentor hoặc bất kỳ chữ nào học viên thấy ở Hỏi Mentor.', [
          I('Các ô cài đặt', 'Chữ trên nút Hỏi Mentor câu này (qBtn), gợi ý trong ô hỏi nhanh (qPh), lời mời mua gói (qBuy), số câu hỏi thử cho người chưa có gói trả phí, tính cả Hỏi thêm (freeAsks), hạn dùng ngày Mentor tính theo tháng (validMonths), thời lượng lượt, số giây chờ, số lần gọi.', 'mq-cfg'),
          I('Ngày trực', 'Tích các ngày có Mentor trực, bỏ tích hết là trực mọi ngày.', 'mq-days'),
          I('Nhận lượt cuối', 'Với ô lastMins, khi gần hết giờ trực, app chỉ nhận thêm người nếu còn đủ số phút này để gặp (mặc định là 5 phút). Người tới sau được mời quay lại giờ kế tiếp hoặc nhắn câu hỏi. Ô histPer là số mục mỗi trang trong lịch sử của học viên.', 'mq-text'),
          I('Chữ trên trang Hỏi Mentor', 'Bạn bấm để mở. Mỗi dòng có nhãn cho biết chữ hiện ở đâu. Bạn giữ nguyên {n}, {time}, {room} vì app tự điền.', 'mq-text')
        ], 'Sửa xong bấm Lưu rồi Xuất bản như nội dung khác. Đang ở app, bật Sửa trực tiếp tại giao diện rồi bấm Sửa trên hộp hỏi cũng mở đúng mục này.', '#/khung-gio-mentor'),
      P(Q, 'Học viên và kỳ thi', 'cau-nen-sua', 'Tìm câu nên sửa',
        'Mỗi tuần, bạn xem những câu học viên làm lâu bất thường hoặc hay sai để sửa cho rõ hơn.', [
          I('Bảng câu nên xem lại', 'Mỗi dòng kèm Nhận xét gợi ý nên sửa gì; bấm Sửa nội dung để mở đúng câu.', 'css:.qtr-card table, table'),
          I('Số liệu mẫu', 'Chưa đủ số liệu thật thì bảng dùng số liệu mẫu và có nhãn ghi rõ.', '')
        ], '', '#/noi-dung-can-xem-lai'),

      P(Q, 'Cài đặt', 'quy-tac-hoc', 'Đổi quy tắc học, tài khoản mẫu',
        'Khi muốn học dễ hoặc khó hơn, hoặc trước khi dùng thật.', [
          I('Mốc mở khóa', '% đúng để mở phần sau, bài sau.', 'css:.qtr-f:has([data-p=\'RULES:["unlockPct"]\'])'),
          I('Tài khoản mẫu', 'Bật tắt ở Cài đặt › Tài khoản mẫu. Tài khoản demo tự chọn khóa đang sở hữu ngay sau khi đăng nhập (đổi trong Hồ sơ). Tắt khi dùng thật để học viên không thấy dữ liệu demo.', '')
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
          I('Tải bản sao lưu', 'File .json chứa mọi nội dung bạn đã sửa.', 'pub-backup'),
          I('Lịch sử thay đổi', '50 lần lưu gần nhất trên trình duyệt này.', 'm-history')
        ], 'Nhập từ file sao lưu đưa nội dung vào bản nháp để xem lại trước khi xuất bản.', '#/xuat-ban')
  ];
})(window.App);
