# Sổ tay hướng dẫn bằng ảnh

Hai cuốn sổ tay có ảnh chụp thật từng màn hình, số tròn đỏ chỉ vào từng chỗ, lời giải thích đánh số bên dưới:

- **Sổ tay học viên** (8 chương, 32 trang): đọc trong app ở menu **Sổ tay hướng dẫn** (`#/so-tay`; trên điện thoại: thẻ Sổ tay hướng dẫn trong trang Hồ sơ).
- **Sổ tay quản trị** (7 chương, 24 trang): đọc trong trang quản trị ở **Hướng dẫn › Sổ tay bằng ảnh** (`admin.html#/so-tay`). Trang này cũng xem được cuốn học viên.
- **Bản in, PDF**: `huong-dan/index.html` (cả hai cuốn, mỗi trang sổ tay một trang giấy). Nút "Bản in, PDF" trong app mở bản này.

## Chữ ở đâu (sửa trong admin)

- Nội dung từng trang: `src/js/data/guidebook.js` (`A.GUIDEBOOK`, khóa nội dung `GUIDEBOOK`). Admin › Hướng dẫn › Sổ tay bằng ảnh › thẻ **Sửa nội dung**; trong app bật Chế độ sửa rồi bấm Sửa trang này trên trang sổ tay.
- Tên cuốn, dành cho ai, lời mở đầu: `A.GUIDEBOOK_BOOKS` (admin › Hướng dẫn › Sổ tay bằng ảnh › thẻ **Tên các sổ tay**).
- Mỗi trang: `book` (hoc-vien / quan-tri), `chapter`, `id` (dùng cho link và tên ảnh), `title`, `lead`, `items` = [tiêu đề, lời giải thích, chỗ chỉ], `tip`, `open` (link màn hình).
- **Chỗ chỉ** (ô thứ ba của mỗi số):
  - tên `data-tour-at` (vd `continue`), hoặc
  - `text:Chữ trên màn hình` (phần tử nhỏ nhất chứa chữ), `box:Chữ` (thẻ bao quanh chữ đó), `css:bộ chọn`;
  - tiền tố `2|` = chỉ tìm trong nhóm ảnh thứ 2 của trang;
  - để trống = dòng giải thích không có số trên ảnh (hiện chấm).
  - `{pct}` trong chữ thay bằng % hoạt động cần làm để qua buổi, `{be}` bằng tên bé.

## Ảnh: chụp lại sau khi đổi giao diện

```bash
python3 scripts/may-chu.py &          # ở thư mục gốc
node scripts/guidebook/build.js         # tất cả trang
ONLY=trang-chu,mot-khoa node scripts/guidebook/build.js   # vài trang
```

Build chạy `scripts/build.sh`, đọc sổ tay từ app, chụp từng trang (máy tính + điện thoại cho cuốn học viên), tìm vị trí từng chỗ chỉ, rồi ghi:
- `huong-dan/img/<id>-<n>.jpg` (xóa ảnh không dùng),
- `src/js/data/guidebook-shots.js` (ảnh nào, kích thước, vị trí số theo %; SINH RA, không sửa tay),
- `huong-dan/index.html` từ `template.html`,
rồi chạy `build.sh` lần nữa. Chụp vào Chủ nhật thì trang thấy ngày thứ Hai (`scripts/ngay-chup.js`), để ảnh có bài học trong ngày. Build in ra chỗ chỉ nào không thấy trên ảnh; `scripts/smoke-test.js` cũng báo lỗi nếu thiếu ảnh hoặc thiếu số.

Trang cần chụp khác mặc định (bấm gì trước, cuộn, khung cao hơn, cắt một vùng, nhiều ảnh): khai báo trong `shots.js` (chú thích đầu file).

Thêm trang mới: thêm trong admin (hoặc `guidebook.js`), rồi nhờ người phụ trách kỹ thuật chạy build để có ảnh. Trang chưa có ảnh vẫn hiện chữ.
