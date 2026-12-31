# Ma trận trạng thái buổi Mentor (hai phía)

> Nguồn chung cho mọi chữ, màu, chấm, nút, đồng hồ, thông báo của buổi Mentor qua Zoom: **Cổng Mentor › Điều hành buổi** (`next/man/mentor/dieu-hanh/`) và **app học viên › Hỏi Mentor** (`next/man/mentor/`, `next/man/hoi-mentor/`), máy chủ `scripts/apps-script/mentor.gs`.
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
| Trang Mentor → máy chủ (đồng hồ dừng / chạy) | Gửi ngay khi danh sách người trong Zoom đổi + thời gian Apps Script trả lời (thường 1–3 giây). Chiều *rời*: máy chủ coi học viên vắng khi **các lần báo của trang Mentor không còn tên học viên quá 6 giây** (`MQ_ZOUT_MS`: so `L.zk` với `zSeen`, không phụ thuộc nhịp hỏi; trước 17/12/2026 phải chờ 40 giây, bộ kiểm hai phía bắt được: Mentor F5 lúc học viên vắng thì thanh lại báo "trong phòng"). Tên Zoom không khớp mã lượt (chưa từng thấy) thì vẫn dựa vào nhịp trang học viên (15 giây). Trang Mentor tự đứng đồng hồ ngay lúc vắng nên không bị nhảy ngược | ≤ 3 giây (vào lại), ≤ 10 giây (rời) |
| Máy chủ → app học viên (đồng hồ, trạng thái lượt) | Nhịp hỏi 1,5 giây + 1–3 giây Apps Script | ≤ 5 giây |
| **Tổng: một bên đổi → bên kia thấy** | **khoảng 3–6 giây** | **≤ 6 giây; quá 10 giây là lỗi** |

Đo tự động (máy chủ giả, Zoom giả): `scripts/mentor-e2e.js`, mục 5. Đo thật: cần một buổi có Zoom thật (máy chủ thật). Cách đo: mở hai máy cạnh nhau, quay màn hình cả hai, cho học viên đóng tab rồi mở lại; ghi lúc đổi chữ ở mỗi bên. Trang Mentor có sẵn số đo thời gian hỏi máy chủ (`A.mq.net().rtt`). Việc còn làm: docs/04.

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
| 18 | Kết thúc ca khi đang có lượt | màn Sẵn sàng vào trực, vẫn đăng nhập, có dòng tổng kết ca | Khối tắt, dữ liệu vắng xóa | — | Vào trực | — | Thẻ phòng: chưa có Mentor | — |
| 18a | Kết thúc ca khi phòng còn người chờ | hộp `mEndAskT`: nêu số người chờ, Ở lại trực / Kết thúc ca (tự kết thúc vì rảnh thì không hỏi) | — | người chọn phòng vừa đóng được phòng còn lại nhận (`A.mq.fits`) | Vào trực | — | Thẻ đang chờ báo `wShut`, nút Chuyển sang phòng còn mở (giữ chỗ) / Nhắn câu hỏi; hết mọi phòng: `nClosed` | chuông + toast một lần khi đang ở trang khác |
| 18b | Còn 10 phút hết giờ trực (`endWarnMins`) | khối xám `mqs-shift` dưới thanh | — | — | — | Bong bóng `mEndSoon` (giờ hết ca, giờ nhận lượt cuối, số người chờ), một lần mỗi ca | — | — |
| 18c | Hết giờ trực, phòng rảnh `idleEndMins` phút | khối vàng `mqs-shift` dưới thanh (nút ngay trong khối; ở trang khác mới có thẻ góc) | — | — | Kết thúc ca (khối `mEndEmpty`/`mEndNow`; đang trong lượt: `mEndInTurn` không nút), Vẫn trực (khối đếm ngược `mIdleEnd`, hỏi lại sau 30 phút) | Thẻ hết giờ một lần; thẻ đếm ngược 60 giây | Hết đếm ngược: tắt phòng như bấm Kết thúc ca; màn đăng nhập / Tổng quan / Vào trực có dòng vàng `mAutoIdle` | Thẻ phòng: chưa có Mentor |
| 18d | Mentor đóng tab / máy ngủ / mất mạng | — | — | — | — | — | Quá 3 phút không nhịp (`MQ_LIVE_MS`): phòng tắt, người chờ chuyển phòng khác hoặc sang tin nhắn hỏi; mở lại cổng có dòng vàng `mAutoConn` | như 20 |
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

## 5. Bộ kiểm tự động hai phía (`scripts/mentor-e2e.js`, anh yêu cầu 17/12/2026)

Chạy cùng lúc **hai trình duyệt**: học viên (`index.html#/hoi-mentor`, máy tính, thêm một học viên điện thoại 390px) và Mentor (`mentor.html` › Điều hành buổi). Máy chủ là **`scripts/apps-script/mentor.gs` thật** chạy trong Node (`vm`, giả PropertiesService / CacheService / Sheet / Zoom API); mọi yêu cầu `script.google.com` bị chặn và trả từ máy chủ giả này, **không bao giờ gọi máy chủ thật**. Zoom giả dùng chung một phòng cho hai trang: vào, rời, F5, đóng tab, mất mạng đều bắn `user-added` / `user-removed` sang trang kia như Zoom thật; có nút camera (Stop/Start Video) để kiểm camera Mentor tự bật, tắt.

```bash
python3 scripts/may-chu.py &
node scripts/mentor-e2e.js                 # ~8 phút; SHOT=/tmp/anh lưu ảnh từng bước; QUICK=1 bỏ phần vắng / F5 (gỡ nhanh phần hàng chờ); DBG=1 in thêm trạng thái
```

`smoke-test.js` tự gọi khi có đổi phần Mentor so với `main` (`MENTOR_E2E=1` ép chạy, `=0` bỏ qua); CI (`ci.yml`) chạy ở job riêng **Kiểm hai phía buổi Mentor** mỗi lần đẩy `main`, đỏ thì không đưa lên GitHub Pages.

Mỗi bước so **chữ thanh lượt, đồng hồ (lệch ≤ 3 giây), chấm ảnh đại diện, dòng Hôm nay, khối vàng, nút** ở Mentor và **thẻ, đồng hồ, hộp gọi, Zoom** ở học viên:

| # | Tình huống | Kiểm |
|---|---|---|
| 1 | Mentor vào trực | thanh "Chưa có ai" |
| 2 | Học viên xếp hàng | được gọi 1/2 ở cả hai bên; phòng Mentor (Zoom) tự mở |
| 3 | Vào phòng | Mentor "trong phòng", chấm xanh, học viên trong Zoom, đồng hồ khớp, camera Mentor bật |
| 3b | Học viên F5 trong phòng | tự vào lại, Mentor không bật khối vàng, đồng hồ khớp |
| 3c | Mentor F5 lúc cả hai trong phòng | về "trong phòng", không báo vắng, đồng hồ khớp |
| 3d | Học viên mất mạng 12 giây | Mentor "vừa rời phòng", đồng hồ dừng; có mạng lại về "trong phòng", đồng hồ khớp |
| 4 | Học viên đóng tab | 1,5 giây chưa báo; ~5 giây "vừa rời phòng", Hôm nay "Đã rời phòng", chấm xám, đồng hồ đứng; 30 giây khối vàng Chờ thêm / Xong lượt, không thẻ nổi |
| 5 | Mentor F5 lúc học viên vắng | khối vàng dựng lại |
| 6 | Chờ thêm | khối thu gọn "Đang chờ … vào lại" |
| 7 | Học viên mở lại tab | Mentor về "trong phòng" trong ≤ 3 giây, đồng hồ khớp và chạy tiếp |
| 8 | Đóng tab lần 2, Mentor bấm Xong lượt | lượt đóng, máy chủ ghi `lost`; học viên mở lại không tự vào Zoom, thấy "Lượt của bạn đã gặp sự cố" + Xếp hàng lại |
| 10 | Xếp hàng lại, không bấm Vào phòng | gọi lại, 2/2 ở cả hai bên, hết lượt gọi thì bỏ lượt (`nocall`), hộp gọi tắt |
| 11 | Mentor bấm Bỏ lượt lúc đang gọi | học viên hết hộp gọi, Mentor hết "Đang gọi" |
| 12 | Xong lượt, giải lao | Mentor đếm giải lao, học viên ra khỏi Zoom, camera Mentor tự tắt; người mới xếp hàng lúc giải lao chỉ được gọi khi hết 30 giây |
| 13 | Rời hàng chờ; rời đúng lúc đang được gọi | máy chủ bỏ khỏi hàng, Mentor hết "Đang gọi"; hàng trống thì phòng Mentor tự đóng |
| 9 | Kết thúc ca, F5 | về màn Sẵn sàng vào trực, vẫn đăng nhập; F5 không tự vào trực lại |
| – | Thông báo | mọi thông báo trang Mentor là bong bóng neo trỏ chuột (không thẻ góc); học viên: chỉ tin có nút bấm mới là thẻ |
| – | Lỗi JavaScript | không có ở hai trang |

Chưa mô phỏng được (kiểm tay với Zoom thật, docs/04): học viên dùng app Zoom trên điện thoại (tên không khớp mã lượt), tên nút camera của bản Zoom SDK đang dùng, mạng chậm thật của Apps Script (máy chủ giả trả lời sau 120 ms).

## Quyền vào phòng do máy chủ kiểm (30/12/2026, khi đã bật Đang bán thật)

| Tình huống | Học viên thấy | Máy chủ làm |
|---|---|---|
| Chưa mua gói, bấm Xếp hàng | Tài khoản này chưa có gói Mentor hoặc đã dùng hết ngày | Không cho vào hàng chờ |
| Gói theo ngày, vào phòng lần đầu trong ngày | Vào phòng, còn lại bớt một ngày | Tự ghi ngày đã dùng |
| Vào lại, xếp hàng lại trong cùng ngày | Vào bình thường | Không trừ thêm |
| Một tài khoản mở hai máy cùng xếp hàng | Hai máy cùng một chỗ | Mỗi tài khoản một chỗ |
| Đơn bị mở lại sau lúc xếp hàng | Báo chưa có gói | Không cấp vé Zoom |
| Hỏi thử miễn phí hết lượt | Bạn đã dùng hết câu hỏi thử | Đếm theo tài khoản, đổi máy vẫn đếm |
