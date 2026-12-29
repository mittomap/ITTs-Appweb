# Nhật ký (app và web)

Mỗi ngày làm việc một mục, mới ở trên, ngắn: đổi gì, chi tiết ở đâu, còn dở gì. Repo công khai: không ghi mật khẩu, số điện thoại, đường dẫn Quản trị web. Nội dung lấy từ OLMS có nhật ký riêng: `docs/olms-nhat-ky.md`.

## 30/12/2026

- [app] **VSTEP Nhanh đủ 4 giờ mỗi bài, cả 3 chặng, 81 bài** (Team academic yêu cầu): thêm phần Luyện thêm cuối bài, giờ cả chặng 96, 108, 120. Tư vấn gần ngày thi giờ gợi ý Cấp tốc. Lịch cập nhật OLMS giữ nguyên phần thêm. Trả lời lại tư vấn mà chỉ khác tốc độ thì không hỏi lại chặng. docs/02, docs/06. Trang app nặng khoảng 912 MB, qua ngưỡng 900 tự đặt (tối đa 1024): cần chuyển `assets/olms/` sang kho riêng trước khi thêm nhiều file nghe.

## 29/12/2026

- [app] **Sửa hai lỗi GitHub báo ở bản Next.js sau khi thêm các chặng Cấp tốc**: thứ tự khóa `vstep-a2ct` trong COURSE_INFO phải trùng COURSES (roadmap.js), và 9 trường mới của câu hỏi, phần học (`them`, `doc`, `hints`...) thiếu lời mô tả ở `docs/so-do-database/mo-ta.mjs`. Thêm trường mới vào bài học thì chạy `cd next && npm run kiem-so-do` và `npm run kiem-don-vi` trước khi đẩy. Thêm mẹo lần đầu cho phần Luyện thêm (`part:lt`), Ôn câu sai (`part:ltonlai`), sửa được ở admin › Mẹo lần đầu.
- [app] **Câu viết, câu nói, câu tự luận có bài giảng nằm ngay bên trái ô làm bài, mọi khóa** (Team academic yêu cầu): điện thoại là hai thẻ Bài giảng / Bài làm. Bài giảng đứng ngay trước câu thì vào chung màn với câu đó, không còn số riêng. Sửa chữ gọi số hoạt động ở VSTEP B1→B2 Nhanh Bài 20, 21, 25, 29, 30. docs/10 mục 64, docs/02 mục Màn học.
- **VSTEP Cấp tốc đủ bài cả ba chặng** (Team academic yêu cầu): A1→A2 12 bài (khóa mới `vstep-a2ct`), A2→B1 12 bài, B1→B2 15 bài; 174 file nghe mới ở `assets/vstep/a1-a2-cap-toc/`. check-sessions nhận thêm ô `doc: 1` cho câu hỏi về cách làm bài Nghe không có tiếng. docs/06. Trang chạm ngưỡng 900 MB nên `build.sh` giữ 3 bản dựng cũ thay vì 5, file nghe mới nén 48 kbps như file OLMS.
- **APTIS B1→B2 Bình thường đủ 36/36 bài** (Team academic yêu cầu): `sessions-aptis-b2.js`, file nghe, hình mới ở `assets/aptis/b1-b2/`, thêm lời thoại cho các file nghe trước đây chưa có, câu nghe chung một đoạn nằm chung một màn, thẻ từ đủ hình. Ba audio bài mẫu Nói (Bài 27, 33) đã gắn 30/12. docs/06.
- [app][web] **VSTEP: 24, 27, 30 bài OLMS của 3 chặng chuyển từ tốc độ Bình thường sang Nhanh** (`vstep-a2ft`, `b1ft`, `b2ft`), bỏ Bài 31 đến 36 của chặng B1 lên B2. Bình thường thành khung 36 bài mỗi chặng, chưa có nội dung. docs/06 mục VSTEP, 3 tốc độ.
- **Xóa hết trang html khỏi main** (anh yêu cầu): trang của app chỉ còn các `page.tsx` trong `next/app/`. Bản GitHub Pages của đội ngũ vẫn chạy, html do máy dựng lúc đưa lên (`scripts/khung.js`, `scripts/dua-len-pages.sh`). docs/luong/next-postgres.md.
- [app] Menu trái: Module khác mở ra từng module như Luyện tập, bật tắt từng mục trong admin. docs/02 mục Mục con ở menu trái.
- **Đọc lại từng câu mới của APTIS Cấp tốc A1→A2, B1→B2:** sửa khoảng 50 chỗ (câu có hai đáp án, bài xếp câu bị lặp, lời giải lệch đề, chỉ sai Phần). Bỏ câu bảo mở bản ghi âm cũ ở 5 khóa vì app không giữ bản ghi; `check-sessions.js` chặn từ nay. Danh sách file cần nghe bằng tai: docs/06.
- **APTIS Cấp tốc đủ 3 chặng, mỗi chặng 12 bài** (Team academic yêu cầu): `sessions-aptis-{a2ct,b1ct,b2ct}.js`, thay bản nháp 16 bài. Số giờ APTIS Nhanh sửa thành 96 giờ một chặng theo khung đã chốt. docs/06 mục Cấp tốc. Chặng B1→B2: thêm lời thoại cho 20 màn nghe, file nghe và hình đề TT49, TT50 lấy từ kho của app thay cho OLMS.
- **APTIS A2→B1 Bình thường đủ 36/36 bài** (Team academic yêu cầu): `sessions-aptis-b1.js`, 10 file nghe mới ở `assets/aptis/a2-b1/`, mọi thẻ từ có hình, câu nghe chung một đoạn nằm chung một màn, chấm xong mở lời thoại. docs/06.
- [app][web] Học 1 kèm 1 buổi 60 phút (8 gói, 4 gói thử), Mentor đổi thành theo ngày, bỏ gói chấm 10 bài và buổi đầu tiên; chính sách sửa theo, hiệu lực 29/12/2026.
- **APTIS A1→A2 Bình thường đủ 36/36 bài:** Bài 4 tới 36 lấy từ bộ soạn trên máy của Team academic, đủ file nghe, hình flashcard. Ba người duyệt đọc từng câu Bài 13–36, đã sửa các câu có hai đáp án đúng, màn thiếu bảng, tranh. docs/06.
- **Các câu nghe chung một đoạn nằm chung một màn, mọi khóa:** thanh nghe đứng yên, một nút Kiểm tra, chấm xong mở lời thoại. Ngoại lệ duy nhất của nguyên tắc một câu mỗi màn: docs/10 mục 57.
- **Bấm chọn đáp án thì app đọc đáp án đó** (anh yêu cầu, nhất là phần phát âm). Bài nghe, bài đọc, luyện đề, mini-test, Thi thử im. Có công tắc cho học viên, admin bật tắt từng loại phần. Chưa nghe thử trên điện thoại thật. docs/02 mục Đọc đáp án khi bấm chọn, bài kiểm `doc-chon-test.js`.
- **Bỏ nút bấm vào thử ở màn đăng nhập** app và trang quản trị, kèm nút điền thử ở thẻ Tạo tài khoản. Tài khoản `demo`, `admin` vẫn dùng được khi gõ tay. Cổng Mentor còn dòng mã dùng thử.

## 28/12/2026

- **App trên Vercel lên bản a81d4efc, database lên phiên bản 17** (anh bảo đồng bộ, chọn không sao lưu). Dọn 117 đề demo cũ. Kiểm trên bản thật thấy màn đăng nhập admin in nguyên mã HTML ở dòng tài khoản mẫu: đã sửa trên `main`, chờ lần đồng bộ sau; `nhom-viec-test.js` thêm phần soi mã HTML hiện thành chữ và màn đăng nhập admin, Cổng Mentor.
- **Bản đồ tri thức, bảng "đổi cái này thì xem những nơi này" có bài kiểm riêng** (anh hỏi bản đồ và bảng có còn cập nhật đều không, và chúng đang thiếu): trước đây luật chỉ nói cập nhật khi đổi cấu trúc và không có gì kiểm. Nay `scripts/so-do-test.js` báo file, trang, hàm chưa ghi hoặc đã mất, thiếu thì commit mang dấu ✗ "Bản đồ tri thức"; báo cáo nào cũng có dòng Bản đồ tri thức. Bảng thêm 8 hàng (nhịp học và lời khuyên chọn gói, màn hình rộng, trang quản trị, bài thầy giao, đăng ký thi, trợ lý bé, database, đo lường và SEO). Sửa `muc-tieu-test.js` hỏng từ 25/12, viết lại `cover-test.js`, `cover-levels-test.js` (bìa khóa) hỏng từ 23/12, cho smoke-test tự gọi 9 bài trước đây không ai gọi.
- **Đề mỗi kỳ thi một bảng** (anh chọn phương án 2): `tests` tách thành `vstep_tests`, `aptis_tests`, `toeic_tests`, mỗi kỳ thi thêm một bảng câu hỏi, mỗi trường một cột. `questions` chỉ còn câu của bài học. Còn 31 bảng. App không đổi; trình soạn đề thêm ô Kỳ thi. Chưa lên Vercel. docs/luong/next-postgres.md mục Đề từng kỳ thi.
- **Trợ lý bé báo đúng trang đã mở hay chưa** (anh: "logic trợ lý hình như gặp lỗi"): đang ở Bài 4 bấm Học tiếp Bài 4 thì bé nói đang ở đó, không còn nói chưa mở được. Rà mọi nút, thêm câu cho trang khóa, cần đăng nhập, mạng yếu. docs/luong/tro-ly-be.md, bài kiểm `scripts/assist-mo-test.js`.
- **Màn hình rộng: app phóng theo cửa sổ cho đầy**, hai lề bằng nhau, bé không đè viền kể cả cửa sổ hẹp (anh duyệt mẫu). Trang quản trị, Cổng Mentor phóng cùng. Nút Quản trị về cạnh nút Hồ sơ. docs/10 mục 63, bài kiểm `man-rong-test.js`. Máy tính bảng dọc: thẻ khóa thấp lại, tên bài dài hai dòng vẫn không quá 500px (`cao-the-test.js`).
- **Kho đề đổi tên thành Luyện tập, đề demo VSTEP, APTIS thay bằng đề OLMS** (anh yêu cầu). Luyện tập có Theo dạng và Đề mini, tách từ 50 đề thi thử mỗi kỳ thi, chừa 10 đề cho Thi thử. TOEIC giữ nhãn Demo, tạm khóa. File nghe, ảnh phát từ OLMS, sẽ chuyển lên Vercel (docs/04 dòng 14b). Còn thiếu APTIS Đọc Part 4, Core. docs/02 mục 3, 5; docs/06 mục Luyện tập và Thi thử.
- **Sửa app chỉ đẩy lên repo này, không tự lên Vercel** (anh: "khi nào anh nói đồng bộ hoặc deploy thì mới cần lên vercel"). CLAUDE.md mục Đẩy code, docs/luong/next-postgres.md mục Repo bản chép.
- **Sơ đồ database có chú thích từng trường** (anh: "chú thích từng trường trong ảnh, liệt kê khóa chính và khóa ngoại và các trường tại sao sử dụng"): đủ 27 bảng, 191 cột, kèm nhãn chỗ nối ngầm, trùng, không dùng, nên xem lại và 8 điểm nên bàn. Chưa đổi cấu trúc. `docs/so-do-database/vi-sao.mjs`, `chu-thich.html`, lệnh `npm run so-do-anh`.
- **Bỏ bảng `content_sources`** (anh yêu cầu): lần nhập bài từ OLMS, từ file vẫn không đè bài đã sửa, đã xóa trong admin, giờ nhận bằng `updated_by` và lịch sử sửa. Trang Kho bài tập bỏ khung "OLMS có bản mới". Chưa lên Vercel. docs/luong/next-postgres.md mục Kho bài.
- **Dọn bảng `accounts`** (anh yêu cầu): bỏ `data`, hai giờ của mật khẩu tạm, `failed_logins`. Dữ liệu học chuyển sang bảng `learning_records`, mỗi bài, mỗi đề một dòng. App không đổi. Chưa lên Vercel. docs/luong/next-postgres.md mục Dữ liệu học.
- **Gộp `mentor_desk` vào `mentor_rooms`, `mentor_credits` vào `mentor_sessions`** (anh yêu cầu). Còn 26 bảng. App, Cổng Mentor, trang quản trị không đổi. Chưa lên Vercel. docs/luong/next-postgres.md mục Gộp bảng Mentor.
- **Gộp `account_grants` vào `accounts`** bằng cột `is_granted` (anh yêu cầu). Mỗi lần trung tâm cấp khóa là một đơn 0 đồng trong `orders`. Trang quản trị, app không đổi. Chưa lên Vercel. docs/luong/next-postgres.md mục Tài khoản và hồ sơ.
- **Thêm `payments`, `payment_events`, tách `order_items` khỏi `orders`** (anh gửi mẫu bảng). Chuyển khoản hiện nay ghi vào `payments`; `payment_events` để trống tới khi nối cổng. App gửi thêm từng món khi tạo đơn. Chưa lên Vercel. docs/luong/next-postgres.md mục Món trong đơn, thanh toán.
- **Bỏ hai bảng `rate_limits`, `homework_images`** (anh: "bỏ bảng rate limit", "chỉ cần 1 trường image trong homework"). Đếm sai mật khẩu nằm ở `accounts`, `mentor_desk`; ảnh bài nộp ở `homework.images`, giữ đủ 3 ảnh. Chưa lên Vercel. docs/luong/next-postgres.md mục Bỏ rate_limits, homework_images.
- **Bỏ ba bảng `settings`, `cache`, `schema_migrations`** (anh: "bỏ 3 bảng này không cần thiết", "dùng migration chứ ai mà lưu trong schema"). Thay bằng `mentors`, `mentor_rooms`, `mentor_desk`, `rate_limits`; nâng cấp database bằng `node-pg-migrate`. Chưa lên Vercel. docs/luong/next-postgres.md mục Bỏ settings, cache, schema_migrations.
- **Đặt tên lại mọi bảng, mọi cột trong database** (anh: "không cần chữ app chỉ và các trường 1 tên tiếng anh gọn gàng dễ hiểu + chú thích trong source"). Đọc cả cấu trúc kèm chú thích: `docs/so-do-database/cau-truc.sql`. Các dòng nhật ký cũ hơn còn tên cũ. Chưa lên Vercel. docs/luong/next-postgres.md mục Tên bảng, tên cột.
- **Mọi khóa chính `id` là uuid** (anh: "các khóa chính id chuyển sang hết uuid"), khóa ngoại đổi theo, mã cũ giữ ở cột `code`. Chưa lên Vercel. docs/luong/next-postgres.md mục Khóa chính uuid.
- **Khóa chính của `app_accounts`, `app_profiles`, `app_account_grants` là `id`**, không dùng số điện thoại (anh). docs/luong/next-postgres.md mục Tài khoản và hồ sơ.
- **Bảng `app_profiles` giữ thông tin cá nhân học viên**, quan hệ 1 - 1 với `app_accounts` (anh: "thêm 1 bảng profile giữ thông tin cá nhân học viên chứ không bỏ vào data"). Bản Next.js. docs/luong/next-postgres.md mục Tài khoản và hồ sơ.
- **Thi thử chia ba tab** theo kỳ thi, cùng hàng tab với Luyện tập (anh: "nguyên tắc đồng bộ"). docs/02 mục 5.
- **Menu trái có nhánh Kho đề** (chiều cùng ngày đổi tên thành Luyện tập) mở, gập được, bên trong là từng kỳ thi, thay cho mục Luyện tập (máy tính, học viên có từ hai kỳ thi). docs/02 mục 3.
- **Thẻ đề không còn gãy chữ** khi có đủ nhãn Demo và Cao nhất. docs/10 mục 62.
- **Hàng tab đứng yên khi trượt** ở cả Luyện tập và Thi thử (`.pr-khod`). docs/02 mục 3, docs/10 mục 42, bài kiểm `scripts/kho-de-test.js`.

## 27/12/2026

- **Luyện tập chia ba kho đề** VSTEP, APTIS, TOEIC: mỗi kho một tab, một địa chỉ, đề và bộ lọc riêng. docs/02 mục 3, bài kiểm `scripts/kho-de-test.js`.
- **Sơ đồ database** (anh: "vẽ lại sơ đồ database tất cả các biến và kiểu dữ liệu"): `docs/so-do-database/index.html`, 26 bảng, 181 cột, 1.263 trường trong cột JSON, 632 trường nội dung admin (đã đối chiếu từng trường với code), chỗ chứa 3 kho đề. Máy đọc thẳng cấu trúc và bài thật nên code đổi mà thiếu mô tả thì CI báo. Chưa đổi gì trong database.

## 25/12/2026

- **Bài tập, đề nằm trong PostgreSQL** (bản Next.js; anh: "dựng 1 admin theo postgre các bài tập trong khóa học và kho đề"): admin soạn, nháp chung cả đội lưu ở máy chủ, xuất bản và dùng lại bản cũ từng phần, trang Kho bài tập mới. Mã nguồn vẫn còn bài tới khi database thật chạy, vì trang đội ngũ đang dùng đọc bài từ đó; lệnh bỏ đã sẵn (`npm run bai -- go`). docs/luong/next-postgres.md mục Kho bài tập.
- **Nâng cấp database theo từng phiên bản** (`npm run tao-bang`, `next/bang/`), docs/luong/next-postgres.md.
- **Tạo thử 10 bài đủ 26 dạng trong admin rồi làm như học viên**: thành bài kiểm `npm run kiem-10-bai`. Tìm ra và sửa: gõ chữ, thêm câu trong trình soạn bị trễ (soát lỗi cả kho hơn 10.000 câu mấy chục lần mỗi lần vẽ); mỗi bước hoàn tác chép cả kho bài vào bộ nhớ; câu Đọc to kẹt khi máy không nhận được giọng nói; câu Viết mới tạo luôn ghi "khoảng 120 từ" dù đề ghi số khác.
- **Unit test, integration test** (thư mục `test/`): chấm thử cả 25.393 câu thật, giá, lộ trình, hạn, mã hóa; máy chủ với PostgreSQL thật; bấm hết mọi kiểu nút của 7 vai; đơn hàng, hoàn tiền; sửa trực tiếp, kéo thả. Bắt được và đã sửa: Mentor bấm Vào trực ở Tổng quan bị lỗi (từ bản 14:13), trang Xuất bản bản Next không mở khi có nháp, chữ có ký tự NUL làm máy chủ báo lỗi.
- **Trình soạn bài viết bằng React**: mọi màn của app, admin, Cổng Mentor đã chuyển xong.
- **Trang quản trị và Cổng Mentor viết bằng React** (trình soạn bài xong sau đó cùng ngày). Nhìn và dùng như cũ: so 260 trang, 200 thao tác bấm, gõ và từng bước trực của Mentor với bản cũ. docs/luong/next-postgres.md mục Màn quản trị.
- **Mọi màn học viên và khung app viết bằng React**: thêm menu, thanh trên, thanh tab, trang nhận voucher tài trợ, thẻ mời đăng nhập, đề và bài đang khóa, bài đang soạn, không tìm thấy. Nhìn và dùng như cũ, đã so 156 lượt mở trang với bản cũ. Bỏ Trang chủ khách đời cũ (chỉ hiện khi tắt Trang chọn lộ trình trong admin) cùng 97 câu chữ của nó; giờ tắt trang đó thì Trang chủ khách là trang Học thử. Ruột Sổ tay viết lại cùng lúc với admin. docs/luong/next-postgres.md mục Màn React. Còn admin, Cổng Mentor.
- **Sửa kèm**: khách mở trang cần đăng nhập không còn thấy menu của học viên lúc trang đang tải; địa chỉ lạ báo Không tìm thấy ngay, không chờ tải hết app; đang dùng thử mà mở Giỏ hàng thì màn đang xem không bị trắng; câu ở trang đăng nhập Mentor ngắn lại (bộ kiểm GitHub báo dư dòng). Kiểm: scripts/man-react-test.js.
- **Màn học viết bằng React** (VSTEP, APTIS, TOEIC, link câu mẫu): 36 trong 44 màn học viên. Dùng và nhìn như cũ; so với bản cũ bằng cách cho máy bấm ngẫu nhiên cùng một đường trên cả hai bản. Mẹo đang mở không tự đóng lại khi bấm câu trả lời trên điện thoại; bấm Đã hiểu thì lời chỉ dẫn không hiện lại. docs/luong/next-postgres.md mục Màn React. Còn khung app, vài màn nhỏ, admin, Cổng Mentor.
- **Bộ kiểm trên GitHub không treo nữa**: sáng nay một bài kiểm đứng im 64 phút làm cả lượt quá giờ, và nội dung OLMS mới (118 mục) không lên app. Giờ mỗi bài kiểm có hạn 20 phút rồi tự chạy lại; lượt cập nhật OLMS kiểm song song, còn khoảng 30 phút thay vì 45. scripts/kiem-nhanh.sh, scripts/olms/chay.sh.
- **Màn học: ba lỗi đã có từ trước, sửa cùng lúc.** (1) Đang viết bài luận mà rời trang rồi quay lại thì ô trống, gõ một chữ là đè mất bài: giờ bài còn nguyên. (2) Tài khoản đồng bộ từ máy khác về giữa buổi thì các câu làm sau đó không được lưu: màn học luôn đọc bản dữ liệu mới nhất. (3) Màn thấp, cột bài thò dưới mép 60px tới lúc cuộn. Thêm: chấm xong bằng bàn phím thì con trỏ đứng ở nút Tiếp tục, trình đọc màn hình đọc nhận xét. Kiểm: scripts/man-react-test.js, phần Màn học.
- **Hỏi Mentor, Bộ sưu tập danh hiệu, Tài liệu và bài thầy giao viết bằng React**: 34 trong 44 màn học viên. Dùng và nhìn như cũ, đã so từng bước với bản cũ và chạy bài kiểm hai phía học viên, Mentor. docs/luong/next-postgres.md mục Màn React. Còn màn học, khung app, admin, Cổng Mentor.

## 24/12/2026

- **Viết lại màn hình bằng React** (anh: "viết lại sang mã React cho tui"): xong 31 trong 44 màn học viên (Luyện tập, làm đề luyện, Luyện nhanh, Sổ câu sai của đề, Thi thử, phòng thi VSTEP, APTIS, TOEIC, 7 màn Module khác, 3 màn Đăng ký thi, Tiến độ, Sổ câu sai, Hồ sơ, Lộ trình, Trang chủ, Khóa học, trang khóa, Tư vấn, kiểm tra đầu vào, màn khách, giỏ hàng, thanh toán, biên nhận), một nguồn ở `next/man/` cho cả hai bản, mã cũ của màn đó đã xóa. Còn màn học, Hỏi Mentor, khung app, admin. Sửa luôn hai lỗi có từ trước ở đề bấm giờ: hết giờ trong lúc hộp hỏi nộp đang mở thì đóng hộp, không ghi điểm hai lần; hết giờ trên điện thoại thì hiện điểm ngay. Luyện nhanh: bài đọc cuộn được ngay từ đầu (trước đây phải chọn đáp án rồi mới cuộn được). Kèm theo: form Đăng ký thi sang bước mới thì mở từ đầu bước; chọn số phút, ngày học ở Lộ trình thì trang đứng yên, không tự cuộn. docs/luong/next-postgres.md mục "Màn React".
- **Ô trống đang chọn ở dạng Điền từ hết rớt dòng**: kiểu của hộp chương trình từng tốc độ đặt tên quá chung (`.cur`) nên đè lên ô trống, ô số câu đang làm. Đổi tên hộp thành `.cur-box` ở app và web, thêm `scripts/lop-chung-test.js` chặn lặp lại.
- **Trang khóa: chặng chính, 3 tốc độ bên dưới** (anh: "mỗi một nhịp là 1 chương trình khác nhau", chốt cách 1): dưới mỗi chặng luôn có 3 ô, bấm ô nào hiện bài ô đó, có nút học theo ngay tại chỗ. Chọn chặng rồi tốc độ trong một màn (anh: "giờ nó song hành mà"). Cột bài màn học, thẻ mục tiêu, Tiến độ theo cùng. Gói chung mở mọi tốc độ tự học. docs/02 mục trang khóa, docs/10 mục 59.
- **Bản Next.js + PostgreSQL** (anh: "hãy build source này theo nextjs và database là postgresql"): thư mục `next/`, chung mã giao diện với bản đang chạy, máy chủ viết lại bằng TypeScript, xuất bản nội dung bằng nút trong admin. Chưa lên mạng, chờ project Vercel, database, ngày chuyển. docs/luong/next-postgres.md.
- **Dải chấm bài học giãn ra** (anh: "giãn nhẹ ra xíu") ở Trang chủ, đầu trang khóa, trong từng chặng, Tiến độ: dải rộng tối đa 700px, chấm nhỏ lại ở khung hẹp, khung dưới 480px thì chia hai hàng. docs/02 mục Màu thẻ khóa.
- **Ba thẻ khóa ở trang Khóa học nhẹ màu lại** (anh: màu thẻ làm mờ các phần khác): nền gần trắng, màu kỳ thi và họa tiết chỉ ở góc quanh bé, nút học là màu đậm duy nhất. Đầu trang khóa theo cùng. Bố cục giữ nguyên. docs/10 cạnh mục mỗi kỳ thi một họa tiết, docs/02 mục Bố cục thẻ khóa.
- **Tên bài theo đúng OLMS** cho cả 6 chặng VSTEP, APTIS (anh so hai bên thấy tên khác nhau, tưởng lấy nhầm khóa). So lại đủ 1.990 bài OLMS; tên giờ do công cụ kéo OLMS tự đặt. docs/06.
- **Nhãn OLMS / Demo** cạnh chặng, bài, đề luyện, đề thi thử, trong admin. Bài đã so giống OLMS mới có nhãn OLMS. Tắt ở admin › Sẵn sàng mở bán. docs/06, `nguon-test.js`.
- **Thẻ từ vựng:** cả bộ đủ hình mới hiện hình. docs/10.
- **Hỏi Mentor** (anh: bấm vào phòng mà còn vọng tiếng gọi, chuông kêu mấy lần; học viên không cần biết ca trực): chuông chỉ kêu ở một tab, bấm Vào phòng là im ở mọi tab, mọi máy; phía học viên chỉ báo có phòng đang mở hay không; nút trong dải báo có kiểu lại. docs/02 (tìm "Chuông chỉ kêu ở một nơi"), docs/10 mục 61.
- **Bỏ điểm kinh nghiệm (XP)** (anh: "chỉ để lại giữ chuỗi"): bỏ ở mọi màn của app, admin, Sổ tay, Học thử trên web. Trang Tiến độ thay biểu đồ XP bằng 7 ngày gần nhất học ngày nào; thêm lượt giữ chuỗi khi học 7 ngày liền. docs/02 mục 11.
- **Bỏ tim trong bài học** (anh chốt): bỏ ở màn học, lời bé, tour, Sổ tay, trợ lý bé, admin và khối Học thử trên web. Làm sai vẫn vào Sổ câu sai; chuỗi ngày, combo giữ nguyên. docs/02 mục "Màn học, đề luyện".
- **Cổng Mentor, gọi lại lần hai:** hết kẹt "Đang vào phòng", có lại nút Bỏ lượt. docs/02 mục "Gọi lại lần hai".
- **Lộ trình sát mốc tháng:** 9 tuần thì gợi ý 2 tháng thay vì 3 (5, 14, 18, 22 tuần… cùng cách), kèm một câu vì sao vẫn đủ. App và web. docs/02 mục "Lộ trình nằm sát mốc tháng".
- **Khóa học của bạn:** trang Khóa học có hàng thẻ các khóa đang có hoặc đang học thử, ngay dưới thanh tư vấn, bấm vào là tới trang khóa. docs/02 mục Trang khóa, kiểm bằng `khoa-test.js`.
- **Ô trình độ của chặng** ghi đủ "VSTEP B1", "TOEIC 450" thay cho "B1", "450".
- **Cấp bậc khóa, chặng, bài** (anh: "chưa rõ ràng về cấp bậc"): cột bài trong màn học và trang khóa phân cấp bằng cỡ chữ, chỗ thụt và ô trình độ; chặng đang học cũng thu gọn được. docs/10 mục 59, kiểm bằng `khoa-test.js`.
- **Tài khoản demo mở trước 7:40 sáng:** bài học gần nhất không còn ghi giờ ở tương lai, nên đổi mục tiêu sang kỳ thi khác thì thẻ khóa và ngày thi theo đúng.
- **APTIS B1 → B2 đủ file nghe:** kéo 338 file từ OLMS (187 bài), 6 phần nghe còn thiếu đã lên. Nút nghe nằm ngay ở câu cần nghe, câu sắp xếp và nối cũng có. docs/06 mục Nội dung lấy từ OLMS, docs/olms-nhat-ky.md.
- **Chữ xuống dòng:** app, admin, Cổng Mentor, web tự giữ các cụm đi cùng nhau (đạt B1, 30 phút, A2 → B1), không rớt một chữ, không xuống dòng khi còn chỗ. docs/10 mục 60. Từ ghép (học viên, khóa học...) ở câu ngắn không bị tách hai dòng.
- **Cổng Mentor mất mạng:** máy đã lưu mã mà không gọi được máy chủ thì 5 giây mới thử lại một lần, trước đây gọi vài trăm lần mỗi giây.

## 23/12/2026

- **Trang khóa gộp mọi chặng:** mỗi kỳ thi một trang, chặng đang học mở, chặng khác thu gọn, link chặng nào mở đúng chặng đó. Cột bài trong màn học theo cùng cách. docs/02 mục cuối, docs/10 mục 59.
- **Kịp hay chưa kịp, khả năng đạt:** Tư vấn, Lộ trình, Trang chủ dùng chung một phép tính, hết cảnh ba màn nói ba kiểu. Chi tiết: docs/02 mục cuối.
- **Đổi "Buổi 1" thành "Bài 1" ở mọi nơi** (anh chốt): app, admin, Cổng Mentor, web, tour, Sổ tay, trợ lý bé, video. Chỉ đổi chữ hiển thị, tiến độ học viên và đường dẫn giữ nguyên. Buổi với Mentor, học 1-1, lớp có giáo viên vẫn là buổi. Quy ước: docs/10 mục 52b.
- **Màn kết quả tư vấn:** lời bé không còn che số ở khối Khả năng đạt.
- **Thẻ khóa thấp hơn:** xếp ngang, bớt khoảng trống, không bỏ thành phần nào. Máy tính 462 còn 350px, điện thoại 729 còn 568px. Kiểm bằng `cao-the-test.js`.
- **Đổi mục tiêu từ thanh ở trang Khóa học:** nhận xong về đúng thẻ khóa mới, mỗi kỳ thi giữ ngày thi riêng, thiếu hạn thì thẻ khóa còn dòng nhắc. Chi tiết: docs/02 mục "Từ thanh trên trang Khóa học", kiểm bằng `da-mua-test.js`.
- **Người đã mua đổi mục tiêu:** form tư vấn báo còn bao nhiêu ngày, lộ trình mới cần bao nhiêu, thiếu thì gia hạn mấy tháng; mục tiêu chỉ đổi khi bấm Nhận lộ trình này. Màn kết quả của khách có thêm khối Bạn muốn thêm gì không. docs/02.
- **Ai thấy khối nào:** rà 14 loại học viên. Người chưa mua chỉ thấy học thử và Chọn lộ trình, người hết hạn chỉ có một nút Gia hạn, gói còn hạn luôn đứng trước. Bảng ở docs/16, kiểm bằng `scripts/loai-hv-test.js`.
- **Màn học luôn một câu mỗi màn** (anh chốt tối 23/12): bài đọc, bài nghe, bài giảng đi từng câu, bài vẫn ở cạnh; bỏ cách gộp câu nghe lẻ làm chiều cùng ngày. Đầu màn đếm theo phần. Tiến độ cũ còn nguyên. Sửa luôn: bài đạt mốc mà còn câu sai thì câu đó không rơi khỏi Sổ câu sai. docs/10 mục 57, docs/02 mục cuối, kiểm bằng `scripts/mot-cau-test.js`.
- **Màn học bấm nhanh không nhảy câu:** lần bấm thứ hai rơi trúng nút vừa hiện (Tiếp tục, Phản ánh) thì bỏ qua; nút chuyển trang đứng yên, mẹo nằm dưới hàng nút; chấm xong câu hỏi không nhảy. Có bài kiểm mới. docs/10 mục 56.
- **Bé đứng trọn trong khung đầu trang** (Trang chủ, Luyện tập, Thi thử, Hỏi Mentor, trang chặng), không bị cắt đáy.
- **Trang Khóa học:** thanh Tư vấn đạt mục tiêu mới ghim dưới đầu trang khi cuộn, kèm một câu hỏi theo từng học viên ("Bạn có muốn học tiếp lên B2 không?"). Đường buổi mở đủ có các hàng cách đều, bé không đè chấm khác.
- **Logo thanh trên to hơn khoảng 20 đến 40%** ở app, admin, trình soạn, web; thanh không cao thêm (ảnh có lề âm). Khung quanh nút chỉ hiện khi đi bằng bàn phím: docs/10.
- **Học phí cho khách mới:** khách chưa tư vấn thấy giá 1 tháng, học phí gồm gì, nút chính là Tư vấn lộ trình; tự chọn số tháng bắt đầu từ 1, không còn để sẵn 3. Đã tư vấn thì nhắc lựa chọn và lý do ra số tháng. Thanh toán, giỏ hàng, Mua thêm, landing Học phí theo cùng cách. docs/02, docs/10 mục 47.
- **Form tư vấn mới (app, web):** ngày thi, giờ học là nút bấm thay thanh kéo; kết quả nêu số buổi, số giờ trước rồi tới 3 thẻ tốc độ; bài kiểm tra trình độ và khối thêm gói Mentor luôn thấy. docs/02 mục Mỗi tốc độ một chương trình riêng.
- **Ảnh thu nhỏ màn app có khung điện thoại**, chụp lại cho đúng tiêu điểm: trang Học thử (mỗi kỳ thi một bộ ảnh, trước đó TOEIC hiện nhầm ảnh VSTEP), clip trang chủ khách, Sổ tay, ba bước ở trang chủ web. Sửa thanh đầu bài bị bóp hẹp và vệt mờ cắt ngang câu hỏi khi làm bài đọc trên điện thoại. docs/10 mục 55.
- **Đường buổi học:** thẻ khóa hiện một hàng quanh buổi đang học, bấm +N thì mở đủ mọi buổi; rê hay chạm vào buổi có khung thông tin; Trang chủ, trang chặng, Tiến độ dùng đường nhỏ cùng kiểu. docs/02.
- **Khuyến nghị tốc độ:** app, web gợi ý tốc độ theo ngày thi và giờ học, nêu tổng số giờ của chương trình; chưa kịp thì nêu số giờ ít nhất mỗi ngày và nút nhận mức đó, quá gần ngày thi thì khuyên dời. Mỗi tốc độ có câu hợp với nhu cầu nào. Còn chờ ACA: chương trình Nhanh cân bằng hơn, đầu vào lớp cấp tốc B1. docs/02.
- **Sắp thi thì gợi ý cấp tốc:** khi còn khoảng 2 tháng mà lớp cấp tốc vẫn kịp, app và web gợi ý Cấp tốc, kèm học phí, đầu vào, số giờ mỗi ngày, và nói rõ khi tự học vẫn kịp.
- **Chương trình riêng từng tốc độ:** hộp xem, so sánh từng buổi trên app và web; admin có bảng chặng theo tốc độ, dán từ Excel. Chờ ACA gửi bản tính lại. docs/02.
- Thêm tiếng báo đúng, sai ở mọi chỗ chấm từng câu, có công tắc tắt. docs/02.
- Mục cuối buổi học đổi tên theo thứ có bên trong (Bài tập và tài liệu, không thì Tự đánh giá), còn bài chưa nộp thì không hiện đã xong. Bài video đếm đủ số câu. `docs/luong/bai-nop.md`.
- **Ba tốc độ học** Bình thường, Nhanh, Cấp tốc theo biên bản 21/12: hỏi khách và học viên, chỉ hiện tốc độ đã có chương trình, hỏi điểm đầu vào trước khi nhận. docs/02 mục cuối.

## 22/12/2026 (tới sáng 23/12)

- **Cách bán:** app chỉ bán theo mục tiêu và số tháng (1 đến 12, thanh kéo). Khóa con gọi là chặng. Bỏ bảng lộ trình, tên Fast Track, Cấp tốc, Trọn bộ. Chuyển khoản QR, nhân viên bấm đã nhận tiền thì khóa mở. `docs/luong/ban-khoa.md`.
- **Phần khách:** hai khu Tư vấn lộ trình và Học thử, màn mở đầu quay từ app thật, kiểm tra đầu vào ngẫu nhiên, Dùng thử như học viên. docs/02 các mục 22/12.
- **Màn học:** thu gọn trên điện thoại, đếm theo câu, mẹo không lộ đáp án, có chỗ soạn bài trước khi nói (docs/13), chấm từng phần.
- **TOEIC:** học bằng video tương tác, ba bé giảng 9 buổi mẫu ở đủ bốn chặng, đề thi thử số 1 đủ 200 câu. `docs/luong/hoc-toeic.md`. Đêm 22/12 sửa thêm theo ba vòng chấm: khung video không giãn, buổi demo có nhãn, Part 7 thêm câu suy luận, file nghe Part 3, 4 đọc cả câu hỏi và chừa giờ như băng thi.
- **Nội dung:** năm khóa và 32 đề luyện lấy từ OLMS, công cụ tự lấy mỗi sáng (chờ điền tài khoản vào GitHub). docs/06.
- **Trợ lý bé**, thư viện kiến thức. `docs/luong/tro-ly-be.md`.
- **Tài khoản** đồng bộ giữa các máy qua Google Sheet (bản tạm).
- **Tài trợ thành viên** chuyển hẳn sang web. Repo web `docs/luong/tai-tro.md`.
- **Địa chỉ** bỏ dấu #, link cũ vẫn mở được. docs/03 mục 7.
- **Web:** theo cách bán mới, thêm trang TOEIC, bớt chữ, video giới thiệu tự quay lại khi app đổi (repo web `docs/video.md`).
- **Kiểm định:** quy trình docs/14, thang chấm và bảng điểm từng vòng docs/15. Quy tắc đổi một nơi thì mọi nơi đổi theo: đầu `docs/checklist-dong-bo.md`.
- **Còn dở:** mục "Việc phải làm trước khi mở bán" ở docs/04; chỗ chưa tới 9 điểm ở docs/15.
