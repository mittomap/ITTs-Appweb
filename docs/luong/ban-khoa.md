# Luồng trang bán, giá, thanh toán

> Luồng của repo [app]. Bảng chọn luồng, file dùng chung, quy ước giữa các luồng: `docs/00-so-do-tri-thuc.md`. Đổi file, hàm chính của luồng thì sửa file này cùng lần đẩy.

Trang Khóa học, bán theo đầu ra, bảng giá, Early bird, Mua thêm, giỏ hàng, thanh toán, Trang chủ của khách. Một nơi bán chung cho **mọi** kỳ thi (VSTEP, APTIS, TOEIC).

> **Đang tạm tắt mua trên app (30/12/2026):** `A.PAYMENT.buyOn` tắt thì mọi nút mua thành Liên hệ tư vấn viên. Thêm nút mua mới thì hỏi `A.muaOn()` (React: `chuMua`, `IcMua` ở `next/man/nen/`), tắt thì gọi `A.muaHoi(gói)` ở `views/checkout.js`; màn thay giỏ hàng, thanh toán: `next/man/mua/LienHe.tsx`; chữ thay thế `UI_TEXT.tv_*`. Chi tiết: docs/02 mục "Tạm tắt mua trên app". Test: `node scripts/tat-mua-test.js`.

> **Bán theo đầu ra (lên 22/12/2026):** trang chọn lộ trình theo mục tiêu, tab Theo mục tiêu ở trang Khóa học, bài Kiểm tra đầu vào. Chi tiết, mặc định và lý do: docs/02 mục "Chọn lộ trình theo mục tiêu".

> **Đợt 2 (22/12/2026): bán theo tháng, chuyển khoản QR, bỏ tên khóa khi bán.** Bật `A.GOAL.mOn` (mặc định bật) thì không còn bán Khóa lẻ / Trọn bộ: một gói N tháng (`plan id 'mo:N'`, tên "Gói VSTEP và APTIS N tháng") mở mọi chặng của các kỳ thi trong gói (đợt 3); số tháng mua cộng sau hạn dài nhất đang có. Giá: `A.goalMonthPrice(G, n, exam, goal)` ở `goal-calc.js` (dữ liệu `GOAL.mPrice/mStep/mMaxOff/mMax/mMarks/mStart/mName/mSub`). Trang chọn lộ trình dùng thanh kéo số tháng; Mua thêm gom khóa đã có theo kỳ thi (`examUnits` trong `A.showShop`); tab "Mục tiêu của tôi" ở `#/khoa-hoc` là `TheMucTieu` (`next/man/khoa-hoc/the.tsx`); trang chủ khách thay khối Trọn bộ bằng bảng giá tháng (`moPlans`), ẩn nhóm khóa cấp tốc. Tắt `mOn` thì quay về cách bán cũ (giữ code cho đơn cũ).
>
> **Theo chính sách trên web** (ô đồng ý, hợp đồng, đổi, bảo lưu, dừng gói, câu hoàn học phí): `src/js/hop-dong.js`, `A.csTx`, `A.hoanTx` (`checkout.js`), `DongY` (`ThanhToan.tsx`); bảng nối: repo web `docs/chinh-sach.md`; test `scripts/chinh-sach-test.js`. Bài kiểm nào cần mua xong thì gọi `scripts/tra-tien-gia.js`.
>
> **Chuyển khoản QR:** `views/checkout.js` (`A.payLive`, `ordSend`, `pollWaits`, đơn chờ ở localStorage `itts-ord-wait`), máy chủ `scripts/apps-script/order.gs` (rẽ `mentor_ord_*` trong `mentorRoute`), admin › Việc cần xử lý › Đơn chuyển khoản `src/admin/orders.js`. Đơn gửi kèm `items` (từng món: loại, mã, khóa, tên, giá); bản PostgreSQL lưu ở `order_items`, bản Google Sheet bỏ qua. Test: `node scripts/order-test.js` (`CHI_MAY_CHU=1` chỉ phần máy chủ).
> **Ẩn kỳ thi:** công tắc `EXAMS[kỳ thi].on` (`A.examOff`, docs/luong/hoc-toeic.md); `A.examList()` đã bỏ kỳ tắt. TOEIC đang ẩn từ 30/12/2026, chỉ tài khoản quản trị còn thấy.

> Các đoạn có `afi` trong `checkout.js`, `account.js` là gói tài trợ thành viên: `docs/luong/afi.md`. Sửa thanh toán thì chạy thêm `scripts/afi-test.js`.

> **Đợt 3 (23/12/2026): cách bán anh đã chốt.** Đầy đủ: docs/02 mục "Cách bán 23/12/2026". Kiểm: `node scripts/ban-test.js`.
> - **Một học phí cho VSTEP và APTIS**, học mọi đầu ra, đổi mục tiêu tự do; TOEIC tạm thời mua riêng. Nhóm kỳ thi khai ở MỘT chỗ: `GOAL.mPacks` (admin › Trang chọn lộ trình › Kỳ thi chung một học phí). Hỏi gói gồm gì, còn hạn bao lâu thì gọi `A.packOf / packSame / packName / packTitle / packPath / packNote / packTerm` (`account.js`), không so tên kỳ thi.
> - Kỳ thi học viên đang theo: `A.focusExam()`, `A.setFocus(kỳ thi)`, `A.studyExams()` (`start-stage.js`).
> - **Mentor theo ngày, tháng** `A.MENTOR_UNITS`, **Mentor 1-1, Giáo viên 1-1** `A.TUTOR` (đợt 5 bên dưới), **Chiến dịch ưu đãi** `A.CAMPS`: dữ liệu `data/ban.js`, thành phần giao diện `ban.js`, công thức `goal-calc.js` (`A.unitPrice`, `A.campLive`, `A.goalMonthPrice(...).was / .camp`).

> **Đợt 4 (28/12/2026): bảng giá mới, lời khuyên chọn gói.** Đầy đủ: docs/02 mục "Bảng giá 28/12/2026 và lời khuyên chọn gói".
> - Giá app theo bảng `GOAL.mTable`, Mentor theo ngày, tháng cộng giá thật, cần có gói app còn hạn (Mentor 1-1, Giáo viên 1-1 thì không): `A.mentorCap(kỳ thi)` tính theo từng cấp (-1 chưa có app còn hạn, 0 còn dưới một tháng).
> - Lời khuyên: `A.goalAdvise(ans, run, G, soon)` ở `goal-calc.js`; app vẽ bằng `KhuyenChonGoi` (`next/man/tu-van/chung.tsx`), web `knPaint` (`site.js`). Kiểm: `node scripts/ca-mau-test.js` (18 người thật có đáp án viết sẵn, docs/14 mục 9; đổi lời khuyên hay luật chọn nhịp thì sửa ca trước), `node scripts/goi-y-goi-test.js`, `node scripts/ban-test.js`, `node scripts/tu-van-loai-test.js` (theo loại người dùng).
> - Dấu ★: `GOAL.mStars`, `MENTOR_UNITS.*.stars`. Thời gian học ghi theo tháng: `A.lauTx / lauR / lauNgay`. Tốc độ chọn sẵn: `pace: 'auto'`.
>
> **Đợt 5 (30/12/2026): ba nhóm bán.** Đầy đủ: docs/02 mục "Ba nhóm bán: App, Mentor, Giáo viên 1-1". Kiểm: `node scripts/kem1-test.js`.
> - App theo tháng; Mentor theo ngày, theo tháng, theo buổi (Mentor 1-1); Giáo viên 1-1 theo buổi, một giá. Đã bỏ: App kèm Mentor, tab Học 1 kèm 1, giá Giáo viên theo B1, B2, gói chấm 10 bài, buổi 90 phút.
> - **Giá, thời hạn, giờ trực không gõ vào màn nào** (anh 31/12/2026): đọc `A.GOAL`, `A.MENTOR_UNITS`, `A.TUTOR`, `A.PAYMENT`, `A.hanV()`. `node scripts/noi-gia-test.js` đổi thử mọi số rồi đọc mọi màn, còn số cũ là kêu; chạy sau mỗi lần thiết kế lại. Thời hạn sửa ở admin › Bảng giá (Giáo viên, Mentor 1-1) và Thanh toán.
> - Chọn gói, giá, câu Zalo, khung hiện: hàm `A.k1*` cuối `goal-calc.js` (web chép nguyên file). Đừng viết lại cách tính ở chỗ khác.

> **Chân trang của trung tâm** ở mọi trang khách (30/12/2026): `next/man/nen/ChanTrang.tsx`, docs/02 mục "Chân trang trung tâm ở trang khách". Kiểm: `node scripts/chan-trang-test.js`.

## Trang và hàm

| Chỗ | Hàm | File |
|---|---|---|
| `#/chon-lo-trinh[/<kỳ thi>]`, tab Theo mục tiêu ở `#/khoa-hoc`, `#/kiem-tra-dau-vao[/<kỳ thi>]` | `A.views.goal`, bộ câu hỏi `BoTuVan` (dùng chung trang riêng và tab; bài kiểm tra làm ngay trong trang, nhiều đề `GOAL.test.sets` ngẫu nhiên), `A.views.placement` (trang riêng cho link cũ); tính: `A.goalCalc(ans, G, D)` / `A.goalRun(ans)`, `A.goalExams`, `A.goalLadder`, `A.goalGoals` (hàm thuần, web chép nguyên file) | React `next/man/tu-van/`; câu trả lời `views/goal.js`; công thức `goal-calc.js` |
| Người đã mua đổi mục tiêu: đủ, thiếu, hết hạn, kỳ thi mua riêng (khung trong kết quả tư vấn) | `A.goalLeft` ở `goal-left.js`, vẽ ở `next/man/tu-van/BoTuVan.tsx` (`data-gaccept`); kiểm `scripts/da-mua-test.js` |
| Khung tư vấn gọn: khuyên tốc độ, số tháng, phần mua thêm; bảng ba tốc độ; số tạm khi chưa có chương trình | `A.goalAdvise`, `A.paceTable`, `A.goalFit`, `A.goalTam` ở `goal-calc.js`, vẽ ở `next/man/tu-van/BoTuVan.tsx`, `chung.tsx`; docs/02 mục "Khung tư vấn gọn"; kiểm `scripts/ca-mau-test.js` |
| Màu ô đang chọn ở form tư vấn: mục tiêu, trình độ, thời gian mỗi nhóm một màu | `DISPLAY.tvMau` (admin › Cỡ hiển thị), `A.applyTvMau` ở `util.js`, câu nào màu nào: cuối `app.css` (`--oc`); kiểm `scripts/mau-menu-test.js`; docs/10 mục 77. Thẻ lộ trình cạnh câu hỏi của khách: `TheLoTrinh` ở `HoiLoTrinh.tsx`, `.lt-the`, mục 78 |
| Hộp chương trình từng tốc độ (mở từ `#/tu-van`, `#/chon-lo-trinh`, trang chặng) | `src/js/toc-do.js` | docs/02 "Mỗi tốc độ một chương trình riêng"; nhập ở `src/admin/studio.js` (`curTable`, `curCard`, `curParse`); web `data-cur` trong `site.js` |
| Trang khóa: mọi chặng của một kỳ thi, `#/khoa-hoc/<mã chặng>` hoặc `#/khoa-hoc/<kỳ thi>` | `A.views.course`, `A.examStages`, `A.examCur`; đầu trang `DauCaKhoa` (chưa mua, hết hạn), `DauDangHoc` (còn hạn) | React `next/man/khoa-hoc/MotKhoa.tsx`, `bai.tsx`; phần tính `views/khoa.js` |
| `#/khoa-hoc` | `A.views.courses` (tab Đã sở hữu + Theo mục tiêu, danh sách gọn `HangKhoa`; sơ đồ lộ trình A/D/E đã bỏ 22/12/2026), biểu đồ cột từng chặng `DanhSachChang` ở chân tab Theo mục tiêu, thẻ `TheKhoa`, chi tiết `ChiTietChang`, giá trên thẻ `A.planPrice` | React `next/man/khoa-hoc/KhoaHoc.tsx`, `the.tsx`; giá `views/pages.js` |
| Phần chưa đăng nhập (thiết kế lại 22/12/2026, hướng Tư vấn từng bước; màn mở đầu `MoDauKhach` có thẻ Tính toán lộ trình, bé to, khung máy, làm lại 30/12/2026 theo mẫu anh gửi, docs/10 mục 46, 75; hình ảnh "sân khấu sản phẩm" docs/10 mục 49; ảnh thu nhỏ trong khung điện thoại docs/10 mục 55, chụp bằng `scripts/anh-khach.js`): Tư vấn lộ trình 5 câu mỗi màn một câu (cột phải chỉ có thẻ lộ trình, không clip từ 30/12/2026; tốc độ học chọn ở kết quả bằng 3 thẻ, `next/man/tu-van/`) + bài kiểm tra 10 câu tại chỗ, kết quả, Trải nghiệm `#/hoc-thu`, Học phí `#/khoa-hoc`, thẻ lộ trình sau đăng nhập, Zalo kèm tóm tắt `A.zaloAsk` | React `next/man/khach/`; phần tính `src/js/views/guest.js` (`A.views.guestFind`, `A.views.tryHub`, `A.views.guestFee`, `A.gfStartTest`; Bản học thử: màn chọn `src/js/hoc-thu-chon.js`, dữ liệu `src/js/hoc-thu-mau.js`, thanh học thử ở `next/man/nen/Khung.tsx`, màn bài đang khóa `next/man/bai-hoc/ChuaMo.tsx`, tài khoản `thu` trong `src/js/auth.js`, mốc bài học trong `A.sessionOpen` pages.js), khung khách `.g-top`/`GNAV` + điều hướng khách trong `src/js/app.js`, ảnh app thật `assets/gioi-thieu/`, biểu đồ chặng ở Học thử, Học phí `next/man/khach/BieuDoChang.tsx`, màu theo trình độ `next/man/nen/mau-chang.ts` (chung với biểu đồ cột ở trang Khóa học), kiểm `scripts/bieu-do-chang-test.js` (Học thử, Học phí), bé mặc định `DISPLAY.defBuddy` (`buddy.js`), clip app thật `A.stageOf` (cảnh cận quay từ app bằng `scripts/clip-khach.js`, nằm ở `assets/gioi-thieu/vd/`; bé nói theo cảnh `SAY`/`gxSay_*`), CSS `gx-` cuối `app.css`, chữ `gf* gx* gt* gNav* zs*` | docs/02 mục "Phần chưa đăng nhập"; ảnh 3 hướng `/mnt/project-files/khach-thiet-ke-lai/` |
| Trang một chặng của khách (`/khoa-hoc/<chặng>`), lối thoát khi khách làm bài; một màn một khung (docs/10 mục 93) | `A.loiRaBai`, `vaoThu`, đường dẫn trong `src/js/app.js` | React `next/man/khach/ChangKhach.tsx` (view `guestChang`); kiểm `scripts/khung-khach-test.js` | docs/02 "Trang một chặng cho khách" |
| Trang chủ khách | `A.guestExam`, `A.trialCourse`; câu trả lời chung với trang chọn lộ trình: `A.goalState` (`views/goal.js`) | React `next/man/khach/TrangKhach.tsx`; khung máy, bé `chung.tsx` (`DienThoai`, `SanKhau`); kiểu `.gx-open`, `.gx-stto` ở `app.css`; phần tính `views/guest.js`; kiểm `CHI=mo-dau mot-khung-test.js` |
| Khung làm thử module (Học thử của khách, Trang chủ người đang học) | `A.gTryMini`, `A.gModCard`, `A.gModsSection` | `views/gtry.js` |
| `#/gio-hang`, `#/thanh-toan[/<mã>]`, `#/thanh-toan/don-hang/<mã>` | `cart`, `checkout`, `order` | React `next/man/mua/`; tính tiền, đơn hàng `views/checkout.js` |
| Hộp Mua thêm, gia hạn | `A.showShop`, `A.showRenew` | `account.js`: ba tab Gói app, Mentor, Giáo viên 1-1; mở thẳng phần theo buổi bằng `A.showShop('kem1', mã mục)` hoặc nút `data-k1mo` |
| Tính tiền đơn hàng, mã giới thiệu | `A.orderCalc`, `A.findPromo` | `views/checkout.js` |

## Dữ liệu

| Dữ liệu | File |
|---|---|
| `A.GOAL`: câu hỏi, thang trình độ, đầu ra, cách tính giờ, 3 tốc độ học (`paceOptions`, `paceNeed`; docs/02 mục 23/12/2026), lớp + học phí Cấp tốc, khả năng đạt, addon, bài kiểm tra đầu vào (admin › Bán hàng › Trang chọn lộ trình) | `data/goal.js` |
| `A.COURSES`, `A.MAIN_COURSE` (= `vstep-b1ft`, chặng A2 lên B1 tốc độ Nhanh), `VSTEP_FORMAT`, `APTIS_FORMAT` | `courses.js` |
| Lộ trình bài học `A.SYLLABUS`, lộ trình khóa `A.PATHS`, thứ tự kỳ thi `A.COURSE_MAP.examOrder` (`A.examList()`); khóa đi nhanh = trường `altOf`, cách học `way`, ảnh nhỏ `thumb` / `A.courseThumb` ở courses.js | `roadmap.js`, `syllabus-aptis.js` |
| Gói, giá, Early bird, mã giới thiệu, Mentor | KHÔNG ở `data/`: `src/js/account.js` |
| **Chính sách khóa học** (tên khóa, bài học, thời lượng, học liệu, đầu vào, đầu ra, kiểm tra, điều kiện lên khóa, giá, thời hạn, Mentor): nguồn chuẩn, mọi nơi hiện, bản cũ / bản mới, bảng đối chiếu với Sheet sale | `docs/chinh-sach-khoa-hoc.md` |

| File | Việc |
|---|---|
| `account.js` | Khóa đã mua, thời hạn, `A.APP_PLANS` (gói Khóa lẻ / Trọn bộ, giá), `A.EARLY` (Early bird; bán theo tháng: `moPct` % giảm gói tháng), `A.PROMOS` (mã giới thiệu), `A.UPSELL`, `A.MENTOR` (chỉ còn gói chấm bài) |
| `data/ban.js`, `ban.js` | `A.MENTOR_UNITS` (giá theo ngày `day`, theo tháng `month`: `table` ghi giá từng số lượng, ô trống mới tính theo `price`, `step`, `maxOff`; `week` đã tắt, gói cũ vẫn dùng tới hết hạn; `tam` = giá tạm), `A.TUTOR` (theo buổi: `gia` bảng giá theo mốc, `goi` 8 mục buổi học dùng được cho, `co`, `khong`, `gap` khối Cách gặp Mentor, `thu` 4 gói thử đang tắt), `A.CAMPS` (chiến dịch); tìm gói Mentor theo mã `md:3` (3 ngày), `mm:1` (1 tháng), `mw:2` (tuần, gói cũ): `A.mentorPk`, mã cũ `mt5`, `mu3`... tự đổi (`A.mentorId`) |

Module: học viên thật đang tạm mở hết (30/12/2026), anh báo giá thì khóa lại; giá điền ở admin › Bảng giá › Module (`A.modGia`), cửa hỏi quyền là `A.modCo` (`views/modules.js`), bản học thử đã dùng cửa này. Được tư vấn trước `A.CONSULT`, thanh toán `A.PAYMENT`: `data/settings.js`.

**Mã giới thiệu lúc tạo tài khoản** (ITTs, 31/12/2026) khác `PROMOS` (mã giảm ở thanh toán): máy chủ tự cấp gói, `ma.gs`, docs/luong/nen-chung.md.

**Cấp, thu hồi gói ngoài app:** admin › Học viên, `src/admin/hoc-vien.js` (`cap`, `thu`), máy chủ `tk.gs` act `cap` (`xem=1` chỉ xem, `huy=<id>` rút lại, `thu=app` hoặc `mentor` thu hồi; app đóng gói ở `js/thu-hoi.js`), app nhận ở `dong-bo.js` `nhanCap`, mở khóa ở `afi.js` `A.afi.moCap`. Mỗi lần cấp có mã riêng, mã đã nhận nằm ở `store.caps`: không bao giờ cộng hai lần. Kiểm: `tk-test.js`.

## Dữ liệu học viên đã có, dùng lại

- Mục tiêu theo từng kỳ thi: đọc `A.targetField(kỳ thi)`, ghi qua `toProfile` (`views/goal.js`, chỉ ghi câu học viên bấm) hoặc `A.setProfile` (`views/pages.js`), lưu ở `profile.goals`; ngày thi mỗi kỳ một ngày: đọc `A.examDateOf(kỳ thi)`, ghi `A.setExamDate(kỳ thi, ngày)` (`profile.examDate` là ngày của kỳ đang học, `examOf` ghi kỳ nào, `examDates` giữ các kỳ khác, `A.examDateDoi` đổi khi học sang kỳ khác); ô nhập ở Hồ sơ, Lộ trình là `next/man/nen/DongKyThi.tsx`, mỗi kỳ thi một dòng; giờ học mỗi ngày `plan.mins` (`views/plan.js`). Không đọc thẳng `profile.target`, không tạo bộ thứ hai. Kiểm: `scripts/muc-tieu-test.js`.
- `NhaTienTri` (`next/man/lo-trinh/manh.tsx`; số tính ở `A.loTrinh.tienTri`, `plan.js`) là tỷ lệ đậu theo điểm đề VSTEP đã làm. "Khả năng đạt" ở Tư vấn: đúng mục tiêu đang học thì lấy đúng số này (`A.oddsMine`), khách và mục tiêu khác theo `GOAL.odds`. Kịp hay chưa kịp: `A.goalStudy`, `A.goalWks`, `A.goalFit`, `A.goalMine` (docs/02 mục cuối).

## Thời hạn khóa đang mở dần

Mặc định hạn tính từ ngày mua. Kỳ thi ghi trong `A.RULES.termOpenEx` (admin › Quy tắc học, mặc định trống: đủ bài mới bán) thì hạn tính từ ngày khóa mở đủ bài: `COURSES[].openDate` (admin › Khóa học, ô Ngày mở đủ bài; trống = chưa đủ). Trọn bộ tính từ khóa mở sau cùng của lộ trình. Hàm ở `account.js`: `A.termInfo` (ngày bắt đầu tính), `A.endTx` (chữ hạn dùng), `A.termNote(kỳ thi)` (câu "hạn tính từ..."). Chữ hiện hạn luôn đi qua `A.endTx`, không viết `A.fmtDate(x.end)` cho khóa. Kiểm: `node scripts/term-test.js` (cần cổng 8765). Trọn bộ đã mua chỉ xét các khóa có trong đơn đó (thêm khóa vào lộ trình không làm bộ cũ sống lại); nâng cấp từ khóa lẻ đang chờ so từ cùng mốc bắt đầu; `x.wait` thì không nhắc sắp hết hạn; suất bị thu hồi (0 tháng) là hết hạn. Kiểm: `node scripts/term-test.js`.

## Giá

**Giá riêng theo kỳ thi (22/12/2026):** mỗi gói trong `A.APP_PLANS` có thể có `priceBy: { TOEIC: 790000 }`; kỳ thi không ghi thì theo `price`. Luôn lấy gói qua `A.coursePlans(exam)`, `A.bundlePlans(exam)`, `A.planOf(id, exam)`, `A.planFor(P, exam)`, không đọc thẳng `A.APP_PLANS[i].price`; gói trả về là bản sao nên so bằng `id`. `A.bundleQuote(P, exam)` tự đổi sang giá của kỳ thi. Early bird của kỳ thi có giá riêng: giảm cùng số tiền. Bên web: `sync-from-app.js` + `render.js` phải đọc `priceBy`.

Giá mua mới, nâng cấp trả chênh lệch, gia hạn đều tính trong `account.js` + `checkout.js`; không viết tay số tiền ở chữ. Sửa số ở admin › Bán hàng › Bảng giá. Web lấy giá theo: đổi xong phải đồng bộ web (`luong/lien-ket-web.md`).

## Điểm chạm bán hàng (đổi cách bán thì đi hết bảng này)

Lập 22/12/2026 sau lần sót popup Mua thêm còn nút 1/3/6/12 tháng. Đổi giá, gói, cách chọn số tháng, tên gọi, Early bird hay nút tư vấn: mở từng dòng, sửa, chụp ảnh máy tính + điện thoại. Smoke-test có bài "điểm chạm bán hàng" chặn kiểu cũ (xem cuối bảng).

| # | Điểm chạm | File, hàm | Bán theo tháng phải là |
|---|---|---|---|
| 1 | Trang chọn lộ trình `#/chon-lo-trinh`, tab Tư vấn đạt mục tiêu | `next/man/tu-van/BoTuVan.tsx` (câu hỏi), `khung.tsx` (thẻ, giá, nút chính), kết quả khách `khach/KetQuaKhach.tsx`; phải vừa một khung hình: `mot-khung-test.js` | thanh trượt số tháng `ThanhKeo` / `A.glSlider('months')`, giá có Early bird |
| 2 | Tính gói, giá | `goal-calc.js` `plansFor`, `A.goalMonthPrice`; `account.js` `A.monthPlan` | mo:1..mMax; Early bird qua `A.earlyBundle` | Bài kiểm tra trình độ: chọn đề `A.goalTestSets`, xếp bậc `A.goalTestLevel`, chung cho hai màn của app và popup trên web (22/12/2026). Web chuyển khách sang app kèm câu đã trả lời: `?ky=&dau=&nen=&tuan=&gio=` (cuối `guest.js`) |
| 3 | Popup Mua thêm, tab Gói app | `account.js` `A.showShop` → `moPick` | thanh trượt `A.glSlider('shm')` 1..mMax + giá mỗi tháng, câu `A.moFit` (vừa / thiếu / dư so với lộ trình); không % tiết kiệm (docs/10 mục 46) |
| 4 | Popup Mua thêm, tab Mentor | `account.js` `A.showShop` (`A.mentorSeg`, `A.mentorSlider`, `A.MENTOR`) | Mentor chọn cách mua rồi kéo số lượng; không nhắc Trọn bộ / Khóa lẻ |
| 4a | Nút Xem Mentor và Giáo viên 1-1 ở Tư vấn (app không còn cho chọn Mentor trong Tư vấn từ 30/12/2026; web còn ô chọn tới khi anh duyệt bản mới) | app `next/man/tu-van/khung.tsx` (`DanNguoiDay`), web `assets/js/site.js` | khách tới hai thẻ dẫn ở Học phí (lời khuyên chỉ nói Giáo viên thì mở thẳng `#/giao-vien-1-1`), người đã đăng nhập mở Mua thêm đúng tab; giá ở Tư vấn chỉ là giá app |
| 4b | Nút chữ i giải thích gói mua thêm: Thanh toán mục Mentor và chấm bài, web form Tư vấn lộ trình | `dialog.js` `A.addonTips`, `A.addonTipBtn(kỳ thi)`, `A.showAddonTips`; chữ `GOAL.addons[].tips / tipT`, `GOAL.text.tip*`; giờ Mentor `A.mentorHours` (`account.js`) | đổi quyền lợi gói Mentor, gói chấm bài thì sửa `tips`; web lấy theo khi đồng bộ |
| 4c | Dòng chiến dịch dưới mọi thanh số tháng, dải báo, giá gạch | `ban.js` `A.campLine`, `A.campBanner`, `A.campWas` | giá gạch là giá thường thật của đúng số tháng, có ngày kết thúc; đang chọn số tháng mà mốc dài hơn thấp tiền hơn thì có nút Chọn mốc |
| 4d | Số tháng app gợi ý khi có chiến dịch | `goal-calc.js` `R.sugMonths` (gợi ý mua), `R.needMonths` (lộ trình cần), `ban.js` `A.moSug` | mốc dài hơn mà rẻ hơn thì đặt sẵn mốc đó và nói lý do (`campNeed`) ở form, màn khách, Mua thêm, Thanh toán, web; học viên vẫn kéo được số tháng khác; ngày thường hai số bằng nhau |
| 4e | Lộ trình sát mốc tháng (9 tuần → 2 tháng) | `goal-calc.js` `A.moNeedDays`, `A.moTight`, `R.needMin`; `account.js` `A.moFit`; `goal-left.js` | số ngày thật, bớt nhiều nhất `GOAL.moRestCut` ngày nghỉ, một câu vì sao đủ; kiểm `sat-thang-test.js` |
| 4e | Mentor và Giáo viên 1-1: hai trang riêng của khách `#/hoc-cung-mentor`, `#/giao-vien-1-1` (anh 30/12/2026; `next/man/khach/NguoiDay.tsx`, chữ `nd*`, bật tắt `A.nguoiKy`; trang Giáo viên 1-1 có phần giới thiệu đứng trước thẻ giá: `next/man/khach/GioiThieuGv.tsx`, chữ `A.TUTOR.gioi`), Học phí chỉ còn hai thẻ dẫn (`DanHaiTrang`); tab Mentor và tab Giáo viên 1-1 ở Mua thêm | `next/man/nen/kem1.tsx` `KhoiNguoiDay`, `account.js` (tab), khung `A.k1Html` ở `goal-calc.js` | mục quan tâm chọn được nhiều (`A.k1Bam`, `S.goi`), biểu tượng `icon` của từng mục (`A.k1Icon`); nút là nhắn tư vấn viên, không thanh toán trong app; `kem1-test.js` |
| 4g | Gói thử theo buổi, đang tắt hết từ 30/12/2026: sau bài kiểm tra trình độ, kết quả thi thử có Nói, Sổ câu sai | `A.k1ThuO(chỗ, kỳ thi, mục tiêu)` ở `ban.js`; `thi-thu/`, `SoCauSai.tsx` | mục tiêu B2 không mời gói do Mentor dạy |
| 4e | Câu gói gồm gì ("Học được mọi đầu ra VSTEP và APTIS... TOEIC mua riêng.") | `A.packNote`: Học phí khách, khung số tháng của khách, thanh toán | mọi nơi bán gói tháng đều có |
| 5 | Popup Mua thêm, lựa chọn Được tư vấn trước | `account.js` `cOpt`, `cForm`, `A.zaloGo` | khung tin viết sẵn (`A.zaloMsg`, docs/02 mục Tin nhắn gửi tư vấn viên) rồi mở Zalo |
| 6 | Trang thanh toán, bước chọn gói | `next/man/mua/ChonGoi.tsx`, `views/checkout.js` `A.checkout` (nhánh `/^mo:/`) | thanh trượt `ThanhKeo` (`cos`) + câu `A.moFit`; giá gạch chỉ khi Early bird |
| 7 | Tính tiền đơn | `views/checkout.js` `A.orderCalc` | mo: không trừ tiền khóa cũ; Early bird theo % |
| 8 | Giỏ hàng `#/gio-hang` (trống: khách thấy Tư vấn lộ trình, Xem học phí) | `next/man/mua/GioHang.tsx` | bán theo tháng không thêm vào giỏ (đi qua trang chọn lộ trình) |
| 9 | Trang Khóa học, thẻ mục tiêu (khối Tư vấn đạt mục tiêu mới trên cùng) | `next/man/khoa-hoc/the.tsx` `TheMucTieu` (Gia hạn thêm tháng → Mua thêm) | không còn thẻ gợi ý Trọn bộ |
| 10 | Trang một khóa | `next/man/khoa-hoc/MotKhoa.tsx` `heroKhoa` (giá, `cdGoal`, `cdMonthBtn`) | "Từ X mỗi tháng", lối sang Tư vấn đạt mục tiêu |
| 11 | Trang chủ khách, Học phí | `next/man/khach/TrangKhach.tsx`, `HocPhi.tsx` | chưa tư vấn: giá 1 tháng, học phí gồm gì, nút chính Tư vấn lộ trình, thanh trượt mở bằng Tự chọn số tháng; đã tư vấn: lựa chọn, thanh tháng, một dòng Tổng cộng, nút; Học phí gồm nằm dưới thẻ; điện thoại: Học phí gồm ở cuối thẻ, giá và nút chính bám đáy màn; nút Zalo phụ là `btn b-zalo` (docs/10 mục 47, 66 luật 9: thẻ giá nằm trọn một màn, đo bằng `can-doi-test.js the-gia`) |
| 13 | Dải Early bird | `account.js` `A.earlyBanner`, `A.early` | chữ `EARLY.textMo`, nút mở trang chọn lộ trình |
| 14 | Gợi ý nâng cấp | `account.js` `A.upsellFor`; thẻ `TheNangCap` ở `next/man/khoa-hoc/the.tsx` | tắt (null) |
| 15 | Mentor mua ở trang riêng | `next/man/hoi-mentor/The.tsx` | không nhắc Trọn bộ |
| 16 | Tài trợ thành viên | `next/man/tai-tro/`, `afi.js` (gói `mo:N`); dòng "voucher không áp dụng" và dòng nhắc chọn khóa (`A.afiNote`, `A.afiPickNote`) ở `goal.js`, `pages.js`, `checkout.js` | theo gói tháng; kỳ thi ngoài voucher giữ nguyên học phí |
| 17 | Admin | `src/admin/admin.js` nhóm Trang chọn lộ trình › Bán theo tháng, Early bird, Được tư vấn trước, Đơn chuyển khoản | ô mới đủ nhãn |
| 18 | Tour | `settings.js` `A.TOUR` (courses) | chữ theo tên mới |
| 19 | Web giới thiệu | repo web: `scripts/sync-from-app.js`, `render.js` (bảng giá, Early bird, nút Zalo) | đọc cùng ô của app |

**Màn dùng sau khi mua, cũng là điểm chạm (bổ sung 23/12/2026):** Trang chủ (thẻ tài khoản), Hồ sơ (thời hạn, Chi tiết từng gói đã mua, Lịch sử mua), thẻ khóa ở Khóa học, dải gói ở Hỏi Mentor (`A.mentorLimits`), trang một đơn, nhãn đầu hộp Mua thêm, màn chọn trong bản học thử (`hoc-thu-chon.js`) và dữ liệu mẫu, Tour quản trị, thư viện trợ lý, voucher. `node scripts/nhom-viec-test.js` mở hết các màn này theo 10 vai và soi chữ cũ; bảng nối các nhóm việc: đầu `docs/checklist-dong-bo.md`.

**Bài kiểm tự động** (`scripts/smoke-test.js`, "điểm chạm bán hàng"): khi bán theo tháng, mở trang Khóa học, trang chọn lộ trình (VSTEP, TOEIC), Trang chủ, popup Mua thêm (3 tab), trang thanh toán gói tháng; báo lỗi nếu chữ hiện ra còn "Trọn bộ", "Khóa lẻ", "Fast Track", "nhịp nhanh", "VSTEP B1 Cấp tốc" (tên khóa cũ; "Cấp tốc" là tên tốc độ thì được), hoặc chỗ chọn số tháng không có thanh trượt `.gl-range` mà còn nút chọn tháng kiểu cũ.

## Docs và test

- docs/02: mục 13, 14, 14b, 14c và các mục "Cách bán mới", "Early bird", "Trang Khóa học", "Giá tự đồng bộ", "Sửa theo audit vòng 4" (`grep -nE '^#{2,3} ' docs/02*`).
- docs/10 mục 31 (vẽ lộ trình), 32, 33 (đã mua thì đổi trạng thái), 34 (khách); `docs/chinh-sach-khoa-hoc.md`.
- `cover-test.js`, `cover-levels-test.js` (bìa khóa), `filter-jump-test.js`, `url-test.js`. Soát đủ loại học viên: khách, chưa mua, chỉ VSTEP, chỉ APTIS, chỉ TOEIC, nhiều kỳ thi, hết hạn.

**Chặng, gợi ý tối ưu (22/12/2026):** tên chặng hiện ở trang mục tiêu, tóm tắt Zalo do `stg/stgs` trong `views/goal.js` dựng ("X → Y" từ `COURSE_INFO[id].from/to`); chặng đầu lấy mức đầu vào ở cột 3 của `GOAL.ladders` (`R.nowFrom` từ `goal-calc.js`). Nút "Theo gợi ý tối ưu" / "Hoàn tác": `data-gbest`, `data-gundo` trong `views/goal.js` (giữ `S.undo`), chữ ở `GOAL.text.optBtn/optOn/optUndo`.
