# Luồng Đăng ký thi [app]

Anh đổi cách làm ngày 24/12/2026: app **không bày lịch thi, không cho chọn trường, ngày** (lịch từng nơi đổi liên tục, quét không chính xác). Học viên gửi đủ thông tin cá nhân kèm tuần, tháng muốn thi; trung tâm tìm lịch rồi liên hệ lại. Đừng thêm lại lịch thi cho học viên chọn.

## Đi từ đầu tới cuối
1. Học viên mở Đăng ký thi. **Chưa gửi lần nào thì vào thẳng biểu mẫu** (anh 31/12/2026, bỏ trang giới thiệu có bé và nút Gửi đăng ký thi; đừng thêm lại); đã gửi thì thấy danh sách, trạng thái, nút gửi thêm. Đơn cũ từ máy chủ về muộn: chưa gõ gì thì sang danh sách, đang gõ thì giữ biểu mẫu. Đơn 3 bước: kỳ thi và thời gian, thông tin cá nhân, xem lại và gửi. Đang điền dở thì app giữ nháp trên máy.
2. Đơn vào máy chủ. Admin › Việc cần xử lý › **Đăng ký thi** có số đỏ. Đơn sắp tới tuần muốn thi có nhãn Gấp, nằm trên cùng.
3. Nhân viên gọi hoặc nhắn Zalo, tra lịch ở link nguồn của Đơn vị tổ chức thi. Tìm được thì chọn "Chờ học viên chốt lịch", ghi nơi, ngày, lệ phí.
4. Trang chủ học viên nhắc. Học viên bấm **Đồng ý lịch này**, admin thấy nhãn "Học viên đã đồng ý" và số đỏ tăng lại.
5. Nhân viên bấm "Chép để điền đơn", đăng ký với đơn vị thi, chuyển sang "Đã đăng ký thi". Từ đây học viên không tự sửa, hủy được. Đơn vị cần ảnh giấy tờ thì xin qua Zalo.
6. Có số báo danh, điểm thì điền thêm.

## File
| Việc | File |
|---|---|
| Ba màn học viên (React) | `next/man/thi/` (sửa xong chạy `build.sh`, kiểm `man-react-test.js`) |
| Trạng thái, ngày tuần, gửi máy chủ, nhắc ở Trang chủ, thẻ ở Hồ sơ | `src/js/views/examreg.js` (`A.thi`) |
| Kỳ thi nhận, bậc, bài thi, tên ô (`A.EXAM_REG`); danh bạ cho nhân viên (`A.EXAM_CENTERS`) | `src/js/data/examreg.js` |
| Câu chữ (`er...` trong `UI_TEXT`) | `src/js/data/settings.js` |
| Trang xử lý trong admin | `src/admin/examregs.js` (`A.admPages.examregs`, `A.erAdmin`) |
| Máy chủ (tab Sheet "Dang ky thi") | `scripts/apps-script/thi.gs`, `mentor.gs` rẽ `mentor_thi_...` sang |
| Bài kiểm (~40 giây) | `scripts/dang-ky-thi-test.js` |

## Luật
- **Ai thấy hồ sơ nào (31/12/2026):** Sale chỉ thấy hồ sơ của học viên mình phụ trách, Leader tư vấn thấy cả nhóm và hồ sơ chưa ai phụ trách (`thiLoc` ở `thi.gs`, `locSo` ở `hoc-vien.ts`); xem số giấy tờ, sửa hồ sơ của người khác thì trả `quyen`.
- **Số giấy tờ:** máy chủ chỉ trả 4 số cuối. Số đầy đủ chỉ lấy bằng `idno` kèm tài khoản quản trị. Gửi xong máy học viên không giữ số đầy đủ. Tin Zalo không kèm số giấy tờ. Trong Sheet, số nằm ở cột dữ liệu: ai mở được Sheet thì đọc được, nên chỉ chia sẻ Sheet cho người xử lý.
- **Giữ 12 tháng** kể từ lần cập nhật cuối rồi tự xóa (`THI_KEEP`). Đổi số này thì đổi chính sách bảo mật trên web (`src/noi-dung.json`, `policies`). Học viên tự xóa được đơn đã hủy hoặc đã có điểm.
- **Mỗi kỳ thi một đơn đang mở** cho mỗi tài khoản. Máy chủ từ chối đơn thứ hai (`open`).
- **Không đè nhau:** `set`, `ok` gửi kèm `upd`; bản đã đổi thì máy chủ trả `new` và bản mới. Đổi nơi, ngày, giờ, lệ phí thì phải hỏi lại học viên (`o.ok` về 0).
- Học viên đổi tuần, nơi thi, lời dặn khi đang chờ chốt lịch thì đơn về "Đã nhận thông tin", bỏ dấu đồng ý.
- Xem hay chép số giấy tờ đầy đủ thì phải ghi tên, máy chủ giữ 20 lần xem gần nhất (`o.xem`).
- **Số đỏ** đếm: đơn mới, đơn học viên đã đồng ý lịch, đơn đang tìm lịch mà Gấp.
- **Tuần:** 1 đến 7, 8 đến 14, 15 đến 21, 22 đến cuối tháng. Tuần đã qua tự ẩn.
- **Tài khoản quản trị** không có đăng ký sẵn, gửi thật lên máy chủ kèm `demo=1`, admin hiện nhãn Mẫu (anh 24/12/2026: tự test từ đầu tới cuối). Bước 2 có nút Điền thông tin mẫu. Thử xong thì Hủy rồi Xóa hẳn; đã sang "Đã đăng ký thi" thì xóa trong admin (nút thùng rác). Trong Sheet, tên có chữ (mẫu). **Bản học thử** thì đăng ký chỉ là mẫu, không gửi đi. Khách thì phải đăng nhập.
- **Không hứa** còn chỗ, giữ chỗ hay gọi lại trong bao lâu (giờ làm việc của tư vấn viên chưa chốt).
- Ô nào kỳ thi nào cần: APTIS theo đơn ở aptistests.vn; VSTEP theo phiếu của Học viện Chính trị quốc gia và ĐH Quốc tế Hồng Bàng (có thêm nơi sinh, dân tộc). Mỗi trường VSTEP có phiếu riêng, trường nào hỏi thêm thì nhân viên hỏi học viên.
- TOEIC chưa nhận. Muốn nhận thì thêm một dòng trong Đơn đăng ký thi (admin) và sửa `A.examRegFor`.
- Đơn lưu kiểu cũ (trước 24/12/2026, chỉ nằm trên máy) vẫn mở được, trạng thái cũ tự đổi sang bộ mới, ảnh giấy tờ bị bỏ.
