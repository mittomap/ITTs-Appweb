# Luồng nền chung

> Luồng của repo [app]. Bảng chọn luồng, file dùng chung, quy ước giữa các luồng: `docs/00-so-do-tri-thuc.md`. Đổi file, hàm chính của luồng thì sửa file này cùng lần đẩy.

Khung app, đăng nhập, Trang chủ, Hồ sơ, Tiến độ, bé, tour, build, CI. Việc ở đây ảnh hưởng mọi luồng: làm gọn, đẩy sớm.

## Bản đồ thư mục

| Đường dẫn | Lo việc gì |
|---|---|
| `src/thu-tu-ma.json` | Thứ tự nạp mã của app (`app`) và trang quản trị (`quanTri`); thêm file JS thì thêm dòng ở đây |
| `version.json`, `dist/` | SINH RA bởi `build.sh`, không sửa tay |
| `scripts/so-do-trang.js` | Dựng `docs/so-do-trang.md`: app, trang quản trị, Cổng Mentor có trang nào, ai xem (`build.sh` tự gọi). Thêm trang thì thêm một dòng vào `TRANG`, quên thì `so-do-test.js` báo |
| `scripts/khung.js` | Dựng trang html của bản tĩnh, KHÔNG vào git từ 29/12/2026: `dev.html`, `admin.html` (khung ở chính file này), `index.html`, `mentor.html` (`trang-goi.js`), trang con và `404.html` (`trang-tinh.js`) |
| `scripts/dua-len-pages.sh` | Đưa commit trên main kèm trang html sang nhánh GitHub Pages; CI và công cụ OLMS cũng gọi. Không đẩy thẳng main sang nhánh đó, không gộp nhánh đó về main |
| `scripts/tach-artifact.sh` | Tách gói admin quá 32 MiB thành hai nửa cho bản sao đăng artifact (docs/03 mục 5) |
| `content-data.js` | Nội dung đã xuất bản từ admin (`{}` = dùng nội dung gốc trong code) |
| `src/css/app.css` | CSS viết tay của app học viên: thành phần dùng chung, kiểu theo ngữ cảnh, chuyển động (`docs/17-tailwind.md`) |
| Phông chữ (Plus Jakarta Sans) | Đặt ở `src/css/app.css` (`body`, và `*` nới dấu cách); tải ở `scripts/khung.js`, `next/thanh-phan/goi.tsx`. Vì sao không tải nét 400, 600: docs/10 mục 69 |
| `src/css/tailwind.css` | Bảng màu, cỡ, mốc màn hình của Tailwind; `next/scripts/goi-css.mjs` đọc, sinh `src/css/tien-ich.css`, `src/admin/tien-ich-qt.css` (SINH RA). Kiểm: `scripts/tailwind-test.js` |
| `src/js/*.js` | Lõi và tính năng dùng chung (bảng Lõi bên dưới + file từng luồng) |
| `src/js/views/*.js` | Từng trang học viên (bảng Trang bên dưới + file từng luồng) |
| `src/js/data/*.js` | Nội dung và cài đặt (bảng Dữ liệu bên dưới + file từng luồng) |
| `src/admin/` | `admin.js` (menu `SECTIONS`, dữ liệu, nút bấm của trang quản trị, Cổng Mentor; phần vẽ ở `next/man/quan-tri/`, gói thành `man-qt.js`; phần Mentor ở `next/man/mentor/dieu-hanh/`, gói thành `mentor-qt.js`), `studio.js` + `studio.css` (trình soạn `#/soan/...`), `import-parse.js` (tách Word/Excel/văn bản), `admin.css`, `guard.js` (chống trang trắng), `flag*.js` |
| `scripts/` | `build.sh`, `chia-goi.js` (chia gói tải trước, tải sau), `dung-luong.js` (đo dung lượng trang trên GitHub Pages, chặn từ 900 MB), `chu-bai.js` (đổi chữ "Buổi" của OLMS thành "Bài" lúc đóng gói), `trang-goi.js` (dựng `index.html`, `mentor.html`), `man-dau.js` (chụp màn mở đầu của khách → `src/man-dau.json`, SINH RA), `kiem-the-script.js` (build gọi), `goi-test.js` (kiểm chia gói), `toc-do.js` (đo máy yếu, 3G), `logic-test.js` (4 câu hỏi logic, docs/10), `dong-bo-test.js` + `dong-bo-chung.js` (đổi một nơi thì mọi nơi đổi theo, bảng đầu `docs/checklist-dong-bo.md`), `so-do-test.js` + `so-do-hang.js` (bản đồ tri thức có theo kịp code không, file nào thuộc hàng nào của bảng đó), `audit-test.js` (lỗi đã gặp ngày 22/12, giữ để không tái phát), `may-chu-gia.js` (máy chủ giả dùng chung: chạy mọi file .gs thật trong Node), test Playwright (`smoke-test.js`, `url-test.js`, `mentor-e2e.js` (buổi Mentor hai phía, máy chủ giả + Zoom giả, docs/11 mục 5), `rl-test.js`, `pace-test.js`, `sang-test.js` (máy chế độ tối vẫn nền sáng), `muc-tieu-test.js` (mục tiêu lúc mua đi theo vào phần học), `filter-jump-test.js`, `cover*-test.js`, `float-audit.js`), `check-sessions.js`, `para-coverage.js`, `import-content.js`, `adblock-lists.js` + `fixtures/`, `viec-kem-theo.js` (in việc kèm theo theo file vừa đổi) |
| `scripts/ngay-chup.js` | Quay clip khách vào Chủ nhật thì cho app thấy ngày thứ Hai, tránh ảnh ngày nghỉ |
| `scripts/apps-script/` | `mentor.gs` (máy chủ chạy thử Hỏi Mentor trên Google Apps Script), `sync.js` (workflow `apps-script.yml` dùng) |
| `next/` | Bản Next.js + PostgreSQL, dùng chung `src/`; `next/man/`: màn viết bằng React, cả hai bản dùng: `next-postgres.md` |
| `assets/` | Logo, favicon; `mentor/` = âm thanh phòng Mentor (chuông, câu gọi, báo tới lượt) |
| `.github/workflows/` | `tester.yml` (7:00 sáng, `scripts/tester-that.js` đi trên bản thật), `ci.yml` (bộ kiểm chia bốn máy, `scripts/kiem-nhanh.sh` với `PHAN=1/4`..`4/4`, đủ cả bốn mới đạt → đưa `main` kèm html sang nhánh Pages `claude/project-thread-hwxu91`; xếp hàng, ghi lỗi vào commit, không gửi mail: `scripts/bao-loi.js`, đọc lỗi `node scripts/bao-loi.js xem`, docs/03 mục 5a), `apps-script.yml` (đẩy `mentor.gs` + file nhận form của repo web lên Apps Script), `olms.yml` (4:17 sáng lấy nội dung mới từ OLMS, `scripts/olms/chay.sh`, docs/06) |

## Lõi `src/js/`

| File | Việc |
|---|---|
| `duong-dan.js` | **Địa chỉ không dấu #**, nạp trước mọi file: `A.loc.hash` (đọc, chuyển trang), `A.loc.replace`, `A.loc.link`; link cũ có # tự đổi. Trang tĩnh: `scripts/trang-tinh.js`, tiêu đề chia sẻ và tên miền: `src/dia-chi.json`; test `link-test.js` (docs/03 mục 7) |
| `ngat-dong.js` | Xuống dòng đúng chỗ cho mọi chữ (docs/10 mục 62): số với đơn vị, A2 → B1, hai chữ cuối đi cùng nhau; `A.ngat.bo(chữ)` để so chữ đọc từ trang. Web chép nguyên file. Test `ngat-dong-test.js`, máy đo `ngat-dong-do.js`; bài kiểm khác đọc chữ qua `chu-thuong.js` |
| `scripts/chu-thuong.js` | Mở trình duyệt cho bài kiểm. Bài có vai học viên TOEIC thêm `.hienThu()` để thấy như lúc kỳ thi đang ẩn đã mở lại; máy chụp ảnh, quay clip đặt `sessionStorage['itts-nhu-hv']` để tài khoản quản trị nhìn như học viên |
| `o-chon.js` | Danh sách xổ xuống của mọi thẻ `<select>` (docs/10 mục 68); màn mới không phải khai báo gì. Kiểu ở phần `o-chon` cuối `app.css`. Web chép cả hai khi đồng bộ. Test `o-chon-test.js` |
| `scripts/can-doi-do.js`, `can-doi-test.js` | Thước đo bố cục (docs/10 mục 66), web chép nguyên `can-doi-do.js`; màn mẫu kém và mẫu gọn ở `test/mau/bo-cuc.js`. Không đo hộp thoại, điện thoại |
| `scripts/nut-kenh-do.js` | Thước đo logo, màu nút theo kênh Zalo, gọi, tư vấn (docs/10 mục 52b); `nhom-viec-test.js` dùng, web chép nguyên |
| `scripts/thanh-dau-do.js` | Thước đo thanh đầu trang có ngợp không và các con số giới hạn (docs/10 mục 87); `thanh-dau-test.js` dùng, web chép nguyên |
| `auth.js` | Đăng nhập bản demo (nạp ngay sau `duong-dan.js`): tài khoản `admin`, bản học thử `thu` (vào từ `/hoc-thu`, dữ liệu nằm riêng trong thẻ; `A.auth.tryStart`, `tryKemSet`, `tryEnd`), `demo` bị từ chối từ 31/12/2026, tài khoản tự tạo, phiên riêng từng tab, tách dữ liệu học viên theo tài khoản; `A.auth` (docs/02 mục 14c, docs/03 mục 8b) |
| `sessionsload.js` | Tải sau mã và nội dung: `A.goiCan(hash)` trang nào cần gói nào, `A.goiCho` màn chờ + Thử lại, `A.goiKhi(gói, f)` chạy khi đủ gói. Hàm nằm ở gói sau mà trang mở đầu gọi tới thì phải đi qua `A.goiKhi` (docs/03 mục 3) |
| `dong-bo.js` + `scripts/apps-script/tk.gs` | Tài khoản theo số điện thoại: đăng nhập máy khác, tự lưu, gộp ba chiều (`A.tkMerge`), mật khẩu tạm, tối đa 3 thiết bị (lỗi `dev`), thẻ nhắc `A.tkNote` (lời mời lưu của tài khoản cũ chỉ ở Hồ sơ; lỗi lưu, sai mật khẩu, mật khẩu tạm hiện cả Trang chủ). Khóa đồng bộ ở `KEYS` trong `dong-bo.js`: thêm dữ liệu học viên mới dạng khóa riêng thì thêm vào đây. Test `tk-test.js` |
| `app.js` (khách) | Khung khách riêng: thanh trên `.g-top` có 5 mục `GNAV` (Tư vấn lộ trình, Học thử, Học phí, Học cùng Mentor, Giáo viên 1-1; chữ `gNav*`, tên ngắn `gNav*S` cho máy tính bảng và thanh dưới điện thoại), ẩn menu trái; tắt Trang chọn lộ trình (`A.GOAL.on = false`) thì bỏ mục Tư vấn, Trang chủ khách là trang Học thử; khách mở `#/khoa-hoc` = `A.views.guestFee`, `#/module` → `#/hoc-thu`, `#/kiem-tra-dau-vao` → bài kiểm tra tại chỗ ở Tư vấn lộ trình (luồng bán khóa, `views/guest.js`) | Trang chủ khách `#/` = màn mở đầu; tư vấn `#/tu-van` (GNAV mục 1).
| `scripts/apps-script/ma.gs` + `next/lib/may-chu/ma-gioi-thieu.ts` | Mã giới thiệu nhập lúc tạo tài khoản (ITTs). Link `?ma=<mã>`: `duong-dan.js` cất `itts-ma-cho` (sessionStorage), `login.js` điền sẵn và hỏi máy chủ mã còn nhận không trước khi tạo; `dong-bo.js` giữ ở `itts-ma~u<id>`, tài khoản lên máy chủ rồi mới xin gói (`nhanMa`), mất mạng thì giữ và thử lại. Máy chủ ghi một lần cấp như trung tâm cấp, thêm trường `mm` (tháng Mentor), app mở ở `A.afi.moCap`. Mỗi số một lần, thu hồi rồi nhập lại không mở lại; rút lại lần cấp chưa nhận thì trả lượt |
| `login.js` | Hộp Đăng nhập / Tạo tài khoản (`A.loginDlg`; không có nút bấm vào thử, không ghi tài khoản thử, 29/12/2026), khách làm thử (`A.guestCan`) |
| `app.js` | Định tuyến theo khóa `#/...` (bảng route ở đầu file = nguồn đúng nhất cho URL), mục trên menu (`A.menuCua`), cuộn và chặn rời bài. Màu biểu tượng từng mục: `A.mauMuc` (`util.js`), `DISPLAY.navMau` (menu trang quản trị, Cổng Mentor: `A.mauMucQt`, `navMauQt`). Khung vẽ bằng React: `next/man/nen/Khung.tsx`. Giãn cách menu trái: biến `--nav-*` đầu `app.css` (docs/10 mục 88), nhánh nào mở trên màn thấp: `nhanhMo`; kiểm `gian-cach-menu-test.js` |
| `routes.js` | **Nguồn duy nhất của địa chỉ trong app**: tạo link `A.url.*`, đọc link, đổi link cũ → mới (`LEGACY`). Màn nào cũng lấy từ đây, viết tay thì `link-chu-test.js` báo |
| `util.js` | `A.icon` (bộ icon nét Tabler, hình ở `icon-net.js` do `next/scripts/goi-icon.mjs` sinh từ bảng `src/icon-bang.json`; docs/10 mục 94), `A.pageHead` (khối đầu trang), `A.hz`, khối mở đầu lớn (màn React dùng `MoDau` ở `next/man/nen/chung.tsx`; docs/10 mục 50), linh vật, đọc to |
| `phong.js` | Người học chọn phông, trong hộp Cỡ chữ, theo tài khoản: `A.phongHtml`, `A.phongDat`, `A.apPhong` đặt `--phong` (docs/10 mục 86). Test chung `co-chu-test.js` |
| `co-chu.js` | Nút Cỡ chữ (thanh kéo 90 đến 140%, ba điểm khuyến nghị; đi theo tài khoản qua `dong-bo.js`) trên thanh trên (app, trang quản trị, Cổng Mentor): `A.coChuBtn`, `A.coK()` nhân vào `A.applyUiZoom`, `A.coMedia` nhân mốc `@media`. Mã cần bề rộng màn để chọn bố cục thì gọi `A.khopMan`, `A.rongMan` (docs/10 mục 85). Test `co-chu-test.js` |
| `duong-buoi.js` | Khung thông tin bài `.rd-tip` khi rê, chạm, dùng bàn phím trên đường bài học và đường các ngày ở Lộ trình (`data-rdh`). Đường vẽ bằng React ở `next/man/nen/duong.tsx`: `DuongTo` (thẻ khóa, mở ra thu lại), `BacThang` (bậc tới đầu ra); con đường uốn ở thẻ chặng Trang chủ là `TheChang` (`next/man/trang-chu/TheChang.tsx`, docs/10 mục 74, kiểm `the-chang-test.js`) |
| `store.js` | Tiến độ học trong `localStorage 'itts-app-v1'`. Mở nhiều thẻ: thẻ kia ghi thì dữ liệu nhận ngay, màn gom lại vẽ một lần (`veLai`, đợi 150 ms); kiểm `hai-the-test.js` |
| `tour.js` | Tour hướng dẫn, mẹo lần đầu (dữ liệu `A.TOUR` trong `data/settings.js`, `A.ADMIN_TOUR` trong `data/admin-tour.js`) |
| `buddy.js`, `bubble.js`, `tutor.js` | Ba bé (`A.BUDDIES`), bong bóng lời bé (`A.BUBBLES`), bé nổi mở trợ lý bé (`tro-ly-be.md`); đã đăng nhập thì bé ẩn, chỉ hiện khi có lời cần nhắn (`DISPLAY.beAn`, docs/10 mục 73, test `be-an-test.js`) |
| `tieng.js` | Tiếng báo đúng, sai khi chấm từng câu: `A.tieng('ok'\|'some'\|'no')`, luôn bật, học viên không có công tắc; admin › Quy tắc học (`ansSound`, `ansVol`). Màn mới có chấm từng câu thì gọi hàm này; Thi thử, bài kiểm tra trình độ thì không. Kiểm: `scripts/tieng-test.js` |
| `A.tts` ở `util.js` | Mọi tiếng đọc, file nghe. `A.tts.stop()` là chỗ dừng chung: sang câu, rời bài thì gọi; tiếng phát ngoài (`new Audio`) đưa qua `A.tts.giu(el)`. docs/10 mục 90, kiểm `scripts/dung-tieng-test.js` |
| `doc-chon.js` | Đọc đáp án khi bấm chọn trong màn học: `A.docChon.cau(phần, câu)` trả câu này đọc gì, lúc nào; công tắc `CongTacDoc` (`next/man/nen/chung.tsx`); admin › Quy tắc học (`docChon`...`docAm`), trình soạn khóa (`doc` của phần). Luyện tập, Thi thử không gọi. Kiểm: `scripts/doc-chon-test.js`. Chi tiết docs/02 |
| `titles.js`, `streak.js` | Danh hiệu (có Chia sẻ ảnh), lịch chuỗi ngày (lửa đỏ, khung số màu `--ac` chữ trắng, không có nút chia sẻ), khối 7 ngày ở Tiến độ |
| `demo.js` | Dữ liệu mẫu cho quản trị, bài kiểm (`A.demoOwn`, `A.demoAdd` ở auth.js); bản học thử gọi sang `hoc-thu-mau.js` |
| `hoc-thu-mau.js` | Dữ liệu 4 học viên mẫu của bản học thử (`HV`), biểu đồ Tiến độ `A.hocThuBieuDo` |
| `hoc-thu-chon.js` | Màn chọn của bản học thử `A.thuChon`, mở từ nút Phần mua thêm trên thanh học thử: gói app, Mentor, module, giá đọc từ Bảng giá. Kiểm: `scripts/hoc-thu-test.js`, `noi-gia-test.js` |
| `xem-video.js` | Nút và hộp xem video hướng dẫn `A.xemVideo('<phim>', '<khóa chữ>')`. Video dựng, tự quay lại ở repo web (docs/video.md), file ở `assets/vd/` của web; không tải được thì nút tự ẩn. Chữ, địa chỉ kho: admin › Chữ trên app, khóa `vd*` (gõ dấu - để ẩn nút) |
| `report.js`, `dialog.js`, `navgrip.js`, `art.js` | Phản ánh, hộp thoại chung, tai thu gọn, kéo rộng sidebar, tranh SVG |
| `qr.js` | Vẽ mã QR không cần thư viện (`A.qr`, `A.qrDraw`). Ảnh voucher tài trợ dùng (`afi-voucher.js`); thanh toán dùng ảnh VietQR |
| `sw.js` (gốc repo), đăng ký ở `mat-mang.js` | Mất mạng vẫn mở được app; tắt bằng `RULES.offline` (docs/03) |

## Trang

| URL | Hàm | File |
|---|---|---|
| `#/` Trang chủ, `#/khoa-hoc`, `#/tien-do`, `#/ho-so[/ban-dong-hanh\|/thong-tin]` | `home`, `courses`, `progress`, `profile` | React: `next/man/trang-chu/`, `next/man/khoa-hoc/KhoaHoc.tsx`, `next/man/hoc-vien/`; phần tính và trang chủ khách (`A.homeGuest`): `views/pages.js`; màu thẻ đầu và nút của Hồ sơ: `.pf-head` ở `app.css` |
| `#/khoa-hoc/<mã chặng>`, `#/khoa-hoc/<kỳ thi>` | `course` (một trang cho cả kỳ thi) | React `next/man/khoa-hoc/MotKhoa.tsx`; phần tính `views/khoa.js` |
| `#/ho-so/danh-hieu` | `titles` | `next/man/hoc-vien/DanhHieu.tsx` |
| Thanh dưới "Thêm", hộp Hướng dẫn, hộp Liên hệ (hai nút trên thanh trên cùng, `A.tourBtn` ở `tour.js`), ô việc Trang chủ (`A.moreSheet`, `A.guideSheet`, `A.helpSheet`, `A.todoTiles`) | | `views/hub.js` |
| Loại học viên, ai thấy khối nào (`A.loaiHV`, `A.hien`, `A.xepKy`; bảng docs/16) | | `loai-hv.js` |
| Thẻ đơn đang chờ (`A.ordCard`: `hub.js`), bước học tiếp khi chưa mua (`A.planned`: `pages.js`), giờ học mỗi ngày (`A.myHpd`: `plan.js`), điểm dấu phẩy (`A.num1`: `util.js`) | | docs/02 mục cuối |
| `#/so-tay...`, `#/huong-dan...` | về Trang chủ | link cũ của Sổ tay bằng ảnh, đã bỏ 30/12/2026 (`routes.js`) |
| `#/dang-ky-thi[/moi\|/<mã>\|/<mã>/sua]` | `examReg*` | React `next/man/thi/`, dữ liệu ở `views/examreg.js`, xem `dang-ky-thi.md` |

## Dữ liệu

| Dữ liệu | File |
|---|---|
| Cài đặt chung: `A.RULES`, `A.DISPLAY`, `A.CONTACT`, `A.CONSULT` (Được tư vấn trước, web cũng dùng), `A.PAYMENT`, `A.HINTS`, `A.MENTOR_ROOM`, `A.COURSE_TITLES`, `A.UI_TEXT`, `A.UI_EDITS`, `A.TOUR` | `settings.js` |
| Đơn đăng ký thi `A.EXAM_REG`, danh bạ đơn vị thi `A.EXAM_CENTERS` | `examreg.js` (`dang-ky-thi.md`) |
| Tour quản trị | `admin-tour.js` |

## Biểu đồ Tiến độ: hình dạng số liệu (đang là số mẫu)

`A.tienDo.bieuDo(mã chặng)` (`src/js/views/pages.js`) trả số cho `next/man/hoc-vien/BieuDo.tsx`; hiện trả `A.TIEN_DO_MAU` ở `src/js/data/tien-do-mau.js`. Có cách tính thật thì chỉ đổi hàm này, trả đúng hình dạng dưới và bỏ `mau` (nhãn "Dữ liệu mẫu" tự ẩn).

| Ô | Kiểu | Nghĩa |
|---|---|---|
| `mau` | đúng / sai | Còn là số mẫu |
| `baiHoc` | `{ xong, dang, chua }` | Số bài đã xong, đang học dở, chưa học; phần trăm màn tự tính |
| `phutNgay` | `{ mucTieu, ds: [[tên ngày, số phút]] }` | Phút học từng ngày, vạch mục tiêu; `mucTieu` 0 thì không vẽ vạch, cột một màu |
| `diemTuan` | `[[tên tuần, điểm]]` | Điểm trên 100, tuần cũ trước; màn vẽ 8 tuần gần nhất, tự so với tuần trước để tô màu tăng, giảm, đi ngang |
| `kyNang` | `[[mã, điểm]]` | Mã `core`, `listening`, `reading`, `writing`, `speaking`; điểm trên 100, `null` là chưa có điểm |

Còn chờ chốt: điểm lấy từ bài nào, thang 100 hay thang 10 như các phần dưới của trang.

## Docs và test

- docs/02 mục 11, 12, 14, 14c, 16 đến 21b, "22. Mở app nhanh"; docs/03 mục 3 đến 5a (build, test, đăng, CI), 7 (URL), 8 (`localStorage`), 8b (đăng nhập demo), 9 (trang trắng), 11, 13 (tour, danh hiệu).
- `scripts/cau-chu-test.js`: chặn câu chữ đã loại (docs/12), smoke-test tự gọi. `scripts/chu-cu.js <mốc git>` sinh `src/js/data/chu-cu.js` (câu mặc định cũ → mới) để bản nháp cũ đổi theo; chạy sau khi sửa chữ, trước build.
- `smoke-test.js` luôn chạy; `url-test.js` khi đụng URL; `float-audit.js` khi đụng phần nổi.

**Gửi dữ liệu lên Google Apps Script (mọi luồng):** không đặt tên trường là `sid` hay `c`, Google trả lỗi 400 trước khi mã .gs chạy. Viết máy chủ giả mới thì gọi `scripts/ten-cam.js`.

## Đo lường quảng cáo (31/12/2026)

| File | Việc |
|---|---|
| `src/js/do-luong.js` | Meta Pixel, Google Tag Manager, thanh hỏi cookie, hộp Cài đặt cookie (chân trang khách, Hồ sơ), sự kiện `Contact`, `CompleteRegistration` |
| `src/admin/do-luong-qt.js`, `next/man/quan-tri/do-luong.tsx` | admin › Cài đặt › Đo lường quảng cáo (`RULES.doLuong`): mã, công tắc, hai thẻ xác minh. Ô chỉ nhận đúng mẫu mã |
| `next/lib/may-chu/meta.ts`, `next/app/api/do-luong/` | Conversions API, chỉ bản Next.js. Biến môi trường: `META_CAPI_ACCESS_TOKEN` (bí mật, chỉ ở Vercel), `META_DATASET_ID`, `META_API_VERSION`, `META_TEST_EVENT_CODE` (chỉ đặt lúc thử) |
| `next/app/layout.tsx`, `xacMinh()` ở `next/lib/may-chu/google.ts` | Thẻ xác minh Facebook, Search Console lấy từ bản đã xuất bản |

- Pixel chỉ tải khi bấm Đồng ý; Tag Manager tải ở chế độ từ chối tới lúc đó, chỉ ở app.thetutors.edu.vn. Không tải gì ở trang quản trị, Cổng Mentor, tài khoản quản trị, máy lập trình.
- Vé tài trợ (`?ve=`), mã thành viên trong đường dẫn: trang đó không tải gì; đang đo mà bấm sang thì tải lại cả trang (`A.loc.chan`). Danh sách `TRANG`, `TS` là danh sách cho phép, trang mới chưa có tên thì mặc định không đo.
- Web và app phân biệt bằng `site: 'web' / 'app'` trong dataLayer và bằng tên miền. Lựa chọn cookie dùng chung hai bên (cookie `itts-ck` trên `.thetutors.edu.vn`).
- Đổi trang trong app: app tự báo lượt xem cho cả Pixel (`fbq.allowDuplicatePageViews`, thiếu là Facebook bỏ mọi lượt từ trang thứ hai) và Google Analytics (`page_view` qua dataLayer, trang đầu để GA4 tự đếm). Đừng bật thêm đếm theo lịch sử trình duyệt trong GTM, sẽ đếm đôi.
- Lựa chọn cookie đọc cookie chung trước, bộ nhớ máy sau: đổi ý ở web thì app theo, và ngược lại.
- Số điện thoại chỉ gửi bản băm, từ máy chủ, khi người học tự tích ô (`S.qc`, đồng bộ theo tài khoản, lần chọn sau cùng thắng, rút lại ở Hồ sơ). App gửi số đăng nhập kèm dấu mật khẩu, máy chủ khớp tài khoản mới băm; không bao giờ nhận số trần. Tắt câu hỏi ở app và web: công tắc "Hỏi gửi số điện thoại" trong admin (`RULES.doLuong.sdtOn`).
- Pixel chạy cả ở bản GitHub Pages của đội ngũ: xem số liệu thật thì lọc theo tên miền app.thetutors.edu.vn.
- Kiểm: `do-luong-test.js` (Facebook, Google giả). Chính sách bảo mật ghi ở web, đổi thứ gửi đi thì sửa chính sách trước.
