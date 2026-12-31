# Sơ đồ trang: app học viên, trang quản trị app, Cổng Mentor

> File SINH RA bởi `scripts/so-do-trang.js` (`build.sh` tự gọi), không sửa tay. Thêm trang thì thêm một dòng vào `TRANG` trong script đó.
> Web giới thiệu, Quản trị web: file cùng tên ở repo web. Đây là sơ đồ để người tra; `sitemap.xml` cho Google là việc khác (`next/app/sitemap.xml`).
> Địa chỉ gốc: https://app.thetutors.edu.vn/ (bản chính), https://mittomap.github.io/ITTs-Appweb/ (bản thử, luôn theo `main`).

## App học viên

### Trước khi đăng ký

| Trang | Địa chỉ | Ai xem | Để làm gì |
|---|---|---|---|
| Trang chủ | `/` | Mọi người | Khách thấy màn mở đầu, học viên thấy bài đang học |
| Tư vấn lộ trình | `/tu-van/` | Khách chưa đăng nhập | Trả lời vài câu để biết nên học gì, bao lâu. Đã đăng nhập thì chuyển sang trang Khóa học |
| Học thử miễn phí | `/hoc-thu/` | Khách chưa đăng nhập | Vào thẳng app của học viên mẫu để xem thử. Đã đăng nhập thì chuyển về Trang chủ |
| Khóa học và học phí | `/khoa-hoc/` | Mọi người | Khách thấy trang Học phí, học viên thấy các khóa của mình |
| Chọn lộ trình theo mục tiêu | `/chon-lo-trinh/` | Mọi người | Chọn mục tiêu, trình độ, ngày thi để app tính lộ trình |
| Chọn lộ trình từng kỳ thi | `/chon-lo-trinh/[khoa]/` | Mọi người | Chọn lộ trình cho một kỳ thi |
| Kiểm tra đầu vào | `/kiem-tra-dau-vao/` | Mọi người | Bài kiểm tra ngắn để biết trình độ |
| Kiểm tra đầu vào từng kỳ thi | `/kiem-tra-dau-vao/[khoa]/` | Mọi người | Bài kiểm tra của một kỳ thi |
| Học cùng Mentor | `/hoc-cung-mentor/` | Khách chưa đăng nhập | Giới thiệu và giá Mentor. Đã đăng nhập thì mở cửa sổ chọn gói |
| Giáo viên 1-1 | `/giao-vien-1-1/` | Khách chưa đăng nhập | Giới thiệu và giá Giáo viên 1-1. Đã đăng nhập thì mở cửa sổ chọn gói |
| Thành viên đặc biệt | `/thanh-vien-dac-biet/` | Mọi người | Mở khóa bằng mã tài trợ (afi) |
| Trang trưởng nhóm | `/thanh-vien-dac-biet/truong-nhom/` | Trưởng nhóm có mã TN- | Trưởng nhóm lấy mã tài trợ để phát cho thành viên (afi) |
| Câu hỏi mẫu | `/cau-mau/` | Mọi người | Một câu trong bài học để xem thử cách làm |

### Học bài

| Trang | Địa chỉ | Ai xem | Để làm gì |
|---|---|---|---|
| Trang một khóa | `/khoa-hoc/[khoa]/` | Mọi người | Danh sách bài của một chặng |
| Một bài học | `/khoa-hoc/[khoa]/[bai]/` | Mọi người | Màn học, mở từ danh sách bài. Khách chỉ học được bài thử |
| Sổ câu sai của khóa | `/khoa-hoc/[khoa]/so-cau-sai/` | Người có tài khoản | Câu đã làm sai trong một khóa |
| Lộ trình đến ngày thi | `/lo-trinh/` | Người có tài khoản | Lịch học từng ngày tới ngày thi |
| Bài thầy giao | `/bai-giao/` | Người có tài khoản | Tài liệu, bài thầy giao, nộp bài, xem điểm |

### Luyện tập và thi thử

| Trang | Địa chỉ | Ai xem | Để làm gì |
|---|---|---|---|
| Luyện tập | `/luyen-tap/` | Mọi người | Đề luyện từng kỹ năng |
| Đề luyện từng kỳ thi | `/luyen-tap/[muc]/` | Mọi người | Đề luyện của một kỳ thi |
| Một đề luyện | `/luyen-tap/[muc]/[de]/` | Mọi người | Màn làm một đề luyện, kết quả |
| Luyện theo dạng câu | `/luyen-tap/dang-cau/[dang]/` | Người có tài khoản | Luyện riêng một dạng câu |
| Bài Mentor giao | `/luyen-tap/bai-mentor/[ma]/` | Người có tài khoản | Bài Mentor giao sau buổi hỏi |
| Luyện nhanh | `/luyen-tap/luyen-nhanh/` | Mọi người | Vài câu ôn nhanh mỗi ngày |
| Sổ câu sai phần luyện tập | `/luyen-tap/so-cau-sai/` | Người có tài khoản | Câu sai khi luyện tập |
| Thi thử | `/thi-thu/` | Mọi người | Đề thi thử đủ kỹ năng, bấm giờ |
| Thi thử từng kỳ thi, từng đề | `/thi-thu/[slug]/` | Mọi người | Đề của một kỳ thi, hoặc màn làm một đề |
| Sổ câu sai phần thi thử | `/thi-thu/so-cau-sai/` | Người có tài khoản | Câu sai khi thi thử |

### Module luyện thêm

| Trang | Địa chỉ | Ai xem | Để làm gì |
|---|---|---|---|
| Module luyện thêm | `/module/` | Người có tài khoản | Danh sách module. Khách mở thì sang trang Học thử |
| Từ vựng theo chủ đề | `/module/tu-vung/` | Mọi người | Từ theo chủ đề, có hình và phiên âm |
| Một chủ đề từ vựng | `/module/tu-vung/[chu-de]/` | Mọi người | Thẻ từ của một chủ đề |
| Sổ tay từ vựng | `/module/tu-vung/so-tay/` | Mọi người | Từ đã lưu để ôn lại |
| Luyện gõ | `/module/luyen-go/` | Mọi người | Gõ câu tiếng Anh nhanh và đúng |
| Nghe chép | `/module/nghe-chep/` | Mọi người | Nghe rồi chép lại từng câu |
| Nhìn tranh gõ từ | `/module/nhin-tranh/` | Mọi người | Nhìn hình, gõ từ |
| Shadowing | `/module/shadowing/` | Mọi người | Nghe và nói theo |
| Câu mẫu | `/module/cau-mau/` | Mọi người | Câu mẫu để viết thư, viết luận |

### Hỗ trợ và tài khoản

| Trang | Địa chỉ | Ai xem | Để làm gì |
|---|---|---|---|
| Hỏi Mentor | `/hoi-mentor/` | Người có tài khoản | Xếp hàng, gọi video với Mentor |
| Đăng ký thi | `/dang-ky-thi/` | Người có tài khoản | Chưa gửi lần nào thì là biểu mẫu; đã gửi thì là danh sách các lần đăng ký |
| Đăng ký thi mới | `/dang-ky-thi/moi/` | Người có tài khoản | Gửi thông tin và tuần muốn thi |
| Một lần đăng ký thi | `/dang-ky-thi/[ma]/` | Người có tài khoản | Xem một lần đăng ký |
| Sửa một lần đăng ký thi | `/dang-ky-thi/[ma]/sua/` | Người có tài khoản | Sửa thông tin đã gửi |
| Tiến độ | `/tien-do/` | Người có tài khoản | Biểu đồ học và điểm |
| Hồ sơ | `/ho-so/` | Người có tài khoản | Thông tin, gói đang có, liên hệ trung tâm |
| Danh hiệu | `/ho-so/danh-hieu/` | Người có tài khoản | Danh hiệu đã nhận |
| Bạn đồng hành | `/ho-so/ban-dong-hanh/` | Người có tài khoản | Chọn bé |
| Giỏ hàng | `/gio-hang/` | Mọi người | Đang tắt mua trên app thì hiện nút liên hệ tư vấn viên |
| Thanh toán | `/thanh-toan/` | Mọi người | Đang tắt mua trên app thì hiện nút liên hệ tư vấn viên |
| Một đơn hàng | `/thanh-toan/don-hang/[ma]/` | Mọi người | Tình trạng một đơn chuyển khoản |

Trang khóa đang có: `vstep`, `aptis`, `vstep-a2`, `vstep-a2ft`, `vstep-b1`, `vstep-b1ft`, `vstep-b2`, `vstep-b2ft`, `vstep-b1ct`, `vstep-b2ct`, `vstep-a2ct`, `aptis-a2`, `aptis-a2ft`, `aptis-a2ct`, `aptis-b1`, `aptis-b1ft`, `aptis-b1ct`, `aptis-b2`, `aptis-b2ft`, `aptis-b2ct`. Đang ẩn với học viên: `toeic`, `toeic-450`, `toeic-550`, `toeic-650`, `toeic-750`.

## Trang quản trị app `/admin/` (nhân sự có tài khoản quản trị)

| Nhóm menu | Trang |
|---|---|
| Hôm nay | Tổng quan `/admin/dash/`<br>Sẵn sàng mở bán `/admin/moban/` |
| Học viên | Học viên `/admin/hocvien/` |
| Nhân sự | Nhân viên (Cây nhân sự, Quyền từng chức danh, Sửa mô tả) `/admin/nhanvien/`<br>Chờ duyệt `/admin/choduyet/` |
| Việc cần xử lý | Đơn chuyển khoản `/admin/orders/`<br>Yêu cầu tư vấn `/admin/consults/`<br>Bài học viên nộp (Bài nộp, Chữ & thang điểm) `/admin/baitap/`<br>Phản ánh của học viên `/admin/reports/`<br>Đăng ký thi `/admin/examregs/`<br>Sự cố Mentor báo `/admin/mtiss/`<br>Câu học viên hay vấp `/admin/pace/` |
| Nội dung học | Khóa học `/admin/courses/`<br>Luyện tập `/admin/soan/luyen-tap/`<br>Thi thử `/admin/soan/thi-thu/`<br>Kho bài tập `/admin/kho/`<br>Module `/admin/modhub/`<br>Dạng câu hỏi `/admin/QTYPES/` |
| Kỳ thi | Thông tin kỳ thi `/admin/examinfo/`<br>Đơn đăng ký thi `/admin/EXAM_REG/`<br>Đơn vị tổ chức thi `/admin/EXAM_CENTERS/` |
| Bán hàng | Bảng giá (Gói khóa học, Mentor, Mentor 1-1, Giáo viên 1-1, Module) `/admin/APP_PLANS/`<br>Chiến dịch ưu đãi `/admin/CAMPS/`<br>Early bird `/admin/EARLY/`<br>Mã giới thiệu `/admin/PROMOS/`<br>Trang chọn lộ trình `/admin/GOAL/`<br>Hỏi tư vấn trước `/admin/CONSULT/`<br>Thanh toán `/admin/PAYMENT/` |
| Quản lý tài trợ | Quản lý tài trợ (Trưởng nhóm, Câu lạc bộ, phòng, Đợt tài trợ, Mã đã phát, Mã giới thiệu, Cài đặt, Chữ trên trang) `/admin/ttnguoi/` |
| Mentor | Mentor (Đang trực, Tài khoản, Khung giờ & phòng) `/admin/mentorq/` |
| Trải nghiệm học viên | Thư viện kiến thức trợ lý (Câu trả lời, Chưa trả lời được, Chữ & gợi ý) `/admin/assist/`<br>Bạn đồng hành `/admin/BUDDIES/`<br>Lời nhắn theo ngữ cảnh `/admin/BUBBLES/`<br>Danh hiệu (Sưu tầm, Cuối phần) `/admin/COURSE_TITLES/`<br>Chữ trên app (Theo trang, Đã sửa trực tiếp trên app) `/admin/uitext/` |
| Hướng dẫn học viên | Tour học viên (Học viên, Cổng Mentor, Trang quản trị) `/admin/TOUR/`<br>Mẹo lần đầu `/admin/HINTS/` |
| Hướng dẫn nhân sự | Hướng dẫn sử dụng (Các việc, Sửa sổ tay công việc) `/admin/guide/`<br>Tour quản trị & Mentor (Trang quản trị, Cổng Mentor) `/admin/ADMIN_TOUR/` |
| Cài đặt | Thông tin trung tâm `/admin/CONTACT/`<br>Quy tắc học `/admin/RULES/`<br>Bản học thử `/admin/demo/`<br>Cỡ hiển thị `/admin/DISPLAY/`<br>Đo lường quảng cáo `/admin/doluong/`<br>Xuất bản & sao lưu `/admin/publish/`<br>Lịch sử thay đổi `/admin/history/` |

## Cổng Mentor `/mentor/` (Mentor có mã đăng nhập)

| Nhóm menu | Trang |
|---|---|
| Cổng Mentor | Tổng quan `/mentor/mhome/`<br>Điều hành buổi `/mentor/mentorq/`<br>Bài học viên nộp `/mentor/baitap/`<br>Học viên đã gặp `/mentor/mstud/`<br>Báo sự cố `/mentor/missue/` |
