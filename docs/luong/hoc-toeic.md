# Luồng học TOEIC (video tương tác)

> Luồng của repo [app]. Bảng chọn luồng, file dùng chung, quy ước giữa các luồng: `docs/00-so-do-tri-thuc.md`. Đổi file, hàm chính của luồng thì sửa file này cùng lần đẩy.

> **Trạng thái 22/12/2026: chưa có code.** Phần "Anh đã chốt" là yêu cầu. Tên file, mã khóa ở dưới là **đề xuất** để các thread khớp nhau; thread TOEIC chốt rồi sửa file này cho đúng code thật.

## Anh đã chốt (22/12/2026)

- Bài học là **video có điểm dừng**: tới điểm dừng, hoặc theo kết quả đúng / sai, video dừng, câu hỏi trượt lên; học viên trả lời xong thì video chạy tiếp **theo nhánh của câu trả lời**.
- 4 mức đầu ra: **450, 550, 650, 750**. Cách bán giống các kỳ thi khác: bán theo đầu ra, chung một trang bán (`luong/ban-khoa.md`).
- Mọi thứ sửa được trong admin (video, điểm dừng, câu hỏi, nhánh, giá). Giá tạm theo giá thị trường.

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

Danh sách viết cứng: chạy lệnh này thay vì đọc cả file. Nên thay bằng danh sách lấy từ `A.EXAMS`, không thêm chữ `'TOEIC'` vào từng chỗ.

```bash
grep -rnoE ".{40}'VSTEP', 'APTIS'.{30}" src/js src/admin --include=*.js
grep -rnE "=== 'APTIS'|=== 'VSTEP'" src/js src/admin --include=*.js | cut -c1-160
```

| Chỗ | Vì sao vướng |
|---|---|
| `GX`, `A.guestExam`, `A.startExam`, `A.trialCourse` (`views/pages.js`) | Kỳ thi khách được chọn và link `?ky=`; kỳ thi lạ bị đưa về VSTEP |
| `A.myExams([...])` ở `pages.js`, `plan.js`, `practice.js`, `mock.js` | Người chỉ mua TOEIC sẽ rơi về "thấy mọi kỳ thi" vì TOEIC không có trong danh sách truyền vào |
| `mock.js`, `mock-a2.js`, `studio.js` | `=== 'APTIS'` còn lại coi là VSTEP: TOEIC sẽ bị hiểu là VSTEP |
| `views/examreg.js` (Đăng ký thi) | Luật hồ sơ, tuổi, lệ phí viết riêng cho hai kỳ thi |
| `A.LEVEL_COLORS` (`data/courses.js`) | Chưa có màu cho 450 đến 750 |
| `SHAPE.COURSE_SESSIONS` (`content.js`), `okS` (`data/vstep.js`) | Buổi phải có `parts[].pages[].kind`. Đặt bài video vào `A.COURSE_SESSIONS` thì giữ khung này (thêm một `kind` mới); dùng biến riêng thì thêm vào `KEYS` + `SHAPE` và tự nối `A.courseHasLessons`, tiến độ |
| `split-sessions.js` (build gọi) | Mọi `sessions-*.js` tự bị tách sang gói tải sau; phải thử cả bản đã build, không chỉ `dev.html` |

## Dùng lại, không làm mới

Câu hỏi và chấm điểm: `A.qt` (`qt.js`). Icon, đầu trang, hộp thoại: `A.icon`, `A.pageHead`, `dialog.js`. Tiến độ: `store.js`. Quyền mở buổi, học thử: `A.sessionOpen`, `RULES.trialSes`. Tải sau nội dung: `sessionsload.js`.

## Docs và test

docs/10 (nguyên tắc hiển thị), docs/02 mục 1 và 5c, `url-test.js` khi thêm URL. Thêm mục TOEIC vào docs/02 khi có tính năng, thêm bước TOEIC vào `smoke-test.js`. Web đọc theo: `luong/lien-ket-web.md`.
