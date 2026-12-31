# Luồng [afi]: tài trợ thành viên (phần của app)

> Từ 22/12/2026 **web giữ toàn bộ**: trường, câu lạc bộ, trưởng nhóm, đợt, trần suất, mã, voucher, trang nhập mã, trang trưởng nhóm, trang quản trị. Mô hình, luật, API: repo web `docs/luong/tai-tro.md`. App chỉ còn: tạo tài khoản, mở khóa, gia hạn, thanh toán phần còn lại, đóng khóa khi bị thu hồi.

Anh chốt 22/12/2026: quản lý ở web để dùng thật ngay; kích hoạt xong nhảy sang app tạo tài khoản. Hiện là app bản mittomap; app thật tính sau (đổi một ô ở Quản trị web).

## Đường đi

1. Thành viên mở `thetutors.edu.vn/thanh-vien-dac-biet/TV-...`, chọn khóa, nhập số. Web giữ mã và cấp **vé** (`ve`).
2. Web mở app ở `#/thanh-vien-dac-biet/TV-...` kèm khóa đã chọn, vé, số. App đọc rồi bỏ các thứ đó khỏi thanh địa chỉ, hộp Tạo tài khoản tự mở, điền sẵn số, không hỏi lại mã. Đóng hộp thì thấy voucher giữ cho số nào, trong 3 ngày.
3. Tạo tài khoản hoặc đăng nhập xong: `A.afi.takeGo` → `activate` → máy chủ web `act` → khóa mở. Đổi số lúc tạo tài khoản thì mã ghi theo số mới. Số đã có tài khoản thì hộp tự sang thẻ Đăng nhập.
4. Link cũ `.../ITTs-Appweb/thanh-vien-dac-biet/...` (voucher, QR đã gửi) chưa có vé thì chuyển sang web; người đã đăng nhập mở khóa ngay trong app. Trang trưởng nhóm cũ, mục admin cũ đều dẫn sang web.

**Hộp Tạo tài khoản không có ô nhập mã tài trợ** (anh bỏ 27/12/2026). Dòng "Có mã giới thiệu?" (31/12/2026, anh đồng ý, `AFI.oMa` bật tắt), bấm mới mở ô, là mã dùng chung như ITTs, máy chủ `ma.gs`, không phải mã TV-...; mở từ trang voucher thì ô này ẩn. Khối quản lý nằm đầu trang admin Tài trợ thành viên (docs/luong/quan-tri.md). Mã vào từ: link, QR voucher (tự mở hộp Tạo tài khoản, không hỏi mã), ô mã trang thanh toán (`A.afi.isCode`), Hồ sơ › Lịch sử mua › Nhập mã kích hoạt.

## Luật phía app

- **Tài trợ theo lộ trình** (22/12/2026, theo cách bán mới): `cids` ghi `lt-<KỲ THI>` (vd. `lt-VSTEP`), app bung ra mọi chặng `A.pathOf` như gói tháng, một hạn chung, cộng sau hạn dài nhất đang có. Id khóa thường trong `cids` = chỉ mở chặng đó (chỉ khi 100%; dưới 100% luôn tính cả lộ trình). `A.afi.units(g)` trả danh sách để hiện.
- Lộ trình đang còn hạn thì **cộng thêm tháng** cho cả bộ. Thu hồi trả lại đúng phần học viên tự mua (`R.prev`, `R.openAt`, `R.ext0`).
- Mức 100%: kích hoạt là mở khóa. Dưới 100%: thành gói ảo `afi:<mã>` ở trang thanh toán, hạn học tính từ ngày trả (khóa đang mở dần như TOEIC tính từ ngày mở đủ bài, `A.termInfo`, docs/luong/ban-khoa.md); không cộng dồn Early bird, mã giới thiệu. Giá gốc = giá gói tháng đang bán của kỳ thi đó (`A.goalMonthPrice`), nhân phần còn lại rồi **làm tròn xuống** nghìn (`A.afi.fullPrice`, `cutPrice`). Email ở trang thanh toán không bắt buộc với gói `afi:`.
- Mã tự chọn mà chưa chọn khóa thì dừng ở bước chọn, chọn xong mới báo đã mở. Bỏ dở thì Trang chủ, Khóa học, thanh toán có dòng nhắc (`A.afiPickNote`).
- Khóa vừa mở được bỏ khỏi giỏ và đơn đang mua dở (`A.afi.dropOrder`).
- Mất mạng hoặc máy chủ web bận (`server`, `cham`, `no_db`...): `send` trả `net`, `store.afiGo` giữ việc dở, lần mở app sau `A.afi.sync` làm tiếp. Không mở khóa khi máy chủ chưa trả lời.
- **Add-on kèm gói** (30/12/2026, `R.add` = `[{ k, n, gia }]`): khi suất đã mở (100%: lúc kích hoạt; giảm một phần: lúc trả đủ), `cong` đưa ngày Mentor vào `store.mentor.buys` (`afi: <mã>`, `cap: afi-<mã>-md-<v>` để hai máy không cộng đôi), tháng Mentor vào `store.mentor.unl` (nhớ ở `R.mm`). Buổi 1-1 (`m1`, `g1`) chỉ nằm ở `R.add` và lịch sử mua, trung tâm xếp lịch.
- Trung tâm thêm vào gói ở Quản trị web: `check` trả `goi`, `nang` cộng đúng phần chênh một lần theo số `v`, báo học viên (`goiThem`). Thu hồi thì `boCong` bỏ phần được tặng chưa dùng, phần tự mua giữ nguyên; dòng buys đã có `dong` (trang Học viên thu hồi) thì bỏ qua.
- App hỏi lại web tối đa 30 phút một lần (`check`) để đóng khóa bị thu hồi và nhận phần thêm. Máy khác của cùng tài khoản tự có khóa.
- Trang thành viên không dùng chữ "quà", "miễn phí" (ghi "Đã gồm học phí") vì trưởng nhóm được bán suất (anh chốt 22/12/2026).

**Người có voucher xem kỳ thi khác** (`A.afiNote`): một dòng "Voucher của bạn dùng cho…, không áp dụng cho…", học phí tính như bình thường. Có ở trang Tư vấn đạt mục tiêu (dưới ô chọn kỳ thi), trang một khóa, trang thanh toán. Lấy theo kỳ thi của từng voucher, không viết cứng TOEIC. Ở ô mã thanh toán, app hỏi máy chủ trước: mã không hợp với đơn thì báo tại ô, đơn giữ nguyên.

## File

| File | Việc |
|---|---|
| `src/js/afi.js` | Gọi `<A.AFI.web>/api/tai-tro` (`send`), link sang web, mở khóa, đồng bộ, gói `afi:<mã>` cho thanh toán |
| `next/man/tai-tro/` (React) | `TaiTro.tsx`: `A.views.afi` (voucher, tạo tài khoản, mở khóa), `A.views.afiWeb` (chuyển sang web); `may.ts`: hỏi máy chủ, giữ chỗ, kích hoạt |
| `src/js/data/afi.js` | `A.AFI`: bật tắt, `web` (tên miền web), `slug`, `oldSlugs`, chữ phần app. Sửa ở admin › Tài trợ thành viên (`#/tai-tro`), cần Xuất bản |
| `src/js/login.js` | Hộp mở từ trang voucher: đưa mã trong link vào tài khoản, điền sẵn số, soát 3 số cuối khi mã đã có người giữ (`A.afi.duoi`), chuyển thẻ Đăng nhập |
| `scripts/apps-script/afi.gs` | Chỉ còn: gửi dữ liệu cũ sang web một lần (`afiChuyen`), chuyển tiếp yêu cầu của app đang mở bản cũ, báo web khi quản trị cấp lại mật khẩu (`afiQuen`). **Không ghi vào ba tab Tai tro... nữa**, giữ làm bản lưu |
| Đoạn nối | `account.js` (`planOf`), `views/checkout.js`, `app.js` (`afiRoute`), `auth.js`, `order.gs` |

Trạng thái ở app: `store.afi[<mã>]` = `{ cids, pct, months, club, prog, until, how, done, paid, sent, off, add, v, mm }`. Thêm khóa vào gói sau này thì ghi thêm `mo[<khóa>]` = `{ ext0, at }`.

## Test

- `node scripts/afi-test.js` (máy chủ web giả `scripts/web-tai-tro-gia.js`). Web đổi dạng trả lời thì sửa bản giả theo.
- Luật (trần, quyền, bàn giao, demo): repo web `node scripts/tai-tro-test.js`.
- Kiểm bản thật: `curl -d action=ping https://thetutors.edu.vn/api/tai-tro` có `nhap` là đã chuyển mã cũ.
