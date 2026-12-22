# Luồng [afi]: tài trợ thành viên đặc biệt

> Luồng của repo [app]. Bảng chọn luồng, file dùng chung: `docs/00-so-do-tri-thuc.md`. Đổi file, hàm, luật của luồng thì sửa file này cùng lần đẩy.

Trưởng các câu lạc bộ được trung tâm giao một số suất, tự cấp cho thành viên để kích hoạt khóa học trên app (anh giao 22/12/2026). Nằm ở **app**, không ở web, vì suất mở khóa ngay trong tài khoản học.

## Ba vai

| Vai | Vào đâu | Đăng nhập | Được làm |
|---|---|---|---|
| Quản trị | admin › Bán hàng › Tài trợ thành viên (`#/tai-tro`, `#/tai-tro-chuong-trinh`, `#/tai-tro-truong-nhom`, `#/tai-tro-duong-dan`) | Mật khẩu Mentor (`MENTOR_KEY`) | Mọi thứ: mức giảm, khóa, số tháng, hạn, số suất, trưởng nhóm, thu hồi, mở máy mới, tải CSV |
| Trưởng nhóm | `#/thanh-vien-dac-biet/truong-nhom` | Mã `TN-XXXX-XXXX-XXXX` (máy chủ chỉ giữ bản băm, admin thấy một lần) | Cấp suất (một người hoặc dán danh sách, tối đa 50 mỗi lần) trong trần; chép lời nhắn; thu hồi suất **chưa** kích hoạt |
| Thành viên | `#/thanh-vien-dac-biet[/TV-XXXXXXXX]` | Tài khoản học viên + đúng số điện thoại đã đăng ký | Kích hoạt, hoặc nhận mức giảm rồi trả phần còn lại |

Gõ thẳng `.../ITTs-Appweb/thanh-vien-dac-biet` cũng tới: `404.html` ở gốc repo chuyển sang `#/...`.

## Luật (máy chủ kiểm, không dựa vào giao diện)

- **Trần**: mỗi trưởng nhóm có số suất tối đa ở từng chương trình (`caps`); chương trình có thể có thêm tổng chung (`cap`, 0 = không). Suất còn hiệu lực = chưa kích hoạt + chờ thanh toán + đã kích hoạt. Thu hồi hoặc quá hạn chưa dùng thì trả lại trần.
- **Trưởng nhóm được bán suất** (anh chốt 22/12/2026): app không cấm, không cảnh báo, không viết chữ ngăn việc này. Tiền giữa trưởng nhóm và thành viên nằm ngoài app; trần số suất vẫn giữ.
- **Không cần admin duyệt danh sách** (anh chốt 22/12/2026): trưởng nhóm cấp là mã dùng được ngay.
- **Điều khoản chốt lúc cấp** (`snap`: mức giảm, khóa, tháng, hạn, số máy). Sửa chương trình chỉ áp cho suất cấp sau.
- Một số điện thoại chỉ có một suất còn hiệu lực mỗi chương trình, kể cả khác nhóm.
- Tạm dừng chương trình, tạm khóa trưởng nhóm chỉ chặn cấp mới; mã đã phát vẫn dùng được. Muốn chặn: **Thu hồi suất chưa dùng** (`leadoff`).
- Số máy: mỗi trình duyệt là một máy (`itts-afi-dev`). **Cho mở máy mới** (`resetdev`): máy cũ chuyển sang `old`, app ở đó đóng khóa, mở lại link để dùng tiếp.
- Chương trình, trưởng nhóm đã có suất thì không xóa được, chỉ tắt.
- Mức 100%: kích hoạt là mở khóa. Dưới 100%: thành gói ảo `afi:<mã>` ở trang thanh toán, hạn học tính từ ngày trả (khóa đang mở dần như TOEIC tính từ ngày mở đủ bài, `A.termInfo`, docs/luong/ban-khoa.md); không cộng dồn Early bird, mã giới thiệu. Giá gốc = Khóa lẻ cùng số tháng, không có thì quy theo gói gần nhất (`A.afi.fullPrice`).
- Khóa đang còn hạn thì **cộng thêm tháng** (thuộc Trọn bộ thì cộng cho cả bộ, một lần).
- Mặc định form: 100%, 6 tháng, mã 30 ngày, 3 máy. Trần mặc định 0, phải tự đặt.

## File

| File | Việc |
|---|---|
| `scripts/apps-script/afi.gs` | Máy chủ. `mentorRoute` (mentor.gs) rẽ `mentor_afi_*` sang đây: `afiQuick` chạy trước khi lấy khóa ghi (mã sai, yêu cầu chỉ đọc), `afiHandle` chạy trong khóa rồi `flush`. Ba tab Sheet: Tai tro chuong trinh, Tai tro truong nhom, Tai tro suat. Dữ liệu này **không** qua Xuất bản |
| `src/js/data/afi.js` | `A.AFI`: bật/tắt, `slug`, `oldSlugs`, `root` (địa chỉ app trong link gửi đi), `api` (trống = máy chủ Hỏi Mentor), `text` (mọi chữ). Sửa ở thẻ Đường dẫn & chữ, cần Xuất bản |
| `src/js/afi.js` | Dùng chung app + admin: gọi máy chủ, link, lời nhắn; phần app: `A.afiRoute`, `A.afi.apply/sync/paid`, `A.afiPlan(s)` |
| `src/js/views/afi.js` | `A.views.afi`, `A.views.afiLead` |
| `src/admin/afi.js` | Ba trang quản trị (`A.afiAdmin.pages`), nút `data-afa`, dùng khung `A.adm` |
| Đoạn nối | `account.js` (`planOf`), `views/checkout.js` (`afi`), `app.js` (`afiRoute`), `auth.js` (`USER`), `content.js`, `admin.js` (`SECTIONS`, `SLUG`, `KF.AFI`) |

Trạng thái ở app: `store.afi[<mã>]` = `{ cids, pct, months, club, prog, until, how, done, paid, sent, off }`; `sent` = máy chủ đã nhận báo thanh toán (chưa nhận thì gửi lại mỗi lần mở app). App hỏi máy chủ tối đa 6 giờ một lần để đóng khóa bị thu hồi.

## Đổi đường dẫn

Admin › Tài trợ thành viên › Đường dẫn & chữ: đổi ô Đường dẫn, ghi đường dẫn cũ vào ô bên dưới để link đã gửi vẫn mở, rồi Lưu và Xuất bản. `thanh-vien-dac-biet` luôn mở được. App có tên miền riêng thì sửa ô Địa chỉ app trong link gửi đi.

## Test, việc còn lại

- `node scripts/afi-test.js` (khoảng 1 phút, máy chủ giả, không gọi máy chủ thật): luật + ba vai trên trình duyệt. CI chạy riêng. `CHI_MAY_CHU=1` chỉ kiểm luật.
- Máy chủ tự đăng khi đẩy `main` (workflow `apps-script.yml`). Kiểm: `<link /exec>?action=mentor_afi_ping` trả `afi: 1`.
- Giới hạn bản chạy thử và việc dev: docs/04 mục "Tài trợ thành viên".
