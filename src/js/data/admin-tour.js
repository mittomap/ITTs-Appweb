/* Hướng dẫn cho người quản trị (trang admin.html). Chạy bằng cùng bộ máy tour với app học viên (src/js/tour.js),
   phần gắn vào trang quản trị ở src/admin/admin-tour.js.
   - Mỗi nhóm là một trang (page): 'main' là tour chính, tự chạy lần đầu mở trang quản trị; các nhóm khác tự chạy
     lần đầu mở trang đó. Nút dấu hỏi trên thanh trên cùng mở lại hướng dẫn của trang đang xem (không có thì tour chính).
   - at: chỗ chỉ vào (mã trong A.ADMIN_TOUR_AT ở src/admin/admin-tour.js); 'center' = giữa màn hình.
   - Chỗ không có trên màn hình lúc đó (vd. menu bên trái khi đang thu gọn trên điện thoại) thì bước đó tự bỏ qua.
   Sửa được trong trang quản trị: Hệ thống > Hướng dẫn người quản trị. */
(function (A) {
  const S = (at, title, text, mood) => ({ at, title, text, mood: mood || 'ok', on: true });
  A.ADMIN_TOUR = [
    { page: 'main', name: 'Tour chính (Bảng điều khiển)', steps: [
      S('center', 'Chào bạn, đây là trang quản trị', 'Ở đây bạn soạn và sửa mọi thứ học viên thấy trong app, không cần biết code. Mình dẫn bạn đi một vòng, khoảng 1 phút.', 'hi'),
      S('nav', 'Menu các mục', 'Các mục xếp theo nhóm: soạn bài, thông tin khóa, giá bán, đăng ký thi, bạn đồng hành, cài đặt app (thanh toán, quy tắc học, tài khoản mẫu). Chấm màu cạnh tên là mục có thay đổi chưa xuất bản.'),
      S('m-soan-kh', 'Soạn bài học, luyện tập, thi thử', 'Mở trình soạn: chọn khóa, buổi, phần rồi sửa từng câu, xem trước ngay bên cạnh. Có nút Nhập nhiều câu để dán nhanh từ handout Word hoặc Excel.', 'think'),
      S('m-reports', 'Việc cần xem hằng ngày', 'Phản ánh của học viên và Hồ sơ đăng ký thi. Số màu đỏ cạnh tên là việc mới chưa xử lý.', 'think'),
      S('search', 'Tìm nhanh', 'Gõ một từ, một câu hay tên đề để nhảy thẳng tới chỗ cần sửa.'),
      S('preview', 'Xem trước bản nháp', 'Bật ô này rồi bấm Mở app: app trên máy này hiện đúng bản bạn đang sửa. Trong app có nút Sửa trực tiếp để sửa ngay trên trang học viên.'),
      S('m-publish', 'Lưu và xuất bản', 'Bấm Lưu là thành bản nháp, chỉ máy này thấy. Học viên chỉ thấy sau khi xuất bản. Bản nháp nằm trong trình duyệt này, nên tải bản sao lưu thường xuyên.', 'think'),
      S('help', 'Cần xem lại?', 'Bấm nút này bất cứ lúc nào. Mỗi mục lần đầu mở cũng có hướng dẫn ngắn riêng.', 'win')
    ] },
    { page: 'soan', name: 'Trình soạn (Khóa học, Luyện tập, Thi thử)', steps: [
      S('st-tabs', 'Ba khu soạn', 'Khóa học, Luyện tập, Thi thử. Mỗi khu đi từ lớn đến nhỏ: khóa, buổi, phần rồi tới từng câu.', 'hi'),
      S('st-tree', 'Cây nội dung', 'Bấm để mở đúng buổi, đúng đề. Ô tìm phía trên tìm được cả câu, từ và tên đề.'),
      S('st-strip', 'Dải câu', 'Mỗi ô là một câu, đúng thứ tự học viên làm. Bấm để sửa, kéo để đổi chỗ, ô + để thêm câu từ mẫu có sẵn.'),
      S('st-import', 'Dán nhanh từ handout', 'Nhập nhiều câu: dán chữ từ Word, Excel hoặc chọn file, app tự tách thành từng câu để bạn xem lại trước khi thêm.', 'think'),
      S('st-form', 'Sửa một câu', 'Điền đề, đáp án và lời giải thích. Câu còn thiếu thông tin có dòng cảnh báo màu đỏ.'),
      S('st-pv', 'Xem trước như học viên', 'Khung này chạy chính app học viên, sửa đến đâu thấy đến đó. Đổi được dạng điện thoại hoặc máy tính.'),
      S('st-status', 'Tự lưu nháp', 'Mọi thay đổi tự lưu vào bản nháp trên máy này. Lỡ tay thì bấm Hoàn tác ngay bên cạnh.'),
      S('st-errs', 'Kiểm tra lỗi', 'Còn lỗi thì chưa xuất bản được. Bấm để xem danh sách và nhảy tới từng chỗ cần sửa.', 'think'),
      S('st-publish', 'Xuất bản', 'Xong thì bấm đây để đưa bản mới tới mọi học viên.', 'win')
    ] },
    { page: 'edit', name: 'Trang sửa nội dung (thông tin khóa, giá, cài đặt...)', steps: [
      S('ed-form', 'Sửa thẳng vào ô', 'Mỗi ô là chữ hoặc con số học viên nhìn thấy. Cuối mỗi dòng có nút sửa, nhân bản, xóa và mũi tên đổi thứ tự. Sửa xong bấm Lưu thay đổi ở thanh hiện ra phía dưới.', 'hi'),
      S('ed-status', 'Trạng thái của mục', 'Nội dung gốc: chưa ai sửa. Bản nháp: đã lưu trên máy này, học viên chưa thấy. Đã xuất bản: học viên đang dùng.', 'think')
    ] },
    { page: 'reports', name: 'Phản ánh của học viên', steps: [
      S('rp-filter', 'Lọc theo trạng thái', 'Mặc định hiện phản ánh Mới. Xử lý xong thì đổi trạng thái để danh sách gọn lại.', 'hi'),
      S('rp-table', 'Mở đúng chỗ cần sửa', 'Mỗi dòng ghi chỗ học viên gặp lỗi. Bấm Sửa nội dung để mở đúng câu đó trong trình soạn, hoặc nút mũi tên để xem trong app.', 'think')
    ] },
    { page: 'examregs', name: 'Hồ sơ đăng ký thi', steps: [
      S('er-filter', 'Hồ sơ theo trạng thái', 'Đang xử lý gồm mọi hồ sơ chưa xong. Đổi trạng thái ngay trên dòng hoặc bấm Mở hồ sơ để xem đủ thông tin.', 'hi'),
      S('er-links', 'Lịch thi và đơn vị tổ chức', 'Học viên chọn đợt thi từ danh sách này. Cập nhật khi đơn vị tổ chức đổi lịch hoặc lệ phí.', 'think')
    ] },
    { page: 'examreg', name: 'Một hồ sơ đăng ký thi', steps: [
      S('er-update', 'Cập nhật cho học viên', 'Đổi trạng thái, ghi lời nhắn, số báo danh, điểm thi rồi bấm Lưu cập nhật. Học viên thấy ngay trong mục Đăng ký thi của app.', 'hi')
    ] },
    { page: 'publish', name: 'Xuất bản & sao lưu', steps: [
      S('pub-preview', 'Bước 1: xem trước', 'Bật Xem trước bản nháp rồi mở app trên máy này để kiểm tra. Học viên khác chưa bị ảnh hưởng.', 'hi'),
      S('pub-file', 'Bước 2: xuất bản', 'Tải file content-data.js và đưa lên website (thường nhờ người phụ trách kỹ thuật). Học viên đang mở app sẽ được báo có bản mới.', 'think'),
      S('pub-backup', 'Nhớ sao lưu', 'Bản nháp chỉ nằm trong trình duyệt này: xóa dữ liệu duyệt web hoặc đổi máy là mất. Tải bản sao lưu sau mỗi buổi làm việc.', 'sad')
    ] },
    { page: 'pace', name: 'Nội dung cần xem lại', steps: [
      S('center', 'Câu nên sửa trước', 'Trang này gom những câu học viên làm lâu bất thường hoặc hay sai. Khi chưa đủ số liệu thật, bảng dùng số liệu mẫu và có nhãn ghi rõ.', 'think')
    ] }
  ];
})(window.App);
