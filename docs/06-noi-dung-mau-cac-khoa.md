# Nội dung mẫu các khóa VSTEP và APTIS

Nội dung buổi học do trung tâm tự soạn (Claude soạn theo yêu cầu, 12/2026) để dùng thật sau khi giáo viên duyệt. **Không phải đề thi chính thức, không chép từ sách**: chỉ lấy điểm ngữ pháp, chủ đề và dạng bài từ lộ trình của khóa.

## Nguồn và khuôn

- **Khuôn mỗi buổi:** theo bài mẫu *Handout B1 Booster Buổi 1* anh gửi: 1 Vocabulary (đoán nghĩa từ câu ví dụ) → 2 Noticing (tự tìm quy tắc) → 3 Grammar (bảng, lỗi người Việt hay mắc) → 4 Practice → 5 phần thi (VSTEP hoặc APTIS), mỗi phần 3 mẹo, cuối buổi bảng Tự đánh giá. Khoảng 22–26 hoạt động một buổi.
- **Lộ trình từng buổi:** VSTEP theo file Excel *Course Map – Lộ trình VSTEP 4 khóa* (đã có ở `SYLLABUS` trong `src/js/data/roadmap.js`); APTIS theo *Syllabus Aptis tổng hợp (nội bộ)*: GĐ1 Foundation (`aptis-a2`), GĐ2 B1 Target (`aptis-b1`), B1 Fast Track (`aptis-b1ft`), GĐ3 B2 (`aptis-b2`).
- **Dạng đề:** VSTEP.3-5 (Nghe 3 phần 35 câu, Đọc 4 bài 40 câu, Viết thư ≥120 từ + luận ≥250 từ, Nói 3 phần 12 phút); VSTEP.2 cho khóa A2 (Nghe trắc nghiệm + điền thông tin, Đọc biển báo / điền từ / trả lời ngắn, Viết câu – tin nhắn – thư, Nói 4 phần); APTIS General (Core 25 ngữ pháp + 25 từ vựng 3 lựa chọn, Đọc 4 phần, Nghe 4 phần, Viết 4 phần, Nói 4 phần).
- **Buổi kiểm tra / Mock** là bản rút gọn đúng thứ tự và dạng câu của đề thật; đề đầy đủ nằm ở mục Thi thử.

## File dữ liệu

| Khóa | File | Số buổi | Ghi chú |
|---|---|---|---|
| VSTEP A2 (Pre-VSTEP) | `src/js/data/sessions-vstep-a2.js` | 24/24 | Buổi 11, 21 ôn tập; 12 kiểm tra giữa khóa; 22–23 Mini Test; 24 tổng kết |

Mỗi file gán `A.COURSE_SESSIONS['<mã khóa>']` (B1 nối tiếp `A.VSTEP_SESSIONS`), nằm ngay sau `data/vstep.js` trong `dev.html`. Số buổi (`no`) khớp dòng lộ trình `SYLLABUS[<mã khóa>]`.

**Kiểm tra:** `node scripts/check-sessions.js [mã khóa]` soát mọi buổi chặt hơn luật chặn xuất bản của trình soạn: đáp án trong phạm vi, phương án không trùng, tối đa 4 phương án, câu gõ có đáp án nằm trong danh sách chấp nhận, ô chữ ghép đúng thành câu đáp án, cặp nối đủ, câu nghe có lời đọc, có giải thích, tranh có trong bộ tranh. Mã thoát 0 đạt, 2 còn lỗi. Mọi câu đã được soát đáp án lần hai (làm lại từng câu không nhìn đáp án).

## Việc giáo viên cần soát trước khi dạy

Chung cho mọi khóa:
- Đọc lướt từng buổi trong trình soạn (`admin.html#/soan/khoa-hoc/<mã khóa>`) hoặc trên app, đặc biệt phần thi và bài mẫu Viết / Nói.
- Số liệu, giá vé, sự thật văn hóa trong bài đọc là minh họa; chỗ nào dễ bị học viên bắt bẻ thì sửa cho đúng thực tế.
- Đáp án vị trí B, C hơi nhiều hơn A, D ở vài buổi (không ảnh hưởng chấm).

### VSTEP A2
- Buổi 4, Vocabulary: câu gõ "I ____ the bus to work" chấp nhận take / catch / get.
- Buổi 5, Practice: "____ is that man? – He's my uncle" đáp án Who; phương án Which có thể bị học viên hỏi.
- Buổi 6: "at the weekend" (Anh–Anh), không có phương án "on"; câu nghe 3 có cả giá người lớn 150.000 và giá trẻ em 75.000.
- Buổi 8, Grammar A: phương án sai "Today I wear a coat because it's cold" chỉ là chưa tự nhiên, chưa hẳn sai ngữ pháp.
- Buổi 9: ngày tháng đọc theo kiểu Anh ("the second of September").
- Buổi 11, Đọc câu 1: "Hurry up! The bus ____." đáp án "is coming".
- Buổi 12, Đọc câu 7–9: đoạn văn hiện ở ô câu cho sẵn; câu 7 có danh sách đáp án chấp nhận dài.
- Buổi 16: dựa trên các sự thật Fansipan > 3.000 m, sông Mê Kông dài hơn sông Hồng, TP.HCM lớn nhất cả nước, Đà Lạt tháng 4 dưới 25°C.
- Buổi 16 phần thi Nói dùng dạng "chọn 1 trong 3 phương án" (đúng course map, là dạng Nói P2 bậc 3, làm cầu nối B1).
- Buổi 17: giá vé Đại Nội Huế 200.000đ trong lời nghe (tour giả định) cần khớp giá thật.
- Buổi 17–18: phần thi 20 phút (2 bài Viết / Nói); buổi 18 có nội dung văn hóa (cửa hàng Đức đóng cửa Chủ nhật, người Busan nói nhanh).
- Buổi 18, Ghép câu "I want to learn to swim": ô chữ cũng ghép được câu lạ "I learn to want to swim".
