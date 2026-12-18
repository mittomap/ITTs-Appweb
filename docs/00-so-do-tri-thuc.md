# 00. Sơ đồ tri thức: repo APP (itts-appweb)

> Phạm vi: **[app]** = app học viên + trang quản trị app (`admin.html`) + Cổng Mentor (`mentor.html`). Repo `mittomap/itts-appweb`.
> Web giới thiệu thetutors.edu.vn và **Quản trị web** của nó nằm ở repo khác: `mittomap/itts-app-web-info` (xem `docs/00-so-do-tri-thuc.md` bên đó).
> File này là mục lục trỏ tới file thật, không thay docs. Đổi cấu trúc thì sửa file này cùng lần đẩy. Kiểm lần cuối: 18/12/2026 (đối chiếu mọi commit 17-18/12: đăng nhập demo, Trang chủ khách, khóa Cấp tốc, Cổng Mentor trong menu).

## 1. Kiến trúc trong 6 dòng

- HTML + JS thuần, không bundler module. App học chưa có máy chủ riêng, học viên chưa đăng nhập: dữ liệu học viên ở `localStorage`. Ngoại lệ: Hỏi Mentor gọi máy chủ chạy thử trên Google Apps Script (`scripts/apps-script/mentor.gs`, link `/exec` ở `A.MENTOR_ROOM.api`); Cổng Mentor đăng nhập bằng token do quản trị tạo (hoặc token dùng thử, admin › Mentor › Tài khoản).
- Mọi file JS là IIFE gắn vào `window.App` (viết tắt `A`). **Thứ tự `<script>` trong `dev.html` là thứ tự nạp và thứ tự đóng gói** (dữ liệu trước `content.js`, `content.js` trước `app.js`).
- `scripts/build.sh` gộp `src/` → `dist/app-<V>.js` (đủ, cho admin), `dist/hv-<V>.js` (app học viên) + `dist/bai-<V>.js` (nội dung buổi khóa phụ, tải sau), `dist/app-<V>.css`; sinh `index.html`, `mentor.html`, `version.json`.
- `admin.html` nạp bản đóng gói app (dữ liệu) + `src/admin/*`; `window.ITTS_ADMIN = true` (`src/admin/flag.js`) làm app học viên không tự chạy.
- `mentor.html` (file SINH RA bởi build) = `admin.html` thay `flag.js` bằng `src/admin/flag-mentor.js` (file nguồn, sửa tay). Artifact admin dùng `flag-standalone.js`.
- Nội dung admin xuất bản nằm ở `content-data.js` (`window.ITTS_CONTENT`), nháp ở `localStorage 'itts-admin-draft'`; `src/js/content.js` áp đè lên dữ liệu gốc trong code.

## 2. Bản đồ thư mục

| Đường dẫn | Lo việc gì |
|---|---|
| `dev.html` | Khung app nạp từng file nguồn; sửa danh sách `<script>` ở đây khi thêm file JS |
| `index.html`, `mentor.html`, `version.json`, `dist/` | SINH RA bởi `build.sh`, không sửa tay |
| `admin.html` | Khung trang quản trị (sửa tay được). Mỗi lần build đổi số phiên bản `?v=` / tên `dist/` trong `admin.html`, `dev.html`, `src/js/app.js` và tự `git add`: diff ở 3 file này sau build là bình thường |
| `content-data.js` | Nội dung đã xuất bản từ admin (`{}` = dùng nội dung gốc trong code) |
| `src/css/app.css` | Toàn bộ giao diện app học viên |
| `src/js/*.js` | Lõi và tính năng dùng chung (bảng mục 3) |
| `src/js/views/*.js` | Từng trang học viên (bảng mục 4) |
| `src/js/data/*.js` | Nội dung và cài đặt (bảng mục 5) |
| `src/admin/` | `admin.js` (menu `SECTIONS`, mọi trang quản trị, Cổng Mentor), `studio.js` + `studio.css` (trình soạn `#/soan/...`), `import-parse.js` (tách Word/Excel/văn bản), `admin.css`, `guard.js` (chống trang trắng), `flag*.js` |
| `scripts/` | `build.sh`, `split-sessions.js` (build gọi), test Playwright (`smoke-test.js`, `url-test.js`, `mentor-e2e.js` (buổi Mentor hai phía, máy chủ giả + Zoom giả, docs/11 mục 5), `rl-test.js`, `pace-test.js`, `filter-jump-test.js`, `cover*-test.js`, `float-audit.js`), `check-sessions.js`, `para-coverage.js`, `import-content.js`, `adblock-lists.js` + `fixtures/`, `viec-kem-theo.js` (in việc kèm theo theo file vừa đổi) |
| `scripts/guidebook/` | Dựng Sổ tay bằng ảnh → `huong-dan/` và `src/js/data/guidebook-shots.js` (README riêng trong thư mục) |
| `scripts/apps-script/` | `mentor.gs` (máy chủ chạy thử Hỏi Mentor trên Google Apps Script), `sync.js` (workflow `apps-script.yml` dùng) |
| `scripts/demo-video/` | Quay video giới thiệu: **TẠM DỪNG**, không đụng |
| `huong-dan/` | Sổ tay bằng ảnh bản in, SINH RA |
| `assets/` | Logo, favicon; `mentor/` = âm thanh phòng Mentor (chuông, câu gọi, báo tới lượt) + ảnh Mentor mẫu `mentor-1.png`, `mentor-2.png` |
| `.github/workflows/` | `ci.yml` (smoke test → đưa `main` sang nhánh Pages `claude/project-thread-hwxu91`), `apps-script.yml` (đẩy `mentor.gs` + file nhận form của repo web lên Apps Script) |

## 3. Lõi `src/js/`

| File | Việc |
|---|---|
| `auth.js` | Đăng nhập bản demo (nạp ĐẦU TIÊN): tài khoản `demo`/`admin` (mật khẩu 12345), tài khoản tự tạo, phiên riêng từng tab, tách dữ liệu học viên theo tài khoản; `A.auth` (docs/02 mục 14c, docs/03 mục 8b) |
| `login.js` | Hộp Đăng nhập / Tạo tài khoản (`A.loginDlg`), trang cần đăng nhập (`A.loginWall`), khách làm thử (`A.guestCan`) |
| `app.js` | Định tuyến hash (bảng route ở đầu file = nguồn đúng nhất cho URL), khung app, vẽ lại trang |
| `routes.js` | Tạo link `A.url.*`, đọc link, đổi link cũ → mới |
| `util.js` | `A.icon` (bộ line icon), `A.pageHead` (khối đầu trang), linh vật, đọc to |
| `store.js` | Tiến độ học trong `localStorage 'itts-app-v1'` |
| `content.js` | Áp nội dung admin (bản xuất bản + nháp); danh sách khóa dữ liệu admin sửa được (`KEYS`) |
| `account.js` | Khóa đã mua, thời hạn, `A.APP_PLANS` (gói Khóa lẻ / Trọn bộ, giá), `A.EARLY` (Early bird), `A.PROMOS` (mã giới thiệu), `A.UPSELL`, `A.MENTOR`, `A.MENTOR_PRICE`, `A.MENTOR_MONTHLY` |
| `qt.js` | Dạng bài tập (question templates), dùng tiền tố class `qt-` |
| `rl.js` | Bài Đọc / Nghe dùng chung (đoạn liên quan, thanh số câu, đánh dấu) |
| `mentorq.js` | Luật hàng chờ Hỏi Mentor qua Zoom (dùng chung app + admin + Cổng Mentor) |
| `tour.js` | Tour hướng dẫn, mẹo lần đầu (dữ liệu `A.TOUR` trong `data/settings.js`, `A.ADMIN_TOUR` trong `data/admin-tour.js`) |
| `guidebook.js` | Sổ tay hướng dẫn bằng ảnh (`#/so-tay`, admin) |
| `adminmode.js`, `liveedit.js`, `pv.js` | Nút Quản trị trên app, Sửa trực tiếp chữ/ảnh (`A.UI_EDITS`), liên kết hai chiều app ↔ trình soạn |
| `buddy.js`, `bubble.js`, `tutor.js` | Ba bé (`A.BUDDIES`), bong bóng lời bé (`A.BUBBLES`), bé nổi mở Hỏi Mentor |
| `titles.js`, `xp.js`, `streak.js` | Danh hiệu, bảng XP, lịch chuỗi ngày |
| `pace.js`, `timing.js`, `examclock.js` | Đo nhịp học, nhận xét thời gian, đồng hồ thi chống gian lận |
| `demo.js` | Dữ liệu mẫu tự làm mới mỗi ngày |
| `sessionsload.js` | Tải sau `dist/bai-<V>.js` |
| `report.js`, `dialog.js`, `navgrip.js`, `update.js`, `art.js` | Phản ánh, hộp thoại chung, núm kéo sidebar, nhắc tải lại bản mới, tranh SVG |

## 4. Trang học viên → file

| URL | Hàm | File |
|---|---|---|
| `#/` Trang chủ, `#/khoa-hoc`, `#/khoa-hoc/<mã>`, `#/tien-do`, `#/ho-so[/ban-dong-hanh]` | `home`, `courses`, `course`, `progress`, `profile` | `views/pages.js` |
| Khung thử module ngay trên Trang chủ (khách, tài khoản chưa mua), dải 4 lối thử, khối 3 mức | `A.gTryMini`, `A.gModCard`, `A.gModsSection`, `A.gTryStrip`, `A.gTiers` | `views/gtry.js` |
| `#/khoa-hoc/<mã>/buoi-N[/phan-M\|/tu-danh-gia]` | `lesson` | `views/lesson.js` (+ `notes.js` ngăn sổ tay) |
| `#/khoa-hoc/<mã>/so-cau-sai` | `mistakes` | `views/mistakes.js` |
| `#/lo-trinh` | `plan` | `views/plan.js` |
| `#/luyen-tap`, `#/luyen-tap/<doc\|nghe\|viet\|noi\|core>/<đề>[/khong-bam-gio]` | `practice`, `exam` | `views/practice.js` |
| `#/luyen-tap/luyen-nhanh`, `/dang-cau/<dạng>`, `/bai-mentor/<mã>` | `drill` | `views/qbank.js` (cả `A.QTYPES` dạng câu) |
| `#/luyen-tap/so-cau-sai`, `#/thi-thu/so-cau-sai` | `wbook` | `views/wbook.js` |
| `#/thi-thu`, `#/thi-thu/<đề>` | `mocks`, `mock` | `views/mock.js` (đề nhiều phần A2, APTIS: `views/mock-a2.js`) |
| `#/module` | `more` | `views/modules.js` |
| `#/module/tu-vung[/<topic>\|/so-tay]` | `vocab`, `vocabMine` | `views/vtopics.js`, `views/tools.js` |
| `#/module/luyen-go[/<bài>]`, `/nghe-chep[/<bài>]` | `write` | `views/tools.js` |
| `#/module/nhin-tranh[/<bộ>]` | `pic` | `views/modules.js` (cả `A.MODULES`, `A.MODULE_PRICE`) |
| `#/module/shadowing[/<mã>]`, `/cau-mau[/<mã>]` | `shadow`, `phrases` | `views/modules2.js` |
| `#/ho-so/danh-hieu` | `titles` | `titles.js` |
| `#/so-tay[/<trang>]` | `guidebook` | `guidebook.js` |
| `#/gio-hang`, `#/thanh-toan[/<mã>]`, `#/thanh-toan/don-hang/<mã>` | `cart`, `checkout`, `order` | `views/checkout.js` |
| `#/hoi-mentor` | `mentor` | `views/mentor.js` (+ `mentorq.js`) |
| `#/dang-ky-thi[/moi\|/<mã>\|/<mã>/sua]` | `examReg*` | `views/examreg.js` |

## 5. Dữ liệu `src/js/data/` (biến → file)

| Dữ liệu | File |
|---|---|
| `A.COURSES`, `A.MAIN_COURSE` (= `vstep-b1`), `VSTEP_FORMAT`, `APTIS_FORMAT` | `courses.js` |
| Nội dung buổi khóa chính `A.VSTEP_SESSIONS` (vstep-b1) | `vstep.js` + `sessions-vstep-b1.js` |
| Nội dung buổi khóa phụ `A.COURSE_SESSIONS[<mã>]` (tải sau ở bản đóng gói) | `sessions-vstep-{a2,b2}.js`, `sessions-aptis-{a2,b1,b1ft,b2}.js`. Khóa `vstep-b1ct`, `vstep-b2ct` (Cấp tốc) chưa có file nội dung buổi, chỉ có lộ trình trong `roadmap.js`. `vstep-ld` (Luyện đề) đã bỏ 17/12, `content.js` (`GONE`) tự lọc khỏi nháp cũ |
| Lộ trình buổi `A.SYLLABUS`, lộ trình khóa `A.PATHS`, sơ đồ lộ trình trang Khóa học `A.COURSE_MAP` (kiểu tab kỳ thi A/D/E (F bỏ 18/12) + thanh xem thử `review`, thứ tự tab, khóa sắp có; khóa đi nhanh = trường `altOf`, cách học `way`, ảnh nhỏ `thumb` / `A.courseThumb` ở courses.js; vẽ ở pages.js `mapA/mapD/mapE/mapF`) | `roadmap.js`, `syllabus-aptis.js`; vẽ ở `A.courseMap` trong `views/pages.js` |
| Đề luyện `A.PRACTICE` | `practice.js`, `practice2.js`, `extra.js`, `practice-aptis.js` |
| Đề thi thử `A.MOCKS` | `mock1.js` … `mock5.js`, `mock-aptis.js` |
| Từ vựng | `vtopics.js` (Topic), `extra.js` (`VOCAB_TOPICS`), `wordpics.js` (hình flashcard) |
| Cài đặt chung: `A.RULES`, `A.DISPLAY`, `A.CONTACT`, `A.CONSULT` (Được tư vấn trước, web cũng dùng), `A.PAYMENT`, `A.HINTS`, `A.MENTOR_ROOM`, `A.COURSE_TITLES`, `A.UI_TEXT`, `A.UI_EDITS`, `A.TOUR` | `settings.js` |
| Đơn vị, lịch thi `A.EXAM_CENTERS`, `EXAM_SESSIONS` | `examreg.js` |
| Tour quản trị, Sổ tay | `admin-tour.js`, `guidebook.js`, `guidebook-shots.js` (SINH RA) |
| Gói, giá, Early bird, mã giới thiệu, Mentor | KHÔNG ở `data/`: `src/js/account.js`; module: `src/js/views/modules.js` |
| **Chính sách khóa học** (tên khóa, buổi, thời lượng, học liệu, đầu vào, đầu ra, kiểm tra, điều kiện lên khóa, giá, thời hạn, Mentor): nguồn chuẩn, mọi nơi hiện, bản cũ / bản mới, bảng đối chiếu với Sheet sale | `docs/chinh-sach-khoa-hoc.md` |

## 6. Admin (`admin.html`, `src/admin/admin.js`)

- Menu: hằng `SECTIONS` trong `admin.js` (11 nhóm, nhóm cuối là Cổng Mentor; đếm lại bằng `grep -o "{ g: '" src/admin/admin.js`). Danh sách nhóm và trang: docs/02 mục "Menu quản trị theo việc". Tên cũ → mới: `OLD_NAMES`.
- Thêm cài đặt mới sửa được: thêm giá trị mặc định ở file dữ liệu (thường `settings.js`), thêm khóa vào `KEYS` của `content.js` nếu là biến mới, thêm ô ở mục tương ứng trong `admin.js`. Nháp cũ thiếu khóa phải tự điền mặc định (smoke test mở nháp `scripts/fixtures/admin-draft-15-12.json`).
- Trình soạn buổi / đề / câu: `studio.js` (`#/soan/khoa-hoc/<mã>`...). Dán nhanh từ Word/Excel: `import-parse.js`; nhập file lớn: `scripts/import-content.js` + docs/05 (skill `itts-import-noi-dung`).
- Cổng Mentor: cùng `admin.js`, chế độ Mentor bật bằng `flag-mentor.js`. Máy chủ chạy thử: `scripts/apps-script/mentor.gs`.
- Tiền tố class: trang quản trị + Cổng Mentor (`admin.css`) `qtr-`; trình soạn (`studio.css`) `st-`; tour `tour-`, `tp-`; sổ tay ảnh `gb-`; `qt-` là của dạng câu hỏi (`qt.js`). Bước tour / chú thích sổ tay chỉ vào phần tử admin thì dùng selector `qtr-` (`A.fixSel` đổi selector cũ `ad-`). Không dùng `ad-`.

## 7. Việc gì đọc docs nào

| Loại việc | Đọc |
|---|---|
| **Trước khi báo xong mọi việc** | **docs/checklist-dong-bo.md** (Danh sách việc kèm theo: đổi X → làm kèm Y → kiểm bằng Z, mẫu báo cáo; web, fanpage ở file cùng tên của repo web) |
| Mọi việc giao diện (app, admin, Cổng Mentor) | docs/10 (nguyên tắc), docs/09 (cách audit, `float-audit.js`) |
| Buổi Mentor qua Zoom: trạng thái, chữ, nút, đồng hồ, thông báo hai phía (Cổng Mentor + Hỏi Mentor) | **docs/11-ma-tran-buoi-mentor.md** (ma trận tình huống × thành phần × hai phía, nguồn trạng thái, độ trễ), docs/10 mục 24 (thông báo), docs/07 (đặc tả) |
| Viết, sửa chữ (app, admin, tour, Sổ tay) | docs/10 mục 19 (giọng văn The Tutors) + `docs/giong-van.md` của repo web |
| Tìm một tính năng đã làm, lý do, file | docs/02 (`grep -n` theo tên tính năng) |
| Build, test, đẩy, artifact, CI, sự cố trang trắng, `localStorage` | docs/03 (mục 3, 4, 5, 5a, 8, 9) |
| Tour, mẹo lần đầu; hướng dẫn quản trị; danh hiệu | docs/03 mục 11, 12, 13 |
| Việc dev còn phải triển khai (máy chủ, thanh toán, đăng nhập... theo mức P0 đến P3) | `docs/04-viec-can-trien-khai.md`; việc dở ghi nhanh 17-18/12 (chờ anh chốt kiểu trang Khóa học, đăng nhập demo...) ở `docs/04-viec-dev-con-lam.md` |
| Nhập nội dung từ Word / Excel / PDF | docs/05 + skill `itts-import-noi-dung` |
| Soạn / sửa nội dung buổi các khóa | docs/06, `node scripts/check-sessions.js` |
| Hỏi Mentor qua Zoom | docs/07 (đặc tả), docs/08 (nối Zoom, Apps Script) |
| Trạng thái bàn giao, nơi đang chạy | docs/01 |
| Sale gửi chính sách khóa học mới; đổi thông tin khóa | `docs/chinh-sach-khoa-hoc.md` + `docs/checklist-dong-bo.md` dòng "Sale gửi chính sách khóa học mới" |

## 8. Liên kết app ↔ web giới thiệu (repo `itts-app-web-info`)

- Dữ liệu chảy **app → web**; code web không ghi gì vào repo này. Workflow `dong-bo-app.yml` của repo web (mỗi sáng 8:00 giờ VN khi `main` app có commit mới, hoặc bấm tay) lấy `main` của repo này, chạy `scripts/sync-from-app.js` bên web: mở **`index.html` đã build** trong Chromium, đọc `window.App` (khóa, giá `APP_PLANS`, `EARLY`, `CONTACT`, `CONSULT`, `BUDDIES`, `VSTEP_FORMAT`... kể cả phần admin đã xuất bản trong `content-data.js`) vào `src/app-data.json` của web, chụp ảnh app (`SHOTS`, ẩn phần tử theo `HIDE`), chép `src/admin/admin.css` sang `assets/admin/admin.css` của web. `record-clips.js`, `og-image.js` bên web cũng mở app. ⇒ Sửa `src/` mà chưa `build.sh` thì web không thấy.
- Trang web còn đọc trực tiếp `content-data.js` đang chạy của app (Early bird) qua `appUrl`.
- Vì vậy: đổi tên biến dữ liệu trên, đổi route hay class mà `sync-from-app.js` / `record-clips.js` dùng (vd. `#/luyen-tap/doc/<đề>/khong-bam-gio`, `.adm-menu`, `.chip-adm`, `.tutor-fab`), đổi `admin.css` → kiểm repo web có hỏng theo không.
- Giá, Early bird, liên hệ, bé, cấu trúc đề: sửa ở **admin app**, web tự theo (riêng Early bird, Quản trị web có chế độ "Web tự đặt" / "Tắt trên web", `earlyWeb` bên web). Chữ, khối, hỏi đáp của web: sửa ở **Quản trị web** (repo web), không ở đây.
- Trùng tên giữa hai admin, đừng nhầm: "Yêu cầu tư vấn" (admin app: `A.consults()` trên máy; Quản trị web: bảng `web_leads`), "Tổng quan", "Sửa trực tiếp", "Early bird"; trùng tên file `admin.js`, `admin.css`, `render.js`, `build.sh` (app) và `build.js` (web; app cũng có `scripts/guidebook/build.js`).
- Chiều ngược duy nhất: `apps-script.yml` của repo này checkout repo web để lấy `scripts/google-apps-script.gs` (file nhận form) rồi đẩy chung với `mentor.gs` lên Apps Script. Workflow chạy khi đẩy `scripts/apps-script/**` của app, mỗi sáng 8:15 giờ VN, hoặc bấm tay; sửa file đó bên web thì chờ lượt 8:15 hoặc bấm tay.
- Tên repo: GitHub không phân biệt hoa thường (`ITTs-Appweb` trong workflow = `itts-appweb`), nhưng thư mục clone trên máy Linux là `itts-appweb`.

## 9. Ngoài repo

- Nơi chạy: GitHub Pages `https://mittomap.github.io/ITTs-Appweb/` (nhánh `claude/project-thread-hwxu91`), artifact app `LSCkJMtjztdv6jK8soFxGh`, artifact admin `3hkMLTCkHBXALd3whKPkYc`.
- Thư mục dự án dùng chung `/mnt/project-files/`: ảnh chụp, báo cáo audit, đề xuất (mỗi việc một thư mục con). Bảng theo dõi App, Web, Fanpage: `/mnt/project-files/bang-theo-doi/` (cách cập nhật: `CACH-CAP-NHAT.md`).
- Fanpage ([page]) không có repo: làm qua Graph API (page `1480702765125621`, `2099160833665158`), tư liệu ở `/mnt/project-files/fanpage-tuan-thu/`; việc kèm theo của fanpage: `docs/checklist-dong-bo.md` mục C của repo web.
