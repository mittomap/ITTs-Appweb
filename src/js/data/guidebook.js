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
      { id: H, name: 'Sổ tay học viên', who: 'Cho học viên: học ở đâu, bấm vào đâu, app tính điểm thế nào',
        intro: 'Ảnh chụp thật từng màn hình, số đỏ chỉ chỗ, lời giải thích ngay dưới ảnh. Mới dùng app thì đọc chương 1 và 2.' },
      { id: Q, name: 'Sổ tay quản trị', who: 'Cho người quản lý, nhân sự soạn nội dung và chăm sóc học viên',
        intro: 'Chương 1 giúp làm quen trang quản trị và hiểu một thay đổi đi tới học viên thế nào (lưu nháp, xem trước, xuất bản). Các chương sau là những việc hay làm, mỗi việc một trang: khi nào cần, bấm vào đâu theo đúng thứ tự số trên ảnh. Trang quản trị cũng có nút Hướng dẫn ở thanh trên cùng để được dẫn từng bước ngay trên trang.' }
  ];
  A.GUIDEBOOK = [
      /* ============ SỔ TAY HỌC VIÊN ============ */
      P(H, 'Bắt đầu', 'hoc-thu-dang-nhap', 'Tư vấn lộ trình, trải nghiệm và tạo tài khoản',
        'Chưa đăng nhập, app có khung riêng với ba mục trên thanh trên (điện thoại: thanh dưới): Tư vấn lộ trình, Trải nghiệm và Học phí. Vừa mở app, bé đồng hành chào bạn và mời làm thử một câu thật. Tư vấn lộ trình hỏi từng câu một để biết bạn cần học gì, trình độ hiện tại và lộ trình hợp với bạn. Trải nghiệm cho bạn học thử thật trước khi mua. Tạo tài khoản miễn phí để lưu lộ trình và tiến độ.', [
          I('Làm thử một câu với bé', 'Màn đầu có một câu thật trong Buổi 1 của kỳ thi bạn chọn. Trả lời xong, bé phản hồi theo tính cách của mình, rồi mời bạn Học thử Buổi 1 hoặc Tìm lộ trình. Chọn bé khác thì cả màn đổi màu và giọng nói.', 'css:.gx-ocard'),
          I('Mỗi màn một câu', 'Bạn trả lời 5 câu: thi gì, cần đạt mức nào, cần chứng chỉ trong bao lâu, trình độ hiện tại và mỗi ngày học được bao lâu. Câu đã trả lời hiện thành nút nhỏ phía trên, bấm vào để sửa. Máy tính có cột bên phải cho thấy lộ trình hình thành dần. Nút Quay lại của trình duyệt lùi một câu.', '2|css:.gx-qcol'),
          I('Chưa chắc trình độ? Làm bài 10 câu', 'Ở câu trình độ, bấm Làm bài 10 câu. Bài chạy ngay tại chỗ, từng câu một, đề lấy ngẫu nhiên và không lặp đề bạn đã làm. Xong bài, app tự điền trình độ ước lượng.', '2|css:.gx-test'),
          I('Lộ trình của bạn', 'Màn kết quả cho biết tổng số tuần, từng chặng mất khoảng bao lâu và có kịp ngày bạn cần không. Bên cạnh là nút Học thử Buổi 1 của chặng đầu và thanh trượt chọn số tháng học, giá hiện ngay bên dưới.', '3|css:.gx-res'),
          I('Trải nghiệm', 'Mục Trải nghiệm mở bằng một câu học thật có bé phản hồi, rồi tới Buổi 1 của từng chặng, đề luyện, thi thử và các module thử ngay trong thẻ.', '4|css:.gx-thero'),
          I('Đăng nhập', 'Nút trên cùng bên phải. Đã có tài khoản thì đăng nhập bằng số điện thoại và mật khẩu. Lộ trình đã tìm hiện ở đầu Trang chủ sau khi đăng nhập.', 'css:.chip-login'),
          I('Đăng nhập hoặc tạo tài khoản', 'Chuyển giữa hai thẻ để đăng nhập hoặc tạo tài khoản mới bằng họ tên, số điện thoại và mật khẩu.', '5|css:.lg-seg')
        ], 'Câu trả lời lưu trên máy của bạn. Lần sau mở app, bạn làm tiếp đúng câu đang dở hoặc xem lại lộ trình.', '#/'),
      P(H, 'Bắt đầu', 'chon-be', 'Chọn bé học cùng bạn',
        'Lần đầu mở app, bạn chọn một bé đồng hành. Bé nhắc bài, chúc mừng khi làm đúng, động viên khi sai, và đổi màu nhấn của cả app theo màu của bé.', [
          I('Ba bé, ba tính cách', 'Bé Cam nhây, hay đùa cho đỡ căng thẳng. Bé Đào ngọt ngào, khen từng tiến bộ nhỏ. Bé Dâu đanh đá, nói thẳng và nhắc liền khi bạn lười.', 'box:Bé Đào'),
          I('Bấm để nghe bé tự giới thiệu', 'Bấm vào một bé để đọc câu bé tự giới thiệu và xem màu của bé trên app, chưa cần chốt ngay.', 'text:Chọn Cam đi'),
          I('Chốt lựa chọn', 'Bấm nút Chọn ở cuối thẻ. Muốn xem app trước thì bấm Để sau, app tạm chọn Bé Cam.', 'text:Chọn Bé Cam'),
          I('Đổi bé bất cứ lúc nào', 'Ở Trang chủ có ô chọn bé ngay cạnh lời chào: bấm bé khác là đổi luôn, tiến độ học không bị ảnh hưởng.', '2|buddy')
        ], 'Bé chỉ là bạn đồng hành, đổi bé không làm mất tiến độ, XP hay danh hiệu.', '#/'),
      P(H, 'Bắt đầu', 'trang-chu', 'Trang chủ: mở app là biết hôm nay học gì',
        'Mỗi ngày chỉ cần mở Trang chủ: app nhắc buổi đang học, việc hôm nay, còn bao nhiêu ngày tới ngày thi và khả năng đậu mục tiêu.', [
          I('Học tiếp', 'Nút lớn nhất trang: bấm là vào đúng buổi, đúng phần bạn đang học dở.', 'resume'),
          I('Dòng Mentor', 'Báo Mentor đang trực (chấm xanh, dòng lên ngay dưới lời chào) hay mấy giờ mở lại (dòng nằm dưới Lộ trình hôm nay). Bấm để vào hàng chờ gặp Mentor hoặc nhắn câu hỏi. Gói Mentor đã hết thì dòng này dẫn tới các gói Mentor; chưa có gói thì cho biết bạn còn mấy câu hỏi thử.', 'home-mentor'),
          I('Đếm ngược ngày thi', 'Số ngày còn lại tới ngày thi bạn đã đặt. Chưa đặt ngày thi thì ô này mời bạn đặt để app chia lộ trình.', 'text:ngày đến'),
          I('Việc hôm nay', 'App chia sẵn việc từng ngày tới ngày thi. Bấm Làm ở từng việc, làm xong được đánh dấu. Xem cả lộ trình để thấy các ngày tới.', 'today'),
          I('Nhà tiên tri', 'Bé đoán tỷ lệ bạn đậu mục tiêu từ điểm làm đề, tiến độ khóa và độ đều đặn. Bấm Dựa vào gì? để xem từng phần.', 'odds'),
          I('Chọn bé đồng hành', 'Đổi bé học cùng ngay tại đây. Màu nút và mục đang chọn của app đổi theo màu bé.', 'buddy'),
          I('Menu các khu', 'Khóa học, Luyện tập, Thi thử, Module khác, Đăng ký thi, Tiến độ, Hồ sơ và Sổ tay hướng dẫn này.', 'nav'),
          I('Chuỗi ngày và XP', 'Ngọn lửa là số ngày học liền nhau, tia sét là tổng XP. Bấm vào để xem lịch chuỗi và XP từng ngày.', 'stats'),
          I('Nút dấu hỏi', 'Trang nào cũng có. Bấm để xem lại hướng dẫn của trang, mở Sổ tay này, hoặc nhắn, gọi trung tâm.', 'help'),
          I('Hỏi bé', 'Thắc mắc về khóa học, học phí, cách dùng app thì bấm bé ở góc dưới.', 'tutor')
        ], 'Bận quá thì ít nhất làm Luyện nhanh 5 phút để giữ chuỗi ngày học.', '#/'),
      P(H, 'Bắt đầu', 'chuoi-ngay', 'Chuỗi ngày học, XP và lượt giữ chuỗi',
        'Học mỗi ngày giữ được chuỗi, làm đúng nhận XP. Bấm ngọn lửa ở thanh trên cùng để xem lịch chuỗi.', [
          I('Chuỗi hiện tại', 'Số ngày học liền nhau tính tới hôm nay, kèm chuỗi dài nhất và số ngày đã học trong tháng.', 'text:hiện tại'),
          I('Lịch tháng', 'Ngày có học được tô màu. Bấm mũi tên để xem tháng trước.', 'css:.dlg-streak table, .dlg-streak [class*=cal]'),
          I('Bảo vệ chuỗi', 'Lượt giữ chuỗi tự dùng khi bạn lỡ một ngày, chuỗi không bị về 0.', 'text:Bảo vệ chuỗi'),
          I('Chia sẻ', 'Tạo ảnh chuỗi ngày để khoe với bạn bè.', 'text:Chia sẻ')
        ], 'Một ngày được tính là có học khi bạn làm xong ít nhất một hoạt động có chấm điểm, Luyện nhanh 5 phút là cách nhanh nhất.', '#/'),
      P(H, 'Bắt đầu', 'tren-dien-thoai', 'Dùng app trên điện thoại',
        'Trên điện thoại, menu chuyển xuống thanh dưới cùng, các nút nhỏ gom lên thanh trên. Mọi tính năng vẫn đủ như trên máy tính.', [
          I('Thanh dưới cùng', 'Trang chủ, Khóa học, Luyện tập, Thi thử (và Mentor khi bạn có gói). Chạm Thêm để mở Module, Đăng ký thi, Tiến độ, Sổ tay hướng dẫn.', 'nav'),
          I('Chuỗi ngày và XP', 'Chạm để xem lịch chuỗi và XP.', 'stats'),
          I('Giỏ hàng', 'Khóa đã chọn mua nằm ở đây, thanh toán một lần cho nhiều khóa.', 'cart'),
          I('Nút dấu hỏi', 'Xem lại hướng dẫn của trang, mở Sổ tay, nhắn hoặc gọi trung tâm.', 'help'),
          I('Hồ sơ', 'Mục tiêu, thời hạn khóa, đơn hàng, đổi mật khẩu, danh hiệu và cài đặt nằm trong này.', 'profile')
        ], 'Nên dùng tai nghe khi làm bài nghe và cho phép micro khi luyện nói.', '#/'),

      P(H, 'Khóa học và buổi học', 'khoa-hoc', 'Trang Khóa học: mục tiêu của bạn và chọn lộ trình',
        'Trang có hai tab: Mục tiêu của tôi (lộ trình bạn đang học, kèm tiến độ và hạn) và Tư vấn đạt mục tiêu. Bạn không cần biết có bao nhiêu khóa: chỉ cần trả lời đầu ra, ngày thi, giờ học mỗi ngày, app gợi ý lộ trình, số tháng học và cho biết khả năng đạt.', [
          I('Hai tab', 'Mục tiêu của tôi chỉ hiện khi bạn đã có khóa. Chưa có khóa thì trang mở thẳng vào Tư vấn đạt mục tiêu.', 'ctabs'),
          I('Mục tiêu của bạn', 'Mỗi kỳ thi một thẻ: đầu ra bạn đang học, hạn dùng, số buổi cả lộ trình, tiến độ, buổi nên học tiếp và các chặng đã có (bấm để xem từng chặng). Bấm Học tiếp để vào bài.', 'owned'),
          I('Gia hạn, nâng đầu ra', 'Gia hạn thêm tháng cộng tháng vào hạn cả lộ trình, mua càng nhiều tháng càng rẻ. Nâng đầu ra mở trang chọn lộ trình cho đầu ra cao hơn.', 'goal-more'),
          I('Tư vấn đạt mục tiêu', 'Trả lời vài câu: kỳ thi, đầu ra, trình độ (tự chọn, hoặc làm bài kiểm tra đầu vào ngay trong trang: máy tính ở khung bên phải, điện thoại ngay dưới câu hỏi; mỗi lần một đề ngẫu nhiên), ngày thi, giờ học tối đa mỗi ngày, nhịp học, cách học. App tính số giờ, số tuần, khả năng đạt và gói nên chọn.', '2|goalplan'),
          I('Tăng khả năng đạt', 'Thêm Mentor, chấm Mock test... thì khả năng đạt tăng và thời gian rút ngắn. Tích hay bỏ tùy bạn, số tiền và thời gian đổi theo. Khóa bạn đã có không tính tiền lại.', '2|text:Cách tăng khả năng đạt'),
          I('Gói học, Mua theo gợi ý', 'Cuối phần gợi ý là gói học và tổng tiền. Nút Mua theo gợi ý đưa bạn tới trang thanh toán với đủ khóa, gói và phần thêm đã chọn; đã có đủ khóa thì nút là Vào học. Muốn hỏi trước thì bấm Được tư vấn trước.', '2|text:Gói học'),
          I('Thông tin từng khóa', 'Muốn xem kỹ một khóa (nội dung, số buổi, đầu ra) thì mở danh sách này rồi bấm tên khóa.', '3|cindex')
        ], 'Chưa rõ trình độ? Bấm Làm bài kiểm tra ở câu Bây giờ bạn đang ở đâu.', '#/khoa-hoc'),
      P(H, 'Khóa học và buổi học', 'mot-khoa', 'Trang một khóa: các buổi học',
        'Trang khóa cho thấy toàn bộ buổi, buổi nào đã đạt, buổi nào đang học, buổi nào chưa tới lượt.', [
          I('Đầu ra và tiến độ', 'Trình độ đạt được khi học xong khóa và phần trăm khóa đã hoàn thành.', 'text:hoàn thành'),
          I('Các tab thông tin', 'Bài học là danh sách buổi. Thông tin khóa, Cấu trúc đề, Thang điểm giải thích mục tiêu và cách chấm điểm.', 'course-tabs'),
          I('Sổ câu sai của khóa', 'Mọi câu làm sai trong các buổi của khóa gom ở đây, số đỏ là số câu còn sai.', 'wrongbook'),
          I('Buổi đã đạt', 'Dấu tích xanh: đã đạt mốc. Bấm Ôn lại khi muốn làm lại.', 'css:.sess-row:has(.sess.passed)'),
          I('Buổi đang học', 'Viền màu, vòng phần trăm cho biết đã làm được bao nhiêu. Bấm Học tiếp.', 'css:.sess-row:has(.sess.doing)'),
          I('Buổi chưa tới lượt', 'Ổ khóa nghĩa là app gợi ý học buổi trước trước. Bạn vẫn mở được bằng nút Mở Buổi.', 'text:Mở Buổi 5'),
          I('Sổ từ vựng, Sổ ngữ pháp', 'Mở nhanh từ mới và ngữ pháp của từng buổi để ôn mà không cần vào bài.', 'text:Sổ từ vựng')
        ], 'Mỗi buổi khoảng 45 phút. Chia buổi làm hai lần cũng được, app nhớ chỗ bạn đang làm.', '#/khoa-hoc/vstep-b1'),
      P(H, 'Khóa học và buổi học', 'mo-truoc', 'Học trước buổi chưa tới lượt',
        'App gợi ý học lần lượt, đúng từ {pct}% mới sang buổi sau. Khóa đã mua thì buổi nào cũng mở được, bé chỉ hỏi lại một câu cho chắc.', [
          I('Lời khuyên của bé', 'Bé nhắc buổi nên học trước và mốc đúng gợi ý.', 'text:khuyên học xong'),
          I('Mở buổi này', 'Mở riêng buổi bạn chọn, các buổi khác giữ nguyên.', 'css:.dlg-skip .btn.b-r, .dlg-skip button:last-child'),
          I('Học buổi trước', 'Quay về buổi bé gợi ý.', 'text:Học Buổi 4 trước'),
          I('Mở toàn bộ khóa', 'Mở hết buổi và phần, không hỏi lại nữa. Tắt lại được bằng công tắc Mở khóa toàn bộ trong buổi học.', 'text:Mở toàn bộ buổi')
        ], 'Học vượt vẫn tính tiến độ bình thường, nhưng học lần lượt giúp bạn không hổng kiến thức.', '#/khoa-hoc/vstep-b1'),
      P(H, 'Khóa học và buổi học', 'video-toeic', 'Khóa TOEIC: học bằng video tương tác',
        'Gần tới câu hỏi, dưới video có dòng báo trước. Bài giảng dừng, câu hỏi trượt lên. Bạn chọn đáp án nào, bài giảng giải thích đúng đáp án đó, bằng một đoạn video riêng hoặc bằng lời, rồi đi tiếp.', [
          I('Bắt đầu xem', 'Bấm vào video để phát. Nút tạm dừng, lùi 10 giây và tốc độ nằm dưới thanh hành trình.', 'css:.tv-vid'),
          I('Thanh hành trình', 'Mỗi chấm là một câu hỏi. Câu đã trả lời thì bấm vào chấm để xem lại đoạn đó, xem xong app đưa bạn về chỗ đang học.', 'css:.tv-line'),
          I('Cho phép bấm nhanh', 'Có ở bài demo. Bật thì kéo thanh để tua, bấm số để tới thẳng câu hỏi chưa làm. Bài học thật không có ô này.', 'css:.tv-fast'),
          I('Đang xem đoạn nào', 'Tên đoạn và ghi chú ngắn. Có nhãn Giải thích cho câu trả lời của bạn là đang ở đoạn giảng riêng cho đáp án bạn vừa chọn. Không mở được YouTube thì đọc ghi chú rồi trả lời câu hỏi vẫn được.', 'css:.tv-dock'),
          I('Bỏ qua', 'Làm hoạt động khác trước, quay lại sau app nhớ chỗ đang xem dở.', 'css:.foot .btn')
        ], 'Kết quả tính theo lần trả lời đầu. Câu trong đoạn giảng lại chỉ để luyện thêm. Xem lại video để ôn thì kết quả cũ vẫn giữ.', '#/khoa-hoc/toeic-450/buoi-1/phan-2'),
      P(H, 'Khóa học và buổi học', 'hoc-mot-buoi', 'Học một buổi: từng phần, từng hoạt động',
        'Buổi VSTEP, APTIS chia thành nhiều phần ngắn: ôn buổi trước, từ vựng, ngữ pháp, đọc, nghe, nói, viết, luyện dạng đề, bài về nhà; buổi TOEIC gồm video tương tác và bài luyện. Mỗi trang đúng một hoạt động, làm xong bấm Tiếp tục.', [
          I('Danh sách buổi và phần', 'Buổi và phần của khóa, chấm màu cho biết đang làm, đúng, đúng một phần, sai, chưa làm. Bấm để chuyển phần.', 'lesson-nav'),
          I('Tiến trình phần', 'Mỗi ô là một hoạt động của phần: xanh là đúng, vàng là đúng một phần, hồng là sai, ô đang làm có màu nhấn. Phần dài thì dãy số chỉ gọn một dòng, tự trượt theo hoạt động đang làm; bấm … để xem số trước hoặc sau, dải màu mảnh bên dưới cho thấy cả phần.', 'lesson-prog'),
          I('Tim và combo', 'Mỗi phần có 5 tim, sai mất một tim. Câu nhiều ý (ghép, điền bảng, sắp xếp...) đúng phần lớn thì giữ tim và vẫn có điểm cho từng ý. Đúng liền từ 3 câu được combo, cộng thêm XP.', 'css:.qtop'),
          I('Hỏi Mentor câu này, Phản ánh', 'Hỏi Mentor khi đọc giải thích vẫn chưa hiểu: câu hỏi tự kèm buổi, câu và đáp án bạn chọn. Phản ánh khi thấy câu sai đề, sai đáp án.', 'ask-mentor'),
          I('Sổ tay, Câu sai', 'Từ mới, ngữ pháp và câu sai của buổi gom ở đây để ôn.', 'lesson-notes'),
          I('Tiến độ buổi', 'Số hoạt động đã làm trên tổng số của buổi.', 'text:hoạt động đã làm')
        ], 'Lần đầu gặp một dạng câu mới, bé nói cách làm ngay trên câu đó. Bấm Đã hiểu để ẩn.', '#/khoa-hoc/vstep-b1/buoi-4'),
      P(H, 'Khóa học và buổi học', 'dang-hoat-dong', 'Các dạng hoạt động trong buổi học',
        'Mỗi trang là một dạng hoạt động. Câu hỏi luôn ghi rõ cần làm gì; lần đầu gặp dạng mới, bé có lời hướng dẫn ngay trên câu.', [
          I('Nhãn dạng câu', 'Cho biết dạng hoạt động. Bấm dấu hỏi cạnh nhãn để xem lại cách làm.', 'text:Bài tập'),
          I('Lời thoại, bài nghe', 'Bấm nút phát để nghe, đổi tốc độ 1x, 0.75x. Luyện thì nghe lại nhiều lần được.', ''),
          I('Bài nhiều câu', 'Chọn đáp án cho từng câu, bấm số để nhảy tới câu đó. Thoát giữa chừng thì câu đã chọn vẫn còn. Bấm Kiểm tra để chấm và xem giải thích.', 'text:Bấm số câu'),
          I('Thẻ từ, lý thuyết, gõ, nối, sắp xếp', 'Thẻ từ bấm để lật xem nghĩa. Lý thuyết đọc xong có câu kiểm tra. Gõ đáp án, nối cặp, sắp xếp câu đều chấm ngay.', ''),
          I('Speaking, Writing', 'Speaking có chỗ soạn bài trước khi nói (không bắt buộc, không tính giờ), có đồng hồ, ghi âm nếu trình duyệt cho phép, tự chấm theo tiêu chí. Writing đếm số từ, có bài mẫu và tiêu chí tự chấm.', '')
        ], 'Bấm Hỏi Mentor câu này ở góc câu hỏi nếu đọc giải thích vẫn chưa hiểu.', '#/khoa-hoc/vstep-b1/buoi-4'),
      P(H, 'Khóa học và buổi học', 'bai-thay-giao', 'Tài liệu thầy gửi, bài thầy giao',
        'Buổi nào có tài liệu hoặc bài làm thêm thì nằm ở trang cuối buổi, dưới phần tự đánh giá.', [
          I('Tài liệu thầy gửi', 'Bấm Mở tài liệu để xem. Mở rồi thì nhãn đổi thành Đã nhận.', 'css:#hw-box .hw-g'),
          I('Trạng thái bài', 'Chưa nộp, Đã nộp chờ chấm, Đã chấm điểm hoặc Cần nộp lại.', 'css:#hw-box .hw-h .tag'),
          I('Bài làm', 'Viết thẳng vào ô, dán link, hoặc chọn tối đa 3 ảnh chụp bài viết tay.', 'css:#hw-box textarea'),
          I('Nộp bài', 'Chưa chấm thì bạn vẫn sửa bài đã nộp được. Mất mạng lúc nộp thì bài vẫn còn trong ô, bấm nộp lại.', 'css:#hw-box [data-hw=send]')
        ], 'Thầy chấm xong, app báo khi bạn mở lại. Điểm và nhận xét nằm ngay ở bài đó.', '#/khoa-hoc/toeic-450/buoi-1/tu-danh-gia'),
      P(H, 'Khóa học và buổi học', 'het-phan', 'Hết một phần: kết quả và mở phần sau',
        'Làm hết một phần, app cho biết đúng bao nhiêu, XP nhận được và gợi ý làm lại hay đi tiếp.', [
          I('Danh hiệu cuối phần', 'Lời nhận xét theo tỷ lệ đúng của phần vừa làm.', 'css:h3'),
          I('XP và combo', 'XP cộng thêm của phần và combo dài nhất bạn đạt.', 'text:Combo cao nhất'),
          I('Số hoạt động đúng', 'Thanh xanh là tỷ lệ đúng. Đủ {pct}% là phần sau tự mở.', 'text:Bạn làm đúng'),
          I('Làm lại câu sai', 'Chỉ làm lại những trang chưa đúng, nhanh hơn làm cả phần.', 'text:Làm lại 1 câu sai'),
          I('Làm lại cả phần', 'Làm thêm một lượt từ hoạt động 1. Kết quả cũ vẫn được giữ trong lúc làm lại; làm xong, bạn chọn dùng kết quả mới hay giữ kết quả cũ (có điểm hai lần để so). Muốn thôi giữa chừng thì chọn Bỏ lượt làm lại. Câu sai vẫn ở Sổ câu sai, XP đã nhận vẫn giữ.', 'text:Làm lại cả phần'),
          I('Mở phần tiếp', 'Chưa đủ mốc vẫn đi tiếp được, bé hỏi lại một lần.', 'text:Mở phần tiếp'),
          I('Lời gợi ý của bé', 'Bé giải thích mốc cần đạt của phần này và nên làm gì tiếp.', 'css:.hint-tip, .res-note, [class*=note]')
        ], '', '#/khoa-hoc/vstep-b1/buoi-4'),
      P(H, 'Khóa học và buổi học', 'so-tay-buoi', 'Sổ tay của buổi',
        'Bấm Sổ tay ở thanh trên của buổi học: từ mới, ngữ pháp và câu sai của đúng buổi đó hiện bên phải, không phải rời bài.', [
          I('Ba ngăn', 'Sổ từ vựng, Sổ ngữ pháp, Sổ câu sai của buổi.', 'text:Sổ ngữ pháp'),
          I('Từ mới kèm ví dụ', 'Từ, nghĩa và câu ví dụ trong bài. Bấm để nghe đọc.', 'box:go abroad'),
          I('Đã thuộc?', 'Đánh dấu từ đã thuộc để lần sau chỉ ôn từ còn lại.', 'text:Đã thuộc?'),
          I('Sổ tay của tôi', 'Mở sổ tay đầy đủ, gom từ của mọi buổi và các chủ đề.', '')
        ], '', '#/khoa-hoc/vstep-b1/buoi-4'),
      P(H, 'Khóa học và buổi học', 'so-cau-sai', 'Sổ câu sai',
        'Mọi câu bạn làm sai trong các buổi học đều nằm ở đây, kèm đáp án đúng và giải thích. Làm lại tới khi đúng để nhớ lâu.', [
          I('Ba sổ câu sai', 'Câu sai trong buổi học, khi luyện tập và khi thi thử. Bấm để chuyển sổ.', 'css:.ws-books'),
          I('Lọc theo buổi', 'Xem câu sai của mọi buổi hoặc một buổi.', 'text:Mọi buổi'),
          I('Còn sai, đã xong', 'Câu còn sai cần làm lại; câu đã làm đúng hoặc đã hiểu chuyển sang Đã xong.', 'text:Còn sai'),
          I('Lọc theo phần', 'Chỉ xem câu sai ở Vocabulary, Grammar, phần kỳ thi... Hiện khi có câu sai ở nhiều phần.', ''),
          I('Bạn chọn và đáp án', 'Câu trả lời của bạn (gạch đỏ) và đáp án đúng kèm giải thích.', 'text:Đáp án'),
          I('Làm lại, Đã hiểu, Hỏi Mentor câu này', 'Làm lại câu này để chấm lại. Đã hiểu khi chỉ cần đọc giải thích. Hỏi Mentor câu này khi vẫn thắc mắc.', 'text:Làm lại câu này')
        ], 'Mở nhanh từ nút Sổ câu sai ở trang khóa học, Luyện tập, Thi thử.', '#/khoa-hoc/vstep-b1/so-cau-sai'),

      P(H, 'Luyện tập', 'luyen-tap', 'Trang Luyện tập',
        'Đề rút gọn theo đúng dạng bài thi: luyện riêng từng kỹ năng, hoặc làm đề Tổng hợp trộn nhiều dạng bài. Đọc và Nghe chấm ngay, quy đổi thang 10; Viết và Nói có bài mẫu, tiêu chí tự chấm. Đề của kỳ thi nào mở hết khi bạn có khóa còn hạn của kỳ thi đó; chưa có thì làm được vài đề thử, đề đã làm vẫn mở lại được.', [
          I('Chọn kỳ thi và kỹ năng', 'Chỉ hiện kỳ thi của khóa bạn đã mua; mua nhiều kỳ thi thì có thêm hàng chọn kỳ thi. Lọc Nghe, Đọc, Viết, Nói hoặc Tổng hợp ngay trên danh sách đề, bấm lọc trang không nhảy.', 'css:#pr-filter'),
          I('Luyện nhanh 5 phút', '5 câu chọn theo dạng bạn còn yếu. Ngày bận làm cái này để giữ chuỗi. Dòng Nên luyện thêm bên dưới chỉ dạng câu yếu nhất, bấm là luyện ngay; bảng điểm mạnh, yếu đầy đủ ở trang Tiến độ.', 'daily'),
          I('Thẻ đề', 'Thời gian, nội dung, mức độ, điểm cao nhất bạn đạt. Bấm Bắt đầu để làm.', 'box:Reading mini test 1'),
          I('Bộ đếm', 'Mặc định không bấm giờ và xem đáp án ngay. Tích Bộ đếm để làm như đi thi.', 'timer'),
          I('Sổ câu sai', 'Câu sai trong đề luyện gom ở đây, số bên cạnh là số câu còn sai.', 'text:Sổ câu sai')
        ], '', '#/luyen-tap'),
      P(H, 'Luyện tập', 'luyen-nhanh', 'Luyện nhanh 5 phút',
        '5 câu Đọc và Nghe trong 5 phút, chọn theo dạng câu bạn còn yếu. Làm xong là giữ chuỗi ngày học hôm nay.', [
          I('Luật làm bài', 'Đồng hồ chỉ chạy khi bấm Bắt đầu. Mỗi câu chấm ngay, có giải thích sau khi chọn.', '1|text:Đồng hồ chỉ chạy'),
          I('Bắt đầu, Hủy', 'Bấm Bắt đầu để làm. Hủy để quay lại, lượt này không được tính.', '1|text:Bắt đầu'),
          I('Đồng hồ và tiến độ', 'Thời gian còn lại và câu đang làm.', '2|css:.ex-top, .exam-top, header'),
          I('Chọn đáp án', 'Chọn xong xem giải thích rồi sang câu tiếp.', '2|css:.opts, .opt')
        ], 'Không chỉnh giờ máy hay thoát giữa chừng: mọi can thiệp đều được ghi lại trong kết quả.', '#/luyen-tap/luyen-nhanh'),
      P(H, 'Luyện tập', 'dang-cau', 'Luyện riêng một dạng câu',
        'Bấm dòng Nên luyện thêm ở Luyện tập, hoặc một dạng ở bảng Điểm mạnh, yếu (trang Tiến độ) để luyện riêng dạng đó: ý chính, chi tiết, suy luận, hội thoại...', [
          I('Dạng đang luyện', 'Câu thứ mấy, tên dạng câu và kỹ năng.', 'text:Câu 1/8'),
          I('XP và combo', 'Câu đúng cộng XP, đúng liền nhiều câu được combo.', 'css:.dr-pills'),
          I('Câu hỏi', 'Làm từng câu, chấm ngay. Câu sai vẫn được XP vì bạn đang luyện.', 'css:.opts, .opt'),
          I('Bài đọc', 'Câu Đọc có bài đọc tự trượt mở sẵn ngay trên câu hỏi. Bấm Thu gọn để ẩn, các câu sau trong lượt giữ như bạn chọn.')
        ], '', '#/luyen-tap/dang-cau/hoi-thoai'),
      P(H, 'Luyện tập', 'de-luyen', 'Làm một đề luyện',
        'Đề luyện ngắn theo đúng dạng bài thi. Có bấm giờ thì làm như thi thật; không bấm giờ thì xem đáp án ngay sau mỗi câu.', [
          I('Luật làm bài', 'Đồng hồ chạy khi bấm Bắt đầu, hết giờ tự nộp. Thoát ra hoặc tải lại vẫn giữ bài, nhưng đồng hồ vẫn chạy.', '1|text:Đồng hồ chỉ chạy'),
          I('Bắt đầu', 'Bấm để vào đề.', '1|text:Bắt đầu'),
          I('Bài đọc', 'Bài đọc ở một bên, câu hỏi ở bên kia. Trên điện thoại bấm Bài đọc hoặc Câu hỏi để chuyển.', '2|css:.passage, .ex-pass, article'),
          I('Câu hỏi', 'Chọn đáp án, chuyển câu bằng các ô số.', '2|css:.opts, .opt'),
          I('Hỏi Mentor câu này', 'Câu nào chưa hiểu thì bấm, câu hỏi tự kèm tên đề, số câu và đáp án bạn chọn.', '2|css:.ask-btn'),
          I('Nộp bài', 'Nộp xong xem điểm quy đổi thang 10, đáp án và giải thích từng câu.', '2|text:Nộp')
        ], '', '#/luyen-tap/doc/de-4'),

      P(H, 'Luyện tập', 'de-tong-hop', 'Làm đề Tổng hợp',
        'Một đề trộn nhiều dạng bài quanh một chủ đề. Khác thi thử ở chỗ không bấm giờ, chọn xong xem đáp án ngay và làm phần nào trước cũng được.', [
          I('Các phần của đề', 'Mỗi dòng là một dạng bài. Bấm dòng nào làm phần đó; nhãn bên phải cho biết chưa làm, đang làm hay đúng mấy câu.', 'css:.mx-list'),
          I('Bắt đầu, làm tiếp', 'Mở phần kế tiếp chưa làm. Thoát ra rồi vào lại, bài làm dở vẫn còn.', 'css:.mx-acts'),
          I('Chuyển phần', 'Trong lúc làm, thanh trên cùng có đủ các phần để chuyển qua lại; phần đã xong có dấu tích.')
        ], 'Phần Viết, Nói tự chấm: bài mẫu của phần Viết hiện sau khi bấm Xong phần này.', '#/luyen-tap/tong-hop/mix-vstep-b1-1'),

      P(H, 'Thi thử', 'thi-thu', 'Trang Thi thử',
        'Đề mô phỏng đầy đủ bài thi thật, đủ 4 kỹ năng. Mỗi kỹ năng có đồng hồ riêng, bài nghe chỉ phát một lần, nộp phần nào khóa phần đó. Mọi đề thi thử của kỳ thi mở khi bạn có khóa còn hạn của kỳ thi đó.', [
          I('Cấu trúc đề', 'Thời gian, số phần, số câu và nội dung từng kỹ năng của kỳ thi.', 'css:table'),
          I('Thẻ đề', 'Trình độ, thời lượng, chủ đề, các kỹ năng của đề và điểm cao nhất bạn đạt.', 'mock-card'),
          I('Vào thi', 'Mở trang chuẩn bị của đề.', 'text:Vào thi'),
          I('Sổ câu sai', 'Câu sai trong các đề thi thử, kèm lời giải để làm lại.', 'wrongbook')
        ], 'Làm thi thử khi đã học khoảng nửa khóa, sau đó cách 1 đến 2 tuần làm một đề để thấy tiến bộ.', '#/thi-thu'),
      P(H, 'Thi thử', 'vao-thi', 'Chuẩn bị và làm đề thi thử',
        'Trang chuẩn bị cho biết đề có những phần nào, cách làm từng dạng câu và lưu ý khi thi. Đọc kỹ rồi mới bấm bắt đầu.', [
          I('Các kỹ năng của đề', 'Làm lần lượt Nghe, Đọc, Viết, Nói. Nộp phần nào thì không quay lại phần đó.', 'text:1. Nghe'),
          I('Cách làm từng dạng câu', 'Nghe chọn đáp án, đọc chọn đáp án, viết bài, nói: mỗi dạng một đoạn hướng dẫn ngắn.', 'text:CÁCH LÀM TỪNG DẠNG CÂU'),
          I('Lưu ý khi thi', 'Mỗi đoạn nghe chỉ phát một lần, hết giờ tự nộp, đồng hồ vẫn chạy khi thoát ra.', 'text:LƯU Ý KHI THI'),
          I('Phản ánh', 'Thấy đề có lỗi thì báo cho trung tâm.', 'text:Phản ánh')
        ], 'Đeo tai nghe, chuẩn bị giấy nháp và cho phép micro trước khi bắt đầu. Trong lúc thi không có nút Hỏi Mentor; nộp bài xong, ở màn xem lại mỗi câu có nút Hỏi Mentor câu này.', '#/thi-thu/de-2'),

      P(H, 'Module khác', 'module', 'Trang Module khác',
        'Module là phần học thêm ngoài khóa chính. Mỗi module dùng thử miễn phí vài bài. Mua một lần để mở toàn bộ, dùng kèm khóa học còn hạn: chưa có khóa còn hạn thì module được mua cùng khóa trong một đơn.', [
          I('Thời hạn', 'Module dùng được khi bạn còn ít nhất một khóa còn hạn. Gia hạn bất kỳ khóa nào là mở lại.', 'text:Quy tắc hạn dùng module'),
          I('Module đã sở hữu', 'Nhãn Đã sở hữu và nút Vào học.', 'box:Bộ sưu tập từ vựng'),
          I('Module dùng thử', 'Nhãn Dùng thử cho biết số bài miễn phí. Bấm để học thử.', 'box:Luyện gõ nhanh'),
          I('Giá', 'Giá mua một lần. Mua từ 2 module được giảm thêm.', 'text:/ module')
        ], '', '#/module'),
      P(H, 'Module khác', 'tu-vung', 'Bộ sưu tập từ vựng và Sổ tay của tôi',
        'Từ vựng theo topic có hình, phiên âm, nghĩa Anh và Việt, ví dụ. Sổ tay của tôi gom từ của các buổi học để ôn.', [
          I('Sổ tay của tôi', 'Từ đã lưu và từ của các buổi học.', '1|text:Sổ tay của tôi'),
          I('Lọc theo mức', 'Cơ bản, Trung bình.', '1|css:.filters'),
          I('Một topic', 'Số từ đã thuộc trên tổng số từ của topic. Bấm để học.', '1|box:Applying for a job'),
          I('Tiến độ thuộc từ', 'Số từ đã thuộc trên tổng số từ trong sổ.', '2|text:từ đã thuộc'),
          I('Lọc theo nguồn', 'Từ của từng buổi hoặc từng chủ đề.', '2|text:Tất cả nguồn'),
          I('Danh sách, Flashcard', 'Học dạng danh sách hoặc lật thẻ.', '2|text:Flashcard'),
          I('Đánh dấu thuộc', 'Từ đã thuộc chuyển sang mục Đã thuộc.', '2|text:Đánh dấu thuộc')
        ], '', '#/module/tu-vung'),
      P(H, 'Module khác', 'luyen-go', 'Luyện gõ nhanh và Nghe chép chính tả',
        'Nhìn câu mẫu chép lại (Luyện gõ nhanh) hoặc nghe rồi chép (Nghe chép chính tả). Tăng tốc độ gõ, nhớ chính tả và mẫu câu.', [
          I('Mức bài', 'Câu ngắn, Đoạn văn, Bài viết.', 'css:.filters'),
          I('Dùng thử', 'Số bài miễn phí và nút mua module.', 'text:Mua module'),
          I('Một bài', 'Câu mẫu và buổi học có câu đó. Bài khóa có nhãn Mua để mở.', 'box:warm, sunny')
        ], 'Gõ đúng tới đâu chữ tô xanh tới đó, sai tô vàng. Đồng hồ chạy khi bạn bắt đầu gõ.', '#/module/luyen-go'),
      P(H, 'Module khác', 'nhin-tranh', 'Nhìn tranh gõ từ, Shadowing, Câu mẫu Writing',
        'Ba module luyện kỹ năng ngắn, mỗi bài vài phút.', [
          I('Nhìn tranh gõ từ', 'Mỗi bài 8 từ theo chủ đề. Gõ xong bấm Enter, bí thì bấm Gợi ý để mở từng chữ.', '1|box:Đồ ăn'),
          I('Shadowing', 'Nghe câu mẫu, ghi âm nói theo đúng nhịp, nghe lại để so. Giọng chỉ lưu tạm trên máy.', '2|box:Giới thiệu bản thân'),
          I('Câu mẫu Writing', 'Cụm câu cho thư và bài luận, có nghĩa và cách dùng; học xong làm bài ghép câu.', '3|box:Mở thư')
        ], '', '#/module/nhin-tranh'),

      P(H, 'Lộ trình và tiến độ', 'lo-trinh', 'Lộ trình đến ngày thi',
        'Đặt ngày thi và số phút học mỗi ngày, app xếp các buổi còn lại, đề luyện và đề thi thử vào từng ngày.', [
          I('Ngày thi và mục tiêu', 'Ngày thi, trình độ mục tiêu, số buổi và đề còn lại.', 'text:THI NGÀY'),
          I('Kịp hay quá dày', 'App nói rõ lộ trình có kịp ngày thi không; quá dày thì ghi còn thiếu bao nhiêu việc và nên tăng thời gian thế nào.', 'css:.pl-ok, .pl-warn'),
          I('Các giai đoạn', 'Học nền tảng, rồi thi thử và nước rút.', 'text:Học nền tảng'),
          I('Việc hôm nay', 'Bấm Làm ở từng việc.', 'text:Việc hôm nay'),
          I('7 ngày học tới', 'Việc và thời gian từng ngày.', 'text:7 ngày học tới')
        ], 'Thời lượng mỗi buổi đã tính theo nhịp học thật của bạn, nên lộ trình sát với thời gian thật.', '#/lo-trinh'),
      P(H, 'Lộ trình và tiến độ', 'tien-do', 'Trang Tiến độ',
        'Xếp theo điều cần biết nhất: tổng quan trước, rồi chỗ cần luyện thêm, thói quen học, cuối cùng là lịch sử làm bài.', [
          I('Tổng quan', 'Tỷ lệ đậu bé đoán, phần trăm hoàn thành khóa, điểm thi thử gần nhất, điểm luyện tập trung bình, chuỗi ngày học. Có nhiều khóa thì chọn khóa ở góc phải.', 'text:Tổng quan'),
          I('Điểm mạnh, yếu theo dạng câu', 'Tỷ lệ đúng từng dạng câu Đọc, Nghe trong Luyện tập. Dạng chưa đủ câu thì thanh sọc xám, chưa có %. Bấm một dạng để luyện riêng dạng đó.', 'weak'),
          I('Kỹ năng trong bài học', 'Tỷ lệ đúng Nghe, Đọc, Viết, Nói trong các buổi của khóa đang chọn.', 'text:Kỹ năng trong bài học'),
          I('Thói quen học', 'XP 7 ngày qua; bấm dòng XP hôm nay để xem chi tiết.', 'text:Thói quen học'),
          I('Nhịp học', 'App so thời gian làm bài với dự kiến, chỉ ra dạng câu làm bạn chậm hoặc làm vội.', 'text:Nhịp học của bạn'),
          I('Lịch sử', '10 bài luyện tập, thi thử gần nhất kèm điểm.', 'text:Lịch sử luyện tập')
        ], 'App chỉ tính lúc bạn đang thao tác, không tính lúc rời tab hay để máy đứng yên.', '#/tien-do'),
      P(H, 'Lộ trình và tiến độ', 'nha-tien-tri', 'Nhà tiên tri: tỷ lệ đậu dựa vào gì',
        'Bé đoán khả năng bạn đậu mục tiêu. Bấm Dựa vào gì? để xem bé tính từ đâu và phần nào cần cố thêm.', [
          I('Tỷ lệ đậu', 'Con số bé đoán cho trình độ mục tiêu.', 'odds'),
          I('Điểm làm đề gần đây', 'Trung bình các bài gần nhất, thi thử tính gấp đôi, so với mốc mục tiêu.', 'text:Điểm làm đề gần đây'),
          I('Tiến độ khóa', 'Số buổi đã xong của khóa đang học.', 'text:Đã xong'),
          I('Học đều theo lịch', 'Số ngày có học trong 14 ngày qua.', 'text:Học đều theo lịch'),
          I('Lộ trình kịp trước ngày thi', 'Việc còn lại có xếp kịp trước ngày thi không.', 'text:Lộ trình kịp')
        ], 'Đây là ước đoán để tham khảo, không phải kết quả thi. Cần làm ít nhất vài bài có chấm điểm thì bé mới đoán.', '#/'),

      P(H, 'Hồ sơ và mua khóa', 'ho-so', 'Hồ sơ của bạn',
        'Tên, mục tiêu, thời hạn các khóa, đơn hàng, đổi mật khẩu và cài đặt.', [
          I('Tên và mục tiêu', 'Mục tiêu, tổng XP và tài khoản đang dùng.', 'css:.pf-head h2'),
          I('Cập nhật thông tin, Đăng xuất', 'Cập nhật thông tin mở form tên, số điện thoại, email, mục tiêu, ngày thi ngay bên dưới. Đăng xuất nằm bên cạnh.', 'css:.pf-acts'),
          I('Cài đặt và hỗ trợ', 'Danh hiệu, bé đồng hành, giao diện, liên hệ trung tâm. Bấm từng dòng để mở.', 'text:Cài đặt và hỗ trợ'),
          I('Thời hạn', 'Mỗi khóa, gói Mentor còn bao nhiêu ngày, bao nhiêu buổi.', 'text:Tài khoản của tôi'),
          I('Gia hạn', 'Gia hạn sớm để học liền mạch, hạn mới cộng nối tiếp hạn cũ.', 'text:Gia hạn')
        ], 'Mỗi khóa có hạn riêng tính từ ngày mua khóa đó; khóa đang mở dần (TOEIC) tính từ ngày mở đủ bài. Module đã mua là của bạn vĩnh viễn, dùng được khi còn ít nhất một khóa còn hạn.', '#/ho-so'),
      P(H, 'Hồ sơ và mua khóa', 'danh-hieu', 'Danh hiệu',
        'Xong buổi, xong khóa, đạt điểm thi thử là có danh hiệu. Chọn một danh hiệu để đeo cạnh tên.', [
          I('Danh hiệu đang đeo', 'Hiện cạnh tên bạn ở Hồ sơ và Trang chủ.', 'titles-wear'),
          I('Đã đạt', 'Bấm một danh hiệu đã đạt để đeo.', 'text:Đã đạt'),
          I('Chưa đạt', 'Mỗi thẻ ghi cách mở và còn bao nhiêu nữa.', 'titles-grid')
        ], 'Nhận danh hiệu mới, bạn có thể chia sẻ ảnh danh hiệu với bạn bè.', '#/ho-so/danh-hieu'),
      P(H, 'Hồ sơ và mua khóa', 'thanh-toan', 'Mua khóa và thanh toán',
        'Xem gói tháng, nhập mã giới thiệu nếu có, chọn cách thanh toán. Đơn chuyển khoản có mã QR điền sẵn số tiền và nội dung; trung tâm xác nhận đã nhận tiền thì khóa học tự mở.', [
          I('Gói tháng', 'Gói mở cả lộ trình của kỳ thi trong số tháng bạn chọn ở trang chọn lộ trình; mua nhiều tháng thì giá mỗi tháng rẻ hơn.', 'text:Lộ trình VSTEP'),
          I('Người mua', 'Thông tin tài khoản dùng cho đơn. Bấm Sửa nếu cần đổi.', 'text:Người mua'),
          I('Mã giới thiệu', 'Nhập mã rồi bấm Áp dụng, tổng tiền giảm ngay.', 'text:Mã giới thiệu'),
          I('Cách thanh toán', 'Chuyển khoản bằng mã QR.', 'text:Thanh toán bằng'),
          I('Đơn hàng', 'Gói, hạn mới và tổng thanh toán.', 'text:Tổng thanh toán')
        ], 'Sau khi bạn chuyển khoản, trung tâm kiểm tra và xác nhận đơn, rồi khóa học tự mở trong tài khoản của bạn.', '#/thanh-toan/vstep-a2'),

      P(H, 'Đăng ký thi và hỗ trợ', 'dang-ky-thi', 'Đăng ký thi VSTEP, APTIS',
        'Điền hồ sơ một lần, trung tâm nộp hộ và cập nhật từng bước tới khi bạn nhận bằng.', [
          I('Đăng ký kỳ thi mới', 'Mở 5 bước: kỳ thi, đơn vị và ngày, thông tin, giấy tờ, xem lại.', '1|text:Đăng ký kỳ thi mới'),
          I('Hồ sơ của bạn', 'Kỳ thi, đơn vị, ngày thi và trạng thái hiện tại.', '1|text:Hồ sơ của bạn'),
          I('Các bước xử lý', 'Đã nhận hồ sơ, Đang đăng ký, Đã đăng ký thành công, Nhắc ngày thi, Đang chờ điểm, Đã có điểm, Đã nhận bằng.', '1|text:Đã nhận hồ sơ'),
          I('Lời nhắn của trung tâm', 'Việc trung tâm đã làm, việc bạn cần bổ sung.', '1|text:Trung tâm nhắn'),
          I('Chọn kỳ thi', 'Bước 1: VSTEP hoặc APTIS, kèm lệ phí và cách thi.', '2|text:Chọn kỳ thi bạn muốn')
        ], 'Lịch thi do từng đơn vị công bố. Hồ sơ thiếu giấy tờ, trung tâm sẽ báo Cần bổ sung.', '#/dang-ky-thi'),
      P(H, 'Đăng ký thi và hỗ trợ', 'hoi-tutor', 'Hỏi bé và báo lỗi nội dung',
        'Bấm bé ở góc dưới để hỏi về khóa học, học phí, hạn gói hay cách dùng app. Bé trả lời tự động từ thông tin của trung tâm; câu nào không chắc, bé chuyển bạn qua tư vấn viên hoặc Mentor.', [
          I('Câu gợi ý', 'Bấm một câu là có câu trả lời ngay. Gợi ý đổi theo trang bạn đang xem.', 'css:.as-chips'),
          I('Ô gõ câu hỏi', 'Gõ không dấu, viết tắt cũng được. Dưới câu trả lời có nút đi thẳng tới trang cần xem.', 'css:.as-form'),
          I('Nhắn tư vấn viên', 'Mở Zalo của trung tâm, câu bạn vừa hỏi được soạn sẵn.', 'css:.as-foot button')
        ], 'Gặp câu sai đề, sai đáp án thì bấm Phản ánh ngay trên câu đó: trung tâm biết chính xác câu nào để sửa.', '#/'),
      P(H, 'Đăng ký thi và hỗ trợ', 'hoi-mentor', 'Hỏi Mentor và gọi video với Mentor',
        'Có gói Mentor, bạn ghi câu hỏi, xếp hàng và gọi video với Mentor ngay trong app, trong giờ gặp Mentor mỗi ngày.', [
          I('Gói Mentor của bạn', 'Đầu trang: gói Mentor bạn đang có, còn bao nhiêu ngày hoặc mấy buổi, nút Mua thêm.', 'mq-status'),
          I('Phòng Mentor lúc này', 'Mentor đang sẵn sàng hay ngoài giờ gặp Mentor, Mentor nào đang ở phòng nào. Ảnh Mentor ở góc mỗi phòng, ảnh xám là phòng chưa có Mentor. Mỗi phòng cho biết Mentor đang rảnh hay đang gặp học viên khác, bao nhiêu người chọn phòng đó và chờ khoảng bao lâu. Phòng chỉ mở khi có Mentor trực, kể cả ngoài khung giờ.', 'mq-rooms'),
          I('Ghi câu hỏi rồi xếp hàng', 'Bấm Ghi trước câu hỏi nếu muốn (không bắt buộc), đính kèm bài nếu cần, chọn Mentor nào rảnh trước hoặc đúng phòng muốn gặp rồi bấm Xếp hàng. Lần đầu gửi, tích ô đồng ý chia sẻ với Mentor ngay trên nút (rút lại được ở mục Hỏi Mentor hoạt động thế nào?). Đang chờ được đổi phòng một lần.', 'mq-main'),
          I('Kiểm tra mic, camera', 'Một dòng nhỏ báo mic, camera, thông báo. Thiếu quyền thì bấm Cho phép (bấm Xếp hàng app cũng tự hỏi); đủ thì chỉ còn dòng tick xanh. Bị chặn thì làm theo hướng dẫn hiện ngay ở dòng đó.', 'mq-dev'),
          I('Câu hỏi, lượt đã gặp, cộng bù', 'Câu trả lời của Mentor, các lượt đã gặp và các buổi trung tâm cộng bù khi có sự cố đều ở đây.', 'mq-asks')
        ], 'Trong bài học, đề luyện tập, Luyện nhanh và màn xem lại sau khi nộp bài thi thử, nút Hỏi Mentor câu này mở hộp hỏi nhanh kèm sẵn câu đang làm. Đến lượt gọi video, app hiện hộp báo lớn ở mọi trang, đổ chuông, rung (điện thoại Android) và nháy tiêu đề tab; bấm Vào phòng Mentor trong hộp là vào luôn; không vào sau 2 lần gọi thì lượt chuyển cho người kế tiếp. Trong phòng, cột bên phải video (điện thoại: dưới video) có 3 thẻ: Câu hỏi bạn đã gửi, Từ Mentor (tài liệu, bài luyện Mentor gửi, chấm đỏ khi có mới) và Ghi chú riêng tự lưu lên máy chủ cùng lượt (Mentor không xem được). Câu hỏi và các lượt của bạn có nút lọc Gặp Mentor: mỗi lượt ghi ngày, Mentor, số phút, bài được giao, lời dặn và ghi chú của bạn. Đang trong phòng mà lỡ tắt tab hay mất mạng: mở lại trang là tự vào lại nếu Mentor còn chờ; Mentor đã đóng lượt thì app báo lượt gặp sự cố, bấm Xếp hàng lại (câu hỏi cũ điền sẵn).', '#/hoi-mentor'),

      /* ============ SỔ TAY QUẢN TRỊ ============ */
      P(Q, 'Làm quen trang quản trị', 'bang-dieu-khien', 'Tổng quan và menu',
        'Mở trang quản trị là vào Tổng quan: việc đang chờ xử lý ở trên cùng, rồi tới nội dung đang có và thay đổi chưa xuất bản.', [
          I('Đang chờ xử lý', 'Đơn chờ nhận tiền, yêu cầu tư vấn, phản ánh, hồ sơ thi còn chưa làm. Bấm một dòng để vào đúng chỗ.', 'dash-todo'),
          I('Menu các mục', 'Xếp theo việc bạn làm: Hôm nay, Việc cần xử lý, Nội dung học (khóa học, luyện tập, thi thử, module), Kỳ thi, Bán hàng, Mentor, Trải nghiệm học viên, Hướng dẫn, Cài đặt. Mỗi khóa, mỗi module có trang riêng chia thẻ. Chấm màu cạnh tên là mục có thay đổi chưa xuất bản.', 'nav'),
          I('Hướng dẫn', 'Hai nhóm: Hướng dẫn học viên (Tour học viên, Mẹo lần đầu: những gì học viên thấy trong app) và Hướng dẫn nhân sự (Hướng dẫn sử dụng có nút Chỉ tôi làm, Tour quản trị & Mentor, Sổ tay bằng ảnh là cuốn bạn đang đọc). Nút dấu hỏi trên thanh trên cùng mở hướng dẫn của trang đang xem.', 'help'),
          I('Việc cần xử lý', 'Đơn chuyển khoản, Yêu cầu tư vấn, Phản ánh của học viên, Hồ sơ đăng ký thi, Sự cố Mentor báo, Câu học viên hay vấp; số đỏ là việc mới chưa xử lý.', 'm-consults'),
          I('Tìm nhanh', 'Gõ tên, số điện thoại học viên, mã đơn, một câu hay tên đề để nhảy thẳng tới chỗ đó.', 'search'),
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
          I('Trang riêng của khóa', 'Thẻ Buổi học mở trình soạn, Trang giới thiệu (dành cho ai, trọng tâm, học xong làm được gì), Đề của khóa, Thông tin (tên, mục tiêu, số buổi, ảnh bìa). Giá gói tháng đặt ở Bán hàng › Trang chọn lộ trình.', '')
        ], 'Lưu xong mở app để xem trước rồi mới xuất bản.', '#/khoa-hoc'),
      P(Q, 'Soạn nội dung', 'sua-module', 'Sửa nội dung và giá một module',
        'Khi thêm topic, bài chép, bài nói, câu mẫu, hoặc đổi giá, số bài dùng thử của một module.', [
          I('Các module', 'Menu Nội dung học › Module: mỗi module một thẻ, kèm giá, số bài dùng thử và số bài đang có. Bấm vào để mở trang riêng của module.', 'mod-list'),
          I('Trang riêng của module', 'Các thẻ đầu là nội dung (vd. Bộ sưu tập từ vựng có Topic, Từ cho Sổ tay, Hình flashcard); thẻ Thông tin & giá có tên, mô tả, giá, số bài dùng thử.', '')
        ], 'Giảm khi mua từ 2 module và giá cả bộ sửa ở Bán hàng › Bảng giá › thẻ Module.', '#/module'),

      P(Q, 'Bán hàng', 'doi-gia', 'Đổi giá gói học',
        'App bán theo tháng. Bạn đặt giá 1 tháng và mức giảm ở Bán hàng › Trang chọn lộ trình, app tự tính giá cho mọi số tháng.', [
          I('Giá 1 tháng', 'Đặt giá 1 tháng cho từng kỳ thi.', 'css:.qtr-f:has([data-p=\'GOAL:["mPrice","VSTEP"]\'])'),
          I('Mỗi tháng thêm giảm thêm', 'Học viên mua nhiều tháng thì giá mỗi tháng thấp hơn. Ô bên cạnh là mức giảm tối đa.', 'css:.qtr-f:has([data-p=\'GOAL:["mStep"]\'])'),
          I('Giá Mentor, module', 'Sửa ở Bán hàng › Bảng giá, thẻ Mentor và thẻ Module. Giá từng module sửa ở trang của module đó.', '')
        ], 'Sau khi lưu, mở app xem trang thanh toán rồi xuất bản.', '#/chon-lo-trinh'),
      P(Q, 'Bán hàng', 'ma-gioi-thieu', 'Tạo mã giới thiệu',
        'Khi chạy ưu đãi hoặc cho học viên nội bộ.', [
          I('Các mã', 'Giảm % tính trên tổng đơn (100 là miễn phí), Giảm thêm là số tiền trừ thêm, Hạn dùng dạng năm-tháng-ngày.', 'ed-row'),
          I('Tạo mã mới', 'Bấm Thêm, điền mã, mức giảm, bật Đang nhận mã.', 'ed-add')
        ], 'Muốn ngừng một mã thì tắt chứ không xóa, để còn tra đơn cũ.', '#/ma-gioi-thieu'),
      P(Q, 'Bán hàng', 'uu-dai', 'Gợi ý và thẻ nâng lên Trọn bộ (cách bán cũ)',
        'Chỉ dùng khi tắt Bán theo tháng. Mời học viên có khóa lẻ nâng lên Trọn bộ (chỉ trả phần chênh lệch), và gợi ý khóa nên học.', [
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
