# 14. Quy trình audit vận hành: chạy đúng nhưng ngoài đời có dùng được không

Lập 22/12/2026. Anh: *"đủ để nhận ra app vận hành thật sẽ không ổn, đề xuất và tự sửa chữa nâng cấp, chứ anh cứ bắt mấy cái lỗi vớ vẩn"*. Bài kiểm tự động chỉ trả lời "nút có chạy không". Quy trình này trả lời "người thật có xong việc của họ không". Tài liệu 09 lo thành phần nổi, che chữ; tài liệu này lo cả câu chuyện.

## 1. Năm câu hỏi (mỗi màn, mỗi bước)

| | Hỏi | Không đạt thì |
|---|---|---|
| **1. Việc** | Người này tới đây để làm gì? Sau màn này họ biết thêm hay làm được gì? Bỏ màn này đi thì mất gì? | Không ai mất gì thì **bỏ**, đừng làm đẹp thêm |
| **2. Mạch** | Thứ họ đã nói, đã chọn (kỳ thi, mức, số tháng, giá, mã, tên) có còn đúng ở màn sau không? Ra bằng cách nào, quay lại có mất không? | Sửa nơi sinh ra số liệu, không sửa chữ |
| **3. Thật** | Dữ liệu nằm ở máy người dùng hay máy chủ? Ai ở trung tâm phải làm gì, họ biết bằng cách nào, bao lâu? Không ai trực thì sao? | Làm cho thật, hoặc nói đúng thực tế; ghi vào Sổ vận hành (mục 5) |
| **4. Xấu trời** | Làm sai, bỏ ngang, F5, đổi máy, hai tab, mạng yếu, hai người cùng lúc, ngoài giờ, sát hạn, hết hạn | Có lối đi tiếp và câu báo nói phải làm gì |
| **5. Mắt người** | 5 giây đầu hiểu gì? Đọc to nghe có giống người nói không? Có câu nào bỏ được? Có chỗ lệch, khoảng trống, chữ bị cắt, khối cao hơn màn? | docs/10, docs/12 |

## 2. Ba mức, chọn theo việc

| Mức | Khi nào | Làm gì | Tốn |
|---|---|---|---|
| **A. Tự hỏi** | Mọi lần đẩy có đổi màn, luồng, chữ | Người làm tự đi hết câu chuyện chứa chỗ vừa đổi bằng `dong-vai.js` (từ cửa vào thật tới xong việc, không mở thẳng màn vừa sửa), trả lời 5 câu, ghi 1 dòng mỗi câu vào báo cáo. Thêm một ca xấu trời | Không mời ai |
| **B. Đóng vai, hội đồng** (mục 9: chạy ca mẫu trước rồi mới mời người) | Luồng mới, đổi cách bán, đổi đường đi; trước mỗi đợt đưa lên lớn | 1 đến 2 người đóng vai độc lập (Fable, mục 3) trên đúng câu chuyện đó | Mỗi vai một lượt |
| **C. Tổng duyệt** | Trước khi mở bán, hoặc anh yêu cầu | Đủ các câu chuyện mục 6 + kiểm Sổ vận hành + kiểm mọi điểm nối app và web | Mọi vai, gom sửa một lượt |

## 3. Cách đóng vai (mức B, C)

Công cụ: `scripts/dong-vai.js` (hướng dẫn ở đầu file). Mỗi vai là một máy riêng, chung một máy chủ giả chạy code máy chủ thật, nên khách đặt đơn thì nhân viên thấy đơn, trưởng nhóm gửi mã thì thành viên kích hoạt được. Tua được ngày giờ (`_ngay 30`, `_gio 21:30`), tắt mạng, đóng rồi mở lại.

Người đóng vai **không được biết code, tài liệu, lỗi đã biết hay màn vừa sửa**: biết trước thì không còn là người lạ. Chỉ đưa: là ai, cần gì, có gì trong tay, địa chỉ mở đầu. Mẫu lời giao:

> Bạn là [ai, tuổi, hoàn cảnh, máy]. Bạn cần [việc ngoài đời, không phải tên tính năng]. Bạn được đưa [link / mã / token]. Chỉ thao tác bằng dong-vai.js và xem ảnh màn; không đọc code, docs. Làm như người thật: đọc lướt, bấm thứ thấy trước, bực thì bỏ. Làm cho xong việc, rồi làm thêm: một lần chọn sai và quay lại, một lần bỏ ngang rồi mở lại, một lần hỏi trợ giúp.
> Vừa đi vừa ghi **sổ đối chiếu**: thứ mình đã nói hoặc đã chọn, và mỗi con số, tên, lời hứa thấy trên màn. Màn sau khác màn trước là lỗi.
> Mỗi màn tự hỏi: mình tới đây làm gì, màn này giúp gì, bỏ đi có mất gì. Nhớ cả chuyện ngoài màn hình: đã chuyển tiền thì ai biết, bao lâu, không thấy gì thì hỏi ai.
> Trả về: có xong việc không, chỗ nào muốn bỏ đi, có trả tiền / dùng tiếp không và vì sao; rồi tối đa 12 chỗ không ổn, nặng trước: màn, thấy gì, vì sao ngoài đời không ổn, nên làm gì (kể cả bỏ hẳn), số ảnh. Không khen. Không báo chuyện chưa tự thấy.

Người điều hành gộp kết quả, bỏ trùng, **tự đi lại từng chỗ để xác nhận** rồi mới sửa.

## 4. Soi bố cục và ấn tượng (bắt buộc ở mức B, C; mọi màn học viên, khách, web)

Vì sao có bước này: tối 22/12/2026 anh mở màn chọn lộ trình, thấy ngay "7 tuần" trước khi chọn gì, chỗ chọn thì nằm ở góc. Đợt audit trước đó báo đạt. Người đóng vai vẫn làm xong việc dù bố cục dở, nên không báo; người duyệt được đưa code và lời giải thích, nên hiểu sẵn màn hình; không ai chấm ấn tượng.

1. **Máy đo:** `node scripts/bo-cuc.js` (khách, 5 loại học viên, admin, Mentor; `WEB=` thì soi cả web; 3 cỡ màn). Máy tự đi hết link, bấm thử từng bộ lựa chọn rồi báo: kết quả nằm trên chỗ chọn, chỗ chọn nằm ở góc, bấm mà không thấy gì đổi. Bản gọn `bo-cuc-test.js` chạy trong smoke.
2. **Người chấm mù:** chụp bằng `ANH=/tmp/bc CHICHUP=1 node scripts/bo-cuc.js`, đưa Fable **chỉ ảnh**, không code, không tên tính năng, không nói màn vừa sửa. Mỗi màn trả lời trong 3 giây đầu: đây là trang gì, mắt rơi vào đâu trước, phải bấm gì. Rồi chấm hai điểm riêng trên 10: **rõ việc** và **ấn tượng**, xếp từ tệ nhất.
3. **So với chủ ý:** người làm viết trước một dòng "màn này muốn người ta thấy gì đầu tiên". Khác câu người chấm trả lời là lỗi, dù mọi nút đều chạy.
4. **Ngưỡng:** màn học viên, khách, web dưới 6 điểm ở một trong hai thì chưa được báo đạt. Admin và Cổng Mentor chỉ chấm rõ việc.
5. **Khung và khuôn** (docs/10 mục 66, anh 30/12/2026): `node scripts/can-doi-test.js` bắt khối lệch trục, nhãn xa nút, thẻ rỗng ruột, trộn canh lề. Người chấm nhìn thêm hai điều máy không thấy: khối cùng cấp có cùng khuôn không, ý viết chung có đúng với từng lựa chọn không.
6. Phần nào giao cho thread khác thì vẫn chụp và chấm, rồi gửi lỗi cho thread đó. Không ghi "ngoài phạm vi".

## 5. Sổ vận hành: mỗi lời hứa phải có người làm

Mỗi câu app, web nói với khách mà cần việc ngoài màn hình phải có đủ một dòng ở đây. Thiếu người làm, thiếu cách biết tin hay chưa có giờ thì hoặc bổ sung, hoặc bỏ câu hứa. Sửa màn nào có lời hứa thì sửa dòng tương ứng.

| Khách, học viên được hứa | Ai làm | Biết tin bằng cách nào | Hiện trạng 22/12/2026 |
|---|---|---|---|
| "Trung tâm xác nhận trong giờ làm việc, xong là app tự mở khóa" (chuyển khoản) | Người trực đơn: đối chiếu sao kê, bấm Đã nhận tiền ở admin › Đơn chuyển khoản | Tự mở trang (tự tải lại 30 giây). **Chưa có tin báo tới điện thoại** | Chạy được. Thiếu số tài khoản nhận tiền, chưa phân người trực, chưa ghi giờ |
| "Tư vấn viên trả lời qua Zalo" (mọi nút tư vấn) | Người giữ Zalo trung tâm | Zalo báo. Khách bấm gửi thì tin mới tới | Chạy được. Chưa phân người trả lời buổi tối |
| "Mentor trả lời {ngày giờ}" (câu hỏi gửi trước) | Mentor có ca gần nhất | Cổng Mentor › Tổng quan. Không có tin báo | Chạy được. Phụ thuộc Mentor mở cổng đúng ca |
| Bài nộp được chấm | Giáo viên giao bài | Admin, Cổng Mentor đếm bài chưa chấm | Chạy được. Đã bỏ câu hứa số ngày |
| Quên mật khẩu thì nhắn trung tâm | Nhân viên có tài khoản quản trị: admin › Học viên, mở tài khoản, Cấp mật khẩu tạm, gửi mật khẩu tạm 6 số **vào đúng Zalo của số đó** | Zalo | Chạy được |
| Suất tài trợ: hỏi câu lạc bộ hoặc trung tâm | Trưởng nhóm, nhân viên | Zalo | admin › Quản lý tài trợ. Văn Hiến, Văn Lang là trường demo, xóa trước khi bán; ITTs dùng thật, giữ lại, đổi mã trước khi bán |
| Sửa nội dung trong admin thì học viên thấy | Bấm Xuất bản, tải file, **dev thay file rồi đẩy** | Không tự động | Chưa ổn: nhân viên không tự đưa lên được (docs/04) |

Trang admin › Sẵn sàng mở bán tự kiểm phần máy kiểm được và hỏi phần cần người trả lời.

## 6. Các câu chuyện

Mỗi câu chuyện đi trọn, kể cả đoạn ở web và đoạn chờ người khác. Cột cuối là chỗ hay hỏng, phải cố tình làm thử.

| # | Người | Từ đâu tới đâu | Làm hỏng thử |
|---|---|---|---|
| 1 | Sinh viên cần chứng chỉ để tốt nghiệp, chưa biết app | Web → app → tư vấn → tạo tài khoản → chuyển khoản → được mở khóa → học bài đầu | Chọn sai mức rồi sửa; đặt đơn ở laptop, học trên điện thoại; chuyển tiền lúc 22:00 |
| 2 | Người học 6 tuần | Ngày 1, 3, 10, nghỉ 12 ngày, quay lại, thi thử, chấm, hỏi Mentor | Học muộn, đổi ngày thi, mất mạng giữa bài, hai máy cùng học |
| 3 | Người sắp và đã hết hạn | Còn 14 ngày → hết hạn → gia hạn | Gia hạn sau khi hết hạn; hết hạn trước ngày thi |
| 4 | Trưởng nhóm và thành viên câu lạc bộ | Nhận quyền → lấy mã → gửi → thành viên kích hoạt → đổi máy → thu hồi | Gõ nhầm số người khác, dùng mã hai lần, quên mật khẩu |
| 5 | Nhân viên nhận tiền | Mở admin → đơn → đối chiếu → xác nhận, cấp mật khẩu tạm | Thiếu tiền, sai nội dung, hủy nhầm, hai người cùng bấm |
| 6 | Mentor | Mở cổng → câu hỏi chờ → vào ca → trả lời, giao và chấm bài | Hai Mentor cùng nhận, học viên bỏ hàng, mất mạng giữa bài học |
| 7 | Người soạn nội dung | Sửa một câu → lưu → xem trước → xuất bản | F5 giữa chừng, hai người cùng sửa |
| 8 | Người chỉ học TOEIC hoặc APTIS | Như 1 và 2 | Kỳ thi chưa đủ bài, không có thi thử |

## 7. Tự sửa tới đâu

- **Sửa luôn, báo sau:** sai mạch, kẹt lối, câu sai, câu thừa, màn vô ích, thiếu trạng thái, thiếu nút, thiếu bước báo cho nhân viên mà không tốn tiền.
- **Đề xuất, chờ anh:** tốn tiền, gửi tin cho khách, xóa dữ liệu thật, đổi công thức giá, đổi điều anh đã chốt (ghi rõ anh chốt khi nào).
- Một chỗ sai là ví dụ của một loại sai: tìm hết chỗ cùng loại ở app, admin, Cổng Mentor, web rồi mới coi là xong.
- Máy kiểm được thì viết thành bài kiểm (`logic-test.js` cho số và lối đi, `cuon-test.js` cho khối cao, `cau-chu-test.js` cho câu chữ, `audit-test.js` cho lỗi từng sửa). Lần sau không tốn người đóng vai cho lỗi đó nữa.
- Anh bắt được lỗi mà quy trình bỏ sót thì thêm ca mẫu (mục 9) và một dòng vào mục 8: loại lỗi, câu hỏi nào đáng lẽ phải bắt, vì sao trượt, đã sửa quy trình thế nào.

## 8. Bài thử của chính quy trình này

Chấm quy trình bằng chính những góp ý của anh ngày 22/12: người đóng vai không biết trước, có tự bắt được không.

| Loại lỗi anh bắt | Vòng 1 | Vì sao trượt, đã sửa quy trình thế nào |
|---|---|---|
| Bấm từ web sang app rơi vào chỗ không liên quan | Trượt | Lời giao bắt đầu thẳng ở app. Nay câu chuyện 1 phải bắt đầu từ web |
| Khối đứng yên cao hơn màn hình, đọc không hết | Trượt | Máy đóng vai có màn cao. Nay `cuon-test.js` lo, đóng vai dùng màn thấp 720 |
| Màn khách không gây ấn tượng, nhiều chữ | Trượt | Không ai hỏi. Nay câu hỏi 5 bắt ghi "5 giây đầu hiểu gì, có muốn ở lại không" |
| Kết quả nằm trên chỗ chọn, chỗ chọn nằm ở góc, cả màn không ấn tượng | Trượt cả vòng 1 và 2 | Không ai so chủ ý với 3 giây đầu. Nay có mục 4: máy đo và người chấm chỉ nhìn ảnh |
| Vào tư vấn rồi không có lối ra | Trượt | Nay mỗi màn bắt buộc thử rời đi một lần |
| Số tháng, giá, số bài ở hai màn khác nhau | Bắt được | Nhờ sổ đối chiếu |
| Nút, tính năng không giúp gì | Bắt được một phần | Câu "bỏ đi có mất gì" phải trả lời cho từng màn |
| Số giờ, số ngày sai ở màn tư vấn của người đang học dở (28/12) | Trượt | Bộ quét và ảnh đưa hội đồng đều là người chưa học bài nào. Nay ca mẫu phủ từng tình trạng người dùng, mục 9 |

Vòng 2 bắt được những chỗ mà bộ kiểm tự động không thấy: đổi máy là mất khóa đã mua, nhân viên nhập đúng mật khẩu vẫn không vào được mục đơn, lộ trình khuyên tăng giờ học nhưng tăng rồi vẫn không kịp, luyện Nói xong không nghe lại được, bấm Lưu trong admin làm 12 câu chữ khác tự đổi. Người duyệt đọc mã sau đó bắt thêm 6 lỗi nặng ở phần đổi máy vừa làm: **tính năng mới dính tới tài khoản, tiền thì luôn cần cả người đóng vai lẫn người đọc mã.**

## 9. Hội đồng: soi đúng người trước, mời chuyên gia sau

Anh, 28/12/2026: *"em cần sắp xếp và nghiên cứu lại logic hội đồng chuyên gia, audit luôn gặp vấn đề"*. Phần tư vấn vừa quét 15.072 tổ hợp, nhiều chuyên gia báo đạt, anh mở một màn là thấy số sai.

**Vì sao sót (ba nguyên nhân đã thấy):**
- Không ai đưa hội đồng màn của người đang học dở. Thử lại: đưa đúng ảnh anh chụp cho hai người duyệt mới, lời giao cũ hay mới đều thấy các số sai. Mới thử một ảnh, nhưng đủ để thấy thêm chuyên gia mà không đưa đúng màn thì vô ích.
- Bộ quét chỉ hỏi app có khớp với chính nó. Không có đáp án viết riêng nên lời khuyên sai mà nhất quán vẫn xanh.
- Bài đo khung mở màn lúc chưa chọn gì, nên thẻ kết quả ba chặng lòi ô ra ngoài mà không ai thấy.

**Ba bước:**

1. **Kể người, viết đáp án trước.** Dòng đầu chốt màn này giúp người ta quyết định gì, lấy lời anh. Mỗi tình trạng người dùng ít nhất một ca (tư vấn: web, khách, chưa có khóa, có khóa chưa học, học ít, học nhiều, hết hạn), kèm điều phải nói, điều không được nói. Người viết phần lời chỉ nhận số bài, giờ, giá và lời anh, không xem app trả lời gì. Phần số do máy cộng riêng, không gọi hàm tính của app.
2. **Máy chạy hết ca, chụp màn từng ca** ở trạng thái đã chọn xong, có ca nội dung dài nhất, cả điện thoại. Ca không chạy được tính là trượt. Con số máy bắt sai thì sửa xong mới mời người, khỏi tốn chuyên gia cho việc máy làm được.
3. **Một người duyệt đúng nghề** (giáo vụ, kế toán, Mentor... tùy màn), nhận ảnh các ca ở bước 2, không nhận ảnh người làm tự chọn. Trả lời từng ca: *người này ngồi trước mặt thì mình nói gì, app nói gì*; rồi *ai nghe theo lời này thì thiệt* và nộp ít nhất một ca mới. Màn chưa có ca mẫu, hoặc có khối con số mới, thì thêm một người chỉ đọc số: bảng mọi con số trên màn, nó là gì, cộng lại có khớp không.

**Luật:**
- Không ai được viết "đạt" trống không. Báo cáo ghi ba phần: đã soi ca nào, sai gì, tình trạng nào chưa soi.
- Không nói với người duyệt "đã quét bao nhiêu tổ hợp", "đợt trước đạt", hay mình vừa sửa gì.
- Không thêm người cho chắc. Thêm ca trước, thêm người sau.
- Anh bắt được lỗi nào thì viết thành ca mẫu trước khi sửa, rồi rà các tình trạng khác có cùng lỗi không.
- Không bắt anh chờ: gửi bản xem được ngay, kèm một dòng ca nào còn sai hay chưa soi. Không gọi đó là "xong".

**Đáp án đếm ngày trên lịch thật** (`demNgay` ở `ca-mau-test.js`: nghỉ Chủ nhật, hôm sát ngày thi ôn nhẹ không tính; cùng luật 23/12/2026 của app nhưng viết riêng), không nhân 6/7: còn 11 ngày thì tùy thứ trong tuần là 8 hoặc 9 buổi (01/01/2027).

**Bộ ca đang có:** tư vấn chọn khóa, 20 ca, `node scripts/ca-mau-test.js` (~25 giây; `CHU=1 ANH=/tmp/ca` để in lời khuyên, điều người duyệt phải đọc và chụp màn). Lần chạy đầu 28/12/2026: 4 ca máy qua, 14 ca sai; khung tư vấn mới (tối cùng ngày): qua hết, đã nằm trong smoke-test.

**Chưa có ca:** màn thật của web và khách (mới so lời khuyên với lúc đã đăng nhập), đang học APTIS hoặc TOEIC, có khóa kỳ thi này hỏi kỳ thi khác, đang học nhịp Nhanh hoặc Cấp tốc, trình độ lấy từ bài kiểm tra, đã có Mentor.
