# Tài liệu bàn giao: Web app The Tutors (ITTs)

Bộ tài liệu cho đội phát triển tiếp nhận bản demo app luyện thi VSTEP, APTIS, TOEIC của The Tutors.
Đọc theo thứ tự dưới đây. Mọi đường dẫn file tính từ thư mục gốc của repo.

| # | Tài liệu | Dùng để |
|---|---|---|
| 0 | [Sơ đồ tri thức](00-so-do-tri-thuc.md) | Đọc đầu tiên để chọn luồng; mỗi luồng một file trong `luong/` (học VSTEP / APTIS, học TOEIC, bán khóa, Hỏi Mentor, quản trị, nền chung, liên kết web): việc gì sửa file nào, đọc docs nào. Kèm `CLAUDE.md` ở gốc repo |
| 1 | [Biên bản bàn giao](01-bien-ban-ban-giao.md) | Biết đã làm gì, đang chạy ở đâu, trạng thái hiện tại |
| 2 | [Ghi chú tính năng](02-ghi-chu-tinh-nang.md) | Tra từng tính năng: mô tả, file chính, dữ liệu, giới hạn |
| 3 | [Mô tả vận hành](03-mo-ta-van-hanh.md) | Build, test, đăng bản mới, cập nhật nội dung, xử lý sự cố, URL, dữ liệu |
| 4 | [Việc dev còn phải triển khai](04-viec-can-trien-khai.md) | Danh sách việc theo mức ưu tiên để đưa lên bản thật; việc dở ghi nhanh: [04-viec-dev-con-lam.md](04-viec-dev-con-lam.md) |
| 5 | [Quy trình nhập tài liệu](05-quy-trinh-nhap-tai-lieu.md) | Định dạng nội dung khi import, công cụ `scripts/import-content.js`, các bước Claude làm khi nhận file Word / Excel / PDF |
| | [Sơ đồ database](so-do-database/index.html) | Mở bằng trình duyệt: mọi bảng, cột, kiểu dữ liệu, vì sao cần từng cột, khóa chính, khóa ngoại, trường trong cột JSON, 3 kho đề nằm ở đâu. Bản xuất ảnh: [chu-thich.html](so-do-database/chu-thich.html) |
| | [Nhật ký](nhat-ky.md) | Mỗi ngày đã đổi gì, vì sao, còn dở gì; đọc khi cần biết một thay đổi có từ hôm nào |
| 7 | [Đặc tả Mentor Zoom](07-dac-ta-mentor-zoom.md) | Hàng chờ gặp Mentor qua Zoom và tin nhắn hỏi Mentor: luật, bảng, API, nối Zoom Meeting SDK |
| 8 | [Hướng dẫn nối Zoom chạy thử](08-huong-dan-noi-zoom-chay-thu.md) | Đổi phòng, đổi tài khoản Zoom trong admin; dựng máy chủ từ đầu: app Meeting SDK trên Zoom, Script Properties, file mentor.gs, triển khai, bật trong admin |
| 9 | [Quy trình audit giao diện](09-quy-trinh-audit-giao-dien.md) | Chụp lúc 0,3s/1s/3s ở 5 cỡ màn, vai khách và admin; kiểm phần nổi chồng nhau, che nội dung; công cụ scripts/float-audit.js |
| 10 | [Nguyên tắc hiển thị](10-nguyen-tac-hien-thi.md) | Cỡ chữ thật tối thiểu, tự điều chỉnh theo zoom trình duyệt, khoảng cách, bề rộng nội dung, số cột theo cỡ màn, khối đầu trang gọn (A.pageHead), mỗi vùng một điểm nhấn, thẻ trong lưới cân đối, nút nổi không đè việc cần làm; áp cho app, admin, cổng Mentor, web |
| 17 | [Tailwind CSS](17-tailwind.md) | Cách viết kiểu dáng: khi nào dùng lớp Tailwind, khi nào CSS viết tay, máy dựng thế nào |
| 6 | [Nội dung mẫu các khóa](06-noi-dung-mau-cac-khoa.md) | Nguồn, khuôn, file dữ liệu của nội dung buổi học từng khóa VSTEP / APTIS, cách kiểm tra, danh sách chỗ giáo viên cần soát |

Tóm tắt một dòng: **app có hai bản cùng một mã giao diện**: bản GitHub Pages (đội ngũ test dùng, máy chủ tạm bằng Google Apps Script + Sheet) và bản **Next.js + PostgreSQL** ở app.thetutors.edu.vn (thay hẳn bản kia khi chốt ngày chuyển, [luong/next-postgres.md](luong/next-postgres.md)). Việc còn lại: [04](04-viec-can-trien-khai.md).
