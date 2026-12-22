# Luồng học TOEIC (video tương tác)

> Luồng của repo [app]. Bảng chọn luồng, file dùng chung, quy ước giữa các luồng: `docs/00-so-do-tri-thuc.md`. Đổi file, hàm chính của luồng thì sửa file này cùng lần đẩy.

> **Trạng thái 22/12/2026: chưa có code.** Phần "Anh đã chốt" là yêu cầu. Tên file, mã khóa ở dưới là **đề xuất** để các thread khớp nhau; thread TOEIC chốt rồi sửa file này cho đúng code thật.

## Anh đã chốt (22/12/2026)

- Bài học là **video có điểm dừng**: tới điểm dừng, hoặc theo kết quả đúng / sai, video dừng, câu hỏi trượt lên; học viên trả lời xong thì video chạy tiếp **theo nhánh của câu trả lời**.
- 4 mức đầu ra: **450, 550, 650, 750**. Cách bán giống các kỳ thi khác: bán theo đầu ra, chung một trang bán (`luong/ban-khoa.md`).
- Mọi thứ sửa được trong admin (video, điểm dừng, câu hỏi, nhánh, giá). Giá tạm theo giá thị trường; app đang có **một bảng giá chung mọi kỳ thi**, giá riêng cho TOEIC xem `luong/ban-khoa.md` › Giá.

## Tên đề xuất

| Thứ | Đề xuất |
|---|---|
| Mã kỳ thi | `TOEIC` (khóa mới trong `A.EXAMS`, `A.PATHS`) |
| Mã khóa | `toeic-450`, `toeic-550`, `toeic-650`, `toeic-750`; `target` là `'450'`... (`A.courseOfT` tự ghép `<kỳ thi>-<level>`) |
| Trình phát và trang học | File riêng `src/js/views/tvideo.js`, không viết thêm vào `views/lesson.js` |
| Dữ liệu bài | `src/js/data/sessions-toeic-<mức>.js` |
| Trang soạn trong admin | File riêng `src/admin/toeic.js`; trong `admin.js` chỉ thêm dòng menu |
| Kiểu dáng | Một khối riêng có chú thích TOEIC ở cuối `src/css/app.css`, tiền tố class `tv-` (22/12: chưa nơi nào dùng) |

## Chỗ code đang giả định chỉ có VSTEP, APTIS

Danh sách viết cứng: chạy lệnh này thay vì đọc cả file. Nên thay bằng danh sách lấy từ `A.EXAMS`, không thêm chữ `'TOEIC'` vào từng chỗ. Luồng này làm việc đó cho cả app, thành một commit nhỏ đẩy sớm (docs/00 mục 4).

```bash
grep -rnE "'VSTEP', 'APTIS'|VSTEP\|APTIS|\[\['VSTEP'|[!=]== '(APTIS|VSTEP)'|\|\| 'VSTEP'" src/js src/admin --include=*.js | grep -vE "js/data/(sessions|mock|practice)" | cut -c1-170
```

| Chỗ | Vì sao vướng |
|---|---|
| `GX`, `A.guestExam`, `A.startExam`, `A.trialCourse` (`views/pages.js`) | Kỳ thi khách được chọn và link `?ky=`; kỳ thi lạ bị đưa về VSTEP |
| `A.myExams([...])` ở `pages.js`, `plan.js`, `practice.js`, `mock.js` | Người chỉ mua TOEIC sẽ thấy lại VSTEP, APTIS vì TOEIC không có trong danh sách truyền vào |
| `mock.js`, `mock-a2.js`, `studio.js` | `=== 'APTIS'` còn lại coi là VSTEP: TOEIC sẽ bị hiểu là VSTEP |
| `views/examreg.js` (Đăng ký thi) | Luật hồ sơ, tuổi, lệ phí viết riêng cho hai kỳ thi |
| `A.LEVEL_COLORS`, `STEP`, `LVN` (bìa khóa, `data/courses.js`) | Chưa có màu, bậc cho 450 đến 750; thiếu thì mọi mức vẽ giống nhau |
| Thang mục tiêu B1, B2, C1 ở `plan.js`, `pages.js` (Hồ sơ); `target: 'B2'` mặc định ở `store.js` | Không chọn được mục tiêu 450 đến 750 |
| `app.js` (thẻ học tiếp, neo so sánh gói của khách) | Khách chọn TOEIC bị coi là chưa chọn kỳ thi |
| `A.earlyBanner` (`account.js`) | Ẩn dải Early bird khi đã có Trọn bộ VSTEP và APTIS, dù chưa có TOEIC |
| `ENUM.exam` (`admin.js`) | Ô chọn kỳ thi trong admin chỉ có hai giá trị |
| `A.trialCourse` | Tìm khóa học thử có mã đuôi `b1` |
| `EXAMS`, `PATHS`, `LEVEL_COLORS` trong `A.contentFill` (`content.js`) | Nháp hay bản xuất bản cũ đã lưu các mục này thì TOEIC biến mất: phải thêm bước điền (`luong/quan-tri.md`, "Biến dữ liệu mới") |
| `SHAPE.COURSE_SESSIONS` (`content.js`), `okS` (`data/vstep.js`) | Buổi phải có `parts[].pages[].kind`. **Nên** đặt bài vào `A.COURSE_SESSIONS['toeic-450']` với một `kind` mới, để tiến độ, mở khóa, admin chạy sẵn |
| `split-sessions.js` (build gọi) | Mọi `sessions-*.js` tự bị tách sang gói tải sau, chỉ giữ khung `A.COURSE_SESSIONS`: trang học phải chờ `A.sessionsWait()` rồi mới đọc video, điểm dừng. Dữ liệu ở biến riêng thì KHÔNG đặt tên file `sessions-*`. Lỗi loại này chỉ hiện ở bản đã build, không hiện ở `dev.html` |

## Dùng lại, không làm mới

Câu hỏi và chấm điểm: `A.qt` (`qt.js`). Icon, đầu trang, hộp thoại: `A.icon`, `A.pageHead`, `dialog.js`. Tiến độ: `store.js`. Quyền mở buổi, học thử: `A.sessionOpen`, `RULES.trialSes`. Tải sau nội dung: `sessionsload.js`.

## Docs và test

docs/10 (nguyên tắc hiển thị), docs/02 mục 1 và 5c, `url-test.js` khi thêm URL. Thêm mục TOEIC vào docs/02 khi có tính năng, thêm bước TOEIC vào `smoke-test.js`. Web đọc theo: `luong/lien-ket-web.md`.
