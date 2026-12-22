# Luồng [afi]: tài trợ thành viên đặc biệt

> Luồng của repo [app]. Bảng chọn luồng, file dùng chung: `docs/00-so-do-tri-thuc.md`. Đổi file, hàm, luật của luồng thì sửa file này cùng lần đẩy.

Trưởng các câu lạc bộ được trung tâm giao một số suất, lấy mã gửi thành viên; thành viên **tạo tài khoản với mã là vào học** (anh giao và đổi cách cấp 22/12/2026: đưa mã, không nhập tên, số điện thoại). Nằm ở **app**, không ở web, vì suất mở khóa ngay trong tài khoản học.

## Ba vai

| Vai | Vào đâu | Đăng nhập | Được làm |
|---|---|---|---|
| Quản trị | admin › Bán hàng › Tài trợ thành viên (`#/tai-tro`, `#/tai-tro-chuong-trinh`, `#/tai-tro-truong-nhom`, `#/tai-tro-hoa-hong`, `#/tai-tro-duong-dan`) | Mật khẩu Mentor (`MENTOR_KEY`) | Mọi thứ: mức giảm, khóa, số tháng, hạn, số suất, trưởng nhóm, thu hồi, mở máy mới, tải CSV |
| Trưởng nhóm | `#/thanh-vien-dac-biet/truong-nhom` | Mã `TN-XXXX-XXXX-XXXX` (máy chủ chỉ giữ bản băm, admin thấy một lần) | Chọn số lượng, bấm Lấy mã (tối đa 50 mỗi lần, trong trần, ghi chú tùy ý); chép lời nhắn hoặc cả loạt mã kèm link; lọc mã chưa gửi; thu hồi mã **chưa** dùng. Chỉ thấy tên và 3 số cuối của người dùng mã |
| Thành viên | `#/thanh-vien-dac-biet[/TV-XXXXXXXX]` | Tài khoản học viên bất kỳ (trừ tài khoản mẫu demo, admin) | Dùng mã, hoặc nhận mức giảm rồi trả phần còn lại |

Gõ thẳng `.../ITTs-Appweb/thanh-vien-dac-biet` cũng tới: `404.html` ở gốc repo chuyển sang `#/...`.

## Luật (máy chủ kiểm, không dựa vào giao diện)

- **Trần**: mỗi trưởng nhóm có số suất tối đa ở từng chương trình (`caps`); chương trình có thể có thêm tổng chung (`cap`, 0 = không). Suất còn hiệu lực = chưa kích hoạt + chờ thanh toán + đã kích hoạt. Thu hồi hoặc quá hạn chưa dùng thì trả lại trần.
- **Trưởng nhóm được bán suất** (anh chốt 22/12/2026): app không cấm, không cảnh báo, không viết chữ ngăn việc này. Tiền giữa trưởng nhóm và thành viên nằm ngoài app; trần số suất vẫn giữ.
- **Không cần admin duyệt danh sách** (anh chốt 22/12/2026): trưởng nhóm cấp là mã dùng được ngay.
- **Mã gắn với tài khoản ở lần dùng đầu**: máy chủ ghi họ tên, số điện thoại của tài khoản; máy sau phải cùng số. Gõ nhầm số: admin bấm Đổi máy, đổi số và chọn Gỡ cả số điện thoại (`resetdev` với `ph=1`).
- **Không trừ suất hai lần**: mỗi lần Lấy mã có mã yêu cầu `rid`, bấm lại sau khi rớt mạng thì máy chủ trả lại đúng lô cũ.
- **Điều khoản chốt lúc cấp** (`snap`: mức giảm, khóa, tháng, hạn, số máy). Sửa chương trình chỉ áp cho suất cấp sau.
- Một người dùng được nhiều mã: khóa đang còn hạn thì cộng thêm tháng.
- Tạm dừng chương trình, tạm khóa trưởng nhóm chỉ chặn cấp mới; mã đã phát vẫn dùng được. Muốn chặn: **Thu hồi suất chưa dùng** (`leadoff`).
- Số máy: mỗi trình duyệt là một máy (`itts-afi-dev`). **Đổi máy, đổi số** (`resetdev`): máy cũ chuyển sang `old`, app ở đó đóng khóa, mở lại link để dùng tiếp.
- Chương trình, trưởng nhóm đã có suất thì không xóa được, chỉ tắt.
- Mức 100%: kích hoạt là mở khóa. Dưới 100%: thành gói ảo `afi:<mã>` ở trang thanh toán, hạn học tính từ ngày trả (khóa đang mở dần như TOEIC tính từ ngày mở đủ bài, `A.termInfo`, docs/luong/ban-khoa.md); không cộng dồn Early bird, mã giới thiệu. Giá gốc = Khóa lẻ cùng số tháng, không có thì quy theo gói gần nhất (`A.afi.fullPrice`).
- Khóa đang còn hạn thì **cộng thêm tháng** (thuộc Trọn bộ thì cộng cho cả bộ, một lần).
- Mặc định form: 100%, 6 tháng, mã 30 ngày, 3 máy. Trần mặc định 0, phải tự đặt.

## Voucher

Anh hỏi 22/12/2026: "gửi đi theo dạng voucher hay sao, có thiết kế chưa". Mỗi mã có nút **Voucher**: ảnh dọc theo nhận diện The Tutors, có tên câu lạc bộ, khóa, quyền lợi, mã, QR tới link kích hoạt, cách dùng, hạn dùng. Chia sẻ thẳng (bảng chia sẻ của điện thoại, có Zalo, Messenger; lời nhắn chép sẵn), tải ảnh, hoặc tải cả loạt trong một file .zip. Chia sẻ, tải, chép đều đánh dấu mã đã gửi.
Chữ trên ảnh: `A.AFI.text.vc*`, sửa ở Đường dẫn & chữ; admin bấm **Xem thử voucher** ở thẻ Chương trình. Mã 100% không ghi "miễn phí" vì trưởng nhóm được bán suất. Chữ dài tự thu nhỏ, không tràn.

## Hoa hồng trưởng nhóm (mặc định TẮT)

Anh chốt 22/12/2026: làm sẵn nhưng để tắt; mức % chưa chốt. Bật ở admin › Tài trợ thành viên › Hoa hồng (`#/tai-tro-hoa-hong`), có hiệu lực ngay, không qua Xuất bản. Tắt thì trưởng nhóm không thấy gì, không khoản nào sinh hoa hồng.

- Cài đặt ở máy chủ (`AFI_COM` trong ScriptProperties): bật/tắt, mức chung. Mức riêng từng trưởng nhóm: `com` (trống = theo mức chung).
- Chỉ tính trên **tiền quản trị xác nhận đã nhận** (`recv`: `rec`, `recAt`), chốt % lúc xác nhận (`cp`). Mã 100% không có tiền nên không có hoa hồng. App báo số tiền đơn (`amt`) để điền sẵn, quản trị sửa được.
- Còn phải chuyển = tổng hoa hồng trừ đã chuyển (`cpAmt`). Hoàn tiền sau khi đã chuyển thì thành số âm, cấn trừ lần sau. `compay` so số tiền quản trị đang thấy, lệch thì không ghi.
- Khi app có phần quản trị xác nhận chuyển khoản QR (tài khoản tự mở): gọi `recv` ở đúng bước đó để khỏi xác nhận hai lần.

## Video review của câu lạc bộ

Ý trong biên bản họp 21/12, anh nhắn ý hay thì cứ dùng (22/12/2026). Form trưởng nhóm có Số video cần gửi (mặc định 1, 0 là không cần) và hạn (`vn`, `vdue`). Trưởng nhóm dán link `https://` và đánh dấu đồng ý (`vid`, `vids[]` trong dữ liệu trưởng nhóm, giữ thời điểm đồng ý `okAt`); admin bấm Duyệt hoặc Cần quay lại ở thẻ trưởng nhóm (`vidset`). Không chặn lấy mã. Không tải video lên máy chủ, chỉ giữ link.

## Mã đi vào từ đâu

1. **Hộp Tạo tài khoản** (`login.js`): ô "Mã kích hoạt (nếu có)", mở từ link thì điền sẵn. Hỏi máy chủ trước khi tạo tài khoản, mã sai báo ngay tại ô. Tạo xong trang tải lại, `A.afi.takeGo` lấy mã chờ và tự kích hoạt. Đăng nhập từ trang mã cũng vậy.
2. **Ô mã ở trang thanh toán** (`checkout.js`, `A.afi.isCode`): gõ `TV-...` thì sang trang mã và mở luôn; mã khác xử lý như mã giới thiệu.
3. **Hồ sơ › Lịch sử mua › Nhập mã kích hoạt**, hoặc gõ ở `#/thanh-vien-dac-biet`: đã đăng nhập thì mở luôn.
4. Đã đăng nhập mà mở từ link: bấm một nút Kích hoạt (không tự dùng mã chỉ vì mở link).

Mã cho tự chọn khóa thì dừng ở bước chọn khóa; mã dưới 100% thì sang bước thanh toán. Đóng tab hay rớt mạng giữa chừng: `store.afiGo` giữ mã, lần mở app sau `A.afi.sync` làm tiếp.

## File

| File | Việc |
|---|---|
| `scripts/apps-script/afi.gs` | Máy chủ. `mentorRoute` (mentor.gs) rẽ `mentor_afi_*` sang đây: `afiQuick` chạy trước khi lấy khóa ghi (mã sai, yêu cầu chỉ đọc), `afiHandle` chạy trong khóa rồi `flush`. Ba tab Sheet: Tai tro chuong trinh, Tai tro truong nhom, Tai tro suat. Dữ liệu này **không** qua Xuất bản |
| `src/js/data/afi.js` | `A.AFI`: bật/tắt, `slug`, `oldSlugs`, `root` (địa chỉ app trong link gửi đi), `api` (trống = máy chủ Hỏi Mentor), `text` (mọi chữ). Sửa ở thẻ Đường dẫn & chữ, cần Xuất bản |
| `src/js/afi.js` | Dùng chung app + admin: gọi máy chủ, link, lời nhắn; phần app: `A.afiRoute`, `A.afi.apply/sync/paid`, `A.afiPlan(s)` |
| `src/js/voucher.js`, `src/js/qr.js` | Voucher 1080×1440 (canvas): `A.voucher.open/draw/saveAll`; `A.qr` tạo mã QR quét được, không thư viện ngoài (chỗ khác cần QR thì dùng lại `A.qrDraw`) |
| `src/js/views/afi.js` | `A.views.afi`, `A.views.afiLead` |
| `src/admin/afi.js` | Bốn trang quản trị (`A.afiAdmin.pages`), nút `data-afa`, dùng khung `A.adm` |
| Đoạn nối | `account.js` (`planOf`), `views/checkout.js` (`afi`), `app.js` (`afiRoute`), `auth.js` (`USER`), `content.js`, `admin.js` (`SECTIONS`, `SLUG`, `KF.AFI`) |

Trạng thái ở app: `store.afi[<mã>]` = `{ cids, pct, months, club, prog, until, how, done, paid, sent, off }`; `sent` = máy chủ đã nhận báo thanh toán (chưa nhận thì gửi lại mỗi lần mở app). App hỏi máy chủ tối đa 6 giờ một lần để đóng khóa bị thu hồi.

## Đổi đường dẫn

Admin › Tài trợ thành viên › Đường dẫn & chữ: đổi ô Đường dẫn, ghi đường dẫn cũ vào ô bên dưới để link đã gửi vẫn mở, rồi Lưu và Xuất bản. `thanh-vien-dac-biet` luôn mở được. App có tên miền riêng thì sửa ô Địa chỉ app trong link gửi đi.

## Test, việc còn lại

- `node scripts/afi-test.js` (khoảng 1 phút, máy chủ giả, không gọi máy chủ thật): luật + ba vai trên trình duyệt. CI chạy riêng. `CHI_MAY_CHU=1` chỉ kiểm luật.
- Máy chủ tự đăng khi đẩy `main` (workflow `apps-script.yml`). Kiểm: `<link /exec>?action=mentor_afi_ping` trả `afi: 1`.
- Giới hạn bản chạy thử và việc dev: docs/04 mục "Tài trợ thành viên".
