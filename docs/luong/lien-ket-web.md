# Liên kết app ↔ web giới thiệu

> Luồng của repo [app]. Bảng chọn luồng, file dùng chung, quy ước giữa các luồng: `docs/00-so-do-tri-thuc.md`. Đổi file, hàm chính của luồng thì sửa file này cùng lần đẩy.

Repo web: `itts-app-web-info`. Đọc file này khi đổi khóa, giá, route, class hay giao diện mà web dùng lại.

- Dữ liệu chảy **app → web**; code web không ghi gì vào repo này. Workflow `dong-bo-app.yml` của repo web (8:00, 13:00, 20:00 mỗi ngày, giờ VN khi `main` app có commit mới, hoặc bấm tay) lấy `main` của repo này, chạy `scripts/sync-from-app.js` bên web: mở **`index.html` đã build** trong Chromium, đọc `window.App` (khóa, giá `APP_PLANS`, `EARLY`, `CONTACT`, `CONSULT`, `BUDDIES`, `VSTEP_FORMAT`... kể cả phần admin đã xuất bản trong `content-data.js`) vào `src/app-data.json` của web, chụp ảnh app (`SHOTS`, ẩn phần tử theo `HIDE`), chép `src/admin/admin.css` sang `assets/admin/admin.css` của web. `record-clips.js`, `og-image.js` bên web cũng mở app. ⇒ Sửa `src/` mà chưa `build.sh` thì web không thấy.
- **Bấm Xuất bản ở admin app là web tự theo** (31/12/2026): web đọc `content-data.js` của admin app đang chạy (app.thetutors.edu.vn, chỉ đọc), chỉ lấy phần giá, cách bán, giờ trực, thời hạn, liên hệ, thanh toán, chữ. Admin app báo web ngay bằng `A.baoWeb()` (`admin.js`), không báo được thì web tự hỏi 10 phút một lần. Web, 7 chính sách, bảng giá của sale cùng đổi, khoảng 10 đến 15 phút. Chi tiết: repo web `docs/luong/dong-bo-app.md`.
- **Thời hạn chỉ có một nguồn**: `A.TUTOR` (`mins`, `max`, `han`, `doi`), `A.PAYMENT` (`hoanThang`, `hoanNgay`, `doiNgay`, `doiBai`, `luuNgay`), gộp ở `A.hanV()` (`goal-calc.js`). Chữ dùng biến `{phutBuoi}`, `{hanBuoi}`, `{doiGio}`, `{hoanThang}`, `{hoanNgay}`, `{doiNgay}`, `{doiBai}`, `{luuNgay}`; không gõ số. Kiểm: `noi-gia-test.js`.
- Vì vậy: đổi tên biến dữ liệu trên, đổi route hay class mà `sync-from-app.js` / `record-clips.js` dùng (vd. `#/luyen-tap/doc/<đề>/khong-bam-gio`, `.adm-menu`, `.chip-adm`, `.tutor-fab`), đổi `admin.css` → kiểm repo web có hỏng theo không.
- **Video hướng dẫn trong app** (`xem-video.js`): app lấy video từ web, `https://thetutors.edu.vn/assets/vd/<phim>-<ngang|doc>.mp4`. Web đổi tên miền thì sửa khóa `vdGoc` (admin › Chữ trên app).
- **Video giới thiệu**: workflow `video.yml` của repo web mỗi đêm mở `index.html` đã build của repo này, chạy các kịch bản `video/canh/*.json` (bấm theo chữ trên nút và thuộc tính như `[data-gf=exam]`, `[data-gxtry]`, `.gx-stage`, `.gx-res`, `[data-mk^=redo]`, `.exam-bar .timer`, `.pl-hero`, `.tv-stage`). Đổi những chỗ này thì sửa kịch bản cùng lần đẩy; quên thì web giữ video cũ và lượt chạy báo đỏ.
- Giá, Early bird, liên hệ, bé, cấu trúc đề: sửa ở **admin app**, web tự theo (riêng Early bird, Quản trị web có chế độ "Web tự đặt" / "Tắt trên web", `earlyWeb` bên web). Chữ, khối, hỏi đáp của web: sửa ở **Quản trị web** (repo web), không ở đây.
- Trùng tên giữa hai admin, đừng nhầm: "Yêu cầu tư vấn" (admin app: `A.consults()` trên máy; Quản trị web: bảng `web_leads`), "Tổng quan", "Sửa trực tiếp", "Early bird"; trùng tên file `admin.js`, `admin.css`, `render.js`, `build.sh` (app) và `build.js` (web).
- Chiều ngược duy nhất: `apps-script.yml` của repo này checkout repo web để lấy `scripts/google-apps-script.gs` (file nhận form) rồi đẩy chung với `mentor.gs` lên Apps Script. Workflow chạy khi đẩy `scripts/apps-script/**` của app, mỗi sáng 8:15 giờ VN, hoặc bấm tay; sửa file đó bên web thì chờ lượt 8:15 hoặc bấm tay.
- Tên repo: GitHub không phân biệt hoa thường (`ITTs-Appweb` trong workflow = `itts-appweb`), nhưng thư mục clone trên máy Linux là `itts-appweb`.
- Kỳ thi mới (TOEIC): bên web nhiều chỗ cũng viết cứng VSTEP, APTIS; danh sách ở `docs/luong/trang-ban-hang.md` của repo web.
- **Mentor và Giáo viên 1-1**: web chép nguyên `A.TUTOR`, `A.MENTOR_UNITS`, giờ trực và số phút mỗi lượt (`sync-from-app.js`) và `goal-calc.js`, in khối bằng `A.k1Html`; đổi gói, giá, chữ trong admin app thì web theo ở lần dựng sau. Kiểu dáng `.k1*` ở web là bản riêng trong CSS chung của repo web.
- **7 trang chính sách** là nguồn chữ của hợp đồng trong app (`src/js/hop-dong.js` đọc `assets/data/chinh-sach.json` của web). App đổi giá theo buổi, giờ trực Mentor, tài khoản nhận tiền thì web tự lấy khi đồng bộ; đổi luật bán, số thiết bị, dữ liệu gửi đi thì sửa theo bảng ở repo web `docs/chinh-sach.md`.
- **Chân trang** các trang khách của app lấy chữ từ web: `build.js` của web ghi `assets/data/chan-trang.json`, app đọc ở `next/man/nen/ChanTrang.tsx`. Web đổi chữ chân trang, tên trang chính sách thì chạy `node scripts/chan-trang-chep.js` để chép bản dự phòng.
- Tài liệu, bài thầy giao (`docs/luong/bai-nop.md`): bài làm, ảnh, tên học viên được gửi tới máy chủ cho giáo viên chấm, nên Chính sách bảo mật của web phải nhắc.
- Tài trợ thành viên: **nằm hết ở app từ 31/12/2026**. Web chỉ chuyển hướng `/thanh-vien-dac-biet/...` sang app (`vercel.json`) và chuyển tiếp `/api/tai-tro` cho app đang mở bản cũ. Đổi `slug` hay địa chỉ app thì sửa chuyển hướng ở repo web cùng lúc (`docs/luong/afi.md`).
- Ẩn cả một kỳ thi: `EXAMS[kỳ thi].on === false` (admin app › Thông tin kỳ thi). `A.COURSES`, `A.PATHS` vẫn chứa đủ, nên `sync-from-app.js` tự lọc và ghi `examsOff`; web tự bỏ trang, menu, giá, form, đổi chữ chung, chuyển địa chỉ cũ về trang chủ. Script của web mở app bằng phiên quản trị nên phải đặt `itts-nhu-hv` để thấy như học viên. **TOEIC đang ẩn từ 30/12/2026**; các bước mở lại: `docs/luong/hoc-toeic.md` › Ẩn, mở lại cả kỳ thi TOEIC.

**Bài kiểm tra trình độ trên web (22/12/2026):** web chép `GOAL.test.sets` (qua `sync-from-app.js`) và dùng `A.goalTestSets`, `A.goalTestLevel` trong `goal-calc.js`. Đổi đề, mốc xếp bậc ở app thì web tự theo sau lần đồng bộ; đổi tên hai hàm này thì báo thread web.

**Link web trỏ sang app (22/12/2026):** không có dấu #, dạng `<appUrl>hoc-thu/?ky=vstep` (`appLink` trong `render.js`), quản trị `<appUrl>admin/<mục>/`. Trang mới phải lên app trước, web trỏ tới sau.

**Google: app và web không giành từ khóa của nhau (anh 28/12/2026: "Không xung đột lợi ích SEO với web info nhé").**

| Bên | Giữ ý tìm kiếm | Trang |
|---|---|---|
| Web `thetutors.edu.vn` | Mua khóa: luyện thi, khóa học, học phí, lộ trình, kiểm tra trình độ | `/`, `/vstep/`, `/aptis/`, `/toeic/` |
| App `app.thetutors.edu.vn` | Làm ngay: học thử, đề luyện, thi thử, công cụ luyện (từ vựng, nghe chép), hướng dẫn dùng app | 14 trang trong `RULES.seo` (`src/js/data/settings.js`; sửa chữ ở admin › Sẵn sàng mở bán) |

- Trang app trùng ý web thì khách vẫn mở được nhưng luôn noindex: Trang chủ khách, Tư vấn lộ trình, Học phí, trang khóa, Chọn lộ trình, Kiểm tra đầu vào. Trang cần đăng nhập, từng đề lẻ (đa số khóa, ít chữ) cũng noindex.
- Mã Meta Pixel của web lấy từ `RULES.doLuong` của app (repo web `scripts/sync-from-app.js`); cookie `itts-ck` dùng chung hai bên.
- Tiêu đề, mô tả có cụm từ của web thì máy chủ tự không cho trang đó lên (`CUM` trong `next/lib/may-chu/google.ts` và `src/admin/mo-ban.js`, sửa thì sửa cả hai). Web thêm trang, đổi từ khóa thì xem lại bảng này và `CUM`.
- Thêm trang cho khách: thêm dòng vào `RULES.seo`, tên trang vào `TEN` ở `next/man/quan-tri/mo-ban.tsx`, chạy `link-test.js`.
- App chính thức chạy ở tên miền này thì Google thấy khách thật: `navigator.webdriver` không còn tự đăng nhập admin trên tên miền `.edu.vn`.
