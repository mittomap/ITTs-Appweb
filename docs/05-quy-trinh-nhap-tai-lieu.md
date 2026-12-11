# Quy trình nhập tài liệu (Word, Excel, PDF) vào app

Nhập file trực tiếp trên trang quản trị đã **bỏ** (11/12/2026): định dạng tài liệu thực tế rất đa dạng, đọc tự động trên trình duyệt khó ổn định. Thay bằng 2 cách:

1. **Nhân sự tự nhập** bằng trình soạn trực quan (`admin.html#/soan/...`). Để nhập nhiều câu một lần, dùng nút **Dán nhanh** cạnh dải hoạt động / dải câu: dán văn bản theo quy ước bên dưới (hoặc chép nguyên vùng bảng từ Excel, có dòng tiêu đề), soát danh sách tách được, bấm **Thêm vào**.
2. **Gửi tài liệu cho Claude import**: anh gửi file trong project, Claude chạy công cụ nội bộ `scripts/import-content.js`, đối chiếu với tài liệu gốc, đưa vào dữ liệu và đẩy lên theo quy trình chung.

## Quy ước văn bản (dùng cho Dán nhanh và công cụ nội bộ)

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

Câu Đọc có thể ghi đoạn văn chứa đáp án để app làm sáng đoạn đó khi học viên bấm vào câu hỏi (chỉ lúc làm không bấm giờ, xem lại bài và trong buổi học).

| Nơi | Cách ghi |
|---|---|
| Văn bản / Dán nhanh | dòng `Đoạn: 2`, `Đoạn: 2, 3` hoặc `Đoạn: cả bài` |
| Excel / CSV | cột `Đoạn` (cùng giá trị như trên) |
| `PRACTICE[đề].qs`, trang `mc` có `passage` trong buổi học | `para: 2`, `para: [2, 3]`, `para: 0` (cả bài) |
| `MOCKS[đề].R[bài].qs`, đề A2 phần `mcq` có `text` | phần tử thứ 5 của bộ câu: `['Câu hỏi', [phương án], 1, 'Giải thích', 3]` |
| Trình soạn | ô chọn "Đoạn liên quan" dưới câu |

Đánh số đoạn từ 1 theo thứ tự các đoạn của bài đọc. **Không bắt buộc**: để trống thì app tự nhận khi câu hỏi ghi "paragraph 2 / the last paragraph", câu hỏi về cả bài (mainly about, best title, writer's attitude…), giải thích ghi "đoạn 2 / đoạn cuối", hoặc giải thích có câu trích “…” nằm nguyên văn trong bài. Chỉ cần ghi khi các cách trên không ra, thường là câu "NOT mentioned" hoặc câu trích đã bị diễn đạt lại. Sau khi thêm nội dung chạy `node scripts/para-coverage.js --list` để thấy câu nào còn thiếu.

## Công cụ nội bộ: `scripts/import-content.js`

Bộ tách dùng chung với ô Dán nhanh: `src/admin/import-parse.js` (Node và trình duyệt).

```
node scripts/import-content.js tai-lieu.docx --as page          # hoạt động buổi học (mặc định)
node scripts/import-content.js de-doc.xlsx  --as pq --out q.json # câu đề luyện Đọc
```

| `--as` | Đưa vào | Hình dạng mỗi mục |
|---|---|---|
| `page` | `VSTEP_SESSIONS[buổi].parts[phần].pages` | `{kind, instr, p, opts, a, ex, …}` (mc, type, cards, Đúng hay sai) |
| `pq` | `PRACTICE[đề].qs` (Đọc) | `{p, opts, a, ex, para?}` |
| `pql` | `PRACTICE[đề].qs` (Nghe) | `{audio, p, opts, a, ex}` |
| `p1` | `MOCKS[đề].L.p1` | `[audio, câu hỏi, phương án, đáp án, giải thích]` |
| `mq` | `MOCKS[đề].L.p2/p3[bài].qs`, `MOCKS[đề].R[bài].qs` | `[câu hỏi, phương án, đáp án, giải thích, đoạn?]` |
| `a2item` | đề A2: `secs[kỹ năng].parts[phần].items` | `{audio, q, opts, a, ex}` |

**Kiểm tra đầu ra:** công cụ kiểm từng mục theo đúng luật trình soạn dùng để chặn xuất bản (đủ câu hỏi, ≥ 2 phương án không trống, đáp án đúng trong phạm vi, câu gõ có đáp án, câu nghe có lời đọc, thẻ đủ từ và nghĩa), in `KIỂM TRA ĐẦU RA: đạt` hoặc danh sách lỗi. Mã thoát `0` đạt, `2` còn lỗi, `1` không đọc được file — chỉ đưa vào dữ liệu khi đạt.

Đọc được: `.docx` (kể cả số câu và A/B/C đánh tự động của Word, bỏ chữ trong bảng sau phương án), `.xlsx` (trang tính đầu), `.csv/.tsv`, `.txt`. **PDF**: Claude đọc PDF (công cụ Read), chép phần câu hỏi ra `.txt` theo quy ước rồi chạy công cụ trên file `.txt`.

## Quy trình Claude làm khi anh gửi tài liệu

1. Lưu file vào thư mục tạm (không đưa file gốc vào repo). Đọc toàn bộ tài liệu, xác định đích: khóa / buổi / phần, đề luyện, hay đề thi thử nào.
2. Chạy `scripts/import-content.js` với `--as` phù hợp. Đọc bảng soát: số câu phải khớp tài liệu; câu có ⚠ (thiếu đáp án, thiếu phương án) thì đối chiếu tài liệu để bổ sung, không tự đoán đáp án — chỗ tài liệu không có thì hỏi anh.
3. Đối chiếu từng câu với tài liệu gốc (đề bài, phương án, đáp án, giải thích). Bổ sung phần công cụ không tách được: hướng dẫn (`instr`), hình (`pic`), bài đọc (`passage`), tiêu đề phần.
4. Đưa vào dữ liệu: sửa thẳng file dữ liệu trong `src/js/data/` (nội dung gốc, đi cùng code), hoặc nếu anh muốn duyệt trước thì tạo bản nháp để anh mở trong trình soạn và tự bấm Xuất bản.
5. Kiểm tra: mở trình soạn ở đúng chỗ, nút lỗi phải là "Không có lỗi"; xem trước như học viên; `node scripts/smoke-test.js`.
6. Đẩy lên theo quy trình chung (kéo main, build, smoke-test, đẩy main và nhánh Pages, đăng artifact) và báo anh: số câu đã thêm, vị trí, chỗ cần anh xác nhận.
