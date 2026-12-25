# Luồng bản Next.js + PostgreSQL

> Luồng của repo [app]. Bảng chọn luồng: `docs/00-so-do-tri-thuc.md`. Đổi file, lệnh chính thì sửa file này cùng lần đẩy.

Thư mục `next/` là app học viên, trang quản trị, Cổng Mentor và máy chủ chạy trên **Next.js**, dữ liệu trong **PostgreSQL** (anh yêu cầu 24/12/2026). Thay cho GitHub Pages + Google Apps Script + Google Sheet khi anh quyết chuyển hẳn. **Chưa chạy trên mạng**: chưa có project Vercel và database cho app. Đội ngũ vẫn dùng bản cũ, hai bản cùng một mã giao diện.

## Đã đổi gì, chưa đổi gì

| Phần | Bản Next.js |
|---|---|
| Trang, tiêu đề, thẻ chia sẻ, màn mở đầu | Next.js dựng sẵn hơn 190 trang; địa chỉ như cũ |
| Màn hình (bài học, thi thử, admin...) | Đang viết lại bằng React từng nhóm (anh yêu cầu 24/12/2026), mã ở `next/man/`, xem mục **Màn React**. Màn chưa tới lượt vẫn là mã trong `src/` |
| Máy chủ (tài khoản, đơn, thi, bài nộp, Hỏi Mentor, trợ lý bé, phản ánh) | Viết lại bằng TypeScript, cùng cách hỏi đáp với `scripts/apps-script/*.gs` nên giao diện không phải đổi |
| Xuất bản nội dung | Bấm nút trong admin là lên ngay, có lịch sử, dùng lại bản cũ được (bản tĩnh: vẫn tải file, đẩy lên GitHub) |
| Yêu cầu tư vấn (`itts-consults`), nháp admin | Vẫn nằm trong trình duyệt như bản cũ, chưa lên máy chủ |

## File

| Đường dẫn | Việc |
|---|---|
| `next/man/` | Màn viết bằng React (TypeScript), dùng chung cho cả bản GitHub Pages |
| `next/pages/` | Trang app, admin, Cổng Mentor. `[[...duong]].tsx` = mọi trang học viên; `khac.tsx` = địa chỉ sâu (bài học, đơn hàng, voucher) |
| `next/app/` | API `/api/may-chu` (mọi action `mentor_...`), `/api/suc-khoe` (kiểm sống), `/content-data.js` (nội dung đã xuất bản), trang không tìm thấy |
| `next/lib/db.ts` | Kết nối, giao dịch có khóa theo tên |
| `next/lib/may-chu/` | `tai-khoan` ← `tk.gs`, `don` ← `order.gs`, `thi` ← `thi.gs`, `bai` ← `bai.gs`, `hoi` ← `hoi.gs`, `mentor` ← `mentor.gs`, `noi-dung` (xuất bản, mới), `nhap` (nhập từ Sheet), `index` (cửa vào) |
| `next/bang/*.sql` | Bảng. Đổi bảng thì **thêm file mới** `002_...sql`, không sửa file đã chạy |
| `next/khach/` | Hai đoạn chạy quanh `content.js`: đặt địa chỉ máy chủ là chính trang đang mở |
| `next/scripts/chuan-bi.mjs` | Đóng gói `src/` vào `next/public/` (sinh ra, không vào git). Đọc bản đã build của app, nên `./scripts/build.sh` chạy trước |
| `next/scripts/kiem-*.mjs`, `tao-bang.mjs`, `xuat-sheet.gs`, `nhap-sheet.mjs` | Bên dưới |

## Lệnh (trong `next/`, Node 22)

```bash
npm ci && cp .env.example .env.local     # điền URL_DATABASE, MENTOR_KEY, DATA_KEY
npm run tao-bang                         # tạo, nâng cấp bảng; chạy lại không sao
npm run dev                              # http://localhost:3100
npm run typecheck && npm run build && npm run start
TEST_DATABASE_URL=postgres://.../itts_test npm run kiem           # máy chủ mới trả lời giống .gs từng câu (XÓA dữ liệu trong đó; tên database phải kết thúc bằng _test)
TEST_DATABASE_URL=postgres://.../itts_test node scripts/kiem-nhap.mjs   # nhập từ Sheet
node scripts/kiem-that.mjs               # đi trên trình duyệt với Postgres thật: hai máy, admin, Mentor
node scripts/kiem-giao-dien.mjs &        # rồi ../scripts/kiem-nhanh.sh: bộ kiểm sẵn có của app, chạy trên bản Next
```

CI: việc *Bản Next.js* trong `ci.yml` (kiểm kiểu, đối chiếu máy chủ, nhập, build) hỏng thì ghi ✗ vào commit, **không chặn** bản GitHub Pages.

## Luật khi còn hai bản

- Sửa `scripts/apps-script/*.gs` thì sửa file tương ứng trong `next/lib/may-chu/` cùng lần đẩy. `npm run kiem` bắt được chỗ lệch.
- Sửa `src/` hay `next/man/` thì cả hai bản cùng có. Khác nhau giữa hai bản hỏi `window.ITTS_MAY_CHU`.
- Thêm file JS vào `dev.html`, `admin.html`: `chuan-bi.mjs` tự đọc danh sách, không phải khai thêm.
- **Không chạy Sheet và Postgres song song cho học viên thật**: hai bên không đồng bộ với nhau.

## Màn React (`next/man/`)

Một màn chỉ có một nguồn: chuyển xong thì xóa bản cũ trong `src/js/views/`. `next/scripts/goi-man.mjs` gói thành `src/js/react-nen.js` (React, 69 KB nén) , `src/js/man-react.js` (màn mở ngay sau khi đăng nhập và mảnh dùng chung, gói `react`) và `src/js/man-sau.js` (màn khác, gói `man`, chạy sau gói `react`); cả ba là file SINH RA, có vào git, tải ngầm sau trang đầu hoặc ngay khi mở màn cần tới, nên trang của khách không nặng thêm. Người đã đăng nhập mở Trang chủ, Khóa học thì `index.html` gọi gói này ngay từ đầu (`scripts/trang-goi.js`). `build.sh`, `npm run chuan-bi` tự gọi. Máy chưa cài npm trong `next/` vẫn dựng được app, chỉ khi sửa `next/man/` mới cần `cd next && npm ci`. Xung đột khi gộp main ở ba file này: lấy bản nào cũng được rồi chạy lại `build.sh`.

| File | Việc |
|---|---|
| `man/index.ts` | Màn mở ngay sau khi đăng nhập (Trang chủ, Khóa học, trang khóa, Lộ trình): chỉ giữ thứ thật cần, vì Trang chủ phải chờ gói này |
| `man/sau.ts` | Các màn khác; màn mới chuyển thêm vào đây |
| `man/nen/app.ts` | Kiểu của `window.App`: công thức, dữ liệu, tài khoản vẫn ở `src/js`, màn chỉ gọi |
| `man/nen/man.tsx` | `dangKy(tên, ...)` nối vào `A.views`; `useDuLieu` (vẽ lại khi dữ liệu chung đổi), `useChan` (hỏi trước khi rời bài dở), `useNghe` (nghe bấm, rời ô nhập trên cả màn, cho mảnh còn là chuỗi HTML), `useGiuCho` (bấm lọc mà trang không nhảy), `ChanLoi` (màn vẽ hỏng thì hiện `UI_TEXT.manLoi` và nút Thử lại) |
| `man/nen/html.tsx` | `<Html h={...}>`: mảnh chung còn trả chuỗi HTML (icon, bé, chia trang) thành phần tử React |
| `man/nen/chung.tsx` | Mảnh dùng chung: đầu trang, lời bé, khung dùng thử module... |
| `man/nen/Khung.tsx` | Khung app: menu trái, thanh trên, thanh dùng thử, thanh tab, chỗ đặt màn (`#view`, `#full`). `app.js` gọi `A.khung(ô, màn, địa chỉ, sang màn mới?)`; mục nào hiện trên menu tính ở `A.menuCua` (`app.js`). Gói React chưa tới thì `app.js` vẽ `khungCho`: menu bấm được, chưa có cụm nút bên phải |
| `man/nen/TheChan.tsx`, `KhongThay.tsx`, `man/bai-hoc/ChuaMo.tsx` | Thẻ mời đăng nhập, đề đang khóa; không tìm thấy; bài đang khóa, bài đang soạn |
| `man/tai-tro/*` | [afi] Trang nhập mã, nhận voucher |
| `man/so-tay/SoTay.tsx` | Sổ tay hướng dẫn |
| `man/module/*.tsx` | 7 màn Module khác |
| `man/thi/*.tsx` | Đăng ký thi: danh sách, một đăng ký, biểu mẫu 3 bước. Dữ liệu, ngày tuần, máy chủ ở `A.thi` (`src/js/views/examreg.js`, admin dùng chung) |
| `man/nen/duong.tsx` | Đường bài học: đường to, đường nhỏ, bậc thang. Khung thông tin bài vẫn ở `src/js/duong-buoi.js` |
| `man/lo-trinh/*.tsx` | Lộ trình, thẻ Lộ trình ở Trang chủ, Nhà tiên tri. Lịch, số phút: `A.loTrinh` (`src/js/views/plan.js`) |
| `man/trang-chu/TrangChu.tsx` | Trang chủ người đã đăng nhập (khách: `man/khach/TrangKhach.tsx`) |
| `man/khoa-hoc/*.tsx` | Khóa học, trang khóa, thẻ khóa (`the.tsx`), danh sách bài và chi tiết chặng (`bai.tsx`). Phần tính: `src/js/views/khoa.js`, `account.js`. Bộ câu hỏi tư vấn: `man/tu-van/` |
| `man/tu-van/*` | Tư vấn đạt mục tiêu (trang riêng, tab ở Khóa học), kiểm tra đầu vào. `BoTuVan.tsx` vẽ, `may.ts` giữ câu đang làm, `chung.tsx` có nút chọn `Chon` và thanh kéo `ThanhKeo`. Phần tính: `goal-calc.js`, câu trả lời: `src/js/views/goal.js` (`A.tuVan`, `A.goalState`) |
| `man/khach/*` | Màn khách: Trang chủ, Tư vấn từng câu (`HoiLoTrinh.tsx`), kết quả (`KetQuaKhach.tsx`), Học thử, Học phí. Phần tính: `src/js/views/guest.js` |
| `man/mua/*` | Giỏ hàng, thanh toán (chọn gói `ChonGoi.tsx`, trả tiền `ThanhToan.tsx`), biên nhận. Tính tiền, tạo đơn, chờ trung tâm xác nhận: `src/js/views/checkout.js` (`A.mua`, `A.orderCalc`) |
| `man/hoc-vien/*.tsx` | Tiến độ (phần tính ở `A.tienDo`, `src/js/views/pages.js`), Sổ câu sai (thẻ câu, danh sách ở `src/js/views/mistakes.js`, chung với ngăn Sổ tay trong màn học), Hồ sơ, Bộ sưu tập danh hiệu (tính ở `src/js/titles.js`), Tài liệu và bài thầy giao (`BaiGiao.tsx`, gom dòng ở `src/js/views/hub.js`) |
| `man/hoi-mentor/*` | Hỏi Mentor: `HoiMentor.tsx` ráp trang, `Phong.tsx` khối phòng, `The.tsx` thẻ theo trạng thái, `OCauHoi.tsx` ô ghi câu hỏi, `TrongPhong.tsx` trong phòng và cột công cụ, `LichSu.tsx`. Việc của nút và theo dõi lượt mỗi giây: `may.ts`; vào, giữ, rời Zoom: `phong-zoom.ts`; ghi chú riêng của học viên: `ghi-chu.ts`. Luật hàng chờ ở `src/js/mentorq.js`, hộp Hỏi Mentor câu này ở `src/js/views/mentor.js` |
| `man/nen/may.tsx`, `lam-bai.tsx` | Màn có đồng hồ, ghi âm, nghe: việc chạy ngoài React nằm trong một "máy" (lớp `May`), màn chỉ đọc máy mà vẽ. `ve()` vẽ lại cả bài, `nhip()` chỉ vẽ lại đồng hồ hay số câu đã làm. Mảnh chung của phòng thi: thanh đầu bài, phương án, ô nghe, bài mẫu, câu nói |
| `man/bai-hoc/*` | Màn học một bài: `BaiHoc.tsx` ráp trang, `ThanhTren.tsx` thanh trên và dãy số câu, `MucLuc.tsx` cột bài, `CauHoi.tsx` thẻ câu hỏi, `ThanCau.tsx` thân câu theo từng dạng, `PhanHoi.tsx` hàng nút và nhận xét, `HetPhan.tsx`, `CuoiBai.tsx`. Đang ở câu nào, chấm, lưu, làm lại, bấm giờ, ghi âm: `may.ts` (`MayBaiHoc`), kiểu dữ liệu `kieu.ts`. Các dạng câu của `qt.js` và trình phát video tương tác `src/js/views/tvideo.js` vẫn tự vẽ trong khung React chừa sẵn. Chọn mẹo: `src/js/views/lesson.js` |
| `man/luyen-tap/*` | Danh sách đề (`LuyenTap.tsx`, thẻ đề `the-de.tsx`), làm một đề (`MotDe.tsx`, `CauDe.tsx`, máy `may.ts`), đề Tổng hợp (`TongHop.tsx`, `mayTongHop.ts`), Luyện nhanh và luyện theo dạng (`LuyenNhanh.tsx`, chọn câu ở `qbank.js`), Sổ câu sai của đề (`SoCauSaiDe.tsx`, ghi câu ở `wbook.js`). Bài làm dở, bài đã nộp: `src/js/views/practice.js`, `mix.js` |
| `man/thi-thu/*` | Chọn đề (`ThiThu.tsx`), mở một đề (`Thi.tsx`), đề VSTEP (`ThiVstep.tsx`, `mayVstep.ts`), đề nhiều phần A2, APTIS, TOEIC (`ThiNhieuPhan.tsx`, `BoCau.tsx`, `mayNhieuPhan.ts`). Đánh số câu, giờ từng phần, tự phát câu kế, điểm ước lượng: `src/js/views/mock.js`, `mock-a2.js`, `mock-sets.js` |
| `man/quan-tri/*` | Trang quản trị và Cổng Mentor, gói riêng `src/admin/man-qt.js` (đầu vào `index.ts`), xem mục **Màn quản trị** bên dưới |

**Đã chuyển (24/12/2026):** Module khác, Bộ sưu tập từ vựng, Sổ tay từ vựng, Luyện gõ nhanh và Nghe chép, Nhìn tranh, Shadowing, Câu mẫu Writing, Đăng ký thi (3 màn), Tiến độ, Sổ câu sai, Hồ sơ, Lộ trình, Trang chủ, Khóa học, trang khóa, Luyện tập (danh sách, làm đề, đề Tổng hợp, Luyện nhanh, Sổ câu sai), Thi thử (danh sách, VSTEP, A2, APTIS, TOEIC), Tư vấn, kiểm tra đầu vào, màn khách (Trang chủ, Tư vấn, Học thử, Học phí), giỏ hàng, thanh toán, biên nhận, Bộ sưu tập danh hiệu, Tài liệu và bài thầy giao, Hỏi Mentor, màn học (mọi khóa, cả TOEIC và link câu mẫu), trang nhận voucher tài trợ, thẻ mời đăng nhập, đề đang khóa, bài đang khóa, bài đang soạn, không tìm thấy, khung app: **mọi màn học viên**. Sổ tay hướng dẫn đã nằm trong màn React nhưng ruột còn là chuỗi `A.gbHtml` vì admin dùng chung, viết lại cùng lúc với admin. Trang chủ khách đời cũ (`guestHome`) đã bỏ. **Thứ tự tiếp:** admin, Cổng Mentor.

Màn khách cần gói `react`: lúc gói đang tải thì giữ màn có sẵn trong `index.html` (`src/man-dau.html`), khách bấm sớm thì app bấm giúp khi vẽ xong; tải lỗi mới hiện nút Thử lại (`app.js` `render`, `sessionsload.js` `A.goiCan`).

### Màn quản trị (`next/man/quan-tri/`)

Vẽ ở đây, dữ liệu và nút bấm ở `src/admin/*.js`. `admin.js` nghe mọi thao tác ở gốc trang (`data-a`, `data-p`...), đổi dữ liệu rồi gọi `rerender()`: cả trang dựng lại, React chỉ sửa chỗ đổi.

| File | Việc |
|---|---|
| `index.ts` | Nối vào `A.qtrMan` (các hàm vẽ), `A.qtrVe` (đưa lên trang), `A.qtrGo` (gỡ khi vào trình soạn). `render()` trong `admin.js` chọn trang theo địa chỉ |
| `nen.tsx` | `Qt.tên` đọc, ghi biến của `admin.js` (danh sách ở `A.qtr`, cuối file đó); `qua('donQt')` cho file riêng; ô nhập `O`, `OVan`, `Chon`; `Song` (mảnh đổi theo từng phím) |
| `goc.tsx` | Gốc React, ruột trang (`Ruot`), gỡ dấu tạm trên nút |
| `khung.tsx`, `trang.tsx`, `chung.tsx` | Menu, thanh trên, đăng nhập; các trang có bố cục riêng; mảnh dùng chung |
| `o-nhap.tsx`, `form.tsx` | Trang sửa dữ liệu: ô nhập theo kiểu giá trị, bảng, nhóm ô |
| `don-chuyen-khoan.tsx`, `bai-nop.tsx`, `dang-ky-thi.tsx`, `tro-ly.tsx`, `mo-ban.tsx` | Cặp với `orders.js`, `homework.js`, `examregs.js`, `assist.js`, `mo-ban.js` |
| `mentor-cong.tsx`, `mentor-phong.tsx`, `mentor-admin.tsx` | Cổng Mentor; Điều hành buổi; phân ca, máy chủ, theo dõi buổi |

- Biến, hàm mới của `admin.js` mà phần vẽ cần: thêm vào `A.qtr`. Biến bị gán lại thì thêm dạng `get x() { return x; }`.
- Khóa tạm một nút thì kèm `b.dataset.tat = '1'`, hỏi lại trên nút thì dùng `data-sure`: lần vẽ sau tự gỡ. Không đổi chữ, lớp, không gỡ thẻ con bằng tay.
- `navRedraw()` chỉ vẽ lại menu, ruột trang giữ nguyên: dùng khi số đỏ đổi mà người ta có thể đang gõ.
- Hộp thoại (`A.dialog`) vẫn nhận chuỗi HTML, nhớ `esc`.
- Chưa chuyển: trình soạn bài (`studio.js`, `toeic.js`, `qt-them.js`), thẻ soạn tài liệu ở `homework.js` (`edit`).

Luật khi chuyển một màn:
- Mã ngoài React không chèn thẻ vào khung (menu, thanh trên). Số trên khung đổi (chuỗi ngày, giỏ hàng) thì gọi `A.veKhung()`.
- `title`, `crumb` của màn là chữ thường, không `A.esc`: React tự lo.
- CSS chọn theo chữ trong `style` (`[style*="--n:5"]`) không trúng kiểu do React ghi: dùng thuộc tính `data-*`.
- Thanh kéo: trạng thái đang kéo phải bỏ khi số đổi từ nơi khác (nút Về N tháng, đổi giờ học), xem `ThanhKeo`.
- Bài kiểm đánh dấu phần tử bằng thuộc tính thì tự xóa dấu lượt trước: React giữ nguyên phần tử giữa hai lần vẽ.
- Khung của bên ngoài (Zoom) là thẻ tự tạo, React chỉ gắn vào chỗ (`KhungZoom`), không vẽ lại, không đổi thứ tự khối cha khi khung đang mở.
- Số đếm mỗi giây chỉ vẽ lại mảnh có số (`useMoiGiay`, kênh `giay` của `May`), không vẽ lại cả màn.
- Giữ nguyên thẻ, class, `data-*` (CSS và bộ kiểm bám vào), dựng bản cũ cạnh bản mới rồi so từng trạng thái.
- Một câu chữ là một chuỗi (`{`Đúng ${n}/8 từ`}`), không để JSX cắt thành nhiều mảnh: sửa trực tiếp trên app và ngắt dòng làm việc theo từng mảnh chữ.
- `key` trong danh sách phải là mã không trùng.
- Trạng thái cần còn khi quay lại màn thì lưu ở `A.store` hoặc `sessionStorage`; `useState` mất khi rời màn.
- Hàm trình duyệt mới (structuredClone...) không dùng: máy học viên cũ không có, gói không tự bù.
- Mảnh bị `A.rl` hay mã cũ đổi class, đổi trạng thái tại chỗ (câu đang làm, thẻ Bài đọc / Câu hỏi) phải có `key` đổi khi sang phần khác, làm lại; React không biết chỗ đã bị đổi.
- Thứ trang quản trị không có (`tour.js`: `A.hintBtn`, `A.examHow`) phải hỏi có rồi mới gọi: trình soạn mở màn thi để xem trước.
- Khối mà mã cũ tự gỡ hay tự vẽ lại (lời bé lần đầu, thẻ bài thầy giao, câu của `qt.js`) thì để trong `KhungCau`, React không giữ từng nút bên trong.
- Máy trạng thái không giữ `store.lesson()`, `store.get()` trong biến qua nhiều lượt: tài khoản đồng bộ về thì `store.reload()` thay cả bản dữ liệu. Đọc lại mỗi lần dùng (`get L()` ở `man/bai-hoc/may.ts`).
- Mã cũ không được gỡ, thay phần tử bên trong `#view[data-re]`, `#full[data-re]`; chỉ được sửa chữ và thuộc tính.

## Biến môi trường

Danh sách và giải thích: `next/.env.example`. Bắt buộc: `URL_DATABASE`, `MENTOR_KEY`, `DATA_KEY`. Giá trị chỉ nhập ở Vercel › Settings › Environment Variables, không gửi qua chat, không đưa vào repo.

- `DATA_KEY` mã hóa số giấy tờ ở Đăng ký thi. **Mất khóa là mất các số đó**: giữ một bản ở nơi an toàn, tách khỏi bản sao lưu database.
- Đổi khóa: đặt khóa mới vào `DATA_KEY`, khóa cũ vào `DATA_KEY_CU`.
- Bản thử (Preview) dùng database riêng; Vercel chỉ tự tạo bảng khi triển khai bản chính.
- `URL_DATABASE` lấy địa chỉ có bộ gom kết nối (Neon ghi là pooled).

## Đưa lên lần đầu

1. Vercel: tạo project mới từ repo app, Root Directory `next`, giữ bật "Include files outside the root directory", Node 22.
2. Tạo PostgreSQL (Vercel Storage › Neon, vùng Singapore), nối vào project.
3. Điền biến môi trường. Lệnh build `vercel-build` tự tạo bảng rồi build.
4. Mở `/api/suc-khoe` thấy `ok`, rồi đi thử tạo tài khoản, đặt đơn, hỏi Mentor, xuất bản **trên bản thử có database riêng** (nhánh Neon, tự chạy `npm run tao-bang` với địa chỉ của nhánh đó; xem lại biến môi trường Preview không trỏ vào database chính). Database chính để trống: lệnh nhập từ Sheet từ chối khi bảng đã có dữ liệu.
5. Tên miền `app.thetutors.edu.vn` (chưa trỏ thì dùng địa chỉ Vercel cấp để thử).

## Chuyển hẳn (chỉ khi anh chốt ngày)

1. Báo đội ngũ ngưng dùng trong lúc chuyển. Chặn ghi vào Sheet: thêm dòng đầu `doPost` trả `{"ok":false,"error":"busy"}`, rồi Manage deployments › sửa **đúng bản triển khai đang dùng** › New version. Không Archive: giữ địa chỉ để còn đường quay về.
2. Apps Script: dán `next/scripts/xuat-sheet.gs`, chạy `xuatDuLieu`, tải file về máy. File có số điện thoại, số giấy tờ: không gửi qua chat, xong thì xóa.
3. `npm run nhap-sheet -- <file>`: đếm lại từng bảng, lệch thì không ghi gì. Xuất Sheet thêm một lần rồi chạy với `--so-sanh`, làm **trước khi trỏ tên miền**: liệt kê dòng thiếu và dòng Sheet sửa sau lần xuất đầu. Giờ sửa chỉ so được ở tài khoản, đơn, đăng ký thi, bài nộp; các phần khác chỉ thấy dòng mới. Có lệch thì tạo database trống khác rồi nhập lại từ file mới nhất. `docMa` ở `/api/suc-khoe` phải là true.
4. Nhập lại nội dung đã xuất bản nếu có; đặt lại mật khẩu quản trị, khóa Zoom ở biến môi trường (không có trong file).
5. Trỏ tên miền. `appUrl` trong Quản trị web đổi sang địa chỉ mới; chạy đồng bộ web. Bản GitHub Pages đặt `MENTOR_ROOM.api` sang `<địa chỉ mới>/api/may-chu` để ai mở link cũ vẫn dùng chung dữ liệu.
6. Sửa theo: Sổ tay, tour admin chỗ "Tải file xuất bản"; `scripts/tester-that.js`; trang gom link; QR; docs/03.

Dữ liệu nằm riêng trong từng trình duyệt (học thử, nháp admin, yêu cầu tư vấn) không theo sang tên miền mới. Tài khoản tạo bằng số điện thoại thì theo.

**Quay về:** trong vài giờ đầu, trỏ tên miền về bản cũ, Manage deployments chọn lại phiên bản Apps Script trước đó. **Không có lệnh chép ngược từ Postgres về Sheet**: đơn, đăng ký thi mới phải gõ tay, tài khoản mới và mật khẩu vừa đổi phải cấp lại. Đã có đơn mới thì nên sửa lỗi tại chỗ thay vì quay về.

**Sao lưu:** bật khôi phục theo thời điểm của nhà cung cấp, kèm `pg_dump` mỗi tuần, thử khôi phục một lần trước khi bán thật.
