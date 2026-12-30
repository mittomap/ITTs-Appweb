# Luồng trợ lý bé (khách bấm bé ở góc dưới, học viên mở Liên hệ trung tâm › Hỏi bé)

> Đọc file này khi việc nói tới trợ lý bé, khung chat, "Thư viện kiến thức trợ lý", câu bé chưa trả lời được. Khác với Hỏi Mentor (`docs/luong/hoi-mentor.md`).

Anh giao 22/12/2026: bấm bé là có trợ lý trả lời khách và học viên về app, cách bán. Anh chốt cùng ngày: **không dùng API, AI**; bé trả lời từ dữ liệu có sẵn, câu nào không chắc thì chuyển tư vấn viên.

**Lối vào (anh 30/12/2026: "ẩn đi nút hỏi bé ở trang khi đăng nhập học viên, khi nào cần nhắn thì mới hiện lên"):** khách thấy bé đứng sẵn ở góc dưới. Đã đăng nhập (kể cả dùng thử, quản trị) thì bé ẩn; học viên hỏi bé từ nút Liên hệ trung tâm trên thanh trên, mục Hỏi bé (`A.helpSheet` ở `hub.js`, mở bằng `A.hoiBe` ở `tutor.js`). Bé chỉ hiện khi có lời cần nhắn, rồi tự ẩn: docs/10 mục 73. Tắt ở admin › Cỡ hiển thị (`DISPLAY.beAn`).

## File

| Phần | File |
|---|---|
| Câu trả lời soạn sẵn, chữ khung chat, câu gợi ý, cụm từ luôn chuyển người | `src/js/data/assist.js` (`A.ASSIST`); sửa ở admin › Trải nghiệm học viên › Thư viện kiến thức trợ lý |
| Câu trả lời tự dựng từ dữ liệu đang chạy: giá, chặng, cấu trúc đề, kho đề; ô tự điền (giá, liên hệ, cơ sở, giờ làm việc `{gioLam}`); câu riêng của học viên (hạn gói, buổi nên học, lượt Mentor); mã nút | `src/js/assist-kb.js` |
| Hiểu câu hỏi (hàm thuần): viết tắt, đồng nghĩa, gõ sai, chấm điểm, luật chuyển người | `src/js/assist-core.js` |
| Kỳ thi đang ẩn: bỏ mọi câu, nút của kỳ thi đó; hỏi thẳng thì trả lời theo `noExam` (`data/assist.js`) | `assist-kb.js`, `assist.js` |
| Khung chat (`A.assistOpen`), `A.assistReply(câu)`, ghi câu chưa trả lời được | `src/js/assist.js`; bé nổi mở nó ở `tutor.js`; CSS `.as-*` cuối `app.css` |
| Mở trang giúp: nút nào mở trang nào, đặt đúng kỳ thi, kiểm trang đã mở đúng, câu bé báo, gợi ý hỏi tiếp | `src/js/assist-open.js` (`PAGE`, `A.assistGoTo`); chữ ở `A.ASSIST.btn`, `open`, `pages`, `next`; bong bóng điện thoại `A.tutorSay` (`tutor.js`) |
| Trang admin: thử hỏi, danh sách, soạn, nhập Excel, câu chưa trả lời được | `src/admin/assist.js` |
| Máy chủ nhận câu chưa trả lời được | `scripts/apps-script/hoi.gs` (tab Sheet "Tro ly chua biet"); `mentor.gs` chỉ có đoạn rẽ `mentor_hoi_`; `sync.js` đưa lên |

## Luật trả lời (thứ tự)

1. Trùng khít một cách hỏi đã soạn: trả lời. Có cụm từ trong danh sách `block`: tư vấn viên.
2. Hỏi giá kèm số tháng: tra thẳng bảng giá (`priceAsk`). Hỏi bài, nhờ dịch, chữa bài: Mentor. Khiếu nại, tiền bị trừ sai, đòi hủy, đòi gặp người: tư vấn viên. Chuyện phiếm: nói rõ phạm vi, đưa câu gợi ý, không ghi lại.
3. Điểm cao và mục đó hiểu được từ 70% câu hỏi (`COVER`): trả lời. **Chỉ hiểu một phần thì đưa 1 đến 3 câu để chọn, không trả lời thẳng.** Câu phủ định ("không cần...") cũng chỉ đưa để chọn.
4. Còn lại: nói không chắc, mở Zalo tư vấn kèm sẵn câu vừa hỏi.

Không gõ tay giá, số điện thoại, quy định đổi trả trong câu trả lời: dùng ô số tự động (`A.assistVars`), để admin đổi giá là bé nói theo. Câu trả lời phải đọc riêng vẫn đúng: đừng mở đầu bằng "Không." khi nhiều cách hỏi cùng dẫn tới.

## Kỳ thi đang nói tới (22/12/2026, anh: "bấm xem học phí toeic mà nhảy vstep")

- Mỗi câu trong đoạn chat ghi kèm `ex` (kỳ thi), `goal` (đầu ra), `cid` (chặng). Thứ tự lấy kỳ thi: tên trong câu hỏi (hoặc mức điểm TOEIC) → kỳ thi đang nói trong chat → tab đang sáng, kỳ thi đã mua hay đã tự chọn (`A.assistExamHere`). Người dùng tự bấm đổi tab thì từ đó theo tab mới. Nhắc nhiều kỳ thi một lúc, hay hỏi B1, B2 sau TOEIC thì coi như chưa rõ.
- Chưa rõ kỳ thi mà bấm nút cần kỳ thi: bé hỏi lại, **không tự mở VSTEP**. `A.guestExam()` luôn trả về một kỳ thi (VSTEP nếu khách chưa chọn), nên muốn biết khách đã tự chọn chưa thì dùng `A.guestPicked()`; đổi kỳ thi của khách thì gọi `A.setGuestExam()`.
- Mở trang xong phải kiểm trang đúng kỳ thi rồi mới báo "Mình vừa mở...". Không đúng thì nói chưa mở được, để lại nút. Trang mới có tab kỳ thi: thêm vào `PAGE` (cách đặt kỳ thi, cách nhận ra trang đúng).
- **"Đã tới trang chưa" so với `A.shownHash()` (màn app đã vẽ), không so thẳng `A.loc.hash`** (28/12/2026, anh gặp: đang ở Bài 4 mà bé nói chưa mở được Bài 4). Trang được phép tự nối thêm vào đường dẫn: bài học nối `/phan-3`, `/tu-danh-gia`, kho đề nối `/kho-de-vstep` (danh sách `DEEP` trong `assist-open.js`; màn mới có `path()` nối đuôi khác thì thêm vào đó). Trang đang tải thì chờ. Bé báo theo điều thật thấy: mở được, đang ở sẵn, app đưa sang trang khác (`moved`), phần đang khóa (`khoa`, nhận theo `.les-lock`), cần đăng nhập (`login`, `.lg-wall`), mạng yếu (`load`), không mở được (`fail`). Chữ ở `A.ASSIST.open`.
- Nút ở câu soạn sẵn ghi mã (`khoa-hoc`, `ho-so`); lỡ ghi cả đường dẫn `#/ho-so` thì app tự hiểu là trang đó.
- Số bài nói với học viên lấy từ `A.sesTx(khóa)` (đếm bài đang có), không lấy thẳng `sessions` là số dự kiến.

## Dữ liệu, riêng tư

- Đoạn chat ở `sessionStorage itts-as-chat-<tài khoản>`, đóng tab là mất. Câu chưa trả lời được: `localStorage itts-as-miss` và Sheet, đã che số điện thoại, email, không kèm tên; tài khoản mẫu không gửi. Đổi dữ liệu gửi đi thì sửa Chính sách bảo mật của web.
- Trên điện thoại, máy tính bảng, bé ẩn khi đang làm bài (che đáp án), nhưng nút Liên hệ trung tâm trên thanh bài học vẫn mở được. Đang làm đề trên máy tính thì bé chỉ gợi ý câu về trục trặc.
- Tắt `A.ASSIST.on`: khách không thấy bé, hộp Liên hệ trung tâm không còn dòng Hỏi bé; bấm bé lúc bé nhắn thì mở Hỏi Mentor.

## Kiểm

- `node scripts/be-an-test.js`: bé ẩn khi đã đăng nhập, lời nào gọi bé ra, lối vào Liên hệ trung tâm.
- `node scripts/assist-test.js`: bộ câu hỏi mẫu `scripts/fixtures/assist-cau-hoi.json`. Đạt khi trả lời sai = 0 và từ 85% câu trong phạm vi được giúp. Thêm câu trả lời hay sửa luật thì chạy; muốn biết độ đúng thật thì nhờ người khác soạn bộ câu mới, đừng dùng bộ đã chỉnh theo.
- `node scripts/assist-ui-test.js`: máy chủ `hoi.gs` giả + khung chat máy tính, iPhone, khách, học viên. Smoke-test tự gọi cả ba.
- `node scripts/assist-nut-test.js`: từng câu mẫu × ba kỳ thi × từng nút, câu nối tiếp, tự đổi tab, hỏi lại, câu báo, bong bóng điện thoại. Sửa nút, trang có tab kỳ thi thì chạy.
- `node scripts/assist-mo-test.js`: mọi nút của mọi câu trả lời × học viên, chưa mua, khách, bấm hai lần; đứng giữa bài, trang khóa, trang không có, hỏi thoát bài, mạng chậm, mất mạng (~40 giây). Sửa đường dẫn, thêm trang, thêm màn khóa thì chạy.
