/* Nối file nguồn của repo APP với hàng trong bảng "Đổi cái này, phải xem những nơi này" (đầu docs/checklist-dong-bo.md). so-do-test.js đọc:
     - mỗi hàng của bảng phải có ở đây, tên ở đây phải có trong bảng (chữ đậm đầu hàng),
     - file trong src/js, src/admin, máy chủ, màn React phải thuộc ít nhất một hàng hoặc nằm trong NEN; thêm file mới thì thêm vào đây,
     - node scripts/so-do-test.js --doi  in ra hàng phải xem cho những file vừa đổi.
   Giới hạn: hàng "Màn hình" và "Máy chủ" ôm cả thư mục, nên màn mới về giá, hạn học... chỉ được nhắc tới hàng đó nếu mình thêm tên nó vào hàng Giá, Quyền học. */
const HANG = {
  'Giá, cách bán, số tháng, gói, số bài': /^src\/js\/hoc-thu-chon\.js$|^src\/js\/(account|ban|goal-calc|goal-left|start-stage)\.js$|^src\/js\/data\/(ban|goal|courses)\.js$|^src\/js\/views\/(checkout|goal|guest|gtry|modules2?|khoa)\.js$|^next\/man\/(mua|tu-van|khach|khoa-hoc|module)\/|^src\/admin\/orders\.js$/,
  'Nhịp học, số bài, tổng giờ, lời khuyên chọn gói': /^src\/js\/(goal-calc|goal-left|toc-do|start-stage|pace)\.js$|^src\/js\/data\/(goal|courses|roadmap|syllabus-aptis)\.js$|^src\/js\/views\/(goal|guest|plan|khoa)\.js$|^next\/man\/(tu-van|lo-trinh|trang-chu)\/|^next\/man\/khach\/(HoiLoTrinh|KetQuaKhach)/,
  'Bật, tắt mua trên app': /^src\/js\/views\/checkout\.js$|^next\/man\/mua\/|^src\/admin\/mo-ban\.js$|^next\/man\/nen\/(chung|app|TheChan)\.tsx?$|^src\/js\/data\/settings\.js$/,
  'Ẩn, mở lại một kỳ thi': /^src\/js\/data\/toeic\.js$|^src\/js\/(auth|content|demo|assist-kb)\.js$|^src\/dia-chi\.json$/,
  'Quyền học, hạn học': /^src\/js\/(account|loai-hv|afi|start-stage|goal-left|demo|thu-hoi)\.js$|^src\/js\/views\/(khoa|modules2?)\.js$|^src\/admin\/hoc-vien\.js$|^next\/lib\/may-chu\/hoc-vien\.ts$|^next\/man\/quan-tri\/hoc-vien\.tsx$/,
  'Mentor': /mentor|^src\/js\/(tutor|ban)\.js$|^src\/js\/data\/ban\.js$/i,
  'Tài khoản, đăng nhập': /^src\/js\/(auth|login|dong-bo|demo|hoc-thu-mau|hoc-thu-chon|store)\.js$|\/tk\.gs$|^next\/lib\/may-chu\/(tai-khoan|ho-so|hoc|google)\.ts$|^next\/man\/hoc-vien\/HoSo/,
  'Tên gọi, cách bán': /^src\/js\/data\/(settings|goal|admin-tour|assist|courses|chu-cu)\.js$|^scripts\/dong-bo-chung\.js$/,
  'Màn hình, nút, bố cục': /^next\/man\/(?!quan-tri\/)|^src\/css\/|^src\/js\/(app|util|co-chu|phong|tour|bubble|buddy|dialog|art|art-toeic|cuon|duong-buoi|navgrip|ngat-dong|o-chon|titles|streak|tieng|doc-chon|xem-video|report)\.js$|^src\/js\/views\/(hub|pages|notes)\.js$|^src\/js\/data\/tien-do-mau\.js$/,
  'Thêm, đổi icon nét': /^src\/js\/(icon-net|util)\.js$|^src\/icon-bang\.json$|^next\/scripts\/goi-icon\.mjs$/,
  'Thêm khối, thẻ, cột, form; đổi cách bày một phần': /^next\/man\/|^src\/css\/|^src\/admin\/(admin|studio)\.css$/,
  'Màn hình rộng, máy tính bảng, lề, cỡ hiển thị': /^src\/css\/|^src\/js\/(util|co-chu|phong|bubble|navgrip)\.js$|^src\/admin\/(admin|studio)\.css$|^next\/man\/nen\/Khung/,
  'Thêm, đổi đường dẫn, trang của app': /^src\/js\/(app|routes)\.js$|^next\/man\/khach\/ChangKhach/,
  'Thêm, đổi mục hay nút trên thanh đầu trang': /^next\/man\/nen\/Khung|^src\/js\/app\.js$/,
  'Trang quản trị, Cổng Mentor': /^src\/admin\/(?!man-qt)|^next\/man\/quan-tri\/|^src\/js\/data\/admin-tour\.js$|^src\/js\/(adminmode|liveedit|pv)\.js$/,
  'Đường link': /^src\/js\/(routes|duong-dan|app)\.js$|^src\/dia-chi\.json$|^next\/app\/\((hoc-vien|quan-tri)\)\/|^next\/thanh-phan\/|^next\/lib\/trang\.ts$|^next\/app\/(layout|not-found)\.tsx$/,
  'Nội dung bài, đề, thêm bài học': /^src\/js\/(de-luyen|nguon|qt|qt-them|rich|rl|sessionsload|examclock|timing|ghi-am|soan-noi)\.js$|^src\/js\/data\/(sessions-|the-hinh|mock-|practice-|courses|roadmap|syllabus|vstep|toeic|chep|vtopics|wordpics|extra|nguon)|^src\/js\/views\/(lesson|practice|mix|mock|mock-a2|mock-sets|qbank|wbook|mistakes|tools|tvideo)\.js$|^scripts\/olms\/|^src\/admin\/(studio|toeic|qt-them|import-parse|kho)\.js$|^next\/man\/quan-tri\/(soan|kho)/,
  'Nhân viên, chức danh, chờ duyệt': /nhan-vien|\/nv\.gs$|cho-duyet|nhan-su/,
  'Tài liệu, bài thầy giao': /homework\.js$|\/bai\.gs$|^next\/lib\/may-chu\/bai\.ts$|BaiGiao|bai-nop/,
  'Đăng ký thi': /examregs?\.js$|\/thi\.gs$|^next\/lib\/may-chu\/thi\.ts$|^next\/man\/thi\/|dang-ky-thi/,
  'Trợ lý bé, thư viện kiến thức': /assist|\/hoi\.(gs|ts)$|tro-ly/,
  'Tài trợ thành viên': /afi[\w-]*\.(js|gs)$|(^|\/)(kiem-)?tai-tro|ma-gioi-thieu|\/ma\.gs$|^src\/js\/qr\.js$/,
  'Máy chủ': /^scripts\/apps-script\/|^next\/(lib|app\/(api|bai|content-data|robots|sitemap))/,
  'Database': /^next\/bang\/|^next\/lib\/(db|may-chu\/(kho|de-thi|nhap|noi-dung|kho-mentor))|^next\/scripts\/(so-do|tach-|bai|tao-bang|nhap-sheet)|^docs\/so-do-database\/.*\.mjs$/,
  'Nút liên hệ, form, landing, sự kiện đo lường, SEO': /^src\/js\/do-luong\.js$|^src\/dia-chi\.json$|^src\/admin\/mo-ban\.js$|^next\/lib\/may-chu\/google\.ts$|^next\/app\/(robots|sitemap)/,
  'Chính sách, điều khoản, thanh toán': /^src\/js\/hop-dong\.js$|^src\/js\/views\/checkout\.js$|^next\/man\/mua\/|\/(tk|order)\.gs$|^next\/lib\/may-chu\/(tai-khoan|don)\.ts$/,
  'Liên hệ': /^src\/js\/data\/(settings|chan-trang)\.js$|ChanTrang\.tsx$|chan-trang-/,
  'Tính năng thêm, bỏ': /^src\/js\/data\/settings\.js$|^src\/admin\/(admin|mo-ban)\.js$|^src\/thu-tu-ma\.json$/
};
/* Phần nền: không kéo theo màn nào cụ thể */
const NEN = /^src\/js\/(content|mat-mang)\.js$|^src\/admin\/man-qt\.js$|^next\/man\/(index|sau)\.ts$|^next\/khach\//;
/* File phải thuộc một hàng */
const XET = /^src\/(js|admin|css)\/|^scripts\/apps-script\/|^next\/(man|lib|bang|app|khach|pages)\//;
module.exports = { HANG, NEN, XET };
