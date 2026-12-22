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
  A.ADMIN_TOUR_GONE = ['main:m-mteam', 'mentorq:mqh-zoom', 'mentorq:mqh-shift', 'mentorq:mqh-rooms', 'mentorq:mqh-room', 'mentorq:mqh-next', 'mentorq:mqh-today', 'mentorq:mqh-student', 'mentorq:mqh-note', 'mentorq:mqh-ctl', 'mentorq:mqh-dev', 'mentorq:mq-wait', 'mentorq:mq-asks'];
  A.ADMIN_TOUR_RESET = ['main:m-mentorq', 'mentorq:mq-server'];
  A.ADMIN_TOUR_NEW = ['baitap', 'afi', 'afiprog', 'afiset', 'aficom', 'main:m-courses', 'courses', 'course', 'modhub', 'mtiss', 'demo', 'edit:tabs', 'tourcfg:tabs', 'mteam', 'main:m-consults', 'main:m-RULES', 'mentorq', 'main:m-mentorq', 'mentorq:mq-server', 'mentorq:mq-turns', 'mentorq:mq-rooms', 'mentorcfg'];
  A.ADMIN_TOUR = [
    /* Tour chính: Tổng quan */
    S('main', 'center', 'Chào bạn, đây là trang quản trị', 'Ở đây bạn soạn và sửa mọi thứ học viên thấy trong app, không cần biết code. Mình dẫn bạn đi một vòng khoảng 2 phút, sau đó mỗi trang lần đầu mở sẽ có hướng dẫn riêng.', 'hi'),
    S('main', 'nav', 'Menu các mục', 'Các mục xếp theo việc bạn làm: Hôm nay, Việc cần xử lý, Nội dung học (khóa học, luyện tập, thi thử, module), Kỳ thi, Bán hàng, Mentor, Trải nghiệm học viên, Hướng dẫn, Cài đặt. Mỗi khóa, mỗi module có một trang riêng chia thẻ, nên menu không dài thêm khi có khóa hay module mới. Chấm màu cạnh tên là mục có thay đổi chưa xuất bản.'),
    S('main', 'm-guide', 'Sổ tay công việc', 'Không nhớ làm một việc thế nào? Mở Hướng dẫn sử dụng: mỗi việc thường làm có các bước cụ thể và nút Chỉ tôi làm để mình dẫn tận nơi.', 'think'),
    S('main', 'm-sotay', 'Sổ tay bằng ảnh', 'Hai cuốn sổ tay có ảnh chụp từng màn hình, đánh số chỗ cần bấm: cuốn quản trị cho bạn, cuốn học viên để trả lời học viên. In ra PDF được.'),
    S('main', 'dash-todo', 'Đang chờ xử lý', 'Đơn chờ nhận tiền, yêu cầu tư vấn, phản ánh, hồ sơ thi chưa làm. Mỗi ngày xem khung này trước, bấm một dòng để vào đúng chỗ.'),
    S('main', 'dash-stats', 'Nội dung đang có', 'Số khóa, buổi, câu hỏi, đề luyện, đề thi thử, từ vựng. Bấm vào một ô để mở thẳng mục đó.'),
    S('main', 'm-courses', 'Khóa học, Luyện tập, Thi thử, Module', 'Khóa học mở danh sách khóa; mỗi khóa có trang riêng với các thẻ Buổi học, Trang giới thiệu, Đề của khóa, Thông tin. Luyện tập và Thi thử mở thẳng trình soạn đề. Module cũng vậy: mỗi module một trang có thẻ nội dung và Thông tin & giá.'),
    S('main', 'm-consults', 'Việc cần xử lý', 'Yêu cầu tư vấn, Phản ánh của học viên, Hồ sơ đăng ký thi, Sự cố Mentor báo, Câu học viên hay vấp. Số màu đỏ cạnh tên là việc mới chưa xử lý, nên xem mỗi ngày.', 'think'),
    S('main', 'm-mentorq', 'Mới: Mentor gộp một chỗ', 'Mọi việc về Mentor nằm trong mục này, 3 thẻ: Đang trực (xem phòng, mời Mentor ra và khóa khi cần, cộng bù), Tài khoản (token đăng nhập Cổng Mentor, tạm khóa) và Khung giờ & phòng (cài đặt, chữ trang Hỏi Mentor). Mentor gọi video, ghi chú, trả lời tin nhắn hỏi ở Cổng Mentor.', 'combo'),
    S('main', 'm-RULES', 'Cài đặt', 'Thông tin trung tâm, quy tắc học và điểm XP, tài khoản mẫu, cỡ hiển thị, xuất bản và sao lưu. Số tài khoản nhận tiền nằm ở Bán hàng › Thanh toán, giá gói, Mentor, module ở Bán hàng › Bảng giá.'),
    S('main', 'search', 'Tìm nhanh', 'Gõ một từ, một câu hay tên đề để nhảy thẳng tới chỗ cần sửa, kể cả câu nằm sâu trong một buổi học.'),
    S('main', 'preview', 'Xem trước bản nháp', 'Bật ô này rồi bấm Mở app: app trên máy này hiện đúng bản bạn đang sửa. Trong app, công tắc Sửa trực tiếp cho sửa ngay trên trang học viên.'),
    S('main', 'dash-draft', 'Thay đổi chưa xuất bản', 'Mục nào đã lưu nháp mà học viên chưa thấy sẽ hiện ở đây, kèm nút Xuất bản.'),
    S('main', 'm-publish', 'Lưu, xuất bản, sao lưu', 'Bấm Lưu là thành bản nháp, chỉ máy này thấy. Học viên chỉ thấy sau khi xuất bản. Bản nháp nằm trong trình duyệt này, nên tải bản sao lưu sau mỗi buổi làm việc.', 'sad'),
    S('main', 'help', 'Cần xem lại?', 'Nút dấu hỏi mở hướng dẫn của trang đang xem. Chúc bạn làm việc suôn sẻ!', 'win'),

    /* Sổ tay công việc */
    S('guide', 'gd-start', 'Bắt đầu từ đây', 'Xem lại tour chính, hoặc bấm Hiện lại mọi hướng dẫn để mỗi trang dẫn lại như lần đầu (khi bàn giao cho người mới).', 'hi'),
    S('guide', 'gd-limits', 'Giới hạn hiện tại', 'Bản này chưa có máy chủ: bản nháp, phản ánh, hồ sơ thi chỉ nằm trên trình duyệt đang dùng. Đọc kỹ trước khi làm việc thật.', 'sad'),
    S('guide', 'gd-tasks', 'Từng việc, từng bước', 'Bấm vào một việc để xem các bước. Nút Mở trang đưa tới đúng chỗ, nút Chỉ tôi làm chạy hướng dẫn ngay trên trang đó.', 'think'),

    /* Trình soạn: Khóa học & buổi học */
    S('soan', 'st-tabs', 'Ba khu soạn', 'Khóa học, Luyện tập, Thi thử. Mỗi khu đi từ lớn đến nhỏ: khóa, buổi, phần rồi tới từng câu.', 'hi'),
    S('soan', 'st-tree', 'Cây nội dung', 'Bấm để mở đúng khóa, buổi, phần. Ô tìm phía trên tìm được cả câu, từ và tên đề (phím tắt /).'),
    S('soan', 'st-strip', 'Dải câu', 'Mỗi ô là một câu, đúng thứ tự học viên làm. Bấm để sửa, kéo để đổi chỗ, ô + để thêm câu từ mẫu có sẵn (trắc nghiệm, điền từ, nối, nghe, nói, viết, video tương tác...).'),
    S('soan', 'st-import', 'Dán nhanh từ handout', 'Nhập nhiều câu: dán chữ từ Word, Excel hoặc chọn file (Word, Excel, CSV, TXT). App tự tách thành từng câu, bạn xem lại rồi mới thêm.', 'think'),
    S('soan', 'st-form', 'Sửa một câu', 'Điền đề, đáp án và lời giải thích. Bấm chữ cái để chọn đáp án đúng. Câu còn thiếu thông tin có dòng cảnh báo màu đỏ.'),
    S('soan', 'st-pv', 'Xem trước như học viên', 'Khung này chạy chính app học viên, sửa đến đâu thấy đến đó. Đổi được dạng điện thoại hoặc máy tính, kéo mép để rộng hẹp.'),
    S('soan', 'st-status', 'Tự lưu nháp', 'Trình soạn tự lưu vào bản nháp trên máy này, không cần bấm Lưu. Lỡ tay thì bấm Hoàn tác (Ctrl+Z) ngay bên cạnh.'),
    S('soan', 'st-errs', 'Kiểm tra lỗi', 'Còn lỗi (câu thiếu đáp án, ô trống...) thì chưa xuất bản được. Bấm để xem danh sách và nhảy tới từng chỗ.', 'think'),
    S('soan', 'st-publish', 'Xuất bản', 'Xong thì bấm đây để đưa bản mới tới mọi học viên.', 'win'),

    /* Trình soạn: Luyện tập */
    S('soan-lt', 'st-tree', 'Chọn khóa và kỹ năng', 'Đề luyện xếp theo khóa, rồi theo kỹ năng Nghe, Đọc, Viết, Nói; mục Tổng hợp là đề trộn nhiều dạng bài. Bấm một đề ở cây để sửa.', 'hi'),
    S('soan-lt', 'st-meta', 'Thông tin đề', 'Tên đề, trình độ, thời gian làm bài và khóa mà đề thuộc về. Đổi Thuộc khóa là đề chuyển sang khóa khác. Mã đề dùng để lưu kết quả, hạn chế đổi.'),
    S('soan-lt', 'st-strip', 'Các câu của đề', 'Bấm số để sửa câu, kéo để đổi thứ tự, ô + để thêm câu.'),
    S('soan-lt', 'st-import', 'Nhập nhiều câu', 'Dán cả bộ câu hỏi từ Word hoặc Excel, app tự tách câu, phương án và đáp án.', 'think'),
    S('soan-lt', 'st-pv', 'Xem trước', 'Xem đề như học viên làm, cả bấm giờ và chấm điểm.', 'win'),

    /* Trình soạn: Thi thử */
    S('soan-tt', 'st-tree', 'Các đề thi thử', 'Đề thi thử xếp theo khóa. Thêm đề mới bằng nút Thêm đề (chọn dạng VSTEP, A2 hoặc APTIS) trong trang danh sách.', 'hi'),
    S('soan-tt', 'st-meta', 'Thông tin đề', 'Tên đề, số thứ tự, chủ đề, khóa. Có nút nhân bản đề để làm đề mới từ khung có sẵn.'),
    S('soan-tt', 'st-skills', 'Kỹ năng của đề', 'Mỗi đề gồm các kỹ năng. Bấm một kỹ năng để vào dải phần, bài, câu của kỹ năng đó; bài đọc, bài nghe soạn một lần cho các câu con. Số màu đỏ là số lỗi còn lại.', 'think'),
    S('soan-tt', 'st-pv', 'Xem trước', 'Làm thử đề như học viên, có đồng hồ và màn kết quả.'),
    S('soan-tt', 'st-errs', 'Đủ đề mới xuất bản', 'Đề thi thử dài, dễ sót câu. Nút này đếm lỗi của cả đề.', 'win'),

    /* Trang sửa nội dung chung (thông tin khóa, từ vựng, module, câu thoại...) */
    S('edit', 'tabs', 'Các thẻ của trang', 'Trang này thuộc một khóa, một module hoặc một trang gộp (vd. Bảng giá, Danh hiệu). Chuyển phần cần sửa bằng các thẻ; đường dẫn phía trên cho biết bạn đang ở đâu.', 'hi'),
    S('edit', 'ed-add', 'Bảng các mục', 'Lọc nhanh khi bảng dài, nút Thêm để tạo mục mới từ khung của mục đầu tiên.', 'hi'),
    S('edit', 'ed-row', 'Sửa một dòng', 'Bấm tên hoặc nút bút để mở chi tiết. Cuối dòng có mũi tên đổi thứ tự, nhân bản và xóa.'),
    S('edit', 'ed-form', 'Sửa thẳng vào ô', 'Mỗi ô là chữ hoặc con số học viên nhìn thấy. Sửa xong bấm Lưu thay đổi ở thanh hiện ra phía dưới, Hoàn tác để bỏ.'),
    S('edit', 'ed-status', 'Trạng thái của mục', 'Nội dung gốc: chưa ai sửa. Bản nháp: đã lưu trên máy này, học viên chưa thấy. Đã xuất bản: học viên đang dùng. Nút Về nội dung gốc đưa mục về như ban đầu.', 'think'),

    /* Quy tắc học & XP */
    C('rules', F('RULES', ['unlockPct']), 'Mốc mở khóa', 'Học viên phải đúng ít nhất bao nhiêu % một phần thì mở phần sau, một buổi thì mở buổi sau. Hạ mốc là học dễ qua hơn.', 'hi'),
    C('rules', F('RULES', ['hearts']), 'Số tim', 'Số lần được sai trong một phần trước khi phải làm lại.'),
    C('rules', F('RULES', ['dailyGoal']), 'Mục tiêu XP mỗi ngày', 'Mức mặc định cho học viên mới. Học viên tự đổi trong Hồ sơ, chọn trong danh sách Lựa chọn mục tiêu XP bên dưới.'),
    C('demo', F('RULES', ['demoAccount']), 'Tài khoản mẫu', 'Bật thì người dùng hiện tại có sẵn dữ liệu demo (tiến độ, câu sai, đơn mua...) tự làm mới mỗi ngày, để giới thiệu app. Tắt khi dùng thật.', 'think'),
    C('rules', `.qtr-card:has([data-p^='RULES:["xp"'])`, 'Điểm XP từng việc', 'Mỗi câu đúng, combo, hết buổi, nộp đề... được bao nhiêu XP. Đổi ở đây là đổi cho mọi học viên.'),
    S('rules', 'ed-status', 'Nhớ lưu', 'Sửa xong bấm Lưu thay đổi ở thanh dưới, mở app để thử rồi xuất bản.', 'win'),

    /* Thanh toán */
    C('payment', F('PAYMENT', ['bankName']), 'Tài khoản nhận tiền', 'Ngân hàng, số tài khoản, tên chủ tài khoản. Điền đủ thì bước chuyển khoản có mã VietQR quét được; để trống thì app hiện thông tin liên hệ trung tâm.', 'hi'),
    C('payment', F('PAYMENT', ['refPrefix']), 'Nội dung chuyển khoản', 'Tiền tố đứng trước mã đơn (vd. TT1234) để kế toán đối soát.'),
    C('payment', F('PAYMENT', ['holdMins']), 'Thời gian giữ đơn', 'Số phút đơn chờ thanh toán trước khi tự hủy.'),
    C('payment', `.qtr-tbl-wrap[data-key="PAYMENT"]`, 'Cách thanh toán', 'Các cách hiện ở trang thanh toán. Tắt Đang dùng để ẩn một cách, mũi tên để đổi thứ tự.', 'think'),

    /* Gói & giá */
    S('plans', 'ed-row', 'Gói khóa học', 'Đang bán theo tháng thì giá đặt ở Trang chọn lộ trình, các gói ở đây chỉ để đọc đơn cũ hoặc khi tắt Bán theo tháng. Khóa lẻ (gói ngắn hoặc dài) cho 1 khóa (cũng là giá gia hạn), Trọn bộ cho cả lộ trình kỳ thi, Trọn bộ kèm Mentor. Bấm gói để đổi tên, giá, số tháng, quà tặng.', 'hi'),
    S('plans', 'ed-add', 'Thêm gói', 'Thêm gói mới từ khung gói đầu. Bật Trọn bộ để gói mở cả lộ trình; điền Tháng Mentor để gói kèm Mentor.', 'think'),

    /* Mã giới thiệu */
    S('promos', 'ed-row', 'Mã giới thiệu', 'Mã học viên nhập ở trang thanh toán, không phân biệt hoa thường. Giảm % tính trên tổng đơn (100 = miễn phí), Giảm thêm là số tiền trừ thêm, Hạn dùng dạng năm-tháng-ngày.', 'hi'),
    /* Tài trợ thành viên */
    S('afi', 'afi-head', 'Tài trợ thành viên', 'Mỗi trường, câu lạc bộ là một chương trình. Bấm Tạo chương trình, làm ba bước là có mã gửi trưởng nhóm. Bấm vào một thẻ để xem ai đã học. Lần đầu dùng thì nhập mật khẩu Mentor.', 'hi'),
    S('afiprog', 'afi-head', 'Một chương trình', 'Mọi thứ của chương trình nằm ở trang này. Bấm Sửa để đổi khóa học, thời gian học hoặc tạm dừng. Lưu là có hiệu lực ngay, không cần xuất bản. Mã đã phát giữ nguyên nội dung cũ.', 'think'),
    S('afiprog', 'afi-leads', 'Trưởng nhóm', 'Mỗi trưởng nhóm có số suất riêng và một mã để vào trang lấy mã. Bấm Gửi mã, chép lời nhắn rồi gửi cho họ qua Zalo. Muốn thấy đúng thứ họ thấy thì bấm Mở trang trưởng nhóm.', 'happy'),
    S('afiprog', 'afi-codes', 'Mã và thành viên', 'Ai đã kích hoạt, mã nào sắp hết hạn đều thấy ở đây. Bấm Chi tiết để thu hồi mã, hoặc cho thành viên học trên máy mới.', 'think'),
    S('afiset', 'afi-head', 'Đợt tặng này', 'Chọn kỳ thi được tặng trong đợt. Bỏ kỳ thi nào thì kỳ thi đó không còn khi tạo chương trình và khi thành viên chọn khóa. Lưu là có hiệu lực ngay.', 'think'),
    S('aficom', 'afi-head', 'Hoa hồng', 'Đang tắt sẵn. Khi bật, hoa hồng của trưởng nhóm chỉ tính trên số tiền bạn xác nhận đã nhận, mã miễn phí không tính.', 'think'),
    S('promos', 'ed-add', 'Tạo mã mới', 'Bấm Thêm, điền mã và mức giảm, nhớ bật Đang nhận mã. Muốn ngừng một mã thì tắt chứ không cần xóa, để còn tra đơn cũ.', 'think'),

    /* Trang chọn lộ trình: bán theo tháng */
    C('goalcfg', F('GOAL', ['mPrice', 'VSTEP']), 'Giá 1 tháng', 'Giá bán đang dùng: đặt giá 1 tháng cho từng kỳ thi, app tự nhân ra mọi số tháng.', 'hi'),
    C('goalcfg', F('GOAL', ['mStep']), 'Mỗi tháng thêm giảm thêm', 'Học viên chọn càng nhiều tháng thì giá mỗi tháng càng thấp. Ô bên cạnh là mức giảm tối đa.', 'think'),

    /* Early bird */
    C('early', F('EARLY', ['start']), 'Giờ bắt đầu', 'Bấm ô để chọn ngày giờ bắt đầu, theo giờ Việt Nam, giống nhau cho mọi người. Tới giờ này dải Early bird tự hiện trong app và trên website.', 'hi'),
    C('early', F('EARLY', ['hours']), 'Diễn ra bao lâu', 'Số giờ ưu đãi, bấm 1 ngày, 2 ngày, 3 ngày cho nhanh. Hết giờ thì dải tự ẩn, trang thanh toán về giá thường. Khung Xem trước cuối trang cho thấy dải ưu đãi đúng như học viên thấy.', 'think'),
    C('early', F('EARLY', ['moPct']), 'Giảm bao nhiêu phần trăm', 'Điền số phần trăm giảm cho mọi gói tháng, ví dụ 10. Để trống thì không có ưu đãi. Hai ô Giá Khóa lẻ, Giá Trọn bộ bên cạnh chỉ dùng cho cách bán cũ.'),

    /* Nâng lên Trọn bộ */
    C('upsell', F('UPSELL', ['off']), 'Giảm thêm', 'Thẻ này chỉ hiện khi tắt Bán theo tháng. Học viên có khóa lẻ nâng lên Trọn bộ chỉ trả phần chênh lệch. Điền số tiền ở đây nếu muốn giảm thêm trong một thời hạn; 0 là không giảm thêm, thẻ không có đồng hồ.', 'hi'),
    C('upsell', F('UPSELL', ['hours']), 'Đồng hồ đếm ngược', 'Phần giảm thêm còn bao nhiêu giờ, tính từ lần đầu học viên thấy thẻ. Hết giờ thì hết phần giảm thêm, vẫn nâng cấp được với giá chênh lệch. Muốn mọi người cùng hạn thì điền ngày kết thúc ở ô dưới.', 'think'),
    C('upsell', F('UPSELL', ['reco']), 'Khóa gợi ý', 'Để trống thì mục Khóa học khác tự đưa các khóa còn lại trong lộ trình lên đầu, kèm lý do. Điền mã khóa để trung tâm tự chọn khóa gợi ý.', 'think'),
    C('upsell', F('UPSELL', ['text']), 'Lời mời trên thẻ', 'Câu ngắn hiện trên thẻ nâng cấp ở trang Khóa học. {khoa} là các khóa đã có, {tronbo} là tên Trọn bộ, {gia} là giá phải trả.'),

    /* Bạn đồng hành: một bé */
    C('buddy', `.qtr-f:has([data-p$='"color"]'])`, 'Màu chính của bé', 'Màu tên và thẻ của bé trong bài học.', 'hi'),
    C('buddy', `.qtr-f:has([data-p$='"accent"]'])`, 'Màu nhấn toàn trang', 'Khi học viên chọn bé này, nút chính, mục đang chọn, liên kết đổi sang màu này. App tự chỉnh đậm nhạt cho dễ đọc; ô xem trước cho thấy màu thật sẽ dùng.'),
    C('buddy', `.qtr-f:has([data-p$='"pitch"]'])`, 'Câu tự giới thiệu', 'Câu bé nói ở màn chọn bé lần đầu vào app. Ngắn, đúng tính cách.'),
    C('buddy', '.qtr-groups', 'Câu thoại theo tình huống', 'Khi đúng, khi sai, combo, hết tim... Mỗi tình huống nhiều câu, app chọn ngẫu nhiên. Thêm câu mới bằng Thêm dòng.', 'combo'),

    /* Lịch thi */
    S('examsessions', 'ed-row', 'Các đợt thi', 'Học viên chọn đợt thi ở đây khi đăng ký. Ngày dạng năm-tháng-ngày (2027-01-16). Đợt đã qua ngày thi tự ẩn với học viên.', 'hi'),
    S('examsessions', 'ed-add', 'Thêm đợt thi', 'Thêm đợt mới khi đơn vị tổ chức công bố lịch. Hạn nộp để trống nếu chưa công bố. Lệ phí và địa chỉ sửa ở mục Đơn vị tổ chức thi.', 'think'),

    /* Khóa học: danh sách khóa và trang riêng từng khóa */
    S('courses', 'course-list', 'Các khóa', 'Mỗi khóa một thẻ: số buổi đã có nội dung, số đề luyện, đề thi thử. Bấm thẻ để mở trang riêng của khóa, bấm Soạn buổi học để vào thẳng trình soạn. Thêm hoặc xếp lại khóa bằng nút phía trên.', 'hi'),
    S('course', 'tabs', 'Mọi thứ của một khóa', 'Buổi học, Trang giới thiệu (dành cho ai, trọng tâm, học xong làm được gì), Đề của khóa, Thông tin (tên, mục tiêu, số buổi). Giá khóa theo gói, sửa ở Bán hàng › Bảng giá.', 'hi'),
    S('course', 'course-soan', 'Soạn buổi học', 'Mở trình soạn đúng khóa này: chọn buổi, phần rồi sửa từng câu, xem trước như học viên ngay bên cạnh.', 'think'),

    /* Module */
    S('modhub', 'mod-list', 'Các module', 'Mỗi module một thẻ. Bấm vào để sửa nội dung của module đó, còn tên, mô tả, giá, số bài dùng thử ở thẻ Thông tin & giá. Giảm khi mua từ 2 module sửa ở Bán hàng › Bảng giá › Module.', 'hi'),

    /* Tour, mẹo, hướng dẫn quản trị */
    S('tourcfg', 'ed-row', 'Các bước hướng dẫn', 'Mỗi dòng là một bước: trang, chỗ chỉ vào, tiêu đề, lời. Tắt Đang dùng để ẩn bước, mũi tên để đổi thứ tự. Lời nên 1–2 câu.', 'hi'),
    S('tourcfg', 'tabs', 'Các thẻ', 'Tour quản trị & Mentor có hai thẻ: Trang quản trị, Cổng Mentor. Tour học viên nằm ở nhóm Hướng dẫn học viên. Sổ tay bằng ảnh có thẻ Sửa nội dung, Hướng dẫn sử dụng có thẻ Sửa sổ tay công việc.', 'think'),
    S('tourcfg', 'ed-status', 'Xem thử ngay', 'Các nút Xem thử ở trên chạy hướng dẫn của trang đó như người mới. Sửa lời không làm người đã xem phải xem lại; thêm bước ở chỗ mới thì họ chỉ thấy bước mới.', 'think'),

    /* Bài học viên nộp */
    S('baitap', 'hw-head', 'Bài học viên nộp', 'Bài thầy giao ở cuối buổi nằm ở đây sau khi học viên nộp. Bấm Chấm bài, nhập điểm và nhận xét, hoặc bật Cho học viên sửa và nộp lại. Lưu là có hiệu lực, không cần xuất bản.', 'hi'),
    /* Phản ánh */
    S('reports', 'rp-filter', 'Lọc theo trạng thái', 'Mặc định hiện phản ánh Mới. Xử lý xong thì đổi sang Đang xử lý, Đã sửa hoặc Bỏ qua để danh sách gọn lại.', 'hi'),
    S('reports', 'rp-table', 'Mở đúng chỗ cần sửa', 'Mỗi dòng ghi chỗ học viên gặp lỗi và lời mô tả. Bấm Sửa nội dung để mở đúng câu đó trong trình soạn, nút mũi tên để xem trong app.', 'think'),

    /* Yêu cầu tư vấn */
    S('consults', 'cs-filter', 'Học viên cần tư vấn', 'Học viên chọn Được tư vấn trước trong hộp Mua thêm của app và để lại số điện thoại. Mặc định hiện yêu cầu Mới.', 'hi'),
    S('consults', 'cs-table', 'Gọi rồi đổi trạng thái', 'Gọi hoặc nhắn Zalo theo số trên dòng, đọc câu học viên muốn hỏi. Xong thì đổi sang Đã liên hệ, Đã mua hoặc Chưa mua để danh sách gọn lại.', 'think'),
    /* Tài khoản Mentor: tài khoản Cổng Mentor */
    S('mteam', 'mt-link', 'Mới: Cổng Mentor', 'Mentor không vào trang quản trị nữa mà vào Cổng Mentor theo link này. Chép link gửi Mentor cùng token đăng nhập.', 'hi'),
    S('mteam', 'mt-demo', 'Mới: token dùng thử', 'Token này hiện ở dòng gợi ý dưới khung đăng nhập Cổng Mentor (mặc định mentor-12345), ai mở link cổng cũng vào được với tên Mentor chọn bên cạnh. Đổi token hoặc tên rồi Lưu thay đổi; xóa token khi chạy thật.', 'hi'),
    S('mteam', 'mt-list', 'Danh sách Mentor', 'Mỗi Mentor một thẻ: tên hiển thị (học viên thấy tên này) và token đăng nhập. Tạm khóa khi Mentor nghỉ, xong bấm Lưu thay đổi.'),
    S('mteam', 'mt-code', 'Token đăng nhập', 'Bấm Tạo token đăng nhập, app hiện token và link để bạn chép gửi Mentor. Máy chủ chỉ giữ bản mã hóa nên không xem lại được; Mentor quên token thì tạo token mới, token cũ hết dùng ngay.', 'think'),
    S('mtiss', 'mt-issues', 'Sự cố Mentor báo', 'Mentor báo phòng gọi video lỗi, mạng, học viên hay hàng chờ ở Cổng Mentor thì hiện ở đây, kèm số đỏ trên menu. Xử lý xong bấm Đã xử lý.', 'hi'),
    S('mentorq', 'mq-server', 'Mới: nối máy chủ và Zoom', 'Khi trung tâm đã nối máy chủ chạy thử, ô này cho biết đã kết nối chưa và Zoom sẵn sàng chưa. Nhập mật khẩu Mentor một lần trên máy này để xem các phòng, mời Mentor ra, lưu tài khoản Mentor và cộng bù. Phòng nào chưa có phòng Zoom thì bấm Nối phòng Zoom, dán số phòng, mật mã, link là xong.', 'hi'),
    S('mentorq', 'mq-rooms', 'Mới: Mentor đang trực', 'Mỗi phòng một dòng: Mentor nào đang trực và đang làm gì (đang gặp, đang mời học viên, tạm nghỉ). Mentor làm sai quy định thì bấm Mời ra và khóa: Mentor rời phòng ngay, học viên về đầu hàng chờ, tài khoản chuyển Tạm khóa. Mở lại ở thẻ Tài khoản.', 'think'),
    S('mentorq', 'mq-turns', 'Mới: lượt đã gặp và cộng bù', 'Mentor theo buổi tính theo ngày: lượt vào phòng đầu tiên trong ngày trừ 1 buổi. Có sai sót (phòng gọi video lỗi, mentor vắng, trừ nhầm) thì bấm Cộng bù, ghi lý do và người cộng; học viên được cộng lại buổi và thấy lý do trong app.', 'ok'),
    S('mentorcfg', 'mq-cfg', 'Mới: cài đặt Hỏi Mentor', 'Ô ở đây sửa luật chạy: chữ trên nút Hỏi Mentor câu này trong bài (qBtn), gợi ý trong ô hỏi nhanh (qPh), lời mời mua gói (qBuy), số câu hỏi thử cho người chưa có gói trả phí, tính cả câu Hỏi thêm (freeAsks), hạn dùng buổi Mentor (validMonths), thời lượng mỗi lượt, số giây chờ, số lần gọi.', 'think'),
    S('mentorcfg', 'mq-days', 'Ngày trực trong tuần', 'Tích những ngày có Mentor trực. Bỏ tích hết là trực mọi ngày.', 'ok'),
    S('mentorcfg', 'mq-text', 'Mới: chữ trên trang Hỏi Mentor', 'Bấm để mở toàn bộ chữ trên trang Hỏi Mentor, hộp hỏi nhanh, hộp báo đến lượt và ô kiểm tra mic, camera. Mỗi dòng có nhãn nói chữ đó hiện ở đâu; giữ nguyên {n}, {time}, {room} vì app tự điền số, giờ, tên phòng.', 'hi'),

    /* Hồ sơ đăng ký thi */
    S('examregs', 'er-filter', 'Hồ sơ theo trạng thái', 'Đang xử lý gồm mọi hồ sơ chưa xong. Đổi trạng thái ngay trên dòng hoặc bấm Mở hồ sơ để xem đủ thông tin và ảnh giấy tờ.', 'hi'),
    S('examregs', 'er-links', 'Lịch thi và đơn vị tổ chức', 'Học viên chọn đợt thi từ danh sách này. Cập nhật khi đơn vị tổ chức đổi lịch hoặc lệ phí.', 'think'),
    S('examreg', 'er-update', 'Cập nhật cho học viên', 'Đi lần lượt: Đã nhận hồ sơ → Đang đăng ký → Đã đăng ký thành công → Nhắc ngày thi → Đang chờ điểm → Đã có điểm → Đã nhận bằng. Thiếu giấy tờ thì chọn Cần bổ sung và ghi lời nhắn. Bấm Lưu cập nhật, học viên thấy ngay.', 'hi'),

    /* Xuất bản & sao lưu */
    S('publish', 'pub-preview', 'Bước 1: xem trước', 'Bật Xem trước bản nháp rồi mở app trên máy này để kiểm tra. Học viên khác chưa bị ảnh hưởng.', 'hi'),
    S('publish', 'pub-file', 'Bước 2: xuất bản', 'Tải file content-data.js và đưa lên website (thường nhờ người phụ trách kỹ thuật). Xong bấm Đánh dấu đã xuất bản. Học viên đang mở app sẽ được báo có bản mới.', 'think'),
    S('publish', 'pub-backup', 'Nhớ sao lưu', 'Bản nháp chỉ nằm trong trình duyệt này: xóa dữ liệu duyệt web hoặc đổi máy là mất. Tải bản sao lưu sau mỗi buổi làm việc; sang máy khác thì Nhập từ file sao lưu.', 'sad'),

    /* Nội dung cần xem lại */
    S('pace', 'center', 'Câu nên sửa trước', 'Trang này gom những câu học viên làm lâu bất thường hoặc hay sai, kèm gợi ý nên sửa gì. Khi chưa đủ số liệu thật, bảng dùng số liệu mẫu và có nhãn ghi rõ.', 'think'),

    /* Lịch sử */
    S('history', 'center', 'Lịch sử thay đổi', '50 lần lưu gần nhất trên trình duyệt này, để biết ai sửa gì lúc nào. Muốn quay lại bản trước: dùng Về nội dung gốc ở từng mục, hoặc nhập lại file sao lưu.', 'think')
  ];

  /* Sổ tay công việc (trang Hướng dẫn sử dụng): việc người quản trị hay làm, các bước bằng lời thường.
     open: link mở trang; tour: mã trang có hướng dẫn để nút Chỉ tôi làm chạy. Sửa được ở admin › Hướng dẫn nhân sự › Hướng dẫn sử dụng › thẻ Sửa sổ tay công việc. */
  const G = (group, title, when, steps, open, tour) => ({ group, title, when, steps, open: open || '', tour: tour || '', on: true });
  A.ADMIN_GUIDES = [
    G('Trợ lý bé', 'Thêm câu trả lời cho trợ lý bé', 'Khi học viên hay hỏi một điều mà bé chưa biết, hoặc chính sách của trung tâm thay đổi.', [
      'Mở Trải nghiệm học viên › Thư viện kiến thức trợ lý.', 'Gõ thử câu hỏi ở ô Thử hỏi bé, viết như học viên hay gõ, để xem bé đang trả lời thế nào.', 'Bé chưa biết thì bấm Thêm câu trả lời cho câu này. Trả lời sai ý thì bấm Sửa câu này.', 'Điền thêm nhiều cách hỏi, mỗi dòng một cách. Giá, số điện thoại, giờ Mentor thì bấm Chèn số tự động, đừng gõ tay.', 'Lưu, thử hỏi lại, rồi Xuất bản.', 'Mỗi tuần mở thẻ Chưa trả lời được để bổ sung các câu học viên đã hỏi.'], '#/thu-vien-tro-ly'),
    G('Soạn nội dung', 'Sửa hoặc thêm câu trong một buổi học', 'Khi phát hiện câu sai đáp án, lời giải thích chưa rõ, hoặc cần thêm hoạt động.', [
      'Mở Nội dung học › Khóa học, bấm khóa cần sửa, bấm Mở trình soạn buổi học.', 'Ở cây bên trái chọn buổi, rồi phần.', 'Bấm số câu trên dải để sửa, hoặc ô + để thêm câu từ mẫu.', 'Điền đề, phương án, bấm chữ cái để chọn đáp án đúng, viết lời giải thích.', 'Nhìn khung xem trước bên phải để chắc học viên thấy đúng.', 'Trình soạn tự lưu nháp. Khi xong cả đợt, sang Xuất bản & sao lưu.'], '#/soan/khoa-hoc', 'soan'),
    G('Soạn nội dung', 'Soạn bài video tương tác (TOEIC)', 'Khi có video YouTube mới cho một buổi TOEIC, hoặc cần đổi chỗ dừng, câu hỏi, đường rẽ.', [
      'Đăng video lên YouTube, để Công khai hoặc Không công khai, bật Cho phép nhúng. Dùng kênh của trung tâm, không bật kiếm tiền, không dùng nhạc hay hình có bản quyền để ít bị chèn quảng cáo. YouTube vẫn có quyền tự chèn; muốn chắc chắn không có thì dán link file mp4 thay cho link YouTube. Lúc quay nên chừa 1 giây hình đứng yên ở cuối mỗi đoạn có câu hỏi.', 'Mở trình soạn, chọn khóa TOEIC, chọn buổi. Buổi còn trống thì bấm Tạo khung Video + Bài luyện.', 'Dán link vào ô Link YouTube, thấy dòng Đã nhận video là đúng.', 'Video dài: bấm Mở video, đặt điểm chạm, xem tới chỗ cần hỏi rồi bấm Thêm điểm chạm ở đây. Làm lại cho tới hết video, mỗi lần bấm là một chấm trên thanh hành trình của học viên.', 'Bài demo cho người xem thử: chọn Có, tua được ở mục Cho phép bấm nhanh. Bài học thật để Không.', 'Muốn chỉnh mốc: xem tới chỗ cần dừng rồi bấm Lấy mốc ở ô Dừng ở của đoạn đó. Gõ tay 1:24 cũng được.', 'Mỗi đoạn: đặt tên, viết ghi chú ngắn, thêm câu hỏi nếu muốn video dừng để hỏi.', 'Ở Video chạy tiếp tới đâu: chọn đoạn khi trả lời đúng, khi trả lời sai. Muốn mỗi phương án đi một đường thì bấm Rẽ riêng theo từng phương án.', 'Muốn thầy giải thích riêng từng đáp án: quay các đoạn đó ở cuối video, rồi bấm Tạo đoạn video giải thích cho từng câu trả lời và đặt giờ cho từng đoạn. Chưa quay được thì bấm Viết lời giải thích riêng từng phương án để hiện bằng chữ.', 'Ô Hướng dẫn của bài để trống thì app tự ghi số điểm tương tác. Tự viết thì gõ {n} ở chỗ cần số.', 'Đoạn giảng lại cho người trả lời sai cũng là một đoạn trong danh sách. Câu hỏi trong đoạn đó không tính điểm.', 'Làm thử ở khung xem trước cả đường đúng lẫn đường sai, hết lỗi thì xuất bản.'], '#/soan/khoa-hoc/toeic-450/0/0/0', 'soan'),
    G('Soạn nội dung', 'Gửi tài liệu, giao bài cuối buổi', 'Khi muốn học viên có tài liệu hoặc bài làm thêm sau một buổi học. Dùng được cho mọi khóa.', [
      'Mở trình soạn, chọn khóa, chọn buổi, kéo xuống thẻ Tài liệu thầy gửi và Bài thầy giao.', 'Tài liệu: điền tên và link. Link Google Drive thì đặt quyền Bất kỳ ai có link đều xem được.', 'Bài giao: điền tên bài và yêu cầu, thêm link đề bài nếu có.', 'Lưu, xuất bản. Học viên thấy ở trang cuối buổi, mở tài liệu là được ghi Đã nhận.', 'Bài học viên nộp nằm ở mục Bài học viên nộp.'], '#/soan/khoa-hoc', 'soan'),
    G('Học viên & kỳ thi', 'Chấm bài học viên nộp', 'Mỗi ngày, khi menu Bài học viên nộp có số đỏ. Mentor có token riêng chấm được ở Cổng Mentor.', [
      'Mở Bài học viên nộp, thẻ Chờ chấm. Lần đầu nhập mật khẩu Mentor.', 'Bấm Chấm bài: đọc bài, mở link hoặc ảnh, bấm vào ảnh để phóng to.', 'Nhập điểm, viết nhận xét. Cần học viên sửa thì bật Cho học viên sửa và nộp lại, lúc này điểm để trống cũng được.', 'Bấm Lưu điểm: học viên thấy điểm và nhận xét, không cần xuất bản.', 'Đổi thang điểm, sửa chữ trên thẻ: thẻ Chữ & thang điểm.'], '#/bai-nop', 'baitap'),
    G('Soạn nội dung', 'Dán nhanh cả bài từ handout Word, Excel', 'Khi đã có sẵn handout và muốn đưa vào app thay vì gõ từng câu.', [
      'Mở đúng buổi và phần trong trình soạn.', 'Bấm Nhập nhiều câu ở dưới dải câu.', 'Dán chữ từ Word, Excel, hoặc chọn file (Word, Excel, CSV, TXT).', 'App tách thành từng câu: xem lại, sửa câu tách sai, rồi bấm thêm.', 'Danh sách dài (từ vựng, phương án) còn có nút Dán nhiều dòng hoặc Dán từ Excel ngay trong ô.', 'Bấm nút lỗi trên cùng để chắc không còn câu thiếu đáp án.'], '#/soan/khoa-hoc', 'soan'),
    G('Soạn nội dung', 'Tạo buổi học mới', 'Khi buổi trong lộ trình chưa có nội dung.', [
      'Trong trình soạn chọn khóa, rồi buổi còn trống.', 'Bấm Thêm phần, hoặc Tạo khung 5 phần (Vocabulary, Noticing, Grammar, Practice, phần kỳ thi). Khóa TOEIC thì bấm Tạo khung Video + Bài luyện.', 'Đổi tên phần, số phút cho đúng handout.', 'Thêm câu cho từng phần bằng ô + hoặc Nhập nhiều câu.'], '#/soan/khoa-hoc', 'soan'),
    G('Soạn nội dung', 'Soạn đề luyện tập', 'Khi thêm đề luyện Nghe, Đọc, Viết, Nói cho một khóa.', [
      'Mở Nội dung học › Luyện tập.', 'Chọn khóa và kỹ năng ở cây bên trái, mở đề hoặc thêm đề.', 'Điền Thông tin đề: tên, trình độ, thời gian, Thuộc khóa.', 'Thêm câu bằng ô + hoặc Nhập nhiều câu; đề nghe cần lời đọc hoặc link file mp3.', 'Xem trước để thử bấm giờ và chấm điểm.'], '#/soan/luyen-tap', 'soan-lt'),
    G('Soạn nội dung', 'Soạn đề luyện Tổng hợp', 'Khi muốn một đề luyện trộn nhiều dạng bài. Đây là đề luyện: không bấm giờ, xem đáp án ngay, khác đề thi thử.', [
      'Mở Nội dung học › Luyện tập, chọn khóa rồi mục Tổng hợp ở cây bên trái, bấm Thêm đề (có sẵn 4 phần Nghe, Đọc, Viết, Nói).', 'Ở dải Các phần của đề: ô + để thêm phần và chọn kỹ năng, kéo để đổi thứ tự, Xóa để bỏ phần.', 'Mỗi phần điền Dạng bài và Gợi ý cách làm, rồi soạn câu như đề một kỹ năng (dán nhiều câu cũng được).', 'Đừng lấy lại câu của đề thi thử, để lúc thi thử học viên gặp câu mới.', 'Xem trước để thử từng phần. Xóa hết đề Tổng hợp thì app hiện lại bộ đề mẫu, nên giữ ít nhất một đề.'], '#/soan/luyen-tap/mixed', 'soan-lt'),
    G('Soạn nội dung', 'Soạn đề thi thử', 'Khi thêm đề thi thử đủ kỹ năng.', [
      'Mở Nội dung học › Thi thử, bấm Thêm đề và chọn dạng (VSTEP, A2, APTIS), hoặc nhân bản một đề có sẵn.', 'Đi lần lượt từng kỹ năng, phần, bài, câu.', 'Bài đọc, bài nghe soạn một lần, các câu con dùng chung.', 'Không còn lỗi mới xuất bản được.'], '#/soan/thi-thu', 'soan-tt'),
    G('Soạn nội dung', 'Sửa ngay trên app học viên', 'Khi đang xem app và thấy chỗ cần sửa, không muốn đi tìm trong trang quản trị.', [
      'Mở app trên máy này, bấm bánh răng Quản trị ở thanh trên cùng rồi bật Sửa trực tiếp tại giao diện.', 'Mọi trang có nút Chọn chỗ để sửa: bấm vào bất kỳ chữ hay ảnh nào. Chữ lấy từ nội dung soạn thì ngăn soạn mở đúng ô đó; chữ của giao diện (menu, nút, nhãn) thì sửa ngay tại chỗ, lưu vào Trải nghiệm học viên › Chữ trên app › thẻ Đã sửa trực tiếp trên app.', 'Trang có mục soạn riêng còn có nút Sửa trang này: mở ngăn soạn bên phải, đúng mục đang xem.', 'Sửa đến đâu trang học viên đổi đến đó; bấm chữ trên trang để nhảy tới đúng ô, bấm vào ô thì trang tô sáng chỗ đó. Ngược lại, trong trang quản trị bấm vào một ô rồi bấm Xem trên app để mở đúng chỗ đó trên app.', 'Ở trang có tour, nút Thêm bước tour cho chỉ vào một chỗ để thêm bước hướng dẫn học viên.', 'Thay đổi vào bản nháp; vẫn phải xuất bản trong trang quản trị.'], '', ''),
    G('Soạn nội dung', 'Sửa thông tin khóa, giới thiệu khóa', 'Khi đổi tên khóa, ảnh bìa, mô tả, phần dành cho ai, học xong làm được gì.', [
      'Mở Nội dung học › Khóa học, bấm khóa cần sửa.', 'Thẻ Trang giới thiệu: dành cho ai, trọng tâm, học xong làm được gì. Thẻ Thông tin: tên, mục tiêu, số buổi, ảnh bìa.', 'Bấm Lưu thay đổi ở thanh dưới.', 'Mở app để xem trước.'], '#/khoa-hoc', 'courses'),
    G('Soạn nội dung', 'Sửa nội dung và giá một module', 'Khi thêm topic, bài chép, bài nói, câu mẫu, hoặc đổi giá, số bài dùng thử.', [
      'Mở Nội dung học › Module, bấm module cần sửa.', 'Các thẻ đầu là nội dung của module (vd. Bộ sưu tập từ vựng có Topic, Từ cho Sổ tay, Hình flashcard).', 'Thẻ Thông tin & giá: tên, mô tả, giá, số bài dùng thử.', 'Giảm khi mua từ 2 module, giá cả bộ: Bán hàng › Bảng giá › thẻ Module.', 'Lưu, xem trước, xuất bản.'], '#/module', 'modhub'),
    G('Bán hàng', 'Đổi giá gói học', 'Khi trung tâm đổi bảng giá.', [
      'Mở Bán hàng › Trang chọn lộ trình › nhóm Bán theo tháng.', 'Sửa giá 1 tháng theo kỳ thi, mức giảm cho mỗi tháng thêm và giảm tối đa. App tự tính giá mọi số tháng.', 'Giá Mentor: Bán hàng › Bảng giá, thẻ Mentor; mức giảm khi mua nhiều module ở thẻ Module; giá từng module ở trang của module đó.', 'Lưu, mở app xem trang thanh toán, rồi xuất bản.'], '#/chon-lo-trinh', 'goalcfg'),
    G('Bán hàng', 'Tạo mã giới thiệu', 'Khi chạy ưu đãi hoặc cho học viên nội bộ.', [
      'Mở Bán hàng › Mã giới thiệu, bấm Thêm mã.', 'Điền mã, tên, Giảm % hoặc Giảm thêm (số tiền), Hạn dùng.', 'Bật Đang nhận mã. Muốn ngừng thì tắt, không cần xóa.', 'Lưu và xuất bản.'], '#/ma-gioi-thieu', 'promos'),
    G('Bán hàng', 'Tài trợ khóa học cho câu lạc bộ', 'Khi muốn trưởng câu lạc bộ tự cấp khóa học cho thành viên, trong số suất trung tâm đặt.', [
      'Mở Bán hàng › Tài trợ thành viên, bấm Tạo chương trình.', 'Điền tên trường hoặc câu lạc bộ, chọn khóa học, thời gian học và học phí thành viên phải trả.', 'Điền trưởng nhóm và số suất họ được phát.', 'Bấm Chép lời nhắn rồi gửi riêng cho trưởng nhóm. Mã chỉ hiện lúc đó, quên thì bấm Gửi lại mã ở trang chương trình.', 'Trưởng nhóm mở link, chọn số lượng, bấm Lấy mã rồi gửi voucher cho thành viên. Người nhận tạo tài khoản với mã là vào học.', 'Theo dõi ở trang của chương trình đó: ai đã kích hoạt, mã nào sắp hết hạn, tải danh sách.', 'Thành viên đổi máy hoặc gõ nhầm số: bấm Chi tiết ở dòng của họ, chọn Đổi máy hoặc đổi số, rồi bảo họ mở lại link.', 'Muốn xem trước cả luồng: mở chương trình Đại học Văn Hiến, bấm Gửi mã rồi Mở trang trưởng nhóm. Đổi kỳ thi được tặng ở Cài đặt, thẻ Đợt này.'], '#/tai-tro', 'afi'),
    G('Bán hàng', 'Đổi gợi ý học tiếp (khi bán lẻ khóa)', 'Chỉ dùng khi tắt Bán theo tháng. Khi đổi khóa gợi ý, chạy giảm thêm cho học viên nâng cấp, hoặc tạm ẩn thẻ nâng cấp.', [
      'Tắt Bán theo tháng thì mục này hiện ở menu: Bán hàng › Gợi ý học tiếp (khi bán lẻ khóa).', 'Khóa gợi ý: để trống là tự theo lộ trình, hoặc điền mã khóa trung tâm muốn gợi ý.', 'Giá nâng cấp tự tính: giá Trọn bộ trừ số học viên đã trả cho khóa lẻ cùng kỳ thi. Muốn giảm thêm thì điền Giảm thêm (đồng).', 'Có giảm thêm thì đặt số giờ đếm ngược (từ lần đầu học viên thấy) hoặc ngày kết thúc chung.', 'Sửa nhãn, lời mời, chữ trên nút nếu cần. Tắt Đang mời nâng cấp để ẩn thẻ.', 'Lưu, mở app xem trang Khóa học và trang thanh toán, rồi xuất bản.'], '#/uu-dai-khoa-them', 'upsell'),
    G('Bán hàng', 'Cài tài khoản nhận tiền', 'Trước khi mở bán thật.', [
      'Mở Bán hàng › Thanh toán.', 'Điền ngân hàng, số tài khoản, tên chủ tài khoản: app tự tạo mã VietQR có sẵn số tiền và nội dung.', 'Đặt tiền tố nội dung chuyển khoản và số phút giữ đơn.', 'MoMo, ZaloPay, VNPay đang tắt sẵn, chỉ bật khi đã nối cổng thật.', 'Học viên chuyển khoản xong, đơn vào Việc cần xử lý › Đơn chuyển khoản: đối chiếu sao kê rồi bấm Đã nhận tiền, tài khoản tự kích hoạt.', 'Lưu, xuất bản, rồi thử một đơn trên app.'], '#/thanh-toan', 'payment'),
    G('Học viên & kỳ thi', 'Xử lý phản ánh của học viên', 'Mỗi ngày, khi menu Phản ánh có số đỏ.', [
      'Mở Phản ánh của học viên (mặc định lọc Mới).', 'Đọc vị trí và mô tả, bấm Sửa nội dung để mở đúng câu.', 'Sửa xong đổi trạng thái thành Đã sửa; phản ánh không đúng thì Bỏ qua.', 'Nhớ xuất bản để học viên thấy bản đã sửa.'], '#/phan-anh', 'reports'),
    G('Bán hàng', 'Gọi lại học viên cần tư vấn', 'Mỗi ngày, khi menu Yêu cầu tư vấn có số đỏ.', [
      'Mở Yêu cầu tư vấn (mặc định lọc Mới).', 'Gọi hoặc nhắn Zalo theo số điện thoại, xem cột Đang xem và Muốn hỏi để biết học viên quan tâm gói nào.', 'Đổi trạng thái thành Đã liên hệ; học viên mua thì Đã mua, không mua thì Chưa mua.', 'Muốn đổi chữ hoặc tạm ẩn lựa chọn này trong app: Bán hàng › Được tư vấn trước.'], '#/yeu-cau-tu-van', 'consults'),
    G('Học viên & kỳ thi', 'Theo dõi Mentor đang trực', 'Trong ca trực (mặc định 9:00–12:00 và 15:00–20:00), khi cần xem các phòng.', [
      'Mentor trực, gọi video, ghi chú và trả lời tin nhắn hỏi ở Cổng Mentor (mentor.html), không ở trang quản trị.', 'Mở Mentor, thẻ Đang trực: mỗi phòng một dòng, Mentor nào đang trực và đang làm gì; trên bảng có số học viên chờ và tin nhắn hỏi chưa trả lời.', 'Mentor làm sai quy định thì bấm Mời ra và khóa: Mentor rời phòng ngay, học viên về đầu hàng chờ. Mở lại ở thẻ Tài khoản (bật Đang dùng, nghi lộ mã thì tạo mã mới).', 'Có sai sót (phòng lỗi, trừ nhầm) thì bấm Cộng bù ở bảng Lượt đã gặp.', 'Đổi khung giờ, số phòng, thời lượng mỗi lượt: thẻ Khung giờ & phòng, rồi xuất bản.'], '#/hang-cho-mentor', 'mentorq'),
    G('Học viên & kỳ thi', 'Xử lý hồ sơ đăng ký thi', 'Khi học viên nhắn Zalo nhờ đăng ký thi (menu có số đỏ).', [
      'Mở Hồ sơ đăng ký thi, bấm Mở hồ sơ.', 'Kiểm tra thông tin và ảnh giấy tờ; thiếu thì chọn Cần bổ sung và ghi lời nhắn.', 'Nộp cho đơn vị tổ chức, chuyển dần trạng thái: Đang đăng ký, Đã đăng ký thành công (điền số báo danh, phòng thi).', 'Trước ngày thi chọn Nhắc ngày thi; sau thi điền điểm, kết quả.', 'Mỗi lần bấm Lưu cập nhật, học viên thấy ngay trong app.'], '#/ho-so-thi', 'examregs'),
    G('Học viên & kỳ thi', 'Cập nhật lịch thi và đơn vị tổ chức', 'Khi đơn vị tổ chức công bố đợt thi mới hoặc đổi lệ phí.', [
      'Mở Kỳ thi › Lịch thi, bấm Thêm đợt thi.', 'Chọn đơn vị, ngày thi (năm-tháng-ngày), hạn nộp nếu có.', 'Lệ phí, địa chỉ, giấy tờ cần có: sửa ở Đơn vị tổ chức thi, nhớ cập nhật Ngày cập nhật.', 'Đợt đã qua tự ẩn với học viên.'], '#/lich-thi', 'examsessions'),
    G('Học viên & kỳ thi', 'Tìm câu nên sửa', 'Hằng tuần, để nâng chất lượng bài.', [
      'Mở Việc cần xử lý › Câu học viên hay vấp.', 'Xem câu học viên làm lâu hoặc hay sai, đọc gợi ý ở cột Nhận xét.', 'Bấm Sửa nội dung để thêm gợi ý, làm rõ đề hoặc giải thích.'], '#/noi-dung-can-xem-lai', 'pace'),
    G('Cài đặt', 'Đổi quy tắc học, điểm XP, tài khoản mẫu', 'Khi muốn học dễ hoặc khó hơn, hoặc trước khi dùng thật.', [
      'Mở Cài đặt › Quy tắc học & điểm XP.', 'Mốc mở khóa: % đúng để mở phần, buổi sau. Số tim: số lần được sai.', 'Điểm XP từng việc, các lựa chọn mục tiêu XP và số phút học.', 'Tắt tài khoản mẫu ở Cài đặt › Tài khoản mẫu khi dùng thật để học viên không thấy dữ liệu demo.', 'Lưu, xem trước, xuất bản.'], '#/quy-tac-hoc', 'rules'),
    G('Cài đặt', 'Thông tin trung tâm, chữ giao diện, danh hiệu', 'Khi đổi hotline, cơ sở, câu chào trang chủ.', [
      'Thông tin trung tâm: tên, hotline, Zalo, email, website, các cơ sở.', 'Trải nghiệm học viên › Chữ trên app: câu chào trang chủ, nhãn độ khó, lý do phản ánh.', 'Trải nghiệm học viên › Danh hiệu › thẻ Cuối phần: tên danh hiệu theo % đúng.', 'Lưu và xuất bản.'], '#/thong-tin-trung-tam', 'edit'),
    G('Bạn đồng hành & hướng dẫn', 'Sửa bé đồng hành và màu nhấn', 'Khi đổi tính cách, câu thoại hay màu của các bé.', [
      'Mở Trải nghiệm học viên › Bạn đồng hành, bấm một bé.', 'Màu chính: tên và thẻ của bé. Màu nhấn toàn trang: màu nút, mục đang chọn khi học viên chọn bé này; xem ô xem trước.', 'Câu tự giới thiệu hiện ở màn chọn bé lần đầu.', 'Câu thoại theo tình huống: mỗi tình huống nhiều câu, app chọn ngẫu nhiên.', 'Lời nhắn theo ngữ cảnh (bong bóng góc phải) ở mục riêng.'], '#/ban-dong-hanh', 'edit'),
    G('Bạn đồng hành & hướng dẫn', 'Sửa tour và mẹo cho học viên', 'Khi đổi giao diện app hoặc thêm dạng câu hỏi mới.', [
      'Mở Hướng dẫn học viên › Tour học viên hoặc Mẹo lần đầu.', 'Sửa lời, tắt bước không cần, đổi thứ tự.', 'Bấm Xem thử để chạy như học viên mới.', 'Muốn thêm bước ở một chỗ mới: trên app bật Sửa trực tiếp, bấm Thêm bước tour và chỉ vào chỗ đó.'], '#/tour-huong-dan', 'tourcfg'),
    G('Bạn đồng hành & hướng dẫn', 'Sửa hướng dẫn cho người quản trị', 'Khi bàn giao cho người mới hoặc đổi cách làm.', [
      'Mở Hướng dẫn nhân sự › Tour quản trị & Mentor › thẻ Trang quản trị (các bước chạy trên từng trang), hoặc thẻ Sửa sổ tay công việc ở trang này.', 'Sửa lời, thêm bước, tắt bước.', 'Bấm Xem thử để chạy ngay, chưa cần lưu. Lưu và xuất bản để máy khác cũng thấy.'], '#/huong-dan-quan-tri', 'tourcfg'),
    G('Lưu & xuất bản', 'Đưa thay đổi tới học viên', 'Sau mỗi đợt sửa.', [
      'Bấm Lưu thay đổi (trình soạn tự lưu): thay đổi vào bản nháp, chỉ máy này thấy.', 'Bật Xem trước bản nháp, bấm Mở app để kiểm tra.', 'Mở Xuất bản & sao lưu, tải file content-data.js.', 'Đưa file lên website, thay file cùng tên (thường nhờ người phụ trách kỹ thuật).', 'Bấm Đánh dấu đã xuất bản. Học viên đang mở app sẽ được báo có bản mới.'], '#/xuat-ban', 'publish'),
    G('Lưu & xuất bản', 'Sao lưu, chuyển máy, khôi phục', 'Cuối mỗi buổi làm việc, hoặc khi đổi máy, đổi trình duyệt.', [
      'Mở Xuất bản & sao lưu, bấm Tải bản sao lưu (.json), cất vào Drive hoặc máy.', 'Sang máy khác: mở trang quản trị, Nhập từ file sao lưu, kiểm tra rồi bấm Lưu.', 'Sửa nhầm một mục: mở mục đó, Hoàn tác (nếu chưa lưu) hoặc Về nội dung gốc.', 'Xem ai sửa gì ở Lịch sử thay đổi.'], '#/xuat-ban', 'publish')
  ];

  /* Chỗ hướng dẫn có thể chỉ vào trên trang quản trị: phần tử gắn data-tour-at="<mã>" (src/admin/admin.js, studio.js).
     Thêm chỗ mới: gắn data-tour-at vào phần tử + thêm một dòng ở đây. side: phía ưu tiên đặt thẻ trên màn hình rộng. */
  A.ADMIN_TOUR_AT = {
    center: { name: 'Giữa màn hình (không chỉ vào đâu)' },
    custom: { name: 'Chỗ cụ thể trên trang (theo ô Bộ chọn, giữ nguyên)' },
    'm-guide': { name: 'Menu: Hướng dẫn sử dụng', side: 'right' },
    'm-sotay': { name: 'Menu: Sổ tay bằng ảnh', side: 'right' },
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
    'course-soan': { name: 'Một khóa: nút Mở trình soạn buổi học' },
    'mod-list': { name: 'Module: danh sách module' },
    'm-soan-lt': { name: 'Menu: Luyện tập', side: 'right' },
    'm-soan-tt': { name: 'Menu: Thi thử', side: 'right' },
    'm-reports': { name: 'Menu: Phản ánh của học viên', side: 'right' },
    'm-examregs': { name: 'Menu: Hồ sơ đăng ký thi', side: 'right' },
    'm-consults': { name: 'Menu: Yêu cầu tư vấn', side: 'right' },
    'm-RULES': { name: 'Menu: Quy tắc học & điểm XP', side: 'right' },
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
    'dash-quick': { name: 'Tổng quan: Đi nhanh tới' },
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
    'mt-code': { name: 'Tài khoản Mentor: token đăng nhập' },
    'mt-demo': { name: 'Tài khoản Mentor: token dùng thử' },
    'mt-issues': { name: 'Sự cố Mentor báo: danh sách' },
    'mqh-zoom': { name: 'Điều hành buổi: phòng Mentor', duty: 1 },
    'mqh-shift': { name: 'Điều hành buổi: Vào trực' },
    'mqh-rooms': { name: 'Điều hành buổi: các phòng' },
    'mqh-ctl': { name: 'Điều hành buổi: người trong phòng Mentor', duty: 1 },
    'mqh-room': { name: 'Điều hành buổi: thanh điều khiển', duty: 1 },
    'mqh-student': { name: 'Điều hành buổi: hồ sơ và ghi chú học viên', duty: 1 },
    'mqh-next': { name: 'Điều hành buổi: dải Hàng chờ trên video', duty: 1 },
    'mqh-today': { name: 'Điều hành buổi: thẻ Hôm nay', duty: 1 },
    'mqh-queue': { name: 'Điều hành buổi: thẻ Hàng chờ ở cột phải (khi có người chờ)', duty: 1 },
    'mqh-note': { name: 'Điều hành buổi: ghi chú lượt dưới khung video', duty: 1 },
    'mq-wait': { name: 'Điều hành buổi: bảng người đang chờ' },
    'mq-server': { name: 'Điều hành buổi: máy chủ, Zoom, mật khẩu Mentor' },
    'mq-turns': { name: 'Điều hành buổi: lượt đã gặp và cộng bù' },
    'mq-rooms': { name: 'Mentor › Đang trực: các phòng, mời ra và khóa' },
    'mq-sum': { name: 'Mentor › Đang trực: số người chờ, câu hỏi chờ' },
    'mq-cfg': { name: 'Khung giờ & phòng Mentor: các ô cài đặt' },
    'mq-days': { name: 'Khung giờ & phòng Mentor: ngày trực' },
    'mq-text': { name: 'Khung giờ & phòng Mentor: chữ trên trang Hỏi Mentor' },
    'mq-asks': { name: 'Điều hành buổi: tin nhắn hỏi Mentor' },
    'er-filter': { name: 'Hồ sơ thi: lọc theo trạng thái' },
    'er-links': { name: 'Hồ sơ thi: nút Sửa lịch thi, Đơn vị tổ chức' },
    'er-update': { name: 'Một hồ sơ thi: Cập nhật cho học viên' },
    'pub-preview': { name: 'Xuất bản: bước Xem trước' },
    'pub-file': { name: 'Xuất bản: bước Xuất bản cho mọi học viên' },
    'afi-head': { name: 'Tài trợ thành viên: đầu trang' },
    'afi-leads': { name: 'Tài trợ: khối Trưởng nhóm' },
    'afi-codes': { name: 'Tài trợ: khối Mã và thành viên' },
    'pub-backup': { name: 'Xuất bản: Sao lưu và khôi phục' }
  };
  /* Trang có hướng dẫn riêng. re: đường dẫn trang quản trị; go: link mở trang đó để xem thử.
     Thứ tự có nghĩa: trang đầu tiên khớp đường dẫn được chọn, 'edit' (mọi trang sửa còn lại) để cuối. */
  const R = (s) => new RegExp('^#\\/' + s + '$');
  A.ADMIN_TOUR_PAGES = {
    main: { name: 'Tổng quan (tour chính)', re: /^#\/?(tong-quan)?$/, go: () => '#/tong-quan' },
    guide: { name: 'Hướng dẫn sử dụng (sổ tay công việc)', re: R('huong-dan'), go: () => '#/huong-dan' },
    soan: { name: 'Trình soạn: Khóa học & buổi học', re: /^#\/soan(\/khoa-hoc.*)?$/, go: () => '#/soan/khoa-hoc/' + (A.MAIN_COURSE || 'vstep-b1') + '/0/0' },
    'soan-lt': { name: 'Trình soạn: Luyện tập', re: /^#\/soan\/luyen-tap/, go: () => '#/soan/luyen-tap/reading/0' },
    'soan-tt': { name: 'Trình soạn: Thi thử', re: /^#\/soan\/thi-thu/, go: () => '#/soan/thi-thu/0' },
    demo: { name: 'Tài khoản mẫu', re: R('tai-khoan-mau'), go: () => '#/tai-khoan-mau' },
    rules: { name: 'Quy tắc học & điểm XP', re: R('quy-tac-hoc'), go: () => '#/quy-tac-hoc' },
    payment: { name: 'Thanh toán', re: R('thanh-toan'), go: () => '#/thanh-toan' },
    plans: { name: 'Bảng giá: Gói khóa học', re: R('goi-app'), go: () => '#/goi-app' },
    afi: { name: 'Tài trợ: các chương trình', re: R('tai-tro'), go: () => '#/tai-tro' },
    afiprog: { name: 'Tài trợ: một chương trình', re: R('tai-tro-chuong-trinh'), go: () => '#/tai-tro-chuong-trinh/van-hien' },
    afiset: { name: 'Tài trợ: Đợt này', re: R('tai-tro-dot-nay'), go: () => '#/tai-tro-dot-nay' },
    aficom: { name: 'Tài trợ: Hoa hồng', re: R('tai-tro-hoa-hong'), go: () => '#/tai-tro-hoa-hong' },
    promos: { name: 'Mã giới thiệu', re: R('ma-gioi-thieu'), go: () => '#/ma-gioi-thieu' },
    goalcfg: { name: 'Trang chọn lộ trình', re: R('chon-lo-trinh'), go: () => '#/chon-lo-trinh' },
    early: { name: 'Early bird', re: R('early-bird'), go: () => '#/early-bird' },
    upsell: { name: 'Gợi ý học tiếp (khi bán lẻ khóa)', re: R('uu-dai-khoa-them'), go: () => '#/uu-dai-khoa-them' },
    buddy: { name: 'Một bé đồng hành', re: /^#\/ban-dong-hanh\/~[^/]+$/, go: () => '#/ban-dong-hanh/~cam' },
    examsessions: { name: 'Lịch thi', re: R('lich-thi'), go: () => '#/lich-thi' },
    courses: { name: 'Khóa học (danh sách khóa)', re: R('khoa-hoc'), go: () => '#/khoa-hoc' },
    course: { name: 'Một khóa học', re: /^#\/khoa-hoc\/[^/]+(\/de)?$/, go: () => '#/khoa-hoc/' + (A.MAIN_COURSE || 'vstep-b1') },
    modhub: { name: 'Module (danh sách module)', re: R('module'), go: () => '#/module' },
    mtiss: { name: 'Sự cố Mentor báo', re: R('su-co-mentor'), go: () => '#/su-co-mentor' },
    tourcfg: { name: 'Sửa tour, mẹo, hướng dẫn', re: /^#\/(tour-huong-dan|meo-lan-dau|huong-dan-quan-tri|so-tay-cong-viec|noi-dung-so-tay)$/, go: () => '#/huong-dan-quan-tri' },
    reports: { name: 'Phản ánh của học viên', re: R('phan-anh'), go: () => '#/phan-anh' },
    baitap: { name: 'Bài học viên nộp', re: R('bai-nop'), go: () => '#/bai-nop' },
    consults: { name: 'Yêu cầu tư vấn', re: R('yeu-cau-tu-van'), go: () => '#/yeu-cau-tu-van' },
    mentorq: { name: 'Mentor › Đang trực', re: R('(hang-cho-mentor|dieu-hanh-mentor)'), go: () => '#/hang-cho-mentor' },
    mteam: { name: 'Mentor › Tài khoản', re: R('mentor-phan-ca'), go: () => '#/mentor-phan-ca' },
    mentorcfg: { name: 'Mentor › Khung giờ & phòng', re: R('khung-gio-mentor'), go: () => '#/khung-gio-mentor' },
    examregs: { name: 'Hồ sơ đăng ký thi', re: R('ho-so-thi'), go: () => '#/ho-so-thi' },
    examreg: { name: 'Một hồ sơ đăng ký thi', re: /^#\/ho-so-thi\/[^/]+$/, go: () => '#/ho-so-thi' },
    publish: { name: 'Xuất bản & sao lưu', re: R('xuat-ban'), go: () => '#/xuat-ban' },
    pace: { name: 'Câu học viên hay vấp', re: R('noi-dung-can-xem-lai'), go: () => '#/noi-dung-can-xem-lai' },
    history: { name: 'Lịch sử thay đổi', re: R('lich-su'), go: () => '#/lich-su' },
    edit: { name: 'Trang sửa nội dung khác (từ vựng, module, câu thoại...)', re: /^#\/(?!soan)[\w-]/, go: () => '#/bo-tu-vung' }
  };
  /* Cổng Mentor (mentor.html): tour riêng, sửa được ở admin › Hướng dẫn nhân sự › Tour quản trị & Mentor › thẻ Cổng Mentor */
  A.MENTOR_TOUR = [
    S('main', 'center', 'Chào bạn, đây là Cổng Mentor', 'Nơi bạn điều hành buổi gọi video với học viên, xem học viên đã gặp và báo sự cố cho quản trị. Mình dẫn bạn đi một vòng ngắn.', 'hi'),
    S('main', 'mp-now', 'Vào trực', 'Đến giờ thì bấm Vào trực: bạn được xếp vào phòng còn trống. Xong nhớ bấm Kết thúc ca ở trang Điều hành buổi.'),
    S('main', 'mp-stats', 'Số liệu của bạn', 'Số lượt đã gặp hôm nay, 7 và 30 ngày qua, tổng phút và mức hiểu bài trung bình bạn chấm sau mỗi lượt.'),
    S('main', 'mp-recent', 'Học viên gặp gần đây', 'Bấm một học viên để xem lại ghi chú và đánh giá của các lượt trước.'),
    S('main', 'mp-todo', 'Việc cần làm', 'Lượt chưa ghi chú, tin nhắn hỏi Mentor chưa trả lời. Làm hết thì ô này trống.'),
    S('main', 'nav', 'Menu', 'Điều hành buổi, Học viên đã gặp và Báo sự cố. Mật khẩu, Zoom và cài đặt do quản trị lo nên không có ở đây.'),
    S('main', 'mp-user', 'Tài khoản', 'Tên bạn trực, cũng là tên học viên thấy. Dùng máy chung thì bấm Đăng xuất khi xong ca.', 'win'),
    S('mpq', 'mq-server', 'Kết nối', 'Cho biết cổng đã nối máy chủ và Zoom sẵn sàng chưa. Zoom chưa sẵn sàng thì báo quản trị ở mục Báo sự cố.'),
    S('mpq', 'mqh-shift', 'Vào trực', 'Bấm Vào trực: app tự chọn phòng còn trống (Phòng 1 trước). Các phòng đều có Mentor thì chờ phòng trống. Học viên thấy bạn theo tên tài khoản. Gần hết giờ trực app báo trước; hết giờ mà phòng rảnh, hoặc đóng trang quá 3 phút, thì ca tự kết thúc.'),
    S('mpq', 'mqh-zoom', 'Phòng Mentor ngay trong trang', 'Vào trực rồi cứ để trang mở, hàng trống thì chưa cần vào phòng. Có học viên vào hàng, app đổ chuông, phát câu gọi thầy và tự mở phòng Mentor ngay ở đây (bạn là chủ trì); học viên chỉ được gọi khi phòng đã mở xong. Người lạ bị mời ra sau 20 giây. Chưa có video thì khung là màn gọi: ảnh tròn, tên, dòng trạng thái (vòng sóng lan khi đang kết nối); mở phòng lỗi thì báo ngay trong khung kèm nút Thử lại. Cuộn xuống thì video thu nhỏ nổi ở góc: kéo thanh trên để dời, kéo góc hoặc cạnh để phóng to thu nhỏ, bấm Về khung để quay lại.'),
    S('mpq', 'mqh-student', 'Học viên đang xem', 'Chỉ để đọc, liếc là thấy: câu hỏi và bài đính kèm, khóa đang học, tỷ lệ đậu, điểm các bài gần đây, dạng câu yếu trước và các lượt đã gặp trước. Tên và trạng thái của người đang xem nằm ở đầu thẻ Ghi chú dưới video.', 'think'),
    S('mpq', 'mqh-next', 'Dải Hàng chờ', 'Dải gọn ngay trên khung video: số người chờ, người kế tiếp, số phút chờ. Nhãn vàng "tin nhắn hỏi chờ trả lời" đưa bạn xuống bảng trả lời; số đỏ trên menu Điều hành buổi là người chờ phòng bạn cộng tin nhắn chưa trả lời (rê chuột vào số để xem từng loại). Có người chờ thì danh sách đủ nằm ở thẻ Hàng chờ đầu cột phải.', 'think'),
    S('mpq', 'mqh-queue', 'Thẻ Hàng chờ', 'Đang gặp học viên hoặc có người chờ thì thẻ này đứng đầu cột phải: dòng đầu là học viên đang trong phòng (bấm để về hồ sơ người đó), dưới là người chờ với số phút chờ, đã gặp mấy lần, câu hỏi gửi trước. Không còn học viên nào thì thẻ tự ẩn và Hôm nay trở lại đầu cột.'),
    S('mpq', 'mqh-today', 'Hôm nay', 'Các lượt bạn đã gặp xong trong ngày (khi đang gặp hoặc có người chờ, thẻ này xuống cuối cột). Bấm một tên để mở lại hồ sơ, sửa ghi chú hay giao bài, rồi bấm Về để quay lại người đang gặp.', 'think'),
    S('mpq', 'mqh-note', 'Ghi chú lượt', 'Chấm mức hiểu bài, gắn nhãn, viết Ghi chú riêng (chỉ bạn thấy) hoặc Lời dặn học viên (hiện trong app), giao bài luyện và gửi tài liệu. Đầu thẻ xanh dương kèm nút Về nghĩa là bạn đang ghi cho lượt cũ, không phải người trong video. Lượt đang diễn ra tự lưu; bài luyện chỉ đi khi bấm Giao bài.', 'think'),
    S('mpq', 'mq-wait', 'Người đang chờ', 'Xếp theo ai đến trước. Phòng trống thì bấm Mời vào.'),
    S('mpq', 'mq-asks', 'Tin nhắn hỏi Mentor', 'Câu hỏi học viên nhắn khi chưa có Mentor trực. Trả lời ở đây, học viên thấy ngay trong app.'),
    S('mpstud', 'mp-stud', 'Học viên đã gặp', 'Mỗi học viên một thẻ: số lượt, lần gặp gần nhất, ghi chú và đánh giá. Gõ tên để tìm, bấm Sửa để thêm ghi chú.'),
    S('mpissue', 'mp-issue', 'Báo sự cố', 'Chọn loại sự cố, phòng, viết ngắn chuyện gì xảy ra rồi gửi. Quản trị thấy ngay và báo lại khi đã xử lý.')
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
