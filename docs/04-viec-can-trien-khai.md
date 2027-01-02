# Việc dev còn phải triển khai

Sắp theo mức ưu tiên. **P0** = bắt buộc trước khi cho học viên thật dùng. **P1** = cần cho vận hành thương mại. **P2** = nâng chất lượng. **P3** = mở rộng.
Cột "Chỗ gắn" chỉ file trong bản demo đang giữ phần việc tương ứng, để thay bằng API mà không phải đổi giao diện.

- **Biểu đồ ở Tiến độ đang dùng số mẫu** (31/12/2026): chờ Team academic soạn cấu trúc dữ liệu, rồi thay `A.tienDo.bieuDo` (docs/luong/nen-chung.md, mục Biểu đồ Tiến độ). Phải xong trước khi mở bán.

## Mục lục
- [Việc phải làm trước khi mở bán](#việc-phải-làm-trước-khi-mở-bán)
- [Khung chương trình còn thiếu, phải đắp vào](#khung-chương-trình-còn-thiếu-phải-đắp-vào)
- [P0: Nền tảng bắt buộc](#p0-nền-tảng-bắt-buộc)
- [P1: Vận hành thương mại](#p1-vận-hành-thương-mại)
- [P2: Chất lượng học và thi](#p2-chất-lượng-học-và-thi)
- [P3: Mở rộng](#p3-mở-rộng)
- [Gợi ý thứ tự làm](#gợi-ý-thứ-tự-làm)

## Việc phải làm trước khi mở bán
App chưa mở bán (22/12/2026). Việc nào chỉ cần làm trước khi bán thật thì ghi vào danh sách này, không hỏi anh lẻ tẻ; tới lúc mở bán thì đi hết danh sách.

| # | Việc | Ghi chú |
|---|---|---|
| 0 | Bật lại mua trên app: admin › Bán hàng › Thanh toán › Cho học viên tự mua trên app, rồi chạy đồng bộ web | Tạm tắt từ 30/12/2026 (docs/02 mục "Tạm tắt mua trên app"). Trong lúc tắt, 7 trang chính sách và tờ khai Bộ Công Thương vẫn tả cách mua bằng QR trên app. |
| 1 | Tắt mã ITTs giảm 100% | Anh đồng ý giữ để dùng thử (22/12/2026). Mã nằm trong mã nguồn app, ai cũng xem được. Khi có máy chủ, mã giảm giá kiểm ở máy chủ (P1 mục 15a). |
| 2 | Mở lại TOEIC khi đủ bài | TOEIC **đang ẩn** với khách, học viên trên app và web từ 30/12/2026 (anh chốt), tài khoản quản trị vẫn thấy đủ để làm tiếp. Mở lại theo đúng các bước ở docs/luong/hoc-toeic.md › Mở lại. |
| 3 | Điền số tài khoản ngân hàng thật | admin › Bán hàng › Thanh toán (`A.PAYMENT`); mã QR chuyển khoản đọc từ đây. |
| 4 | Chốt giá | admin › Bán hàng › Bảng giá (giá 1 tháng mỗi kỳ thi, mức giảm mỗi tháng thêm, mức giảm tối đa, Early bird). |
| 5 | Giáo viên soát đề do AI soạn | 4 đề Tổng hợp TOEIC, đề thi thử TOEIC số 1, 9 bài TOEIC bé giảng (cả giọng đọc trong video). |
| 5b | Khóa bớt bài học mẫu TOEIC | 9 bài TOEIC đang đặt `free: '1'` (ai cũng học được) để anh xem. Trước khi bán: trang soạn bài, ô Ai được học, chỉ để Bài 1 mở. |
| 6 | Mở admin › Tổng quan › **Sẵn sàng mở bán**, làm hết dòng đỏ rồi bật Đang bán thật | Từ lúc bật, trang quản trị app đăng nhập bằng **tài khoản quản trị**, `admin / 12345` hết dùng. Máy bật phải có sẵn mật khẩu đúng. Xuất bản xong, mở lại trang này và xem dòng **Máy chủ kiểm gói Mentor** đã đạt: từ lúc đó tài khoản không có gói thì không xếp hàng gặp Mentor được, kể cả tài khoản mẫu của đội ngũ (cần thử thì cấp ngày Mentor ở Đơn chuyển khoản). |
| 6b | Chặn dò mật khẩu, dò mã tài trợ, hạn của mật khẩu tạm | Phải chốt với anh trước khi mở bán. Chờ phương án của anh (28/12/2026: không ghi đếm sai vào database). Lúc demo anh đồng ý (31/12/2026) cho mã tài trợ dùng cách nhẹ: sai số điện thoại 10 lần thì mã đó dừng 1 giờ, đếm ở dòng của mã; gõ sai mã phải chờ 0,7 giây. |
| 7 | Phân người: ai xem đơn chuyển khoản, ai giữ Zalo, khung giờ nào | App chưa nhắn tin khi có đơn mới (docs/14 mục 5). Có giờ rồi thì ghi vào chữ "trong giờ làm việc" ở trang chuyển khoản (`coWait`). |
| 8 | Quyết cách báo đơn mới tới điện thoại nhân viên | Đề xuất: bot Telegram gọi từ `order.gs`, không tốn tiền. Cần anh tạo bot và đồng ý. |
| 2b | Đủ bài cho cả ba tốc độ ở mọi chặng | Anh chốt 28/12/2026: lúc code coi như chặng nào cũng đủ Bình thường, Nhanh, Cấp tốc, đủ hết mới bán. Tư vấn vì vậy khuyên cả tốc độ chưa có bài. Trước khi bật Đang bán thật: mọi dòng ở mục [Khung chương trình còn thiếu](#khung-chương-trình-còn-thiếu-phải-đắp-vào) phải đủ; chưa đủ thì không bán. admin › Sẵn sàng mở bán có dòng đỏ tự kiểm. |
| 8b | ĐÃ BỎ 29/12/2026: gói Chấm, chữa đề thi thử 1-1 (10 bài) | Nay chấm chữa bài học theo buổi với Mentor 1-1 hoặc Giáo viên 1-1. Ai mua trước đó thì `gradePacks` vẫn còn trong tài khoản, đơn cũ vẫn mở được. |
| 8c | ĐÃ LÀM 28/12/2026: thay giá tạm | Bảng giá anh tạm duyệt 28/12/2026 đã lên app, admin và web (docs/02 mục "Bảng giá 28/12/2026"), nhãn Giá tạm đã tắt. |
| 8c2 | **Số thật cho tỷ lệ đạt** ở khối Khả năng đạt (form tư vấn) | Số 75% và phần cộng thêm của gói Mentor là số tạm (anh 23/12/2026, chưa có số). Lấy từ kết quả thi của học viên cũ, nhập ở admin › Trang chọn lộ trình › Khả năng đạt rồi tắt Số tạm. Chưa có thì khi bán thật khối tự ẩn %. |
| 8c3 | Tổng số giờ từng chương trình, nhịp khuyên mỗi ngày | Chờ ACA. Nhập ở admin › Soạn › khóa: Tổng số giờ thiết kế, Nhịp chương trình khuyên. |
| 8d0 | Phần Nói VSTEP thi với giám khảo hay thu âm trên máy | Mục Thi thử Nói cho VSTEP đang tả là trả lời với người dạy; ACA xác nhận theo quy chế mới nhất rồi sửa gạch đầu dòng ở admin › Mentor 1-1, Giáo viên 1-1 nếu cần. |
| 8d | Vận hành Mentor 1-1, Giáo viên 1-1 theo buổi (30/12/2026) | App, web chỉ giới thiệu, báo giá, soạn tin Zalo. Tư vấn viên phải: nhận tiền, xếp lịch, ghi số buổi đã học vào Google Sheet của trung tâm. Cần có file Sheet mẫu và người phụ trách trước khi mở bán. |
| 8d2 | **Chính sách đã đăng mà app còn làm tay** (28/12/2026) | Đã có: tối đa 3 thiết bị, ô đồng ý, hợp đồng, nút Đổi, bảo lưu, dừng gói. Còn: (1) hai máy trong 3 thiết bị học cùng lúc chưa chặn, mới là quy định; (2) bảo lưu, đổi gói, tặng thêm khi chưa đạt mục tiêu: nhân viên làm bằng Cấp gói, Thu hồi ở admin › Học viên (30/12/2026), chưa có nút tạm dừng riêng; (3) buổi Mentor 1-1, Giáo viên 1-1 đã học còn ghi ở bảng theo dõi ngoài app, cần thêm chỗ lưu; (4) nhắc trước khi gói từ 3 tháng hết hạn 7 ngày làm việc: app hiện Sắp hết hạn, chưa gửi tin tự động. |
| 8d3 | ĐÃ LÀM 28/12/2026, chốt lại 30/12/2026: Mentor theo ngày, theo tháng cần có gói app | Chưa có gói app còn hạn thì mua app cùng lúc với Mentor, cộng hai giá; Mentor theo tháng không dài hơn gói app; buổi còn dư khi app hết hạn thì gia hạn app là dùng tiếp. Hôm nay chỉ chặn ở giao diện: máy chủ nhận đơn (`order.gs`, bản PostgreSQL) chưa kiểm lại, phải thêm trước khi mở bán. Mentor đang lưu theo tài khoản, chưa tách theo cấp: mua Mentor lúc học TOEIC thì hỏi được cả VSTEP, APTIS. Muốn tách thì `S.mentor` cần thêm trường cấp. |
| 8f | **Mở lại cho Google hiện web** (cùng ngày công khai web, sau khi xong dòng 8c) | Web giới thiệu đang chặn Google tới lúc mở bán (anh chốt 23/12/2026). Quản trị web › Cài đặt › Liên kết và form › Hiện trên Google: bật, rồi Xuất bản. Sau đó gửi lại sitemap (GitHub repo web › Actions › workflow Google, việc `gui-sitemap`), vào Search Console xin lập chỉ mục bốn trang chính. Google hiện lại sau vài ngày tới vài tuần, nên bật sớm nếu cần khách tìm thấy ngay. |
| 8g | **Mở lại cho Google hiện app** (cùng lúc với 8f) | App đang chặn Google (23/12/2026; anh nhắc lại 28/12/2026 khi app lên `app.thetutors.edu.vn`). Vào trang quản trị ở **app.thetutors.edu.vn** › Tổng quan › Sẵn sàng mở bán › Hiện trên Google: bật, rồi Xuất bản. Không phải build lại. Kiểm: mở `/robots.txt` thấy dòng `Sitemap:`, `/hoc-thu/` không còn `noindex`. Sau đó thêm `app.thetutors.edu.vn` vào Google Search Console, gửi `sitemap.xml`. Lúc bật Đang bán thật, admin hỏi mở luôn; bấm Để sau thì Tổng quan còn thẻ nhắc. Hiện chỉ 14 trang khách mở được lên Google: docs/luong/lien-ket-web.md. |
| 9 | Tắt token dùng thử của Cổng Mentor | Admin › Mentor › Tài khoản. |
| 10 | Triển khai lại Apps Script có `order.gs` mới | Vòng chấm 1 (22/12/2026) thêm hành động `said` (học viên báo đã chuyển). Chưa triển khai thì admin › Đơn chuyển khoản ghi mọi đơn là "Mới mở mã QR". Cách triển khai: docs/03 mục Đơn chuyển khoản QR. |
| 11 | Ghi giờ xác nhận đơn thật | Thẻ đơn chờ đang nói "thường trong ngày làm việc" (UI_TEXT `ordWaitSub`, `coSaid`). Chốt khung giờ nhân viên (dòng 7) rồi sửa câu này trong admin cho đúng. |
| 12 | Xóa hai trường demo Văn Hiến, Văn Lang, đổi mã ITTs và tắt nút điền mã nhanh (anh giao 22, 23/12/2026) | admin › Quản lý tài trợ › Cài đặt, xóa từng trường demo; thẻ Chữ trên trang › tắt nút điền mã nhanh, Xuất bản. Mã trưởng nhóm in công khai trên trang nên ai cũng lấy được mã học 6 tháng. **ITTs (Trưởng Phòng Tư vấn, 100 suất) dùng thật: giữ lại**, mở Phòng Tư vấn › Gửi mã đăng nhập › Tạo mã mới (mã cũ hết dùng, nút ITTs tự mất), rồi vào Mã đã phát tìm "Xem thử" thu hồi mã học lúc xem thử, và xóa mã cố định `ITTS.tok` trong `scripts/apps-script/afi-luat.gs` (repo công khai). |
| 12a | Tắt mã giới thiệu ITTs (nhân viên dùng thử 1 tháng, 31/12/2026) khi hết đợt | Admin › Quản lý tài trợ, thẻ Mã giới thiệu, bấm Tắt mã. Mã tự ngừng nhận sau 31/01/2027. Khác đợt ITTs 100 suất của Trưởng Phòng Tư vấn ở dòng 12. |
| 13 | Kiểm lại địa chỉ và mật khẩu các trang quản trị (22/12/2026) | Trang quản trị app, Cổng Mentor, Quản trị web. Không ghi địa chỉ, mật khẩu hay tình trạng vào repo (công khai). Repo web: `docs/bao-mat.md` mục Vận hành. |
| 14 | Chuyển ảnh, file nghe OLMS sang kho riêng | Đã xong phần chép (28/12/2026): ảnh, file nghe của OLMS đã nén, nằm trong `assets/olms/` của repo app (khoảng 0,5 GB). Trang GitHub Pages giới hạn 1 GB và khoảng 100 GB lượt tải mỗi tháng, nên trước khi bán thật cần chuyển sang kho như Vercel Blob hoặc Cloudflare R2, rồi đổi đầu địa chỉ `assets/olms/`. Trước lần đồng bộ sang Vercel: kiểm dung lượng gói Vercel đang dùng chứa được số file này. |
| 14a | VSTEP đổi mã khóa trong database (Vercel) | **Xong ở lần đồng bộ 30/12/2026.** Lúc triển khai, lệnh nạp bài tự đưa 24, 27, 30 bài OLMS sang `vstep-a2ft`, `vstep-b1ft`, `vstep-b2ft`, thêm 36 bài mã `-tc-` vào khóa Bình thường, dọn mã cũ (danh sách `DE_BO` ở `next/lib/may-chu/don-vi.ts`). Bài đã sửa tay trong admin thì để lại, nhật ký triển khai kể tên. Lần sau đổi mã hay bỏ bài khỏi mã nguồn thì thêm mã cũ vào `DE_BO`. |
| 14b | **Chuyển file nghe, ảnh của ĐỀ sang kho riêng (Vercel)** | Anh dặn nhắc (28/12/2026). Đề Luyện tập, Thi thử đang phát thẳng từ OLMS: file nặng gấp 3 đến 4 lần bản nén, OLMS nghẽn thì học viên mất tiếng. Làm khi lên Vercel hoặc trước khi mở bán: tải, nén, đưa lên kho, rồi đổi một ô `UI_TEXT.deGoc` (admin › Chữ giao diện). Vercel Blob gói miễn phí chỉ có 1 GB lưu và 10 GB tải ra mỗi tháng, đông học viên thì phải trả phí hoặc dùng Cloudflare R2. |
| 14c | Đề VSTEP A2 | OLMS chưa có (docs/06 mục OLMS còn thiếu). APTIS Core và Đọc Part 4 app đã có từ Drive 29/12/2026, nên nhập lên OLMS để hai bên giống nhau. Nhờ học thuật nhập trên OLMS. |
| 14d | Mở lại đề TOEIC | Đang tạm khóa (`RULES.deTam`). Giáo viên soát xong thì mở. |
| 14e | Gói đề (`dist/de-*.js`) nay chở 100 đề thi thử, nén còn khoảng 1,5 MB (trước 0,3 MB), tải ngầm sau khi app hiện. Mạng 3G mở thẳng Luyện tập, Thi thử phải chờ khoảng 7 giây | Khi chuyển đề sang database: tải theo kỳ thi, theo từng đề |
| 14g | 3 khóa APTIS Cấp tốc vào database | **Xong ở lần đồng bộ 30/12/2026**, 16 bài nháp cũ của `aptis-b1ct` tự dọn cùng lúc (`DE_BO`). |
| 14h | Dời database về Singapore | Database Neon đang ở Mỹ. Máy chủ app đã chuyển sang chạy cạnh database (30/12/2026) nên mỗi lần gọi chỉ còn một chuyến Việt Nam sang Mỹ, khoảng 0,25 giây. Dời hẳn về Singapore thì bớt nốt phần đó: tạo database mới vùng `sin1`, chép dữ liệu, đổi biến môi trường, đổi `regions` ở `next/vercel.json`. Nên làm trước khi mở bán, lúc dữ liệu còn ít. Chờ anh chốt. |
| 15 | Quy định trả góp | Có rồi thì nhập vào admin › Thư viện kiến thức trợ lý để bé trả lời học viên. |
| 16 | Thử ghi âm trên iPhone thật | Máy kiểm tự động chỉ giả lập được. |

## Khung chương trình còn thiếu, phải đắp vào
Anh dặn 28/12/2026: "nhớ lưu lại chỗ này để khi có đủ khung chương trình thì đắp thông tin vào cho đủ".

- Có khung thật của tốc độ nào thì điền ở admin › Soạn bài học (`#/soan/khoa-hoc`), bảng **Chương trình theo tốc độ**: bấm ô, nhập danh sách bài, tổng số giờ, bật Cho học viên chọn, xuất bản. Tư vấn, giá gợi ý, web tự tính lại, không sửa code.
- Ô còn tạm có nhãn "Số tạm" ngay trên bảng đó. Hàm liệt kê: `A.paceTable` (`goal-calc.js`).
- Cách ra số tạm: số bài bằng 67% (Nhanh), 44% (Cấp tốc) số bài bản Bình thường (`GOAL.paceTam`, sửa ở admin › Trang chọn lộ trình); giờ mỗi bài lấy theo tốc độ gần nhất đã có. Tỷ lệ suy từ APTIS đang có (Nhanh 24 bài, Bình thường 36 bài).
- "Số bài nhân giờ chung": chưa có tổng giờ riêng nên lấy số bài nhân `GOAL.hoursPerSession`. Cũng cần số thật.
- Giờ ở bảng chưa gồm đề thi thử.
- (30/12/2026) **VSTEP Nhanh: đã chốt 4 giờ mỗi bài** (Team academic, 30/12/2026): 24, 27, 30 bài là 96, 108, 120 giờ, khai ở `COURSES[].hours`; bài học đã thêm phần Luyện thêm cho đủ giờ. Bình thường 36 bài, 108 giờ; Cấp tốc 12, 12, 15 bài, 5 giờ mỗi bài. Lưu ý: Nhanh ít bài hơn chứ không ít giờ hơn Bình thường (chặng A2 lên B1 bằng nhau, chặng B1 lên B2 dài hơn 12 giờ).

| Kỳ thi | Chặng | Tốc độ | Bài trên app | Số bài | Số giờ |
|---|---|---|---|---|---|
| VSTEP | A1 lên A2 | Bình thường | Đủ 36 bài | 36 | 108 |
| VSTEP | A1 lên A2 | Nhanh | Đủ 24 bài | 24 | 96 |
| VSTEP | A1 lên A2 | Cấp tốc | Đủ 12 bài | 12 | 60 |
| VSTEP | A2 lên B1 | Bình thường | Đủ 36 bài | 36 | 108 |
| VSTEP | A2 lên B1 | Nhanh | Đủ 27 bài | 27 | 108 |
| VSTEP | A2 lên B1 | Cấp tốc | Đủ 12 bài | 12 | 60 |
| VSTEP | B1 lên B2 | Bình thường | Đủ 36 bài | 36 | 108 |
| VSTEP | B1 lên B2 | Nhanh | Đủ 30 bài | 30 | 120 |
| VSTEP | B1 lên B2 | Cấp tốc | Đủ 15 bài | 15 | 75 |
| APTIS | A1 lên A2 | Bình thường | Đủ 36 bài | 36 | 108 |
| APTIS | A1 lên A2 | Nhanh | Đủ 24 bài | 24 | 96 |
| APTIS | A1 lên A2 | Cấp tốc | Đủ 12 bài | 12 | 60 |
| APTIS | A2 lên B1 | Bình thường | Đủ 36 bài | 36 | 108 |
| APTIS | A2 lên B1 | Nhanh | Đủ 24 bài | 24 | 96 |
| APTIS | A2 lên B1 | Cấp tốc | Đủ 12 bài | 12 | 60 |
| APTIS | B1 lên B2 | Bình thường | Đủ 36 bài | 36 | 108 |
| APTIS | B1 lên B2 | Nhanh | Đủ 24 bài | 24 | 96 |
| APTIS | B1 lên B2 | Cấp tốc | Đủ 12 bài | 12 | 60 |
| TOEIC | 250 lên 450 | Bình thường | Có 6/20 bài | 20 | 40 (số bài nhân giờ chung) |
| TOEIC | 250 lên 450 | Nhanh | Chưa có chương trình | 13 (tạm) | 26 (tạm) |
| TOEIC | 250 lên 450 | Cấp tốc | Chưa có chương trình | 9 (tạm) | 18 (tạm) |
| TOEIC | 450 lên 550 | Bình thường | Có 1/20 bài | 20 | 40 (số bài nhân giờ chung) |
| TOEIC | 450 lên 550 | Nhanh | Chưa có chương trình | 13 (tạm) | 26 (tạm) |
| TOEIC | 450 lên 550 | Cấp tốc | Chưa có chương trình | 9 (tạm) | 18 (tạm) |
| TOEIC | 550 lên 650 | Bình thường | Có 1/24 bài | 24 | 48 (số bài nhân giờ chung) |
| TOEIC | 550 lên 650 | Nhanh | Chưa có chương trình | 16 (tạm) | 32 (tạm) |
| TOEIC | 550 lên 650 | Cấp tốc | Chưa có chương trình | 11 (tạm) | 22 (tạm) |
| TOEIC | 650 lên 750 | Bình thường | Có 1/24 bài | 24 | 48 (số bài nhân giờ chung) |
| TOEIC | 650 lên 750 | Nhanh | Chưa có chương trình | 16 (tạm) | 32 (tạm) |
| TOEIC | 650 lên 750 | Cấp tốc | Chưa có chương trình | 11 (tạm) | 22 (tạm) |

## P0: Nền tảng bắt buộc

| # | Việc | Mô tả | Chỗ gắn |
|---|---|---|---|
| 1 | Backend + cơ sở dữ liệu | **Đã chạy trên Vercel để thử (27/12/2026), đội ngũ chưa chuyển sang:** `next/`, docs/luong/next-postgres.md. API cho người dùng, tiến độ, nội dung, phản ánh, hồ sơ thi. Thiết kế bảng theo [cấu trúc dữ liệu hiện tại](03-mo-ta-van-hanh.md#8-cấu-trúc-dữ-liệu-localstorage) | `src/js/store.js` (`save()` / đọc ban đầu) |
| 2 | Đăng nhập học viên | Email/điện thoại + mật khẩu hoặc OTP, đăng nhập Google; quên mật khẩu; phiên đăng nhập | Thêm màn đăng nhập trong `app.js`, `routes.js` |
| 3 | Phân quyền admin | Vai trò: quản trị, soạn nội dung, nhân viên đăng ký thi, giáo viên/Mentor. Chặn `admin.html` và API quản trị khi chưa đăng nhập đúng quyền. Ẩn nút quyền admin với học viên | `src/admin/*`, `src/js/adminmode.js`, `A.SHOW_ADMIN_LINK` (`util.js`) |
| 4 | Bảo mật dữ liệu CCCD | **Bản tạm đã chạy (24/12/2026):** `thi.gs`, lưu Google Sheet, trả về 4 số cuối, có ô đồng ý, tự xóa sau 12 tháng. Còn phải làm: mã hóa khi lưu, tài khoản riêng cho từng nhân viên, nhật ký ai đã xem số đầy đủ; rà với luật bảo vệ dữ liệu cá nhân đang hiệu lực | `scripts/apps-script/thi.gs`, `src/admin/examregs.js` |
| 5 | Đồng bộ tiến độ nhiều máy | **Bản tạm đã chạy (22/12/2026):** `tk.gs` + `src/js/dong-bo.js`, lưu ở Google Sheet, mật khẩu băm, chưa xác minh số điện thoại, máy chủ ghi lần lượt từng người (ước tính chịu được vài trăm người học cùng lúc, chưa đo thật). Bản chính thức: Lưu tiến độ lên máy chủ, gộp khi học trên nhiều thiết bị (theo thời gian cập nhật từng bài học / từng câu), làm được khi mất mạng rồi đồng bộ lại. Chuyển dữ liệu `localStorage` hiện có lên tài khoản ở lần đăng nhập đầu | `store.js`, `itts-exam-*`, `itts-mock-*` |
| 6 | Báo khi có việc mới | Đăng ký thi, phản ánh đã về máy chủ. Còn thiếu: báo cho nhân viên khi có đơn mới, báo cho học viên khi trạng thái đổi mà không cần mở app | `thi.gs`, `report.js` |
| 7 | Xuất bản nội dung qua API | **Đã có ở bản Next.js** (nút xuất bản, lịch sử, dùng lại bản cũ, nháp chung của cả đội, bài học và đề nằm trong PostgreSQL). Thay việc tải và thay tay `content-data.js` bằng lưu nội dung trên máy chủ có phiên bản, duyệt trước khi xuất bản, quay lại bản cũ. Bản nháp dùng chung giữa các admin (không còn theo từng trình duyệt) | `src/js/content.js`, `admin.js` (Xuất bản), `studio.js` |
| 8 | Hạ tầng triển khai | **Đã có (16/12/2026):** web giới thiệu ở `thetutors.edu.vn` (Vercel, HTTPS), CI `smoke-test` + tự đưa app sang Pages, CI web tự đăng Vercel, bản Next.js + PostgreSQL trong `next/` (chạy trên Vercel để thử từ 27/12/2026) ([03, mục 5a](03-mo-ta-van-hanh.md)). **Còn lại:** dev cài 3 secret Vercel và sửa DNS `127.0.0.1`; đưa app lên `app.thetutors.edu.vn` và admin Next.js lên `admin.thetutors.edu.vn` (sau khi có đăng nhập), thôi dùng nhánh `hwxu91` / artifact làm nơi chạy chính; môi trường staging (Vercel Preview), sao lưu CSDL, giám sát lỗi (Sentry…) | `.github/workflows/ci.yml`, `scripts/build.sh`, `scripts/*-test.js` |
| 9 | Dữ liệu mẫu khi có máy chủ | Bản demo dựng dữ liệu mẫu trên trình duyệt, tự làm mới mỗi ngày (`src/js/demo.js`, công tắc Tài khoản mẫu). Sales, khách xem app qua bản học thử `/hoc-thu` (dữ liệu mẫu nằm trong thẻ trình duyệt, không cần máy chủ, 31/12/2026) | `src/js/demo.js`, `RULES.demoAccount` |

## P1: Vận hành thương mại

| # | Việc | Mô tả | Chỗ gắn |
|---|---|---|---|
| 9 | Thanh toán gói (nối cổng thật cho trang thanh toán) | Tài khoản nhận tiền, cách thanh toán đã sửa được trong admin › Bán hàng › Thanh toán (`A.PAYMENT`, đã có tài khoản công ty từ 28/12/2026); máy chủ đọc cùng cài đặt này. Giao diện đã có ở `#/thanh-toan`, đơn nhân viên xác nhận tay. Cần: **(a)** API tạo đơn: máy chủ tự tính giá từ bảng giá và mã giới thiệu (không tin số tiền trình duyệt gửi), trả mã đơn và hạn giữ đơn; **(b)** Chuyển khoản: tài khoản thật của công ty, sinh VietQR động (chuẩn NAPAS 247, có số tiền + nội dung `TT <mã đơn>`), nhận báo có qua dịch vụ đối soát ngân hàng (Casso, PayOS, SePay hoặc API ngân hàng) bằng webhook, khớp theo nội dung và số tiền, xử lý chuyển thiếu/thừa/sai nội dung; **(c)** MoMo, ZaloPay, VNPay: ký hợp đồng merchant, lấy khóa ở môi trường sandbox rồi production, tạo link thanh toán phía máy chủ, chuyển học viên sang trang của cổng (app không bao giờ nhận số thẻ), xử lý IPN/webhook có kiểm chữ ký (HMAC) và chống gọi lặp, trang trả về chỉ để hiển thị; **(d)** Mở quyền chỉ sau khi webhook xác nhận: cộng hạn khóa/Mentor/Module ở máy chủ theo quy tắc trong `checkout.js` (`finish`), gửi biên nhận qua email; **(e)** Hóa đơn điện tử (VAT) qua nhà cung cấp HĐĐT; **(f)** Mã giới thiệu kiểm ở máy chủ: giới hạn số lần, theo người, theo khóa, ghi ai giới thiệu ai; mã 100% (như `ITTs`) chỉ cấp cho tài khoản nội bộ; **(g)** Hoàn tiền, hủy đơn quá hạn, đối soát cuối ngày, báo cáo doanh thu trong admin; **(h)** Bỏ nút "Tôi đã thanh toán (mô phỏng)", QR minh họa và dải "thanh toán trước đây" | `src/js/views/checkout.js` (`A.orderCalc`, `finish`, `stepPay`), `account.js` (`A.APP_PLANS`, `A.PROMOS`, `showShop`), admin Gói & giá |
| 10 | Quyền truy cập theo gói | Máy chủ quyết định khóa / module / Mentor nào được mở và hết hạn khi nào (không tin cờ `owned` phía trình duyệt); chặn nội dung trả phí ở API | `courses.js` (`owned`), `S.modules`, `S.account` |
| 11 | Tính giờ thi phía máy chủ | Máy chủ cấp hạn chót khi bấm Bắt đầu, nhận bài và từ chối nộp trễ; lưu số lần rời trang, sự kiện lùi giờ để giáo viên xem. Giữ `examclock.js` làm đồng hồ hiển thị | `src/js/examclock.js`, `practice.js`, `mock.js` |
| 12 | Hỏi Mentor thật (cả nút Hỏi Mentor câu này) | Đang chạy thử bằng Apps Script (`scripts/apps-script/mentor.gs`, [08](08-huong-dan-noi-zoom-chay-thu.md)). Bản chính thức: hàng chờ Mentor qua Zoom + tin nhắn hỏi Mentor + cộng bù lên máy chủ (Supabase + Realtime), nhúng Zoom Meeting SDK, trừ buổi Mentor theo ngày ở máy chủ (`mentor_days`), nhận webhook vào/ra phòng của Zoom, đọc tên cuộc họp làm tên mentor; báo đến lượt cả khi học viên đã đóng app (Web Push hoặc Zalo ZNS; hiện chỉ báo khi app còn mở, kể cả ở tab khác). Đặc tả đầy đủ: [07 Đặc tả Mentor Zoom](07-dac-ta-mentor-zoom.md) | `mentorq.js`, `views/mentor.js`, `admin.js` (`mentorQ`), `lesson.js` (`notes`), `mistakes.js`, `wbook.js`, `account.js`, `tutor.js` |
| 13 | Thông báo nhắc học | Web push / email / Zalo OA: nhắc giữ streak, việc hôm nay trong Lộ trình, sắp hết hạn gói, đổi trạng thái hồ sơ thi, sắp tới ngày thi | `plan.js`, `streak.js`, `bubble.js` (đang có logic tình huống) |
| 14 | (bỏ 24/12/2026) Quản lý lịch thi | Trung tâm tự tìm lịch cho từng học viên, app không giữ lịch thi | `docs/luong/dang-ky-thi.md` |
| 15 | Báo cáo cho trung tâm | Tổng quan: học viên hoạt động, tỉ lệ hoàn thành bài học, điểm yếu theo dạng câu, doanh thu, phản ánh tồn | `admin.js` (Tổng quan hiện đọc dữ liệu một máy) |
| 15a | **Trước khi mở bán thật: tắt mã ITTs giảm 100%** (anh đồng ý 22/12/2026) | Mã ITTs đang bật để anh dùng thử; ai xem mã nguồn app cũng thấy được. Trước khi bán thật phải tắt mã này. Khi có máy chủ: mã giảm giá phải kiểm ở máy chủ (máy chủ giữ danh sách mã, trừ tiền và ghi đơn), không để danh sách mã trong mã nguồn app | `src/js/account.js` (mã giảm giá), `checkout.js`, admin mục mã giảm giá |
| 15b | Early bird phía máy chủ | Hiện app tự tính giá Early bird theo đồng hồ của máy người mua (`A.early`, `A.orderCalc`). Khi nối thanh toán thật, máy chủ phải tự kiểm khung giờ `A.EARLY` (giờ máy chủ), giới hạn mỗi tài khoản một lần mỗi khóa và ghi đơn 0đ để chống chỉnh giờ máy hay mở nhiều tài khoản. | `src/js/account.js` (`A.early`), `src/js/views/checkout.js` |
| 15c | Trọn bộ, nâng cấp, quà tặng phía máy chủ | Chỉ cần khi bật lại cách bán cũ; từ 22/12/2026 app chỉ bán theo mục tiêu và số tháng. App tự tính giá nâng cấp (`A.bundleQuote`: giá Trọn bộ trừ số đã trả cho khóa lẻ còn hạn cùng kỳ thi), mở cả lộ trình, quà (buổi Mentor, module), Mentor chờ bắt đầu (`S.mentor.pend`) ngay trên trình duyệt. Khi có máy chủ: tính lại giá nâng cấp từ đơn đã thanh toán thật, cấp quyền cả lộ trình với một hạn chung, lưu quà và Mentor chờ trong tài khoản; kiểm hạn 6 tháng của buổi Mentor; quy trình đổi khóa trong 7 ngày (chưa học quá 3 bài) cho nhân viên | `account.js`, `checkout.js` |

## P2: Chất lượng học và thi

| # | Việc | Mô tả | Chỗ gắn |
|---|---|---|---|
| 16 | File audio thật | Thu âm hoặc TTS chất lượng cao, lưu file (CDN), trình phát có tốc độ, đếm số lần nghe trong thi; admin tải file lên theo từng câu. Giữ giọng trình duyệt làm dự phòng | `A.tts` trong `util.js`, các trường lời nghe trong `data/*` |
| 17 | Chấm Viết / Nói | Lưu bài viết và file ghi âm lên máy chủ; giáo viên chấm theo tiêu chí VSTEP; có thể thêm chấm sơ bộ bằng AI | `next/man/bai-hoc/`, `next/man/luyen-tap/`, `next/man/thi-thu/`, `modules2.js` (`MediaRecorder`) |
| 18 | Chống gian lận chuỗi ngày học | Tính chuỗi ở máy chủ từ sự kiện học, không nhận con số từ trình duyệt | `store.markDay`, `streak.js` |
| 19 | Đo tốc độ học | Gửi mẫu đo `S.pace.s` lên máy chủ; lấy trung vị của mọi học viên làm mốc chuẩn cho từng hoạt động thay cho ước tính theo độ dài; báo cáo admin gộp theo lớp, theo thời gian; mở rộng đo cho đề có bộ đếm, thi thử, module; khi có số liệu thật thì bỏ `paceSample()` (số liệu mẫu của trang admin Câu học viên hay vấp) | `pace.js`, `admin.js` (`paceReport`) |
| 20 | Ôn tập ngắt quãng | Lịch ôn từ vựng và câu sai theo SRS | `notes.js`, `next/man/module/TuVung.tsx`, `mistakes.js` |
| 21 | Kiểm thử và chất lượng mã | Thêm test đơn vị cho logic chấm, quy đổi điểm, lộ trình; test API; chuyển dần sang module ES / TypeScript nếu đội muốn | `scripts/` |
| 22b | Đoạn nghe theo thời gian audio | Khi có file audio thật: lưu mốc thời gian từng câu trong lời thoại, tô câu đang phát và câu chứa đáp án khi xem lại (giống đoạn liên quan của bài Đọc) | `src/js/rl.js`, `next/man/thi-thu/`, `next/man/luyen-tap/` |
| 22c | Question template phía máy chủ | Theo đặc tả: một bảng `questions` (`question_type` + `payload` JSONB, `parent_id` cho PASSAGE), API trả câu theo bài; import Excel/CSV ở máy chủ (định dạng giống file mẫu của trình soạn, `src/admin/import-parse.js`); nút TTS sinh file audio thật thay giọng trình duyệt; chấm Đọc to (AUDIO_RESPONSE) bằng dịch vụ nhận giọng nói ở máy chủ thay Web Speech API (hiện chỉ chạy trên Chrome/Edge, gửi giọng đến dịch vụ của trình duyệt). Chuyển dữ liệu: `node scripts/import-content.js <file> --spec` xuất đúng JSON đặc tả | `src/js/qt.js` (`toSpec`, `fromSpec`), `scripts/import-content.js` |
| 22 | Tiếp cận và hiệu năng | Kiểm tra trợ năng (bàn phím, đọc màn hình), tách gói tải theo trang (bản đóng gói hiện ~5,1 MB JS, ~1,2 MB khi nén gzip, phần lớn là nội dung bài học 8 khóa VSTEP và APTIS: nên tách `data/sessions-*.js` ra khỏi gói chính, tải theo khóa khi mở, hoặc đưa nội dung lên API), tối ưu ảnh | `scripts/build.sh`, `src/js/data/sessions-*.js` |

## P3: Mở rộng

| # | Việc | Mô tả |
|---|---|---|
| 23 | Nội dung còn thiếu | Đã có bài thật từ OLMS (22/12/2026): Pre-VSTEP 24 bài, VSTEP B1 27, VSTEP B2 30, APTIS A2 24, APTIS B1 10. Còn: các bài OLMS chưa nhập xong, hai khóa cấp tốc, phần lớn bài học TOEIC, bài mẫu đầy đủ cho đề thi thử. OLMS có thêm thì `olms.yml` tự lấy về. |
| 24 | Ứng dụng di động | PWA (cài lên màn hình chính, học ngoại tuyến) rồi cân nhắc app gốc |
| 25 | Lớp học và giáo viên | Giáo viên xem tiến độ lớp, giao bài, nhận xét |
| 26 | Đa ngôn ngữ giao diện | Tách chuỗi tiếng Việt ra file ngôn ngữ nếu cần |
| 27 | Đề APTIS đầy đủ hơn | Trang soạn: thêm, xóa câu trong phần Nói (`speak`) của đề nhiều phần và bật/tắt `fixed` (giữ thứ tự phương án) chưa có nút, đang sửa được nội dung từng câu; ảnh thật cho Speaking Part 2–3 (đề 9 dùng tranh vẽ, đề 6–8 còn mô tả bằng chữ); đề 6–8 chuyển sang loại phần `qt` như đề 9 (sắp xếp đoạn, ghép, tả tranh có ghi âm); giáo viên soát nội dung đề 9; giọng đọc 2 người cho hội thoại | `src/admin/studio.js`, `src/js/views/mock-a2.js` |
| 28 | Trợ lý bé: câu chưa trả lời được | Đang lưu ở Google Sheet qua `hoi.gs` (chạy thử, tối đa 500 dòng). Bản chính thức: bảng riêng trên máy chủ, giới hạn gửi theo người dùng, xóa theo thời hạn lưu |

## Gợi ý thứ tự làm

1. **Đợt 1 (nền tảng):** mục 1, 2, 3, 8 → học viên đăng nhập, admin có quyền.
2. **Đợt 2 (dữ liệu):** mục 4, 5, 6, 7 → không còn dữ liệu quan trọng nằm trong trình duyệt.
3. **Đợt 3 (bán hàng):** mục 9, 10, 11, 12.
4. **Đợt 4 trở đi:** thông báo, audio, chấm bài, nội dung mới song song với đội học thuật.

Nguyên tắc khi thay bằng API: giữ nguyên định dạng dữ liệu mà các file `views/*` đang đọc (như trình soạn admin đang làm), chỉ đổi lớp lưu / đọc. Như vậy giao diện không phải sửa.


## Màu nhấn theo bé (13/12/2026)
- Màu nhấn đã đưa vào admin (`BUDDIES.*.accent`), app tự tính bộ màu đạt AA. Không còn họa tiết theo bé (anh bỏ 30/12/2026).

## Tour hướng dẫn và mẹo lần đầu (13/12/2026)
- Khi có đăng nhập: lưu `itts-tour-state`, `itts-hints-seen` theo tài khoản trên máy chủ (hiện lưu trong trình duyệt, đổi máy sẽ xem lại một lần).
- Bước thêm bằng “Thêm bước tour” lưu bộ chọn CSS: bền vừa phải. Bước quan trọng nên được dev đổi sang mã `data-tour-at` cố định (03 mục 11).
- Chưa có tour riêng cho phòng thi thử đang làm bài và trang Module; nếu cần, thêm trang vào `A.TOUR_PAGES`.
- Mọi thread sửa giao diện: giữ `data-tour-at`, thêm mẹo cho dạng câu mới, chạy smoke test (03 mục 11).
- Hướng dẫn trong Cổng Mentor đang tạm tắt (30/12/2026, anh báo lỗi, xung đột): sửa xong thì bật `DISPLAY.mentorTour` ở admin › Cỡ hiển thị.
- Hướng dẫn trang quản trị: khi có đăng nhập, lưu `itts-admtour-state` theo tài khoản quản trị; khi có máy chủ thật (không còn bản nháp trong trình duyệt, xuất bản không cần tải file) phải sửa lời các bước `main`/Xuất bản đang nói về sao lưu và tải `content-data.js` (admin › Hướng dẫn người quản trị). Thêm hướng dẫn riêng cho Lịch sử thay đổi nếu cần (03 mục 12).

## Nhà tiên tri tỷ lệ đậu (13/12/2026)
- Công thức hiện là ước đoán theo luật (trọng số chỉnh ở admin). Khi có máy chủ và đủ dữ liệu kết quả thi thật của học viên, nên hiệu chỉnh độ dốc đường cong điểm và trọng số bằng dữ liệu đó (so tỷ lệ dự đoán với tỷ lệ đậu thật).
- Điểm Viết, Nói hiện chưa có chấm thật nên chỉ điểm Đọc, Nghe và thi thử Nghe + Đọc vào phần Điểm làm đề. Khi có chấm Viết/Nói (giáo viên hoặc AI) thì đưa vào `vstepTest()` trong `plan.js`.
- APTIS chưa có dự đoán riêng (Lộ trình hiện chỉ theo VSTEP).


## Bộ sưu tập danh hiệu (13/12/2026)
- Khi có đăng nhập: lưu `titles` (ngày nhận, danh hiệu đang đeo) theo tài khoản trên máy chủ; máy chủ nên tự xét điều kiện khi ghi nhận bài xong / kết quả thi thử để danh hiệu không phụ thuộc trình duyệt.
- Khi có trang công khai cho học viên: ảnh chia sẻ có thể kèm link giới thiệu (hiện chỉ là ảnh).
- Có thể thêm điều kiện mới (chuỗi ngày học, số từ đã thuộc, điểm Viết/Nói khi có chấm thật) bằng cách thêm mã vào `A.TITLE_RULES` và nhánh trong `prog()` của `src/js/titles.js`.

## Ưu đãi mua thêm khóa (13/12/2026)
- Hạn đếm ngược đang lưu trên máy học viên (localStorage). Khi có tài khoản thật: lưu thời điểm bắt đầu ưu đãi trên máy chủ theo học viên, và máy chủ kiểm lại giá giảm khi tạo đơn (không tin giá gửi từ trình duyệt).
- Quyết định với trung tâm: hết hạn thì ẩn hẳn (đang làm vậy) hay mở lại đợt mới sau một thời gian.
## Mở trước bài học/phần chưa tới lượt (13/12/2026)
- Mốc 90% giờ chỉ là gợi ý: học viên đã mua khóa tự mở được bài học/phần bất kỳ (nút Mở trên thẻ bài học, hỏi nhẹ một câu). Danh sách bài đã tự mở lưu trong `openSes` trên máy học viên; khi có backend cần lưu theo tài khoản để đổi máy không mất.
- Khi có backend: kiểm quyền mở bài học theo việc đã mua khóa (không theo % đúng), API trả về nội dung bài học kể cả khi bài trước chưa đạt.
- Báo cáo cho trung tâm (tùy chọn): đếm số học viên mở trước và bài học hay bị bỏ qua, để xem bài nào quá khó hoặc quá dễ.

## Audit 13/12/2026: việc cố ý để lại

- **Gói JS 5,5 MB (1,4 MB nén)**: gần 4 MB là nội dung bài học của 8 khóa nạp ngay khi mở app. Tải trên máy dev nhanh, nhưng 4G yếu mất vài giây lần đầu. Muốn nhẹ hơn cần tách nội dung từng khóa ra file riêng và nạp khi mở khóa đó; nhiều chỗ (tiến độ, danh hiệu, lộ trình, nhà tiên tri) đang đọc nội dung mọi khóa một cách đồng bộ nên phải đổi sang nạp bất đồng bộ. Khi có máy chủ thật thì nội dung lấy qua API theo khóa, việc này tự giải quyết. Chưa làm trong bản demo vì rủi ro vỡ nhiều trang.
- **“Question template”** trong trình soạn và báo cáo admin: giữ nguyên vì là thuật ngữ trong tài liệu đặc tả và là tiêu đề cột trong file Excel nhập câu (import-parse.js đọc theo tên cột). Menu admin gọi là “Dạng câu hỏi”; nếu muốn đổi chữ trong trình soạn cần đổi cùng lúc tên cột nhập và hướng dẫn nhập.
- **Ô thời hạn ở cả Trang chủ và Hồ sơ**: cùng một khối dùng chung (A.accountCard / A.accountTable); Trang chủ là chỗ nhắc, Hồ sơ là chỗ quản lý có thêm danh sách đã mua. Giữ cả hai.
- **Bong bóng lời bé ở góc phải** che một phần nội dung vài giây khi vào trang: tự thu lại sau 7–9 giây và có nút ẩn, giữ nguyên.

## Bản Next.js + PostgreSQL (24/12/2026)

Đã viết trong `next/` (docs/luong/next-postgres.md): trang, máy chủ, database 31 bảng, kho bài tập và đề trong database, nâng cấp database theo phiên bản, xuất bản nội dung, nhập từ Google Sheet. Bản thử `admin-next/` trước đây đã hủy 15/12/2026, không liên quan.

Còn phải làm:
1. **Anh:** tên miền, ngày chuyển. Project Vercel, PostgreSQL, biến môi trường xong 27/12/2026; bài học, đề đã nằm trong database.
2. **Trước khi bán thật:** tài khoản riêng cho từng nhân viên (đã có từ 31/12/2026, trang Nhân viên; còn phải tạo đủ người rồi đổi `MENTOR_KEY`), nhật ký ai đã xem số giấy tờ, xác minh số điện thoại, sao lưu và thử khôi phục.
3. **Đưa lên máy chủ:** yêu cầu tư vấn (`itts-consults`), giá đơn hàng tính ở máy chủ (nay máy chủ giữ con số app gửi lên, nhân viên đối chiếu tiền về).
4. **Viết lại màn hình bằng React:** xong hết 25/12/2026 (học viên, khung app, Cổng Mentor, trang quản trị, trình soạn bài). Danh sách: docs/luong/next-postgres.md mục "Màn React".
5. **Bỏ bài học, đề khỏi mã nguồn:** chỉ làm khi database thật đã đủ bài và app đã chuyển hẳn sang Next.js (các bước: docs/luong/next-postgres.md).
6. **Khi đội ngũ thôi dùng GitHub Pages:** trang html đã xóa khỏi main (29/12/2026); bỏ nốt phần dựng bản tĩnh (docs/luong/next-postgres.md, mục Trang).
6. **Đề xuất OOP:** nằm trong file Excel báo cáo kỹ thuật 25/12/2026, chờ anh duyệt từng dòng, chưa sửa mã.

## Yêu cầu tư vấn từ hộp Mua thêm (15/12/2026)
- Gửi yêu cầu lên API thay cho `localStorage['itts-consults']` (`sendConsult` trong `account.js`), admin đọc từ API; gộp chung kho với form đăng ký của website giới thiệu để sales thấy một danh sách.
- Báo cho sales khi có yêu cầu mới (Zalo OA, email hoặc thông báo trong admin), kèm mã học viên để biết khóa và hạn đang có.


## Bắt buộc: Mentor trả lời trong app (15/12/2026)

- **Mentor trả lời ngay trong app** (anh đã chốt, web và fanpage ghi "ngay trong app"). Cách làm đã chốt 15/12: **hàng chờ gặp Mentor qua Zoom trong 2 khung giờ mỗi ngày + tin nhắn hỏi Mentor ngoài giờ**; giao diện app, admin và luật chạy đã có. **Đang chạy thử với Zoom thật qua Google Apps Script** (`scripts/apps-script/mentor.gs`, cách nối ở [08](08-huong-dan-noi-zoom-chay-thu.md)): đủ để mở cho học viên thật số ít. Bản chính thức (Vercel + Supabase, Zoom webhook, thông báo đẩy) làm theo [07 Đặc tả Mentor Zoom](07-dac-ta-mentor-zoom.md) trước khi mở rộng. Đã có:
  - Câu hỏi và bài ngắn của học viên (kèm vị trí: khóa, bài học, phần, câu) lên máy chủ chạy thử. Kênh "Nhắn cho Tutor" cũ (chỉ lưu trên máy) đã bỏ: bấm bé ở góc dưới mở hộp Hỏi Mentor, tin cũ tự chuyển thành câu hỏi gửi Mentor.
  - Mentor trả lời tin nhắn hỏi ở Cổng Mentor › Điều hành buổi; học viên thấy câu trả lời ở trang Hỏi Mentor. Còn thiếu: thông báo đẩy khi có trả lời mới (bản chính thức).
  - Quyền: nhắn hỏi Mentor không tính lượt khi có gói Mentor trả phí còn hạn; chưa có gói thì theo số câu thử (`freeAsks`, tính cả Hỏi thêm); buổi quà Trọn bộ chỉ dùng gặp Zoom. Buổi Mentor dùng trong `validMonths` tháng (mặc định 6).
  - Máy chủ thật phải kiểm lại quyền (gói, số câu thử, hạn bài) thay vì tin app, vì bản chạy thử tính quyền trên máy học viên.

## Audit vòng 4: việc phía máy chủ (15/12/2026)

- **Chặn bài theo quyền ở máy chủ:** app đã chặn ở giao diện (`A.sessionOpen`), nhưng nội dung bài học vẫn nằm trong file JS. Bản thật cần API trả nội dung bài học chỉ khi tài khoản có khóa còn hạn hoặc là bài học thử (`RULES.trialSes`).
- **Giá chốt và giữ đơn ở máy chủ:** đơn tạo ra ghi giá tại thời điểm tạo và hạn giữ; cổng thanh toán chỉ nhận đúng số tiền đó trước hạn giữ, quá hạn thì hủy đơn.
- **Đơn ghi ở máy chủ:** bản demo đã đọc lại giữa các tab, bản thật lưu đơn và quyền ở máy chủ, không dựa vào localStorage.

## Cỡ hiển thị trên máy tính (15/12/2026)

- Đã kiểm trên Chrome (máy tính 1280, 1440px; điện thoại 390px). Cần kiểm thêm Safari và Firefox trên máy tính: tour hướng dẫn, menu “+ Thêm” trong trình soạn, kéo đổi độ rộng danh sách buổi. Trình duyệt quá cũ không hỗ trợ CSS zoom thì app hiện 100% như trước, không lỗi.

## Sửa trực tiếp mọi chữ, ảnh trên app và web (15/12/2026)
- **Đăng nhập quản trị:** công tắc Sửa trực tiếp, nút Chọn chỗ để sửa của **app** vẫn hiện theo cờ trên máy (`A.SHOW_ADMIN_LINK`). Khi có backend của app: chỉ tài khoản quản trị thấy, máy chủ kiểm quyền khi lưu. **Quản trị web (website giới thiệu) đã xong phần này 16/12/2026:** phải đăng nhập (tài khoản, vai trò Quản trị / Soạn nội dung / Tư vấn) trên máy chủ `thetutors.edu.vn/api`, xem README repo web mục "Máy chủ API".
- **Lưu và xuất bản thẳng lên máy chủ:** **app** vẫn để bản nháp trong trình duyệt, xuất bản bằng file `content-data.js`; để lại cho backend thật của app. **Website giới thiệu đã chuyển 16/12/2026:** nháp chung lưu trên máy chủ (Vercel Postgres), bấm Xuất bản trong Quản trị web là workflow `xuat-ban.yml` của repo web tự lấy bản mới về `src/noi-dung.json`, dựng và đăng khoảng 10 đến 15 phút sau, có lịch sử bản và quay lại bản cũ. Bỏ cách tải file `noi-dung.json` lên GitHub.
- **Chữ sửa trực tiếp trên app (`UI_EDITS`, admin › Chữ trên app › thẻ Đã sửa trực tiếp trên app):** thay theo chữ nguyên văn của từng đoạn chữ. Khi dev đổi chữ gốc trong code, rà mục này trong admin và xóa dòng không còn tác dụng. Ảnh tải lên lưu dạng data URL trong file nội dung: khi có máy chủ, chuyển sang kho ảnh và lưu link.


## Mentor qua Zoom: việc dev còn phải làm (16/12/2026)

- Thử bố cục video 2 người trên cuộc gọi thật (máy tính, iPhone, Android): người kia là khung chính, mình là ô nhỏ; iPhone chỉ có 2 ô bằng nhau xếp chồng do giới hạn của Zoom trên Safari. Muốn iPhone cũng có ô nhỏ ở góc thì phải tự vẽ ô xem trước camera bằng mã riêng (chưa làm).

- Thêm quyền `meeting:update:meeting:admin` cho app Server-to-Server OAuth để máy chủ tự tắt phòng chờ Zoom. Chưa có thì quản trị bỏ tích Waiting Room từng phòng trên zoom.us.
- Bản chính thức: nhận sự kiện vào/ra phòng từ Zoom webhook để đồng hồ lượt chính xác hơn (hiện dùng nhịp trang học viên và danh sách người trong phòng của trang thầy).
- Thử thật trên Chrome và Safari (máy tính, iPhone, Android): khung video trong trang trên điện thoại, chuông gọi thầy khi tab ở nền, nút Bật âm thanh khi trình duyệt chặn tiếng. Môi trường làm việc chặn CDN Zoom nên chỉ thử được bằng khung giả lập.
- Nếu học viên vẫn báo "Chưa mở được phòng Mentor": xem mã lỗi trong dòng báo (3712 = chữ ký sai, kiểm khóa SDK; load = chặn tải SDK, thường do trình chặn quảng cáo hoặc mạng).
- Cổng Mentor (`mentor.html`) đang dùng token đăng nhập riêng (và token dùng thử công khai, từ 18/12/2026), máy chủ chỉ giữ bản băm trong Script Properties (`MENTOR_TEAM`). Bản chính thức: tài khoản Mentor thật trong hệ phân quyền (mục 3), đăng xuất từ xa, nhật ký ai trực lúc nào.
- **BẮT BUỘC trước khi app chạy thật (rà bảo mật 17/12, cập nhật 18/12/2026):** tắt Token dùng thử ở admin › Mentor › Tài khoản (token đang công khai ở dòng gợi ý dưới khung đăng nhập cổng và trong ping máy chủ; ai có link cổng cũng vào trực với tên Mentor được chọn, thấy tên, ghi chú học viên), hoặc làm xong đăng nhập thật bên dưới. Máy chủ mới chưa đặt `MENTOR_DEMO` thì token dùng thử BẬT sẵn (`mentor-12345`, anh yêu cầu ấn định).
- Token dùng thử (18/12/2026, thay vào phòng không cần mã) là cách chạy thử, không có bảo mật. Bản chính thức: thay bằng đăng nhập thật (link một lần qua email hoặc tài khoản trong hệ phân quyền). Dọn dẹp từ 20/12/2026: xóa nhánh phiên `ot:` trong `mqWho` (mentor.gs), `openin`, trường `open` trong `MENTOR_TEAM`.
- Rớt kết nối: bản chạy thử dựa vào nhịp trang (Mentor 40 giây, học viên báo `here`). Bản chính thức nên dùng webhook Zoom (participant_joined/left) làm nguồn chính, nhịp trang làm dự phòng.
- Thẻ Hôm nay ở Điều hành buổi (16/12/2026) lấy các lượt đã xong trong ngày của phòng đang trực từ `list` + `hist` mà máy chủ trả về. Bản chính thức: máy chủ trả đủ lượt trong ngày của chính Mentor đó (kể cả khi đổi phòng giữa ca), và cho Mentor sửa ghi chú lượt cũ có kiểm quyền (chỉ người đã gặp hoặc quản trị).

- **Ẩn ô gợi ý ứng dụng của Zoom (17/12/2026):** nhận theo câu chữ (tiếng Việt, tiếng Anh). Zoom đổi câu ở bản SDK mới thì sửa `TIP_RX` trong `next/man/mentor/zoom.ts`.
- **Cài đặt Mentor đã lưu:** `callSecs` đổi mặc định 30 giây; nếu admin › Cài đặt Mentor đã lưu số khác thì số đã lưu vẫn được dùng.

- **Video nổi góc màn khi cuộn (17/12/2026):** mới kiểm bằng Zoom giả lập. Khi có Zoom thật, thử trong lúc khung đang nổi: bảng Người tham gia › Thừa nhận, Trò chuyện, Cài đặt của Zoom có bị thu nhỏ hay bị cắt không (khung nổi dùng `transform:scale` + `overflow:hidden`); nếu bị, tự cho khung về chỗ cũ khi mở bảng. Nút trên thanh công cụ Zoom trong khung nổi nhỏ, trên điện thoại nên bấm khung để về rồi mới thao tác.

- **Màn gọi video Điều hành buổi (16/12/2026):** khi nối Zoom thật, kiểm tra khung Zoom nhúng (`#mq-zslot`) phủ kín màn chờ `.mqh-zcall` (màn chờ nằm dưới, `z-index` 0) ở cả máy tính và điện thoại; phía học viên kiểm tra `.mq-zheld` (đang kết nối, đang chờ cho vào) hiện ảnh tròn có vòng sóng. Chưa có trạng thái riêng cho "camera học viên tắt" hay "học viên rời phòng" trong khung: hiện do Zoom tự hiện.

- **Tiện ích chặn quảng cáo (16/12/2026):** admin, Cổng Mentor đã đổi tiền tố class sang `qtr-` (docs/10 mục 15). Vài tháng một lần chạy `node scripts/adblock-lists.js` để cập nhật danh sách quy tắc rồi chạy smoke test; class mới không đặt tên bắt đầu bằng ad-, ads, banner, sponsor, popup-ad. Nếu sau này đặt quảng cáo, khuyến mãi thật trong app, tránh cả tên như `promo-banner`.

## Chia trang phía máy chủ (17/12/2026)

- App, admin, Cổng Mentor đã chia trang trên trình duyệt (`A.pager`, docs/10 mục 20) nhưng vẫn tải toàn bộ danh sách. Khi có máy chủ và dữ liệu thật lớn (lượt gặp Mentor, tin nhắn, phản ánh, yêu cầu tư vấn, đơn hàng, hồ sơ thi): API trả theo trang (`limit`, `offset` hoặc con trỏ) kèm tổng số, lọc trạng thái ở máy chủ; thanh chia trang giữ nguyên, chỉ đổi nguồn dữ liệu. Mức P2.


## Chờ chính sách từ sale (17/12/2026, anh chốt)

- Đã sửa theo anh chốt: gói Trọn bộ + Mentor và Mentor không giới hạn 3 tháng ghi rõ "hỏi bài, chữa bài ngắn khi gọi video" (`src/js/account.js`); popup tư vấn trong app nói "trung tâm nhắn Zalo" thay vì "gọi lại" (`CONSULT.intro`, `CONSULT.doneText` trong `src/js/data/settings.js`, sửa được ở admin app). Liên hệ ưu tiên Zalo, đồng bộ với web giới thiệu.
- **Việc tồn:** khi sale gửi chính sách mới (học phí, quyền lợi Mentor, đổi khóa, hoàn phí), rà lại toàn bộ câu chính sách và bảng giá: `PLANS`/`BUNDLES`/`MENTOR_*` trong `account.js`, câu đổi khóa 7 ngày ở trang Thanh toán, cùng web giới thiệu (Học phí, Hỏi đáp, landing v3). Web đã bỏ câu "Hơn 300 học viên đạt mục tiêu IELTS" vì chưa có số đối chiếu; có số thật thì thêm lại qua Quản trị web.

## Thông báo phần Mentor: việc còn để sau (17/12/2026)

- Học viên mất mạng giữa lúc chờ / trong phòng: hiện chưa có báo riêng (lần gửi máy chủ lỗi mạng chỉ trả rỗng). Nên có dòng báo trong trang "Mất kết nối, app đang thử lại" (bảng ở docs/10 mục 24).
- Ghi nhật ký khi app tự mời một người ra khỏi Zoom (người lạ, sau Xong lượt) kèm lý do, để tra khi Mentor hỏi "sao học viên bị đẩy ra".

## Đợt 5 hàng chờ Mentor: việc trước khi chạy thật (17/12/2026)

- Lịch sử gặp Mentor, ghi chú riêng: gắn theo mã học viên của máy (`itts-mq-uid`, như mọi dữ liệu Hỏi Mentor). Khi app có đăng nhập tài khoản thật, nối mã này vào tài khoản để đổi máy vẫn thấy lịch sử. `myhist` đọc cả trang Sheet hàng chờ mỗi lần (2 phút/lần mỗi học viên): Sheet quá vài nghìn dòng thì nên lập chỉ mục theo `owner` hoặc tách trang lưu trữ.
- Đồng ý chia sẻ với Mentor (chuyên gia BVDLCN góp ý 18/12/2026): khi có tài khoản thật thì lưu đồng ý theo tài khoản (hiện theo máy + `cAt` trong từng lượt); rút đồng ý nên báo máy chủ và quy định dữ liệu cũ giữ hay xóa; trang chính sách cần mục riêng "Hỏi Mentor" (dữ liệu gửi, Mentor là nhân sự trung tâm, thời gian lưu, cách rút, cuộc gọi không ghi hình); học viên dưới 16 tuổi cần cha mẹ đồng ý; nếu sau này ghi hình buổi gọi thì phải có đồng ý riêng (dữ liệu nhạy cảm); quy định thời gian lưu câu hỏi, tệp, ghi chú; nơi lưu tệp (Google) ghi vào chính sách.
- Hết ca trực Mentor (18/12/2026), góp ý người duyệt và chuyên gia vận hành để sau: báo học viên khi bị chuyển phòng / chuyển sang tin nhắn vì ca tự kết thúc (giữ thứ tự), nút "Chờ Mentor ca sau"; giờ lượt cuối cho học viên; trực ngoài khung giờ rảnh 30 phút thì hỏi còn trực không; mất mạng: sau 1 phút ngừng nhận người mới, khôi phục phòng nếu quay lại trong 5 phút; giữ màn hình sáng (`navigator.wakeLock`) khi trực trên điện thoại; máy chủ `cutAt` cắt lượt cuối ở ranh giới hai khung giờ nối nhau (lỗi có từ trước); khung giờ riêng theo phòng chưa tính khi báo hết ca; chữ "3 phút" trong `mOnDuty`/`mAutoConn` phải sửa tay nếu đổi `MQ_LIVE_MS`. Ghi lý do kết thúc ca (bấm tay / hết giờ rảnh / mất kết nối) lên máy chủ để quản trị xem trong báo cáo; báo cho học viên khi bị chuyển phòng vì phòng cũ tắt; thử thật trên máy để tab nền lâu (trình duyệt làm chậm hẹn giờ còn khoảng 1 nhịp/phút, ngưỡng 3 phút vẫn đủ nhưng cần xác nhận với Safari, máy Mac ngủ).
- Lịch sử gặp Mentor, việc nên làm tiếp (chuyên gia góp ý 17/12/2026): ô "Đã làm" cho từng việc Mentor giao; mục gộp "Việc Mentor giao" qua mọi lượt; sửa ghi chú ngay trong lịch sử (hiện chỉ sửa trong phòng); đồng bộ ghi chú khi mở 2 thẻ (sự kiện `storage`); `CacheService` cho `myhist` theo học viên; lượt đã bị đẩy khỏi bộ nhớ đệm thì `mynote` tìm và ghi vào dòng Sheet (hiện trả `not_found`, ghi chú giữ trên máy).

- Chưa làm, góp ý của chuyên gia vận hành (để sau): hỏi xác nhận khi học viên bấm "Rời phòng, xong lượt"; cho người bị gián đoạn lượt lên đầu hàng khi xếp lại; ghi chú riêng chỉ lưu trên máy (đổi máy là không thấy), cân nhắc lưu lên máy chủ; `S.off` đang tính theo máy Mentor, một máy trực nhiều phòng mà kết thúc một phòng thì các phòng kia tạm không được gia hạn 2 phút (an toàn vì hạn trực 10 phút); mất CacheService thì `S.off` mất theo.
- Phát hiện vắng nhanh hơn khi Mentor đang thấy Zoom, dải "Mất kết nối, lượt vẫn giữ… Đang vào lại" cho học viên, hai tab cùng mở phòng: phối hợp với thread Thông báo phần Mentor.

- Từ 31/12/2026 học viên mẫu chỉ ở bản học thử `/hoc-thu` (docs/02 mục Bản học thử), hộp đăng nhập không nhận `demo`. Tên mẫu theo máy (`A.demoWho`, `RULES.demoNames`, `itts-demo-who`) chỉ còn cho quản trị, bài kiểm: khi tắt Tài khoản mẫu thì không dùng tới, nhưng trước khi chạy thật nên xóa danh sách tên mẫu và nhánh `A.demoWho` trong `src/js/demo.js`, `src/js/views/checkout.js`.
- Khung video nổi kéo góc, cạnh và chụm hai ngón: đã kiểm bằng Zoom giả (Playwright). Cần thử lại trên Zoom thật (máy tính và điện thoại thật), nhất là chụm hai ngón trên iPhone khi Zoom đang có người bật camera.
- **Bộ kiểm hai phía buổi Mentor (17/12/2026):** `scripts/mentor-e2e.js` chạy Zoom giả, máy chủ giả. Khi có Zoom thật cần thử tay: (1) camera Mentor tự tắt khi hết lượt: xem tên nút camera của bản SDK đang dùng có nằm trong nhóm tên `CAM_RX` (`mentorq.js`) không; (2) học viên dùng app Zoom điện thoại, tên không có mã lượt: máy chủ dựa vào nhịp trang học viên (15 giây); (3) đo độ trễ thật hai phía theo docs/11 mục 2.
- Cập nhật `scripts/apps-script/mentor.gs` lên Apps Script thật (cờ `lost` khi đóng lượt lúc học viên vắng, nhịp cộng 4 giây khi Mentor thấy Zoom). Chưa cập nhật thì app vẫn chạy, chỉ không có popup "Lượt của bạn đã gặp sự cố". Bản demo chạy không máy chủ cũng không có cờ `lost` (nếu cần thử trên demo thì thêm vào `tick` của `mentorq.js`).

## Tài trợ thành viên: việc trước khi chạy thật (22/12/2026)

- **Tài khoản trên máy chủ:** khóa được tài trợ đang mở trong trình duyệt, nên người rành kỹ thuật tự mở được, đổi trình duyệt phải kích hoạt lại. Có đăng nhập thật (P0) thì suất gắn vào tài khoản, bỏ đếm máy. Luật tài trợ của bản PostgreSQL dùng chung file với bản Google Sheet (docs/luong/afi.md mục Máy chủ).
- **Chuyển mã sang PostgreSQL (31/12/2026):** lúc chuyển hẳn, đặt `AFI_DICH` ở Apps Script trước khi xuất Sheet, để không mã nào dùng được ở cả hai bản. Ba bước ở docs/luong/afi.md mục Máy chủ. Từ 02/01/2027 bản Vercel không hỏi sang Sheet nữa, mỗi bản giữ mã riêng.
- **Xóa hai trường demo và tắt nút điền mã nhanh:** xem dòng 15a3 ở bảng trên.
- **OTP số điện thoại:** mã gắn với số người dùng tự khai lúc tạo tài khoản. Có OTP thì xác nhận đúng chủ số, hết cảnh gõ nhầm. Không dùng để cấm bán suất (anh cho phép, docs/luong/afi.md mục Luật).
- **Xác nhận thanh toán từ cổng:** mức dưới 100% đang tin app báo "đã trả". Có cổng thật thì chỉ webhook được đặt `paidAt`.
- **Mã giảm một phần:** nối bước xác nhận chuyển khoản QR của đơn mua (admin app) với xác nhận đã nhận tiền ở trang Tài trợ (`recv`) để khỏi xác nhận hai lần. (Hoa hồng: anh bảo bỏ hẳn 30/12/2026.)
- **Buổi Mentor 1-1, Giáo viên 1-1 tặng kèm:** app chỉ hiện tổng số buổi được tặng, chưa đếm buổi đã học; trung tâm tự theo dõi tới khi làm phần đếm buổi.
- **Chính sách chờ anh chốt:** suất đã học rồi thu hồi có trả lại trần không; giới hạn một người dùng nhiều mã (hiện cộng dồn tháng); gia hạn theo học kỳ; thời gian giữ số điện thoại thành viên.
- **Giờ làm việc của trung tâm (anh chốt 30/12/2026):** 9:00 đến 21:00, thứ Hai đến thứ Bảy, ô `CONTACT.hours` (admin › Liên hệ). Hiện ở chân trang app và web, câu giờ xác nhận đơn (`A.ordWhen`). Khác giờ trực Mentor (`MENTOR_ROOM.slots`).

## Mentor tự giao bài, không qua xuất bản (đề xuất 23/12/2026, chưa làm)
Hiện bài thầy giao nằm trong nội dung bài học (`S.tasks`), phải xuất bản mới tới học viên, nên giáo viên không giao được bài trong ngày. Cách làm:
1. `bai.gs`: thêm tab `Bai giao` (mã, khóa, bài học, tên, đề, link, người giao, lúc, đã gỡ); `mentor_bai_tput`, `tdel` cần mật khẩu quản trị hoặc mã riêng của Mentor (không nhận mã dùng thử), `tlist` cho học viên đọc theo khóa.
2. `src/js/homework.js`: `tasks(S)` ghép bài trong nội dung với bài từ máy chủ, giữ bản tải gần nhất trên máy để mất mạng vẫn thấy; trang gom bài và số trên mục lục dùng chung hàm này.
3. `src/admin/homework.js`: nút Giao bài ở Bài học viên nộp (chọn khóa, buổi, tên, đề), có ở cả quản trị và Cổng Mentor; gỡ bài đã có người nộp thì chỉ ẩn, không xóa bài nộp.
4. Quyết trước khi làm: giao cho cả khóa hay từng nhóm học viên (app chưa có lớp), và bài giao muộn có hiện ở buổi đã học xong không.

## Còn lại sau vòng chấm 10 (23/12/2026)

Điểm từng vòng ở docs/15. Lỗi nặng đã sửa (docs/02 "Sửa sau vòng chấm 10"). Các mục dưới gom lại làm một lượt, sửa xong mới chấm tiếp.

**App**
- Thi thử VSTEP: ô tự chấm Viết, Nói đứng trước bài mẫu, nên để sau.
- Trang chặng TOEIC trên máy tính: ba nút cùng hàng bị tràn.
- Số câu sai ở Trang chủ và trong Sổ câu sai lệch nhau, bấm vào mở sai thẻ.
- Khả năng đạt: nói rõ mới tính từ Nghe và Đọc.
- Khách quay lại chưa được mời học tiếp bài học thử đang dở.
- Trạng thái Mentor còn hai cách nói.
- Tranh trong thi thử không tải được thì chưa có nút Tải lại như trong bài học.
- Ngưỡng xếp trình độ đầu vào (5/10 là A2) cần giáo viên xem lại.

**Quản trị**
- Yêu cầu tư vấn chỉ nằm trên máy khách, chưa về máy chủ.
- "Xem trên app" với chữ dành cho khách mở nhầm màn đã đăng nhập.
- Lịch sử thay đổi chưa ghi tên ô đã sửa. Cấp mật khẩu tạm chưa hỏi lại tên học viên.

**Cổng Mentor**
- Phòng khác chưa nhận được hàng chờ của phòng đang hỏng.
- Tin nhắn hỏi chưa hiện hạn trả lời.
- Sắp hết ca mà vẫn còn ca sau thì lời nhắn cho học viên nên nói ca sau.

**Web**
- "Xem giá và chọn số tháng" nhìn như ô tích, nên đổi thành dòng bấm.
- Thi gấp mà không kịp thì nút chính vẫn đăng ký lộ trình dài.
- Đầu trang chủ trên máy tính chưa có Học thử.
- TOEIC: tin nhắn Zalo và câu về bài kiểm trình độ chưa hợp với kỳ thi chỉ Nghe, Đọc.

**Cần người thật, việc thật** (chưa có thì điểm Tin cậy khó lên 9): người và giờ xác nhận đơn, giá và tài khoản nhận tiền chính thức, chính sách hoàn tiền, người trực Mentor, người chấm Viết và Nói kèm hạn trả bài, người đưa bản nháp quản trị lên app, đủ bài TOEIC, bằng chứng của giáo viên, lời học viên thật, thử ghi âm trên iPhone.
