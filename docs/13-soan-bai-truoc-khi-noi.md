# 13. Soạn bài trước khi nói: đặc tả giao diện cho dev

> Lập 22/12/2026. Bản chạy được: `https://mittomap.github.io/ITTs-Appweb/#/cau-mau` (VSTEP Nói Phần 3, không cần đăng nhập). Mã mẫu: `src/js/soan-noi.js` và khối `.sn` cuối `src/css/app.css`.

## Mục đích

Người tự học thường cần viết trước rồi mới nói. Chỗ soạn nằm ngay trên thanh ghi âm, **không bắt buộc, không bấm giờ**. Ai muốn ghi âm ngay thì bỏ qua, mọi thứ như cũ.

## Vị trí và nơi dùng

Câu hỏi → Gợi ý triển khai → **Soạn bài** → Thanh ghi âm → Tự chấm → Nút Xong.

- Có: câu Speaking trong bài học, Tả tranh, phần Nói ở Luyện tập không Bộ đếm và đề Tổng hợp.
- Không có: Thi thử, Luyện tập có Bộ đếm (giữ như đi thi), câu đọc to và Shadowing (đã có sẵn chữ).

## Các trạng thái

| Trạng thái | Hiện gì | Chuyển sang |
|---|---|---|
| 1. Thu gọn (mặc định) | Một dòng bấm được: "Soạn bài trước khi nói", dòng nhỏ "Không bắt buộc, không tính giờ..." | Bấm: trạng thái 2, con trỏ vào ô |
| 2. Đang soạn | Ô viết tự cao theo chữ (120px tới nửa màn), nút Chèn gợi ý (chỉ khi câu có gợi ý và chưa chèn), Thu gọn, dòng đếm từ | Bấm ghi âm: 3. Đã có chữ thì lần sau mở câu là vào thẳng trạng thái này |
| 3. Đang ghi âm | Chữ chỉ đọc, 19px, cuộn trong khối; nút "Ẩn để tự nói" / "Hiện bài soạn". Màn tự cuộn để bài soạn và đồng hồ cùng nhìn thấy | Dừng hoặc hết giờ: 2 |
| 4. Đã xong câu | Thu gọn "Bài soạn của bạn", mở ra để so với bài mẫu | |

Chưa viết gì mà bấm ghi âm thì trạng thái 3 không hiện khối nào.

## Quy tắc

- **Lưu:** sau 0,4 giây ngừng gõ, khi rời trang và khi bấm nút. Khóa theo câu hỏi (mã bài học + băm nội dung câu), không theo số thứ tự, để thêm bớt câu không lệch bài. OLMS nên dùng `user_id + question_id`. Tối đa 4.000 ký tự.
- **Chèn gợi ý:** nối vào cuối, không đè chữ đã viết. Gợi ý tiếng Anh bỏ dấu "…" cuối để viết tiếp. Gợi ý tiếng Việt thành nhãn "Ý: ", khi nói hiện chữ nhỏ và không tính vào số từ.
- **Thời gian nói ước lượng:** số từ / 110 từ mỗi phút. Vượt giới hạn 15% thì ghi "hơi dài", không chặn.
- **Chỉ viết, chưa nói:** nút Xong mở khi phần tự viết (không tính gợi ý) đạt 40% số từ nói hết giờ, tối thiểu 8, tối đa 60 từ. Nút ghi "Viết xong, xem bài mẫu". Sau đó app nhắc còn chưa ghi âm và vẫn cho bấm nói.
- **Đề có giờ chuẩn bị (Luyện tập):** đã soạn thì bấm là nói luôn, không phải chờ giờ chuẩn bị.
- Bài soạn không gửi đi đâu, không chấm điểm.

## Dữ liệu OLMS cần thêm

`speaking_drafts`: `user_id`, `question_id`, `text`, `updated_at`. Lưu lượt làm nên có `spoke` (có ghi âm hay không) để tách "đã nói" với "chỉ viết".
