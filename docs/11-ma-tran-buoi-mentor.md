# Ma trận trạng thái buổi Mentor (hai phía)

> Nguồn chung cho mọi chữ, màu, chấm, nút, đồng hồ, thông báo của buổi Mentor qua Zoom: **Cổng Mentor › Điều hành buổi** (`src/admin/admin.js`, phần `mentorq`) và **app học viên › Hỏi Mentor** (`src/js/views/mentor.js`, `src/js/mentorq.js`), máy chủ `scripts/apps-script/mentor.gs`.
> Anh yêu cầu 17/12/2026: một bảng trạng thái duy nhất, mọi chỗ đọc từ đó, F5 bên nào cũng dựng lại đúng. Đổi hành vi nào thì sửa bảng này trong cùng lần đẩy. Bảng "trạng thái × sự kiện" của thông báo: docs/10 mục 24.

## 1. Nguồn trạng thái (ai quyết định cái gì)

| Thông tin | Nguồn chuẩn | Bên kia biết bằng cách nào |
|---|---|---|
| Lượt ở bước nào: `wait` → `call` (lần 1/2, 2/2) → `in` → `done` / `skip` | Máy chủ (`S.list`, trường `status`, `calls`, `callAt`, `endWhy`) | Cả hai hỏi máy chủ: lúc có lượt đang chạy mỗi **1,5 giây**, đang mở trang Hỏi Mentor 4 giây, còn lại 30 giây (`poll`, `hot`) |
| Học viên có đang ở trong Zoom không | **Zoom của Mentor** (vai chủ trì thấy danh sách người): `A.mq.zoom.people()` khớp mã lượt `(4821)` | Trang Mentor gửi `zin` (lượt thấy trong Zoom) theo mỗi lần hỏi máy chủ; **gửi ngay khi đổi** (`zkSet`, từ 17/12/2026). Máy chủ ghi `zSeen`, tính `pz` = 's' (học viên vắng), mốc `sGone` |
| Đồng hồ lượt | Máy chủ (`used` cộng dần, `run` chỉ đúng khi cả Mentor và học viên cùng có mặt) | Mỗi bên tự đếm giữa hai lần hỏi từ `used` + `run` (`A.mq.turnLeft`), nên hai bên lệch tối đa bằng độ trễ một lần hỏi |
| Trạng thái vắng hiện trên trang Mentor (`mqCurSt` = `call` / `conn` / `in` / `left`, mốc `mqGoneAt`) | Trang Mentor tính trong `render`: **Zoom của Mentor đang thấy học viên → `in`**; không thấy quá 5 giây **hoặc** máy chủ báo `pz` 's' (đã từng vào: `zSeen`) → `left`. Mốc vắng = mốc sớm hơn giữa lúc Zoom thấy rời và `sGone` của máy chủ, **nên F5 không làm mất trạng thái, không đếm lại 30 giây** | Thanh lượt, khối vàng, dòng Hôm nay, chấm ảnh đại diện, tiêu đề hồ sơ đều đọc `mqCurSt`, `mqGoneAt` (không tự tính riêng) |
| Mentor đang trực phòng nào, tạm nghỉ | Máy chủ (`S.live[room]`: `at`, `cid`, `pause`) | Học viên thấy trong thẻ phòng (`rFree`, `rPause`, `rBusy`) |

## 2. Độ trễ đồng bộ

| Đoạn | Hiện tại (tính theo code) | Mục tiêu chấp nhận được |
|---|---|---|
| Học viên rời / vào Zoom → trang Mentor biết | Ngay khi Zoom báo (sự kiện `user-removed` / `user-added`), vẽ lại trong ≤ 1 giây (vòng 1 giây, **kể cả khi Mentor đang gõ ghi chú**, từ 17/12/2026). Chữ "vừa rời phòng" hiện sau **5 giây** (cố ý, tránh nháy khi Zoom chập chờn) | ≤ 1 giây (vào lại), 5 giây (rời) |
| Trang Mentor → máy chủ (đồng hồ dừng / chạy) | Gửi ngay khi danh sách người trong Zoom đổi + thời gian Apps Script trả lời (thường 1–3 giây). **Nhưng máy chủ vẫn coi học viên có mặt tới 40 giây sau lần thấy cuối** (`MQ_SEEN_MS` cho `zSeen`), nên chiều *rời* hiện chậm khoảng 40 giây ở phía học viên (QA 17/12/2026; thread hàng chờ đang hạ xuống khoảng 8 giây khi Zoom của Mentor đang mở). Trang Mentor tự đứng đồng hồ ngay lúc vắng nên không bị nhảy ngược | ≤ 3 giây (vào lại), ≤ 10 giây (rời) |
| Máy chủ → app học viên (đồng hồ, trạng thái lượt) | Nhịp hỏi 1,5 giây + 1–3 giây Apps Script | ≤ 5 giây |
| **Tổng: một bên đổi → bên kia thấy** | **khoảng 3–6 giây** | **≤ 6 giây; quá 10 giây là lỗi** |

Đo thật: cần một buổi có Zoom thật (máy chủ thật). Cách đo: mở hai máy cạnh nhau, quay màn hình cả hai, cho học viên đóng tab rồi mở lại; ghi lúc đổi chữ ở mỗi bên. Trang Mentor có sẵn số đo thời gian hỏi máy chủ (`A.mq.net().rtt`). Việc còn làm: docs/04.

## 3. Ma trận: tình huống × thành phần × hai phía

Viết tắt phía Mentor: **Thanh** = thanh lượt (chữ + đồng hồ) · **Khối** = khối vàng tại thanh lượt · **Hôm nay** = dòng lượt hiện tại + chấm ảnh đại diện · **Nút** = nút ở thanh lượt · **Báo** = âm, thẻ, thông báo máy.
Phía học viên: **Thẻ** = "Phòng Mentor lúc này" · **Đồng hồ** · **Zoom** = khung Zoom / nút vào · **Báo** = thông báo, popup.

| # | Tình huống | Mentor: Thanh | Mentor: Khối | Mentor: Hôm nay | Mentor: Nút | Mentor: Báo | Học viên: Thẻ / Đồng hồ / Zoom | Học viên: Báo |
|---|---|---|---|---|---|---|---|---|
| 1 | Học viên chờ trong hàng | "Lượt hiện tại · Chưa có ai" (xám) | — | Hàng chờ ở dải Hàng chờ | Mời người kế tiếp | Chuông khi có người mới vào hàng (thẻ) | Thẻ chờ: vị trí, giờ dự kiến | Tới lượt: chuông + thanh dính trên cùng |
| 2 | Gọi lần 1/2 | "Đang gọi tên (lần 1/2)" + đếm giây (vàng) | — | "Đang gọi" | Bỏ lượt / mời người khác | — | Thẻ gọi + đếm giây, nút **Vào phòng** | Chuông, rung, thông báo máy |
| 3 | Gọi lần 2/2 | như 2, "lần 2/2" | — | "Đang gọi" | như 2 | — | như 2 | như 2 |
| 4 | Hết 2 lần gọi | về 1 (lượt kế tiếp được gọi) | — | dòng "bỏ lượt sau 2 lần gọi" | — | Thẻ `nNoCall` | Ghi chú "bỏ lượt sau 2 lần gọi" (`nNoCall`), mời xếp lại | — |
| 5 | Học viên bấm Vào phòng, Zoom đang nối / ở phòng chờ Zoom | "tên đang vào phòng…" (`hConn`, ba chấm) | — | `hConnB` | Cho vào (nếu ở phòng chờ Zoom) | — | "Đang vào phòng" / "Mentor sắp cho bạn vào" (`tEntering`, `tHeld`) | — |
| 6 | Trong phòng | "tên trong phòng" + đồng hồ (xanh; còn ≤ 1 phút: vàng; quá giờ: đỏ) | — | "Đang trong phòng", chấm **xanh** | Xong lượt, mời tiếp · Xong lượt, tạm nghỉ 30s · Kết thúc ca | Thẻ "tên đã vào phòng" | "Bạn đang trong phòng", chấm xanh, đồng hồ chạy, khung Zoom | Còn 1 phút: thẻ quan trọng |
| 7 | Học viên F5 / mạng chập < 5 giây | như 6 (không đổi) | — | như 6 | như 6 | — | App tự vào lại trong khoảng 30 giây đầu | — |
| 8 | Vắng 5–30 giây (F5 lâu, mất mạng, đóng tab) | "tên vừa rời phòng · đang chờ vào lại" (`hLeft`), đồng hồ dừng (xanh dương nhạt) | — | "Đã rời phòng", nền **xám**, chấm **xám** | như 6 | Không bíp | (tab đóng: không thấy gì) / F5: đang tự vào lại; đồng hồ dừng theo máy chủ | — |
| 9 | Vắng quá 30 giây, lượt còn | "tên vắng · đồng hồ dừng" (`hLeftLong`) | **Khối vàng**: "tên vắng hơn 30 giây" / "Lượt vẫn giữ, đồng hồ đã dừng · đã vắng m:ss" (`goneT`, `goneS`, `goneAway`, số tự chạy); nút **Chờ thêm**, **Xong lượt** (nút chính vẫn là Xong lượt, mời tiếp ở thanh) | như 8 | như 6 + nút trong khối | Bíp + thông báo máy (khi ở tab khác), một lần | như 8 | — |
| 10 | Mentor bấm Chờ thêm | như 9 | Khối thu gọn, nền xám, icon đồng hồ: "Đang chờ tên vào lại", còn nút Xong lượt. Giữ qua F5 (sessionStorage) | như 8 | như 9 trừ Chờ thêm | — | như 8 | — |
| 11 | Học viên vào lại (lượt còn) | về 6, đồng hồ chạy tiếp | Khối tắt | về 6, chấm xanh | như 6 | Thẻ "tên đã vào lại phòng" (`sayBack`, chỉ khi đã có cảnh báo 30 giây) | về 6, đồng hồ chạy tiếp từ chỗ dừng | — |
| 12 | Mentor đóng lượt lúc học viên vắng (Xong lượt trong khối, hoặc Xong lượt mời tiếp / tạm nghỉ) | về 1 / gọi người kế / tạm nghỉ | Khối tắt | dòng lượt đã xong | — | Bong bóng "Đã xong lượt …" | **Không tự vào lại**; báo ngay (tab còn mở) hoặc khi mở lại: kết nối gián đoạn nên lượt đã kết thúc, mời xếp hàng lại + nút Xếp hàng lại (`lostTurn`, `lostBtn`; cờ `lost` trang Mentor đã gửi, máy chủ + app học viên: thread hàng chờ đang làm) | |
| 13 | Vắng quá 5 phút: máy chủ tự đóng (`endWhy` gone) | về 1 | Khối tắt | dòng lượt đã xong | — | Thẻ `sayGoneEnd` | như 12 | — |
| 14 | Học viên tự bấm Rời phòng | về 1 | — | dòng lượt đã xong | — | Thẻ + bíp `sayEnd` | Popup kết thúc lượt, đánh giá | — |
| 15 | Hết giờ lượt (`endWhy` time) | về 1 / gọi người kế | — | dòng lượt đã xong | — | Thẻ | Popup hết giờ (`nTime`) | — |
| 16 | Mentor Xong lượt, mời tiếp (học viên đang trong phòng) | về 2 cho người kế | — | dòng lượt đã xong | — | Bong bóng `tDoneNext` | App tự rời Zoom, popup kết thúc; còn trong Zoom quá 30 giây (vd. app Zoom điện thoại) thì bị mời ra | — |
| 17 | Xong lượt, tạm nghỉ 30s | "Tạm nghỉ, còn n giây" | — | dòng lượt đã xong | Nhận lại ngay | Bong bóng `tBreak`; hết nghỉ: thẻ `tBreakEnd` | như 16 | — |
| 18 | Kết thúc ca khi đang có lượt | màn Vào trực | Khối tắt, dữ liệu vắng xóa | — | Vào trực | — | Thẻ phòng: chưa có Mentor | — |
| 19 | **Mentor F5** giữa lượt | dựng lại đúng 6 / 8 / 9 từ máy chủ (`pz`, `sGone`, `zSeen`) và Zoom khi mở lại | dựng lại đúng (mốc 30 giây không đếm lại; đã Chờ thêm thì vẫn thu gọn) | đúng như Thanh | — | Không bíp lại (đã bíp lưu qua F5) | Máy chủ chuyển sang dựa nhịp của app học viên trong lúc Zoom của Mentor chưa mở lại; đồng hồ học viên vẫn chạy (`pz` 'm' chỉ bật khi trang Mentor mất nhịp quá 40 giây) | — |
| 20 | Zoom của Mentor rớt / đang nối lại | giữ nguyên trạng thái trước (không báo "vào lại" nhầm) | giữ | giữ | Mở lại phòng Mentor | — | Đồng hồ vẫn chạy theo nhịp app học viên; chỉ khi trang Mentor mất nhịp quá 40 giây mới "Đang chờ Mentor kết nối lại" (`pz` 'm'), quá 3 phút học viên về đầu hàng (`mqBack`) | Quá 3 phút: popup về đầu hàng |
| 21 | Học viên mở hai tab | Có thể thấy 2 người cùng mã lượt | — | — | — | — | **Chưa chặn**: mỗi tab tự vào Zoom (QA 17/12/2026, thread hàng chờ xử lý) | — |
| 23 | Hết giờ đúng lúc học viên đang vắng | về 1 | Khối tắt | dòng lượt đã xong | — | (chưa có thẻ cho `endWhy` time) | Mở lại: `nTime` | — |
| 24 | Học viên mở lại tab sau khi lượt đã đóng | — | — | — | — | — | Không tự vào Zoom (máy chủ không cấp vé); chữ hiện: theo hàng 12 / 13 | — |
| 25 | Học viên vào bằng app Zoom điện thoại | như 6, có mặt theo Zoom của Mentor | — | — | — | — | Đồng hồ theo máy chủ; nếu Zoom của Mentor rớt thì máy chủ không còn nguồn thấy học viên (rủi ro đóng oan sau 5 phút, thread hàng chờ xử lý) | — |
| 22 | Mentor mở hai tab | Tab nào gửi nhịp cuối giữ phòng (`cid`) | — | — | — | — | — | — |

## 4. Quy tắc chung

- Một tình huống chỉ có **một chỗ báo nổi bật** trên mỗi trang: khối vàng thay cho thẻ nổi; thanh và Hôm nay chỉ đổi chữ, màu nhạt.
- Màu: xanh lá = đang trong phòng; vàng = cần Mentor quyết; xanh dương nhạt / xám = đang chờ, không cần làm gì; đỏ = quá giờ. Chấm ảnh đại diện: xanh = trong phòng, xám = vắng.
- Chỉ đóng lượt bằng một hành động rõ ràng của Mentor, hoặc máy chủ (hết giờ, vắng quá 5 phút). Đóng lúc học viên vắng thì gắn cờ `lost` để học viên được mời xếp hàng lại, không bị coi là đã gặp xong.
- Chữ của mọi ô trong bảng nằm trong `MQ_TEXT` (admin › Hỏi Mentor › Chữ).
