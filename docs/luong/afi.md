# Luồng [afi]: tài trợ thành viên

> **Từ 31/12/2026 toàn bộ nằm ở app** (anh: "chuyển lại afi về app, bỏ afi trên web nhé, đỡ rắc rối"): quản lý, trang trưởng nhóm, trang nhập mã, voucher, máy chủ. Web chỉ còn chuyển hướng link cũ sang app. Từ 22 tới 31/12 các phần này nằm ở web.

## Đường đi

1. Trung tâm: admin › Quản lý tài trợ (mục riêng ở menu trái; mở vào `#/tai-tro-nguoi`, link cũ `#/tai-tro` vẫn đúng) tạo đơn vị, câu lạc bộ, trưởng nhóm, suất trong một ô nhập, chép lời nhắn gửi trưởng nhóm.
2. Trưởng nhóm: `<app>/thanh-vien-dac-biet/truong-nhom/`, nhập mã TN-..., lấy mã, gửi ảnh voucher có QR hoặc lời nhắn kèm link.
3. Người nhận: mở link hoặc nhập mã ở `<app>/thanh-vien-dac-biet/`, thấy voucher, bấm Tạo tài khoản (hoặc Đăng nhập) là khóa mở. Mã giảm một phần thì sang thanh toán. Đang đăng nhập sẵn thì mở ngay.
4. Trung tâm: thẻ Mã đã phát thấy ai dùng mã nào, gói gì, giá trị từng phần, mở thẳng tài khoản người đó.

**Nút xem video** ở ô nhập mã và ô đăng nhập trưởng nhóm: `A.xemVideo('nhan-voucher-app', 'vdNhan')`, `A.xemVideo('lay-ma-app', 'vdCap')`. Phim quay từ app mỗi đêm ở repo web (`video/canh/nhom-lay-ma.json`, `thanh-vien-nhan.json`); đổi nút, đổi id ô nhập thì sửa kịch bản. Chưa có phim thì nút tự ẩn.

**Link, QR đã phát** dạng `thetutors.edu.vn/thanh-vien-dac-biet/TV-...` hay `/truong-nhom` tự chuyển sang app, giữ mã (repo web `vercel.json`). **Voucher mới vẫn in địa chỉ thetutors.edu.vn** (ô `A.AFI.goc`, admin › Quản lý tài trợ › Chữ trên trang): anh nói địa chỉ app thật tính sau (22/12), nên không in tên miền tạm của app lên QR. App đổi tên miền thì chỉ đổi ô Địa chỉ app học ở Quản trị web, voucher đã phát vẫn chạy. Chép dữ liệu sang bản Vercel mà chưa đổi ô đó thì link vẫn vào bản GitHub. Người đã giữ chỗ ở web trước 31/12 vẫn dùng được vé (`?ve=`).

**Hộp Tạo tài khoản không có ô nhập mã voucher** (anh bỏ 27/12/2026). Mã vào từ: link, QR, trang nhập mã, ô mã trang thanh toán (`A.afi.isCode`), Hồ sơ › Lịch sử mua › Nhập mã kích hoạt. Dòng "Có mã giới thiệu?" ở hộp này (31/12/2026, anh đồng ý, `AFI.oMa` bật tắt) là mã dùng chung như ITTs, máy chủ `ma.gs`, không phải voucher; mở từ trang voucher thì ẩn. Quản lý ở thẻ Mã giới thiệu cùng mục admin.

## Mô hình

| Thứ | Là gì | Giữ gì |
|---|---|---|
| **Trường** `T` | Đại học Văn Hiến... | tên, đang hợp tác |
| **Câu lạc bộ** `C` | câu lạc bộ, hội, khoa của một trường | trường, tên, đang hoạt động, giới hạn suất theo từng đợt (trống = không giới hạn) |
| **Trưởng nhóm** `L` | một NGƯỜI, đăng nhập bằng một mã TN-... | tên, số, đang được lấy mã, trần suất theo từng đợt |
| **Phân công** `A` | ai phụ trách câu lạc bộ nào | người, câu lạc bộ, từ ngày, đến ngày (trống = chưa hẹn ngày nghỉ) |
| **Đợt tài trợ** `P` | mức giảm, khóa, số tháng, hạn | áp dụng cho trường nào (trống = mọi trường trừ trường demo), trần cả đợt |
| **Mã** `G` | TV-XXXXXXXX, dùng một lần | đợt, câu lạc bộ, người cấp `l`, người đang giữ `o` (trống = người cấp), lúc cấp, người nhận |
| **Nhật ký** | ai làm gì, lúc nào | thêm vào, không sửa, không xóa |

Quan hệ người và câu lạc bộ là nhiều với nhiều, kể cả khác trường.

## Gói của một mã (30/12/2026)
Anh: "bỏ hoa hồng, quản lý được tài khoản áp dụng mã đó sẽ được dùng gói level bao nhiêu, kèm theo add-on gì, giá trị từng addon". Gói = cấp học (`cids`) + số tháng + phần kèm theo `add: [{ k, n, gia }]`.

| `k` | Món | Vào tài khoản thế nào |
|---|---|---|
| `md` | ngày Mentor | dùng ngay trong app |
| `mm` | tháng Mentor | dùng ngay trong app |
| `m1`, `g1` | buổi Mentor 1-1, Giáo viên 1-1 | app chỉ ghi nhận, học viên nhắn trung tâm xếp lịch |

- **Cấp**: `F.capOf` trong `src/js/afi-chung.js` (cấp 1 VSTEP và APTIS, cấp 2 TOEIC, cấp 3 IELTS). Thêm kỳ thi thì sửa `CAP`.
- **Giá trị** (`gia`, đồng): form tự điền theo bảng giá của app (`giaBang` trong `src/admin/tai-tro.js`), sửa tay được, chép vào mã lúc lấy nên bảng giá đổi sau này không đổi mã cũ. Giá trị phần app (`F.giaApp`) tính theo bảng giá hôm nay.
- **Đặt ở đợt**: mã lấy từ đó mang gói của đợt. Lưu đợt mà gói đổi thì hỏi có đổi cả mã chưa ai nhận không (`ma: true`).
- **Sửa một mã**: Mã đã phát › Chi tiết › Sửa gói (`#/tai-tro-ma/<id>`, act `goi`). Mã đã có người nhận hay đang giữ số thì chỉ thêm. Mã giảm một phần đã nhận thì chỉ thêm add-on, vì thêm khóa hay tháng là đổi số tiền phải trả. Mỗi lần sửa tăng `v`, app thấy `v` mới thì cộng phần chênh (`nang` trong `src/js/afi.js`).
- **Lưu ở đâu**: khóa `add` trong dữ liệu của đợt, `snap.add` và `v` trong dữ liệu của mã.
- **Mở tài khoản**: popup của mã có nút Mở tài khoản, sang trang Học viên ngay trong thẻ đang mở (`A.hvMo`), không hỏi lại mật khẩu.
- Hoa hồng đã bỏ hẳn khỏi máy chủ và màn hình.

## Trần suất
Lấy N mã chỉ được khi N ≤ **mức nhỏ nhất** trong: trần của người đó ở đợt này trừ số mã họ đang giữ; giới hạn câu lạc bộ ở đợt này trừ số mã của câu lạc bộ (nếu có đặt); trần cả đợt trừ số mã cả đợt (nếu có đặt).
Người chưa đặt trần ở đợt nào thì trần đợt đó là 0; tạo đợt mới bằng cách chép đợt trước thì trần chép theo. Mã đang tính vào trần: chưa dùng còn hạn, đã giữ chỗ, đã kích hoạt. Thu hồi hoặc hết hạn khi chưa dùng thì suất tự về người đang giữ mã. Mọi thay đổi chạy trong một khóa chung nên hai người bấm cùng lúc không vượt. Bàn giao thì trần đi theo mã và suất, tổng của câu lạc bộ không đổi. Giới hạn riêng của câu lạc bộ và của cả đợt nằm trong Tùy chọn thêm.

## Bảng quyền

| Việc | Quản trị | Trưởng nhóm | Thành viên |
|---|---|---|---|
| Tạo, sửa trường, câu lạc bộ, người, phân công, đợt, trần | có | không | không |
| Lấy mã | không (đặt trần cho người lấy) | câu lạc bộ mình đang phụ trách | không |
| Xem danh sách mã | tất cả | mọi mã của câu lạc bộ mình đang phụ trách, kể cả người cùng phụ trách cấp; số điện thoại chỉ 3 số cuối, mã người khác cấp chỉ 4 ký tự cuối | mã của mình |
| Thu hồi mã chưa ai nhận | tất cả | mã mình đang giữ | không |
| Chuyển mã chưa ai nhận sang câu lạc bộ khác (cấp nhầm) | tất cả | mã mình đang giữ, sang câu lạc bộ mình đang phụ trách | không |
| Gỡ số điện thoại khỏi mã đã giữ chỗ, chưa tạo tài khoản | có | mã mình đang giữ | không |
| Thu hồi mã đã có người nhận (kể cả mã giảm giá đã nhận mà chưa trả tiền), cho đổi máy | có | không | không |
| Nhật ký | tất cả | không (thấy người cấp trên từng mã) | không |

## Tình huống
1. **Một câu lạc bộ, một trưởng nhóm**: không thấy bước chọn câu lạc bộ, không thấy cột người cấp. Quản trị nhập tên câu lạc bộ, tên người, số suất trong MỘT ô nhập.
2. **Một người, nhiều câu lạc bộ (kể cả khác trường)**: đăng nhập một lần, chọn câu lạc bộ ở đầu trang; đợt hiện theo trường của câu lạc bộ đó. Trần tính chung cho người trong một đợt.
3. **Hai người, một câu lạc bộ**: cùng thấy danh sách, mã có tên người cấp, mỗi người trần riêng, chỉ thu hồi mã mình giữ.
4. **Đổi trưởng nhóm giữa đợt** (Bàn giao): kết thúc phân công người cũ hôm nay, bắt đầu người mới. Mã đã phát vẫn dùng được. Mã chưa ai nhận của câu lạc bộ đó chuyển sang người mới giữ (người cấp giữ nguyên trong hồ sơ). Suất chưa lấy: chuyển cho người mới, hoặc thu về. Người cũ còn câu lạc bộ khác thì mặc định giữ lại suất.
5. **Trưởng nhóm nghỉ, chưa có người thay**: tắt Được lấy mã hoặc đặt đến ngày. Mã đã phát vẫn dùng được; sau này vẫn bàn giao được.
6. **Lộ mã TN**: đổi mã; có nút thu hồi một lượt mã chưa ai nhận.
7. **Câu lạc bộ ngừng, trường ngừng hợp tác**: không lấy thêm được mã, danh sách vẫn xem được, mã đã phát vẫn dùng được.
8. **Cấp nhầm câu lạc bộ**: chuyển mã chưa ai nhận sang câu lạc bộ đúng, cùng đợt áp dụng được, không vượt giới hạn câu lạc bộ nhận.
9. **Hạ trần thấp hơn số đã cấp**: mã đã cấp giữ nguyên, còn lại hiện 0.
10. **Đã có mã thì không xóa** được đợt, câu lạc bộ, người; chỉ tắt.


## Người nhận

Mở voucher → tạo tài khoản hoặc đăng nhập → app gọi `hold` rồi `act` → khóa mở, lúc này mã mới tính là đã dùng. Mã đã giữ cho số khác thì báo rõ. Giữ chỗ 3 ngày mà chưa tạo tài khoản thì mã tự nhả. Mã đã giữ chỗ mà quá hạn mã thì hết hạn như mã thường, suất về lại.

Một số điện thoại chỉ là của một trưởng nhóm. Hết phân công thì hết quyền xem và thu hồi mã của câu lạc bộ đó.

## Popup chi tiết một mã
Trang trưởng nhóm: mỗi dòng có nút Chi tiết: khóa, ngày kích hoạt, học đến, máy đang học, đợt, người cấp, ghi chú; số điện thoại và mã người khác cấp che như danh sách. Chuyển câu lạc bộ, Thu hồi mã nằm trong popup, không ở dòng. Trang quản trị có popup riêng (thêm gói học và giá trị từng món, sửa gói, mở tài khoản, đổi máy, nhật ký); các dòng khóa, ngày tháng dùng chung `F.mocs`. Tiến độ học, khóa tự mua xem ở trang Học viên.

## ITTs: trung tâm tặng học viên của mình
Anh giao 23/12/2026. `ITTS`, `seedItts` trong `afi-luat.gs`: đơn vị IELTS The Tutors (dấu `tt: 1`), Phòng Tư vấn, Trưởng Phòng Tư vấn, đợt "Tặng học viên" 100%, mở cả VSTEP và APTIS, 6 tháng, 100 suất. Tạo một lần (cài đặt `seed_itts`), không có dữ liệu đặt ra. **Đơn vị dùng thật, giữ lại khi mở bán**, sửa và xóa như mọi đơn vị khác.
- Đơn vị có dấu `tt`: voucher, lời nhắn chỉ ghi tên trung tâm, không ghi tên phòng; trang quản trị gọi "phòng" thay cho "câu lạc bộ".
- Đang xem thử nên mã TN cũng nằm ở nút Bấm để điền. Ở trang nhập mã, nút chỉ dùng mã do chính nó lấy (ghi chú "Xem thử"), không đụng mã Trưởng Phòng lấy sẵn; lọc ghi chú này để thu hồi trước khi mở bán. Chỉ được giao suất của đợt riêng ITTs khi mã còn công khai. Tạo mã mới trong trang quản trị (Cấp mã trưởng nhóm › Tạo mã mới) thì mã công khai hết dùng, nút tự mất (`itts_mo` = 0), không cần sửa code. Mã này nằm trong repo công khai: mở bán xong thì đổi luôn `ITTS.tok` thành chuỗi trống trong code, để lỡ dựng lại database trống cũng không sống lại.
- Chữ chung của trang (đăng nhập, nhập mã, hết suất, ảnh chia sẻ link) không gọi tên "câu lạc bộ", vì người gửi có thể là trung tâm.

## Hai trường demo
Dữ liệu (23/12/2026): `G` là phần gốc, `G2` là phần thêm để trang trưởng nhóm có đủ tình huống: kích hoạt VSTEP, APTIS, chưa gửi, đang tạo tài khoản, chưa chọn khóa, sắp hết hạn mã, hết hạn mã, thu hồi, hết hạn học. Tên, số đều đặt ra, không có tài khoản trên app. Máy chủ đã có demo cũ thì `seedThem` thêm `G2` một lần (cài đặt `demo_ban`, đang là 3: đợt Văn Hiến kèm 3 ngày Mentor, `seedAdd`; lần sau thêm nữa thì tăng số này), chỉ thêm, không đổi trạng thái mã đang có. Mã demo chưa ai đụng (`mau` còn khớp `dauMau`) mỗi ngày tự dời mốc thời gian theo ngày thật (`doiMau`, cài đặt `demo_ngay`), nên mở lúc nào cũng đủ tình huống. Nhãn trạng thái dùng chung trang trưởng nhóm và trang quản trị: `F.tt` trong `afi-chung.js`. Trang trưởng nhóm ghi khóa và ngày học hết (`F.hocDen`: ngày mở khóa cộng số tháng bằng `A.moAdd`, đúng cách app tính hạn), thanh suất tách đã / chưa kích hoạt.

Văn Hiến, Văn Lang (`DEMO` trong `afi-luat.gs`): tên, số đặt ra, mỗi trường ba câu lạc bộ. Mã trưởng nhóm in ngay trên trang để bấm là điền, nên **ai mở trang cũng lấy được mã thật của hai trường này**. Trước khi bán thật: admin › Quản lý tài trợ › Cài đặt, xóa từng trường demo; thẻ Chữ trên trang, tắt nút điền mã nhanh rồi Xuất bản. Xóa demo chỉ xóa bản ghi có dấu `demo`; câu lạc bộ, người, mã thật tạo thêm trong trường đó vẫn còn. Tên trường chỉ hiện ở trang trưởng nhóm, voucher, trang quản trị; trang chặn Google (noindex, không vào sitemap).


## Luật phía app

- **Tài trợ theo lộ trình** (22/12/2026, theo cách bán mới): `cids` ghi `lt-<KỲ THI>` (vd. `lt-VSTEP`), app bung ra mọi chặng `A.pathOf` như gói tháng, một hạn chung, cộng sau hạn dài nhất đang có. Id khóa thường trong `cids` = chỉ mở chặng đó (chỉ khi 100%; dưới 100% luôn tính cả lộ trình). `A.afi.units(g)` trả danh sách để hiện.
- Lộ trình đang còn hạn thì **cộng thêm tháng** cho cả bộ. Thu hồi trả lại đúng phần học viên tự mua (`R.prev`, `R.openAt`, `R.ext0`).
- Mức 100%: kích hoạt là mở khóa. Dưới 100%: thành gói ảo `afi:<mã>` ở trang thanh toán, hạn học tính từ ngày trả (khóa đang mở dần như TOEIC tính từ ngày mở đủ bài, `A.termInfo`, docs/luong/ban-khoa.md); không cộng dồn Early bird, mã giới thiệu. Giá gốc = giá gói tháng đang bán của kỳ thi đó (`A.goalMonthPrice`), nhân phần còn lại rồi **làm tròn xuống** nghìn (`A.afi.fullPrice`, `cutPrice`). Email ở trang thanh toán không bắt buộc với gói `afi:`.
- Mã tự chọn mà chưa chọn khóa thì dừng ở bước chọn, chọn xong mới báo đã mở. Bỏ dở thì Trang chủ, Khóa học, thanh toán có dòng nhắc (`A.afiPickNote`).
- Khóa vừa mở được bỏ khỏi giỏ và đơn đang mua dở (`A.afi.dropOrder`).
- Mất mạng hoặc máy chủ bận (`server`, `cham`, `no_db`...): `send` trả `net`, `store.afiGo` giữ việc dở, lần mở app sau `A.afi.sync` làm tiếp. Không mở khóa khi máy chủ chưa trả lời.
- **Add-on kèm gói** (30/12/2026, `R.add` = `[{ k, n, gia }]`): khi suất đã mở (100%: lúc kích hoạt; giảm một phần: lúc trả đủ), `cong` đưa ngày Mentor vào `store.mentor.buys` (`afi: <mã>`, `cap: afi-<mã>-md-<v>` để hai máy không cộng đôi), tháng Mentor vào `store.mentor.unl` (nhớ ở `R.mm`). Buổi 1-1 (`m1`, `g1`) chỉ nằm ở `R.add` và lịch sử mua, trung tâm xếp lịch.
- Trung tâm thêm vào gói ở trang quản trị: `check` trả `goi`, `nang` cộng đúng phần chênh một lần theo số `v`, báo học viên (`goiThem`). Thu hồi thì `boCong` bỏ phần được tặng chưa dùng, phần tự mua giữ nguyên; dòng buys đã có `dong` (trang Học viên thu hồi) thì bỏ qua.
- App hỏi lại máy chủ tối đa 30 phút một lần (`check`) để đóng khóa bị thu hồi và nhận phần thêm. Máy khác của cùng tài khoản tự có khóa.
- Trang thành viên không dùng chữ "quà", "miễn phí" (ghi "Đã gồm học phí") vì trưởng nhóm được bán suất (anh chốt 22/12/2026).

**Người có voucher xem kỳ thi khác** (`A.afiNote`): một dòng "Voucher của bạn dùng cho…, không áp dụng cho…", học phí tính như bình thường. Có ở trang Tư vấn đạt mục tiêu (dưới ô chọn kỳ thi), trang một khóa, trang thanh toán. Lấy theo kỳ thi của từng voucher, không viết cứng TOEIC. Ở ô mã thanh toán, app hỏi máy chủ trước: mã không hợp với đơn thì báo tại ô, đơn giữ nguyên.


## Máy chủ: một bộ luật, hai nơi lưu

- **Luật** ở `scripts/apps-script/afi-luat.gs`, không đọc, ghi gì. Cả bản Google Sheet lẫn bản PostgreSQL chạy đúng file này (Next gói lại ở `next/scripts/goi-ts.mjs`). Sửa luật thì sửa một chỗ, chạy hai bài: `node scripts/tai-tro-test.js` và `cd next && npm run kiem-tai-tro`. Ca kiểm chung: `scripts/tai-tro-ca.js`.
- **Google Sheet** (`afi.gs`): ba tab "Tai tro ho so", "Tai tro ma", "Tai tro nhat ky". Cột cuối là dữ liệu app đọc, **đừng sửa tay**. "Tai tro sao luu" là bản trước lần đổi hàng loạt gần nhất.
- **PostgreSQL** (`next/lib/may-chu/tai-tro.ts`, `next/bang/023_tai_tro.sql`): `sponsor_records`, `sponsor_codes`, `sponsor_logs`.
- **Mỗi máy chủ giữ mã của riêng mình (02/01/2027).** Mã phát ở bản mittomap (Google Sheet) không dùng được ở app.thetutors.edu.vn và ngược lại. Trước đó bản PostgreSQL chuyển tiếp về Sheet, nên mã demo in công khai mở được gói ở app.thetutors.edu.vn; đã bỏ. Dấu `qua=1` nay chỉ còn ở web và `afi.gs`.
- **app.thetutors.edu.vn là dữ liệu sạch** (anh chốt 31/12/2026): database chưa nhập từ Sheet (chưa có cài đặt `nhap`) thì bắt đầu trống, không tự tạo Văn Hiến, Văn Lang, ITTs (`datSach` trong `tai-tro.ts`), và quản trị cũng không bấm tạo lại được. Nút điền mã nhanh tự ẩn vì máy chủ báo không có trường demo. Đơn vị thật quản trị tự thêm ở Quản lý tài trợ. Link voucher, QR vẫn qua thetutors.edu.vn, vào app theo Địa chỉ app học ở Quản trị web: đổi địa chỉ đó lúc chuyển hẳn.
- **Nếu sau này cần mang mã thật từ Sheet sang**: (1) Apps Script › Project Settings › Script Properties, đặt `AFI_DICH` = `https://<app mới>/api/may-chu`: đợi 1 phút cho lệnh đang chạy xong, từ đó Sheet thôi ghi mã. (2) Xuất Sheet, `npm run nhap-sheet` (file xuất ghi Sheet có còn giữ mã không; còn giữ thì lệnh nhập từ chối). (3) Nhập xong thì bản mới tự giữ mã. Giữa (1) và (3) người dùng thấy lời mời thử lại, không mất mã.
- **Đã chép từ web ngày 31/12/2026** (`afiNhan`, `mentor_afi_nhan`): web khóa ghi, gửi hết, app ghi rồi so từng dòng, đủ mới nhận, web chuyển tiếp. Lệnh này cần tài khoản quản trị hoặc vé có dấu `AFI_NHAN`; hỏng ở bước nào thì dọn ba tab, báo web ghi lại như cũ. Bảng `web_tt_*` ở web giữ làm bản lưu, không ghi nữa.

| `action` (`mentor_afi_...`) | Ai | Việc |
|---|---|---|
| `look`, `hold`, `act`, `paid`, `check` | người nhận | Xem voucher, giữ mã cho một số, mở khóa, báo đã trả tiền, hỏi mã còn hiệu lực và gói hiện có |
| `me`, `give`, `drop`, `doi`, `goso`, `sent`, `vid`, `viddel` | trưởng nhóm, kèm mã TN | Danh sách, lấy mã, thu hồi, chuyển, gỡ số, đã gửi, video |
| `ADM` trong `afi-luat.gs` | quản trị, kèm `key` | Mọi việc ở trang quản trị |
| `ping` | kiểm tra | Phiên bản, mã công khai nào đang mở |

Sai số điện thoại 10 lần một giờ trên một mã thì mã đó tạm dừng (`cham`). Google không cho biết địa chỉ mạng nên không chặn theo mạng như lúc ở web; mã có 8 ký tự, không dò được trong thời gian thực tế.

## File

| File | Việc |
|---|---|
| `src/admin/tai-tro.js`, `next/man/quan-tri/tai-tro.tsx` | Trang quản trị, 6 thẻ. Bảng giá từng add-on lấy từ dữ liệu app |
| `src/js/views/afi-nhom.js` | Trang trưởng nhóm |
| `next/man/tai-tro/` (React) | `TaiTro.tsx`: nhập mã, voucher, tạo tài khoản, mở khóa; `may.ts`: hỏi máy chủ, giữ chỗ, kích hoạt |
| `src/js/afi.js` | Gọi máy chủ (`send`), mở khóa, đồng bộ, gói `afi:<mã>` cho thanh toán, link voucher |
| `src/js/afi-chung.js` | Dùng chung ba trang: định dạng mã, ngày, trạng thái, tên gói, giá trị |
| `src/js/afi-voucher.js`, `src/js/qr.js` | Ảnh voucher, QR, chia sẻ, tải cả loạt |
| `src/js/data/afi.js` | `A.AFI`: bật tắt, nút điền mã nhanh, mọi chữ. Sửa ở thẻ Chữ trên trang, cần Xuất bản. Đường dẫn trang là `slug` |
| `src/js/login.js` | Hộp mở từ trang voucher: đưa mã trong link vào tài khoản, soát 3 số cuối khi mã đã có người giữ (`A.afi.duoi`) |
| Đoạn nối | `account.js` (`planOf`), `views/checkout.js`, `app.js` (`afiRoute`), `auth.js`, `order.gs`, `tk.gs` (`afiQuen`: cấp lại mật khẩu) |

Trạng thái ở app: `store.afi[<mã>]` = `{ cids, pct, months, club, prog, until, how, done, paid, sent, off, add, v, mm }`. Thêm khóa vào gói sau này thì ghi thêm `mo[<khóa>]` = `{ ext0, at }`.

## Test

- `node scripts/tai-tro-test.js` (~10 giây): luật, Sheet, nhận dữ liệu từ web. `cd next && npm run kiem-tai-tro`: cùng ca trên PostgreSQL. `cd next && node scripts/kiem-nhap.mjs`: chuyển Sheet sang PostgreSQL.
- `node scripts/afi-test.js` (~2 phút, `SHOT=<thư mục>` để chụp): khách, trưởng nhóm, đăng nhập, giảm một phần, add-on, thu hồi, trang quản trị. Máy chủ giả chạy mã `.gs` thật, tạo mã theo ý bằng `scripts/tai-tro-gia.js`.
- Bản đang chạy: `node scripts/tester-that.js`, bước "voucher hai phía" (chỉ đọc).

## Leader soạn, chờ duyệt (31/12/2026)

Nhân viên có chức danh Leader tài trợ hoặc Leader tư vấn đổi đợt, số suất, kỳ thi, gói thì `soanLam`, `soanXin` ở `afi-luat.gs` ghi một bản chờ duyệt, câu trả lời kèm `cho` (câu mô tả); chính sách cũ chạy tới khi Giám đốc hoặc Admin duyệt (`duyetXin`). Leader tài trợ tạo trường, câu lạc bộ, trưởng nhóm thì có ngay. Leader tư vấn không thấy người nhận mã, số và mã vào của trưởng nhóm; bảng quà kèm vẫn có giá trị quà vì đó là phần của chính sách. Bản PostgreSQL nối trưởng nhóm với tài khoản ở `sponsor_members`, nhóm của họ ở `sponsor_groups` (`noiTruongNhom`, `noiNhom` ở `tai-tro.ts`), học viên kích hoạt mã thì `students.source` là `tai-tro`. Quyền từng chức danh: `quan-tri.md` mục Nhân viên. Trang Quản lý tài trợ (`src/admin/tai-tro.js`: `tv()`, `han()`, `CAM_TV`, `CAM_HAN`) không vẽ nút mà máy chủ sẽ từ chối, thêm việc mới thì thêm tên nút vào hai bảng đó: Leader tư vấn chỉ còn đổi số suất, giới hạn mã, đợt, nút ghi Gửi duyệt, chỗ bị che thì ghi rõ chức danh không xem được; nhân viên bị giới hạn không có mục Chờ xác nhận tiền, Trường demo. Kiểm: `nhan-vien-ui-test.js` mục 3b.
