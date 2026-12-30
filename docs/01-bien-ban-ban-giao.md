# Biên bản bàn giao

**Ngày lập:** 11/12/2026

> Bản ghi tại ngày lập, giữ để đối chiếu. Mục 3 đến 7 KHÔNG tả app hiện nay (đã có máy chủ, đăng nhập, database, nội dung thật). Hiện trạng: [00](00-so-do-tri-thuc.md), [luong/next-postgres.md](luong/next-postgres.md).

**Dự án:** Web app học tiếng Anh The Tutors (ITTs), slogan *You deserve better*
**Repo:** https://github.com/mittomap/ITTs-Appweb

## Mục lục
1. [Nơi đang chạy](#1-nơi-đang-chạy)
2. [Nhánh và phiên bản](#2-nhánh-và-phiên-bản)
3. [Phạm vi đã làm](#3-phạm-vi-đã-làm)
4. [Trạng thái kỹ thuật](#4-trạng-thái-kỹ-thuật)
5. [Nội dung đã có](#5-nội-dung-đã-có)
6. [Chưa làm / ngoài phạm vi](#6-chưa-làm--ngoài-phạm-vi)
7. [Danh sách bàn giao](#7-danh-sách-bàn-giao)

## 1. Nơi đang chạy

| Bản | Link | Ghi chú |
|---|---|---|
| App học viên (artifact) | https://claude.ai/artifact/LSCkJMtjztdv6jK8soFxGh | Bản demo chính để xem và chia sẻ. Có kèm `admin.html` |
| Trang quản trị (artifact riêng) | https://claude.ai/artifact/3hkMLTCkHBXALd3whKPkYc | `index.html` của artifact này là `admin.html` dùng `flag-standalone.js`; `app.html` là bản sao app để xem trước |
| GitHub Pages | https://mittomap.github.io/ITTs-Appweb/ (trang quản trị: `/admin.html`) | Chạy từ nhánh `claude/project-thread-hwxu91`. CI tự đưa commit `main` sang sau khi smoke test qua ([03, mục 5a](03-mo-ta-van-hanh.md)) |
| Web giới thiệu | https://thetutors.edu.vn/ (Vercel; Quản trị web ở đường dẫn bí mật đặt trong Quản trị web › Tài khoản, xem `docs/bao-mat.md` của repo web) | Repo `itts-app-web-info`. CI tự dựng, kiểm tra, đăng khi đẩy `main` (cần 3 secret Vercel) |

Lưu ý: hai artifact là hai nguồn khác nhau, nên **bản nháp và dữ liệu học viên không dùng chung** giữa artifact app, artifact admin và GitHub Pages (mỗi nơi một `localStorage`).

## 2. Nhánh và phiên bản

- `main`: bản chuẩn. Mọi thay đổi gộp vào đây trước.
- `claude/project-thread-hwxu91`: nhánh GitHub Pages đang chạy, là `main` cộng trang html dựng bằng `scripts/khung.js` (từ 29/12/2026). Từ 16/12/2026 workflow `ci.yml` tự đưa `main` sang sau khi smoke test qua; không đẩy thẳng commit riêng vào nhánh này.
- Các nhánh `claude/project-thread-*` khác: nhánh làm việc tạm của từng đợt sửa, đã gộp vào `main`, không cần giữ.
- Số phiên bản = thời điểm build (giây Unix), ghi ở `version.json` và trong tên file `dist/app-<V>.js|css`. Xem số hiện tại trong `version.json`.

## 3. Phạm vi đã làm

**Phía học viên** (chi tiết ở [Ghi chú tính năng](02-ghi-chu-tinh-nang.md)):
- Trang chủ, Khóa học (theo kỳ thi và mục tiêu đầu ra), chi tiết khóa, học từng buổi (5 phần, mỗi trang một tương tác, mở khóa 90%), Tự đánh giá cuối buổi.
- Flashcard, Sổ tay từ vựng / ngữ pháp, Sổ câu sai (buổi học, Luyện tập, Thi thử).
- Luyện tập theo kỹ năng (Đọc, Nghe, Viết, Nói), Luyện nhanh 5 phút, luyện theo dạng câu, thống kê điểm yếu.
- Thi thử VSTEP bậc 3–5 (4 đề) và bậc A2 (1 đề), quy đổi điểm.
- Đồng hồ làm bài chống gian lận cơ bản, màn chờ Bắt đầu / Hủy, nhận xét thời gian làm bài.
- Lộ trình đến ngày thi, Tiến độ, streak, XP, bạn đồng hành (3 bé) và bong bóng lời nhắn theo ngữ cảnh.
- Module học thêm (mở cho mọi người): Bộ sưu tập từ vựng, Luyện gõ nhanh, Nghe chép, Nhìn tranh gõ từ, Shadowing, Câu mẫu Writing.
- Hồ sơ: thời hạn tài khoản, cửa hàng (Gói app / Mentor / Module), popup Mentor, Đăng ký thi hộ.
- Hỏi Mentor qua Zoom (15/12/2026): hàng chờ trong 2 khung giờ mỗi ngày, 1–2 phòng, báo đến lượt, phòng Zoom mô phỏng, tin nhắn hỏi Mentor ngoài giờ (sửa, bổ sung, rút lại, hỏi thêm cùng chuỗi), gói Mentor và hạn ở đầu trang, nút Hỏi Mentor câu này trong bài kèm sẵn ngữ cảnh; admin Điều hành buổi và Mentor › Khung giờ & phòng. Chọn phòng (thấy người chờ, giờ chờ từng phòng, đổi phòng 1 lần), buổi Mentor tính theo ngày, cộng bù trong admin. Từ 16/12/2026: Mentor làm việc ở **Cổng Mentor** (`mentor.html`, đăng nhập bằng mã riêng do admin › Mentor › Tài khoản tạo; từ 16/12 admin chỉ theo dõi ở Mentor › Đang trực, có nút Mời ra và khóa), bấm **Vào trực** là tự vào phòng còn trống, không còn phân ca; tên Mentor hiện trong app là tên tài khoản; đồng hồ lượt chỉ chạy khi Mentor và học viên cùng có mặt, rớt mạng thì giữ chỗ; máy chủ tự tắt phòng chờ Zoom và mời người lạ ra. Chạy thử Zoom thật bằng Apps Script: [08](08-huong-dan-noi-zoom-chay-thu.md); bản chính thức: [07](07-dac-ta-mentor-zoom.md).
- Phản ánh lỗi nội dung, Hỏi Mentor câu này (thay Hỏi giáo viên cũ, 15/12/2026), lưu nháp mọi ô nhập dài, tốc độ audio, hệ thống URL tiếng Việt.

**Phía quản trị** (`admin.html`):
- Tổng quan, xử lý Phản ánh, sửa mọi nhóm nội dung (khóa, buổi, đề, từ vựng, module, gói và giá, lời các bé, lịch thi), hồ sơ đăng ký thi.
- Trình soạn trực quan cho Khóa học, Luyện tập, Thi thử (cây nội dung, kéo thả, xem trước trực tiếp, kiểm tra lỗi, nhập từ Word/Excel/CSV/TXT).
- Chế độ **Sửa trực tiếp tại giao diện** ngay trên app học viên.
- Xuất bản bằng file `content-data.js`, sao lưu, lịch sử thay đổi.

## 4. Trạng thái kỹ thuật

| Hạng mục | Trạng thái |
|---|---|
| Kiến trúc | Trang tĩnh, JS thuần (không framework), định tuyến hash `#/...` |
| Máy chủ / API | **Chưa có** |
| Đăng nhập, phân quyền | **Chưa có**. Ai mở `admin.html` cũng vào được; nút bật quyền admin hiện trên app (cờ `A.SHOW_ADMIN_LINK` trong `src/js/util.js`) |
| Lưu dữ liệu | `localStorage` / `sessionStorage` của từng trình duyệt |
| Thanh toán | Chỉ giao diện, dữ liệu mua là dữ liệu mẫu (`src/js/account.js`) |
| Audio | Giọng đọc của trình duyệt (Web Speech API), chưa có file audio |
| Ghi âm | `MediaRecorder` trên trình duyệt, chỉ nghe lại tại chỗ, không lưu |
| Chấm Viết / Nói | Học viên tự chấm theo tiêu chí, có bài mẫu |
| Kiểm thử | Script Playwright trong `scripts/` (smoke, URL, bìa khóa) |

## 5. Nội dung đã có

- Bài học theo khóa: **VSTEP B1** ở `A.VSTEP_SESSIONS` (`src/js/data/vstep.js`); mọi khóa khác ở `A.COURSE_SESSIONS[<mã khóa>]` (soạn được ngay ở trình soạn, mỗi buổi gắn với dòng lộ trình qua số buổi). Buổi chưa soạn hiện "đang cập nhật". Hàm dùng chung: `A.sessionsOf(cid)`, `A.findSession(id)` (mọi khóa), `A.upcomingOf(cid)`, `A.courseHasLessons(c)`, `A.studioSi(cid, S)`.
- Đề luyện tập: tách từ đề thi thử OLMS (`src/js/de-luyen.js`, docs/06), TOEIC ở `src/js/data/practice-mix.js`.
- Đề thi thử: `src/js/data/mock1.js` … `mock4.js` (bậc 3–5), `mock5.js` (A2).
- Từ vựng theo topic, bộ tranh, câu mẫu, bài shadowing, bài chép.
- Lịch thi và đơn vị tổ chức thi: `src/js/data/examreg.js` (lịch thật, cần cập nhật định kỳ).

Toàn bộ câu hỏi do trung tâm tự soạn theo dạng đề, không phải đề thi chính thức.

## 6. Chưa làm / ngoài phạm vi

Xem [Việc dev còn phải triển khai](04-viec-can-trien-khai.md). Nổi bật: backend, đăng nhập, đồng bộ nhiều máy, bảo mật dữ liệu CCCD, thanh toán, audio thật, chấm Viết/Nói, nội dung các khóa ngoài B1.

## 7. Danh sách bàn giao

- [x] Mã nguồn đầy đủ trên `main` (repo `mittomap/ITTs-Appweb`)
- [x] Bản đóng gói `index.html` + `dist/app-<V>.*` + `version.json`
- [x] Trang quản trị `admin.html` + `src/admin/*`
- [x] Script build và kiểm thử trong `scripts/`
- [x] Hai artifact demo (app, admin) và GitHub Pages
- [x] Bộ tài liệu này (`docs/`)
