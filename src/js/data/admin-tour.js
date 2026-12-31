/* Hướng dẫn cho người quản trị (trang admin.html). Chạy bằng cùng bộ máy tour với app học viên (src/js/tour.js),
   phần gắn vào trang quản trị ở src/admin/admin-tour.js.
   - Mỗi nhóm là một trang (page): 'main' là tour chính, tự chạy lần đầu mở trang quản trị; các nhóm khác tự chạy
     lần đầu mở trang đó. Nút dấu hỏi trên thanh trên cùng mở lại hướng dẫn của trang đang xem (không có thì tour chính).
   - at: chỗ chỉ vào (mã trong A.ADMIN_TOUR_AT cuối file này); 'center' = giữa màn hình.
   - Chỗ không có trên màn hình lúc đó (vd. menu bên trái khi đang thu gọn trên điện thoại) thì bước đó tự bỏ qua.
   Sửa được trong trang quản trị: Hướng dẫn nhân sự › Tour quản trị & Mentor › thẻ Trang quản trị. */
(function (A) {
  const S = (page, at, title, text, mood) => ({ page, at, title, text, mood: mood || 'ok', on: true });
  /* Chỗ cụ thể trong một trang sửa (ô nhập của một mục): bước dùng bộ chọn CSS (sel) thay cho mã chỗ chỉ */
  const C = (page, sel, title, text, mood) => ({ page, at: 'custom', sel, title, text, mood: mood || 'ok', on: true });
  const F = (key, path) => `.qtr-f:has([data-p='${key}:${JSON.stringify(path)}'])`;
  /* Như A.TOUR_NEW của app: trang mới tự chạy hướng dẫn kể cả khi đã bỏ qua tour chính; bước mới được thêm vào bản đã lưu */
  /* 16/12/2026 gộp admin Mentor: các bước này đã bỏ (admin không vào trực nữa), bản tour đã lưu trong admin cũng bỏ theo; bước RESET lấy lại chữ mới */
  A.ADMIN_TOUR_GONE = ['main:m-mteam', 'main:m-guide', 'main:m-sotay', 'main:dash-stats', 'main:m-courses', 'main:m-consults', 'main:m-mentorq', 'main:m-RULES', 'main:preview', 'main:dash-draft', 'mentorq:mqh-zoom', 'mentorq:mqh-shift', 'mentorq:mqh-rooms', 'mentorq:mqh-room', 'mentorq:mqh-next', 'mentorq:mqh-today', 'mentorq:mqh-student', 'mentorq:mqh-note', 'mentorq:mqh-ctl', 'mentorq:mqh-dev', 'mentorq:mq-wait', 'mentorq:mq-asks'];
  A.ADMIN_TOUR_RESET = ['mentorq:mq-server'];
  A.ADMIN_TOUR_NEW = ['baitap', 'courses', 'course', 'modhub', 'taitro', 'mtiss', 'demo', 'edit:tabs', 'tourcfg:tabs', 'mteam', 'mentorq', 'mentorq:mq-server', 'mentorq:mq-zoom', 'mentorq:mq-turns', 'mentorq:mq-rooms', 'mentorcfg'];
  A.ADMIN_TOUR = [
    /* Tour chính: Tổng quan */
    S('main', 'center', 'Chào bạn, đây là trang quản trị', 'Mình chỉ nhanh 5 chỗ bạn dùng nhiều nhất nhé. Các trang khác có hướng dẫn riêng khi bạn mở lần đầu.', 'hi'),
    S('main', 'dash-todo', 'Đang chờ xử lý', 'Mỗi ngày bạn xem khung này trước. Học viên đang chờ Mentor, đơn chưa nhận tiền, phản ánh và sự cố đều hiện ở đây. Bạn bấm một dòng để tới đúng chỗ.'),
    S('main', 'nav', 'Menu các mục', 'Các mục xếp theo việc bạn hay làm. Chấm màu cạnh tên nghĩa là mục đó có thay đổi học viên chưa thấy.'),
    S('main', 'search', 'Tìm nhanh', 'Bạn gõ tên hoặc số điện thoại học viên, mã đơn, tên đề hay một câu cần sửa để tới thẳng chỗ đó.'),
    S('main', 'm-publish', 'Lưu xong, học viên chưa thấy', 'Khi bạn bấm Lưu, nội dung chỉ nằm trên máy này. Muốn học viên thấy, bạn vào đây để xuất bản và tải bản sao lưu.', 'sad'),
    S('main', 'help', 'Cần xem lại?', 'Khi cần xem lại hướng dẫn của trang đang mở, bạn bấm nút dấu hỏi. Chúc bạn làm việc suôn sẻ!', 'win'),

    /* Sổ tay công việc */
    S('guide', 'gd-start', 'Bắt đầu từ đây', 'Bạn xem lại tour chính ở đây. Khi bàn giao cho người mới, bạn bấm Hiện lại mọi hướng dẫn để mỗi trang chạy hướng dẫn như lần đầu.', 'hi'),
    S('guide', 'gd-limits', 'Giới hạn hiện tại', 'Bản nháp chỉ nằm trên trình duyệt đang dùng. Bạn đọc kỹ phần này trước khi làm việc thật nhé.', 'sad'),
    S('guide', 'gd-tasks', 'Từng việc, từng bước', 'Bạn bấm vào một việc để xem các bước. Nút Mở trang đưa bạn tới đúng chỗ, còn nút Chỉ tôi làm chạy hướng dẫn ngay trên trang đó.', 'think'),

    /* Trình soạn: Khóa học & buổi học */
    S('soan', 'st-tabs', 'Ba khu soạn', 'Trình soạn có ba khu là Khóa học, Luyện tập và Thi thử. Trong mỗi khu, bạn chọn khóa, rồi bài học, rồi phần, sau cùng là từng câu.', 'hi'),
    S('soan', 'st-tree', 'Cây nội dung', 'Bạn bấm vào đây để mở đúng khóa, bài học, phần. Ô tìm phía trên tìm được cả câu, từ và tên đề (phím tắt /).'),
    S('soan', 'st-strip', 'Dải câu', 'Mỗi ô là một câu, xếp đúng thứ tự học viên làm. Bạn bấm để sửa, kéo để đổi chỗ, hoặc bấm ô + để thêm câu từ mẫu có sẵn.'),
    S('soan', 'st-import', 'Dán nhanh từ handout', 'Với Nhập nhiều câu, bạn dán chữ từ Word, Excel hoặc chọn file. App tự tách thành từng câu để bạn xem lại trước khi thêm.', 'think'),
    S('soan', 'st-form', 'Sửa một câu', 'Bạn điền đề, đáp án và lời giải thích, rồi bấm chữ cái để chọn đáp án đúng. Câu nào còn thiếu thông tin sẽ có cảnh báo màu đỏ.'),
    S('soan', 'st-pv', 'Xem trước như học viên', 'Khung này chạy đúng app của học viên nên bạn sửa tới đâu là thấy tới đó. Bạn đổi được sang điện thoại hoặc máy tính, và kéo mép để chỉnh độ rộng.'),
    S('soan', 'st-status', 'Tự lưu nháp', 'Trình soạn tự lưu vào bản nháp trên máy này nên bạn không cần bấm Lưu. Nếu lỡ tay, bạn bấm Hoàn tác (Ctrl+Z) ngay bên cạnh.'),
    S('soan', 'st-errs', 'Kiểm tra lỗi', 'Khi còn lỗi, ví dụ câu thiếu đáp án, bạn chưa xuất bản được. Bạn bấm vào đây để xem danh sách lỗi và tới từng chỗ cần sửa.', 'think'),
    S('soan', 'st-publish', 'Xuất bản', 'Xong thì bấm đây để sang trang Xuất bản, tải file và gửi cho người phụ trách kỹ thuật. File được đưa lên app thì học viên mới thấy.', 'win'),

    /* Trình soạn: Luyện tập */
    S('soan-lt', 'st-tree', 'Chọn khóa và kỹ năng', 'Đề luyện được xếp theo khóa, rồi theo kỹ năng Nghe, Đọc, Viết, Nói. Đề VSTEP, APTIS app tự trích từ đề Thi thử, muốn sửa câu thì sửa ở Thi thử.', 'hi'),
    S('soan-lt', 'st-meta', 'Thông tin đề', 'Bạn sửa tên đề, trình độ, thời gian làm bài và khóa của đề ở đây. Khi đổi Thuộc khóa, đề sẽ chuyển sang khóa khác. Bạn không nên đổi mã đề vì app dùng mã để lưu kết quả.'),
    S('soan-lt', 'st-strip', 'Các câu của đề', 'Bấm số để sửa câu, kéo để đổi thứ tự, ô + để thêm câu.'),
    S('soan-lt', 'st-import', 'Nhập nhiều câu', 'Bạn dán cả bộ câu hỏi từ Word hoặc Excel, app sẽ tự tách câu, phương án và đáp án.', 'think'),
    S('soan-lt', 'st-pv', 'Xem trước', 'Xem đề như học viên làm, cả bấm giờ và chấm điểm.', 'win'),

    /* Trình soạn: Thi thử */
    S('soan-tt', 'st-tree', 'Các đề thi thử', 'Đề thi thử được xếp theo khóa. Muốn thêm đề mới, bạn bấm Thêm đề trong trang danh sách rồi chọn dạng VSTEP, A2 hoặc APTIS.', 'hi'),
    S('soan-tt', 'st-meta', 'Thông tin đề', 'Bạn sửa tên đề, số thứ tự, chủ đề và khóa ở đây. Nút nhân bản giúp bạn làm đề mới từ khung có sẵn.'),
    S('soan-tt', 'st-skills', 'Kỹ năng của đề', 'Bạn bấm vào một kỹ năng để soạn các phần, bài và câu của kỹ năng đó. Bài đọc, bài nghe chỉ cần soạn một lần cho các câu hỏi đi kèm. Số màu đỏ là số lỗi còn lại.', 'think'),
    S('soan-tt', 'st-pv', 'Xem trước', 'Làm thử đề như học viên, có đồng hồ và màn kết quả.'),
    S('soan-tt', 'st-errs', 'Đủ đề mới xuất bản', 'Đề thi thử dài, dễ sót câu. Nút này đếm lỗi của cả đề.', 'win'),

    /* Trang sửa nội dung chung (thông tin khóa, từ vựng, module, câu thoại...) */
    S('edit', 'tabs', 'Các thẻ của trang', 'Trang này thuộc một khóa, một module hoặc một nhóm nội dung như Bảng giá, Danh hiệu. Bạn chuyển phần cần sửa bằng các thẻ. Đường dẫn phía trên cho biết bạn đang ở đâu.', 'hi'),
    S('edit', 'ed-add', 'Bảng các mục', 'Khi bảng dài, bạn lọc nhanh ở đây. Nút Thêm tạo một mục mới theo khung của mục đầu tiên.', 'hi'),
    S('edit', 'ed-row', 'Sửa một dòng', 'Bạn bấm vào tên hoặc nút bút để mở chi tiết. Ở cuối dòng có nút đổi thứ tự, nhân bản và xóa.'),
    S('edit', 'ed-form', 'Sửa thẳng vào ô', 'Mỗi ô là chữ hoặc con số học viên nhìn thấy. Sửa xong, bạn bấm Lưu thay đổi ở thanh phía dưới, hoặc bấm Hoàn tác để bỏ.'),
    S('edit', 'ed-status', 'Trạng thái của mục', 'Nội dung gốc là phần chưa ai sửa. Bản nháp đã lưu trên máy này nhưng học viên chưa thấy. Đã xuất bản là phần học viên đang dùng. Muốn trả về như ban đầu, bạn bấm Về nội dung gốc.', 'think'),

    /* Quy tắc học */
    C('rules', F('RULES', ['unlockPct']), 'Mốc mở khóa', 'Đây là tỷ lệ đúng học viên cần đạt để mở phần sau và bài sau. Khi bạn hạ mốc này, học viên qua bài dễ hơn.', 'hi'),
    C('demo', F('RULES', ['demoAccount']), 'Bản học thử', 'Khi bật, khách vào được app với vai một học viên mẫu từ trang Học thử, không cần tài khoản.', 'think'),
    S('rules', 'ed-status', 'Nhớ lưu', 'Sửa xong bấm Lưu thay đổi ở thanh dưới, mở app để thử rồi xuất bản.', 'win'),

    /* Thanh toán */
    C('payment', F('PAYMENT', ['buyOn']), 'Cho học viên tự mua trên app', 'Tắt thì mọi nút mua thành nút Liên hệ tư vấn viên, giỏ hàng và màn thanh toán được ẩn. Bật lại thì các màn đó hiện như cũ.'),
    C('payment', F('PAYMENT', ['bankName']), 'Tài khoản nhận tiền', 'Bạn điền ngân hàng, số tài khoản và tên chủ tài khoản để bước chuyển khoản có mã VietQR quét được. Nếu để trống, app hiện thông tin liên hệ của trung tâm.', 'hi'),
    C('payment', F('PAYMENT', ['refPrefix']), 'Nội dung chuyển khoản', 'Tiền tố đứng trước mã đơn (vd. TT1234) để kế toán đối soát.'),
    C('payment', `.qtr-tbl-wrap[data-key="PAYMENT"]`, 'Cách thanh toán', 'Đây là các cách thanh toán học viên thấy. Bạn tắt Đang dùng để ẩn một cách, và bấm mũi tên để đổi thứ tự.', 'think'),

    /* Gói & giá */
    S('plans', 'ed-row', 'Gói khóa học', 'App đang bán theo tháng nên giá khóa được đặt ở Trang chọn lộ trình. Các gói ở đây chỉ để đọc đơn cũ, hoặc dùng khi tắt Bán theo tháng. Khi cần sửa, bạn bấm vào gói để đổi tên, giá, số tháng và quà tặng.', 'hi'),
    S('plans', 'ed-add', 'Thêm gói', 'Bạn thêm gói mới từ khung của gói đầu. Nếu gói dùng cho cả lộ trình, bạn bật Trọn bộ. Nếu gói kèm Mentor, bạn điền Tháng Mentor.', 'think'),

    /* Mã giới thiệu */
    S('promos', 'ed-row', 'Mã giới thiệu', 'Học viên nhập mã này ở trang thanh toán, viết hoa hay viết thường đều được. Giảm % tính trên tổng đơn (100 là miễn phí), Giảm thêm là số tiền trừ thêm. Hạn dùng được viết theo dạng năm-tháng-ngày.', 'hi'),
    S('promos', 'ed-add', 'Tạo mã mới', 'Bạn bấm Thêm, điền mã, mức giảm và nhớ bật Đang nhận mã. Muốn ngừng một mã, bạn chỉ cần tắt, không nên xóa để sau này còn tra được đơn cũ.', 'think'),

    /* Trang chọn lộ trình: bán theo tháng */
    C('goalcfg', `tr:has([data-p='GOAL:["mTable","VSTEP",0]'])`, 'Giá gói app', 'Mỗi dòng một số tháng, mỗi cột một học phí. Bạn gõ thẳng giá mới vào ô.', 'hi'),

    /* Early bird */
    C('early', F('EARLY', ['start']), 'Giờ bắt đầu', 'Bạn bấm vào ô để chọn ngày giờ bắt đầu theo giờ Việt Nam. Đến giờ này, dải Early bird tự hiện trong app và trên website.', 'hi'),
    C('early', F('EARLY', ['hours']), 'Diễn ra bao lâu', 'Bạn chọn số giờ ưu đãi, hoặc bấm nhanh 1 ngày, 2 ngày, 3 ngày. Hết giờ, dải ưu đãi tự ẩn và giá trở về như cũ. Khung Xem trước ở cuối trang cho thấy đúng những gì học viên sẽ thấy.', 'think'),
    C('early', F('EARLY', ['moPct']), 'Giảm bao nhiêu phần trăm', 'Bạn điền số phần trăm giảm cho mọi gói tháng, ví dụ 10. Nếu để trống thì không có ưu đãi. Hai ô Giá Khóa lẻ và Giá Trọn bộ bên cạnh chỉ dùng cho cách bán cũ.'),

    /* Nâng lên Trọn bộ */
    C('upsell', F('UPSELL', ['off']), 'Giảm thêm', 'Thẻ này chỉ hiện khi tắt Bán theo tháng. Học viên có khóa lẻ chỉ trả phần chênh lệch khi nâng lên Trọn bộ. Muốn giảm thêm trong một thời gian, bạn điền số tiền ở đây. Điền 0 là không giảm thêm.', 'hi'),
    C('upsell', F('UPSELL', ['hours']), 'Đồng hồ đếm ngược', 'Đây là số giờ còn lại của phần giảm thêm, tính từ lần đầu học viên thấy thẻ. Hết giờ, học viên vẫn nâng cấp được với giá chênh lệch. Nếu muốn mọi người cùng một ngày kết thúc, bạn điền ngày ở ô dưới.', 'think'),
    C('upsell', F('UPSELL', ['reco']), 'Khóa gợi ý', 'Nếu để trống, app tự gợi ý các khóa còn lại trong lộ trình và ghi lý do. Nếu muốn tự chọn khóa gợi ý, bạn điền mã khóa.', 'think'),
    C('upsell', F('UPSELL', ['text']), 'Lời mời trên thẻ', 'Đây là câu ngắn trên thẻ nâng cấp ở trang Khóa học. {khoa} là các khóa đã có, {tronbo} là tên Trọn bộ, {gia} là giá phải trả.'),

    /* Bạn đồng hành: một bé */
    C('buddy', `.qtr-f:has([data-p$='"color"]'])`, 'Màu chính của bé', 'Màu tên và thẻ của bé trong bài học.', 'hi'),
    C('buddy', `.qtr-f:has([data-p$='"accent"]'])`, 'Màu nhấn toàn trang', 'Khi học viên chọn bé này, nút chính, mục đang chọn và liên kết sẽ đổi sang màu này. App tự chỉnh đậm nhạt cho dễ đọc, bạn xem màu thật ở ô xem trước.'),
    C('buddy', `.qtr-f:has([data-p$='"pitch"]'])`, 'Câu tự giới thiệu', 'Câu bé nói ở màn chọn bé lần đầu vào app. Ngắn, đúng tính cách.'),
    C('buddy', '.qtr-groups', 'Câu thoại theo tình huống', 'Đây là lời bé nói khi học viên làm đúng, làm sai hay được combo. Mỗi tình huống có nhiều câu và app chọn ngẫu nhiên. Bạn thêm câu mới bằng nút Thêm dòng.', 'combo'),

    /* Khóa học: danh sách khóa và trang riêng từng khóa */
    S('courses', 'course-list', 'Các khóa', 'Mỗi khóa có một thẻ, ghi số bài đã có nội dung, số đề luyện và đề thi thử. Bạn bấm vào thẻ để mở trang riêng của khóa, hoặc bấm Soạn bài học để vào thẳng trình soạn.', 'hi'),
    S('course', 'tabs', 'Mọi thứ của một khóa', 'Trang của khóa có bốn thẻ là Bài học, Trang giới thiệu, Đề của khóa và Thông tin. Giá khóa được sửa ở mục Bán hàng.', 'hi'),
    S('course', 'course-soan', 'Soạn bài học', 'Nút này mở trình soạn của đúng khóa đang xem. Bạn chọn bài, chọn phần rồi sửa từng câu, và xem trước như học viên ngay bên cạnh.', 'think'),

    /* Module */
    S('modhub', 'mod-list', 'Các module', 'Mỗi module có một thẻ. Bạn bấm vào để sửa nội dung, còn tên và mô tả nằm ở thẻ Thông tin.', 'hi'),

    /* Tour, mẹo, hướng dẫn quản trị */
    S('tourcfg', 'ed-row', 'Các bước hướng dẫn', 'Mỗi dòng là một bước, gồm trang, chỗ chỉ vào, tiêu đề và lời. Bạn tắt Đang dùng để ẩn bước, bấm mũi tên để đổi thứ tự. Lời nên dài 1–2 câu.', 'hi'),
    S('tourcfg', 'tabs', 'Các thẻ', 'Mục này có hai thẻ là Trang quản trị và Cổng Mentor. Tour học viên nằm ở nhóm Hướng dẫn học viên. Các việc ở trang Hướng dẫn sử dụng thì sửa ở thẻ Sửa sổ tay công việc của trang đó.', 'think'),
    S('tourcfg', 'ed-status', 'Xem thử ngay', 'Các nút Xem thử chạy hướng dẫn của trang đó như với người mới. Khi bạn sửa lời, người đã xem không phải xem lại. Khi bạn thêm bước ở chỗ mới, họ chỉ thấy bước mới.', 'think'),

    /* Bài học viên nộp */
    S('baitap', 'hw-head', 'Bài học viên nộp', 'Bài học viên nộp ở cuối bài học nằm ở đây. Bạn bấm Chấm bài rồi nhập điểm và nhận xét, hoặc bật Cho học viên sửa và nộp lại. Khi lưu, kết quả có hiệu lực ngay mà không cần xuất bản.', 'hi'),
    /* Phản ánh */
    S('reports', 'rp-filter', 'Lọc theo trạng thái', 'Trang này mở sẵn các phản ánh Mới. Xử lý xong, bạn đổi sang Đang xử lý, Đã sửa hoặc Bỏ qua để danh sách gọn lại.', 'hi'),
    S('reports', 'rp-table', 'Mở đúng chỗ cần sửa', 'Mỗi dòng ghi chỗ học viên gặp lỗi, lời mô tả, tên và số để nhắn lại. Bạn bấm Sửa câu này: lời phản ánh ghim ở đầu trình soạn, sửa xong bấm Đã sửa ngay ở đó.', 'think'),

    /* Yêu cầu tư vấn */
    S('consults', 'cs-filter', 'Học viên cần tư vấn', 'Đây là những học viên muốn hỏi trước khi mua. Trang này mở sẵn các yêu cầu Mới.', 'hi'),
    S('consults', 'cs-table', 'Gọi rồi đổi trạng thái', 'Bạn đọc câu học viên muốn hỏi rồi gọi hoặc nhắn Zalo theo số trên dòng. Sau đó, bạn đổi sang Đã liên hệ, Đã mua hoặc Chưa mua để danh sách gọn lại.', 'think'),
    /* Tài khoản Mentor: tài khoản Cổng Mentor */
    S('mteam', 'mt-link', 'Mới: Cổng Mentor', 'Mentor đăng nhập ở Cổng Mentor theo link này. Bạn chép link và gửi cho Mentor cùng mã đăng nhập.', 'hi'),
    S('mteam', 'mt-demo', 'Mới: mã dùng thử', 'Mã này hiện ở dưới khung đăng nhập Cổng Mentor (mặc định là mentor-12345) để người xem thử vào được với tên Mentor bạn chọn bên cạnh. Đổi xong, bạn bấm Lưu thay đổi. Khi chạy thật, bạn nhớ xóa mã này.', 'hi'),
    S('mteam', 'mt-list', 'Danh sách Mentor', 'Mỗi Mentor có một thẻ, gồm tên học viên nhìn thấy và mã đăng nhập. Khi Mentor nghỉ, bạn chọn Tạm khóa rồi bấm Lưu thay đổi.'),
    S('mteam', 'mt-code', 'Mã đăng nhập', 'Khi bạn bấm Tạo mã đăng nhập, app hiện mã và link để gửi cho Mentor. Bạn không xem lại mã được về sau. Nếu Mentor quên, bạn tạo mã mới và mã cũ sẽ ngừng dùng được ngay.', 'think'),
    S('mtiss', 'mt-issues', 'Sự cố Mentor báo', 'Khi Mentor báo sự cố ở Cổng Mentor, sự cố hiện ở đây kèm số đỏ trên menu. Xử lý xong, bạn bấm Đã xử lý. Sự cố cũ vẫn xem lại và mở lại được ở cuối trang.', 'hi'),
    S('mentorq', 'mq-server', 'Mới: Nối máy chủ và Zoom', 'Ô này cho biết máy chủ đã kết nối chưa và Zoom đã sẵn sàng chưa. Đăng nhập trang quản trị bằng mật khẩu máy chủ thì xem được các phòng, lưu tài khoản Mentor và cộng bù.', 'hi'),
    S('mentorq', 'mq-zoom', 'Mới: phòng và tài khoản Zoom', 'Bạn đổi phòng Zoom hoặc đổi cả tài khoản Zoom ngay tại đây. Dán lời mời Zoom vào ô đầu, app tự tách số phòng, mật mã và link. Máy chủ hỏi Zoom trước rồi mới lưu, đổi nhầm thì bấm Quay lại cấu hình trước.', 'think'),
    S('mentorq', 'mq-rooms', 'Mới: Mentor đang trực', 'Mỗi phòng có một dòng, ghi Mentor nào đang trực và đang làm gì. Nếu Mentor làm sai quy định, bạn bấm Mời ra và khóa. Mentor sẽ rời phòng ngay, học viên trở về đầu hàng chờ và tài khoản bị tạm khóa. Bạn mở lại ở thẻ Tài khoản.', 'think'),
    S('mentorq', 'mq-turns', 'Mới: lượt đã gặp và cộng bù', 'Với Mentor theo ngày, lượt đầu tiên trong ngày trừ 1 ngày. Nếu có sai sót như video lỗi, Mentor vắng hay trừ nhầm, bạn bấm Cộng bù và ghi lý do. Học viên được cộng lại ngày và thấy lý do trong app.', 'ok'),
    S('mentorcfg', 'mq-cfg', 'Mới: cài đặt Hỏi Mentor', 'Ở đây bạn sửa chữ trên nút Hỏi Mentor câu này (qBtn), gợi ý trong ô hỏi nhanh (qPh), lời mời mua gói (qBuy), số câu hỏi thử (freeAsks), hạn dùng ngày Mentor (validMonths), thời lượng mỗi lượt, số giây chờ và số lần gọi.', 'think'),
    S('mentorcfg', 'mq-days', 'Ngày trực trong tuần', 'Tích những ngày có Mentor trực. Bỏ tích hết là trực mọi ngày.', 'ok'),
    S('mentorcfg', 'mq-text', 'Mới: chữ trên trang Hỏi Mentor', 'Bạn bấm để mở toàn bộ chữ của trang Hỏi Mentor. Mỗi dòng có nhãn cho biết chữ đó hiện ở đâu. Bạn giữ nguyên {n}, {time}, {room} vì app tự điền số, giờ và tên phòng.', 'hi'),

    /* Học viên */
    Object.assign(C('taitro', "[data-tta='addng']", 'Thêm trưởng nhóm', 'Điền tên, nhóm phụ trách và số suất. Lưu xong có mã trưởng nhóm và lời nhắn để gửi. Mã này chỉ mở trang trưởng nhóm, không vào được trang quản trị.', 'think'), { srv: 1 }), /* nút chỉ có khi máy chủ trả danh sách: afi-test.js kiểm */
    C('taitro', '.qtr-tabs', 'Các thẻ của mục này', 'Đợt tài trợ: tặng khóa nào, mấy tháng, kèm gì. Mã đã phát: ai dùng mã nào, đang có gói nào, từ đó mở được tài khoản của người đó.', 'win'),
    S('hocvien', 'hv-loc', 'Danh sách học viên', 'Mọi tài khoản học viên nằm ở đây. Gõ số điện thoại hoặc tên để tìm, bấm vào một người để xem lộ trình, khóa đã mua, Mentor còn lại.', 'think'),

    /* Nhân viên, chờ duyệt */
    S('nhanvien', 'nv-them', 'Thêm nhân viên', 'Điền tên, số điện thoại, chọn chức danh. Lưu xong có mật khẩu để gửi riêng cho người đó.', 'hi'),
    S('nhanvien', 'nv-cay', 'Cây nhân sự', 'Người quản lý ở trên, người trong nhóm thụt vào bên dưới. Ai nghỉ thì bấm Khóa, máy của người đó thoát ngay.', 'think'),
    S('choduyet', 'cd-ds', 'Chính sách chờ duyệt', 'Leader soạn ưu đãi, đợt tài trợ thì nằm ở đây. Bạn so cột Đang chạy với cột Xin đổi thành, rồi bấm Duyệt hoặc Từ chối.', 'hi'),

    /* Đăng ký thi */
    S('examregs', 'er-filter', 'Đăng ký theo trạng thái', 'Đăng nhập bằng mật khẩu máy chủ là thấy danh sách. Mục Đang xử lý có mọi đăng ký chưa xong, đăng ký gấp nằm trên cùng. Bạn bấm Mở để xem thông tin và tuần học viên muốn thi.', 'hi'),
    S('examregs', 'er-links', 'Tra lịch thi', 'Danh bạ đơn vị tổ chức thi có link tới trang lịch của từng nơi. Học viên không thấy danh bạ này.', 'think'),
    S('examreg', 'er-update', 'Cập nhật cho học viên', 'Tìm được lịch thì bạn chọn Chờ học viên chốt lịch, ghi nơi thi, ngày thi, lệ phí. Học viên bấm đồng ý trong app thì bạn đăng ký rồi chuyển sang Đã đăng ký thi.', 'hi'),

    /* Xuất bản & sao lưu */
    S('publish', 'pub-preview', 'Bước 1: xem trước', 'Bạn bật Xem trước bản nháp rồi mở app trên máy này để kiểm tra. Học viên khác chưa bị ảnh hưởng.', 'hi'),
    S('publish', 'pub-file', 'Bước 2: xuất bản', 'Bạn tải file content-data.js và đưa lên website, thường là nhờ người phụ trách kỹ thuật. File lên xong, bạn bấm Đánh dấu đã xuất bản. Trước đó học viên vẫn thấy bản cũ.', 'think'),
    S('publish', 'pub-backup', 'Nhớ sao lưu', 'Bản nháp chỉ nằm trong trình duyệt này, nên sẽ mất nếu bạn xóa dữ liệu duyệt web hoặc đổi máy. Bạn nên tải bản sao lưu sau mỗi buổi làm việc. Khi sang máy khác, bạn chọn Nhập từ file sao lưu.', 'sad'),

    /* Nội dung cần xem lại */
    S('pace', 'center', 'Câu nên sửa trước', 'Ở đây có những câu học viên làm lâu bất thường hoặc hay sai, kèm gợi ý nên sửa gì. Khi chưa đủ số liệu thật, bảng dùng số liệu mẫu và có ghi rõ.', 'think'),

    /* Lịch sử */
    S('history', 'center', 'Lịch sử thay đổi', 'Đây là 50 lần lưu gần nhất trên trình duyệt này để bạn biết đã sửa gì, lúc nào. Muốn quay lại bản trước, bạn bấm Quay về bản trước ở lần lưu đó.', 'think')
  ];

  /* Sổ tay công việc (trang Hướng dẫn sử dụng): việc người quản trị hay làm, các bước bằng lời thường.
     open: link mở trang; tour: mã trang có hướng dẫn để nút Chỉ tôi làm chạy. Sửa được ở admin › Hướng dẫn nhân sự › Hướng dẫn sử dụng › thẻ Sửa sổ tay công việc. */
  const G = (group, title, when, steps, open, tour) => ({ group, title, when, steps, open: open || '', tour: tour || '', on: true });
  A.ADMIN_GUIDES = [
    G('Trợ lý bé', 'Thêm câu trả lời cho trợ lý bé', 'Khi học viên hay hỏi một điều mà bé chưa biết, hoặc chính sách của trung tâm thay đổi.', [
      'Mở Trải nghiệm học viên › Thư viện kiến thức trợ lý.', 'Gõ thử câu hỏi ở ô Thử hỏi bé, viết như học viên hay gõ, để xem bé đang trả lời thế nào.', 'Bé chưa biết thì bấm Thêm câu trả lời cho câu này. Trả lời sai ý thì bấm Sửa câu này.', 'Điền thêm nhiều cách hỏi, mỗi dòng một cách. Giá, số điện thoại, giờ Mentor thì bấm Chèn số tự động, đừng gõ tay.', 'Lưu, thử hỏi lại, rồi Xuất bản.', 'Mỗi tuần mở thẻ Chưa trả lời được để bổ sung các câu học viên đã hỏi.'], '#/thu-vien-tro-ly'),
    G('Soạn nội dung', 'Sửa hoặc thêm câu trong một bài học', 'Khi phát hiện câu sai đáp án, lời giải thích chưa rõ, hoặc cần thêm hoạt động.', [
      'Mở Nội dung học › Khóa học, bấm khóa cần sửa, bấm Mở trình soạn bài học.', 'Ở cây bên trái chọn bài, rồi phần.', 'Bấm số câu trên dải để sửa, hoặc ô + để thêm câu từ mẫu.', 'Điền đề, phương án, bấm chữ cái để chọn đáp án đúng, viết lời giải thích.', 'Nhìn khung xem trước bên phải để chắc học viên thấy đúng.', 'Trình soạn tự lưu nháp. Khi xong cả đợt, sang Xuất bản & sao lưu.'], '#/soan/khoa-hoc', 'soan'),
    G('Soạn nội dung', 'Nhập chương trình cho từng tốc độ học', 'Khi bộ phận học thuật có chương trình mới cho tốc độ Bình thường, Nhanh hay Cấp tốc của một chặng.', [
      'Mở trình soạn, vào Khóa học, kéo xuống bảng Chương trình theo tốc độ.', 'Bấm ô của chặng và tốc độ cần nhập. Chưa có thì bấm Tạo chương trình.', 'Ở thẻ Các bài trong lộ trình, bấm Dán từ Excel rồi dán bảng, chép cả dòng tiêu đề (Bài học, Chủ đề, Mục tiêu, Loại). App đếm số bài nhận được và báo dòng cần sửa.', 'Ở thẻ Tốc độ học, chọn Tự học trên app hoặc Lớp có giáo viên, ghi đầu vào cần có. App sẽ hỏi học viên đã đủ mức đó chưa.', 'Soạn bài cho từng bài học, bấm Cho học viên chọn, rồi Xuất bản.'], '#/soan/khoa-hoc'),
    G('Soạn nội dung', 'Soạn bài video tương tác (TOEIC)', 'Khi có video YouTube mới cho một bài TOEIC, hoặc cần đổi chỗ dừng, câu hỏi, đường rẽ.', [
      'Đăng video lên YouTube, để Công khai hoặc Không công khai, bật Cho phép nhúng. Dùng kênh của trung tâm, không bật kiếm tiền, không dùng nhạc hay hình có bản quyền để ít bị chèn quảng cáo. YouTube vẫn có quyền tự chèn; muốn chắc chắn không có thì dán link file mp4 thay cho link YouTube. Lúc quay nên chừa 1 giây hình đứng yên ở cuối mỗi đoạn có câu hỏi.', 'Mở trình soạn, chọn khóa TOEIC, chọn bài. Bài còn trống thì bấm Tạo khung Video + Bài luyện.', 'Dán link vào ô Link YouTube, thấy dòng Đã nhận video là đúng.', 'Video dài: bấm Mở video, đặt điểm chạm, xem tới chỗ cần hỏi rồi bấm Thêm điểm chạm ở đây. Làm lại cho tới hết video, mỗi lần bấm là một chấm trên thanh hành trình của học viên.', 'Bài demo cho người xem thử: chọn Có, tua được ở mục Cho phép bấm nhanh. Bài học thật để Không.', 'Muốn chỉnh mốc: xem tới chỗ cần dừng rồi bấm Lấy mốc ở ô Dừng ở của đoạn đó. Gõ tay 1:24 cũng được.', 'Mỗi đoạn: đặt tên, viết ghi chú ngắn, thêm câu hỏi nếu muốn video dừng để hỏi.', 'Ở Video chạy tiếp tới đâu: chọn đoạn khi trả lời đúng, khi trả lời sai. Muốn mỗi phương án đi một đường thì bấm Rẽ riêng theo từng phương án.', 'Muốn thầy giải thích riêng từng đáp án: quay các đoạn đó ở cuối video, rồi bấm Tạo đoạn video giải thích cho từng câu trả lời và đặt giờ cho từng đoạn. Chưa quay được thì bấm Viết lời giải thích riêng từng phương án để hiện bằng chữ.', 'Ô Hướng dẫn của bài để trống thì app tự ghi số điểm tương tác. Tự viết thì gõ {n} ở chỗ cần số.', 'Đoạn giảng lại cho người trả lời sai cũng là một đoạn trong danh sách. Câu hỏi trong đoạn đó không tính điểm.', 'Làm thử ở khung xem trước cả đường đúng lẫn đường sai, hết lỗi thì xuất bản.'], '#/soan/khoa-hoc/toeic-450/0/0/0', 'soan'),
    G('Soạn nội dung', 'Gửi tài liệu, giao bài cuối bài học', 'Khi muốn học viên có tài liệu hoặc bài làm thêm sau một bài học. Dùng được cho mọi khóa.', [
      'Mở trình soạn, chọn khóa, chọn bài, kéo xuống thẻ Tài liệu gửi học viên và Bài giao cuối bài học.', 'Tài liệu: điền tên và link. Link Google Drive thì đặt quyền Bất kỳ ai có link đều xem được.', 'Bài giao: điền tên bài và yêu cầu, thêm link đề bài nếu có.', 'Lưu, xuất bản. Học viên thấy ở trang cuối bài học, mở tài liệu là được ghi Đã nhận.', 'Bài học viên nộp nằm ở mục Bài học viên nộp.'], '#/soan/khoa-hoc', 'soan'),
    G('Học viên & kỳ thi', 'Chấm bài học viên nộp', 'Mỗi ngày, khi menu Bài học viên nộp có số đỏ. Mentor có mã riêng chấm được ở Cổng Mentor.', [
      'Mở Bài học viên nộp, thẻ Chờ chấm.', 'Bấm Chấm bài: đọc bài, mở link hoặc ảnh, bấm vào ảnh để phóng to.', 'Nhập điểm, viết nhận xét. Cần học viên sửa thì bật Cho học viên sửa và nộp lại, lúc này điểm để trống cũng được.', 'Bấm Lưu điểm: học viên thấy điểm và nhận xét, không cần xuất bản.', 'Đổi thang điểm, sửa chữ trên thẻ: thẻ Chữ & thang điểm.'], '#/bai-nop', 'baitap'),
    G('Soạn nội dung', 'Dán nhanh cả bài từ handout Word, Excel', 'Khi đã có sẵn handout và muốn đưa vào app thay vì gõ từng câu.', [
      'Mở đúng bài học và phần trong trình soạn.', 'Bấm Nhập nhiều câu ở dưới dải câu.', 'Dán chữ từ Word, Excel, hoặc chọn file (Word, Excel, CSV, TXT).', 'App tách thành từng câu: xem lại, sửa câu tách sai, rồi bấm thêm.', 'Danh sách dài (từ vựng, phương án) còn có nút Dán nhiều dòng hoặc Dán từ Excel ngay trong ô.', 'Bấm nút lỗi trên cùng để chắc không còn câu thiếu đáp án.'], '#/soan/khoa-hoc', 'soan'),
    G('Soạn nội dung', 'Tạo bài học mới', 'Khi bài học trong lộ trình chưa có nội dung.', [
      'Trong trình soạn chọn khóa, rồi bài còn trống.', 'Bấm Thêm phần, hoặc Tạo khung 5 phần (Vocabulary, Noticing, Grammar, Practice, phần kỳ thi). Khóa TOEIC thì bấm Tạo khung Video + Bài luyện.', 'Đổi tên phần, số phút cho đúng handout.', 'Thêm câu cho từng phần bằng ô + hoặc Nhập nhiều câu.'], '#/soan/khoa-hoc', 'soan'),
    G('Soạn nội dung', 'Soạn đề luyện tập', 'Khi thêm đề luyện Nghe, Đọc, Viết, Nói cho một khóa.', [
      'Mở Nội dung học › Luyện tập.', 'Chọn khóa và kỹ năng ở cây bên trái, mở đề hoặc thêm đề.', 'Điền Thông tin đề: tên, trình độ, thời gian, Thuộc khóa.', 'Thêm câu bằng ô + hoặc Nhập nhiều câu; đề nghe cần lời đọc hoặc link file mp3.', 'Xem trước để thử bấm giờ và chấm điểm.'], '#/soan/luyen-tap', 'soan-lt'),
    G('Soạn nội dung', 'Soạn đề luyện Tổng hợp', 'Khi muốn thêm một đề luyện trộn nhiều dạng bài. Đề VSTEP, APTIS đã được app trích sẵn từ đề Thi thử.', [
      'Mở Nội dung học › Luyện tập, chọn khóa rồi mục Tổng hợp ở cây bên trái, bấm Thêm đề (có sẵn 4 phần Nghe, Đọc, Viết, Nói).', 'Ở dải Các phần của đề: ô + để thêm phần và chọn kỹ năng, kéo để đổi thứ tự, Xóa để bỏ phần.', 'Mỗi phần điền Dạng bài và Gợi ý cách làm, rồi soạn câu như đề một kỹ năng (dán nhiều câu cũng được).', 'Đừng lấy lại câu của đề thi thử, để lúc thi thử học viên gặp câu mới.', 'Xem trước để thử từng phần. Xóa hết đề Tổng hợp thì app hiện lại bộ đề mẫu, nên giữ ít nhất một đề.'], '#/soan/luyen-tap/mixed', 'soan-lt'),
    G('Soạn nội dung', 'Soạn đề thi thử', 'Khi thêm đề thi thử đủ kỹ năng.', [
      'Mở Nội dung học › Thi thử, bấm Thêm đề và chọn dạng (VSTEP, A2, APTIS), hoặc nhân bản một đề có sẵn.', 'Đi lần lượt từng kỹ năng, phần, bài, câu.', 'Bài đọc, bài nghe soạn một lần, các câu con dùng chung.', 'Không còn lỗi mới xuất bản được.'], '#/soan/thi-thu', 'soan-tt'),
    G('Soạn nội dung', 'Sửa ngay trên app học viên', 'Khi đang xem app và thấy chỗ cần sửa, không muốn đi tìm trong trang quản trị.', [
      'Mở app trên máy này, bấm bánh răng Quản trị ở thanh trên cùng rồi bật Sửa trực tiếp tại giao diện.', 'Mọi trang có nút Chọn chỗ để sửa: bấm vào bất kỳ chữ hay ảnh nào. Chữ lấy từ nội dung soạn thì ngăn soạn mở đúng ô đó; chữ của giao diện (menu, nút, nhãn) thì sửa ngay tại chỗ, lưu vào Trải nghiệm học viên › Chữ trên app › thẻ Đã sửa trực tiếp trên app.', 'Trang có mục soạn riêng còn có nút Sửa trang này: mở ngăn soạn bên phải, đúng mục đang xem.', 'Sửa đến đâu trang học viên đổi đến đó; bấm chữ trên trang để nhảy tới đúng ô, bấm vào ô thì trang tô sáng chỗ đó. Ngược lại, trong trang quản trị bấm vào một ô rồi bấm Xem trên app để mở đúng chỗ đó trên app.', 'Ở trang có tour, nút Thêm bước tour cho chỉ vào một chỗ để thêm bước hướng dẫn học viên.', 'Thay đổi vào bản nháp; vẫn phải xuất bản trong trang quản trị.'], '', ''),
    G('Soạn nội dung', 'Sửa thông tin khóa, giới thiệu khóa', 'Khi đổi tên khóa, ảnh bìa, mô tả, phần dành cho ai, học xong làm được gì.', [
      'Mở Nội dung học › Khóa học, bấm khóa cần sửa.', 'Thẻ Trang giới thiệu: dành cho ai, trọng tâm, học xong làm được gì. Thẻ Thông tin: tên, mục tiêu, số bài, ảnh bìa.', 'Bấm Lưu thay đổi ở thanh dưới.', 'Mở app để xem trước.'], '#/khoa-hoc', 'courses'),
    G('Soạn nội dung', 'Sửa nội dung một module', 'Khi thêm topic, bài chép, bài nói, câu mẫu, hoặc đổi tên, mô tả.', [
      'Mở Nội dung học › Module, bấm module cần sửa.', 'Các thẻ đầu là nội dung của module (vd. Bộ sưu tập từ vựng có Topic, Từ cho Sổ tay, Hình flashcard).', 'Thẻ Thông tin: tên, mô tả, công tắc Hiện ở menu trái.', 'Lưu, xem trước, xuất bản.'], '#/module', 'modhub'),
    G('Bán hàng', 'Đổi giá gói học', 'Khi trung tâm đổi bảng giá.', [
      'Mở Bán hàng › Trang chọn lộ trình › nhóm Bảng giá theo tháng.', 'Gõ giá mới vào ô của số tháng cần đổi.', 'Giá Mentor: Bán hàng › Bảng giá, thẻ Mentor và thẻ Mentor 1-1, Giáo viên 1-1.', 'Lưu, mở app xem trang thanh toán, rồi xuất bản.'], '#/chon-lo-trinh', 'goalcfg'),
    G('Bán hàng', 'Tạo mã giới thiệu', 'Khi chạy ưu đãi hoặc cho học viên nội bộ.', [
      'Mở Bán hàng › Mã giới thiệu, bấm Thêm mã.', 'Điền mã, tên, Giảm % hoặc Giảm thêm (số tiền), Hạn dùng.', 'Bật Đang nhận mã. Muốn ngừng thì tắt, không cần xóa.', 'Lưu và xuất bản.'], '#/ma-gioi-thieu', 'promos'),
    G('Quản lý tài trợ', 'Tài trợ khóa học cho câu lạc bộ', 'Khi muốn trưởng câu lạc bộ tự cấp khóa học cho thành viên, trong số suất trung tâm đặt.', [
      'Mở Quản lý tài trợ, bấm Thêm trưởng nhóm.', 'Điền họ tên, số điện thoại, chọn trường và nhóm phụ trách, điền số suất, rồi lưu.', 'Bấm Chép lời nhắn, gửi riêng cho trưởng nhóm. Trong đó có link và mã trưởng nhóm của họ. Mã này chỉ mở trang trưởng nhóm, không vào được trang quản trị.', 'Trưởng nhóm tự lấy mã, gửi voucher cho từng người. Người nhận mở link, tạo tài khoản là vào học.', 'Thẻ Mã đã phát: xem ai đã dùng mã nào, sửa gói, thu hồi, mở tài khoản của người đó.'], '#/tai-tro', ''),
    G('Quản lý tài trợ', 'Cho cả nhóm học bằng một mã', 'Khi muốn nhân viên hoặc một nhóm người tự tạo tài khoản và có gói học ngay.', [
      'Mở Quản lý tài trợ, thẻ Mã giới thiệu. Chưa có mã cần dùng thì bấm Thêm mã.', 'Bấm Chép link rồi gửi cho nhóm. Người nhận mở link, điền tên, số điện thoại, mật khẩu là vào học. Muốn gõ tay thì bấm dòng Có mã giới thiệu? ở hộp Tạo tài khoản.', 'Bấm Sửa để đổi số người tối đa, ngày cuối nhập mã, số tháng học, số tháng Mentor.', 'Bấm Ai đã dùng để xem từng người, bấm Xem, thu hồi khi cần đóng gói của một người.', 'Đủ người rồi thì bấm Tắt mã. Người đã nhận vẫn học tới hết hạn.'], '#/tai-tro-gioi-thieu', ''),
    G('Bán hàng', 'Đổi gợi ý học tiếp (khi bán lẻ khóa)', 'Chỉ dùng khi tắt Bán theo tháng. Khi đổi khóa gợi ý, chạy giảm thêm cho học viên nâng cấp, hoặc tạm ẩn thẻ nâng cấp.', [
      'Tắt Bán theo tháng thì mục này hiện ở menu: Bán hàng › Gợi ý học tiếp (khi bán lẻ khóa).', 'Khóa gợi ý: để trống là tự theo lộ trình, hoặc điền mã khóa trung tâm muốn gợi ý.', 'Giá nâng cấp tự tính: giá Trọn bộ trừ số học viên đã trả cho khóa lẻ cùng kỳ thi. Muốn giảm thêm thì điền Giảm thêm (đồng).', 'Có giảm thêm thì đặt số giờ đếm ngược (từ lần đầu học viên thấy) hoặc ngày kết thúc chung.', 'Sửa nhãn, lời mời, chữ trên nút nếu cần. Tắt Đang mời nâng cấp để ẩn thẻ.', 'Lưu, mở app xem trang Khóa học và trang thanh toán, rồi xuất bản.'], '#/uu-dai-khoa-them', 'upsell'),
    G('Bán hàng', 'Bật bán thật', 'Khi đã có số tài khoản, người trực đơn và giá đã chốt.', [
      'Mở Tổng quan › Sẵn sàng mở bán, làm hết các dòng ghi Còn thiếu.', 'Đăng nhập bằng mật khẩu máy chủ. Từ lúc bật, trang quản trị chỉ nhận mật khẩu đó.', 'Gạt Đang bán thật và Hiện trên Google, rồi xuất bản.', 'Tự mua thử một đơn nhỏ từ điện thoại, xác nhận đơn, xem khóa có mở không.'], '#/mo-ban', ''),
    G('Cài đặt', 'Đổi mã Facebook, Google để đo quảng cáo', 'Khi đổi Pixel, Tag Manager hoặc xác minh lại tên miền app.', [
      'Mở Cài đặt › Đo lường quảng cáo.', 'Dán mã vào đúng ô. Ô chỉ nhận mã, không nhận cả đoạn script.', 'Muốn ngừng đo thì gạt công tắc sang Đang tắt.', 'Xuất bản, đợi khoảng một phút rồi mới bấm Xác minh bên Facebook hoặc Google.'], '#/do-luong', ''),
    G('Bán hàng', 'Học viên quên mật khẩu', 'Khi học viên nhắn không đăng nhập được.', [
      'Chỉ làm khi tin nhắn tới từ đúng Zalo của số điện thoại đó.', 'Mở Học viên ở menu, tìm số điện thoại, bấm vào tên.', 'Bấm Cấp mật khẩu tạm ở mục Tài khoản, rồi bấm Chép tin nhắn rồi gửi cho học viên. Mật khẩu tạm chỉ dùng một lần, nhắc học viên vào ngay rồi đổi.', 'Khóa và tiến độ của học viên giữ nguyên.'], '#/hoc-vien', ''),
    G('Bán hàng', 'Cấp gói cho học viên trả tiền ngoài app', 'Khi học viên đóng tiền gói app hoặc Mentor ngoài app, trung tâm đền bù, tặng học bổng.', [
      'Mở Học viên ở menu, tìm số điện thoại, bấm vào tên.', 'Bấm Cấp gói, nhập số tháng app hoặc số ngày Mentor đã thỏa thuận. Buổi Mentor 1-1, Giáo viên 1-1 không cấp ở đây, bạn ghi ở bảng theo dõi của trung tâm.', 'Đọc lại tên học viên trong hộp, ghi lý do, rồi bấm Cấp gói.', 'Học viên chưa có tài khoản thì vẫn cấp được. Dặn học viên tạo tài khoản bằng đúng số đó.', 'Cấp nhầm mà học viên chưa nhận: bấm Rút lại ở Lịch sử. Đã nhận thì bấm Thu hồi, rồi cấp lại số đúng.'], '#/hoc-vien', ''),
    G('Bán hàng', 'Thu hồi gói, tạm khóa tài khoản', 'Khi đã hoàn tiền, cấp nhầm, hoặc tài khoản vi phạm điều khoản.', [
      'Mở Học viên ở menu, bấm vào tên học viên.', 'Thu hồi: bấm Thu hồi ở dòng gói cần đóng, ghi lý do. Học viên đọc được lý do này.', 'Gói đóng khi app của học viên mở và có mạng. Tiến độ học vẫn còn.', 'Gói từ mã tài trợ: muốn trả lại suất thì thu hồi ở mục Tài trợ thành viên, thẻ Mã đã phát.', 'Tạm khóa: bấm Tạm khóa ở mục Tài khoản, ghi lý do. Muốn cho học lại thì bấm Mở khóa.'], '#/hoc-vien', ''),
    G('Nhân sự', 'Thêm nhân viên mới', 'Khi có người mới vào làm hoặc đổi việc.', [
      'Mở Nhân sự › Nhân viên, bấm Thêm nhân viên.', 'Điền tên, số điện thoại, chọn chức danh và người quản lý. Dưới ô chức danh có ghi người đó làm được gì.', 'Bấm Lưu, rồi bấm Chép tin nhắn và gửi riêng cho người đó. Đóng hộp là không xem lại được mật khẩu.', 'Người đó mở trang quản trị, đăng nhập bằng số điện thoại. Mentor thì vào Cổng Mentor.', 'Quên mật khẩu thì bấm Mật khẩu mới. Nghỉ làm thì bấm Khóa, máy của người đó thoát ngay.'], '#/nhan-vien', 'nhanvien'),
    G('Nhân sự', 'Duyệt chính sách leader gửi', 'Khi mục Chờ duyệt có số đỏ.', [
      'Mở Nhân sự › Chờ duyệt.', 'So cột Đang chạy với cột Xin đổi thành.', 'Bấm Duyệt, hoặc Từ chối kèm lý do. Người soạn đọc được lý do này.', 'Duyệt xong có hộp nhắc Xuất bản thì bạn mở trang Xuất bản, học viên mới thấy.'], '#/cho-duyet', 'choduyet'),
    G('Bán hàng', 'Cài tài khoản nhận tiền', 'Trước khi mở bán thật.', [
      'Mở Bán hàng › Thanh toán. Bật Cho học viên tự mua trên app nếu đang tắt.', 'Điền ngân hàng, số tài khoản, tên chủ tài khoản: app tự tạo mã VietQR có sẵn số tiền và nội dung.', 'Đặt tiền tố nội dung chuyển khoản và số phút giữ đơn.', 'MoMo, ZaloPay, VNPay đang tắt sẵn, chỉ bật khi đã nối cổng thật.', 'Khi học viên chuyển khoản xong, đơn hiện ở Việc cần xử lý › Đơn chuyển khoản. Bạn đối chiếu sao kê rồi bấm Xác nhận đã nhận tiền, tài khoản của học viên sẽ tự kích hoạt.', 'Lưu, xuất bản, rồi thử một đơn trên app.'], '#/thanh-toan', 'payment'),
    G('Học viên & kỳ thi', 'Xử lý phản ánh của học viên', 'Mỗi ngày, khi menu Phản ánh có số đỏ.', [
      'Mở Phản ánh của học viên (mặc định lọc Mới).', 'Đọc vị trí và mô tả, bấm Sửa câu này để mở đúng câu.', 'Lời phản ánh ghim ở đầu trình soạn. Sửa xong bấm Đã sửa ở đó; phản ánh không đúng thì về danh sách chọn Bỏ qua.', 'Nhớ tải file xuất bản để học viên thấy bản đã sửa.'], '#/phan-anh', 'reports'),
    G('Bán hàng', 'Gọi lại học viên cần tư vấn', 'Mỗi ngày, khi menu Yêu cầu tư vấn có số đỏ.', [
      'Mở Yêu cầu tư vấn (mặc định lọc Mới).', 'Dòng ghi Qua Zalo: học viên được mở sang Zalo trung tâm, bạn trả lời trong Zalo. Dòng có số điện thoại thì gọi hoặc nhắn theo số đó. Cột Đang xem và Muốn hỏi cho biết học viên quan tâm gói nào.', 'Đổi trạng thái thành Đã liên hệ; học viên mua thì Đã mua, không mua thì Chưa mua.', 'Muốn đổi chữ hoặc tạm ẩn lựa chọn này trong app, bạn vào Bán hàng › Hỏi tư vấn trước.'], '#/yeu-cau-tu-van', 'consults'),
    G('Học viên & kỳ thi', 'Theo dõi Mentor đang trực', 'Trong giờ trực Mentor, khi cần xem các phòng.', [
      'Mentor trực, gọi video, ghi chú và trả lời tin nhắn hỏi ở Cổng Mentor (mentor.html), không ở trang quản trị.', 'Mở Mentor, thẻ Đang trực: mỗi phòng một dòng, Mentor nào đang trực và đang làm gì; trên bảng có số học viên chờ và tin nhắn hỏi chưa trả lời.', 'Mentor làm sai quy định thì bấm Mời ra và khóa: Mentor rời phòng ngay, học viên về đầu hàng chờ. Mở lại ở thẻ Tài khoản (bật Đang dùng, nghi lộ mã thì tạo mã mới).', 'Có sai sót (phòng lỗi, trừ nhầm) thì bấm Cộng bù ở bảng Lượt đã gặp.', 'Đổi khung giờ, số phòng, thời lượng mỗi lượt: thẻ Khung giờ & phòng, rồi xuất bản.'], '#/hang-cho-mentor', 'mentorq'),
    G('Học viên & kỳ thi', 'Xử lý đăng ký thi', 'Khi học viên gửi thông tin thi (menu có số đỏ).', [
      'Mở Đăng ký thi.', 'Bấm Mở ở đăng ký gấp trước, xem kỳ thi, tuần và nơi học viên muốn thi.', 'Gọi hoặc nhắn Zalo cho học viên, chuyển sang Đang tìm lịch.', 'Tìm được lịch thì chọn Chờ học viên chốt lịch, ghi nơi thi, ngày thi, lệ phí. Học viên bấm đồng ý trong app.', 'Bấm Chép để điền đơn, đăng ký với đơn vị thi, rồi chuyển sang Đã đăng ký thi. Ảnh giấy tờ thì xin học viên qua Zalo.', 'Có số báo danh, có điểm thì điền thêm.'], '#/ho-so-thi', 'examregs'),
    G('Học viên & kỳ thi', 'Tra lịch thi của các đơn vị', 'Khi cần tìm đợt thi cho học viên.', [
      'Mở Kỳ thi › Đơn vị tổ chức thi, chọn đơn vị ở nơi học viên muốn thi.', 'Mở link nguồn để xem lịch mới nhất của đơn vị.', 'Lệ phí, địa chỉ, hạn nộp đổi thì sửa luôn và sửa Ngày cập nhật.'], '#/don-vi-thi', 'examregs'),
    G('Học viên & kỳ thi', 'Tìm câu nên sửa', 'Hằng tuần, để nâng chất lượng bài.', [
      'Mở Việc cần xử lý › Câu học viên hay vấp.', 'Xem câu học viên làm lâu hoặc hay sai, đọc gợi ý ở cột Nhận xét.', 'Bấm Sửa nội dung để thêm gợi ý, làm rõ đề hoặc giải thích.'], '#/noi-dung-can-xem-lai', 'pace'),
    G('Cài đặt', 'Đổi quy tắc học, bản học thử', 'Khi muốn học dễ hoặc khó hơn, hoặc trước khi dùng thật.', [
      'Mở Cài đặt › Quy tắc học.', 'Mốc mở khóa: % đúng để mở phần, bài sau.', 'Các lựa chọn số phút học mỗi ngày, số lượt giữ chuỗi tặng sẵn.', 'Bản học thử cho khách bật, tắt ở Cài đặt › Bản học thử.', 'Lưu, xem trước, xuất bản.'], '#/quy-tac-hoc', 'rules'),
    G('Cài đặt', 'Thông tin trung tâm, chữ giao diện, danh hiệu', 'Khi đổi hotline, cơ sở, câu chào trang chủ.', [
      'Thông tin trung tâm: tên, hotline, Zalo, email, website, các cơ sở.', 'Trải nghiệm học viên › Chữ trên app: câu chào trang chủ, nhãn độ khó, lý do phản ánh.', 'Trải nghiệm học viên › Danh hiệu › thẻ Cuối phần: tên danh hiệu theo % đúng.', 'Lưu và xuất bản.'], '#/thong-tin-trung-tam', 'edit'),
    G('Bạn đồng hành & hướng dẫn', 'Sửa bé đồng hành và màu nhấn', 'Khi đổi tính cách, câu thoại hay màu của các bé.', [
      'Mở Trải nghiệm học viên › Bạn đồng hành, bấm một bé.', 'Màu chính: tên và thẻ của bé. Màu nhấn toàn trang: màu nút, mục đang chọn khi học viên chọn bé này; xem ô xem trước.', 'Câu tự giới thiệu hiện ở màn chọn bé lần đầu.', 'Câu thoại theo tình huống: mỗi tình huống nhiều câu, app chọn ngẫu nhiên.', 'Lời nhắn theo ngữ cảnh (bong bóng góc phải) ở mục riêng.'], '#/ban-dong-hanh', 'edit'),
    G('Bạn đồng hành & hướng dẫn', 'Sửa tour và mẹo cho học viên', 'Khi đổi giao diện app hoặc thêm dạng câu hỏi mới.', [
      'Mở Hướng dẫn học viên › Tour học viên hoặc Mẹo lần đầu.', 'Sửa lời, tắt bước không cần, đổi thứ tự.', 'Bấm Xem thử để chạy như học viên mới.', 'Muốn thêm bước ở một chỗ mới: trên app bật Sửa trực tiếp, bấm Thêm bước tour và chỉ vào chỗ đó.'], '#/tour-huong-dan', 'tourcfg'),
    G('Bạn đồng hành & hướng dẫn', 'Sửa hướng dẫn cho người quản trị', 'Khi bàn giao cho người mới hoặc đổi cách làm.', [
      'Mở Hướng dẫn nhân sự › Tour quản trị & Mentor › thẻ Trang quản trị (các bước chạy trên từng trang), hoặc thẻ Sửa sổ tay công việc ở trang này.', 'Sửa lời, thêm bước, tắt bước.', 'Bấm Xem thử để chạy ngay, chưa cần lưu. Lưu và xuất bản để máy khác cũng thấy.'], '#/huong-dan-quan-tri', 'tourcfg'),
    G('Lưu & xuất bản', 'Đưa thay đổi tới học viên', 'Sau mỗi đợt sửa.', [
      'Bấm Lưu thay đổi (trình soạn tự lưu): thay đổi vào bản nháp, chỉ máy này thấy.', 'Bật Xem trước bản nháp, bấm Mở app để kiểm tra.', 'Mở Xuất bản & sao lưu, bấm Tải file xuất bản.', 'Gửi file cho người phụ trách kỹ thuật (tên ghi ngay ở trang đó) để đưa lên website.', 'Bấm Đánh dấu đã xuất bản. Học viên thấy nội dung mới khi mở hoặc tải lại app.'], '#/xuat-ban', 'publish'),
    G('Lưu & xuất bản', 'Sao lưu, chuyển máy, khôi phục', 'Cuối mỗi buổi làm việc, hoặc khi đổi máy, đổi trình duyệt.', [
      'Mở Xuất bản & sao lưu, bấm Tải bản sao lưu (.json), cất vào Drive hoặc máy.', 'Sang máy khác: mở trang quản trị, Nhập từ file sao lưu, kiểm tra rồi bấm Lưu.', 'Sửa nhầm một mục: mở mục đó, Hoàn tác (nếu chưa lưu) hoặc Về nội dung gốc.', 'Xem ai sửa gì ở Lịch sử thay đổi.'], '#/xuat-ban', 'publish')
  ];

  /* Chỗ hướng dẫn có thể chỉ vào trên trang quản trị: phần tử gắn data-tour-at="<mã>" (src/admin/admin.js, studio.js).
     Thêm chỗ mới: gắn data-tour-at vào phần tử + thêm một dòng ở đây. side: phía ưu tiên đặt thẻ trên màn hình rộng. */
  A.ADMIN_TOUR_AT = {
    center: { name: 'Giữa màn hình (không chỉ vào đâu)' },
    custom: { name: 'Chỗ cụ thể trên trang (theo ô Bộ chọn, giữ nguyên)' },
    'm-guide': { name: 'Menu: Hướng dẫn sử dụng', side: 'right' },
    'gd-start': { name: 'Hướng dẫn sử dụng: nút xem lại tour' },
    'gd-limits': { name: 'Hướng dẫn sử dụng: Giới hạn hiện tại' },
    'gd-tasks': { name: 'Hướng dẫn sử dụng: danh sách việc' },
    'ed-add': { name: 'Trang sửa: thanh trên bảng (lọc, Thêm)' },
    'ed-row': { name: 'Trang sửa: dòng đầu của bảng' },
    'st-meta': { name: 'Trình soạn: Thông tin đề' },
    'st-skills': { name: 'Trình soạn: các kỹ năng của đề thi thử' },
    nav: { name: 'Menu bên trái (cả menu)', side: 'right' },
    'm-courses': { name: 'Menu: Khóa học', side: 'right' },
    'm-modhub': { name: 'Menu: Module', side: 'right' },
    'm-mtiss': { name: 'Menu: Sự cố Mentor báo', side: 'right' },
    tabs: { name: 'Thanh thẻ của trang (khóa, module, trang gộp)' },
    'course-list': { name: 'Khóa học: danh sách khóa' },
    'course-soan': { name: 'Một khóa: nút Mở trình soạn bài học' },
    'mod-list': { name: 'Module: danh sách module' },
    'm-soan-lt': { name: 'Menu: Luyện tập', side: 'right' },
    'm-soan-tt': { name: 'Menu: Thi thử', side: 'right' },
    'm-reports': { name: 'Menu: Phản ánh của học viên', side: 'right' },
    'm-hocvien': { name: 'Menu: Học viên', side: 'right' },
    'm-examregs': { name: 'Menu: Đăng ký thi', side: 'right' },
    'nv-them': { name: 'Nhân viên: Nút Thêm nhân viên' },
    'nv-cay': { name: 'Nhân viên: Cây nhân sự', srv: 1 }, /* chỉ có khi máy chủ trả danh sách: nhan-vien-ui-test.js kiểm */
    'cd-ds': { name: 'Chờ duyệt: Danh sách yêu cầu', srv: 1 },
    'm-nhanvien': { name: 'Menu: Nhân viên', side: 'right' },
    'm-choduyet': { name: 'Menu: Chờ duyệt', side: 'right' },
    'hv-loc': { name: 'Học viên: Ô tìm và hàng nút lọc', srv: 1 }, /* chỉ có khi máy chủ trả danh sách: hoc-vien-test.js kiểm */
    'm-consults': { name: 'Menu: Yêu cầu tư vấn', side: 'right' },
    'm-RULES': { name: 'Menu: Quy tắc học', side: 'right' },
    'm-PAYMENT': { name: 'Menu: Thanh toán', side: 'right' },
    'm-BUDDIES': { name: 'Menu: Bạn đồng hành', side: 'right' },
    'm-TOUR': { name: 'Menu: Tour học viên', side: 'right' },
    'm-ADMIN_TOUR': { name: 'Menu: Tour quản trị & Mentor', side: 'right' },
    'm-publish': { name: 'Menu: Xuất bản & sao lưu', side: 'right' },
    search: { name: 'Thanh trên: ô tìm kiếm' },
    preview: { name: 'Thanh trên: Xem trước bản nháp' },
    openapp: { name: 'Thanh trên: nút Mở app' },
    help: { name: 'Thanh trên: nút xem lại hướng dẫn' },
    savebar: { name: 'Thanh Lưu thay đổi (chỉ hiện khi có thay đổi)' },
    'dash-todo': { name: 'Tổng quan: Đang chờ xử lý' },
    'dash-stats': { name: 'Tổng quan: các ô số liệu' },
    'dash-draft': { name: 'Tổng quan: Thay đổi chưa xuất bản' },
    'ed-form': { name: 'Trang sửa: vùng các ô nhập' },
    'ed-status': { name: 'Trang sửa: nhãn trạng thái (gốc, nháp, đã xuất bản)' },
    'st-tabs': { name: 'Trình soạn: 3 khu Khóa học, Luyện tập, Thi thử' },
    'st-tree': { name: 'Trình soạn: cây nội dung', side: 'right' },
    'st-strip': { name: 'Trình soạn: dải câu' },
    'st-import': { name: 'Trình soạn: nút Nhập nhiều câu' },
    'st-form': { name: 'Trình soạn: câu đang sửa' },
    'st-pv': { name: 'Trình soạn: khung xem trước', side: 'left' },
    'st-status': { name: 'Trình soạn: Đã lưu nháp, Hoàn tác' },
    'st-errs': { name: 'Trình soạn: nút kiểm tra lỗi' },
    'st-publish': { name: 'Trình soạn: nút Xuất bản' },
    'rp-filter': { name: 'Phản ánh: lọc theo trạng thái' },
    'rp-table': { name: 'Phản ánh: bảng phản ánh' },
    'cs-filter': { name: 'Yêu cầu tư vấn: lọc theo trạng thái' },
    'cs-table': { name: 'Yêu cầu tư vấn: bảng yêu cầu' },
    'm-mentorq': { name: 'Menu: Mentor', side: 'right' },
    'm-mteam': { name: 'Menu: Tài khoản Mentor', side: 'right' },
    'mt-link': { name: 'Tài khoản Mentor: link Cổng Mentor' },
    'mt-list': { name: 'Tài khoản Mentor: danh sách Mentor' },
    'mt-code': { name: 'Tài khoản Mentor: mã đăng nhập' },
    'mt-demo': { name: 'Tài khoản Mentor: mã dùng thử' },
    'mt-issues': { name: 'Sự cố Mentor báo: danh sách' },
    'mqh-zoom': { name: 'Điều hành buổi: phòng Mentor', duty: 1 },
    'mqh-shift': { name: 'Điều hành buổi: Vào trực' },
    'mqh-rooms': { name: 'Điều hành buổi: các phòng' },
    'mqh-ctl': { name: 'Điều hành buổi: người trong phòng Mentor', duty: 1 },
    'mqh-room': { name: 'Điều hành buổi: thanh điều khiển', duty: 1 },
    'mqh-student': { name: 'Điều hành buổi: hồ sơ và ghi chú học viên', duty: 1 },
    'mqh-next': { name: 'Điều hành buổi: dải Hàng chờ dưới video', duty: 1 },
    'mqh-today': { name: 'Điều hành buổi: thẻ Hôm nay', duty: 1 },
    'mqh-queue': { name: 'Điều hành buổi: thẻ Hàng chờ ở cột phải (khi có người chờ)', duty: 1 },
    'mqh-note': { name: 'Điều hành buổi: ghi chú lượt dưới khung video', duty: 1 },
    'mq-wait': { name: 'Điều hành buổi: bảng người đang chờ' },
    'mq-server': { name: 'Điều hành buổi: máy chủ, Zoom' }, 'mq-zoom': { name: 'Mentor đang trực: phòng và tài khoản Zoom' },
    'mq-turns': { name: 'Điều hành buổi: lượt đã gặp và cộng bù' },
    'mq-rooms': { name: 'Mentor › Đang trực: các phòng, mời ra và khóa' },
    'mq-sum': { name: 'Mentor › Đang trực: số người chờ, câu hỏi chờ' },
    'mq-cfg': { name: 'Khung giờ & phòng Mentor: các ô cài đặt' },
    'mq-days': { name: 'Khung giờ & phòng Mentor: ngày trực' },
    'mq-text': { name: 'Khung giờ & phòng Mentor: chữ trên trang Hỏi Mentor' },
    'mq-asks': { name: 'Điều hành buổi: tin nhắn hỏi Mentor' },
    'er-filter': { name: 'Đăng ký thi: lọc theo trạng thái' },
    'er-links': { name: 'Đăng ký thi: nút Đơn vị tổ chức thi' },
    'er-update': { name: 'Một đăng ký thi: Cập nhật cho học viên' },
    'pub-preview': { name: 'Xuất bản: bước Xem trước' },
    'pub-file': { name: 'Xuất bản: bước Xuất bản cho mọi học viên' },
    'pub-backup': { name: 'Xuất bản: Sao lưu và khôi phục' }
  };
  /* Trang có hướng dẫn riêng. re: đường dẫn trang quản trị; go: link mở trang đó để xem thử.
     Thứ tự có nghĩa: trang đầu tiên khớp đường dẫn được chọn, 'edit' (mọi trang sửa còn lại) để cuối. */
  const R = (s) => new RegExp('^#\\/' + s + '$');
  A.ADMIN_TOUR_PAGES = {
    main: { name: 'Tổng quan (tour chính)', re: /^#\/?(tong-quan)?$/, go: () => '#/tong-quan' },
    guide: { name: 'Hướng dẫn sử dụng (sổ tay công việc)', re: R('huong-dan'), go: () => '#/huong-dan' },
    soan: { name: 'Trình soạn: Khóa học & bài học', re: /^#\/soan(\/khoa-hoc.*)?$/, go: () => '#/soan/khoa-hoc/' + (A.MAIN_COURSE || 'vstep-b1ft') + '/0/0' },
    'soan-lt': { name: 'Trình soạn: Luyện tập', re: /^#\/soan\/luyen-tap/, go: () => { const i = Math.max(0, (A.PRACTICE || []).filter((x) => !x._ol).findIndex((x) => x.blocks)); return '#/soan/luyen-tap/mixed/' + i + '/0'; } },
    'soan-tt': { name: 'Trình soạn: Thi thử', re: /^#\/soan\/thi-thu/, go: () => '#/soan/thi-thu/0' },
    demo: { name: 'Bản học thử', re: R('tai-khoan-mau'), go: () => '#/tai-khoan-mau' },
    rules: { name: 'Quy tắc học', re: R('quy-tac-hoc'), go: () => '#/quy-tac-hoc' },
    payment: { name: 'Thanh toán', re: R('thanh-toan'), go: () => '#/thanh-toan' },
    plans: { name: 'Bảng giá: Gói khóa học', re: R('goi-app'), go: () => '#/goi-app' },
    promos: { name: 'Mã giới thiệu', re: R('ma-gioi-thieu'), go: () => '#/ma-gioi-thieu' },
    goalcfg: { name: 'Trang chọn lộ trình', re: R('chon-lo-trinh'), go: () => '#/chon-lo-trinh' },
    early: { name: 'Early bird', re: R('early-bird'), go: () => '#/early-bird' },
    upsell: { name: 'Gợi ý học tiếp (khi bán lẻ khóa)', re: R('uu-dai-khoa-them'), go: () => '#/uu-dai-khoa-them' },
    buddy: { name: 'Một bé đồng hành', re: /^#\/ban-dong-hanh\/~[^/]+$/, go: () => '#/ban-dong-hanh/~cam' },
    courses: { name: 'Khóa học (danh sách khóa)', re: R('khoa-hoc'), go: () => '#/khoa-hoc' },
    course: { name: 'Một khóa học', re: /^#\/khoa-hoc\/[^/]+(\/de)?$/, go: () => '#/khoa-hoc/' + (A.MAIN_COURSE || 'vstep-b1ft') },
    modhub: { name: 'Module (danh sách module)', re: R('module'), go: () => '#/module' },
    mtiss: { name: 'Sự cố Mentor báo', re: R('su-co-mentor'), go: () => '#/su-co-mentor' },
    tourcfg: { name: 'Sửa tour, mẹo, hướng dẫn', re: /^#\/(tour-huong-dan|meo-lan-dau|huong-dan-quan-tri|so-tay-cong-viec)$/, go: () => '#/huong-dan-quan-tri' },
    reports: { name: 'Phản ánh của học viên', re: R('phan-anh'), go: () => '#/phan-anh' },
    baitap: { name: 'Bài học viên nộp', re: R('bai-nop'), go: () => '#/bai-nop' },
    consults: { name: 'Yêu cầu tư vấn', re: R('yeu-cau-tu-van'), go: () => '#/yeu-cau-tu-van' },
    mentorq: { name: 'Mentor › Đang trực', re: R('(hang-cho-mentor|dieu-hanh-mentor)'), go: () => '#/hang-cho-mentor' },
    mteam: { name: 'Mentor › Tài khoản', re: R('mentor-phan-ca'), go: () => '#/mentor-phan-ca' },
    mentorcfg: { name: 'Mentor › Khung giờ & phòng', re: R('khung-gio-mentor'), go: () => '#/khung-gio-mentor' },
    taitro: { name: 'Quản lý tài trợ', re: R('tai-tro(-nguoi)?'), go: () => '#/tai-tro-nguoi' },
    hocvien: { name: 'Học viên', re: R('hoc-vien'), go: () => '#/hoc-vien' },
    nhanvien: { name: 'Nhân viên', re: R('nhan-vien'), go: () => '#/nhan-vien' },
    choduyet: { name: 'Chờ duyệt', re: R('cho-duyet'), go: () => '#/cho-duyet' },
    examregs: { name: 'Đăng ký thi', re: R('ho-so-thi'), go: () => '#/ho-so-thi' },
    examreg: { name: 'Một đăng ký thi', re: /^#\/ho-so-thi\/[^/]+$/, go: () => '#/ho-so-thi' },
    publish: { name: 'Xuất bản & sao lưu', re: R('xuat-ban'), go: () => '#/xuat-ban' },
    pace: { name: 'Câu học viên hay vấp', re: R('noi-dung-can-xem-lai'), go: () => '#/noi-dung-can-xem-lai' },
    history: { name: 'Lịch sử thay đổi', re: R('lich-su'), go: () => '#/lich-su' },
    edit: { name: 'Trang sửa nội dung khác (từ vựng, module, câu thoại...)', re: /^#\/(?!soan)[\w-]/, go: () => '#/bo-tu-vung' }
  };
  /* Cổng Mentor (mentor.html): tour riêng, sửa được ở admin › Hướng dẫn nhân sự › Tour quản trị & Mentor › thẻ Cổng Mentor */
  A.MENTOR_TOUR = [
    S('main', 'center', 'Chào bạn, đây là Cổng Mentor', 'Bạn gọi video với học viên, trả lời tin nhắn hỏi và chấm bài học viên nộp ở đây. Mình dẫn bạn đi một vòng ngắn.', 'hi'),
    S('main', 'mp-now', 'Vào trực', 'Đến giờ thì bấm Vào trực: bạn được xếp vào phòng còn trống. Xong nhớ bấm Kết thúc ca ở trang Điều hành buổi.'),
    S('main', 'mp-stats', 'Số liệu của bạn', 'Số lượt đã gặp hôm nay, 7 và 30 ngày qua, tổng phút và mức hiểu bài trung bình bạn chấm sau mỗi lượt.'),
    S('main', 'mp-recent', 'Học viên gặp gần đây', 'Bấm một học viên để xem lại ghi chú và đánh giá của các lượt trước.'),
    S('main', 'mp-todo', 'Việc cần làm', 'Lượt chưa ghi chú, tin nhắn hỏi Mentor chưa trả lời. Làm hết thì ô này trống.'),
    S('main', 'nav', 'Menu', 'Điều hành buổi để gọi video, Tin nhắn hỏi để trả lời câu hỏi, Bài học viên nộp để chấm bài. Bên dưới là Học viên đã gặp và Báo sự cố. Mật khẩu, Zoom và cài đặt do quản trị lo nên không có ở đây.'),
    S('main', 'mp-user', 'Tài khoản', 'Tên bạn trực, cũng là tên học viên thấy. Dùng máy chung thì bấm Đăng xuất khi xong ca.', 'win'),
    S('mpq', 'mq-server', 'Kết nối', 'Cho biết cổng đã nối máy chủ và Zoom sẵn sàng chưa. Zoom chưa sẵn sàng thì báo quản trị ở mục Báo sự cố.'),
    S('mpq', 'mqh-shift', 'Vào trực', 'Bấm Vào trực: app tự chọn phòng còn trống (Phòng 1 trước). Các phòng đều có Mentor thì chờ phòng trống. Học viên thấy bạn theo tên tài khoản. Gần hết giờ trực app báo trước; hết giờ mà phòng rảnh, hoặc đóng trang quá 3 phút, thì ca tự kết thúc.'),
    S('mpq', 'mqh-zoom', 'Phòng Mentor ở đầu trang', 'Các nút Mời người kế tiếp, Tạm nghỉ, Kết thúc ca nằm ngay dưới khung này. Vào trực rồi cứ để trang mở, hàng trống thì chưa cần vào phòng. Có học viên vào hàng, app đổ chuông, phát câu gọi thầy và tự mở phòng Mentor ngay ở đây (bạn là chủ trì); học viên chỉ được gọi khi phòng đã mở xong. Người lạ bị mời ra sau 20 giây. Chưa có video thì khung là màn gọi: ảnh tròn, tên, dòng trạng thái; mở phòng lỗi thì báo ngay trong khung kèm nút Thử lại. Cuộn xuống thì video thu nhỏ nổi ở góc: kéo thanh trên để dời, kéo góc hoặc cạnh để phóng to thu nhỏ, bấm Về khung để quay lại.'),
    S('mpq', 'mqh-student', 'Học viên đang xem', 'Chỉ để đọc, liếc là thấy: câu hỏi và bài đính kèm, khóa đang học, tỷ lệ đậu, điểm các bài gần đây, dạng câu yếu trước và các lượt đã gặp trước. Tên và trạng thái của người đang xem nằm ở đầu thẻ Ghi chú dưới video.', 'think'),
    S('mpq', 'mqh-next', 'Dải Hàng chờ', 'Dải gọn dưới thanh điều khiển: số người chờ, người kế tiếp, số phút chờ. Nhãn vàng "tin nhắn hỏi chờ trả lời" đưa bạn tới bảng trả lời, menu Tin nhắn hỏi cũng mở bảng này. Số đỏ trên menu Điều hành buổi là người đang chờ phòng bạn. Có người chờ thì danh sách đủ nằm ở thẻ Hàng chờ đầu cột phải.', 'think'),
    S('mpq', 'mqh-queue', 'Thẻ Hàng chờ', 'Đang gặp học viên hoặc có người chờ thì thẻ này đứng đầu cột phải: dòng đầu là học viên đang trong phòng (bấm để về hồ sơ người đó), dưới là người chờ với số phút chờ, đã gặp mấy lần, câu hỏi gửi trước. Không còn học viên nào thì thẻ tự ẩn và Hôm nay trở lại đầu cột.'),
    S('mpq', 'mqh-today', 'Hôm nay', 'Các lượt bạn đã gặp xong trong ngày (khi đang gặp hoặc có người chờ, thẻ này xuống cuối cột). Bấm một tên để mở lại hồ sơ, sửa ghi chú hay giao bài, rồi bấm Về để quay lại người đang gặp.', 'think'),
    S('mpq', 'mqh-note', 'Ghi chú lượt', 'Chấm mức hiểu bài, gắn nhãn, viết Ghi chú riêng (chỉ bạn thấy) hoặc Lời dặn học viên (hiện trong app), giao bài luyện và gửi tài liệu. Đầu thẻ xanh dương kèm nút Về nghĩa là bạn đang ghi cho lượt cũ, không phải người trong video. Lượt đang diễn ra tự lưu; bài luyện chỉ đi khi bấm Giao bài.', 'think'),
    S('mpq', 'mq-wait', 'Người đang chờ', 'Xếp theo ai đến trước. Phòng trống thì bấm Mời vào.'),
    S('mpq', 'mq-asks', 'Tin nhắn hỏi Mentor', 'Câu hỏi học viên nhắn khi chưa có Mentor trực. Trả lời ở đây, học viên thấy ngay trong app.'),
    S('mpstud', 'mp-stud', 'Học viên đã gặp', 'Mỗi học viên một thẻ: số lượt, lần gặp gần nhất, ghi chú và đánh giá. Gõ tên để tìm, bấm Sửa để thêm ghi chú.'),
    S('mpissue', 'mp-issue', 'Báo sự cố', 'Chọn loại sự cố, phòng, viết ngắn chuyện gì xảy ra rồi gửi. Quản trị thấy sau khoảng 1 phút, xử lý xong sẽ báo lại bạn.')
  ];
  A.MENTOR_TOUR_AT = {
    center: { name: 'Giữa màn hình (không chỉ vào đâu)' },
    custom: { name: 'Chỗ cụ thể trên trang (theo ô Bộ chọn, giữ nguyên)' },
    nav: { name: 'Menu bên trái', side: 'right' },
    'mp-user': { name: 'Tài khoản Mentor (cuối menu)', side: 'right' },
    'mp-now': { name: 'Tổng quan: vào trực' }, 'mp-stats': { name: 'Tổng quan: số liệu' }, 'mp-recent': { name: 'Tổng quan: học viên gặp gần đây' }, 'mp-todo': { name: 'Tổng quan: việc cần làm' },
    'mq-server': { name: 'Điều hành buổi: kết nối' }, 'mqh-shift': { name: 'Điều hành buổi: vào trực' }, 'mqh-zoom': { name: 'Điều hành buổi: phòng Mentor' }, 'mqh-student': { name: 'Điều hành buổi: học viên trong lượt' }, 'mqh-next': { name: 'Điều hành buổi: dải hàng chờ' }, 'mqh-today': { name: 'Điều hành buổi: hôm nay' }, 'mqh-note': { name: 'Điều hành buổi: ghi chú lượt' }, 'mq-wait': { name: 'Điều hành buổi: người đang chờ' }, 'mq-asks': { name: 'Điều hành buổi: tin nhắn hỏi Mentor' },
    'mp-stud': { name: 'Học viên đã gặp: danh sách' }, 'mp-issue': { name: 'Báo sự cố: mẫu báo' }
  };
  A.MENTOR_TOUR_PAGES = {
    main: { name: 'Tổng quan (tour chính)', re: /^#\/?(trang-chinh)?$/, go: () => '#/trang-chinh' },
    mpq: { name: 'Điều hành buổi', re: R('hang-cho-mentor'), go: () => '#/hang-cho-mentor' },
    mpstud: { name: 'Học viên đã gặp', re: R('hoc-vien-da-gap'), go: () => '#/hoc-vien-da-gap' },
    mpissue: { name: 'Báo sự cố', re: R('bao-su-co'), go: () => '#/bao-su-co' }
  };
})(window.App);
