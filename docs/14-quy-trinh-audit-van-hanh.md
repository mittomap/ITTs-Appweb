# 14. Quy trình audit vận hành: chạy đúng nhưng ngoài đời có dùng được không

Lập 22/12/2026. Anh: *"đủ để nhận ra app vận hành thật sẽ không ổn, đề xuất và tự sửa chữa nâng cấp, chứ anh cứ bắt mấy cái lỗi vớ vẩn"*. Bài kiểm tự động chỉ trả lời "nút có chạy không". Quy trình này trả lời "người thật có xong việc của họ không". Tài liệu 09 lo thành phần nổi, che chữ; tài liệu này lo cả câu chuyện.

## 1. Năm câu hỏi (mỗi màn, mỗi bước)

| | Hỏi | Không đạt thì |
|---|---|---|
| **1. Việc** | Người này tới đây để làm gì? Sau màn này họ biết thêm hay làm được gì? Bỏ màn này đi thì mất gì? | Không ai mất gì thì **bỏ**, đừng làm đẹp thêm |
| **2. Mạch** | Thứ họ đã nói, đã chọn (kỳ thi, mức, số tháng, giá, mã, tên) có còn đúng ở màn sau không? Ra bằng cách nào, quay lại có mất không? | Sửa nơi sinh ra số liệu, không sửa chữ |
| **3. Thật** | Dữ liệu nằm ở máy người dùng hay máy chủ? Ai ở trung tâm phải làm gì, họ biết bằng cách nào, bao lâu? Không ai trực thì sao? | Làm cho thật, hoặc nói đúng thực tế; ghi vào Sổ vận hành (mục 4) |
| **4. Xấu trời** | Làm sai, bỏ ngang, F5, đổi máy, hai tab, mạng yếu, hai người cùng lúc, ngoài giờ, sát hạn, hết hạn | Có lối đi tiếp và câu báo nói phải làm gì |
| **5. Mắt người** | 5 giây đầu hiểu gì? Đọc to nghe có giống người nói không? Có câu nào bỏ được? Có chỗ lệch, khoảng trống, chữ bị cắt, khối cao hơn màn? | docs/10, docs/12 |

## 2. Ba mức, chọn theo việc

| Mức | Khi nào | Làm gì | Tốn |
|---|---|---|---|
| **A. Tự hỏi** | Mọi lần đẩy có đổi màn, luồng, chữ | Người làm tự đi hết câu chuyện chứa chỗ vừa đổi bằng `dong-vai.js` (từ cửa vào thật tới xong việc, không mở thẳng màn vừa sửa), trả lời 5 câu, ghi 1 dòng mỗi câu vào báo cáo. Thêm một ca xấu trời | Không mời ai |
| **B. Đóng vai** | Luồng mới, đổi cách bán, đổi đường đi; trước mỗi đợt đưa lên lớn | 1 đến 2 người đóng vai độc lập (Fable, mục 3) trên đúng câu chuyện đó | Mỗi vai một lượt |
| **C. Tổng duyệt** | Trước khi mở bán, hoặc anh yêu cầu | Đủ các câu chuyện mục 5 + kiểm Sổ vận hành + kiểm mọi điểm nối app và web | Mọi vai, gom sửa một lượt |

## 3. Cách đóng vai (mức B, C)

Công cụ: `scripts/dong-vai.js` (hướng dẫn ở đầu file). Mỗi vai là một máy riêng, chung một máy chủ giả chạy code máy chủ thật, nên khách đặt đơn thì nhân viên thấy đơn, trưởng nhóm gửi mã thì thành viên kích hoạt được. Tua được ngày giờ (`_ngay 30`, `_gio 21:30`), tắt mạng, đóng rồi mở lại.

Người đóng vai **không được biết code, tài liệu, lỗi đã biết hay màn vừa sửa**: biết trước thì không còn là người lạ. Chỉ đưa: là ai, cần gì, có gì trong tay, địa chỉ mở đầu. Mẫu lời giao:

> Bạn là [ai, tuổi, hoàn cảnh, máy]. Bạn cần [việc ngoài đời, không phải tên tính năng]. Bạn được đưa [link / mã / token]. Chỉ thao tác bằng dong-vai.js và xem ảnh màn; không đọc code, docs. Làm như người thật: đọc lướt, bấm thứ thấy trước, bực thì bỏ. Làm cho xong việc, rồi làm thêm: một lần chọn sai và quay lại, một lần bỏ ngang rồi mở lại, một lần hỏi trợ giúp.
> Vừa đi vừa ghi **sổ đối chiếu**: thứ mình đã nói hoặc đã chọn, và mỗi con số, tên, lời hứa thấy trên màn. Màn sau khác màn trước là lỗi.
> Mỗi màn tự hỏi: mình tới đây làm gì, màn này giúp gì, bỏ đi có mất gì. Nhớ cả chuyện ngoài màn hình: đã chuyển tiền thì ai biết, bao lâu, không thấy gì thì hỏi ai.
> Trả về: có xong việc không, chỗ nào muốn bỏ đi, có trả tiền / dùng tiếp không và vì sao; rồi tối đa 12 chỗ không ổn, nặng trước: màn, thấy gì, vì sao ngoài đời không ổn, nên làm gì (kể cả bỏ hẳn), số ảnh. Không khen. Không báo chuyện chưa tự thấy.

Người điều hành gộp kết quả, bỏ trùng, **tự đi lại từng chỗ để xác nhận** rồi mới sửa.

## 4. Sổ vận hành: mỗi lời hứa phải có người làm

Mỗi câu app, web nói với khách mà cần việc ngoài màn hình phải có đủ một dòng ở đây. Thiếu người làm, thiếu cách biết tin hay chưa có giờ thì hoặc bổ sung, hoặc bỏ câu hứa. Sửa màn nào có lời hứa thì sửa dòng tương ứng.

<!-- SO-VAN-HANH -->

## 5. Các câu chuyện

<!-- CAU-CHUYEN -->

## 6. Tự sửa tới đâu

- **Sửa luôn, báo sau:** sai mạch, kẹt lối, câu sai, câu thừa, màn vô ích, thiếu trạng thái, thiếu nút, thiếu bước báo cho nhân viên mà không tốn tiền.
- **Đề xuất, chờ anh:** tốn tiền, gửi tin cho khách, xóa dữ liệu thật, đổi công thức giá, đổi điều anh đã chốt (ghi rõ anh chốt khi nào).
- Một chỗ sai là ví dụ của một loại sai: tìm hết chỗ cùng loại ở app, admin, Cổng Mentor, web rồi mới coi là xong.
- Máy kiểm được thì viết thành bài kiểm (`logic-test.js` cho số và lối đi, `cuon-test.js` cho khối cao, `cau-chu-test.js` cho câu chữ, `audit-test.js` cho lỗi từng sửa). Lần sau không tốn người đóng vai cho lỗi đó nữa.
- Anh bắt được lỗi mà quy trình bỏ sót thì thêm một dòng vào mục 7: loại lỗi, câu hỏi nào đáng lẽ phải bắt, vì sao trượt, đã sửa quy trình thế nào.

## 7. Bài thử của chính quy trình này

<!-- BAI-THU -->
