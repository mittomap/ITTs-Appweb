# Luồng trang quản trị app

> Luồng của repo [app]. Bảng chọn luồng, file dùng chung, quy ước giữa các luồng: `docs/00-so-do-tri-thuc.md`. Đổi file, hàm chính của luồng thì sửa file này cùng lần đẩy.

Trang `/admin`, trình soạn nội dung, nháp và xuất bản. **Không phải** Quản trị web (repo web).

> Bán hàng › Chiến dịch ưu đãi (`CAMPS`, route `chien-dich`, có bảng xem trước giá), Mentor 1-1, Giáo viên 1-1 (`TUTOR`, route `hoc-1-1`: bảng giá theo mốc buổi, 8 mục, Bao gồm, Không bao gồm, Cách gặp Mentor, chữ trên khối), Giá Mentor (`MENTOR_UNITS`), Kỳ thi chung một học phí (`GOAL.mPacks`): `docs/luong/ban-khoa.md` đợt 3.
> Quản lý tài trợ (`src/admin/tai-tro.js`, `next/man/quan-tri/tai-tro.tsx`): `docs/luong/afi.md`.

## File

| File | Việc |
|---|---|
| `scripts/khung.js` | Khung `admin.html` của bản tĩnh; bản thật: `next/app/(quan-tri)/admin/page.tsx` |
| `src/admin/admin.js` | Menu `SECTIONS`, dữ liệu, nút bấm, chọn trang (`render`) của mọi trang quản trị, cả Cổng Mentor |
| `next/man/quan-tri/*.tsx` | **Phần vẽ** của các trang đó, viết bằng React: file nào, luật gì ở `next-postgres.md` mục Màn quản trị. Gói thành `src/admin/man-qt.js` (sinh ra) |
| `src/admin/cua.js` | Cửa vào: ai mở được mục nào, hỏi mật khẩu một lần (xem dưới) |
| `src/admin/kho.js` | Chỉ ở bản Next.js: Kho bài tập, chọn mục để xuất bản, hộp hỏi khi hai người sửa trùng. Bài nằm trong PostgreSQL: `next-postgres.md` mục Kho bài |
| `src/admin/do-luong-qt.js` | Cài đặt › Đo lường quảng cáo: docs/luong/nen-chung.md mục cuối |
| `src/admin/mo-ban.js` | Tổng quan › Sẵn sàng mở bán: công tắc Đang bán thật (`RULES.selling`, đọc bằng `A.selling()`), công tắc Hiện trên Google và tiêu đề, mô tả trên Google của từng trang (`RULES.googleOn`, `RULES.seo`; bản chính đọc lúc xuất bản, docs/luong/lien-ket-web.md), danh sách tự kiểm. Bật rồi thì đăng nhập quản trị bằng tài khoản quản trị (`A.auth.adminSafe`) |
| `src/admin/studio.js`, `studio.css` | Trình soạn `#/soan/...` |
| `src/admin/qt-them.js` | Form soạn 8 dạng câu thêm (`A.qxStudio`), nối vào `studio.js` qua biến `QXS`, nạp trước `studio.js` |
| `src/admin/import-parse.js` | Tách Word, Excel, văn bản khi dán nhanh |
| `src/admin/admin.css` | Kiểu trang quản trị; **web chép file này**. Giãn cách menu đọc `--nav-*` của `app.css`, web không nạp file đó nên dùng số dự phòng ghi sau dấu phẩy (docs/10 mục 88) |
| `src/admin/guard.js`, `flag.js`, `flag-standalone.js` | Chống trang trắng; cờ chế độ (bản thường, bản artifact) |
| `content.js` | Áp nội dung admin (bản xuất bản + nháp); danh sách khóa dữ liệu admin sửa được (`KEYS`) |
| `adminmode.js`, `liveedit.js`, `pv.js` | Nút Quản trị trên app, dải "Đang xem bản nháp", Sửa trực tiếp chữ/ảnh (`A.UI_EDITS`), liên kết hai chiều app ↔ trình soạn |

- Học viên phản ánh: `rpAll`, `rpLoad`, `rpSet`, `rpPin` trong `src/admin/admin.js`; máy chủ `scripts/apps-script/hoi.gs` (`rpRoute`); học viên gửi ở `src/js/report.js`. Học viên chọn câu nhỏ (`nq`), trình soạn tô đúng câu (`A.rpMark`), trạng thái `pub` là chờ xuất bản.
- Học viên (mục riêng ở menu; danh sách, lộ trình, tiến độ, cấp, thu hồi, mật khẩu tạm, tạm khóa): `src/admin/hoc-vien.js` (gọi máy chủ, hộp thoại, tính gói `tinh`, lộ trình `loTrinh`), giao diện chỉ ở `next/man/quan-tri/hoc-vien.tsx`; máy chủ `tk.gs` (`tkDoc`, `tkXem`, act `cap`, `khoa`, `reset`) và `next/lib/may-chu/hoc-vien.ts`. Link vào có số: `#sdt=` đọc ở `src/js/duong-dan.js`. Kiểm: `hoc-vien-test.js`.
- Mã giới thiệu lúc tạo tài khoản (thẻ Mã giới thiệu của mục Quản lý tài trợ, `#/tai-tro-gioi-thieu`): `src/admin/ma-gioi-thieu.js` (máy chủ, hộp thoại, dùng chung `send`, `hop`, `o` của `A.hvQt`), giao diện `next/man/quan-tri/ma-gioi-thieu.tsx`; máy chủ `ma.gs`, `next/lib/may-chu/ma-gioi-thieu.ts`. Luật: docs/luong/nen-chung.md. Kiểm: `ma-gioi-thieu-test.js`.
- Đơn hủy cần hoàn: `due`, `offDlg` trong `orders.js`; đếm ở Tổng quan qua `A.ordAdmin.refunds()` (`TODO.refund` trong `admin.js`).
- Tên khóa hiện cho nhân sự: `courseName` (`admin.js`, `studio.js`) gọi `A.courseName`; tên mục nháp: `drName`.
- **Cửa vào (anh, 01/01/2027: "chỉ cần 1 logic đăng nhập, lưu mật khẩu và phân quyền trong account"):** một form cho mọi người (`admLogin` trong `khung.tsx`), tên đăng nhập là số điện thoại của tài khoản, hoặc `admin` (dòng dưới). Mật khẩu ở `accounts` (tab "Tai khoan"), chức danh ở `employees` nối 1 - 1 (tab "Nhan vien"). Khóa phiên `nv1...` nằm ở `itts-mq-key`, hỏi một lần; bên trong không trang nào hỏi hay mời đăng nhập lại (anh 31/12/2026). Luật nằm trọn ở `src/admin/cua.js`: `KHOA` là các mục có dữ liệu học viên, `dung(id)` là lúc phải ra cửa.
  - **Tài khoản `admin` có sẵn** (anh, 03/01/2027: "chỉ cần username, mật khẩu: admin là truy cập được full tính năng, sau này sẽ phân quyền trên từng role của tài khoản"; thay form tạo Giám đốc đầu tiên, mã cài đặt và lối dùng chung chỉ soạn nội dung): một tài khoản thật, chức danh Giám đốc, mật khẩu ban đầu `admin`. Máy chủ tự tạo một lần lúc có người đăng nhập đúng cặp đó mà chưa có tài khoản này (`nvTaoQt` ở `nv.gs`, `taoQt` ở `nhan-vien.ts`), từ đó không lần nào đặt lại, kể cả khi đồng bộ hay khóa. Cột số đăng nhập chỉ nhận số điện thoại nên app và máy chủ giữ tên `admin` bằng số giữ chỗ `0000000000` (`QT`, `NV_QT`, `A.auth.QT`); số này không tạo được tài khoản học viên.
  - **Đổi mật khẩu của mình:** nút Đổi mật khẩu ở cuối menu trang quản trị. Mentor chỉ vào Cổng Mentor thì chưa có nút này, quên hay muốn đổi thì người quản lý bấm Cấp mật khẩu; action `mentor_nv_doimk` (mật khẩu đang dùng, mật khẩu mới). Máy khác đang mở tài khoản đó tự thoát. Còn mật khẩu có sẵn thì Tổng quan và Sẵn sàng mở bán nhắc đổi (`md`). Quên mật khẩu admin: Giám đốc khác bấm Cấp mật khẩu ở trang Nhân viên, không có ai thì docs/03 mục Mã cài đặt.
  - **Không hỏi máy chủ** (`A.auth.mau`): chỉ bản xem nhanh trên claude.ai và máy chạy bài kiểm, vào để soạn nội dung, menu bỏ các mục `KHOA`.
  - **Cổng Mentor:** cùng kiểu form. Mã Mentor cũ vẫn vào được khi để trống tên đăng nhập, bỏ khi mọi Mentor đã có tài khoản.
  - Trang mới cần dữ liệu học viên: thêm mã trang vào `KHOA`, đừng thêm ô mật khẩu, nút Đăng nhập lại. Kiểm: `cua-qt-test.js`, `nhan-vien-test.js`, `nhan-vien-ui-test.js`.

## Cách làm

- Menu: hằng `SECTIONS` trong `admin.js` (11 nhóm, nhóm cuối là Cổng Mentor; đếm lại bằng `grep -o "{ g: '" src/admin/admin.js`). Danh sách nhóm và trang: docs/02 mục "Menu quản trị theo việc". Tên cũ → mới: `OLD_NAMES`.
- Thêm cài đặt mới sửa được: thêm giá trị mặc định ở file dữ liệu (thường `settings.js`), thêm khóa vào `KEYS` của `content.js` nếu là biến mới, thêm ô ở mục tương ứng trong `admin.js`. Nháp cũ thiếu khóa phải tự điền mặc định (smoke test mở nháp `scripts/fixtures/admin-draft-15-12.json`).
- **Biến dữ liệu mới, đủ các bước** (nháp cũ KHÔNG tự điền nếu thiếu bước 3): 1) giá trị mặc định ở `data/`; 2) `KEYS` trong `content.js`; 3) `FILL0` và nhánh điền ô thiếu trong `A.contentFill` (chỉ `COURSES`, `COURSE_INFO`, `SYLLABUS` ở `FILLP` tự thêm khóa mới); 4) `SHAPE` nếu dữ liệu sai hình dạng làm trắng trang; 5) `SECTIONS` (`keys`) và `KEY_NAME` trong `admin.js`; 6) `A.KEY_LABEL` trong `liveedit.js`. Thêm ô vào object có sẵn thì vẫn kiểm bước 3 (object đó có trong dòng điền ô thiếu chưa).
- Trình soạn buổi / đề / câu: `studio.js` (`#/soan/khoa-hoc/<mã>`...). Dán nhanh từ Word/Excel: `import-parse.js`; nhập file lớn: `scripts/import-content.js` + docs/05 (skill `itts-import-noi-dung`).
- Cổng Mentor: cùng `admin.js`, dữ liệu và nút bấm ở `next/man/mentor/dieu-hanh/` (`hoi-mentor.md`), chế độ Mentor bật bằng `flag-mentor.js`. Máy chủ chạy thử: `scripts/apps-script/mentor.gs`.
- Tiền tố class: trang quản trị + Cổng Mentor (`admin.css`) `qtr-`; trình soạn (`studio.css`) `st-`; tour `tour-`, `tp-`; `qt-` là của dạng câu hỏi (`qt.js`). Bước tour chỉ vào phần tử admin thì dùng selector `qtr-` (`A.fixSel` đổi selector cũ `ad-`). Không dùng `ad-`.

## Nhân viên, chức danh, chờ duyệt (31/12/2026)

Anh yêu cầu tạo nhân viên theo vai trò, có Giám đốc, có leader; giảm giá và tài trợ leader soạn phải chờ duyệt. Quyền chi tiết ở bảng dưới do Claude đề xuất, anh đã xem.

- **Máy chủ:** `scripts/apps-script/nv.gs` (tab Sheet "Nhan vien", "Cho duyet") và `next/lib/may-chu/nhan-vien.ts` (bảng `employees`, `sponsor_members`, `sponsor_groups`, `students`, `policy_requests`), cùng câu trả lời. Action `mentor_nv_...`: `vao` (đăng nhập), `toi`, `ds`, `luu`, `khoa`, `mk` (cấp mật khẩu), `sale`, `chia` (giao học viên), `gui`, `cho`, `rut`, `duyet`, `doimk` (tự đổi mật khẩu).
- **Cửa quyền:** `nvCua` / `cuaNhanVien` chạy trước mọi lượt gọi. Nhân viên đăng nhập bằng số điện thoại và mật khẩu, nhận khóa phiên `nv1...` 30 ngày, gửi ở đúng trường `key` như khóa máy chủ. Chức danh đọc lại ở từng lượt gọi, nên khóa hay đổi chức danh là có hiệu lực ngay. Việc chưa khai ở `NV_VIEC` / `VIEC` thì ngoài Giám đốc, Admin không ai làm được: **thêm action mới cho nhân viên dùng thì khai ở cả hai bảng đó**. Không đủ quyền trả lỗi `quyen`.
- **Mã cài đặt** (`MENTOR_KEY`) là khóa nội bộ của máy chủ (ký khóa phiên, GitHub và máy chủ gọi nhau), không phải mật khẩu của ai. Không form nào hỏi nó (anh bỏ 03/01/2027). Đổi nó thì mọi người phải đăng nhập lại.
- **Ở Cổng Mentor** (gửi kèm `cong=1`) nhân viên có nối tên Mentor thì làm việc như Mentor đó.

| Chức danh | Làm được | Không làm được, không thấy |
|---|---|---|
| Giám đốc | Mọi việc của Admin; duyệt chính sách; tạo, sửa, khóa Admin và Leader | |
| Admin | Mọi trang; cấp, thu hồi gói; xác nhận tiền; duyệt thay khi Giám đốc vắng; tạo, khóa nhân viên thường | Tạo, sửa, khóa Giám đốc, Admin, Leader |
| Leader tư vấn | Việc của Sale; thấy học viên cả nhóm và người chưa ai phụ trách; giao học viên cho Sale trong nhóm; soạn giảm giá (`CAMPS`, `EARLY`, `PROMOS`), đợt và suất tài trợ, chờ duyệt | Tự duyệt; tiền; người nhận mã, số của trưởng nhóm |
| Sale | Học viên mình phụ trách (có số điện thoại), hồ sơ đăng ký thi của họ | Tiền, cấp gói, học viên của người khác |
| Leader tài trợ | Trường, câu lạc bộ, trưởng nhóm: làm ngay. Đợt, số suất, kỳ thi, gói: chờ duyệt | Tiền, giá bán |
| Trưởng nhóm | Trang riêng bằng mã như cũ (`afi.md`), không vào trang quản trị | |
| Leader Mentor | Hàng chờ, phòng, ca trực của Mentor đang có; bài đã chấm; phản ánh | Thêm, bỏ Mentor, đặt mã Cổng Mentor; số điện thoại; tiền |
| Giáo viên | Chấm bài; vào Cổng Mentor nếu đã nối tên Mentor | Số điện thoại, tiền |
| Mentor | Cổng Mentor | Trang quản trị |
| Leader Marketing | Xem mã giới thiệu, đo lường quảng cáo; soạn chiến dịch ưu đãi (`CAMPS`), chờ duyệt | Tạo, sửa mã giới thiệu (mã mở gói miễn phí); tên, số điện thoại học viên |
| Marketing | Xem mã giới thiệu, số lượt dùng | Sửa mã, ai đã dùng |

- **Giao diện:** `src/admin/nhan-vien.js` (`A.nvQt`: chức danh đang vào `vt()`, bị giới hạn trang `han()`, mở được trang `duoc(id)`, bảng `TRANG`, `GIAM`; gọi máy chủ; cây nhân sự; gửi, duyệt) và màn vẽ `next/man/quan-tri/nhan-vien.tsx` (Nhân viên, Quyền từng chức danh, Chờ duyệt). Chữ mô tả từng chức danh: `src/js/data/nhan-su.js` (`NHAN_SU`, sửa ở thẻ Sửa mô tả, chỉ là chữ). **Đổi quyền thì sửa đủ bốn chỗ:** `NV_VIEC`, `VIEC`, `TRANG`, chữ ở `nhan-su.js`; thêm mục menu mới thì xem chức danh nào cần thấy rồi thêm id vào `TRANG`.
- **Nút trong trang dùng chung:** chức danh không làm được thì ẩn bằng `A.nvQt.han()` / `duoc(id)`, đừng để bấm rồi mới báo lỗi. Việc trang tự hỏi máy chủ ngầm (số đỏ, hàng chờ) cũng phải hỏi `duoc` trước.
- **Đăng nhập:** nhân viên gõ số điện thoại và mật khẩu ở ô đăng nhập trang quản trị; Mentor bị đưa sang Cổng Mentor, hoặc vào thẳng cổng bằng nút Vào bằng số điện thoại. Chức danh `mentor` bắt buộc nối tên trong lịch trực (lỗi `canmt`).
- **Yêu cầu tư vấn** chưa cho Sale, Leader tư vấn: trang này mới đọc được yêu cầu trên máy đang mở (docs/04).
- **Chờ duyệt:** chính sách cũ vẫn chạy tới khi được duyệt. Tài trợ: duyệt xong máy chủ chạy đúng lệnh đã soạn; thứ sắp đổi mà đã khác lúc soạn thì báo soạn lại (`LECH` ở `afi-luat.gs`). Giảm giá: bản PostgreSQL xuất bản luôn (`xb: 1`), bản Google Sheet chỉ ghi dấu (`xb: 0`), người duyệt xuất bản như thường. Không ai tự duyệt bản mình soạn vì Leader không có quyền duyệt.
- **Hồ sơ đăng ký thi** chia theo số điện thoại trong hồ sơ: số chưa có tài khoản thì Leader tư vấn, Admin, Giám đốc thấy.
- **Nghỉ việc:** khóa chứ không xóa. Tài khoản học của người đó vẫn dùng được như học viên; lúc đó mật khẩu lại cấp ở trang Học viên.
- **Chưa chặn dò mật khẩu nhân viên ở bản PostgreSQL** (chờ phương án chung của anh, docs/04). Bản Google Sheet: sai 10 lần thì số đó chờ 15 phút.
- **Kiểm:** `node scripts/nhan-vien-ui-test.js` (từng chức danh trên trình duyệt), `node scripts/nhan-vien-test.js` (ca chung `scripts/nhan-vien-ca.js`), `cd next && npm run kiem-api` chạy cùng các ca đó trên PostgreSQL rồi so từng câu trả lời.

## Thêm việc cho luồng khác

Mỗi luồng tự thêm mục admin của mình: một dòng trong `SECTIONS`, phần còn lại ở file riêng trong `src/admin/` nếu dài hơn vài ô (ghi vào `src/thu-tu-ma.json`, thêm vào danh sách đăng artifact docs/03 mục 5). Cổng Mentor tự có theo.

## Docs và test

- docs/02 mục "22. Trang quản trị" đến 25, "Menu quản trị theo việc", "Bố cục admin mới"; docs/03 mục 6, 12; docs/05.
- Tour quản trị `A.ADMIN_TOUR`, Hướng dẫn sử dụng `A.ADMIN_GUIDES` (`data/admin-tour.js`). Tour chỉ tự hiện một lần trên mỗi trình duyệt (`itts-admtour-state`, `tour.js`), kiểm bằng `huong-dan-mot-lan-test.js`. Đổi admin thì đăng artifact admin.

**Việc hay gặp** (`VIEC` trong `admin.js`): từ khóa của ô tìm trên thanh trên (gõ "quên mật khẩu", "sửa giá"... là ra đúng trang). Khối Đi nhanh tới ở Tổng quan đã bỏ (anh, 30/12/2026): lối đi là menu trái, trên điện thoại là nút menu; không thêm lại. Thêm việc mới thì thêm một dòng ở đó. **Hỏi lại khi giá lệch hơn 30%:** `giaLech`, chạy trong `save()`.

**Lịch sử thay đổi:** bản trước mỗi lần lưu nằm ở `itts-admin-snap` (localStorage, chỉ trên máy đó, tối đa 12 bản); nút Quay về bản trước là `backTo` trong `admin.js`.

**Ẩn, mở một kỳ thi:** Thông tin kỳ thi › công tắc ở dòng của kỳ thi. Tắt thì khách, học viên, bản học thử không thấy, trang quản trị vẫn soạn được như thường (`A.xemDu`, `A.examOff` ở `data/toeic.js`). `dot` là số máy dùng, không hiện thành ô. TOEIC đang tắt: docs/luong/hoc-toeic.md mục Ẩn, mở lại.
