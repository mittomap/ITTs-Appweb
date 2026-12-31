# Nội dung mẫu các khóa VSTEP và APTIS

Nội dung buổi học do trung tâm tự soạn (Claude soạn theo yêu cầu, 12/2026) để dùng thật sau khi giáo viên duyệt. **Không phải đề thi chính thức, không chép từ sách**: chỉ lấy điểm ngữ pháp, chủ đề và dạng bài từ lộ trình của khóa.

## Nội dung lấy từ OLMS (22/12/2026)

> Tài liệu này gọi "Buổi" theo đúng tên trên OLMS. Trên app chữ đó hiện là "Bài" (23/12/2026): `scripts/chu-bai.js` đổi lúc đóng gói, file dữ liệu và công cụ kéo giữ nguyên.

Anh chốt: nội dung khóa học trên app lấy từ OLMS, nơi học thuật đang nhập bài thật. Buổi có `src: 'olms'` là buổi đã thay bằng bài OLMS.

| Khóa | Từ OLMS | Còn giữ bài app |
|---|---|---|
| Pre-VSTEP, tốc độ Nhanh (`vstep-a2ft`) | 24/24 buổi | Từ 29/12/2026 đổi mã từ `vstep-a2` |
| VSTEP B1, tốc độ Nhanh (`vstep-b1ft`) | 27/27 buổi (buổi 26 Full Mock 2, buổi 27 Full Mock 3) | |
| APTIS A2, tốc độ Nhanh (`aptis-a2ft`, Pre Aptis trên OLMS) | 24/24 buổi | Từ 28/12/2026 đổi mã từ `aptis-a2` |
| APTIS A2, tốc độ Bình thường (`aptis-a2`) | không lấy từ OLMS | Tự soạn 36 bài, xem mục APTIS A2 tốc độ Bình thường |
| VSTEP B2 | buổi 1–30 (buổi 18 là Mock 1, buổi 30 là Mock 2) | buổi 31–36 (OLMS chưa nhập tới; nhập tới đâu công cụ tự đưa lên tới đó) |
| APTIS B1 | 24/24 buổi | |
| APTIS B2 | 24/24 buổi (đủ file nghe từ sáng 24/12) | |
| APTIS B1 Fast Track | chưa có trên OLMS | toàn bộ |

Ngoài buổi học: đề Đọc, Nghe của OLMS thành **bài về nhà** (phần `homework` cuối buổi: 23 buổi B1, 32 buổi B2; buổi kiểm tra không có). Đề Luyện tập, Thi thử VSTEP, APTIS: mục "Luyện tập và Thi thử" bên dưới. Tên buổi, trọng tâm, bảng Tự đánh giá của B1 ở `scripts/olms/ten-buoi.json`; các khóa khác giữ của app.

**Tự cập nhật (công cụ, không cần Claude):** GitHub Actions › [Cập nhật nội dung từ OLMS](https://github.com/mittomap/itts-appweb/actions/workflows/olms.yml) (`.github/workflows/olms.yml` → `scripts/olms/chay.sh`) chạy 4:17 mỗi sáng; muốn chạy ngay thì mở trang đó, bấm **Run workflow**. Ba cách chạy: Cập nhật; Chỉ xem, không đưa lên; Tải lại từ đầu rồi cập nhật.
- **Đã điền 24/12/2026, máy tự chạy được.** Đổi tài khoản thì điền lại ở [Settings › Secrets › Actions](https://github.com/mittomap/itts-appweb/settings/secrets/actions): `OLMS_USER`, `OLMS_PASS` (nên là tài khoản học viên thường, đã mở đủ các khóa cần lấy và kho đề VSTEP; không dùng tài khoản quản trị). Đổi mật khẩu OLMS thì đổi ở đây.
- **Chỉ đọc, chặn cứng trong mã:** mọi lệnh gọi OLMS đi qua `scripts/olms/goi.sh`, file này chỉ biết đăng nhập, hỏi máy chủ có trả lời không, và GET bảy mục `online_lectures`, `online_lessons`, `vstep_tests`, `vocabulary`, `words`, `dictations`, `media`. Gọi mục khác, tham số lạ, file mã đăng nhập có nội dung lạ hay lệnh ghi, sửa, xóa đều bị từ chối trước khi ra mạng. `cap-nhat-test.js` kiểm điều này và chặn đẩy nếu có script khác tự gọi mạng.
- **Tài khoản không thấy đủ khóa hay kho đề** (thấy dưới nửa số bài đang có): không coi là OLMS xóa bài, giữ nguyên cả khóa, nhật ký ghi rõ thiếu khóa nào, thấy mấy bài. Chỉ thiếu vài bài của một buổi thì giữ nguyên buổi đó và ghi rõ buổi. Quá 40% số bài đổi trong một lượt (có thể tài khoản không đọc được đáp án) thì dừng, không đưa lên; đúng là sửa thật thì chạy tay với `DOI_NHIEU=1`.
- **Một lượt:** đăng nhập → so mã mọi bài với lần trước (không đổi thì dừng, khoảng 5 giây) → tải, thiếu trang nào thì dừng → chuyển (`chuyen.js`, `sua.js`, `sua-cau.js`) → gộp vào main mới nhất (`cap-nhat.js`) → `check-sessions.js`, build, `kiem-nhanh.sh` (~30 phút) → đạt hết mới đẩy `main` và nhánh GitHub Pages. Hỏng bước nào thì app giữ nguyên, lượt chạy báo đỏ (GitHub gửi email cho chủ repo).
- **Luật gộp** (mỗi bài OLMS = một phần của buổi, mốc so ở `scripts/olms/moc.json`): bài đổi thì lấy bản mới; bài thêm thì thêm; buổi mới chỉ lên khi đã nhập gần đủ (tối đa 20% bài trống, ít nhất 3 phần, 8 hoạt động). **Giữ bản trong app và ghi vào nhật ký** khi: phần đã bị sửa tay trong repo, bản mới ngắn hẳn (dưới 80% số câu), phần có chỉnh riêng từng trang trong `sua.js` (gắn theo mã bài gốc ở `sua-ma.json`; bài nhập lại với mã mới thì luật riêng tự hết hiệu lực), bài nhập kiểu lạ. OLMS xóa bài thì app **không** xóa theo. Học thuật nhập lại cả buổi (bài cũ mất, bài mới mã khác) thì thay cả buổi khi bản mới đủ câu (từ 80%); chưa đủ hoặc buổi cũ có phần sửa tay thì giữ buổi cũ. Buổi thay mới lấy tên từ OLMS. Trọng tâm và bảng Tự đánh giá tự đặt theo tên bài ("Xem lại Phần 3 rồi làm lại các câu sai"), cả với buổi mới và buổi còn nhắc bài đã bỏ ("làm lại Practice 1"). Bản mới có ít hơn nửa số bài thì chưa thay. Nhập lại một bài lẻ thì thay tại chỗ, không để hai bản. Hoạt động thiếu tranh, thiếu file nghe, sai cấu trúc không lên.
- **Bộ sưu tập từ vựng, Nghe chép chính tả (28/12/2026):** cùng lượt chạy, `tai-kho.sh` tải `vocabulary`, `words`, `dictations`, `kho.js` ghi `src/js/data/vtopics.js`, `chep.js`. Khác bài học, hai kho này thay trọn theo OLMS (bản sửa trong admin nằm ở bản xuất bản nên không bị đè). OLMS còn dưới 80% số topic hay bài thì dừng. Không đọc từ vựng riêng, tiến độ của học viên.
- **Ảnh, file nghe, video (anh yêu cầu tối ưu 28/12/2026):** `tep.js` tải tệp mới, nén rồi để trong `assets/olms/`, đổi địa chỉ trong dữ liệu; tệp hết dùng thì xóa. Ảnh thành WebP (ảnh từ vựng tối đa 480 px, bìa topic 800, ảnh trong bài 1120), file nghe thành MP3 mono 48 kbps (dài hơn 30 giây: 32 kbps, để cả trang dưới giới hạn 1 GB của GitHub Pages), video thành MP4 720. Sổ tệp: `scripts/olms/tep.json`. Tệp chưa tải được thì bài tạm dùng địa chỉ OLMS. Công cụ gộp vẫn so bài bằng địa chỉ OLMS (`goc()`, `xuong()`), nên nén lại không bị coi là sửa tay. Trước khi đẩy, `scripts/dung-luong.js` đo cả trang: từ 900 MB (GitHub Pages cho tối đa 1024 MB) thì lượt kéo tự dừng, không đẩy gì, ghi lý do ở lượt chạy và dấu ✗ ở commit.
- **Kết quả:** trang của từng lượt chạy, và [nhật ký](olms-nhat-ky.md) (30 lượt có thay đổi gần nhất). Phần nào đổi cấu trúc thì app chỉ xóa tiến độ của phần đó, phần đổi chỗ thì tiến độ đi theo (dấu `r` của buổi, `src/js/demo.js`). Bài đang giữ được nhắc lại mỗi lượt tới khi OLMS sửa.
- **Không tự làm được:** bản artifact trên claude.ai (thread đăng trong lần đẩy sau); tên khóa mới trên OLMS chưa có trong bảng `KHOA` của `chuyen.js`; nội dung đã xuất bản từ trang quản trị (`content-data.js`) đè lên file dữ liệu nên buổi đã sửa và xuất bản trong admin sẽ không đổi theo OLMS.
- **Sửa từng câu lỗi** (đáp án trùng, số câu lệch, thiếu lời dẫn, câu bảo nộp giáo viên): thêm một dòng vào `scripts/olms/sua-cau.js` hoặc `sua-cau-moi.js` (bảng của Pre-VSTEP, APTIS B1, VSTEP B2 từ buổi 25: chữ, lời dẫn, đáp án cũng nhận, tên buổi, trọng tâm, Tự đánh giá, tiêu chí tự chấm) theo khóa/buổi, không sửa thẳng file dữ liệu. OLMS sửa câu đó rồi thì dòng tự hết tác dụng và nhật ký nhắc dọn. File này cũng đổi "câu 5–12" của bài viết, nói nhiều bước thành "hoạt động 2–9" vì app chia trang khác đề giấy.
- **Trang hỏi về đoạn vừa nghe mà OLMS không gắn file nghe:** `sua.js` tự mang nút nghe và lời thoại của trang nghe liền trước sang khi đề ghi "Nghe lại đoạn ghi âm", "bài vừa nghe"; trang không ghi gì thì thêm mã vào `NGHE_TIEP`.
- **Nút nghe phải nằm ngay ở câu cần nghe** (24/12, `sua.js`): trong phần nghe, và mọi trang dặn "Nghe lại", "Nghe và…", câu điền, nối, sắp xếp, trắc nghiệm đứng sau trang có đoạn ghi âm thì mang nút nghe và lời thoại theo (trừ trang soi lỗi, so hai lần làm). Trang đệm "Nghe giám khảo hỏi" của OLMS được gộp vào câu nói có ảnh ngay sau. Gợi ý của câu điền đầu ("Hai chữ", "r…") bị nhập lên đề chung thì trả về câu đầu. `cap-nhat-test.js` canh hai điều đầu trên dữ liệu thật.
- **Đổi vài chữ trong một buổi** (câu mơ hồ, đáp án lộ, tiếng Anh gượng): thêm một dòng vào `SUA_CHU`, đáp án nhận thêm thì `NHAN_THEM`, `SUA_DE` (đổi đề của đúng một câu), đều ở cuối `scripts/olms/sua.js`. Bài mẫu OLMS quá ngắn: ghi nguyên văn vào `mauCu` trong `loi-giai.json`, OLMS sửa thì tự dùng bài của OLMS.
- **Lời giải, bài mẫu, mẹo soạn thêm** (23/12/2026): `scripts/olms/loi-giai.json`, gắn bởi `loi-giai.js` ở cuối mỗi lần chuyển. `ex` là lời giải cho câu OLMS bỏ trống hoặc chỉ chép lại đáp án (hơn 1.400 câu); `mau` là bài mẫu và tiêu chí tự chấm viết lại cho dễ hiểu; `meo` thay các mẹo nói luôn đáp án của một câu trong phần (mẹo hiện trước khi làm bài). OLMS viết lời giải thật, đổi câu hay đổi đáp án thì bản soạn thêm tự nhường. Sau mỗi lần chuyển, nhật ký có dòng "còn thiếu lời giải: ...; bài mẫu: ..." để soạn tiếp.
- **Sửa trong đợt audit 18 chặng** (30/12/2026): bài Nhanh giữ ở `scripts/olms/sua-audit.json` (hơn 2.000 chỗ: lời giải viết lại, lời thoại nối thêm, câu sai), `sua-audit.js` áp ở cuối `sua.js`. Mỗi chỗ gắn với băm của câu trước khi sửa, nên OLMS đổi câu nào thì app lấy câu mới của OLMS, không đè. Không sửa tay file json; sửa thêm vài chữ thì dùng `SUA_CHU`. Bài Bình thường, Cấp tốc sửa thẳng trong `sessions-*.js`. `check-sessions.js` chặn các lỗi gặp ở đợt này: lời giải chỉ chép "Đáp án: …", lời giải bị cắt đầu, "Buổi sáng" thành "Bài sáng", tên bài đọc là dấu hỏi.
- **Không gộp câu** (anh chốt tối 23/12/2026, docs/10 mục 57): mỗi câu của OLMS là một câu trong app, màn học mở từng câu một (riêng các câu nghe chung một đoạn thì chung một màn, chọn 29/12/2026). Công cụ không được thêm luật gom câu lại để giảm số hoạt động.
- **Lời giải OLMS chỉ ghi chữ cái** ("b", "C."): `sua.js` coi như trống, câu đó cần lời giải trong `loi-giai.json`; `check-sessions.js` liệt kê câu còn thiếu. Lựa chọn dạng "B (Carmen)" thì chỉ giữ tên; bài đọc đặt chữ cái không theo thứ tự (A, C, D) thì câu mang trường `chu` (vd `"ACD"`) để nút đáp án hiện đúng chữ cái đó.
- **Nhãn phần:** `chuyen.js` đọc tên bài OLMS theo ba bảng `RE` (tiếng Anh), `VIE` (tiếng Việt có dấu hai chấm), `TEN` (tiếng Việt không dấu hai chấm, như APTIS B1). Tên kiểu mới mà ra nhãn "Luyện tập" thì thêm một dòng vào `TEN`.
- **Câu nghe viết chưa có file nghe nhưng đã có chữ người đọc** (lời giải mở đầu "Lời nghe: ...", hoặc bài "Nghe lại và điền" đoạn thoại): máy đọc tạm cả bài, trước mỗi câu đọc số câu (Number 1...); OLMS có file thật thì tự dùng file thật.
- **Nhờ bên nhập OLMS sửa tại nguồn khi tiện** (app đã tự sửa phần hiển thị): thêm lời giải cho APTIS A2 (khoảng 380 câu trống, 830 câu chỉ chép đáp án); file nghe thật cho buổi 1 APTIS A2 “Nghe lại và điền” và ba bài nghe viết ở buổi 3, 4 APTIS B1; câu APTIS A2 buổi 10 “very tired after the exam” và buổi 21 “make ___” có hai đáp án đúng; lời giải dưới 25 ký tự ở VSTEP (A2 khoảng 995 câu, B1 777, B2 467); hai đề Viết kiểu IELTS ở VSTEP B2 buổi 10 và Thi thử 1; đáp án đúng hay là lựa chọn dài nhất ở kho đề luyện (67% câu).
- **Vừa sửa luật trong `sua.js`, `sua-cau.js`:** bài OLMS không đổi thì công cụ không dọn lại; chạy một lượt với `LUAT_MOI=1` để áp luật mới cho mọi bài (bài đã sửa tay vẫn giữ).
- **Sửa bài OLMS bằng luật mới trong `chuyen.js`, `sua.js`** (31/12/2026): sửa dữ liệu trong app thì sửa luôn `out` của phần đó ở `scripts/olms/moc.json` thành băm của bản mới. Không sửa thì `nguon-test.js` báo LỖI và công cụ coi là sửa tay, không lấy bản mới của OLMS nữa. Chỉ làm khi luật dựng ra đúng bản trong app. Số từ ít nhất ở câu viết: `scripts/olms/it-nhat.js`, `cap-nhat-test.js` canh.
- **Tên bài học = tên buổi trên OLMS** (anh, 24/12/2026: tên tự đặt làm anh tưởng app lấy nhầm khóa). `cap-nhat.js` đặt lại mỗi lượt, không sửa tay. Mục "Revise and Check" của Pre Aptis nằm trong Bài về nhà của bài đứng trước, giữ tên của OLMS. Vì vậy OLMS ghi 30 chương, app ghi 24 bài, nội dung như nhau.
- **Danh sách bài giống OLMS** (`src/js/data/nguon.js` do `cap-nhat.js` ghi): bài có tên khi cùng tên, đủ phần, đúng thứ tự và từng phần đúng là bản dựng từ OLMS ở lượt so cuối. Chỉ công cụ và `nguon-test.js` đọc. Nhãn OLMS / Demo trên app đã bỏ 30/12/2026 (anh: khóa đã nhập đủ, chỉ ảnh, file nghe còn phát từ OLMS).
- **Câu OLMS nhắc tranh mà không có tranh** (Pre Aptis buổi 3): `SUA_CHU` trong `sua.js` thêm hình emoji cạnh số câu.
- **Vừa sửa luật mà OLMS không đổi:** `LUAT_MOI=1 DOI_NHIEU=1 node scripts/olms/cap-nhat.js <gen.json> --ghi` để dọn lại mọi bài.
- **Kiểm luật gộp:** `node scripts/olms/cap-nhat-test.js` (smoke tự gọi). **Chạy tay trên máy:** `OLMS_USER=... OLMS_PASS=... XEM=1 scripts/olms/chay.sh` (bỏ `XEM=1` là đẩy thật).

Không ghi tài khoản, cookie, dữ liệu thô của OLMS vào repo, nhật ký Actions (repo công khai).

**Dạng bài OLMS và chỗ của nó trên app** (rà 22/12/2026: 1.358 bài, 22 dạng; danh mục đầy đủ `scripts/olms/khung.json`):

| Dạng trên OLMS | Trên app (`kind`) |
|---|---|
| multipleChoice | `mc`; nhiều đáp án thì `ms`; có bài đọc thì trong `passage` |
| theory | `passage` với `plain: 1` (bài giảng); bài mẫu, câu mẫu đi kèm câu hỏi ngay sau nó |
| vstepReading | `passage`, mỗi câu có `para`, `ev` |
| sharedAudioMultipleChoice | `passage` chỉ có `audio`, `script` |
| fillInBlank, listenAndFillInTheBlanks, openEnded | `fill`, `dd`, `open` |
| tableCompletion, sentenceCompletion | `passage` có bảng giữ nguyên, ô trống đánh số, câu con để điền |
| dropdown | `dd` |
| flashcard | `cards`, có phiên âm và tranh |
| matching | `match`; vế phải dùng lại nhiều lần thì chọn từ danh sách |
| reorder | `order` |
| trueFalseNotGiven | `mc` đủ ba lựa chọn khi cả bài có câu Not Given, còn lại `tf` |
| speakingVstepAptis | `speak` |
| toeicSpeakingPart1 | `ar` có `checks` |
| describePicture | `speak` có `img` |
| aptisWritingPart1, 3, 4 | `mw` (Part 4: hai email) |
| aptisWritingPart2 | `write` |
| sentenceOrdering | chưa đưa lên: OLMS chưa lưu thứ tự đúng nên không chấm được |

**Gặp dạng, trường, giá trị hay kiểu chữ chưa có trong danh mục:** `khung.js` báo tên, phần đó giữ bản đang có trên app, các phần khác vẫn cập nhật bình thường. Làm thêm vào `chuyen.js` (và app nếu cần) rồi ghi vào `khung.json`: `node scripts/olms/khung.js <thư mục dữ liệu> --them`. `bo` là thứ cố ý bỏ qua, `chua` là thứ đã biết mà app chưa có chỗ hiện (video gắn vào bài, file đính kèm lời giải; hiện chỉ có ở 11 bài thử ngoài khóa học).

**Thuộc tính đã giữ đủ:** chữ đỏ, chữ xanh trong bài giảng, phiên âm trên thẻ từ, lưu ý sau bài mẫu, tiêu chí tự nghe lại của bài đọc to, câu dẫn chứng của từng câu hỏi, số câu ghi trong đề ("(Câu 9)"), lời thoại, thời gian gợi ý.

**Phần nhắc "tranh", "ảnh" mà không kèm tranh:** chỉ giữ lại khi thật sự phải nhìn tranh. Câu sắp xếp, câu có file nghe, tranh đã tả bằng lời thì vẫn đưa lên.

**Bài nghe thiếu file:** phần nghe có trang "Trước khi nghe" mà OLMS chưa có file nghe thì công cụ chưa đưa lên app, nhật ký ghi "chưa có file nghe trên OLMS"; các phần sau tự đánh số lại. OLMS có file thì lượt sau tự lên. Trang chỉ có lời thoại trong lời giải thì app đọc bằng giọng máy.

**Còn thiếu (sáng 24/12; 6 phần nghe APTIS B2 đã có file và đã lên):** file nghe trang phát âm buổi 3, buổi 4 và Strategy buổi 4; tranh APTIS B1 buổi 2 (sắp xếp bài tả ảnh), buổi 10 (Strategy Speaking Part 2); tranh Pre-VSTEP buổi 7 (Spot the differences).

**Học thuật cần bổ sung trên OLMS** (bộ chuyển đang bỏ 14 trang vì đề nhắc tranh hoặc file nghe mà không có): VSTEP B1 buổi 13 (Nghe, luyện đề), buổi 14 (Nghe); APTIS A2 buổi 1, 2, 3, 4, 7, 9, 14 (tranh, file nghe). Ngoài ra: đa số file nghe chưa có lời thoại; một số bài Viết, Nói chưa có bài mẫu; khoảng 38 câu "Lỗi hay mắc" có phương án để lộ đáp án.
File nghe, hình phát thẳng từ địa chỉ OLMS: OLMS đổi địa chỉ hay khóa quyền xem thì app mất tiếng, mất hình.

## Nguồn và khuôn

- **Khuôn mỗi buổi:** theo bài mẫu *Handout B1 Booster Buổi 1* anh gửi: 1 Vocabulary (đoán nghĩa từ câu ví dụ) → 2 Noticing (tự tìm quy tắc) → 3 Grammar (bảng, lỗi người Việt hay mắc) → 4 Practice → 5 phần thi (VSTEP hoặc APTIS), mỗi phần 3 mẹo, cuối buổi bảng Tự đánh giá. Khoảng 22–26 hoạt động một buổi.
- **Lộ trình từng buổi:** VSTEP theo file Excel *Course Map – Lộ trình VSTEP 4 khóa* (đã có ở `SYLLABUS` trong `src/js/data/roadmap.js`); APTIS theo *Syllabus Aptis tổng hợp (nội bộ)*: GĐ1 Foundation (`aptis-a2ft`; bản Bình thường `aptis-a2` theo khung 9 chặng tự soạn 28/12/2026), GĐ2 B1 Target (`aptis-b1`), B1 Fast Track (`aptis-b1ft`), GĐ3 B2 (`aptis-b2`).
- **Dạng đề:** VSTEP.3-5 (Nghe 3 phần 35 câu, Đọc 4 bài 40 câu, Viết thư ≥120 từ + luận ≥250 từ, Nói 3 phần 12 phút); VSTEP.2 cho khóa A2 (Nghe trắc nghiệm + điền thông tin, Đọc biển báo / điền từ / trả lời ngắn, Viết câu – tin nhắn – thư, Nói 4 phần); APTIS General (Core 25 ngữ pháp + 25 từ vựng 3 lựa chọn, Đọc 4 phần, Nghe 4 phần, Viết 4 phần, Nói 4 phần).
- **Buổi kiểm tra / Mock** là bản rút gọn đúng thứ tự và dạng câu của đề thật; đề đầy đủ nằm ở mục Thi thử.

## File dữ liệu

| Khóa | File | Số buổi | Ghi chú |
|---|---|---|---|
| VSTEP A2 tốc độ Nhanh (`vstep-a2ft`) | `src/js/data/sessions-vstep-a2ft.js` | 24/24 | Buổi 11, 21 ôn tập; 12 kiểm tra giữa khóa; 22–23 Mini Test; 24 tổng kết |
| VSTEP B1 tốc độ Nhanh (`vstep-b1ft`) | `src/js/data/sessions-vstep-b1ft.js` | 27/27 | 15 Mini Mock, 16 điều kiện loại 2 + chữa Mini Mock; 25 Full Mock 1; 26 chữa Mock (Sheet gọi "Full Mock 2"); 27 clinic kỹ năng yếu (Sheet gọi "Full Mock 3"). Buổi 28 Full Mock 2, 29 chữa Mock 2, 30 tổng kết đã bỏ theo Sheet sale 17/12/2026 (anh xác nhận B1 27 buổi). |
| VSTEP B2 tốc độ Nhanh (`vstep-b2ft`) | `src/js/data/sessions-vstep-b2ft.js` | 30/30 | 12 Mini Test; 18, 30 Mock; 19 chữa Mock; 25 clinic. Bài 31 đến 36 tự soạn đã bỏ 29/12/2026 (còn ở commit b49ae0a1). Ngữ pháp theo unit Destination B2 ghi trong course map; unit từ vựng thì chọn điểm ngữ pháp B2 phù hợp (ghi ở mục G của buổi) |
| VSTEP A2, B1, B2 tốc độ Bình thường, tự học (`vstep-a2`, `b1`, `b2`) | `src/js/data/sessions-vstep-{a2,b1,b2}.js` | 36/36 mỗi chặng | Mã bài `va2-tc-N`, `vb1-tc-N`, `vb2-tc-N`, 3 giờ mỗi bài. Nhập 30/12/2026 từ giáo án của trung tâm, xem mục "VSTEP, tốc độ Bình thường" |
| VSTEP A2 tốc độ Cấp tốc, tự học (`vstep-a2ct`) | `src/js/data/sessions-vstep-a2ct.js` | 12/12 | Mã bài `va2ct-N`, 5 giờ mỗi bài (Team academic yêu cầu, 29/12/2026). Bài 1 thi đầu vào Đề 01, Bài 9 thi thử Đề 05, Bài 12 Mini Test. File nghe mới ở `assets/vstep/a1-a2-cap-toc/`, phần còn lại dùng file nghe có sẵn. Khóa mới, không có lớp giáo viên |
| VSTEP B1 Cấp tốc (`vstep-b1ct`) | `src/js/data/sessions-vstep-b1ct.js` | 12/12 | Mã bài `vb1ct-N`, đổi từ tài liệu 12 buổi của trung tâm (29/12/2026). Bài 1, 9, 12 mở Đề thi thử VSTEP 50, 01, 02. Bài 5, 10 đọc bằng giọng máy, chưa có file thu |
| VSTEP B2 Cấp tốc (`vstep-b2ct`) | `src/js/data/sessions-vstep-b2ct.js` | 15/15 | Mã bài `vb2ct-N`, đổi từ tài liệu 15 buổi (29/12/2026). Bài 1, 10, 14, 15 mở Đề thi thử VSTEP 49, 46, 48, 47. Bài 6, 12 đọc bằng giọng máy, chưa có file thu |
| APTIS A2 tốc độ Bình thường, tự học | `src/js/data/sessions-aptis-a2.js` | 36/36 | Mã bài `aa2-tc-N`. Mỗi bài 2 đến 2,5 giờ gồm luyện đề, Nói và Viết tự chấm theo bài mẫu; bài nghe có lời thoại (`script`). Bài 4–36 lấy từ bộ dự án APTIS soạn (người dùng chọn 29/12/2026). Bài 18 là kiểm tra giữa chặng, Bài 35, 36 là Mini Test. Sửa nội dung thì sửa trong app, bản trên máy người soạn không tự theo |
| APTIS A2 tốc độ Nhanh (GĐ1 Foundation) | `src/js/data/sessions-aptis-a2ft.js` | 24/24 | 11, 21 ôn tập; 12 kiểm tra giữa giai đoạn; 22 Mini Test 1 (Core, Đọc, Nghe); 23 Mini Test 2 (Nói, Viết); 24 tổng kết, xét chuyển GĐ2 |
| APTIS B1 tốc độ Bình thường, tự học | `src/js/data/sessions-aptis-b1.js` | 36/36 | Mã bài `ab1-tc-N`. Dự án APTIS soạn (29/12/2026): lấy bài từ bộ 24 bài Nhanh, thêm các bài Revise and Check và phần luyện mới. Bài 17 thi thử giữa chặng, Bài 35 thi thử cuối chặng. File nghe mới: `assets/aptis/a2-b1/`, phần còn lại dùng file nghe OLMS có sẵn. Sửa nội dung thì sửa trong app, bản trên máy người soạn không tự theo |
| APTIS B1 tốc độ Nhanh (GĐ2 B1 Target) | `src/js/data/sessions-aptis-b1ft.js` | 24/24 | buổi 1 theo Handout B1 Booster Buổi 1; Mock giữa khóa và cuối khóa theo lộ trình; buổi 24 xét thi B1 |
| APTIS A2 Cấp tốc, tự học | `src/js/data/sessions-aptis-a2ct.js` | 12/12 | Mã bài `aa2-ct-N`. Bài thi thử giữa chặng, cuối chặng nằm trong bài |
| APTIS B1 Cấp tốc, tự học | `src/js/data/sessions-aptis-b1ct.js` | 12/12 | Mã bài `ab1-ct-N`, thay bản nháp 16 bài cũ. Gốc là giáo án học với giáo viên, đã viết lại cho tự học: Nói, Viết tự chấm theo ô kiểm và bài mẫu, cách tự ra điểm ở Bài 1 Phần 3. Bài 8 thi thử đề 05, Bài 11 đề 09 |
| APTIS B2 Cấp tốc, tự học | `src/js/data/sessions-aptis-b2ct.js` | 12/12 | Mã bài `ab2-ct-N`. Phần lớn chọn từ 36 bài Bình thường, dùng chung file nghe, hình ở `assets/aptis/b1-b2/`, bài nghe có lời thoại (`script`); sửa một câu ở `sessions-aptis-b2.js` thì xem câu cùng nội dung ở đây. Bài 8 Mock giữa chặng, 9 và 10 chữa Mock; Bài 11 Mock cuối chặng, 12 chữa Mock |
| APTIS B2 tốc độ Bình thường, tự học | `src/js/data/sessions-aptis-b2.js` | 36/36 | Mã bài `ab2-tc-N`. Dự án APTIS soạn (29/12/2026): lấy bài từ bộ 24 bài Nhanh, thêm trạm Revise and Check 9–10 (Bài 33), Sẵn sàng cho ngày thi (Bài 36) và phần luyện mới. Bài 17 thi thử giữa chặng, Bài 34 thi thử cuối chặng. File nghe mới và file đề TT49, TT50: `assets/aptis/b1-b2/`, phần còn lại dùng file nghe OLMS có sẵn. Sửa nội dung thì sửa trong app, bản trên máy người soạn không tự theo |
| APTIS B2 tốc độ Nhanh (GĐ3 B2) | `src/js/data/sessions-aptis-b2ft.js` | 24/24 | 11 Mock giữa khóa đủ 5 phần (rút gọn); 12 chữa Mock, chọn 2 kỹ năng ưu tiên; 23 Mock cuối khóa; 24 chữa Mock, xét đăng ký thi B2 |

**Phần luyện thêm (29/12/2026):** Team academic muốn mỗi bài Cấp tốc A2 → B1, B1 → B2 đủ khoảng 5 giờ mà người bận vẫn học kịp. Phần có `them: 1` nằm ở cuối bài, mục lục có nhãn "Luyện thêm", không tính vào mốc mở bài sau (`A.soChinh` ở util.js). Hết phần chính cuối cùng, học viên chọn học tiếp hoặc sang cuối bài. Đã làm đủ 12 bài `vstep-b1ct` và 15 bài `vstep-b2ct` (duyệt 29/12/2026), mỗi bài khoảng 300 phút; Bài 1 của mỗi chặng tính cả đề đầu vào (Đề 50, Đề 49). 25 bài sau ghép từ bài tiêu chuẩn cùng chặng, cộng phần "Ôn câu sai" viết mới. 18 câu nghe, nói ở `vstep-b1ct` Bài 5 và 8 dùng chung file thu với bài tiêu chuẩn (30/12/2026). Kiểm: `scripts/luyen-them-test.js`.

**Phần luyện thêm của VSTEP Nhanh (30/12/2026):** Team academic chốt 4 giờ tự học mỗi bài cho cả 3 chặng (`vstep-a2ft`, `vstep-b1ft`, `vstep-b2ft`, 81 bài). Phần chính vẫn là bài trên OLMS; phần `them: 1` lấy từ bài chặng Bình thường cùng trình độ, Đề 40 đến 45 (B1), Đề 30 đến 39 (B2) và phần Ôn câu sai từ các bài trước. Mỗi bài 240 phút. Audio thêm nằm ở `assets/vstep/nhanh-luyen-them/`. Lịch cập nhật từ OLMS (`scripts/olms/cap-nhat.js`) chỉ so và thay phần chính, giữ nguyên phần luyện thêm; `nguon-test.js` cũng bỏ qua phần này khi so nhãn nguồn.

**Phần luyện thêm của APTIS (30/12/2026):** Team academic chốt mỗi bài đủ 3 giờ (Bình thường), 4 giờ (Nhanh), 5 giờ (Cấp tốc), cả 3 chặng. Phần `them: 1` ghép từ bài cùng chặng ở tốc độ khác, đúng phần ngữ pháp, từ vựng, kỹ năng đã học tới bài đó, cộng phần Ôn câu sai. Tổng `mins` mỗi bài bằng khung; bài OLMS dài hơn khung thì giữ. Khóa Cấp tốc có thêm `truoc: 1` cho phần nên học trước. Kiểm: `scripts/luyen-them-test.js`.

**Sửa bài Nhanh lấy từ OLMS:** mọi chỗ sửa ở phần chính nằm trong `scripts/olms/sua-audit.json` (khóa là băm của câu trước khi sửa), lịch kéo OLMS mỗi sáng tự áp lại. Phần `them: 1` thì sửa thẳng trong `sessions-*ft.js`.

### Hình thẻ từ (flashcard) của bài tự soạn

- **Bộ thẻ nào cũng phải có hình** (người dùng yêu cầu 29/12/2026, theo kiểu hình khóa VSTEP, APTIS B1, B2). Hình nằm ở ô thứ tư của thẻ (`w[3]`, sửa được trong trình soạn). Cả bộ đủ hình thì hình mới hiện.
- **Tìm trước, vẽ sau:** tra từ trong các khóa đã có hình (`vstep-a2ft` trước, rồi `aptis-b1ft`, `aptis-b2ft`), mở xem tận mắt rồi mới dùng: cùng một từ chưa chắc cùng nghĩa (hình "bag" có sẵn là bao bột mì). Hình của `vtopics.js` là kiểu nền màu bo góc, không trộn chung một bộ với kiểu nền trắng.
- **OLMS có hình thì dùng lại, chỉ vẽ thẻ OLMS chưa có** (người dùng nhắc 29/12/2026).
- **Kiểu vẽ:** nét phẳng, 960×720, nền trắng, một bóng bầu dục nhạt `#EFE6E5` dưới chân. Màu: đỏ `#E0443A`, xanh lá `#5DBB7B`, xanh trời `#90D3F3`, vàng `#F4C542`, xanh đậm `#2B3A5C`. Người: đầu tròn, tóc đen, má hồng, áo một màu, quần xanh đậm. Cặp trái nghĩa chia đôi bằng vạch xám, trái phải theo đúng thứ tự chữ trên thẻ. Không dùng logo hãng thật.
- **Hình tự vẽ:** `assets/aptis/a1-a2/the/*.webp`, `assets/aptis/b1-b2/the/*.webp`, mã vẽ `scripts/hinh-the/ve.py` (`python3 scripts/hinh-the/ve.py <thư mục ra>`).
- **Hình OLMS vẽ hai từ một thẻ** (bedroom · bathroom) mà thẻ của mình chỉ có một từ: tách nửa bằng `scripts/hinh-the/cat.py`, không vẽ lại.
- **Khóa Nhanh A1 → A2** (OLMS, chưa có hình): không sửa tay dữ liệu; `src/js/data/the-hinh.js` tra hình theo từ lúc hiển thị, phủ mọi bộ thẻ Bài 1–7. OLMS có hình riêng thì hình OLMS được dùng trước.


Lộ trình từng buổi của 4 khóa APTIS (trước đây chưa có) nằm ở `src/js/data/syllabus-aptis.js`, nạp sau `roadmap.js`; tên buổi, mục tiêu theo Syllabus Aptis nội bộ.

Mỗi file gán `A.COURSE_SESSIONS['<mã khóa>']` (B1 nối tiếp `A.VSTEP_SESSIONS`), nằm ngay sau `data/vstep.js` trong `src/thu-tu-ma.json`. Số buổi (`no`) khớp dòng lộ trình `SYLLABUS[<mã khóa>]`.

**Kiểm tra:** `node scripts/check-sessions.js [mã khóa]` soát mọi buổi chặt hơn luật chặn xuất bản của trình soạn: đáp án trong phạm vi, phương án không trùng, tối đa 4 phương án, câu gõ có đáp án nằm trong danh sách chấp nhận, ô chữ ghép đúng thành câu đáp án, cặp nối đủ, câu nghe có lời đọc, có giải thích, tranh có trong bộ tranh. Mã thoát 0 đạt, 2 còn lỗi. Mọi câu đã được soát đáp án lần hai (làm lại từng câu không nhìn đáp án).

## Việc giáo viên cần soát trước khi dạy

> Ghi chú của VSTEP A2, B1, APTIS A2 và VSTEP B2 buổi 1–10 bên dưới nói về bài app tự soạn trước 22/12/2026, nay đã thay bằng bài OLMS.

Chung cho mọi khóa:
- **Quy tắc điểm và điều kiện đăng ký thi** do Claude viết theo course map, cần trung tâm thống nhất: điểm VSTEP = trung bình 4 kỹ năng làm tròn 0,5 (B1 buổi 26, 29; B2 buổi 19, 31, 36; Luyện đề buổi 6, 12); điều kiện thi B2 "Mock từ 6.5, không kỹ năng dưới 5.5" (B2 buổi 19, 36); thi B1 khi Mock từ 4.0 (B1 buổi 30); Luyện đề buổi 12 hiểu "không kỹ năng nào thấp hơn ngưỡng 0.5" là B1 ≥ 3.5, B2 ≥ 5.5.
- Vài buổi chữa Mock mô tả "lớp mất nhiều điểm nhất ở…" như số liệu thật (B2 buổi 31, 36): thay bằng kết quả thật của lớp.
- Đọc lướt từng buổi trong trình soạn (`admin.html#/soan/khoa-hoc/<mã khóa>`) hoặc trên app, đặc biệt phần thi và bài mẫu Viết / Nói.
- Số liệu, giá vé, sự thật văn hóa trong bài đọc là minh họa; chỗ nào dễ bị học viên bắt bẻ thì sửa cho đúng thực tế.
- Đáp án vị trí B, C hơi nhiều hơn A, D ở vài buổi (không ảnh hưởng chấm).

### VSTEP A2
- Buổi 4, Vocabulary: câu gõ "I ____ the bus to work" chấp nhận take / catch / get.
- Buổi 5, Practice: "____ is that man? – He's my uncle" đáp án Who; phương án Which có thể bị học viên hỏi.
- Buổi 6: "at the weekend" (Anh–Anh), không có phương án "on"; câu nghe 3 có cả giá người lớn 150.000 và giá trẻ em 75.000.
- Buổi 8, Grammar A: phương án sai "Today I wear a coat because it's cold" chỉ là chưa tự nhiên, chưa hẳn sai ngữ pháp.
- Buổi 9: ngày tháng đọc theo kiểu Anh ("the second of September").
- Buổi 11, Đọc câu 1: "Hurry up! The bus ____." đáp án "is coming".
- Buổi 12, Đọc câu 7–9: đoạn văn hiện ở ô câu cho sẵn; câu 7 có danh sách đáp án chấp nhận dài.
- Buổi 16: dựa trên các sự thật Fansipan > 3.000 m, sông Mê Kông dài hơn sông Hồng, TP.HCM lớn nhất cả nước, Đà Lạt tháng 4 dưới 25°C.
- Buổi 16 phần thi Nói dùng dạng "chọn 1 trong 3 phương án" (đúng course map, là dạng Nói P2 bậc 3, làm cầu nối B1).
- Buổi 17: giá vé Đại Nội Huế 200.000đ trong lời nghe (tour giả định) cần khớp giá thật.
- Buổi 17–18: phần thi 20 phút (2 bài Viết / Nói); buổi 18 có nội dung văn hóa (cửa hàng Đức đóng cửa Chủ nhật, người Busan nói nhanh).
- Buổi 18, Ghép câu "I want to learn to swim": ô chữ cũng ghép được câu lạ "I learn to want to swim".

### VSTEP B1
- Buổi 3, Practice 3 (ghép câu): thứ tự đúng dựa vào dấu phẩy dính ở ô "arrived,".
- Buổi 6, Grammar A dạy thêm "whose" (lộ trình chỉ ghi who, which, that, where).
- Buổi 10: bài đọc ~230 từ chỉ 5 câu chi tiết (ngắn hơn bài đọc thi thật).
- Buổi 11: "Can Tho floating market" nên đổi thành "Cai Rang floating market" cho chính xác.
- Buổi 13, Vocabulary "What time did you ____ home": chỉ "get" đúng vì phương án ghi "arrive to", "reach to".
- Buổi 14: phần thi có 2 bài viết 120 từ (thư phàn nàn, thư xin lỗi), 15 phút có thể chật.
- Buổi 16, Practice: "If I ____ (be) you" chỉ nhận "were".
- Buổi 16, Chiến lược A nhắc một lỗi ở Mini Mock buổi 15: cần học viên làm buổi 15 trước.
- Buổi 19: "walked into the pitch" (đúng: onto), "ran through the bridge" (đúng: across/over) được chấm sai.
- Buổi 20, Nghe P3 câu ngủ trưa: "early in the afternoon" diễn đạt lại "before three o'clock" hơi xa.
- Buổi 22, Practice 5: nhận cả "didn't like" (quá khứ đơn) bên cạnh "used to".
- Buổi 25, Đọc câu 10 (thái độ "balanced") là câu nâng cao B2.
- Buổi 26 và 29: cách tính điểm (mỗi kỹ năng và tổng làm tròn 0,5; B1 4.0–5.5, B2 6.0–8.0, C1 8.5–10) cần đối chiếu quy định chính thức.
- Buổi 26, Viết lại / Nói lại giả định giáo viên đã chữa 1-1 Mock 1.
- Buổi 27: bài mẫu Nói P3 nói lễ hội đèn lồng Hội An diễn ra hằng tháng (đêm rằm).
- (Buổi 28 cũ, đã bỏ 17/12/2026) bài mẫu Nói P2–P3 hơi dài hơn thời gian nói; Đọc câu 12 diễn đạt lại khá xa câu trong bài.
- Buổi 30: ngưỡng gợi ý (Mock từ 4.0 → đăng ký thi B1; từ 5.0, không kỹ năng nào dưới 4.0 → lên B2) do Claude đặt, cần trung tâm xác nhận; câu gõ "can ____ our sleep" nhận affect, harm, damage, ruin, disturb, disrupt.

### VSTEP B2
- Buổi 8, 11, 14, 17, 23, 27, 29: unit Destination là unit từ vựng, nên điểm ngữ pháp do Claude chọn (giới từ thời gian/nơi chốn; cấu tạo từ + giới từ đi kèm; unless/in case; so sánh nâng cao; từ nối và quy chiếu; bị động tường thuật; wish/would rather). Buổi 9 = từ quy chiếu + ôn Review 3; buổi 15 = câu điều kiện hỗn hợp (Review 5).
- Buổi 12: Mini Test rút gọn (9 câu Nghe, 10 câu Đọc).
- Buổi 15, 18, 22, 27, 30, 33, 35: số liệu nghiên cứu, môi trường (đảo nhiệt đô thị, repair café từ 2009 ở Hà Lan ~2.500 điểm, 2.700 lít nước/áo cotton, <1% quần áo được tái chế…) là số thường được trích, chưa đối chiếu nguồn; dự án san hô Nha Trang và công ty làm 4 ngày/tuần ở TP.HCM (buổi 35) là ví dụ hư cấu.
- Buổi 16, 17, 23, 28: câu gõ nhận 2 đáp án (measure/way, breaking/against, widespread/common, next/following).
- Buổi 22: "Hoa cut her own hair yesterday" đúng ngữ pháp, chỉ sai nghĩa so với đề.
- Buổi 24: bẫy "put the event off until the twenty-first": nghe thử giọng máy đọc ngày.
- Buổi 26: câu nhân–quả "More private cars have resulted in worse traffic jams" có thể bị cãi chiều ngược.

### VSTEP Luyện đề (đã bỏ, không bán riêng từ 22/12/2026; đề chuyển vào Luyện tập, Thi thử)
- Buổi 1–6: chủ đề đề 1 công việc–học tập, đề 2 sức khỏe, đề 3 công nghệ–môi trường; buổi 7–12: tình nguyện, mua sắm online, giao thông công cộng, năng lượng tái tạo, làm việc từ xa, già hóa dân số.
- Buổi 3: mốc 10.000 bước bắt nguồn từ tên máy đếm bước Nhật thập niên 1960 (bài viết có rào đón); buổi 5: "hơn 50 triệu tấn rác điện tử/năm, khoảng 1/5 được tái chế" là số ước tính; buổi 9: điện mặt trời mới rẻ hơn điện than mới "ở nhiều nơi"; buổi 11: Việt Nam "thường được mô tả là một trong những nước già hóa nhanh nhất".
- Buổi 4, Chữa lỗi B: "Fast foods" bị chấm sai (giáo viên có thể chấp nhận số nhiều).
- Buổi 10, bài mẫu Task 1: vé xe buýt Hà Nội "dưới 10.000 đồng", Hà Nội "đã có metro"; câu gõ nối nhận Although / Though / Even though / While / Whilst.
- Buổi 12, Task 1: gọi quản lý bằng tên ("Dear Mr Long") theo thói quen công sở Việt Nam, đáp án kết thư "Yours sincerely".
- Bài mẫu Task 2 buổi 2, 4 dài 256 từ, vừa trên mức 250.

### APTIS, tốc độ Cấp tốc (29/12/2026)
Dự án APTIS soạn, Team academic yêu cầu đưa lên 29/12/2026: 3 chặng, mỗi chặng 12 bài (`aptis-a2ct`, `aptis-b1ct`, `aptis-b2ct`, `altOf` là khóa gốc).
- Khung 9 chặng chốt 28/12/2026: Bình thường 36 bài × 3 giờ, Nhanh 24 × 4 giờ, Cấp tốc 12 × 5 giờ, nên `COURSES[].hours` là 108, 96, 60. Số phút trên app của bài Cấp tốc ít hơn 5 giờ, phần còn lại là ôn và làm lại câu sai.
- Phần luyện đề lấy từ các đề thi thử APTIS có sẵn trên app; file nghe, ảnh của đề còn dùng địa chỉ OLMS. File nghe riêng của bài: `assets/aptis/{a1-a2,a2-b1,b1-b2}/`.
- Ngưỡng B1 và cách tự ra điểm Viết, Nói trong bài là số trung tâm ước tính, đã ghi rõ trong bài. Ngưỡng Core ra B1 là 35/50, khớp trang khóa.
- Sửa nội dung thì sửa trong app, bản trên máy người soạn không tự theo.
- **App không giữ bản ghi âm sau khi đóng trang** (`ghi-am.js`, `qt-them.js`). Bài soạn không được bảo "mở bản ghi ở Bài 2"; viết "nói lại rồi nghe lại ngay". `check-sessions.js` báo lỗi câu như vậy, và báo khi bài xếp câu có hai câu trùng ý.
- **Chờ người nghe lại bằng tai** (máy chỉ so được độ dài với lời thoại): chặng A2→B1 Bài 2 (14 file), Bài 4, 7, 8 (mỗi bài 3 file) ở `assets/aptis/a2-b1/ct-*.mp3`; chặng A1→A2 Bài 1 Phần 7 (`ct-01-7-1.mp3`) và Bài 8 Phần 3 (tiếng nói "I slept at midnight", chữ ghi "I went to bed at midnight"). Chặng B1→B2 không có file mới, dùng lại file của bản Nhanh, Bình thường và đề thi thử.

### VSTEP, 3 tốc độ (29/12/2026)
Người dùng chốt 29/12/2026: 24, 27, 30 bài đã nhập trên OLMS của 3 chặng là tốc độ **Nhanh**, mã `vstep-a2ft`, `vstep-b1ft`, `vstep-b2ft` (`altOf` là khóa gốc). Mã bài giữ nguyên (`va2-N`, `vN`, `vb2-N`) nên tiến độ của người đang học không mất. Lượt kéo OLMS mỗi sáng đã trỏ sang mã mới (`KHOA` ở `scripts/olms/chuyen.js`).
- Mã gốc `vstep-a2`, `vstep-b1`, `vstep-b2` là chặng, kiêm tốc độ Bình thường: 36 bài mỗi chặng, 108 giờ. Đủ bài từ 30/12/2026 (mục ngay dưới). Tên bài ở `syllabus-vstep.js`, theo đúng tên trong giáo án.
- Khóa chính (`A.MAIN_COURSE`, nội dung ở `A.VSTEP_SESSIONS`) nay là `vstep-b1ft`. Đề thi thử, đề luyện, gói mua, chặng bắt đầu vẫn ghi mã gốc.
- **Đã bỏ Bài 31 đến 36 của chặng B1 lên B2** (bản mẫu tự soạn, OLMS không có). Nội dung còn trong lịch sử git: commit `b49ae0a1`, file `src/js/data/sessions-vstep-b2.js`. Lượt kéo OLMS bỏ qua mọi buổi sau 30 của khóa này (`TOI` ở `chuyen.js`); muốn mở lại thì sửa số đó.
- Nháp cũ trong admin và bản xuất bản cũ còn ghi mã gốc thì app tự đổi khi mở (`doiMaVstep` ở `content.js`).

### VSTEP, tốc độ Bình thường (30/12/2026)
Người dùng giao đưa cả 3 chặng, 108 bài, từ bộ giáo án Word của trung tâm (mỗi bài một handout, một bảng audio).
- **Nghe:** 1.525 file. File nào giống hệt file đã có trong `assets/olms/`, `assets/vstep/` thì dùng lại, còn lại ở `assets/vstep/{a1-a2,a2-b1,b1-b2}/bai-NN-n.mp3`. 87 file của chặng A2→B1 chưa có bản thu nên tạo bằng Voice1 (nam Mike Mills, nữ Jessica, tốc độ 0,9), 5 file trong đó dùng luôn cho Bài 5, 8 của `vstep-b1ct`.
- **Lời thoại:** 364 file giáo án không kèm lời thoại, máy chép lại (faster-whisper) rồi đối chiếu với đáp án. Tên người, tên riêng Việt trong các đoạn này có thể sai chính tả, cần người nghe lại khi rảnh.
- **Thẻ từ:** 1.732 thẻ đều có hình; hình vẽ thêm ở `assets/vstep/the/`, mã vẽ `scripts/hinh-the/ve_vstep.py`.
- Câu lệnh chỉ hợp bản giấy đã đổi (xem trang bên trái, mở lại bản ghi âm cũ, nộp cho giáo viên chấm). Bài 36 chặng A1→A2: thay "nghe lại bản ghi Bài 1, Bài 17" bằng nói lại rồi nghe ngay.
- **Người duyệt đọc 6 bài mẫu, bắt được:** câu trả lời khác bị cắt ở dấu phẩy (nay `check-sessions.js` tự chặn, mọi khóa), nút nghe lộ đáp án ở câu "viết rồi nghe để kiểm tra", nhãn phần sai, câu sai và câu đúng không phân biệt vì mất gạch ngang của Word. Đã sửa trên cả 108 bài.
- **Mentor soát thêm khi có thời gian:** dạng "gõ lại cả câu" có thể còn cách viết đúng khác chưa được nhận; học viên bấm báo lỗi câu thì thêm vào danh sách chấp nhận.
- Sửa nội dung thì sửa trong app, bản Word trên máy trung tâm không tự theo.
- Người đang học dở 24, 27, 30 bài tốc độ Nhanh từ trước 30/12/2026 thì vẫn theo tốc độ Nhanh (`DOI` ở `start-stage.js`); người mới vào thẳng Bình thường.

### APTIS, tốc độ Bình thường (28/12/2026)
Người dùng chốt 28/12/2026: ô Bình thường của cả 3 chặng hiện đủ 36 bài; 24 bài đã nhập trên OLMS của cả 3 chặng nằm ở ô Nhanh (`aptis-a2ft`, `aptis-b1ft`, `aptis-b2ft`, `altOf` là khóa gốc). Mã bài OLMS giữ nguyên (`aa2-N`, `ab1-N`, `ab2-N`), bài mới là `aa2-tc-N`, `ab1-tc-N`, `ab2-tc-N`.
- Danh sách 36 bài ở `A.SYLLABUS['aptis-a2']`, `['aptis-b1']`, `['aptis-b2']` (`syllabus-aptis.js`). Bài nào chưa có trong `A.COURSE_SESSIONS` thì app tự ghi Sắp mở; soạn xong thêm bài là tự mở, không sửa gì khác.
- Số giờ một bài đọc ở `COURSES[].hours` (108 giờ cho 36 bài; VSTEP Nhanh 96, 108, 120 giờ). Khóa không khai `hours` vẫn tính 2 giờ một bài. Hàm chung: `A.HBM(c)`; web đọc qua ô `gio` của `sync-from-app.js`.
- Còn bài chưa mở thì tư vấn ghi "Tùy lịch mở bài" thay cho kịp hay chưa kịp.
- Ai học dở 24 bài cũ của chặng nào thì theo tiếp tốc độ Nhanh của chặng đó, xét một lần (`doiCu` ở `start-stage.js`).
- Chuẩn soạn: lý thuyết, từ vựng trước bài tập; mỗi phần 8 đến 12 phút; lời giải nói vì sao đúng và bẫy ở đâu; gợi ý không lộ đáp án; không có lệnh dành cho lớp học; câu cần chấm chữ hoa thì làm dạng chọn, vì máy chấm chữ gõ không phân biệt hoa thường.

### APTIS A2, tốc độ Nhanh
- Mọi câu Core và Nghe đúng 3 phương án; Đọc P3, P4 có 4 phương án (tên 4 người / 4 tiêu đề).
- Buổi 3, 20: Đọc P4 là bản nhập môn (4 đoạn, 4 tiêu đề), chưa đủ 7 đoạn / 8 tiêu đề như đề thật.
- Buổi 4, 12: Đọc P1 khe 1 kiểm tra dạng động từ hơn là nghĩa (đề thật thiên về nghĩa).
- Buổi 6: "at the weekend" (Anh–Anh), có ghi chú "on the weekend" (Mỹ); câu gõ nhận take/catch/get.
- Buổi 9, Đọc P3 "Who enjoys seeing musicians perform?" đáp án Nam (Tuan tự chơi nhạc, dễ bị cãi).
- Buổi 10, 12, 19: Đọc P2 dùng ô ghép là cả câu, cần xem cách hiện ô dài trên điện thoại.
- Buổi 15: Nghe P2 làm thành từng câu cho từng người nói (3 lựa chọn), đề thật nối 4 người với 1 danh sách chung.
- Buổi 17: email trang trọng ghi "luyện thêm" (lộ trình A2 chỉ yêu cầu email thân mật ~50 từ).
- Buổi 18, 19: ô ghép câu có thể tạo câu lạ nhưng đúng ngữ pháp ("I'd like to dive to learn one day").
- Buổi 22: chi tiết ghe ở chợ Cái Răng treo hàng trên cây bẹo; buổi 23 giả định câu lạc bộ ở Hà Nội (Ninh Bình gần hơn Hạ Long).
- Buổi 24: điều kiện chuyển GĐ2 theo syllabus (Core từ 30/50; Nói, Viết P1–2 đủ ý, đúng giờ), dòng Đọc/Nghe "P1–P2 đạt A2" do Claude thêm.
- Sự thật dùng trong câu: Phú Quốc là đảo lớn nhất, Sa Pa lạnh nhất mùa đông, Đà Lạt mát hơn TP.HCM.

### APTIS B1
- Buổi 3: phương án Reading Part 2 còn mang chữ "(c)" trong nội dung, cần bỏ khi dạy.
- Buổi 5, 7: Reading Part 1 và Part 4 được rút ngắn so với đề thật.
- Buổi 6, 15: Listening Part 2 làm đơn giản hơn đề thật.
- Buổi 7: câu sắp xếp Reading Part 2 dựa vào đại từ "it", kiểm lại thứ tự duy nhất.
- Buổi 9: câu too/very; buổi 10: came back/came home; buổi 16: chỉ chấp nhận "were". Soát xem có đáp án khác chấp nhận được không.
- Buổi 12: bài nói mẫu khoảng 170 từ, dài hơn mức học viên B1 nói được trong 2 phút.
- Buổi 14, 16: bảng điểm 0–5 là thang của trung tâm, không phải thang chính thức của British Council.
- Buổi 17, 18: vận động viên trong bài là nhân vật hư cấu; các mốc phát minh (mì ăn liền 1958, bút bi thập niên 1930, Vinasat 2008...) cần đối chiếu lại.
- Buổi 20: một mảnh trong câu sắp xếp có thể đứng đầu, kiểm lại.
- Buổi 21: Listening Part 3 đáp án "Both" dựa vào câu "Me neither".
- Buổi 22: thông tin làng gốm Bát Tràng (hơn 500 năm, lò ga) cần đối chiếu.
- Buổi 23: Core không quy ra bậc CEFR riêng, bài chỉ dùng để xếp hạng nội bộ.
- Buổi 24: quy trình ngày thi viết chung, cập nhật theo hội đồng thi thực tế.

### APTIS B1 Fast Track
- Buổi 1: thông tin cấu trúc đề và thời gian thi cần đối chiếu với thông báo mới nhất.
- Buổi 2 (câu 7), buổi 3 (quá khứ hoàn thành, "whose"): câu nâng cao hơn mức B1, giữ làm câu thử sức.
- Buổi 4, 8: Reading Part 2 dùng 4 mảnh thay vì 5–6 mảnh như đề thật.
- Buổi 5, 7: bài nói mẫu 45 giây khá dài.
- Buổi 6: Reading Part 3 câu 7 (Duc hay Kevin) cần đọc lại cho chắc đáp án.
- Buổi 9, 16: thang 0–5 và bảng đánh giá sẵn sàng là của trung tâm.
- Buổi 13: câu về đèo Hải Vân buổi sáng là chi tiết tự soạn.
- Buổi 14: cách chia thời gian Writing là gợi ý.
- Buổi 15: Listening Part 3 đáp án "Man", kiểm lại lời thoại.

### APTIS B2
- Toàn khóa bám ngữ pháp và chủ đề từng bài English File Intermediate theo Syllabus GĐ3, nhưng mọi câu chữ là tự soạn. Phim, nhân vật trong bài đọc là hư cấu.
- Thang 0–5, mô tả B1/B2, ngưỡng Core 40/50 và ngưỡng chọn kỹ năng ưu tiên (buổi 1, 12, 24) là quy ước của trung tâm, cần khớp với mức cắt thật.
- Buổi 5: giá vé metro Hà Nội 8.000–15.000 đ và xe buýt 7.000 đ cần cập nhật.
- Buổi 6: câu "go to hospital" dựa vào quy tắc Anh-Anh; Reading P2 câu đầu có phương án gây nhiễu khá gần.
- Buổi 7: "You ____ go to bed earlier" chỉ nhận "should" (lời khuyên nhẹ).
- Buổi 10, 12: có thêm be/get used to + V-ing để đối chiếu với used to, bỏ nếu lớp chưa học.
- Buổi 11: Reading P4 rút gọn còn ~340 từ, 5 đoạn; Reading P1 còn 3 chỗ trống; câu "I'll get it" có thể có học viên chọn "'m going to".
- Buổi 13: Reading P4 dài 749 từ; chi tiết về nguồn gốc tên "Foley" viết chung chung.
- Buổi 15: "When she leaves home" có người bào chữa "If".
- Buổi 16, 22: câu sắp xếp có dấu phẩy nằm trong mảnh ghép, kiểm lại khi dạy.
- Buổi 18: Listening P3 câu 1 đáp án "Both".
- Buổi 20, 21, 23: chi tiết văn hóa (homestay không Wi-Fi ở Sa Pa/Hà Giang, Nguyễn Du, Trịnh Công Sơn) để làm ngữ cảnh.
- Buổi 23: Listening P2 bốn người nói đọc cùng một giọng máy; câu "It ____ rain any minute" đáp án "is going to".
- Buổi 24: câu "điểm Core có thể quyết định khi kỹ năng sát ngưỡng" chưa chắc là quy định chính thức, xác nhận hoặc bỏ.

## Luyện tập và Thi thử

Từ 28/12/2026 toàn bộ đề VSTEP, APTIS lấy từ OLMS, đề demo cũ đã xóa (anh yêu cầu). TOEIC giữ đề cũ, tạm khóa.

| | OLMS | App |
|---|---|---|
| Thi thử VSTEP, APTIS | `vstep_periodic_tests`, `aptis_periodic_tests` (50 đề mỗi kỳ thi, đủ 4 kỹ năng) | `src/js/data/mock-olms-vstep.js`, `mock-olms-aptis.js` |
| Luyện tập | cùng bộ câu với `vstep_tests`, `aptis_tests` (mỗi đề một kỹ năng) | tách từ đề thi thử lúc app chạy: `src/js/de-luyen.js`, docs/02 mục 3 |

**Vì sao tách từ Thi thử:** 200 đề một kỹ năng trên OLMS chính là bốn phần của 50 đề thi thử, lấy cả hai là trùng hết câu. Chuyên gia ra đề đề xuất để dành một số đề không đụng tới ở Luyện tập, để điểm thi thử còn đúng sức.

**Vì sao 20 đề trọn vẹn (29/12/2026):** chuyên gia khảo thí ước tính học viên làm 3 đến 4 đề trọn vẹn khi học 1 tháng, 6 đến 10 đề khi học 3 tháng, 10 đến 16 đề khi học 6 tháng, hiếm ai quá 20. Luyện theo dạng cần khoảng 15 đề nguồn trở lên. Chia 20 trọn vẹn, 10 mini, 20 theo dạng. Đây là số ước lượng: sau 3 tháng có dữ liệu thật mà hiếm ai làm quá 8 đề thì lùi về 15, 10, 25; học viên hết bài theo dạng sớm thì lấy bớt từ mini.

**Tự lấy mỗi sáng:** `scripts/olms/chay.sh` gọi `tai-de.sh` (tải, chỉ đọc) rồi `de.js` (kiểm và ghi hai file trên). Đề sai cấu trúc (thiếu đáp án, thiếu file nghe, sai số câu, lời giải nói khác đáp án) thì giữ nguyên bản cũ và ghi vào nhật ký, bài học vẫn cập nhật như thường. Thấy ít đề hơn lần trước cũng dừng; OLMS bỏ đề thật thì chạy với `BOT_DE=1`.

**File nghe, ảnh của đề đang phát thẳng từ OLMS**, không nằm trong repo (anh chọn 28/12/2026, tạm thời). Địa chỉ gốc nằm một chỗ: `UI_TEXT.deGoc`, sửa được trong admin. OLMS nghẽn hay đổi tên file thì đề mất tiếng.

### OLMS còn thiếu
- APTIS Đọc Part 4 (ghép tiêu đề) và Core: OLMS chưa có, **app đã đủ từ 29/12/2026** nhờ 50 đề Word trên Drive của phòng học thuật (mỗi đề một bản học viên, một bản giáo viên). `scripts/olms/doc-drive-aptis.py <thư mục .docx>` đọc và đối chiếu đáp án hai bản, ghi `scripts/olms/aptis-bo-sung.json`; `scripts/olms/bo-sung.js` ghép vào đề mỗi lần kéo OLMS, OLMS có đủ phần nào thì lấy bản OLMS. Đề số n trên Drive là đề số n trên OLMS (Part 1, 2, 3 trùng chữ cả 50 đề). Sửa câu của hai phần này: sửa file Word rồi chạy lại, hoặc sửa thẳng trong JSON.
- VSTEP chưa có đề riêng cho bậc A2.
