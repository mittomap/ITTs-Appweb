# 10. Nguyên tắc hiển thị: lúc nào nhìn cũng thoáng

Áp cho app học viên, trang quản trị (kể cả Điều hành buổi) và web giới thiệu. Ghi ngày 16/12/2026 theo yêu cầu của anh: dù trình duyệt zoom bao nhiêu hay màn hình cỡ nào, trang vẫn phải dễ đọc và thoáng.

## Nguyên tắc số một: logic đúng trước, đẹp sau
Anh chốt 22/12/2026 ("làm việc logic đứng đầu em") sau hai lỗi: thẻ ghi 6 tháng trong khi dòng trên ghi 4 tháng, và mở trang tư vấn rồi không ra lại Trang chủ được. Màn nào cũng phải trả lời được 4 câu trước khi bàn tới màu, cỡ chữ:
1. **Vào từ đâu?** Mọi trang có ít nhất một lối vào thấy được; người không dùng tới thì không thấy (học TOEIC không có mục Đăng ký thi VSTEP).
2. **Ra bằng cách nào?** Có lối về Trang chủ hoặc trang cha, và nút Back của máy về đúng trang vừa rời. Trang tự chuyển hướng thì dùng `location.replace` hay `history.replaceState`, không để Back quay vòng.
3. **Nút có tới đúng chỗ nút nói không?** Đúng trang, đúng kỳ thi, đúng khóa, đúng bài học. Mặc định lấy theo khóa của người đang xem (`A.myCourse()`), không viết cứng khóa VSTEP.
4. **Các con số có khớp nhau không?** Trong cùng màn và với màn trước. Một con số chỉ có một hàm tính, mọi màn gọi lại hàm đó: tiến độ khóa là `A.courseProgress`, `A.courseDoneTx` (số bài xong trên tổng số bài); % câu đúng là chuyện khác, chỉ ghi ở từng bài học. Lời nhắc cũng là một "con số": đã ghi "Đã học xong" thì không nhắc học xong bài đó.

Thử thêm khi làm luồng: đổi lựa chọn giữa chừng, tải lại trang, bấm Back, đổi kỳ thi. Bài kiểm tự động: `scripts/logic-test.js` (8 loại học viên, admin, Cổng Mentor; smoke-test tự gọi). Tìm ra lỗi logic mới thì thêm một dòng kiểm vào đó.

## 1. Cỡ thật trên màn mới là thứ cần giữ
Cỡ thật = cỡ trong CSS × cỡ hiển thị của trang (admin › Cỡ hiển thị, mặc định 100%, trước 31/12/2026 là 90% trên máy tính) × zoom của trình duyệt.

| Loại chữ | Cỡ trong CSS | Cỡ thật ít nhất khi kéo chữ xuống 90% |
|---|---|---|
| Chữ đọc chính (đoạn văn, câu hỏi, đáp án) | từ 14px, thường 15–16px | từ 12,6px |
| Chữ phụ (nhãn, chú thích, số đếm trong nút) | **từ 12px**, không dùng 10–11,5px | từ 10,8px |
| Nhãn thanh tab dưới (chỉ điện thoại, trang không thu) | 11px | 11px |

Công cụ dò (`scripts/float-audit.js`) báo **CHỮ NHỎ** khi cỡ thật dưới 11px. Đợt 16/12 đã nâng 34 chỗ ở app, 8 chỗ ở web và 2 chỗ ở admin lên 12px.

## 2. Tự điều chỉnh theo zoom trình duyệt
- Máy nào cũng hiện 100% (anh duyệt 31/12/2026, vì đội ngũ thấy chữ nhỏ; trước đó máy tính thu 90%). Màn rộng hơn laptop thì phóng dần lên cho đầy (mục 63). Ô Cỡ hiển thị trong admin vẫn thu lại được, khi đó áp dụng dòng dưới.
- **Người dùng đã tự thu nhỏ trình duyệt (Ctrl/Cmd −) thì trang bớt phần thu của mình**, để cỡ thật không nhỏ hơn mức đặt trong admin. Ví dụ trình duyệt 90% thì trang về 100%; trình duyệt 80% hoặc nhỏ hơn thì trang cũng chỉ về 100%, không phóng to thêm để chống lại lựa chọn của người dùng. (Từ 28/12/2026 cửa sổ rộng thì app, trang quản trị, Cổng Mentor phóng tiếp cho đầy màn theo ý anh: mục 63.) Trình duyệt 100% hoặc phóng to thì giữ mức đặt trong admin.
- Đổi zoom giữa chừng thì trang tự tính lại (nghe sự kiện resize).
- Cách dò: tỉ số `outerWidth / innerWidth` (khi thu nhỏ, bề ngang trang tính theo px CSS lớn hơn cửa sổ). Cách này không dựa vào `devicePixelRatio`, nên không bị lẫn giữa màn retina và màn thường. Chrome, Edge, Cốc Cốc và Safari đều báo 2 số này theo cách đó. Đợt 16/12 mới thử bằng mô phỏng các mức 67/80/90/100/110% trên Chromium, chưa thử trên máy Mac và Windows thật.
- Giới hạn: Firefox báo cả 2 số theo cùng một đơn vị nên không dò được; ở đó trang giữ cỡ như cài đặt. Khi mở DevTools dính cạnh cửa sổ, cách dò có thể lệch một chút.
- Code: `A.browserZoom`, `A.applyUiZoom` trong `src/js/util.js` (app và admin), `window.ITTS_ZOOM` trong `scripts/render.js` (web).

## 3. Khoảng cách
- Khoảng cách giữa các khối trên trang từ 20px (điện thoại 14–16px). Trong thẻ có padding từ 12px, khoảng giữa các dòng thông tin từ 8px.
- Nút bấm cao từ 40px trên máy tính, 44px trên điện thoại. Hai nút cạnh nhau cách nhau từ 8px.
- Lề 2 bên nội dung: `clamp(16px, 3vw, 32px)`.

## 4. Bề rộng nội dung
- Khung nội dung app và web rộng tối đa 1200px, màn lớn thì nội dung nằm giữa chứ không giãn hết.
- Đoạn văn để đọc dài (giải thích, bài đọc) không rộng quá khoảng 75 ký tự một dòng (khoảng 680–720px).
- Không có trang nào cuộn ngang ở bất kỳ cỡ màn nào (audit tự kiểm).

## 5. Số cột theo cỡ màn
| Cỡ màn | Thẻ khóa, thẻ đề | Thẻ số liệu nhỏ |
|---|---|---|
| Điện thoại (dưới 600px) | 1 cột | 2 cột |
| Máy tính bảng (600–1023px) | 2 cột | 3–4 cột |
| Máy tính (từ 1024px) | 3 cột (khung 1200px) | 4 cột |
Trong lưới, thẻ dùng `minmax(0, 1fr)` để chữ dài xuống dòng chứ không đẩy vỡ khung.

## 6. Phần nổi
Xem thêm mục 13 (nút nổi, thanh trên cùng). Theo [09](09-quy-trinh-audit-giao-dien.md): lúc trang vừa mở không thứ gì nổi lên che nội dung; thứ đã có sẵn ở màn đầu thì bản nổi chỉ hiện khi người xem đã cuộn qua; trên điện thoại bạn đồng hành không tự chào (admin › Cỡ hiển thị bật lại được).

## 7. Khối đầu trang: gọn, không phí chỗ
Ghi ngày 16/12/2026 theo yêu cầu của anh (khối đầu trang Luyện tập cao 229px, nhãn "Luyện tập" lặp tên trang, 2 đoạn mô tả, bé cam nằm tít bên phải, nửa thẻ trống).
- **Một thành phần dùng chung:** `A.pageHead({ title, sub, eyebrow, lead, aside, tour })` trong `src/js/util.js`, CSS `.ph` trong `src/css/app.css`. Trang mới cần khối đầu trang thì dùng nó, không tự làm kiểu riêng.
- **1 tiêu đề, tối đa 1 dòng mô tả** (trên máy tính). Điện thoại được xuống 2–3 dòng. **Không ép gọn máy móc:** thông tin học viên cần biết trước khi bấm (luật thi như bài nghe chỉ phát 1 lần) được giữ, thêm 1 dòng ghi chú `.ph-note` nếu cần. Trang trống thì nói rõ vì sao và làm gì tiếp (ví dụ Đăng ký thi chưa có hồ sơ giải thích các bước).
- **Không có nhãn nhỏ lặp tên trang** (tên trang đã ở thanh trên cùng và menu). Nhãn nhỏ chỉ dùng khi thêm thông tin mới, ví dụ "Khóa VSTEP B1" ở Sổ câu sai, "Module · Shadowing" ở trang module con.
- **Hướng dẫn phụ không dồn vào đầu trang:** đặt ở đúng chỗ dùng (nhãn và chú thích của nút, mẹo lần đầu, tour, trợ lý bé). Ví dụ lựa chọn có bấm giờ hay không ở Luyện tập hiện đúng lúc bấm Làm bài (hộp chọn, 31/12/2026), không đặt ô tích trên trang danh sách.
- **Không kèm hình bé** (anh 30/12/2026, bỏ lần lượt ở Lộ trình, Bộ sưu tập từ vựng rồi mọi trang): góc màn đã có bé nổi. Bên trái chỉ đặt thứ có nghĩa: vòng %, ảnh chủ đề. Khối mở đầu lớn `.hz` vẫn có bé; thẻ mục tiêu ở trang Khóa học (`.hz` thu gọn) thì không (anh 31/12/2026, `MoDau khongBe`): cao theo chữ, nút sang bên phải. `cao-the-test.js` kiểm. Trang Luyện tập, Thi thử, mọi kỳ thi, không dùng khối này (anh 30 và 31/12/2026): danh sách đề lên ngay dưới hàng tab, không dựng lại thẻ mời khác. Đề đang làm dở đứng đầu danh sách, có nút Làm tiếp; không dở đề nào thì đề đầu chưa làm mang nhãn nhỏ "Nên làm trước" ở góc thẻ (`.tc-st.goi`), chỉ khi có từ hai đề để chọn. Nút chính của trang (nếu có) nằm bên phải, điện thoại thì xuống hàng riêng.
- **Chiều cao tối đa:** 110px trên máy tính (1280), 160px trên điện thoại (390, khi có nút chính thì nút xuống hàng riêng). `scripts/smoke-test.js` kiểm mọi trang có `.ph`, và bắt buộc Đăng ký thi dùng `.ph`.
- **Thẻ chỉ ghi lại tên trang và một dòng mô tả thì bỏ hẳn, ở mọi trang** (anh 30/12/2026, trang Lộ trình: "Bỏ tab đầu lộ trình đến ngày"). Tên trang đã ở thanh trên cùng; vào là thấy ngay thứ cần bấm. Đã bỏ ở Lộ trình (chưa đặt ngày thi), Bài thầy giao, Luyện tập, Thi thử, Module khác. Thẻ chỉ được đứng đầu trang khi có **số liệu, nút hay lựa chọn**; hết nút thì thẻ cũng ẩn.
- **Lời có ích thật trong thẻ bị bỏ** (ví dụ lời chúc đúng ngày thi) thì chuyển vào khối đầu tiên bên dưới, không dựng thẻ khác.
- **Đang dùng `.ph`:** Đăng ký thi (nút gửi đăng ký mới), Sổ câu sai của khóa, Luyện tập, Thi thử (nút làm lại, chỉ khi còn câu cần sửa). Bài kiểm: `loai-hv-test.js` (thẻ `.ph` không có nút là lỗi).
- **Trang chỉ là danh sách để chọn thì không có khối đầu trang** (anh 30/12/2026: "bỏ thẻ tiêu đề ở đầu không cần thiết"): Luyện tập, Module khác và mọi trang con. Tên trang đã ở thanh trên cùng, số lượng đã ở nút lọc; vào là thấy bộ lọc, ô tìm, danh sách. Nút của khối cũ (Sổ tay của tôi, tốc độ đọc) xuống hàng lọc; lời dặn còn cần thì đặt ở màn làm bài. `module-test.js` kiểm.
- **Khối đầu trang riêng vì có chức năng** (giữ kiểu riêng nhưng đã bớt đệm, bớt chữ): Trang chủ (lời chào, nút học tiếp, chọn bạn đồng hành; điện thoại 2 nút nằm một hàng, ô chọn bé gọn một dòng), trang một khóa (bỏ câu "Mỗi bài gồm 5 phần..." và hàng 4 nhãn kỹ năng vì đã có ở từng bài học), Danh hiệu (điện thoại không còn xếp giữa), Hỏi Mentor (đầu trang có ô gói Mentor).
- **Sửa chữ:** chữ trong khối đầu trang vẫn sửa được bằng Sửa trực tiếp trên app (admin › Chữ & ảnh sửa trên app) như mọi chữ giao diện; chữ lấy từ nội dung admin (lời giới thiệu Hỏi Mentor, lời chào trang chủ) sửa ở đúng mục đó.

| Trang | Trước (máy tính / điện thoại) | Sau |
|---|---|---|
| Luyện tập | 229 / 336px | 76 / ~110px |
| Thi thử | 207 / 286px | 76 / ~95px |
| Module khác | ~150 / ~200px | 76 / ~95px |
| Đăng ký thi | ~150 / ~300px | 76 / ~150px |
| Sổ câu sai | 127 / 175px | 94 / ~120px |
| Trang một khóa | 260 / 452px | 185 / 252px |
| Trang chủ (điện thoại) | 581px | 425px |
| Danh hiệu (điện thoại) | 323px | 188px |

## 8. Điểm nhấn: mỗi vùng tối đa một
Ghi ngày 16/12/2026 theo góp ý của anh: ở màn làm câu Đọc, nút "Xem bài đọc" (việc chính của khối bài đọc) chìm hẳn, còn "Hỏi Mentor câu này" (việc phụ) lại nổi màu nhấn, lặp ở mọi câu.
- **Một vùng (một thẻ, một khối, một hàng nút) chỉ có tối đa một điểm nhấn mạnh**: nút màu nhấn (`b-r`), nhãn màu đậm hoặc khối nền màu. Thêm điểm nhấn mới thì xem cả vùng, hạ bớt chỗ khác cho đỡ chói, tránh nhiều tương phản gây mỏi mắt.
- **Điểm nhấn dành cho việc chính của vùng đó.** Việc phụ, nhất là việc lặp ở mọi câu, dùng nút trầm `b-q` (không nền, không viền, chữ màu chữ phụ, rê chuột mới có nền nhạt).
- **Nhãn loại** (BÀI ĐỌC, đoạn, phần...) để chữ trầm, không tô nền màu khi cạnh nó đã có nút chính.
- **Không dùng viền màu** (kể cả vạch màu bên trái) để nhấn hay phân biệt trạng thái; dùng nền nhạt, chấm màu, nhãn chữ.
- Thẻ đề Luyện tập, Thi thử: điểm màu duy nhất là biểu tượng kỹ năng; loại đề (chỉ Thi thử ghi chữ), thời lượng, độ khó để chữ thường; nút Bắt đầu/Vào thi để viền, chỉ đề đang làm dở dùng nút màu nhấn (một trang có hàng chục thẻ, toàn nút cam gây mỏi mắt).
- Đã áp: khối bài đọc ở Luyện dạng câu và Luyện nhanh (nhãn Bài đọc trầm; từ 16/12/2026 bài đọc tự trượt mở sẵn nên nút đổi thành Thu gọn dạng viền, khi học viên thu gọn và chưa chọn đáp án thì Xem bài đọc là nút màu nhấn duy nhất của khối; đã chọn đáp án thì nút này về dạng viền vì Câu tiếp là điểm nhấn); nút Hỏi Mentor câu này ở mọi chỗ (buổi học, đề luyện Đọc/Nghe, Luyện nhanh, Sổ câu sai, xem lại Thi thử) chuyển sang `b-q`. Code: `A.askBtn` trong `src/js/report.js`, `.b-q` và `.dr-src` trong `src/css/app.css`.

## 9. Thẻ trong lưới: cân đối, nút thẳng hàng
Ghi ngày 16/12/2026 theo góp ý của anh: thẻ đề ở Luyện tập lên xuống không đều (mô tả dài ngắn khác nhau, nhãn độ khó gãy 2 dòng, nhãn Cao nhất lúc có lúc không).
- Các thẻ cùng hàng cao bằng nhau (lưới để `stretch`).
- **Thẻ đề (22/12/2026, anh: "thiết kế thiếu cân đối quá")** dùng chung một thành phần `TheDe` (`next/man/luyen-tap/the-de.tsx`) cho Luyện tập, Tổng hợp, Thi thử, từ trên xuống: biểu tượng nhỏ + loại đề (bên phải chỉ có trạng thái: Đang làm 2/5, Cao nhất 8.0; chưa làm thì không ghi gì); tiêu đề tối đa 2 dòng; mô tả tối đa 3 dòng (điện thoại hiện đủ), nên viết dưới 65 ký tự; một dòng số liệu chữ thường (thời lượng · số phần · độ khó); một nút rộng hết thẻ. Không lặp trên thẻ điều tiêu đề hay tên nhóm đã nói, không rải nhiều nhãn. Thẻ đề Thi thử dùng logo The Tutors (`assets/favicon.png`, 32px, không ô nền) thay biểu tượng đồng hồ (anh 30/12/2026), mọi kỳ thi; thẻ Luyện tập giữ biểu tượng kỹ năng, **không viết chữ tên kỹ năng** (anh 31/12/2026: "chỉ icon là đủ rồi"; `gon` ở `TheDe`): tên bài nằm cạnh biểu tượng, tên kỹ năng còn khi rê chuột và cho trình đọc màn hình, hàng lọc phía trên vẫn có chữ; biểu tượng đề Tổng hợp TOEIC màu xanh dương (`A.mixMeta`, anh 01/01/2027) (kỹ năng Nghe và mọi nút Nghe là tai nghe `headphones`, không dùng hình lỗ tai, anh 31/12/2026).
- **Nút trên thẻ đề** (Vào thi, Làm bài, Làm tiếp, Làm lại; anh 31/12/2026): lúc thường nền trắng, rê chuột hoặc đi tới bằng bàn phím thì nền màu nhấn (Bé Dâu: đỏ), chữ trắng. Kiểu rê chuột luôn bọc trong `@media (hover:hover)`, kẻo điện thoại chạm xong bị kẹt màu; lúc chạm thì dùng `:active`.
- Nhãn không gãy chữ (`white-space: nowrap`; nhãn độ khó "Trung bình ≈ B2" nằm 1 dòng).
- Phần đáy thẻ (nhãn, giá, nút) dồn xuống đáy bằng `margin-top: auto`, nên nhãn và nút thẳng hàng giữa các thẻ.
- Thẻ cùng loại có cùng cấu trúc. Thứ lúc có lúc không (điểm, trạng thái) đặt vào chỗ trống sẵn có của một hàng luôn hiện, không thành hàng riêng.
- Hàng nhãn nằm trong khung flex: nhãn phải `align-items: center`, không `baseline` (nhãn bị kéo cao thì chữ lệch lên).
- `scripts/smoke-test.js` kiểm mọi lưới thẻ trên các trang chính (máy tính): thẻ cùng loại cùng hàng thì nút cuối thẻ lệch tối đa 3px. Đã rà thêm bằng cùng phép đo: Khóa học, Thi thử, Module, Trang chủ, Tiến độ, Hồ sơ, Danh hiệu, giỏ hàng, admin (Tổng quan, Khóa học), web giới thiệu (trang chủ, VSTEP, APTIS): không còn chỗ lệch.

## 10. Khi audit
Chạy `scripts/float-audit.js`, xem các dòng CHỮ NHỎ, CHỒNG NHAU, CHE NỘI DUNG. Xem tận mắt ảnh ở 1280×720 (màn laptop chật nhất) và 390. Nếu được, kiểm thêm với trình duyệt zoom 80% và 110%.

## 9b. Hiệu ứng "đang trực tuyến", "đến lượt" (16/12/2026, anh duyệt)
- Không dùng viền màu để báo trạng thái thẻ (viền xanh, vạch đỏ bên trái…). Viền thẻ luôn là màu `--line` như mọi thẻ. Trạng thái báo bằng nền nhạt, chấm màu, hình đầy màu hay xám mờ.
- Hiệu ứng sáng nhẹ, thở chậm chỉ dùng cho chỗ cần báo một người thật đang có mặt hoặc một việc đang đợi mình ngay lúc này. Hiện có: thẻ phòng có Mentor đang trực (`.mq-rc.on`: vầng sáng quanh thẻ `mqGlow`, chấm xanh tỏa sóng `mqpulse`, chu kỳ 2 đến 3,2 giây), hộp "Tới lượt bạn" (`.dlg-mqcall`, `mqPulse`), chấm đang trực `.mq-pulse`, dải Hàng chờ ở Điều hành buổi khi có người chờ (`.mqs-qs.has`: dải thở nhẹ vàng `mqWaitGlow`, chấm vàng tỏa sóng ở ảnh người đầu hàng `mqWaitDot`, ảnh người mới vào hàng trượt vào `mqSlideIn`).
- Không dùng cho thẻ bình thường, nút, khuyến mãi, thông báo thường. Mỗi màn tối đa một nhóm đang thở. Phòng, thẻ không hoạt động thì đứng yên.
- Máy bật giảm chuyển động (prefers-reduced-motion) thì mọi hiệu ứng tắt (quy tắc chung đầu app.css).

## 11. Viền màu: không dùng để nhấn (anh chốt 16/12/2026)

> Ngoại lệ duy nhất: viền đỏ NHÁY vài lần cho lời nhắc học viên phải làm theo ngay (mục 28).
Anh đã nói nhiều lần là không thích viền màu. Ghi rõ để không thread nào làm lại:
- **Không dùng viền màu, vạch màu bên trái, hay bóng viền màu (`box-shadow: inset 4px 0 0 …`) để nhấn, đánh dấu thẻ đang chọn hay phân biệt trạng thái.** Viền thẻ luôn là `--line`, như mọi thẻ.
  - Ngoại lệ (anh gửi mẫu hai lần, 30/12/2026): thẻ mũi tên của biểu đồ chặng ở Học thử, Học phí có viền mảnh 1px cùng tông nền, để thấy rõ hình mũi tên; mọi thẻ đều có như nhau, không dùng để báo trạng thái.
- Muốn phân biệt thì dùng các cách sau: nền nhạt ở đầu thẻ hoặc cả dòng, chấm màu trên ảnh đại diện, nhãn chữ ("Đang trong phòng", "Lượt đã xong lúc 14:05"), chữ tên đổi màu.
  - Ví dụ: Điều hành buổi phân biệt lượt đang trong phòng (xanh lá) với lượt cũ đang xem lại (xanh dương) chỉ bằng nền đầu thẻ, chấm và dòng trạng thái.
- **Được giữ (vì mang nghĩa, không phải để nhấn):**
  - viền đáp án đúng/sai khi chấm;
  - ô nhập báo lỗi;
  - ô đáp án học viên đang chọn trong bài làm, trò chơi (`.opt.sel`, `.tile.sel`, dạng câu `qt-*`): là thao tác làm bài, giống viền đáp án khi chấm;
  - vòng focus bàn phím: chỉ hiện khi đi bằng phím Tab, mũi tên, Enter. Vừa bấm chuột hay chạm (`html.by-ptr`, util.js; web: site.js) thì không hiện, kể cả khi gõ Shift để chụp màn hình; ô nhập giữ nguyên.
- **Còn phải rà (16/12/2026), từng chỗ đổi sang nền nhạt, chấm hoặc nhãn:**
  - app.css:
    - `.sess.passed`, `.sess.doing`
    - `.l-panel .ses.here`
    - `.price.big` (viền đứt đỏ)
    - `.stk-d.today`
    - `.rl-pass p.rl-hi` (vạch vàng)
    - `.sq.cur`
    - `.mq-call`, `.mq-callbar`, `.dlg-mqcall`
  - Đã bỏ (22/12/2026): câu đang làm `.eq.rl-cur` và đoạn đang dò `.rl-hi` (Luyện tập, Thi thử, Tổng hợp), thẻ chọn bé `.bd-card.on`, `.tp-bd.on`, từ đã lưu `.vt-table tr.on` trên điện thoại: chỉ còn nền nhạt. `smoke-test.js` chặn viền màu ở câu đang làm.
  - Đã bỏ (17/12/2026, thread Ngôi sao gợi ý): mọi trạng thái "đang chọn" của nút, dòng, chip chỉ còn nền nhạt và màu chữ: `.course-card.on`, `.course-card.reco` (đã có khối chữ `.c-reco`), `.course-card.bundle` (đã có nhãn Tiết kiệm), `.course-card.offer` (viền đứt đỏ; đã có nhãn Ưu đãi riêng và nền nhạt), `.fc.on` (giữ chữ nghĩa nền xanh), `.tt-card.on` (nền xanh nhạt + nhãn Đang đeo), `.cd-step.on`, `.er-opt[aria-pressed]`, `.sh-opt.on`, `.sh-opt.hero`, `.acc-opt:has(:checked)`, `.filters button[aria-pressed=true]`, `.sections button[aria-pressed]`, `.er-s[aria-pressed]`, `.vt-plus.on`, `.ws-chip[aria-pressed]`; admin.css `.qtr-chip[aria-pressed]`, đáp án đúng đang chọn trong trình soạn `.qtr-opts … :checked>.qtr-in`; web: `.sh-seg` đang chọn, `.sh-opt.on`, `.lp-tiles .tile[aria-checked]`, `.demo-tabs` đang chọn.
  - Đã bỏ (16/12/2026):
    - thẻ hồ sơ và thẻ ghi chú ở Điều hành buổi;
    - dòng Hôm nay đang chọn;
    - `.ws-nudge` (vạch đỏ bên trái);
    - thẻ phòng Mentor, `.mhw`, `.mq-ans`, `.mq-ctx`;
    - `.mp-hero`, `.mp-day.today`, `.mqh-held` (thread Hàng chờ).

### Đánh dấu lựa chọn gợi ý (anh chốt 17/12/2026)
- **Chọn gói, giá (liên quan đến tiền):** gói thanh toán, gia hạn, Mua thêm, Mentor; khóa gợi ý mua tiếp (khối `.c-reco`, dùng icon `sparkle`); Học phí, thẻ khóa "Nên chọn" (`mainTag`) và popup đăng ký trên web. Lựa chọn được gợi ý có **ngôi sao nhỏ nằm trong nhãn**, đi cùng chữ: nhãn viên "★ Nên chọn" cạnh tên gói, hoặc dòng chữ nhỏ "★ Gợi ý" trong nút. Chữ sửa được trong admin.
- **Chọn nội dung (tab, bộ lọc, chip, chủ đề, dạng bài, bé):** không dùng ngôi sao. Nếu cần gợi ý thì dùng nhãn chữ, hoặc không đánh dấu.
- **Không** đặt huy hiệu tròn, ngôi sao, chấm đè lên mép hay góc nút/thẻ: thẻ có hiệu ứng rê chuột (nhấc lên, đổ bóng) làm huy hiệu trông lơ lửng, lại dễ bị cắt. Không viền màu cho lựa chọn gợi ý.
- Code: app `A.bestMark` (`src/js/account.js`, kiểu `.sh-best`), khối `.c-reco` trên thẻ khóa; web `small.reco` trong popup đăng ký (`scripts/render.js`, chữ `leadPop.kindFullTag`), nhãn `.tag.ac` có sao ở thẻ Học phí.

## 12. Màn gọi video (Mentor và học viên, anh chọn phương án 2 ngày 16/12/2026)
- Khung video không để nền đen tuyền. Nền xám than (`#2A2D36` → `#1E2028`) có quầng sáng nhẹ theo màu bé đang chọn (`--bac`).
- **Chưa có video:**
  - Ảnh tròn lớn ở giữa, dưới là tên và một dòng trạng thái.
  - Đáy khung có thanh nhỏ ghi tên phòng.
  - Ảnh tròn là chữ cái tên học viên, có huy hiệu bé nhỏ ở góc. Phòng trống thì bé làm ảnh tròn. Chưa vào phòng thì chỉ có tên và dòng trạng thái canh giữa khung, không có hình; lúc đang mở phòng thì vòng chữ viết tắt tên Mentor. Không dùng hình nhân vật Mentor trang trí ở bất cứ đâu (anh bỏ 30/12/2026).
- **Đang kết nối hoặc đang gọi:**
  - Có vòng sóng lan quanh ảnh (`mqZr`) và ba chấm.
  - Lúc trống hoặc đã vào phòng thì đứng yên, không có hiệu ứng chờ, để khỏi trông như bị treo.
- **Lỗi:** báo ngay trong khung ("Chưa mở được phòng Mentor" kèm lý do), có nút Thử lại.
- **Video thật** phủ kín khung; màn chờ nằm dưới.
- Code:
  - Mentor: `zBe` và `.mqh-zcall` (admin.js, admin.css).
  - Học viên: `.mq-zoom`, `.mq-z-stage`, `.mq-zheld`, `.mq-zring` (app.css, next/man/hoi-mentor/TrongPhong.tsx).

## 13. Nút nổi và thanh trên cùng: không đè việc cần làm
Lỗi gốc 16/12/2026: Bé Cam nổi đè đáp án, nút Nộp bài, nút Đã hoàn thành bài học; bánh răng Quản trị đè nút quay lại trên điện thoại. Cùng một gốc: thứ cố định trên màn hình chiếm chỗ mà trang không chừa ra.
- **Màn làm bài** (bài học, đề, Thi thử đang làm, mọi màn câu hỏi trong Luyện tập, sổ câu sai): dưới 1024px Bé Cam ẩn hẳn. Hỏi Mentor vẫn có ở nút *Hỏi Mentor câu này* / *về bài này* trong màn. Từ 1024px bé thu nhỏ, nằm ngoài cột nội dung.
- **Chừa đáy trang đúng bằng chỗ bé chiếm**: `tutor.js` đo `--fab-h` (0 khi bé ẩn, vd. trang thanh toán), `.content` và `#full` chừa `--fab-h + 12px` (điện thoại tối thiểu chỗ thanh tab). Cuộn hết trang thì không nút nào nằm dưới bé, và không thừa khoảng trắng ở trang không có bé.
- **Thanh trên cùng trên điện thoại**: trang con thì nút quay lại thay chỗ logo, sau nó là tên trang (dài thì cắt "…", dưới 360px chỉ còn cho trình đọc màn hình). Không dùng `:has()` cho bố cục chính (máy cũ không hiểu), dùng class `has-crumb` do app.js gắn.
- **Khách từ 760px** (anh 28/12/2026, trang Giỏ hàng): menu đã nằm trên thanh nên không hiện nút quay lại và đường dẫn kiểu "Học phí › Giỏ hàng". Logo, menu, nút Đăng nhập đứng yên một chỗ ở mọi trang, thẳng mép nội dung; 760 đến 859px thì menu canh giữa khoảng còn lại để nút giỏ không đè. Điện thoại vẫn có nút quay lại và tên trang; học viên đã đăng nhập (menu bên trái) giữ đường dẫn. Smoke tự so vị trí giữa các trang. Thêm mục vào thanh này thì đo ở 760, 800, 860, 1024, 1100px **cả khi có nút giỏ** (bật mua), vì nút giỏ chiếm thêm 52px: 30/12/2026 năm mục từng đè logo và nút Đăng nhập. Dưới 1100px dùng tên ngắn, dưới 860px thu chữ, logo và bỏ hình ở nút Đăng nhập; `smoke-test.js` đo các cỡ này.
- Thêm thứ nổi mới (nút, thanh, bong bóng): phải nêu nó đè gì ở 320, 390, 768, 1023, 1280 và chừa chỗ theo cách trên.
- Smoke (`scripts/smoke-test.js`) tự kiểm: nút quay lại không bị đè hay bị nén; Bé Cam không đè nút nào khi mở màn làm bài và khi cuộn hết trang; bài học và Thi thử đang làm ở 320, 768, 1023, 1280.

## 14. Lỗi, chờ tải, xung đột và bảng trên điện thoại (16/12/2026, rút ra khi làm đăng nhập Quản trị web)
Người duyệt độc lập bắt được ở Quản trị web: lỗi form chỉ thoáng qua ở thông báo nhỏ, ô đếm hiện "0" lúc đang tải, hộp OK/Hủy dễ bấm nhầm mất việc, bảng bị cắt trên điện thoại. Áp cho app, admin app, Cổng Mentor và web:
- **Lỗi của form hiện ngay dưới form** (chữ đỏ, `role=alert`), giữ nguyên chữ đã nhập. Thông báo nhỏ (toast) chỉ dùng để báo đã xong.
- **Đang tải và lỗi tải thay chỗ nội dung**, không hiện số 0 hay bảng trống trông như "không có gì". Lỗi tải: một khối, nói lý do, có nút Thử lại. Không báo cùng một lỗi ở hai chỗ.
- **Không dùng hộp OK/Hủy cho lựa chọn mà nút nào cũng mất dữ liệu** (vd. hai người cùng lưu). Dùng thẻ trong trang với nút ghi rõ việc ("Ghi đè bằng bản của tôi", "Lấy bản của X (bỏ thay đổi của tôi)", "Để sau") và cho tải bản của mình về trước.
- **Hết phiên đăng nhập khi đang sửa dở không được mất thay đổi**: giữ lại, đăng nhập xong trả về; báo hết phiên bằng chữ thường, không đỏ như sai mật khẩu.
- **Bảng nhiều cột trên điện thoại (≤ 640px) thành từng thẻ**: nhãn cột đứng trước giá trị, ô chọn và nút cao 44px, không bắt người dùng cuộn ngang mới thấy nút việc chính.
- **Ẩn thứ vô nghĩa với vai trò**: tài khoản chỉ xử lý tư vấn không thấy ô tìm chữ trên web hay nút Xem trước.

## 15. Tên class/id: tránh chữ mà tiện ích chặn quảng cáo hay ẩn (16/12/2026, lỗi Quản trị web)
Anh mở Quản trị web ở tab thường không thấy nút Đăng nhập, trang trắng; tab ẩn danh (tiện ích tắt) thì bình thường. Nguyên nhân: AdBlock, uBlock… ẩn mọi phần tử có class hay id bắt đầu bằng `ad-`, `ad_`, `ads`, `advert`, `banner`, `sponsor`, `popup-ad`.
- Giao diện mới **không đặt class/id** bắt đầu bằng các chữ trên. Admin dùng chung bộ khung tiền tố `ad-` thì **bản đăng phải đổi tiền tố** lúc build (web giới thiệu: `scripts/build.js` đổi `ad-` thành `qt-`, gộp thành `trang.css`, `trang.js`; mã nguồn giữ `ad-` để đồng bộ với app).
- Trang quản trị có "canh gác" (`assets/admin/canh-gac.js` ở web): trang trắng 3 giây hoặc đứng ở màn chờ 10 giây thì hiện khung nói lỗi gì, nút xóa dữ liệu cũ trên máy và tải lại; lỗi mã trong 4 giây đầu thì tự xóa dữ liệu cũ, tải lại một lần.
- Kiểm tự động có một lượt giả lập tiện ích chặn quảng cáo ở máy tính 1150px và điện thoại 390px (web: `scripts/kiem-tra-web-that.js`, chạy sau mỗi lần đăng).
- **App (16/12/2026, đã làm):** trang quản trị, Cổng Mentor, tour đổi hẳn tiền tố trong mã nguồn từ `ad-` sang `qtr-` (body `class="qtr"`). Không dùng `qt-` vì app đã dùng `qt-` cho dạng câu hỏi (`src/js/qt.js`). Trước khi đổi, bật bộ lọc thì trang quản trị và Cổng Mentor trắng trơn; app học viên không dính.
- Dữ liệu đã lưu trước ngày đổi (bước tour chỉ vào chỗ cụ thể `sel: '.ad-f:has(...)'`, trạng thái đã xem tour) tự đổi sang `qtr-` khi dùng (`A.fixSel` trong `src/js/tour.js`). Không cần sửa hay xóa nháp.
- Kiểm tự động của app (`scripts/smoke-test.js`, mục cuối): (1) quét mã nguồn, báo mọi class/id hay chuỗi bắt đầu bằng `ad-`, `ad_`, `ads`, `advert`, `banner`, `sponsor`...; (2) nạp 14.644 quy tắc ẩn chung của EasyList, ABPVN, AdGuard Base, Fanboy Annoyance, uBlock (`scripts/fixtures/adblock-generic.txt`) vào 20 trang app học, quản trị, Cổng Mentor (cả màn đăng nhập) ở 1280px và 390px: không phần tử đang hiện nào được trúng quy tắc. Làm mới danh sách: `node scripts/adblock-lists.js` (vài tháng một lần).
- Web giới thiệu vẫn giữ `ad-` trong mã nguồn và đổi sang `qt-` lúc build; chép CSS/JS admin giữa hai repo thì đổi tiền tố tương ứng (`ad-`/`qt-` bên web, `qtr-` bên app). `sync-from-app.js` của web chép nguyên `src/admin/admin.css` (tiền tố `qtr-`) sang web, nên `scripts/build.js` của web đổi cả `.ad-` lẫn `.qtr-` về `.qt-` (sửa 17/12/2026; trước đó lần đồng bộ kế tiếp sẽ làm Quản trị web mất hết kiểu).

## 16. Nhãn cạnh ảnh nổi: chừa chỗ bằng độ rộng, không bằng đệm (16/12/2026)

- Lỗi gặp (ảnh này đã bỏ 30/12/2026, quy tắc vẫn giữ): thẻ phòng ở Hỏi Mentor có ảnh Mentor nổi góc phải; nhãn "Đang gặp học viên khác · còn 4 phút" bị đặt thêm đệm phải 104px ngay trong viên nhãn, chữ không xuống dòng nên bị cắt thành "còn 4 phú" (cả máy tính lẫn điện thoại).
- Quy tắc: muốn nhãn (`.tag`) tránh ảnh hay nút nổi thì giới hạn `max-width` của nhãn, cho chữ xuống dòng (`white-space:normal`). Không cộng đệm chừa chỗ vào chính viên nhãn: đệm chỉ dùng cho khối chứa (dòng tên, đoạn chữ).
- Đã rà: các nhãn trong thẻ phòng (đang trống, đang gọi, đang gặp, tạm nghỉ, đến lượt bạn), trang Hỏi Mentor (1280px và 390px) và Cổng Mentor (Tổng quan, Điều hành buổi, Học viên đã gặp, Báo sự cố, 1280px) bằng lượt kiểm tự động "chữ tràn khỏi khung": không còn chỗ nào tràn. Admin và Cổng Mentor không có nhãn nào đặt cạnh ảnh nổi. Các chữ cố ý cắt bằng dấu "…" (tên học viên dài ở Điều hành buổi) giữ nguyên.

## 17. Từ ngữ hợp ngữ cảnh luyện thi chứng chỉ (17/12/2026, anh góp ý nút "Chơi thử 30 giây")

Người đọc là người đi làm, sinh viên cần chứng chỉ B1, B2, nên chữ trên nút, tiêu đề, thông báo phải nói về **học, làm bài, luyện đề**, không nói về **chơi**.

- Phần thử ngắn trên web giới thiệu gọi là **Học thử** (nút "Học thử 30 giây", nhãn khối "Học thử", "Bạn đã học thử xong!", "Làm bộ khác", "hết lượt học thử"). Không dùng "Chơi thử", "chơi lại", "lượt chơi", "người chơi".
- Được giữ lối so sánh mô tả cách học có combo, chuỗi ngày: "học như chơi game", nhãn "Học như chơi". Đó là nói cách bài học được làm cho đỡ khô, không phải gọi tên hành động của người học.
- Câu chữ trong bài học (play the guitar = chơi đàn...) là nội dung tiếng Anh, không thuộc nguyên tắc này.
- Đợt 17/12 đã đổi: web (nút, nhãn khối, màn xong, hết lượt, hỏi đáp, quản trị web, nhãn sự kiện đo lường).
- Khi audit: tìm "chơi" trên web (mọi trang, landing, quản trị web), app, admin, tour; chỗ nào gọi tên việc người học làm thì đổi sang học, làm, luyện.

## 18. Khối thông tin đọc lướt trong cột hẹp (17/12/2026, anh góp ý "Hồ sơ học viên" ở Cổng Mentor "nhìn hơi rối")

Khối mà người dùng chỉ liếc vài giây (hồ sơ học viên khi Mentor đang gọi, thẻ tóm tắt bên cạnh trang chính) không xếp theo kiểu biểu mẫu "nhãn trên, giá trị đậm dưới" chia 2 cột.

- **Không ép lưới 2 cột trong cột hẹp** (dưới khoảng 400px). Giá trị dài (tên bài, tên đề) xuống dòng lủng củng và đường kẻ dưới mỗi ô lệch nhau. `.er-kv` tự xuống 1 cột khi hẹp; đừng ghi đè `grid-template-columns` của nó.
- **Quan trọng trước, theo câu hỏi người đọc:** câu hỏi của học viên → học khóa nào, tới đâu → điểm gần đây → dạng yếu → lượt trước.
- **Số nằm cạnh tên, canh phải:** mỗi bài một hàng "kỹ năng · tên đề rút gọn (chữ phụ, cắt bằng …, rê chuột xem đủ) · điểm". Điểm là chỗ đậm duy nhất của hàng, cùng một cách viết (`7.5/10`, `6.0/10`). Bỏ chữ thừa trong tên ("(có bộ đếm)", "Reading" khi đã có nhãn Đọc), nhưng giữ thông tin phân biệt (bậc "Thi thử A2").
- **Ô trống không chiếm chỗ:** không có dữ liệu thì một dòng chữ phụ nói rõ vì sao ("Không ghi câu hỏi trước", "Chưa có khóa học nào", "Bài Viết, Nói không chấm điểm số"), không để khung rỗng, không ẩn cả mục làm người đọc tưởng lỗi. Nhãn mặc định không mang thông tin (kỹ năng "Câu hỏi") thì không hiện.
- **Đúng với từng loại học viên:** số chỉ tính cho VSTEP (tỷ lệ đậu) thì học viên không có VSTEP không thấy ô đó; khóa lấy theo khóa đã mua thật (`A.myCourse`), không mặc định VSTEP B1.
- **Tiêu đề mục là chữ phụ nhỏ** (`.mqp-h`), một đường kẻ giữa các mục; không dùng tam giác `details` mặc định cho mọi mục, chỉ mục dài (Lượt trước) mới thu gọn được.
- **Thanh tiến độ khóa một màu trung tính.** Màu xanh / vàng / cam theo mức chỉ dùng cho tỷ lệ đúng (dạng câu), không dùng cho tiến độ (46% tiến độ không phải điểm kém).

## 19. Giọng văn The Tutors (17/12/2026, anh gửi skill giọng văn thương hiệu)

**Viết câu nghe tự nhiên (22/12/2026, anh: "đọc nhiều chỗ ghê thật sự"): đọc `docs/12-cach-viet-cau-chu.md`** (10 quy tắc, bảng câu cũ / câu mới, `scripts/cau-chu-test.js` chặn câu cũ).

Áp cho mọi chữ người đọc thấy: app học, admin app, Cổng Mentor, tour, web giới thiệu. Bản đầy đủ có bảng ví dụ trước/sau: `docs/giong-van.md` của **repo web** (hai bản giữ cùng ý). Skill gốc viết cho blog IELTS: `/mnt/project-files/skills/ielts-the-tutors-voice/SKILL.md`; app, web chỉ lấy tinh thần, không đưa nội dung IELTS vào.

- **Tên thương hiệu của app, web là "The Tutors"**, không dùng "IELTS The Tutors" làm tên thương hiệu. Ngoại lệ cố ý, giữ nguyên: câu nói về nguồn gốc nội dung, trung tâm đứng sau app ("đội ngũ IELTS The Tutors biên soạn", khối Uy tín trung tâm), tên fanpage, đường link có chữ `ielts`. Không chắc thì để nguyên và hỏi anh.
- **Trả lời trước, điều kiện đặt ngay cạnh.** Câu đầu của thông báo, trang trống, hỏi đáp nói thẳng chuyện gì đang xảy ra và người đọc làm gì tiếp.
- **Tiếng Việt tự nhiên:** "chọn khóa", "làm lại", "nghe lại"; không "thực hiện việc", "tiến hành".
- **Có chừng mực:** không hứa chắc kết quả ("chắc chắn đậu", "về đích", "lần sau chắc chắn đúng"); ước tính luôn ghi là để tham khảo. Không lên lớp ("phần còn lại là sự chăm chỉ của bạn"), không gắn nhãn người học.
- **Không thúc ép khi bán:** bỏ "nhanh tay kẻo lỡ", "đừng bỏ lỡ", "thần tốc", "bứt phá", "hoàn toàn miễn phí". Ưu đãi nói rõ giá, hạn, điều kiện là đủ.
- **Giá gói tháng (22/12/2026):** ghi "N tháng · tổng tiền", giá đặt ở admin › Trang chọn lộ trình. Dòng dưới đây chỉ áp dụng cho cách bán cũ (Khóa lẻ, Trọn bộ), giữ để đọc đơn cũ hoặc khi tắt Bán theo tháng.
- **Ghi giá trả một lần cho rõ (17/12/2026, anh duyệt; cách bán cũ):** sau giá to ghi đơn vị và thời hạn học, không ghi "/ N tháng" trơn (dễ hiểu là trả theo kỳ). Khóa lẻ "490.000đ / khóa · học trong 6 tháng", gói dài "hoặc 790.000đ nếu học trong 12 tháng", Trọn bộ "/ cả lộ trình · học trong 12 tháng", thẻ nâng cấp "trả thêm". Giá quy ra tháng ghi "tương đương … mỗi tháng học" (kèm "trả một lần" ở chỗ thanh toán), không "/tháng". Chữ sửa ở admin app › Chữ giao diện (`priceLe`, `priceLeOr`, `priceGoi`, `priceUp`) và Quản trị web › Học phí (`leUnit`, `fullUnit`).
- **Không viết tay số giá, số tháng, quà tặng trong chữ (17/12/2026, anh duyệt):** giá đổi theo chính sách sale, chỉ sửa ở admin app (gói tháng: Trang chọn lộ trình; Mentor: Bảng giá). Chữ nào nhắc giá, giá quy ra tháng, tiết kiệm, số tháng, số bài/module tặng thì dùng biến tự tính (app: `A.priceSub`, `UI_TEXT.price*`; web: `{leFrom}` `{thangLe}` `{quaMentor}`...). Khi audit: tìm số dạng `490.000đ`, `6 tháng`, `Tặng 1` trong chữ app, admin, web, tour.
- **Xưng hô:** nói với học viên luôn là "bạn". Các bé xưng "mình" hoặc tên bé, giọng vui (nha, nè) vì là lời nhân vật, nhưng vẫn không hứa chắc. Chữ học viên thấy ở Hỏi Mentor gọi người trực là **"Mentor"** (có thể là thầy hoặc cô); "Thầy/Cô" chỉ ở chỗ có cài đặt cách gọi từng Mentor (câu gọi ghi âm, tên hiển thị). Câu mẫu học viên tự viết gửi Mentor giữ giọng học viên ("em").
- **Đợt 17/12 đã đổi (app):** Early bird `EARLY.title` "Chỉ {gio} giờ thôi, nhanh tay kẻo lỡ" → "Giá ưu đãi trong {gio} giờ" (cả `content-data.js`); 7 dòng chữ phòng Mentor trong `MENTOR_ROOM` (`rPause`, `rEtaPause`, `tPauseM`, `backText` và mô tả ô) từ "Thầy" sang "Mentor"; câu bé Đào "Lần sau chắc chắn đúng" → "Làm lại lần nữa là nhớ". Phần lớn chữ app (tour, trang học, thanh toán) đã đúng giọng, giữ nguyên.
- **Khi audit:** tìm các cụm trên và "IELTS The Tutors" trong app, admin, Cổng Mentor, tour, web; đọc riêng tiêu đề và câu đầu từng trang.

## 20. Danh sách, bảng dài: học viên bấm Xem thêm, quản trị chia trang, chung một thành phần (17/12/2026; đổi 30/12/2026, anh: "Không phân trang theo trước sau như vậy bấm xem thêm bên dưới sẽ generate tiếp")

- **App học viên: nút "Xem thêm" ở cuối danh sách**, không có Trước, Sau. Bấm thì mục tiếp theo nối vào bên dưới, màn đứng yên; dưới nút ghi "Đang hiện 20 trên 249 bài". Mở một mục rồi quay lại thì các mục đã mở và chỗ đang xem còn nguyên. Lọc, tìm luôn chạy trên toàn bộ danh sách, đổi lọc thì hiện lại từ đầu. Lưới thẻ dùng `useLuoi` để mỗi lần hiện luôn tròn hàng, ít nhất `DISPLAY.perGrid` = 20 thẻ. Bấm sang một trang khác rồi trở lại ngay cũng tính là quay lại, như chỗ cuộn. Áp ở: Nghe chép, Từ vựng, Sổ tay từ, Sổ câu sai, Tiến độ, lịch sử Hỏi Mentor, Lịch sử mua.
- **Trang quản trị, Cổng Mentor: vẫn Trước, Sau** (`admin: true`): bảng để tra cứu, cần số trang. Các gạch đầu dòng dưới đây nói "trang" là cho hai nơi này.

- **Khi nào:** mọi danh sách, bảng mà số mục tăng theo dữ liệu thật (lượt gặp, tin nhắn, phản ánh, yêu cầu tư vấn, hồ sơ thi, lịch sử, đơn hàng, câu sai, từ vựng, bảng nội dung trong admin) phải chia trang; không cắt cứng "40 mục gần nhất" rồi bỏ phần còn lại. Danh sách cố định ngắn (gói, phòng, khóa) không cần.
- **Một thành phần duy nhất:** `A.pager(id, list, { admin, key, per })` trong `src/js/util.js`, CSS `.pgr` trong `app.css`. Không tự viết nút Trước/Sau, Xem thêm riêng. Thanh ở quản trị nằm ngay dưới danh sách: trái "1–15 trong 37", phải Trước · Trang 1/3 · Sau; điện thoại căn giữa, hai dòng. Chỉ có 1 trang thì không hiện thanh.
- **Số mục mỗi trang:** admin › Cài đặt › Cỡ hiển thị (`DISPLAY.perPage` = 10 mục mỗi lần hiện ở app học viên, `perPageAdmin` = 15 cho trang quản trị và Cổng Mentor). Danh sách dòng thấp (Sổ tay từ vựng) được gấp đôi; lịch sử Hỏi Mentor giữ số riêng `histPer`. Chữ trên thanh sửa ở Chữ trên app (`pgPrev`, `pgNext`, `pgPage`, `pgRange`...).
- **Giữ bộ lọc, về trang 1 khi đổi lọc:** truyền bộ lọc / chữ tìm đang dùng vào `key`; đổi lọc là về trang 1, chuyển trang không đụng bộ lọc. Danh sách ngắn lại (xóa, đổi trạng thái) thì tự lùi về trang cuối còn lại.
- **Không nhảy bố cục:** bấm chuyển trang thì đầu danh sách (kèm tiêu đề hoặc hàng lọc ngay trên, đánh dấu vỏ bằng `data-pgl="id"`) về sát dưới thanh trên cùng; tiêu điểm bàn phím ở lại nút cùng chiều. Chia theo nhóm hiển thị, không cắt đôi một nhóm (Lịch sử mua chia theo đơn).
- **Danh sách tự làm mới** (Toàn bộ hàng chờ Mentor, anh chốt 17/12: học viên vào tuần tự nên cũng chia trang): lần vẽ lại tự động giữ trang đang xem; số thứ tự tính theo cả hàng, không theo trang.
- **Không chia trang:** danh sách trong trình soạn có kéo thả (đã tách theo khóa, kỹ năng).
- **Ô nhập trong dòng:** dòng có ô gõ (trả lời tin nhắn) phải giữ chữ gõ dở khi chuyển trang.
- **Hai số tổng:** đã có "1–15 trong 37" thì không thêm "37 mục" cạnh tiêu đề.

## 21. Thời gian hiện thông báo (17/12/2026, anh: thông báo "xuất hiện và mất hơi nhanh")

- Thông báo nổi dùng `A.toast(msg)` (kiểu, vị trí, loại: mục 22); đủ lâu để đọc: tối thiểu `DISPLAY.toastSecs` giây, câu dài tự lâu hơn.
- Thông báo người dùng phải hành động hoặc dễ lỡ (sắp hết lượt, hết phòng, lỗi máy chủ, hết giờ nhận lượt) dùng `A.toast(msg, { long: true })`: ở lâu hơn (mọi thông báo đều có nút đóng).
- Lúc đang tải dữ liệu quyết định giao diện (vd. dòng gợi ý token dùng thử ở thẻ đăng nhập Cổng Mentor), chỉ hiện màn chờ; không hiện bản tạm rồi mới đổi (giao diện nhảy, người dùng tưởng sai cài đặt).
- **Màn đăng nhập là một cổng riêng (anh 18/12/2026, Cổng Mentor):** trang quản trị và Cổng Mentor dùng chung một khuôn thẻ giữa trang (`.mp-login-card`: logo, nhãn "Dành cho …", tiêu đề, ô nhập, nút chính, dòng nhỏ; riêng Cổng Mentor có dòng mã dùng thử ở cuối), không menu, không khối nào của trang bên trong. Đăng xuất là về thẻ này ngay, không để người dùng ở lại trang cũ. Kết thúc ca không phải đăng xuất: về màn Sẵn sàng vào trực (anh 31/12/2026). Xong một việc thì đưa về chỗ bắt đầu việc đó, chỉ nút Đăng xuất mới thoát tài khoản. Dòng mã dùng thử của Cổng Mentor đặt dưới nút, chữ nhỏ, sửa được trong admin, để trống là ẩn; giá trị cần gõ (token) bấm vào là điền.

## 22. Thông báo nổi (toast): phân loại, vị trí, thời gian (17/12/2026, anh góp ý "thông báo Mentor không nên chỉ là dải đen bên dưới")

Lỗi gốc: mọi thông báo là một dải đen giữa đáy màn, cùng một kiểu cho "đã lưu" lẫn "sắp hết lượt", tự tắt sau 2,6 giây, nằm đè vùng thanh tab, nút Nộp bài, Bé Cam và video nổi góc dưới. Anh xem 3 phương án (ảnh: `/mnt/project-files/thong-bao-mentor/`): A thẻ nền nhạt góc trên (chọn), B thẻ nền nhạt ở đáy như cũ (vẫn đè thanh tab, nút chính, bé, video), C dải ngang sát đầu trang (chỉ hiện được một cái, dễ lẫn với thanh đầu trang).
- **Một thành phần duy nhất:** `A.toast(chữ, loại | { type, ms, sticky, long, key, action })` trong `src/js/util.js`, CSS `.toasts` / `.toast` trong `app.css`. App học viên, admin, Cổng Mentor dùng chung; không tự viết thông báo nổi riêng. `A.toastClose(key)` đóng theo key.
- **4 loại, nền nhạt + line icon, không viền màu:** `ok` (nền xanh lá nhạt, dấu tích) đã xong; `info` (xanh dương nhạt, chữ i) tin mới không cần làm gì ngay (học viên vào phòng, Mentor gửi lời dặn); `warn` (vàng nhạt, tam giác) cần chú ý (sắp hết lượt, hàng chờ đã đủ người, người lạ trong phòng chờ, thiếu thông tin); `err` (đỏ nhạt, dấu x tròn) việc không thành (không mở được phòng, không gửi được lên máy chủ). Không ghi loại: chữ bắt đầu "Đã / Xong / Hoàn thành / Cảm ơn" là `ok`, còn lại `info`. Thông báo do quản trị tự soạn chữ (vd. chữ Mentor trong `MENTOR_ROOM.text`) phải ghi loại ở chỗ gọi, không dựa vào chữ.
- **Phản hồi của chính thao tác vừa bấm hiện ngay chỗ mắt đang nhìn** (anh chốt 17/12/2026, không thích thẻ góc trên cho việc này): `A.toast` được gọi trong 3 giây sau lần bấm (hoặc ngay khi nút đang xử lý xong) và không `long` / `sticky` / `fixed` / `action` thì hiện **bong bóng nhỏ** (`.tpop`, **kiểu chữ trong phim** (anh 17/12/2026): khối chữ nhật bo góc nhỏ, nền đen bóng hơi trong + làm mờ phía sau, chữ trắng một dòng khi đủ chỗ (rộng tới 340px); khi hiện, nền trượt mở ra trước (từ phía con trỏ) rồi chữ trượt vào sau, khi tắt nền thu lại; giảm chuyển động thì hiện / tắt ngay; loại phân biệt bằng màu icon): máy tính ngay cạnh con trỏ (dưới phải, không che con trỏ, sát mép thì lật) và **bám theo con trỏ suốt lúc còn hiện** (anh 17/12/2026), kể cả khi kết quả máy chủ về muộn thì hiện ở chỗ con trỏ lúc đó, điện thoại / bàn phím ngay trên nút vừa chạm; hiện ít nhất `DISPLAY.toastNearSecs` giây (mặc định 5, anh muốn lâu hơn cho dễ đọc 17/12/2026; admin › Cài đặt › Cỡ hiển thị), câu dài tự lâu hơn ~80ms/ký tự, tối đa 12 giây (nếu đặt số giây tối thiểu lớn hơn thì theo số đó) rồi mờ dần, không có nút đóng, không chặn bấm. **Tin tự đến cũng là bong bóng** (anh 17/12/2026: "tưởng tất cả thông báo bắt đầu neo theo trỏ chuột rồi"; học viên vào phòng, rời phòng, có người mới, người lạ, còn 1 phút, hết tạm nghỉ, lỗi máy chủ): máy tính hiện ở chỗ con trỏ lúc đó và bám theo, chưa biết con trỏ thì giữa, dưới thanh trên cùng; tin đến khi bong bóng trước mới hiện chưa đủ 1,5 giây thì chờ rồi mới thay; tab đang ẩn thì chờ quay lại mới hiện (Cổng Mentor còn bíp + thông báo của máy). `long` chỉ làm bong bóng ở lâu hơn (`toastLongSecs`), `fixed` không còn tác dụng. **Thẻ cố định góc trên chỉ còn cho hai trường hợp:** có nút phải bấm (`action`, vd. "Xem" bài Mentor giao) hoặc phải ở tới khi xử lý (`sticky`). Trạng thái cần xử lý của lượt (học viên vắng quá 30 giây) không dùng thông báo mà là khối vàng ngay trong thanh lượt (mục 24). Bộ kiểm `scripts/mentor-e2e.js` ghi mọi thông báo hiện trên hai trang và báo đỏ nếu trang Mentor còn thẻ góc.
- **Bấm xong mà sang màn khác** (vd. nhận lộ trình rồi về trang Khóa học): thêm `day: 1`, bong bóng nằm giữa phía dưới, trên thanh tab, không che đầu màn mới (23/12/2026).
- **Bong bóng nối nhau (17/12/2026, người duyệt):** tin tự đến xếp hàng, mỗi bong bóng hiện ít nhất 1,5 giây (cảnh báo, lỗi 3 giây) rồi cái sau mới thay; bấm nút ngay lúc đang có cảnh báo tự đến thì phản hồi của nút chờ đủ 3 giây, không xóa cảnh báo. Tab ẩn: giữ tối đa 3 tin, bỏ tin cũ quá 60 giây. Chuột rời cửa sổ (sang app Zoom, màn khác) thì tin tự đến hiện giữa, dưới thanh trên cùng. Giảm chuyển động: hiện cạnh con trỏ rồi đứng yên, không bám theo.
- **Thẻ cố định (chỉ tin có nút bấm hoặc sticky), thời gian:** thường hiện ít nhất `DISPLAY.toastSecs` (admin › Cài đặt › Cỡ hiển thị), câu dài tự lâu hơn (~60ms/ký tự, tối đa 12 giây), lỗi lâu hơn 1,5 lần; `long: true` (quan trọng) hiện `DISPLAY.toastLongSecs`; `sticky: true` ở tới khi bấm đóng hoặc tình huống hết (vd. "Còn 1 phút nữa là hết lượt" đóng khi lượt kết thúc). Rê chuột, chạm, chọn bằng bàn phím vào thông báo thì dừng đếm. Mọi thông báo có nút đóng (X, chữ chú thích `UI_TEXT.toastClose`), Esc đóng cái mới nhất (khi không có hộp thoại mở). Lúc tour hay chế độ chỉ vào đang chạy (thông báo bị ẩn) thì chưa đếm giờ.
- **Vị trí thẻ cố định:** máy tính góc trên phải, điện thoại trên cùng; luôn ngay dưới thanh trên cùng đang dính (thanh đầu trang app / admin, thanh làm bài `.exam-bar`; `tstPlace` trong util.js đo lại khi cuộn). Không che nút quay lại, giỏ, đồng hồ làm bài, thanh tab, nút chính cuối trang, Bé Cam, video nổi góc dưới (mục 13). Xếp chồng, cái mới ở trên, tối đa 3 (điện thoại 2); khi phải bỏ bớt thì bỏ cái hạng thấp nhất trước (lỗi > cảnh báo > tin quan trọng > thường), nên thông báo thường không đẩy mất lỗi hay cảnh báo. Cùng `key` (hoặc cùng chữ) thì thay chỗ nhau, không chồng hai cái giống nhau.
- **Nút hành động** (`action: { label, fn }`) chỉ khi có việc làm ngay ở chỗ khác (vd. "Xem" khi Mentor giao bài luyện), chữ nút sửa được trong admin.
- **Không dùng toast thay cho:** lỗi của form (hiện dưới form, mục 14), "đến lượt vào phòng" (hộp báo lớn + chuông, `next/man/mentor/bao-luot.ts`), trạng thái kéo dài (đồng hồ lượt, dải chuông gọi Mentor). Toast chỉ là lời nhắc thêm cho các chỗ đó.
- **Trình đọc màn hình:** chữ thông báo được ghi vào hai vùng đọc cố định (`#toast-live-assertive` cho `warn` / `err`, `#toast-live-polite` cho `ok` / `info`), có sẵn từ lần đầu, vì vùng live chèn mới cùng lúc với chữ thường không được đọc.

## 23. Nút bấm phải cho biết đã ăn (17/12/2026, anh: "người ta không biết bấm đã ăn hay chưa")

- **Nhấn là thấy ngay:** mọi nút chung (`.btn`, `.qtr-btn`, `.seg button`) lún xuống / thu nhỏ nhẹ và đổi nền ngay lúc nhấn (CSS `:active` trong `app.css`). Nút mới phải dùng các lớp này, không tự viết nút không có trạng thái nhấn.
- **Đang xử lý:** việc phải chờ máy chủ thì nút vừa bấm hiện vòng xoay nhỏ trong nút và bị khóa tới khi xong (`A.busyBtn(promise, nút?)` trong `util.js`, lớp `.is-busy`, `aria-busy`), tránh bấm hai lần. Mọi thao tác gửi máy chủ của Hỏi Mentor / Cổng Mentor (`send()` trong `mentorq.js`, trừ các lượt đọc trạng thái) tự gọi; việc chờ máy chủ ở chỗ khác thì gọi `A.busyBtn` ở chỗ đó.
- **Xong:** kết quả hiện bằng bong bóng cạnh chỗ bấm (mục 22), cả khi máy chủ trả lời chậm.

## 24. Bảng thông báo phần Mentor theo trạng thái (17/12/2026, anh: "kiểm logic nội dung hoặc hoạt cảnh của các thông báo đối với status phòng hoặc trạng thái chọn người dùng")
Kiểu: **Bóng** = bong bóng đen neo theo con trỏ (mục 22, tự tắt; tin tự đến có bíp + thông báo của máy khi tab ẩn với Cổng Mentor; từ 17/12/2026 mọi tin trước đây là "Thẻ" đều là Bóng); **Thẻ** = chỉ còn cho tin có nút bấm; **Trong trang** = chữ ngay trong khối liên quan. Mọi chữ sửa ở admin › Hỏi Mentor › Chữ (khóa trong ngoặc). Tên người trong Zoom luôn bỏ mã lượt "(8641)" khi đưa vào chữ báo.

**Cổng Mentor (Điều hành buổi)**

| Trạng thái phòng / người đang chọn | Sự kiện | Báo gì | Kiểu |
|---|---|---|---|
| Đang trực, phòng trống hoặc có lượt | Học viên mới vào hàng chờ | Có học viên mới vào hàng chờ: tên (`sayNew`) | Bóng, bíp |
| Đang gọi học viên | Học viên vào phòng (máy chủ báo `in`) | Học viên đã vào phòng (`sayIn`) | Bóng, bíp |
| Học viên đang trong phòng | Học viên tự bấm Rời phòng, xong lượt | tên đã tự rời phòng, lượt đã kết thúc (`sayEnd`) | Bóng, bíp |
| Học viên vắng lâu | Máy chủ tự kết thúc lượt (`endWhy` gone) | Lượt của tên đã tự kết thúc vì học viên vắng quá lâu (`sayGoneEnd`); thẻ vắng tự đóng | Bóng, bíp |
| Học viên đang trong phòng | Vắng trong Zoom 5 giây (F5, đóng tab, mất mạng) | Chỉ chữ trên thanh "đã rời phòng", đồng hồ dừng; dòng Hôm nay và hồ sơ đổi sang "Đã rời phòng", nền xám trung tính, chấm trên ảnh đại diện thành xám (không còn chấm xanh như đang trực tuyến; anh báo 17/12/2026); **không bíp** (F5 thì app học viên tự vào lại trong khoảng 30 giây) | Trong trang |
| Học viên đang trong phòng | Vắng quá 30 giây, lượt vẫn giữ | **Khối vàng ngay tại thanh lượt** (anh 17/12/2026, thay thẻ nổi): tiêu đề `goneT` "tên vắng hơn 30 giây", dòng phụ `goneS`; nút **Chờ thêm** (`goneWaitBtn`: thu gọn, nền xám, tiêu đề `goneWaitT`) và **Xong lượt** (`sayGoneBtn`: chỉ đóng đúng lượt đó, không mời ai, lưu ghi chú dở); hai nút Xong lượt mời tiếp / tạm nghỉ 30s ở thanh vẫn dùng được. Lượt đóng lúc học viên đang vắng gửi cờ `lost`: app học viên mở lại thấy "lượt gặp sự cố, xếp hàng lại" (thread hàng chờ). Khối ở tới khi học viên vào lại, lượt kết thúc hoặc Kết thúc ca; **F5 trang Mentor vẫn dựng lại đúng** vì trạng thái vắng lấy cả từ máy chủ (`cur.pz` 's', mốc `cur.sGone`), lấy mốc sớm hơn. Zoom của chính Mentor đang nối lại thì giữ nguyên trạng thái vắng | Khối tại chỗ, bíp + thông báo máy khi ở tab khác (`sayGone`) |
| (mọi trạng thái) | Mentor đang gõ ghi chú | Trang vẫn vẽ lại ngay khi người trong Zoom hoặc trạng thái lượt đổi (`mqPresSig`), ô đang gõ giữ nguyên (A.morph). Trước 17/12/2026 trang chờ gõ xong mới vẽ nên kẹt "đã rời phòng" và máy chủ không biết học viên đã vào lại (đồng hồ hai bên lệch) | |
| Đã bật thẻ vắng | Học viên vào lại | Đóng thẻ cảnh báo + tên đã vào lại phòng (`sayBack`), chỉ khi thấy học viên thật trong phòng (không phải còn ở phòng chờ Zoom). Vào lại trước khi có thẻ (F5 nhanh): không báo | Bóng, bíp |
| Học viên đang trong phòng | Mentor bấm Xong lượt | Đã xong lượt của tên (`tDone`) | Bóng |
| Học viên đang trong phòng | Xong lượt, mời tiếp | Đã xong lượt của A, đang mời B (`tDoneNext`) | Bóng |
| Phòng trống / bỏ lượt | Mời người kế tiếp, mời một người | Đã mời tên (`tInvited`) | Bóng |
| Vừa xong lượt (2 phút, chỉ lượt đã vào phòng; khớp theo mã lượt, lượt không có mã mới khớp theo tên) | Học viên đó còn trong Zoom hoặc bị Zoom đẩy về phòng chờ | **Không báo** người lạ; app học viên tự rời, sau 30 giây còn thì app mời ra **đúng người đó theo id Zoom** (không tìm lại theo tên, không bao giờ mời người đang khớp lượt hiện tại), không báo | (không) |
| Bất kỳ | Người không khớp lượt nào (không phải học viên vừa xong; mọi bản trong Zoom khớp lượt hiện tại đều không tính là lạ, vd. học viên F5) vào Zoom | Chú ý: tên không có trong hàng chờ, đang ở phòng chờ Zoom / ở trong phòng (`sayOdd`, `whereHold`, `whereIn`) + khối đỏ trong thẻ Trong Zoom | Bóng cảnh báo, bíp |
| Bất kỳ | Người lạ quá 20 giây liên tục (thôi là người lạ thì đếm lại từ đầu), app tự mời ra | Đã mời tên ra khỏi phòng vì không khớp (`sayKick`) | Bóng cảnh báo |
| Bất kỳ | Mentor bấm Cho vào / Tắt mic / Tắt mic tất cả / Mời ra (Zoom làm xong) | `zAdmitted` / `zMuted` / `zMutedAll` / `zExpelled` | Bóng |
| Bất kỳ | Zoom từ chối các lệnh trên | Chưa cho vào được / Chưa tắt được mic / Chưa mời ra được | Bóng lỗi |
| Học viên đang trong phòng | Xong lượt, tạm nghỉ | Tạm nghỉ … giây, hết giờ app tự mời người kế tiếp (`tBreak`) | Bóng |
| Tạm nghỉ (tự hết giờ) | Hết giờ nghỉ | Hết tạm nghỉ, app đang mời người kế tiếp (`tBreakEnd`) | Bóng, chuông nhẹ |
| Bất kỳ | Bấm một lượt **khác** ở danh sách Hôm nay | Hồ sơ đã đổi sang tên (`hSeeBelow`); có ghi chú sửa dở của người trước thì "Đã lưu ghi chú của A, hồ sơ đã đổi sang B" (`hSavedSee`). Thẻ Hồ sơ nháy nền nhạt một lần; một cột (điện thoại) thì cuộn tới thẻ Hồ sơ trước. Bấm lại đúng dòng đang chọn: không báo | Bóng (đặt theo dòng, không theo con trỏ) + nháy nền |
| Mọi nút gửi máy chủ | Đang chờ trả lời | Vòng xoay trong nút, khóa nút (mục 23) | Trong nút |

Bong bóng luôn bám theo con trỏ chuột tới khi tắt (mục 22), nên không đứng đè lên tên vừa chọn hay đồng hồ gọi.

Còn lại, ngoài bảng (đã có từ trước, giữ nguyên): Kết thúc ca / Mentor mất kết nối lâu thì học viên được đưa về hàng chờ (hộp `backTitle`); lỡ lượt hoặc Mentor bỏ lượt (hộp `skipTitle`); học viên F5 lúc trong phòng tự vào lại (30 giây đầu); Mentor F5 thì không báo lại người đã có trong hàng/đã vào phòng (cố ý); mất mạng: Mentor thấy đèn kết nối, học viên chưa có báo riêng (việc còn làm, docs/04); Mentor bị khóa giữa ca: về màn đăng nhập. Danh sách Trong Zoom vẫn hiện tên kèm mã lượt (cố ý, để Mentor đối chiếu); chữ báo thì bỏ mã.

Hệ thống tự làm thay người dùng (tự kết thúc ca, tự tắt phòng; 18/12/2026): luôn báo trước có nút giữ lại (Vẫn trực), không cắt ngang việc đang làm (đang trong lượt thì chỉ nhắc), và lần quay lại phải nói rõ đã xảy ra gì, lúc nào, vì sao (dòng nền vàng nhạt, không viền). Máy dùng chung: chỉ báo cho đúng người. Thông báo cần người dùng xử lý (có nút) đặt NGAY trong vùng họ đang nhìn (vd khối trong thanh ca trực, như khối học viên vắng), không đặt thẻ ở góc màn hình; thẻ góc chỉ là đường dự phòng khi họ đang ở trang khác (anh 18/12/2026).

Dòng đang chọn ở Hôm nay: chỉ nền nhạt theo màu dấu nhận diện (xanh lá đang trong phòng, xanh dương lượt đã xong), không viền, không vòng focus màu thương hiệu sau khi bấm chuột; đang đi bằng phím Tab thì có vòng focus màu trung tính (`html.kbd`).

**Học viên (Hỏi Mentor)**

| Trạng thái | Sự kiện | Báo gì | Kiểu |
|---|---|---|---|
| Chưa xếp hàng | Gửi câu hỏi / Xếp hàng | Đã gửi (`tSent`) / Đã xếp hàng (`tQueued`) | Bóng |
| Đang chờ | Sửa, thêm ý, rút câu hỏi, đổi phòng | `tEdited`, `tAdded`, `tOff`, `tMoved` | Bóng |
| Đang chờ | Đến lượt | Hộp lớn giữa màn hình + chuông (không phải thông báo nổi). Đã bấm Vào phòng thì thôi mọi nhắc | Hộp |
| Đang vào phòng | Không lấy được vé / Zoom lỗi | `tNoZoom`, `tZoomLink` + Thử lại trong trang | Bóng lỗi |
| Đang vào phòng | Phòng Zoom chưa mở | `tZoomWait` | Bóng cảnh báo |
| Trong phòng | Còn 1 phút | `tWarn`, ở lâu (`toastLongSecs`); đồng hồ lượt cũng chuyển màu cảnh báo | Bóng cảnh báo |
| Bỏ lỡ lượt | Vào muộn được nhận / không nhận | `lateOk` / `lateNo` | Bóng |
| Bất kỳ | Mentor giao bài, để lại lời dặn | `hwNew`, `tipNew` kèm nút Xem | Thẻ thông tin |
| Mở trang | Máy chủ chậm quá 12 giây, mất mạng | `offT`, `offS` + Thử lại, tự hỏi lại. Không bao giờ hiện hàng chờ mẫu thay cho hàng chờ thật (23/12/2026) | Cả thẻ |
| Đang chờ, đang xem phòng | Mất kết nối quá 15 giây | `netOld` ngay trên thẻ phòng | Dòng vàng |
| Bất kỳ | Có câu trả lời mới / câu hỏi quá hẹn | `noteAns` / `noteLate` kèm nút đưa xuống câu hỏi. Phòng Mentor luôn đứng trên câu hỏi cũ, không đảo chỗ theo trạng thái (anh 23/12/2026) | Một dòng trên thẻ phòng |
| Bất kỳ | Máy chủ trả lỗi có chữ | chữ lỗi của máy chủ | Bóng lỗi |

## 25. Tự lưu nháp (17/12/2026, anh: "ghi chú dở sao ko tự lưu luôn", "chọn đường tối ưu")

- **Mọi ô người dùng gõ dài đều tự lưu, không bắt bấm Lưu để khỏi mất.** Hai lớp: (1) nháp trên máy (localStorage) ghi ngay mỗi lần gõ, theo từng mục (khóa có id lượt / id phản hồi), tự xóa sau khi gửi xong hoặc quá 3 ngày; (2) với dữ liệu người khác cần thấy ngay (ghi chú của lượt đang diễn ra) thì tự gửi lên máy chủ sau vài giây ngừng gõ.
- **Vì sao không gửi hết lên máy chủ:** Apps Script chậm, giới hạn lượt gọi; gửi mỗi lần gõ làm chậm cả hàng chờ. Nháp trên máy đủ cho F5, đóng nhầm tab, mất mạng; máy chủ chỉ nhận bản đáng giữ.
- **Không đè bản mới hơn:** nháp ghi kèm "mốc" của bản đã lưu lúc bắt đầu sửa (giờ lưu ghi chú, nội dung + trạng thái phản hồi, mã băm nội dung admin). Mở lại mà mốc khác (đã sửa ở máy khác) thì bỏ nháp.
- **Nói rõ:** khôi phục thì báo một dòng; ô có nháp ghi nhỏ "Nháp đã lưu trên máy này". Không hỏi "Rời khỏi trang?" trừ khi không cất được nháp.
- Đang dùng: Cổng Mentor (ghi chú, bài về nhà, trả lời phản hồi: `mqNdKeep`, `mqAnsGet` trong `next/man/mentor/dieu-hanh/ghi-chu.ts`), trang quản trị (`admStash`), trình soạn (nháp riêng sẵn có).

## 26. Dãy số hoạt động dài: gọn một dòng, trượt theo số đang làm (17/12/2026, anh: "số trang nhiều thì ẩn bớt, bấm gần tới thì hiện tuần tự, ẩn cái đã qua, gọn trên 1 dòng")

- **Khi nào:** dãy ô số đi tuần tự (ô hoạt động trong bài học, phần dài 20–40 hoạt động) không được xuống hai dòng. Thành phần chung: `A.sqFit` (`src/js/util.js`); khung `[data-sqfit]`, ô số `[data-sqi]` (ô đang làm `aria-current="step"`), hai nút "…" `[data-sqmv]`.
- **Cách hiện:** đo bề ngang thật (máy tính, điện thoại, sidebar thu/mở, kéo rộng) rồi chỉ hiện số số vừa MỘT dòng. Số đang làm luôn thấy; còn cách mép 2 số (dãy hẹp: 1 số) thì trượt từng số: hiện số kế, ẩn số đã qua. Ở đầu hoặc cuối dãy chỉ còn một nút "…"; "…" không bao giờ chỉ che đúng một số (hiện thẳng số đó).
- **Nút "…":** lật sang nhóm số trước / sau để xem, có `title` ghi số mục bị che. Vẽ lại trang mà số đang làm không đổi thì giữ chỗ đang xem; số đang làm đổi (hoặc nằm ngoài chỗ đang xem) thì kéo về quanh số đó. Bấm bằng bàn phím không mất ô chọn.
- **Vẫn thấy cả phần:** khi có số bị ẩn, dải màu mảnh `.sq-strip` bên dưới hiện đủ mọi hoạt động (xanh đúng, hồng sai, đỏ đang làm); trình đọc màn hình nghe "Đang hiện hoạt động a–b trong n. Đúng x, sai y, chưa làm z" (chữ `sqShown`, `sqTally` trong Chữ trên app).
- **Thi thử, Luyện tập cũng dùng kiểu này** (anh 30/12/2026: "làm gọn lại danh sách trang, anh nhớ đã có thiết kế dạng này ở bài học"; trước đó hiện đủ mọi số, hai dòng). Thành phần chung `ThanhGhim` (`next/man/nen/thanh-ghim.tsx`): một thẻ gồm hàng phần thi (tên, số câu đã làm) và một dòng số câu của phần đang mở, số viền đậm là câu đang đọc, tự đổi khi cuộn (`A.rl.soi`). Việc soát bài trước khi nộp vẫn còn: nút "Đã làm 11/50" mở bảng đủ mọi phần, mọi câu, bấm số là tới câu đó; phần có câu đánh dấu mang chấm vàng.
- Điện thoại, màn thấp: hàng phần thi gộp vào nút tên phần, thanh chỉ còn một hàng: tên phần (số câu đã làm nằm trong bảng mở ra), rồi các số quanh câu đang đọc. Câu đánh dấu mang chấm vàng, không đổi viền, để viền đậm chỉ có một nghĩa là câu đang đọc.
- **Không áp dụng:** danh sách hoạt động trong trình soạn là danh sách dọc, không phải dãy số.

## 27. Làm lại là luyện thêm; học viên chọn giữ hay thay kết quả (17/12/2026, anh: "làm lại cho vui thôi, làm xong hỏi học viên có muốn thay kết quả lần trước không")

- **Làm lại không đụng kết quả cũ:** bấm làm lại (cả phần, cả đề, cả bài) thì kết quả đang có vẫn là kết quả ghi nhận cho tiến độ, mở khóa, danh hiệu trong suốt lượt làm lại. Bài học cất kết quả cũ ở `ps.top`; mọi chỗ đọc kết quả phần dùng `A.bestRes(ps)` (util.js, trả `ps.top` khi đang làm lại), không đọc thẳng `ps.res`.
- **Làm xong thì hỏi, không tự quyết:** hết lượt mới, màn kết quả đặt hai điểm cạnh nhau ("Lần trước 7/7", "Lần này 5/7") và hai nút "Giữ kết quả cũ" / "Dùng kết quả mới", áp cho cả khi lần mới tốt hơn lẫn kém hơn. Nút chính là kết quả tốt hơn (bằng nhau thì giữ cũ). Chưa chọn thì vẫn hiện câu hỏi mỗi lần quay lại màn đó; các nút khác (làm lại câu sai, sang phần sau) chỉ hiện sau khi chọn. Chỉ hỏi khi lượt mới đã làm HẾT mọi hoạt động (bấm Tiếp bỏ qua hay Ôn câu sai từ sổ có thể tới màn cuối khi còn sót): còn sót thì mời "Làm tiếp" hoặc "Bỏ lượt làm lại, giữ kết quả cũ", không cho một lượt dở thay kết quả đầy đủ. Lần trước đạt mốc mà lần này chưa thì nói rõ dùng kết quả mới sẽ làm phần sau hiện là chưa đạt mốc. Trong lúc chưa chọn, màn cuối không khen chê, không trao danh hiệu (chưa biết ghi nhận lần nào); giữ kết quả cũ thì trả lại cả combo của lần cũ.
- **Nói rõ khi bấm làm lại:** hộp thoại chung `A.dialog` nói kết quả hiện tại vẫn được giữ và làm xong sẽ được chọn; không thêm thông báo nhắc lại ngay sau hộp (lặp ý, che màn). Luôn có lối bỏ lượt làm lại (màn còn sót). Làm lại khi đang làm lại dở: lượt dở bị bỏ, kết quả ghi nhận không đổi.
- **Nút X là thoát, không bao giờ là xóa:** dấu X trên thẻ, khung làm bài nghĩa là đóng/thoát và giữ kết quả. Hành động làm lại dùng chữ rõ ("Làm lại cả phần") ở màn kết quả, không đặt sau một icon.
- **Nói thật ở mọi chỗ hiện kết quả:** đang làm lại thì mục lục ghi "Đang làm lại · kết quả cũ 7/7", không để hai con số mâu thuẫn mà không giải thích.
- **Đổi cách lưu thì chuyển dữ liệu cũ:** dữ liệu theo cách trước (tự giữ điểm cao nhất, `ps.top` không có cờ `rsV`) được `A.rsMig` chuyển: đã làm xong thì giữ lần tốt hơn, đang dở thì thành lượt làm lại theo cách mới. Không để học viên cũ tụt điểm hay bị khóa lại vì đổi cách tính.
- **Đã rà:** Luyện tập, Thi thử (mỗi lần nộp là một dòng lịch sử riêng, làm lại không xóa lần trước), Module khác, Chép chính tả (làm lại chỉ là lượt mới trong trang, kết quả cũ đã lưu riêng).

## 28. Viền đỏ nháy cho lời nhắc cần làm theo (17/12/2026, anh: "chỗ này nên nháy viền đỏ cho học viên biết")

- **Ngoại lệ có chủ ý của mục 11 (không viền màu):** viền đỏ nháy CHỈ dùng cho lời nhắc học viên phải làm theo ngay mà dễ lướt qua (vd. lời dặn "để nguyên trang, bật loa" khi đã xếp hàng gặp Mentor, `.mq-mw-tip`). Không dùng để phân biệt trạng thái, không dùng viền đỏ đứng yên.
- **Cách nháy:** viền trong 2px (`box-shadow inset`, không đổi kích thước khối), chậm 1,5 giây mỗi nhịp, 4 nhịp rồi thôi; quay lại tab thì nháy lại một lượt. Bật giảm chuyển động (`prefers-reduced-motion`) thì không nháy.
- **Khối phải đứng yên giữa các lần vẽ lại:** vẽ lại bằng `A.morph` (chỉ sửa chỗ đổi). Thay cả khối bằng `innerHTML` mỗi giây sẽ làm hiệu ứng chạy lại liên tục (lỗi gặp ở thẻ phòng Hỏi Mentor).

## 29. Khung nổi: đổi cỡ ở góc, cạnh; số đỏ trên menu (17/12/2026, anh: "thường người ta chỉ cần để ở góc hoặc cạnh của video", "kiểm lại con số 2 này")

- **Khung nổi (video, cửa sổ nhỏ) làm như cửa sổ quen thuộc:** kéo thanh trên để dời, kéo góc hoặc cạnh để đổi cỡ (con trỏ đổi hình), điện thoại chụm hai ngón. Không làm nút "Di chuyển", "Đổi cỡ" bắt bấm rồi kéo. Tay nắm phải đè lên trên nội dung nhúng (Zoom) để không bị nuốt thao tác.
- **Khung nổi không được che nội dung cuối trang:** chừa chỗ dưới vùng nội dung bằng đúng chiều cao khung; không đệm vào `body` (menu dính theo khung trang sẽ hụt).
- **Số đỏ trên menu:** đếm từ CÙNG nguồn dữ liệu với trang nó dẫn tới (không đọc bản lưu thử trên máy), tự cập nhật ở mọi trang, rê chuột thấy số đó gồm những gì. Một số gộp hai loại thì chú thích phải tách từng loại.

## 30. Nội dung mới không giành chỗ của người dùng; thứ tự cột theo việc đang diễn ra (17/12/2026, anh: "chỗ hôm nay phải là phòng chờ…", duyệt cột công cụ trong phòng)

- Khi có nội dung mới (tài liệu Mentor gửi, tin nhắn…) mà người dùng đang gõ hoặc đang xem thẻ khác: chỉ chấm báo, không tự chuyển thẻ, không gỡ ô đang gõ. Chỉ tự chuyển khi người dùng không thao tác gì.
- Thông báo đã hiện ngay trong vùng đang nhìn (cột công cụ trong phòng) thì không bật thêm thông báo nổi dẫn ra khỏi trang; vùng đó không hiện (F5, lỗi) thì phải báo bằng thông báo nổi.
- Cột bên phải ưu tiên việc đang diễn ra: đang có lượt hoặc người chờ thì là Hàng chờ (người đang gặp đứng đầu), hết người mới là Hôm nay. Không hiện số "0" cạnh một danh sách đang có dòng.
- Tự đóng một thứ người dùng không mở (phòng tự mở) thì báo một dòng vì sao, và nói khi nào nó tự mở lại.
- Màn chờ tải phải giống màn sắp tới (đã đăng nhập thì là khung cổng có vòng quay), không chớp một thẻ khác rồi mới đổi. Mọi đồng hồ cùng một lượt lấy chung một mốc máy chủ và cùng cách làm tròn; không đếm trước rồi sửa lùi.
- Nút của phần nhúng bên thứ ba (Zoom) mở popup mà khung app che mất, hoặc có thể lộ thông tin phòng: ẩn đi, không để người dùng bấm vào chỗ hỏng.

## 31. Lộ trình nhiều bước vẽ thành một khối liền, không xếp thẻ to rời nhau (17/12/2026, anh: phác thảo đầu "xấu quá, rời rạc, lủng củng")

- Nội dung có thứ tự (lộ trình khóa, các bước) đặt trong **một khối**: các mục nối bằng một đường (ray ngang trên máy tính, dọc trên điện thoại), mỗi mục gọn vài dòng chữ cùng nhịp (nhãn nhỏ · tên · số liệu · đầu ra · hành động). Không ghép thẻ khóa đầy đủ (bìa, mô tả dài) vào sơ đồ: thẻ to làm đứt mạch đọc.
- Nhánh phụ (đường nhanh, phương án thay thế) treo **ngay dưới** mục nó thay, có nhãn chữ nói rõ quan hệ ("Hoặc đi nhanh"); không đặt thành hàng riêng xa mục chính.
- Trạng thái trên đường: chấm số khi chưa có, chấm nền xanh nhạt khi đã có, dấu tích chỉ khi đã xong 100% (dấu tích cho khóa mới học 12% dễ hiểu nhầm là đã xong). Hết hạn: chấm và chữ đỏ, nút Gia hạn.
- Không mời mua thứ người dùng không cần nữa (đã có khóa mà khóa cấp tốc thay thế), lời khuyên "bắt đầu từ đâu" chỉ cho người chưa có gì trong lộ trình đó; nhãn Gợi ý chỉ một chỗ trong khối.
- Hành động chung cho cả lộ trình (Trọn bộ) đặt ở chân khối, nền nhạt màu nhấn, là điểm nhấn duy nhất của khối.
- Trước khi gửi phác thảo giao diện mới: đưa 2–3 phương án chụp thật, có người duyệt độc lập chấm, rồi mới gửi anh chọn.

- **Bổ sung (17/12/2026 chiều):** khi bày nhiều con đường tới cùng một đầu ra, mỗi đường phải nói *khác nhau ở đâu* bằng cùng một kiểu dòng (Cách học: có học nền không, tự học, thi thử, chấm bài; số tuần; giá), đặt cùng chỗ trong mọi thẻ; không mời đường đi qua khóa thấp hơn chỗ học viên đã tới, không mời Trọn bộ khi phần còn lại chỉ một khóa.

## 32. "Bài học" là bài học của khóa; số phút trên app luôn ghi "trên app" (18/12/2026, anh hỏi phương án tốt nhất khi "Mỗi bài 2 giờ" nằm cạnh "55 phút")
- "Bài học N" giữ nguyên là bài học thứ N của khóa (khớp số bài trong chính sách sale, vd B1 27 bài), không đổi tên, không đổi URL.
- Khóa tính cố định thời lượng bài học (trường `mins` của khóa, vd 2 giờ): chỗ nào ghi số phút của bài trên app thì kèm nhãn `UI_TEXT.appPart` ("trên app"): danh sách bài học trong bài học, việc "Học Bài học N" ở Lộ trình. Trang chủ dùng `UI_TEXT.heroNoteFixed` ("Mỗi bài 2 giờ theo khóa; phần học trên app khoảng 55 phút..."). Thẻ bài học ở trang khóa không ghi số phút (mục 19, `fixedMins`).
- Khóa tự học (không có `mins`, vd APTIS): số phút là thời lượng cả bài học, không cần nhãn.
- Web giới thiệu không dùng khẩu hiệu "mỗi ngày một bài" (VSTEP học 3 bài/tuần theo chính sách); nói "học đều theo lộ trình".

## 33. Đã mua thì đổi trạng thái, không ẩn (anh 18/12/2026)

Trang danh mục (khóa học, gói, module...) luôn hiện đủ mục cho người đã mua; mục đã mua đổi trạng thái (Đã sở hữu, tiến độ, Vào học / Gia hạn), không ẩn hay thu gọn thành một dòng. Bớt lặp bằng cách bỏ nút trùng (một chỗ có nút, chỗ khác ghi "Giống…"), không bằng cách giấu mục.

## 34. Khách (chưa đăng nhập) là một loại học viên; trang chủ khách không bao giờ trống (18/12/2026, anh: "chưa đăng nhập thì chỉ thấy trang mua gói, học thử, muốn mua phải tạo tài khoản")
- Khách thấy bé nổi (22/12/2026) vì bé là trợ lý trả lời được cả khách. **Trợ lý tự động phải nói rõ là tự động, chỉ trả lời điều chắc; hiểu một phần thì đưa câu để chọn; luôn có đường tới người thật.**
- Khi soát "giao diện hợp từng loại học viên", thêm vai **khách**: không hiện chỉ số cá nhân (chuỗi ngày, Tiến độ), không hiện nút vô nghĩa (Sổ câu sai, Mở khóa toàn bộ), lời bé không nhắc "bài đang dở".
- Khách đi một đường, mua ở một chỗ: menu khách chỉ Trang chủ, Luyện tập, Thi thử; so sánh khóa, module, giá đều nằm ở Trang chủ (không thêm tab danh mục cho khách).
- Trang đầu của khách phải có ngay nút học thử và giá, kể cả khi khách chưa chọn gì (chọn sẵn theo link hoặc khóa chính), không để người lướt gặp một câu hỏi và khoảng trống.
- Ổ khóa cho khách (anh 18/12/2026: "không cần thì ẩn; cần cho thấy quy mô thì chỉ mở 1-2 chỗ, còn lại ổ khóa"): mỗi trang chỉ mở 1-2 chỗ; thứ khách không dùng được (nút của tài khoản, sổ, bộ đếm, phản ánh) thì ẩn hẳn; mục để thấy quy mô dùng MỘT kiểu ổ khóa chung (`A.guestLockLine` trong login.js): giữ khung thẻ, bỏ nút, một dòng xám có ổ khóa, bấm cả thẻ; mỗi nhóm tối đa 2 mục khóa rồi gộp "+N nữa". Không tạo kiểu khóa riêng từng trang. Trang cần tài khoản: một thẻ giải thích vì sao cần (không nói kỹ thuật) + Tạo tài khoản (chính) / Đăng nhập (phụ).
- Nút cuối thanh toán dài (vd "Đăng nhập để thanh toán") được xuống dòng, không che số tiền.

- **Thẻ bán khóa không được hời hợt** (anh 18/12/2026): thẻ nào có nút mua phải trả lời đủ năm câu người mua hỏi, đọc lướt từ trên xuống: học xong được gì (đầu ra), bao lâu (số bài, giờ, tuần), ai nên chọn, học thế nào / học gì, giá và hạn. Lấy từ dữ liệu khóa, không viết riêng. So giá phải so cùng điều kiện (không so Trọn bộ 12 tháng chung với khóa lẻ 12 tháng mỗi khóa để thổi số tiết kiệm). Khóa không thuộc gói nào thì không nhắc gói đó trên thẻ (`A.planPrice` chỉ ghi "hoặc Trọn bộ" cho khóa trong lộ trình).
- **Cho thử thật trước khi kể** (anh 18/12/2026: "Trang chủ khách quan trọng, khối Module chưa đẹp, cơ chế trải nghiệm chưa đủ tốt"): chỗ giới thiệu một tính năng cho người chưa mua phải cho thao tác được ngay (khung thử nhỏ bằng dữ liệu thật, `gtry.js`), không chỉ là dòng mô tả kèm nút. Khung thử giữ một điểm nhấn: nút chính của vùng vẫn là học thử; khung thử dùng nút viền. Thử xong thì ghi nhận tại chỗ (nhãn "Bạn đã thử") và chỉ mời tạo tài khoản khi khách đã thử vài thứ, không chặn từ đầu, không đếm chỉ tiêu kiểu "0/6".
- **Mỗi lần đổi chỗ bán, soát đủ 3 nhóm**: khách, tài khoản chưa mua, người đã mua (chỉ VSTEP, chỉ APTIS, cả hai, hết hạn). Một chỗ sửa cho khách thường cũng thiếu ở tài khoản chưa mua (vd ổ khóa bài học, kỳ thi mở sẵn ở Luyện tập).
- **Không bán thứ người mua chưa dùng được; thứ thuộc khóa thì theo hạn khóa** (anh 18/12/2026; riêng module từ 30/12/2026 mở hết, không bán): đề luyện, thi thử là một phần của khóa nên hết hạn thì khóa theo (vẫn giữ và mở lại phần đã làm). Mỗi khi thêm sản phẩm hay quyền mới: hỏi "người mua lúc này có dùng được ngay không", "hết hạn thì cái gì còn, cái gì khóa", rồi soát mọi lối vào (danh sách, link thẳng, Kế hoạch, Luyện nhanh, thẻ ở Trang chủ, giỏ, thanh toán) cho cùng một luật.

## 35. Nền sau bé để trơn, không rải họa tiết (30/12/2026, thay cách làm 18/12)
Anh 30/12: "bỏ phông nền dâu tây phía sau cho tao". Trước đó (18/12) app rải hạt dâu, lát cam, tim quanh bé; nay bỏ hẳn cho cả ba bé, ở app và web giới thiệu. Đừng thêm lại.
- Khối có bé: nền chuyển màu nhạt theo màu bé, không hình lặp phía sau. Muốn sinh động thì dùng bé, lời bé, ảnh app thật.
- Còn giữ: chấm, sọc, ô lưới nhạt phân biệt VSTEP, APTIS, TOEIC ở thẻ khóa khi có từ hai kỳ thi (`--exm`), sọc báo trạng thái trong thanh dữ liệu, ảnh bìa khóa. Các hình lặp này đặt ở vùng không có chữ, nút; vật nằm trên phải có nền đặc.
- Kiểm: `scripts/lop-chung-test.js` báo nếu `--bdm` quay lại `app.css`.

## 36. Gợi ý, mẹo phải đọc được khi xem lướt (22/12/2026, họp 21/12: "gợi ý quá mờ nhạt")
- Chữ gợi ý, mẹo dành cho học viên: từ 15px, màu `--ink` hoặc `--ink2`, không dùng `--mute`, không viết hoa cả dòng. Bóng đèn `icon.bulb` màu `--amb`.
- Dòng gợi ý dẫn tới một việc nên làm (`.wk-hint`: Nên luyện thêm) có nền nhạt `--ambT`, không viền. Ghi chú đi kèm trong thẻ (`.pl-miss`, `.tm-tips`, `.nt-tips`, `.qx-tip`) chỉ đổi cỡ, màu chữ, không thêm nền để mỗi vùng còn một điểm nhấn.
- Nút dấu hỏi xem cách làm (`.hint-q`) 32px, nền màu nhấn nhạt. CSS: khối "Gợi ý, mẹo dễ thấy hơn" cuối `app.css`.

## 37. Mục lọc không nằm khuất ngoài màn; đề luyện khác đề thi thử (22/12/2026, anh: "đề luyện khác đề thi thử nhé em")
- Hàng lọc có trên 5 mục thì trên điện thoại xuống dòng cho thấy hết, không để mục cuối trượt khuất bên phải.
- Đề luyện: không bấm giờ (hoặc tự chọn), xem đáp án ngay, làm lại thoải mái, không lấy câu của đề thi thử. Chỗ nào dễ nhầm thì nói rõ ngay trên thẻ ("không bấm giờ") và chỉ đường sang Thi thử.
- Thời lượng chỉ để ước lượng thì ghi "khoảng 35 phút"; "35 phút" trơn là giới hạn giờ.
- Màn nhiều bước bên trong một trang: nút Quay lại của trình duyệt về bước trước, tải lại trang ở nguyên bước đang làm (`history.state`, `next/man/luyen-tap/mayTongHop.ts`).
- Phần Viết, Nói để trống không được gắn nhãn như đã làm; bài mẫu xem lại được sau khi xong mà không phải làm lại.
- Màn viết trên điện thoại một cột , chuyển qua lại giữa Đề bài và Bài viết (mục 70), không ép hai cột.

## 38. Tên khóa con và mục tiêu (anh chốt 22/12/2026)

- Khóa con gọi là **chặng**, theo đầu vào - đầu ra: "VSTEP chặng A2-B1", "TOEIC chặng 250-450". Luôn lấy qua `A.courseName`. Ba tốc độ gọi là Bình thường, Nhanh, Cấp tốc (23/12/2026). Không dùng Fast Track, nhịp nhanh, Pre-VSTEP, Trọn bộ, Khóa lẻ trên màn hình học viên (đơn cũ giữ tên cũ).
- Danh sách xếp theo **đầu ra**, chặng đang học rồi mục tiêu của học viên lên đầu.
- Điều học viên đã trả lời (mục tiêu, ngày thi, giờ học) phải đi theo mọi trang, không hỏi lại; giá trị app điền sẵn không được tính là học viên chọn.
- Số liệu, lối vào của phần kỳ thi chưa có đề thì ẩn, không để ô trống "—".

## 39. Việc hay cần của một trang nằm ở thẻ đầu trang (anh 22/12/2026: "làm gì mà đăng xuất để tận bên dưới cùng")
- Thẻ đầu trang còn trống bên phải thì đặt hành động của trang ở đó (vd Hồ sơ: Cập nhật thông tin, Đăng xuất), không để học viên cuộn hết trang mới thấy. Điện thoại: xuống một hàng ngay dưới tên.
- Một nút phụ (`b-o`) và một nút chữ nhẹ hơn (`b-link`); riêng Đăng xuất là chữ đỏ `--redI` ở mọi nơi (Hồ sơ, admin, Cổng Mentor; anh 22/12/2026). Việc không khôi phục được (xóa tiến độ, xóa tài khoản) vẫn để cuối trang.
- Nút trên thanh admin phải có icon: điện thoại giấu chữ, thiếu icon là thành ô trống.

## 40. Việc cần làm ở đầu, bỏ bớt trước khi thêm (22/12/2026, anh: "UX tệ nha, kiểm toàn diện"; "mọi thứ phải thực sự dễ dùng, đừng làm phức tạp hóa, mà phải đẹp")

- **Kiểm theo việc, không theo trang.** Mỗi trang trả lời được: người vào đây muốn làm gì, việc đó có ở màn đầu trên điện thoại không, mất mấy lần bấm. Học viên: học tiếp, xem hạn, đổi mật khẩu, đăng xuất, hỏi người. Nhân viên: đơn chờ, yêu cầu mới.
- **Bỏ bớt trước khi thêm.** Sửa một màn thì sau khi sửa màn đó ít thứ hơn hoặc ít bước hơn. Hai khối nói cùng một ý thì giữ một. Muốn thêm khối mới thì chỉ ra khối nào được bỏ hay gập.
- **Mục ít dùng thì gập một dòng**, giữ tên rõ ràng (`.pf-sec`, `.hb-row`, `<details>`), không trải hết ra trang.
- **Danh sách dài mở đúng chỗ đang làm**, phần còn lại sau nút "Xem đủ" (danh sách bài học, module đã mua).
- **Bài đã nộp luôn xem lại được** (đáp án, giải thích, bài viết), kể cả hôm sau: `A.lastResult`, `…/ket-qua`. Thoát giữa chừng không mất câu đã làm (`L.dr`, `drFlush`).
- **Một thứ một chỗ vào, các chỗ liên quan nối nhau:** ba sổ câu sai chung một hàng thẻ (`A.wrongTabs`); mọi bài thầy giao gom ở `#/bai-giao`.
- **Lựa chọn đi theo người học:** chọn VSTEP hay APTIS ở một trang thì trang khác giữ (`A.pickExam`).
- **Không có trang cụt:** link sai, link của tài khoản khác, chưa đăng nhập đều nói vì sao và có nút đi tiếp (`A.views.notFound`, `GUEST_WALL`).
- **Thanh dưới điện thoại tối đa 6 mục**, mục cuối là "Thêm" chứa đủ các khu còn lại; trên thanh trên cùng có nút Hướng dẫn (xem hướng dẫn, hỏi bé) và nút Liên hệ (mục 73).
- Kiểm tự động: `scripts/ux-test.js`.

## 41. Trang vào bằng link, bằng mã: tính đủ người mở trước khi vẽ (22/12/2026, anh: "lỡ họ chưa đăng nhập thì sao????")

- Liệt kê người mở trước: khách, có tài khoản nhưng chưa đăng nhập, đang đăng nhập, đang có gói, tài khoản mẫu, vào nhầm trang, mã sai / hết hạn / đã dùng. Mỗi tình huống một màn, một nút chính, nói rõ bước tiếp theo.
- Bắt đăng nhập giữa chừng thì xong phải quay lại đúng chỗ, không mất thứ vừa nhập. Nút Quay lại khi hộp đang mở chỉ đóng hộp.
- Màn đăng nhập, tạo tài khoản của app và trang quản trị không ghi tài khoản, mật khẩu thử, không có nút bấm vào thử (anh 29/12/2026). Nút điền thử chỉ còn ở form nhập mã tài trợ (`A.demoFill`, có công tắc tắt) và dòng mã dùng thử của Cổng Mentor (tắt ở admin).
- **Màn nhập mã, đăng nhập chỉ có đúng cái form** (anh 22/12/2026: "đăng nhập chắc chỉ cần hiện đúng cái form thôi nhỉ"): logo, tên trang, một dòng, ô nhập, nút tô đậm, dữ liệu thử, một dòng liên hệ, trong một thẻ giữa màn hình (`bare: true`, `.one-card`, `.mp-login-card`). Không menu, không khối các bước, không thẻ tiêu đề riêng.
- Việc nhiều bước có khối các bước theo tiến độ thật, bấm được, xong thì tự thu gọn. Không thêm chữ giải thích khi nút đã nói đủ.

## 42. Màn hai cột: hai bên luôn đi cùng nhau (22/12/2026, anh: "bên trái lệch bên phải", "tick dính bên trái khi kéo")
- Cột đề bài (bài đọc, bài nghe, hình, lý thuyết) dính theo khi cuộn, cao tối đa gần một màn; bài dài thì cuộn riêng bên trong. Cột ngắn cũng dính, cao vừa nội dung.
- Thanh số câu luôn đứng yên khi cuộn, kể cả trên điện thoại (anh 30/12/2026: "kéo xuống không bị mất"). Thi thử: nằm trên cả hai cột, hai cột bắt đầu cùng một mép dưới thanh. Luyện tập bài Đọc: nằm trên cột câu hỏi. Khối đứng yên khác trong màn (bài đọc, thẻ Bài đọc / Câu hỏi, ô tự phát) đặt theo `--rl-top` + `--ghim`, không viết cứng số px. Tất cả phần đứng yên cộng lại không quá 1/3 màn (máy rộng 320: 36%). Kiểm: `scripts/ghim-test.js`.
- Bấm "Đoạn 3" thì chỉ cột trái cuộn tới và sáng đoạn đó, cột phải đứng yên.
- Màn hẹp (một cột): hai thẻ "Bài đọc" / "Câu hỏi" dính trên đầu, mỗi thẻ nhớ chỗ đang xem để quay lại đúng câu.
- Dùng khung có sẵn: `.q-body.has-side` (bài học), `.exam` + `.dinh-tren.rl-col-p` + `.rl-col-q` (Luyện tập, Thi thử). Không đặt `overflow:hidden` ở thẻ bọc ngoài vì sẽ mất dính. Kiểm: `node scripts/ux-test.js`.

**Khối đứng yên cao hơn màn hình** (anh 22/12/2026: "lỡ nội dung vượt quá chiều cao màn hình thì sao, người dùng đọc hết được không"):
- Khối nào đứng yên khi cuộn thì hoặc tự cuộn bên trong (cao tối đa phần màn còn thấy), hoặc trượt tới lộ đáy rồi mới dính. Không có cách thứ ba.
- Còn nội dung bên dưới thì đáy mờ dần, bài đọc và hộp thoại có dòng "Xem tiếp bên dưới" (bấm được); tới cuối thì mất. Dấu báo phải nằm trong màn ngay từ lúc mở bài.
- **Thanh cuộn** (anh 28/12/2026: "đồng bộ lại"): một kiểu mảnh, màu đỏ cho mọi khung cuộn ngang, dọc ở app, admin, Cổng Mentor, cùng quy tắc với web. Quy tắc chung nằm một chỗ trong `app.css` (tìm "Thanh cuộn: MỘT kiểu"); không đặt kiểu riêng từng khung, không viết `scrollbar-width:thin`. `lop-chung-test.js` chặn.
- **Bảng, hàng trượt ngang** (anh 28/12/2026, bảng từ vựng bị cắt cột cuối): bảng còn cột bên nào thì mép bên đó đổ bóng ánh đỏ, bảng vừa hiện trên màn thì mũi tên nhỏ ở mép phải nhún 3 nhịp rồi trượt khuất (mỗi bảng một lần, chỉ là hiệu ứng, không bấm); hàng thẻ, hàng nút thì mép mờ dần; trượt tới cuối thì mất. Dùng chung `data-ng` của `cuon.js`; khung trượt ngang mới thì thêm vào `A.NGANG`, không tự vẽ kiểu khác. `ngat-dong-test.js` báo chỗ sót.
- Trang vẽ lại (chọn đáp án, đánh dấu) phải giữ đúng chỗ đang đọc.
- Bấm số câu thì đầu câu nằm ngay dưới thanh đang dính; dưới thanh dính có dải mờ, chữ không bị cắt ngang.
- Hàng tab đổi cả nội dung trang (kho đề ở Luyện tập, Thi thử) đứng yên dưới thanh đầu trang (anh 28/12/2026). Trang mới có hàng tab kiểu này thì dùng lại khung `.pr-khod`. Màn thấp (điện thoại xoay ngang) thì thanh đầu trang trượt đi, chỉ còn hàng tab đứng yên. Hàng lọc bên trong một tab không đứng yên, để màn điện thoại còn chỗ cho danh sách.
- Thanh dính đáy đặt theo `--tabh` (menu dưới chỉ có trên điện thoại đứng), không viết cứng 76px; chừa chỗ cho bé nổi ở góc phải.
- Khung cuộn mới thì thêm vào `A.CUON`, cột đứng yên mới thì thêm vào `A.TREO` (`src/js/cuon.js`). `scripts/cuon-test.js` tự soát 28 màn ở 7 cỡ màn hình và mọi mục admin.

## 43. Chỉ báo "đã gửi" khi thật sự có người nhận (22/12/2026)
- Chưa có máy chủ nhận thì ghi "đã lưu" và đưa ngay cách gửi thật (nhắn Zalo kèm sẵn nội dung, `A.zaloGo`). Không gửi kèm số CCCD, ảnh giấy tờ.
- Bài đang làm không bấm giờ thì tự lưu, thẻ đề ghi "Đang làm n/N" và nút "Làm tiếp"; không hỏi khi thoát.
- Biểu mẫu báo lỗi thì đưa con trỏ tới ô sai đầu tiên. Đã biết tên, số điện thoại, kỳ thi thì điền sẵn.
- Tài khoản thử ghi trong khung đăng nhập là nút bấm là vào.

## 44. Nút mang theo điều đang nói, mở xong thì báo (22/12/2026, anh: "bấm xem học phí toeic mà nhảy vstep à")

- Nút dẫn sang trang khác phải mang theo kỳ thi, đầu ra, chặng đang nói tới, và nhãn nút ghi rõ ("Xem học phí TOEIC"). Trang đích đang mở sẵn ở kỳ thi khác thì phải đổi theo.
- Chưa biết kỳ thi thì hỏi lại. Kỳ thi app đặt sẵn không phải là lựa chọn của người dùng.
- Trợ lý làm giúp việc gì thì nói một câu đã làm gì, chỉ nói khi việc đã xong thật; chưa được thì nói thật và chỉ cách làm tiếp.
- Con số dự kiến (số bài) không nói như số đang có: "dự kiến 20 bài, đang mở dần (hiện có 3 bài)".

## 45. Luôn nền sáng (anh 22/12/2026: "mặc định nền sáng toàn bộ, ko có dùng nền tối")
- App, admin, Cổng Mentor, web giới thiệu, landing không theo chế độ tối của máy, không có nút chọn nền tối. Không viết lại `[data-theme=dark]` hay `prefers-color-scheme`.
- Trang HTML mới phải có `<meta name="color-scheme" content="only light">`, `<meta name="darkreader-lock">`, `theme-color` màu sáng; CSS gốc có `color-scheme:only light` (ô nhập, thanh cuộn cũng sáng, trình duyệt không tự làm tối).
- Vùng tối có chủ ý (khung video, khung gọi Zoom, lớp phủ sau hộp thoại, chân trang web) thì giữ.
- Kiểm: `scripts/sang-test.js` (smoke gọi sẵn), máy giả lập chế độ tối.

## 46. Màn mở đầu của khách phải có giá trị ngay và tạo ấn tượng (22/12/2026, anh: "app lúc chưa đăng nhập cần phải tạo được ấn tượng"; rồi chê bản làm thử một câu: "nhảm nhí, còn gì khác có giá trị cho khách lần đầu vào ko???")

- Người mới vào cần biết ngay: mình cần học gì, mất bao lâu, tốn bao nhiêu. Màn đầu hiện sẵn một lộ trình (không phải biểu mẫu trống): chọn kỳ thi, mức cần đạt, mức đang có là các chặng, số tuần, học phí đổi ngay, cùng nguồn số với Tư vấn.
- Không dùng câu đố, câu hỏi làm thử làm màn đầu: khách chưa thấy được lợi ích gì cho mình.
- Bé đồng hành là nhân vật chính, nói lộ trình bằng giọng của mình. Đổi bé thì cả màn đổi màu và giọng.
- Một nút chính (Học thử Bài 1 chặng đầu). Nút xóa, làm lại ("Làm lại từ đầu") không đặt ở màn đầu. Khách quay lại có nút Xem tiếp lộ trình.
- Không đặt lối sang Học thử ở trang chủ khách, trang chặng, kết quả tư vấn (mục 89).
- **Chọn trước, kết quả sau** (anh 22/12/2026: "chọn thường ở trên, tổng kết thường ở dưới, nhưng vừa vô lại thấy 7 Tuần???"): mọi chỗ tính cho riêng người dùng (màn đầu khách, Tư vấn, Chọn lộ trình của web) xếp lựa chọn ở trên, kết quả ở dưới, nút sau cùng. Người mới vào chưa chọn thì KHÔNG hiện số tuần, học phí, mức gợi ý như thể của họ; chỉ hiện một dòng chờ ("Chọn xong là thấy..."). Câu sau hiện khi câu trước đã chọn. Giá trị app tự đặt (vd giờ học mỗi ngày) phải đổi được ngay tại chỗ và ghi rõ là mức gợi ý.
- **Lựa chọn quyết định nội dung không nằm ở góc** (anh 22/12/2026: "cẩn thận để ở góc người ta ko thấy"): lựa chọn đổi cả nội dung bên dưới (kỳ thi, khóa) đặt trong luồng đọc chính, bên trái, ngay trên phần nó quyết định, có nhãn ("Bạn thi gì?"); không đặt ở góc phải đầu trang hay đầu khối. Lối phụ cùng ý ("Chưa biết cần mấy tháng?") đặt sát chỗ chọn, một chỗ, không lặp ở cột bên.
- Điện thoại: chọn xong câu cuối thì đưa kết quả vào tầm mắt (cuộn tới), câu ở trên không xê dịch.
- Các số trên thẻ (chặng, số tuần, số tháng học phí) phải khớp nhau, khớp lời bé và khớp Tư vấn cùng đầu vào: số tuần dùng `R.ownW`, số tháng `R.needMonths` (so-thang-test kiểm).
- Bài kiểm 5 giây: người chưa biết app xem màn đầu 5 giây phải nói được "app luyện thi, cho mình biết cần học mấy tuần, bao nhiêu tiền, có bé đi cùng".


## 47. Số tháng là kết quả tư vấn, không thúc mua dài (anh 22/12/2026: "ko có cần khuyến khích mua nhiều làm gì, vì mình tư vấn cá nhân hoá")
- Chỗ chọn số tháng (Tư vấn đạt mục tiêu, Học phí khách, Trang chủ khách, Mua thêm, Thanh toán, web giới thiệu) không có nhãn "tiết kiệm %", ngôi sao "Nên chọn", giá gạch do mua dài, câu "mua càng nhiều càng rẻ". Giá gạch chỉ dùng cho Early bird (có nhãn Early bird).
- **Ngoại lệ anh chốt 31/12/2026: GIỮ dấu ★ "Mốc giảm sâu" dưới thanh số tháng, số ngày** (theo bảng của sale). Số tháng đặt sẵn vẫn theo lời khuyên, không vì ★; không thêm câu giục, nhãn % nào khác.
- Thanh trượt đặt sẵn ở số tháng gợi ý theo lộ trình của học viên (`A.moNeed`). Dưới thanh trượt luôn có tổng tiền, giá mỗi tháng, và một câu so với lộ trình (`A.moFit`): vừa, thiếu (nói được gia hạn sau, không dọa), dư (nói nhẹ là dư). Chưa tư vấn thì thay bằng một câu minh bạch về bậc giá (`A.moTier`), không %.
- Công thức giá giữ nguyên; chỉ đổi cách nói.
- **Giá phải có ngữ cảnh** (anh 23/12/2026: "ko biết giá này là sao, tại sao mua luôn"): khách tới thẳng chỗ có giá thì thấy theo thứ tự giá 1 tháng, trả tiền thì được gì, cách biết mình cần mấy tháng. Khi chưa tư vấn, nút chính là Tư vấn lộ trình; mua thẳng vẫn được nhưng là nút phụ. Không đặt sẵn một số tháng mà khách không hiểu từ đâu ra (bắt đầu từ 1). Đã tư vấn thì nhắc lại điều khách đã chọn và lý do ra số tháng, lúc đó Mua mới là nút chính.
- **Một nguồn số trên một màn** (anh 22/12/2026: "lỗi logic à, số 4 tháng và số 6 tháng này???"): kỳ thi, đầu ra, giờ mỗi ngày, số tuần, số tháng gợi ý, ngày cần chỉ tính một lần; mọi câu chữ, thanh, nút đọc từ đó, đổi một chỗ thì tất cả đổi theo. Số tuần hiện cho học viên tính ở đúng số giờ họ đang chọn (`R.ownW`), không ở giờ app tự hạ. Số người dùng tự kéo chỉ giữ cho đúng lần tư vấn đó. Kiểm tự động: `scripts/so-thang-test.js`.

## 48. Lời khuyên, thông báo phải dẫn tới việc làm được (audit vận hành 22/12/2026)

- Báo có vấn đề thì kèm nút giải quyết ngay tại đó, và app đã thử trước là bấm vào thì hết vấn đề. Không có cách nào thì nói thẳng.
- Chưa biết điều gì về học viên thì hỏi một câu trước, đừng tự đoán rồi cảnh báo trên con số đoán.
- Làm xong một bước phải chờ người khác thì màn phải đổi: nói đang chờ ai, đóng được chưa, quay lại xem ở đâu.
- Lỗi lưu dữ liệu không được im lặng: hiện thẻ ở Trang chủ tới khi hết lỗi, không chỉ một thông báo thoáng qua.

## 49. Hình ảnh phần khách: "sân khấu sản phẩm" (22/12/2026, anh: "yêu cầu về ấn tượng anh nghĩ là ko đạt được điểm nào")
Dựng 3 hướng chạy thật (sân khấu sản phẩm, bé dẫn chuyện, bảng ô), người duyệt độc lập (Fable) chỉ xem ảnh chấm: sân khấu sản phẩm 45/60, bản cũ 36/60, hai hướng kia 32/60. Áp cho mọi trang khách (mở đầu, Trải nghiệm, Học phí, Tư vấn); trang học viên và web giới thiệu theo cùng quy tắc khi làm lại.
- **Bố cục đầu trang:** hai cột trên máy tính. Trái: nhãn nhỏ (kỳ thi) → tiêu đề lớn 2 dòng → một câu nói rõ được gì → việc cần bấm. Phải: khung máy chiếu clip app thật. Điện thoại một cột: chữ và việc cần bấm trước, khung máy sau.
- **Cỡ chữ:** tiêu đề đầu trang `clamp(32px, 4.1vw, 52px)` (điện thoại 30px), tiêu đề mục `.gx-h2`, câu hỏi 18–20px đậm, chữ thường 15–18px. Con số kết quả (số tuần) là chữ lớn nhất trong thẻ: 44–60px, không xuống dòng.
- **Câu hỏi là thẻ to** (`.gx-big`): chữ lớn là lựa chọn, dòng nhỏ là nghĩa; 3 thẻ một hàng (điện thoại 4 mức thành 2 cột). Câu đã trả lời thu thành chip có bút (`.gx-ans`), bấm là hỏi lại. Chọn ở trên, kết quả ở dưới (mục 46).
- **Một điểm nhấn mỗi vùng:** nút chính nền đặc `.btn.b-r.gx-solid`, rộng hết thẻ kết quả; việc phụ là link (`b-link`) dòng riêng bên dưới. Nút Mua ở Học phí cũng đặc. Nút chính ở đầu trang Học thử màu xanh lá như nút Tiếp tục (anh 31/12/2026: "đổi lại màu của nút học thử này màu xanh"); xanh dương để dành cho Zalo.
- **Nền:** xám nhạt phẳng `--gxP` (= `--bg`, cùng nền phần đã đăng nhập), không quầng màu, không nền kem; trang không có khối đầu trang (Tư vấn, Liên hệ tư vấn viên...) thì cả trang nền này, thẻ trắng (anh 31/12/2026: "đổi lại khung background đằng sau màu xám nhạt ở tất cả các trang"); đổi bé không đổi màu nền; bóng thẻ màu xám trung tính; thẻ trắng bo 22px, bóng mềm. Không viền màu, không dải nền tối (khung máy tối là khung video, được phép theo mục 45).
- **Cảnh app thật** (`stageOf(cảnh)` trong `guest.js`): cảnh cận dọc quay từ app thật bằng `node scripts/clip-khach.js` (Playwright 360×640, ra `assets/gioi-thieu/vd/<cảnh>.mp4` + `.webp` ảnh chờ, mỗi cảnh một khoảnh khắc: `be-cau` chọn sai bé giải thích, `video-hoi` video dừng hỏi, `so-cau-sai` làm lại câu sai, `lo-trinh` lộ trình tới ngày thi, `thi-thu-diem` điểm thi thử). Chữ trong khung phải đọc được ở cỡ thật; không thu nhỏ cả màn app vào khung. Mỗi trang một cảnh hợp việc của trang, màn mở đầu và Học phí không chung cảnh (mở đầu: cảnh đặc trưng nhất, không phải danh sách trắc nghiệm). Bé đứng cạnh khung và nói theo cảnh (`SAY` trong `guest.js`, chữ `gxSay_*`), bấm bé trên sân khấu là mở trợ lý; bé nổi ẩn khi sân khấu trong tầm mắt (`html.gx-stg-in`) trừ lúc bé đang nói. Clip chỉ chạy khi trong tầm mắt, tắt tiếng, lặp; giảm chuyển động, tiết kiệm dữ liệu, mạng 2G thì chỉ ảnh chờ. Đổi màn app có trong cảnh thì chạy lại `node scripts/clip-khach.js [tên cảnh]`. Không dùng hình vẽ minh họa thay cảnh app.
- **Bé:** đứng DƯỚI khung máy, không đè lên clip; nói một câu theo bước khách đang ở (chưa chọn: mời chọn; xong: nói lộ trình). Đổi bé thì màu nhấn cả trang đổi. Chọn bé là một hàng chip nhỏ, không to hơn câu hỏi chính.
- **Chuyển động:** thẻ kết quả trồi lên 0,45 giây, bé nhún nhẹ, thẻ nổi lên khi rê chuột; tất cả tắt khi `prefers-reduced-motion`.
- **Phần dưới đầu trang:** "Mở app ra là thấy gì" 3 ô clip (ô Sổ câu sai chỉ để xem, không phải link). Dải "Xem app của một bạn đang học" chỉ còn ở trang Học thử (mục 89). Không thẻ làm thử một câu.

## 50. Chọn trước, kết quả sau; mở đầu trang học viên (22/12/2026, anh: "chọn thường ở trên, tổng kết thường ở dưới", "để ở góc người ta không thấy")

- **Thứ tự:** chỗ chọn đứng trên hoặc bên trái, thứ đổi theo nằm dưới hoặc bên phải. Chưa chọn thì không hiện con số kết quả to. Hàng chọn kỳ thi đứng trên cùng vì nó đổi cả trang.
- **Không đặt chỗ chọn ở góc phải** của tiêu đề, của thẻ. Màn rộng, người ta đọc từ trái, không nhìn tới.
- **Bấm là thấy đổi trong màn.** Phần đổi nằm quá dưới thì kéo nó lên gần chỗ chọn, đừng tự cuộn trang.
- **Mở đầu trang học viên** dùng `A.hz({...})` (`util.js`, CSS `.hz`): một câu nói việc tiếp theo của chính người đó, một nút chính, bé đứng bên phải. Trang mà nội dung là danh sách để bấm ngay thì không cần khối nào (mục 7). Mỗi trang chỉ một trong hai.
- **Con đường đã đi, còn đi** dùng `DuongTo` (`next/man/nen/duong.tsx`). Bấm vào chặng là mở đúng bài đó. Xanh lá là đã học xong, chấm to có số hoặc nền cam nhạt là đang học; không đặt hình bé lên hàng số bài hay bậc chặng vì bé che chữ (Team academic góp ý 30/12/2026).
- Cùng hệ hình ảnh với khách (mục 49): nút chính đặc màu có bóng dưới, nền xám nhạt (quầng màu chỉ nằm trong thẻ đầu trang), chữ to ít bậc.
- **Trong admin:** việc cần làm và danh sách đứng đầu, phần kỹ thuật (máy chủ, mã, link) gập ở cuối. Cột đầu của bảng là tên người đọc hiểu, mã để cột cuối.
- Kiểm bằng `node scripts/bo-cuc.js` và người chấm chỉ nhìn ảnh (docs/14 mục 4).

## 51. Lựa chọn đã chọn vẫn phải thấy đủ (22/12/2026, anh: "chỗ này là chọn khoá học quan tâm hả, sao ko hiện hết ra và làm nổi bật lên")

- Câu đã trả lời không thu thành một viên nhỏ có bút chì ("Thi TOEIC ✎"): người lướt không nhận ra đó là chỗ chọn, không biết còn lựa chọn khác.
- Thay vào đó giữ đủ lựa chọn trên một hàng gọn (nhãn ngắn bên trái, các lựa chọn dạng viên), lựa chọn đang chọn nổi hẳn: nền màu chính, chữ trắng, dấu chọn. Bấm lựa chọn khác là đổi ngay, kết quả tính lại tại chỗ (`row` trong `openView`, CSS `.gx-orow2`, `.gx-pills`).
- Đổi câu trước thì câu sau không còn hợp phải tự hỏi lại (đổi kỳ thi: hỏi lại mức cần đạt, mức đang có; đổi mức cần đạt thấp hơn mức đang có: hỏi lại mức đang có). Không giữ kết quả cũ.
- Ngoại lệ: dòng tóm tắt các bước của trang Tư vấn từng bước (`gx-picks`) là thanh tiến độ, câu đang hỏi vẫn hiện đủ lựa chọn; đã rà 22/12, web giới thiệu không có kiểu bút chì này.
- Trên dòng tóm tắt đó, ô của câu đang hỏi chỉ là nhãn (không phải nút): bấm vào mà không có gì xảy ra thì người dùng tưởng app hỏng (vòng chấm 1, 22/12/2026).

## 52. Bài đọc, lời thoại, bảng dài trong bài học (22/12/2026, anh: "trên đó có vài chỗ chưa tối ưu, kéo về thì mình tối ưu lại luôn")

- **Bài đọc và lời thoại tự cuộn trong khung của nó**, cuối khung mờ dần và có "Xem tiếp bên dưới". Không giấu chữ sau nút "Xem thêm".
- **Câu hỏi luôn trong tầm mắt:** máy tính để cạnh bài đọc; điện thoại chuyển qua lại bằng hai thẻ Bài đọc, Câu hỏi. Bài giảng có đoạn văn kèm từ hai câu hỏi cũng theo cách này, mở vào Bài đọc trước.
- **Câu chứa đáp án chỉ được tô sau khi bấm Kiểm tra.** Trước đó không tô gì ngoài từ được hỏi (gạch chân sẵn cho dễ tìm).
- **Một thứ chỉ có một tên:** đề ghi "đoạn B", "Câu 9" thì trên màn cũng là B, 9; không đánh thêm số thứ hai.
- **Tranh trên thẻ từ hiện trọn**, không cắt đầu cắt chân, không chồng hình mờ lên. Từ đang học in đậm trong câu ví dụ.
- **Chữ đỏ, xanh** chỉ để đánh dấu chỗ sai, chỗ đúng trong bài giảng. Bài gốc tô đỏ để nhấn (đuôi -ing, âm cần đọc) thì app hiện đậm trên nền vàng nhạt (`.r-nhan`, `rich.js` tự phân biệt).
- **Bài nghe:** mở lời thoại dài trên máy tính thì lời thoại sang cột trái, câu hỏi cột phải. Chấm xong, bấm số câu thì lời thoại tự cuộn tới câu chứa đáp án.
- **Bảng rộng trên điện thoại:** mỗi hàng thành một khối, ô nào ghi tên cột đó; không kéo ngang. Bảng lặp cặp cột (Số, Chữ, Số, Chữ) thì tách thành bảng nhỏ xếp cạnh nhau.
- **Lời dặn phải làm được trên app:** không nhắc "Bước 2" của nơi khác.
- Bài kiểm: `node scripts/olms/hien-thi-test.js`.
- **Đề dài:** tiêu đề chỉ giữ câu lệnh; khung từ thành hàng nhãn, ví dụ và gợi ý mỗi thứ một dòng chữ thường (`A.deBai`, tự tách theo "Dùng từ trong khung:", "Ví dụ mẫu:", "Gợi ý:"...). Đề chỉ là gợi ý trong ngoặc thì đưa xuống dưới ô điền.
- **Vòng chấm 8 (23/12/2026):** gợi ý là một câu trong ngoặc ở cuối đề điền thì xuống dòng "Gợi ý" dưới ô; lời giải kiểu "Đáp án: cả câu" bị bỏ vì đáp án đã hiện cạnh ô (`exText`); câu bỏ trống sau khi chấm dùng khung xám "Chưa làm", không ✕ đỏ (`.fb.skip`, chữ `lsSkip`); bài đọc chỉ có thời gian gợi ý thì tiêu đề phải có câu lệnh; phiên âm /…/ không ngắt dòng (`.r-ipa`); nguồn ảnh là chữ nhỏ (`.r-anh`); bong bóng lời bé đè nút chính thì tự thôi (`deNut`, tutor.js); điện thoại gộp nút Sổ tay và Câu sai thành một nút có số đỏ.
- **Vòng chấm 9 (23/12/2026):** nộp bài viết xong thì khung "Bài mẫu" nằm ngay dưới ô viết, trên thanh Tiếp tục, không giấu trong mục Đáp án (`.ls-mau`, chữ `lsSampleT`); nói xong chỉ báo việc kế tiếp là so với bài mẫu, không khen khi máy chưa nghe (`lsSpeakDone`), nút ghi âm sau đó ghi "Nói lại"; bài đọc có "làm trong N phút" mang nhãn "Bài đọc" và có đồng hồ (`tenGiang`, `gioHTML`); dãy số hoạt động trên máy tính có nhãn "Hoạt động" để không lẫn với số câu (`lsSqT`); hình trang trí đầu câu lệnh, câu hỏi thì bỏ, hình là nội dung câu hỏi thì giữ (`boHinh`); bong bóng lời bé cũng không được đè đáp án (`deNut`); chữ cái đáp án phải trùng chữ cái trong bài đọc (`q.chu`); lời giải chỉ ghi chữ cái ("b") không tính là lời giải.
- **Vòng chấm 10 (23/12/2026):** nhãn phần nói đúng kỹ năng (Từ vựng, Nghe, Đọc...), không để cả bài học ghi "Luyện tập"; mẹo có "làm trong N phút" cũng cho nút bấm giờ ở hoạt động đầu; dòng dặn cạnh nút nghe chỉ một câu ngắn (`lsNghe`), nhắc số lần nghe khi thi chỉ ở phần luyện dạng đề; bỏ trống từ nửa bài trở lên thì báo số câu chưa làm và mời làm lại, không chê sai (`lsSkipX`); ô trả lời ngắn không có hai dòng chữ mời gõ, máy tính không kéo hết khung; phiên âm không gãy giữa từ; đầu trang điện thoại ghi "Phần 10 · tên phần", bỏ tổng số phần để khỏi cắt chữ.
- **Vòng chấm 11 (23/12/2026):** bỏ trống từ nửa bài thì nút chính là "Làm nốt N câu", giữ nguyên câu đã làm và tới câu trống đầu tiên (`boTrong`, `lamnot`), không hiện "Xem câu sai", không nhắc "chọn vội"; bài sắp xếp ghi rõ còn mấy mảnh chưa xếp (`lsCanXep`); trang "Nhiệm vụ" mang nhãn Đề bài, đọc xong thì mời làm (`lsReadDe`); điện thoại: nút sổ ở góc ghi "N sai" bằng chữ, không chỉ số đỏ.
- **Bảng lặp cặp cột** (Số | Chữ | Số | Chữ): máy tính giữ các bảng nhỏ cạnh nhau, điện thoại gộp một bảng, giữ thứ tự đọc.
- **Nối câu dài trên điện thoại** (có ô trên 40 ký tự): một cột, ô đang chọn đứng yên trên đầu tới khi chọn ô ghép.
- **Lời dặn trước bài đọc trên điện thoại** gập lại, ảnh cao 160px: hai thẻ Bài đọc, Câu hỏi phải hiện ngay màn đầu.
- **Không nhắc màu mà màn hình không có** ("chữ đỏ", "tô xanh"): nói bằng nghĩa (từ tiêu cực, từ thận trọng).
- **Bài đã chấm thì mở lại vẫn thấy** câu mình chọn và lời giải; muốn làm lại thì bấm Làm lại. Không trả về bài trắng.
- **Nút chính luôn tên "Kiểm tra";** còn thiếu gì thì ghi một dòng cạnh nút ("Còn 3 câu chưa làm", "Viết từ 40 từ là nộp được"). Điện thoại đang ở thẻ bài đọc thì nút chính là "Sang câu hỏi".
- **Đáp án, bài mẫu** chỉ hiện sau khi làm. Ô điền chỉ có ba cỡ, không rộng hẹp theo đáp án. Câu để trống tô xám, không tô đỏ như câu sai.
- **Còn câu trống:** nút vẫn bấm được, hỏi "Làm nốt" (đưa tới câu trống) hay "Chấm luôn". Không có nút tắt mà không nói vì sao.
- **Đếm bằng đúng tên thứ đang làm:** "câu" trong bài nhiều câu, "cặp" trong bài nối, "ý" chỉ khi một câu có nhiều ô.
- **Lựa chọn ngắn** (tối đa 24 ký tự): máy tính xếp cùng một hàng. Điền từ: số câu nằm cùng dòng với câu.
- **Điện thoại:** nút trong bài cao ít nhất 40px; dãy số hoạt động gập sau nút "8/15"; nhãn dạng bài, đáp án đúng chỉ nêu một lần.
- **Mẹo hiện trước khi làm** thì không nêu đáp án của câu nào trong phần; lời giải phải nói vì sao, không chép lại đáp án.
- Bài giảng dài ở cột trái máy tính: trượt cùng trang tới hết rồi mới đứng yên (`.ls-gi`, `--dinh` trong `cuon.js`), không cuộn lồng, không mờ dần. Bài đọc nhiều đoạn vẫn cuộn riêng vì nút "Đoạn" phải nhảy tới đúng đoạn.
- Trang chữ là đề bài, thư cần sửa, quiz thì gọi "Đề bài" (`A.qt.tenGiang`), không gọi "Bài giảng". Cột câu sai trong bảng lỗi không in đậm.
- Còn câu chưa làm: màn cuối phần ghi "Bạn còn n câu chưa làm", nút chính là Làm nốt, bấm là tới đúng câu đó.
- **Lời dặn phải làm được ngay trên màn (23/12/2026).** Lời dặn có số phút ("Làm trong 8 phút", "Thời gian gợi ý: 10 phút") thì có nút **Bấm giờ** tại chỗ; đồng hồ chỉ nhắc, hết giờ không khóa bài. Câu hỏi về đoạn vừa nghe mà OLMS tách sang trang sau thì trang đó phải có nút nghe (`NGHE_TIEP` trong `scripts/olms/sua.js`).
- **Điện thoại: bài giảng dài kèm câu hỏi, dù chỉ một câu, đều chia thẻ** Bài giảng / Câu hỏi, để người lướt biết còn câu phải làm.
- **Câu để trống gọi là "Chưa làm" ở mọi màn, không tính là sai**, không vào sổ. Việc làm lại câu sai chỉ có một tên: "Làm lại câu sai".
- **Đúng chưa tới nửa thì nút chính là Xem câu sai**, không phải Tiếp tục.
- **Lời bé gọi đúng tên phần ghi trên màn.** Phần gộp nhiều kỹ năng thì nói theo dạng bài đang mở.

## 52b. Cặp nút, nút Zalo, số bài học (anh, 23/12/2026)

- **Hai nút đứng cạnh nhau cao bằng nhau, thẳng hàng.** Không để một nút `btn`, một nút `btn-sm` trong cùng hàng. Kiểm: `NUT=1 node scripts/bo-cuc.js`.
- **Nút mở Zalo luôn dùng `A.icon.zalo`** (web: `ic('zalo')`), không dùng bong bóng chat. Bong bóng chat để cho Hỏi Mentor.
- **Nút mở Zalo màu xanh, nút tư vấn màu chính** (anh, 30/12/2026): `A.icon.zalo` là logo Zalo thật, `.btn` có logo này tự thành xanh nhờ `.btn:has(.ic-zl)` ở `app.css`, `site.css` (nút chính nền #0068FF, `b-o` nền xanh nhạt). Chỉ nút mở Zalo, nhắn Zalo dùng logo này. Nút Tư vấn lộ trình, Hỏi tư vấn viên, Liên hệ tư vấn viên theo màu nút chính (`b-r`, web `b-f`), biểu tượng `chat`. Dạng link chữ có logo thì logo xanh, chữ giữ màu chính. Không tự tô màu ở từng nút.
- **Logo, màu của kênh nào chỉ dùng cho nút dẫn tới đúng kênh đó** (anh, 31/12/2026: "Tính đồng bộ trong thiết kế bị bỏ sót", "nút này bản chất mở ra nhiều hình thức tư vấn, sao e chọn hiển thị logo zalo"). Tra theo chữ trên nút:
  - Chữ có "Zalo" (Tư vấn qua Zalo, Hỏi lịch mở qua Zalo): logo Zalo, màu xanh ở **mọi chỗ**, kể cả nút mở khung chép tin trước (anh chốt 22/12/2026) và nút trên thanh đầu trang. Trên thanh đầu trang và cạnh nút chính màu đỏ thì nền xanh nhạt, để mỗi màn chỉ một nút đậm; là nút chính của khối (Hỏi lịch mở, Mở Zalo và dán tin) thì nền xanh đậm.
  - Chữ chỉ nói tư vấn, liên hệ: icon `chat`, màu nút chính, không logo Zalo.
  - Nút mở nhiều cách liên hệ (nút Tư vấn nổi của web, nút Liên hệ trên thanh của app): icon `chat`; logo Zalo, Messenger, icon điện thoại nằm ở từng dòng bên trong. Icon điện thoại chỉ cho nút bấm là gọi.
  - Đừng đặt icon, màu theo từng chỗ: web dùng `nutCls`, `nutIc` (`render.js`), app dùng `NutZalo` (`khach/chung.tsx`), cả hai tự chọn theo chữ nên đổi chữ trong quản trị thì icon theo.
  - Máy bắt: thước `scripts/nut-kenh-do.js`, chạy trong `nhom-viec-test.js` (app, admin, Cổng Mentor) và `kiem-tra-nut.js` (web).
- **"Bài", không phải "buổi" (anh chốt 23/12/2026).** Trong app, admin, web: "Bài 5", "24 bài", "bài học". "Buổi" chỉ dùng cho giờ gặp người thật (Mentor, học 1-1, lớp có giáo viên) và giờ trong ngày (buổi tối). Chỗ dễ lẫn với bài tập, bài nộp thì viết đủ "bài học".
- **Chữ "Buổi" trong nội dung kéo từ OLMS giữ nguyên ở file dữ liệu**, lúc đóng gói `scripts/chu-bai.js` mới đổi thành "Bài học". Đừng sửa tay file dữ liệu: lần kéo sau sẽ tưởng bài đã đổi và mất tiến độ của học viên.
- **Tư vấn và chỗ bán ghi số bài học, số đề thi thử và số giờ tối thiểu.**
- **Lời của bé không che con số.** Màn kết quả tư vấn không tự hiện bong bóng; bấm vào bé vẫn hỏi được.

## 53. Con số và lời nói phải có căn cứ của chính người đó (vòng chấm 1, 22/12/2026, 10 người bấm thật)

- Không đưa số dự đoán (vd "82% khả năng đạt", "+4%") cho người chưa làm bài nào: 3/10 người đọc như lời hứa đỗ. Anh cho lại % ở form tư vấn (23/12/2026) với điều kiện: khối tên là **Khả năng đạt**, ghi rõ là ước tính, không bao giờ 100%, số nhập ở admin (`GOAL.odds`) và mang nhãn Số tạm; app đã bán thật mà số còn tạm thì chỉ nêu gói giúp gì, không hiện %. Nhà tiên tri ở Trang chủ chỉ ra % khi đủ bài có chấm điểm.
- Câu nhắc tới điều người dùng đã chọn ("ngày thi bạn chọn") chỉ hiện khi họ đã chọn thật; chưa trả lời thì tính như "chưa có lịch".
- Một việc một mã: mã đơn trong nội dung chuyển khoản, trên thẻ đơn chờ, màn xong và tin nhắn Zalo là cùng một mã.
- Chưa có cam kết thì chưa thành trạng thái: mở mã QR chưa phải "đơn chờ"; chỉ khi bấm "Tôi đã chuyển khoản" mới hiện thẻ đơn chờ, và thẻ nói rõ ai xác nhận, khoảng bao lâu, nhắn ai kèm mã gì.
- Cùng một thành phần thì cùng một kiểu ở mọi nơi: vạch dưới thanh trượt số tháng lấy chung `A.moMarks` (mốc ở admin, `GOAL.mMarks`).
- Một phép tính cho một con số (vòng chấm 2): "3 tháng" ở Tư vấn, Học phí, hạn gói khi mua đều đi qua `A.moAdd` (goal-calc.js: tháng lịch nhưng không ngắn hơn 30,44 ngày, nên 3 tháng luôn đủ 13 tuần). Không chỗ nào tự đổi tuần ra tháng bằng phép riêng.
- Một việc một tên (vòng chấm 2): việc tư vấn cho khách chỉ gọi "Tư vấn lộ trình" (menu, nút, liên kết, trang khóa); khách bấm "Chọn lộ trình" cũ cũng vào đúng trang Tư vấn (`A.url.goal`).
- App đổi lựa chọn của người dùng thì phải nói vì sao và cho giữ lựa chọn cũ: bài kiểm tra khác mức tự chọn thì hiện cả hai mức, đúng bao nhiêu câu thì lên mức trên, hai nút "Theo bài kiểm tra" và "Giữ mức tôi chọn".
- Đã trả lời ở đâu thì không hỏi lại: Tư vấn đi tới câu chưa trả lời; sửa một câu khi đã đủ thì về thẳng kết quả.

- Mục trong hộp thoại, ngăn kéo mà là đường dẫn thì bấm phải tới trang đó: hộp thoại không được chặn cú bấm của thẻ `a`. Đã có lần cả menu Thêm trên điện thoại bấm không đi đâu.
- Chọn rồi mới Kiểm tra, ở mọi màn có câu hỏi. Đếm bằng đúng thứ người học thấy trên màn (câu, ô, cặp), không đổi ra phần trăm.
- Tên mục phải nói thứ quan trọng nhất bên trong, không nói thứ đứng đầu trang. Mục còn việc chưa làm thì không có dấu tích xanh, không ghi Đã hoàn thành; vàng và đỏ chỉ dành cho việc bắt buộc còn nợ.

## 54. Thành phần lớn phải tự co theo chỗ nó đứng, và nhiều kỳ thi phải nhìn ra ngay (23/12/2026, anh: "lỗi thiết kế hả???", "background giống nhau nên nhìn ko phân biệt được đâu là khoá nào")

- Khối mở đầu lớn (`A.hz`) đo theo bề ngang của chính nó (CSS container `hz`), không theo bề ngang màn hình: đặt vào nửa cột thì tiêu đề nhỏ lại theo `cqi`, bé thu vào góc trên như trên điện thoại. Thành phần mới có chữ to hay hình lớn cũng làm vậy: không dùng `vw` cho cỡ chữ của thứ có thể bị đặt vào cột hẹp.
- Hai thẻ cạnh nhau cao bằng nhau thì thẻ nào cũng phải có nội dung đủ đầy: không để một thẻ cao vì chữ vỡ dòng, thẻ kia trống gần hết.
- Học viên có từ 2 kỳ thi: mỗi kỳ thi một nền nhạt và họa tiết riêng theo màu kỳ thi (`A.EXAMS[ex].color`, sửa ở admin), tên kỳ thi là nhãn nền nhạt chữ màu kỳ thi ở đầu thẻ; khối thông tin đi kèm cùng màu. Một kỳ thi thì giữ nền theo màu bé. Không dùng viền màu.
- **Màu thẻ khóa phải nhẹ hơn cả trang (anh 24/12/2026: "màu sắc của các block khóa học làm mờ nhạt các phần khác"):** nền thẻ gần trắng, màu kỳ thi chỉ đậm ở góc phải quanh bé, họa tiết cũng chỉ ở góc đó. Màu đậm nhất trong thẻ dành cho nút học. Bài đã học, bậc hiện tại dùng cam nhạt; nút phụ, ô bài chưa học nền trắng, viền xám. Khối lớn nằm nhiều cái trên một trang thì theo cách này, đừng tô kín nền.
- Việc có hạn mà đã qua hạn ghi rõ "Quá hạn {ngày}", không chỉ đổi màu chữ.
- **Việc quan trọng không để ở nút chuyển nhỏ** (23/12/2026, anh: "dễ bị bỏ qua lắm"): lối vào một việc chính (vd Tư vấn đạt mục tiêu mới) là một khối riêng trên cùng, gọn một hàng, không lấn nút Học tiếp. Mở ra thì có nút quay về và nút Quay lại của máy cũng về. Từ 23/12 chiều khối này ghim dưới đầu trang khi cuộn (anh: "treo lên luôn để luôn thấy"), một dòng mỏng, kèm một câu hỏi đúng tình huống học viên (`A.goalAsk`); người đã mua thì là đổi mục tiêu, không nói chuyện mua.
- **"Làm gọn" là thu nhỏ cỡ, không cắt nội dung** (anh, 23/12/2026: "làm gọn chứ đâu phải thay đổi cả thiết kế"): giữ đủ thành phần và cách trình bày, chỉ giảm chữ, ô, khoảng cách. Muốn bỏ hay gộp thành phần thì hỏi anh trước. Phần dài thì thu vào ô "+N", bấm là trượt mở ngay tại chỗ, có nút Thu gọn, không đẩy sang trang khác. Thông tin khi rê chuột dùng khung `.rd-tip`, không dùng `title` của trình duyệt. Ô nhỏ hơn 44px thì nới vùng chạm bằng `::after`.
- **Khung mà phải chọn mới đi tiếp thì không cho đóng khi chưa chọn** (23/12/2026, anh: "cái khung đó a có thể tắt đi khi chưa chọn à"): dùng `A.dialog({ must: true })`, không tích sẵn, nút chính khóa tới khi có lựa chọn, che dữ liệu cũ phía sau, luôn có một lối ra nhỏ (vd Đăng xuất). Tên kỳ thi trong khung dùng đúng màu kỳ thi, không nhận màu chữ của thành phần trùng tên class.
- **Khối dẫn sang việc khác chỉ cần một dòng** (tên và nút) khi việc chính của trang nằm ngay dưới.
- **Khung nổi đặt theo số đo màn hình** (`getBoundingClientRect`) phải chia cho `A.zf()`: trang có thể đang phóng hoặc thu, quên chia là khung lệch sang ô bên cạnh.

## 55. Ảnh thu nhỏ của màn app phải có khung và tiêu điểm (23/12/2026, anh: "thiếu khung nên nhìn hơi luộm thuộm, hoặc tiêu điểm của ảnh chưa chuẩn")

- **Ảnh hay clip màn app nằm trong khung máy, trên nền riêng:** app dùng `.gx-thb > .gx-dev.ph` (điện thoại); web dùng `.gd-cut > .phone`. Nền `#E4E7ED`, để màn trắng của app không dính vào thẻ trắng.
- **Một ảnh một ý, nằm ở hai phần ba trên:** cuộn tới đúng chỗ cần khoe rồi mới chụp, ẩn nút nổi, thanh dưới, dòng phụ không giúp hiểu ảnh.
- **Đuôi ảnh mờ dần từ khoảng 72%**, không cụt ngang chữ hay nút. Dùng `mask-image`, không dùng dải màu đè lên (hở vạch đen ở đáy).
- **Cùng một hàng thì cùng tỉ lệ, cùng khung, cùng lề.** Ảnh phải đúng kỳ thi đang chọn.
- Chụp lại: `node scripts/anh-khach.js` (ảnh trang Học thử), `node scripts/clip-khach.js` (clip trang chủ khách); web: `node scripts/sync-from-app.js ../itts-appweb --chi-the`. Kiểm: `scripts/bo-cuc-test.js`.

## 56. Bấm nhanh không được mất bước, nút không chạy khỏi con trỏ (23/12/2026, anh gửi video: "bấm kiểm tra mà nó nhảy lung tung phải ko")

- Người thật bấm đúp, bấm vội. Lần bấm thứ hai rơi vào nút vừa hiện ra dưới con trỏ thì app bỏ qua trong 0,4 giây tính từ lúc màn mới vẽ xong (`bamT` ở `util.js`, áp cho cả app). Bấm liên tục cùng một nút (mũi tên, cộng trừ) vẫn ăn đủ. Nút đổi sang bước khác mà bấm hai lần sẽ mất một bước (Kiểm tra, Tiếp tục, Bỏ qua) thì gắn thêm `data-mot`; nút chấm bài gắn `data-mot="750"` để kịp thấy đáp án.
- Nút chuyển trang đứng yên ở mọi hoạt động. Thứ lúc có lúc không (mẹo, lời bé, nhãn) đặt DƯỚI hàng nút đó, không đặt trên.
- Chấm xong thì câu hỏi và lựa chọn ở nguyên chỗ, kết quả hiện thêm bên dưới. Thứ không còn dùng (Bấm giờ) thì ẩn mà giữ chỗ. Nút hiện thêm ở thanh đầu trang không được làm thanh đó cao lên.
- Máy kiểm: `scripts/bam-test.js`.

## 57. NGUYÊN TẮC CỨNG: màn học một câu mỗi màn, trừ các câu nghe chung một đoạn (23/12/2026, anh: "cách học của app này, luôn là 1 câu mỗi màn"; phần nghe chung chốt 29/12/2026)

- **Ngoại lệ duy nhất, áp cho mọi khóa** (Team academic chọn trên thẻ 29/12/2026: "câu nào sử dụng chung audio thì hiển thị chung 1 card để dễ làm", "chèn lời thoại script vào"): các câu của một bài mẹ có `audio` (`A.gomNghe`) nằm chung một màn, vì đoạn nghe chạy liền, học viên phải thấy đủ câu trong lúc nghe. Thanh nghe đứng yên ở trên, các câu xếp bên dưới, một nút Kiểm tra cho cả nhóm, làm đủ mới bấm được. Chấm xong: kết quả và lời giải nằm dưới từng câu, lời thoại mở sẵn có tên người nói và đánh dấu chỗ chứa đáp án, bấm ẩn được (máy tính: cột trái; điện thoại: khung ngắn dưới thanh nghe, cuộn trong khung). Màn đã có bài đọc thì lời thoại để học viên tự mở. Bài vừa đọc vừa nghe trên điện thoại: nút nghe có ở cả thẻ Câu hỏi. Làm lại câu sai thì chỉ hiện các câu sai, còn một câu thì vẽ như câu lẻ; bỏ ngang lượt làm lại thì kết quả cũ còn nguyên. Đếm câu, tiến độ, Sổ câu sai vẫn tính từng câu. Kiểm: `scripts/nghe-chung-test.js`.

- **Mọi khóa, mọi dạng câu khác, mọi bài kéo về sau này:** mỗi màn đúng một câu, chấm và giải thích ngay câu đó rồi mới sang câu kế, đi từng bước nhỏ như OLMS. Không gom câu để giảm số lượng. Đổi điều này phải hỏi anh. (Thay cho cách gộp câu nghe lẻ chiều 23/12.)
- **Bài đọc, bài giảng có nhiều câu:** bài vẫn ở cạnh từng câu (máy tính: cột trái; điện thoại: thẻ Bài đọc / Câu hỏi). Bài mới thì điện thoại mở thẻ bài đọc trước, câu sau của cùng bài thì ở luôn thẻ câu hỏi.
- **Một câu có nhiều ô trống, nhiều cặp nối** vẫn là một câu, theo đúng cách OLMS tách.
- **Con số cho học viên:** trong một phần thì đếm câu ("4/21"); cả bài học thì đếm phần ("Xong 2/12 phần"), không hiện tổng mấy trăm câu của bài. Số trên ô, ở Sổ câu sai và ở admin là cùng một số (`A.sttMan`).
- **Không áp dụng:** Thi thử và đề Luyện tập giữ đúng dạng đề thi thật.
- Làm ở `next/man/bai-hoc/may.ts` (`mot`, `si`, `keCau`, `ttCau`); dữ liệu vẫn giữ bài và các câu của nó chung một chỗ (`passage` có `qs`). Kiểm: `node scripts/mot-cau-test.js` mở từng câu của mọi bài, mọi khóa, có màn hai câu mà không phải nhóm nghe chung là trượt; smoke-test tự gọi nên không đẩy lên được.

## 58. Khối nào cũng phải hỏi: loại học viên này có dùng tới không (23/12/2026, anh: "hiển thị rất nhiều thứ", "thấy gì, ko thấy gì... phải cân nhắc kỹ cho logic")

- Khối chỉ có nghĩa với người còn khóa thì ẩn với người chưa mua, người đã hết hạn. Ẩn khỏi màn, còn địa chỉ gõ thẳng thì vẫn mở ra một trang nói rõ vì sao và có một nút đi tiếp.
- Người chưa mua không được thấy nhiều nút mua hơn người đã mua. Mỗi màn một lời mời.
- Sở hữu khác còn hạn. Bảng ai thấy gì: docs/16. Máy kiểm: `scripts/loai-hv-test.js`.

## 59. Một thứ chia nhiều phần thì một trang, phần đang dùng mở, phần khác thu gọn (23/12/2026, anh: "a vào 1 chỗ là xong")

- Các phần cùng loại (chặng của một khóa) nằm chung một trang. Mở sẵn phần đang dùng, phần khác còn một dòng có tên và tiến độ, bấm là xem được.
- Link trỏ tới phần nào thì mở và cuộn tới phần đó, phần khác thu lại. Mở phần khác thì địa chỉ đổi theo để gửi link được.
- Việc chính ở đầu trang đứng yên, không đổi theo phần đang xem thử.
- **Cây nhiều cấp phải nhìn ra cấp ngay** (anh, 24/12/2026: "chưa rõ ràng về cấp bậc"): cấp trên chữ to, đậm hơn cấp dưới, không bao giờ ngược lại; cấp dưới thụt vào trong khung của cấp trên; mỗi cấp một dấu riêng (chặng: ô vuông ghi trình độ `A.oChang`, bài: vòng tròn `.pring`, phần: ô số). Hàng nào thu gọn được thì đều có mũi tên, kể cả hàng đang mở. Nền cam nhạt chỉ có nghĩa "đang học", không dùng cho "đang mở". Không dùng vạch màu.
- **Hàng ô chọn xổ nội dung bên dưới thì ô đang mở phải khác hẳn** (30/12/2026): nền hồng nhạt, chữ đỏ; chỉ đổi chiều mũi tên là chưa đủ. Ô đang học nằm cùng hàng thì dùng chấm cam, nền trắng: hai nền nhạt gần màu cạnh nhau là không phân biệt được. Bấm ô nào thì bên dưới là việc làm được ngay (danh sách bài), không phải trang giới thiệu, trừ khi người đó chưa có quyền học.
- **Một con số thời gian chỉ nói ở một chỗ:** câu giới thiệu không ghi "xong trong 4 tuần" khi ô Thời lượng đã tính theo giờ học của người xem.
- **Các lựa chọn cùng loại thì luôn bày đủ, đứng cạnh nhau** (anh, 24/12/2026: "mỗi một nhịp là 1 chương trình khác nhau"): 3 tốc độ của một chặng là 3 ô ngang hàng, không để một tốc độ thành dòng lẻ. Lựa chọn chưa có thì ghi "Đang soạn", nền xám, không bấm. Chỗ nào bày ra để xem thì có luôn nút để chọn ngay tại đó.
- **Bộ thẻ có hình thì mọi thẻ đều có hình** (24/12/2026): thiếu dù một thẻ thì cả bộ để chữ, không chèn hình đại diện chung chung vào chỗ thiếu. Thẻ cùng bộ cao bằng nhau.

## 60. Hai con số cạnh nhau phải cộng lại khớp, không khớp thì nói phần chênh là gì (24/12/2026, anh: "đúng 69/69 mà thanh tiến trình tới 77???")

- Phần có thẻ từ, bài nói, bài viết, bài giảng thì các câu đó không chấm điểm. Dãy ô đếm mọi câu, "đúng a/b" chỉ đếm câu chấm điểm. Hai số khác nhau thì đầu phần ghi "77 câu · 69 câu chấm điểm", màn xong và cột bài ghi "đúng 69/69 câu chấm điểm", màn xong thêm một dòng "Phần này có 8 câu không chấm điểm: 3 bộ thẻ từ, 3 bài nói, 1 bài viết, 1 bài giảng".
- Không cộng câu không chấm điểm vào số câu đúng cho đẹp số. Hai số bằng nhau, hoặc phần còn làm dở (đã ghi "còn n câu chưa làm"), thì không ghi thêm gì.
- Một chữ "câu" chỉ một cách đếm. Trình soạn bài trong admin tính cả bài đọc là một mục thì ghi "22 mục, học viên thấy 77 câu", và ở từng mục ghi học viên thấy câu số mấy.
- Làm ở `A.khongCham` (`src/js/util.js`). Kiểm: `node scripts/so-cau-test.js` làm hết mọi phần của mọi khóa rồi cộng lại; smoke-test tự gọi.

## 61. Dải báo có nút (24/12/2026)

Nút trong dải báo dùng đúng `.btn.btn-sm` kèm kiểu màu có thật (`b-r`, `b-o`); chữ, biểu tượng canh giữa theo nút, nút sát phải, điện thoại thì xuống dòng. Việc đó đã có nút ở ngay khối bên dưới thì dải báo không lặp lại nút. `bo-cuc-test.js` chặn nút thiếu kiểu màu.

## 62. Xuống dòng đúng chỗ (24/12/2026, anh gửi vòng "81% khả năng đạt / B1": "gãy chữ làm ngữ cảnh câu bị lệch", rồi "thừa chỗ nhưng vẫn bị cắt dòng")

- **Không rớt lẻ:** dòng cuối có ít nhất hai chữ. **Không gãy cụm:** số đi với đơn vị (30 phút), chữ dẫn đi với số, trình độ (Bài 3, VSTEP B1, đạt B1), mũi tên đi với hai đầu (A2 → B1), dấu "·" không đứng đầu dòng.
- **Còn chỗ thì không xuống dòng:** không dùng `text-wrap: balance` hay `pretty` cho chữ canh trái (nó chia đều dòng nên xuống dòng khi bên phải còn trống), chỉ dùng cho chữ canh giữa. Không đặt `max-width` cho câu phụ hẹp tới mức một câu vừa một dòng lại thành hai.
- **Không sửa tay từng câu, không chèn `<br>`** để canh dòng: chữ sửa được trong admin và màn hình mỗi máy một cỡ. `src/js/ngat-dong.js` tự lo cho mọi chữ trên app, admin, Cổng Mentor, web (đổi dấu cách thành dấu cách dính ngay trước khi vẽ). Khung quá hẹp thì nó trả lại dấu cách thường để không tràn.
- Chữ vẫn gãy sau đó là do **ô quá hẹp**: sửa bố cục (bớt cột, đưa nút xuống dòng), không thu chữ.
- Mã nào đọc chữ từ trang rồi so sánh thì qua `A.ngat.bo(chữ)`, hoặc dùng `\s` thay dấu cách trong biểu thức. Bài kiểm có đọc chữ thì lấy `chromium` từ `scripts/chu-thuong.js`.
- `scripts/ngat-dong-test.js` đo mọi màn ở 5 cỡ; web: `scripts/kiem-tra-ngat-dong.js`. Chỗ cố ý để thì ghi vào `BO_QUA` kèm lý do.
- **Từ ghép ở câu ngắn đi cùng nhau** (tiêu đề, nút, dòng phụ tới 120 chữ cái): "một / học viên thật", không "học / viên". Danh sách từ ở `GHEP` trong `ngat-dong.js`, thiếu thì thêm vào đó. Đoạn văn dài thì ngắt giữa từ là bình thường.
- **Giữ cụm mà tốn thêm một dòng thì thôi giữ:** "Học Bài 4, phần 3 đến / 11: The waiting game" (2 dòng) hơn 3 dòng thừa chỗ. `ngat-dong.js` tự đo; bài kiểm báo "thêm dòng".
- **Nhãn chen chữ (28/12/2026, anh gửi ảnh thẻ đề gãy "Đọ/c"):** hàng có chữ kèm nhãn thì chữ chỉ được xuống dòng giữa hai chữ (`min-width:min-content`, không `overflow-wrap:anywhere`), nhãn không co (`flex:none`). Hàng đầu thẻ đề chỉ có loại đề và điểm. Bài kiểm đo thêm "gãy chữ", "bóp nhãn".

## 63. Màn hình rộng: phóng cả app cho đầy, hai lề bằng nhau (28/12/2026, anh gửi ảnh trang Thi thử: "quá trống trải", rồi ảnh trang khóa: "scale chuẩn thì nên đầy đặn thế này")

- **Phóng cả giao diện theo cửa sổ**, không chỉ nới khối nội dung: chữ, thẻ, nút, menu lớn cùng tỉ lệ, màn nào cũng đầy như trên laptop. Chuẩn là 1680 × 860 px trang; cửa sổ nhỏ hơn thì giữ cỡ đặt trong admin (100%). Màn 1920 không đổi so với lúc cỡ sẵn còn là 90%, chỉ laptop thấy chữ to lên. `A.rongZoom`, `A.applyUiZoom` trong `src/js/util.js`.
- **Hai lề bằng nhau, vừa đủ cho bé nổi** (96px trang, từ cửa sổ 1360px): bé không đè lên viền thẻ, nội dung không lệch về phía menu ("vẫn cần cân đối"). Thanh trên thẳng mép nội dung. Cửa sổ 760 đến 1359px không đủ chỗ cho lề đó: bé nhỏ 44px, áp sát mép phải như trên điện thoại, lề 52px (máy tính bảng dưới 1024px: bé 36px, lề 40px).
- **Tên trang trên thanh trên không bị cắt trước cụm nút** (31/12/2026): cửa sổ 760 đến 1439px ẩn lối về bằng chữ (nút ← đã là lối về); cụm nút bên phải không bao giờ co lại, trước đó số ngày học bị đè.
- Trình duyệt thu nhỏ thì app vẫn đầy; phóng to (Ctrl/Cmd +) thì chữ to lên thật.
- Trang mới dùng `.content`, lưới `.g-auto`; không đặt bề rộng riêng cho cả trang. Khối theo chiều cao màn thì dựa vào `html[data-cao]` (cộng dồn `vua thap lun het`, viết `[data-cao~=thap]`; menu và thẻ Tiếp tục học gọn dần, trang dưới 785px mới ẩn thẻ), không dùng `@media (max-height)` vì trang đã phóng.
- Áp cho app học viên, trang khách (khách giữ khung 1200px), trang quản trị, trình soạn và Cổng Mentor (`.qtr-content` rộng tới 1720px). Tắt: admin › Cỡ hiển thị › Màn hình rộng (`DISPLAY.uiFill`).
- Kiểm: `scripts/man-rong-test.js`.

## 64. Câu viết, câu nói: bài giảng nằm ngay cạnh ô làm bài (29/12/2026, Team academic gửi ảnh một bài viết: "nên kết hợp cùng lý thuyết ở bên trái và phần viết ở bên phải để học viên dễ viết")

- **Áp cho mọi khóa:** câu viết, câu nói, câu tự luận có bài giảng đứng trước trong cùng phần thì bài giảng hiện ở cột trái, ô làm bài, tiêu chí tự chấm và bài mẫu ở cột phải. Cột phải đứng yên khi cuộn bài giảng dài. Dưới 1100px là hai thẻ Bài giảng / Bài làm, có nút Sang bài làm; câu sau của cùng bài giảng hay bài đang làm dở thì mở thẳng thẻ Bài làm.
- **Bài giảng đứng ngay trước câu đó thì không còn là một màn riêng:** nằm luôn trong màn của câu đầu, làm xong câu thì tính cả hai. Vẫn mỗi màn một câu (mục 57). Số câu ở mọi nơi (mục lục, đầu phần, tiến độ) bỏ bài giảng này ra khỏi phép đếm.
- **Không kèm** ở câu trắc nghiệm, điền, nối cặp và câu tự luận có đoạn nghe (nhìn bài giảng là ra đáp án), ở Mini-test, và khi giữa bài giảng với câu đó có một bài đọc, bài nghe khác.
- Bài giảng có file nghe thì vẫn là màn riêng, và cột trái có nút nghe lại (trừ khi câu nói đã có nút nghe câu hỏi của nó).
- **Chữ trong bài không gọi "hoạt động 2"** ở phần có bài giảng nằm chung màn: số đã đổi. Gọi bằng việc: "bài nói 3 phút", "câu cuối của phần này".
- Tắt: admin › Quy tắc học, ô Bài giảng nằm cạnh câu viết, câu nói (`RULES.kemGiang`). Kiểm: `scripts/kem-giang-test.js`.

## 65. Lựa chọn của câu trắc nghiệm dài gần bằng nhau (30/12/2026, Team academic chọn sau audit)

- Đáp án đúng không được nổi lên vì dài. Soạn câu mới thì ít nhất một lựa chọn sai dài bằng hoặc hơn đáp án đúng, thêm chi tiết cụ thể, không thêm chữ rỗng.
- Lựa chọn sai viết dài ra vẫn phải sai rõ theo bài đọc, bài nghe, và không trùng ý với đáp án.
- "Dài hơn hẳn" tính là dài hơn lựa chọn dài thứ nhì từ 20% và từ 5 ký tự. Câu trả lời một, hai từ ở trình độ A1 thì không ép.

## 66. Bố cục phải có trục, có khuôn (30/12/2026, anh gửi ảnh phần Học phí của web: "thiếu cân đối và thiếu tổ chức chặt như này, sau này không được áp dụng lại")

**Vì sao màn đó kém** (đo ở cửa sổ 1184px; màn dựng lại là `kem` trong `test/mau/bo-cuc.js`, cùng nội dung xếp gọn là `gon`):

| Thấy gì | Số đo | Vì sao khó chịu |
|---|---|---|
| Tiêu đề ở lề trái, thẻ giá lơ lửng ở giữa, thẻ dưới lại rộng hết khung | thẻ 640, thẻ 1136, hai bên thẻ giá trống 248 | Ba mép trái khác nhau, mắt không có đường để đi xuống; thẻ giá trông như dán thêm |
| Gói app và Học 1 kèm 1 ngang hàng mà mỗi bên một kiểu | một bên thẻ nhỏ canh giữa, một bên bộ chọn hai cột | Không so được hai cách học, không biết cái nào là chính |
| "Kỳ thi", "Mục tiêu của bạn" ở trái, nút tận mép phải | cách 324 và 370, hai bộ nút lệch nhau 132 | Mắt phải nhảy ngang từng hàng, dễ nối nhầm nhãn với nút |
| Thẻ gói bên phải trống ruột | trống 137 trong thẻ cao 459 | Thẻ bị kéo dài cho bằng cột trái, giá rơi xa khỏi lời tả |
| Giá canh giữa, danh sách ngay dưới canh trái, nút trải hết bề ngang | ba trục trong một thẻ | Không thấy cái gì thuộc về cái gì |
| Một danh sách dùng chung cho hai giá | "mọi đầu ra VSTEP và APTIS" nằm dưới cả giá TOEIC | Sai với người học TOEIC |
| Hai nút "Tư vấn lộ trình", "Tự chọn số tháng" nằm dưới hai giá | hai nút, hai giá, không cùng cột | Không biết nút nào mua cái nào |
| Gói app là món chính lại là thẻ nhỏ không tên; Học 1 kèm 1 to gần gấp đôi, có tên | 640 và 1136 | Sức nặng ngược với ý muốn bán |
| Tiêu đề "Học phí" xa thẻ của nó hơn khoảng cách giữa hai thẻ | xa khoảng gấp đôi | Tiêu đề như rời khỏi nội dung |
| Thẻ kết quả cùng màu xám với các ô lựa chọn; ba câu hỏi mà hai kiểu đặt nhãn | | Không phân biệt được chỗ chọn với kết quả |

Gốc chung: từng khối làm riêng rồi xếp chồng lên nhau, không ai đặt khung cho cả phần trước.

**Luật:**

1. **Vẽ khung trước, đặt khối sau.** Mỗi phần có một mép trái và một bề rộng. Tiêu đề, thẻ, nút đều bám vào đó. Nội dung ít thì chia cột, hoặc để khối hẹp bám mép trái của phần; không thả giữa trang, cũng không kéo giãn một khối ít chữ cho đầy. Dòng chữ dài không quá khoảng 70 ký tự. Muốn canh giữa thì cả phần canh giữa, kể cả tiêu đề.
2. **Khối cùng cấp thì cùng khuôn:** cùng bề rộng, cùng thứ tự (tên, giá, gồm gì, nút). Khối chính hơn thì nổi hơn bằng một điểm nhấn, không bằng một kiểu bố cục khác.
3. **Nhãn đứng sát thứ nó gọi tên.** Nhãn ở trên hoặc ngay bên trái bộ nút; nhiều hàng thì cùng một kiểu đặt nhãn, các bộ nút thẳng mép trái với nhau (thêm mục 50, 51). Kiểu nhãn trái, nút tận mép phải chỉ hợp danh sách cài đặt có một công tắc mỗi hàng.
4. **Thẻ cao theo nội dung.** Cột bên dài hơn thì thẻ ngắn đứng yên khi cuộn (sticky, theo mục 42), hoặc đưa thêm điều người đọc cần; không đẩy giá xuống đáy để lấp chỗ. Chỉ thẻ cùng loại đứng chung một hàng mới kéo cao bằng nhau, khi đó ghim nút ở đáy cho thẳng hàng là đúng.
5. **Một thẻ một kiểu canh lề.** Có danh sách thì canh trái hết.
6. **Ý dùng chung cho nhiều lựa chọn phải đúng với từng lựa chọn.** Không đúng thì tách về từng cột.
7. **Khoảng cách nói lên quan hệ:** trong một nhóm hẹp hơn giữa hai nhóm, tiêu đề gần khối của nó hơn khối phía trước. Thẻ kết quả khác nền với ô lựa chọn.
8. **Nút nằm cùng cột với thứ nó mua, nó mở.** Món chính phải nặng hơn món phụ.
   - Form hỏi cùng một nhóm ô cho nhiều kỳ thi (ngày thi, mục tiêu): **mỗi kỳ thi một dòng**, các ô cùng loại thẳng cột, kể cả trên điện thoại; không thả ô nối đuôi nhau rồi để lưới tự rớt hàng (anh 31/12/2026: "mỗi kỳ thi 1 dòng mới đúng"). Dùng `next/man/nen/DongKyThi.tsx`.
9. **Thẻ giá nằm trọn một màn** (anh, 30/12/2026, ảnh thẻ học phí ở trang Học phí: "tỉ lệ thẻ này quá bựa không chung 1 khung hình"). Máy tính: từ tiêu đề thẻ tới nút và dòng ghi chú thấy cùng lúc, tính theo phần trang còn lại sau thanh trình duyệt và thanh trên (máy 1366x768 chỉ còn khoảng 588px). Điện thoại: vừa mở trang đã thấy nút chính; thanh chọn, giá và nút nằm chung một màn. Thẻ cao quá thì cắt theo thứ tự này, không thu chữ nhỏ hơn 13px: Điện thoại nhỏ (360px, còn 580px cao) cũng phải thấy nút chính lúc vừa mở, đo bằng bài kiểm chứ không căn vừa khít một cỡ: khách chưa tư vấn thì giá và nút đứng trước, "Học phí gồm" ở cuối thẻ; đang có thanh số tháng thì giá và nút bám đáy màn.
   - giá ghi một lần, ở dòng Tổng cộng ngay trên nút; chỉ khi có mua thêm món khác mới ghi riêng giá từng món;
   - điều đã có chỗ chọn ngay trên (kỳ thi) thì không ghi lại thành nhãn;
   - tên trang cỡ 24 tới 30px, câu phụ đứng cùng hàng;
   - danh sách "gồm gì" xuống hàng riêng dưới thẻ khi thẻ đang có thanh chọn;
   - thanh chọn của món chưa tích thì chưa hiện; chú thích dấu ★ đứng cùng hàng với con số.
   Một thẻ một nút chính. Nút mời nhắn Zalo đứng dưới dùng lớp `btn b-zalo` (nền xanh nhạt, logo Zalo, chữ xanh, rộng hết khung), không viết thành dòng chữ đỏ. Nút chính đã là Liên hệ tư vấn viên thì không thêm nút Zalo.

**Máy đo:** `scripts/can-doi-test.js` (app, admin, Cổng Mentor), `scripts/kiem-tra-can-doi.js` (web), cùng thước `can-doi-do.js`, máy tính và máy tính bảng. Bắt được: khối lệch khỏi tiêu đề hay khối kề, bộ nút chọn xa nhãn hay không thẳng nhau, mảng trống lớn trong thẻ, dòng canh giữa nằm cùng thẻ với danh sách canh trái, nút không có chữ và hình. Luật 9 có bài đo riêng `node scripts/can-doi-test.js the-gia` (khách chưa tư vấn, đã tư vấn, gấp; năm cách mua; bốn cỡ màn), web đo trong `kiem-tra-can-doi.js`. Bài của app mỗi lần chạy phải bắt đủ bốn lỗi đầu ở trang mẫu kém và không báo gì ở trang mẫu gọn. Chỗ cố ý để thì ghi `BO_QUA` kèm lý do.

**Máy không thấy, người duyệt phải nhìn** (docs/14 mục 4): luật 2, 6, 7, 8; khối không có nền lệch trục; khối hẹp nằm trong một tấm nền lớn; hộp thoại; điện thoại; các lựa chọn khác lựa chọn mặc định. Nheo mắt nhìn ảnh cả phần: trong một cột, các khối cùng cấp chỉ có một mép trái; che hết chữ đi vẫn thấy khối nào là chính; đọc từng ý chung dưới từng giá xem có đúng không.

## 67. Biểu tượng menu: mỗi mục một màu (30/12/2026, Team academic: "Thêm màu cho các icon, mỗi icon dùng màu khác nhau")

- **Ngoại lệ của luật icon một màu theo chữ:** chỉ menu chính của app học viên, tức menu trái, thanh dưới điện thoại (cả khách), bảng Thêm, và các ô ở Trang chủ. Cùng một mục thì cùng màu ở mọi chỗ. Icon ở nơi khác vẫn theo màu chữ.
- **Các ô ở Trang chủ theo cùng bộ màu** (30/12/2026, Team academic: "màu của các icon Học thử miễn phí và module không trùng nhau"): Đề luyện tập, Đề thi thử, Hỏi Mentor, Sổ câu sai, bài thầy giao lấy đúng màu mục đó ở menu (`mauMuc` ở `next/man/nen/chung.tsx`, biến `--mi`). Sáu module mỗi cái một màu (`MODULES.*.color`, `tint`), khác nhau và khác mọi mục menu, vì nhánh Module khác ở menu trái mở ra thì chúng đứng cạnh nhau (Câu mẫu Writing từng gần giống Hỏi Mentor). Đổi một màu thì chạy bài kiểm: hai màu gần giống nhau cũng bị báo.
- Trong một menu không có hai mục trùng màu. Chữ của mục giữ màu chung; vẫn là line icon nét 2, không thêm ô nền màu.
- **Mục đang mở giữ màu riêng của biểu tượng**, nhận ra nhờ nền nhạt và chữ đậm màu bé (điện thoại: chữ đậm màu bé).
- Màu phải đủ rõ trên nền trắng và nền mục đang mở (tương phản từ 3:1 trên nền trắng).
- Thêm mục menu mới thì thêm một màu vào `DISPLAY.navMau` (khóa là tên icon; ba kỳ thi dùng khóa vstep, aptis, toeic) và một ô ở `KF['DISPLAY.navMau']` trong `admin.js`. Sửa màu: admin › Cỡ hiển thị. Kiểm: `scripts/mau-menu-test.js`.
- **Hộp Liên hệ, hộp Hướng dẫn** (31/12/2026, Team academic: "thêm màu cho các icon thẻ gợi ý"): mỗi dòng một màu, Hỏi Mentor cùng màu với menu, Zalo giữ logo. Dòng mới thì truyền tên icon vào tham số cuối của `item` (`views/hub.js`), icon không có ở menu thì mượn màu qua `MUON` (`util.js`).
- **Mục con cũng có biểu tượng** (30/12/2026, Team academic: "Thêm icon cho 2 Vstep, Aptis"): nhánh nào trong menu trái cũng vậy, để chữ thẳng hàng. Màu mục con khác mọi mục đang thấy trong menu.
- **Menu trang quản trị, Cổng Mentor và Quản trị web cũng vậy** (30/12/2026, Team academic: "Thêm màu cho các icon trong admin"): mỗi mục, mỗi nhóm một màu, hai dòng đứng cạnh nhau phải khác hẳn nhau. **Mục con trong nhóm cũng có biểu tượng** (31/12/2026, Team academic: "thêm icon cho các thẻ con còn thiếu"): hình khác nhau trong cùng nhóm, cỡ 16 px. **Mỗi mục con một màu** (1/1/2027, anh: "đổi lại màu các icon không bị trùng", trước đó cả nhóm một màu): không trùng nhau, không trùng màu nhóm nào; tô theo thứ tự trong nhóm bằng `con1` đến `con10` của `DISPLAY.navMauQt`, web dùng đúng bộ màu đó ở `GCON`. Thêm mục con không cần khai màu. Chỗ khác cần hình nhóm thì dùng lại đúng hình, màu của menu (`mau` ở `next/man/quan-tri/khung.tsx`). Mục mới phải khai `ic` (admin: `SECTIONS`, web: `icon`). Mũi tên mở nhóm, Đăng xuất giữ màu chữ. App, Cổng Mentor: `DISPLAY.navMauQt` (`A.mauMucQt`, khóa là tên icon ở `SECTIONS`), sửa ở Cỡ hiển thị; thêm nhóm mới thì thêm một màu và một ô ở `KF['DISPLAY.navMauQt']`. Quản trị web: `GMAU` trong `assets/admin/admin.js` của repo web.
- Màu riêng chỉ nằm ở biểu tượng; mảng nền lớn sau biểu tượng để xám trơn, không chuyển màu theo từng mục (anh, 31/12/2026, trang Module khác).

## 68. Ô chọn xổ xuống: một kiểu cho mọi nơi, chữ không bị cắt (30/12/2026, Team academic gửi ảnh ô chọn chặng ở Tiến độ: "bị che mất chữ và các dropdown bị xấu")

- Cứ viết thẻ `<select>` bình thường. `src/js/o-chon.js` tự vẽ danh sách xổ xuống theo kiểu app (chuột, bàn phím) ở app, admin, Cổng Mentor, web, Quản trị web. Chạm tay thì để máy mở bảng chọn của máy. Không dựng kiểu danh sách riêng cho từng màn.
- Mũi tên, chỗ chừa cho mũi tên nằm ở phần `o-chon` cuối `app.css`; lớp riêng của ô không đặt lại nền ảnh, đệm phải.
- Ô phải rộng đủ mục dài nhất, tính cả tên chặng kèm tốc độ. Không trừ bề rộng theo % ở khung co theo ô (`max-width:calc(100% - 84px)` làm ô luôn hẹp hơn chữ).
- Trên điện thoại, ô chọn dài thì chiếm trọn hàng, hình bé lớn nhường chỗ.
- Kiểm: `node scripts/o-chon-test.js`.

## 69. Phông chữ: Plus Jakarta Sans (30/12/2026, Team academic: "dùng phông chữ Plus Jakarta Sans cho toàn bộ app")

- App, admin, Cổng Mentor, hợp đồng in, tài liệu PDF của bài TOEIC dùng một phông. Không ghi tên phông ở từng khối: mọi thứ kế thừa từ `body` trong `src/css/app.css`. Phông tải ở hai chỗ, đổi thì đổi cả hai: `scripts/khung.js` (bản tĩnh), `next/thanh-phan/goi.tsx` (bản Next).
- Phông này có dấu cách rất hẹp (.17em, phông cũ .28em) nên `*` trong `app.css` nới `word-spacing:.07em`. Không gỡ, chữ tiếng Việt sẽ dính nhau.
- Chỉ tải nét 560, 700, 800 (31/12/2026, Team academic: "font mặc định này a cảm giác hơi mỏng, e cần tăng weight lên 1 xíu, đừng tăng nhiều quá, dễ thành bold"; trước là 500). 560 vẫn khác rõ với 700, chữ chỉ rộng thêm khoảng 0,7%. Chỗ ghi 400, 500 trình duyệt tự lấy nét 560, chỗ ghi 600 lấy nét 700, cố ý: cùng con số, nét của phông này mảnh hơn phông cũ 20 đến 27%, chữ nhỏ thì mờ, tiêu đề và nút thì chìm. Trong mã vẫn ghi 400, 500, 600, 700 như thường; không thêm 400, 500, 600 vào link tải phông.
- Vẽ chữ bằng canvas (ảnh danh hiệu, video bé giảng) không theo CSS: chờ `document.fonts.load` rồi đặt `wordSpacing = '.07em'`.
- Số 1 của phông không có chân, đứng cạnh chữ (A1, B1) trông gần giống chữ l. Phông không có kiểu số khác. Ai thấy khó đọc thì tự chọn phông Andika trong hộp Cỡ chữ (mục 86).
- Phông không có ký hiệu phiên âm (ɪ, ʃ, ˈ...), máy tự lấy phông của máy cho phần này, như phông cũ.
- `scripts/lop-chung-test.js` báo lỗi nếu tên phông cũ quay lại, link tải phông khác bộ nét 560, 700, 800, hoặc mất phần nới dấu cách.
- Video bé giảng bài TOEIC trong `assets/toeic/be-*.mp4` quay trước ngày này nên chữ trên bảng còn phông cũ; dựng lại bằng `scripts/be-giang/dung.js` thì ra phông mới.

## 70. Màn làm đề (Thi thử, Luyện tập) chung một khung với màn bài học (30/12/2026, anh chê màn cũ: "hơi đơn điệu và bố cục cũng chưa đúng với ngôn ngữ thiết kế của app", "tương tự cho luyện tập"; duyệt bản mẫu cùng ngày)

- **Khung** (`KhungDe`, `next/man/nen/khung-de.tsx`): cột trái, thanh số câu (mục 26, 42), một thẻ gồm hai cột và chân thẻ. Thanh số câu và thẻ chung hai mép.
- **Cột trái** chỉ có từ 1220px (cỡ sẵn 100% thì 1100px không đủ ba cột). Thi thử: các kỹ năng (đã nộp có dấu tích, chưa tới có ổ khóa), kỹ năng đang thi mở ra các phần kèm tiến độ. Luyện tập: kỹ năng của kỳ thi, danh sách bài cùng kỹ năng, điểm cao nhất. Có cột trái thì ẩn dãy kỹ năng và hàng phần ở trên, không nói hai lần.
- **Bên trái là thứ để nhìn, bên phải là thứ để làm:** bài đọc, bảng nghe, đề viết, câu hỏi nói đứng yên bên trái; câu hỏi, ô viết, đồng hồ và nút thu bên phải. Phần chỉ có câu hỏi (Core) thì một cột.
- **Một bảng nghe cho cả phần**, tự đổi sang đoạn của câu đang đọc; đang phát thì giữ đoạn đang phát. Không đặt máy phát trong từng câu khi đang làm. Xem lại sau khi nộp thì nghe lại, lời thoại nằm ngay trên câu.
- **Các câu của một phần nằm chung một khung**, cách nhau bằng một nét, không mỗi câu một thẻ nổi.
- **Chân thẻ đứng yên ở đáy màn:** Quay lại bên trái, việc chính bên phải. Còn phần sau thì việc chính là Phần tiếp, Nộp bài nhẹ hơn.
- **Thi thử giống phòng thi:** đoạn nghe VSTEP phát một lần, không dừng giữa chừng; không có bé nổi; không gợi ý.
- **Điện thoại, máy tính bảng:** một cột. Bảng nghe thành một hàng gọn đứng yên; bài đọc, đề viết và phần làm là hai thẻ chuyển qua lại.
- Đoạn nghe thi thử bị ngắt (tải lại trang, rời trang, mất mạng): nút nghe mở lại, ghi rõ bị ngắt, bấm là nghe tiếp từ giây đang dở. Không mất lượt, không cho nghe lại từ đầu, kỳ thi nào cũng vậy (`next/man/thi-thu/nghe-do.ts`).
- Kiểm: `scripts/khung-de-test.js`, `nghe-do-test.js`, `ghim-test.js`, `cuon-test.js`.

## 71. Màn tư vấn, màn giá phải vừa một khung hình (30/12/2026, anh: "các form tư vấn lộ trình quá bựa không có UX-UI trong 1 khung hình, hãy fit cho nó padding và kích cỡ nó khớp tỉ lệ 100% của màn hình bao gồm cả mobile")

Vì sao bản cũ hỏng: câu hỏi, lời khuyên, tốc độ, Mentor, giá xếp chồng một cột; kết quả của khách trên điện thoại dài hơn 2.000px, nút chính nằm tận cuối, khách không thấy giá cùng lúc với lời khuyên.

- Đo ở trình duyệt 100%, sau khi trừ thanh trình duyệt: 1920x950, 1440x780, 1366x650, 390x664, 360x560. Khối phải nằm trọn trong màn, không cuộn.
- Giá và nút chính luôn thấy, không bị bé nổi hay thanh dưới che. Giá ghi một lần.
- Không ép bằng cách thu nhỏ chữ: chữ đọc từ 13px, nhãn phụ từ 12px. Thiếu chỗ thì chia thẻ (máy tính) hoặc chia bước (điện thoại), bỏ câu giải thích phụ trước.
- Một màn một việc: Tư vấn trả lời "học thế nào, bao nhiêu tháng, app bao nhiêu tiền"; Mentor, Giáo viên 1-1 chọn ở trang riêng (Học cùng Mentor, Giáo viên 1-1).
- Phần đọc thêm (thẻ Chi tiết) được cuộn, nút chính vẫn đứng yên trên điện thoại.
- Thẻ lời khuyên: nền xám nhạt, mỗi cách một dòng gồm biểu tượng, tên cách, nhãn viên xanh nhạt, mũi tên (mẫu anh gửi 31/12/2026). Không dùng nền vàng cho lời khuyên.
- Màn hỏi từng câu không đặt clip app: khách đang trả lời, clip chỉ làm nặng máy (anh, 30/12/2026). Clip dành cho trang giới thiệu. Bài kiểm chặn việc tải clip ở màn này.
- Kiểm: `node scripts/mot-khung-test.js`.

## 72. Ô đang chọn: nền đỏ, chữ trắng, không nền đen (30/12/2026, anh: "các nút active là màu đỏ chữ trắng")

- Hàng nút chọn (`.seg`: số phút ở Lộ trình, Màu nhấn ở Hồ sơ, mức hiểu bài ở Cổng Mentor), hàng phần đề (`.mk-tabs`), các bước dùng thử (`.try-c`): ô đang chọn nền `var(--ac)`, chữ trắng. `--ac` theo màu bé (Bé Dâu là đỏ, Bé Cam là cam, Bé Đào là hồng đậm), đã tính sẵn để chữ trắng đọc rõ. Không dùng `var(--ink)` cho ô đang chọn.
- **Từ tối 30/12/2026 áp dụng thêm cho thanh chọn viên `.sh-seg`** (Theo ngày, Theo tháng, Theo buổi; tab ba kỳ thi), ô chọn ở Tư vấn (`.gl-opts`, `.gx-opts`; web: `.pl-lv`), các mục quan tâm ở Mentor (`.k1-g`): anh nhắc lại "hiển thị nút mặc định là màu đỏ". Chữ nhỏ, biểu tượng bên trong ô phải trắng theo. Nền nhạt chữ đỏ chỉ còn ở menu (menu trái, thanh đầu trang khách, thanh dưới điện thoại), `.filters`, và thẻ dài nhiều chữ có nút tròn (tốc độ học).
- **Ngoại lệ:** ô chọn ở form tư vấn chia ba màu theo nhóm câu (mục 77); ngày trong tuần mỗi ngày một màu sáng (mục 81); các mục "Bạn quan tâm phần nào?" ở **trang Giáo viên 1-1** của khách nền hồng nhạt, tên mục chữ đỏ đậm, ô biểu tượng đỏ (31/12/2026, anh: "ở trang giáo viên 1-1 các thẻ active màu hồng"): tám mục chọn cùng lúc mà tô đỏ hết thì lấn nút Liên hệ. Trang Học cùng Mentor vẫn đỏ. **Cửa sổ Chọn gói, Mua thêm** (tab Mentor theo buổi, tab Giáo viên 1-1): mỗi mục đang chọn một màu riêng, chữ và biểu tượng trắng (31/12/2026, anh: "đổi lại màu các nút active trong form các màu khác nhau và icon màu trắng khi active, bỏ luôn gradient đỏ ở thẻ này"). Màu ở ô `mau` từng mục (`A.TUTOR.goi`), không dùng đỏ vì đỏ là của nút chính; nền cửa sổ trơn, không chuyển màu đỏ. Tab, thanh kéo và ô chọn một giữ như cũ.
- **Nút Liên hệ tư vấn viên ở thẻ giá đỏ sẵn**, không nhạt rồi rê chuột mới đỏ: điện thoại không có rê chuột.

- **Ngoại lệ:** ô chọn ở form tư vấn chia ba màu theo nhóm câu (mục 77); ngày trong tuần mỗi ngày một màu sáng (mục 81); các mục "Bạn quan tâm phần nào?" ở **trang Giáo viên 1-1** của khách nền hồng nhạt, tên mục chữ đỏ đậm, ô biểu tượng đỏ (31/12/2026, anh: "ở trang giáo viên 1-1 các thẻ active màu hồng"): tám mục chọn cùng lúc mà tô đỏ hết thì lấn nút Liên hệ. Trang Học cùng Mentor và cửa sổ Mua thêm vẫn đỏ.
- **Nút Liên hệ tư vấn viên ở thẻ giá đỏ sẵn**, không nhạt rồi rê chuột mới đỏ: điện thoại không có rê chuột. Trang từng khóa thì nút này viền trắng, đứng cạnh nút đỏ Chọn lộ trình, và ô chặng, ô tốc độ đang chọn nền hồng nhạt, đều theo ảnh mẫu anh gửi 31/12/2026 (mục 92).
- **Thanh kéo**: phần đã kéo màu hồng (pha từ `--ac`, theo màu bé), quầng quanh núm hồng nhạt; không dùng đen. App `.gl-range`, web `.pl-range`.
- **Chọn được nhiều mục thì mục nào cũng tắt bật được**, ô nào đang chọn thì tin gửi đi ghi mục đó. Phần giải thích chỉ mở mục bấm sau cùng, chừa sẵn chỗ bằng mục dài nhất (máy tính) để bấm mục nào trang cũng đứng yên; điện thoại không tự cuộn. Rê chuột lên ô đang chọn không đổi màu, vì vừa bấm xong chuột còn nằm đó, hai ô cùng chọn sẽ khác màu nhau.
- Trang Lộ trình đến ngày thi và thẻ của trang này ở Trang chủ không kèm hình bé, như mọi khối đầu trang gọn (mục 7). Chỉ giữ ở màn khóa (chưa có gói) và lời của Nhà tiên tri, chỗ bé nói.

## 73. Đã đăng nhập thì bé không đứng sẵn ở góc (30/12/2026, anh: "ẩn đi nút hỏi bé dâu ở trang khi đăng nhập học viên, khi nào cần nhắn thì mới hiện lên")

- Người đang học không cần một nút nổi trên mọi trang. Bé chỉ ra khi có lời đáng nói: việc vừa xảy ra, hạn khóa, lâu chưa học. Lời chào, lời tán gẫu không phải lý do để hiện.
- Nói xong bé tự ẩn hẳn; đang rê chuột vào thì chờ đọc xong; lời nhắc hạn khóa, lâu chưa học nán lại 3 giây khi người học bấm hay cuộn. Bấm × chỉ đóng lời đó. Đang làm bài thì chỉ nói chuyện của bài, không bao giờ đứng một mình không lời. Bé ghé qua không làm trang nhảy, không chừa chỗ sẵn.
- Ẩn một nút thì lối thay thế phải thấy ngay: Hỏi bé nằm trong hộp Hướng dẫn, nút Hướng dẫn có trên thanh trên của mọi trang và trong bài học.
- Khách chưa đăng nhập vẫn thấy bé, vì bé là trợ lý tư vấn (mục 34).
- **Nút trên thanh trên cùng phải đọc được tên việc** (31/12/2026, Team academic: "thay cái nút chấm hỏi là 1 nút liên hệ trung tâm để dễ nhận biết"): biểu tượng mơ hồ như dấu hỏi thì kèm chữ, hẹp quá thì dùng chữ ngắn, không bỏ hẳn chữ.
- **Hộp mở ra chỉ chứa đúng việc nút nói** (31/12/2026, Team academic: "có vài mục không phải là liên hệ mà là hướng dẫn, tách ra thành nút hướng dẫn riêng"): Liên hệ là gặp người thật (Zalo, hotline, Hỏi Mentor); Hướng dẫn là tự xem, hỏi bé. Nút nào không đủ chỗ trên thanh trên ở điện thoại thì thành một dòng trong hộp Hướng dẫn, không mất lối vào.
- Kiểm: `node scripts/be-an-test.js`.

## 74. Thẻ chặng ở Trang chủ: một con đường, không nhồi đủ số bài (30/12/2026, Team academic gửi hình mẫu thay hàng 36 chấm)

- Hàng 36 chấm giống nhau không nói được gì khi xem lướt. Vẽ quanh chỗ đang đứng và cho thấy đích; con số đủ nằm ở thanh tiến độ.
- Lá cờ chỉ đặt ở điểm có thật trong khóa (bài kiểm tra, đề thi thử), kèm số bài. Đoạn nhảy qua vài bài phải có dấu ba chấm, bài đứng trước đích phải là bài cuối chặng, để đường không trông ngắn hơn thật. "Chặng" chỉ dùng cho A1 → A2, mốc bên trong gọi là "Mốc".
- **Đích của mọi con đường là logo trung tâm** (anh, 30/12/2026), dùng `LogoDich`; lá cờ chỉ dành cho mốc giữa đường. Logo luôn đứng trên nền trắng, không đổi màu logo, không đặt thẳng lên nền đậm.
- Ô bài, nhãn, nút không đè nhau ở mọi tình trạng: mốc ngay sau bài đang học, còn một bài, bài cuối. Thêm tình trạng mới thì thêm ca vào bài kiểm.
- Điện thoại: chữ và nút trước, con đường bên dưới, bớt chỗ, bỏ thẻ tên phần vì dòng phía trên đã ghi.
- Kiểm: `scripts/the-chang-test.js`.

## 75. Màn mở đầu của khách: một thẻ tính, một bé to, một khung máy (30/12/2026, anh gửi ảnh mẫu: "Thiết kế lại trang giới thiệu này")

- Trái: tiêu đề hai dòng cân nhau, một câu dẫn, rồi MỘT thẻ "Tính toán lộ trình" chứa cả chỗ chọn (trên) và thẻ trắng kết quả (dưới: số tháng, các chặng, học phí, nút chính). Không để hàng chọn nằm trần trên nền. Link phụ "Tính theo ngày thi" ở đầu thẻ, không chen dưới nút chính.
- Phải: hàng chọn bé đứng trên cùng, lời bé, bé to ở giữa có bốn biểu tượng việc trong app, khung máy ở mép phải. Bốn biểu tượng dùng biểu tượng và màu của menu (mục 67), chỉ để minh họa, không bấm.
- Khung máy: viền titan, thanh trạng thái, vạch dưới nằm ngoài clip; màn bên trong luôn là clip app thật. Không vẽ thêm lịch, chuông hay nút app không có. Mọi trang khách dùng chung khung này (`DienThoai` ở `next/man/khach/chung.tsx`); thẻ thu nhỏ giữ khung cũ (mục 55).
- Chọn từng câu thì tiêu đề, khung máy đứng yên (canh theo mép trên), thẻ chỉ dài xuống dưới. Màn máy tính thấp bỏ câu dẫn từ đầu, không đợi chọn xong mới bỏ.
- Khách thi gấp: thẻ nói thẳng chưa kịp kèm nút Đổi ngày thi, lời bé cũng nói theo ngày thi, không để "5 tháng" đứng cạnh "2 tháng" mà không giải thích. Có ngày thi mà gói dài hơn lộ trình (3 tháng học, gói 4 tháng) thì ghi lý do ngay dưới các chặng.
- Clip lộ trình mở bằng việc hôm nay và 7 ngày học tới, đếm ngược ngày thi đến sau.
- Vừa một khung hình như mục 71. Máy tính: trọn thẻ và khung máy, kể cả lộ trình bốn chặng, chặng cấp tốc tên dài, khách thi gấp có thêm một dòng. Điện thoại: giá và nút chính bám đáy màn khi thẻ còn trong tầm mắt.
- Lộ trình dài hơn gói dài nhất (12 tháng) thì ghi "Học phí 12 tháng đầu", không để khách tưởng đó là tiền cả lộ trình.
- Kiểm: `CHI=mo-dau node scripts/mot-khung-test.js` (~10 giây).

## 76. Lịch dài thì vẽ thành đường các nút, chi tiết hiện khi rê chuột (30/12/2026, anh: "thiết kế lại lộ trình với số nút bằng với số ngày và hover vào nút ngày đó sẽ hiển thị chi tiết")

- Gần hai trăm thẻ chữ thì không ai đọc. Một ngày một nút, nhìn là thấy dài bao nhiêu, đang ở đâu, chặng nào tới khi nào; việc của từng ngày chỉ hiện khi rê chuột, chạm, đi bằng phím mũi tên.
- Số nút đúng bằng số ngày học ghi ở tiêu đề. Khúc chia theo chặng thật, không chia đều 25 ngày cho đẹp.
- Còn bài chưa kịp xếp thì nói ngay cuối đường, không để tưởng đi hết đường là học đủ. Điện thoại gập khúc cuối thì vẫn ghi ngày thi.
- "Ngày n" là ngày học thứ n trên app: nối tiếp các ngày đã học thật, nên bỏ một buổi thì số của các ngày sau lùi lại một.
- Không vẽ ổ khóa ở ngày sau: các ngày đó không bị khóa, chỉ là chưa tới.
- Đường luôn liền: hàng sau đi ngược lại, nối bằng khúc cong. Nhãn đứng gần nhau thì nhãn ít quan trọng nhường (ngày thi, hôm nay, cờ chặng, rồi mới tới ngày tháng).
- Nhãn trên đường nhường nhau theo bề rộng thật: ngày tháng đứng sát Hôm nay, Ngày thi thì ẩn; cờ chặng cần 3 ô trống, ô hẹp dưới 44px thì 4 (01/01/2027: "Hôm nay" từng đè "02/01"). Hai nhãn hở ít nhất 3px.
- Kiểm: `scripts/duong-ngay-test.js`.

## 77. Form tư vấn: ba nhóm câu, ba màu ô đang chọn (31/12/2026, anh: "mỗi màu active của từng nội dung dùng các màu khác nhau, chỉ cần 3 màu khác nhau là được")

- Ngoại lệ của mục 72, chỉ cho form tư vấn. Năm câu cùng tô đỏ, lại thêm nút chính đỏ, thì cả màn đỏ và không còn điểm nhấn.
- Chia theo nội dung: **mục tiêu** (Bạn thi gì, Cần đạt mức nào) xanh dương; **trình độ** (Đang ở trình độ nào, Chưa chắc trình độ?) tím; **thời gian** (Khi nào thi, Mỗi ngày học bao lâu) xanh lá. Không thêm màu thứ tư; câu mới thì xếp vào một trong ba nhóm.
- Đỏ để dành cho nút chính (Liên hệ tư vấn viên, Xem gói gợi ý). Hàng tab Gợi ý, Tốc độ, Chi tiết là chỗ xem, không phải câu trả lời: ô đang mở nền xám nhạt, chữ đậm.
- Cùng một câu thì cùng màu ở mọi nơi: form trong tài khoản, từng câu của khách, thẻ Tính toán lộ trình ở màn mở đầu, hàng tóm tắt trên điện thoại, và form tư vấn trên web.
- Ba màu sửa ở admin › Cỡ hiển thị (`DISPLAY.tvMau`). CSS: biến `--tvM`, `--tvD`, `--tvG`, câu nào nhận màu nào gom một chỗ ở cuối `app.css` (`--oc`).
- Mentor và các hàng chọn khác giữ ô đỏ theo mục 72; mục quan tâm ở trang Giáo viên 1-1 nền hồng, ở cửa sổ Chọn gói mỗi mục một màu (ngoại lệ ghi ở mục 72).
- Kiểm: `scripts/mau-menu-test.js` (đủ ba màu, không màu nào là đỏ của nút, chữ trắng đọc rõ).

## 78. Thẻ lộ trình cạnh câu hỏi tư vấn (31/12/2026, anh gửi ảnh mẫu: "Thiết kế lại màu sắc của lộ trình ở trang tư vấn lộ trình")

- Thẻ nền trắng (không nền kem): biểu tượng bản đồ, tiêu đề chữ đậm màu mực, nhãn hồng nhạt ghi số chặng học.
- Số chặng trong vòng tròn hồng đậm dần, nối bằng nét đứt; mỗi chặng một ô viền mảnh có tên và một dòng phụ ngắn. Số tháng (khi đã tính được) nằm bên phải ô, không chen vào tên.
- Ghi chú nằm trong một ô riêng ở cuối, có biểu tượng thông tin. Không kèm bé, clip.
- Số chặng, dòng phụ theo mục tiêu thật của khách. Luyện đề trước khi thi không tính là một chặng học.
- Hồng (`DISPLAY.tvMau.loTrinh`) đứng riêng, không trùng ba màu ô đang chọn (mục 77) và đỏ của nút chính.
- Điện thoại đang hỏi thì không vẽ thẻ này, để câu hỏi vừa một khung hình; lộ trình hiện ở màn kết quả.

## 79. Khối "hoạt động thế nào": thẻ bước, biểu tượng nhiều màu (31/12/2026, Team academic gửi mẫu cho Hỏi Mentor)

- Năm bước là năm thẻ cùng khuôn, mỗi thẻ: biểu tượng nhiều màu ở góc trái, nhãn số 01 đến 05 mỗi số một màu ở góc phải, tên bước, hai ba câu ngắn. Giữa hai thẻ có mũi tên nhỏ. Tên bước nói rồi thì câu dưới không nhắc lại.
- **Ngoại lệ thứ hai của luật icon một màu** (ngoại lệ đầu: mục 67): hình minh họa từng bước lấy nhóm Flat Color Icons (`Fc...`) của react-icons, giấy phép MIT. Chỉ import đúng hình cần dùng, không import cả nhóm. Nút, menu, nhãn vẫn dùng `A.icon`.
- Khối hẹp hơn 900px thì các thẻ xếp dọc, hình bên trái, chữ bên phải, bỏ mũi tên. Đo theo bề rộng khối, không theo màn hình, vì menu trái mở hay đóng làm khối đổi rộng.
- Tên bước, chữ, dòng phụ sửa ở admin (`howSub`, `how1T` đến `how5T`, `how1` đến `how5`); số phút, số giây lấy từ cài đặt phòng Mentor, không gõ tay.

## 80. Thẻ mời làm thử: biểu tượng, tên, một câu, chân thẻ có mũi tên (30/12/2026, Team academic gửi mẫu thẻ trên OLMS: "Thiết kế lại các thẻ học thử miễn phí này như olms")

- Áp cho khối Học thử miễn phí ở Trang chủ (chưa mua), khối Bạn vẫn làm được (hết hạn). Tên khối nằm ngoài, mỗi lối một thẻ trắng riêng, không lồng ô xám trong một thẻ lớn.
- Thẻ từ trên xuống: ô biểu tượng màu của mục (mục 67), tên, một câu mô tả, đường kẻ mảnh, chân thẻ có chữ hành động màu bé và mũi tên trong vòng tròn nhạt. Cả thẻ là một link. Rê chuột thì vòng tròn đậm lên, không đổi màu viền.
- Câu mô tả nói điều app có thật. Số đề đếm từ đề đang mở của đúng kỳ thi mà trang đó mở ra, không gõ số tay.
- Từ 860px trở xuống: mỗi thẻ một hàng, biểu tượng đứng cạnh tên cho gọn.
- Hàng Module bên dưới giữ kiểu ô nhỏ: sáu mục, chỉ để tìm nhanh. Ô Hỏi Mentor của người hết hạn cũng giữ kiểu ô việc cần làm, vì chữ của nó đổi theo tình trạng (Mentor đã trả lời, phòng đang mở).
- Kiểm: `scripts/loai-hv-test.js`.

## 81. Ngày trong tuần đang chọn: mỗi ngày một màu sáng (31/12/2026, anh: "active các ngày học trong tuần là các màu khác nhau (dùng các mã màu sáng)")

- Bảy ngày, bảy màu sáng khác hẳn nhau; ngày chưa chọn vẫn nền trắng. Chữ trên ô màu sáng là chữ tối, không dùng chữ trắng (khó đọc).
- Ngoại lệ của mục 72, chỉ cho hàng chọn ngày trong tuần: Lộ trình và "Ngày trực trong tuần" ở admin. Hàng Thời gian học mỗi ngày vẫn đỏ.
- Màu để một chỗ: `DISPLAY.ngayMau`, sửa ở admin › Cỡ hiển thị; `A.mauNgay` (`util.js`) đọc và tự chọn màu chữ. Hàng chọn ngày mới thì gọi hàm này, không gõ mã màu riêng.
- Kiểm: `scripts/mau-menu-test.js` (đủ bảy màu khác nhau, chữ đọc rõ, bỏ chọn thì trắng lại).

## 82. Thẻ lật từ vựng: xám là chưa lật, xanh lá là đã lật (31/12/2026, Team academic: "ban đầu màu xám nhấn vào đổi tông xanh")

- Màu chỉ nói một điều: thẻ đã lật hay chưa. Chưa lật: cả thẻ nền xám nhạt, chữ mực. Lật rồi: cả thẻ sang xanh lá nhạt, từ và nghĩa màu xanh đậm. Lướt mắt là biết còn thẻ nào chưa xem.
- Không đổi màu thẻ theo bé, theo chủ đề. Mọi thẻ lật dùng chung: thẻ trong bài học (`.fc`), thẻ lớn ở Sổ tay của tôi (`.vflash`), thẻ học thử trên web (`.gm-card`).
- Ô "Xem nghĩa" nền trắng, rộng hết thẻ, sát đáy, cao bằng nhau ở mọi thẻ. Nghĩa hiện đúng trong ô đó, chỗ đã giữ sẵn nên lật thẻ không làm hàng cao lên.
- Nghĩa ghi kèm câu dịch ("nghĩa · câu dịch") thì nghĩa đứng riêng, đậm; câu dịch chữ nhỏ bên dưới. Không để hai thứ thành một khối đậm. Dùng `NghiaThe` ở `next/man/nen/chung.tsx`.
- Khung tranh nền trắng rộng hết thẻ, tranh nằm giữa.
- Kiểm: `scripts/the-lat-test.js`.

## 83. Trang Hỏi Mentor tông xanh dương (31/12/2026, anh gửi hình mẫu: "Thiết kế giao diện mentor theo hình này")

- **Ngoại lệ của nút đỏ, màu theo bé (mục 72), chỉ trong trang Hỏi Mentor của học viên.** Lớp `.mq-xanh` bọc cả trang, đổi biến `--ac`, `--acD`, `--acT`, `--acI`, nên nút chính, tab, ô đang chọn, chấm số cùng xanh. Không dùng lớp này ở trang khác; hộp thoại, menu trái, Cổng Mentor giữ màu chung.
- Thêm khối vào trang này thì dùng `text-ac`, `bg-acT`, `text-acI`; không viết `--red`, `redT` cho phần nhấn. Đỏ chỉ còn cho lỗi và nút Rời phòng. Xanh lá là phòng đang mở, vàng là phòng đang gặp học viên khác.
- Hình minh họa ở khối đầu trang và khối mời mua là hình anh gửi (`assets/mentor/hoi-mentor.webp`, đổi ở admin, chữ `heroImg`). Thẻ từng phòng vẫn không có hình nhân vật: số phòng 01, 02, có Mentor trực thì chữ viết tắt tên.
- Đến lượt thì khối có nút Vào phòng Mentor đứng trên cùng trang, vì chỉ có 30 giây.
- Đang có phòng mở thì điện thoại bỏ hình để phòng Mentor lên cao. Ngoài giờ: máy tính bày sẵn các phòng, điện thoại thu lại một dòng bấm mở.

## 84. Biểu đồ ở Tiến độ (31/12/2026, Team academic gửi hình mẫu: "Thiết kế giao diện tiến độ như hình")

- Hai khối đầu trang: Thống kê & Biểu đồ tiến độ (vòng bài học, cột phút học theo ngày, đường điểm theo tuần) và Kỹ năng của bạn (hàng ô điểm, đường nối các kỹ năng). Các phần khác của trang xếp bên dưới. **Không có thẻ chặng** (bé, con đường, nút Học tiếp): anh bỏ 31/12/2026, Trang chủ đã có. Người có từ hai chặng thì ô chọn chặng nằm cạnh tiêu đề đầu trang, đổi mọi khối bên dưới.
- **Chấm, cột phải nằm đúng trị số trên trục.** Phần trăm làm tròn mà cộng lại vẫn đủ 100. Hai biểu đồ điểm cùng một đơn vị: điểm trên 100.
- Nhãn không đè số trục, không đè nhau, không đè vạch mục tiêu: số chạm vạch thì vào trong cột, cột thấp quá thì nhấc lên trên vạch. Màn hẹp thì nhãn chỉ còn con số.
- **Màu nói xu hướng** (anh 01/01/2027: "dùng các màu khác nhau để biểu diễn xu hướng"). Phút học: ngày đạt mục tiêu xanh lá, chưa đạt vàng, cùng màu với vòng bài học; không đặt mục tiêu thì một màu xanh dương. Điểm theo tuần: đoạn nối và nhãn tuần xanh lá khi tăng, đỏ khi giảm, xanh dương khi đi ngang (đổi dưới `bdNgang` điểm), tuần đầu xám vì chưa có gì để so. Mỗi biểu đồ có chú thích màu ở chân thẻ; chú thích đường vẽ kèm hướng lên, xuống, ngang để không chỉ dựa vào màu.
- Màu kỹ năng lấy ở `A.skMeta`, không đặt màu mới. Core chỉ hiện khi chặng đang xem là APTIS (30/12/2026). Nhãn hai tuần chạm nhau thì tự bỏ chữ "điểm", đo thật trên máy người dùng. Kỹ năng chưa có điểm thì ghi "–", không vẽ thành 0.
- Còn dùng số mẫu thì mỗi khối có nhãn "Dữ liệu mẫu". Người chưa học gì vẫn thấy lời mời học bài đầu, không thấy biểu đồ mẫu.
- Kiểm: `scripts/bieu-do-tien-do-test.js`.

## 85. Nút Cỡ chữ: phóng cả giao diện, bố cục tự về kiểu màn nhỏ hơn (31/12/2026, Team academic: "chữ của app hơi nhỏ, thêm tính năng tăng size trên navbar, tính toán để không vỡ cấu trúc app")

- **Thanh kéo từng 1%, từ 90% (điện thoại từ 100%) tới 140%** (31/12/2026, Team academic: "thanh kéo để người dùng tự điều chỉnh, tính toán bố cục thật hợp lý, để điểm reset hoặc các điểm khuyến nghị"; bản đầu là ba nút). Dùng thanh kéo hồng `.gl-range` có sẵn. Ba điểm bấm được: Mặc định (100%), Lớn (112%), Rất lớn (125%); kéo lệch 1% thì hút vào điểm.
- **Đang kéo thì trang đứng yên**, chỉ chữ mẫu trong hộp lớn dần; thả tay mới đổi cả trang. Đổi ngay lúc kéo thì thanh chạy khỏi con trỏ. Đổi xong hộp vẫn đứng yên, giữ cỡ lúc mở, để kéo thử tiếp. Bấm phím mũi tên: từng 1%, ngừng bấm một nhịp mới đổi.
- Máy tính: thanh dừng trước mức làm menu trái chỉ còn biểu tượng (màn 1366 là 133%), nhưng luôn tới được điểm Rất lớn.
- Người dùng dừng ở mức nào cũng được nên bài kiểm kéo qua mọi mức cách nhau 2% ở sáu cỡ màn, không chỉ soi ba điểm khuyến nghị. Chỗ hay vỡ là ngay trước khi trang đổi sang bố cục hẹp.
- Phóng chữ, nút, khối cùng tỉ lệ; không tăng riêng `font-size`, vì chữ lớn trong khung cũ là tràn.
- **Mốc `@media` nhân theo cỡ đã chọn** (`A.coMedia`, `src/js/co-chu.js`): laptop 1366 chọn 125% thì bày như cửa sổ 1093, là kiểu app vốn có. CSS mới viết `@media` px như thường, không phải làm gì thêm.
- **Mã JS hỏi bề rộng màn để chọn bố cục thì dùng `A.khopMan('(max-width:700px)')`, `A.rongMan()`**, không dùng `matchMedia`, `innerWidth`: hai cái đó không biết cỡ chữ đã chọn. Đo vị trí thì vẫn `innerWidth` và `A.zf()` như mục 63.
- Khối dùng `100vw`, `100vh` thì viết `calc(100vw * var(--vf,1))`.
- Điện thoại dừng ở mức trang còn rộng 320px: máy 390 tới 121%, máy 375 tới 117%, máy 360 tới 112%, thanh kéo dừng ở đó; máy 320 không có nút. Bản 320px của app phải luôn đúng, vì người chọn chữ lớn trên điện thoại thấy đúng bản đó.
- Thả tay là đổi ngay, vẫn ở đoạn đang đọc, bài đang làm giữ nguyên. **Đi theo tài khoản** (Team academic 31/12/2026, thay cách nhớ theo máy của bản đầu): đăng nhập máy nào cũng thấy cỡ chữ, phông đã chọn. Lưu đúng số đã chọn; màn không tới được mức đó thì dừng ở mức gần nhất (90% ở máy tính là 100% trên điện thoại, 140% là 121% trên máy 390) và không sửa số đã lưu. Khách, tài khoản mẫu, trang quản trị, Cổng Mentor không có tài khoản riêng để lưu nên nhớ trên máy. Khách đã chọn rồi mới đăng nhập: tài khoản có lựa chọn thì theo tài khoản, chưa có thì nhận lựa chọn của khách, nhưng chỉ sau khi hỏi máy chủ. Tài khoản mẫu, trang quản trị có ô nhớ riêng, không lẫn sang học viên. Đăng xuất thì máy về cỡ của khách. Hộp không ghi dòng giải thích.
- **Màn phải vừa một khung (mục 71) thu riêng phần thân, không thu cả trang:** `--vk` (`A.applyUiZoom`) giữ thân trang khách và Tư vấn lộ trình ở cỡ cũ khi cỡ sẵn là 100%; `--vs` thu nhẹ menu trái khi chỉ thiếu một chút là đủ chỗ cho thẻ Tiếp tục học. Người dùng tự kéo lớn thì mọi thứ cùng lớn, trang được phép cuộn. Màn chờ (`scripts/trang-goi.js`) dùng cùng công thức, sửa thì sửa cả hai.
- Kiểm: `scripts/co-chu-test.js`.
- **Nút hiện ra giữa chừng không được làm thanh trên xuống hàng.** Thanh đầu bài học luôn một hàng, tên bài dài thì rút gọn; màn dưới 1440 ẩn chữ "Xong x/y phần" (còn vòng %). Lỗi thật 31/12: câu sai đầu tiên làm hiện nút Câu sai, cả trang tụt 60px đúng lúc xem lời giải. Thanh trang khách khi có nút giỏ (mở bán) vẫn giữ đủ mọi nút: bớt lề, thu logo, không ẩn nút nào. Kiểm: `bam-test.js`, `smoke-test.js`.

## 86. Người học tự chọn phông, phông mặc định giữ nguyên (31/12/2026, Team academic: "sẵn cho chọn font chữ luôn, chọn những font nổi bật và hỗ trợ tiếng việt chuẩn làm chung cái này")

- Nằm trong hộp Cỡ chữ (`src/js/phong.js`). **Mặc định vẫn là Plus Jakarta Sans** (mục 69, anh xác nhận 31/12); ai tự chọn thì chỉ người đó thấy phông khác, đi theo tài khoản như cỡ chữ. Trang quản trị, Cổng Mentor, web, hợp đồng, ảnh danh hiệu luôn dùng phông mặc định.
- Ba phông thêm, đều miễn phí (giấy phép OFL), có đủ dấu tiếng Việt: **Nunito** (tròn, mềm), **Be Vietnam Pro** (người Việt vẽ, dấu cân), **Andika** (SIL làm cho người mới học đọc: I, l, 1 khác hẳn nhau). Không quá ba phông thêm: nhiều hơn thì người học phân vân, mỗi phông lại phải soi bố cục.
- Đã loại: Lato, Figtree, DM Sans, Poppins, Outfit, Rubik, Atkinson Hyperlegible Next vì bản Google Fonts không có bộ chữ tiếng Việt; Lexend vì anh vừa đổi khỏi phông này.
- **Bố cục phải đúng cả khi phông chưa tải tới** (mạng chậm, bị chặn: máy dùng phông có sẵn, có máy rộng hơn 15%). Bộ kiểm trên GitHub gặp đúng cảnh này 31/12/2026: nhãn biểu đồ đè nhau, thẻ khóa cao quá, ô chữ bị ép ba dòng. Chỗ dễ vỡ thì đo thật (`useGon` ở `BieuDo.tsx`) hoặc cho thêm hàng, không ép ô. Phông chờ đặt là Arial, rộng gần bằng Plus Jakarta Sans (lệch dưới 3%), đứng trước `system-ui` vì phông máy có nơi rộng hơn 20% làm thanh đầu trang đè nhau; đừng đổi thứ tự này.
- Phông chỉ tải khi có người chọn. Tắt từng phông ở admin › Cỡ hiển thị (`phongTron`, `phongViet`, `phongRo`); máy đang dùng phông bị tắt tự về mặc định.
- CSS không ghi tên phông ở từng khối: mọi thứ kế thừa `var(--phong)` ở `body`. Thêm phông thì thêm vào `PHONG` trong `scripts/co-chu-test.js`, bài kiểm soi phông đó ở mọi điểm khuyến nghị.

## 87. Thanh đầu trang không ngợp: ít mục, có khoảng thở, trang tách khỏi phần trong trang (31/12/2026, anh: "navbar của web ngợp quá", "tạo nguyên tắc và bộ kiểm")

- **Các nút trên một thanh dùng chung một bộ số** (31/12/2026, Team academic: "tinh chỉnh kích thước header lại đều hơn"): cùng chiều cao, bo góc 10px, hình 18px, cỡ chữ, khoảng cách; nút chính (Đăng nhập) nổi bằng nền đỏ, không bằng kích thước hay kiểu bo riêng. Màn rộng: hình và chữ một hàng, cao 40px, chữ 14px, cách 8px. Màn hẹp: chữ 11px dưới hình, cao 44px; chật thì bớt lề và khoảng cách trước, không trộn hai kiểu trong một hàng. Chỉ bớt nút khi màn quá hẹp và nút đó đã có lối khác (Hồ sơ ở bảng Thêm, fanpage ở chân trang, Liên hệ ở hộp Hướng dẫn trong bài). Riêng số chuỗi ngày giữ chữ 14px ở mọi cỡ màn. Sửa ở khối `--nh` của `app.css`, không viết kích thước riêng cho từng nút. Kiểm: `node scripts/nut-dau-trang-test.js`.
- **Ý ban đầu của web, giữ khi thiết kế lại:** bấm tên khóa (Luyện thi VSTEP, Luyện thi APTIS) là vào trang riêng của khóa đó; Tư vấn lộ trình, Học phí, Học cùng Mentor, Giáo viên 1-1, Hỏi đáp là các phần trang khóa nào cũng có, bấm thì nhảy tới phần đó của trang đang xem. Hai loại phải nhìn ra là hai loại, không xếp ngang hàng một dãy.
- **Web dùng thanh hai tầng** (31/12/2026, anh: "thử menu 2 tầng nha"): tầng trên là trang (tên khóa) và nút, tầng dưới là các phần của trang đang xem. Con số dưới đây tính cho từng tầng. Phần đang xem ở tầng dưới: chữ đỏ, không ô nền; tên khóa đang mở ở tầng trên: nền hồng nhạt chữ đỏ (mục 72). Cuộn xuống chỉ còn tầng dưới, đầu hàng có logo và tên khóa đang xem (trang chủ chỉ logo; anh dặn cùng ngày), Học thử vẫn có trên thanh.
- **Con số**, giữ một chỗ ở `LUAT` trong `scripts/thanh-dau-do.js`: một hàng nhiều nhất 6 mục chữ (menu con tính là một), 8 thứ kể cả nút; chữ hai mục cách nhau ít nhất 24px (màn hẹp hơn 1280px thì 12px); logo cách mục đầu ít nhất 28px; một nút nền màu nhấn; không tràn.
- **Tỷ lệ** (31/12/2026, anh: "cân lại khoảng cách và tỷ lệ nha"; thanh web lúc cuộn có logo cao 42px trong thanh 48px, sát mép, tên khóa dính logo): logo cách mép trên và mép dưới của thanh khoảng 8px; ô chữ có nền và nút đứng cùng hàng thì cùng cao; các mục cách đều nhau, bằng khoảng từ logo hay tên khóa tới mục đầu; thanh có hai trạng thái thì cùng một thứ giữ nguyên cỡ ở cả hai. Kiểm: web `scripts/kiem-tra-thanh-dau.js`.
- **Đếm cả nút chỉ người quản trị thấy** (bánh răng). Thanh cũ của web vừa khít với khách, thêm bánh răng là tràn.
- Muốn thêm mục thì bỏ hoặc gom một mục khác trước. Không thu cỡ chữ, không bóp khoảng cách để nhét thêm.
- Mục anh đã chốt (Học cùng Mentor, Giáo viên 1-1, nút Zalo xanh có logo) không tự bỏ, tự giấu: dựng thử rồi hỏi.
- Thanh khách của app chưa đạt: 5 mục cộng 5 nút, đang chờ anh quyết. Bài kiểm giữ mức hiện tại ở `CHO`, chỉ được tốt hơn; sửa xong thì xóa `CHO`.
- Kiểm: `scripts/thanh-dau-test.js` (app), `scripts/kiem-tra-thanh-dau.js` (web), chung thước `scripts/thanh-dau-do.js`.

## 88. Menu dọc: một thang giãn cách, không ép riêng một nhánh (31/12/2026, Team academic gửi ảnh menu trái: "chưa có bộ quy tắc giãn cách, nhìn chật chội quá")

- **Lỗi cũ:** mở Module khác thì riêng năm mục con bị ép còn 26px, cách nhau 1px, các mục bên dưới còn 30px, trong khi VSTEP, APTIS ngay trên cao 30px, cách 2px. Mỗi lần thiếu chỗ lại ép thêm một chỗ nên cùng một menu có bốn nhịp.
- **Thang chung** là năm biến ở đầu `src/css/app.css`; menu trái app, trang quản trị, Cổng Mentor cùng đọc:

| Biến | Là gì | Màn rất cao (trên 1000) | 960 đến 1000 | 840 đến 960 | 785 đến 840 (laptop) | Dưới 785 (laptop thấp) |
|---|---|---|---|---|---|---|
| `--nav-cha` | Cao mục cha | 48 | 44 | 40 | 36 | 36 |
| `--nav-con` | Cao mục con | 40 | 36 | 34 | 32 | 32 |
| `--nav-gc` | Giữa hai mục con, cha tới con đầu | 2 | 2 | 2 | 2 | 2 |
| `--nav-g` | Giữa hai mục cha | 4 | 4 | 4 | 4 | 3 |
| `--nav-gn` | Mục con cuối tới mục cha kế | 10 | 10 | 8 | 8 | 6 |

  Chiều cao tính theo px của trang sau khi phóng (`data-cao`, `A.applyUiZoom`), nên đúng cả khi người học kéo Cỡ chữ.
- **Thiếu chỗ thì đổi cả thang một nấc, không ép riêng mục nào.** Mục con không dưới 32px, mục cha không dưới 36px. Vẫn thiếu thì theo thứ tự: ẩn thẻ Tiếp tục học, chỉ mở một nhánh và thu nhỏ logo (dưới 785; bấm mở, gập lúc này không đè lựa chọn ở màn thường), cuối cùng mới cuộn riêng menu, có dải mờ ở mép dưới thấp hơn một mục và mục đang mở luôn nằm trong khung.
- **Khoảng cách nói lên quan hệ:** trong nhánh hẹp hơn giữa hai mục cha, sau nhánh rộng gấp đôi giữa hai mục cha.
- **Trục:** biểu tượng mục con thẳng mép chữ mục cha; đường nối nằm dưới biểu tượng mục cha. Nền mục đang mở cách chữ ít nhất 6px mỗi bên.
- Menu chỉ còn biểu tượng (dưới 1024px): ô bấm luôn 48px, không theo nấc.
- Thêm menu dọc mới thì đọc năm biến này, không ghi số riêng. Quản trị web chép `admin.css` nên theo cùng thang laptop vừa (40, 34).
- Kiểm: `scripts/gian-cach-menu-test.js`.

## 89. Học thử nằm ở menu, không chen vào luồng tư vấn, luồng mua (31/12/2026, Team academic: "đưa học thử lên menu, để học viên ko bị cắt luồng tư vấn, luồng mua")

- Anh chọn "Bỏ 8 chỗ, giữ câu làm thử tại chỗ". Đã bỏ, đừng thêm lại. App: dải Xem app của một bạn đang học ở trang chủ khách, nút Học thử Bài 1 đầu mỗi chặng, nút học thử cạnh Chọn lộ trình, thẻ học lại Bài 1 của người hết hạn. Web: nút dưới video, nút ở popup chi tiết chặng, link ở khối Đăng ký, nút dưới video của landing.
- Vẫn giữ: mục Học thử ở menu và chân trang, trang Học thử, khối Học thử miễn phí của người có tài khoản chưa mua, nút Bắt đầu ở dòng Bài 1 trong danh sách bài, câu làm thử ngay trên web.
- Việc làm ngay tại chỗ thì được, vì khách không rời trang. Làm xong, nút chính dẫn sang Tư vấn lộ trình.
- Màn có nút tư vấn, mua hay gia hạn thì không đặt nút học thử cạnh nút đó.
- Kiểm: app `scripts/loai-hv-test.js`, web `scripts/kiem-tra-hoc-thu.js`.

## 90. Rời câu là im (31/12/2026, Team academic: "đã chuyển qua bài tiếp theo nhưng audio cũ vẫn chạy")

- Sang câu, sang phần, Thoát, Back, đổi menu: tiếng của câu cũ dừng ngay. Mỗi lúc chỉ có một tiếng: bấm nghe cái mới thì cái cũ dừng.
- Mọi tiếng đi qua `A.tts` (`src/js/util.js`). Màn có nút sang câu mà địa chỉ trang không đổi thì gọi `A.tts.stop()` trong hàm sang câu; phát bằng `new Audio` thì bọc `A.tts.giu(...)`.
- Giọng trình duyệt tải qua mạng có thể bỏ qua lệnh dừng khi chưa kịp kêu, nên `A.tts` canh lúc câu đã dừng cất tiếng để dừng lần nữa. Không gọi thẳng `speechSynthesis` ở màn mới.
- Ngoại lệ: các câu chung một đoạn nghe (màn học, Luyện tập, Thi thử) chuyển câu trong đoạn thì đoạn nghe chạy tiếp, không mất lượt.
- Đáp án lặp lại (xếp từ vào nhóm) thì chấm xong không đọc: "food, food, food..." không giúp gì.
- Kiểm: `scripts/dung-tieng-test.js`.

## 91. Bấm vào đâu thì cả màn mở ra phải đứng ở đó (31/12/2026, Team academic bấm Bài 27 trên con đường: "bấm vào chưa ra đúng bài")

- Địa chỉ đúng chưa đủ. Cột danh sách, mục lục, thanh số câu của màn mới phải cuộn sẵn tới mục vừa bấm và tô nó; người dùng nhìn danh sách trước, thấy Bài 1 thì nghĩ là mở nhầm.
- Màn học: tên bài đang mở nằm ngay dưới tên chặng, các phần xổ sẵn. Phần đang học nằm sâu thì cuộn tới phần đó, tên bài vẫn dính ở trên. Áp cho đổi bài, đổi phần, Back, tải lại; điện thoại thì lúc mở mục lục, đóng thì về lại chỗ câu hỏi.
- Chỉ cuộn đúng lúc đổi bài, đổi phần. Người học đang tự cuộn cột bài thì không giật lại, không làm nhảy phần câu hỏi.
- Ô bài chưa mở được cũng dẫn tới đúng bài đó, màn khóa nói vì sao; không để ô bấm vào không có gì xảy ra, không đưa sang bài khác.
- Khung thông tin khi rê, chạm đặt ở phía che ít ô bài khác nhất. Nút trong khung phải bấm được bằng ngón tay (khung không tự đóng trước khi nút nhận lần chạm).
- **Rộng hơn, mọi link (anh 31/12/2026: "mở rộng kiểm internal link toàn bộ"):** chữ trên link nói đi đâu thì mở đúng đó. Chưa vào được (hết hạn, chưa mua) vẫn mở đúng bài, màn khóa nói vì sao; không lặng lẽ đưa sang trang khác.
- **Địa chỉ có một nguồn:** app lấy từ `A.url.*` (`src/js/routes.js`), không viết tay `'#/khoa-hoc/...'` trong màn. Bài chưa có mã thì `A.url.buoi(khóa, số bài)`. Đổi địa chỉ thì thêm link cũ vào `LEGACY` cùng file. Link giữa các trang web do `kiem-tra-dong-bo.js` (repo web) soi: trang, chỗ neo sau dấu #, đúng kỳ thi.
- Kiểm: `scripts/link-chu-test.js` đi mọi trang của 6 loại người dùng, menu quản trị, Cổng Mentor.
- Kiểm: `scripts/dung-bai-test.js` bấm thật từng ô, so bài ghi trên ô với tên trang và bài ở cột trái.

## 92. Trang từng khóa: chọn ở trái, nội dung đổi ở phải (31/12/2026, anh gửi ảnh mẫu: "Thiết kế lại giao diện khóa học như hình bên")

- **Lựa chọn nhiều cấp thì mỗi cấp một hàng nút ngang**, cấp to ở trên: chặng, rồi tốc độ. Không xếp chồng ba khối dài để người học cuộn tìm. Mọi chặng luôn thấy đủ trong một màn.
- **Bấm nút nào thì hàng nút đứng yên**, chỉ phần dưới và danh sách bài đổi. Dòng mô tả phía trên hàng nút phải giữ sẵn chỗ hai dòng.
- **Ô đang chọn ở trang này nền hồng nhạt, chữ đỏ** (theo ảnh mẫu, ngoại lệ của mục 72): màu đỏ đặc dành cho một nút chính ở thẻ đầu trang. Không chỉ dựa vào màu: ô chặng có thêm chữ "Đang chọn", "Đang học", cả trên điện thoại.
- **Một trang chỉ một chỗ chọn cùng một thứ.** Khối "Bạn muốn học từ đâu?" đang hỏi thì ẩn hai hàng nút bên dưới.
- **Con số tính theo giả định nào thì giả định đó phải khớp chữ ngay cạnh.** Ô ghi "ít nhất 1 giờ mỗi ngày" thì thời lượng của ô đó không được tính theo 1 giờ 30.
- **Hai nút cạnh nhau phải tới hai nơi khác nhau.** Nút Liên hệ mở khung liên hệ, không đưa sang trang Chọn lộ trình.
- Kiểm: `scripts/khoa-test.js`, `scripts/so-gio-test.js`, `scripts/doi-chang-test.js`.

## 93. Một màn một khung (31/12/2026, Team academic: "khi nhấn vào bản đồ chặng thì nó lại giữa header có trang infor và body của trang khóa học")

- Khung khách (thanh giới thiệu, chân trang trung tâm) chỉ chứa trang dựng bằng khuôn của khách. Khung app (menu trái, thanh dưới) chỉ chứa màn của người đang có tài khoản, kể cả học viên mẫu. Không ghép thanh của bên này với thân của bên kia.
- Gốc của lỗi: một địa chỉ dùng cho cả hai loại người, mà chỉ đổi thanh đầu trang theo người xem, thân thì giữ nguyên. Thêm đường dẫn mới thì quyết luôn khách mở nó thấy gì: trang riêng cho khách, vào app mẫu, hay thẻ mời đăng nhập.
- Hiện nay: chặng `/khoa-hoc/<chặng>` có trang riêng cho khách (`next/man/khach/ChangKhach.tsx`); Học thử, Module, kho đề Luyện tập, Thi thử vào app của học viên mẫu (`vaoThu` ở `app.js`).
- Nút thoát trong bài nói đúng nơi nó dẫn về (`A.loiRaBai`).
- Trang chặng của khách không mời học thử (mục 89); nút chính là Tư vấn lộ trình.
- Kiểm: `node scripts/khung-khach-test.js` (mọi lối vào, tải lại, Quay lại, mọi link trên trang khách, đăng nhập, đăng xuất).

## 94. Một bộ icon nét: Tabler qua react-icons (02/01/2027, Team academic: "dùng bộ icon react", chọn "Cả app, kiểu nét một màu")

- Mọi icon ở nút, menu, nhãn của app, trang quản trị, Cổng Mentor, web giới thiệu, Quản trị web là nhóm **Tabler Icons** (`Tb...`) của react-icons, giấy phép MIT. Không trộn nhóm khác, không vẽ tay, không dán SVG vào màn. Hình đặc (phát, dừng, ngọn lửa, tia chớp, ngôi sao) là bản `...Filled` của cùng nhóm.
- Nét 2, màu theo chữ, như trước. Màu từng mục menu giữ nguyên (mục 67).
- **Một nguồn:** `src/icon-bang.json` ghi tên icon của app ứng với hình nào của Tabler. Đổi hình hay thêm icon thì sửa bảng đó rồi chạy `build.sh` (`next/scripts/goi-icon.mjs` lấy đúng những hình trong bảng, ghi ra `src/js/icon-net.js`). Dùng: `A.icon.<tên>(cỡ)`, màn React `<Icon ve="tên" />`. Web đọc cùng bộ này khi đồng bộ từ app.
- Cùng một việc thì cùng một hình ở mọi trang. Kỹ năng Nghe là tai nghe, không dùng lỗ tai (anh 31/12/2026).
- Không thuộc bộ này: logo Zalo, Facebook, The Tutors; hình minh họa nhiều màu (mục 79); các bé; biểu đồ; nét bút đỏ ở trang Giáo viên 1-1.
- Kiểm: `node scripts/icon-test.js` (icon vẽ tay, tên không có, lấy nhóm khác, nét lệch).
