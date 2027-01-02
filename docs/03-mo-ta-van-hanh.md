# Mô tả vận hành

## Mục lục
1. [Cấu trúc thư mục](#1-cấu-trúc-thư-mục)
2. [Chạy trên máy](#2-chạy-trên-máy)
3. [Build](#3-build)
4. [Chạy kiểm thử](#4-chạy-kiểm-thử)
5. [Đăng bản mới](#5-đăng-bản-mới)
6. [Cập nhật nội dung qua admin](#6-cập-nhật-nội-dung-qua-admin)
7. [Sơ đồ URL](#7-sơ-đồ-url)
8. [Cấu trúc dữ liệu (localStorage)](#8-cấu-trúc-dữ-liệu-localstorage)
9. [Xử lý sự cố: cache, trang trắng](#9-xử-lý-sự-cố-cache-trang-trắng)
10. [Video giới thiệu app](#10-video-giới-thiệu-app)
11. [Tour hướng dẫn và mẹo lần đầu](#11-tour-hướng-dẫn-và-mẹo-lần-đầu-logic-giữ-đồng-bộ-khi-sửa-app)
12. [Hướng dẫn trang quản trị](#12-hướng-dẫn-trang-quản-trị-giữ-đồng-bộ-khi-sửa-admin)

## 1. Cấu trúc thư mục

```
next/app/             Trang của app: mỗi địa chỉ một page.tsx (docs/luong/next-postgres.md)
src/thu-tu-ma.json    Thứ tự nạp mã, cũng là thứ tự đóng gói
index.html, admin.html, mentor.html, dev.html, 404.html, <trang>/index.html: bản tĩnh, dựng bằng node scripts/khung.js, KHÔNG nằm trong git
content-data.js       Nội dung đã xuất bản từ admin (window.ITTS_CONTENT). {} = dùng nội dung gốc trong code
version.json          Số phiên bản hiện tại; app chỉ đọc khi một gói tải lỗi (sessionsload.js), tester-that.js đọc để biết đúng bản
sw.js                 Giữ bản app gần nhất trong máy để mất mạng vẫn mở được (viết tay, không sinh ra). Trang luôn hỏi mạng trước; file có số phiên bản mới lấy từ máy. Không đụng admin, mentor, version.json, âm thanh, video. Tắt: admin, ô "Mở được khi mất mạng" (`RULES.offline`), máy đã cài tự gỡ. Đăng ký ở `src/js/mat-mang.js`, chỉ chạy trên https
dist/app-<V>.js|css   Bản đóng gói theo phiên bản (giữ bản mới và 2 bản đã đẩy lên gần nhất); app-<V>.js đủ nội dung, dùng cho admin, chỉ giữ bản mới (42 MB một bản)
dist/hv-<V>.js        Gói mở đầu của app học viên; hoc, sau, de, bai-<khóa>: gói tải sau; admin: mã quản trị cho Cổng Mentor (mục 3)
assets/               Logo, favicon; assets/olms/: ảnh, file nghe của OLMS đã nén (máy ghi, docs/06)
src/css/app.css       CSS viết tay: thành phần dùng chung, kiểu theo ngữ cảnh, chuyển động
src/css/tailwind.css  Bảng màu, cỡ, mốc màn hình của Tailwind (docs/17-tailwind.md); máy sinh src/css/tien-ich.css, src/admin/tien-ich-qt.css
src/js/               Lõi: util, routes, store, content, examclock, timing, buddy, bubble, report, account, streak, update, rl (bài Đọc / Nghe dùng chung)...
src/js/data/          Nội dung: courses, roadmap, vstep, practice*, extra, mock1-5, vtopics, wordpics, the-hinh, examreg
src/js/views/         Các trang: pages, lesson, practice, qbank, mock, mock-a2, mistakes, wbook, notes, plan, tools, modules*, examreg (màn viết bằng React: next/man/)
src/admin/            admin.js, studio.js (trình soạn), toeic.js (soạn video tương tác), qt-them.js (soạn 8 dạng câu thêm theo OLMS), kho.js (Kho bài tập, chỉ bản Next.js), guard.js, flag.js, flag-standalone.js, css
scripts/              build.sh, các script kiểm thử Playwright
docs/                 Tài liệu bàn giao này
```

Toàn bộ code dùng chung một đối tượng `window.App` (viết tắt `A`). Mỗi file là một IIFE gắn thêm hàm / dữ liệu vào `A`. Không có bundler module: **thứ tự nạp trong `src/thu-tu-ma.json` quan trọng** (dữ liệu trước `content.js`, `content.js` trước `app.js`).

## 2. Chạy trên máy

```bash
python3 scripts/may-chu.py 8000     # tự dựng trang html nếu chưa có
# App:      http://localhost:8000/            (bản đóng gói)
# Sửa lỗi:  http://localhost:8000/dev.html    (nạp từng file nguồn, không cần build)
# Admin:    http://localhost:8000/admin.html
```

Sửa ở `src/` rồi xem bằng `dev.html`. Trước khi đăng phải build để `index.html` / `admin.html` trỏ tới bản đóng gói mới.

## 3. Build

```bash
./scripts/build.sh      # cần Node; esbuild tải tự động qua npx
```

Script làm:
1. Lấy số phiên bản `V = date +%s`, dựng `dev.html`, `admin.html` (`scripts/khung.js`), thay `?v=` trong `src/js/app.js`.
2. Gộp các file `src/js/*` theo đúng thứ tự trong `src/thu-tu-ma.json`, nén thành `dist/app-<V>.js` (bản đủ, cho admin); sinh lớp Tailwind đang dùng (`next/scripts/goi-css.mjs`), gộp `app.css` + `tien-ich.css`, nén thành `dist/app-<V>.css`.
   Cho app học viên và Cổng Mentor: `scripts/chia-goi.js` chia thành nhiều gói (22/12/2026, để trang mở đầu nhẹ):

   | Gói | Có gì | Khi nào tải |
   |---|---|---|
   | `hv-<V>.js` | Khung app, Trang chủ, trang khách, Khóa học, giỏ hàng; khung bài học (tên, số trang, loại trang), khung đề (thông tin trên thẻ) | Ngay |
   | `hoc-<V>.js` | Mã học một bài, video tương tác | Ngay sau trang đầu, hoặc khi mở link bài học |
   | `sau-<V>.js` | Mã Luyện tập, Thi thử, Hỏi Mentor, trợ lý bé... | Sau `hoc` |
   | `man-<V>.js` | Các màn viết bằng React khác (`next/man/sau.ts`: Module khác, Tiến độ, Sổ câu sai, Hồ sơ, Đăng ký thi), chạy sau `react` | Tải ngầm sau `react`, hoặc khi mở màn cần tới |
   | `react-<V>.js` | React, Trang chủ, Khóa học, trang khóa, Lộ trình (`next/man/index.ts`) | Đã đăng nhập mà mở Trang chủ, Khóa học, Lộ trình...: nạp ngay từ đầu. Khách: tải ngầm sau `sau`, hoặc khi mở trang khóa |
   | `bai-<khóa>-<V>.js` | Nội dung bài học của một khóa | Khóa đang học (khách: khóa học thử) tải ngầm; khóa khác khi mở, hoặc tải ngầm nếu mạng 4G |
   | `de-<V>.js` | Câu hỏi đề luyện, đề thi thử | Tải ngầm sau khóa đang học, hoặc khi mở Luyện tập, Thi thử |
   | `khotu-<V>.js`, `khochep-<V>.js` | Bộ sưu tập từ vựng; bài nghe chép | Khi mở module đó (hoặc Sổ tay từ vựng) |
   | `admin-<V>.js` | Mã trang quản trị đã nén, chỉ `mentor.html` dùng | |

   Trang nào cần gói nào: `A.goiCan` trong `src/js/sessionsload.js`. Thiếu gói thì hiện màn chờ "Đang mở bài học…" rồi tự vẽ, mất mạng thì có nút Thử lại (chữ ở `UI_TEXT.lessonLoading`, `lessonLoadFail`, `lessonLoadRetry`; trang chỉ chờ mã màn hình, như Trang chủ, thì dùng `pageLoading`, `pageLoadFail`). Bản admin đã xuất bản và bản nháp vẫn đè lên nội dung tải sau (`A.contentLate`, `A.draftJoin` trong `content.js`). `dev.html`, `admin.html` nạp đủ ngay, không chia gói.
   **Thêm file JS:** mặc định vào gói đầu. Trang ít mở, file nặng thì kể tên trong `SAU` hoặc `HOC` của `chia-goi.js`, rồi chạy `node scripts/goi-test.js` (so từng trang với `dev.html`, thử mất mạng, bản nháp). Đo tốc độ: `node scripts/toc-do.js`.
3. `scripts/trang-goi.js` sinh `index.html` từ `dev.html`, `mentor.html` từ `admin.html` (mỗi thẻ script có `onerror` tự tải lại một lần nếu file đóng gói không tồn tại). `index.html` kèm sẵn HTML màn mở đầu của khách (`src/man-dau.json`, `scripts/man-dau.js` chụp từ app vừa dựng; máy không có Playwright thì giữ bản đã lưu): khách thấy chữ và nút ngay, bấm sớm thì app tới sẽ bấm giúp. Khách, link `#/` mới dùng màn này.
4. Ghi `version.json`.
5. Xóa bản đóng gói (app, hv, hoc, sau, de, bai, admin, css, kể cả file mồ côi) cũ, chỉ giữ 2 bản gần nhất đã có trên `origin/main` cạnh bản vừa dựng (từ 29/12/2026, trước là 5 bản, vì ảnh, file nghe OLMS đã chiếm khoảng 0,5 GB) để trang HTML cũ còn trong bộ nhớ đệm (Pages đệm 10 phút) vẫn tìm thấy file; `git add -A dist/` đưa cả việc xóa vào git. Trước 17/12/2026 giữ 2 ngày làm `dist/` lên 1841 file, 5,3 GB (giới hạn GitHub Pages 1 GB).

Tên file mang số phiên bản để không trình duyệt / CDN nào dùng lại bản cũ (chỉ thêm `?v=` là chưa đủ). Commit cả thư mục `dist/` sau khi build.

## 4. Chạy kiểm thử

Cần Playwright + Chromium. Mở máy chủ tĩnh ở cổng 8765 rồi chạy:

```bash
python3 scripts/may-chu.py &
node scripts/smoke-test.js         # bắt buộc trước khi đăng
node scripts/url-test.js           # khi sửa URL / điều hướng
node scripts/mentor-e2e.js         # khi sửa Hỏi Mentor / Cổng Mentor / mentor.gs: học viên + Mentor cùng lúc, máy chủ giả, Zoom giả (~8 phút; smoke-test tự gọi khi có đổi phần Mentor)
node scripts/afi-test.js           # khi sửa mở khóa bằng mã tài trợ, thanh toán, mentor.gs (~2 phút, máy chủ giả)
node scripts/tai-tro-test.js       # luật tài trợ (afi-luat.gs, afi.gs), ~10 giây; bản PostgreSQL: cd next && npm run kiem-tai-tro
node scripts/homework-test.js      # khi sửa tài liệu, bài thầy giao, mentor.gs: học viên, admin, Cổng Mentor, máy chủ giả (~1 phút)
node scripts/assist-test.js          # khi sửa trợ lý bé, giá, chặng: chấm bằng bộ câu hỏi mẫu, trả lời sai phải bằng 0 (~5 giây)
node scripts/assist-ui-test.js       # khung chat trợ lý bé + máy chủ hoi.gs giả (~20 giây)
node scripts/assist-nut-test.js      # mọi nút của trợ lý bé mở đúng kỳ thi, đúng đầu ra và có câu báo (VSTEP, APTIS, TOEIC × khách, học viên, chưa mua × máy tính, iPhone; ~1 phút, --loi chỉ in lỗi)
node scripts/assist-mo-test.js       # mọi nút mở trang của trợ lý bé báo đúng sự thật: mở được, đang ở sẵn, đang khóa, cần đăng nhập, mạng chậm, mất mạng (~40 giây, cần build trước; --loi chỉ in lỗi)
./scripts/kiem-nhanh.sh             # trọn bộ kiểm, chạy song song (GitHub cũng chạy bằng lệnh này, LAI=1: bài hỏng tự chạy lại một lần; chia bốn máy bằng PHAN=1/4 đến 4/4; LIET=1 chỉ in danh sách bài)
node scripts/cua-qt-test.js        # cửa vào trang quản trị: hỏi mật khẩu một lần, 70 trang con không hỏi lại (~40 giây)
node scripts/hoc-vien-test.js      # trang Học viên ở admin: cấp, thu hồi, tạm khóa, hai máy, link từ Quản trị web (~40 giây)
node scripts/nhan-vien-ui-test.js # trang quản trị theo từng chức danh: menu, thêm người, gửi duyệt, chia học viên, Cổng Mentor (~1 phút)
node scripts/nhan-vien-test.js    # nhân viên theo chức danh: ai làm được gì, chính sách chờ duyệt (~5 giây)
node scripts/ma-gioi-thieu-test.js # mã giới thiệu lúc tạo tài khoản, khối quản lý trong admin (~40 giây)
node scripts/tk-test.js            # tài khoản, đăng nhập, đồng bộ nhiều máy (tk.gs thật trong Node)
node scripts/bo-cuc-test.js        # chỗ chọn trước kết quả, không ở góc, không trắng trang (docs/14 mục 4); bản đủ: bo-cuc.js; smoke-test tự gọi
node scripts/van-hanh-test.js      # chuyện ngoài đời (docs/14)
node scripts/order-test.js         # khi sửa chuyển khoản QR: luật máy chủ order.gs + app tạo đơn, admin xác nhận, app tự mở
node scripts/exam-off-test.js      # khi sửa danh sách kỳ thi, khóa: công tắc ẩn kỳ thi (EXAMS.on), kiểm cả lúc ẩn lẫn lúc mở lại, ~1 phút
node scripts/thi-toeic-test.js     # khi sửa đề thi thử TOEIC (next/man/thi-thu/, mock-sets.js, mock-toeic.js, mock-a2.js): ~20 giây; smoke-test tự gọi
node scripts/tvideo-test.js        # khi sửa video tương tác TOEIC (tvideo.js, src/admin/toeic.js): YouTube giả, ~30 giây; smoke-test tự gọi
node scripts/soan-noi-test.js      # khi sửa chỗ soạn bài trước khi nói, link câu mẫu (src/js/soan-noi.js), ~25 giây; smoke-test tự gọi
node scripts/hoc-test.js           # khi sửa màn học, menu Thêm, Nối cặp, Luyện nhanh, sw.js: đi như học viên trên điện thoại và máy tính; smoke-test tự gọi
node scripts/kem-giang-test.js     # bài giảng nằm cạnh câu viết, câu nói, tự luận; số thứ tự nhắc trong bài (docs/10 mục 64) (~30 giây); smoke-test tự gọi
node scripts/nghe-chung-test.js    # các câu nghe chung một đoạn: một màn, chấm một lượt, lời thoại, làm lại câu sai (~30 giây); smoke-test tự gọi
node scripts/mot-cau-test.js       # NGUYÊN TẮC CỨNG: mỗi màn học một câu, quét mọi bài mọi khóa (docs/10 mục 57), khi sửa next/man/bai-hoc/, qt.js hoặc nội dung bài: ~5 phút; smoke-test tự gọi
node scripts/tailwind-test.js      # lớp Tailwind: gõ sai, trùng tên lớp viết tay, hai file CSS sinh ra còn khớp mã (~1 giây, docs/17); smoke-test tự gọi
node scripts/icon-test.js          # một bộ icon nét Tabler, không icon vẽ tay (docs/10 mục 94); smoke-test tự gọi
node scripts/lop-chung-test.js     # tên lớp trạng thái (.cur, .on, .ok...) không được mang kiểu bố cục đứng một mình (dưới 1 giây); smoke-test tự gọi
node scripts/bo-tim-test.js        # nháp cũ mở ra không còn chữ, ô nào về tim (content.js); smoke-test tự gọi
node scripts/so-cau-test.js        # số câu ở đầu phần, dãy ô, màn xong, cột bài khớp nhau (docs/10 mục 60), quét mọi phần mọi khóa, khi sửa next/man/bai-hoc/, util.js (A.partTally, A.khongCham): ~1 phút; smoke-test tự gọi
node scripts/meo-test.js           # khi sửa màn học (next/man/bai-hoc/), mẹo, Mini-test, đếm câu, nút Quay lại (dialog.js): ~40 giây; smoke-test tự gọi
node scripts/cham-diem-test.js     # khi đụng cách chấm (qt.js points, `xongCau` ở next/man/bai-hoc/may.ts), sổ câu sai, loại phần qt trong Thi thử, đề APTIS B1 số 2: ~60 giây; smoke-test tự gọi
node scripts/qt-them-test.js       # khi sửa 8 dạng câu thêm (src/js/qt-them.js, src/admin/qt-them.js): học viên + trình soạn, ~40 giây; smoke-test tự gọi
node scripts/cover-test.js         # khi sửa thẻ khóa / ảnh bìa
node scripts/cover-levels-test.js  # bìa mặc định mọi trình độ (ảnh ở /tmp/levels-*.png)
node scripts/logic-test.js         # vào được, ra được, Back đúng, nút tới đúng chỗ, con số khớp: 8 loại học viên, admin, Mentor (~1 phút; smoke-test tự gọi; thêm tên loại để chạy riêng)
node scripts/bam-test.js           # khi sửa màn học, nút, hộp thoại: bấm nhanh hai lần không nhảy câu, nút chuyển trang đứng yên; mọi dạng câu, 7 khóa, máy tính + điện thoại (~2 phút; KHOA=vstep-b1 chạy một khóa; smoke-test tự gọi)
node scripts/dieu-hanh-test.js     # Điều hành buổi: Phòng Mentor đứng đầu, các khối cùng bề rộng, nút thấy ngay: 9 tình trạng, 7 cỡ màn (~1 phút; smoke-test tự gọi; ANH=/thư/mục để chụp)
node scripts/hai-the-test.js       # mở ba thẻ cùng lúc: không đứng máy, dữ liệu sang thẻ kia, đang gõ thì không vẽ lại (~15 giây; smoke-test tự gọi)
node scripts/cuon-test.js          # khung cao hơn màn hình vẫn đọc hết, có dấu báo, không che câu: 28 màn, 7 cỡ (~1 phút; smoke-test tự gọi; ANH=/thư/mục để chụp mọi màn)
node scripts/ghim-test.js          # thanh phần thi, số câu đứng yên khi cuộn: mọi phần của đề VSTEP, APTIS, Luyện tập, 5 cỡ màn (~1 phút; smoke-test tự gọi)
node scripts/the-chang-test.js     # thẻ chặng ở Trang chủ (docs/10 mục 74): 11 tình trạng học viên, 4 cỡ, chữ và ô không đè nhau (~30 giây; smoke-test tự gọi)
node scripts/bieu-do-tien-do-test.js                     # khi đụng biểu đồ đầu trang Tiến độ (BieuDo.tsx, tien-do-mau.js, A.tienDo.bieuDo): 6 ca số liệu, 5 cỡ màn, vẽ đúng trị số, nhãn không đè (~30 giây; ANH=/tmp/bd chụp từng ca); smoke-test tự gọi
node scripts/dung-bai-test.js                            # khi đụng con đường, đường bài (TheChang.tsx, duong.tsx, duong-buoi.js), cột bài trong màn học (MucLuc.tsx), A.url.lesson: bấm từng ô, so bài ghi trên ô với bài mở ra và cột trái, 18 chương trình (docs/10 mục 91) (~1 phút; chỉ một khóa: thêm mã khóa); smoke-test tự gọi
node scripts/link-chu-test.js                            # khi thêm link, nút dẫn đi trang khác, đổi địa chỉ, đổi tên mục menu: 6 loại người dùng, menu quản trị, Cổng Mentor: chữ trên link khớp trang mở ra, địa chỉ lấy từ A.url.* không chép tay (docs/10 mục 91) (~1 phút; chỉ một vai: thêm tên vai; menu); smoke-test tự gọi
node scripts/dong-ky-thi-test.js                         # khi đụng ô ngày thi, mục tiêu ở Lộ trình, Hồ sơ (DongKyThi.tsx, A.examRows, A.examDateOf, A.setExamDate ở pages.js): mỗi kỳ thi một dòng, mỗi kỳ một ngày (~20 giây; ANH=/tmp/dk chụp từng ca); smoke-test tự gọi
node scripts/duong-ngay-test.js                          # khi đụng Toàn bộ lộ trình (DuongNgay.tsx, khuc() ở plan.js, duong-buoi.js): 11 tình trạng học viên, 5 cỡ màn (~90 giây; ANH=/tmp/dn chụp từng ca); smoke-test tự gọi
node scripts/khung-de-test.js      # khung màn làm đề (docs/10 mục 70): cột trái, bảng nghe theo câu đang đọc, chân thẻ, hai mép thẳng; VSTEP, APTIS, Luyện tập, 4 cỡ (~40 giây; smoke-test tự gọi)
node scripts/nghe-do-test.js      # Thi thử: đang nghe mà tải lại trang, mất mạng thì nghe tiếp từ chỗ dở, không mất lượt, không nghe lại từ đầu (~20 giây; smoke-test tự gọi)
node scripts/dung-tieng-test.js   # Rời câu, rời bài thì tiếng cũ dừng: file nghe, giọng trình duyệt kể cả giọng tải chậm (~45 giây; smoke-test tự gọi)
node scripts/can-doi-test.js       # bố cục có trục, có khuôn (docs/10 mục 66): lệch trục, nhãn xa nút, thẻ rỗng, trộn canh lề; mọi màn, 2 cỡ (~1 phút; smoke-test tự gọi; ANH=/thư/mục chụp chỗ sai)
node scripts/ngat-dong-test.js     # chữ xuống dòng: rớt lẻ, gãy cụm, xuống sớm, tràn; mọi màn, 4 cỡ (~2 phút; smoke-test tự gọi; GHI=file.json: ghi mọi chỗ)
node scripts/ux-test.js            # việc chính ở màn đầu, không trang cụt, không mất bài dở (~20 giây; smoke-test tự gọi)
node scripts/muc-tieu-test.js      # khi sửa mục tiêu, trang chọn lộ trình, Lộ trình, nhóm đề (~10 giây)
node scripts/cau-chu-test.js      # khi sửa chữ (dưới 2 giây; smoke-test tự gọi)
node scripts/chu-cu.js origin/main # sau khi đổi chữ mặc định trong src/, trước build: bản nháp cũ đổi theo
node scripts/pace-test.js          # khi sửa đo tốc độ học (pace.js); smoke-test tự gọi (từ 22/12/2026)
node scripts/rl-test.js            # khi sửa bài Đọc / Nghe (rl.js, practice, mock)
node scripts/filter-jump-test.js   # khi sửa hàng nút lọc / cách vẽ lại trang (app.js rerender)
node scripts/para-coverage.js      # sau khi thêm câu Đọc: câu nào chưa nhận được đoạn liên quan (không cần máy chủ)
node scripts/viec-kem-theo.js      # trước khi báo xong: in việc kèm theo theo file vừa đổi (docs/checklist-dong-bo.md)
```

Trước khi báo xong việc nào: chạy hết **docs/checklist-dong-bo.md** (Danh sách việc kèm theo). Smoke test có bước bấm chuột thật nút Vào phòng Mentor từ trang Hỏi Mentor (sau khi ẩn hộp báo đến lượt), từ hộp báo lớn ở trang khác và từ thanh báo nhỏ: thông báo, nút nổi mới mà che nút là FAIL.

| Script | Kiểm tra |
|---|---|
| `adblock-lists.js` | Làm mới `scripts/fixtures/adblock-generic.txt` (quy tắc ẩn chung của các danh sách chặn quảng cáo) cho smoke test. Chạy vài tháng một lần, cần mạng. |
| `dong-bo-test.js` | Đổi một nơi thì mọi nơi đổi theo: tour và hướng dẫn admin chỉ vào chỗ còn thật, link chết trong app (đã đăng nhập và khách), tên gọi cũ ở tour, trợ lý bé, link sang web, sơ đồ tri thức nhắc file không còn, ảnh, clip phần khách cũ hơn màn hình (`assets/gioi-thieu/chup.json` ghi lúc chụp). Repo web đặt cạnh thì soi luôn phía web. `--chat`: chạy trước khi báo xong, ảnh cũ và số liệu web lệch cũng tính là lỗi. Phần chung (tên cũ, màn nào do file nào vẽ): `dong-bo-chung.js`. smoke-test tự gọi |
| `smoke-test.js` | Mở các trang chính ở 1280px và 390px không lỗi JS; không nút/khung nào bị tiện ích chặn quảng cáo ẩn (14.644 quy tắc EasyList, ABPVN, AdGuard, Fanboy, uBlock; docs/10 mục 15); chơi một lượt Luyện nhanh (màn chờ Bắt đầu/Hủy, chơi lại từ đầu); `index.html`, `admin.html` trỏ tới file có thật; trang quản trị (cả bản chạy riêng `flag-standalone.js`) không trắng, không hiện bảng lỗi |
| `mentor-noi-test.js` | Hỏi Mentor khi máy chủ chậm, đứt mạng: không hiện hàng chờ mẫu, xếp hàng thì Mentor thấy đúng một người; phòng Mentor luôn trên câu hỏi cũ (~1 phút) |
| `mentor-e2e.js` | Buổi Mentor hai phía (docs/11 mục 5), luôn chạy như lúc 10:00 sáng giờ VN để không lệch theo giờ CI (`CLOCK=11:48` để thử sát giờ hết ca): xếp hàng, gọi 1/2 2/2, bỏ lượt, vào phòng, F5 mỗi bên, đóng tab rồi mở lại, mất mạng, Chờ thêm, Xong lượt (cờ lost), giải lao 30 giây, rời hàng, Kết thúc ca (tự đăng xuất về thẻ token) rồi F5; đăng nhập bằng token dùng thử, token riêng, token sai; so chữ, đồng hồ, chấm, nút hai bên; mọi thông báo Mentor là bong bóng; camera Mentor tự tắt khi hết lượt. Chạy `mentor.gs` thật trong Node, không gọi máy chủ thật. CI chạy ở job riêng |
| `homework-test.js` | Tài liệu thầy gửi, bài thầy giao: quyền xem, nộp, nộp lại, ảnh, chấm trùng, mất mạng; học viên, admin, trang soạn, Cổng Mentor |
| `afi-test.js` | Tài trợ thành viên trên màn hình: khách mở voucher, trưởng nhóm lấy và gửi mã, đăng nhập, giảm một phần, tự chọn khóa, add-on, thu hồi, mất mạng, đóng thẻ giữa chừng, trang quản trị và link cũ của nó |
| `tai-tro-test.js` | Luật trần, quyền, bàn giao, mã demo trên máy chủ Sheet; nhận dữ liệu từ web |
| `order-test.js` | Đơn chuyển khoản QR: luật máy chủ (`order.gs`: tạo, tra bằng khóa bí mật, xác nhận, hủy, chặn quá 20 đơn chờ), rồi trình duyệt: QR thật, admin bấm Đã nhận tiền, app tự mở lộ trình |
| `url-test.js` | Mọi link mới mở đúng trang, link cũ chuyển sang link mới, tiêu đề tab, nút quay lại, URL theo phần học, URL trang quản trị |
| `cover-test.js` | Bìa thẻ khóa ở Trang chủ của học viên đã mua: không chữ, ảnh bìa từ admin, link ảnh hỏng không vỡ. Viết lại 28/12/2026, smoke-test tự gọi (~15 giây) |
| `muc-tieu-test.js` | Mục tiêu, giờ học ở Tư vấn đi theo vào Hồ sơ, Lộ trình, dự đoán đậu, nhóm đề. smoke-test tự gọi từ 28/12/2026, cùng `so-gio-test.js`, `order-test.js`, `url-test.js`, `term-test.js`, `rl-test.js`, `filter-jump-test.js` |
| `so-do-test.js` | Bản đồ tri thức và bảng "đổi cái này thì xem những nơi này" có theo kịp code không (dưới 2 giây, không cần máy chủ). `--doi`: file vừa đổi thuộc file luồng nào, hàng nào của bảng. Danh sách nối file với hàng: `scripts/so-do-hang.js` |
| `cover-levels-test.js` | Cờ + logo nằm trọn trong bìa ở mọi trình độ và độ rộng. Smoke-test tự gọi từ 28/12/2026 |
| `rl-test.js` | Bài Đọc / Nghe: bấm câu sáng đúng đoạn, nút Đoạn / Cả bài, đánh dấu hiện trên thanh số câu, nhảy câu, có bộ đếm và đang thi thử thì không gợi ý, màn kết quả có bé nhận xét + lọc câu sai, tab Bài đọc / Câu hỏi trên điện thoại |
| `filter-jump-test.js` | Bấm nút lọc ở Luyện tập, Thi thử, Khóa học, trang khóa (máy tính, máy tính bảng, điện thoại): trang không giật, rồi trượt cụm nút lọc lên sát dưới thanh trên cùng; hàng nút kéo ngang không bật về đầu |
| `khuyen-nghi-test.js` | Khuyến nghị tốc độ: quét hơn 16.000 tổ hợp (kỳ thi, mức đang có, mức cần đạt, ngày thi, giờ mỗi ngày, tốc độ), tự tính lại giờ và tuần, so từng câu giữa app và web, rồi bấm thử màn khách và học viên. ~30 giây; smoke-test tự gọi |
| `tu-van-loai-test.js` | Màn Tư vấn theo 22 loại người dùng (khách, chưa mua, đơn chờ, đang học, sắp hết hạn, hết hạn, còn Mentor, chỉ TOEIC, đổi đầu ra, đổi kỳ thi...): lời khuyên, tốc độ chọn sẵn, gia hạn, dấu ★, chữ theo tháng; khách đăng nhập thì câu trả lời còn nguyên | ~20 giây |
| `toc-do-test.js` | Chương trình theo tốc độ: admin tạo, dán từ Excel, bật; app chỉ hiện tốc độ đủ chương trình, đúng danh sách bài học. Ảnh: `ANH=/thu/muc` |
| `kip-test.js` | Kịp hay chưa kịp ngày thi, khả năng đạt: Tư vấn, Lộ trình, Trang chủ nói cùng một điều; quét hơn 7.000 tổ hợp học viên đang học, kể cả còn 1 ngày và học 2 ngày một tuần; bấm nút ở Lộ trình rồi mở Tư vấn. Địa chỉ: `BASE` |
| `sat-thang-test.js` | Lộ trình sát mốc tháng: số tháng gợi ý nhỏ nhất đủ ngày học, câu dưới thanh khớp số, nhiều ngày bắt đầu | ~20 giây |
| `mot-khung-test.js` | Tư vấn lộ trình (khách, tài khoản, từng câu, từng thẻ) vừa một khung hình ở 5 cỡ máy tính, điện thoại; giá và nút chính luôn thấy, chữ không quá nhỏ (docs/10 mục 71). `ANH=thư mục` chụp từng màn |
| `so-gio-test.js` | Số phút mỗi phần, số tuần mỗi chặng, giờ mỗi ngày của Lộ trình khớp với tư vấn; số phần mỗi bài là số thật. Địa chỉ: `BASE` |
| `tin-nhan-test.js` | Bấm mọi nút Zalo có tin viết sẵn: tin đọc như người nhắn (không nhãn, gạch đầu dòng, link), đủ điều học viên đã chọn. `IN=1` in hết tin (~20 giây) |
| `bieu-do-chang-test.js` | Biểu đồ chặng ở Học thử, Học phí của khách: 6 ca có đáp án viết sẵn (số bài, thời gian, thẻ trong lộ trình), 5 cỡ màn, thêm TOEIC lúc mở |
| `khung-khach-test.js` | Khách: một màn một khung; mọi lối vào trang chặng, link trên trang khách, vào app mẫu, đăng nhập, đăng xuất; 2 cỡ màn |
| `khoa-test.js` | Trang khóa: đủ chặng, link vào đúng chặng, đổi chặng và tốc độ, nút Liên hệ mở khung nhắn tin, Quay lại, quyền vào bài, cột bài trong màn học; 6 loại học viên, 2 cỡ màn |
| `doi-chang-test.js` | Đổi chặng, tốc độ ở trang khóa, hộp Đổi chặng, cột bài màn học: demo, quản trị, mua gói, mua lẻ, hết hạn × 18 chương trình VSTEP, APTIS đều hiện đúng bài, ô đang mở khác màu (~1 phút) |
| `nguon-test.js` | Bài ghi là giống OLMS (`data/nguon.js`) đúng là bản công cụ kéo về; tên bài trong hộp chương trình trùng tên bài học; trang khóa, màn học, kho đề, admin không còn nhãn OLMS, Demo (~15 giây) |
| `gian-cach-menu-test.js` | Giãn cách menu trái app, trang quản trị, Cổng Mentor theo một thang (docs/10 mục 88): 9 cỡ màn và cỡ chữ, mọi nhóm của trang quản trị; mục con đều nhau, thẳng trục, chữ không cắt, mục đang mở luôn thấy (~30 giây; `ANH=thư mục` chụp từng ca) |
| `man-rong-test.js` | Màn hình rộng (docs/10 mục 63): 10 cỡ cửa sổ, 7 trang; hai lề bằng nhau, bé không đè viền, menu còn thẻ Tiếp tục học, trang quản trị và Cổng Mentor phóng cùng, phóng to thu nhỏ trình duyệt, tắt trong admin, kéo cửa sổ khi đang gõ. Địa chỉ: `BASE` |
| `thanh-dau-test.js` | Thanh đầu trang của khách không ngợp (docs/10 mục 87): số mục, số nút, khoảng cách, một nút nhấn, không tràn ở 7 bề rộng; thước `thanh-dau-do.js` web dùng chung |
| `cao-the-test.js` | Thẻ khóa ở trang Khóa học: chiều cao tối đa ở 4 cỡ màn, đủ mọi thành phần, bé không đè nút |
| `da-mua-test.js` | Người đã mua đổi đầu ra, đổi VSTEP và APTIS: đủ hạn, thiếu, hết hạn, TOEIC mua riêng, mục tiêu chỉ đổi khi bấm nhận; khối mua thêm ở màn khách theo tới thanh toán |
| `so-thang-test.js` | Màn kết quả tư vấn của khách: quét kỳ thi × đầu ra × trình độ × thời gian × giờ học; giờ trên nút = giờ dưới số tuần, tổng tuần chặng = số tuần, thanh tháng = câu dưới thanh = nút Mua = số gợi ý (kể cả khi trang Học phí còn nhớ số khác), kéo thì câu đổi theo, nút Về N tháng, không còn tiết kiệm / giá gạch. smoke-test tự gọi |
| `pace-test.js` | Đo tốc độ học: chỉ tính thao tác thật, rời tab không tính, đứng yên bị loại, tải lại cộng tiếp, ghi mẫu khi học thật, nhắc làm vội / chậm ở một dạng, hệ số lộ trình, thẻ Tiến độ, trang admin Câu học viên hay vấp (số liệu thật, link cũ, số liệu mẫu khi chưa có dữ liệu) |

Biến `BASE` đổi địa chỉ thử (vd. `BASE=http://localhost:8765/dev.html node scripts/smoke-test.js`). `smoke-test.js` sinh tạm `admin-standalone.test.html` (đã có trong `.gitignore`).

## 5. Đăng bản mới

Quy trình hiện tại (nhiều người / nhiều đợt sửa song song):

```bash
git checkout main && git pull origin main      # luôn kéo main ngay trước khi đẩy
# ... gộp thay đổi ...
./scripts/build.sh
python3 scripts/may-chu.py & node scripts/smoke-test.js
git add -A && git commit -m "..."
git push origin main
scripts/dua-len-pages.sh            # đưa lên GitHub Pages kèm trang html; không chạy thì CI tự đưa sau khi smoke test qua (mục 5a)
```

- **`.nojekyll` ở gốc repo** (22/12/2026): GitHub Pages đăng nguyên file, không chạy Jekyll. Trước đó một lượt đăng hỏng vì Jekyll gọi API GitHub đúng lúc máy chủ của họ lỗi. Đừng xóa file này.
- **File đóng gói phải đi cùng trang HTML** (16/12/2026: một lần đẩy chỉ commit `admin.html`, `index.html`, `mentor.html` mà quên `dist/`, trang thật trỏ tới file không có, admin hiện "Trang quản trị chưa mở được" cho mọi người). Nay `build.sh` tự `git add` file đóng gói mới, trang html dựng theo đúng `version.json`; `smoke-test.js` báo FAIL nếu trang trỏ tới file `dist/` chưa có trong git. Gộp main bị xung đột ở `version.json`: lấy bản nào cũng được rồi chạy lại `build.sh`; ở `src/thu-tu-ma.json`: giữ đủ dòng của cả hai bên (thiếu thì build dừng); file html "deleted in main": chọn xóa.
- **Gộp nhánh và `dist/`:** `.gitattributes` cấm git trộn nội dung `dist/`, `version.json` (git từng đoán bản dựng này là bản dựng kia đổi tên rồi chèn dấu xung đột vào trong, 23/12/2026). `build.sh` thấy bản dựng cũ nào còn dấu thì tự lấy lại bản lành. `dua-len-pages.sh` không đưa commit còn dấu xung đột trong `src/`, `next/man/` (30/12/2026: gộp dở làm bản chạy mất chân trang và phông mới).
- **Bản nháp cũ phải mở được:** `smoke-test.js` mở admin với bản nháp lưu từ bản 15/12 (`scripts/fixtures/admin-draft-15-12.json`) và nhóm menu tên cũ. Không bao giờ hướng dẫn người dùng xóa nháp để sửa lỗi; thêm cài đặt mới thì code phải tự điền giá trị mặc định khi nháp cũ thiếu.
- **GitHub Pages**: Settings › Pages › Deploy from branch `claude/project-thread-hwxu91`, thư mục gốc. Pages cho đệm khoảng 10 phút.
- **Artifact app** (`LSCkJMtjztdv6jK8soFxGh`): chạy `node scripts/khung.js`, đăng các file của bản đã gộp `main`: `index.html`, `admin.html`, `dev.html`, `404.html`, `content-data.js`, `version.json`, `assets/*`, `dist/app-<V>.*`, mọi `dist/*-<V>.js` mới (hv, hoc, sau, de, bai-*, admin), `src/**` (cần cho `dev.html` và admin).
- **Ảnh, file nghe `assets/olms/` không đăng lên artifact** (hơn 14.000 file): trong bản đăng, đổi `"assets/olms/` thành `"https://mittomap.github.io/ITTs-Appweb/assets/olms/` ở các file `dist/*-<V>.js`, `src/js/data/*.js` (làm trên bản sao, không sửa repo).
- **`assets/aptis/` cũng làm như trên từ 29/12/2026**: artifact chỉ giữ tối đa 512 file một bản, nên đổi `"assets/aptis/` sang địa chỉ GitHub Pages, không đăng file lên. Đăng báo quá 512 file thì gỡ các file `assets/aptis/*` còn sót.
- **Artifact đầy** (tối đa 256 MB một bản, mỗi bản dựng khoảng 30 MB): mỗi lần đăng thì đưa các file `dist/*-<V cũ>` vào `remove`, chỉ giữ 2 đến 3 bản dựng mới nhất. Artifact báo file đã đổi từ lần đọc trước thì `read_file` các file đó, đối chiếu sha256 với `git show <mốc main>:<file>`; khớp một mốc đã gộp thì đăng tiếp được. Đăng báo quá 256 MiB thì gỡ (`remove`) bộ `dist/*-<V>` cũ nhất. File đăng phải nằm trong /home/user, không để ở /tmp.
- **File quá 32 MiB** (từ 29/12/2026 `dist/app-<V>.js` lớn hơn mức này, artifact không nhận): chạy `scripts/tach-artifact.sh <thư mục bản sao> <trang admin>` để dựng hai nửa `app-<V>.js`, `app2-<V>.js` và sửa thẻ script của trang trong bản sao; đăng cả hai file. Mỗi lần gọi tối đa 64 MiB nên chia hai lượt: gói lớn trước, trang html và `version.json` sau.
- **Artifact admin** (`3hkMLTCkHBXALd3whKPkYc`, khi có đổi admin): `index.html` = `admin.html` nhưng thay `src/admin/flag.js` bằng `src/admin/flag-standalone.js`; `app.html` = bản sao `index.html` của app (khung xem trước của trình soạn); kèm `dist/app-<V>.*`, `dist/hv|hoc|sau|de|bai-*-<V>.js` (khung xem trước `app.html` dùng), `content-data.js`, `assets/*`, `src/admin/*`.
- Không đăng từ nhánh riêng chưa gộp `main`.
- **Đổi cấu trúc** (thêm, bỏ, đổi tên file, thư mục, trang, mục admin, biến dữ liệu, workflow): sửa luôn file luồng trong `docs/luong/` (và `docs/00-so-do-tri-thuc.md`, `CLAUDE.md` nếu đổi luồng, file chung) trong cùng lần đẩy, để thread sau tìm đúng chỗ mà không phải đọc lại cả repo.

## 5a. CI/CD (GitHub Actions, từ 16/12/2026)

Có 3 nơi chạy, mỗi nơi tự cập nhật khi đẩy `main` của repo tương ứng. Theo dõi ở tab **Actions** của từng repo; kiểm hỏng thì trang trên mạng giữ nguyên bản trước, commit mang dấu ✗ (mục "Mail báo lỗi" ngay dưới bảng).

| Nơi chạy | Repo, workflow | Mỗi lần đẩy `main` | Cần cài một lần |
|---|---|---|---|
| **Web giới thiệu** https://thetutors.edu.vn/ (Vercel) + bản dự phòng GitHub Pages | `itts-app-web-info`, `.github/workflows/dong-bo-app.yml` | Dựng trang → `kiem-tra.js` (mọi trang, khung xem trước Quản trị web) → đăng Vercel → mở thử tên miền thật (phải trả 200) → đăng Pages | 3 secret `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID` trong repo web (README web, mục Triển khai tự động). Chưa có thì chỉ Pages cập nhật |
| **App học viên + admin cũ** https://mittomap.github.io/ITTs-Appweb/ | `ITTs-Appweb`, `.github/workflows/ci.yml`, việc *Smoke test app* và *Cập nhật GitHub Pages* | `smoke-test.js` trên đúng bản đóng gói đã đẩy (máy tính + điện thoại, file `dist/` có trong git) → qua thì `scripts/dua-len-pages.sh` dựng html, đưa sang `claude/project-thread-hwxu91` | Không cần gì |
| **Nội dung khóa học từ OLMS** (vào app) | `ITTs-Appweb`, `.github/workflows/olms.yml` | Không theo lần đẩy: chạy 4:17 sáng mỗi ngày và nút Run workflow; kiểm đạt mới đẩy `main` + nhánh Pages (docs/06, mục "Nội dung lấy từ OLMS") | Hai ô bí mật `OLMS_USER`, `OLMS_PASS` |
| **Bản Next.js + PostgreSQL** (`next/`) | `itts-appweb`, `ci.yml`, việc *Bản Next.js (PostgreSQL)* | Kiểm kiểu, đối chiếu máy chủ mới với `.gs`, thử nhập từ Sheet, build. Không chặn GitHub Pages. **Không tự lên Vercel:** chỉ đồng bộ sang khi anh nói "đồng bộ" hoặc "deploy" (docs/luong/next-postgres.md mục Repo bản chép) | Project Vercel, database, biến môi trường: docs/luong/next-postgres.md mục Đưa lên lần đầu |
| **Tester thường trực** (23/12/2026) | `ci.yml`, việc *Tester trên bản thật* (sau khi Pages cập nhật) và `tester.yml` (7:00 mỗi sáng, chạy tay được) | `scripts/tester-that.js` mở app, web, máy chủ **đang chạy thật**: đúng bản, máy chủ trả lời kịp, Hỏi Mentor không rơi vào mô phỏng, voucher trường demo, giá và link web sang app. Chỉ đọc, không để lại dữ liệu | Không |

Tester khác bộ kiểm: bộ kiểm dùng máy chủ giả luôn trả lời ngay nên xanh cả khi bản thật hỏng. Lỗi nào người dùng báo mà bộ kiểm không thấy thì thêm một bước vào `tester-that.js`. Luồng hai phía của Hỏi Mentor (cần phòng thử trên máy chủ) và đơn hàng (cần mật khẩu quản trị) chưa có trong tester.

Ghi chú:
- CI **không build lại** app: nó kiểm đúng các file đã commit. Vẫn chạy `./scripts/build.sh` trên máy trước khi đẩy (mục 5).
- Nhánh `hwxu91` = các commit của main + một commit gộp mang trang html mỗi lần đưa. Nếu ai đẩy thẳng commit vào `hwxu91` mà `main` không có, việc *Cập nhật GitHub Pages* hỏng (✗ *Kiểm tra app*), kèm danh sách commit lạ: gộp chúng vào `main` rồi đẩy lại. Không đẩy tay `main:hwxu91` nữa (git từ chối, vì main không có html); dùng `scripts/dua-len-pages.sh`. Cũng không pull, gộp nhánh này về main: 192 trang html sẽ quay lại (`so-do-test.js` báo FAIL, `build.sh` tự gỡ).
- **Không gửi mail nào (anh dặn 23/12/2026):** GitHub gửi mail cho mỗi lượt đỏ, mỗi lượt bị hủy, mỗi issue và bình luận mới. Nay mọi workflow của hai repo đều xong xanh, lỗi ghi vào commit:
  - **Đọc lỗi: `node scripts/bao-loi.js xem`** (hai repo, việc nào đang ✗, hỏng từ lúc nào, link lượt chạy). **Lượt chạy xanh không có nghĩa là đạt.** Thread đẩy code xong phải tự chạy lệnh này, vì không còn ai nhận mail.
  - Bản hỏng vẫn không được đưa lên app, web: việc đăng chỉ chạy khi các việc kiểm ghi `outputs.dat`.
  - Không hủy lượt nào. Lượt đang chạy chạy nốt; lượt chờ mà đã có bản mới hơn thì tự bỏ qua, xong xanh.
  - Bài kiểm app, buổi Mentor hỏng thì tự chạy lại một lần (máy GitHub chậm hay lỡ nhịp). Lần hai đạt thì ghi cảnh báo kèm tên bài: vẫn nên sửa bài đó.
  - Code: `scripts/bao-loi.js` (hai repo giống hệt nhau, sửa một bên thì chép sang bên kia), việc *Có bản mới hơn đang chờ không* và *Báo kết quả* trong từng workflow. Workflow mới có `concurrency` theo lần đẩy thì dùng `queue: max`, đừng dùng `cancel-in-progress: true`. Workflow mới phải theo mẫu: việc chính `continue-on-error: true` và ghi `dat`, việc cuối *Báo kết quả*; không tạo issue, không bình luận. Không hủy tay lượt chạy.
- Không đưa tay web lên Vercel (`vercel --prod` từ máy cá nhân): bản đó không qua kiểm tra và bị lượt sau đè.
- Quay lại bản trước: web → Vercel › Deployments › bản cũ › **Promote to Production**; app → `git revert` commit lỗi trên `main` rồi đẩy (CI đưa lại sang Pages).
- **Tên miền** `thetutors.edu.vn` quản lý ở PA Việt Nam: `@` A `216.150.1.1`, `www` CNAME `cname.vercel-dns.com` (xong 17/12/2026). `www` chuyển hướng 308 **cả trang** về tên chính (luật trong `vercel.json` repo web); chỉ chuyển file CSS, JS mà để trang hiện ở www thì CSP chặn, trang vỡ (lỗi 17/12/2026). Workflow *Kiểm tra tên miền* của repo web soát DNS, trang chủ, CSS, JS mỗi 3 giờ.
- Việc còn lại để thôi dùng GitHub Pages cho app: docs/luong/next-postgres.md, mục Đưa lên lần đầu và Chuyển hẳn.

## 6. Cập nhật nội dung qua admin

1. Mở `admin.html`, hoặc trên app bấm bánh răng **Quản trị** ở thanh trên cùng, bật **Sửa trực tiếp tại giao diện** rồi bấm **Chọn chỗ để sửa** và bấm vào chữ / ảnh cần sửa (mọi trang, mọi hộp thoại): chữ nội dung mở ngăn soạn đúng ô, chữ giao diện sửa ngay trong hộp (vào Trải nghiệm học viên › Chữ trên app › thẻ Đã sửa trực tiếp trên app). Nút "Sửa trang này" vẫn mở cả mục của trang. Ngăn bên phải tự lưu nháp.
   Ngược lại, đang ở trang quản trị: bấm vào một ô rồi bấm **Xem trên app** để thấy chỗ đó trên app (tô sáng).
   Trước khi chạy thật: vào **Bán hàng › Thanh toán** điền ngân hàng, số tài khoản, chủ tài khoản; vào **Quy tắc học** tắt **Tài khoản mẫu** (bản demo có sẵn dữ liệu mẫu đầy đủ, tự làm mới mỗi ngày; tắt thì lần mở app sau xóa sạch, học viên bắt đầu trống).
   Bài đọc ở Luyện tập (Luyện nhanh, Luyện dạng câu, bài Mentor giao) và khi làm lại câu Đọc ở Sổ câu sai mặc định mở sẵn (Luyện tập có hiệu ứng trượt). Muốn học viên tự bấm Xem bài đọc như trước thì tắt ô **mở sẵn bài đọc ở câu Đọc** ở **Quy tắc học**.
2. Sửa nội dung, bấm **Lưu thay đổi** (trình soạn tự lưu). Nội dung vào bản nháp `itts-admin-draft` **trên trình duyệt đó**.
3. Xem trước: bật "Xem trước bản nháp" rồi mở app trên cùng máy, hoặc xem ở cột phải trình soạn.
4. Sửa hết lỗi trình soạn báo (lỗi chặn xuất bản).
5. **Xuất bản & sao lưu** › tải `content-data.js`.
6. Thay file `content-data.js` ở gốc repo, commit, đẩy theo mục 5 (và đăng lại artifact). Mọi học viên nhận nội dung mới.
7. Bấm **Đánh dấu đã xuất bản** để bản nháp khớp bản đã đăng.

**Đổi giá gói học (từ 22/12/2026, bán theo tháng): sửa MỘT chỗ.** Vào admin app › **Bán hàng › Trang chọn lộ trình › Bán theo tháng**: Giá 1 tháng từng kỳ thi, Mỗi tháng thêm giảm, Giảm tối đa, rồi xuất bản. **Bán hàng › Bảng giá** chỉ còn dùng cho giá Mentor; các gói Khóa lẻ, Trọn bộ ở đó chỉ để đọc đơn cũ hoặc khi tắt Bán theo tháng. Mọi chỗ khác tự theo, không phải sửa tay:
- App: trang Khóa học, tư vấn, thanh toán, gia hạn, hộp Mua thêm (tắt Bán theo tháng thì thêm thẻ Trọn bộ, thẻ nâng cấp). Dòng phụ dưới tên gói dùng số tự tính (`A.priceSub` trong `src/js/account.js`: `{gia}` `{moiThang}` `{tietKiem}` `{goc}` `{giam}` `{thang}` `{tangMentor}` `{tangModule}` `{thangMentor}` `{hanMentor}`). Dòng phụ đã lưu còn số viết tay của bản gốc cũ thì tự đổi sang mẫu (`content.js`).
- Web giới thiệu: đọc bảng giá của app đã build (bot `itts-dong-bo` mỗi ngày, Early bird đọc ngay). Mọi chữ có giá, số tháng, quà tặng dùng biến (`{leFrom}` giá từ một khóa, `{le6}` `{le12}` `{full}` `{fullm}`, `{thangLe}` `{thangLeDai}` `{thangFull}` `{thangMentor}`, `{quaMentor}` `{quaModule}`, `{perMonth}`), gồm cả tiêu đề, mô tả SEO, ảnh/tiêu đề chia sẻ, landing. Quà về 0 thì dòng "Tặng 0 ..." tự ẩn, câu "và 0 module" tự bỏ.
- Còn phải tự kiểm tra sau khi đổi: tên gói (vd "Khóa lẻ 6 tháng", "+ Mentor 3 tháng") sửa cùng hàng trong Bảng giá; ảnh chia sẻ đã dựng (`assets/img/og-*.jpg` ở repo web) dựng lại ở lần build web kế tiếp. Lệ phí thi (Đăng ký thi) là giá của nơi thi, không thuộc bảng giá.

**Website giới thiệu (thetutors.edu.vn, repo `itts-app-web-info`) khác app từ 16/12/2026:** Quản trị web (đường dẫn bí mật `thetutors.edu.vn/<địa-chỉ-riêng>/`, đổi ở Quản trị web › Tài khoản › Địa chỉ trang quản trị; chi tiết bảo mật ở `docs/bao-mat.md` của repo web) phải đăng nhập (tài khoản do vai trò Quản trị thêm ở Cài đặt › Tài khoản; lần đầu phải đổi mật khẩu tạm). Lưu thay đổi là lưu nháp chung trên máy chủ; **Cài đặt › Xuất bản** bấm Xuất bản là xong, khoảng 10 đến 15 phút sau web đổi (workflow `xuat-ban.yml` tự lấy bản mới, dựng, kiểm tra, đăng). Không còn tải file `noi-dung.json` lên GitHub. Form Đăng ký tư vấn trên web lưu vào database của web, xem ở Quản trị web › Yêu cầu tư vấn (có Xuất Excel); Google Sheet chỉ còn là bản chép phụ không bắt buộc. Database: Vercel Postgres, secret `URL_DATABASE` ở repo web. Chi tiết: README repo web, mục "Máy chủ API".

`content.js` áp nội dung theo thứ tự: nội dung gốc trong `src/js/data` → `ITTS_CONTENT` (đã xuất bản) → bản nháp (chỉ máy admin, khi bật xem trước). Nhóm nội dung sửa được: `A.CONTENT_KEYS` trong `src/js/content.js`. Trước khi áp, `A.contentOK` kiểm tra hình dạng dữ liệu; nhóm nào hỏng (sửa tay, bản cũ) thì bỏ qua và dùng nội dung gốc, không làm trắng trang.

Thay nội dung lớn bằng code (thêm bài mới): khóa chính (B1) thêm mục vào `A.VSTEP_SESSIONS` trong `src/js/data/vstep.js`; khóa khác thêm vào `A.COURSE_SESSIONS[<mã khóa>]` (một file `src/js/data/sessions-<mã khóa>.js` tự khởi tạo `A.COURSE_SESSIONS = A.COURSE_SESSIONS || {}`, khai báo trong `dev.html` sau `vstep.js`). Bài học của khóa khác gắn với dòng lộ trình `A.SYLLABUS[<mã khóa>]` qua số bài (`no` = cột đầu của dòng), `id` bài học duy nhất toàn app; mảng xếp theo `no` tăng dần. Rồi build.

## 7. Sơ đồ URL

**Địa chỉ không có dấu # (22/12/2026, anh: "có dấu # hơi kỳ").** Cột URL ở bảng dưới là *khóa* viết trong code; địa chỉ người dùng thấy bỏ `#/` và thêm `/` cuối:

| Trong code | Thanh địa chỉ |
|---|---|
| app `#/luyen-tap/nghe/de-4` | `https://mittomap.github.io/ITTs-Appweb/luyen-tap/nghe/de-4/` |
| quản trị app `#/khoa-hoc` | `…/ITTs-Appweb/admin/khoa-hoc/` |
| Cổng Mentor `#/lich-ca` | `…/ITTs-Appweb/mentor/lich-ca/` |

- **Một nơi lo hết: `src/js/duong-dan.js`** (nạp đầu tiên). Viết link, route vẫn là `'#/...'`. Đọc trang đang mở bằng `A.loc.hash`, chuyển trang `A.loc.hash = '#/...'`, thay trang không thêm lịch sử `A.loc.replace('#/...')`, link gửi ra ngoài (sao chép, QR, tin nhắn) `A.loc.link('#/...')`. Không đọc `location.hash` (nay luôn trống): `scripts/link-test.js` chặn. Sự kiện `hashchange` vẫn có như cũ, kể cả khi bấm Back.
- **Link cũ có #** (voucher, QR, tin nhắn, bài fanpage, `admin.html#/...`, `mentor.html`) tự đổi sang địa chỉ mới, giữ mã và tham số.
- **Mở thẳng, tải lại:** `scripts/trang-tinh.js` (build gọi) sinh `<trang>/index.html` cho trang chính, khóa, đề luyện, đề thi thử (mã 200, có tiêu đề và ảnh khi dán vào Zalo, Facebook); địa chỉ sâu khác (bài học, đơn hàng, mã voucher) do `404.html` đỡ: trang vẫn mở đúng nhưng máy chủ báo mã 404 nên dán link không có ảnh. Các file này không mang số phiên bản, chỉ đổi khi thêm bớt khóa, đề, sửa tiêu đề. Đừng sửa tay.
- **Đổi tên miền:** sửa `goc` trong `src/dia-chi.json` rồi build. Tiêu đề, mô tả khi chia sẻ cũng ở file này.
- **Chặn hay cho Google hiện app:** `RULES.googleOn` (admin › Sẵn sàng mở bán › Hiện trên Google, đang tắt từ 23/12/2026). Chỉ có tác dụng ở bản chính `app.thetutors.edu.vn` (`chinh` trong `src/dia-chi.json`), **xuất bản là đổi ngay, không build lại** (`next/lib/may-chu/google.ts`, `next/app/api/google-lai/route.ts`). Bản GitHub Pages luôn `noindex`.
  - Tắt: mọi trang `noindex,follow`; `/robots.txt` cấm thêm bot AI, bot dò SEO (loại không theo noindex); không có sitemap. Google, Bing không bị cấm ở `robots.txt`: không vào đọc được thì không thấy noindex. Facebook, Zalo vẫn đọc được thẻ chia sẻ.
  - Bật: chỉ các trang trong `RULES.seo` lên Google, có `/sitemap.xml`, mọi bot được vào. Trang khác vẫn noindex. Quản trị, Cổng Mentor, `/api/` và địa chỉ `*.vercel.app` luôn chặn bằng `X-Robots-Tag`.
  - Kiểm: `node scripts/link-test.js` (danh sách trang), `cd next && npm run build && npm run kiem-google` (bật, tắt thật với Postgres thử).
- **Vẫn còn #:** artifact trên claude.ai, khung xem trước trong trang quản trị, `dev.html` (không đổi được địa chỉ ở đó).
- **Chạy trong máy:** `python3 scripts/may-chu.py` thay cho `http.server` (biết trả `404.html` như GitHub Pages). Thêm trang mới: thêm route ở `app.js`, thêm dòng tiêu đề vào `src/dia-chi.json`.

App học viên (tiếng Việt không dấu; tạo link bằng `A.url.*` trong `src/js/routes.js`, link cũ tự chuyển):

| URL | Trang |
|---|---|
| `#/` | Trang chủ |
| `#/lo-trinh` | Lộ trình đến ngày thi |
| `#/khoa-hoc`, `#/khoa-hoc/<mã khóa>` | Danh sách khóa; trang khóa của kỳ thi, mở sẵn chặng trong mã (`vstep-b1`, `aptis-b2`...), mã kỳ thi (`aptis`) thì mở chặng đang học |
| `#/khoa-hoc/<khóa>/buoi-<n>[/phan-<m>]`, `/tu-danh-gia` | Học bài học, phần, Tự đánh giá |
| `#/khoa-hoc/<khóa>/so-cau-sai` | Sổ câu sai cả khóa |
| `#/luyen-tap`, `#/luyen-tap/<doc|nghe|viet|noi>/de-<n>[/bam-gio, /khong-bam-gio]` | Luyện tập, một đề |
| `#/luyen-tap/tong-hop/<mã đề>` | Đề luyện Tổng hợp; đang ở phần nào nằm trong `history.state` (`{ mx, i }`), không nằm trong địa chỉ |
| `#/luyen-tap/luyen-nhanh`, `#/luyen-tap/dang-cau/<dạng>` | Luyện nhanh, luyện theo dạng |
| `#/thi-thu`, `#/thi-thu/de-<n>` | Thi thử |
| `#/module`, `#/module/<tu-vung|luyen-go|nghe-chep|nhin-tranh|shadowing|cau-mau>[/...]` | Module (mở cho mọi người) |
| `#/tien-do` | Tiến độ |
| `#/ho-so`, `#/ho-so/ban-dong-hanh`, `#/ho-so/danh-hieu` | Hồ sơ, Bạn đồng hành, Bộ sưu tập danh hiệu |
| `#/dang-ky-thi` (chưa gửi thì là biểu mẫu, đã gửi thì là danh sách), `/moi`, `/<mã>`, `/<mã>/sua` | Đăng ký thi |
| `#/thanh-toan/<mã khóa>`, `#/thanh-toan`, `#/thanh-toan/don-hang/<mã đơn>`, `#/gio-hang` | Thanh toán, biên nhận đơn, giỏ hàng |

Cổng Mentor `mentor.html` (tạo khi build từ admin.html): `#/trang-chinh`, `#/hang-cho-mentor`, `#/lich-ca`, `#/hoc-vien-da-gap`, `#/bao-su-co`. Admin quản lý Mentor ở `#/mentor-phan-ca`.

Trang quản trị: `#/<mục>` (`#/tong-quan`, `#/phan-anh`, `#/khoa-hoc`, `#/dang-cau-hoi`, `#/ho-so-thi`, `#/lich-thi`, `#/xuat-ban`, `#/lich-su`…), `#/soan/<khoa-hoc|luyen-tap|thi-thu>` cho trình soạn (link cũ `#/noi-dung-buoi`, `#/lo-trinh-buoi`, `#/de-luyen-tap`, `#/de-thi-thu` tự chuyển sang trình soạn), `#/<mục>/<vị trí>` để sửa sâu. Bảng đầy đủ kèm link cũ: [README gốc](../README.md#các-trang-sơ-đồ-url).

**Link câu mẫu để gửi người khác xem:** `#/cau-mau` mở thẳng một câu (mặc định VSTEP B2 Bài 8, Phần 11, câu 2: Nói Phần 3), không cần đăng nhập hay mua khóa; chỉ mở phần chứa câu đó, không ghi tiến độ, không tính ngày học. Đổi câu ở admin, mục quy tắc học, ô `demoQ` (`mã bài học:phần:câu`).

## 8. Cấu trúc dữ liệu (localStorage)

- `spk` (trong `itts-app-v1`): bài soạn trước khi nói, `{ "<bài học hoặc đề>:<băm câu hỏi>": "chữ" }` (docs/13).

Mọi dữ liệu nằm trong trình duyệt. **Đây là những gì backend cần thay thế.**

**Tiến độ học viên: `itts-app-v1`** (một JSON, `src/js/store.js`)

| Trường | Ý nghĩa |
|---|---|
| `profile` | `name`, `goals` (mục tiêu theo kỳ thi `{ VSTEP: { v, by } }`, đọc qua `A.targetField`), `target` (ô cũ), `examDate` (ô `theme` cũ còn trên máy thì bỏ qua) |
| `course`, `lastLesson` | Khóa đang học, bài học gần nhất |
| `activity` | Ngày có học `{ 'YYYY-MM-DD': số lượt }` (dùng tính chuỗi ngày) |
| `streakShield` | Số khiên giữ chuỗi |
| `lessons` | Theo mã bài học: đáp án, phần, combo, `done` (`notes` cũ của Hỏi giáo viên tự chuyển sang câu hỏi Mentor rồi xóa) |
| `tests` | 50 kết quả luyện tập / thi thử gần nhất |
| `mix` | Bài làm đề Tổng hợp: `{ <mã đề>: { p: { <phần>: { picks, chk, text, stage, done, said } }, fin } }`. Kết quả cả đề ghi một dòng vào `tests` (`skill: 'mixed'`) khi mọi phần xong; làm lại một phần thì ghi thêm dòng mới |
| `pwrong`, `mwrong` | Sổ câu sai Luyện tập, Thi thử |
| `qstat`, `qseen`, `daily`, `pvocab` | Ngân hàng câu, Luyện nhanh |
| `plan` | Lộ trình đến ngày thi |
| `pace` | Đo tốc độ học: `s` mẫu đo, `nudge` lần nhắc gần nhất (`pace.js`) |
| `vocab`, `notebook` | Từ đã thuộc |
| `modules`, `copyBest`, `copyHist`, `picBest`, `shadowBest`, `phraseBest` | Kết quả các module (`modules` là quyền của lần bán trước, không còn dùng) |
| `account`, `mentor`, `mentorFree` | Thời hạn, gói đã mua (dữ liệu mẫu), Mentor, số câu hỏi Mentor dùng thử đã gửi |
| `orders`, `cart`, `ownedCourses`, `buyer`, `gradePacks` | Giỏ hàng; đơn mua qua trang thanh toán (lịch sử mua, biên nhận), khóa đã mua, thông tin người mua lần trước, lượt chấm bài đã mua. `sessionStorage itts-checkout`: giỏ đang thanh toán |
| `buddy`, `buddyNames`, `tutorMsgs`, `profile.bdTheme` | Bạn đồng hành; `bdTheme` = `brand` thì giữ màu đỏ chuẩn, còn lại màu nhấn theo bé (`html[data-bd][data-bdt]`, biến `--bac*` do `A.applyBuddyTheme` tính từ `BUDDIES.*.accent`) |
| `titles` | Danh hiệu: `got` = `{ mã: ngày nhận }`, `wear` = mã danh hiệu đang đeo (`titles.js`). Trạng thái đạt luôn tính lại từ `lessons`, `tests`; `got` chỉ để biết đã chúc mừng chưa và ngày nhận |
| `unlockAll`, `mig2` | Cờ mở khóa hết, cờ chuyển đổi dữ liệu |
| `openSes` | Các bài học viên tự mở trước (`{ mã bài học: true }`), bài đã mở thì mọi phần mở |

**Khóa khác**

| Khóa | Nội dung | Nơi dùng |
|---|---|---|
| `itts-exam-<mã>[-l]` | Bài luyện tập làm dở + đồng hồ | `next/man/luyen-tap/may.ts` |
| `itts-mock-<mã>` | Bài thi thử làm dở + đồng hồ | `next/man/thi-thu/mayVstep.ts`, `mayNhieuPhan.ts` |
| `itts-exam-regs` | Đăng ký thi, bản sao từ máy chủ, số giấy tờ đã che | `examreg.js` |
| `itts-exam-reg-draft[-<mã>]` | Đơn đăng ký thi đang điền dở (**có số giấy tờ**, gửi xong tự xóa) | `examreg.js` |
| `itts-reports`, `itts-report-draft` | Phản ánh, nháp phản ánh | `report.js`, admin |
| `itts-consults` | Yêu cầu tư vấn (lựa chọn Được tư vấn trước trong hộp Mua thêm) | `account.js`, admin |
| `itts-mentor-q` | Điều hành buổi trong ngày, tin nhắn hỏi Mentor và câu trả lời, lịch sử lượt, cộng bù `cred` (app và admin cùng trình duyệt dùng chung; chỉ dùng khi chưa điền máy chủ) | `mentorq.js`, `views/mentor.js`, admin |
| `itts-mq-uid`, `itts-mq-remote` | Có máy chủ chạy thử: mã ngẫu nhiên của học viên trên trình duyệt này, bản hàng chờ gần nhất lấy từ máy chủ | `mentorq.js` |
| `itts-mq-key`, `itts-mq-cfgsent`, `itts-mq-by` | Admin, có máy chủ: tài khoản quản trị, cài đặt đã gửi lên máy chủ, tên người cộng bù gần nhất | `admin.js` |
| `itts-app-v1` › `hw`, `hwD`; `itts-hw-by` | Bài thầy giao: trạng thái lấy từ máy chủ, chữ đang viết dở; admin: tên người chấm gần nhất | `homework.js`, `admin/homework.js` |
| `itts-afi-dev` | Tài trợ thành viên: mã máy (riêng từng tài khoản); suất đã kích hoạt ở `itts-app-v1` › `afi` | `afi.js`, `next/man/tai-tro/` |
| `itts-mq-force` | Bản demo: xem như trong giờ / ngoài giờ trực | `mentorq.js` |
| `itts-tutor-bubble`, `itts-tutor-draft` | Trạng thái nút Tutor, nháp câu hỏi | `tutor.js` |
| `itts-as-miss`; `sessionStorage itts-as-chat-*` | Câu trợ lý bé chưa trả lời được (đã che số); đoạn chat đang mở | `assist.js`, `admin/assist.js` |
| `itts-bub-recent` | Câu bong bóng vừa hiện | `bubble.js` |
| `itts-tts-speed` | Tốc độ audio | `util.js` |
| `itts-navw` | Độ rộng sidebar khóa học | `navgrip.js` |
| `itts-co-chu`, `itts-phong` | Cỡ chữ (%), phông đã chọn, tách theo người và đi theo tài khoản (`itts-co-chu-k`: cỡ cho màn chờ của khách) | `co-chu.js`, `phong.js`, `dong-bo.js` |
| `itts-tour-state` | Tour đã xem theo từng trang, mã các bước đã gặp, `tries`: đã tự hiện chưa, cờ đã bỏ qua tour chính (`itts-tour-seen` là cờ của bản đầu, vẫn đọc được) | `tour.js` |
| `itts-hints-seen` | Mẹo lần đầu đã hiện (theo mã `kind:…`, `part:…`) | `tour.js` |
| `itts-admin-draft` | Bản nháp nội dung | admin, `content.js` |
| `itts-admin-log`, `itts-admin-pub` | Lịch sử thay đổi, bản đã đánh dấu xuất bản | admin |
| `itts-admin-preview`, `itts-admin-mode` | Xem trước bản nháp, quyền admin trên app | `content.js`, `adminmode.js` |
| `itts-studio-ui` | Trạng thái giao diện trình soạn | `studio.js` |

`sessionStorage` (chỉ trạng thái giao diện, mất khi đóng tab): `itts-vocab`, `itts-write-lv`, `itts-mk`, `itts-wb-p|m`, `itts-ctab-<khóa>`, `itts-prog-c`, `itts-bub-ev`, `itts-bub-once`, `itts-pace-cur` (phần đang đo tốc độ học).

Khung xem trước của trình soạn (`?pv=1`, `src/js/pv.js`) giữ mọi thứ trong bộ nhớ, không ghi vào các khóa trên.

### Vận hành Hỏi Mentor qua Zoom
- **Tài khoản Mentor (từ 16/12/2026):** quản trị mở admin › Mentor › thẻ Tài khoản, bấm Tạo mã đăng nhập cho từng thầy rồi gửi riêng token và link Cổng Mentor (`mentor.html`). Quên mã thì tạo mã mới; thầy nghỉ thì bật Tạm khóa. Sự cố thầy báo hiện số đỏ ở mục này, xử lý xong bấm Đã xử lý.
- **Token dùng thử Cổng Mentor (từ 18/12/2026, thay "Vào không cần mã"):** từ 01/01/2027 cổng đăng nhập bằng số điện thoại và mật khẩu; mã dán vào ô mật khẩu, để trống tên đăng nhập, vẫn vào được trong lúc chuyển. Dòng gợi ý dưới khung đăng nhập ghi token dùng thử (mặc định `mentor-12345`), vào cổng với tên Mentor chọn ở admin › Mentor › Tài khoản › thẻ Token dùng thử; đổi token, đổi tên hay tắt ở đó rồi bấm Lưu thay đổi (cần đã nhập tài khoản quản trị ở thẻ Đang trực). Ai có link cổng cũng vào được bằng token này: **tắt trước khi chạy thật**. Mentor kết thúc ca thì vẫn đăng nhập, về màn Sẵn sàng vào trực (31/12/2026); máy chung thì bấm Đăng xuất.
- **Trực:** thầy mở Cổng Mentor, bấm Vào trực (tự vào phòng trống, không phân ca). Phòng đầy thì báo. Mỗi mã Mentor chỉ trực một phòng: đang trực ở máy khác thì máy thứ hai báo "Bạn đang trực Phòng X ở máy khác", muốn đổi máy thì bấm Kết thúc ca ở máy cũ (hoặc đóng trang đó, đợi khoảng 1 phút); quản trị có nút Mời ra và khóa ở admin › Mentor › Đang trực (đóng phòng và khóa tài khoản; mở lại ở thẻ Tài khoản). Rớt mạng: đồng hồ lượt tự dừng, quá 3 phút thì học viên về đầu hàng chờ, không mất thời gian đã dùng. Người lạ trong Zoom bị mời ra sau 20 giây, thầy bấm Đúng học viên để giữ. **Hết ca (18/12/2026):** còn 10 phút hết giờ trực app báo trước; hết giờ thì báo (còn người chờ: tiếp nốt hoặc bấm Kết thúc ca); hết giờ mà phòng rảnh 5 phút thì đếm ngược 60 giây rồi tự kết thúc ca (bấm Vẫn trực để giữ). Đóng trang, máy ngủ, mất mạng quá 3 phút thì máy chủ tự tắt phòng (`MQ_LIVE_MS`); lần mở lại cổng có dòng vàng ghi ca kết thúc lúc nào, vì sao. Khung giờ nối nhau (cách ≤ 15 phút) tính là một ca. Đang trong lượt lúc hết giờ thì chỉ nhắc, không có nút kết thúc. Đổi số phút: Mentor › Khung giờ & phòng (Báo Mentor trước khi hết giờ trực, Hết giờ trực mà phòng rảnh…; 0 = tắt). Chữ: Khung giờ & phòng › chữ trên trang (`mEnd*`, `mIdle*`, `mAuto*`, `mOnDuty`).
- Khi trực, mentor ở trang Điều hành (Cổng Mentor hoặc admin): Phòng Mentor đứng đầu trang, thanh điều khiển ngay dưới (Mời người kế tiếp, Tạm nghỉ, Kết thúc ca), rồi tới dải Hàng chờ (danh sách đủ ở thẻ Hàng chờ cột phải); xong lượt bấm Xong lượt, mời người kế tiếp; cuối ca trả lời tin nhắn hỏi ở bảng cuối trang. Muốn xem lại hay sửa ghi chú, giao bài cho học viên đã xong lượt: cột phải › thẻ Hôm nay › bấm tên; xong bấm Về để quay lại người đang trong phòng. Nền đầu thẻ và dòng trạng thái cho biết đang ghi cho ai: xanh lá "Đang trong phòng", xanh dương "Lượt đã xong lúc…" (không dùng viền màu). Khung video chưa có hình là màn gọi (ảnh tròn, tên, trạng thái); mở phòng lỗi thì bấm Thử lại ngay trong khung. Số đỏ trên menu Điều hành buổi = người chờ phòng mình + tin nhắn hỏi chưa trả lời. Câu hỏi gửi từ nút Hỏi Mentor câu này có khối ngữ cảnh (buổi, câu, đáp án học viên chọn); câu học viên đã sửa có dấu Đã sửa, câu Hỏi thêm hiện cả chuỗi, ô trả lời trả lời phần mới nhất. Admin › Sổ tay công việc có mục "Trực Hỏi Mentor qua Zoom".
- Đổi khung giờ (chỉ dùng để ghi Trong giờ / Ngoài giờ), ngày trực, tên Phòng 1 và Phòng 2, thời lượng mỗi lượt, số giây chờ, số lần gọi: Mentor › Khung giờ & phòng, rồi xuất bản. Phòng mở khi có Mentor bấm Vào trực; tên Mentor là tên tài khoản Mentor.
- Mentor theo ngày: lượt vào phòng đầu tiên trong ngày trừ 1 buổi. Có sai sót (Zoom lỗi, mentor vắng, trừ nhầm): Điều hành buổi › Lượt đã gặp và cộng bù › Cộng bù, ghi lý do và người cộng.
- **Máy chủ Apps Script tự triển khai, không giao việc này cho anh hay dev:** mỗi lần đẩy main có `scripts/apps-script/mentor.gs` mới, GitHub Action `.github/workflows/apps-script.yml` tự gộp vào dự án Apps Script và triển khai lại đúng bản của link /exec (xem docs/08 mục tự cập nhật). Thread chỉ cần đẩy main rồi xem lượt chạy Action (`gh api repos/mittomap/ITTs-Appweb/actions/workflows/apps-script.yml/runs`) báo success và log có "Cập nhật mentor.gs". Thử logic máy chủ không cần Google: chạy mentor.gs trong Node với bộ giả lập (dòng dưới).
- **Tài khoản học viên (22/12/2026):** `scripts/apps-script/tk.gs`, tab Sheet "Tai khoan", mỗi số một dòng. Đừng sửa tay cột Thông tin và các cột Dữ liệu. Xóa một học viên theo yêu cầu: xóa cả dòng đó, rồi nhờ học viên bấm Gỡ tài khoản trên máy.
- **Học viên nhắn đổi gói, bảo lưu, dừng gói (28/12/2026):** tin Zalo có sẵn mã đơn, số điện thoại. Đối chiếu điều kiện ở trang Chính sách hoàn tiền và Cung cấp dịch vụ trên web, trả lời trong 3 ngày làm việc. Làm ở admin › Học viên, mở tài khoản đó. Đổi gói: Cấp gói kỳ thi mới, thu hoặc bù phần chênh. Bảo lưu: khi học viên quay lại thì Cấp gói bù tháng, ghi lý do "Bảo lưu". Hoàn tiền: ghi ở đơn (Đã hoàn), chuyển ngày 10 hoặc 25. Hoàn xong thì Thu hồi gói ở trang Học viên, app không tự đóng.
- **Mentor 1-1, Giáo viên 1-1 theo buổi (30/12/2026):** khách kéo số buổi trên app hoặc web, bấm Hỏi tư vấn viên thì tin Zalo ghi sẵn người dạy, số buổi, giá. Tư vấn viên nhận tiền, xếp lịch, ghi vào Google Sheet của trung tâm: ngày mua, số buổi đã học, ngày hết hạn (6 tháng). Học viên báo dời trước 24 giờ thì không trừ buổi. Hoàn tiền, đổi người dạy: tính theo ví dụ ở trang Chính sách hoàn tiền. Giá sửa ở admin › Bán hàng › Mentor 1-1, Giáo viên 1-1.
- **Mentor theo ngày, theo tháng:** người mua phải có gói app còn hạn. Giờ trực 18:00 đến 20:00, thứ Hai đến Chủ nhật, mỗi lượt tối đa 10 phút; đổi ở admin › Mentor › Khung giờ & phòng, chữ trên app tự theo, web theo ở lần đồng bộ sau và chính sách trên web cũng đọc số này.
- **Cấp khóa, ngày Mentor ngoài app (23/12/2026):** admin › Học viên, tìm số, Mở, Cấp gói. Dùng cho khóa đóng tiền ngoài app, đền bù, học bổng (buổi Mentor 1-1, Giáo viên 1-1 không cấp ở đây, xem mục trên). Cần đăng nhập admin bằng tài khoản quản trị. App học viên tự nhận khi mở hoặc quay lại app. Số chưa có tài khoản thì cấp trước, lưu ở tab "Cap cho tai khoan moi" (bản PostgreSQL: một đơn 0 đồng trong bảng `orders`). Học viên chưa nhận thì bấm Rút lại ở Lịch sử; đã nhận thì Thu hồi. Cần dán `tk.gs` bản mới lên máy chủ dev nếu dev chạy máy chủ riêng.
- **Nhân viên (31/12/2026):** tab Sheet "Nhan vien" (mỗi người một dòng) và "Cho duyet" (giảm giá, tài trợ leader soạn). Đừng sửa tay cột Dữ liệu. Có sẵn tài khoản `admin`, chức danh Giám đốc, tạo các tài khoản khác từ đó. Nhân viên nghỉ thì khóa, không xóa dòng. Ai làm được gì: docs/luong/quan-tri.md mục Nhân viên.
- **Mã giới thiệu lúc tạo tài khoản (31/12/2026):** admin › Quản lý tài trợ, thẻ Mã giới thiệu. Mã ITTs cho nhân viên dùng thử: 1 tháng VSTEP và APTIS, 1 tháng Mentor, 50 người, nhập tới hết 31/01/2027. Bấm Chép link để gửi; Sửa để đổi số người, ngày cuối, gói; Tắt mã khi đủ người; Ai đã dùng để xem từng người và thu hồi. Bấm lưu là có hiệu lực ngay, không cần Xuất bản. Mã dễ đoán nên luôn đặt số người và ngày cuối. Danh sách nằm ở tab Sheet "Ma gioi thieu" (tab tự tạo khi có người dùng đầu tiên), đừng sửa tay cột Dữ liệu.
- **Thu hồi gói, tạm khóa (30/12/2026):** admin › Học viên. Thu hồi khi đã hoàn tiền hoặc cấp nhầm. Tạm khóa khi tài khoản vi phạm điều khoản. Cả hai phải ghi lý do vì học viên đọc được. Gói từ mã tài trợ thì thu hồi ở Quản lý tài trợ › Mã đã phát để trả lại số suất cho câu lạc bộ. Máy chủ dev chạy riêng thì dán lại `tk.gs`, `mentor.gs`, `order.gs`.
- **Đơn chuyển khoản QR (22/12/2026):** máy chủ là `scripts/apps-script/order.gs` (cùng dự án Apps Script với `mentor.gs`, tab Sheet "Don hang", workflow tự đưa lên). Bật: admin › Bán hàng › Thanh toán điền Mã ngân hàng (mã VietQR, vd `VCB`, `MB`), Số tài khoản, Tên chủ tài khoản; link máy chủ Mentor đã có. Hằng ngày: admin › Việc cần xử lý › Đơn chuyển khoản (tài khoản quản trị) → đối chiếu sao kê đúng **số tiền và nội dung** (mã đơn) → **Đã nhận tiền**; chuyển nhầm, thiếu tiền → **Hủy đơn** rồi liên hệ học viên. Đơn đã xác nhận không hủy được (app học viên đã mở khóa). Học viên đổi máy trước khi được xác nhận: nhận mã đơn qua Zalo, nhân viên mở bằng mã kích hoạt như cũ. Kiểm: `node scripts/order-test.js`.
- **Đơn đã báo chuyển (vòng chấm 1, 22/12/2026):** học viên bấm "Tôi đã chuyển khoản" thì app gửi `said`; Sheet "Don hang" ghi "Chờ tiền", đơn chỉ mới mở QR ghi "Mở QR, chưa báo đã chuyển" (vẫn đối chiếu được nếu học viên chuyển mà quên bấm). App tự hủy đơn mở QR quá 1 ngày chưa báo chuyển, và đơn có gói đã mở bằng đường khác (Sheet ghi người hủy "Học viên đổi đơn"). **Đổi `order.gs` thì phải triển khai lại Apps Script** (docs/04); chưa triển khai thì app vẫn chạy, chỉ admin chưa thấy giờ báo chuyển.
- **Hoàn tiền, phản ánh (vòng chấm 3, 22/12/2026):** đơn hủy đã nhận tiền thì bấm Đã hoàn tiền, đơn giữ số tiền, giờ, tên. Phản ánh học viên gửi nằm ở tab Sheet "Phan anh" (`hoi.gs`), mọi máy quản trị có tài khoản quản trị thấy chung. Hai phần này cần Apps Script bản mới (`order.gs`, `hoi.gs`, `mentor.gs`; workflow tự đưa lên khi vào `main`); máy chủ bản cũ thì app quay về cách trước và nói rõ trên màn hình.
- Chạy thử Zoom thật: làm theo [08 Hướng dẫn nối Zoom chạy thử](08-huong-dan-noi-zoom-chay-thu.md) (Script Properties, file mentor.gs, triển khai Phiên bản mới giữ link /exec, điền link vào admin, đăng nhập admin bằng tài khoản quản trị).
- Dev thử máy chủ Apps Script không cần Google: chạy `mentor.gs` trong Node với bộ giả lập PropertiesService, CacheService, SpreadsheetApp, Utilities, ContentService (mỗi dịch vụ vài dòng), trỏ `MENTOR_ROOM.api` tới `http://localhost:<cổng>` (app chấp nhận localhost để thử).
- Đổi chữ trên trang Hỏi Mentor, hộp Hỏi Mentor câu này, hộp báo đến lượt, ô kiểm tra mic/camera: Mentor › Khung giờ & phòng › Chữ trên trang Hỏi Mentor (bấm để mở, mỗi dòng có nhãn nói chữ đó hiện ở đâu; giữ nguyên `{n}`, `{time}`, `{room}`... vì app tự điền). Chữ trên nút hỏi trong bài: `qBtn`; gợi ý trong ô hỏi nhanh: `qPh`; lời mời mua gói trong hộp hỏi: `qBuy`; số câu hỏi thử cho người chưa có gói trả phí (tính cả Hỏi thêm): `freeAsks`; hạn dùng buổi Mentor: `validMonths` (tháng). Hoặc bật Sửa trực tiếp tại giao diện rồi bấm "Sửa" trên hộp hỏi.
- Bản demo chưa có máy chủ: hàng chờ chỉ chung giữa app và admin mở trên cùng một trình duyệt. Luật và việc nối máy chủ, Zoom: [07 Đặc tả Mentor Zoom](07-dac-ta-mentor-zoom.md).

### Danh sách dài: Xem thêm, chia trang (A.pager, 17/12/2026, đổi 30/12/2026)

- Trạng thái trang nằm trong bộ nhớ trang (không lưu `localStorage`): tải lại là về đầu. App học viên: nút Xem thêm nối tiếp bên dưới (`A.pagerThem`); đổi route thì `A.pagerDoi(tu, den, lui)` cất số mục đã mở, quay lại thì trả đúng như cũ. Quản trị, Cổng Mentor: Trước, Sau; admin giữ trang khi mở một mục rồi quay lại bảng.
- Nút mang `data-pgr="id|trang"` (không dùng `data-pg`, tên đó của nút chạy tour admin). Bắt ở `src/js/app.js` (click chung) và listener click đầu tiên của `src/admin/admin.js`. Danh sách mới: gọi `A.pager`, đặt `data-pgl="id"` lên vỏ, chèn `.html` dưới danh sách; lưới thẻ lấy `per` từ `useLuoi` (`next/man/nen/man.tsx`) để luôn tròn hàng; id duy nhất trên trang.
- Khi có máy chủ: danh sách dữ liệu thật (lượt gặp, tin nhắn, phản ánh, đơn) nên lấy theo trang từ máy chủ; xem docs/04.

### Kết quả phần bài học khi làm lại (A.bestRes, 17/12/2026)

- Bài đã chấm giữ ở `store.lessons[sid].kq['phần:hoạt động']` (câu đã chọn, kết quả) để mở lại xem; bỏ khi bấm Làm lại, làm lại cả phần, hoặc nội dung câu đổi (`luuKetQua`, `napKetQua` ở `next/man/bai-hoc/may.ts`). Nói, viết, video có chỗ lưu riêng.
- Lưu trong `store.lessons[sid].parts[pi]`: `res` (lượt đang làm), `top` (kết quả ghi nhận cất lại khi bấm Làm lại cả phần), `topDone`, `topQi`, `topBest`, `rsV` (=2: `top` theo cách mới). Có `top` nghĩa là đang làm lại hoặc chờ học viên chọn ở màn cuối (`data-act="rsold"` khôi phục `top` vào `res`; `rsnew` bỏ `top`). Code mới đọc kết quả phần thì gọi `A.bestRes(ps)` (trả `top` nếu có), không đọc thẳng `ps.res` (trừ dãy số, màn cuối của lượt đang làm, Làm lại câu sai). Dữ liệu cũ không có `top` vẫn chạy như trước; có `top` mà không có `rsV` (bản tự giữ điểm cao nhất) thì `A.rsMig` (gọi trong `A.bestRes`) chuyển: đã xong thì giữ lần tốt hơn và bỏ `top`, đang dở thì đặt `rsV=2`. Màn cuối khi còn `top`: làm hết mọi hoạt động mới hỏi chọn (`rsold`/`rsnew`), còn sót thì `rsgo` (tới hoạt động chưa làm đầu tiên) hoặc `rsold`.

### Dãy số gọn một dòng (A.sqFit, 17/12/2026)

- Gọi `A.sqFit(root)` sau mỗi lần vẽ (`sauVe()` ở `next/man/bai-hoc/may.ts`), `A.sqFit(root, ±1)` khi bấm nút `data-sqmv`. Vị trí cửa sổ nhớ theo khóa `data-sqfit` (bài học:phần) trong bộ nhớ trang. Chỉ một ResizeObserver, theo dõi khung đang hiện. Đo bằng `offsetWidth`/`clientWidth` (cùng hệ px trang nên không cần chia `A.zf()`).

### Cỡ hiển thị trên máy tính (CSS zoom)

- Trình duyệt đã tự thu nhỏ (người dùng bấm Ctrl − hoặc máy để tỉ lệ màn hình nhỏ) thì app bớt phần thu của mình (nếu admin đặt dưới 100%) để chữ không quá nhỏ; chữ nhỏ nhất 12px. Nguyên tắc chi tiết: [10 Nguyên tắc hiển thị](10-nguyen-tac-hien-thi.md). Trước mỗi lần đẩy giao diện lớn, audit theo [09 Quy trình audit giao diện](09-quy-trinh-audit-giao-dien.md).

- `A.applyUiZoom()` (src/js/util.js) đặt `zoom` trên thẻ `html` theo `A.DISPLAY.uiZoom` (admin: Cài đặt › Cỡ hiển thị) khi màn rộng từ 1024px, màn rộng thì phóng thêm theo cửa sổ (`A.rongZoom`, docs/10 mục 63); gọi ở mỗi lần vẽ trang (app.js `render`, admin.js `render`) và khi cửa sổ qua lại mốc 1024px.
- Dưới zoom có 2 hệ đo: `getBoundingClientRect`, `scrollY`, `innerWidth/innerHeight`, `clientX`, `scrollHeight` của trang là px màn hình; giá trị ghi vào `style` (left, top, width, minHeight), `offsetWidth/Height`, `scrollTop` của khung cuộn bên trong là px trang. Đổi: px trang = px màn hình / `A.zf()`.
- Code mới đặt vị trí theo số đo (popup bám nút, kéo đổi độ rộng, tour) phải chia `A.zf()` trước khi ghi vào style; xem mẫu trong tour.js (`unionRect`), studio.js (`placeMenu`), navgrip.js.
- vh, vw trong CSS cũng bị nhân zoom nên viết `calc(100vh * var(--vf, 1))`; `--vf` do `applyUiZoom` đo thật và đặt (1 khi không thu). Không dùng vh trần trong CSS mới.

### 8b. Đăng nhập bản demo và tách dữ liệu theo tài khoản (src/js/auth.js, 18/12/2026)

- Phiên: `sessionStorage 'itts-login'` (từng tab: `''` = khách, `demo`, `admin`, hoặc mã tài khoản tự tạo); tab mới lấy `localStorage 'itts-login-last'`. Tài khoản tự tạo: `localStorage 'itts-accounts'` (mật khẩu băm, chỉ để demo, không an toàn).
- Dữ liệu học viên (`itts-app-v1`, `itts-mock-*`, `itts-exam-*`, sổ câu sai, câu hỏi Mentor, tour đã xem...: biểu thức `USER` trong auth.js) được tách bằng hậu tố: khách `<khóa>~khach`, tài khoản tự tạo `<khóa>~u<mã>`; `demo`, `admin` dùng khóa gốc (dữ liệu mẫu như trước). Cách làm: auth.js vá `localStorage.getItem/setItem/removeItem` cho các khóa đó, nên code cũ không phải sửa. **Thêm khóa localStorage mới cho dữ liệu riêng học viên thì thêm vào `USER`.** Bản thật bỏ lớp vá này (docs/04).
- `A.rule('demoAccount')` chỉ đúng với `demo`, `admin`: tài khoản tự tạo, khách không nhận dữ liệu mẫu (khóa đã mua, đơn, câu hỏi mẫu).
- Đăng xuất (23/12/2026, anh báo bấm xong không thấy gì): `auth.js` `go('')` đưa về trang chủ khách `#/` thay vì tải lại trang đang đứng (Hồ sơ chỉ còn thẻ mời đăng nhập), cờ `sessionStorage 'itts-bye'` để `login.js` báo một dòng `UI_TEXT.logoutDone`. Trang quản trị, Cổng Mentor, Quản trị web vẫn về khung đăng nhập của chúng.
- **Bản học thử (31/12/2026)** không dùng tài khoản: phiên `thu` nằm trong `sessionStorage` của thẻ (`itts-thu|<khóa>` là lớp phủ lên `localStorage`, `itts-thu-kem` phần mua thêm đã chọn, `itts-thu-tour` tour tới bước nào, `itts-thu-truoc` phiên trước khi vào). Thoát thì dọn hết và trở lại phiên trước. Hộp đăng nhập từ chối `demo`; phiên `demo` cũ còn trên máy người dùng tự thành khách. Playwright đặt thẳng `sessionStorage itts-login = demo` vẫn chạy, chỉ để kiểm. Chi tiết: docs/02 mục Bản học thử.
- Trang quản trị (`window.ITTS_ADMIN`) không tách dữ liệu; cổng Mentor giữ đăng nhập mã riêng.
- **Kiểm thử tự động**: trình duyệt tự động (`navigator.webdriver`) chưa chọn tài khoản thì mặc định `admin`, để các bộ kiểm cũ và script chụp ảnh, quay clip của web giới thiệu giữ nguyên dữ liệu mẫu. Muốn thử vai khách: `addInitScript(() => sessionStorage.setItem('itts-login', ''))` (smoke-test có sẵn bộ kiểm khách, đăng nhập, admin.html).

## 9. Xử lý sự cố: cache, trang trắng

| Hiện tượng | Nguyên nhân thường gặp | Cách xử lý |
|---|---|---|
| App trắng ngay sau khi đăng | Trang HTML cũ trong bộ nhớ đệm trỏ tới file `dist/app-<V>` đã xóa | `onerror` trên thẻ script tự tải lại một lần với `?r=`; build giữ 5 bản đã đẩy gần nhất nên ít gặp. Người dùng: Ctrl+Shift+R |
| Vẫn thấy bản cũ | Pages đệm ~10 phút | Đợi, hoặc tải lại cứng. App tự nhắc khi `version.json` mới hơn |
| Admin trắng / hiện "Trang quản trị chưa mở được" | Bản cũ trong đệm, hoặc bản nháp admin không khớp cấu trúc mới | `guard.js` hiện lỗi cụ thể; tải lại cứng, nếu vẫn lỗi bấm "Xóa bản nháp quản trị và tải lại" (chỉ xóa `itts-admin-draft|log|pub` trên máy đó) |
| Dữ liệu cũ/hỏng trong trình duyệt (bản nháp sai cấu trúc, bài thi làm dở từ bản cũ, hồ sơ thiếu trạng thái) | Sửa tay `localStorage`, bản cũ | Đã chặn: `A.contentOK` (`content.js`) kiểm hình dạng từng nhóm nội dung trước khi áp, nhóm nào sai thì dùng nội dung gốc; bài thi thử làm dở sai cấu trúc thì làm lại từ đầu; hồ sơ thiếu trạng thái hiện trạng thái đầu. Đã thử ghi rác vào mọi khóa `itts-*`: app và admin không trắng trang |
| Nội dung sửa không hiện cho học viên | Mới lưu bản nháp, chưa xuất bản | Làm đủ mục 6 (thay `content-data.js` rồi đăng) |
| Học viên mất tiến độ | Xóa dữ liệu trình duyệt / đổi máy / chế độ ẩn danh | Chưa khắc phục được cho đến khi có đồng bộ máy chủ |
| `index.html` trỏ file không tồn tại | Quên commit `dist/` | `smoke-test.js` kiểm tra mục này; build lại và commit `dist/` |
| Ở artifact không đọc được dữ liệu của Pages | Mỗi nguồn (origin) một `localStorage` | Hành vi đúng, không phải lỗi |

## 10. Video giới thiệu app

- **Cảnh app trên các trang khách** (`assets/gioi-thieu/vd/*.mp4`, `.webp`) không tự cập nhật: đổi màn học, lộ trình, thi thử, sổ câu sai thì chạy `node scripts/clip-khach.js` (tất cả) hoặc `node scripts/clip-khach.js be-cau` (một cảnh), cần server ở cổng 8765 và ffmpeg; xem lại ảnh chờ rồi đẩy cả `.mp4` lẫn `.webp`. Ảnh tĩnh ở trang Học thử: `node scripts/anh-khach.js` (tất cả) hoặc kèm tên ảnh. Từ 23/12/2026 `anh-khach.js`, `clip-khach.js` ghi lúc chụp vào `assets/gioi-thieu/chup.json`; `dong-bo-test.js` báo khi màn đã sửa mà ảnh, clip còn cũ. Quay xong phải mở ảnh chờ ra xem: kịch bản cũ có thể bấm vào hộp thoại mới.

Video giới thiệu (từ 22/12/2026): bộ dựng nằm ở repo web, `video/` và `scripts/video/`, tự quay lại cảnh bị đổi mỗi đêm từ `main` của repo này. Cách thêm video, sửa cảnh: `docs/video.md` của repo web. Bộ cũ `scripts/demo-video/` đã bỏ.


## 11. Tour hướng dẫn và mẹo lần đầu: logic, giữ đồng bộ khi sửa app

### Quyết định logic (tình huống biên)

| Tình huống | Cách app xử lý |
|---|---|
| Thứ tự ưu tiên | Màn chọn bé là bước 1 của tour chính, không phải màn riêng, nên không chồng nhau. Mỗi lúc chỉ một tour; không tự chạy khi đang có hộp thoại, ngăn soạn admin hay đang chọn chỗ thêm bước. Mẹo lần đầu nằm trong câu hỏi, không che màn hình, nên đi cùng tour trang bài học được. |
| Trượt, cuộn trang hoặc bấm ra ngoài khi tour đang chạy (14/12/2026) | Trang bị khóa: chặn cuộn bằng chuột, chạm, phím (PageUp/Down, Home/End, mũi tên lên xuống, Space) và kéo thanh cuộn (lệch là kéo về chỗ cũ); lớp phủ chặn mọi cú bấm ngoài thẻ lời. Chỉ tour tự cuộn tới chỗ cần chỉ. Đổi cỡ cửa sổ, xoay máy: khung tô bám ngay không trượt theo hiệu ứng, rồi cuộn lại cho chỗ được chỉ nằm gọn. Thẻ lời trên điện thoại cao quá màn hình thì cuộn trong thẻ. Đóng tour là mở khóa. Áp dụng cho mọi tour dùng bộ máy `tour.js`: tour học viên, màn chọn bé, tour quản trị, nút Chỉ tôi làm. |
| Vào thẳng một trang khác trước Trang chủ (link chia sẻ) | Trang đó không tự chạy tour (mở bằng nút Hướng dẫn); Trang chủ mời xem một lần khi học viên về đó. |
| Học viên bấm Bỏ qua tour chính khi chưa qua nửa | Hiểu là không muốn tour: tour các trang khác không tự chạy nữa (vẫn mở ở nút Hướng dẫn). Mẹo lần đầu vẫn hiện vì nhẹ và đúng lúc cần. |
| Bỏ ngang: đóng tab, tải lại, bấm quay lại của trình duyệt giữa tour | Không tự hiện lại (anh, 31/12/2026): vừa hiện ra là tính một lần. Muốn xem tiếp thì bấm nút Hướng dẫn. |
| Màn chọn bé bấm “Để sau” | Giữ bé đang chọn (mặc định Bé Dâu, hoặc bé vừa bấm xem thử). Đổi lại ở Trang chủ hoặc Hồ sơ. |
| Đổi kích thước, xoay màn hình giữa tour | Thẻ và vùng sáng tự đặt lại; chỗ chỉ biến mất thì thẻ ra giữa màn hình. |
| Đổi thiết bị, trình duyệt | Trạng thái lưu trên trình duyệt nên máy mới xem lại một lần (khi có đăng nhập: lưu theo tài khoản, xem 04). |
| Chỗ chỉ bị ẩn (menu Tiến độ trên điện thoại, danh sách bài học gập lại), chưa tải xong | Tour chạy sau khi trang vẽ xong 0,9 giây; bước không tìm thấy chỗ đang hiện thì bỏ qua bước đó. Chỗ nằm trong khung cuộn riêng thì cuộn khung đó trước. |
| Chỗ chỉ bị xóa khỏi giao diện | Bước tự bỏ qua, tour không vỡ; smoke test báo `FAIL tour <trang>: thiếu <mã>` để sửa. |
| Tài khoản mẫu làm mới mỗi ngày | Không đụng tới trạng thái tour và mẹo (khóa localStorage riêng), nên tour không hiện lại mỗi ngày. |
| Admin sửa lời một bước học viên đã xem | Không hiện lại (mã bước = trang + chỗ chỉ, không gồm lời), tránh làm phiền vì sửa câu chữ. |
| Admin thêm bước ở chỗ mới | Không tự hiện lại (31/12/2026). Bước mới có trong tour khi mở bằng nút Hướng dẫn. |
| Tính năng mới mà học viên đã bỏ qua tour chính (15/12/2026) | Trang hoặc bước liệt kê ở `A.TOUR_NEW` (`settings.js`; admin: `A.ADMIN_TOUR_NEW` ở `admin-tour.js`) được chèn vào bản tour đã lưu, không tự hiện lại với người đã xem (31/12/2026). Dạng `'mentor'` (cả trang) hoặc `'home:mentor-go'` (một bước). Bản tour đã lưu trong admin tự được chèn các bước này (`content.js`). Mỗi tính năng mới: thêm bước có tiêu đề “Mới: …” và ghi vào danh sách này. |
| Bước có chỗ chỉ chỉ hiện ở một màn (vd. nút Hỏi Mentor câu này chỉ có khi đang làm câu hỏi) | Mở tour lúc chỗ đó chưa hiện thì bước tự bỏ qua; mở lại bằng nút Hướng dẫn khi chỗ đó đã hiện thì có bước. Màn đổi mà không đổi link thì view gọi `A.tourCheck()` (buổi học gọi khi nút Hỏi Mentor câu này hiện). Thanh dính trên cùng của bài học, phòng thi được tính khi cuộn tới chỗ chỉ. |
| Admin thêm dạng câu hoặc loại phần mới | Lần đầu học viên gặp dạng đó thì hiện mẹo; chưa có mẹo thì smoke test báo `FAIL mẹo lần đầu: thiếu kind:… / part:…`. Loại phần chỉ bắt buộc có mẹo khi dùng lặp lại (từ 20 phần trở lên), phần đặc thù một bài thì không. |
| Sửa lời một mẹo | Không hiện lại với học viên đã thấy; vẫn xem được bằng nút dấu hỏi. |

### Giữ đồng bộ khi sửa app

Tour chỉ vào phần tử bằng thuộc tính ổn định `data-tour-at="<mã>"`, không dựa vào class hay vị trí. Mỗi lần thêm, sửa, xóa giao diện có liên quan:

- **Đổi giao diện một chỗ tour đang chỉ:** giữ `data-tour-at` trên phần tử mới. Mã: Trang chủ `resume`, `buddy`, `today`, `nav` (cả menu trái và thanh dưới), `courses` `practice` `mock` `modules` `examreg` `progress` (từng mục menu, `app.js`), `stats`, `cart`, `profile`, `help`, `tutor`; trang khóa `sessions`, `course-tabs`, `wrongbook`; bài học `lesson-prog`, `lesson-nav`, `lesson-notes`; Luyện tập `daily`, `timer`, Tiến độ `weak` (bảng điểm mạnh, yếu); Thi thử `mock-card`, `wrongbook`. Trang Khóa học (22/12/2026): `ctabs`, `goalplan` (tab Theo mục tiêu), `cindex` (danh sách Xem thông tin từng khóa), `owned`, `upsell`, `reco`; chỗ chỉ nằm ở tab khác thì tour tự bấm tab (`A.tourReveal` trong pages.js). Các mã `map`, `fast`, `goal`, `bundle` của sơ đồ cũ đã bỏ.
- **Trang Khóa học chỉ bán theo mục tiêu (22/12/2026, anh bỏ các kiểu A, D, E và thanh Xem thử kiểu trang):** (từ 23/12/2026: thẻ mục tiêu + khối Tư vấn đạt mục tiêu mới trên cùng, không còn thanh tab) hai tab Mục tiêu của tôi, Tư vấn đạt mục tiêu; cài đặt ở admin › Bán hàng › Trang chọn lộ trình. `COURSE_MAP` chỉ còn `examOrder` (thứ tự kỳ thi); nháp cũ còn ô kiểu trang, đang duyệt, khóa sắp có thì `content.js` tự bỏ.
- **Xóa một khu:** xóa hoặc tắt bước trong admin. Quên thì bước tự bỏ qua, smoke test báo.
- **Thêm khu cần giới thiệu:** cách nhanh: Sửa trực tiếp › Thêm bước tour, chỉ vào chỗ đó (lưu bộ chọn CSS, dễ lạc khi đổi giao diện). Cách bền: gắn `data-tour-at="<mã-mới>"`, thêm một dòng vào `A.TOUR_AT` trong `tour.js` (tên hiện ở ô “Chỉ vào” của admin), rồi thêm bước.
- **Trang mới cần tour riêng:** thêm vào `A.TOUR_PAGES` (tên, `re` đường dẫn, `go` link xem thử) và thêm bước có `page` tương ứng.
- **Dạng câu hỏi / loại phần mới:** thêm mẹo `kind:<mã>` / `part:<mã>` trong admin › Hướng dẫn học viên › Mẹo lần đầu.
- **Dạng phần mới trong đề thi thử** (kiểu `type` mới trong `secs[].parts[]`): thêm vào hàm `howOf` trong `tour.js` (đổi kiểu phần sang mã `de:…`) và thêm mẹo `de:<mã>`. Smoke test gom mã `de:` của mọi đề trong `A.MOCKS` và báo nếu thiếu mẹo; đồng thời kiểm tra màn trước giờ thi của đề 1 (VSTEP), đề 5 (A2) và APTIS B1 có đủ số dạng.
- **Kiểm tra:** `scripts/smoke-test.js` mở từng trang có tour ở 1280px và 390px, báo bước thiếu chỗ chỉ, kiểm tra nút Xem hướng dẫn, Esc, và đủ mẹo cho mọi dạng câu, loại phần.
- **Xem thử như học viên mới:** nút Xem thử trong admin, hoặc link `?tour=<trang>` (`home`, `course`, `lesson`, `practice`, `mock`, `1` = trang đang mở) và `?hints=lai` (xóa mẹo đã xem). Bộ test tự động không tự chạy tour trừ khi có `?tour`.

## 12. Hướng dẫn trang quản trị: giữ đồng bộ khi sửa admin

Cùng bộ máy với tour học viên (mục 11): cùng quy tắc tự hiện đúng một lần, bỏ bước thiếu chỗ chỉ, sửa lời hay thêm bước không làm hiện lại. Dấu đã hiện nằm ở `itts-admtour-state` trong trình duyệt (bộ nhớ đầy thì ở cookie cùng tên); đăng xuất hay lên bản mới không xóa. Mỗi tên miền, mỗi trình duyệt nhớ riêng. Kiểm: `node scripts/huong-dan-mot-lan-test.js`. Khác biệt:

| Điểm | Trang quản trị |
|---|---|
| Dữ liệu | `A.ADMIN_TOUR` (khóa nội dung `ADMIN_TOUR`, xuất bản cùng `content-data.js`), chỗ chỉ `A.ADMIN_TOUR_AT`, trang `A.ADMIN_TOUR_PAGES` trong `src/js/data/admin-tour.js`. |
| Tour chính | Trang `main` (Tổng quan `#/` hoặc `#/tong-quan`). Chỉ tour này tự chạy (từ 23/12/2026); trang khác mở bằng nút Hướng dẫn, có chấm khi chưa xem. Người dùng đã bấm gì trước lúc tour hiện thì tour nhường, lần sau mới chạy (nhường thì chưa tính là đã hiện). |
| Trạng thái | localStorage `itts-admtour-state`, tách khỏi `itts-tour-state` của học viên (một máy vừa thử app vừa quản trị không lẫn). |
| Nội dung đang sửa | Trong admin, `A.ADMIN_TOUR` đọc thẳng bản làm việc, nên Xem thử chạy ngay lời vừa gõ chưa lưu. |
| Không chạy | Ngăn “Sửa trang này” trong app (`admin.html?embed=1`). Không tự chạy khi đang mở hộp thoại của trình soạn. |
| Nút Hướng dẫn | `A.admTourBtn()` trên thanh `qtr-top`, `A.admTourBtn(true)` trên thanh trình soạn `st-top` (nút có chữ, cùng kiểu nút Mở app / Xuất bản). |
| Bước chỉ vào một ô cụ thể | `at: 'custom'` + `sel` là bộ chọn CSS, vd. `.qtr-f:has([data-p='RULES:["demoAccount"]'])` (ô nhập có `data-p` = mã nội dung + đường dẫn). Đổi tên trường dữ liệu thì sửa bộ chọn; smoke test báo. Bộ chọn cũ còn `.ad-` (trước 16/12/2026) tự đổi sang `.qtr-` (`A.fixSel`). |
| Sổ tay công việc | `A.ADMIN_GUIDES` (khóa nội dung `ADMIN_GUIDES`), vẽ ở trang `#/huong-dan`. `tour` = mã trang trong `A.ADMIN_TOUR_PAGES`; smoke test báo việc có Chỉ tôi làm mà trang đó không có bước nào. |

**Mã chỗ chỉ** (`data-tour-at`): menu `nav` (thanh menu bên trái; trên điện thoại là nút mở menu), mỗi mục menu tự có `m-<mã mục>` (vd. `m-soan-kh`, `m-reports`, `m-publish`); thanh trên `search`, `preview`, `openapp`, `help`, thanh lưu `savebar`; Tổng quan `dash-stats`, `dash-draft`; Hướng dẫn sử dụng `gd-start`, `gd-limits`, `gd-tasks`; trang sửa `ed-add` (thanh trên bảng), `ed-row` (dòng đầu), `ed-form`, `ed-status`; trình soạn đề `st-meta`, `st-skills`; trình soạn `st-tabs`, `st-tree`, `st-strip`, `st-import`, `st-form`, `st-pv`, `st-status`, `st-errs`, `st-publish`; Phản ánh `rp-filter`, `rp-table`; Hồ sơ thi `er-filter`, `er-links`, `er-update`; Xuất bản `pub-preview`, `pub-file`, `pub-backup`.

- **Đổi giao diện admin một chỗ đang được chỉ:** giữ `data-tour-at` trên phần tử mới.
- **Thêm chỗ mới / mục menu mới cần giới thiệu:** mục menu đã tự có `m-<mã>`; chỗ khác gắn `data-tour-at`. Thêm một dòng vào `A.ADMIN_TOUR_AT` để hiện trong ô “Chỉ vào”, rồi thêm bước trong admin.
- **Trang admin mới cần hướng dẫn riêng:** thêm vào `A.ADMIN_TOUR_PAGES` (`re` theo đường dẫn admin, `go` link Xem thử). Trang được chọn theo thứ tự khai báo; `edit` đứng cuối, bắt mọi trang sửa còn lại. Thêm trang mới thì đặt trước `edit`.
- **Kiểm tra:** `scripts/smoke-test.js` mở từng trang admin có hướng dẫn, báo `FAIL hướng dẫn admin <trang>: thiếu <mã>`, kiểm tra mọi trang trong `A.ADMIN_TOUR_PAGES` (mở bằng `go()`), Sổ tay công việc, nút Hướng dẫn, tour chính, nút Xem thử và ngăn nhúng.
- **Xem thử như người quản trị mới:** nút Xem thử trong admin, hoặc `admin.html?tour=<trang>#/...` (mã trang trong `A.ADMIN_TOUR_PAGES`: `main`, `guide`, `soan`, `soan-lt`, `soan-tt`, `rules`, `payment`, `plans`, `promos`, `buddy`, `examsessions`, `courses`, `tourcfg`, `reports`, `examregs`, `examreg`, `publish`, `pace`, `history`, `edit`), hoặc bấm Hiện lại hướng dẫn lần đầu ở Hướng dẫn sử dụng.


## 13. Danh hiệu sưu tầm: logic và giữ đồng bộ

- **File:** logic và trang ở `src/js/titles.js`; dữ liệu mặc định `A.COURSE_TITLES` trong `src/js/data/settings.js`; admin › nhóm **Danh hiệu** (`COURSE_TITLES`, cùng nhóm với Danh hiệu cuối phần `LESSON_RANKS`); CSS `.tt-*` cuối `src/css/app.css`.
- **Điều kiện** (`rule`): `ses` số bài xong, `pct` % số bài của một khóa, `done` xong trọn khóa, `ace` xong khóa với trung bình % đúng, `count` số khóa xong, `mock` điểm cao nhất một đề thi thử (thang 10). `course`/`exam` giới hạn khóa, kỳ thi. Tổng bài học của khóa = bài đã mở trên app + bài sắp mở (`A.upcomingOf`), nên khóa còn bài chưa soạn thì chưa tính là xong. Bài học xong = `lessons[id].done` (đã gửi Tự đánh giá).
- **Khi nào chúc mừng:** sau khi bấm Hoàn thành bài học (`next/man/bai-hoc/may.ts`, đi trước gợi ý Mentor), sau khi lưu kết quả thi thử (`store.addTest` với `skill: 'mock'`), và mỗi lần vẽ một trang không phải màn toàn trang (`app.js` render). Không hiện khi tour đang chạy, khi đang có hộp thoại khác, hoặc khi trang đang chặn thoát (bài đang làm); lúc đó để lần sau, chưa ghi nhận. Nhận nhiều cái cùng lúc thì chúc mừng cái lớn nhất (đếm khóa, học bá, xong khóa theo kỳ thi...), cái còn lại ghi nhận và báo số lượng.
- **Lần đầu** (chưa có `titles`, kể cả dữ liệu mẫu): ghi nhận lặng lẽ những cái đã đủ, đeo cái cuối cùng, không bật chúc mừng.
- **Đổi mã `id`** của một danh hiệu làm học viên mất ngày nhận (vẫn tự đạt lại nếu đủ điều kiện, và sẽ được chúc mừng lại).
- **Gợi ý trên thẻ khóa:** khóa đã sở hữu, đã học từ `RULES.titleHint`% số bài (mặc định 80) thì hiện "Còn n bài nữa là nhận danh hiệu ...", chọn danh hiệu theo khóa gần nhất chưa nhận.
- **Chia sẻ ảnh:** vẽ ảnh 1080×1080 bằng canvas (font Plus Jakarta Sans của trang), điện thoại có bảng chia sẻ thì chia sẻ file, máy tính thì tải ảnh `danh-hieu-<mã>.png`.
- **Sửa trên app:** bật Sửa trực tiếp, ở trang Danh hiệu bấm **Sửa trang này** (mở admin `#/danh-hieu-suu-tam`); khi bật Sửa trực tiếp, thẻ danh hiệu chưa đạt cũng bấm được để xem trước màn nhận danh hiệu.
- **Tour:** trang `titles` (2 bước, `titles-wear`, `titles-grid`); smoke test kiểm chỗ chỉ ở `#/ho-so/danh-hieu`.

## Mã cài đặt (`MENTOR_KEY`) và tài khoản quản trị (01/01/2027)

- Chỗ xem: bản Google Sheet ở Apps Script › Cài đặt dự án › Thuộc tính tập lệnh; bản Next.js ở biến môi trường trên Vercel. Chỉ người phụ trách kỹ thuật giữ.
- Không form đăng nhập nào hỏi mã này (anh bỏ 03/01/2027). Nó ký phiên đăng nhập, để GitHub và máy chủ gọi nhau. Có nó là gọi thẳng máy chủ được mọi việc, nên giữ kín như mật khẩu. Đổi mã thì mọi người đăng nhập lại một lần, tài khoản và mật khẩu giữ nguyên.
- Tài khoản `admin` có sẵn, mật khẩu ban đầu `admin`. **Bắt buộc đổi trước khi mở bán:** ai đoán trúng cũng xem được số điện thoại học viên. Đổi ở trang quản trị, nút Đổi mật khẩu cuối menu. Mỗi máy chủ (Google Sheet, app.thetutors.edu.vn) giữ mật khẩu riêng, nên đổi ở cả hai.
- Quên mật khẩu admin: Giám đốc khác vào Nhân viên, bấm Cấp mật khẩu. Không còn ai vào được thì người giữ mã gọi máy chủ: `mentor_nv_ds` với `key=<MENTOR_KEY>` để lấy `id` của dòng có `sdt` là `0000000000`, rồi `mentor_nv_mk` với `key`, `id`, máy chủ trả mật khẩu mới ở `mk`.
