# 15. Thang chấm 10 hạng mục

Chốt 23:30 ngày 22/12/2026, trước lần chấm đầu. Không đổi giữa chừng; muốn đổi thì đánh số bản mới và chấm lại từ đầu. Đích của anh: **mọi hạng mục từ 9/10**.

Điểm chẵn lẻ nội suy giữa các mốc. Không chắc giữa hai mức thì lấy mức thấp. Dưới 9 phải kèm lỗi cụ thể: màn nào, thấy gì, vì sao người học bị ảnh hưởng.

| Hạng mục | 5 | 7 | 9 |
|---|---|---|---|
| 1. Hiểu ngay | Phải đọc hết màn mới biết đây là đâu, làm gì | Nhìn 5 giây biết trang này để làm gì, còn phải tìm nút | Nhìn 5 giây biết mình đang ở đâu, việc tiếp theo là gì, nút nào; kể lại đúng khi che màn |
| 2. Dễ dùng | Có việc không làm được nếu không ai chỉ | Làm được hết, có 1 đến 2 lần khựng hay bấm nhầm | Làm được hết ngay lần đầu, bấm sai thì quay lại được, không mất bài |
| 3. Đẹp và ấn tượng | Sạch nhưng giống mẫu có sẵn, thẻ xếp đều, nhiều chỗ trống | Có nét riêng ở vài màn, còn màn nhạt | Màn nào cũng có một điểm nhìn chính, nhận ra The Tutors khi che logo, muốn cho bạn xem |
| 4. Đồng bộ | Cùng một việc mà mỗi trang một kiểu nút, một tên gọi | Lệch ở vài màn phụ | Cùng việc thì cùng nút, cùng tên, cùng chỗ ở app, web, quản trị |
| 5. Chữ | Nhiều câu dài, câu khẩu hiệu, từ khó | Ngắn, đúng, còn vài câu phải đọc lại | Đọc lướt hiểu ngay, nói như người thật, không câu nào bỏ đi mà không mất gì |
| 6. Tin cậy | Có con số vênh nhau, lời hứa không có người làm | Không vênh, còn chỗ thiếu bằng chứng hay thiếu người chịu trách nhiệm | Mọi con số khớp, lời hứa nào cũng có người và giờ, điều chưa có thì nói rõ là chưa |
| 7. Điện thoại | Phải phóng to, chữ hay nút bị che | Dùng được, có màn phải cuộn nhiều hay chật | Một tay làm hết, nút chính trong màn đầu, chữ to 130% vẫn không vỡ |
| 8. Tốc độ | Hơn 5 giây mới dùng được trên máy yếu, mạng chậm | 3 đến 5 giây; bấm có trễ | Dưới 3 giây thấy nội dung, bấm phản hồi dưới 0,2 giây, mất mạng không mất bài |
| 9. Nội dung bài | Có câu sai, đáp án sai hoặc giải thích không giúp gì | Đúng, giải thích hiểu được, có buổi còn mỏng | Đúng dạng đề thật, giải thích nói vì sao đúng và vì sao sai, đủ bài để đạt mức đã nói |
| 10. Trọn hành trình | Có chỗ đứt, phải tự tìm đường | Đi hết được, có chỗ không biết chờ ai | Từ khách lạ tới buổi học đầu và hôm sau quay lại, bước nào cũng biết bước kế |

Tốc độ đo bằng máy (`node scripts/toc-do.js`: máy chậm 4 lần, mạng 3G nhanh), không chấm theo cảm giác.

## Cách chấm

1. Mỗi vòng dùng người chấm mới. Không nói đích là 9, không nói điểm vòng trước, không nói đã sửa gì.
2. Mỗi hạng mục ít nhất hai người chấm độc lập, lấy **điểm thấp hơn**.
3. Chấm lẫn mốc: bản app lúc 21:19 ngày 22/12 (commit `8e8a735c`, bản anh chê) với tên giả. Người nào cho bản này ngang hoặc cao hơn bản mới, hoặc từ 8 trở lên ở hạng mục 1, 3 thì bỏ kết quả của người đó. Trước khi chấm, người chấm tự nêu một app học họ cho là 9 và vì sao, để hai người dùng cùng một thước.
4. Người chấm phải bấm và gõ thật (`scripts/dong-vai.js`), không chỉ nhìn ảnh, trừ nhóm chấm riêng cảm giác 5 giây.
5. Sửa đúng lỗi họ nêu, không sửa để chiều người chấm. Trái quyết định cũ của anh thì giữ quyết định của anh, ghi lại.
6. Chỗ cần thứ thật (video giáo viên, số liệu học viên, thử trên iPhone, giá chính thức): ghi đúng điểm, ghi cần gì, dừng ở đó. Không bịa số liệu hay lời khen.

## Bảng điểm

| Vòng | Bản | 1 Hiểu | 2 Dùng | 3 Đẹp | 4 Đồng bộ | 5 Chữ | 6 Tin | 7 ĐT | 8 Tốc | 9 Bài | 10 Trọn |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1, app (00:00 ngày 23/12) | `5a46da28` | 6 | 6 | 7 | 5,5 | 6,5 | 5 | 6 | 5 (9,4 giây) | VSTEP 7, APTIS 6, TOEIC 3 | 6 |
| 1, web | cùng lúc | | | 7 | 7 | 8 | 6 | | | | 6 |
| 1, quản trị | cùng lúc | 6 | 4 | | 6 | 6,5 | 5 | | | | |
| 1, Cổng Mentor | cùng lúc | 8 | 5 | | 7 | | 4 | | | | |
| 2, app | bản đã sửa lỗi vòng 1 | 7 | 6 | 7,5 | 6 | 7 | 5,5 | 7 | | VSTEP 7,5, APTIS 6,5, TOEIC 4 | 5,5 |
| 2, web | | 8 | 7 | 7 | 6 | 7 | 6,5 | 7 | | | |
| 2, quản trị | | 7 | 5,5 | | 6,5 | 6,5 | 5,5 | | | | |
| 2, Cổng Mentor | | 8 | 6,5 | | 7 | 6,5 | 5,5 | | | | |
| 3, app | bản đã sửa lỗi vòng 2 | 7,5 | 7 | 7,5 | 6,5 | 7 | 5,5 | 7 | | | 7 |
| 3, web | | 8 | 7,5 | 7,5 | 7 | 7,5 | 6,5 | 7,5 | | | 6,5 |
| 3, quản trị | | 7,5 | 6,5 | | 7 | 7 | 6 | | | | |
| 3, Cổng Mentor | | 8 | 7 | | 7,5 | 7,5 | 7 | | | | |
| 4, app | bản đã sửa lỗi vòng 3 (`a598ae93`) | 7,5 | 7 | 8 | 6,5 | 7 | 6,5 | 7 | | | 7 |
| 4, web | | 8 | 7,5 | 7,5 | 7,5 | 8 | 7 | 7,5 | | | 7,5 |
| 4, quản trị | | 8 | 7 | | 7 | 7,5 | 6,5 | | | | |
| 4, Cổng Mentor | | 8 | 7 | | 7,5 | 7,5 | 7 | | | | |
| 5, app (07:03 sáng 23/12) | `41745446` | 7,5 | 6,5 | 7,5 | 6,5 | 7,5 | 6,5 | 7 | | | 7 |
| 5, web | cùng lúc | 8,5 | 7,5 | 7,5 | 6,5 | 8 | 7 | 7 | | | |
| 5, quản trị | cùng lúc | 8 | 7 | | 7 | 7,5 | 6,5 | | | | |
| 5, Cổng Mentor | cùng lúc | 7,5 | 6 | | 6,5 | 7,5 | 7 | | | | |
| 6, app (08:03 sáng 23/12) | `005982f4` | 8 | 7 | 7 | 6 | 7,5 | 5 | 7,5 | 6 (4,2 đến 6,6 giây) | | 6,5 |
| 6, web | `0bfe4b4` | 8,5 | 7 | 7,5 | 7 | 7,5 | 7 | 7,5 | | | 6,5 |
| 6, quản trị | cùng lúc | 8 | 7 | | 7 | 7,5 | 7 | | | | |
| 6, Cổng Mentor | cùng lúc | 7,5 | 7,5 | | 7,5 | 8 | 7,5 | | | | |
| 7, app (08:20 sáng 23/12) | `49af46e0` | 8 | 7,5 | 7,5 | 7 | 7,5 | 6 | 7,5 | | | 7 |
| 7, web | cùng lúc | 8 | 7,5 | 7,5 | 6,5 | 7,5 | 7 | 7 | | | 7 |
| 7, quản trị | cùng lúc | 8 | 7 | | 7 | 7,5 | 6,5 | | | | |
| 7, Cổng Mentor | cùng lúc | 8,5 | 7 | | 7,5 | 8 | 7,5 | | | | |
| 8, app (09:35 sáng 23/12) | `b4f96170` | 8 | 7,5 | 7,5 | 7 | 7,5 | 6 | 7,5 | | 7 | 6,5 |
| 8, web | `dd1b715` | 8 | 7,5 | 7,5 | 7 | 8 | 7 | 7,5 | | | 7 |
| 8, quản trị | cùng lúc | 7,5 | 7 | | 7 | 7,5 | 6 | | | | |
| 8, Cổng Mentor | cùng lúc | 8,5 | 7 | | 7,5 | 8 | 7 | | | | |
| 9, app (10:40 sáng 23/12) | `18aaacc3` | 8,5 | 8 | 8 | 7,5 | 8 | 6,5 | 7,5 | | 7,5 | 8 |
| 9, web | cùng lúc | 8,5 | 8 | 8 | 8 | 8,5 | 7,5 | 8,5 | | | 8 |
| 9, quản trị | cùng lúc | 7,5 | 7 | | 8 | 7,5 | 6 | | | | |
| 9, Cổng Mentor | cùng lúc | 8,5 | 7,5 | | 8 | 8 | 7,5 | | | | |
| 10, app (11:25 sáng 23/12) | `93b429a5` | 8 | 7,5 | 8 | 7 | 7,5 | 6 | 8 | | 7 | 8 |
| 10, web | cùng lúc | 8,5 | 8 | 8 | 8 | 8,5 | 8 | 8 | | | 8 |
| 10, quản trị | cùng lúc | 8 | 7 | | 7,5 | 7,5 | 6,5 | | | | |
| 10, Cổng Mentor | cùng lúc | 8,5 | 7 | | 8 | 8 | 7 | | | | |

Ô trống: vòng đó không chấm. Vòng 3 đến 5, web, quản trị, Cổng Mentor và mục Đẹp của app chỉ có một người chấm, nên số này yếu hơn các ô có hai người. Phần lớn lỗi mỗi vòng là lỗi mới vì người mới đi đường mới; vài lỗi sửa chưa hết nên bị nêu lại (lời khuyên 90% ở bài kiểm tra đầu khóa, tên gọi học thử, tên chặng ở quản trị).

Vòng 5 gần như ngang vòng 4: điểm đã chững ở 6,5 đến 8,5. Lỗi vòng 5 đã sửa sau khi chấm, chưa chấm lại.

Vòng 6: Tin cậy của app rớt xuống 5 vì một lỗi thật. APTIS B1 cần gấp thì tư vấn tính theo nhịp nhanh 16 buổi, mua xong Lộ trình lại xếp 24 buổi và báo không kịp. Đã sửa: chặng nhịp nhanh được mở cùng gói và là chặng học, quét 96 trường hợp không còn lệch, có bài kiểm trong `van-hanh-test.js`. Điểm trên là trước khi sửa. Trọn hành trình của web thấp vì người chấm chưa gửi form.

Vòng 7: lỗi nặng nhất là điểm thi thử hiện khác nhau giữa màn kết quả và Tiến độ, Trang chủ đổi sang TOEIC khi chỉ mở xem, Mentor chấm mà không thấy đề. Đã sửa sau khi chấm (docs/02 mục Sửa sau vòng chấm 7).

Vòng 8: điểm đứng yên so với vòng 7. Lỗi nặng nhất lần này là tài khoản mẫu dựng lại dữ liệu mỗi ngày nên người xem thử mất bài đã làm, Tiến độ ghi chưa thi lần nào ngay sau khi nộp, tư vấn nói vừa kịp mà Lộ trình nói thiếu giờ. Đã sửa sau khi chấm (docs/02 mục Sửa sau vòng chấm 8). Phần lớn lý do chưa lên 9 ở Tin cậy, Trọn hành trình là thứ thật đang thiếu ở bảng dưới.

Tốc độ đo lại 07:45 sáng 23/12 (máy chậm 4 lần, 3G nhanh; máy đo lúc đó còn chạy việc khác): bấm được sau 4,2 giây ở trang khách, 4,3 giây ở Trang chủ học viên, 6,5 giây ở buổi học thử, 6,6 giây ở buổi học và đề luyện, 7,3 giây ở Cổng Mentor.

**Chưa lên được 9 nếu thiếu thứ thật:** 6 Tin cậy (người và giờ xác nhận đơn, tài khoản nhận tiền, giá chính thức, bằng chứng VSTEP, APTIS, TOEIC của giáo viên, lời học viên, ngày mở TOEIC); 9 Bài (video giáo viên và bài TOEIC, ảnh và đề đủ độ dài APTIS, đoạn đọc và bài mẫu VSTEP); 7 Điện thoại (ghi âm trên iPhone thật).

Vòng 1: 10 người chấm. Một người cho bản mốc điểm ngang bản mới ở mục 1 và cao hơn ở mục 6 nên điểm hai mục đó của người này không tính. Bản mốc 21:19 do cùng người chấm: đẹp 6, bản mới 7 đến 8.

Vòng 9 và 10 gần ngang nhau. Chưa hạng mục nào đạt 9. Phần còn chặn điểm cần người thật: người xác nhận đơn, giá và tài khoản nhận tiền chính thức, chính sách hoàn tiền, người trực Mentor, người chấm Viết và Nói, bài TOEIC đủ buổi. Lỗi vòng 10 đã sửa sau khi chấm, chưa chấm lại.
