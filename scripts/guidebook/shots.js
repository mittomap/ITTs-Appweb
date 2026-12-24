/* Chụp màn hình nào cho từng trang sổ tay (chữ của trang ở src/js/data/guidebook.js, sửa được trong admin).
   Mặc định: trang của cuốn học viên chụp máy tính + điện thoại ở link "open" của trang; trang của cuốn quản trị chụp máy tính ở admin.html.
   Khai báo riêng ở đây khi cần: mỗi phần tử là một ảnh
     app: 'index.html' | 'admin.html'   route: '#/...'   query: '?tour=1'   vp: 'd' (máy tính) | 'm' (điện thoại)
     click: bộ chọn Playwright hoặc danh sách, bấm lần lượt trước khi chụp   h: chiều cao khung (px, mặc định 800 / 844)
     clip: { x, y, width, height } chỉ chụp một vùng   scroll: chỗ chỉ (như ô chỗ chỉ của dòng giải thích) cuộn lên đầu màn hình
     ls: { khóa: giá trị } ghi vào localStorage trước khi mở   ss: { khóa: giá trị } ghi vào sessionStorage (vd { 'itts-login': '' } = vai khách chưa đăng nhập)
     thi: số ngày tới ngày thi (học viên mẫu học không kịp thì app không hiện khả năng đạt)
   Ảnh điện thoại thuộc cùng nhóm với ảnh máy tính ngay trước nó; tiền tố "2|" ở chỗ chỉ nghĩa là nhóm ảnh thứ 2. */
const A = 'index.html', AD = 'admin.html';
const dm = (o) => [Object.assign({ vp: 'd' }, o), Object.assign({ vp: 'm' }, o)];
const RE = ['button:has-text("Làm lại cả phần")', '.dlg [data-dlg="1"]']; /* Làm lại cả phần giờ hỏi trước (docs/10 mục 27): bấm đồng ý */
module.exports = {
  /* nhóm 1 tab Đã sở hữu; nhóm 2 tab APTIS (bản mẫu chưa có khóa APTIS), mục tiêu B1: các đường + khóa cấp tốc; nhóm 3 mục tiêu B2: đường có Trọn bộ. Kiểu D (Chọn theo mục tiêu) */
  'trang-chu': dm({ route: '#/', h: 1000 }), /* dòng Mentor nằm dưới khối mở đầu và việc hôm nay */
  'khoa-hoc': [...dm({ route: '#/khoa-hoc', h: 1100 }), ...dm({ route: '#/khoa-hoc', click: ['[data-ctab="goal"]', '[data-gq="goal"][data-gv="B1"]', '[data-gq="now"][data-gv="A2"]'], h: 1900 }), ...dm({ route: '#/khoa-hoc', click: ['[data-ctab="goal"]', '[data-gq="goal"][data-gv="B1"]', '[data-gq="now"][data-gv="A2"]', '.gl-all summary'] })],
  /* khách: 1 câu đầu Tư vấn lộ trình; 2 câu trình độ; 3 kết quả; 4 Trải nghiệm; 5 hộp đăng nhập */
  'hoc-thu-dang-nhap': [...dm({ route: '#/', ss: { 'itts-login': '' } }),
    ...dm({ route: '#/', ss: { 'itts-login': '' }, click: ['[href="#/tu-van"]:visible', '[data-gf=exam][data-gv=VSTEP]', '[data-gf=goal][data-gv=B2]', '[data-gf=when][data-gv="13"]'] }),
    ...dm({ route: '#/', ss: { 'itts-login': '' }, click: ['[href="#/tu-van"]:visible', '[data-gf=exam][data-gv=VSTEP]', '[data-gf=goal][data-gv=B2]', '[data-gf=when][data-gv="13"]', '[data-gf=now][data-gv=A2]', '[data-gf=hpd][data-gv="1.5"]'] }),
    ...dm({ route: '#/hoc-thu', ss: { 'itts-login': '' } }), ...dm({ route: '#/', ss: { 'itts-login': '' }, click: '.chip-login' })],
  'chon-be': [...dm({ query: '?tour=1', route: '#/' }), { route: '#/', vp: 'd' }],
  'chuoi-ngay': dm({ route: '#/', click: '[data-streak]' }),
  'tren-dien-thoai': [{ route: '#/', vp: 'm' }],
  'bai-thay-giao': dm({ route: '#/khoa-hoc/toeic-450/buoi-1/tu-danh-gia', scroll: 'homework' }),
  'video-toeic': dm({ route: '#/khoa-hoc/toeic-450/buoi-3/phan-1', click: '.tv-cover' }),
  'mo-truoc': dm({ route: '#/khoa-hoc/vstep-b1', click: 'button:has-text("Mở Bài 5")' }),
  'hoc-mot-buoi': dm({ route: '#/khoa-hoc/vstep-b1/buoi-4', click: RE }),
  'dang-hoat-dong': dm({ route: '#/khoa-hoc/vstep-b1/buoi-1/phan-1', click: RE }),
  'het-phan': dm({ route: '#/khoa-hoc/vstep-b1/buoi-4/phan-2' }),
  'so-tay-buoi': dm({ route: '#/khoa-hoc/vstep-b1/buoi-1', click: '.l-notes:not(.l-wrong)' }),
  'luyen-nhanh': [...dm({ route: '#/luyen-tap/luyen-nhanh' })],
  'de-luyen': [...dm({ route: '#/luyen-tap/doc/de-4' }), ...dm({ route: '#/luyen-tap/doc/de-4', click: 'button:has-text("Bắt đầu")' })],
  'tu-vung': [...dm({ route: '#/module/tu-vung' }), ...dm({ route: '#/module/tu-vung/so-tay' })],
  'nhin-tranh': [{ route: '#/module/nhin-tranh', vp: 'd' }, { route: '#/module/shadowing', vp: 'd' }, { route: '#/module/cau-mau', vp: 'd' }],
  'nha-tien-tri': dm({ route: '#/', thi: 300, click: 'text=Dựa vào gì?', scroll: 'odds' }),
  'dang-ky-thi': [...dm({ route: '#/dang-ky-thi' }), ...dm({ route: '#/dang-ky-thi/moi' })],
  'ho-so-thi': [{ app: AD, route: '#/ho-so-thi', vp: 'd', click: '[data-era=f][data-v=all]' }], /* máy chụp không có mật khẩu máy chủ: chỉ thấy đăng ký của tài khoản mẫu */
  'hoi-tutor': dm({ route: '#/', click: '[data-tour-at="tutor"]' }),
  'hoi-mentor': [{ route: '#/hoi-mentor', vp: 'd', h: 1800, ls: { 'itts-mq-force': 'open' } }, { route: '#/hoi-mentor', vp: 'm', ls: { 'itts-mq-force': 'open' } }],
  /* cuốn quản trị */
  'sua-cau-trong-buoi': [{ app: AD, route: '#/khoa-hoc', vp: 'd', clip: { x: 0, y: 0, width: 560, height: 440 } }, { app: AD, route: '#/soan/khoa-hoc/vstep-b1/0/1/2', vp: 'd' }],
  'dan-handout': [{ app: AD, route: '#/soan/khoa-hoc/vstep-b1/0/1/2', vp: 'd' }, { app: AD, route: '#/soan/khoa-hoc/vstep-b1/0/1/2', vp: 'd', click: 'button:has-text("Nhập nhiều câu")' }],
  'tao-buoi': [{ app: AD, route: '#/soan/khoa-hoc/vstep-b1/0/0', vp: 'd' }],
  'sua-tren-app': [{ app: A, route: '#/khoa-hoc/vstep-b1', vp: 'd', ls: { 'itts-admin-mode': '1' }, click: ['.adm-menu summary'] }, { app: A, route: '#/khoa-hoc/vstep-b1', vp: 'd', ls: { 'itts-admin-mode': '1' }, click: ['[data-admedit]'] }],
  'luyen-tap': [{ route: '#/luyen-tap', vp: 'd', h: 1300 }, { route: '#/luyen-tap', vp: 'm' }],
  'tien-do': [{ route: '#/tien-do', vp: 'd', h: 3000 }, { route: '#/tien-do', vp: 'm' }],
  'thi-thu': [{ route: '#/thi-thu', vp: 'd', h: 1100 }, { route: '#/thi-thu', vp: 'm' }],
  'de-luyen-tap': [{ app: AD, route: '#/soan/luyen-tap/reading/0/0', vp: 'd' }, { app: AD, route: '#/soan/luyen-tap/reading/0/0', vp: 'd', scroll: 'st-strip' }],
  'mot-khoa': [{ route: '#/khoa-hoc/vstep-b1', vp: 'd', h: 1250 }, { route: '#/khoa-hoc/vstep-b1', vp: 'm' }],
  'uu-dai': [{ app: AD, route: '#/uu-dai-khoa-them', vp: 'd', h: 1100 }],
  'tai-khoan-nhan-tien': [{ app: AD, route: '#/thanh-toan', vp: 'd', h: 1200 }],
  'quy-tac-hoc': [{ app: AD, route: '#/quy-tac-hoc', vp: 'd', h: 1200 }],
  /* Điều hành lượt chỉ còn ở Cổng Mentor (16/12/2026); admin › Mentor › Đang trực chỉ theo dõi */
  'hang-cho-mentor': [{ app: 'mentor.html', route: '#/hang-cho-mentor', vp: 'd', h: 2600, ls: { 'itts-mq-force': 'open', 'itts-mp-key': 'mentor-12345' } }, { app: 'mentor.html', route: '#/hang-cho-mentor', vp: 'd', h: 2000, ls: { 'itts-mq-force': 'open', 'itts-mp-key': 'mentor-12345' }, click: '[data-a="mqgo"]' }],
  'mentor-dang-truc': [{ app: AD, route: '#/hang-cho-mentor', vp: 'd', h: 1100, ls: { 'itts-mq-mock': 'A' } }],
  'mentor-phan-ca': [{ app: AD, route: '#/mentor-phan-ca', vp: 'd', h: 1100 }],
  'cai-dat-mentor': [{ app: AD, route: '#/khung-gio-mentor', vp: 'd', h: 5400 }],
  'ban-dong-hanh': [{ app: AD, route: '#/ban-dong-hanh/~cam', vp: 'd', h: 1300 }]
};
