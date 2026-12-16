# Ghi chú tính năng

Mỗi tính năng ghi: **mô tả**, **file chính**, **dữ liệu** (lưu ở đâu), **giới hạn hiện tại**.
`S` là đối tượng tiến độ học trong `localStorage['itts-app-v1']` (xem `src/js/store.js`). Bảng đầy đủ các khóa lưu trữ ở [Mô tả vận hành › Cấu trúc dữ liệu](03-mo-ta-van-hanh.md#8-cấu-trúc-dữ-liệu-localstorage).

## Mục lục

**Học viên**
1. [Khóa học, buổi, phần](#1-khóa-học-buổi-phần)
2. [Flashcard và Sổ tay](#2-flashcard-và-sổ-tay)
3. [Luyện tập theo kỹ năng](#3-luyện-tập-theo-kỹ-năng)
4. [Luyện nhanh 5 phút và luyện theo dạng câu](#4-luyện-nhanh-5-phút-và-luyện-theo-dạng-câu)
5. [Thi thử](#5-thi-thử)
5b. [Bài Đọc và Nghe: đoạn liên quan, thanh số câu, đánh dấu](#5b-bài-đọc-và-nghe-đoạn-liên-quan-thanh-số-câu-đánh-dấu)
5c. [Question template theo tài liệu đặc tả](#5c-question-template-theo-tài-liệu-đặc-tả)
6. [Sổ câu sai](#6-sổ-câu-sai)
7. [Đồng hồ chống gian lận và màn chờ Bắt đầu / Hủy](#7-đồng-hồ-chống-gian-lận-và-màn-chờ-bắt-đầu--hủy)
8. [Nhận xét thời gian làm bài](#8-nhận-xét-thời-gian-làm-bài)
9. [Đo tốc độ học](#9-đo-tốc-độ-học)
10. [Lộ trình đến ngày thi](#10-lộ-trình-đến-ngày-thi)
11. [Tiến độ, streak, XP](#11-tiến-độ-streak-xp)
12. [Bạn đồng hành và bong bóng lời nhắn](#12-bạn-đồng-hành-và-bong-bóng-lời-nhắn)
13. [Module mua thêm](#13-module-mua-thêm)
14. [Hồ sơ, thời hạn, cửa hàng](#14-hồ-sơ-thời-hạn-cửa-hàng)
15. [Hỏi Mentor câu này (thay Hỏi giáo viên)](#15-hỏi-mentor-câu-này-thay-hỏi-giáo-viên)
15b. [Hỏi Mentor qua Zoom (hàng chờ)](#15b-hỏi-mentor-qua-zoom-hàng-chờ)
16. [Đăng ký thi](#16-đăng-ký-thi)
17. [Phản ánh](#17-phản-ánh)
18. [Lưu nháp](#18-lưu-nháp)
19. [Tốc độ audio](#19-tốc-độ-audio)
20. [Hệ thống URL](#20-hệ-thống-url)
21. [Nhắc tải lại khi có bản mới](#21-nhắc-tải-lại-khi-có-bản-mới)

**Quản trị**

22. [Trang quản trị](#22-trang-quản-trị)
23. [Trình soạn nội dung trực quan](#23-trình-soạn-nội-dung-trực-quan)
24. [Sửa trực tiếp tại giao diện](#24-sửa-trực-tiếp-tại-giao-diện)
25. [Xuất bản và sao lưu](#25-xuất-bản-và-sao-lưu)

---

## Học viên

### 1. Khóa học, buổi, phần
- **Mô tả:** Khóa chia theo kỳ thi (VSTEP, APTIS; khóa IELTS đã bỏ) và mục tiêu đầu ra. Mỗi buổi có 5 phần *Vocabulary · Noticing · Grammar · Practice · VSTEP*, cuối buổi có Đáp án có giải thích và Tự đánh giá. Mỗi trang đúng một tương tác (thẻ từ, lý thuyết + câu kiểm tra, lời thoại, trắc nghiệm, đúng/sai, gõ đáp án, ghép câu, nối cặp, Speaking có ghi âm, Writing đếm từ). Thẻ bài kiểu trò chơi: thanh tiến độ, combo, 5 tim, màn hết tim, màn danh hiệu.
- **Mở khóa (chỉ là gợi ý tiến độ):** mặc định phần sau mở khi phần trước đúng ≥ 90% số trang, buổi sau mở khi buổi trước đạt 90%. Học viên đã mua khóa có quyền mở bất kỳ buổi/phần nào:
  - Thẻ buổi chưa tới lượt ở trang khóa: nhãn bóng đèn "Gợi ý: học xong Buổi n trước" (không còn chữ "Cần đạt"), nút **Mở Buổi n** bên phải; bấm nút hoặc cả thẻ thì hiện hộp hỏi nhẹ (bé khuyên học buổi trước, 3 lựa chọn: Mở buổi này / Học buổi trước / Mở toàn bộ buổi và phần của khóa). Đồng ý thì mở buổi đó (lưu `S.openSes[id]`) và vào học luôn.
  - Trong trang học: bấm buổi/phần chưa tới lượt ở mục lục, hoặc nút "Mở phần tiếp" ở màn kết quả phần chưa đạt, cũng hỏi như trên. Buổi đã tự mở thì mọi phần trong buổi mở hết.
  - Nút gạt "Mở khóa toàn bộ" ở đầu mục lục trang học vẫn giữ (`S.unlockAll`), tắt đi thì các buổi đã tự mở vẫn mở.
  - Chữ trên nhãn, nút và hộp hỏi sửa ở admin › Quy tắc học (`RULES.skipBadge`, `skipBtn`, `skipTitle`, `skipAsk`, `skipOk`, `skipBack`, `skipAll`; `{s}` = buổi/phần định mở, `{prev}` = buổi/phần nên học trước, `{pct}` = mốc, `{be}` = tên bé). Bật Sửa trực tiếp trên app thì hộp hỏi có nút "Sửa lời nhắc này" mở ngay ngăn soạn tại Quy tắc học.
- **File chính:** `src/js/views/lesson.js`, `src/js/views/pages.js` (trang chủ, danh sách khóa, chi tiết khóa), dữ liệu `src/js/data/courses.js`, `vstep.js`, `roadmap.js`.
- **Dữ liệu:** `S.lessons[<mã buổi>]` (đáp án, phần, tim, combo, `done`; `notes` cũ đã chuyển sang câu hỏi Mentor), `S.lastLesson`.
- **Bài học mọi khóa:** khóa nào có buổi đã soạn (`COURSE_SESSIONS`) thì trang khóa hiện danh sách buổi, vào học từng phần như B1, có Sổ câu sai riêng (`#/khoa-hoc/<khóa>/so-cau-sai`). Khóa chưa mua chỉ hiện bài học khi xem trước trong trình soạn hoặc bật Sửa trực tiếp.
- **Nội dung mẫu:** VSTEP A2 đủ 24 buổi (`data/sessions-vstep-a2.js`), VSTEP B1 đủ 30 buổi (`data/sessions-vstep-b1.js` nối tiếp buổi 1–2 trong `vstep.js`), VSTEP B2 36 buổi, Luyện đề 12 buổi (`data/sessions-vstep-b2.js`, `sessions-vstep-ld.js`); APTIS A2 24 buổi, APTIS B1 24 buổi, B1 Fast Track 16 buổi, APTIS B2 24 buổi (`sessions-aptis-a2.js`, `sessions-aptis-b1.js`, `sessions-aptis-b1ft.js`, `sessions-aptis-b2.js`, lộ trình APTIS ở `syllabus-aptis.js`); nguồn, khuôn và danh sách cần giáo viên soát ở [06-noi-dung-mau-cac-khoa.md](06-noi-dung-mau-cac-khoa.md). Kiểm tra: `node scripts/check-sessions.js`.
- **Giới hạn:** quyền sở hữu khóa (`owned`) là dữ liệu mẫu; Viết/Nói tự chấm.

### 2. Flashcard và Sổ tay
- **Mô tả:** Thẻ từ lật xem nghĩa trong buổi; Sổ tay của buổi (Sổ từ vựng, Sổ ngữ pháp) mở dạng ngăn bên phải. Bộ sưu tập từ vựng theo topic, Sổ tay từ cá nhân.
- **File chính:** `src/js/views/notes.js`, `vtopics.js`, `tools.js`, hình `src/js/data/wordpics.js`, từ `src/js/data/vtopics.js`.
- **Dữ liệu:** `S.vocab` (từ đã thuộc), `S.notebook` (Sổ tay), `sessionStorage['itts-vocab']` (bộ lọc).
- **Giới hạn:** hình là emoji/SVG, chưa có ảnh; chưa có lặp lại ngắt quãng (SRS).

### 3. Luyện tập theo kỹ năng
- **Mô tả:** Đề rút gọn Đọc, Nghe, Viết, Nói (APTIS thêm **Core**: ngữ pháp, từ vựng); làm có bấm giờ hoặc không bấm giờ (`/khong-bam-gio`); Nghe nghe một lần khi bấm giờ (APTIS ghi chú được nghe tối đa 2 lần); Viết có tiêu chí và bài mẫu; Nói có đồng hồ chuẩn bị / nói và câu trả lời mẫu (trường `sample` của từng phần).
- **Chia theo kỳ thi và khóa:** hàng nút VSTEP / APTIS (mặc định theo kỳ thi của khóa đang học), rồi lọc kỹ năng; đề xếp thành nhóm theo khóa (trường `course`, thiếu thì suy theo kỳ thi + trình độ, giống trang soạn), khóa đang học lên đầu. Đề APTIS và VSTEP A2 không quy đổi bậc VSTEP, không tính vào thống kê dạng câu và Luyện nhanh (`A.isV35`).
- **Gọn trên điện thoại (16/12/2026):** ở bộ lọc Tất cả, mỗi khóa chỉ hiện vài đề đầu (điện thoại 3, máy tính 6), nút **Xem đủ N đề** / **Thu gọn** như danh sách buổi ở trang khóa học. Lọc theo một kỹ năng thì hiện hết.
- **Hiện có:** VSTEP B1 15 đề, B2 6, Luyện đề 8, A2 7; APTIS A2 10, B1 11, B2 11 (khóa B1 Fast Track dùng chung bộ B1). Đường dẫn Core: `#/luyen-tap/core/<mã đề>`.
- **File chính:** `src/js/views/practice.js`, dữ liệu `src/js/data/practice.js`, `practice2.js`, `extra.js`, `practice-aptis.js` (APTIS + VSTEP A2).
- **Dữ liệu:** bài làm dở `localStorage['itts-exam-<mã đề>']` (thêm `-l` khi không bấm giờ), lựa chọn bấm giờ `itts-timer-per`, kết quả `S.tests` (50 bài gần nhất).
- **Giới hạn:** chấm Viết/Nói chưa có giáo viên hoặc AI.

### 4. Luyện nhanh 5 phút và luyện theo dạng câu
- **Mô tả:** Ngân hàng câu Đọc/Nghe gắn dạng câu (ý chính, chi tiết, suy luận…), thống kê điểm yếu theo dạng, tô sáng chỗ chứa đáp án; Luyện nhanh 5 phút mỗi ngày và luyện riêng từng dạng.
- **File chính:** `src/js/views/qbank.js` (`A.QTYPES`).
- **Dữ liệu:** `S.qstat`, `S.qseen`, `S.daily`, `S.pvocab`.

### 5. Thi thử
- **Mô tả:** VSTEP bậc 3–5 đủ 4 kỹ năng, đồng hồ từng phần, Nghe một lần, nộp bài, quy đổi điểm, giữ bài khi F5. Đề dạng nhiều phần (`secs`): A2 (Đọc, Nghe nghe 2 lần, Viết 3 phần) và APTIS A2, B1, B2 (Core → Đọc → Nghe → Viết → Nói). Phần Nói của đề APTIS: dạng phần `speak`, học viên tự nói theo đồng hồ chuẩn bị / nói, câu mẫu hiện sau khi nộp, không chấm. Phần có `fixed: true` giữ nguyên thứ tự phương án (Man / Woman / Both, tên người).
- **Chia theo kỳ thi và khóa:** như Luyện tập. Đề 1 thuộc VSTEP B1, đề 2 VSTEP B2, đề 3–4 Luyện đề, đề 5 VSTEP A2, đề 6–8 APTIS A2, B1, B2. Bảng cấu trúc đề đổi theo kỳ thi (`A.VSTEP_FORMAT`, `A.APTIS_FORMAT`).
- **File chính:** `src/js/views/mock.js`, `mock-a2.js`, dữ liệu `src/js/data/mock1–5.js`, `mock-aptis.js`.
- **Dữ liệu:** `localStorage['itts-mock-<mã đề>']` (bài làm + đồng hồ), kết quả `S.tests`.
- **Giới hạn:** điểm Viết/Nói tự đánh giá; giờ thi tính trên máy học viên.

### 5b. Bài Đọc và Nghe: đoạn liên quan, thanh số câu, đánh dấu
- **Mô tả:** dùng chung cho Luyện tập (Đọc, Nghe), Thi thử (B1–C1 và A2) và trang Đọc trong buổi học; giữ đúng bố cục đề thật (bài đọc trái, câu hỏi phải).
  - **Đoạn liên quan sáng lên:** bấm (hoặc chọn phương án) ở một câu thì đoạn văn chứa đáp án được tô nền vàng, cột bài đọc tự cuộn tới; câu đang chọn có viền. Mỗi câu có nút nhỏ "Đoạn 2" / "Cả bài". **Chỉ bật khi làm không bấm giờ, khi xem lại sau nộp bài, và trong buổi học**; làm có bộ đếm và đang thi thử thì tắt hẳn (không có nút, không tô).
  - **Bài nghe:** sau khi trả lời (không bấm giờ) hoặc khi xem lại thi thử, lời thoại hiện ra với câu chứa đáp án được tô; bấm câu hỏi thì chỗ tô của câu đó đậm lên.
  - **Thanh số câu 1..N** dính trên cột câu hỏi: ô xanh = đã làm, ô trắng = chưa làm, viền cam = đánh dấu, gạch dưới = phần đang mở; có chú thích đếm từng loại. Sau khi nộp: xanh đúng, đỏ sai, nét đứt bỏ trống. Bấm số thì nhảy tới câu (thi thử: chuyển đúng bài / phần rồi nhảy).
  - **Đánh dấu** (biểu tượng dấu trang, khác nút Phản ánh): đánh dấu câu muốn xem lại trước khi nộp, lưu cùng bài làm dở.
  - **Điện thoại (≤ 900px):** hai tab "Bài đọc / Câu hỏi" dính dưới thanh đầu bài, tab Câu hỏi có số câu đã làm; nút "Đoạn 2" chuyển sang tab Bài đọc và cuộn tới đoạn đó. Trang Đọc trong buổi học không chia tab (mỗi trang một câu).
  - **Kết quả:** bé đồng hành (Cam / Đào / Dâu theo lựa chọn) nhận xét theo tỉ lệ đúng, nhắc câu bỏ trống và dạng câu (hoặc phần đề) sai nhiều nhất; mỗi câu có lời giải bé nói; Luyện tập có bộ lọc "Câu sai, bỏ trống".
- **Dữ liệu nội dung:** trường `para` (đoạn liên quan) của câu Đọc, xem [quy ước nhập](05-quy-trinh-nhap-tai-lieu.md#trường-đoạn-liên-quan-para). Không có `para` thì app tự nhận: câu hỏi ghi "paragraph 2 / the last paragraph", câu hỏi về cả bài (mainly about, best title…), giải thích ghi "đoạn 2 / đoạn cuối", hoặc câu trích “…” trong giải thích nằm nguyên văn trong bài. Hiện 283/283 câu Đọc có bài nhiều đoạn đã nhận được đoạn (6 câu ghi `para` tay). Kiểm tra: `node scripts/para-coverage.js --list`.
- **File chính:** `src/js/rl.js` (dùng chung: `A.rl.paras/guess`, `passage`, `nav`, `tabs`, `flagBtn`, `say`, `explain`), gắn vào `views/practice.js`, `views/mock.js`, `views/mock-a2.js`, `views/lesson.js`; CSS cuối `src/css/app.css` (mục "Đọc – Nghe sinh động").
- **Lưu trên máy:** đánh dấu nằm trong bài làm dở (`fl` trong `itts-exam-*` và `itts-mock-*`). Trạng thái câu đang chọn / tab chỉ trong phiên.
- **Giới hạn:** câu Nghe chưa gắn mốc thời gian audio (khi có file audio thật nên tô theo đúng đoạn đang phát). Bài điền từ (cloze), nối thông báo, điền form của đề A2 không có đoạn liên quan.

### 5c. Question template theo tài liệu đặc tả

12 Question template theo "Tài liệu Đặc tả Dạng bài tập cho IT" (12/2026), dùng chung một mã nguồn `src/js/qt.js`:

- **Giai đoạn 1:** Trắc nghiệm (MULTIPLE_CHOICE), Chọn nhiều đáp án (MULTI_SELECT), Đúng / Sai (TRUE_FALSE), Điền vào chỗ trống (FILL_BLANK, gõ hoặc bấm ô chữ khi có từ gây nhiễu), Nối cặp (MATCHING), Sắp xếp câu (REORDER, có ô gây nhiễu), Tự luận ngắn (OPEN_ENDED, đáp án chuẩn + đáp án phụ).
- **Giai đoạn 2:** Bài đọc / nghe (PASSAGE: bài mẹ + câu con, bấm câu thì đoạn liên quan sáng lên, thanh số câu, tab Bài đọc / Câu hỏi trên điện thoại), Chọn từ thả xuống (DROPDOWN), Chạm chọn từ (HOT_TEXT), Phân loại (CATEGORIZE, bấm thẻ rồi bấm nhóm), Đọc to (AUDIO_RESPONSE, nghe mẫu, thu âm, app nhận giọng nói và chấm theo câu chuẩn).
- Dùng được ở **buổi học** (mọi template) và **Luyện tập** (TRUE_FALSE, MULTI_SELECT, FILL_BLANK, DROPDOWN, OPEN_ENDED, HOT_TEXT xen giữa câu trắc nghiệm; chế độ không bấm giờ có nút Kiểm tra từng câu). Thi thử giữ dạng đề thật.
- Mọi câu có giải thích (explanation) hiện sau khi trả lời; câu sai vào Sổ câu sai với câu trả lời của học viên. Bài đọc / nghe tính đúng khi đúng hết câu con, XP theo số câu con đúng.
- Trình soạn: ô **Question template** (chia nhóm Giai đoạn 1, Giai đoạn 2, Trang học), menu "+ Thêm" theo nhóm, form riêng từng template, xem trước ngay, nút nghe thử giọng máy (TTS), **Nhập nhiều câu** từ Word / Excel / CSV / JSON với **file mẫu CSV**. Từ ngữ cho người soạn dùng "Question template" và "câu"; học viên thấy tên tiếng Việt.
- Nội dung cũ tự chuyển khi nạp (Gõ đáp án → Điền vào chỗ trống hoặc Tự luận ngắn, trắc nghiệm Đúng/Sai → TRUE_FALSE). Định dạng chi tiết: docs/05, mục Question template.

### 6. Sổ câu sai
- **Mô tả:** Ba sổ riêng: buổi học (theo khóa), Luyện tập, Thi thử. Lọc theo buổi/kỹ năng/trạng thái; nút Sửa câu sai, Làm lại câu này, Đã hiểu, Hỏi Mentor câu này. Làm lại đúng thì sang Đã xong.
- **File chính:** `src/js/views/mistakes.js` (buổi học, đọc từ `S.lessons`), `src/js/views/wbook.js` (Luyện tập, Thi thử).
- **Dữ liệu:** buổi học trong `S.lessons`; Luyện tập `S.pwrong`; Thi thử `S.mwrong` (mỗi câu lưu bản chụp đề, phương án, đáp án, giải thích). Bộ lọc ở `sessionStorage` (`itts-mk`, `itts-wb-p|m`).
- **Giới hạn:** Viết, Nói, Flashcard không vào sổ (tự chấm).

### 7. Đồng hồ chống gian lận và màn chờ Bắt đầu / Hủy
- **Mô tả:** Mọi bài có giờ mở bằng màn chờ (luật làm bài, nút **Hủy** và **Bắt đầu**); đồng hồ chỉ chạy sau khi bấm Bắt đầu. Đồng hồ lưu **hạn chót** chứ không lưu thời gian còn lại, nên F5 hay thoát ra vào lại không reset giờ. Đo thời gian trôi bằng `performance.now`, phát hiện lùi giờ máy, dữ liệu đồng hồ có chữ ký để phát hiện sửa tay, đếm số lần và thời gian rời trang. Kết quả hiện dòng "Ghi nhận khi làm bài".
- **File chính:** `src/js/examclock.js` (`A.clk`), dùng trong `practice.js`, `mock.js`, `mock-a2.js`, `qbank.js`.
- **Dữ liệu:** nằm trong bản ghi bài làm (`itts-exam-*`, `itts-mock-*`).
- **Giới hạn:** chạy hoàn toàn trên máy học viên nên chỉ phát hiện và ghi nhận, không chặn tuyệt đối. Cần giờ phía máy chủ (xem tài liệu 4).

### 8. Nhận xét thời gian làm bài
- **Mô tả:** Ghi thời gian từng câu khi làm có bộ đếm; màn kết quả chỉ ra câu tốn thời gian, câu làm vội rồi sai, câu đổi đáp án đúng thành sai, kèm lời khuyên chiến thuật.
- **File chính:** `src/js/timing.js` (dựa trên số giây còn lại của `A.clk`).
- **Dữ liệu:** đi kèm bài làm, không có khóa riêng.

### 9. Đo tốc độ học
- **Mô tả:** Đo ngầm thời gian học viên thật sự thao tác trên mỗi trang bài học và mỗi câu Luyện nhanh / Luyện dạng, để gợi ý phù hợp. Học viên **không** thấy đồng hồ hay số giây, chỉ nhận gợi ý bằng lời.
  - **Cách đo:** chỉ cộng khoảng giữa hai thao tác (bấm, gõ, cuộn, rê chuột, đang phát audio / ghi âm). Rời tab, thu nhỏ: dừng. Đứng yên quá ngưỡng (2 lần thời gian dự kiến, trong 90–300 giây): lần đo bị loại. Tải lại trang hoặc quay lại cùng trang trong 30 phút: cộng tiếp. Mỗi trang ghi `t` (tới lúc trả lời) và `d` (tổng thời gian ở trang, kể cả đọc giải thích). Lần làm lại (đã thấy đáp án) không tính vào thống kê.
  - **Mốc so sánh:** thời gian dự kiến ước theo độ dài nội dung (`A.pace.est`: số từ cần đọc, độ dài audio, số thẻ, số cặp, số từ phải viết) và trung vị nhịp của chính học viên.
  - **Ngưỡng kết luận:** ≥ 15 lần đo hợp lệ mới tính nhịp chung; ≥ 5 lần cùng dạng mới nói về dạng đó; ≥ 3 phần học đo đủ (≥ 80% số trang) mới chỉnh lộ trình.
  - **Dùng vào:** (1) Lộ trình: thời lượng buổi học nhân hệ số = trung vị (thời gian thật của phần / thời lượng chuẩn của phần), giới hạn 0,7–1,6, làm tròn 5 phút. (2) Bong bóng bé nhắc `rush` khi 3/6 câu gần nhất làm dưới 1/3 thời gian dự kiến mà sai (tối đa 1 lần / 15 phút). (3) `slowWrong` / `slowOk` khi một dạng chậm hơn 1,6 lần nhịp chung (và hơn 1,3 lần dự kiến), tùy còn sai nhiều (< 70% đúng) hay không; mỗi dạng tối đa 1 lần / 3 ngày; không đè lời nhắc khác vừa hiện. (4) Thẻ "Nhịp học của bạn" ở trang Tiến độ. (5) Admin › Việc cần xử lý › Câu học viên hay vấp (`#/noi-dung-can-xem-lai`, link cũ `#/toc-do-hoc` vẫn mở được; trước đây tên là “Tốc độ học”): dành cho người soạn nội dung, liệt kê hoạt động học viên làm lâu bất thường hoặc hay sai, kèm nhận xét bằng lời (Lâu và hay sai, Hay sai, Hay làm vội, Lâu hơn dự kiến) và gợi ý nên sửa gì, nút Sửa nội dung mở đúng hoạt động. Chưa đủ 15 lượt làm thật (bản demo không có máy chủ) thì trang hiện **số liệu mẫu** có nhãn rõ, sinh từ các hoạt động thật của 3 buổi đầu và đề luyện tập (`paceSample()` trong `src/admin/admin.js`). Cách tính và ngưỡng nằm trong mục thu gọn “Cách tính số liệu (dành cho kỹ thuật)”. `A.pace.stats(list)` nhận danh sách mẫu tùy chọn.
- **File chính:** `src/js/pace.js` (`A.pace`); gắn vào `views/lesson.js`, `views/qbank.js` (Luyện nhanh / Luyện dạng), `views/plan.js`, `views/pages.js` (Tiến độ), `bubble.js` (câu `rush`, `slowWrong`, `slowOk`), `src/admin/admin.js` (`paceReport`). Kiểm thử: `scripts/pace-test.js`.
- **Dữ liệu:** `S.pace.s` (tối đa 500 mẫu `{ k, kd, sk, t, e, ok, at, d?, x?, dx?, rd?, rl? }`), `S.pace.nudge` (lần nhắc gần nhất), `sessionStorage itts-pace-cur` (phần đang đo, để cộng tiếp khi tải lại).
- **Giới hạn:** chưa đo đề Luyện tập có bộ đếm và Thi thử (đã có Nhận xét thời gian riêng), chưa đo module. Số liệu chỉ trên một máy; admin chỉ thấy số liệu của trình duyệt đang mở (admin chạy riêng không thấy). Mốc dự kiến là ước tính, cần dữ liệu nhiều học viên để hiệu chỉnh.

### 10. Lộ trình đến ngày thi
- **Mô tả:** Từ ngày thi, mục tiêu, số phút mỗi ngày và các ngày học trong tuần, chia việc còn lại (buổi học, đề luyện theo kỹ năng yếu, thi thử, Luyện nhanh) ra từng ngày. Việc hôm nay chốt lúc mở app trong ngày; việc chưa xong dồn sang ngày sau.
- **File chính:** `src/js/views/plan.js` (URL `#/lo-trinh`).
- **Dữ liệu:** `S.plan` (`mins`, `wd`, `tasks`, `tick`…), `S.profile.examDate`, `S.profile.target`.
- **Nhà tiên tri (13/12/2026):** hàng dưới thẻ Việc hôm nay ở Trang chủ, ô tỷ lệ cùng kiểu và thẳng cột với ô đếm ngày thi. Bé đang chọn (theo tên học viên đặt) đoán **tỷ lệ đậu bậc mục tiêu** kèm câu thoại theo mức, mục "Dựa vào gì?" mở ra từng yếu tố (thanh, % đạt, phần trăm tính vào tổng, câu giải thích). `A.passOdds()` trong `plan.js`:
  - **Điểm làm đề** (mặc định 55%): trung bình các bài VSTEP có chấm điểm gần nhất (`RULES.odds.recent`, mặc định 6; thi thử tính gấp đôi; bỏ APTIS và đề A2) so với mốc của bậc mục tiêu trong bảng **Quy đổi điểm VSTEP** (admin). Đúng mốc = 50%, hơn 1 điểm ≈ 80%, kém 1 điểm ≈ 20% (logistic, độ dốc 0,72).
  - **Tiến độ khóa** (20%): số buổi đã xong / tổng buổi khóa chính. **Học đều theo lịch** (10%): ngày có học / ngày học theo lịch (Lộ trình) trong 14 ngày qua. **Lộ trình kịp** (15%): phần việc còn lại xếp kịp trước ngày thi / tổng việc còn lại.
  - Kết quả làm tròn, giới hạn 1–99% (không bao giờ hứa 100%). Chưa đủ `RULES.odds.minTests` bài (mặc định 2) thì hiện "?" + câu `oddsWait`, nói rõ cần làm thêm mấy bài và nút Làm đề luyện; không đưa số.
  - Câu thoại: `BUDDIES.*.lines.odds0`…`odds3` (theo mốc `lv1`/`lv2`/`lv3` = 40/70/90%), `oddsWait`; `{n}` = tỷ lệ (hoặc số bài cần thêm). Biểu cảm bé: sad / think / ok / win theo mức. Câu đổi mỗi ngày.
  - Admin: câu thoại ở Trải nghiệm học viên › Bạn đồng hành; trọng số, số bài tối thiểu, các mốc ở Cài đặt › Quy tắc học & điểm XP › Nhà tiên tri. Bản nháp / bản xuất bản cũ thiếu nhóm mới thì tự lấy từ code (`A.contentFill` trong `content.js`).
  - Tour: bước `odds` ngay sau bước Việc hôm nay.

### 11. Tiến độ, streak, XP
- **Trang Tiến độ (sắp lại 16/12/2026 theo yêu cầu của anh):** xếp theo điều học viên cần biết nhất. (1) **Tổng quan**: Nhà tiên tri tỷ lệ đậu (dùng lại `A.oddsBlock` của Trang chủ), % hoàn thành khóa, thi thử gần nhất, điểm luyện tập trung bình kèm số đề, chuỗi ngày học; chọn khóa ở góc phải tiêu đề khi sở hữu nhiều khóa. (2) **Cần luyện thêm**: Điểm mạnh, yếu theo dạng câu (kèm dòng Nên luyện thêm) cạnh Kỹ năng trong bài học của khóa. (3) **Thói quen học**: XP 7 ngày (dòng Hôm nay x/y · tổng XP bấm ra bảng XP) cạnh Nhịp học. (4) **Lịch sử luyện tập & thi thử** (10 bài gần nhất). Máy tính các khối đôi nằm cạnh nhau, điện thoại xếp dọc. Bỏ ô "Dạng câu cần luyện" vì trùng dòng Nên luyện thêm. Trang cao 2272→1734px (máy tính), 3498→2727px (điện thoại).
- **Mô tả:** Trang Tiến độ theo khóa; lịch chuỗi ngày học (bấm ô 🔥) có khiên giữ chuỗi; bảng XP (bấm ô tia sét): vòng mục tiêu hôm nay, cột 7 ngày, cách kiếm điểm.
- **Cách cộng XP:** theo từng câu đúng trong buổi, +20 khi xong buổi, Luyện nhanh +5/+1, thi thử theo số câu đúng +40, module theo kết quả (`store.addXP`).
- **File chính:** `src/js/store.js`, `streak.js`, `xp.js`, `views/pages.js`.
- **Dữ liệu:** `S.xp`, `S.activity` (XP theo ngày), `S.streakShield`, `S.profile.dailyGoal`.
- **Giới hạn:** XP và streak tính trên máy, sửa được bằng công cụ trình duyệt.

### 12. Bạn đồng hành và bong bóng lời nhắn
- **Mô tả:** Ba bé (Bé Cam nhây, Bé Đào ngọt ngào, Bé Dâu đanh đá), mỗi bé có biểu cảm SVG và câu thoại riêng, đổi được tên. Bong bóng góc phải chọn câu theo sự kiện, tình trạng, trang đang mở, giờ trong ngày, không lặp câu vừa hiện. Nút nổi "Cần Tutor? nhắn mình nha!".
- **File chính:** `src/js/buddy.js`, `bubble.js`, `tutor.js`; nội dung `A.BUDDIES`, `A.BUBBLES`.
- **Dữ liệu:** `S.buddy`, `S.buddyNames`, `S.tutorMsgs`, `itts-tutor-bubble`, `itts-tutor-draft`, `itts-bub-recent`, `sessionStorage itts-bub-ev|itts-bub-once`.
- **Chọn bé (13/12/2026):** Trang chủ gộp phần Bạn đồng hành vào khung chào: bé lớn kèm lời thoại, dưới là thanh chọn 3 bé (dùng lại thanh chọn dạng viên `.sh-seg` của cửa hàng), có link Xem phong cách từng bé. Trong bài học và Luyện gõ, thanh chọn bé gọn một dòng (điện thoại ẩn chữ phong cách).
- **Phong cách bé cho toàn trang (13/12/2026):** chọn bé nào thì màu nhấn của app đổi theo bé đó: nút chính, mục menu và tab đang chọn, liên kết, ô số ngày đến kỳ thi, thanh buổi học đang mở, viền focus; khung chào Trang chủ có nền nhạt và họa tiết riêng (Cam: lát cam, Đào: tim, Dâu: hạt dâu). Giữ nguyên: màu đúng/sai, giá và nút mua, logo, nhãn loại phần. Hồ sơ > Giao diện > Màu nhấn: "Theo bé đồng hành" (mặc định) hoặc "Đỏ The Tutors". Mọi cặp màu đạt tương phản AA cả chế độ sáng và tối.
- **Màu nhấn sửa ở admin (13/12/2026):** Trải nghiệm học viên > Bạn đồng hành > từng bé có ô "Màu nhấn toàn trang" (trống thì dùng Màu chính). App tự tính cả bộ màu từ 1 màu (`A.accentSet` trong `buddy.js`): nền nút chính, bóng nút, nền nhạt mục đang chọn, chữ trên nền nhạt, chữ ở chế độ tối; màu nào chưa đủ tương phản AA thì tự làm đậm hoặc sáng hơn. Ô xem trước trong admin hiện nút, nhãn, chữ chế độ tối, tỉ lệ tương phản và báo khi màu gốc bị chỉnh. Bật "Xem trước bản nháp" hoặc Sửa trực tiếp tại giao diện (trang Hồ sơ > Bạn đồng hành) để thấy ngay trên app.
- **Giới hạn:** tin nhắn Tutor chưa gửi đi đâu. Họa tiết khung chào (lát cam, tim, hạt dâu) vẫn viết trong CSS theo mã bé; bé mới thêm sẽ không có họa tiết nhưng vẫn có màu nhấn riêng.

### 13. Module mua thêm
- **Mô tả:** Bộ sưu tập từ vựng, Luyện gõ nhanh, Nghe chép chính tả, Nhìn tranh gõ từ, Shadowing (ghi âm nói theo), Câu mẫu Writing. Mỗi module có vài bài dùng thử, còn lại khóa.
- **File chính:** `src/js/views/modules.js`, `modules2.js`, `tools.js`, `vtopics.js`.
- **Dữ liệu:** `S.modules` (đã mua), `S.copyBest`, `S.copyHist`, `S.picBest`, `S.shadowBest`, `S.phraseBest`; `sessionStorage itts-write-lv`.

- **Thời lượng khóa (cập nhật 11/12):** app là tự học nên không ghi kiểu lớp học (2 giờ/buổi, 3 buổi/tuần, tuần 1, 2…). Thẻ và trang khóa ghi "X buổi · khoảng N phút/buổi", N = trung bình `mins` các buổi đã soạn của khóa (`A.lessonMins`, chưa có buổi nào thì 45 phút). Lộ trình buổi trên trang khóa chia **chặng theo mốc kiểm tra thật** trong `A.SYLLABUS`: mỗi chặng kết thúc ở buổi loại `test` (kiểm tra, Mini Test, Mock) cùng các buổi chữa/ôn liền sau; tiêu đề "Chặng n · Buổi a–b" và "Mốc cuối chặng: …". Khóa chỉ có 1 chặng (Luyện đề) thì không chia. Đã bỏ `mins: 120` trong `COURSES` và `hours`, `weeks` trong `COURSE_INFO`.

### 14. Hồ sơ, thời hạn, cửa hàng
- **Mô tả:** Thẻ "Thời hạn của bạn" (từng khóa lẻ, mỗi Trọn bộ một ô, Mentor không giới hạn, Mentor theo buổi, Module); cửa hàng 3 tab Gói app / Mentor / Module. Khóa lẻ có hạn riêng, Trọn bộ một hạn chung; gia hạn cộng đúng số tháng vào khóa lẻ hoặc cả Trọn bộ được chọn. Mentor và Module không cộng tháng.
- **Bảng giá (anh chốt 15/12/2026, Google Sheet "ITTs App - Bảng sản phẩm, giá và chính sách bán"):** xem mục [Cách bán mới](#cách-bán-mới-khóa-lẻ-trọn-bộ-nâng-cấp-trả-chênh-lệch-15122026) cuối file.

  | Sản phẩm | Giá | Ghi chú |
  |---|---|---|
  | Khóa lẻ 6 tháng (pkg01) | 490.000đ | 1 khóa, hạn riêng; cũng là giá gia hạn 6 tháng (khóa lẻ hoặc cả Trọn bộ) |
  | Khóa lẻ 12 tháng (pkg02) | 790.000đ | như trên, 12 tháng |
  | Trọn bộ VSTEP / APTIS (full) | 1.290.000đ, 12 tháng | cả 4 khóa của kỳ thi, một hạn chung; tặng 1 buổi Mentor định hướng + 1 module tự chọn |
  | Trọn bộ + Mentor 3 tháng (fullm) | 1.990.000đ | thay Combo Toàn diện 1.690.000đ; Mentor bắt đầu khi học viên bấm |
  | Mentor không giới hạn 1 / 3 tháng | 500.000đ / 1.350.000đ | hỏi bài, chữa bài ngắn; mua riêng tính từ ngày mua |
  | Mentor buổi lẻ / 5 buổi | 120.000đ / 540.000đ | dùng trong 6 tháng (chưa kiểm hạn trong app) |
  | Chấm Mock test 1-1 (10 bài) | 2.000.000đ | chấm full đề Viết, Nói |
  | Module | 300.000đ/module, từ 2 module giảm 10%, cả 6 module 790.000đ | sở hữu vĩnh viễn, mở khi còn ≥1 khóa còn hạn |

  Đã bỏ: Combo Toàn diện (pkg05), ưu đãi giảm 50% khi mua khóa thêm.
- **File chính:** `src/js/account.js` (giá: `A.APP_PLANS`, `A.MENTOR`, `A.MENTOR_MONTHLY`), `views/modules.js` (`A.MODULE_PRICE`), `data/courses.js` (`A.coursePlans`), `views/pages.js` (`A.planPrice`). Sửa giá trong admin: Gói & giá.
- **Dữ liệu:** `S.account`, `S.mentor`, `S.modules`, `S.profile`.
- **Giới hạn:** **không có thanh toán thật** (xem mục 14b); B1, B2 của tài khoản mẫu là dữ liệu sinh sẵn.

### 14b. Thanh toán, giỏ hàng, mã giới thiệu, lịch sử mua (11/12)
- **Mô tả:** Mọi nút mua dẫn về trang thanh toán riêng (không nhắn Tutor nữa): "Mua ngay" trên thẻ khóa và trang khóa, "Mua khóa" khi xem trước khóa, bảng Mua thêm (gia hạn, Mentor, Module), popup Module, gợi ý Mentor, Mua gói chấm bài.
- **Thanh toán gọn một màn hình** (anh dặn: mobile rắc rối là người ta bỏ): gói của từng khóa (6 tháng chọn sẵn), mục "Thêm Mentor hoặc chấm bài" thu gọn, **Người mua** một dòng "Mua bằng tài khoản…" có nút Sửa, ô **Mã giới thiệu**, phương thức (Chuyển khoản VietQR, MoMo, ZaloPay, VNPay) dạng 4 ô, và **một nút "Thanh toán"**; trên mobile nút và tổng tiền dính đáy màn hình, linh vật ẩn để không che nút. Bấm Thanh toán sang màn QR (QR **minh họa**, số tiền, nội dung chuyển khoản `TT <mã>`, nút chép, giữ đơn 15 phút, nút "Tôi đã thanh toán (mô phỏng)"), rồi biên nhận. Mua 1 khóa: Mua ngay › Thanh toán › Tôi đã thanh toán = 3 lần bấm.
- **Người mua = tài khoản:** họ tên, điện thoại, email lấy từ Hồ sơ (mục Thông tin học tập có thêm 3 ô này). Sửa ở trang thanh toán là sửa luôn Hồ sơ. App chưa có đăng nhập (xem 04 mục 2), nên bản demo có sẵn một tài khoản mẫu (Nguyễn Minh Anh) trên mỗi máy.
- **Giỏ hàng:** nút giỏ cạnh "Mua ngay" ở thẻ khóa (đã thêm thì thành "Trong giỏ"), nút "Thêm vào giỏ" ở trang khóa; biểu tượng giỏ có số lượng trên thanh trên cùng; trang `#/gio-hang` đổi gói từng khóa, bỏ khóa, "Chọn thêm khóa", "Thanh toán" cả giỏ một đơn. Mua xong, khóa đã mua tự ra khỏi giỏ.
- **Mã giới thiệu:** không phân biệt hoa thường, áp cho cả đơn. Mã **`ITTs`** giảm 100%: đơn về 0đ, bỏ màn QR, nút thành "Xác nhận đơn 0đ". Tạo, sửa, tắt mã trong admin **Bán hàng › Mã giới thiệu** (`A.PROMOS`: giảm %, giảm thêm số tiền, hạn dùng, bật/tắt).
- **Hoàn tất:** mở khóa (`owned`), cộng hạn đúng quy tắc mục 14 (còn hạn thì cộng thêm, hết hạn thì tính từ hôm nay), Mentor/Module như mua thật; biên nhận `#/thanh-toan/don-hang/<mã đơn>`.
- **Lịch sử mua (Hồ sơ):** nhóm theo đơn (ngày, mã đơn, số mục, tổng), từng dòng là một khóa/gói: Sản phẩm, Gói, Đã trả, Mã giới thiệu, Hạn dùng, Trạng thái. Gói có sẵn của tài khoản mẫu ghi "Tài khoản mẫu".
- **URL:** `#/thanh-toan/<mã khóa>`, `#/thanh-toan` (giỏ, Mentor, Module; đơn chọn sẵn qua `sessionStorage itts-checkout`), `#/gio-hang`, `#/thanh-toan/don-hang/<mã đơn>`.
- **File chính:** `src/js/views/checkout.js` (`A.checkout`, `A.cart`, `A.orderCalc`, `A.findPromo`, `A.orderHistory`, nút `data-checkout`, `data-addcart`), `account.js` (`A.PROMOS`), `pages.js`, `app.js` (biểu tượng giỏ), `views/modules.js`.
- **Dữ liệu:** `S.orders`, `S.cart`, `S.ownedCourses`, `S.buyer`, `S.gradePacks`, `S.profile.fullName/phone/email`; thêm vào `S.account.items`, `S.mentor`, `S.modules`.
- **Giới hạn:** không có cổng thanh toán, không có máy chủ xác nhận tiền; mã giới thiệu kiểm ở trình duyệt nên ai biết mã cũng dùng được. Việc cần làm khi nối cổng thật: [04 mục 9](04-viec-can-trien-khai.md#p1-vận-hành-thương-mại).

### 15. Hỏi Mentor câu này (thay Hỏi giáo viên)
- **Mô tả (15/12/2026):** bỏ hẳn luồng "Hỏi giáo viên" cũ (nút ghi vị trí vào ghi chú, ô ghi chú ở Tự đánh giá, popup Mentor sau khi ghi). Thay bằng một luồng duy nhất đi vào Hỏi Mentor:
  - Trên mỗi câu hỏi trong buổi học, đề Luyện tập (`practice.js`), Luyện nhanh (`qbank.js`), Sổ câu sai buổi học (`mistakes.js`) và Sổ câu sai Luyện tập/Thi thử (`wbook.js`) có nút **Hỏi Mentor câu này** (nút viên thuốc màu nhấn `btn btn-sm b-r ask-btn`, line icon chat, cạnh nút Phản ánh; điện thoại hẹp ghi gọn "Hỏi Mentor"). Trang Tự đánh giá có nút **Hỏi Mentor về buổi này**.
  - **Thi thử** (`mock.js`, `mock-a2.js`): KHÔNG có nút trong lúc đang thi (tránh hỏi đáp án khi thi). Nộp bài xong, ở màn xem lại mỗi câu trắc nghiệm có nút, ngữ cảnh ghi tên đề, kỹ năng, số câu, đáp án đã chọn (hoặc "Bỏ trống") và đáp án đúng.
  - Ngoài bài học, nút tạo bằng `A.askCtx(ngữ cảnh)` (thuộc tính `data-mqask`, một bộ nghe bấm chung trong `report.js` mở `A.mentorAsk`), nên thêm chỗ mới chỉ cần gọi `A.askCtx`.
  - Bấm mở hộp `A.mentorAsk` (`views/mentor.js`): tự kèm ngữ cảnh (buổi, phần, hoạt động, đề câu, đáp án học viên đã chọn, đáp án đúng nếu đã kiểm tra), học viên chỉ gõ thêm chỗ chưa hiểu. Có gói Mentor: **Gửi câu hỏi** (bằng chữ, không trừ buổi) hoặc **Xếp hàng gặp Zoom** (chỉ khi đang trong giờ trực và chưa trong hàng). Kỹ năng tự đoán theo tên phần (câu có audio là Nghe).
  - Chưa có gói Mentor: hộp vẫn mở, có lời mời mua gói (`qBuy`), nút **Chọn gói Mentor** (giữ chữ đã gõ làm nháp ở trang Hỏi Mentor) và **Gửi thử miễn phí** nếu còn lượt (`MENTOR_ROOM.freeAsks`, mặc định 1, 0 = tắt). Có Mentor không giới hạn chưa bắt đầu thì mời mở trang Hỏi Mentor để bấm Bắt đầu.
  - Câu hỏi cũ: ghi chú "hỏi giáo viên" còn trong máy học viên (`S.lessons[id].notes`) được chuyển một lần thành câu hỏi bằng chữ gửi Mentor (nguồn "từ sổ hỏi giáo viên cũ"); dòng chỉ có vị trí mà chưa ghi gì thì bỏ.
- **Admin:** câu hỏi hiện kèm khối ngữ cảnh, nguồn (từ nút trong bài, từ sổ cũ, từ hàng chờ khi hết ca) và nhãn "hỏi thử miễn phí". Chữ trên nút, gợi ý trong ô, lời mời mua gói, số câu hỏi thử sửa ở Mentor › Khung giờ & phòng (`qBtn`, `qPh`, `qBuy`, `freeAsks`).
- **Tour:** bước mới `lesson:ask-mentor` (trong `A.TOUR_NEW`, tự chạy cả với học viên đã xem tour buổi học, chạy khi nút hiện).
- **File chính:** `src/js/report.js` (`A.askBtn`), `views/lesson.js`, `mistakes.js`, `wbook.js`, `views/mentor.js` (`A.mentorAsk`), `mentorq.js` (`ctx`, `freeLeft`, chuyển ghi chú cũ).
- **Dữ liệu:** câu hỏi nằm trong `localStorage['itts-mentor-q'].asks` (thêm `ctx`, `trial`, `from: 'lesson' | 'note'`), lượt hỏi thử đã dùng `S.mentorFree`.

### 15b. Hỏi Mentor qua Zoom (hàng chờ)
- **Mô tả:** trang `#/hoi-mentor` (menu Hỏi Mentor trên máy tính; điện thoại mở bằng nút Hỏi Mentor trên ô Mentor ở Trang chủ và Hồ sơ). Mỗi ngày có các khung giờ trực (mặc định 9:00–12:00, 15:00–20:00), mỗi phòng Zoom một Mentor (mặc định 2 phòng). Đầu trang hiện gói Mentor đang dùng (Mentor không giới hạn còn bao nhiêu ngày, hết hạn ngày nào; Mentor theo buổi còn mấy buổi), cùng kiểu ô thời hạn ở Hồ sơ (`A.mentorLimits`). Học viên có gói Mentor ghi câu hỏi (không bắt buộc khi xếp hàng gặp Zoom, bắt buộc khi gửi bằng chữ), đính kèm bài (nút nhỏ, tối đa 3 tệp), rồi bấm Xếp hàng; bấm Xếp hàng app tự hỏi quyền mic, camera, thông báo. Chọn kỹ năng ẩn mặc định, admin bật lại bằng `askSkill`. Ô mic/camera gọn 1 dòng: đủ quyền thì dòng tick, thiếu thì nút Cho phép, bị chặn thì cách bật lại và link Kiểm tra lại (hoặc hỏi thẳng từ bài học, mục 15). Màn chờ hiện vị trí và giờ vào phòng dự kiến; học viên học tiếp ở trang khác, đến lượt thì thanh báo hiện trên mọi trang (bíp, rung), có `callSecs` giây để vào, gọi `maxCalls` lần không vào thì chuyển người kế tiếp. Trong phòng có đồng hồ lượt (`turnMins` phút, báo trước `warnMins` phút), mic, camera, Rời phòng. Ngoài giờ trực (hoặc hết ca khi chưa tới lượt) thì thành câu hỏi bằng chữ, Mentor trả lời trong admin, học viên thấy ở mục Câu hỏi và các lượt của bạn. Câu hỏi còn **Chờ trả lời** thì học viên **Sửa**, **Bổ sung** (thêm chữ, đính kèm) hoặc **Rút lại** (có hỏi xác nhận); đã trả lời thì khóa sửa, thay bằng **Hỏi thêm**: câu hỏi nối tiếp nằm chung một chuỗi với câu trả lời, trở lại Chờ trả lời. Admin thấy dấu "Đã sửa lúc…", phần bổ sung và cả chuỗi; ô trả lời luôn trả lời phần mới nhất. Chưa có gói Mentor thì trang mời chọn gói.
  - **Chọn phòng (15/12/2026):** mỗi thẻ phòng hiện số người chọn phòng đó và giờ chờ dự kiến; thẻ tổng hiện số người chọn "Mentor nào rảnh trước" (trước 16/12 ghi "Mentor nào rảnh trước"). Ô ghi câu hỏi có nút chọn **Mentor nào rảnh trước** (mặc định, hàng chung) hoặc đích danh một phòng đang mở, kèm giờ chờ. Đang chờ thì bấm **Đổi phòng** được một lần, đổi xong xếp lại cuối hàng phòng mới (`A.mq.moveRoom`). Phòng chọn đích danh mà đóng thì người đó vào phòng nào trống trước.
  - **Chỉ 2 phòng (anh chốt 15/12/2026):** Phòng 1 (`p1`), Phòng 2 (`p2`). Bỏ Phòng đặc biệt và Phòng ngoài giờ; bản lưu cũ có `p3`, `p4` thì tự bỏ.
  - **Tên mentor = tên phòng Zoom:** không còn danh sách mentor (bỏ tên mẫu Cô Lan, Thầy Huy, bản lưu cũ tự bỏ). Đã nối máy chủ và Zoom thì tên phòng lấy theo tên cuộc họp Zoom; chưa nối thì tên phòng trong admin.
  - **Buổi Mentor tính theo ngày:** lượt vào phòng đầu tiên trong ngày trừ 1 buổi (`S.mentor.day` ghi ngày đã trừ), các lượt sau cùng ngày không trừ; mỗi lượt tối đa `turnMins` phút, hỏi tiếp thì xếp hàng lại; hết ngày là hết buổi.
  - **Cộng bù:** admin › Điều hành buổi › bảng **Lượt đã gặp và cộng bù**: bấm Cộng bù trên một lượt, ghi số buổi, lý do, người cộng (bắt buộc), giờ tự ghi. Học viên thấy dòng "Cộng bù N buổi Mentor" kèm lý do, người cộng, giờ trong Câu hỏi và các lượt của bạn; ô Mentor theo buổi cộng thêm (`A.mentor().bonus`).
  - **Zoom thật (chạy thử):** khi admin điền `MENTOR_ROOM.api` (link Apps Script `/exec`), hàng chờ nằm ở máy chủ; bấm Vào phòng thì khung video nhúng ngay trong trang trên mọi máy (Zoom Meeting SDK, phiên bản `zoomVer`); lỗi thì báo trong trang + Thử lại (từ 16/12/2026 bỏ hẳn đường mở app Zoom, link Zoom). Cài đặt: [08 Hướng dẫn nối Zoom chạy thử](08-huong-dan-noi-zoom-chay-thu.md).
- **Admin:** Mentor › **Điều hành buổi** (`#/hang-cho-mentor`: phòng, Mời người kế tiếp, Xong lượt, bảng người chờ, mời thẳng vào phòng trống, bỏ khỏi hàng, trả lời câu hỏi bằng chữ; menu có số đỏ = người chờ + câu hỏi chưa trả lời) và **Mentor › Khung giờ & phòng** (`#/khung-gio-mentor`, `A.MENTOR_ROOM`: khung giờ, ngày trực, phòng và giờ riêng của phòng, thời lượng, số giây chờ, số lần gọi, số người tối đa, tự mời người kế tiếp, kỹ năng, chữ, máy chủ chạy thử `api`, phiên bản Zoom `zoomVer`). Điều hành buổi có thêm: ô máy chủ (đã nối chưa, Zoom sẵn sàng chưa, mật khẩu Mentor), cột Phòng chọn trong bảng người chờ (chỉ mời vào phòng hợp lệ), bảng Lượt đã gặp và cộng bù. Bật Sửa trực tiếp trên trang Hỏi Mentor mở thẳng phần cài đặt này.
- **Bản demo:** thanh "Bản demo: thử các tình huống" (xem như trong giờ / ngoài giờ, Mentor xong lượt mời người kế tiếp, làm lại hàng chờ), 5 học viên mẫu, mentor mẫu tự mời người kế tiếp. Phòng Zoom là khung mô phỏng.
- **File chính:** `src/js/views/mentor.js`, `src/js/mentorq.js` (`A.mq`), `src/admin/admin.js` (`mentorQ`), cài đặt `src/js/data/settings.js` (`A.MENTOR_ROOM`), tour `page: 'mentor'`.
- **Dữ liệu:** `localStorage['itts-mentor-q']` (hàng chờ trong ngày, câu hỏi bằng chữ, lịch sử lượt, `cred` cộng bù), bản có máy chủ: `itts-mq-uid`, `itts-mq-remote`, admin `itts-mq-key`, `itts-mq-cfgsent`, `itts-mq-by`; `localStorage['itts-mq-force']` (nút xem như trong giờ / ngoài giờ của bản demo), `sessionStorage['itts-mq-draft']` (câu hỏi đang gõ), buổi đã dùng cộng vào `S.mentor.used`.
- **Giới hạn:** không điền máy chủ thì hàng chờ chỉ chung giữa app và admin trên cùng trình duyệt. Có máy chủ chạy thử (Apps Script) thì dùng chung thật nhưng chưa có đăng nhập; tệp đính kèm chỉ lưu tên. Bản chính thức: [Đặc tả Mentor Zoom](07-dac-ta-mentor-zoom.md).

### 15c. Audit vòng 4: quyền hỏi Mentor, chữ trong admin, gộp Nhắn cho Tutor (15/12/2026)
- **Quyền (chính sách anh chốt):** có gói Mentor **trả phí** còn hạn (không giới hạn theo tháng, hoặc còn buổi đã mua) thì gửi câu hỏi bằng chữ không giới hạn; chỉ lượt vào phòng Zoom mới trừ buổi. Buổi quà của Trọn bộ chỉ dùng để gặp Zoom (ngoài giờ trực trang Hỏi Mentor nói rõ điều này). Chưa có gói trả phí: gửi bằng chữ theo số câu thử `MENTOR_ROOM.freeAsks`, **tính cả câu Hỏi thêm**; rút lại câu thử (hoặc câu hỏi thêm dùng lượt thử) thì trả lại lượt. `A.mq.right()` trả `ok` (được xếp hàng Zoom), `text` (gửi chữ không giới hạn), `gift` (chỉ còn buổi quà).
- **Hạn buổi Mentor:** mỗi lần mua (kể cả buổi quà) dùng trong `MENTOR_ROOM.validMonths` tháng (mặc định 6) kể từ ngày mua. Buổi đã học trừ vào lần mua cũ nhất trước; buổi cộng bù không hết hạn. `A.mentor()` trả thêm `paidLeft`, `gLeft`, `expired`, `nextExp`; ô Mentor theo buổi ghi "dùng trước dd/mm/yyyy" và số buổi đã quá hạn.
- **Trọn bộ + Mentor chưa bấm Bắt đầu:** bấm Xếp hàng gặp Zoom thì app hỏi trước: "Bắt đầu Mentor rồi xếp hàng" (không trừ buổi quà) hoặc "Dùng buổi quà tặng". Buổi vẫn chỉ trừ lúc vào phòng.
- **Giờ Việt Nam:** giờ trực, ngày trực, ngày trừ buổi và giờ hiển thị trong Hỏi Mentor (app và admin) tính theo UTC+7, không theo múi giờ máy (`A.mq.vday`, `at`, `hm`, `when`). Giờ ghi một kiểu "15:09" (hôm nay) hoặc "15:09 14/12".
- **Chữ trong admin:** toàn bộ chữ trên trang Hỏi Mentor, hộp Hỏi Mentor câu này, hộp báo đến lượt, ô kiểm tra mic/camera, khối "Còn chỗ nào chưa hiểu?" cuối buổi học nằm ở `MENTOR_ROOM.text` (danh sách mã, nhãn, chữ mặc định ở `A.MQ_TEXT`, `settings.js`); code đọc qua `A.mq.tx(mã, {n, time, room...})`. Admin › Mentor › Khung giờ & phòng › **Chữ trên trang Hỏi Mentor** (mở rộng ra để sửa). Bản lưu cũ thiếu dòng mới tự lấy chữ mặc định (`content.js`).
- **Sửa trực tiếp:** hộp Hỏi Mentor có nút "Sửa" khi bật Sửa trực tiếp tại giao diện (mở Mentor › Khung giờ & phòng); Sổ câu sai có "Sửa trang này" (cùng chỗ). Tiêu đề hộp theo chữ nút `qBtn`, chữ ngắn trên điện thoại là `text.qBtnS`.
- **Gộp "Nhắn cho Tutor":** bấm bé ở góc dưới mở hộp Hỏi Mentor kèm "Đang xem: tên trang". Tin cũ `S.tutorMsgs` tự chuyển thành câu hỏi gửi Mentor (nguồn "chuyển từ tin nhắn cho Tutor cũ") rồi xóa. Lời bé, bước tour Trang chủ, Sổ tay "Hỏi Mentor qua bé" đổi theo; bản lưu cũ trong admin tự đổi chữ cũ sang chữ mới.
- **Trang Hỏi Mentor khi chưa có gói:** không hiện ô "Còn 0 buổi"; thẻ nói rõ vì sao, cách có gói, còn mấy câu thử, có nút **Gửi câu hỏi thử** và **Chọn gói Mentor**.
- **Khác:** ghi chú cuối buổi cũ chuyển sang Mentor giữ cả ghi chú ngắn, kỹ năng đoán theo tên phần; ngữ cảnh câu hỏi bỏ ngoặc kép lồng; dòng "Gửi lúc" nằm ngay dưới câu hỏi; nút Rút lại có icon; lời mời mua gói trong hộp hỏi dùng nền trung tính (không giống báo lỗi); gợi ý ô hỏi nhanh bỏ "đáp án B" (hiện cả ở flashcard). Admin: ngày trực là ô tích Thứ 2 … Chủ nhật; trên điện thoại các bảng Điều hành buổi thành thẻ. Chữ "hỏi giáo viên" trong gợi ý Tự đánh giá của các khóa và "gửi cho Tutor chấm" ở Thi thử đổi thành Mentor; gói Chấm Mock ghi "Mentor chấm và chữa 1-1".

### 16. Đăng ký thi
- **Mô tả:** Học viên chọn kỳ thi (VSTEP, APTIS), đơn vị, đợt thi; điền hồ sơ (thông tin cá nhân, CCCD, ảnh giấy tờ thu nhỏ); xem, sửa, hủy, theo dõi trạng thái. Trung tâm đăng ký hộ và cập nhật trạng thái, số báo danh, điểm trong admin.
- **File chính:** `src/js/views/examreg.js`, dữ liệu `src/js/data/examreg.js` (`EXAM_CENTERS`, `EXAM_SESSIONS`).
- **Dữ liệu:** `localStorage['itts-exam-regs']` (**gồm số CCCD và ảnh**), nháp `itts-exam-reg-draft[-<mã>]`.
- **Giới hạn:** dữ liệu nhạy cảm lưu không mã hóa trên trình duyệt; admin chỉ thấy hồ sơ trên **cùng trình duyệt**; lịch thi nhập tay.

### 17. Phản ánh
- **Mô tả:** Nút cờ ở bài, câu, hoạt động; học viên chọn lý do (đáp án chưa đúng, chính tả, giải thích, âm thanh, hiển thị, khác), số câu, mô tả. Admin xem ở mục Phản ánh, đổi trạng thái Mới / Đang xử lý / Đã sửa / Bỏ qua, mở thẳng tới chỗ cần sửa.
- **File chính:** `src/js/report.js` (hàm `save()` là chỗ gắn API), `src/admin/admin.js`.
- **Dữ liệu:** `localStorage['itts-reports']`, nháp `itts-report-draft`.
- **Giới hạn:** chỉ admin trên cùng trình duyệt thấy.

### 18. Lưu nháp
- **Mô tả:** Ô nhập dài tự lưu khi gõ, F5 hay rời trang vẫn còn: bài viết trong buổi, hồ sơ đăng ký thi, phản ánh, câu hỏi cho Tutor, bài làm dở của đề luyện / thi thử; admin tự lưu bản nháp nội dung.
- **Dữ liệu:** các khóa `*-draft`, `itts-exam-*`, `itts-mock-*`, `S.lessons`.

### 19. Tốc độ audio
- **Mô tả:** Nút tốc độ 0.5× / 0.75× / 1× / 1.25× cạnh nút nghe; khi làm bài thi dùng tốc độ chuẩn cố định.
- **File chính:** `src/js/util.js` (`A.tts`, giọng en-GB của trình duyệt).
- **Dữ liệu:** `localStorage['itts-tts-speed']`.
- **Giới hạn:** chất lượng giọng phụ thuộc trình duyệt / hệ điều hành; cần file audio thật.

### 20. Hệ thống URL
- **Mô tả:** Mọi màn hình có URL `#/...` tiếng Việt không dấu, có thứ bậc; nút quay lại và tiêu đề tab đổi theo trang; link cũ tự chuyển. Sơ đồ ở [Mô tả vận hành](03-mo-ta-van-hanh.md#7-sơ-đồ-url).
- **File chính:** `src/js/routes.js` (`A.url.*`, `A.parseRoute`, `A.legacyHash`), `src/js/app.js`.

### 21. Nhắc tải lại khi có bản mới
- **Mô tả:** So phiên bản đang chạy với `version.json` mỗi 5 phút và khi quay lại tab; có bản mới thì nhắc, đang làm bài dở thì hỏi trước.
- **File chính:** `src/js/update.js`.

### 21b. Rà soát 16/12/2026 (trải nghiệm, truy cập)
- Lời chào trang chủ lấy số phút một buổi theo khóa đang học: `UI_TEXT.heroNote` có biến `{phut}` (trước ghi cứng 45 phút trong khi khóa B1 khoảng 55 phút).
- Lịch sử mua trên điện thoại: mỗi dòng có nhãn (Gói, Đã trả, Hạn dùng, Trạng thái), bỏ dòng "–" khi không có mã giới thiệu.
- Màu chữ cam, vàng đậm hơn cho đủ tương phản 4.5:1 (số chuỗi ngày, XP, nhãn "Đang học", nhãn Writing, cảnh báo lộ trình): biến `--amb`, `--orgI` trong `src/css/app.css`. Mục đang khóa vẫn làm mờ theo thiết kế anh chọn.
- Thanh bước của hồ sơ đăng ký thi cuộn ngang được bằng bàn phím.
- Trang khóa học: nhãn đầu trang ghi đúng số phút một buổi của khóa (trước ghi cứng "2 giờ/buổi"); thẻ khóa không còn "· 0 buổi sắp mở".
- Nhịp học (Tiến độ) và Lộ trình so với số phút chuẩn của khóa đang học, không còn ghi cứng 45 phút.
- Màn hết phần trong buổi học không còn khung "Đáp án có giải thích · Hoạt động 8" khi phần chỉ có 7 hoạt động.
- Lịch sử luyện tập & thi thử: ngày và điểm thẳng cột.
- Module đã sở hữu không hiện giá nữa, thay bằng "Sở hữu vĩnh viễn" (hoặc "Tạm khóa" khi chưa có khóa còn hạn).
- Cột bên trái của buổi học: buổi đang mở không còn hiện ổ khóa và mờ (trước đó mở buổi bằng link thì chính buổi đó hiện "Đang học" kèm ổ khóa).
- Thẻ **Khóa đã sở hữu** (trang Khóa học, `A.courseCardMini`): thêm dòng **Học tiếp** / **Bắt đầu từ** (buổi đang học dở của khóa, không thì buổi đầu chưa xong, ghi "Buổi N · tên buổi") ngay trong khung thông tin, lấp khoảng trống cũ. Dòng tiến độ đổi từ "30/30 buổi đã mở" (dễ hiểu nhầm là đã học) thành "Đã học 3/30 buổi" (buổi đã xong); phần trăm vẫn là tỷ lệ hoạt động làm đúng. Chữ: `UI_TEXT.ownedNext`, `ownedStart`, `ownedAllDone`, `ownedDone` (`{n}`, `{tong}`). Tour bước `owned` và Sổ tay đã viết lại theo.
- Bạn đồng hành nổi (`tutor.js`): lúc mở app bé chờ 1,5 giây rồi mới nói, nói 6 giây; người học cuộn hoặc bấm vào trang thì bong bóng thu lại ngay (trước đây hiện 9 giây ngay khi trang vừa tải, che nút "Làm" của Việc hôm nay trên màn 1280px).
- Trên điện thoại (dưới 600px) bé mặc định **không tự chào** khi mở hay đổi trang (lời chào hay nằm đè nút chính); lời nhắn khi người học vừa làm bài (đúng, combo, xong phần) vẫn hiện. Bật lại ở admin › Cỡ hiển thị › `DISPLAY.greetPhone`.

### 22. Mở app nhanh: màn mở app, tải sau nội dung khóa phụ (16/12/2026)
- **Mô tả:** `index.html` hiện logo ngay khi trang vừa tải (trước đây màn trắng tới khi tải xong toàn bộ JS). Nội dung từng trang của các buổi thuộc khóa phụ (VSTEP A2, B2, Luyện đề, các khóa APTIS) không nằm trong gói đầu mà tải ngầm ngay sau khi trang đầu hiện. Vào học một buổi khóa phụ trước khi tải xong thì thấy màn chờ "Đang mở bài học…" vài giây; mạng lỗi thì có nút Thử lại.
- **Đo:** Lighthouse điện thoại trang chủ 43 → 69, máy tính 85 → 97 (gói đầu 1,47 MB → 0,67 MB nén).
- **Chữ sửa trong admin:** `UI_TEXT.lessonLoading`, `lessonLoadFail`, `lessonLoadRetry` (cũng sửa trực tiếp được trên app).
- **Chữ mới của đợt rà soát 16/12 (sửa trong admin › Trải nghiệm học viên › Chữ trên app hoặc trực tiếp trên app):** `UI_TEXT.modOwned`, `modPaused` (trang Module, module đã mua), `practiceMore` (`{n}` = số đề), `practiceLess` (trang Luyện tập).
- **File chính:** `src/js/sessionsload.js`, `scripts/split-sessions.js`, `scripts/build.sh`.

---


### 15d. Báo đến lượt rõ hơn, kiểm tra mic/camera, điền sẵn máy chủ (15/12/2026)
- **Hộp báo đến lượt:** khi Mentor mời, mọi trang hiện hộp lớn giữa màn hình (cùng kiểu hộp thoại `.dlg` của app, viền đỏ nhấp nháy) với số giây còn lại, nút **Vào phòng Zoom** (bấm là về trang Hỏi Mentor và vào phòng luôn), dòng nhắc mic. Chuông 5 nốt lặp lại mỗi 4 giây, rung trên điện thoại Android (iPhone không hỗ trợ rung từ web), tiêu đề tab nháy "(!) Đến lượt bạn vào phòng Mentor". Bấm × hoặc Esc thì tắt chuông, còn thanh báo nhỏ ở đầu trang. Lần gọi sau hộp hiện lại. Nếu học viên đã bật thông báo và đang ở tab khác thì máy hiện thông báo hệ thống. Mã: `mentorq.js` (loop, ring, popHTML).
- **Kiểm tra mic, camera:** ô "Kiểm tra mic và camera trước" trong khung xếp hàng (khi đang giờ trực) và trong thẻ đang chờ. Bấm Kiểm tra là trình duyệt hỏi quyền (getUserMedia, tắt luồng ngay sau đó). Hiện trạng thái Mic, Camera, Báo khi tới lượt: Đã cho phép / Đang bị chặn / Không dùng được / Chưa kiểm tra. Bị chặn thì hiện cách bật lại theo máy (máy tính, iPhone/iPad, Android). Bấm Xếp hàng mà chưa kiểm thì app hỏi quyền luôn; mic bị chặn hoặc không có thì nhắc, vẫn cho "Vẫn xếp hàng". Trên điện thoại có thêm lời nhắc cài app Zoom và cho Zoom dùng Micrô, Máy ảnh. Nút **Bật thông báo** xin quyền thông báo. Mã: `A.mq.dev/devCheck/devNoti/devHelp`, `devCard`, `devFirst` trong `views/mentor.js`.
- **Chữ trong admin:** các dòng `alText, alSecs, alReady, alNoMic, alHide, alTab, cbTitle, cbSub, cbBtn, dTitle…dBlkNo` ở Mentor › Khung giờ & phòng › Chữ trên trang Hỏi Mentor. Chữ cũ "thanh báo… kêu bíp" đã lưu trong admin tự đổi sang chữ mới.
- **Máy chủ điền sẵn:** `MENTOR_ROOM.api` mặc định là link `/exec` của Sheet đăng ký. App hỏi thử `GET ?action=mentor_ping` (không ghi gì); chỉ khi trả về JSON có `zoom` và `key` (tức mentor.gs đã chạy) mới dùng máy chủ, chưa thì chạy như bản demo, 5 phút hỏi lại một lần. Admin › Điều hành buổi hiện "Máy chủ chưa có mã Hỏi Mentor" kèm nút Kiểm tra lại. Nội dung đã lưu có ô api trống thì lấy link mặc định; gõ `demo` để ép bản demo.
- **Phòng chưa có Zoom thì ẩn:** máy chủ trả `ready` (các phòng đã có `ROOM_<mã>` trong Script Properties). Có máy chủ thì app và admin chỉ hiện các phòng đó; admin › Điều hành buổi ghi rõ phòng nào đang ẩn và cần thêm `ROOM_...` nào. Chưa đặt phòng Zoom nào thì hiện hết như cũ. Tên phòng: đọc tên cuộc họp qua khóa API Zoom, hoặc lấy phần thứ 4 của `ROOM_<mã>` (vd. `...|Thầy Luân - Mentor`).
- **Mỗi lượt 5 phút (anh chốt 15/12/2026):** `turnMins` mặc định 5, báo sắp hết lượt trước 1 phút (`warnMins`). Bản đã lưu trong admin còn 15 phút thì app tự đổi thành 5 (muốn lượt dài hơn thì đặt số khác 15).
- **Nhúng Zoom trong trang:** *(cách cũ: điện thoại mở bằng app Zoom; từ 16/12/2026 mọi máy đều vào trong trang)*. Lỗi nhúng được ghi `localStorage itts-mq-zerr` và Console, thông báo kèm mã lỗi; phòng chưa bắt đầu (mã 3008) thì giữ lượt, báo chờ Mentor mở phòng (`tZoomWait`).
- **Gộp trang (15/12/2026):** Hàng chờ Mentor và Điều hành phiên Mentor gộp thành một trang **Điều hành buổi** (`#/hang-cho-mentor`, link cũ `#/dieu-hanh-mentor` vẫn mở trang này): máy chủ và mật khẩu, tình trạng giờ trực, khối **Ca trực** (chọn phòng, bắt đầu/kết thúc ca trực, Zoom chủ trì, Điều hành cuộc họp, người trong lượt, tiếp theo, lượt vừa xong), các phòng khác, bảng người đang chờ, lượt đã gặp và cộng bù, câu hỏi bằng chữ. Menu giữ số đỏ (người chờ + câu chưa trả lời). Tour admin chuyển các bước mqh-* sang trang này.
- **Ca trực trong Điều hành buổi (`mqHostBlock`)** *(cách cũ 15/12; từ 16/12 thay bằng Vào trực tự chọn phòng, xem mục "Điều hành buổi mới, bỏ phân ca" cuối file)*: Mentor nhập mật khẩu, chọn phòng, bấm **Bắt đầu ca trực**: trang kiểm tra mic/camera (getUserMedia), xin vé `mentor_host` từ máy chủ (vé role 1 + ZAK của chủ phòng lấy qua app Server-to-Server OAuth, `mqZak` trong mentor.gs) rồi nhúng Zoom (Component View) ngay trong trang. Ô **Điều hành cuộc họp** liệt kê người trong Zoom (`getAttendeeslist`), có nút Cho vào phòng (`admit`, khi bật phòng chờ Zoom), Tắt mic (`mute`), Tắt mic tất cả (`muteAll`), Mời ra (`expel`). Xong lượt ở thẻ phòng thì app mời học viên khớp tên ra khỏi Zoom rồi mời người kế tiếp. Khớp học viên theo tên dùng khi vào Zoom: học viên trên điện thoại (app Zoom) có thể dùng tên khác. Chưa có app S2S thì Mentor vào như người tham gia, chủ phòng phải bắt đầu bằng app Zoom. Thẻ phòng dùng chung `mqRoomCard` với Điều hành buổi.
- **Đổi tên phòng (tên Mentor):** admin › Mentor › Khung giờ & phòng › Phòng › Tên. Tên phòng trong admin luôn được dùng (`roomName` trong mentorq.js); để trống thì lấy tên cuộc họp Zoom. Tên Mentor không còn gắn với phòng: Mentor tự nhập tên hiển thị khi bắt đầu ca (xem Ca trực theo người).
- **Màn chờ khi tải:** có máy chủ thì trang Hỏi Mentor chỉ hiện "Đang tải phòng Mentor…" (chữ `loading`, sửa trong admin) cho tới khi máy chủ trả lời và có bản hàng chờ đầu tiên (`A.mq.loading()`), không hiện phòng mẫu trong cài đặt rồi mới đổi sang phòng thật.
- **Ca trực theo người (anh chốt 15/12/2026, thay cho phòng ngoài giờ)** *(từ 16/12 không còn chọn phòng, nhập tên hiển thị; xem mục cuối file)*: chỉ có Phòng 1, Phòng 2. Phòng mở khi và chỉ khi có Mentor bắt đầu ca ở đó, trong hay ngoài khung giờ như nhau; khung giờ chỉ dùng để ghi nhãn **Trong giờ trực** / **Ngoài giờ trực**. Mentor vào admin › Điều hành buổi › khối **Ca trực**, chọn phòng (thẻ phòng ghi ai đang trực hoặc "trống"), nhập **Tên hiển thị** (lần đầu trống, gợi ý "Thầy Luân"; lần sau tự điền tên đã dùng trên máy đó, `localStorage itts-mq-by`), bấm **Bắt đầu ca trực** (`mentor_live` on=1, kèm `cid` của máy `itts-mq-cid` và `by`). Phòng đã có Mentor khác trực thì máy chủ từ chối: "Phòng này đang có X trực. Bạn chọn phòng còn lại nhé." Tên hiển thị hiện cho học viên ("Thầy Luân (Phòng 1) đang trực") và cho Mentor khác, và là tên khi vào Zoom. Trang Điều hành gửi nhịp kèm mỗi lần cập nhật (`live=<phòng>&cid&by`); bấm **Kết thúc ca trực** hoặc quá 10 phút không có nhịp thì phòng đóng. Không còn ai trực thì trang Hỏi Mentor chuyển về gửi câu hỏi bằng chữ, người còn chờ chuyển thành câu hỏi bằng chữ. Chữ sửa ở mục Chữ trên trang Hỏi Mentor (rDuty, rLiveTag, liveSlot, stDuty, stLive, stNoMentor, stNoMentorText, offText, qClosed). Bản demo giữ ca trực trong máy (`d.live`). Cần dán lại mentor.gs và triển khai phiên bản mới.
- **Tự cho vào từ phòng chờ Zoom (15/12/2026):** ẩn thông báo phòng chờ của Zoom (`[aria-label="Waiting Room Controls"]`, có nút Xem / "Thừa nhận") trong admin.css. Học viên đang tới lượt (khớp tên trong Zoom) ở phòng chờ thì trang tự `admit` một lần (`MENTOR_ROOM.autoAdmit`, mặc định bật, sửa ở Mentor › Khung giờ & phòng). Người khác ở phòng chờ hiện hộp vàng `.mqh-held` trên ô Điều hành cuộc họp với nút Cho … vào. Lượt vừa xong ghi "xong lúc …" và nói rõ khi là lượt trước của người đang trong phòng.
- **Kết thúc lượt nhẹ nhàng (15/12/2026):** Mentor bấm Xong lượt thì trang Điều hành không mời học viên ra ngay. App học viên (Zoom nhúng) thấy lượt đã xong ở lần cập nhật kế tiếp thì tự rời Zoom và hiện popup của app "Lượt gặp Mentor đã xong" (chữ `doneTitle`, `skipTitle`, `doneOk`, cùng `nDone`, `nDoneSes`, `nAgain`, sửa ở mục Chữ trang Hỏi Mentor). Sau 30 giây học viên vẫn còn trong Zoom (vào bằng app Zoom trên điện thoại) thì trang Điều hành mới mời ra.
- **Nối phòng Zoom từ admin (15/12/2026):** ô máy chủ ở Điều hành buổi liệt kê phòng chưa có phòng Zoom kèm nút **Nối phòng Zoom cho …** (hộp thoại: số phòng, mật mã, link). Máy chủ (`mentor_roomset`, cần MENTOR_KEY) lưu `ROOM_<mã>` vào Script Properties, kiểm phòng có thuộc tài khoản Zoom của trung tâm không (qua app Server-to-Server) và báo nếu không. `A.mq.roomSet`, `A.mq.roomsAll`.
- **Bảo mật phòng Zoom (15/12/2026):** vé Zoom (chữ ký, số phòng, mật mã) chỉ cấp cho học viên đang được mời hoặc đang trong lượt; vé học viên hết hạn sau 30 phút. Máy chủ cấp **mã lượt 4 số** (`x.zc`) khi học viên lấy vé; app vào Zoom với tên "Tên (mã)" (bản điện thoại: tham số `uname` trong link). Trang Điều hành chỉ tự cho vào người có đúng mã lượt đang tới (`A.mq.zoom.byCode`); người khác ở phòng chờ (kể cả đổi tên giống) không bao giờ tự vào: hộp đỏ nháy, bíp, đọc cảnh báo, nút Cho vào (hỏi lại) và Mời ra. Còn lại: số phòng và mật mã cố định nên người từng vào có thể quay lại phòng chờ (không vào được nếu Mentor không cho); muốn chặn hẳn cần đổi mật mã định kỳ qua Zoom API.
- **Thông báo bằng tiếng Việt (15/12/2026):** `A.mq.say` đọc bằng giọng vi-VN của trình duyệt (bật tắt `MENTOR_ROOM.speak`). Học viên tới lượt: `sayCall`. Mentor đang trực: học viên mới vào hàng chờ `sayNew`, học viên được tự cho vào `sayIn`, người lạ ở phòng chờ `sayOdd` (chữ hiện thành thông báo nhỏ và đọc lên; sửa ở mục Chữ trang Hỏi Mentor).
- **Tự cập nhật Apps Script:** GitHub Action `apps-script.yml` đưa mentor.gs (repo app) và file nhận form (repo web) lên dự án Apps Script của Sheet "ITTs - App data" rồi triển khai lại cùng link `/exec`, khi có 2 secret `CLASPRC_JSON`, `SCRIPT_ID`; mã bản triển khai lấy từ link `/exec` trong settings.js (cách cài ở [08](08-huong-dan-noi-zoom-chay-thu.md)). Máy chủ không trả lời ping sau 12 giây thì trang Hỏi Mentor chạy như bản demo thay vì đứng ở màn chờ.
- **Bố cục ca trực mới (15/12/2026):** `mqHostBlock` chia thanh ca `.mqs-bar` (phòng, ca trực, đồng hồ lượt lớn `.mqs-clock` đổi vàng khi còn ≤ `warnMins`, đỏ khi quá giờ, nút Mời vào / Xong lượt / Bỏ qua) và lưới 3 cột `.mqs-grid`: hàng chờ của phòng (`mqh-next`, có thời gian chờ và "đã gặp N lần"), Zoom (`mqh-zoom`), hồ sơ học viên (`mqh-student`). Màn ≤ 1280px còn 2 cột, ≤ 900px một cột. Phòng trống thì cột hồ sơ hiện lượt vừa xong trong 30 phút để ghi chú nốt.
- **Hồ sơ học viên khi vào lượt:** lúc xếp hàng app gửi kèm ảnh chụp quá trình học `prof` (`A.mq` `prof()`: khóa, tiến độ, buổi gần nhất, 3 bài thi gần nhất kèm điểm, khả năng đạt, dạng còn yếu, chuỗi ngày học), tối đa 2.500 ký tự. Admin thấy cùng câu hỏi và các lượt trước của chính học viên đó (`A.mq.turnsOf`, nhóm theo `sid` = 12 ký tự đầu mã máy, máy chủ chỉ trả `sid` cho admin).
- **Ghi chú, đánh giá nhanh, gửi tài liệu:** form `.mqs-note` dưới hồ sơ: chấm 1–5 (`MENTOR_ROOM.rateLabels`), nhãn (`MENTOR_ROOM.noteTags`), ghi chú riêng cho Mentor, lời dặn học viên, link tài liệu (chỉ https, tối đa 8). Lưu bằng nút Lưu, hoặc Xong lượt tự lưu bản nháp chưa lưu. Máy chủ: hành động `turnnote` (MENTOR_KEY) ghi `note, tip, rate, tags, docs, noteBy, noteAt` vào lượt trong hàng hoặc lịch sử. Học viên chỉ nhận `tip` và `docs` (máy chủ xóa `note, rate, tags, zc` trước khi trả cho học viên); app hiện ở thẻ lượt đã gặp với tiêu đề `hTip` ("{who} dặn bạn") và các link tài liệu. Mức chấm, nhãn sửa ở admin › Mentor › Khung giờ & phòng. Khi Mentor vừa lưu lời dặn hoặc tài liệu, app học viên hiện thông báo nhỏ `tipNew` một lần (mốc đã xem ở `localStorage itts-mq-tipseen`). Máy chủ không trả `prof` cho học viên.
- **Trang Hỏi Mentor tách gói và phòng (16/12/2026, anh góp ý):** gói Mentor của học viên (`A.mentorLimits`) nằm trong khối đầu trang dưới tiêu đề "Gói Mentor của bạn" (`pkTitle`) với nút Mua thêm (`pkBuy`), kiểu số liệu không viền (`.mq-pk`). Giờ trực, thẻ phòng, số người chờ là thẻ riêng "Phòng Mentor lúc này" (`liveTitle`, `.mq-live`). Chữ sửa ở Mentor › Khung giờ & phòng › Chữ trên trang Hỏi Mentor; tour bước `mq-status`, `mq-rooms` đã sửa lời.
- **Thẻ Mentor trong Phòng Mentor lúc này (16/12/2026):** mỗi phòng là một thẻ `.mq-rc`: ảnh chữ cái của Mentor đang trực (chấm xanh), tên Mentor, phòng, nhãn trạng thái, 2 ô số liệu Thời gian chờ (`rEta`: Vào ngay, Khoảng n phút) và Đang chờ phòng này (`rPickL`, 0 người ghi Chưa có ai `rPickV0`); nhãn phòng chưa gặp ai là Mentor đang rảnh (`rFree`, 16/12 đổi từ Đang trống vì dễ hiểu là phòng không có thầy), nút Xếp hàng phòng này (`rGo`, chọn phòng rồi cuộn tới ô câu hỏi). Phòng chưa có Mentor ghi `rClosed`. Thẻ hàng chờ chung `.mq-qc` có số lớn. Nhãn giờ trực ở góc phải tiêu đề, có chấm nhấp nháy; khung giờ mỗi ngày ở chân thẻ.
- **Đổi cách nói "gửi câu hỏi bằng chữ" (16/12/2026, anh góp ý):** mọi chữ trên luồng Mentor (app, admin, sổ tay, tour, máy chủ) đổi thành "nhắn câu hỏi cho Mentor", "tin nhắn hỏi Mentor". Bản lưu cũ có chữ "bằng chữ" tự lấy chữ mới (content.js).
- **Tour:** bước mới `mentorq:mqh-student`; `mqh-room` thành thanh điều khiển ca, `mqh-next` thành hàng chờ của phòng. Sổ tay Điều hành buổi có mục Hồ sơ, ghi chú, đánh giá.
- **Tour:** bước mới `mentor:mq-dev`; bước `mq-main` nói về hộp báo lớn. Sổ tay trang Hỏi Mentor có mục Kiểm tra mic, camera.

## Quản trị

### 22. Trang quản trị
- **Mô tả:** `admin.html`. Nhóm mục (sắp lại theo việc 16/12/2026, xem mục Menu quản trị theo việc ở cuối file): Hôm nay, Việc cần xử lý, Nội dung học, Kỳ thi, Bán hàng, Mentor, Trải nghiệm học viên, Hướng dẫn, Cài đặt.
- **File chính:** `src/admin/admin.js`, `admin.css`, `guard.js` (bảng lỗi thay cho trang trắng), `flag.js` / `flag-standalone.js`.
- **Dữ liệu:** `itts-admin-draft` (bản nháp nội dung), `itts-admin-log` (lịch sử), `itts-admin-pub` (bản đã đánh dấu xuất bản), `itts-admin-preview` (bật xem trước bản nháp trên app cùng máy).
- **Mỗi loại nội dung chỉ một chỗ sửa:** lộ trình buổi (`SYLLABUS`), nội dung buổi (`VSTEP_SESSIONS` cho B1, `COURSE_SESSIONS` cho khóa khác), đề luyện tập (`PRACTICE`), đề thi thử (`MOCKS`) chỉ soạn ở trình soạn. Các mục bảng cũ của 4 khóa này đã ẩn khỏi menu (`hidden: true` trong `SECTIONS`); link cũ và kết quả tìm kiếm (`#/noi-dung-buoi/0/~parts/2/~pages/1`, `#/de-luyen-tap/4/~qs/1`, `#/de-thi-thu/2`, `#/lo-trinh-buoi`) tự chuyển sang đúng chỗ trong trình soạn (`studioHash` trong `admin.js`).
- **Giới hạn:** không đăng nhập; ai có link đều vào được (`noindex` chỉ để tránh bị tìm thấy).

### 23. Trình soạn nội dung trực quan
- **Mô tả:** `#/soan/khoa-hoc`, `#/soan/luyen-tap`, `#/soan/thi-thu`. Trái: cây nội dung (thu gọn được). Giữa: dải mục giống app (bấm số để sửa, kéo để đổi thứ tự, + để thêm từ mẫu) và form theo dạng câu. Phải: xem trước bằng chính app (khung `?pv=1`, không đụng tiến độ thật). Thanh kéo đổi độ rộng cột. Tự lưu nháp, hoàn tác nhiều bước, kiểm tra lỗi (chặn xuất bản khi còn lỗi), dán nhanh và nhập từ Word / Excel / CSV / TXT.
- **Đường dẫn:** `#/soan/khoa-hoc/<khóa>/<buổi>/<phần>/<hoạt động>`, `#/soan/luyen-tap/<kỹ năng>/<đề>/<câu>`, `#/soan/thi-thu/<đề>/<kỹ năng>/<phần>/<nhóm>/<câu>` (vị trí đếm từ 0). Đề A2 (`secs`): `<đề>/<kỹ năng>/<phần>/<câu>`.
- **Thao tác:** cây nội dung bấm lại mục đang mở (hoặc mũi tên) để thu gọn; thanh kéo giữa các cột (kiểu giống sidebar app, bấm đúp về mặc định, phím ← → khi đang chọn, nhớ trong `itts-studio-ui`); trên điện thoại cây nội dung là lớp phủ, mặc định đóng, tự đóng khi chọn mục.
- **Liên kết hai chiều form ↔ xem trước:** focus một ô (câu hỏi, phương án, hướng dẫn, đoạn văn…) thì khung xem trước tìm chỗ hiện đúng chữ đó, tô viền xanh và cuộn tới; bấm chữ trong khung xem trước thì form cuộn tới, mở (nếu đang ẩn) và focus đúng ô đó. Người thử tự chuyển hoạt động / phần trong khung (nút tiếp, ô số) thì form đi theo. Cùng cơ chế cho ngăn "Sửa trang này" trên app. Khớp theo chữ (không cần gắn mã vào từng view): `window.ITTS_LINK` trong `src/js/pv.js`, tin nhắn `itts-pv-hl`, `itts-pv-click`, `itts-pv-at`; phía form: `matchField`, `jumpTo`, `sendHl` trong `studio.js`. Ô không hiện chữ trên trang (đáp án gõ, số phút) thì không tô.
- **Nhập nhiều câu:** nút cạnh dải câu (Question template) / dải câu luyện tập: chọn file (.docx, .xlsx, .csv, .tsv, .txt, .json theo đặc tả) hoặc dán văn bản / vùng bảng Excel (có dòng tiêu đề), xem danh sách tách được rồi thêm. Nút **Tải file mẫu (CSV)** cho sẵn ví dụ đủ 12 Question template. Bộ tách dùng chung `src/admin/import-parse.js`, công cụ dòng lệnh `scripts/import-content.js`. Popup **+ Thêm** luôn nằm gọn trong cột soạn, không đè cột xem trước. Quy ước và quy trình: [05-quy-trinh-nhap-tai-lieu.md](05-quy-trinh-nhap-tai-lieu.md).
- **Tìm nhanh:** ô tìm trên cây nội dung (phím `/`) tìm trong mọi buổi, đề luyện, đề thi thử (không phân biệt dấu); bấm kết quả mở đúng hoạt động / câu và đặt con trỏ vào ô chứa chữ đó. Kết quả tìm ở trang quản trị cũng mở thẳng trình soạn.
- **Từ phản ánh tới chỗ sửa:** phản ánh lưu vị trí trình soạn của trang học viên đang xem (`ed`); nút "Sửa nội dung" ở mục Phản ánh mở đúng hoạt động, hoặc đúng câu theo số câu học viên ghi (đề luyện, đề thi thử).
- **Đoạn liên quan (câu Đọc):** ô chọn "Đoạn liên quan" dưới mỗi câu Đọc (đề luyện, bài đọc thi thử, phần trắc nghiệm có bài đọc của đề A2, trang trắc nghiệm có bài đọc trong buổi học). Mặc định "Tự nhận: đoạn N" (cho biết app đang tự nhận đoạn nào), chọn Cả bài hoặc một đoạn để ghi đè.
- **Giữ đúng kiểu dữ liệu:** ô chữ gắn với mảng (ví dụ bài đọc nhiều đoạn của đề A2 `text: []`) hiện thành mỗi dòng một đoạn và ghi lại thành mảng (`data-ty="lines"`); chạm vào ô trống không tạo trường mới. Kiểm thử: chạm 4.980 ô trên 356 màn hình không làm đổi dữ liệu.
- **File chính:** `src/admin/studio.js`, `studio.css`, `src/js/pv.js`.
- **Dữ liệu:** `itts-admin-draft`, giao diện `itts-studio-ui`.
- **Xóa hàng loạt:** ở trang phần có nút *Xóa toàn bộ hoạt động*; trang buổi có *Xóa toàn bộ phần*; trang khóa có *Xóa toàn bộ buổi* (xóa lộ trình và nội dung buổi) và *Xóa khóa* (xóa khóa, lộ trình, nội dung buổi; đề luyện/thi thử gắn khóa đó chuyển về nhóm theo trình độ). Hộp xác nhận ghi rõ số mục sẽ xóa, xóa xong bấm Hoàn tác được. Khóa chính (`MAIN_COURSE`) không xóa được. Bên app, buổi hoặc phần chưa có hoạt động hiện trang chờ "đang được soạn".
- **Luyện tập và Thi thử xếp theo khóa:** cây trình soạn nhóm đề theo khóa (VSTEP A2, B1, B2, Luyện đề, APTIS…, thêm nhóm "Dùng chung" nếu có đề không thuộc khóa nào); bấm tên khóa để mở nhóm, đề thêm mới thuộc khóa đang chọn. Mỗi đề có trường `course` (mục **Thuộc khóa**); để trống thì tự suy theo kỳ thi (`exam`, mặc định VSTEP) + trình độ (`level`), không có trình độ thì về khóa chính (hàm `courseOfT` trong `studio.js`). Đường dẫn trình soạn không đổi.
- **Soạn buổi cho mọi khóa:** buổi chưa có nội dung hiện nút **Thêm phần** (bắt đầu với một phần) hoặc **Tạo khung 5 phần**; sau đó sửa phần và hoạt động y như B1 (thêm, nhân bản, kéo đổi thứ tự, chuyển hoạt động sang phần khác, xem trước, tìm nhanh, báo lỗi). Khóa khác soạn buổi bất kỳ, không cần theo thứ tự; xóa dòng lộ trình thì nội dung buổi đó cũng xóa (có Hoàn tác).
- **Giới hạn:** riêng B1 (`VSTEP_SESSIONS` ánh xạ theo vị trí) vẫn phải soạn buổi theo thứ tự. Bài nghe là lời đọc máy (TTS), chưa tải file âm thanh.

### 24. Sửa trực tiếp tại giao diện
- **Mô tả:** Trên app học viên, bấm **bánh răng Quản trị** trên thanh trên cùng rồi bật công tắc **Sửa trực tiếp tại giao diện** trong menu (16/12/2026 gộp công tắc riêng vào bánh răng cho gọn: menu có 2 lựa chọn **Vào trang quản trị** và **Sửa trực tiếp tại giao diện**; đang bật thì bánh răng có chấm đỏ; điện thoại menu trải ngang màn). Nút nổi hiện trên **mọi trang**:
  - **Chọn chỗ để sửa** (15/12/2026, `src/js/liveedit.js`): bấm vào bất kỳ chữ hay ảnh nào trên trang, kể cả menu, tên trang, nút, nhãn, hộp thoại.
    - Chữ có trong nội dung admin (khóa, buổi, đề, lời các bé, giá, quy tắc, chữ Hỏi Mentor...): app tìm đúng chỗ trong dữ liệu (`A.CONTENT_KEYS`, khớp cả chữ, khớp mẫu có `{biến}`, rồi chữ dài nằm trong khung) và mở ngăn soạn tại đúng mục, focus và tô sáng đúng ô. Một chữ có ở nhiều chỗ thì hộp sửa liệt kê để chọn. Chữ ngắn trùng với nội dung của trang khác (vd. "Luyện tập" vừa là menu vừa là tên chương Sổ tay) không tính là nguồn.
    - Chữ, ảnh của giao diện (không nằm trong nội dung): sửa ngay trong hộp, lưu vào bản nháp khóa **`UI_EDITS`** (admin › Trải nghiệm học viên › **Chữ trên app** › thẻ Đã sửa trực tiếp trên app, link `#/chu-anh-tren-app`). Mọi chỗ hiện đúng chữ gốc đó đổi theo, cho mọi học viên sau khi xuất bản. Chữ gợi ý trong ô nhập (`placeholder`) cũng sửa được. Ảnh: dán link hoặc tải ảnh lên (thu nhỏ còn tối đa 1200px). Nút "Về chữ gốc" xóa dòng sửa.
    - Biểu tượng (line icon) và hình vẽ các bé không sửa riêng từng chỗ (báo rõ khi bấm).
  - **Sửa trang này**: trang có mục soạn riêng mở ngăn bên phải chứa trình soạn (`admin.html?embed=1`) trỏ đúng mục đang xem (nay có thêm Sổ câu sai Luyện tập / Thi thử, Luyện nhanh, Luyện dạng câu).
  - **Thêm bước tour** (trang có tour).
- **Hai chiều app ↔ admin:**
  - Ngăn đang mở: bấm chữ trên trang → ngăn tới đúng ô (`itts-pv-click`, cả trình soạn lẫn các mục thường của admin); focus một ô → trang tô sáng chỗ hiện chữ đó (`itts-pv-hl`). Mở từ Chọn chỗ để sửa: ngăn nhận `itts-adm-focus { p: 'KHÓA:[đường dẫn]', text }`.
  - Trang quản trị đầy đủ: bấm vào một ô, nút **Xem trên app** hiện dưới ô, mở app ở trang có chỗ đó (`A.EDIT_ROUTES` / `A.editRoute(key, path)` trong `liveedit.js`) với `?hl=<chữ>` → app cuộn tới và tô sáng chỗ đó (không thấy thì báo chữ chỉ hiện trong hộp thoại hoặc theo tình huống). Dòng của thẻ Đã sửa trực tiếp trên app mở đúng trang đã sửa (`at`).
- **File chính:** `src/js/adminmode.js` (công tắc, nút nổi, ngăn), `src/js/liveedit.js` (chọn chỗ, áp `UI_EDITS`, `?hl=`, bản đồ khóa → trang), `src/js/pv.js` (liên kết chữ ↔ ô), `src/admin/admin.js` (nhận focus/click, nút Xem trên app), `src/js/content.js`.
- **Dữ liệu:** `itts-admin-mode`, `itts-admin-draft` (khóa `UI_EDITS`: `{ text: [{ from, to, at, attr? }], img: [{ from, to, at }] }`).
- **Giới hạn:** nút bật hiện cho mọi người (`A.SHOW_ADMIN_LINK`); khi có đăng nhập chỉ tài khoản quản trị được thấy. `UI_EDITS` thay theo chữ khớp nguyên văn của một đoạn chữ (text node): chữ ghép từ nhiều phần (vd. "Buổi 3 · Tên buổi") thì từng phần sửa riêng; chữ do code tạo theo số (đếm ngược, số buổi) đổi theo số nên không giữ được chữ sửa. Chữ giao diện đổi bằng `UI_EDITS` mà sau này dev đổi chữ gốc trong code thì dòng sửa hết tác dụng (admin vẫn giữ dòng, xóa đi được).
- **Website giới thiệu:** máy đã mở Quản trị web thấy nút nổi **Sửa trực tiếp trang này** trên web; xem README của repo `itts-app-web-info`.

### 24b. Cài đặt app: phần trước đây code cứng (12/12)
- **Mô tả:** nhóm mới **Cài đặt app** trong admin, mọi thứ ở đây cũng sửa được ngay trên app bằng nút **Sửa trang này** (ngăn bên phải mở đúng mục, sửa đến đâu trang đổi đến đó, tự lưu nháp):
  - **Thông tin trung tâm** (`CONTACT`): tên công ty, hotline 0907 345 178, Zalo 0359 253 864, email, website, 5 cơ sở (lấy từ ieltsthetutors.edu.vn, trang Giới thiệu, 12/12/2026). Hiện ở Hồ sơ › Liên hệ trung tâm và ở bước chuyển khoản khi chưa có số tài khoản. Sửa từ trang Hồ sơ.
  - **Quy tắc học & điểm XP** (`RULES`): mốc mở khóa phần/buổi (90%), số tim (5), mục tiêu XP mặc định (50) và các lựa chọn, lựa chọn số phút học mỗi ngày trong Lộ trình, lượt giữ chuỗi tặng học viên mới, điểm XP từng việc (bảng "Cách kiếm XP" tự đổi theo), công tắc **Tài khoản mẫu**. Sửa từ trang Tiến độ, Lộ trình hoặc màn hết tim.
  - **Thanh toán** (`PAYMENT`): ngân hàng, số tài khoản, chủ tài khoản (đang **để trống**: trung tâm chưa công bố, app báo "đang cập nhật" và chỉ hotline), tiền tố nội dung chuyển khoản, thời gian giữ đơn, bật/tắt và đổi chữ từng cách thanh toán. Sửa từ bước Thanh toán.
  - **Danh hiệu cuối phần** (`LESSON_RANKS`, nay nằm ở nhóm **Danh hiệu** của admin): danh hiệu theo % đúng ở màn cuối mỗi phần học. Lời cũ viết riêng cho Speaking ("Thánh Bắt Chuyện"...) nhưng hiện ở mọi phần, nay đổi thành lời dùng chung. Sửa từ màn cuối phần.
  - **Chữ trên app** (thẻ Theo trang): tiêu đề và dòng giới thiệu trang chủ (`UI_TEXT`), nhãn độ khó (`DIFFS`), lý do phản ánh (`REPORT_REASONS`), mục đích thi (`REG_PURPOSES`). Sửa từ Trang chủ hoặc bước Thông tin của đơn đăng ký thi.
- **Thông tin kỳ thi:** thêm **Cấu trúc đề APTIS** (`APTIS_FORMAT`). Bảng **Quy đổi điểm VSTEP** nay là mốc chấm thật (`A.vstepLevel` đọc số nhỏ nhất ở cột Thang điểm), cột Thời gian của **Cấu trúc đề VSTEP** là giờ làm bài thật của đề thi thử VSTEP (`A.formatMins`).
- **Tài khoản mẫu:** tắt công tắc thì app không tạo dữ liệu mẫu (xem mục Dữ liệu mẫu bên dưới); cờ "Đã sở hữu (tài khoản mẫu)" của khóa bị bỏ qua, chỉ khóa tự mua mới mở. Trang chủ và Hồ sơ khi chưa có khóa nói rõ "Bạn chưa mua khóa học nào" kèm nút Xem khóa học.
- **Nút Sửa trang này ở thêm các trang:** Trang chủ, Tiến độ, Lộ trình, Hồ sơ, Bạn đồng hành, giỏ hàng, thanh toán, biên nhận, Đăng ký thi (danh sách, từng bước, từng hồ sơ), Module khác, Nhìn tranh, Shadowing, Câu mẫu, Bộ sưu tập từ vựng, Sổ tay, Luyện gõ / Nghe chép.
- **File chính:** `src/js/data/settings.js` (giá trị gốc và hàm đọc `A.rule`, `A.xpRule`, `A.pass`, `A.payInfo`, `A.payMethods`, `A.lessonRank`, `A.contact`), `src/admin/admin.js` (nhóm Cài đặt app, chế độ `?embed=1` cho mục thường).
- **Giới hạn:** câu thoại các bé có nhắc "90%" là chữ trong mục Bạn đồng hành, đổi mốc mở khóa thì sửa cả câu đó. Mã cách thanh toán (bank, momo, zalopay, vnpay) và mã độ khó (d1, d2, d3) là mã hệ thống, chỉ đổi chữ. Các thứ còn trong code vì là khung giao diện, không phải nội dung: menu, tên trang, logo và slogan, trạng thái hồ sơ thi (gắn với luồng xử lý).

### 25. Xuất bản và sao lưu
- **Mô tả:** Mục Xuất bản & sao lưu tải về `content-data.js` chứa toàn bộ nội dung đã sửa (`window.ITTS_CONTENT`); thay file cùng tên ở gốc website để áp cho mọi học viên. Có sao lưu / khôi phục bản nháp, "Đánh dấu đã xuất bản".
- **File chính:** `src/admin/admin.js`, `src/js/content.js` (danh sách nhóm nội dung `A.CONTENT_KEYS`).
- **Giới hạn:** xuất bản thủ công qua file; cần API nội dung có phiên bản.

## Audit ngữ cảnh từ ngữ (12/2026)

Nguyên tắc: mỗi đoạn chữ phải hợp với người đọc thật (học viên hay nhân sự soạn nội dung), trang trống phải nói vì sao trống và làm gì để có dữ liệu, ghi chú kỹ thuật (máy chủ, backend, ngưỡng tính) để trong mục thu gọn hoặc trong docs/, không để ở phần giới thiệu trang.

- Admin “Tốc độ học” → **“Câu học viên hay vấp”** (xem mục Nhịp học ở trên).
- Admin Hồ sơ đăng ký thi: bỏ câu “Cần backend…” khỏi phần giới thiệu (đã có trong docs/04 mục 4, 13). Bảng trống nói rõ hồ sơ đến từ đâu.
- Admin Phản ánh, Lịch sử thay đổi: bảng trống nói rõ vì sao trống và dữ liệu đến từ đâu; phân biệt “chưa có gì” với “bộ lọc này không có”.
- Admin Lời nhắn theo ngữ cảnh: nút thêm là “Thêm tình huống” (trước ghi nhầm “Thêm bé”).
- App: buổi chưa có nội dung ghi **“Sắp mở”** (trước “Đang cập nhật”, dễ hiểu là lỗi tải); thẻ khóa “x buổi đã mở · y buổi sắp mở”.
- App: khóa đã mua nhưng chưa có bài trên app (VSTEP B2…) không còn ngõ cụt: bỏ nhãn “bài học đang cập nhật”, thêm câu giải thích, nút “Học tiếp <khóa đang học>” (trước ghi “Học VSTEP B1 trước”, nghe như điều kiện bắt buộc) và nút Luyện tập.
- App: bỏ chữ “VSTEP B1” viết cứng ở thanh bên “Tiếp tục học”, đầu trang buổi học, mục lục buổi học và link “xem lộ trình”: lấy theo khóa đang học (`A.MAIN_COURSE`).
- App: trang chủ bỏ cụm “mỗi hoạt động một tương tác” (từ của người thiết kế); ô chọn bé ghi “Chọn bé:” thay vì lặp “Bạn đồng hành:” dưới tiêu đề cùng tên.
- App: trang chủ đưa thẻ Bạn đồng hành (ô chọn bé) lên ngay sau lời chào “Hôm nay học gì nào?”, trước thẻ Lộ trình đến ngày thi.

## Dữ liệu mẫu tự làm mới mỗi ngày (13/12/2026)

- **Mục đích:** bản demo mở ra là xem được toàn bộ vận hành app, không phải tự học vài buổi mới thấy tiến độ, câu sai, kết quả.
- **Bật/tắt:** cùng công tắc **Tài khoản mẫu** (admin › Cài đặt › Quy tắc học & điểm XP, khóa `RULES.demoAccount`, mặc định bật). Tắt khi chạy thật: lần mở app sau xóa sạch dữ liệu mẫu.
- **Có sẵn gì (mọi ngày tháng tính theo hôm nay):** học viên "Minh Anh" (Nguyễn Minh Anh) mục tiêu B1; khóa chính đã xong 3 buổi (câu sai đã làm lại đúng nằm ở mục Đã xong), Buổi 4 đang học: phần 1 xong, phần 2 còn câu sai nên phần 3 chưa mở; chuỗi 12 ngày, có học rải rác 3 tuần trước, hôm nay 60% mục tiêu XP; 4 đề luyện Đọc/Nghe có câu sai vào sổ của Luyện tập, 1 bài Viết, 1 bài Nói; 1 đề thi thử VSTEP (Nghe + Đọc) có câu sai vào sổ của Thi thử; thống kê dạng câu (Luyện dạng); nhịp học đủ mẫu để thẻ Nhịp học có nhận xét và lộ trình chỉnh thời lượng; 2 khóa B1 (sắp hết hạn) và B2, Mentor mẫu; 1 đơn mua Module Bộ sưu tập từ vựng (MoMo) và 6 từ trong sổ tay; 1 hồ sơ thi VSTEP đã đăng ký thành công, ngày thi sau 45 ngày, cũng là ngày thi của Lộ trình; 2 phản ánh (1 mới, 1 đã sửa) hiện ở trang quản trị.
- **Làm mới:** lần đầu mở app trong ngày (hoặc quay lại tab đã để qua đêm) thì dựng lại từ đầu. Việc người xem tự làm trong ngày giữ tới hết ngày. Giữ lại: giao diện sáng/tối, bé đồng hành và tên tự đặt. Phản ánh và hồ sơ thi mẫu mang cờ `demo`; làm mới chỉ thay phần mẫu, phản ánh và hồ sơ người xem tự gửi được giữ. Hồ sơ có nút **Làm mới ngay** (thay cho Xóa tiến độ khi đang bật dữ liệu mẫu).
- **Dựng từ nội dung thật:** dữ liệu lấy từ các buổi, đề luyện, đề thi thử đang có (kể cả nội dung admin đã xuất bản), nên đổi nội dung thì hôm sau dữ liệu mẫu đi theo.
- **File:** `src/js/demo.js` (`A.demo.ensure()`, `A.demo.seed()`, số `VER` để buộc mọi máy dựng lại khi đổi cách dựng), `src/js/views/mock.js` (xuất `A.mockItems`). Script kiểm thử cần trạng thái trống đặt `localStorage['itts-demo-off'] = '1'`.


## Tour hướng dẫn, chọn bé lần đầu, mẹo theo dạng bài (13/12/2026)

- **Tour chính (Trang chủ, 8 bước, thêm bước Nhà tiên tri 13/12):** mở đầu bằng **màn chọn bé**: 3 bé tự giới thiệu đúng tính cách (câu `pitch` trong `BUDDIES`), bấm bé nào là áp ngay tên, màu nhấn và giọng của bé đó để xem thử; nút “Chọn Bé …” hoặc “Để sau” (giữ bé đang chọn, mặc định Bé Cam). Bé được chọn dẫn tiếp: Học tiếp, Việc hôm nay, Nhà tiên tri (tỷ lệ đậu), các khu của app (cả menu một bước), chuỗi ngày và XP, nhắn Tutor, nút dấu hỏi. Lý do rút từ 14 còn 7 bước: học viên mới chỉ nhớ vài chỗ chính, chi tiết từng khu để dành lúc lần đầu mở khu đó.
- **Tour ngắn từng trang (2–3 bước, tự chạy lần đầu vào trang):** Khóa học (danh sách buổi, tab thông tin, Sổ câu sai), Trong buổi học (thẻ tiến trình và tim, danh sách buổi/phần, Sổ tay), Luyện tập (Luyện nhanh 5 phút, điểm mạnh yếu, Bộ đếm), Thi thử (luật thi như thật, Sổ câu sai).
- **Mẹo lần đầu theo dạng bài:** lần đầu gặp một dạng câu hỏi (12 question template + Flashcard, Lý thuyết, Lời thoại, Gõ đáp án, Luyện nói, Luyện viết) hoặc một loại phần học (Vocabulary, Noticing, Grammar, Practice, luyện dạng đề, Nghe, Đọc, Viết, Nói, Chữa lỗi, Chiến lược), bé nói 1–2 câu cách làm ngay trên câu đó, thay câu cổ vũ thường lệ, có nút “Đã hiểu”. Không che màn hình. Nút dấu hỏi cạnh nhãn dạng câu (buổi học và đề luyện) mở lại mẹo bất cứ lúc nào.
- **Cách làm đề thi thử (13/12/2026):** màn trước giờ thi (cả VSTEP và A2/APTIS) có khối **Cách làm từng dạng câu**, tự liệt kê đúng các dạng có trong đề đó (Chọn đáp án, Nghe rồi chọn, Đọc bài rồi chọn, Điền từ vào đoạn văn, Nối với thông báo, Điền thông tin, Viết câu từ gợi ý, Viết bài, Nói), mỗi dạng 1 câu cách thao tác; các luật thi cũ gom dưới tiêu đề **Lưu ý khi thi**. Đang thi, nút dấu hỏi trên thanh đề (cạnh đồng hồ) mở lại cách làm của phần đang làm. Không có mẹo tự bật lên giữa giờ thi để khỏi làm phân tâm. Lời sửa trong admin › Mẹo lần đầu, mã `de:…`.
- **Xem lại:** nút dấu hỏi trên thanh trên cùng (và trên thanh buổi học) mở tour của trang đang xem; trang không có tour riêng thì mở tour chính.
- **Mọi kích thước, trợ năng:** như bản đầu: thẻ cạnh chỗ chỉ trên màn rộng, sát mép trên/dưới trên điện thoại, tự cuộn (cả khung cuộn riêng như danh sách buổi), Esc, phím mũi tên, giữ focus trong thẻ, tôn trọng giảm chuyển động. Pháo giấy chỉ ở cuối tour chính.
- **Admin › nhóm “Hướng dẫn học viên”:** *Tour học viên* (mỗi bước: Trang, Chỉ vào chọn từ danh sách tên dễ hiểu, Tiêu đề, Lời, Biểu cảm, Đang dùng; nút mũi tên lên, xuống để đổi thứ tự; nút **Xem thử** từng trang mở app và chạy ngay tour đó bằng bản nháp), *Mẹo lần đầu* (nút **Xem thử mẹo**), *Màn chọn bé lần đầu* (dẫn tới ô Câu tự giới thiệu của từng bé). Không phải nhập mã kỹ thuật nào.
- **Chỉ vào để thêm bước:** bật “Sửa trực tiếp tại giao diện” trên app, ở trang có tour bấm **Thêm bước tour** (nút nổi), rê chuột hoặc chạm thấy khung sáng, bấm vào chỗ muốn giới thiệu (chỗ quá nhỏ thì bấm “Chọn khung lớn hơn”), gõ tiêu đề, lời, chọn đứng sau bước nào, **Lưu và xem thử**. Bước lưu vào bản nháp như mọi chỗ sửa trực tiếp, xuất bản trong trang quản trị thì học viên mới thấy.
- **File:** `src/js/tour.js` (tour, màn chọn bé, mẹo lần đầu, chọn chỗ thêm bước), `A.TOUR` và `A.HINTS` trong `src/js/data/settings.js`, câu `pitch` trong `src/js/buddy.js`, nút “Thêm bước tour” trong `src/js/adminmode.js`, CSS cuối `src/css/app.css`.
- **Logic và tình huống biên:** 03-mo-ta-van-hanh.md mục 11.

## Hướng dẫn cho người quản trị (13/12/2026)

Người quản trị app là nhân sự khác người dựng app, nên trang quản trị có hướng dẫn riêng, chạy bằng **cùng bộ máy tour và cùng kiểu thẻ** với app học viên (bé đồng hành, vùng sáng viền màu nhấn, thẻ cạnh chỗ chỉ trên màn rộng, sát mép trên điện thoại). Ba lớp:

1. **Tour chính (Tổng quan, 12 bước), tự chạy lần đầu mở trang quản trị:** menu các mục (trên điện thoại chỉ vào nút menu), Hướng dẫn sử dụng, các ô số liệu, trình soạn (dán nhanh từ handout), việc hằng ngày (Phản ánh, Hồ sơ thi), Cài đặt app (thanh toán, quy tắc học, tài khoản mẫu), tìm kiếm, Xem trước bản nháp và Sửa trực tiếp trên app, Thay đổi chưa xuất bản, Lưu/xuất bản/sao lưu (nói rõ bản nháp nằm trong trình duyệt), nút Hướng dẫn.
2. **Hướng dẫn riêng từng trang, tự chạy lần đầu mở trang đó (20 trang):** trình soạn Khóa học (9 bước), Luyện tập, Thi thử; Quy tắc học & XP (chỉ thẳng vào từng ô: mốc mở khóa, số tim, mục tiêu XP, công tắc tài khoản mẫu, điểm XP); Thanh toán (tài khoản nhận tiền, nội dung chuyển khoản, giữ đơn, cách thanh toán); Gói App; Mã giới thiệu; một bé đồng hành (màu chính, màu nhấn, câu tự giới thiệu, câu thoại); Lịch thi; Khóa học; trang sửa tour/mẹo/hướng dẫn; Phản ánh; Hồ sơ thi; một hồ sơ (thứ tự trạng thái); Xuất bản & sao lưu; Câu học viên hay vấp; Lịch sử; mọi trang sửa còn lại (bảng, dòng, ô, nhãn trạng thái).
3. **Trang Hướng dẫn sử dụng (menu Tổng quan, `#/huong-dan`):** sổ tay 21 việc hay làm, chia nhóm Soạn nội dung, Bán hàng & thanh toán, Học viên & kỳ thi, Cài đặt app, Bạn đồng hành & hướng dẫn, Lưu & xuất bản. Mỗi việc: khi nào cần, các bước bằng lời thường, nút **Chỉ tôi làm** (mở đúng trang và chạy hướng dẫn trên đó), nút Mở trang, nhãn “Đã xem hướng dẫn”. Đầu trang: **Giới hạn hiện tại** (chưa có máy chủ, bản nháp trong trình duyệt, xuất bản bằng file, phản ánh/hồ sơ chỉ thấy trên máy này), nút Xem lại tour chính, nút **Hiện lại mọi hướng dẫn** (khi bàn giao cho người mới).

- **Xem lại:** nút **Hướng dẫn** (có chữ, trên điện thoại thu về icon như nút Mở app) trên thanh trên cùng của trang quản trị và của trình soạn, mở hướng dẫn của trang đang xem; trang không có hướng dẫn riêng thì mở tour chính.
- **Sửa được:** admin › nhóm **Hướng dẫn người quản trị**: *Hướng dẫn trang quản trị* (mỗi bước: Trang, Chỉ vào, Tiêu đề, Lời, Biểu cảm, Đang dùng; nút **Xem thử: <trang>** chạy ngay nội dung đang sửa, chưa cần Lưu) và *Sổ tay công việc* (nhóm, tên việc, khi nào, các bước, link, hướng dẫn chạy khi bấm Chỉ tôi làm).
- **Không chạy** trong ngăn “Sửa trang này” của app (admin nhúng `?embed=1`).
- **File:** nội dung (`A.ADMIN_TOUR`, `A.ADMIN_GUIDES`), chỗ chỉ (`A.ADMIN_TOUR_AT`) và trang (`A.ADMIN_TOUR_PAGES`) ở `src/js/data/admin-tour.js`; bộ máy chung `src/js/tour.js` (khi `window.ITTS_ADMIN` thì dùng bộ dữ liệu admin, trạng thái riêng `itts-admtour-state`); trang Hướng dẫn sử dụng `guides()` và mốc `data-tour-at` trong `src/admin/admin.js`, `src/admin/studio.js`. Logic: 03 mục 11 (chung) và mục 12 (riêng admin).



## Bộ sưu tập danh hiệu (13/12/2026)
- **Feedback:** cần trang hệ thống danh hiệu khi hoàn thành khóa, tên vui nhộn. Trước đây chỉ có Danh hiệu cuối phần (lời nhận xét theo % đúng mỗi phần, không sưu tầm), nay mở rộng thành bộ sưu tập, không làm hệ thống thứ hai: cả hai nằm chung nhóm **Danh hiệu** trong admin.
- **Trang Danh hiệu** (`#/ho-so/danh-hieu`, vào từ Hồ sơ): khung danh hiệu đang đeo + số đã sưu tầm; mục Đã đạt (ngày nhận, nhãn Đang đeo, bấm để xem lại màn nhận và đeo); mục Chưa đạt (huy hiệu mờ có ổ khóa, cách mở, thanh tiến độ và "còn n buổi · khóa").
- **Màn nhận danh hiệu:** pháo giấy, huy hiệu nảy lên, bé chúc mừng, cách đạt và ngày, nút **Đeo danh hiệu này**, **Chia sẻ ảnh** (ảnh vuông có logo chữ The Tutors), **Xem bộ sưu tập**. Hiện ngay sau khi xong buổi (xong buổi cuối khóa là nhận danh hiệu xong khóa), sau khi nộp đề thi thử, không bật giữa lúc làm bài hay khi tour đang chạy.
- **Danh hiệu đang đeo** hiện cạnh tên ở Hồ sơ và khung chào Trang chủ; Hồ sơ có thẻ Danh hiệu (6 huy hiệu, số đã sưu tầm, nút Xem bộ sưu tập).
- **Thẻ khóa** (Khóa học, trang khóa): học từ 80% số buổi thì nhắc "Còn n buổi nữa là nhận danh hiệu ...".
- **10 danh hiệu mặc định:** Tân Binh Xuất Kích (1 buổi), Mười Buổi Bất Bại (10 buổi), Nửa Đường Không Quay Đầu (50% khóa), Tốt Nghiệp Hạng Chăm (xong một khóa), Chiến Thần VSTEP, Phù Thủy APTIS (xong khóa theo kỳ thi), Học Bá Không Rớt Mic (xong khóa, trung bình từ 90%), Thánh Phá Đề (thi thử từ 6/10), Nhà Sưu Tầm Khóa Học (2 khóa), Huyền Thoại Bảng Vàng (3 khóa).
- **Sửa:** admin › Danh hiệu › **Bộ sưu tập danh hiệu**: tên, lời chúc, hình (emoji), màu nền huy hiệu, điều kiện, mốc, chỉ tính khóa / kỳ thi, cách mở (trống thì app tự viết), bật tắt; thêm, nhân bản, xóa, đổi thứ tự. Mốc nhắc trên thẻ khóa: Cài đặt › Quy tắc học. Sửa ngay trên app: trang Danh hiệu › Sửa trang này.
- **Tour:** trang Danh hiệu có tour ngắn 2 bước (danh hiệu đang đeo, cách mở thêm).
- Logic chi tiết: docs/03 mục 13.

## Trang Khóa học: khóa đã sở hữu thu gọn, ưu đãi mua thêm, khóa gợi ý (13/12/2026)
- **Khóa đã sở hữu thu gọn** (`A.courseCardMini`, pages.js): bìa thấp (ẩn trên điện thoại), tên, nhãn Đã sở hữu, ô thông tin gọn (mục tiêu, thang điểm, số buổi · phút mỗi buổi, hạn dùng theo gói đã mua), số buổi đã mở + % tiến độ, nút Vào khóa học. Bỏ mô tả dài. Các thẻ trong hàng (kể cả thẻ ưu đãi) cao bằng nhau, nút dồn đáy thẳng hàng. Trang chủ vẫn dùng thẻ cũ.
- **Thẻ ưu đãi mua thêm** (`A.upsellCard`, `A.upsell()` ở account.js): nằm cuối hàng khóa đã sở hữu, chỉ hiện khi học viên có ít nhất 1 khóa. Khác hẳn thẻ đã mua: viền nét đứt đỏ, nền hồng nhạt, nhãn "Chưa mua · Ưu đãi riêng cho bạn", nhãn "Giảm 50%", giá gạch, **đồng hồ đếm ngược** chạy từng giây, không có thanh tiến độ. Nút "Mua giá ưu đãi" mở trang thanh toán của khóa đó.
- **Khóa được mời**: để Tự chọn thì lấy khóa chưa mua tiếp theo trong lộ trình (`A.PATHS`) sau khóa cao nhất đã có (tài khoản mẫu có B1, B2 → mời VSTEP Luyện đề); không còn thì khóa chưa mua cùng kỳ thi, rồi khóa chưa mua bất kỳ.
- **Đếm ngược**: mặc định 72 giờ tính từ lần đầu học viên thấy thẻ (lưu `upsellSeen` trong dữ liệu học viên trên máy), hoặc ngày kết thúc chung nếu admin điền. Hết giờ: thẻ tự ẩn, trang thanh toán thôi giảm. Đồng hồ hiện ở thẻ ưu đãi, thẻ khóa ở Khóa học khác, trang khóa chưa có bài, và trang thanh toán.
- **Khung giá lớn ở trang khóa chưa mua** khi có ưu đãi: giá gạch + giá mới, lý do, đồng hồ ở trên; hai nút Thêm vào giỏ, Mua ngay xuống hàng dưới, chia đều. Smoke test kiểm nút không đè chữ giá, chữ trong nút không bị cắt (trang Khóa học, trang khóa, thanh toán; máy tính và điện thoại).
- **Giá ở trang thanh toán** (`A.orderCalc`): dòng gói App tự học của khóa được mời, mua mới, trả giá giảm (làm tròn nghìn đồng), hiện giá gạch ở danh sách gói, giỏ hàng, tóm tắt đơn; ghi "ưu đãi giảm 50%" trong dòng đơn. Không áp cho Combo có Mentor và khi gia hạn. Mã giới thiệu vẫn cộng dồn sau đó.
- **Khóa gợi ý ở mục Khóa học khác** (`A.recoCourses`): khóa còn lại trong lộ trình sau khóa cao nhất đã có, xếp lên đầu, viền màu nhấn, dải "Gợi ý cho bạn · Bước tiếp theo trong lộ trình VSTEP của bạn". Admin có thể tự chọn danh sách mã khóa thay cho tự gợi ý. Khóa vừa gợi ý vừa đang ưu đãi thì thẻ ở Khóa học khác cũng hiện giá giảm và đồng hồ, cùng một con số với thẻ ưu đãi.
- **Admin**: Bán hàng › **Gợi ý & ưu đãi khóa thêm** (`A.UPSELL`, link `#/uu-dai-khoa-them`): bật/tắt, mức giảm %, khóa mời mua, số giờ đếm ngược / ngày kết thúc, nhãn, lời mời ({khoa}, {pct}), chữ nút; bật/tắt gợi ý, danh sách khóa gợi ý, số khóa tối đa, nhãn và lý do ({kythi}). Sửa trực tiếp trên app: bật Sửa trực tiếp tại giao diện, thẻ ưu đãi có nút "Sửa ưu đãi" mở ngăn soạn đúng mục này.
- **Tour**: trang Khóa học có tour riêng 3 bước (khóa của bạn, ưu đãi mua thêm, khóa gợi ý), tự chạy lần đầu; admin có hướng dẫn riêng cho trang Gợi ý & ưu đãi và một việc trong Sổ tay công việc.

## Bấm lọc không làm trang nhảy (13/12/2026)
- **Feedback:** bấm các nút lọc ở Luyện tập (VSTEP/APTIS, Tất cả, Core, Nghe, Đọc, Viết, Nói) trang nhảy lung tung.
- **Nguyên nhân:** mỗi lần bấm lọc app vẽ lại cả trang rồi cuộn về đúng số pixel cũ. Danh sách ngắn đi (vd. Nói còn 3 đề) thì trang không đủ dài, trình duyệt tự kéo lên; đổi VSTEP sang APTIS thì khối Luyện nhanh, dạng câu phía trên biến mất nên hàng nút tụt lên khoảng 300px; đoạn giới thiệu VSTEP và APTIS dài ngắn khác nhau nên hàng nút lệch thêm một dòng.
- **Cách sửa (chung cho mọi trang, `rerender` trong `src/js/app.js`):** vẽ lại xong thì cuộn sao cho chính nút vừa bấm đứng đúng chỗ cũ trên màn hình; danh sách ngắn đi thì giữ tạm khoảng trống cuối trang, khoảng trống tự thu lại khi cuộn lên; giữ vị trí cuộn của menu trái, hàng nút cuộn ngang trên điện thoại không bật về đầu hàng, giữ chỗ đang chọn bằng bàn phím. Áp dụng cho mọi nút trả về vẽ lại: Luyện tập, Thi thử, Khóa học, tab trong trang khóa, sổ câu sai, từ vựng...
- **Thứ bậc điểm nhấn và thẻ đề (16/12/2026, docs/10 mục 8, 9):** nút Hỏi Mentor câu này ở mọi chỗ thành nút trầm `b-q` (không màu nhấn); khối bài đọc ở Luyện dạng câu, Luyện nhanh có Xem bài đọc là nút chính, nhãn Bài đọc trầm. Thẻ đề Luyện tập, Thi thử: tiêu đề tối đa 2 dòng, mô tả 3 dòng, nhãn độ khó 1 dòng, luôn có dòng điểm (Cao nhất / Chưa làm / Chưa thi / Đang làm dở), nhãn và nút dồn đáy thẻ.
- **Luyện tập (đổi 16/12/2026):** dưới khung giới thiệu là Bài Mentor giao và Luyện nhanh 5 phút (cùng một hàng, thẻ thấp), một dòng "Nên luyện thêm: {dạng}" (theo kỹ năng đang lọc, bấm là luyện ngay, kèm link Xem điểm mạnh, yếu ở Tiến độ); rồi tới 2 hàng lọc liền nhau (VSTEP/APTIS và kỹ năng, khối `.pr-filters`, anh chọn để 2 hàng gần nhau) nằm sát danh sách đề; bấm lọc thì trang đứng yên. Bảng Điểm mạnh, yếu theo dạng câu chuyển sang trang Tiến độ (mục Cần luyện thêm). Khối đầu trang Luyện tập và Thi thử dùng `A.pageHead` (1 tiêu đề, 1 dòng mô tả, docs/10 mục 7); cách bật bấm giờ nằm ở ô Bộ đếm trên thẻ đề, mẹo lần đầu và tour. Chỉ có ở VSTEP vì ngân hàng câu theo dạng hiện chỉ có câu Đọc, Nghe VSTEP. Đoạn giới thiệu đổi theo kỳ thi ở Luyện tập và Thi thử luôn giữ chiều cao của bản dài nhất (`A.keepH` trong `util.js`).
- **Trượt lên sau khi lọc (14/12):** bấm lọc xong, trang trượt nhẹ (khoảng nửa giây) để cả cụm nút lọc nằm sát dưới thanh trên cùng (cách 12px), người học thấy ngay danh sách đã đổi. Cụm nút = hàng chứa nút vừa bấm cộng các hàng lọc liền phía trên (Luyện tập: VSTEP/APTIS + kỹ năng; Khóa học: tiêu đề Khóa học khác + nút lọc). Danh sách ngắn thì giữ tạm khoảng trống cuối trang để trượt được. Máy bật giảm chuyển động thì nhảy thẳng tới, không trượt. Code: `rerender` và `filterTop` trong `src/js/app.js`.
- **Kiểm thử:** `scripts/filter-jump-test.js` (docs/03 mục 4). Trang mới có hàng lọc thì thêm vào `CASES`.
- Không đổi nội dung, không có phần admin mới; tour không đổi (các chỗ tour chỉ vẫn giữ nguyên).


## Audit giao diện, bố cục, trùng lặp, tốc độ (13/12/2026)

Soát toàn bộ app học viên (38 trang) và admin (24 mục) ở máy tính 1280px và điện thoại 390px bằng công cụ dò tự động (tràn ngang, nút đè chữ, thẻ lệch cao, chữ bị cắt, chữ vỡ cột) rồi xem ảnh từng trang. Đã sửa:

- **Chữ vỡ cột**: khối có icon + chữ + chữ in đậm dùng `display:flex` làm mỗi đoạn chữ thành một cột hẹp (Lộ trình: “Lộ trình đang quá dày…”, màn xong phần trong buổi học, số danh hiệu). Sửa: bọc phần chữ trong `<span>`. `scripts/smoke-test.js` kiểm lỗi này trên mọi trang chính.
- **Khung giá trang khóa chưa mua** (vd APTIS B1): nút “Thêm vào giỏ” đè chữ “/ 6 tháng”. Mọi khung giá lớn giờ cùng một bố cục với khung có ưu đãi: giá ở trên, hai nút chia đều ở hàng dưới (`.price.big`).
- **Khóa lặp hai lần ở trang Khóa học**: khóa có thẻ ưu đãi ở mục Khóa đã sở hữu không lặp lại trong mục Khóa học khác; nếu khóa đó cũng là khóa gợi ý thì dòng “Gợi ý cho bạn: …” hiện ngay trên thẻ ưu đãi (bước tour `reco` chỉ vào dòng này).
- **Đề nằm chơ vơ ở Thi thử / Luyện tập**: nhóm đề theo khóa (`.grp-flow`) đứng cạnh nhau khi ít đề, cột thẳng hàng giữa các nhóm.
- **Bảng cấu trúc đề trên điện thoại** (Thi thử, tab Cấu trúc đề): bảng 4 cột thành từng khối theo kỹ năng, nhãn cột đứng trước giá trị.
- **Ô thời hạn** (Trang chủ, Hồ sơ): số cột theo số ô và bề ngang khung (`container query`), không còn ô Module nằm lẻ hàng cuối; điện thoại 2 cột, ô lẻ trải hết hàng.
- **Phương thức thanh toán**: 4 cách thì 2×2 (trước đây 3 + 1 lẻ).
- **Tên khóa dài** (APTIS B1 Fast Track): nhãn “Chưa mua” vẫn ở góc phải như thẻ khác.
- **Thang điểm** “4.0–5.5”, “6.0–8.0” không bị ngắt giữa dải số (`A.escNw`).
- **Lộ trình trên điện thoại**: số ngày đến ngày thi thành dải ngang như Trang chủ, chữ không còn bị ép thành cột hẹp.
- **Nút ở khối chào Trang chủ, nút ở màn xong phần** trên điện thoại: cùng bề ngang, không lệch.
- **Sổ câu sai**: mũi tên mở/đóng luôn ở góc trên phải; nút lọc cùng kiểu với hàng lọc ở các trang khác (nền màu nhấn thay vì nền đen).
- **Nhãn tiếng Anh “Recommended”** ở trang mua và gia hạn → “Nên chọn”, sửa được trong admin (Trải nghiệm học viên › Chữ trên app › Nhãn gói nên chọn, khóa `UI_TEXT.bestLabel`).
- **Admin, Tổng quan trên điện thoại**: số liệu 2 ô một hàng.
- **Trình soạn trên điện thoại**: ba thẻ Khóa học / Luyện tập / Thi thử không dính chữ, nút Xuất bản không bị cắt.
- **Tốc độ admin**: menu trái tính lại “mục có thay đổi” cho từng dòng menu (so sánh JSON toàn bộ nội dung khoảng 50 lần) mỗi lần vẽ trang, mất khoảng 1 giây mỗi lần chuyển mục. Giờ tính một lần mỗi lần vẽ: mở admin từ ~1,9 giây còn ~0,9 giây (máy dev, không giả lập chậm).

Cố ý chưa sửa (lý do ghi ở docs/04, mục Audit 13/12).

## Sổ tay hướng dẫn bằng ảnh (14/12/2026)

- **Mô tả:** thay video giới thiệu. Hai cuốn: **Sổ tay học viên** (8 chương, 30 trang: Bắt đầu, Khóa học và buổi học, Luyện tập, Thi thử, Module khác, Lộ trình và tiến độ, Hồ sơ và mua khóa, Đăng ký thi và hỗ trợ) và **Sổ tay quản trị** (7 chương, 24 trang: Làm quen, Soạn nội dung, Bán hàng và thanh toán, Học viên và kỳ thi, Cài đặt app, Bạn đồng hành và hướng dẫn, Lưu và xuất bản). 97 ảnh chụp thật.
- **Mỗi trang:** câu mở đầu, nút Mở màn hình này, ảnh máy tính (và điện thoại với cuốn học viên) có số tròn đỏ, lời giải thích đánh số, mẹo cuối trang (lời bé), nút trang trước/sau và Mục lục. Rê chuột hoặc chạm vào số thì sáng cả ô trên ảnh lẫn dòng giải thích; bấm ảnh để phóng to (Esc đóng).
- **Tra cứu:** trang mục lục chia chương, đánh số 1.1, 1.2…; ô tìm kiếm (không cần dấu) tìm trong tên trang, lời mở đầu và từng dòng giải thích; trên màn hình rộng có mục lục bên trái.
- **Ở đâu:** app: menu **Sổ tay hướng dẫn** (`#/so-tay`, `#/so-tay/<trang>`), điện thoại: thẻ Sổ tay hướng dẫn trong Hồ sơ; admin: **Hướng dẫn nhân sự › Sổ tay bằng ảnh** (`#/so-tay`, xem cả hai cuốn); bản in/PDF: `huong-dan/index.html`.
- **Đọc rộng:** trên máy tính có nút tròn đỏ nhạt có mũi tên ở khe giữa menu trái và nội dung (cùng nút với mép sidebar Nội dung khóa học, nơi nút này bấm để thu gọn/mở và kéo để đổi độ rộng), luôn hiện ở mép phải menu, khi menu ẩn thì nằm sát mép trái màn hình; bấm để ẩn/hiện menu trái, mũi tên đổi chiều. Ảnh máy tính tối đa ~1100px, ảnh điện thoại đứng một mình giữ khổ điện thoại (340px) và nằm giữa, khi ẩn thì nội dung rộng hơn và mục lục sổ tay luôn hiện. Mục lục tự tô sáng và cuộn trang đang xem vào giữa (mở bằng link, bấm trước/sau, bấm trong mục lục). Nhớ lựa chọn (`localStorage itts-gbwide`). Thanh cuộn mục lục sổ tay, menu trái app và admin dùng chuẩn thanh cuộn mảnh màu đỏ như sidebar Nội dung khóa học.
- **Bản in/PDF** luôn nền trắng chữ tối, kể cả khi máy để giao diện tối.
- **Sửa được:** admin › Hướng dẫn nhân sự › Sổ tay bằng ảnh › thẻ *Sửa nội dung* (mỗi trang một dòng) và *Tên các sổ tay*; trong app bật Chế độ sửa, Sửa trang này. Tour: bước Trợ giúp ở Trang chủ nhắc Sổ tay; tour admin chính có bước Sổ tay bằng ảnh.
- **File:** `src/js/data/guidebook.js`, `src/js/data/guidebook-shots.js` (sinh ra), `src/js/guidebook.js` (vẽ dùng chung app/admin), `scripts/guidebook/` (chụp ảnh, xem README).

## Tự đánh giá cuối buổi: nút chọn có chữ (14/12/2026)
- **Lỗi cũ:** trang Tự đánh giá dùng bảng 4 cột (Tôi có thể… / Chắc chắn / Chưa chắc / Nếu chưa chắc). Trên điện thoại bảng bị chuyển thành khối và ẩn dòng tiêu đề, nên mỗi tiêu chí còn 2 nút tròn xếp dọc không có chữ, lệch và rớt hàng.
- **Bây giờ:** mỗi tiêu chí là một dòng: chữ tiêu chí, bên phải là thanh chọn dạng viên `.sh-seg` (cùng mẫu với thanh chọn bé, chọn khóa gia hạn) gồm **Chắc chắn** (xanh) / **Chưa chắc** (vàng), bấm lại để bỏ chọn. Dưới là dòng gợi ý có icon bóng đèn “Nếu chưa chắc: …”, đậm hơn khi đã chọn Chưa chắc. Điện thoại: thanh chọn nằm ngay dưới tiêu chí, thẳng lề trái (không đủ chỗ đứng cạnh chữ).
- **Sửa được:** tiêu chí và gợi ý ôn lại vẫn ở admin › buổi học › Tự đánh giá cuối buổi (hoặc Sửa trang này trên app). Chữ 2 nút và nhãn “Nếu chưa chắc:” ở admin › Cài đặt › Quy tắc học (`selfYes`, `selfNo`, `selfTip`).
- **File:** `src/js/views/lesson.js` (`selfPage`), `src/css/app.css` (`.self-row`, `.self-seg`, `.self-tip`), `src/js/data/settings.js`.

## Early bird: giá ưu đãi chung trong một khung giờ (14/12/2026)
- **Sửa 16/12/2026 (Early bird bán 0đ)**: trước đây ô giá trong admin là ô số không xóa trống được, giá mặc định 0, nên bật Early bird là thành tặng miễn phí. Nay: ô trống = giữ giá thường (`A.ebNum`, cả `priceFull`); gõ "1.990.000" hiểu là 1990000; dưới ô có nút **Giữ giá thường** và dòng nhắc đỏ khi để 0đ hoặc thấp hơn 10% giá thường; khung xem trước nhắc khi 0đ và khi bật mà chưa có giá nào. Cả hai ô trống thì không có ưu đãi, dải không hiện. Ô nào trống thì chữ trên dải tự bỏ vế câu nói về giá đó (`A.ebDrop`), không ghi "Khóa lẻ còn <giá thường>". Website dùng đúng quy tắc này (site.js, render.js, sync-from-app.js). Đợt 0đ đang chạy đã tắt theo lựa chọn của anh.
- **Cấu hình** (`A.EARLY` ở account.js): `on`, `start` (năm-tháng-ngày giờ:phút, giờ Việt Nam), `hours` (mặc định 48), `price` (đồng; **để trống = giữ giá thường**, 0 = miễn phí; mặc định để trống), `label`, `title`, `text`, `btn` ({gia} = giá ưu đãi, {gio} = số giờ). Mặc định tắt.
- **Khung giờ chung cho mọi người**: `A.early()` chỉ trả ưu đãi khi đang bật và giờ hiện tại nằm trong [start, start + hours). Trước giờ và sau giờ đều không hiện, không giảm. Không có kiểu "đếm ngược từ lúc mới thấy" để đồng hồ luôn trung thực.
- **Áp giá** (`A.earlyPrice`, `A.orderCalc`): Khóa lẻ mua mới hoặc mua lại khóa đã hết hạn lấy giá Early bird; gia hạn khóa còn hạn giữ giá thường. Trọn bộ (mua mới và nâng cấp) và Trọn bộ + Mentor: xem mục audit vòng 2 bên dưới (chính sách hiện hành). Đơn 0đ đi đường "Không cần thanh toán" có sẵn.
- **Hiện ở đâu**: dải `A.earlyBanner()` (kiểu `.exp-note` + đồng hồ `.up-cd` + nút) ở Trang chủ và đầu trang Khóa học; giá gạch + giá Early bird + đồng hồ trên thẻ khóa chưa mua (`A.planPrice`) và ở danh sách gói trang thanh toán. Hết giờ đồng hồ có sẵn tự vẽ lại trang, dải và giá giảm biến mất.
- **Admin**: Bán hàng › **Early bird** (`#/early-bird`), có hướng dẫn quản trị 3 bước. Sửa trực tiếp trên app: bật Sửa trực tiếp tại giao diện, dải Early bird có nút "Sửa".
- **Tour**: trang Khóa học thêm bước "Early bird" (chỉ hiện khi đang có ưu đãi, không có thì tour tự bỏ qua).
- **Website giới thiệu** (repo itts-app-web-info) đọc `A.EARLY` khi đồng bộ, và đọc thêm bản đã xuất bản (`content-data.js` của app) ngay lúc người xem mở trang, nên bật trong admin rồi xuất bản là web hiện dải Early bird, không cần chờ đồng bộ.

## Được tư vấn trước trong hộp Mua thêm (15/12/2026)
- **Mô tả:** hộp **Mua thêm** (nút + ở thẻ Thời hạn, nút Mua thêm / Gia hạn ở Hồ sơ) có lựa chọn đầu tiên **"Được tư vấn trước · Chưa chọn gói, cần hỏi thêm"** ở cả 3 tab Gói app, Mentor, Module, giống popup đăng ký của website giới thiệu. Chọn nó thì bỏ chọn gói, ô tổng tiền thay bằng ô **Họ và tên**, **Số điện thoại (Zalo)** (lấy sẵn từ Hồ sơ), **Bạn muốn hỏi gì** (không bắt buộc), nút Thanh toán thành **Gửi yêu cầu tư vấn**. Kiểm họ tên đủ 2 chữ, số điện thoại 10 số bắt đầu bằng 0; sai thì báo ngay dưới ô, hộp không đóng. Gửi xong hiện hộp báo đã gửi (bé vui); họ tên, số điện thoại điền vào Hồ sơ nếu Hồ sơ còn trống. Bấm lại một gói là quay về Thanh toán.
- **Cấu hình:** `A.CONSULT` (data/settings.js): `on`, `title`, `sub`, `intro`, `notePh`, `ok`, `doneTitle`, `doneText`. Admin: **Bán hàng › Được tư vấn trước** (`#/tu-van-truoc`), tắt "Đang dùng" để ẩn lựa chọn. Sửa trực tiếp trên app: bật Sửa trực tiếp tại giao diện, chọn Được tư vấn trước, bấm "Sửa lựa chọn tư vấn".
- **Danh sách yêu cầu:** admin **Việc cần xử lý › Yêu cầu tư vấn** (`#/yeu-cau-tu-van`), số đỏ trên menu là yêu cầu mới. Cột Gửi lúc, Học viên (tên, số gọi được), Đang xem (tab và khóa lúc gửi, vd. "Gia hạn khóa VSTEP B1"), Muốn hỏi, Trạng thái (Mới, Đã liên hệ, Đã mua, Chưa mua), xóa. Có hướng dẫn quản trị 2 bước và việc "Gọi lại học viên cần tư vấn" trong Sổ tay công việc.
- **File chính:** `src/js/account.js` (`A.showShop`, `A.consults`, `A.saveConsults`), `src/admin/admin.js` (`consults()`), `src/js/data/admin-tour.js`, CSS `.sh-consult`, `.sh-cs`.
- **Dữ liệu:** `localStorage['itts-consults']` (giữ 300 yêu cầu gần nhất): `{ id, at, name, phone, note, topic, tab, status }`.
- **Giới hạn:** bản demo chưa có máy chủ nên admin chỉ thấy yêu cầu gửi từ cùng trình duyệt; chưa báo cho nhân viên sales khi có yêu cầu mới (xem 04).


## Cách bán mới: Khóa lẻ, Trọn bộ, nâng cấp trả chênh lệch (15/12/2026)
- **Vì sao:** anh thấy cách bán cũ rối (mỗi khóa một giá, một hạn; Combo Toàn diện gắn 1 khóa; ưu đãi 50% từng khóa). Anh chốt đề xuất, bảng chi tiết ở Google Sheet "ITTs App - Bảng sản phẩm, giá và chính sách bán" (tab Sản phẩm và giá, tab Chính sách).
- **Người mua trả lời 3 câu:** thi gì (VSTEP / APTIS) → một khóa hay cả lộ trình → có thêm Mentor không. Trang thanh toán của một khóa chia 2 nhóm gói: "Chỉ khóa này" (Khóa lẻ 6 / 12 tháng) và "Cả lộ trình VSTEP · 4 khóa" (Trọn bộ, Trọn bộ + Mentor). Dưới danh sách là chính sách đổi khóa (`UI_TEXT.swapNote`).
- **Dữ liệu** (`A.APP_PLANS`, account.js): `bundle: true` = Trọn bộ (mở cả `A.PATHS[kỳ thi]`), `mentorMonths` = tháng Mentor kèm theo, `giftMentor` / `giftModule` = quà. Tên và mô tả dùng `{kythi}`, `{n}`. Hàm: `A.coursePlans()` (Khóa lẻ), `A.bundlePlans()`, `A.pathOf(exam)`, `A.planName`, `A.bundleQuote(P, exam)` (mua mới / nâng cấp / đã có), `A.units()` (gộp các khóa của một Trọn bộ thành một đơn vị thời hạn).
- **Tài khoản:** mỗi khóa trong Trọn bộ là một dòng `S.account.items` có `bundle: 'VSTEP'`, cùng `at`, `months`, `ext`; `paid` = số đã trả (cộng dồn khi gia hạn) để tính phần chênh lệch khi nâng cấp. Gia hạn một khóa thuộc Trọn bộ là gia hạn cả bộ.
- **Nâng cấp:** đã có khóa lẻ còn hạn cùng kỳ thi thì mua Trọn bộ chỉ trả giá Trọn bộ trừ tổng `paid` của các khóa đó (không âm); hạn mới 12 tháng từ ngày nâng cấp cho cả bộ. Thẻ ở trang Khóa học (`A.upsellCard`, thay thẻ giảm 50%) và lựa chọn "Nâng lên Trọn bộ" trong hộp Mua thêm. `A.UPSELL.off` = giảm thêm có thời hạn (đồng hồ chỉ hiện khi có giảm thêm).
- **Trang Khóa học:** kỳ thi chưa có khóa nào có thẻ Trọn bộ ở đầu mục Khóa học khác (`A.bundleCard`, `data-tour-at="bundle"`); thẻ khóa ghi thêm dòng "hoặc Trọn bộ 4 khóa ...".
- **Mentor kèm Trọn bộ** (`S.mentor.pend`): chưa chạy cho tới khi học viên bấm **Bắt đầu Mentor** (ô Mentor ở thẻ Thời hạn, biên nhận). `A.startMentor()`. Mua Mentor riêng vẫn tính từ ngày mua.
- **Quà:** buổi Mentor định hướng cộng vào Mentor theo buổi; module quà (`S.giftMods`) là module đầu tiên học viên chọn có giá 0đ (hộp Mua thêm tab Module, ô Module có nút Chọn module).
- **Module:** thêm giá cả bộ `A.MODULE_ALL` (790.000đ, admin › Bán hàng › Bảng giá › thẻ Module), lựa chọn "Cả 6 module" trong hộp Mua thêm khi chưa có module nào.
- **Early bird:** thêm `EARLY.priceFull` (giá Trọn bộ; để trống = giá thường), `{giatb}` trong chữ. Áp cho gói nào: xem mục audit vòng 2 (chính sách hiện hành).
- **Hộp Mua thêm giữ bố cục cố định:** lúc mở đo chiều cao lớn nhất của mọi tab / lựa chọn, khung nội dung giữ chiều cao đó, ô tổng tiền dồn đáy, đổi tab hay đổi lựa chọn không làm hộp nhảy (anh góp ý 15/12). Giá gạch nằm trên giá mới để chữ gói không bị ép trên điện thoại.
- **Bản nháp / xuất bản cũ:** `A.contentFill` tự đổi `APP_PLANS` cũ (không có Trọn bộ) sang bảng mới, giữ giá Khóa lẻ đã sửa; `UPSELL` cũ (có `pct`) lấy lại chữ mới.
- **Admin:** Bán hàng › Bảng giá › Gói khóa học (bật Trọn bộ, tháng Mentor, quà), Gợi ý & nâng lên Trọn bộ, Early bird (thêm Giá Trọn bộ), Bảng giá › Module (thêm Giá cả bộ module); Chữ trên app › Chính sách đổi khóa. Tour quản trị, Sổ tay bằng ảnh (chụp lại trang Khóa học, Thanh toán, Đổi giá, Gợi ý) đã cập nhật.
- **Tour app:** trang Khóa học: bước "Nâng lên Trọn bộ" (thẻ nâng cấp) và bước mới "Trọn bộ cả lộ trình".
- **Dữ liệu mẫu:** khóa VSTEP B2 của tài khoản mẫu đổi thành gói 6 tháng (490.000đ) để giá nâng cấp mẫu hợp lý (1.290.000 − 980.000 = 310.000đ).
- **Website giới thiệu:** cần làm theo cùng dữ liệu (3 thẻ: Khóa lẻ, Trọn bộ, Trọn bộ + Mentor; nút Chưa chắc, cần tư vấn).

## Mở Early bird 48 giờ và nút Trang quản trị trên thanh trên (15/12/2026)

- **Early bird đang mở** từ 11:05 ngày 15/12/2026 (giờ Việt Nam), 48 giờ, tới 11:05 ngày 17/12/2026: Khóa lẻ 0đ, Trọn bộ 0đ (nâng cấp cùng giá người mới, Trọn bộ + Mentor 700.000đ, gia hạn khóa còn hạn giữ giá thường; xem mục audit vòng 2). Đặt trong `content-data.js` (khóa `EARLY`), sửa hoặc tắt ở admin › Bán hàng › Early bird rồi xuất bản lại. Website giới thiệu đọc cùng file này nên đếm ngược trùng giờ.
- **Nút Trang quản trị** (16/12/2026: nay là bánh răng mở menu Vào trang quản trị / Sửa trực tiếp, `A.adminToggle` trong `adminmode.js`) chuyển từ cuối sidebar ra thanh trên cùng, bên phải (`.chip-adm`, hiện khi `A.SHOW_ADMIN_LINK`). Máy tính rộng hiện icon bánh răng + chữ "Quản trị", màn hẹp và điện thoại chỉ hiện icon. Trước đây điện thoại không có lối vào admin. Tour có thêm chỗ chỉ "Thanh trên: Trang quản trị" (`data-tour-at="admin"`).

## Thanh toán đồng bộ với popup đăng ký trên website (15/12/2026)

- **Lý do giảm giá** dưới "Tổng thanh toán" (`whyOff` trong checkout.js, `.co-why`): "Early bird · còn hh:mm:ss" đếm theo giây (dùng `[data-upcd]` có sẵn), "Mã X · giảm Y", hoặc "Mã X · mã không giảm thêm" khi đơn đã 0đ. Điện thoại hiện ở thanh tổng tiền dính dưới (`.co-why-bar`). Dòng "Mã ... −0đ" không hiện nữa. Chữ sửa ở admin › Trải nghiệm học viên › Chữ trên app (`UI_TEXT.whyEarly`, `whyPromo`, `whyPromoNone`).
- **Danh sách khóa trong Trọn bộ** (`A.bundleInc`, `.co-inc`): nhóm "Cả lộ trình" ở trang thanh toán hiện "Gồm các khóa: A2 · B1 · B2 · Luyện đề" (theo `PATHS`) và "12 tháng, một hạn chung" (`UI_TEXT.bundleInc`, `bundleTerm`).
- **Dấu gợi ý** (`A.bestMark`): dòng chọn gói ở thanh toán, hộp Mua thêm, gia hạn, Mentor không còn chữ "Nên chọn"; thay bằng huy hiệu tròn 20px ngôi sao trắng trên nền màu nhấn ở góc trên bên phải, chữ `bestLabel` thành title và chữ cho trình đọc màn hình. Nhãn trên thẻ khóa (trang Khóa học) vẫn giữ chữ.
- Mã giới thiệu (`A.PROMOS`) giữ nguyên cấu trúc; website băm mã (FNV-1a mã viết hoa) và tính như `A.orderCalc`.

## Sửa theo audit vòng 2 (15/12/2026)

- **Nâng cấp trong Early bird cùng giá người mới** (chính sách anh chốt, chuyển qua thread audit): `A.earlyBundle(P)` áp cho mọi người, kể cả đang có khóa lẻ còn hạn hay đã hết hạn. `A.bundleQuote` trả thêm `early`, `normal`, `paid`; khi `early` thì không trừ tiền đã trả nữa (giá Early bird đã thấp hơn). Thẻ nâng cấp dùng chữ `UPSELL.textEarly` và dòng dưới giá `UI_TEXT.upEarlyCard`; dòng đơn hàng ghi `UI_TEXT.upEarly` ("Early bird: giá như người mới"). Khóa lẻ đã hết hạn mua lại cũng được giá Early bird; gia hạn khóa còn hạn giữ giá thường.
- **Trọn bộ + Mentor trong Early bird** giảm đúng phần giảm của Trọn bộ: giá gói − (giá Trọn bộ − giá Early bird Trọn bộ). Đang mở 0đ thì 1.990.000 − 1.290.000 = 700.000đ, không còn rẻ hơn khi mua Trọn bộ 0đ rồi thêm Mentor 3 tháng (1.350.000đ).
- **Trang thanh toán có dải Early bird** (`A.earlyBanner(true)`, không nút "Chọn khóa").
- **Giỏ hàng**: khóa cùng kỳ thi với một Trọn bộ trong cùng đơn hiện "Đã gồm trong Trọn bộ" (`UI_TEXT.inBundle`) thay giá 490.000đ.
- **Thẻ nâng cấp**: bấm bất kỳ đâu trên thẻ đều mở Thanh toán với Trọn bộ chọn sẵn (trước đây bấm ngoài nút thì mở trang khóa Luyện đề). Nút "Sửa thẻ" khi bật Sửa trực tiếp vẫn mở trình soạn.
- **Lời nhắc hết hạn của bé** không bật ở trang danh sách Khóa học (trước che dòng giá nâng cấp).
- **Không hoàn tiền**: thêm "Học phí không hoàn lại." vào `UI_TEXT.swapNote`.
- **Câu chữ khớp web**: mô tả APTIS B1 không còn "đề mẫu chính thức"; bỏ "chữa 1-1" trong mô tả khóa, lộ trình, tên buổi APTIS (1-1 chỉ có ở Mentor); Sổ tay ghi mỗi buổi khoảng 45 phút.

## Số liên hệ mới (15/12/2026)

- `A.CONTACT` thêm trường `zalo` (0359 253 864); hotline ghi 0907 345 178. Hồ sơ › Liên hệ trung tâm có dòng Zalo (mở zalo.me). Sửa ở admin › Thông tin trung tâm (ô "Zalo (số điện thoại)").
- Cách ghi số thống nhất mọi nơi (app, web): Hotline **0907 345 178** (tel:0907345178), Zalo **0359 253 864** (https://zalo.me/0359253864).

## Fanpage thứ hai, nháp cũ không che thông tin trung tâm, chữ có vần (15/12/2026)

- `A.CONTACT.facebook2` (facebook.com/thetutorseducation) bên cạnh `facebook` (ieltsthetutors); Hồ sơ › Liên hệ trung tâm hiện 2 dòng Fanpage. Admin › Thông tin trung tâm có 2 ô fanpage.
- `CONTACT` vào `FILL0` của content.js: bản nháp / bản xuất bản cũ thiếu ô (Zalo, fanpage 2) hoặc để trống thì lấy giá trị đang chạy; hotline ghi kiểu cũ (0907345178, 090 7345178) tự đổi thành 0907 345 178. Admin đọc qua cùng hàm nên ô không còn trống.
- Chữ tiêu đề và câu kêu gọi chính viết lại theo lối có vần tự nhiên như website, đều sửa trong admin: lời chào Trang chủ (`UI_TEXT.heroTitle` "Hôm nay học gì? Bấm vào là đi", `heroNote`), dòng dưới Khóa học khác (`otherNote` "Học một khóa vừa cần, hay trọn lộ trình cho chắc phần."), nút thẻ Trọn bộ (`bundleBtn` "Học trọn lộ trình"), giỏ trống (`cartEmptyTitle`, `cartEmptyText`), Early bird (`EARLY.title` "Chỉ {gio} giờ thôi, nhanh tay kẻo lỡ", `text`, `btn` "Chọn khóa ngay", cả trong `content-data.js` nên web đọc theo), thẻ nâng cấp (`UPSELL.text`, `textEarly`), lời mời tư vấn (`CONSULT.intro`).
- Xóa thư mục `admin-next/` (bản admin Next.js đã hủy) và tài liệu 07.

## Sửa theo audit vòng 3 (15/12/2026)

- **Khóa lẻ đã hết hạn vẫn thấy thẻ Trọn bộ** của kỳ thi đó (`A.bundleCard` chỉ ẩn khi đã có Trọn bộ hoặc có khóa lẻ còn hạn, vì lúc đó đã có thẻ nâng cấp), giá Early bird như người mới.
- **Gia hạn giữ giá thường**, kể cả khóa đã hết hạn (khớp web "Gia hạn theo giá thường"); muốn giá Early bird thì chọn Trọn bộ. Thay cho ghi chú vòng 2.
- **"Học phí không hoàn lại"** (`UI_TEXT.noRefund`) ở gia hạn, nâng cấp; giỏ và đơn nhiều khóa hiện `swapNote` (đã gồm câu không hoàn lại).
- **Thanh toán mở từ thẻ nâng cấp:** tiêu đề "Nâng lên Trọn bộ {kỳ thi}", dòng dưới nêu khóa đã có; đang chọn Trọn bộ thì nhóm Cả lộ trình lên trước để gói đã chọn nằm ngay màn đầu, nhóm khóa lẻ thành "Hoặc chỉ mua khóa …". Biên nhận không bật toast nữa (từng đè mã đơn).
- **Thẻ Luyện đề, lộ trình:** "có bài mẫu và tiêu chí tự chấm Nói, Viết", Mock "đáp án và tự chấm" (Viết, Nói học viên tự chấm, chữa 1-1 chỉ có ở Mentor).
- **Thời lượng buổi cho website:** `A.lessonMins` nhận cả mã khóa (web đồng bộ gọi bằng mã); trước đây gọi bằng mã luôn ra 45. Số chuẩn là số app tính từ bài đã soạn.
- **Số đề:** app không có câu giới thiệu kiểu "có X đề"; bộ đếm ở Luyện tập, Thi thử là số thật, giữ nguyên.

## Early bird: bỏ giữ chỗ, kích hoạt 1/2027 (15/12/2026)

- Anh đã bỏ ý "đăng ký hôm nay là giữ chỗ, kích hoạt khi ra mắt". Early bird giữ như app đang chạy: mua xong học ngay, hạn tính từ ngày mua. Không còn `EARLY.activate`, `EARLY.hold`.

## Sửa theo audit vòng 4: logic giá và quyền (15/12/2026)

- **Chặn vào bài theo quyền:** `A.courseAccess(cid)` ('on' còn hạn, 'exp' hết hạn, 'none' chưa mua), `A.sessionOpen(cid, sid)`. Chưa mua hoặc hết hạn chỉ học thử `RULES.trialSes` buổi đầu (mặc định 1); buổi khác hiện trang `A.lessonLockView` (bé + lời nhắn + nút Mua khóa / Gia hạn khóa + Về trang khóa). Trang khóa ghi "Chưa mua · học thử 1 buổi đầu" hoặc "Đã hết hạn · học thử 1 buổi đầu". Người soạn (xem trước, Sửa trực tiếp) vẫn vào mọi buổi. Chữ sửa ở admin › Cài đặt › Quy tắc học (`trialSes`, `lockNoneTitle`, `lockNoneText`, `lockExpTitle`, `lockExpText`).
- **Chốt giá lúc tạo đơn:** bấm Thanh toán sang bước QR thì ghi `S.lockAt`; `A.orderCalc` tính giá (Early bird) theo giờ đó (`A.priceAt`), nên Early bird hết giờ giữa lúc quét QR thì đơn vẫn giữ giá, dòng lý do ghi `UI_TEXT.whyLocked`. Quá thời gian giữ đơn (`PAYMENT.holdMins`) thì không xác nhận được: quay về bước chọn gói, giá tính lại, báo `UI_TEXT.holdExpired`.
- **Hai tab:** `store.js` nghe sự kiện `storage`, tab kia ghi thì đọc lại và vẽ lại màn hình; `finish()` đọc lại (`store.reload()`) trước khi ghi đơn. Không còn mất đơn khi mở 2 tab.
- **Khóa lẻ hết hạn mua lại trong Early bird** có giá người mới, dòng đơn ghi "Mua lại 6/12 tháng" (không gọi là gia hạn). Thẻ khóa (`A.planPrice`) dùng cùng quy tắc: khóa lẻ hết hạn hiện giá gạch, giá Early bird và đồng hồ; khóa thuộc Trọn bộ đã hết hạn giữ giá gia hạn thường (mua lại Trọn bộ thì có giá Early bird). Gia hạn khóa còn hạn và gia hạn cả Trọn bộ giữ giá thường.
- **Nâng cấp không rút ngắn hạn:** hạn chung của Trọn bộ lấy mốc xa hơn giữa hôm nay + 12 tháng và hạn dài nhất của khóa lẻ đang có (cộng tháng `ext`). Giá vẫn là Trọn bộ trừ tiền đã trả, không âm.
- **Giỏ:** phần Tạm tính có dòng lý do giảm và đồng hồ Early bird, hết giờ tự tính lại tổng. Chọn 2 Trọn bộ khác nhau cùng kỳ thi thì các khóa đổi theo gói vừa chọn và báo `UI_TEXT.bundleSwap`; tính tiền giữ gói cao hơn.

## Cỡ hiển thị gọn hơn trên máy tính (15/12/2026)

- Trên màn từ 1024px trở lên, app và trang quản trị mặc định hiện ở cỡ 90%, giống như người dùng tự thu nhỏ trình duyệt xuống 90%: chữ, nút, khoảng cách đều nhỏ lại theo cùng tỉ lệ, mỗi màn chứa được nhiều nội dung hơn, trông thoáng hơn.
- Điện thoại và máy tính bảng dọc (dưới 1024px) giữ 100% để chữ không quá nhỏ.
- Chỉnh trong admin: Cài đặt › Cỡ hiển thị (`A.DISPLAY.uiZoom`, 70 đến 110; 100 = cỡ gốc). Lưu xong, chuyển sang trang khác là thấy cỡ mới.
- Người học vẫn tự phóng to, thu nhỏ trình duyệt được như bình thường; mức của app nhân thêm vào mức của trình duyệt.

## Bố cục admin mới (15/12/2026, menu thay lại 16/12/2026)

- **Vì sao:** menu cũ 15 nhóm, chữ "Khóa học" xuất hiện hai lần, hướng dẫn rải 3 nơi, việc xử lý hằng ngày lẫn với tài liệu. Ngày 15/12 nhóm theo việc nhân sự làm; ngày 16/12 sắp lại tiếp theo đề xuất kiến trúc menu đã duyệt (mỗi khóa, mỗi module một trang có thẻ). Menu hiện tại: xem mục **Menu quản trị theo việc (16/12/2026)** ở cuối file.
- **Bỏ:** mục "Màn chọn bé lần đầu" (chỉ là link, câu tự giới thiệu sửa ở Bạn đồng hành).
- **Đường dẫn:** id mục và đường dẫn `#/...` của từng trang giữ nguyên (trừ `#/module`, `#/khoa-hoc` nay là danh sách module, danh sách khóa; xem mục cuối file) nên link cũ, link Sửa trực tiếp trên app vẫn đúng.
- **Admin web** (repo itts-app-web-info) sắp lại cùng kiểu: Hôm nay, Việc cần xử lý, Trang, Khối giới thiệu app, Khối giá & đăng ký, Khối uy tín & hỏi đáp, Ưu đãi & ra mắt, Cài đặt (tên nhóm đổi 16/12/2026). Hai admin tách riêng hoàn toàn (không có link qua lại), dữ liệu và code riêng, chỉ giống nhau ở tên nhóm, thứ tự để nhân sự quen tay.
- **Hướng dẫn cập nhật theo:** tour chính trang quản trị (bước menu, Việc cần xử lý, Cài đặt; thêm vào `A.ADMIN_TOUR_NEW` để người đã xem tour vẫn thấy bước mới), Sổ tay công việc, Sổ tay quản trị bằng ảnh (chữ). Ảnh chụp sổ tay quản trị cần chụp lại bằng `scripts/guidebook` khi tiện.
- **Sidebar gọn (15/12/2026, cả admin app và admin web):** mỗi nhóm là một dòng bấm mở/đóng; mặc định chỉ mở nhóm chứa trang đang xem (và nhóm vừa bấm mở, nhớ trong phiên). Nhóm đang đóng vẫn hiện số đỏ (việc mới) và chấm vàng (chưa xuất bản). Mục con thụt vào, không icon, cao gọn hơn, nên menu không phải cuộn trên laptop 1366×768. Hướng dẫn quản trị chỉ vào một mục trong nhóm đang đóng thì tự mở nhóm đó (`A.admReveal`, gọi từ `src/js/tour.js`). Code: `nav()` trong `src/admin/admin.js`, CSS `.ad-gh`, `.ad-gi` trong `src/admin/admin.css` (admin web chép cùng CSS sang `assets/admin/admin.css`).
- **Sidebar cùng kiểu app học viên (16/12/2026):** admin app, Cổng Mentor (dùng chung mã admin) và admin web dùng cùng thông số với sidebar app (`.side`, `.nav-a` trong `src/css/app.css`): bề rộng gần như app (app 248px, admin 264px vì có thêm mũi tên nhóm và số việc mới), logo không có đường kẻ, dòng bo 12px, icon 20px theo màu chữ, rê chuột nền `--soft`, mục đang chọn nền `--acT` chữ `--acI` (admin không có màu bé nên rơi về đỏ). Khác có chủ ý: admin có nhóm thu gọn và dòng thấp hơn (38px, dòng con 30px) để 9 nhóm vừa laptop không phải cuộn; app có 9 mục nên dòng 48px. Trên điện thoại app dùng thanh tab dưới đáy, admin dùng menu trượt vì quá nhiều mục cho thanh tab. Admin web chép cùng CSS sang `assets/admin/admin.css`.
- **Logo trơn (16/12/2026, cả hai admin):** đầu sidebar chỉ còn logo, bỏ chữ “Quản trị nội dung” / “Quản trị website” cạnh logo; bấm logo về Tổng quan (app) hoặc Tổng quan (web).
- **Đầu trang gọn (16/12/2026, cả hai admin):** lời giới thiệu trang dài hơn khoảng 170 chữ chỉ hiện câu đầu, phần còn lại gập trong “Xem cách dùng” (`descHtml()` trong `src/admin/admin.js` và `assets/admin/admin.js` bên web, CSS `.ad-desc`). Chữ vẫn sửa ở `desc` của mục (app) hoặc `d` của trang (web) như cũ.
- **Rà soát 16/12/2026:** icon nhóm Cài đặt đổi sang bánh răng; bỏ chữ kỹ thuật trong mô tả (tương phản AA, 1024px, scripts/guidebook); Tài khoản mẫu chọn khóa chính bằng danh sách khóa thay cho gõ mã. Admin web: trang “Đăng ký nhận được” đổi tên “Đăng ký tư vấn”, nhóm Việc cần xử lý dùng icon hộp thư như admin app, Tổng quan dùng icon bảng điều khiển; ô mật khẩu xem đăng ký và lời báo lỗi viết lại cho nhân sự (không nhắc ADMIN_KEY, Apps Script); trang Xuất bản bỏ tên file kỹ thuật ở lời giới thiệu; trang Dữ liệu lấy từ app không còn tràn ngang trên điện thoại.
- **Chữ mới nối admin (16/12/2026):** Trải nghiệm học viên › Chữ trên app, thẻ “Trang chủ, mua hàng, mở bài học” có ô cho `heroNote` (biến {phut} = số phút một buổi của khóa đang học), `lessonLoading` (màn chờ mở bài), `lessonLoadFail` và `lessonLoadRetry` (báo và nút thử lại khi chưa tải được bài). Nhãn ô ở `KF.UI_TEXT` trong `src/admin/admin.js`.
- **Chuẩn ô nhập (16/12/2026, cả admin app và admin web):** nhãn ô viết một dòng như cũ trong `KF`/`F` (app) hoặc `f` của thẻ (web), nhưng hiển thị tách ra: phần trước là nhãn ngắn; phần trong ngoặc cuối nhãn hoặc sau “ · ” thành chữ gợi ý nhỏ dưới ô; các biến `{x} = mô tả` thành nút “Chèn:” bấm để chèn `{x}` vào đúng chỗ con trỏ (`splitLabel()`, `varChips()`). Bên web, biến ghi ở lời mô tả thẻ (`d`) cũng thành nút chèn cho mọi ô chữ trong thẻ. Ô ngày giờ (giá trị dạng `năm-tháng-ngày giờ:phút` hoặc nhãn có “giờ Việt Nam”) dùng bộ chọn ngày giờ của trình duyệt, vẫn lưu đúng dạng cũ; ô ngày (`năm-tháng-ngày`, hoặc khóa trong `DATEK`) dùng bộ chọn ngày. Chọn nhanh số (`QUICK`: số giờ Early bird và nâng lên Trọn bộ 1/2/3 ngày, cỡ hiển thị 90/100%), chọn khóa bằng chip (`CODES`: Khóa gợi ý do trung tâm chọn). Viết nhãn mới theo mẫu `Tên ngắn (gợi ý)` hoặc `Tên · gợi ý · {x} = mô tả`, không viết câu dài kiểu hướng dẫn trong nhãn.
- **Nhóm ô và xem trước (16/12/2026):** `FGROUPS` chia trang thành các thẻ có tiêu đề (Early bird: Thời gian / Giá ưu đãi / Chữ trên dải ưu đãi; Gợi ý & nâng lên Trọn bộ: Nâng lên Trọn bộ / Gợi ý khóa học tiếp). `FPREVIEW.EARLY` vẽ dải Early bird bằng đúng `A.earlyBanner()` của app với nội dung đang sửa, cập nhật khi gõ. Thêm trang dài thì khai báo nhóm ở `FGROUPS`.
- **Bỏ link qua lại giữa hai admin** theo yêu cầu: không còn nhóm Website giới thiệu ở admin app, không còn mục và nút Admin app ở admin web.


## Cổng Mentor, Mentor & phân ca, ảnh phòng, ô câu hỏi thu gọn (16/12/2026)

> Phần Lịch ca, phân phòng, ca trong tuần ở mục này đã bỏ cùng ngày: xem mục "Điều hành buổi mới, bỏ phân ca" ngay dưới. Admin "Mentor & phân ca" giờ là **Tài khoản Mentor**.

- **Cổng Mentor (`mentor.html`):** trang riêng cho giáo viên, tạo từ `admin.html` khi build (`scripts/build.sh` thay `src/admin/flag.js` bằng `src/admin/flag-mentor.js`: `ITTS_ADMIN=true`, `ITTS_PORTAL='mentor'`). Cùng mã `src/admin/admin.js`, nhánh `PORTAL` chỉ hiện 5 trang: **Tổng quan** `#/trang-chinh` (ca hôm nay hoặc ca tới, nút Bắt đầu ca, thống kê lượt hôm nay / 7 / 30 ngày, tổng phút, mức hiểu bài trung bình, học viên gặp gần đây, việc cần làm, phòng lúc này), **Điều hành buổi** `#/hang-cho-mentor` (như admin nhưng không có ô mật khẩu, cấu hình Zoom, nối phòng, cộng bù; chỉ phòng được phân có nút; tên trực cố định theo tài khoản), **Lịch ca** `#/lich-ca` (lưới tuần), **Học viên đã gặp** `#/hoc-vien-da-gap` (gom theo học viên, tìm, sửa ghi chú), **Báo sự cố** `#/bao-su-co` (loại sự cố, phòng, nội dung; danh sách đã báo). Đăng nhập bằng mã riêng (`localStorage itts-mp-key`, tên `itts-mp-by`, máy `itts-mp-cid`, tách với admin). Chưa nối máy chủ thì cổng chạy demo với tài khoản "Mentor mẫu"; đang dò máy chủ thì hiện "Đang mở cổng…", không vào tài khoản mẫu. Cổng không gửi cài đặt (`mentor_cfg`) lên máy chủ.
- **Máy chủ (`mentor.gs`):** `mqWho` nhận MENTOR_KEY (quản trị) hoặc mã Mentor (so `sha256('itts-mt|'+mã)` với `MENTOR_TEAM[].h`, máy chủ không lưu mã gốc). Mentor bị chặn `cfg, roomset, credit, team, teamset, issuedone` ("Việc này do quản trị làm."), chỉ điều khiển phòng được phân, tên trực ép theo tài khoản, không tắt hộ phòng người khác. Action mới: `me` (tài khoản, thống kê, sự cố đã báo), `issue` (ghi tab Sheet "Mentor su co"), `issuedone`, `team`, `teamset`. Thống kê ở Script Property `MT_STAT_<mã>` (số lượt, phút, theo ngày 35 ngày, tổng điểm hiểu bài), cập nhật khi Xong lượt và khi Mentor chấm.
- **Admin › Mentor › Mentor & phân ca (`#/mentor-phan-ca`):** link cổng (Chép link, Mở thử), thẻ từng Mentor (tên, Đang dùng / Tạm khóa, mã đăng nhập, phòng được điều hành, ca trong tuần, thống kê), Tạo mã đăng nhập (dạng `MT-XXXX-XXXX-XXXX`, lưu rồi hiện mã + link để chép), sự cố Mentor báo (số đỏ trên menu, nút Đã xử lý). Máy chủ chưa có ai thì điền sẵn danh sách gợi ý `MENTOR_ROOM.team` (hiện: Thầy Danh Phòng 1, Thầy Tín Phòng 2), bấm Tạo mã / Lưu là lưu lên máy chủ.
- **Cài đặt mới trong `MENTOR_ROOM`** (sửa ở Mentor › Khung giờ & phòng): `noteTpl` (mẫu lời dặn chèn nhanh), `docLib` (thư viện tài liệu gửi học viên), `issueKinds` (loại sự cố), `portalUrl` (link cổng), `team` (danh sách Mentor gợi ý), `rooms[].img` (ảnh góc thẻ phòng, có nút Tải ảnh lên, thu về 320×320).
- **Ảnh phòng trên trang Hỏi Mentor:** mỗi thẻ phòng có ảnh tròn ở góc phải, mặc định là nhân vật 3D đeo tai nghe có mic (`assets/mentor/mentor-1.png`, `mentor-2.png`, render bằng three.js); phòng chưa có Mentor trực thì ảnh xám, mờ. Có ảnh thật của Mentor thì thay ở Mentor › Khung giờ & phòng › Phòng › Ảnh. Nội dung đã lưu trước đó tự nhận ảnh mặc định theo mã phòng.
- **Ô câu hỏi thu gọn:** chưa có Mentor trực thì khối "Nhắn câu hỏi cho Mentor" chỉ hỏi "Bạn có câu hỏi muốn nhắn Mentor không?" với nút **Nhắn câu hỏi**; bấm mới mở ô viết, đính kèm và nút Gửi. Khi xếp hàng gặp Zoom, ô câu hỏi thu thành nút **Ghi trước câu hỏi cho Mentor (không bắt buộc)**. Đang gõ dở, có tệp, đang sửa hay có lỗi thì giữ mở; gửi xong thu lại. Chữ: `qxAsk`, `qxHint`, `qxBtn`, `qxLive` ở mục Chữ trên trang Hỏi Mentor. Thẻ phòng chưa mở không còn lặp chữ "Chưa có Mentor" hai lần.
- **Tour:** admin có trang tour `mteam` (link cổng, danh sách, mã, sự cố) và bước menu mới; Cổng Mentor có tour riêng `A.MENTOR_TOUR` (tour chính ở Tổng quan, mỗi trang một tour ngắn, chạy sau khi đăng nhập, trạng thái `itts-mptour-state`), sửa ở admin › Hướng dẫn nhân sự › Tour quản trị & Mentor › thẻ **Cổng Mentor**. Sổ tay quản trị có trang "Mentor & phân ca".

## Điều hành buổi mới, bỏ phân ca, đồng hồ lượt theo có mặt (16/12/2026)

- **Bỏ phân ca:** Cổng Mentor không còn trang Lịch ca; admin "Mentor & phân ca" đổi thành **Tài khoản Mentor** (chỉ tên, mã, tạm khóa). Máy chủ không giới hạn phòng theo Mentor (`canRoom` luôn đúng).
- **Vào trực:** `mentor_live` nhận `room=auto`, chọn phòng máy này đang trực, nếu không thì phòng trống đầu tiên theo thứ tự cài đặt; đầy thì báo lỗi. Quản trị gửi `force=1` để **Kết thúc phòng** của người khác. Kết thúc ca hay kết thúc phòng: học viên trong phòng về hàng chờ (`mqBack`), giữ thứ tự cũ và thời gian đã dùng.
- **Trang Điều hành (admin và cổng):** chưa trực là một màn sảnh (avatar, số người chờ, phòng trống, nút Vào trực, danh sách phòng); đang trực là thanh trên (phòng, kết nối, đồng hồ lượt, nút lượt, Kết thúc ca) + 3 cột hàng chờ / Zoom / học viên. Khối máy chủ thu vào `<details>`, tự mở khi có lỗi.
- **Đồng hồ lượt theo có mặt:** máy chủ cộng `used` chỉ khi cả Mentor (nhịp trang trực < 40 giây) và học viên (thấy trong Zoom qua `zin`, hoặc trang học viên báo `here`) cùng có mặt; cộng tới lần cuối còn thấy + 15 giây. Học viên vắng 5 phút thì kết thúc lượt (`endWhy: gone`); Mentor vắng 3 phút thì học viên về đầu hàng chờ. App học viên hiện "Đồng hồ đang dừng…" (chữ `tPauseM`, `tPauseS`, `wBack`, `backTitle`… sửa ở Cài đặt Mentor).
- **Báo Mentor:** sửa lỗi `A.mq.say` không chạy trên admin (khai báo sau dòng `if (window.ITTS_ADMIN) return`). Có học viên vào hàng, vào phòng: tiếng bíp, đọc tên, thông báo trình duyệt và nháy tiêu đề tab khi tab đang ẩn.
- **Phòng chờ Zoom và người lạ:** `mentor_host` thử PATCH `waiting_room:false` (kết quả `res.wr`); người trong Zoom không khớp lượt nào hiện cảnh báo và bị mời ra sau 20 giây (`MENTOR_ROOM.autoKick`), Mentor bấm Đúng học viên để giữ.
- **Gói Mentor trên trang Hỏi Mentor:** thành dải chip nhỏ ("Không giới hạn · còn 17 ngày", "Theo buổi · còn 2/5 buổi"), Mua thêm là link nhỏ.
- **Lịch sử Hỏi Mentor gọn khi dài (16/12/2026):** nhóm theo Hôm nay, Hôm qua, 7 ngày qua, 30 ngày qua, Cũ hơn (chữ `gToday`… sửa ở Cài đặt Mentor); hiện 10 mục mới nhất, nút Xem thêm mỗi lần 10 mục, Thu gọn. Cổng Mentor › Học viên đã gặp hiện 20 học viên, Xem thêm 20.
- **Mic, camera trên trang Mentor:** chưa xin thì có nút "Cho phép mic, camera" ngay dưới; bị chặn thì hiện hướng dẫn mở lại theo máy (máy tính, iPhone, Android) và nút Kiểm tra lại. Trang học viên đã có sẵn 3 trạng thái này.
- **Thẻ hàng chờ khi chưa có Mentor:** thay dấu "–" bằng icon người.
- **Bố cục Điều hành khi đang trực (16/12/2026, theo góp ý anh):** 2 cột. Zoom to bên trái, dính theo khi cuộn; sidebar phải (hồ sơ học viên, hàng chờ, các phòng) kéo dãn được bằng đúng núm `.l-grip` của mục lục buổi học (`src/js/navgrip.js` nay dùng chung, `data-grip="mq"`, nhớ ở `itts-mqsw`). Zoom co giãn theo khung (`updateVideoOptions`).
- **Ngưng nhận học viên (từ 16/12/2026 tên nút là Giải lao):** nút trên thanh trên cùng. Máy chủ act `mentor_pause` (`live[room].pause`), `mqCallNext` bỏ qua phòng đang ngưng; học viên thấy "Thầy tạm nghỉ, quay lại ngay" (`rPause`, `rEtaPause`). Bấm Bắt đầu tự động nhận thì mở lại và mời ngay người kế tiếp. Ngưng quá 15 phút thì trang nhắc thầy.
- **Phòng chờ Zoom:** máy chủ PATCH rồi đọc lại cuộc họp để chắc đã tắt; lỗi thì dòng nhắc trên trang Mentor ghi đúng mã, lời Zoom báo (vd. thiếu quyền, tài khoản khóa Waiting Room).

- **Tên Mentor hiện trong app:** tên tài khoản của người đang trực (`liveBy().by`, lấy từ Tài khoản Mentor); không ai trực thì dùng tên phòng (`roomName`: tên trong admin, rồi tên cuộc họp Zoom).
- **Rớt kết nối:** Mentor mất nhịp quá 40 giây thì đồng hồ lượt dừng; quá 3 phút thì học viên đang gặp về đầu hàng chờ, giữ thời gian đã dùng. Học viên mất mặt quá 5 phút thì kết thúc lượt. Chữ báo cho học viên sửa ở Cài đặt Mentor (`tPauseM`, `tPauseS`, `wBack`, `backTitle`).

## Phòng Mentor kín, gọi thầy bằng chuông, nhận lượt cuối (16/12/2026)

- **Không lộ phòng**: bỏ hẳn mọi đường mở Zoom bên ngoài (link mời, app Zoom, cửa sổ mới) cho cả học viên và thầy, kể cả trên điện thoại. Lỗi chỉ báo trong trang kèm nút Thử lại (mã lỗi nhỏ để báo trung tâm), lượt vẫn giữ. Máy chủ không gửi link mời trong vé nữa; khung video ẩn bảng thông tin cuộc họp (`customize.meetingInfo: []`), nên không ai thấy số phòng, mật mã. Mật mã phòng giữ nguyên theo anh chốt.
- **Từ ngữ phía học viên**: không nhắc Zoom, không dùng từ của nhân sự. Dùng "Vào phòng Mentor", "gọi video với Mentor", "Mentor đang sẵn sàng", "Giờ gặp Mentor", "Ngoài giờ gặp Mentor". Phía thầy cũng gọi là phòng Mentor; chữ Zoom chỉ còn ở phần cài đặt kỹ thuật (nối phòng, khóa API). `content.js` tự thay chữ đã lưu còn các từ cũ bằng chữ mặc định mới (Hỏi Mentor và tour học viên).
- **Chỉ gọi học viên khi thầy đã vào phòng**: máy chủ (`mqCallNext`) chỉ mời khi trang thầy báo đã vào phòng Mentor xong trong 40 giây gần nhất (`zk`). Nút Mời người kế tiếp khóa khi chưa vào phòng. Học viên không bị gọi oan, thời gian chờ thầy vào phòng không tính vào lượt.
- **Thầy không cần mở phòng khi hàng trống**: Vào trực xong chỉ cần để trang mở (trang luôn ghi "Bạn đang trực…", đóng tab thì trình duyệt hỏi lại). Có học viên vào hàng: app tự mở phòng Mentor, đổ chuông và đọc to lặp lại mỗi 20 giây (`sayOpenRoom`, `sayResume` khi đang ngưng nhận) tới khi thầy vào phòng. Hàng trống 3 phút sau lượt cuối thì tự rời phòng, vẫn giữ trạng thái trực.
- **Âm thanh**: một AudioContext dùng chung, mở khóa bằng lần bấm Vào trực và kiểm có kêu thật không; trình duyệt chặn thì hiện dải "Trình duyệt đang tắt tiếng" với nút Bật âm thanh.
- **Nhận lượt cuối** (`lastMins`, mặc định 5 phút, sửa ở admin): gần hết khung giờ gặp Mentor, chỉ nhận thêm người còn kịp bắt đầu lượt trước giờ hết trừ `lastMins` (tính theo số phòng đang trực, người đang trong phòng, người đang chờ). Người tới sau thấy `lateNo` (quay lại giờ kế tiếp hoặc nhắn câu hỏi). Máy chủ tính lại ở mỗi yêu cầu: có người rời hàng, lượt xong sớm thì mở lại chỗ, người bị từ chối trước được giữ chỗ trước 3 phút và được báo `lateOk`. Trước đây chỉ có dòng cảnh báo "có thể hết ca" cho người đã trong hàng, không chặn người mới.
- **Lịch sử gọn**: "Câu hỏi và các lượt của bạn" chia trang 5 mục (`histPer`), giờ nằm cùng dòng nhãn. Cổng Mentor › Học viên đã gặp cũng 5 học viên một trang.
- Đồng hồ lượt trên thẻ "Vào lại phòng" dùng kiểu sáng (trước bị chữ tối trên nền tối).

## Thử thật Zoom 16/12/2026: khung đen, mã lỗi 3, câu gọi ghi âm, bố cục Điều hành buổi

- **Mã lỗi 3 phía học viên** là `OPERATION_CANCELLED` của Zoom: lệnh vào phòng bị hủy giữa chừng. Nguyên nhân: Zoom còn đang nối (hoặc học viên đang ở phòng chờ Zoom) thì lượt mời hết 20 giây, máy chủ tính lỡ lượt, app rời Zoom. Sửa: bấm Vào phòng là máy chủ làm mới giờ mời (`ticket`), trong lúc nối app gửi `hold` mỗi 8 giây.
- **Khung đen, thầy vẫn thấy học viên trong phòng:** `ZoomMtgEmbedded.createClient()` trả về một client dùng chung cho cả trang. Lần Thử lại / Vào lại phòng vẽ vào khung cũ đã gỡ khỏi trang. Sửa: `A.mq.zoom.join` luôn `destroyClient()` trước khi tạo client mới, `leave()` hủy client sau khi rời.
- **Đồng hồ chỉ chạy khi thật sự có hình:** sau khi Zoom báo đã vào, app chờ tối đa 10 giây để thấy khung hình thật trong trang (`A.mq.zoom.shown`). Chưa thấy thì báo lỗi "khung hình chưa hiện" kèm Thử lại, không tính vào phòng, không trừ giờ. Trong lúc nối, khung hiện "Đang kết nối…" và app không báo có mặt (`hereSet`), nên đồng hồ cả hai bên chưa chạy.
- **Thẻ phòng phía học viên:** phòng đang mời chính bạn ghi "Đang mời bạn vào phòng" (`rCallMe`), đang trong lượt của bạn ghi "Bạn đang trong phòng" (`rBusyMe`).
- **Quyền Zoom API:** tắt phòng chờ cần `meeting:update:meeting:admin` (ghi cũ `meeting:write:meeting:admin` là sai tên). Danh sách đủ quyền ở docs/08. Cổng Mentor chỉ hiện câu ngắn "học viên có thể phải chờ bạn cho vào"; mã lỗi Zoom và quyền thiếu chỉ hiện ở trang admin.
- **Ngoài giờ gặp mà còn Mentor trực:** không còn giới hạn lượt cuối (trước đây chặn thêm 2 tiếng sau giờ). Lượt cuối chỉ áp dụng trong khung giờ.
- **Câu gọi bằng file ghi âm** (thay giọng máy đọc chữ, không đọc tên học viên): `assets/mentor/goi-thay.mp3` (thầy, phát một lần khi có học viên chờ mà thầy chưa vào phòng hoặc đang ngưng nhận), `toi-luot.mp3` (học viên, lần gọi 1), `goi-cuoi.mp3` (học viên, lần gọi cuối), các lần nhắc sau chỉ phát `chuong.mp3`. Admin › Cài đặt Mentor: `callSound`, `turnSound`, `lastSound` (dán link hoặc tải file mp3 dưới 300 KB, Nghe thử, Dùng giọng mặc định). Tắt `speak` thì chỉ có tiếng chuông. Các báo khác cho thầy (học viên mới, vào phòng, người lạ) chỉ còn chữ và tiếng bíp.
- **Bố cục Điều hành buổi:** nút chính đỏ, Bắt đầu tự động nhận màu xanh, nút phụ viền, Kết thúc ca tách riêng bên phải chữ đỏ. Đang ngưng nhận có dải xanh nhạt riêng (không còn ghi "app đổ chuông" mâu thuẫn), đồng hồ ghi "Vừa ngưng" / "n phút". Thẻ Phòng Mentor khi chưa vào phòng có hình Mentor đeo tai nghe (ảnh phòng, xám khi ngưng nhận), nút Vào phòng và trạng thái Mic/Camera cùng một hàng.
- **Thẻ phòng phía học viên:** phòng có Mentor viền xanh, nền xanh rất nhạt, hình Mentor đầy màu; phòng chưa có Mentor nền xám, viền nét đứt, chữ và hình mờ, không có nút. Ngoài khung giờ mà có Mentor trực thì nhãn là "Mentor đang sẵn sàng" (không còn "Ngoài giờ gặp Mentor" cạnh câu đang sẵn sàng). Giờ chờ 0 phút ghi "vào ngay".
- **Không nháy khi đang gọi (16/12/2026):** trang Hỏi Mentor (học viên) và Điều hành buổi (admin, cổng Mentor) vẽ lại bằng `A.morph` (`util.js`): chỉ thay phần chữ, nút thật sự đổi, giữ nguyên khung Zoom (`data-keep`), ô đang gõ và mục đang mở. Trước đây mỗi lần làm mới (5 giây/lần, mỗi lần lưu ghi chú) cả trang bị vẽ lại nên nháy, khung Zoom bị gỡ ra gắn lại. Smoke và kiểm thử tay: 0 lần gỡ khung Zoom suốt lượt.
- **Ghi chú, giao bài nằm ngay dưới khung video** (anh chọn 16/12/2026), cột phải chỉ còn hồ sơ học viên và điểm mạnh, yếu. Không tự cuộn trang khi bấm. Giao bài 1 chạm: chưa giao thì hiện sẵn nút "Giao 10 câu {dạng}" cho tối đa 3 dạng yếu nhất, bấm là lưu luôn, học viên thấy ngay; đã giao thì gọn thành một dòng "Đã giao N câu X · hạn dd/mm" kèm Sửa, Bỏ. Nút gợi ý trong khối điểm mạnh, yếu ẩn khi đã giao. Bố cục thẻ ghi chú đổi lại ngày 16/12/2026, xem mục dưới.

## Điều hành buổi: chọn lại học viên đã xong, ghi chú lượt gọn (anh chọn phương án A, 16/12/2026)

- **Vì sao:** giảng viên cần mở lại học viên đã xong lượt trước đó để xem hồ sơ, sửa ghi chú, giao bài. Trước chỉ có "Lượt vừa xong: {tên}" (30 phút sau lượt cuối). Tham khảo Zendesk, Intercom (lịch sử khách ở cột phải, bấm tên là chuyển cả màn; ô soạn có thẻ Trả lời / Ghi chú nội bộ) và phần ghi chú sau cuộc gọi của tổng đài.
- **Bố cục (anh chốt lại 16/12/2026):** Hàng chờ tách khỏi sidebar, thành **dải gọn dính ngay trên khung video** (`.mqs-qs`, `qstrip`, sticky ngay dưới thanh điều khiển; chiều cao thanh đo vào `--mqbh`): chữ Hàng chờ kèm số, tối đa 4 ảnh tròn chữ cái + "+n", "Tiếp theo: {tên} · chờ n phút", dòng nhỏ về phòng khác, nhãn vàng "n câu hỏi bằng chữ chờ trả lời" (bấm thì cuộn xuống bảng trả lời; mời người kế tiếp vẫn ở thanh điều khiển trên cùng) (vd. "Phòng 2: Thầy Tín · 2 chờ" hoặc "chưa có Mentor"). Bấm **Xem hết** (`mqqopen`, `mqQOpen`) mở đủ danh sách (tối đa 20) và dòng phòng khác đầy đủ; ở admin có nút Kết thúc phòng. **Sidebar và vùng dưới video chỉ dành cho học viên đang chăm sóc:** sidebar = hồ sơ + thẻ **Hôm nay** (lượt đang diễn ra ở đầu, rồi các lượt đã xong hôm nay của phòng này, mới nhất trước); dưới video = ghi chú, lời dặn, giao bài. Không đặt điều khiển phòng hay hàng chờ ở 2 vùng này. Bỏ 2 thẻ chip Hàng chờ/Hôm nay và thẻ Các phòng. Trước khi vào trực, danh sách phòng đầy đủ vẫn ở màn Vào trực.
- **Chọn lại:** bấm một tên ở thẻ Hôm nay (`data-a="mqsel"`, `mqSel` = id lượt) thì hồ sơ ở cột phải và thẻ ghi chú dưới video chuyển sang người đó; đầu hai thẻ ghi "Lượt đã xong lúc hh:mm" trên nền xanh dương nhạt, thẻ ghi chú có nút "Về {người đang trong phòng}" (hoặc Đóng khi phòng trống). Đổi người khi ghi chú đang sửa dở thì app tự lưu và báo "Đã lưu ghi chú của {tên}".
- **Bấm lượt ở Hôm nay không làm trang nhảy (16/12/2026, anh góp ý):** thẻ Hôm nay luôn ở đầu cột phải, hồ sơ ngay dưới (trước đây hồ sơ chen lên trên nên danh sách bị đẩy xuống). Sau khi bấm, app giữ thẻ Hôm nay đúng chỗ trên màn và giữ cả vị trí cuộn bên trong danh sách (bù cuộn trang, cả điện thoại nơi thẻ ghi chú phía trên đổi cỡ); bấm Về/Đóng thì giữ khung video đúng chỗ. Danh sách dài thì cuộn trong thẻ (tối đa khoảng 380px). Mỗi dòng có mũi tên bên phải (line icon), rê chuột thì đậm lên. Lần đầu có dòng gợi ý "Bấm một lượt để xem lại hồ sơ và ghi chú" với mũi tên nhích ngang nhẹ (`mqNudge`), tắt từ lần mở trang sau khi đã bấm một lượt (`itts-mq-thint`). Không dùng viền màu.
- **Có người chờ (16/12/2026, anh góp ý):** hiệu ứng "đang chờ" nằm ngay trên dải Hàng chờ: dải thở nhẹ màu vàng, ảnh người đầu hàng có chấm vàng tỏa sóng, ảnh người mới vào hàng trượt vào từ phải (điện thoại chỉ hiện ảnh người đầu hàng). Giảm chuyển động thì đứng yên. Không viền màu.
- **Khung video khi Zoom đã vào phòng:** màn chờ (ảnh tròn, huy hiệu bé) không còn vẽ dưới video, vì trước đây lộ ra ở khe giữa 2 ô video (anh thấy bé Cam nằm giữa 2 ô).
- **Popup đen "Xem các ứng dụng đang truy cập nội dung cuộc họp của bạn":** là bảng báo ứng dụng đang truy cập (Active Apps Notifier) của Zoom, hiện khi rê chuột vào biểu tượng ở góc khung Zoom. Zoom bắt buộc giữ để người dự họp biết; Web SDK không có tùy chọn tắt, không ẩn bằng CSS để khỏi vi phạm điều khoản Zoom.
- **Màn chưa vào phòng (16/12/2026, anh chốt):** vào ca là app tự mở phòng nên **bỏ nút "Vào phòng Mentor"** ở màn chờ; chỉ còn nút **Thử lại** khi mở phòng lỗi. Giữ thanh tên phòng ("Phòng 1") ở đáy khung để dễ báo dev khi lỗi. Chữ rút gọn: "Có học viên vào hàng, app đổ chuông và tự mở phòng." Thử mic, camera dùng hộp Cho phép mic, camera ngay dưới khung.
- **Hai nút Xong lượt (16/12/2026, anh chốt):** "Xong lượt, mời tiếp" (nút chính đỏ: kết thúc lượt và mời ngay người kế) và "Xong lượt, giải lao" (nút nhẹ có icon đồng hồ: kết thúc lượt rồi giải lao, không mời người mới; quay lại bấm Bắt đầu tự động nhận). Trước đây nút thứ hai chỉ ghi "Xong lượt" nên trông giống nút kia. Chữ sửa ở admin › Hỏi Mentor › Chữ (`bDoneNext`, `bDoneBreak` trong `MQ_TEXT`).
- **Giải lao thay cho Ngưng nhận học viên (16/12/2026, anh hỏi 2 nút có trùng không):** cùng một việc (máy chủ `mentor_pause`, không mời người mới, học viên vẫn xếp hàng và thấy "Thầy tạm nghỉ"). Đang có lượt: chỉ có "Xong lượt, giải lao" (xong lượt rồi giải lao), không hiện nút riêng. Không có lượt: nút "Giải lao" (icon đồng hồ). Đang giải lao: đồng hồ "Đang giải lao · n phút" và nút xanh Bắt đầu tự động nhận. Kết thúc ca là rời trực hẳn (nút viền chữ đỏ, tách bên phải).
- **Học viên không ghi câu hỏi (16/12/2026, anh yêu cầu):** phía mentor không còn hiện câu mặc định "Em hỏi trực tiếp khi vào phòng." như thể học viên tự viết. Hôm nay, hồ sơ bên phải, lượt trước, Học viên gặp gần đây, trang Học viên, bảng hàng chờ và câu hỏi bằng chữ đều hiện nhãn chữ phụ "Không ghi câu hỏi trước" (`A.mq.qHTML`, chữ ở admin › Hỏi Mentor › Chữ, khóa `noQ`). Dữ liệu cũ đã lưu câu mặc định cũng được nhận ra. Phía học viên giữ nguyên câu mặc định (`noText`).
- **Số đỏ trên menu Điều hành buổi (16/12/2026):** = học viên đang chờ phòng mình (hoặc chờ phòng bất kỳ) + câu hỏi bằng chữ chưa trả lời. Trước đây đếm cả người chờ phòng khác nên trang báo "Chưa có ai chờ" mà menu vẫn có số. Dải Hàng chờ hiện thêm nhãn câu hỏi chữ để số trên menu luôn khớp với thứ thấy trên trang.
- **Thẻ Ghi chú lượt gọn:** đầu thẻ "Ghi chú lượt · {tên}" kèm nhãn đã lưu / chưa lưu và nút Lưu (đỏ); hàng **Mức hiểu bài** (5 chip nhỏ, chữ từ `rateLabels`); hàng **Nhãn** (`noteTags`); **một ô soạn có 2 thẻ** Ghi chú riêng (chỉ Mentor thấy) và Lời dặn học viên (hiện trong app), thẻ kia có chấm đỏ khi đã có chữ, Chèn mẫu lời dặn chỉ hiện ở thẻ Lời dặn (`mqNTab`); mục **Gửi kèm cho học viên**: bài luyện (giao 1 chạm như cũ), link tài liệu, Thêm từ thư viện. Chữ nhãn, mẫu lời dặn, thư viện tài liệu vẫn sửa ở admin › Cài đặt Mentor.
- **Nhận diện lượt đang xem (16/12/2026, không dùng viền màu theo docs/10 mục 11):** dòng đang chọn ở Hôm nay, đầu thẻ hồ sơ (cột phải) và đầu thẻ ghi chú (dưới video) dùng chung tông màu bằng **nền nhạt, chấm trên ảnh đại diện và dòng trạng thái**: **xanh lá** "Đang trong phòng" = người đang trong phòng, **xanh dương** "Lượt đã xong lúc hh:mm" = lượt cũ đang mở lại (`.mqs-v-live`, `.mqs-v-past`, biến `--vc --vt`). Không viền thẻ màu, không vạch trái. Đang có người trong phòng mà mở lượt cũ: đầu thẻ ghi chú thêm "· {tên} vẫn đang trong phòng" và nút "Về {tên}". Bỏ dòng "● Trong phòng: {tên}" trên video (tên đã có ở màn gọi và thanh đồng hồ).
- **Màn gọi video (anh chọn phương án 2, 16/12/2026):** khung video không còn nền đen. Nền xám than có quầng màu bé, ảnh tròn lớn ở giữa (chữ cái tên học viên kèm huy hiệu bé; phòng trống thì bé làm ảnh; chưa vào phòng thì ảnh Mentor), tên, dòng trạng thái, thanh tên phòng nổi ở đáy. Đang gọi hoặc đang mở phòng: vòng sóng lan và ba chấm; trống hoặc đã vào phòng: đứng yên. Mở phòng lỗi: "Chưa mở được phòng Mentor" kèm lý do và nút **Thử lại** ngay trong khung; mic, camera để dưới khung. Phía học viên (`.mq-zoom`, `.mq-zheld`) cùng nền, đang kết nối hoặc đang chờ cho vào dùng ảnh tròn có vòng sóng thay vòng xoay. Chi tiết: docs/10 mục 12.
- **Dòng Hôm nay:** tên đầy đủ (không cắt), dòng 2 giờ · "chưa ghi chú" (vàng) / "đã ghi chú" / "đã ghi chú, giao bài" · sao, dòng 3 câu hỏi rút gọn một dòng, để phân biệt các lượt của cùng một học viên.
- **Nút Lưu theo trạng thái** (`mqSaveBtn`): chưa từng lưu và chưa sửa = nút viền "Lưu"; có thay đổi = nút đỏ "Lưu"; đã lưu, chưa sửa thêm = "✓ Đã lưu" mờ, không bấm được. Bỏ nhãn "đã lưu" / "chưa lưu" cạnh tiêu đề (trước đây nút Lưu đỏ nằm cạnh nhãn "đã lưu" nên mâu thuẫn).
- **Tour và sổ tay:** bước `mqh-next` (dải Hàng chờ), bước mới `mqh-today` (thẻ Hôm nay), `mqh-note` (Ghi chú lượt), `mqh-zoom` thêm câu về màn gọi và nút Thử lại, ở tour admin › Điều hành buổi và tour Cổng Mentor › Điều hành buổi; chỗ chỉ `mqh-rooms` là dòng phòng khác trong dải Hàng chờ (chỉ có khi có phòng khác). Sổ tay công việc "Trực Hỏi Mentor qua Zoom" có mục Hàng chờ và Hôm nay, Các phòng, Hồ sơ học viên, Ghi chú lượt.

## Khối đầu trang Luyện tập: sửa vỡ bố cục (16/12/2026)

- **Lỗi:** khi học viên có Bài Mentor giao, thẻ này chen vào lưới 2 cột nên khối Điểm mạnh, yếu bị đẩy sang cột hẹp 1/3: chữ, % đè nhau, % tràn ra ngoài thẻ, thanh tiến độ mất (do dòng dạng câu đặt `white-space:nowrap` và cột tên `max-content`).
- **Sửa:** Bài Mentor giao thành dải ngang trọn hàng ở trên; Luyện nhanh và Điểm mạnh, yếu cùng một hàng, cao bằng nhau. Dòng dạng câu dùng cột co giãn (`minmax(0,…)`), tên và chú thích tự xuống dòng, không bao giờ tràn.
- **Dạng chưa đủ câu** (dưới `RULES.typeMin`): không hiện % nữa (trước ghi "Mới 1 câu, chưa đủ để đánh giá" mà vẫn 100%), thanh sọc xám đầy, cột số ghi "–". Áp dụng cả khối điểm mạnh, yếu trong Điều hành buổi (admin, cổng Mentor).
- **Lời dặn kèm bài** hiện có nhãn "Lời dặn của Mentor: …" với icon (chữ sửa ở admin › Cài đặt › UI_TEXT `hwMsg`), không còn chữ trơ trọi.
- **Smoke test mới:** ở 1440, 1170, 1000, 390px, có Bài Mentor giao, kiểm không phần tử nào tràn khỏi thẻ, 3 cột của dòng dạng câu không đè nhau, dạng chưa đủ câu không có %, hai thẻ cùng hàng cao bằng nhau. Đã thử: với CSS cũ, smoke báo lỗi đúng ở 1440 và 1170px.

## Điểm mạnh, yếu chuyển sang Tiến độ; Luyện tập bấm lọc là thấy đề (16/12/2026, anh duyệt)

- **Vì sao:** thanh lọc kỹ năng ở trên cùng nhưng 2 khối lớn (Bài Mentor giao, Luyện nhanh, Điểm mạnh yếu) đẩy danh sách đề xuống dưới màn hình, bấm lọc không thấy gì đổi.
- **Luyện tập giờ:** Bài Mentor giao + Luyện nhanh cùng một hàng (điện thoại xếp dọc, thẻ thấp), một dòng gợi ý dạng nên luyện theo kỹ năng đang lọc (Viết, Nói không có dòng này), rồi thanh lọc (`#pr-filter`) ngay trên danh sách đề. Bấm lọc thì trang đứng yên (anh dặn không tự cuộn).
- **Tiến độ:** bảng Điểm mạnh, yếu theo dạng câu (`A.weakCard()` trong `qbank.js`) nằm trong mục Luyện tập của trang Tiến độ, giữ đủ chỗ chỉ tour `weak`. Cổng Mentor và admin vẫn giữ khối này cạnh hồ sơ học viên.
- **Chữ sửa trong admin › Trải nghiệm học viên › Chữ trên app:** `wkMore` (link Xem điểm mạnh, yếu ở Tiến độ), các nhãn `wk*` đổi chú thích sang Tiến độ.
- **Tour:** bước Điểm mạnh, yếu chuyển sang tour trang Tiến độ (trang tour mới `progress`, tự chạy một lần cho học viên cũ qua `TOUR_NEW`). Sổ tay: trang Luyện tập, Luyện riêng một dạng câu và Tiến độ viết lại theo vị trí mới, chụp lại ảnh.
- **Smoke:** ở 1440, 1170, 1000, 390px kiểm bảng ở Tiến độ không đè, không tràn, chưa đủ câu không có %; ở Luyện tập không còn bảng, thanh lọc nằm sát danh sách, bấm Nghe thì lọc đúng và trang không tự cuộn.


## Menu quản trị theo việc (16/12/2026)

- **Vì sao:** menu cũ xếp theo bảng dữ liệu: 54 mục trong 11 nhóm, một khóa nằm ở 3 mục, nhóm Module trộn việc chung với nội dung riêng từng module (thêm module là thêm mục menu), giá nằm 4 chỗ, tour và sổ tay rải 2 nhóm, cùng một trang mỗi nơi một tên. Nay 37 mục trong 9 nhóm, không bỏ tính năng nào. Bản đề xuất anh duyệt: artifact "Đề xuất cấu trúc menu quản trị" (file `/mnt/project-files/de-xuat-menu-admin/index.html`).
- **Menu admin app** (`SECTIONS` trong `src/admin/admin.js`):
  - Hôm nay: Tổng quan.
  - Việc cần xử lý: Yêu cầu tư vấn, Phản ánh của học viên, Hồ sơ đăng ký thi, **Sự cố Mentor báo** (mới, `#/su-co-mentor`, tách khỏi trang Tài khoản Mentor, có số đỏ), **Câu học viên hay vấp** (tên cũ Nội dung cần xem lại, link `#/noi-dung-can-xem-lai` giữ nguyên).
  - Nội dung học: **Khóa học** (`#/khoa-hoc`), Luyện tập, Thi thử, **Module** (`#/module`), Dạng câu hỏi.
  - Kỳ thi: Thông tin kỳ thi, Đơn vị tổ chức thi, Lịch thi.
  - Bán hàng: **Bảng giá** (thẻ Gói khóa học `APP_PLANS`, Mentor, Module = giá chung của module), Early bird, Mã giới thiệu, Gợi ý & nâng lên Trọn bộ, Được tư vấn trước, Thanh toán.
  - Mentor: Điều hành buổi (cùng tên với Cổng Mentor), Tài khoản Mentor, Khung giờ & phòng.
  - Trải nghiệm học viên: Bạn đồng hành, Lời nhắn theo ngữ cảnh, **Danh hiệu** (thẻ Sưu tầm, Cuối phần), **Chữ trên app** (thẻ Theo trang = `UI_TEXT` và các chữ khác, Đã sửa trực tiếp trên app = `UI_EDITS`).
  - Hướng dẫn học viên (những gì học viên thấy trong app): **Tour học viên** (`TOUR`, `#/tour-huong-dan`), Mẹo lần đầu.
  - Hướng dẫn nhân sự (cho quản trị và Mentor): **Hướng dẫn sử dụng** (thẻ Các việc, Sửa sổ tay công việc), **Tour quản trị & Mentor** (`#/huong-dan-quan-tri`, thẻ Trang quản trị, Cổng Mentor `#/tour-mentor`), **Sổ tay bằng ảnh** (thẻ Xem sổ tay, Sửa nội dung, Tên các sổ tay; cả cuốn học viên lẫn cuốn quản trị, vì người sửa là nhân sự).
  - Cài đặt: Thông tin trung tâm, Quy tắc học & điểm XP, Tài khoản mẫu (nay có cả công tắc bật tắt `RULES.demoAccount`, ẩn khỏi trang Quy tắc học qua `MOVED`), Cỡ hiển thị, Xuất bản & sao lưu, Lịch sử thay đổi.
- **Khóa học:** `#/khoa-hoc` là danh sách khóa (thẻ từng khóa: số buổi có nội dung, số đề luyện, đề thi thử; nút Thêm hoặc xếp lại khóa mở bảng `COURSES`). `#/khoa-hoc/<mã khóa>` là trang riêng của khóa, 4 thẻ: **Buổi học** (số buổi, nút Mở trình soạn đúng khóa `#/soan/khoa-hoc/<mã>`), **Trang giới thiệu** (`#/gioi-thieu-khoa/~<mã>`), **Đề của khóa** (`#/khoa-hoc/<mã>/de`, đề luyện tập và thi thử gắn với khóa, bấm mở trình soạn), **Thông tin** (`#/thong-tin-khoa/<vị trí>`). Số liệu lấy từ `A.studio.course(cid)` trong `src/admin/studio.js`. Nút về ở góc trình soạn (khu Khóa học) quay lại trang của khóa đang soạn. Link cũ `#/khoa-hoc/<số>` (trang Danh sách khóa cũ) tự mở trang khóa tương ứng.
- **Module:** `#/module` là danh sách 6 module (giá, số bài dùng thử, số bài đang có). `#/module/<mã>` mở thẻ đầu của module đó. Thẻ theo `MOD_TABS`: Bộ sưu tập từ vựng = Topic (`VTOPICS`), Từ cho Sổ tay (`VOCAB_TOPICS`), Hình flashcard (`flash`); Luyện gõ nhanh và Nghe chép chính tả = Bài chép mẫu (`COPY_EXTRA`, một kho dùng chung, trang ghi rõ); Nhìn tranh = Bộ hình và từ (`PIC_SETS`); Shadowing = Bài nói (`SHADOW`); Câu mẫu Writing = Nhóm câu (`PHRASES`); mọi module có thẻ cuối **Thông tin & giá** (`#/thong-tin-module/~<mã>`, dòng của `MODULES`). Giá chung (giá gợi ý, giảm khi mua từ 2, cả bộ) ở Bán hàng › Bảng giá › Module. Thêm module mới: thêm dòng vào `MOD_TABS` cùng màn học trong app; menu không đổi.
- **Trang gộp có thẻ:** mục menu có `tabs: [[nhãn, id mục]]`; các trang con là mục ẩn (`hidden`) trong cùng nhóm, giữ id và đường dẫn cũ. `ctxOf()` tìm trang đang mở thuộc mục nào (để tô sáng menu, vẽ đường dẫn và thanh thẻ), `tabHead()` vẽ đường dẫn + thanh thẻ (dùng đúng kiểu `.st-tabs` của trình soạn, thêm `.ad-tabs`), `crumbs()` của trang sâu hơn đi qua khóa / module / thẻ. Chấm vàng chưa xuất bản của mục gộp tính cả các thẻ (`navKeys`).
- **Tên thống nhất:** trang đầu là Tổng quan (cả admin app, admin web, Cổng Mentor); trang trực là Điều hành buổi (admin và Cổng Mentor); hộp đăng ký là Yêu cầu tư vấn (admin app và admin web).
- **Sau khi người duyệt thứ hai rà (16/12/2026):**
  - Thẻ khóa ở `#/khoa-hoc` có nút **Soạn buổi học** vào thẳng trình soạn (giữ 1 cú bấm như menu cũ); bấm phần còn lại của thẻ mở trang khóa.
  - Ô tìm kiếm tìm cả **tên trang** (mục ẩn dưới thẻ, nhãn thẻ, tên module) và **tên cũ** (`OLD_NAMES` trong `admin.js`: Bảng điều khiển, Nội dung cần xem lại, Điều hành Mentor, Giá Mentor, Giá module, Danh sách khóa, Gói học trên app, Chữ trên giao diện…), hiện thành khối "Trang" trên đầu kết quả.
  - Link cũ trỏ vào một ô vẫn mở đúng ô và tự đổi sang link mới: `#/khoa-hoc/<số>/<đường dẫn>` → `#/thong-tin-khoa/...`, `#/module/~<mã>` → `#/thong-tin-module/~<mã>`, `#/dieu-hanh-mentor` → `#/hang-cho-mentor`. Thẻ Cổng Mentor của Tour hướng dẫn có link riêng `#/tour-mentor`. Kiểm ở `scripts/url-test.js`.
  - Bán hàng › Bảng giá › thẻ Module có bảng **Giá bán từng module** (giá từng module, nút Sửa mở Thông tin & giá của module đó), để người bán hàng không phải sang Nội dung học.
  - Số đỏ Sự cố Mentor báo hiện ngay khi mở admin (nạp danh sách sự cố lúc mở trang, không cần vào trang Mentor trước); dải báo trên Điều hành buổi dẫn thẳng tới Sự cố Mentor báo. Chấm vàng chưa xuất bản tính cả thẻ Sửa sổ tay công việc (mục Hướng dẫn sử dụng) và các mục mở trình soạn.
  - Điện thoại: thanh thẻ tự cuộn tới thẻ đang mở, mép phải mờ khi còn thẻ phía sau.
  - Anh quyết (16/12): **tách** nhóm Hướng dẫn thành Hướng dẫn học viên và Hướng dẫn nhân sự (đã làm, xem trên); **giữ** tên "Mã giới thiệu"; **giữ** chữ "Khối" ở admin web. Còn lại: lộ trình (`PATHS`) nằm ở Kỳ thi › Thông tin kỳ thi; tour chính trên điện thoại chỉ vào mục menu khi ngăn menu đang đóng (lỗi có từ trước).
- **Hướng dẫn cập nhật theo:** tour quản trị (bước menu, Khóa học, Việc cần xử lý; trang mới `courses`, `course`, `modhub`, `mtiss`, `demo`; chỗ chỉ mới `m-courses`, `m-modhub`, `m-mtiss`, `tabs`, `course-list`, `course-soan`, `mod-list`; bỏ `m-soan-kh`, `m-COURSE_INFO`, `m-GUIDEBOOK`, `m-ADMIN_GUIDES`, `m-ADMIN_TOUR`), Sổ tay công việc, Sổ tay quản trị bằng ảnh (chữ, trang mới Sửa nội dung và giá một module `sua-module`, Xử lý sự cố Mentor báo `su-co-mentor`, chụp lại toàn bộ ảnh cuốn quản trị).
- **Tiến độ:** bảng Điểm mạnh, yếu theo dạng câu (`A.weakCard()` trong `qbank.js`) nằm trong mục Cần luyện thêm của trang Tiến độ (từ 16/12 sắp lại trang, xem mục 11), giữ đủ chỗ chỉ tour `weak`. Cổng Mentor và admin vẫn giữ khối này cạnh hồ sơ học viên.
- **Chữ sửa trong admin › Trải nghiệm học viên › Chữ trên app:** `wkMore` (link Xem điểm mạnh, yếu ở Tiến độ), các nhãn `wk*` đổi chú thích sang Tiến độ.
- **Tour:** bước Điểm mạnh, yếu chuyển sang tour trang Tiến độ (trang tour mới `progress`, tự chạy một lần cho học viên cũ qua `TOUR_NEW`). Sổ tay: trang Luyện tập, Luyện riêng một dạng câu và Tiến độ viết lại theo vị trí mới, chụp lại ảnh.
- **Smoke:** ở 1440, 1170, 1000, 390px kiểm bảng ở Tiến độ không đè, không tràn, chưa đủ câu không có %; ở Luyện tập không còn bảng, thanh lọc nằm sát danh sách, bấm Nghe thì lọc đúng và trang không tự cuộn.

## Rà nhãn trạng thái phía học viên (16/12/2026, anh góp ý "Đang trống")

- **Nguyên tắc:** nhãn học viên thấy phải nói theo góc nhìn học viên (Mentor có rảnh không, mình chờ bao lâu), không dùng từ nội bộ về phòng/ca/hàng chung.
- **Đã đổi (MQ_TEXT, sửa được ở admin › Mentor › Khung giờ & phòng › Chữ):** `rFree` Đang trống → Mentor đang rảnh; `rEta` Chờ dự kiến → Thời gian chờ (`rEtaMin` Khoảng n phút); `rPickL` Đang chọn phòng → Đang chờ phòng này, 0 người ghi Chưa có ai (`rPickV0` mới); `rBusy` Đang hỗ trợ → Đang gặp học viên khác · còn n phút; `wAny` Phòng nào trống trước → Mentor nào rảnh trước (cả `qAny`, `how2b`, tour, sổ tay, cột Phòng chọn ở Điều hành buổi); `qHint` bỏ chữ "Hàng chờ chung:"; `backText` phòng trống kế tiếp → phòng của Mentor rảnh kế tiếp; `liveSlot` Ca ngoài giờ → Giờ gặp thêm; lỗi khung hình không còn ghi "mã lỗi khung hình chưa hiện".
- **Đã rà:** toàn bộ chữ Hỏi Mentor phía học viên (MQ_TEXT), tour và sổ tay học viên, Điều hành buổi (cổng Mentor, admin), web giới thiệu (không có nhãn này). Chữ phía Mentor/admin giữ "phòng còn trống" vì đúng ngữ cảnh: phòng chưa có Mentor trực.
- **Bỏ viền màu (16/12/2026, anh không thích kiểu viền màu):** thẻ phòng có Mentor (`.mq-rc.on`) chỉ phân biệt bằng nền xanh rất nhạt, chấm xanh ở ảnh chữ cái và hình đầy màu; phòng chưa có Mentor nền xám, hình xám mờ (bỏ cả viền nét đứt). Thẻ Bài Mentor giao (`.mhw`) bỏ vạch đỏ trái. Ô trả lời `.mq-ans`, ô ngữ cảnh `.mq-ctx` (app và admin) chỉ còn nền nhạt, bo đều. Cổng Mentor: khung chào `.mp-hero` bỏ vạch đỏ, ô Hôm nay ở lịch tuần `.mp-day.today` dùng nền đỏ nhạt thay viền đỏ. Admin › Điều hành: dòng đang giữ chỗ `.mqh-held` chỉ còn nền vàng (đỏ khi sắp hết). Nguyên tắc chung ghi ở docs/10.
- **Hiệu ứng đang trực (16/12/2026):** thẻ phòng có Mentor thở sáng nhẹ (`mqGlow` 3,2 giây), chấm xanh tỏa sóng; phòng trống đứng yên. Khi nào dùng: docs/10 mục 9.
- **Luyện tập, Thi thử theo khóa đã mua (16/12/2026):** chỉ hiện kỳ thi của khóa học viên đã mua (`A.myExams`, công tắc `RULES.ownExamsOnly` ở admin › Cài đặt › Quy tắc học). Mua mỗi VSTEP hay mỗi APTIS thì không có hàng chọn kỳ thi; mua cả hai thì có; chưa mua khóa nào thì thấy mọi kỳ thi để xem thử. Khối trên Luyện tập (Bài Mentor giao, Luyện nhanh, dòng Nên luyện thêm) không đổi theo kỳ thi hay kỹ năng đang lọc, bấm lọc trang đứng yên; khối này có khi học viên có VSTEP (ngân hàng câu theo dạng hiện là VSTEP), học viên chỉ có APTIS chỉ thấy Bài Mentor giao nếu có. Dòng "Nên luyện thêm" không còn đổi theo kỹ năng đang lọc.
- **Khóa đang học theo từng học viên (16/12/2026):** `A.myCourse()`: khóa chính (MAIN_COURSE) nếu đã mua, không thì khóa đã mua có bài, rồi khóa đã mua đầu tiên. Trang chủ (`A.heroCta`), thẻ Tiếp tục học ở thanh bên, nhãn "Khóa đang học" ở Luyện tập, Thi thử, kỳ thi mặc định, Lộ trình (buổi học xếp theo khóa của học viên; đề VSTEP chỉ xếp khi có VSTEP) đều theo khóa này. Khóa đã mua chưa có bài trên app: nút Xem khóa học (`heroSoon`). Chưa mua khóa nào: Học thử Buổi 1 của khóa chính (`heroNone`). Chữ sửa ở admin › Chữ giao diện (hero*). Tiến độ: Điểm mạnh, yếu theo dạng câu chỉ hiện khi có VSTEP; ô Thi thử gần nhất lấy đúng đề của kỳ thi khóa đang chọn (trước đây khóa APTIS luôn ghi —).
- **Ô quyền mic, camera, thông báo dùng chung (16/12/2026):** `A.mq.devBox` trong mentorq.js, dùng ở trang Hỏi Mentor (học viên) và sảnh Cổng Mentor / Điều hành (trước đây Cổng Mentor có kiểu nhãn riêng). Trạng thái: chưa cho phép (1 dòng + nút Cho phép), đang hỏi (vòng quay nhỏ, `dAsking`/`dAskNoti`), bị chặn (tiêu đề theo thứ bị chặn `dBlkMic`/`dBlkCam`/`dBlkBoth`, cách bật lại theo máy, Kiểm tra lại), trình duyệt không hỗ trợ (`dUnsupT`/`dUnsup`), không có mic (`dNoneT`), máy không có camera vẫn coi là đủ (`dReadyNoCam`), đã sẵn sàng (1 dòng tick, không khung), thông báo bị tắt (`dNotiBlk`). Cổng Mentor có thêm nút Bật thông báo. Chữ sửa ở admin › Hỏi Mentor › Chữ.
- **Sổ câu sai theo kỳ thi (16/12/2026):** nút Sổ câu sai ở Luyện tập, Thi thử chỉ đếm câu sai của kỳ thi đang xem; sổ mở ra lọc sẵn theo kỳ thi đó, có hàng chọn Mọi kỳ thi / VSTEP / APTIS khi sổ có câu của cả hai.
- **Một Mentor một phòng (16/12/2026):** cùng mã Mentor đang trực ở máy khác thì bấm Vào trực ở máy thứ hai bị chặn, báo "Bạn đang trực Phòng X ở máy khác…" (mentor.gs, act live room auto). Trước đây máy thứ hai được xếp thêm phòng còn trống, một thầy chiếm 2 phòng.

## Bé Cam nổi và thanh trên cùng trên điện thoại (16/12/2026)
- Màn làm bài (buổi học, đề, Thi thử đang làm, câu hỏi Luyện tập, sổ câu sai) dưới 1024px: Bé Cam ẩn, Hỏi Mentor qua nút trong màn. Trang chừa đáy theo chỗ bé đang chiếm (`--fab-h`, tutor.js). Quy tắc: docs/10 mục 13.
- Trang con trên điện thoại: nút quay lại thay logo, tên trang hiện ngay sau (cắt "…"), bánh răng Quản trị không còn đè nút quay lại.
