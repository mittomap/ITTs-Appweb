# 00. Sơ đồ tri thức: repo APP (itts-appweb)

> Phạm vi: **[app]** = app học viên + trang quản trị app (`/admin`) + Cổng Mentor (`/mentor`). Repo `mittomap/itts-appweb`.
> Web giới thiệu thetutors.edu.vn và **Quản trị web** ở repo khác: `mittomap/itts-app-web-info` (có `docs/00-so-do-tri-thuc.md` riêng).
> Từ 22/12/2026 sơ đồ chia theo luồng: file này chỉ để **chọn luồng**, chi tiết nằm ở `docs/luong/`. Lần đẩy nào cũng chạy `node scripts/so-do-test.js --doi` rồi đọc lại dòng nó chỉ ra; dòng nào còn tả kiểu cũ thì sửa cùng lần đẩy.

## 1. Cách đọc (tiết kiệm token)

1. Tìm việc ở mục 2, mở **đúng một** file luồng. Việc chạm hai luồng thì mở hai file, không mở hết.
2. Sửa file có tên ở mục 3 thì đọc luật ở đó trước.
3. Cần tính năng cũ, lý do: `grep -n` tên trong docs/02, đọc đoạn quanh đó.
4. Trong file luồng, `views/...`, `data/...`, `account.js`... là đường dẫn tính từ `src/js/`; trang admin tính từ `src/admin/`.
5. Không tìm thấy trong file luồng: `grep` trong `src/`, `next/man/`, rồi ghi thêm vào file luồng.
6. Sửa xong muốn biết còn chỗ nào phải theo: bảng đầu `docs/checklist-dong-bo.md` (`--doi` in sẵn các hàng đụng tới).

## 2. Chọn luồng

| Việc nói tới | Mở |
|---|---|
| Bài học, câu hỏi, sổ câu sai, lộ trình đến ngày thi, module, nội dung khóa **VSTEP, APTIS**; **Thi thử** (đề lấy từ OLMS), **Luyện tập** (tách từ đề thi thử, theo dạng, đề mini) | `docs/luong/hoc-vstep-aptis.md` |
| **TOEIC** (đang ẩn với học viên từ 30/12/2026, quản trị vẫn thấy; bật lại: mục Ẩn, mở lại), video tương tác, điểm dừng, rẽ nhánh | `docs/luong/hoc-toeic.md` |
| Trang Khóa học, tư vấn theo đầu ra, **lời khuyên chọn gói, số tháng, tốc độ học**, % khả năng đạt, kiểm tra đầu vào, **bảng giá theo tháng, Mentor, Giáo viên 1-1**, Early bird, Mua thêm, giỏ hàng, thanh toán, trang khách, chính sách khóa | `docs/luong/ban-khoa.md` |
| Hỏi Mentor, Zoom, Cổng Mentor, ca trực, `mentor.gs` | `docs/luong/hoi-mentor.md` |
| **Tài trợ, affiliate, câu lạc bộ**: quản lý, lấy mã, trang nhập mã ở **repo web** `docs/luong/tai-tro.md`; phần app (tạo tài khoản, mở khóa bằng mã) | `docs/luong/afi.md` |
| **Tài liệu thầy gửi, bài thầy giao**, nộp bài, chấm điểm cuối buổi, `bai.gs` | `docs/luong/bai-nop.md` |
| **Trợ lý bé**, bấm bé để hỏi (học viên: Liên hệ trung tâm › Hỏi bé), bé ẩn hiện lúc nào, Thư viện kiến thức trợ lý, câu chưa trả lời được, `hoi.gs` (giữ cả phản ánh lỗi nội dung) | `docs/luong/tro-ly-be.md` |
| Trang quản trị app, trình soạn, nhập Word / Excel, nháp, xuất bản, sửa trực tiếp | `docs/luong/quan-tri.md` |
| Đăng ký thi: học viên gửi thông tin và tuần muốn thi, admin tìm lịch, chốt lịch | `docs/luong/dang-ky-thi.md` |
| Khung app, menu, URL, đăng nhập, Trang chủ người đã mua, Hồ sơ, Tiến độ, bé, tour, danh hiệu, **màn hình rộng, cỡ hiển thị, nút Cỡ chữ** (luật: docs/10 mục 63, 85), build, test, CI, **tìm một file để ở đâu** | `docs/luong/nen-chung.md` |
| **Bản Next.js + PostgreSQL** (`next/`): màn viết bằng React (`next/man/`), máy chủ, database (tài khoản, dữ liệu học, đơn, Mentor), **kho bài tập, đề từng kỳ thi**, nâng cấp database, sơ đồ database (`docs/so-do-database/`), chuyển hẳn khỏi GitHub Pages và Google Sheet | `docs/luong/next-postgres.md` |
| Web giới thiệu có phải sửa theo không | `docs/luong/lien-ket-web.md` |
| **App, trang quản trị, Cổng Mentor có những trang nào, ai xem, địa chỉ gì** | `docs/so-do-trang.md` (máy dựng, `scripts/so-do-trang.js`); web: file cùng tên ở repo web |

Thêm luồng mới: tạo `docs/luong/<tên>.md` cùng khuôn (trang, file, dữ liệu, docs và test), thêm một dòng ở bảng trên.

## 3. File nhiều luồng cùng sửa

Luật chung: tính năng mới để ở **file riêng của luồng**, file chung chỉ thêm đoạn nối ngắn. Không sắp xếp lại, đổi định dạng hay đổi tên hàng loạt trong file chung. Commit nhỏ, kéo `main` trước khi sửa file chung và ngay trước khi đẩy.

| File chung | Luồng giữ chính | Luồng khác được làm |
|---|---|---|
| `src/js/views/pages.js` | Trang bán (Khóa học, trang khách); phần tính của Trang chủ, Khóa học, Tiến độ (giao diện là React ở `next/man/`) | Thêm lời gọi sang file của mình |
| `src/js/ban.js`, `src/js/data/ban.js` | Trang bán | Mentor theo ngày, tháng, Mentor 1-1 và Giáo viên 1-1 theo buổi (`A.TUTOR`, khung và giá `A.k1*` ở `goal-calc.js`, app và web dùng chung), Chiến dịch ưu đãi; kỳ thi nào chung gói hỏi `A.packSame`, `A.packOf` (`account.js`) |
| `src/js/goal-calc.js` (nhịp học, số tháng, giá tháng, lời khuyên chọn gói) | Trang bán | Màn nào cần số thì gọi hàm ở đây. Web chép nguyên file: đổi xong phải đồng bộ web |
| `src/js/account.js` | Trang bán | Đọc qua hàm `A.*`; không chép lại cách tính giá |
| `src/js/data/courses.js`, `roadmap.js` | Trang bán (cấu trúc trường) | Thêm khóa, lộ trình của kỳ thi mình; thêm trường mới thì báo luồng trang bán |
| `src/js/data/settings.js`, `src/js/content.js` (`KEYS`, `SHAPE`) | Nền chung, quản trị | Thêm khóa mới có mặc định; không đổi khóa cũ |
| `src/admin/admin.js` | Quản trị; phần vẽ ở `next/man/quan-tri/`, phần Mentor ở `next/man/mentor/dieu-hanh/` | Thêm dòng `SECTIONS`; trang dài để ở file riêng |
| `src/css/app.css` | Nền chung | Chỉ cho thành phần dùng chung, kiểu theo ngữ cảnh, chuyển động: thêm một khối có chú thích tên luồng, tiền tố class riêng. Còn lại ghi lớp Tailwind tại chỗ (`docs/17-tailwind.md`) |
| `src/css/tailwind.css` | Nền chung | Bảng màu, cỡ chữ, bo góc, mốc màn hình của Tailwind; thêm trị mới thì thêm một dòng |
| `src/js/app.js`, `routes.js`, `src/thu-tu-ma.json` | Nền chung | Thêm route, `A.url.*`, thứ tự nạp mã |
| `src/js/views/plan.js` (chỉ phần tính, màn ở `next/man/lo-trinh/`), `practice.js`, `mix.js`, `mock.js`, `mock-a2.js` (chỉ phần tính, màn ở `next/man/luyen-tap/`, `next/man/thi-thu/`) | Học VSTEP, APTIS | TOEIC chỉ sửa chỗ viết cứng kỳ thi, thang mục tiêu; đề TOEIC nằm riêng ở `mock-sets.js`, `mock-toeic.js` |
| `next/man/bai-hoc/` (màn học), `qt.js`, `qt-them.js` | Học VSTEP, APTIS | TOEIC gọi `A.qt`; cần sửa `qt.js` thì thử lại cả bài VSTEP, APTIS |
| `src/js/views/checkout.js` | Trang bán | Luồng [afi] giữ các dòng có `afi` (gói tài trợ) |
| `scripts/apps-script/mentor.gs` | Hỏi Mentor | Luồng [bán khóa] giữ đoạn rẽ `mentor_ord_` (đơn chuyển khoản, `order.gs`), luồng bài nộp giữ hai đoạn rẽ `mentor_bai_` (`bai.gs`), luồng trợ lý bé giữ đoạn rẽ `mentor_hoi_` (`hoi.gs`). Luồng [afi] chỉ giữ hai đoạn rẽ `mentor_afi_` trong `mentorRoute`; `afi.gs` nay chỉ chuyển tiếp sang web |
| `scripts/smoke-test.js` | Nền chung | Thêm bước của luồng mình |
| `scripts/dong-bo-chung.js`, `scripts/so-do-hang.js` | Nền chung | Đổi tên gọi thì thêm dòng vào `TEN_CU`, thêm màn thì thêm dòng vào `MAN`; thêm file nguồn thì nối vào hàng của nó trong `so-do-hang.js` |
| `version.json`, `dist/`, `src/css/tien-ich.css`, `src/admin/tien-ich-qt.css` | Không ai: SINH RA | Xung đột thì lấy bản nào cũng được rồi chạy lại `build.sh`. Trang html không nằm trong git: báo "deleted in main" thì `git rm` |

## 4. Quy ước giữa các luồng

- **Kỳ thi** là khóa của `A.EXAMS` (`VSTEP`, `APTIS`, `TOEIC`). Code mới lấy danh sách từ `A.EXAMS`, không viết cứng hai kỳ thi. **Đổi các chỗ viết cứng cũ là việc của luồng TOEIC** (danh sách ở `docs/luong/hoc-toeic.md`): làm thành một commit nhỏ, đẩy sớm; luồng này được sửa đúng các dòng đó trong mọi file chung. Trang bán không tự đổi những dòng này.
- **Khóa** là một dòng `A.COURSES`: luồng học khai `id`, `exam`, `target`, `targetName`, `sessions`, `mins`, `perWeek`, `altOf`; trang bán chỉ đọc các trường này, không cần biết bài học là câu hỏi hay video. Thứ tự lộ trình: `A.PATHS[<kỳ thi>]`.
- **Có bài để học chưa**: `A.courseHasLessons(khóa)`. **Đã mua, còn hạn**: `A.courseAccess(mã)`. Hỏi quyền nhiều lần trong một lượt tính (xếp lịch, thử nhiều phương án) thì bọc trong `A.nhoQuyen(f)` để mỗi khóa chỉ tính một lần. Hạn, gói ứng với một khóa: `A.goiCua(mã)` (mua ghi mã chặng gốc, học có thể ở mã `…ft`; không tự so `cid`). **Giá**: hàm ở `account.js`.
- Chữ, số, tham số mới đều có ô trong admin; nháp cũ phải mở được và có đủ mục mới. Việc này **không tự có**: làm đủ các bước "Biến dữ liệu mới" ở `docs/luong/quan-tri.md`.

## 5. Kiến trúc trong 6 dòng

- **Hai bản cùng một mã giao diện.** Bản GitHub Pages + Google Sheet (đội ngũ test dùng, luôn theo `main`) và bản Next.js + PostgreSQL ở `next/`, chạy tại `https://app.thetutors.edu.vn` (chỉ mới khi anh nói "đồng bộ"). Cách đồng bộ, database: `docs/luong/next-postgres.md`.
- Màn hình viết bằng React (`next/man/`, gói sẵn thành `man-react.js`, `man-sau.js`, `man-qt.js`; hàng chờ Hỏi Mentor `next/man/mentor/` gói thành `mentorq.js`, `views/mentor.js`, `mentor-qt.js`), phần tính và dữ liệu là JS thuần ở `src/`. Dữ liệu học viên nằm ở `localStorage`, tài khoản tự đồng bộ lên máy chủ (`dong-bo.js`). Máy chủ (tài khoản, đơn, thi, bài nộp, Hỏi Mentor, trợ lý bé): bản GitHub Pages dùng Google Apps Script (`scripts/apps-script/*.gs`, link `/exec` ở `A.MENTOR_ROOM.api`), bản Next.js dùng `next/lib/may-chu/`; sửa một bên thì sửa cả bên kia. Cổng Mentor đăng nhập bằng token do quản trị tạo (hoặc token dùng thử, admin › Mentor › Tài khoản).
- Mọi file JS là IIFE gắn vào `window.App` (viết tắt `A`). **`src/thu-tu-ma.json` là thứ tự nạp và thứ tự đóng gói** (dữ liệu trước `content.js`, `content.js` trước `app.js`).
- `scripts/build.sh` gộp `src/` → `dist/app-<V>.js` (đủ, cho admin), `dist/hv-<V>.js` (gói đầu của app học viên) + các gói tải sau `hoc`, `sau`, `de`, `bai-<khóa>` (docs/03 mục 3), `dist/app-<V>.css`; ghi `version.json`; dựng trang html của bản tĩnh (`scripts/khung.js`, không vào git). Trang thật: `next/app/**/page.tsx`.
- `admin.html` nạp bản đóng gói app (dữ liệu) + `src/admin/*`; `window.ITTS_ADMIN = true` (`src/admin/flag.js`) làm app học viên không tự chạy.
- `mentor.html` (file SINH RA bởi build) = `admin.html` thay `flag.js` bằng `src/admin/flag-mentor.js` (file nguồn, sửa tay). Artifact admin dùng `flag-standalone.js`.
- Nội dung admin xuất bản nằm ở `content-data.js` (`window.ITTS_CONTENT`), nháp ở `localStorage 'itts-admin-draft'`; `src/js/content.js` áp đè lên dữ liệu gốc trong code.

## 6. Docs dùng cho mọi luồng

Docs riêng của luồng ghi ở cuối file luồng.

| Loại việc | Đọc |
|---|---|
| **Trước khi báo xong mọi việc** | **docs/checklist-dong-bo.md** (Danh sách việc kèm theo: đổi X → làm kèm Y → kiểm bằng Z, mẫu báo cáo; web, fanpage ở file cùng tên của repo web) |
| Mọi việc giao diện (app, admin, Cổng Mentor) | docs/10 (nguyên tắc), docs/09 (cách audit, `float-audit.js`) |
| Viết, sửa chữ (app, admin, tour) | **docs/12 (cách viết câu chữ, bảng câu cũ / câu mới)**, docs/10 mục 19 (giọng văn) + `docs/giong-van.md` của repo web; xong chạy `cau-chu-test.js`, `chu-cu.js` |
| Làm ô "Soạn bài trước khi nói" (đặc tả cho dev OLMS) | docs/13-soan-bai-truoc-khi-noi.md |
| Chấm điểm giao diện, trải nghiệm theo 10 hạng mục | docs/15-thang-cham.md (thang, cách chấm, bảng điểm từng vòng); đóng vai: `scripts/dong-vai.js`, docs/14 |
| Đổi một nhóm việc (giá, Mentor, hạn học, tên gọi...) thì màn nào phải theo | bảng đầu docs/checklist-dong-bo.md; `NHOM` trong `scripts/dong-bo-chung.js`; kiểm `scripts/nhom-viec-test.js` |
| Unit test, integration test theo từng hàm (chấm bài, giá, lộ trình, hạn, mã hóa, máy chủ + PostgreSQL) | `test/don-vi/`, `test/tich-hop/` (nạp cả app vào Node: `test/nap.cjs`); lệnh: docs/luong/next-postgres.md |
| Bản đồ này, bảng "đổi cái này" có theo kịp code không | `scripts/so-do-test.js`; thiếu thì commit mang dấu ✗ |
| Hội đồng audit: ca mẫu người thật có đáp án viết trước, ai duyệt gì, khi nào mời | docs/14 mục 9; ca: `test/ca-mau/`; chạy: `scripts/ca-mau-test.js` |
| Đẩy main sang repo bản chép cho Vercel (chỉ khi anh nói "đồng bộ", "deploy") | `scripts/day-ban-chep.sh`; docs/luong/next-postgres.md mục Repo bản chép |
| Đi thử trên bản đang chạy thật | `scripts/tester-that.js`; tự chạy: docs/03 mục 5a |
| Loại học viên nào thấy khối nào (chưa mua, còn hạn, hết hạn, một gói hết một gói còn) | docs/16-ai-thay-gi.md; mã `src/js/loai-hv.js`; kiểm `scripts/loai-hv-test.js` |
| Biết ngày nào đổi gì, việc gì còn dở (cuối ngày làm việc ghi thêm) | docs/nhat-ky.md |
| Tìm một tính năng đã làm, lý do, file | docs/02 (`grep -n` theo tên tính năng) |
| Build, test, đẩy, artifact, CI, sự cố trang trắng, `localStorage` | docs/03 (mục 3, 4, 5, 5a, 8, 9) |
| Việc dev còn phải triển khai (máy chủ, thanh toán, đăng nhập... theo mức P0 đến P3) | `docs/04-viec-can-trien-khai.md`; việc dở ghi nhanh 17-18/12 (chờ anh chốt kiểu trang Khóa học, đăng nhập demo...) ở `docs/04-viec-dev-con-lam.md` |
| Trạng thái bàn giao, nơi đang chạy | docs/01 |

## 7. Tiền tố class

Giao diện viết bằng lớp Tailwind, luật và chỗ còn CSS viết tay: `docs/17-tailwind.md`. Tiền tố dưới đây cho lớp viết tay và tên làm móc.

`qt-` dạng câu hỏi, `qtr-` trang quản trị và Cổng Mentor, `st-` trình soạn, `tour-` `tp-` tour. Tên trạng thái (`cur`, `on`, `ok`, `sel`...) không đặt kiểu bố cục đứng một mình, hộp mới dùng tên có đuôi riêng (`.cur-box`), kiểm bằng `scripts/lop-chung-test.js`. Không dùng `ad-`, `ads`, `banner`. Chi tiết: `docs/luong/quan-tri.md`.

## 8. Liên kết app ↔ web giới thiệu

Dữ liệu chảy **app → web**: web đọc `index.html` **đã build** của app (khóa, giá, liên hệ, ảnh chụp). Đổi khóa, giá, route, class, `admin.css` thì đọc `docs/luong/lien-ket-web.md`.

## 9. Ngoài repo

- Nơi chạy: GitHub Pages `https://mittomap.github.io/ITTs-Appweb/` (nhánh `claude/project-thread-hwxu91`, đưa lên bằng `scripts/dua-len-pages.sh`); `https://app.thetutors.edu.vn` (Vercel, bản Next.js, chưa mở cho khách, đang chặn Google); artifact app `LSCkJMtjztdv6jK8soFxGh`, artifact admin `3hkMLTCkHBXALd3whKPkYc`.
- Thư mục dự án dùng chung `/mnt/project-files/`: ảnh chụp, báo cáo audit, đề xuất (mỗi việc một thư mục con). Bảng theo dõi App, Web, Fanpage: `/mnt/project-files/bang-theo-doi/` (cách cập nhật: `CACH-CAP-NHAT.md`).
- Fanpage ([page]) không có repo: làm qua Graph API (page `1480702765125621`, `2099160833665158`), tư liệu ở `/mnt/project-files/fanpage-tuan-thu/`; việc kèm theo của fanpage: `docs/checklist-dong-bo.md` mục C của repo web.
