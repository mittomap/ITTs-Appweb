# Luồng trợ lý bé (bấm bé ở góc dưới để hỏi)

> Đọc file này khi việc nói tới trợ lý bé, khung chat, "Thư viện kiến thức trợ lý", câu bé chưa trả lời được. Khác với Hỏi Mentor (`docs/luong/hoi-mentor.md`).

Anh giao 22/12/2026: bấm bé là có trợ lý trả lời khách và học viên về app, cách bán. Anh chốt cùng ngày: **không dùng API, AI**; bé trả lời từ dữ liệu có sẵn, câu nào không chắc thì chuyển tư vấn viên.

## File

| Phần | File |
|---|---|
| Câu trả lời soạn sẵn, chữ khung chat, câu gợi ý, cụm từ luôn chuyển người | `src/js/data/assist.js` (`A.ASSIST`); sửa ở admin › Trải nghiệm học viên › Thư viện kiến thức trợ lý |
| Câu trả lời tự dựng từ dữ liệu đang chạy: giá, chặng, cấu trúc đề, kho đề, Sổ tay; ô số tự động; câu riêng của học viên (hạn gói, buổi nên học, lượt Mentor); mã nút | `src/js/assist-kb.js` |
| Hiểu câu hỏi (hàm thuần): viết tắt, đồng nghĩa, gõ sai, chấm điểm, luật chuyển người | `src/js/assist-core.js` |
| Khung chat (`A.assistOpen`), `A.assistReply(câu)`, ghi câu chưa trả lời được | `src/js/assist.js`; bé nổi mở nó ở `tutor.js`; CSS `.as-*` cuối `app.css` |
| Trang admin: thử hỏi, danh sách, soạn, nhập Excel, câu chưa trả lời được | `src/admin/assist.js` |
| Máy chủ nhận câu chưa trả lời được | `scripts/apps-script/hoi.gs` (tab Sheet "Tro ly chua biet"); `mentor.gs` chỉ có đoạn rẽ `mentor_hoi_`; `sync.js` đưa lên |

## Luật trả lời (thứ tự)

1. Trùng khít một cách hỏi đã soạn: trả lời. Có cụm từ trong danh sách `block`: tư vấn viên.
2. Hỏi giá kèm số tháng: tra thẳng bảng giá (`priceAsk`). Hỏi bài, nhờ dịch, chữa bài: Mentor. Khiếu nại, tiền bị trừ sai, đòi hủy, đòi gặp người: tư vấn viên. Chuyện phiếm: nói rõ phạm vi, đưa câu gợi ý, không ghi lại.
3. Điểm cao và mục đó hiểu được từ 70% câu hỏi (`COVER`): trả lời. **Chỉ hiểu một phần thì đưa 1 đến 3 câu để chọn, không trả lời thẳng.** Câu phủ định ("không cần...") cũng chỉ đưa để chọn.
4. Còn lại: nói không chắc, mở Zalo tư vấn kèm sẵn câu vừa hỏi.

Không gõ tay giá, số điện thoại, quy định đổi trả trong câu trả lời: dùng ô số tự động (`A.assistVars`), để admin đổi giá là bé nói theo. Câu trả lời phải đọc riêng vẫn đúng: đừng mở đầu bằng "Không." khi nhiều cách hỏi cùng dẫn tới.

## Dữ liệu, riêng tư

- Đoạn chat ở `sessionStorage itts-as-chat-<tài khoản>`, đóng tab là mất. Câu chưa trả lời được: `localStorage itts-as-miss` và Sheet, đã che số điện thoại, email, không kèm tên; tài khoản mẫu không gửi. Đổi dữ liệu gửi đi thì sửa Chính sách bảo mật của web.
- Trên điện thoại, máy tính bảng, bé ẩn khi đang làm bài (che đáp án), nên trợ lý mở từ các trang khác. Đang làm đề trên máy tính thì bé chỉ gợi ý câu về trục trặc.
- Tắt `A.ASSIST.on`: bấm bé mở Hỏi Mentor như trước, khách không thấy bé.

## Kiểm

- `node scripts/assist-test.js`: bộ câu hỏi mẫu `scripts/fixtures/assist-cau-hoi.json`. Đạt khi trả lời sai = 0 và từ 85% câu trong phạm vi được giúp. Thêm câu trả lời hay sửa luật thì chạy; muốn biết độ đúng thật thì nhờ người khác soạn bộ câu mới, đừng dùng bộ đã chỉnh theo.
- `node scripts/assist-ui-test.js`: máy chủ `hoi.gs` giả + khung chat máy tính, iPhone, khách, học viên. Smoke-test tự gọi cả hai.
