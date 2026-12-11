# ITTs - Appweb

Mã nguồn demo cho **app học tiếng Anh The Tutors** (slogan: *You deserve better*): web app responsive, gồm 3 loại khóa học **VSTEP**, **IELTS**, **APTIS**. Bản này làm trước khóa **VSTEP**; IELTS và APTIS đang ở trạng thái "Sắp ra mắt".

## Chạy thử

Mở `index.html` (bản đóng gói, tải nhanh) hoặc `dev.html` (nạp từng file nguồn, tiện sửa lỗi) bằng trình duyệt, hoặc chạy một máy chủ tĩnh. Sau khi sửa code trong `src/`, chạy `./scripts/build.sh` (cần Node) để đóng gói lại vào `dist/app-<V>.js` / `dist/app-<V>.css` (tên file mang số phiên bản để không dính bộ nhớ đệm) và tạo số phiên bản mới. Khi mở app, nếu `version.json` trên máy chủ mới hơn trang đang chạy thì app tự tải lại một lần:

```bash
python3 -m http.server 8000
# mở http://localhost:8000
```

Có thể đăng lên GitHub Pages (Settings › Pages › Deploy from branch) để chia sẻ bản demo.

## Các trang

| Đường dẫn | Trang |
|---|---|
| `#/` | Trang chủ: mục tiêu ngày, chuỗi ngày học, XP, chọn khóa học |
| `#/plan` | Lộ trình đến ngày thi: chia buổi học, đề luyện, thi thử ra từng ngày theo ngày thi, mục tiêu, số phút mỗi ngày; việc chưa xong tự dồn sang ngày sau |
| `#/course/vstep` | Khóa VSTEP: lộ trình các buổi (mở khóa ≥ 90%), cấu trúc đề, thang điểm |
| `#/course/ielts`, `#/course/aptis` | Trang "Sắp ra mắt" |
| `#/learn/v1` | Trang học một buổi (bố cục theo bản phác thảo) |
| `#/practice`, `#/exam/:id` | Luyện đề theo kỹ năng, có đồng hồ; làm có bộ đếm thì màn kết quả có Nhận xét thời gian làm bài (câu tốn giờ, câu làm vội rồi sai, đổi đúng thành sai, lời khuyên). Thi thử cũng có nhận xét này theo từng phần |
| `#/progress` | Tiến độ theo kỹ năng, XP 7 ngày, lịch sử luyện đề |
| `#/profile` | Tên, bậc mục tiêu, ngày thi, mục tiêu XP, giao diện sáng/tối |
| `#/exam-reg` | Đăng ký thi VSTEP, APTIS: chọn kỳ thi, đơn vị, ngày (lịch thật, có nguồn và ngày cập nhật), điền hồ sơ, theo dõi trạng thái do trung tâm cập nhật |

## Cấu trúc một buổi học

Theo handout "Buổi 1 - All about you": mỗi buổi có 5 phần **Vocabulary · Noticing · Grammar · Practice · VSTEP**, cuối buổi có **Đáp án có giải thích** và **Tự đánh giá**. Học viên đi từng trang, **mỗi trang đúng một tương tác**, bấm *Tiếp tục* đến hết bài.

- Thẻ bài tập kiểu trò chơi: thanh tiến độ, combo lửa, 5 tim, linh vật Bé Cam, màn hết tim, màn danh hiệu + XP.
- Dạng trang: thẻ từ (lật xem nghĩa), lý thuyết + câu kiểm tra, lời thoại có nút nghe, trắc nghiệm, đúng/sai, gõ đáp án, ghép câu, nối cặp, Speaking (đồng hồ, ghi âm nếu trình duyệt cho phép, tự chấm), Writing (đếm từ, tự chấm, bài mẫu).
- **Mở khóa**: phần sau chỉ mở khi phần trước đúng từ 90% số trang; buổi sau mở khi buổi trước đạt 90%. Mục đang khóa có ổ khóa và làm mờ.
- Đoạn nghe dùng giọng đọc của trình duyệt (Text-to-Speech) vì bản demo chưa có file audio.

## Cấu trúc mã

```
index.html               Bản đóng gói, nạp dist/app.js + dist/app.css (sinh bởi scripts/build.sh)
dev.html                 Khung trang nạp từng file nguồn trong src/
src/css/app.css          Toàn bộ giao diện (màu #E11D2A / #1E9E57, font Lexend)
src/js/util.js           Tiện ích, icon, linh vật, đọc to
src/js/store.js          Lưu tiến độ trong localStorage
src/js/art.js            Tranh minh họa SVG
src/js/data/courses.js   Danh mục khóa học, định dạng đề VSTEP
src/js/data/vstep.js     Nội dung các buổi VSTEP (sửa/thêm buổi ở đây)
src/js/data/practice.js  Đề luyện theo kỹ năng
src/js/views/*.js        Các trang
src/js/app.js            Định tuyến theo hash
```

Thêm buổi mới: thêm một mục vào `A.VSTEP_SESSIONS` trong `src/js/data/vstep.js` theo đúng mẫu (5 phần, mỗi phần có `tips` và `pages`).

Câu hỏi do trung tâm soạn theo dạng đề VSTEP, không phải đề thi chính thức.

## Trang quản trị nội dung

Mở `admin.html` để quản lý toàn bộ nội dung: khóa học, buổi học, đề luyện tập, đề thi thử, từ vựng, module, gói và giá, lời các bé.

- Sửa xong bấm **Lưu thay đổi**: nội dung vào bản nháp trên trình duyệt đó. Bật “Xem trước bản nháp” rồi mở app trên cùng máy để xem.
- Vào **Xuất bản & sao lưu** để tải `content-data.js`, rồi thay file cùng tên ở thư mục gốc website. Mọi học viên sẽ dùng nội dung mới.
- Chưa có máy chủ và đăng nhập: trang quản trị chạy hoàn toàn trên trình duyệt. Khi có backend thì thay phần lưu và xuất bản bằng API.

## Đăng ký thi hộ

- Lịch thi và đơn vị tổ chức ở `src/js/data/examreg.js` (`EXAM_CENTERS`, `EXAM_SESSIONS`), sửa được trong trang quản trị mục **Đăng ký thi**. Mỗi đơn vị ghi nguồn lịch và ngày cập nhật.
- VSTEP không có lịch chung: mỗi trường được Bộ GD&ĐT cấp phép tự ra lịch. APTIS: đề của British Council, các công ty liên kết được Bộ phê duyệt tổ chức thi, đăng ký trước ngày thi 11 ngày.
- Hồ sơ học viên lưu trên trình duyệt (`localStorage 'itts-exam-regs'`), kể cả số CCCD và ảnh giấy tờ đã thu nhỏ. Trang quản trị cùng trình duyệt (admin.html) cập nhật trạng thái, lời nhắn, số báo danh, điểm.
- Cần backend: lưu hồ sơ và ảnh có mã hóa, đăng nhập và phân quyền nhân viên, gửi thông báo khi đổi trạng thái, tự nhắc ngày thi.
