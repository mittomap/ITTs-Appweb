/* Sổ tay hướng dẫn bằng ảnh: mục lục hai cuốn và các trang đã có ảnh.
   - Chữ chú thích trên ảnh KHÔNG viết ở đây: lấy từ tour hướng dẫn học viên (A.TOUR), tour quản trị (A.ADMIN_TOUR)
     và Sổ tay công việc (A.ADMIN_GUIDES), tức là đúng chữ đang sửa trong trang quản trị. Sửa trong admin, xuất bản,
     chạy lại build là sổ tay đổi theo.
   - Mục lục cuốn quản trị: chương "Làm quen" viết ở đây, các chương sau sinh từ nhóm việc của Sổ tay công việc.
   - Trang có `shots` là trang đã làm; trang chỉ có tên là trang sẽ làm ở bản đầy đủ.
   Một ảnh (shot): app ('index.html' hoặc 'admin.html'), route, vp ('d' máy tính 1280x800, 'm' điện thoại 390x844),
   marks: nguồn số chú thích
     { tour: 'home' }                    các bước của tour trang đó (bỏ bước không chỉ vào đâu)
     { guide: 0, at: [null, 'st-tree'] }  bước thứ i của việc số 0 trong Sổ tay công việc chỉ vào chỗ at[i] (null: không chỉ)
   Thêm: click (bấm trước khi chụp, vd. 'button:has-text("Làm lại cả phần")'), clip ({x,y,width,height} px: chỉ chụp một vùng).
   Chạy: node scripts/guidebook/build.js  (cần máy chủ tĩnh ở cổng 8765, xem README.md cùng thư mục) */
module.exports = {
  books: [
    {
      id: 'hoc-vien', name: 'Sổ tay học viên', who: 'Cho học viên mới vào app',
      intro: 'Mỗi trang là một màn hình của app, đánh số những chỗ cần biết. Đọc lần lượt hoặc nhảy thẳng tới màn hình đang thắc mắc.',
      chapters: [
        { title: 'Bắt đầu', pages: [
          { id: 'chon-be', title: 'Chọn bé học cùng bạn' },
          { id: 'trang-chu', title: 'Trang chủ: mở app là biết hôm nay học gì', tour: 'home',
            lead: 'Mỗi ngày chỉ cần mở Trang chủ: app nhắc buổi đang học, việc hôm nay và còn bao nhiêu ngày tới ngày thi.',
            shots: [{ app: 'index.html', route: '#/', vp: 'd', marks: { tour: 'home' } }, { app: 'index.html', route: '#/', vp: 'm', marks: { tour: 'home' } }] },
          { id: 'tren-dien-thoai', title: 'Dùng app trên điện thoại' }
        ] },
        { title: 'Khóa học và buổi học', pages: [
          { id: 'khoa-hoc', title: 'Khóa của bạn, ưu đãi và khóa gợi ý' },
          { id: 'mot-khoa', title: 'Trang một khóa: các buổi, thông tin khóa' },
          { id: 'hoc-mot-buoi', title: 'Học một buổi: từng phần, từng hoạt động', tour: 'lesson',
            lead: 'Mỗi buổi có 5 phần ngắn, mỗi trang một hoạt động. Làm đúng thì ô chuyển xanh, sai mất một tim.',
            shots: [{ app: 'index.html', route: '#/khoa-hoc/vstep-b1/buoi-4', vp: 'd', click: 'button:has-text("Làm lại cả phần")', marks: { tour: 'lesson' } }] },
          { id: 'dang-cau', title: 'Các dạng hoạt động: lật thẻ, chọn, gõ, nối, nói, viết' },
          { id: 'mo-khoa', title: 'Tim, combo và mở phần sau' },
          { id: 'so-tay-cau-sai', title: 'Sổ tay của buổi và Sổ câu sai' }
        ] },
        { title: 'Luyện tập', pages: [
          { id: 'luyen-nhanh', title: 'Luyện nhanh 5 phút' },
          { id: 'diem-yeu', title: 'Điểm mạnh, yếu và luyện theo dạng câu' },
          { id: 'de-luyen', title: 'Làm đề luyện, có hoặc không bấm giờ' }
        ] },
        { title: 'Thi thử', pages: [
          { id: 'thi-thu', title: 'Làm đề thi thử như đi thi thật' },
          { id: 'ket-qua-thi', title: 'Xem kết quả và chữa câu sai' }
        ] },
        { title: 'Module khác', pages: [
          { id: 'tu-vung', title: 'Bộ sưu tập từ vựng và Sổ tay từ' },
          { id: 'luyen-go', title: 'Luyện gõ nhanh, Nghe chép chính tả' },
          { id: 'nhin-tranh', title: 'Nhìn tranh gõ từ, Shadowing, Câu mẫu Writing' }
        ] },
        { title: 'Lộ trình và tiến độ', pages: [
          { id: 'lo-trinh', title: 'Đặt ngày thi và lộ trình từng ngày' },
          { id: 'tien-do', title: 'Trang Tiến độ' },
          { id: 'nha-tien-tri', title: 'Nhà tiên tri: tỷ lệ đậu dựa vào gì' }
        ] },
        { title: 'Hồ sơ và mua khóa', pages: [
          { id: 'danh-hieu', title: 'Danh hiệu và bộ sưu tập' },
          { id: 'ban-dong-hanh', title: 'Bạn đồng hành' },
          { id: 'thoi-han', title: 'Thời hạn khóa và gia hạn' },
          { id: 'thanh-toan', title: 'Mua khóa, thanh toán, mã giới thiệu' }
        ] },
        { title: 'Đăng ký thi và hỏi đáp', pages: [
          { id: 'dang-ky-thi', title: 'Đăng ký thi và theo dõi hồ sơ' },
          { id: 'hoi-tutor', title: 'Hỏi Tutor và báo lỗi nội dung' }
        ] }
      ]
    },
    {
      id: 'quan-tri', name: 'Sổ tay quản trị', who: 'Cho người quản lý, nhân sự soạn nội dung',
      intro: 'Phần đầu giúp làm quen trang quản trị. Các chương sau là những việc hay làm, mỗi việc các bước bằng lời thường, đánh số trên ảnh đúng thứ tự bấm.',
      chapters: [
        { title: 'Làm quen trang quản trị', pages: [
          { id: 'bang-dieu-khien', title: 'Bảng điều khiển và menu', tour: 'main',
            lead: 'Mở trang quản trị là vào Bảng điều khiển. Menu bên trái xếp các mục theo nhóm, thanh trên cùng có tìm kiếm và xem trước.',
            shots: [{ app: 'admin.html', route: '#/tong-quan', vp: 'd', marks: { tour: 'main' } }] },
          { id: 'nhap-xuat-ban', title: 'Lưu nháp, xem trước, xuất bản: học viên thấy khi nào' },
          { id: 'gioi-han', title: 'Giới hạn hiện tại của bản này' },
          { id: 'xem-huong-dan', title: 'Xem lại hướng dẫn trên từng trang' }
        ] }
        /* Các chương sau sinh từ Sổ tay công việc (A.ADMIN_GUIDES), theo nhóm. Trang đã có ảnh khai báo ở guidePages. */
      ],
      guidePages: {
        0: { id: 'sua-cau-trong-buoi',
          shots: [
            { app: 'admin.html', route: '#/tong-quan', vp: 'd', clip: { x: 0, y: 0, width: 560, height: 440 }, marks: { guide: 0, at: ['m-soan-kh'] } },
            { app: 'admin.html', route: '#/soan/khoa-hoc/vstep-b1/0/1/2', vp: 'd', marks: { guide: 0, at: [null, 'st-tree', 'st-strip', 'st-form', 'st-pv'] } }
          ] }
      }
    }
  ]
};
