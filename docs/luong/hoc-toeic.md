# Luồng học TOEIC (video tương tác)

> Luồng của repo [app]. Bảng chọn luồng, file dùng chung, quy ước giữa các luồng: `docs/00-so-do-tri-thuc.md`. Đổi file, hàm chính của luồng thì sửa file này cùng lần đẩy.

> **Trạng thái 22/12/2026:** đã chạy: kỳ thi, 4 khóa, lộ trình, giá riêng, trình phát video tương tác, trang soạn, bài mẫu TOEIC 450 Buổi 1 (video chữ không tiếng). Chờ trung tâm: video YouTube thật, chốt giá, số buổi, lộ trình; đề luyện và thi thử TOEIC chưa có.

## Anh đã chốt (22/12/2026)

- Bài học là **video có điểm dừng**: tới điểm dừng, hoặc theo kết quả đúng / sai, video dừng, câu hỏi trượt lên; học viên trả lời xong thì video chạy tiếp **theo nhánh của câu trả lời**.
- 4 mức đầu ra: **450, 550, 650, 750**. Cách bán giống các kỳ thi khác: bán theo đầu ra, chung một trang bán (`luong/ban-khoa.md`).
- Mọi thứ sửa được trong admin (video, điểm dừng, câu hỏi, nhánh, giá). Giá tạm theo giá thị trường; giá riêng của TOEIC là `priceBy` trong `A.APP_PLANS`, xem `luong/ban-khoa.md` › Giá.

## File

| Thứ | Ở đâu |
|---|---|
| Kỳ thi, 4 khóa, giới thiệu, lộ trình, cấu trúc đề | `src/js/data/toeic.js` (`toeic-450` ... `toeic-750`, `COURSES[].format = 'video'`) |
| Nội dung buổi | `src/js/data/sessions-toeic-<mức>.js` (mới có 450, Buổi 1); thêm file thì thêm vào `dev.html` |
| Trình phát, đường đi, chấm điểm, màn học | `src/js/views/tvideo.js` (`A.tv`); mô tả cấu trúc dữ liệu ở đầu file |
| Nối vào hệ câu hỏi, buổi học | `qt.js` (dạng `tvideo`, mã `VIDEO_BRANCH`), `views/lesson.js` (`tvKey`, `QX`, `tvagain`) |
| Trang soạn | `src/admin/toeic.js` (`A.tvStudio`), nối vào `studio.js` qua biến `TV`; nạp trước `studio.js` trong `admin.html` |
| Kiểu dáng | khối `tv-` cuối `app.css`; `st-tv*` cuối `studio.css` |
| Chữ, luật | `settings.js`: `UI_TEXT.tv*`, `RULES.tvPass / tvOkSecs / tvNoSecs / tvLoop`, mẹo `kind:tvideo`; nhãn ô sửa ở `admin.js` |
| Video mẫu | `assets/toeic/mau-tu-loai.mp4`, dựng bằng `scripts/toeic-mau/dung-video.js` |
| Kiểm | `scripts/tvideo-test.js` (~30 giây, YouTube giả, học viên + trang soạn; smoke-test tự gọi) |

## Luật chạy video

- Trang `{kind:'tvideo', p, instr, src, segs, ex}`; đoạn `{id, name, note, src, from, to, ask, goBy, goOk, goNo, next}`. `src` là link YouTube mọi dạng (hoặc file mp4). `to` trống = tới hết video.
- Chọn đường: `goBy` của phương án, rồi `goOk` / `goNo`, rồi `next`, rồi đoạn kế trong danh sách. `@lai` = xem lại đoạn, `@het` = kết thúc.
- **Điểm**: lần trả lời đầu, chỉ câu trên **mạch chính** (đường của người trả lời đúng hết, `A.tv.main`). Câu trong đoạn giảng lại không tính. Đạt từ `tvPass` (60%). Bấm Xem lại video từ đầu là ôn: không ghi điểm, không XP, không trừ tim.
- Sai cùng một câu đủ `tvLoop` lần thì đi tiếp đường đúng. Rẽ `@lai` thì chưa hiện đáp án, có nút Đi tiếp.
- Không phủ gì lên trình phát YouTube khi video đang mở (điều khoản YouTube): câu hỏi nằm **dưới** video, video thu nhỏ, tối thiểu cao 200px.
- Lỗi: mạng chặn, video gỡ hoặc tắt nhúng, khung phát không lên sau 12 giây đều ra màn có Thử lại, Mở trên YouTube, Làm câu hỏi không xem video (đọc ghi chú đoạn).
- Tiến độ dở ở `L.tv['<phần>:<hoạt động>']`, giữ theo **mã đoạn** (`sid`): sửa bài không làm lệch chỗ học viên đang xem; mã đoạn không dùng lại.
- YouTube cần mạng mở được `youtube.com` và `youtube-nocookie.com`; bản artifact trên claude.ai có thể chặn khung YouTube, thử trên GitHub Pages.

## Danh sách kỳ thi, giá theo kỳ thi (dùng chung cho cả app)

- `A.examList()` (`data/toeic.js`): mọi kỳ thi trong `A.PATHS`, theo thứ tự `COURSE_MAP.examOrder`. Code mới dùng hàm này, **không viết cứng** `['VSTEP', 'APTIS']`. `A.examFormat(ex)`: bảng cấu trúc đề (`VSTEP_FORMAT`, `APTIS_FORMAT`, `TOEIC_FORMAT`).
- `A.EXAMS[ex].scored`: mục tiêu tính bằng điểm (450, 550...), không phải bậc. Ô mục tiêu ở Hồ sơ, Lộ trình lấy từ `A.targetField()`; mức đầu (450) cũng là một mục tiêu ở trang Khóa học.
- `A.testExams(A.PRACTICE | A.MOCKS)`: tab kỳ thi ở Luyện tập, Thi thử. TOEIC chưa có đề thì trang hiện `A.testEmpty` (nói rõ vì sao trống), không chuyển sang đề VSTEP.
- Giá riêng: trường `priceBy: { TOEIC: ... }` trong từng gói của `A.APP_PLANS`. Lấy gói qua `A.coursePlans(exam)`, `A.bundlePlans(exam)`, `A.planOf(id, exam)`, `A.planFor(P, exam)`; gói trả về là bản sao nên so bằng `id`. Early bird: kỳ thi có giá riêng được giảm cùng số tiền. Sửa ở admin › Bán hàng › Bảng giá.
- Nháp admin cũ thiếu TOEIC, `priceBy`: `A.contentFill` tự điền.
- Đăng ký thi (`views/examreg.js`) mới có VSTEP, APTIS (luật hồ sơ, lệ phí viết riêng); TOEIC chưa có trung tâm thi trong app.
- `sessions-*.js` bị `split-sessions.js` tách sang gói tải sau: trang học đợi `A.sessionsWait()`; luôn thử cả bản đã build.

## Dùng lại, không làm mới

Câu hỏi và chấm điểm: `A.qt` (`qt.js`). Icon, đầu trang, hộp thoại: `A.icon`, `A.pageHead`, `dialog.js`. Tiến độ: `store.js`. Quyền mở buổi, học thử: `A.sessionOpen`, `RULES.trialSes`. Tải sau nội dung: `sessionsload.js`.

## Docs và test

docs/10 (nguyên tắc hiển thị), docs/02 mục 1 và 5c, `url-test.js` khi thêm URL. Tính năng: docs/02 mục cuối. Web đọc theo: `luong/lien-ket-web.md`.
