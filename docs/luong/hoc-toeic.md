# Luồng học TOEIC (video tương tác)

> Luồng của repo [app]. Bảng chọn luồng, file dùng chung, quy ước giữa các luồng: `docs/00-so-do-tri-thuc.md`. Đổi file, hàm chính của luồng thì sửa file này cùng lần đẩy.

> **Trạng thái 22/12/2026:** đã chạy: kỳ thi, 4 khóa, lộ trình, giá riêng, trình phát video tương tác, trang soạn, bài mẫu có bé giảng: chặng 250-450 Bài 1 đến 6, Bài 1 của ba chặng còn lại; 1 đề thi thử 200 câu, 4 đề Tổng hợp. Chờ trung tâm: bài cho các bài học còn lại (video thầy cô quay hoặc bé giảng), chốt giá, số buổi, lộ trình; giáo viên soát đề và bài do AI soạn.

## Anh đã chốt (22/12/2026)

- Bài học là **video có điểm dừng**: tới điểm dừng, hoặc theo kết quả đúng / sai, video dừng, câu hỏi trượt lên; học viên trả lời xong thì video chạy tiếp **theo nhánh của câu trả lời**.
- 4 mức đầu ra: **450, 550, 650, 750**. Cách bán giống các kỳ thi khác: bán theo đầu ra, chung một trang bán (`luong/ban-khoa.md`).
- **Mọi bài là một video DÀI** (vd. 15 phút, tới 10 điểm chạm), không cắt khúc nhỏ: một link, nhiều đoạn nối tiếp trong `segs`, mỗi đoạn kết thúc bằng một câu hỏi.
- **Thanh hành trình** ngay dưới video, mỗi điểm chạm một chấm.
- Từ video sang câu hỏi phải **chuyển êm**, không ngắt gấp. Trả lời xong video chạy tiếp **đúng chỗ dừng, không lùi** (`tvBackSecs` 0).
- Trước mắt chỉ làm vài bài học mẫu gom đủ tình huống để anh chỉnh, bài chi tiết làm sau.
- Mọi thứ sửa được trong admin (video, điểm dừng, câu hỏi, nhánh, giá). Giá tạm theo giá thị trường; giá riêng của TOEIC là `priceBy` trong `A.APP_PLANS`, xem `luong/ban-khoa.md` › Giá.

## File

| Thứ | Ở đâu |
|---|---|
| Kỳ thi, 4 khóa, giới thiệu, lộ trình, cấu trúc đề | `src/js/data/toeic.js` (`toeic-450` ... `toeic-750`, `COURSES[].format = 'video'`) |
| Nội dung bài học | `src/js/data/sessions-toeic-<mức>.js` (450: Bài 1 đến 6; 550, 650, 750: Bài 1); thêm file thì thêm vào `src/thu-tu-ma.json` |
| Trình phát, đường đi, chấm điểm, màn học | `src/js/views/tvideo.js` (`A.tv`); mô tả cấu trúc dữ liệu ở đầu file |
| Nối vào hệ câu hỏi, bài học | `qt.js` (dạng `tvideo`, mã `VIDEO_BRANCH`), `next/man/bai-hoc/` (`KhungVideo` ở `ThanCau.tsx`; `khoaCau`, `X`, `gan1Video`, `xemLaiVideo` ở `may.ts`) |
| Trang soạn | `src/admin/toeic.js` (`A.tvStudio`), nối vào `studio.js` qua biến `TV`; nạp trước `studio.js` (`src/thu-tu-ma.json`) |
| Kiểu dáng | khối `tv-` cuối `app.css`; `st-tv*` cuối `studio.css` |
| Chữ, luật | `settings.js`: `UI_TEXT.tv*`, `RULES.tvPass / tvOkSecs / tvNoSecs / tvBrSecs / tvLoop / tvCueSecs / tvBeat / tvBackSecs`, mẹo `kind:tvideo`; nhãn ô sửa ở `admin.js` |
| Video bé giảng | `assets/toeic/be-*.mp4`, dựng từ kịch bản chữ `scripts/be-giang/kich-ban/*.txt`, xem mục "Bé giảng bài" |
| Tranh Part 1 | `src/js/art-toeic.js` (thêm vào `A.art`, tên bắt đầu bằng `to`), dùng chung cho câu hỏi, video, đề thi thử |
| Đề thi thử | dữ liệu `src/js/data/mock-toeic.js`, màn làm bài `next/man/thi-thu/BoCau.tsx` (loại phần `sets`), đánh số câu, tự phát, điểm ước lượng `src/js/views/mock-sets.js`, trang soạn `setsForm` trong `studio.js`, xem mục "Đề thi thử" |
| Kiểm | `scripts/tvideo-test.js` (~30 giây, YouTube giả, học viên + trang soạn; smoke-test tự gọi) |

## Luật chạy video

- Trang `{kind:'tvideo', p, instr, src, segs, ex}`; `fast: true` cho tua; đoạn `{id, name, note, src, from, to, ask, goBy, whyBy, goOk, goNo, next}`. `src` là link YouTube mọi dạng (hoặc file mp4). `to` trống = tới hết video.
- Chọn đường: `goBy` của phương án, rồi `goOk` / `goNo`, rồi `next`, rồi đoạn kế trong danh sách. `@lai` = xem lại đoạn, `@het` = kết thúc.
- **Giải thích đúng đáp án đã chọn** (`A.tv.hasOwn`): `goBy[phương án]` / `goOk` / `goNo` trỏ tới một đoạn không có câu hỏi và có `next` thì trả lời xong app báo "Bài giảng chuyển sang phần giải thích cho: ...", sau `tvBrSecs` (8) giây tự chuyển, hết đoạn đi theo `next`; đoạn đó có nhãn `tvBrTag`. Không có đoạn riêng thì hiện chữ `whyBy[phương án]`, trống nữa thì `ask.ex`. Trang soạn: nút Tạo đoạn video giải thích cho từng câu trả lời (`exps`), Viết lời giải thích riêng (`why`).
- **Câu mô tả**: `instr` trống thì dùng `UI_TEXT.tvDesc`, `{n}` tự đếm (`A.tv.desc`). Không ghi tên kênh nguồn cho học viên.
- **Quảng cáo YouTube** (`inAd` trong `tvideo.js`): trình phát báo độ dài ngắn hơn mốc đã soạn thì coi là đang chen quảng cáo, không xét mốc dừng, không ghi chỗ đang xem, trả tiếng về bình thường; quá 65 giây thì coi là video thật. YouTube không cho app tắt quảng cáo. Kênh của trung tâm không bật kiếm tiền thì ít bị chèn hơn nhưng YouTube vẫn có quyền tự chèn (support.google.com/youtube/answer/2475463); chắc chắn không có thì dùng file mp4.
- **Điểm**: lần trả lời đầu, chỉ câu trên **mạch chính** (đường của người trả lời đúng hết, `A.tv.main`). Câu trong đoạn giảng lại không tính. Đạt từ `tvPass` (60%). Bấm Xem lại video từ đầu là ôn: không ghi điểm.
- Sai cùng một câu đủ `tvLoop` lần thì đi tiếp đường đúng. Rẽ `@lai` thì chưa hiện đáp án, có nút Đi tiếp.
- **Nhịp chuyển**: trước điểm chạm `tvCueSecs` (4) giây hiện "Sắp tới câu n", chấm nhấp nháy; 1,2 giây cuối tiếng nhỏ dần; video dừng, nghỉ `tvBeat` (0,8) giây rồi câu hỏi mới trượt lên (`glide`, chỉ dùng transform; máy tắt chuyển động thì đổi ngay). Chạy tiếp thì tiếng lớn dần. Tua, đổi đoạn phải gọi `volBack()`.
- **Thanh hành trình** (`drawLine`, `prog`): tính theo mạch chính; đoạn giảng lại không có chấm, câu ở đó ghi "Câu luyện thêm". Bấm chấm đã trả lời thì xem lại đoạn đó, có nút Về chỗ đang học, hết đoạn tự về (`s.ret`), không hỏi lại.
- **Bấm nhanh** (`q.fast`, `seekTo`, `jump`): ô "Cho phép bấm nhanh" chỉ hiện ở bài bật mục cùng tên trong trang soạn (bài demo), tích sẵn. Bật thì kéo thanh để tua, bấm số để tới vài giây trước câu đó, kể cả chưa trả lời; mũi tên trái phải tua 5 giây; nút Tới câu kế tiếp. Chỗ kéo, vạch đỏ, núm nội suy theo vị trí chấm đang thấy (`pct`, `secAt`), thả ngay trên chấm là tới câu đó. Đã tua mà tới cuối còn câu chưa làm thì chưa có kết quả: hiện "Bạn đã làm 1/7 câu" và nút Làm câu còn lại (`skim`). Bài học thật để tắt.
- **Màn che** (`coverTx`): lúc chưa phát, đang mở, dừng sau khi quay lại, lỗi, làm không cần video đều là nền màu của bé đang chọn (`--acT`) có hình bé, không dùng nền đen hay ảnh bìa YouTube. Góc trái ghi bài học và tên phần (`.tv-tt`); với file mp4 thì tên hiện thêm lúc tạm dừng và 3 giây đầu, với YouTube chỉ hiện trên màn che. Khung video đúng 16:9, phần dư hai bên là nền màu của bé.
- **Khung giữ chiều cao khi hiện kết quả** (`answer`, lớp `gon`): chật thì chỉ để lại đáp án đã chọn và đáp án đúng. Điện thoại: bấm Bắt đầu xem thì khung video lên sát dưới thanh đầu trang (`dinh`), hàng "Cho phép bấm nhanh" nằm dưới khung.
- Không phủ gì lên trình phát YouTube khi video đang mở (điều khoản YouTube): câu hỏi nằm **dưới** video, video thu nhỏ, tối thiểu cao 200px.
- Lỗi: mạng chặn, video gỡ hoặc tắt nhúng, khung phát không lên sau 12 giây đều ra màn có Thử lại, Mở trên YouTube, Làm câu hỏi không xem video (đọc ghi chú đoạn).
- Tiến độ dở ở `L.tv['<phần>:<hoạt động>']`, giữ theo **mã đoạn** (`sid`): sửa bài không làm lệch chỗ học viên đang xem; mã đoạn không dùng lại.
- YouTube cần mạng mở được `youtube.com` và `youtube-nocookie.com`; bản artifact trên claude.ai có thể chặn khung YouTube, thử trên GitHub Pages.

## Bài mẫu (450)

Sáu bài học đều đặt `free: '1'` (ô "Ai được học" ở trang soạn bài; `A.sesForAll`): ai cũng mở được, kể cả khách.

| Bài học | Demo gì |
|---|---|
| 1 | Phần 1: 7 câu, mỗi đáp án một đoạn giải thích riêng (có tiếng, 7 dạng hỏi). Phần 2: mười tình huống nghe Part 2, giải thích riêng bằng chữ |
| 2 | Mỗi dạng câu hỏi một câu mẫu: có trắc nghiệm kèm audio, lời thoại; kèm tranh |
| 3 | Phần 1: đúng hết về đích sớm (`@het`), sai thì học thêm đoạn từ video khác. Phần 2: 6 dạng hỏi còn lại giữa bài giảng (tn, lb, cat, seq, tb, lm). |
| 4 | Part 1 tả tranh: câu hỏi kèm tranh |
| 5 | Part 5 đại từ |
| 6 | Part 2 câu hỏi Who, What |

Bài học demo có tên bắt đầu bằng `Demo:`. Danh sách bài học ở trang chặng (`next/man/khoa-hoc/bai.tsx`, `laDemo`) tự gắn nhãn Demo, ghi "Bài học thật sẽ học: ..." lấy từ `A.SYLLABUS`, đếm riêng ở dòng đầu (chữ `sesDemoNote`, `sesDemoTag`, `sesDemoSub`). Có bài thật thì đổi tên bài học, nhãn tự mất. Bấm bài học chưa có bài thì mở trang "Bài học n sắp mở" (`A.views.lessonSoon`).

Tên bài, phần, dòng hướng dẫn ghi **đang demo tính năng gì** và cách thử, không ghi như bài học thật (anh dặn). Ba bài đầu gộp lại đủ mọi dạng trong `A.qt.LIST`, `PAGES`; câu hỏi giữa video đủ mọi dạng trong `A.qt.ASK` (13 dạng: Bài 1 phần 1 có 7, Bài 3 phần 2 có 6; `match`, `order` do `lesson.js` vẽ nên chỉ làm ở trang riêng). 8 dạng thêm theo OLMS nằm ở Bài 2 phần 5 (tvideo-test kiểm trên dữ liệu thật; các test luật chạy khác dùng dữ liệu cố định `scripts/fixtures/tvideo-mau.js`).

Chromium không giao diện không phát được mp4, muốn chụp ảnh thì đổi tạm sang webm.

## Bé giảng bài (anh: "thử cho bé làm giảng viên đi, video sinh động", 22/12/2026)

Ba bé Cam, Đào, Dâu giảng thay cho video kênh khác. Miệng khớp tiếng, đổi nét mặt theo câu đúng hay sai, chỉ vào chữ trên bảng đúng lúc đọc, có cảnh hai bé nói chuyện, phụ đề. Trung tâm có video thầy cô quay thì vào trang soạn bài học, thay ô Link video (YouTube hoặc mp4) và lấy lại mốc giờ; câu hỏi, nhánh giữ nguyên.

| Việc | Cách làm |
|---|---|
| Viết bài mới | thêm `scripts/be-giang/kich-ban/<tên>.txt` (cú pháp ở đầu `scripts/be-giang/dung.js`), mã đoạn trùng `segs[].id` của bài học |
| Xem thử vài khung | `node scripts/be-giang/dung.js <tên> --anh 5,20,40` (ảnh ở `/tmp/be-giang/<tên>/`) |
| Dựng video | `node scripts/be-giang/dung.js <tên>`: ra `assets/toeic/<video>.mp4` và tự ghi `from`, `to` vào file bài học |
| Tài liệu PDF | `node scripts/be-giang/tai-lieu.js` |
| Phần Nghe của đề | `python3 scripts/be-giang/de-nghe.py` |

- **Giọng, bản quyền:** bài giảng dùng Supertonic 3 (chạy trong máy qua sherpa-onnx, giấy phép OpenRAIL-M cho dùng thương mại), một giọng đọc được cả tiếng Việt lẫn tiếng Anh; phần Nghe của đề dùng Kokoro v1.0 (Apache 2.0). Tải mô hình từ GitHub Releases của `k2-fsa/sherpa-onnx` (mục `tts-models`, `asr-models`) và `thewh1teagle/kokoro-onnx`, đặt vào thư mục `$GIONG`; phông Plus Jakarta Sans ở `$LEXEND`.
- **Tự kiểm giọng:** `doc.py` đọc mỗi câu tới 5 lần, cho máy nghe lại và giữ bản khớp chữ nhất, in câu nào còn thấp. Máy chỉ bắt được đọc sai, thiếu chữ; độ tự nhiên vẫn nên có người nghe.
- Câu tiếng Anh đặt trong `[[ ]]`. Tránh từ lẻ một âm tiết đứng riêng ("hay", "an"), giọng đọc dễ lệch.
- Trên bảng mỗi lúc một ý; chữ tự chọn cỡ to nhất còn vừa, tranh tự chọn cỡ, chữ dài thì xuống dưới tranh. Nhiều chữ quá thì script báo lỗi, tách sang bảng khác.
- Tô màu: `{s:chỗ sai}` đỏ gạch ngang, `{d:chỗ đúng}` xanh lá, chỉ dùng hai màu này cho sai và đúng. Lời thoại bài nghe viết `= ?` để không lộ chữ.
- Đoạn rẽ nhánh phải nói về đúng câu học viên vừa trả lời trước, rồi mới tóm tắt. Nhánh trả lời đúng cũng nhắc lại cái bẫy, vì có người đoán trúng.
- Tên đoạn và lời ghi dưới video không được lộ đáp án (`tvideo-test.js` kiểm).
- Nhạc nền do script tự soạn, chỉ có trong lớp, tắt ở cảnh nghe.
- Máy chủ không cho tua (không trả 206) thì trình phát tự tải cả file rồi mới nhảy đoạn (`choTua`). Chạy thử trong máy dùng `python3 scripts/may-chu.py`, đã hỗ trợ tua.
- **Bỏ qua giữa bài giảng:** video dừng, app hỏi lại (`tvSkip*`). Bỏ qua thì phần đó chưa tính là xong, không có danh hiệu, màn cuối phần mời xem tiếp (`tvLeft*`).

## Đề thi thử (`mock-toeic-1`)

> Từ 28/12/2026 đề TOEIC ở Luyện tập, Thi thử **tạm khóa** (anh: "khóa tạm"). Mở lại: admin › Quy tắc học, ô `deTam`, bỏ chữ TOEIC.

- Đủ 7 phần, 200 câu (6, 25, 39, 30, 30, 16, 54), Nghe 45 phút, Đọc 75 phút; phần Đọc đánh số từ 101 (`secs[].start`). The Tutors tự soạn, không lấy câu có bản quyền. Part 3, 4 dài 102 đến 129 từ một đoạn, giải thích có dẫn câu gốc và nói rõ vì sao đáp án dễ nhầm lại sai. Đổi lời thoại thì thu lại đoạn đó: `python3 scripts/be-giang/de-nghe.py p3-12`.
- Mỗi đoạn nghe một lần. Nghe xong tự chờ (5 giây mỗi câu Part 1, 2; 8 giây mỗi câu ở bộ nghe nhiều câu) rồi phát đoạn kế, qua phần sau luôn; có Phát ngay, Tạm dừng, tắt được. File hỏng thì trả lại lượt nghe. Tải lại trang giữa lúc nghe thì bấm nghe tiếp từ chỗ dừng, không mất lượt (`D.cut` trong `mock-a2.js`, dùng cả cho đề APTIS có file nghe).
- Đáp án đúng tự chia đều cho A, B, C, D trong từng phần (`can` trong `mock-sets.js`); câu có số 1 ở cuối, câu nhìn bảng, câu toàn con số giữ nguyên thứ tự.
- File nghe Part 3, 4 đọc luôn từng câu hỏi như băng thi thật, chừa 8 giây sau mỗi câu, câu nhìn bảng 12 giây (`de-nghe.py`). Vì vậy hai phần này để `gap: 1`, hết file chỉ chờ thêm 3 giây.
- Part 1, 2 chỉ in A, B, C, D; nộp bài rồi mới hiện chữ (lấy từ `tr`).
- **Điểm ước lượng** (`scale: 1`): bảng `tsScaleL`, `tsScaleR` ở Chữ trên app, nội suy, hiện một khoảng (cộng trừ 25 điểm) và ghi rõ là ước lượng.
- Đề không gắn khóa (`course: ''`): nằm nhóm Dùng chung trong trang soạn, nhóm "Cho mọi mục tiêu" ở trang Thi thử. Khách làm được theo `guestMocks`.
- Thêm đề: chép `mock-toeic.js` thành file mới, đổi `id`, đường dẫn file nghe, thêm vào `src/thu-tu-ma.json`, chạy `de-nghe.py`.
- Kiểm: `node scripts/thi-toeic-test.js` (~20 giây; smoke-test tự gọi).

Thêm điểm chạm nhanh ở trang soạn: mở video, xem tới chỗ cần hỏi, bấm **Thêm điểm chạm ở đây** (`cut()` tách đoạn tại đó).

## Ẩn, mở lại cả kỳ thi TOEIC

**30/12/2026 anh cho ẩn TOEIC** khỏi mọi màn của khách, học viên, tài khoản demo, và khỏi web giới thiệu, vì bài còn đang làm. Chỉ ẩn, không xóa bài, đề, giá, mã. Anh nói "public lại" thì làm trọn mục **Mở lại** dưới đây trong một lần, không hỏi từng chỗ.

**Công tắc duy nhất:** admin › Kỳ thi › Thông tin kỳ thi › cột **Hiện trên app, trang bán** (`EXAMS.TOEIC.on`), rồi Lưu và Xuất bản. Mặc định trong mã: dòng `EXAMS.TOEIC` ở `src/js/data/toeic.js` (`on: false`). `dot` là đợt đổi mặc định: bản nháp, bản xuất bản cũ chưa có đợt này thì lấy mặc định mới một lần (`content.js`), sau đó anh chọn gì trong admin thì theo đó. Dùng được cho mọi kỳ thi.

| Ai | Thấy gì khi đang ẩn |
|---|---|
| Khách, dùng thử, học viên, tài khoản demo | Không thấy TOEIC ở đâu. Người đã có khóa TOEIC: khóa tạm không hiện, bài đã học còn nguyên, Hồ sơ ghi khóa đang tạm đóng (`expAn`). Hạn học vẫn chạy theo ngày: lúc mở lại, ai có gói thật thì bù bằng Cấp khóa |
| Đăng nhập app bằng tài khoản quản trị | Thấy đủ như cũ, mọi màn (`A.xemDu()`) |
| Trang quản trị, trình soạn, khung xem trước | Đủ như cũ |

- **Hàm:** `A.examOff(ex)` (đã tính người đang xem), `A.shownCourses()`; `A.examList()`, `A.findCourse()` đã tự lọc. Không lọc thẳng `A.COURSES`. Màn mới có liệt kê kỳ thi thì đi qua các hàm này.
- **Những chỗ đang theo công tắc, app:** Trang chủ khách, Tư vấn, Học phí, Học thử, Kiểm tra trình độ, Khóa học, trang khóa, màn học, Lộ trình, Tiến độ, Sổ câu sai, Luyện tập, Thi thử, giỏ hàng, thanh toán, Mua thêm, Hồ sơ, danh hiệu, Hỏi Mentor, Đăng ký thi, hộp chọn khóa của tài khoản demo, tour, Sổ tay (trang `video-toeic`, cả bản in `huong-dan/`), trợ lý bé (hỏi TOEIC thì trả lời app chưa có, `noExam`), link vào thẳng, tiêu đề và mô tả trang (`src/dia-chi.json`, `scripts/trang-tinh.js`).
- **Web:** `examsOff` trong `src/app-data.json`; danh sách chỗ ở repo web `docs/luong/trang-ban-hang.md` › Ẩn, mở lại một kỳ thi.
- **Máy chụp ảnh** mở app bằng phiên quản trị nên phải đặt `sessionStorage['itts-nhu-hv'] = '1'` để thấy như học viên (`scripts/guidebook/build.js`, các script của web).
- **Bài kiểm có vai học viên TOEIC** dùng `.hienThu()` của `scripts/chu-thuong.js` (đặt `window.ITTS_HIEN_THU`) để vẫn kiểm được phần TOEIC trong lúc ẩn. Mở lại thì để nguyên, không phải gỡ.
- Câu trả lời tư vấn đã lưu trên máy mà chọn TOEIC thì chuyển về VSTEP, mở lại không tự khôi phục (khách chọn lại vài câu).
- Suất tài trợ câu lạc bộ của khóa đang ẩn không mở được: thu hồi hoặc bật lại kỳ thi.
- Kiểm cả hai trạng thái: `node scripts/exam-off-test.js` (~1 phút, smoke-test tự gọi); web: `node scripts/kiem-tra-an.js`.

### Mở lại (anh nói "public lại")

1. Rà trước, báo anh chỗ còn thiếu: số bài TOEIC đã có ở từng chặng, bài còn chữ "Demo", giá TOEIC so với bảng giá hiện hành, các màn đã đổi thiết kế trong lúc ẩn (mở app bằng tài khoản quản trị là thấy đủ).
2. App: `EXAMS.TOEIC.on: true` ở `toeic.js` **và tăng `dot` lên 2**, để bản đã xuất bản không giữ trạng thái ẩn. Đề TOEIC còn khóa riêng ở `RULES.deTam` (admin › Quy tắc học): đủ đề thì bỏ chữ TOEIC ở đó. Đổi mặc định trong mã thì sửa luôn phần trông chờ trạng thái mặc định ở đầu `exam-off-test.js`.
3. `build.sh`, `kiem-nhanh.sh`, chụp lại ảnh Sổ tay (`node scripts/guidebook/build.js`), đẩy app.
4. Web: `node scripts/sync-from-app.js ../itts-appweb` (chụp cả ảnh TOEIC đã bỏ qua lúc ẩn), `node scripts/record-clips.js ../itts-appweb video-toeic-dien-thoai`, `npm run build` (tự dựng lại trang TOEIC, sitemap, gỡ chuyển hướng tạm; chữ chính sách có lại TOEIC nên đổi ngày hiệu lực trước khi dựng, để bản khách đã đồng ý không đổi chữ), `kiem-tra.js`, đẩy. Rồi ở app chạy `node scripts/chan-trang-chep.js`, `build.sh`: chân trang dự phòng của app chép từ web, lúc ẩn không có TOEIC. Video trang chủ và video TOEIC: `video.yml` tự quay lại trong đêm, muốn ngay thì bấm chạy.
5. Trang gom link, trang hướng dẫn test, fanpage: thêm lại TOEIC. Sửa lại bộ nhớ dự án (file ẩn hiện TOEIC), dòng này và dòng 2 của docs/04.
6. Bản Vercel của app chỉ đổi khi anh nói "đồng bộ".

## Danh sách kỳ thi, giá theo kỳ thi (dùng chung cho cả app)

- `A.examList()` (`data/toeic.js`): mọi kỳ thi trong `A.PATHS`, theo thứ tự `COURSE_MAP.examOrder`. Code mới dùng hàm này, **không viết cứng** `['VSTEP', 'APTIS']`. `A.examFormat(ex)`: bảng cấu trúc đề (`VSTEP_FORMAT`, `APTIS_FORMAT`, `TOEIC_FORMAT`).
- `A.EXAMS[ex].scored`: mục tiêu tính bằng điểm (450, 550...), không phải bậc. Ô mục tiêu ở Hồ sơ, Lộ trình lấy từ `A.targetField()`; mức đầu (450) cũng là một mục tiêu ở trang Khóa học.
- `A.testExams(A.PRACTICE | A.MOCKS)`: hàng tab ở Luyện tập (docs/02 mục 3) và Thi thử (mục 5). TOEIC có 4 đề Tổng hợp ở Luyện tập (`data/practice-mix.js`, docs/02 mục 3b), 1 đề thi thử (mục "Đề thi thử"). Kỳ thi nào chưa có đề thì hiện `A.testEmpty` (nói rõ vì sao trống).
- Giá riêng: trường `priceBy: { TOEIC: ... }` trong từng gói của `A.APP_PLANS`. Lấy gói qua `A.coursePlans(exam)`, `A.bundlePlans(exam)`, `A.planOf(id, exam)`, `A.planFor(P, exam)`; gói trả về là bản sao nên so bằng `id`. Early bird: kỳ thi có giá riêng được giảm cùng số tiền. Sửa ở admin › Bán hàng › Bảng giá.
- Nháp admin cũ thiếu TOEIC, `priceBy`: `A.contentFill` tự điền.
- Đăng ký thi (`views/examreg.js`) mới có VSTEP, APTIS (`docs/luong/dang-ky-thi.md`); TOEIC chưa nhận.
- `sessions-*.js` bị `chia-goi.js` tách sang gói tải sau: trang học đợi gói qua `A.goiCan` (`sessionsload.js`); luôn thử cả bản đã build.

## Dùng lại, không làm mới

Câu hỏi và chấm điểm: `A.qt` (`qt.js`). Icon, đầu trang, hộp thoại: `A.icon`, `A.pageHead`, `dialog.js`. Tiến độ: `store.js`. Quyền mở bài học, học thử: `A.sessionOpen`, `RULES.trialSes`. Tải sau nội dung: `sessionsload.js`.

## Docs và test

docs/10 (nguyên tắc hiển thị), docs/02 mục 1 và 5c, `url-test.js` khi thêm URL. Tính năng: docs/02 mục cuối. Web đọc theo: `luong/lien-ket-web.md`.

**Đếm câu của bài video:** `A.tvCount(q)` (util.js) là số lần dừng hỏi trên mạch chính, `A.qnOf` cộng cả câu bị nhảy qua khi bật Cho phép bấm nhanh. Khung bài học ghi `tvideo#10~` (`#` số câu, `~` có bấm nhanh, `scripts/chia-goi.js`).
