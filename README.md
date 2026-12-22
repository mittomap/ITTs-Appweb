# ITTs - Appweb

> **Bắt đầu ở đây:** [CLAUDE.md](CLAUDE.md) (lệnh, quy trình đẩy) và [docs/00-so-do-tri-thuc.md](docs/00-so-do-tri-thuc.md) (bản đồ file, tính năng). Web giới thiệu thetutors.edu.vn là repo khác: `mittomap/itts-app-web-info`.
>
> **Tài liệu bàn giao cho dev:** [docs/](docs/README.md) gồm Biên bản bàn giao, Ghi chú tính năng, Mô tả vận hành và Việc còn phải triển khai.

Mã nguồn demo cho **app học tiếng Anh The Tutors** (slogan: *You deserve better*): web app responsive, gồm 2 loại khóa học **VSTEP** và **APTIS**. Bản này làm trước khóa **VSTEP**; các khóa APTIS đang soạn bài.

## Chạy thử

Mở `index.html` (bản đóng gói, tải nhanh) hoặc `dev.html` (nạp từng file nguồn, tiện sửa lỗi) bằng trình duyệt, hoặc chạy một máy chủ tĩnh. Sau khi sửa code trong `src/`, chạy `./scripts/build.sh` (cần Node) để đóng gói lại vào `dist/app-<V>.js` / `dist/app-<V>.css` (tên file mang số phiên bản để không dính bộ nhớ đệm) và tạo số phiên bản mới. Khi mở app, nếu `version.json` trên máy chủ mới hơn trang đang chạy thì app tự tải lại một lần:

```bash
python3 -m http.server 8000
# mở http://localhost:8000
```

Có thể đăng lên GitHub Pages (Settings › Pages › Deploy from branch) để chia sẻ bản demo.

## Các trang (sơ đồ URL)

Mọi màn hình có địa chỉ riêng, **không có dấu #** từ 22/12/2026: `#/luyen-tap` trong bảng dưới là khóa viết trong code, thanh địa chỉ hiện `…/ITTs-Appweb/luyen-tap/` (cách đổi: docs/03 mục 7). Tiếng Việt không dấu, chữ thường, có thứ bậc. Nút quay lại của trình duyệt và tiêu đề tab đổi theo trang. Tạo link trong code bằng `A.url.*` ở `src/js/routes.js`; link cũ (`#/learn/v1`, `#/exam-reg`...) tự chuyển sang link mới.

| URL | Trang | Link cũ |
|---|---|---|
| `#/` | Trang chủ | |
| `#/lo-trinh` | Lộ trình đến ngày thi | `#/plan` |
| `#/khoa-hoc` | Danh sách khóa học | `#/courses` |
| `#/khoa-hoc/vstep-b1` | Một khóa (mã khóa: `vstep-b2`, `aptis-b1`...) | `#/course/:id` |
| `#/khoa-hoc/vstep-b1/buoi-2` | Học một buổi (tự thêm phần đang học) | `#/learn/v2` |
| `#/khoa-hoc/vstep-b1/buoi-2/phan-3` | Phần 3 của buổi 2; `/tu-danh-gia` là trang Tự đánh giá | |
| `#/khoa-hoc/vstep-b1/so-cau-sai` | Sổ câu sai của cả khóa (lọc theo buổi, kỹ năng, còn sai / đã xong). Trong buổi học mở dạng ngăn bên phải, tab Sổ câu sai | |
| `#/luyen-tap` | Luyện tập theo kỹ năng | `#/practice` |
| `#/luyen-tap/doc/de-4` | Một đề luyện (`doc`, `nghe`, `viet`, `noi`), có bấm giờ | `#/exam/reading-4` |
| `#/luyen-tap/doc/de-4/khong-bam-gio` | Làm đề không bấm giờ | `#/exam/reading-4/luyen` |
| `#/luyen-tap/luyen-nhanh` | Luyện nhanh 5 phút | `#/drill/daily` |
| `#/luyen-tap/dang-cau/suy-luan` | Luyện một dạng câu (`y-chinh`, `chi-tiet`, `tu-trong-ngu-canh`, `suy-luan`, `muc-dich-quan-diem`, `thong-bao-ngan`, `hoi-thoai`, `bai-noi-dai`) | `#/drill/infer` |
| `#/thi-thu`, `#/thi-thu/de-2` | Thi thử, một đề thi thử | `#/mock`, `#/mock/mock-2` |
| `#/module` | Module khác | `#/more` |
| `#/module/tu-vung`, `/tu-vung/food`, `/tu-vung/so-tay` | Bộ sưu tập từ vựng, một topic, Sổ tay | `#/vocab`, `#/vocab/t/food`, `#/vocab/mine` |
| `#/module/luyen-go[/mã-bài]`, `#/module/nghe-chep[/mã-bài]` | Luyện gõ nhanh, Nghe chép chính tả | `#/write/copy`, `#/write/dict` |
| `#/module/nhin-tranh[/mã-bộ]`, `#/module/shadowing[/mã]`, `#/module/cau-mau[/mã]` | Nhìn tranh gõ từ, Shadowing, Câu mẫu Writing | `#/pic`, `#/shadow`, `#/phrases` |
| `#/tien-do` | Tiến độ | `#/progress` |
| `#/ho-so`, `#/ho-so/ban-dong-hanh` | Hồ sơ, mục Bạn đồng hành | `#/profile`, `#/profile/buddy` |
| `#/ho-so/danh-hieu` | Bộ sưu tập danh hiệu (đã đạt, chưa đạt, danh hiệu đang đeo) | |
| `#/hoi-mentor` | Hỏi Mentor: xếp hàng gặp Mentor qua Zoom, câu hỏi bằng chữ ngoài giờ | |
| `#/dang-ky-thi` | Đăng ký thi: danh sách hồ sơ | `#/exam-reg`, `#/ho-so/dang-ky-thi` |
| `#/dang-ky-thi/moi` | Đăng ký kỳ thi mới | `#/exam-reg/new` |
| `#/dang-ky-thi/:mã`, `/:mã/sua` | Xem, sửa một hồ sơ | `#/exam-reg/r/:id`, `#/exam-reg/edit/:id` |
| `#/so-tay[/:trang]` | Sổ tay hướng dẫn bằng ảnh | |
| `#/gio-hang`, `#/thanh-toan[/:mã khóa]`, `#/thanh-toan/don-hang/:mã` | Giỏ hàng, thanh toán, đơn hàng | |

Trang quản trị (địa chỉ `…/admin/<mục>/`, khóa trong code `#/<mục>`) (`#/tong-quan`, `#/phan-anh`, `#/khoa-hoc`, `#/noi-dung-buoi`, `#/de-luyen-tap`, `#/de-thi-thu`, `#/bo-tu-vung`, `#/ho-so-thi`, `#/lich-thi`, `#/xuat-ban`, `#/lich-su`...), `#/<mục>/<vị trí>/~<khóa>...` để sửa sâu (vd. `#/noi-dung-buoi/0`), `#/<nhóm>/<khóa>` cho mục nhiều khóa (vd. `#/thong-tin-ky-thi/vstep-format`), `#/ho-so-thi/:mã` cho một hồ sơ thi. Link cũ `#/s/...`, `#/e/...` tự chuyển.

Kiểm tra: `node scripts/url-test.js` (mở mọi link mới, link cũ, nút quay lại, URL theo phần học, trang quản trị).

## Cấu trúc một buổi học

Theo handout "Buổi 1 - All about you": mỗi buổi có 5 phần **Vocabulary · Noticing · Grammar · Practice · VSTEP**, cuối buổi có **Đáp án có giải thích** và **Tự đánh giá**. Học viên đi từng trang, **mỗi trang đúng một tương tác**, bấm *Tiếp tục* đến hết bài.

- Thẻ bài tập kiểu trò chơi: thanh tiến độ, combo lửa, 5 tim, linh vật Bé Cam, màn hết tim, màn danh hiệu + XP.
- Dạng trang: thẻ từ (lật xem nghĩa), lý thuyết + câu kiểm tra, lời thoại có nút nghe, trắc nghiệm, đúng/sai, gõ đáp án, ghép câu, nối cặp, Speaking (đồng hồ, ghi âm nếu trình duyệt cho phép, tự chấm), Writing (đếm từ, tự chấm, bài mẫu).
- **Mở khóa**: phần sau chỉ mở khi phần trước đúng từ 90% số trang; buổi sau mở khi buổi trước đạt 90%. Mục đang khóa có ổ khóa và làm mờ.
- Đoạn nghe dùng giọng đọc của trình duyệt (Text-to-Speech) vì bản demo chưa có file audio.

## Cấu trúc mã

```
index.html               Bản đóng gói, nạp dist/hv-<V>.js + dist/app-<V>.css, phần còn lại tải sau từ dist/hoc, sau, de, bai-<khóa> (docs/03 mục 3) (sinh bởi scripts/build.sh)
dev.html                 Khung trang nạp từng file nguồn trong src/
src/css/app.css          Toàn bộ giao diện (màu #E11D2A / #1E9E57, font Lexend)
src/js/util.js           Tiện ích, icon, linh vật, đọc to
src/js/store.js          Lưu tiến độ trong localStorage
src/js/art.js            Tranh minh họa SVG
src/js/data/courses.js   Danh mục khóa học, định dạng đề VSTEP
src/js/data/vstep.js     Nội dung các buổi VSTEP (sửa/thêm buổi ở đây)
src/js/data/practice.js  Đề luyện theo kỹ năng
src/js/views/*.js        Các trang
src/js/routes.js         Sơ đồ URL: tạo link (A.url), đổi link cũ
src/js/app.js            Định tuyến theo hash
```

Thêm buổi mới: thêm một mục vào `A.VSTEP_SESSIONS` trong `src/js/data/vstep.js` theo đúng mẫu (5 phần, mỗi phần có `tips` và `pages`).

Câu hỏi do trung tâm soạn theo dạng đề VSTEP, không phải đề thi chính thức.

## Trang quản trị nội dung

Mở `admin.html` để quản lý toàn bộ nội dung: khóa học, buổi học, đề luyện tập, đề thi thử, từ vựng, module, gói và giá, lời các bé.

- Sửa xong bấm **Lưu thay đổi**: nội dung vào bản nháp trên trình duyệt đó. Bật “Xem trước bản nháp” rồi mở app trên cùng máy để xem.
- Vào **Xuất bản & sao lưu** để tải `content-data.js`, rồi thay file cùng tên ở thư mục gốc website. Mọi học viên sẽ dùng nội dung mới.
- Chưa có máy chủ và đăng nhập: trang quản trị chạy hoàn toàn trên trình duyệt. Khi có backend thì thay phần lưu và xuất bản bằng API.

## Đăng ký thi hộ

- Lịch thi và đơn vị tổ chức ở `src/js/data/examreg.js` (`EXAM_CENTERS`, `EXAM_SESSIONS`), sửa được trong trang quản trị mục **Đăng ký thi**. Mỗi đơn vị ghi nguồn lịch và ngày cập nhật.
- VSTEP không có lịch chung: mỗi trường được Bộ GD&ĐT cấp phép tự ra lịch. APTIS: đề của British Council, các công ty liên kết được Bộ phê duyệt tổ chức thi, đăng ký trước ngày thi 11 ngày.
- Hồ sơ học viên lưu trên trình duyệt (`localStorage 'itts-exam-regs'`), kể cả số CCCD và ảnh giấy tờ đã thu nhỏ. Trang quản trị cùng trình duyệt (admin.html) cập nhật trạng thái, lời nhắn, số báo danh, điểm.
- Cần backend: lưu hồ sơ và ảnh có mã hóa, đăng nhập và phân quyền nhân viên, gửi thông báo khi đổi trạng thái, tự nhắc ngày thi.
