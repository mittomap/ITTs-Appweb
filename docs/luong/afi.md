# Luồng [afi]: tài trợ thành viên đặc biệt

> Luồng của repo [app]. Bảng chọn luồng, file dùng chung: `docs/00-so-do-tri-thuc.md`. Đổi file, hàm, luật của luồng thì sửa file này cùng lần đẩy.

Trưởng các câu lạc bộ được trung tâm giao một số suất, lấy mã gửi thành viên; thành viên **tạo tài khoản với mã là vào học** (anh giao và đổi cách cấp 22/12/2026: đưa mã, không nhập tên, số điện thoại). Nằm ở **app**, không ở web, vì suất mở khóa ngay trong tài khoản học.

## Ba vai

| Vai | Vào đâu | Đăng nhập | Được làm |
|---|---|---|---|
| Quản trị | admin › Bán hàng › Tài trợ thành viên (`#/tai-tro` danh sách chương trình, `#/tai-tro-chuong-trinh/<id>` một chương trình: trưởng nhóm, mã; Cài đặt: `#/tai-tro-dot-nay`, `#/tai-tro-duong-dan`, `#/tai-tro-hoa-hong`) | Mật khẩu máy chủ (`MENTOR_KEY`) | Mọi thứ: mức giảm, khóa, số tháng, hạn, số suất, trưởng nhóm, thu hồi, mở máy mới, tải CSV |
| Trưởng nhóm | `#/thanh-vien-dac-biet/truong-nhom` | Mã `TN-XXXX-XXXX-XXXX` (máy chủ chỉ giữ bản băm, admin thấy một lần) | Chọn số lượng, bấm Lấy mã (tối đa 50 mỗi lần, trong trần, ghi chú tùy ý); chép lời nhắn hoặc cả loạt mã kèm link; lọc mã chưa gửi; thu hồi mã **chưa** dùng. Chỉ thấy tên và 3 số cuối của người dùng mã |
| Thành viên | `#/thanh-vien-dac-biet[/TV-XXXXXXXX]` | Tài khoản học viên bất kỳ (tài khoản mẫu demo, admin chỉ dùng được mã của chương trình Văn Hiến) | Dùng mã, hoặc nhận mức giảm rồi trả phần còn lại |

Gõ thẳng `.../ITTs-Appweb/thanh-vien-dac-biet` cũng tới: `404.html` ở gốc repo chuyển sang `#/...`.

## Luật (máy chủ kiểm, không dựa vào giao diện)

- **Trần**: mỗi trưởng nhóm có số suất tối đa ở từng chương trình (`caps`); chương trình có thể có thêm tổng chung (`cap`, 0 = không). Suất còn hiệu lực = chưa kích hoạt + chờ thanh toán + đã kích hoạt. Thu hồi hoặc quá hạn chưa dùng thì trả lại trần. Mã giảm một phần đã có người nhận mà quá hạn chưa trả tiền vẫn tính vào trần (người đó trả trễ vẫn được mở khóa) cho tới khi trưởng nhóm hoặc quản trị thu hồi.
- **Trưởng nhóm được bán suất** (anh chốt 22/12/2026): app không cấm, không cảnh báo, không viết chữ ngăn việc này. Tiền giữa trưởng nhóm và thành viên nằm ngoài app; trần số suất vẫn giữ.
- **Không cần admin duyệt danh sách** (anh chốt 22/12/2026): trưởng nhóm cấp là mã dùng được ngay.
- **Mã gắn với tài khoản ở lần dùng đầu**: máy chủ ghi họ tên, số điện thoại của tài khoản; máy sau phải cùng số. Gõ nhầm số: admin bấm Đổi máy, đổi số và chọn Gỡ cả số điện thoại (`resetdev` với `ph=1`).
- **Không trừ suất hai lần**: mỗi lần Lấy mã có mã yêu cầu `rid`, bấm lại sau khi rớt mạng thì máy chủ trả lại đúng lô cũ.
- **Điều khoản chốt lúc cấp** (`snap`: mức giảm, khóa, tháng, hạn, số máy). Sửa chương trình chỉ áp cho suất cấp sau; riêng khóa của mã chưa kích hoạt đổi được theo đợt (mục Kỳ thi được tặng).
- Một người dùng được nhiều mã: khóa đang còn hạn thì cộng thêm tháng.
- Tạm dừng chương trình, tạm khóa trưởng nhóm chỉ chặn cấp mới; mã đã phát vẫn dùng được. Muốn chặn: **Thu hồi suất chưa dùng** (`leadoff`).
- Số máy: mỗi trình duyệt là một máy (`itts-afi-dev`). **Đổi máy, đổi số** (`resetdev`): máy cũ chuyển sang `old`, app ở đó đóng khóa, mở lại link để dùng tiếp.
- Chương trình, trưởng nhóm đã có suất thì không xóa được, chỉ tắt.
- Mức 100%: kích hoạt là mở khóa. Dưới 100%: thành gói ảo `afi:<mã>` ở trang thanh toán, hạn học tính từ ngày trả (khóa đang mở dần như TOEIC tính từ ngày mở đủ bài, `A.termInfo`, docs/luong/ban-khoa.md); không cộng dồn Early bird, mã giới thiệu. Giá gốc = giá gói tháng đang bán của kỳ thi đó (`A.goalMonthPrice`), nhân phần còn lại rồi **làm tròn xuống** nghìn (`A.afi.fullPrice`, `cutPrice`, admin dùng chung). Email ở trang thanh toán không bắt buộc với gói `afi:`.
- **Tài trợ theo lộ trình** (22/12/2026, theo cách bán mới): `cids` ghi `lt-<KỲ THI>` (vd. `lt-VSTEP`), app bung ra mọi chặng `A.pathOf` như gói tháng, một hạn chung, cộng sau hạn dài nhất đang có. Id khóa thường trong `cids` = chỉ mở chặng đó (chỉ khi 100%; dưới 100% luôn tính cả lộ trình). `A.afi.units(g)` trả danh sách để hiện.
- Lộ trình đang còn hạn thì **cộng thêm tháng** cho cả bộ. Thu hồi trả lại đúng phần học viên tự mua (`R.prev`, `R.openAt`, `R.ext0`).
- Mặc định form: lộ trình đầu tiên đang bán, 100%, 6 tháng, mã 30 ngày, 3 máy. Trần mặc định 0, phải tự đặt.

## Màn hình và trạng thái (anh góp ý 22/12/2026: "UI tính kỹ chưa", "thực sự dễ dùng, đẹp, các bạn sinh viên dùng")

Mỗi màn một việc, một nút chính. Trang thành viên:

| Tình huống | Màn hiện |
|---|---|
| Không có mã | Đúng một thẻ form giữa màn hình (`one()` trong views/afi.js, `.one-card`): logo, tên trang, ô mã, nút, nút điền mã nhanh, Zalo trung tâm; đang đăng nhập thì thêm một dòng tài khoản nào và link về app, mã đã nhận mà chưa thanh toán. Không menu, không khối các bước. Nhập nhầm mã trưởng nhóm thì tự sang đúng trang |
| Có mã, chưa đăng nhập | Tấm voucher (câu lạc bộ, lộ trình, quyền lợi, mã, hạn) + **Tạo tài khoản để nhận**, phụ: Mình đã có tài khoản. Mã một kỳ thi: tạo xong là mở luôn. Mã tự chọn: ghi "Lộ trình VSTEP hoặc lộ trình APTIS", chưa phải chọn gì |
| Mã tự chọn, vừa tạo tài khoản hoặc đăng nhập | Máy chủ giữ mã cho số này (`held`, chưa tính là đã kích hoạt), màn báo **Đã nhận voucher**, mời chọn 1 khóa học, nút Mở khóa học đã chọn. Chưa nói "đã mở". Bỏ dở thì Trang chủ, Khóa học, thanh toán có dòng nhắc (`A.afiPickNote`, `store.afiPick`). Mất mạng thì chỉ mời chọn, không báo đã nhận |
| Mã đang giữ, mở ở máy chưa đăng nhập | Voucher đang chờ bạn chọn khóa học, nút Đăng nhập |
| Có mã, đã đăng nhập | Voucher + **Mở khóa học**, ghi tài khoản nào, Đổi tài khoản. Đang còn hạn thì báo được cộng thêm mấy tháng |
| Mã dưới 100% | Voucher có số tiền phải trả → Nhận mức giảm → Thanh toán phần còn lại |
| Đã mở | Voucher + Đã mở lộ trình VSTEP, học đến ngày nào, **Vào học** |
| Mã sai, hết hạn, thu hồi, đã có người dùng | Nói rõ vì sao, một nút việc tiếp theo, Zalo trung tâm |
| Gõ mã `TN-` ở trang thành viên, `TV-` ở trang trưởng nhóm | Tự sang đúng trang, giữ mã |

Trang trưởng nhóm: chưa vào thì nói rõ dành cho ai, chưa có mã thì nhắn Zalo; hết suất thì có Zalo xin thêm. Chữ "quà", "miễn phí" không dùng với thành viên, trưởng nhóm (ghi "Đã gồm học phí") vì trưởng nhóm được bán suất.

**Khối các bước** `A.afi.steps(tiêu đề, [{ t, done, go }])`: kiểu `er-wsteps` như thanh toán, tiến độ thật, bước đang làm sáng, bấm bước là tới đúng chỗ (`data-afigo`), xong hết thì tự thu gọn. Có ở trang thành viên, trưởng nhóm.

## Chương trình Đại học Văn Hiến và nút điền mã nhanh

Anh dặn 22/12/2026: "cứ vận hành bình thường để anh coi". Chương trình `van-hien` nằm trên máy chủ thật, chạy như mọi chương trình khác, không nhãn mẫu: ba nhóm (Câu lạc bộ tiếng Anh Sao Mai 30 suất, Câu lạc bộ Du lịch 15, Hội Sinh viên 10) và 19 mã. Tên, số điện thoại ban đầu không phải người thật. Máy chủ tự tạo ở lần gọi admin hoặc mã trưởng nhóm Sao Mai đầu tiên (`afiSeed`, property `AFI_SEED`: trống = chưa tạo, 1 = đã tạo, 0 = đã xóa).

- Mã trưởng nhóm Sao Mai (`AFI_VH_TOK`, `A.afi.DEMO_TOK`) nằm trong mã nguồn nên ai cũng dùng được: nhóm này không nhận suất chương trình khác, không đổi mã. Tài khoản mẫu cũng dùng được mã của chương trình này (`any`).
- Dưới ô nhập có nút điền nhanh (`A.demoFill`, `A.demoGet.afi`): trang thành viên lấy một mã thật còn trống của nhóm Sao Mai (`sampleCode`), trang trưởng nhóm điền mã trưởng nhóm. Công tắc: Đường dẫn & chữ (`A.AFI.demo`).
- **Trước khi mở bán:** Tài trợ thành viên › Cài đặt › Xóa toàn bộ chương trình này. Mã đã phát hết dùng, khóa trên máy đã kích hoạt tự đóng, nút điền nhanh tự ẩn (`askVh`).

## Kỳ thi được tặng theo đợt

Anh chốt 22/12/2026: đợt này chỉ VSTEP, APTIS, và **mã cũ cũng phải đúng khóa của đợt**. Đổi ở Cài đặt › Đợt này, có hiệu lực ngay (`AFI_EXAMS` trong ScriptProperties, `afiExams`). Trang bán không đổi.

- Lưu kỳ thi mới: **chương trình theo đợt, mã theo chương trình**. Chương trình đang tặng đủ các kỳ thi của đợt cũ thì theo đủ đợt mới, thành viên chọn 1; chương trình cố ý tặng ít hơn (vd. chỉ VSTEP) thì giữ phần còn được tặng (`afiNext`). Còn mã chưa kích hoạt bị lệch thì admin hỏi, ghi rõ số mã: **Đổi cả N mã** hoặc **Chỉ mã lấy từ nay** (`exams` với `dry=1` để đếm, `all=1` để đổi).
- Đổi mã cũ (`afiMove`): chỉ đổi khóa; mã, link, mức giảm, số tháng, hạn giữ nguyên. Đã nhận, đã kích hoạt, chờ thanh toán, hết hạn, thu hồi thì không đụng. Trước khi đổi, máy chủ chép hai tab chương trình và suất thành tab ẩn `Sao luu ...`; không sao lưu được thì không đổi gì. Đổi xong máy chủ đọc lại và đối chiếu (`ok`): đủ số mã, số mã theo từng trạng thái như cũ, không còn mã lệch. Đứt giữa chừng thì bấm Lưu lại để làm tiếp.
- Lần đầu máy chủ chạy bản này tự chuyển mọi mã cũ một lần (`afiMig`). Kết quả ở `mentor_afi_ping`, trường `mv`: `n` số mã đã đổi, `p` số chương trình, `before`, `after` tổng số mã.
- Link thử đời đầu `TV-DEMO...` chỉ nằm trên máy đã bấm thử, không có trên máy chủ: mở ra thì sang một mã thật của nhóm Sao Mai.

**Người có voucher xem kỳ thi khác** (`A.afiNote`): một dòng "Voucher của bạn dùng cho…, không áp dụng cho…", học phí tính như bình thường. Có ở trang Tư vấn đạt mục tiêu (dưới ô chọn kỳ thi), trang một khóa, trang thanh toán. Lấy theo kỳ thi của từng voucher, không viết cứng TOEIC. Ở ô mã thanh toán, app hỏi máy chủ trước: mã không hợp với đơn thì báo tại ô, đơn giữ nguyên.

## Voucher

Anh hỏi 22/12/2026: "gửi đi theo dạng voucher hay sao, có thiết kế chưa". Mỗi mã có nút **Voucher**: ảnh dọc theo nhận diện The Tutors, có tên câu lạc bộ, khóa, quyền lợi, mã, QR tới link kích hoạt, cách dùng, hạn dùng. Chia sẻ thẳng (bảng chia sẻ của điện thoại, có Zalo, Messenger; lời nhắn chép sẵn), tải ảnh, hoặc tải cả loạt trong một file .zip. Trên điện thoại có bảng chia sẻ: **Gửi n voucher** một lần, mỗi nhóm tối đa 10 ảnh (`A.voucher.openMany`), danh sách mã kèm link chép sẵn. Chia sẻ, tải, chép đều đánh dấu mã đã gửi.
Chữ trên ảnh: `A.AFI.text.vc*`, sửa ở Đường dẫn & chữ; admin bấm **Xem thử voucher** ở thẻ Chương trình. Mã 100% không ghi "miễn phí" vì trưởng nhóm được bán suất. Chữ dài tự thu nhỏ, không tràn.

## Hoa hồng trưởng nhóm (mặc định TẮT)

Anh chốt 22/12/2026: làm sẵn nhưng để tắt; mức % chưa chốt. Bật ở admin › Tài trợ thành viên › Hoa hồng (`#/tai-tro-hoa-hong`), có hiệu lực ngay, không qua Xuất bản. Tắt thì trưởng nhóm không thấy gì, không khoản nào sinh hoa hồng.

- Cài đặt ở máy chủ (`AFI_COM` trong ScriptProperties): bật/tắt, mức chung. Mức riêng từng trưởng nhóm: `com` (trống = theo mức chung).
- Chỉ tính trên **tiền quản trị xác nhận đã nhận** (`recv`: `rec`, `recAt`), chốt % lúc xác nhận (`cp`). Mã 100% không có tiền nên không có hoa hồng. App báo số tiền đơn (`amt`) để điền sẵn, quản trị sửa được.
- Còn phải chuyển = tổng hoa hồng trừ đã chuyển (`cpAmt`). Hoàn tiền sau khi đã chuyển thì thành số âm, cấn trừ lần sau. `compay` so số tiền quản trị đang thấy, lệch thì không ghi.
- Khi app có phần quản trị xác nhận chuyển khoản QR (tài khoản tự mở): gọi `recv` ở đúng bước đó để khỏi xác nhận hai lần.

## Video review của câu lạc bộ

Ý trong biên bản họp 21/12, anh nhắn ý hay thì cứ dùng (22/12/2026). Form trưởng nhóm có Số video cần gửi (mặc định 0 là không cần) và hạn (`vn`, `vdue`). Trưởng nhóm dán link `https://` và đánh dấu đồng ý (`vid`, `vids[]` trong dữ liệu trưởng nhóm, giữ thời điểm đồng ý `okAt`); admin bấm Duyệt hoặc Cần quay lại ở thẻ trưởng nhóm (`vidset`). Không chặn lấy mã. Không tải video lên máy chủ, chỉ giữ link.

## Mã đi vào từ đâu

1. **Hộp Tạo tài khoản** (`login.js`): ô "Mã kích hoạt (nếu có)", mở từ link thì điền sẵn. Hỏi máy chủ trước khi tạo tài khoản, mã sai báo ngay tại ô. Tạo xong trang tải lại, `A.afi.takeGo` lấy mã chờ và tự kích hoạt. Đăng nhập từ trang mã cũng vậy.
2. **Ô mã ở trang thanh toán** (`checkout.js`, `A.afi.isCode`): gõ `TV-...` thì sang trang mã và mở luôn; mã khác xử lý như mã giới thiệu.
3. **Hồ sơ › Lịch sử mua › Nhập mã kích hoạt**, hoặc gõ ở `#/thanh-vien-dac-biet`: hiện voucher trước, bấm Mở khóa học mới dùng mã.
4. Đã đăng nhập mà mở từ link: bấm một nút Mở khóa học (không tự dùng mã chỉ vì mở link).

Mã tự chọn thì dừng ở bước chọn khóa, chọn xong mới báo đã mở. Khóa vừa mở miễn phí được bỏ khỏi giỏ và đơn đang mua dở (`A.afi.dropOrder`); mã dưới 100% thì sang bước thanh toán. Đóng tab hay rớt mạng giữa chừng: `store.afiGo` giữ mã, lần mở app sau `A.afi.sync` làm tiếp.

## File

| File | Việc |
|---|---|
| `scripts/apps-script/afi.gs` | Máy chủ. `mentorRoute` (mentor.gs) rẽ `mentor_afi_*` sang đây: `afiQuick` chạy trước khi lấy khóa ghi (mã sai, yêu cầu chỉ đọc), `afiHandle` chạy trong khóa rồi `flush`. Ba tab Sheet: Tai tro chuong trinh, Tai tro truong nhom, Tai tro suat. Dữ liệu này **không** qua Xuất bản |
| `src/js/data/afi.js` | `A.AFI`: bật/tắt, `slug`, `oldSlugs`, `root` (địa chỉ app trong link gửi đi), `api` (trống = máy chủ Hỏi Mentor), `text` (mọi chữ). Sửa ở thẻ Đường dẫn & chữ, cần Xuất bản |
| `src/js/afi.js` | Dùng chung app + admin: gọi máy chủ, link, lời nhắn; phần app: `A.afiRoute`, `A.afi.apply/sync/paid`, `A.afiPlan(s)` |
| `src/js/voucher.js`, `src/js/qr.js` | Voucher 1080×1440 (canvas): `A.voucher.open/draw/saveAll`; `A.qr` tạo mã QR quét được, không thư viện ngoài (chỗ khác cần QR thì dùng lại `A.qrDraw`) |
| `A.xemVideo('tai-tro', 'vdTaiTro')` | Nút Xem cách cấp mã: màn nhập mã trưởng nhóm, thẻ Lấy mã khi chưa có mã nào. Đổi các bước này thì sửa `video/canh/nhom-lay-ma.json`, `thanh-vien-nhan.json` ở repo web |
| `src/js/views/afi.js` | `A.views.afi`, `A.views.afiLead` |
| `src/admin/afi.js` | Các trang quản trị (`A.afiAdmin.pages`: `afi`, `afiprog`, `afiset`, `afitext`, `aficom`), nút `data-afa`, dùng khung `A.adm` |
| Đoạn nối | `account.js` (`planOf`), `views/checkout.js` (`afi`), `app.js` (`afiRoute`), `auth.js` (`USER`), `content.js`, `admin.js` (`SECTIONS`, `SLUG`, `KF.AFI`) |

Trạng thái ở app: `store.afi[<mã>]` = `{ cids, pct, months, club, prog, until, how, done, paid, sent, off }`; `sent` = máy chủ đã nhận báo thanh toán (chưa nhận thì gửi lại mỗi lần mở app). App hỏi máy chủ tối đa 6 giờ một lần để đóng khóa bị thu hồi.

## Đổi đường dẫn

Admin › Tài trợ thành viên › Đường dẫn & chữ: đổi ô Đường dẫn, ghi đường dẫn cũ vào ô bên dưới để link đã gửi vẫn mở, rồi Lưu và Xuất bản. `thanh-vien-dac-biet` luôn mở được. App có tên miền riêng thì sửa ô Địa chỉ app trong link gửi đi.

## Test, việc còn lại

- `node scripts/afi-test.js` (khoảng 1 phút, máy chủ giả, không gọi máy chủ thật): luật + ba vai trên trình duyệt. CI chạy riêng. `CHI_MAY_CHU=1` chỉ kiểm luật; `PHAN=chinh` hoặc `PHAN=vh` chỉ chạy một nửa phần trình duyệt, chạy song song được.
- Máy chủ tự đăng khi đẩy `main` (workflow `apps-script.yml`). Kiểm: `<link /exec>?action=mentor_afi_ping` trả `afi: 1`.
- Giới hạn bản chạy thử và việc dev: docs/04 mục "Tài trợ thành viên".

**Khung một việc (22/12/2026, anh: "chỉ cần hiện đúng cái form thôi"):** các màn của luồng này trả `bare: true` cho `shell()` (app.js): thanh trên chỉ còn logo (`.b-top`), không menu bán hàng, không thanh dưới, không bé. Màn nhập mã của trưởng nhóm và thành viên cùng khung thẻ với đăng nhập admin, Cổng Mentor (`.mp-login-card`). Khối các bước chỉ hiện sau khi vào trong hoặc đã có voucher.
