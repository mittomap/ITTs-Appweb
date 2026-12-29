# Quy trình nhập tài liệu (Word, Excel, PDF) vào app

Nhập file trực tiếp trên trang quản trị đã **bỏ** (11/12/2026): định dạng tài liệu thực tế rất đa dạng, đọc tự động trên trình duyệt khó ổn định. Thay bằng 2 cách:

1. **Nhân sự tự nhập** bằng trình soạn trực quan (`admin/soan/...`). Để nhập nhiều câu một lần, dùng nút **Nhập nhiều câu** cạnh dải câu: chọn file (.docx, .xlsx, .csv, .tsv, .txt, .json) hoặc dán văn bản theo quy ước bên dưới (hoặc chép nguyên vùng bảng từ Excel, có dòng tiêu đề), soát danh sách tách được, bấm **Thêm vào**. Bấm **Tải file mẫu (CSV)** để có mẫu đủ 12 Question template.
2. **Gửi tài liệu cho Claude import**: anh gửi file trong project, Claude chạy công cụ nội bộ `scripts/import-content.js`, đối chiếu với tài liệu gốc, đưa vào dữ liệu và đẩy lên theo quy trình chung.

## Quy ước văn bản (dùng cho Nhập nhiều câu và công cụ nội bộ)

```
1. My sister ___ in a bank since 2019.
A. works
B. has worked *
C. is working
D. worked
Giải thích: since + mốc thời gian → hiện tại hoàn thành.

2. I usually ___ (take) the bus to work.
Đáp án: take | takes
```

- Mỗi câu bắt đầu bằng số (`1.`, `2)`, `Câu 3:`). Chữ trước câu 1 (tiêu đề handout) bị bỏ qua.
- Phương án `A.` … `H.`; đánh dấu đúng bằng `*` (đầu hoặc cuối), `(đúng)` hoặc ✓. Hoặc dòng `Đáp án: B`.
- Câu gõ: dòng `Đáp án:` (nhiều đáp án chấp nhận cách nhau bằng `|` hoặc `/`).
- `Giải thích:`, `Lời đọc:` (đoạn nghe, app đọc bằng giọng máy), `Câu:` (câu cho sẵn), `Đoạn:` (đoạn liên quan của câu Đọc, xem dưới).
- Phương án đúng là `Đúng` / `Sai` → dạng Đúng hay sai.
- Bảng Excel / CSV: dòng đầu là tên cột — `Dạng, Câu hỏi, Câu, A, B, C, D, Đáp án, Giải thích, Lời đọc`; hoặc `Từ, Nghĩa, Ví dụ` cho thẻ từ (các thẻ liền nhau gộp thành một hoạt động Flashcard).
- Câu chưa có đáp án vẫn được thêm nhưng trình soạn báo lỗi và chặn xuất bản cho đến khi sửa.

## Trường đoạn liên quan (`para`)

Câu Đọc có thể ghi đoạn văn chứa đáp án để app làm sáng đoạn đó khi học viên bấm vào câu hỏi (chỉ lúc làm không bấm giờ, xem lại bài và trong bài học).

| Nơi | Cách ghi |
|---|---|
| Văn bản / Nhập nhiều câu | dòng `Đoạn: 2`, `Đoạn: 2, 3` hoặc `Đoạn: cả bài` |
| Excel / CSV | cột `Đoạn` (cùng giá trị như trên) |
| `PRACTICE[đề].qs`, trang `mc` có `passage` trong bài học | `para: 2`, `para: [2, 3]`, `para: 0` (cả bài) |
| `MOCKS[đề].R[bài].qs`, đề A2 phần `mcq` có `text` | phần tử thứ 5 của bộ câu: `['Câu hỏi', [phương án], 1, 'Giải thích', 3]` |
| Trình soạn | ô chọn "Đoạn liên quan" dưới câu |

Đánh số đoạn từ 1 theo thứ tự các đoạn của bài đọc. **Không bắt buộc**: để trống thì app tự nhận khi câu hỏi ghi "paragraph 2 / the last paragraph", câu hỏi về cả bài (mainly about, best title, writer's attitude…), giải thích ghi "đoạn 2 / đoạn cuối", hoặc giải thích có câu trích “…” nằm nguyên văn trong bài. Chỉ cần ghi khi các cách trên không ra, thường là câu "NOT mentioned" hoặc câu trích đã bị diễn đạt lại. Sau khi thêm nội dung chạy `node scripts/para-coverage.js --list` để thấy câu nào còn thiếu.

## Question template (dạng bài tập theo tài liệu đặc tả)

Bộ phận học thuật gọi các dạng bài là **Question template**. App làm theo "Tài liệu Đặc tả Dạng bài tập (Question Templates) cho IT" (12 template) và thêm 8 dạng có trên OLMS, mỗi câu có `ex` (explanation, hiện sau khi học viên trả lời), câu gõ có đáp án phụ (accepted_answers). Mã nguồn chung: `src/js/qt.js` (tên, chuyển nội dung cũ, kiểm tra lỗi, chấm điểm, giao diện làm bài).

| Mã (question_type) | `kind` trong dữ liệu app | Tên hiện trên giao diện | Trường riêng |
|---|---|---|---|
| MULTIPLE_CHOICE | `mc` | Trắc nghiệm | `p`, `opts` (2–4), `a` (số thứ tự đáp án đúng), có thể thêm `s`, `audio`, `img`, `pic`, `passage` |
| MULTI_SELECT | `ms` | Chọn nhiều đáp án | `opts`, `a`: mảng số thứ tự đúng (≥ 2). Đúng khi chọn đủ và không chọn thừa |
| TRUE_FALSE | `tf` | Đúng / Sai | `s` = mệnh đề, `ctx` = ngữ cảnh (không bắt buộc), `audio`, `a`: `true` / `false` |
| FILL_BLANK | `fill` | Điền vào chỗ trống | `s`: câu có `{{1}}`, `{{2}}`…; `blanks`: `[[đáp án, [cách viết khác], [từ gây nhiễu]], …]`. Có từ gây nhiễu thì học viên bấm ô chữ, không có thì gõ |
| MATCHING | `match` | Nối cặp | `pairs`: `[[trái, phải], …]` (4–6 cặp), `ro`: thứ tự vế phải |
| REORDER | `order` | Sắp xếp câu | `a`: câu đúng, `bank`: các ô chữ (tự xáo), `dist`: ô gây nhiễu. Khi nhập có thể ghi `items` (đúng thứ tự) + `dist` |
| OPEN_ENDED | `open` | Tự luận ngắn | `p`, `s` (không bắt buộc), `a`: đáp án chuẩn nhất, `acc`: đáp án phụ |
| PASSAGE | `passage` | Bài đọc / nghe | Bài mẹ: `title`, `text` (mảng đoạn) và/hoặc `audio`; `qs`: câu con (mc, ms, tf, fill, dd, open, hot, tn, lm, tb, lb, seq), mỗi câu con có `para` (đoạn liên quan) |
| DROPDOWN | `dd` | Chọn từ thả xuống | `s` có `{{1}}`…; `blanks`: `[[đáp án đúng, [lựa chọn sai]], …]`, app tự xáo thứ tự trong ô |
| HOT_TEXT | `hot` | Chạm chọn từ | `s`: đoạn chữ, từ/cụm từ đúng đặt trong `[[ ]]`, ví dụ `They [[was]] very happy.` |
| VIDEO_BRANCH | `tvideo` | Video tương tác | `src` (link YouTube), `segs` (đoạn, câu hỏi, đường rẽ); xem `docs/luong/hoc-toeic.md`. Soạn trong trình soạn, không nhập từ Word |
| CATEGORIZE | `cat` | Phân loại | `groups`: `[[tên nhóm, [thẻ, thẻ]], …]` |
| AUDIO_RESPONSE | `ar` | Đọc to | `s`: câu mẫu, `audio`: lời đọc mẫu (để trống = giọng máy đọc `s`), `ref`: văn bản chuẩn để chấm (nếu khác `s`) |
| TRUE_FALSE_NOT_GIVEN | `tn` | Đúng / Sai / Không có thông tin | `s`: mệnh đề, `ctx`: đoạn ngắn (không bắt buộc), `set`: `tf` / `yn`, `a`: 0 đúng, 1 sai, 2 không có |
| LIST_MATCHING | `lm` | Ghép với danh sách | `list`: danh sách A, B, C… (thừa được), `items`: `[[câu, số thứ tự mục đúng], …]`, `reuse`: một mục dùng nhiều lần |
| TABLE_COMPLETION | `tb` | Điền bảng, sơ đồ, ghi chú | `look`: `table` / `flow` / `note`, `title`, `head`, `rows` (chỗ trống `{{1}}`), `blanks` như FILL_BLANK |
| IMAGE_LABEL | `lb` | Điền nhãn trên hình | `pic`: tên tranh trong `art.js` hoặc link ảnh, `pins`: `[[ngang %, dọc %, đáp án, [cách viết khác]], …]`, `dist`: tên gây nhiễu (có thì chọn, không thì gõ) |
| SENTENCE_ORDERING | `seq` | Sắp xếp đoạn văn | `first`: câu đầu cho sẵn, `items`: các câu đúng thứ tự (app tự xáo) |
| MULTI_WRITING | `mw` | Viết nhiều ô | `sit`: tình huống, `boxes`: `[[tên, câu hỏi, từ ít nhất, nhiều nhất, bài mẫu], …]`, `checks`: tiêu chí tự chấm |
| DESCRIBE_PICTURE | `pic` | Tả tranh | `pics`: 1 hoặc 2 tranh, `q`: yêu cầu, `prep`, `lim`: giây, `checks`, `sample` |
| READ_ALOUD | `rd` | Đọc đoạn văn | `s`: đoạn văn, `prep`, `lim`: giây, `audio`: giọng mẫu riêng, `checks` |

**Đối chiếu với OLMS** (xem ngày 22/12/2026, chỉ đọc; tài khoản xem được đề VSTEP, bài học online và đề IELTS, mục đề APTIS và TOEIC đang trống). Danh sách lấy từ mã trang làm bài của OLMS nên gồm cả khối chưa có đề nào dùng. OLMS thêm khối mới thì thêm vào bảng này:

| Tên khối trên OLMS | Dạng trong app |
|---|---|
| multipleChoice, chooseTitle, sharedAudioMultipleChoice | `mc`, nhiều câu chung audio thì `passage` |
| listenAndFillInTheBlanks, fillInBlank, sentenceCompletion, summaryCompletion | `fill` |
| shortAnswer, openEnded | `open` |
| reorder | `order` |
| sentenceOrdering | `seq` |
| dropdown, hotText, matching, classificationMatching, flashcard, theory | `dd`, `hot`, `match`, `cat`, `cards`, `theory` |
| vstepReading | `passage` |
| trueFalseNotGiven, yesNoNotGiven | `tn` |
| matchingHeading, matchingParagraphInfo, matchingSentenceEnding | `lm` |
| matchingInfo, matchingName | `lm` |
| planMapDiagramLabeling | `lb` |
| Pick from a list | `ms` |
| Note completion, Form completion | `tb`, `fill` |
| tableCompletion, flowChartCompletion | `tb` |
| digramCompletion (diagram) | `lb`; sơ đồ toàn chữ thì `tb` kiểu các bước |
| aptisWritingPart1, 3, 4 | `mw` (Part 2: `write`) |
| speakingVstepAptis | `speak` |
| describePicture | `pic` |
| toeicSpeakingPart1 | `rd` |


Trang học không thuộc đặc tả vẫn giữ: `cards` (Flashcard), `theory` (Lý thuyết), `dialogue` (Lời thoại), `speak` (Luyện nói), `write` (Luyện viết).

**Nội dung cũ tự chuyển, không phải sửa tay** (chạy mỗi khi nạp dữ liệu, cả app lẫn trình soạn): `type` có chỗ `____` → FILL_BLANK (`____` thành `{{1}}`, `acc` thành cách viết khác), `type` không có chỗ trống → OPEN_ENDED, `mc` có phương án "Đúng / Sai" → TRUE_FALSE. Toàn bộ 4.719 câu hiện có đã chuyển và qua `scripts/check-sessions.js`. File dữ liệu gốc giữ nguyên; lần xuất bản sau từ trình soạn sẽ lưu ở dạng mới. Có thể ghi thẳng mã đặc tả vào `kind` (ví dụ `kind: 'FILL_BLANK'`), app tự đổi sang `kind` ngắn.

**Audio:** trường `audio` là chữ để giọng máy đọc. Ghi đường dẫn `https://…mp3` thì app phát file đó (theo `audio_url` của đặc tả). Trình soạn có nút "Nghe thử giọng máy" và "Tạo lời đọc từ câu".

**Chấm Đọc to:** dùng nhận giọng nói của trình duyệt (Chrome, Edge), so tỉ lệ từ khớp với câu chuẩn, từ 70% là đạt. Trình duyệt không hỗ trợ hoặc không nghe được thì học viên bấm "Tôi đã đọc xong", câu không chấm đúng/sai (giống Luyện nói).

**Luyện tập:** câu trong `PRACTICE[đề].qs` có thể thêm `kind` (tf, ms, fill, dd, open, hot, tn, lm, tb, lb, seq) với cùng trường như trên. Không có `kind` = trắc nghiệm như cũ.

**Thi thử:** đề nhiều phần (`secs`) có loại phần `{ type: 'qt', title, note, text, audio, qs: [câu theo bảng trên] }`. Trình soạn nhắc khi thêm dạng không có trong đề thật (`FIT` trong `src/admin/studio.js`), không chặn. Đối chiếu đề thật:

| Dạng | APTIS | VSTEP | TOEIC |
|---|---|---|---|
| `lm` Ghép danh sách | Có: Từ vựng, Đọc Part 3, 4, Nghe Part 2, 3 | Không: bậc 3–5 chỉ trắc nghiệm 4 đáp án | Không: Nghe, Đọc chỉ trắc nghiệm |
| `seq` Sắp xếp đoạn | Có: Đọc Part 2 | Không | Không |
| `mw` Viết nhiều ô | Có: Viết Part 1–4 | Không: viết thư, viết luận | Không |
| `pic` Tả tranh | Có: Nói Part 2, 3 | Không | Có: TOEIC Speaking (app chưa có đề thi thử TOEIC) |
| `rd` Đọc đoạn văn | Không | Không | Có: TOEIC Speaking |
| `tb` Điền bảng | Không | Đề A2 có điền thông tin, đã có loại phần `fill` | Không |
| `tn` Đúng / Sai / Không có thông tin | Không, dạng của IELTS | Không | Không |
| `lb` Điền nhãn trên hình | Không, dạng của IELTS | Không | Không |

Nguồn khung APTIS: tài liệu Aptis General của British Council (test format overview 2023).

**Trường thêm từ 22/12/2026** (nội dung OLMS dùng, trình soạn sửa được):

| Trường | Ở đâu | Nghĩa |
|---|---|---|
| `plain: 1` | `passage` | `text` là bài giảng, không phải bài đọc: hiện dạng chữ có `## tiêu đề`, `- gạch đầu dòng`, `\| bảng \|`, `**đậm**` (`src/js/rich.js`), không đánh số đoạn. Không có `qs` thì học viên bấm "Đã đọc xong" |
| `script` | trang, câu có `audio` là đường dẫn | Lời thoại hiện sau khi làm xong |
| `img` | trang, câu | Hình kèm đề |
| `loose: 1` | `open` | Chấm theo ý: giống từ 60% số từ của đáp án là đạt |
| `hints` | `speak`, `write` | Gợi ý thu gọn, bấm để mở |
| `max` | `write` | Số từ tối đa nên viết |
| `note` | `cards`, `ar`, `speak`, `write` | Lưu ý. Thẻ từ, đọc to: hiện sẵn trên đầu hoặc dưới câu mẫu. Nói, viết: hiện cùng bài mẫu sau khi làm |
| `checks` | `ar` | Tiêu chí để tự nghe lại, hiện dưới câu mẫu |
| `ev` | câu con của `passage` | Câu trong bài đọc hay lời thoại chứa đáp án. Chép đúng nguyên văn; app chỉ tô sau khi học viên bấm Kiểm tra |
| ô thứ 4, 5 của mỗi thẻ | `cards.items` | Tranh, phiên âm: `[từ, nghĩa, câu ví dụ, tranh, phiên âm]` |

Chữ màu trong bài giảng: `{-chỗ sai-}` ra đỏ, `{+chỗ đúng+}` ra xanh. Bài đọc mà mọi đoạn mở đầu bằng `[A]`, `[B]`… thì app gọi đoạn theo chữ đó, không đánh thêm số.
| phần tử thứ 4 của thẻ `cards` | `cards` | Đường dẫn hình của thẻ |
| `src: 'olms'` | bài học | Bài học lấy từ OLMS (docs/06) |

Trang nhiều câu đạt khi đúng từ `RULES.setPass` (90%, admin › Cài đặt); câu con sai vẫn vào Sổ câu sai.

### Nhập hàng loạt từ Excel / CSV

Trình soạn › dải câu của một phần › **Nhập nhiều câu** › **Tải file mẫu (CSV)**. Mở bằng Excel hoặc Google Sheet, mỗi dòng một câu, rồi chọn file (hoặc dán) để nhập. Cột của file mẫu:

| Cột | Ghi gì |
|---|---|
| Mã | Mã câu, bắt buộc với dòng PASSAGE để câu con trỏ tới |
| Bài mẹ | Mã của dòng PASSAGE mà câu này thuộc về (parent_id) |
| Question template | Mã theo đặc tả (MULTIPLE_CHOICE…) hoặc tên tiếng Việt (Trắc nghiệm, Điền vào chỗ trống…) |
| Câu hỏi | Đề bài |
| Câu / đoạn chữ | Câu có `{{1}}`, đoạn có `[[ ]]`, mệnh đề Đúng/Sai, câu đọc to, đoạn văn của PASSAGE (mỗi dòng một đoạn) |
| A–D (thêm E, F nếu cần) | Phương án; MATCHING ghi `Book = Quyển sách`; CATEGORIZE ghi `Danh từ: cat \| table` |
| Đáp án | Chữ cái (A, hoặc `A, C` cho chọn nhiều), True/False, từ cần điền (nhiều chỗ trống cách nhau bằng `;`), câu đúng của REORDER tách ô bằng `/` |
| Cách viết khác | Đáp án phụ, cách nhau bằng `\|` (nhiều chỗ trống cách nhau bằng `;`) |
| Từ gây nhiễu | Cách nhau bằng `\|`; DROPDOWN: lựa chọn sai của từng ô |
| Giải thích, Lời đọc, Đoạn | Như các mục trên |

8 dạng thêm: file mẫu CSV (nút tải trong Nhập nhiều câu) có một dòng ví dụ cho từng dạng, chép dòng đó rồi sửa chữ. LIST_MATCHING thêm cột tới L (12 mục); SENTENCE_ORDERING tách câu bằng ` / ` có khoảng trắng hai bên; DESCRIBE_PICTURE, READ_ALOUD ghi giờ ở cột Cách viết khác dạng `45 \| 30` (giây chuẩn bị, giây nói). IMAGE_LABEL phải đặt số lên hình nên chỉ soạn trong trình soạn.

Nhập được cả file JSON theo đặc tả backend (`question_type`, `prompt_text`, `audio_url`, `payload`, `explanation`, `parent_id`).

## Công cụ nội bộ: `scripts/import-content.js`

Bộ tách dùng chung với ô Nhập nhiều câu của trình soạn: `src/admin/import-parse.js` (Node và trình duyệt).

```
node scripts/import-content.js tai-lieu.docx --as page          # hoạt động bài học (mặc định)
node scripts/import-content.js de-doc.xlsx  --as pq --out q.json # câu đề luyện Đọc
node scripts/import-content.js --mau mau.csv                     # ghi file mẫu nhập hàng loạt (Question template, trừ IMAGE_LABEL)
node scripts/import-content.js cau-hoi.json                      # JSON backend theo đặc tả → dữ liệu app
node scripts/import-content.js mau.csv --spec                    # dữ liệu app → JSON backend theo đặc tả (question_type + payload, parent_id)
```

Phần luyện thêm, không bắt buộc: đặt `them: 1` ở phần đó (`parts[phần].them`), luôn đứng sau mọi phần chính.

| `--as` | Đưa vào | Hình dạng mỗi mục |
|---|---|---|
| `page` | `VSTEP_SESSIONS[bài học].parts[phần].pages` | `{kind, instr, p, …, ex}` theo bảng Question template ở trên (20 template + Flashcard) |
| `pq` | `PRACTICE[đề].qs` (Đọc) | `{p, opts, a, ex, para?}` |
| `pql` | `PRACTICE[đề].qs` (Nghe) | `{audio, p, opts, a, ex}` |
| `p1` | `MOCKS[đề].L.p1` | `[audio, câu hỏi, phương án, đáp án, giải thích]` |
| `mq` | `MOCKS[đề].L.p2/p3[bài].qs`, `MOCKS[đề].R[bài].qs` | `[câu hỏi, phương án, đáp án, giải thích, đoạn?]` |
| `a2item` | đề A2: `secs[kỹ năng].parts[phần].items` | `{audio, q, opts, a, ex}` |

**Kiểm tra đầu ra:** công cụ kiểm từng mục theo đúng luật trình soạn dùng để chặn xuất bản (đủ câu hỏi, ≥ 2 phương án không trống, đáp án đúng trong phạm vi, câu gõ có đáp án, câu nghe có lời đọc, thẻ đủ từ và nghĩa), in `KIỂM TRA ĐẦU RA: đạt` hoặc danh sách lỗi. Mã thoát `0` đạt, `2` còn lỗi, `1` không đọc được file — chỉ đưa vào dữ liệu khi đạt.

Đọc được: `.docx` (kể cả số câu và A/B/C đánh tự động của Word, bỏ chữ trong bảng sau phương án), `.xlsx` (trang tính đầu), `.csv/.tsv`, `.txt`. **PDF**: Claude đọc PDF (công cụ Read), chép phần câu hỏi ra `.txt` theo quy ước rồi chạy công cụ trên file `.txt`.

## Quy trình Claude làm khi anh gửi tài liệu

1. Lưu file vào thư mục tạm (không đưa file gốc vào repo). Đọc toàn bộ tài liệu, xác định đích: khóa / bài học / phần, đề luyện, hay đề thi thử nào.
2. Chạy `scripts/import-content.js` với `--as` phù hợp. Đọc bảng soát: số câu phải khớp tài liệu; câu có ⚠ (thiếu đáp án, thiếu phương án) thì đối chiếu tài liệu để bổ sung, không tự đoán đáp án — chỗ tài liệu không có thì hỏi anh.
3. Đối chiếu từng câu với tài liệu gốc (đề bài, phương án, đáp án, giải thích). Bổ sung phần công cụ không tách được: hướng dẫn (`instr`), hình (`pic`), bài đọc (`passage`), tiêu đề phần.
4. Đưa vào dữ liệu: sửa thẳng file dữ liệu trong `src/js/data/` (nội dung gốc, đi cùng code), hoặc nếu anh muốn duyệt trước thì tạo bản nháp để anh mở trong trình soạn và tự bấm Xuất bản.
5. Kiểm tra: mở trình soạn ở đúng chỗ, nút lỗi phải là "Không có lỗi"; xem trước như học viên; `node scripts/smoke-test.js`.
6. Đẩy lên theo quy trình chung (kéo main, build, smoke-test, đẩy main và nhánh Pages, đăng artifact) và báo anh: số câu đã thêm, vị trí, chỗ cần anh xác nhận.
