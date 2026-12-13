/* Hướng dẫn cho người quản trị (trang admin.html). Chạy bằng cùng bộ máy tour với app học viên (src/js/tour.js),
   phần gắn vào trang quản trị ở src/admin/admin-tour.js.
   - Mỗi nhóm là một trang (page): 'main' là tour chính, tự chạy lần đầu mở trang quản trị; các nhóm khác tự chạy
     lần đầu mở trang đó. Nút dấu hỏi trên thanh trên cùng mở lại hướng dẫn của trang đang xem (không có thì tour chính).
   - at: chỗ chỉ vào (mã trong A.ADMIN_TOUR_AT cuối file này); 'center' = giữa màn hình.
   - Chỗ không có trên màn hình lúc đó (vd. menu bên trái khi đang thu gọn trên điện thoại) thì bước đó tự bỏ qua.
   Sửa được trong trang quản trị: Hướng dẫn > Hướng dẫn người quản trị. */
(function (A) {
  const S = (page, at, title, text, mood) => ({ page, at, title, text, mood: mood || 'ok', on: true });
  A.ADMIN_TOUR = [
    S('main', 'center', 'Chào bạn, đây là trang quản trị', 'Ở đây bạn soạn và sửa mọi thứ học viên thấy trong app, không cần biết code. Mình dẫn bạn đi một vòng, khoảng 1 phút.', 'hi'),
    S('main', 'nav', 'Menu các mục', 'Các mục xếp theo nhóm: soạn bài, thông tin khóa, giá bán, đăng ký thi, bạn đồng hành, cài đặt app (thanh toán, quy tắc học, tài khoản mẫu). Chấm màu cạnh tên là mục có thay đổi chưa xuất bản.'),
    S('main', 'm-soan-kh', 'Soạn bài học, luyện tập, thi thử', 'Mở trình soạn: chọn khóa, buổi, phần rồi sửa từng câu, xem trước ngay bên cạnh. Có nút Nhập nhiều câu để dán nhanh từ handout Word hoặc Excel.', 'think'),
    S('main', 'm-reports', 'Việc cần xem hằng ngày', 'Phản ánh của học viên và Hồ sơ đăng ký thi. Số màu đỏ cạnh tên là việc mới chưa xử lý.', 'think'),
    S('main', 'search', 'Tìm nhanh', 'Gõ một từ, một câu hay tên đề để nhảy thẳng tới chỗ cần sửa.'),
    S('main', 'preview', 'Xem trước bản nháp', 'Bật ô này rồi bấm Mở app: app trên máy này hiện đúng bản bạn đang sửa. Trong app có nút Sửa trực tiếp để sửa ngay trên trang học viên.'),
    S('main', 'm-publish', 'Lưu và xuất bản', 'Bấm Lưu là thành bản nháp, chỉ máy này thấy. Học viên chỉ thấy sau khi xuất bản. Bản nháp nằm trong trình duyệt này, nên tải bản sao lưu thường xuyên.', 'think'),
    S('main', 'help', 'Cần xem lại?', 'Bấm nút này bất cứ lúc nào. Mỗi mục lần đầu mở cũng có hướng dẫn ngắn riêng.', 'win'),
    S('soan', 'st-tabs', 'Ba khu soạn', 'Khóa học, Luyện tập, Thi thử. Mỗi khu đi từ lớn đến nhỏ: khóa, buổi, phần rồi tới từng câu.', 'hi'),
    S('soan', 'st-tree', 'Cây nội dung', 'Bấm để mở đúng buổi, đúng đề. Ô tìm phía trên tìm được cả câu, từ và tên đề.'),
    S('soan', 'st-strip', 'Dải câu', 'Mỗi ô là một câu, đúng thứ tự học viên làm. Bấm để sửa, kéo để đổi chỗ, ô + để thêm câu từ mẫu có sẵn.'),
    S('soan', 'st-import', 'Dán nhanh từ handout', 'Nhập nhiều câu: dán chữ từ Word, Excel hoặc chọn file, app tự tách thành từng câu để bạn xem lại trước khi thêm.', 'think'),
    S('soan', 'st-form', 'Sửa một câu', 'Điền đề, đáp án và lời giải thích. Câu còn thiếu thông tin có dòng cảnh báo màu đỏ.'),
    S('soan', 'st-pv', 'Xem trước như học viên', 'Khung này chạy chính app học viên, sửa đến đâu thấy đến đó. Đổi được dạng điện thoại hoặc máy tính.'),
    S('soan', 'st-status', 'Tự lưu nháp', 'Mọi thay đổi tự lưu vào bản nháp trên máy này. Lỡ tay thì bấm Hoàn tác ngay bên cạnh.'),
    S('soan', 'st-errs', 'Kiểm tra lỗi', 'Còn lỗi thì chưa xuất bản được. Bấm để xem danh sách và nhảy tới từng chỗ cần sửa.', 'think'),
    S('soan', 'st-publish', 'Xuất bản', 'Xong thì bấm đây để đưa bản mới tới mọi học viên.', 'win'),
    S('edit', 'ed-form', 'Sửa thẳng vào ô', 'Mỗi ô là chữ hoặc con số học viên nhìn thấy. Cuối mỗi dòng có nút sửa, nhân bản, xóa và mũi tên đổi thứ tự. Sửa xong bấm Lưu thay đổi ở thanh hiện ra phía dưới.', 'hi'),
    S('edit', 'ed-status', 'Trạng thái của mục', 'Nội dung gốc: chưa ai sửa. Bản nháp: đã lưu trên máy này, học viên chưa thấy. Đã xuất bản: học viên đang dùng.', 'think'),
    S('reports', 'rp-filter', 'Lọc theo trạng thái', 'Mặc định hiện phản ánh Mới. Xử lý xong thì đổi trạng thái để danh sách gọn lại.', 'hi'),
    S('reports', 'rp-table', 'Mở đúng chỗ cần sửa', 'Mỗi dòng ghi chỗ học viên gặp lỗi. Bấm Sửa nội dung để mở đúng câu đó trong trình soạn, hoặc nút mũi tên để xem trong app.', 'think'),
    S('examregs', 'er-filter', 'Hồ sơ theo trạng thái', 'Đang xử lý gồm mọi hồ sơ chưa xong. Đổi trạng thái ngay trên dòng hoặc bấm Mở hồ sơ để xem đủ thông tin.', 'hi'),
    S('examregs', 'er-links', 'Lịch thi và đơn vị tổ chức', 'Học viên chọn đợt thi từ danh sách này. Cập nhật khi đơn vị tổ chức đổi lịch hoặc lệ phí.', 'think'),
    S('examreg', 'er-update', 'Cập nhật cho học viên', 'Đổi trạng thái, ghi lời nhắn, số báo danh, điểm thi rồi bấm Lưu cập nhật. Học viên thấy ngay trong mục Đăng ký thi của app.', 'hi'),
    S('publish', 'pub-preview', 'Bước 1: xem trước', 'Bật Xem trước bản nháp rồi mở app trên máy này để kiểm tra. Học viên khác chưa bị ảnh hưởng.', 'hi'),
    S('publish', 'pub-file', 'Bước 2: xuất bản', 'Tải file content-data.js và đưa lên website (thường nhờ người phụ trách kỹ thuật). Học viên đang mở app sẽ được báo có bản mới.', 'think'),
    S('publish', 'pub-backup', 'Nhớ sao lưu', 'Bản nháp chỉ nằm trong trình duyệt này: xóa dữ liệu duyệt web hoặc đổi máy là mất. Tải bản sao lưu sau mỗi buổi làm việc.', 'sad'),
    S('pace', 'center', 'Câu nên sửa trước', 'Trang này gom những câu học viên làm lâu bất thường hoặc hay sai. Khi chưa đủ số liệu thật, bảng dùng số liệu mẫu và có nhãn ghi rõ.', 'think')
  ];

  /* Chỗ hướng dẫn có thể chỉ vào trên trang quản trị: phần tử gắn data-tour-at="<mã>" (src/admin/admin.js, studio.js).
     Thêm chỗ mới: gắn data-tour-at vào phần tử + thêm một dòng ở đây. side: phía ưu tiên đặt thẻ trên màn hình rộng. */
  A.ADMIN_TOUR_AT = {
    center: { name: 'Giữa màn hình (không chỉ vào đâu)' },
    nav: { name: 'Menu bên trái (cả menu)', side: 'right' },
    'm-soan-kh': { name: 'Menu: Khóa học & buổi học', side: 'right' },
    'm-soan-lt': { name: 'Menu: Luyện tập', side: 'right' },
    'm-soan-tt': { name: 'Menu: Thi thử', side: 'right' },
    'm-reports': { name: 'Menu: Phản ánh của học viên', side: 'right' },
    'm-examregs': { name: 'Menu: Hồ sơ đăng ký thi', side: 'right' },
    'm-RULES': { name: 'Menu: Quy tắc học & điểm XP', side: 'right' },
    'm-PAYMENT': { name: 'Menu: Thanh toán', side: 'right' },
    'm-BUDDIES': { name: 'Menu: Bạn đồng hành', side: 'right' },
    'm-TOUR': { name: 'Menu: Tour hướng dẫn học viên', side: 'right' },
    'm-ADMIN_TOUR': { name: 'Menu: Hướng dẫn người quản trị', side: 'right' },
    'm-publish': { name: 'Menu: Xuất bản & sao lưu', side: 'right' },
    search: { name: 'Thanh trên: ô tìm kiếm' },
    preview: { name: 'Thanh trên: Xem trước bản nháp' },
    openapp: { name: 'Thanh trên: nút Mở app' },
    help: { name: 'Thanh trên: nút xem lại hướng dẫn' },
    savebar: { name: 'Thanh Lưu thay đổi (chỉ hiện khi có thay đổi)' },
    'dash-stats': { name: 'Bảng điều khiển: các ô số liệu' },
    'dash-draft': { name: 'Bảng điều khiển: Thay đổi chưa xuất bản' },
    'dash-quick': { name: 'Bảng điều khiển: Đi nhanh tới' },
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
    'er-filter': { name: 'Hồ sơ thi: lọc theo trạng thái' },
    'er-links': { name: 'Hồ sơ thi: nút Sửa lịch thi, Đơn vị tổ chức' },
    'er-update': { name: 'Một hồ sơ thi: Cập nhật cho học viên' },
    'pub-preview': { name: 'Xuất bản: bước Xem trước' },
    'pub-file': { name: 'Xuất bản: bước Xuất bản cho mọi học viên' },
    'pub-backup': { name: 'Xuất bản: Sao lưu và khôi phục' }
  };
  /* Trang có hướng dẫn riêng. re: đường dẫn trang quản trị; go: link mở trang đó để xem thử. */
  const NOT_EDIT = /^#\/?($|tong-quan|soan|phan-anh|ho-so-thi|xuat-ban|noi-dung-can-xem-lai|lich-su)/;
  A.ADMIN_TOUR_PAGES = {
    main: { name: 'Bảng điều khiển (tour chính)', re: /^#\/?(tong-quan)?$/, go: () => '#/tong-quan' },
    soan: { name: 'Trình soạn bài, luyện tập, thi thử', re: /^#\/soan(\/|$)/, go: () => '#/soan/khoa-hoc/' + (A.MAIN_COURSE || 'vstep-b1') + '/0/0' },
    edit: { name: 'Trang sửa nội dung (khóa, giá, cài đặt...)', re: { test: (h) => /^#\/[\w-]/.test(h) && !NOT_EDIT.test(h) }, go: () => '#/goi-app' },
    reports: { name: 'Phản ánh của học viên', re: /^#\/phan-anh$/, go: () => '#/phan-anh' },
    examregs: { name: 'Hồ sơ đăng ký thi', re: /^#\/ho-so-thi$/, go: () => '#/ho-so-thi' },
    examreg: { name: 'Một hồ sơ đăng ký thi', re: /^#\/ho-so-thi\/[^/]+$/, go: () => '#/ho-so-thi' },
    publish: { name: 'Xuất bản & sao lưu', re: /^#\/xuat-ban$/, go: () => '#/xuat-ban' },
    pace: { name: 'Nội dung cần xem lại', re: /^#\/noi-dung-can-xem-lai$/, go: () => '#/noi-dung-can-xem-lai' }
  };
})(window.App);
