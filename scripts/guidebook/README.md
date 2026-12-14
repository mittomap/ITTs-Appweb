# Sổ tay hướng dẫn bằng ảnh

Thay cho video giới thiệu (đang tạm dừng): hai cuốn sổ tay dạng trang web, **Sổ tay học viên** và **Sổ tay quản trị**. Mỗi trang là ảnh chụp thật một màn hình, số tròn đỏ chỉ vào từng chỗ, lời giải thích bên dưới. Rê chuột (hoặc chạm) vào số thì sáng cả ô trên ảnh lẫn dòng giải thích. In ra PDF được (mỗi trang sổ tay một trang giấy).

- Kết quả: `huong-dan/index.html` + `huong-dan/img/` (SINH RA, không sửa tay). Trên GitHub Pages: `/huong-dan/`.
- `book.js`: mục lục hai cuốn, trang nào có ảnh, chụp màn hình nào, bấm gì trước khi chụp.
- `template.html`: giao diện sổ tay (cùng màu, chữ Lexend với app).
- `build.js`: mở app bằng Chromium, đọc chữ, chụp, ghép.

## Chữ lấy từ đâu (sửa trong admin)

Số chú thích và lời giải thích **không viết trong code sổ tay**: lấy từ
- tour học viên (`A.TOUR`, admin › Hướng dẫn học viên › Tour hướng dẫn),
- tour quản trị (`A.ADMIN_TOUR`, admin › Hướng dẫn người quản trị),
- Sổ tay công việc (`A.ADMIN_GUIDES`): tên việc, "Khi nào cần", các bước. Các chương của cuốn quản trị (trừ chương Làm quen) sinh từ các nhóm việc này.

Vị trí số trên ảnh lấy theo đúng chỗ tour chỉ vào (`data-tour-at`). Sửa trong admin, xuất bản (thay `content-data.js`), chạy lại build là sổ tay đổi theo.

## Chạy lại sau khi đổi giao diện

```bash
python3 -m http.server 8765 &      # ở thư mục gốc
node scripts/guidebook/build.js     # in ra số chú thích mỗi ảnh, chỗ nào không thấy trên màn hình
```

Thêm trang có ảnh: trong `book.js` thêm `tour`, `lead`, `shots` cho trang đó (xem chú thích đầu file).
