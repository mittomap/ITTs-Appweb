# CLAUDE.md: repo APP (mittomap/itts-appweb)

> **LUÔN GIỮ (anh, 22/12/2026): đổi một nơi thì mọi nơi liên quan đổi theo trong cùng đợt** (app, admin, Cổng Mentor, web, Quản trị web, video, tour, trợ lý bé, docs, sơ đồ tri thức, trang gom link, voucher và QR). Tra bảng "Đổi cái này, phải xem những nơi này" ở đầu [docs/checklist-dong-bo.md](docs/checklist-dong-bo.md), chạy `node scripts/dong-bo-test.js --chat`. Còn sót thì chưa báo xong.

> **GitHub không gửi mail cho anh (anh dặn 23/12/2026):** lượt chạy hỏng vẫn xanh, lỗi ghi ở commit. Đẩy xong, đợi lượt chạy xong rồi tự đọc: `node scripts/bao-loi.js xem`; có ✗ của mình thì sửa. Không hủy tay lượt chạy, không tạo issue, bình luận, không để workflow mới đỏ.

> **Repo này = [app]**: app học viên (`index.html`), trang quản trị app (`admin.html`), Cổng Mentor (`mentor.html`).
> **KHÔNG phải** web giới thiệu thetutors.edu.vn: web nằm ở repo **mittomap/itts-app-web-info** ([web], có `CLAUDE.md` riêng).
> **Trang của app là các `page.tsx` trong `next/app/`** (anh, 29/12/2026). main KHÔNG giữ trang html: `index.html`, `admin.html`... của bản tĩnh (đội ngũ dùng, bộ kiểm chạy) do `node scripts/khung.js` dựng ra, nằm trong `.gitignore`. Vừa kéo main về thì chạy lệnh đó (`build.sh`, `may-chu.py`, `smoke-test.js` tự chạy).
> "Web" anh nói mặc định là web giới thiệu. "Quản trị web" là admin của web giới thiệu, không phải `admin.html` ở đây.

Đọc tiếp: **[docs/00-so-do-tri-thuc.md](docs/00-so-do-tri-thuc.md)** để **chọn luồng**, rồi mở **đúng một file** trong `docs/luong/` (việc gì sửa file nào, đọc docs nào):

| Luồng | File |
|---|---|
| Học VSTEP, APTIS (chung cấu trúc) | `docs/luong/hoc-vstep-aptis.md` |
| Học TOEIC (video tương tác) | `docs/luong/hoc-toeic.md` |
| Trang bán, giá, thanh toán, trang khách | `docs/luong/ban-khoa.md` |
| Hỏi Mentor, Cổng Mentor | `docs/luong/hoi-mentor.md` |
| Tài trợ thành viên câu lạc bộ: quản lý, trưởng nhóm, voucher, máy chủ | `docs/luong/afi.md` |
| Tài liệu thầy gửi, bài thầy giao, nộp bài, chấm điểm | `docs/luong/bai-nop.md` |
| Đăng ký thi: học viên gửi thông tin, tuần muốn thi; trung tâm tìm lịch | `docs/luong/dang-ky-thi.md` |
| Trợ lý bé (bấm bé để hỏi), Thư viện kiến thức trợ lý | `docs/luong/tro-ly-be.md` |
| Trang quản trị app | `docs/luong/quan-tri.md` |
| Khung app, tài khoản, bé, tour, build, CI | `docs/luong/nen-chung.md` |
| Bản Next.js + PostgreSQL (`next/`, đã chạy trên Vercel để thử, đội ngũ chưa chuyển sang) | `docs/luong/next-postgres.md` |
| Web phải theo app chỗ nào | `docs/luong/lien-ket-web.md` |

**Bản đồ tri thức đi cùng mọi lần đẩy (anh, 28/12/2026):** không chỉ khi đổi cấu trúc. Trước khi đẩy chạy `node scripts/so-do-test.js --doi`: đọc lại dòng nó chỉ ra trong `docs/00`, `docs/luong/` và bảng "Đổi cái này", dòng nào còn tả kiểu cũ thì sửa trong lần đẩy đó. Báo cáo nào cũng có dòng **"Bản đồ tri thức"**: đã sửa gì, hoặc vì sao không cần. File, trang mới chưa ai nhắc thì commit mang dấu ✗.

**Nhiều thread cùng lúc:** mỗi thread giữ một luồng, tính năng mới để ở file riêng của luồng; sửa file chung (`pages.js`, `account.js`, `settings.js`, `admin.js`, `app.css`...) thì theo luật ở docs/00 mục 3.

**Tiết kiệm token (anh dặn, bắt buộc):** đi từ sơ đồ tới đúng luồng, đúng file, không đọc hết các luồng, không dò cả repo. Không đọc trọn file dài (docs/02 hơn 1.000 dòng, `admin.js`, `app.css`...): `grep -n` tên trong sơ đồ rồi đọc đoạn quanh đó. Lệnh in nhiều thì cắt bằng `| head`, `| tail`, `| cut -c1-200`; không in `git diff` của `dist/`. Test lỗi thì chạy lại phần lỗi. Sơ đồ sai hay thiếu chỗ mình vừa phải tự dò thì sửa sơ đồ luôn trong lần đẩy đó.

## Lệnh

```bash
./scripts/build.sh                                       # sau mọi sửa trong src/ (cần Node; tự git add dist/, dựng lại trang html của bản tĩnh)
python3 scripts/may-chu.py & node scripts/smoke-test.js # BẮT BUỘC trước khi đẩy (Playwright, cổng 8765)
node scripts/so-do-test.js --doi                           # MỌI LẦN ĐẨY: bản đồ tri thức, bảng "đổi cái này" có theo kịp code không, file vừa đổi phải đọc lại dòng nào (dưới 2 giây)
node scripts/dong-bo-test.js --chat                      # TRƯỚC KHI BÁO XONG: tour, link chết, tên gọi cũ, sơ đồ, ảnh cũ; kèm phía web khi repo web đặt cạnh (~30 giây); smoke-test tự gọi (không --chat)
node scripts/logic-test.js                               # khi đụng điều hướng, nút, con số (tiến độ, hạn, giá): 8 loại học viên + admin + Mentor (~1 phút); smoke-test tự gọi
node scripts/man-rong-test.js                            # khi đụng cỡ hiển thị, lề trang, thanh trên, bé nổi (util.js applyUiZoom, .content, .topbar; docs/10 mục 63) (~30 giây); smoke-test tự gọi
node scripts/co-chu-test.js                              # khi đụng nút Cỡ chữ, chọn phông (phong.js), thanh trên, mã chọn bố cục theo bề rộng màn (co-chu.js, A.khopMan, A.rongMan; docs/10 mục 85, 86) (~3 phút; ANH=/tmp/co chụp từng màn); smoke-test tự gọi
node scripts/thanh-dau-test.js                          # khi thêm, đổi mục hay nút trên thanh đầu trang của khách: số mục, khoảng thở, không tràn (docs/10 mục 87; thước chung với web: thanh-dau-do.js) (~10 giây); smoke-test tự gọi
node scripts/hai-the-test.js                             # khi đụng store.js, việc ghi dữ liệu lúc mở app: ba thẻ mở cùng lúc không đứng máy, dữ liệu sang thẻ kia (~15 giây); smoke-test tự gọi
node scripts/cuon-test.js                                # khi đụng khối đứng yên (sticky), khung cuộn, hộp thoại dài: 28 màn, 7 cỡ màn hình (~1 phút); smoke-test tự gọi
node scripts/the-chang-test.js                           # khi đụng thẻ chặng, con đường ở Trang chủ (TheChang.tsx, A.heroCta, A.myCourse), tên bài kiểm tra (~30 giây); smoke-test tự gọi
node scripts/bieu-do-tien-do-test.js                     # khi đụng biểu đồ đầu trang Tiến độ (BieuDo.tsx, tien-do-mau.js, A.tienDo.bieuDo): 6 ca số liệu, 5 cỡ màn, vẽ đúng trị số, nhãn không đè (~30 giây; ANH=/tmp/bd chụp từng ca); smoke-test tự gọi
node scripts/dung-bai-test.js                            # khi đụng con đường, đường bài (TheChang.tsx, duong.tsx, duong-buoi.js), cột bài trong màn học (MucLuc.tsx), A.url.lesson: bấm từng ô, so bài ghi trên ô với bài mở ra và cột trái, 18 chương trình (docs/10 mục 91) (~1 phút; chỉ một khóa: thêm mã khóa); smoke-test tự gọi
node scripts/link-chu-test.js                            # khi thêm link, nút dẫn đi trang khác, đổi địa chỉ, đổi tên mục menu: 6 loại người dùng, menu quản trị, Cổng Mentor: chữ trên link khớp trang mở ra, địa chỉ lấy từ A.url.* không chép tay (docs/10 mục 91) (~1 phút; chỉ một vai: thêm tên vai; menu); smoke-test tự gọi
node scripts/dong-ky-thi-test.js                         # khi đụng ô ngày thi, mục tiêu ở Lộ trình, Hồ sơ (DongKyThi.tsx, A.examRows, A.examDateOf, A.setExamDate ở pages.js): mỗi kỳ thi một dòng, mỗi kỳ một ngày (~20 giây; ANH=/tmp/dk chụp từng ca); smoke-test tự gọi
node scripts/duong-ngay-test.js                          # khi đụng Toàn bộ lộ trình (DuongNgay.tsx, khuc() ở plan.js, duong-buoi.js): 11 tình trạng học viên, 5 cỡ màn (~90 giây; ANH=/tmp/dn chụp từng ca); smoke-test tự gọi
node scripts/khung-de-test.js                            # khi đụng khung màn làm đề Thi thử, Luyện tập (khung-de.tsx, kd- ở app.css: cột trái, bảng nghe, bảng nói, chân thẻ; docs/10 mục 70) (~40 giây); smoke-test tự gọi
node scripts/nghe-do-test.js                             # khi đụng lượt nghe ở Thi thử (nghe-do.ts, phat ở mayVstep.ts, mayNhieuPhan.ts, A.tts.play): tải lại trang, mất mạng thì nghe tiếp, không thêm lượt (~20 giây); smoke-test tự gọi
node scripts/ghim-test.js                                # khi đụng thanh phần thi, số câu ở Thi thử, Luyện tập (thanh-ghim.tsx, --ghim, thanh đầu bài) (~1 phút); smoke-test tự gọi
node scripts/ngat-dong-test.js                             # khi thêm khối, đổi cột, cỡ chữ, bề rộng: chữ rớt lẻ, gãy cụm, xuống dòng khi còn chỗ, tràn (docs/10 mục 62; ~2 phút; thêm loại người dùng, cỡ mt,bang,dt,nho để chạy một phần); smoke-test tự gọi
node scripts/url-test.js && node scripts/link-test.js     # khi đụng URL / điều hướng (địa chỉ không dấu #: đọc A.loc.hash, không đọc location.hash) (các test khác: docs/03 mục 4)
node scripts/afi-test.js                                 # khi đụng tài trợ thành viên (afi*.js, tai-tro.*), checkout.js, login.js, mentor.gs (~2 phút, máy chủ giả)
node scripts/tai-tro-test.js                             # khi đụng luật tài trợ, máy chủ (afi-luat.gs, afi.gs) (~10 giây); smoke-test tự gọi; bản PostgreSQL: cd next && npm run kiem-tai-tro
node scripts/exam-off-test.js                            # khi thêm màn có liệt kê kỳ thi, khóa; ẩn, mở lại TOEIC (EXAMS.on, A.examOff): kiểm cả hai trạng thái (~1 phút); smoke-test tự gọi
node scripts/dang-ky-thi-test.js                         # khi đụng Đăng ký thi (views/examreg.js, admin/examregs.js, thi.gs) (~40 giây, máy chủ giả); smoke-test tự gọi
node scripts/tieng-test.js                               # khi đụng chỗ chấm từng câu, tiếng báo đúng sai (tieng.js) (~30 giây)
node scripts/dung-tieng-test.js                         # khi đụng A.tts, chỗ phát tiếng, nút sang câu, rời bài: tiếng cũ phải dừng, kể cả giọng tải chậm (docs/10 mục 90) (~45 giây); smoke-test tự gọi
node scripts/doc-chon-test.js                            # khi đụng đọc đáp án khi bấm chọn (doc-chon.js), ô đáp án, dạng câu mới (~30 giây); smoke-test tự gọi
node scripts/homework-test.js                            # khi đụng tài liệu, bài thầy giao (homework.js, bai.gs, mentor.gs) (~1 phút, máy chủ giả)
node scripts/assist-test.js && node scripts/assist-ui-test.js && node scripts/assist-nut-test.js && node scripts/assist-mo-test.js   # khi đụng trợ lý bé (assist*.js, hoi.gs) hoặc giá, chặng mà bé đọc (~2 phút); smoke-test tự gọi
./scripts/kiem-nhanh.sh                                  # chạy trọn bộ kiểm song song (~12 phút thay vì ~30), thay cho smoke-test.js; nhật ký /tmp/kiem/
node scripts/bo-cuc-test.js                               # khi đụng bố cục, chỗ chọn, khối đầu trang (docs/14 mục 4); soi đủ mọi loại người dùng: bo-cuc.js; smoke-test tự gọi
node scripts/can-doi-test.js                              # khi thêm khối, thẻ, đụng thẻ giá (chỉ thẻ giá: thêm the-gia), cột, form: khối lệch trục, nhãn xa nút, thẻ rỗng ruột, trộn canh lề (docs/10 mục 66; ~1 phút); smoke-test tự gọi
node scripts/toc-do.js                                   # đo tốc độ như máy yếu, mạng 3G nhanh (~3 phút); chấm điểm 10 hạng mục theo docs/15-thang-cham.md
node scripts/goi-test.js                                  # khi đụng gói tải trước, tải sau (chia-goi.js, sessionsload.js) hoặc thêm file JS (~2 phút); đo máy yếu, 3G: toc-do.js; smoke-test tự gọi
node scripts/van-hanh-test.js                            # chuyện chạy đúng mà ngoài đời không ổn (docs/14): chặng bắt đầu, lời khuyên lộ trình, bán thật, ghi âm, lưu nháp; smoke-test tự gọi
node scripts/hoc-test.js                                 # khi đụng màn học, menu Thêm, Nối cặp, Luyện nhanh, sw.js (mất mạng): đi như học viên, điện thoại + máy tính; smoke-test tự gọi
node scripts/luyen-them-test.js                         # khi đụng phần luyện thêm (them: 1 ở parts): nằm cuối bài, có nhãn, không chặn bài sau (~1 phút)
node scripts/bam-test.js                                 # khi đụng màn học, nút, hộp thoại: bấm nhanh hai lần, nút đứng yên (mọi dạng câu, 7 khóa, ~2 phút); smoke-test tự gọi
node scripts/nghe-chung-test.js                           # khi đụng màn học: các câu nghe chung một đoạn để chung một màn, chấm một lượt, lời thoại (docs/10 mục 57) (~30 giây); smoke-test tự gọi
node scripts/kem-giang-test.js                            # khi đụng màn học, câu viết, nói, tự luận: bài giảng nằm cạnh ô làm bài, máy tính + điện thoại (docs/10 mục 64) (~30 giây); smoke-test tự gọi
node scripts/mot-cau-test.js                              # NGUYÊN TẮC CỨNG: màn học luôn một câu mỗi màn (docs/10 mục 57), quét mọi bài mọi khóa (~12 phút; chỉ một khóa: thêm mã khóa); smoke-test tự gọi
node scripts/tailwind-test.js                            # khi đụng className, class="...", CSS: lớp Tailwind gõ sai, trùng tên lớp viết tay, CSS sinh ra còn mới (docs/17; ~1 giây); smoke-test tự gọi
node scripts/lop-chung-test.js                           # khi thêm lớp CSS: tên trạng thái (.cur, .on, .ok) không mang kiểu bố cục đứng một mình (dưới 1 giây); smoke-test tự gọi
node scripts/icon-test.js                                # khi thêm, đổi icon, dán SVG: một bộ Tabler qua react-icons, bảng src/icon-bang.json (docs/10 mục 94) (dưới 1 giây); smoke-test tự gọi
node scripts/bo-tim-test.js                               # khi đụng content.js (mở nháp cũ), lời bé, tour: không còn chữ, ô nào về tim, XP (~5 giây); smoke-test tự gọi
node scripts/so-cau-test.js                              # khi đụng cách đếm câu, đầu phần, màn xong phần, cột bài (docs/10 mục 60): số câu cộng lại phải khớp, mọi khóa (~1 phút); smoke-test tự gọi
node scripts/meo-test.js                                 # khi đụng màn học (next/man/bai-hoc/), mẹo (lộ đáp án), Mini-test, đếm câu, nút Quay lại (dialog.js); smoke-test tự gọi
node scripts/khuyen-nghi-test.js                         # khi đụng gợi ý tốc độ, số giờ ít nhất, câu chưa kịp (goal-calc.js: R.adv, A.goalSay): quét mọi tổ hợp, so app với web (~30 giây); smoke-test tự gọi
node scripts/kem1-test.js                                # khi đụng Mentor, Giáo viên 1-1 (A.TUTOR ở data/ban.js, hàm k1* ở goal-calc.js, kem1.tsx, tab Mentor, Giáo viên 1-1): giá, bao gồm gì, từng loại khách (~30 giây; ANH=/tmp/kem1 chụp từng ca); smoke-test tự gọi
node scripts/quyen-mentor-test.js                         # khi đụng gói Mentor (A.mentor), mentor.gs mqQuyen, order.gs, tk.gs, quyen-mentor.ts: ca mẫu, máy chủ và app tính ngày như nhau (~10 giây); smoke-test tự gọi
node scripts/ban-test.js                                 # khi đụng giá tháng, chiến dịch ưu đãi, gói Mentor, học 1-1, gói chung VSTEP + APTIS (goal-calc.js, ban.js, account.js, checkout.js, afi.js) (~20 giây); smoke-test tự gọi
node scripts/ca-mau-test.js                               # khi đụng lời khuyên, con số ở phần tư vấn: 20 người thật có đáp án viết sẵn (docs/14 mục 9) (~30 giây; ca còn dưới 3 tuần chạy đủ 7 thứ trong tuần; NGAY=2027-01-04 chạy như đang ở ngày đó; CHU=1 ANH=/tmp/ca in lời khuyên, chụp màn cho người duyệt); smoke-test tự gọi
node scripts/goi-y-goi-test.js                           # khi đụng lời khuyên chọn gói, số tháng, thêm Mentor (A.goalAdvise ở goal-calc.js): quét hơn 15.000 tổ hợp, so app với web (~20 giây); smoke-test tự gọi
node scripts/tu-van-loai-test.js                        # khi đụng Tư vấn, lời khuyên, tốc độ chọn sẵn: 22 loại người dùng (khách, chưa mua, đang học, hết hạn, còn Mentor, TOEIC, đơn chờ...), BANG=1 in bảng app khuyên gì (~20 giây); smoke-test tự gọi
node scripts/toc-do-test.js                              # khi đụng tốc độ học, chương trình từng tốc độ (toc-do.js, goal-calc.js, bảng ở admin); smoke-test tự gọi (~15 giây)
node scripts/loai-hv-test.js                             # khi thêm, ẩn khối ở Trang chủ, menu, Hồ sơ, Luyện tập, Thi thử, thêm nút mời học thử (docs/10 mục 89): khách và 20 loại học viên (docs/16) (~45 giây); smoke-test tự gọi
node scripts/tat-mua-test.js                             # khi thêm nút mua, đụng giỏ hàng, thanh toán, Mua thêm, công tắc A.PAYMENT.buyOn: đang tắt mua thì 11 loại người dùng không thấy nút mua nào (~1 phút); smoke-test tự gọi
node scripts/kho-de-test.js                              # khi đụng trang Luyện tập, Thi thử, hàng tab ba kỳ thi (LuyenTap.tsx, ThiThu.tsx, the-de.tsx, A.testExams) (~1 phút); smoke-test tự gọi
node scripts/chon-gio-test.js                           # khi đụng cửa vào bài Luyện tập, hộp chọn có bấm giờ hay không (A.chonGio), đề mini có bấm giờ (mayTongHop.ts) (~1 phút; ANH=/tmp/cg chụp từng ca); smoke-test tự gọi
node scripts/mau-menu-test.js                          # khi đụng mục menu trái, thanh dưới điện thoại, bảng Thêm, ô học thử và module ở Trang chủ, menu trang quản trị, Cổng Mentor: mỗi biểu tượng một màu (DISPLAY.navMau, MODULES.*.color, docs/10 mục 67) (~15 giây); smoke-test tự gọi
node scripts/gian-cach-menu-test.js                     # khi đụng menu trái app, menu trang quản trị, Cổng Mentor, biến --nav-* (docs/10 mục 88): một thang giãn cách, 9 cỡ màn, chữ không cắt (~30 giây; ANH=/tmp/gc chụp từng ca); smoke-test tự gọi
node scripts/noi-gia-test.js                             # khi thêm màn có giá, giờ trực, thời hạn, số máy; sau mỗi lần thiết kế lại một màn: giả bản xuất bản có mọi con số khác hẳn, màn nào còn số cũ là gõ tay (~1 phút); smoke-test tự gọi. Web: kiem-tra-noi-gia.js
node scripts/nhom-viec-test.js                           # khi đổi cách bán, tên gọi, gói Mentor: mở mọi màn của 10 vai (kể cả màn sau khi mua, admin, Cổng Mentor), soi chữ cũ, nút sai logo, màu kênh (Zalo, gọi, tư vấn: docs/10 mục 52b) (~30 giây); smoke-test tự gọi
node scripts/tester-that.js                              # đi trên app, web, máy chủ ĐANG CHẠY THẬT, chỉ đọc (~1 phút); GitHub tự chạy sau mỗi lần đẩy và 7:00 sáng
node scripts/tin-nhan-test.js                            # khi đụng tin viết sẵn gửi Zalo (A.zaloMsg, A.zaloGo) (~20 giây); smoke-test tự gọi
node scripts/module-test.js                              # khi đụng 7 màn Module khác viết bằng React (next/man/module/, từ vựng, luyện gõ...) (~30 giây); smoke-test tự gọi
node scripts/man-react-test.js                           # khi đụng Đăng ký thi, Tiến độ, Sổ câu sai, Hồ sơ, Lộ trình, Trang chủ, Khóa học, trang khóa, Luyện tập, Thi thử viết bằng React (next/man/) (~40 giây); smoke-test tự gọi
node scripts/huong-dan-mot-lan-test.js                  # khi đụng hướng dẫn tự hiện (tour.js: plan, auto, A.tourLai): quản trị, học viên chỉ thấy một lần (~30 giây); smoke-test tự gọi
node scripts/be-an-test.js                               # khi đụng bé nổi, lời bé, hộp Liên hệ, hộp Hướng dẫn (tutor.js, bubble.js, hub.js): đã đăng nhập thì bé ẩn, chỉ hiện khi có lời cần nhắn (docs/10 mục 73) (~30 giây; ANH=/tmp/be chụp từng ca); smoke-test tự gọi
node scripts/nut-dau-trang-test.js                      # khi đụng nút trên thanh đầu trang (.topbar, .l-top, .qtr-top): cùng cao, bo góc, cỡ chữ, cỡ hình, khoảng cách, 6 loại người, 9 cỡ màn (docs/10 mục 87) (~40 giây; ANH=/tmp/nd chụp từng ca); smoke-test tự gọi
node scripts/the-lat-test.js                             # khi đụng thẻ lật từ vựng (TheTu ở ThanCau.tsx, .fc, .vflash): xám khi chưa lật, xanh khi đã lật, không nhảy hàng (docs/10 mục 82) (~40 giây; ANH=/tmp/tl chụp từng ca); smoke-test tự gọi
node scripts/o-chon-test.js                              # khi đụng ô chọn <select>, danh sách xổ xuống (o-chon.js, phần o-chon ở app.css; docs/10 mục 68) (~20 giây); smoke-test tự gọi
node scripts/bieu-do-chang-test.js                       # khi đụng biểu đồ chặng ở Học thử, Học phí (BieuDoChang.tsx, mau-chang.ts), số giờ từng chặng (~40 giây; ANH=/tmp/bd chụp từng ca); smoke-test tự gọi
node scripts/khung-khach-test.js                        # khi thêm, đổi đường dẫn, link trên trang khách, trang chặng của khách (ChangKhach.tsx): thanh khách không nằm trên thân app (docs/10 mục 93) (~1 phút; ANH=/tmp/kk chụp); smoke-test tự gọi
node scripts/khoa-test.js                                # khi đụng trang khóa (next/man/khoa-hoc/MotKhoa.tsx, views/khoa.js), cột danh sách bài trong màn học, link tới một chặng (~30 giây); smoke-test tự gọi
node scripts/hoc-thu-test.js                            # khi đụng bản học thử (auth.js try*, hoc-thu-mau.js, hoc-thu-chon.js, tour thu, KhoaModule.tsx), thêm khóa localStorage, thêm chỗ gọi máy chủ: 4 học viên mẫu, màn chọn, tour, cách ly (~1 phút; ANH=/tmp/ht chụp từng màn); smoke-test tự gọi
node scripts/doi-chang-test.js                          # khi đụng quyền học, tài khoản demo, quản trị, ô tốc độ, hộp Đổi chặng, thêm chương trình tốc độ: 5 loại tài khoản, 18 chương trình VSTEP, APTIS đều phải hiện bài (~1 phút); smoke-test tự gọi
node scripts/nguon-test.js                               # khi sửa tay bài lấy từ OLMS, tên bài theo OLMS (data/nguon.js); soi app không còn nhãn OLMS, Demo (~15 giây); smoke-test tự gọi
node scripts/cao-the-test.js                             # khi đụng thẻ khóa ở trang Khóa học (TheMucTieu ở next/man/khoa-hoc/the.tsx, .g-own1, .hz-g): chiều cao tối đa, đủ thành phần (~20 giây); smoke-test tự gọi
node scripts/da-mua-test.js                              # khi đụng form tư vấn của người đã mua, hạn gói, khối mua thêm ở màn khách (goal-left.js, goal.js, guest.js) (~1 phút); smoke-test tự gọi
node scripts/kip-test.js                                 # khi đụng kịp / chưa kịp, khả năng đạt (goal-calc.js, plan.js): Tư vấn, Lộ trình, Trang chủ phải nói giống nhau (~20 giây); smoke-test tự gọi
node scripts/sat-thang-test.js                           # khi đụng số tháng gợi ý, câu dưới thanh số tháng (goal-calc.js, A.moFit, goal-left.js) (~20 giây); smoke-test tự gọi
node scripts/mot-khung-test.js                          # khi đụng Tư vấn lộ trình, khối giá ở kết quả tư vấn (next/man/tu-van/, khach/KetQuaKhach.tsx, goal-calc.js): vừa một khung hình ở 5 cỡ, giá và nút chính luôn thấy (docs/10 mục 71) (~1 phút; ANH=/tmp/khung chụp); smoke-test tự gọi
node scripts/so-gio-test.js                              # khi đụng số phút, số buổi, số tuần (A.partMins, plan.js, goal-calc.js): tư vấn, trang chặng, Lộ trình phải khớp (~20 giây); smoke-test tự gọi
node scripts/hoc-vien-test.js                            # khi đụng admin Học viên, cấp, thu hồi gói, tạm khóa (hoc-vien.js, thu-hoi.js, dong-bo.js, tk.gs) (~40 giây, máy chủ giả; ANH=/tmp/hv chụp từng ca); smoke-test tự gọi
node scripts/nhan-vien-ui-test.js                        # khi đụng trang Nhân viên, Chờ duyệt, menu quản trị, thêm nút hay việc hỏi ngầm ở trang quản trị (nhan-vien.js, A.nvQt): từng chức danh đăng nhập thật (~1 phút, máy chủ giả; ANH=/tmp/nv chụp từng ca); smoke-test tự gọi
node scripts/nhan-vien-test.js                           # khi đụng nhân viên, quyền từng chức danh, chính sách chờ duyệt (nv.gs, nhan-vien.ts), thêm action máy chủ cho nhân viên (~5 giây, máy chủ giả); bản PostgreSQL: cd next && npm run kiem-api; smoke-test tự gọi
node scripts/cua-qt-test.js                              # khi đụng cửa vào trang quản trị (cua.js, admLogin, auth.js), thêm trang admin cần dữ liệu học viên: hỏi mật khẩu một lần, không trang con nào hỏi lại (~40 giây, máy chủ giả; ANH=/tmp/cua chụp từng ca); smoke-test tự gọi
node scripts/ma-gioi-thieu-test.js                       # khi đụng mã giới thiệu lúc tạo tài khoản (login.js, dong-bo.js, A.afi.moCap, ma.gs, admin ma-gioi-thieu.js): tự mở gói, mã sai, hết hạn, thu hồi (~40 giây; ANH=/tmp/ma chụp từng ca); smoke-test tự gọi
node scripts/do-luong-test.js                           # khi đụng do-luong.js, duong-dan.js, thêm trang hay tham số địa chỉ: Pixel, Tag Manager, cookie, vé tài trợ không lọt (~40 giây; ANH=/tmp/dl chụp màn); smoke-test tự gọi
node scripts/tk-test.js                                  # khi đụng tài khoản, đăng nhập, đồng bộ (auth.js, login.js, dong-bo.js, tk.gs); smoke-test tự gọi
node scripts/dong-vai.js                                 # đóng vai người thật từng bước, nhiều người chung một máy chủ giả (cách dùng: đầu file, docs/14 mục 3)
node scripts/chan-trang-test.js                         # khi đụng khung trang khách (Khung.tsx), chân trang (ChanTrang.tsx, data/chan-trang.js), hoặc web đổi chữ chân trang (~25 giây); smoke-test tự gọi
node scripts/order-test.js                               # khi đụng chuyển khoản QR (checkout.js, order.gs, admin Đơn chuyển khoản): máy chủ giả + trình duyệt; smoke-test tự gọi
node scripts/chinh-sach-test.js                          # khi đụng ô đồng ý, hợp đồng, đổi gói, bảo lưu, 3 thiết bị (hop-dong.js, checkout.js, dong-bo.js, tk.gs) (~20 giây, máy chủ giả); smoke-test tự gọi
node scripts/mentor-e2e.js                               # khi đụng Hỏi Mentor / Cổng Mentor / mentor.gs: học viên + Mentor cùng lúc, máy chủ giả (~8 phút; smoke-test tự gọi khi có đổi phần Mentor, CI chạy riêng)
node scripts/dieu-hanh-test.js                           # khi đụng Điều hành buổi (mentor-phong.tsx, .mqs-main, khung-noi.ts): Phòng Mentor đứng đầu, nút thấy ngay, 9 tình trạng x 7 cỡ màn (~1 phút; ANH=/tmp/dh chụp từng ca); smoke-test tự gọi
node scripts/zoom-cau-hinh-test.js                       # khi đụng đổi phòng, đổi tài khoản Zoom trong admin (zoom-cau-hinh.ts, mqZoomCard, mentor.gs zoomset, roomset) (~30 giây, Zoom giả); smoke-test tự gọi
node scripts/mentor-noi-test.js                          # khi đụng next/man/mentor/, mentor.gs: máy chủ chậm, mất mạng thì không được chạy hàng chờ mẫu; phòng Mentor luôn trên câu hỏi cũ (~1 phút); smoke-test tự gọi
node test/tich-hop/bam-het.cjs                            # bấm mọi kiểu nút, ô ở mọi màn của 7 vai: không lỗi JS, không màn trắng (~8 phút cả bộ, chỉ một vai: thêm tên vai và mt hoặc dt); kiem-nhanh tự gọi
node test/tich-hop/sua-truc-tiep.cjs                      # khi đụng sửa trực tiếp trên app, thêm bước tour, kéo thả, nhập nhiều câu (~25 giây); kiem-nhanh tự gọi
node test/tich-hop/don-hang.cjs                           # khi đụng admin Đơn chuyển khoản: thiếu tiền, hủy, hoàn, mở lại (~15 giây); kiem-nhanh tự gọi
node scripts/olms/cap-nhat-test.js                        # khi đụng scripts/olms/ (tự lấy nội dung OLMS mỗi sáng, docs/06); smoke-test tự gọi
node scripts/olms/hien-thi-test.js                       # khi đụng bài đọc, bài nghe, bảng trong bài (qt.js, rl.js, rich.js; docs/10 mục 52); smoke-test tự gọi
```

Bản Next.js (`next/`): sửa `scripts/apps-script/*.gs` thì sửa cả `next/lib/may-chu/`, kiểm bằng `cd next && npm run kiem` (cần Postgres trống; gồm `kiem-bang`, `kiem-api`, `kiem-bai`); đụng trình soạn, kho bài, dạng câu thì thêm `npm run kiem-10-bai`; thêm bảng, cột, trường JSON thì `npm run so-do` (sơ đồ `docs/so-do-database/`). Đụng công thức, chấm bài, giá, hạn, mã hóa thì `npm run kiem-don-vi` (~20 giây, `test/don-vi/`), đụng máy chủ thì `npm run kiem-tich-hop` (`test/tich-hop/`). Lệnh: docs/luong/next-postgres.md.

Xem nhanh không cần build: `dev.html` (app), `admin.html` (admin). `index.html`, `mentor.html`, `404.html`, các thư mục trang tĩnh (`luyen-tap/`, `admin/`...) do máy dựng, không vào git; `version.json`, `dist/`, `src/man-dau.json`, `src/js/man-react.js`, `src/js/man-sau.js`, `src/js/react-nen.js`, `src/js/icon-net.js`, `src/admin/man-qt.js`, `src/js/mentorq.js`, `src/js/views/mentor.js`, `src/admin/mentor-qt.js`, `src/css/tien-ich.css`, `src/admin/tien-ich-qt.css` (lớp Tailwind) (gói từ `next/man/`, các màn viết bằng React: docs/luong/next-postgres.md) là file SINH RA, không sửa tay.

## Đẩy code (bắt buộc, theo quy trình của anh)

**Trước khi báo xong: chạy hết [docs/checklist-dong-bo.md](docs/checklist-dong-bo.md)** (Danh sách việc kèm theo: đổi X thì làm kèm Y, kiểm bằng Z; có mẫu báo cáo). Gợi ý nhanh: `node scripts/viec-kem-theo.js`. Web, landing, SEO, đo lường, fanpage: `docs/checklist-dong-bo.md` của repo web.


1. `git fetch origin main && git merge origin/main` ngay trước khi đẩy (nhiều thread song song). Xung đột ở `version.json`, `dist/`, `tien-ich.css`, `tien-ich-qt.css`: lấy bản nào cũng được; **`src/thu-tu-ma.json` (thứ tự nạp mã, thêm file .js thì thêm dòng ở đây): giữ đủ dòng của cả hai bên**; file html báo "deleted in main": chọn xóa (`git rm`). Rồi chạy lại `build.sh` (tự dừng nếu rơi file, tự gỡ html lỡ quay lại git).
2. `build.sh` → `smoke-test.js` → commit → `git push origin HEAD:main` rồi `scripts/dua-len-pages.sh` (dựng html, ghi vào nhánh `claude/project-thread-hwxu91` mà GitHub Pages chạy; **không đẩy thẳng main sang nhánh này, không pull hay gộp nhánh này về main**; CI `ci.yml` cũng tự đưa sau khi smoke qua). **Dừng ở đây: không tự lên Vercel** (anh chốt 28/12/2026). Chỉ khi anh nói "đồng bộ" hoặc "deploy" mới chạy `scripts/day-ban-chep.sh <địa chỉ repo bản chép> --day`; repo này là bản gốc, bản chép là repo mà project Vercel của app đang nối, địa chỉ nằm ở bộ nhớ dự án, không ghi vào repo công khai. Không mở PR.
3. Đăng artifact app `LSCkJMtjztdv6jK8soFxGh` (và artifact admin `3hkMLTCkHBXALd3whKPkYc` nếu đổi admin) từ bản đã gộp main. Danh sách file: docs/03 mục 5.
4. Cùng lần đẩy: cập nhật docs/ (02 tính năng, 03 vận hành, 04 việc dev còn làm), tour (`src/js/tour.js`, `TOUR` trong settings); **bản đồ tri thức theo `so-do-test.js --doi` (và docs/00, file này nếu đổi luồng, file chung)**.
5. Đổi tính năng / giao diện học viên → kiểm web giới thiệu có phải sửa theo không (repo web đọc `index.html` đã build của app, ảnh chụp; docs/luong/lien-ket-web.md). Báo cáo có mục "Web giới thiệu" và danh sách file docs/ đã sửa.

**Hiệu quả trước, tiết kiệm sau (anh dặn 22/12/2026):**
- Anh nhớ đâu gõ đó, góp ý tới lẻ tẻ: thread tự ghi từng ý vào checklist để không sót, gom các ý cùng một màn vào một lần sửa, một lần kiểm, một lần đẩy. Tin tới giữa lúc đang làm thì gộp luôn vào lượt đó. Hết ý đang có thì đẩy, không ngồi chờ thêm; lỗi đang làm hỏng app, web thật thì sửa và đẩy ngay.
- Luật tiết kiệm nào làm giảm chất lượng việc đang làm thì không áp dụng cứng: chọn cách tốt hơn, ghi một dòng lý do trong báo cáo. Điều anh đã yêu cầu rõ thì nêu đề xuất để anh quyết, không tự bỏ.

## Mời người duyệt: chuẩn mà ít tốn token (anh dặn 22/12/2026)

1. **Mô hình:** audit, tư vấn, kiểm tra chéo dùng Fable (`Agent`, `model: "fable"`), phần làm giữ mô hình của thread. **Sửa rất nhỏ** (một chữ, một màu, một khoảng cách; không đụng giá, con số, công thức, luồng dùng, lời hứa với học viên) thì không mời ai, không cần ảnh trước / sau: tự kiểm, báo một dòng (anh đồng ý 22/12/2026). Phân vân thì mời Fable.
2. **Soi đúng người trước, mời chuyên gia sau** (docs/14 mục 9, anh dặn 28/12/2026): đổi con số, lời khuyên, luồng thì kể từng tình trạng người dùng thành ca mẫu có đáp án viết trước, máy chạy hết, chụp màn từng ca (đã chọn xong, nội dung dài nhất, cả điện thoại), rồi mới đưa đúng các ảnh đó cho người duyệt. Không ai viết "đạt" trống không: ghi ca đã soi, ca chưa soi. Anh bắt lỗi nào thì thành ca mẫu.
   **Đúng lúc:** luồng mới, công thức, cách bán thì hỏi Fable phương án một lượt ngắn (dưới 15 dòng) trước khi làm. Còn lại gom xong cả màn hay cả luồng, tự xem ảnh, test qua, rồi mời duyệt một lượt. Một người đóng được nhiều vai (UX, sale, học viên); chỉ thêm người khi cần chuyên môn khác hẳn.
3. **Đưa đủ, không thừa:** yêu cầu gốc của anh, đường dẫn ảnh màn đã đổi (máy tính + điện thoại; không có giao diện thì ca vào / ra mong đợi), lệnh `git diff <mốc> -- <file nguồn>` để người duyệt tự chạy (không dán diff, bỏ file sinh ra), số mục nguyên tắc liên quan của docs/10. Không đưa kết luận của mình. Dặn: không sửa file, không đọc cả repo, không chạy lại bộ test; riêng giá, công thức, quyền thì tự thử 2 đến 3 ca, có ca biên.
4. **Trả về ngắn:** tối đa 10 lỗi, nặng trước, mỗi lỗi có chỗ sai, bằng chứng, cách sửa; dòng cuối ghi phần chưa kiểm được. Lỗi nặng (sai tiền, quyền, mất dữ liệu, học viên kẹt, hứa điều app không có) thì báo hết. Chỉ mời lượt sau khi có lỗi nặng, và chỉ kiểm phần vừa sửa; qua 2 lượt vẫn còn thì đổi cách làm, không lặp tiếp.
5. **Lỗi có thể lặp lại** thì viết thành bài kiểm tự động (`smoke-test.js`...), lần sau không nhờ người dò tay.

## Trước khi báo xong: tự hỏi 5 câu (docs/14, anh dặn 22/12/2026)

Đi hết câu chuyện chứa chỗ vừa đổi, từ cửa vào thật tới xong việc: **việc** (người thật tới đây làm gì, bỏ màn này có mất gì), **mạch** (điều đã chọn có còn đúng ở màn sau), **thật** (ai ở trung tâm phải làm, họ biết bằng cách nào), **xấu trời** (làm sai, bỏ ngang, đổi máy, mất mạng, hết hạn), **mắt người** (5 giây đầu hiểu gì). Luồng mới, đổi cách bán thì mời người đóng vai (mức B).

## Nguyên tắc tóm tắt (đầy đủ: docs/10)

- **Số một: logic đúng trước, đẹp sau.** Mỗi màn hỏi: vào từ đâu, ra bằng cách nào, nút có tới đúng chỗ nút nói, các con số có khớp nhau và khớp màn trước.
- **Màn học một câu mỗi màn** (anh chốt 23/12/2026), mọi khóa, mọi bài kéo về: docs/10 mục 57. Ngoại lệ duy nhất: các câu nghe chung một đoạn thì chung một màn (chốt 29/12/2026). Ngoài ra không gom câu.
- **Kiểu dáng mới viết bằng lớp Tailwind** ngay trong mã giao diện; CSS viết tay chỉ cho thành phần dùng chung, kiểu theo ngữ cảnh, chuyển động: docs/17-tailwind.md. Không ghép tên lớp từ biến.
- Dùng lại thành phần sẵn có (nút, popup, thẻ, `A.pageHead`, `.sh-seg`, icon nét `A.icon`, thêm hình ở `src/icon-bang.json`, không vẽ tay: docs/10 mục 94); không tạo kiểu mới khi đã có mẫu.
- **Vẽ khung trước, đặt khối sau** (docs/10 mục 66, anh 30/12/2026): khối cùng cấp chung mép trái, bề rộng, khuôn; nhãn sát nút; thẻ cao theo nội dung; một thẻ một kiểu canh lề.
- Không viền màu / vạch màu để nhấn; dùng nền nhạt, chấm màu, nhãn chữ. Mỗi vùng một điểm nhấn.
- Chữ viết đọc to phải nghe như người nói (docs/12, `node scripts/cau-chu-test.js`), theo giọng văn The Tutors (docs/10 mục 19): tên thương hiệu là **The Tutors** (câu nguồn gốc "đội ngũ IELTS The Tutors" là cố ý, giữ); xưng "bạn"; không hứa chắc, không thúc ép; phòng Mentor gọi "Mentor", không "Thầy".
- Không class/id bắt đầu bằng `ad-`, `ads`, `banner`... (tiện ích chặn quảng cáo ẩn mất). Trang quản trị, Cổng Mentor dùng `qtr-`, trình soạn `st-`; `qt-` là của dạng câu hỏi (docs/00 mục 7).
- Mọi chữ / nội dung mới phải sửa được trong admin (thêm vào `src/js/data/settings.js` hoặc dữ liệu tương ứng + ô trong `src/admin/admin.js`), không code cứng. Nháp cũ phải mở được: thiếu khóa mới thì tự điền mặc định.
- Giao diện hợp từng loại học viên (chỉ một kỳ thi VSTEP / APTIS / TOEIC, nhiều kỳ thi, chưa mua gì).
- Thay đổi giao diện / luồng: người duyệt độc lập soát (trừ sửa rất nhỏ, mục "Mời người duyệt") trước khi báo; tự chụp ảnh máy tính + điện thoại.
- Không dùng công cụ remote-browser; kiểm bằng Playwright headless. Video giới thiệu tự quay lại mỗi đêm khi app đổi (repo web `docs/video.md`): đổi nút, đổi trang có trong kịch bản `video/canh/` thì sửa kịch bản đó luôn.
