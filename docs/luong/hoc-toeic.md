# Luồng học TOEIC (video tương tác)

> Luồng của repo [app]. Bảng chọn luồng, file dùng chung, quy ước giữa các luồng: `docs/00-so-do-tri-thuc.md`. Đổi file, hàm chính của luồng thì sửa file này cùng lần đẩy.

> **Trạng thái 22/12/2026:** đã có kỳ thi TOEIC, 4 khóa, lộ trình buổi, giá riêng, cấu trúc đề (`src/js/data/toeic.js`); mọi danh sách kỳ thi trong app lấy từ `A.examList()`. Trình phát video tương tác và trang soạn đang làm.

## Anh đã chốt (22/12/2026)

- Bài học là **video có điểm dừng**: tới điểm dừng, hoặc theo kết quả đúng / sai, video dừng, câu hỏi trượt lên; học viên trả lời xong thì video chạy tiếp **theo nhánh của câu trả lời**.
- 4 mức đầu ra: **450, 550, 650, 750**. Cách bán giống các kỳ thi khác: bán theo đầu ra, chung một trang bán (`luong/ban-khoa.md`).
- Mọi thứ sửa được trong admin (video, điểm dừng, câu hỏi, nhánh, giá). Giá tạm theo giá thị trường; giá riêng của TOEIC là `priceBy` trong `A.APP_PLANS`, xem `luong/ban-khoa.md` › Giá.

## Tên đề xuất

| Thứ | Đề xuất |
|---|---|
| Mã kỳ thi | `TOEIC` (khóa mới trong `A.EXAMS`, `A.PATHS`) |
| Mã khóa | `toeic-450`, `toeic-550`, `toeic-650`, `toeic-750`; `target` là `'450'`... (`A.courseOfT` tự ghép `<kỳ thi>-<level>`) |
| Trình phát và trang học | File riêng `src/js/views/tvideo.js`, không viết thêm vào `views/lesson.js` |
| Dữ liệu bài | `src/js/data/sessions-toeic-<mức>.js` |
| Trang soạn trong admin | File riêng `src/admin/toeic.js`; trong `admin.js` chỉ thêm dòng menu |
| Kiểu dáng | Một khối riêng có chú thích TOEIC ở cuối `src/css/app.css`, tiền tố class `tv-` (22/12: chưa nơi nào dùng) |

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

docs/10 (nguyên tắc hiển thị), docs/02 mục 1 và 5c, `url-test.js` khi thêm URL. Thêm mục TOEIC vào docs/02 khi có tính năng, thêm bước TOEIC vào `smoke-test.js`. Web đọc theo: `luong/lien-ket-web.md`.
