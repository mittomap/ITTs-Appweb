# Ai thấy gì (23/12/2026)

Anh, 23/12/2026: "thấy gì, ko thấy gì, thêm gì, bỏ gì cũng phải cân nhắc kỹ cho logic". Hội đồng ba chuyên gia (trải nghiệm, tư vấn tuyển sinh, người đóng vai học viên) rà 14 loại học viên (nay bài kiểm có 20) rồi chốt bảng này.

**Mã:** `src/js/loai-hv.js`. Hỏi "người này có nên thấy khối X không" thì gọi `A.hien('<khối>')`. **Không tự xét `c.owned`**: `c.owned` vẫn đúng khi khóa đã hết hạn. Xét còn học được thì dùng `A.courseAccess(id) === 'on'`.
**Kiểm:** `node scripts/loai-hv-test.js [loại]` (smoke-test tự gọi). `ANH=/tmp/thu-muc` thì chụp luôn ảnh.

## Bốn loại (`A.loaiHV()`)

> **TOEIC đang ẩn từ 30/12/2026:** các dòng nhắc TOEIC dưới đây chỉ đúng khi mở lại, hoặc khi đăng nhập bằng tài khoản quản trị (`A.examOff`, docs/luong/hoc-toeic.md).

| Loại | Là ai | Tới app để làm gì |
|---|---|---|
| `khach` | Chưa đăng nhập | Xem app có gì, tư vấn, học thử |
| `moi` | Có tài khoản, chưa mua khóa nào (kể cả chỉ có Mentor, chỉ có module, đơn đang chờ) | Học thử, chọn lộ trình |
| `het` | Mọi khóa đã hết hạn | Gia hạn, xem lại phần đã học |
| `hoc` | Còn ít nhất một khóa còn hạn | Học tiếp |

## Bảng khối

| Khối | moi | het | hoc |
|---|---|---|---|
| Nút chính đầu Trang chủ | Chọn lộ trình (đơn đang chờ: học thử) | Gia hạn | Học tiếp |
| Khối học thử ở Trang chủ | Có | "Bạn vẫn làm được" | Ẩn |
| Hàng Khóa học của bạn (trang Khóa học) | Chỉ khi đã học thử hoặc đã tư vấn: khóa đó, tiêu đề Khóa bạn đang xem | Có, nhãn Đã hết hạn | Mọi khóa đang có |
| Lộ trình đến ngày thi (thẻ, mục menu) | Ẩn | Ẩn | Có |
| Trang `#/lo-trinh` gõ thẳng | Nói cần có khóa, nút Chọn lộ trình | Nút Gia hạn | Lịch từng ngày |
| Tiến độ, Sổ câu sai trong menu | Có sau khi làm bài đầu tiên | Có | Có |
| Tab kỳ thi ở Luyện tập, Thi thử (từ hai kỳ thi mới có) | Mọi kỳ thi đang mở | Theo khóa đã mua | Theo khóa đã mua: VSTEP hay APTIS thì cả hai kho, chỉ TOEIC thì không có tab |
| Module ở Trang chủ | Hàng gọn, không ghi giá | Hàng gọn | 3 thẻ làm thử ngay |
| Nút Mua thêm | Ẩn | Ẩn, chỉ có Gia hạn | Có |
| Ô Mentor, Module ghi "Chưa mua" | Ẩn | Ẩn | Ẩn |
| Đăng ký thi (chỉ có VSTEP, APTIS) | Ẩn khi đã chọn TOEIC | Theo khóa đã mua | Ẩn khi chỉ học TOEIC |

## Mua kèm: Mentor, module (24/12/2026)

Khung chọn demo bấm ra được mọi tổ hợp khóa, Mentor, module. Bảng này áp cho cả học viên thật.

| Chỗ | Có Mentor | Chưa có Mentor |
|---|---|---|
| Trang chủ, thẻ Hỏi Mentor | Giờ trực, nhắn câu hỏi | Hỏi thử 1 câu miễn phí |
| Hồ sơ, thẻ tài khoản | Thẻ Mentor theo ngày, tháng | Ẩn |
| Trang Hỏi Mentor | Phòng Mentor, gói đang có, Mua thêm | Hỏi thử 1 câu, Chọn gói Mentor |

| Chỗ | Chưa có module | Có một phần | Đủ 6 |
|---|---|---|---|
| Trang chủ (còn khóa) | 3 thẻ làm thử | Chỉ thẻ module chưa có | Ẩn |
| Trang chủ (hết hạn) | Hàng gọn | Hàng gọn | Ẩn |
| Trang Module, Mua thêm | Giá, mức giảm | Đã mua và nút Mua cho phần còn lại | "Bạn đã có đủ module" (chỉ đếm module đang mở, `A.modBan`), không nhắc giá |
| Hồ sơ | Ẩn | Đã sở hữu n | Đã sở hữu 6 |

Chưa có khóa mà có Mentor: vẫn là loại `moi`, dùng Mentor được. Hết hạn khóa mà có module: module tạm khóa.

## Luật kèm theo

- Kỳ thi còn hạn đứng trước kỳ thi đã hết hạn (`A.xepKy`), gói còn hạn đứng trước gói đã hết.
- Danh sách đề của người chưa có khóa còn hạn: đề làm được đứng trước đề khóa.
- Một gói hết, một gói còn: ô gói đã hết có nút Gia hạn ngay tại ô.
- "Gia hạn", "đã hết hạn" chỉ nói với người từng mua khóa.
- Số bài thử của module lấy từ `A.modTryN(M)`, không đọc thẳng `M.trial` (Luyện gõ, Nghe chép có 3 mức).
- Chưa mua mà đã chọn kỳ thi khi tư vấn thì Trang chủ nói theo kỳ thi đó (`A.kyDaChon`).
- Thêm khối mới: hỏi đủ bốn loại, thêm vào `BANG` trong `loai-hv.js`, vào bảng trên và vào `loai-hv-test.js`.
