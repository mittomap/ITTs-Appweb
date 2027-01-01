# Luồng tài liệu thầy gửi, bài thầy giao (cuối mỗi bài)

> Đọc file này khi việc nói tới tài liệu, bài về nhà, nộp bài, chấm điểm cuối bài học. Dùng cho MỌI khóa (VSTEP, APTIS, TOEIC). Khác với Writing trong bài học (dạng `write`) và Hỏi Mentor.

Anh giao 22/12/2026: "sau mỗi bài đều sẽ có: tài liệu thầy gửi, bài thầy giao, phải có phương thức đã nhận, đã nộp, đã chấm điểm".

## File

| Phần | File |
|---|---|
| Thẻ của học viên ở trang cuối bài học, nháp, nén ảnh, báo khi được chấm | `src/js/homework.js` (`A.hw`), gọi từ `CuoiBai.tsx`, `MucLuc.tsx` ở `next/man/bai-hoc/` |
| Chữ, thang điểm, bật tắt | `src/js/data/homework.js` (`A.HOMEWORK`); admin › Bài học viên nộp › Chữ & thang điểm |
| Trang chấm bài (admin và Cổng Mentor), hai thẻ soạn ở trang buổi học | `src/admin/homework.js` (`A.hwAdmin`) |
| Máy chủ | `scripts/apps-script/bai.gs`; `mentor.gs` chỉ có hai đoạn rẽ `mentor_bai_`; `sync.js` đưa lên |
| CSS | cuối `src/css/app.css` (`.hw*`, `.hwa*`), `.st-hw` trong `studio.css` |

## Dữ liệu

- Trong bài học: `S.docs = [{ id, name, url, note }]`, `S.tasks = [{ id, name, text, url }]`. `id` tự sinh, đừng đổi: bài đã nộp gắn với id. Mục chưa có tên thì học viên không thấy.
- Máy chủ (Google Sheet của Hỏi Mentor): tab `Bai nop` (mỗi người mỗi bài một dòng), `Bai nop anh` (ảnh cắt khúc 45.000 ký tự).
- Máy học viên: `store.hw` (bản ghi lấy từ máy chủ), `store.hwD` (chữ đang viết dở).

**Mục cuối bài học (23/12/2026):** tên theo thứ bài học có, `A.hw.name(S)`: có cả hai là *Bài tập và tài liệu*, chỉ bài giao là *Bài tập thầy giao*, chỉ tài liệu là *Tài liệu thầy gửi*, không có gì là *Tự đánh giá* (`UI_TEXT.lsSelf`). Phần tự đánh giá nằm dưới, trong cùng trang. Địa chỉ vẫn là `/tu-danh-gia`. Trạng thái ở `A.hw.nav(S)`, vẽ ở `MucCuoi` của `next/man/bai-hoc/MucLuc.tsx` (class `.l-end`): còn bài chưa nộp hay cần nộp lại thì nền vàng nhạt, không có dấu tích, dù đã bấm Hoàn thành bài học; nhãn đó hiện cả ở danh sách bài học khi bài đã học hết. Tài liệu chưa mở chỉ là nhãn thường, không giục.

Tên chung ở mọi nơi: **Bài thầy giao**. Mentor chưa tự giao được, cách làm ở docs/04 mục cuối.

## Luật

- Chỉ hiện Đã nhận, Đã nộp khi **máy chủ đã trả lời**. Mất mạng thì bài còn trong ô.
- Học viên sửa được tới khi có điểm. Có điểm thì khóa, trừ khi người chấm bật nộp lại. Nộp lại được điền sẵn bài cũ, chưa sửa gì thì không cho nộp.
- Máy chủ từ chối: chấm bản cũ khi học viên vừa nộp bản mới (`new`), hai người chấm đè nhau (`graded`), nộp vào bài đã chấm (`done`; app giữ lại bản sửa cho học viên chép).
- Người xem được bài: người nộp (theo mã máy của tài khoản), quản trị (tài khoản quản trị), Mentor có token riêng. **Token dùng thử công khai của Cổng Mentor không xem được.**
- Danh sách chấm luôn đủ bài chờ chấm; bài đã chấm lấy 1.500 bài mới nhất, lượt nhận tài liệu 1.000.
- Khách thấy bài nhưng phải tạo tài khoản mới nhận, nộp được. Tài khoản mẫu nộp được, trang chấm ghi nhãn Tài khoản mẫu.
- Bật nộp lại thì phải viết nhận xét. Chặn gửi dồn dập: 60 lượt / 6 giờ mỗi máy, 400 lượt / giờ cả hệ thống. Tên, bài học do app gửi lên, máy chủ chưa đối chiếu được với tài khoản thật (việc cho dev khi có đăng nhập thật).
- Khách xem được một bài mẫu đã chấm (`sample*` trong Chữ & thang điểm).
- Đúng chính sách bảo mật trên web (https://thetutors.edu.vn/chinh-sach-bao-mat/): bài quá 12 tháng kể từ lần nộp cuối tự xóa kèm ảnh (`bnClean`, chạy khi có người ghi, tối đa 6 giờ một lượt); học viên yêu cầu xóa thì quản trị mở bài, bấm **Xóa theo yêu cầu của học viên** (Mentor không có nút này); trên phần tài liệu có dòng báo trước `docNote`. Đổi thời hạn thì sửa cả hai nơi.
- Đổi máy: đăng nhập cùng tài khoản thì bài theo sang (mã máy `itts-mq-uid` nằm trong phần đồng bộ của `dong-bo.js`).
- **Tên trường gửi máy chủ:** Google Apps Script giữ riêng `sid` và `c`, gửi lên là trả trang lỗi 400 mà mã không chạy. Mã bài học gửi bằng `bsid`. Tới 23/12/2026 nộp bài trên bản thật luôn hỏng vì chỗ này mà bài kiểm vẫn xanh; nay mọi máy chủ giả gọi `scripts/ten-cam.js` để hỏng y như thật, và `tester-that.js` gửi thử trên bản thật.

## Kiểm

`node scripts/homework-test.js` (~1 phút, máy chủ giả): luật máy chủ và luồng học viên, quản trị, Cổng Mentor.

**Trang gom bài** `#/bai-giao` (`next/man/hoc-vien/BaiGiao.tsx`, gom dòng ở `views/hub.js` `A.baiGiao`, dữ liệu `A.hw.rec`/`pull`): mọi bài thầy giao đã tới lượt, kèm trạng thái, điểm. Sửa trạng thái bài thì kiểm cả trang này.

**Bài học đang khóa (khóa hết hạn), bài học thử:** bài đã nộp vẫn nằm trong trang gom. Khóa rồi thì bấm vào mở hộp xem điểm, nhận xét, bài làm (`A.hw.xem`), không giục nộp lại, không hiện tài liệu; thầy nhờ nộp lại mà khóa hết hạn thì hộp nói rõ và có nút gia hạn. Mở hộp là tính đã xem điểm (`hwSeen`).

**Đề bài đi kèm bài nộp:** `homework.js` gửi `de`, `bai.gs` lưu cùng bài, màn chấm (`src/admin/homework.js`) hiện phía trên Bài làm. Bài nộp trước 23/12/2026 không có đề.
