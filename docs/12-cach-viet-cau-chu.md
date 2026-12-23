# Cách viết câu chữ (22/12/2026)

> Anh: "rà lại cách hành văn toàn diện đi, đọc nhiều chỗ ghê thật sự". Áp cho mọi chữ trong app, trang quản trị, Cổng Mentor, tour, Sổ tay và web giới thiệu. Đọc cùng docs/10 mục 19 (giọng văn The Tutors). Bài học, câu hỏi đề thi không thuộc phạm vi này.
> Kiểm tự động: `node scripts/cau-chu-test.js` (smoke-test tự gọi), web: `node scripts/kiem-tra-cau-chu.js` (kiem-tra.js tự gọi). Thấy kiểu câu xấu mới thì sửa hết chỗ giống nó, rồi thêm một dòng vào `CAM` ở cả hai file.

## Trước khi gửi: đọc to từng câu

Nếu một tư vấn viên nói câu đó với học viên mà nghe kỳ thì viết lại.

1. **Đủ chủ ngữ và từ nối.** Không viết kiểu điện tín. Tên mục, nhãn, nút thì được ngắn.
2. **Chủ ngữ phải làm được việc đó.** Gói không "học", lớp không "cần", đợt thi không "chưa đủ". Viết "Với gói tháng, bạn học được cả lộ trình".
3. **Mỗi câu một ý.** Không nối ba vế bằng dấu phẩy, không nhồi ý bằng dấu hai chấm, chấm phẩy.
4. **Điều kiện đọc lên phải rõ ai làm gì.** Câu ngắn kiểu "Chưa biết thì bấm tính thử" được, miễn nghe như người nói.
5. **Tin không vui:** nói tình huống trước, sau đó nói bạn làm được gì.
6. **Nút là động từ + việc,** tối đa khoảng 5 chữ: "Học thử Buổi 1", "Nhờ tư vấn viên xem giúp".
7. **Không để "app" hay "bạn" lặp ở mọi câu.** Câu đã rõ ai làm thì bỏ bớt.
8. **Không dùng chữ nội bộ** với học viên: đầu ra, kịp hạn, nhịp, khuyến nghị, mở lộ trình, đường nhanh, bộ đếm.
9. **Một thứ một tên:** chặng (không "phần lộ trình", "khóa con"), khả năng đạt, thời hạn, bấm giờ, tư vấn viên, bé đồng hành / bạn đồng hành (đứng cạnh chữ "bạn" thì dùng "bé").
10. **Không hứa, không ép:** con số dự đoán đi với "ước tính".

## Ngắn, cụ thể, không khẩu hiệu (22/12/2026)

Anh: "ví dụ nè, 1 nùi chữ", "rất chi là vô tri", "học mấy tháng, trả bấy nhiêu =))))", "ko có cần khuyến khích mua nhiều làm gì".

1. **Bỏ trước khi sửa.** Tiêu đề đã đủ ý thì bỏ dòng phụ. Mỗi khối nhiều nhất một dòng phụ. Chỉ giữ dòng mà thiếu nó thì người dùng làm sai, hoặc hiểu nhầm giá, thời hạn.
2. **Thử tiêu đề bằng 4 câu:** app khác nói câu này có đúng không (đúng thì bỏ)? Đọc xong kể lại được app làm gì không? Có con số, tên kỳ thi, thứ nhìn thấy trên màn không? Đọc to có giống người nói không?
3. **Không câu đối hai vế, chơi chữ, giả tục ngữ.** Khối quen thuộc gọi thẳng tên: Học phí, Hỏi đáp, Các cơ sở.
4. **Không giục mua nhiều tháng** ("rẻ hơn", "tiết kiệm %", giá chia theo tháng). Số tháng là kết quả của phần tư vấn theo mục tiêu. Không viết chữ "cá nhân hóa" cho học viên đọc.
5. **Số từ nhiều nhất** (`MUC_*` trong `scripts/cau-chu-test.js`; web: `MUC` trong `kiem-tra-cau-chu.js`). Dài hơn thì cắt, đừng nới số.

| Loại chữ | Nhiều nhất | Nên |
|---|---|---|
| Tiêu đề | 13 từ | dưới 8 |
| Dòng phụ, bước hướng dẫn (tour), trạng thái trống | 34 từ (web 30) | dưới 15 |
| Gạch đầu dòng | 20 từ | dưới 10 |
| Nút | 7 từ | 2 đến 5 |
| Câu trả lời Hỏi đáp (web) | 75 từ | dưới 45 |

Bảng câu cũ, câu mới của web và cách viết học từ trang quen (Cake, MoMo, STUDY4): `docs/giong-van.md` của repo web.

## Tin viết sẵn cho học viên gửi đi (23/12/2026)

Tin app, web chép sẵn là **lời của học viên**, không phải phiếu thông tin. Đọc lên phải giống một người đang nhắn Zalo: "Chào trung tâm, mình muốn thi VSTEP B1, cần có chứng chỉ trong 3 tháng. ... Trung tâm tư vấn giúp mình nhé." Không nhãn có dấu hai chấm, gạch đầu dòng, link trang, mũi tên. Khách chưa chọn gì thì tin chỉ hỏi, không bịa thêm.

## Câu cũ, câu mới

| Câu cũ | Câu mới |
|---|---|
| Bạn cần học gì, bắt đầu từ đâu? | Bạn nên học gì và bắt đầu từ đâu? |
| Chưa kịp hạn 3 tháng | Chưa kịp trong 3 tháng |
| Muốn kịp hơn: chọn thêm giờ học… | Để kịp ngày bạn cần, bạn có thể tăng giờ học mỗi ngày. |
| Nhờ tư vấn viên tìm cách kịp hạn | Nhờ tư vấn viên xem giúp |
| gói 4 tháng mở cả 2 chặng | gói 4 tháng, học được cả lộ trình |
| Đã chép tóm tắt, bạn dán vào Zalo nhé | Bạn dán tin nhắn này vào Zalo nhé |
| Bạn cần đầu ra nào? | Bạn cần đạt mức nào? |
| Mua dài rẻ hơn | (bỏ, không giục mua nhiều tháng) |
| Một gói cho mọi chặng VSTEP | Học phí VSTEP |
| Khóa vừa trình độ, kịp ngày thi | Lộ trình hợp với trình độ và ngày thi của bạn |
| Đợt thi này chưa đủ thời gian | Chưa đủ thời gian cho đợt thi này |
| Lớp cần khoảng 8 tuần nên chưa kịp ngày thi | Lớp kéo dài khoảng 8 tuần nên không kịp ngày thi |
| App khuyến nghị 3 giờ | App gợi ý 3 giờ |
| Được tư vấn trước | Hỏi tư vấn trước |
| nối tiếp vào hạn đang có | được cộng tiếp vào thời hạn đang có |
| Không mất phí, không ép mua | Bạn hỏi miễn phí và không bắt buộc phải mua |
| Bạn đang ở đâu? | Hiện bạn đang ở trình độ nào? |
| 239 bài khóa | 239 bài đang khóa |

## Đổi chữ mặc định thì bản nháp cũ cũng đổi theo

Nội dung đã lưu trong trang quản trị giữ bản sao của chữ mặc định. `src/js/data/chu-cu.js` (file sinh ra) ghi cặp câu cũ → câu mới; khi mở, `content.js` đổi những câu còn **đúng y** mặc định cũ. Câu anh đã tự sửa thì giữ nguyên.
Sau khi sửa chữ trong `src/`: `node scripts/chu-cu.js origin/main` rồi mới `./scripts/build.sh`.
Web: Quản trị web tự gộp chữ mới từ `src/noi-dung.json` vào bản đang sửa, ô đã tự sửa thì giữ.
