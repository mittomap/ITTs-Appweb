# Luồng bản Next.js + PostgreSQL

> Luồng của repo [app]. Bảng chọn luồng: `docs/00-so-do-tri-thuc.md`. Đổi file, lệnh chính thì sửa file này cùng lần đẩy.

Thư mục `next/` là app học viên, trang quản trị, Cổng Mentor và máy chủ chạy trên **Next.js**, dữ liệu trong **PostgreSQL** (anh yêu cầu 24/12/2026). Thay cho GitHub Pages + Google Apps Script + Google Sheet khi anh quyết chuyển hẳn. **Đã chạy trên Vercel để thử** từ 27/12/2026, nay ở https://app.thetutors.edu.vn (database Neon, phiên bản 18, đồng bộ gần nhất 30/12/2026). Đội ngũ vẫn dùng bản cũ, hai bản cùng một mã giao diện.

## Đã đổi gì, chưa đổi gì

| Phần | Bản Next.js |
|---|---|
| Trang, tiêu đề, thẻ chia sẻ, màn mở đầu | Next.js dựng sẵn hơn 190 trang; địa chỉ như cũ |
| Màn hình (bài học, thi thử, admin...) | Đã viết lại bằng React (xong 25/12/2026), mã ở `next/man/`, xem mục **Màn React**. Phần tính vẫn ở `src/` |
| Máy chủ (tài khoản, đơn, thi, bài nộp, Hỏi Mentor, trợ lý bé, phản ánh) | Viết lại bằng TypeScript, cùng cách hỏi đáp với `scripts/apps-script/*.gs` nên giao diện không phải đổi |
| Xuất bản nội dung | Bấm nút trong admin là lên ngay, có lịch sử, dùng lại bản cũ được (bản tĩnh: vẫn tải file, đẩy lên GitHub) |
| Bài học, câu hỏi, đề luyện, đề thi thử | Nằm trong bảng, admin thêm, sửa, xóa thẳng vào database (25/12/2026), xem mục **Kho bài** |
| Yêu cầu tư vấn (`itts-consults`), nháp admin ngoài bài học và đề | Vẫn nằm trong trình duyệt như bản cũ, chưa lên máy chủ |

## File

| Đường dẫn | Việc |
|---|---|
| `next/man/` | Màn viết bằng React (TypeScript), dùng chung cho cả bản GitHub Pages |
| `next/app/(hoc-vien)/` | Mỗi trang học viên một `page.tsx`: tên trang nằm ở thư mục (`thi-thu/page.tsx`), trang có mã dùng nhánh động (`thi-thu/[slug]`, `khoa-hoc/[khoa]`, `luyen-tap/[muc]/[de]`...). `khac/` = địa chỉ sâu (buổi học, đơn hàng, voucher), `next.config.ts` đưa về đây. Mỗi file chỉ có `theDau(p)` và `<AppHocVien p>` |
| `next/app/(quan-tri)/` | `admin/page.tsx`, `mentor/page.tsx` |
| `next/lib/trang.ts` | `theDau(p)`: metadata từng trang (tiêu đề, mô tả, canonical, og, robots); `conCua()`: các mã dựng sẵn |
| `next/thanh-phan/` | Khung chung: `AppHocVien`, `AppQuanTri`, `goi.tsx` (nạp gói mã, chặn Next ghi đè lịch sử, giữ tiêu đề, dự phòng khi mã của Next hỏng), `NoiReact` (màn dùng chung React với Next) |
| `next/app/` | API `/api/may-chu` (`next/app/api/may-chu/`, mọi action `mentor_...`), `/api/suc-khoe` (`next/app/api/suc-khoe/`, kiểm sống), `/api/do-luong` (`next/app/api/do-luong/`, gửi sự kiện cho Facebook), `/content-data.js` (nội dung đã xuất bản), trang không tìm thấy |
| `next/lib/db.ts` | Kết nối, giao dịch có khóa theo tên |
| `next/lib/may-chu/` | `chung` (mã hóa, chữ ký, hàm dùng chung), `tai-khoan` + `ho-so` (tách, ghép thông tin cá nhân) ← `tk.gs`, `ma-gioi-thieu` ← `ma.gs`, `nhan-vien` ← `nv.gs`, `don` ← `order.gs`, `thi` ← `thi.gs`, `bai` ← `bai.gs`, `hoi` ← `hoi.gs`, `mentor` ← `mentor.gs`, `noi-dung` (xuất bản, mới), `kho` + `don-vi` (kho bài, mới), `nhap` (nhập từ Sheet), `index` (cửa vào) |
| `next/bang/*.sql` | Bảng. Đổi bảng thì **thêm file mới** `002_...sql`, không sửa file đã chạy |
| `next/khach/` | Đoạn chạy quanh `content.js`: đặt địa chỉ máy chủ là chính trang đang mở, lấy bài từ database; `kho.ts` (admin: chưa đăng nhập thì mở ô đăng nhập trước, đăng nhập rồi thì tải đủ bài, gửi nháp); `chu-xuat-ban.js` (câu hướng dẫn xuất bản khác bản tĩnh) |
| `next/app/bai/[goi]/` | Gói bài học viên tải: `/bai/<khóa>-<bản>.js`, mỗi bản một địa chỉ, giữ được trong bộ nhớ đệm mãi mãi |
| `next/scripts/chuan-bi.mjs` | Đóng gói `src/` vào `next/public/` (sinh ra, không vào git). Đọc bản đã build của app, nên `./scripts/build.sh` chạy trước |
| `next/scripts/env.mjs`, `goi-ts.mjs` | Dùng chung cho các lệnh: đọc `.env.local`; đóng gói file `.ts` của `lib/` để lệnh dùng đúng công thức của máy chủ |
| `next/scripts/tach-ho-so.mjs`, `tach-de.mjs` | Rã dữ liệu có từ trước phiên bản 15, 17 ra cột. Vercel tự gọi khi triển khai, chạy lại không sao |
| `next/scripts/so-do-anh.mjs` | Xuất ảnh sơ đồ database có chú thích (`npm run so-do-anh`), chạy sau `npm run so-do` |
| `next/scripts/kiem-*.mjs`, `tao-bang.mjs`, `xuat-sheet.gs`, `nhap-sheet.mjs` | Bên dưới |
| `docs/so-do-database/` | **Sơ đồ database**: `cau-truc.sql` là cả cấu trúc kèm chú thích từng cột (sinh ra); mở `index.html` bằng trình duyệt là xem (mọi bảng, cột, kiểu, khóa, trường trong cột JSON, 3 kho đề, ô tìm). `mo-ta.mjs`: nghĩa từng cột, từng trường, viết tay. `vi-sao.mjs`: vì sao cần từng cột, vì sao chọn khóa chính đó, nhãn Nối ngầm / Trùng / Không dùng / Nên xem lại, những điểm nên bàn. `chu-thich.html`: bản xuất ảnh, mỗi nhóm bảng một tờ (`npm run so-do-anh -- <thư mục>`). `du-lieu.js`: sinh ra bởi `next/scripts/so-do.mjs`, không sửa tay |

## Lệnh (trong `next/`, Node 22)

```bash
npm ci && cp .env.example .env.local     # điền URL_DATABASE, MENTOR_KEY, DATA_KEY
npm run tao-bang                         # tạo, nâng cấp bảng lên phiên bản mới nhất; chạy lại không sao. --xem: chỉ xem; --toi N: dừng ở phiên bản N; --moi ten-viec: tạo file nâng cấp mới
npm run dev                              # http://localhost:3100
npm run typecheck && npm run build && npm run start
TEST_DATABASE_URL=postgres://.../itts_test npm run kiem           # máy chủ mới trả lời giống .gs từng câu (XÓA dữ liệu trong đó; tên database phải kết thúc bằng _test)
TEST_DATABASE_URL=postgres://.../itts_test node scripts/kiem-nhap.mjs   # nhập từ Sheet
npm run kiem-don-vi                      # unit test: phép tính, chấm bài, giá, hạn, mã hóa (test/don-vi/, ~20 giây, không cần database, trình duyệt)
TEST_DATABASE_URL=postgres://.../itts_hop_test npm run kiem-tich-hop   # integration test: máy chủ + PostgreSQL thật, quyền từng lệnh, dữ liệu rác, bấm cùng lúc (test/tich-hop/; thêm U=http://localhost:3100 thì thử cả đường HTTP)
node ../test/tich-hop/bam-het.cjs         # bấm hết mọi nút của 7 vai trên trình duyệt (thêm tên vai, cỡ màn để chạy một phần; cần may-chu.py cổng 8765); cùng nhóm: sua-truc-tiep.cjs, don-hang.cjs
TEST_DATABASE_URL=postgres://.../itts_test npm run kiem-bai       # riêng kho bài (~2 giây); npm run kiem đã gọi sẵn
TEST_DATABASE_URL=postgres://.../itts_test npm run kiem-bang      # riêng việc nâng cấp database từng phiên bản
URL_DATABASE=postgres://.../so_do_test npm run so-do      # vẽ lại sơ đồ database (chỉ đọc; database phải đã nạp bài)
URL_DATABASE=postgres://.../so_do_test npm run kiem-so-do # nâng cấp, nạp bài vào database thử rồi kiểm: cột, trường nào chưa có lời mô tả, sơ đồ có cũ không
MENTOR_KEY=... npm run kiem-10-bai       # cần next start: tạo 10 bài đủ 26 dạng trong admin thật, xuất bản, làm như học viên, rồi trả kho về như cũ (~3 phút, chỉ database thử)
npm run bai -- nap | so | lay | xuat <file> | khoi-phuc <file> | go   # kho bài, xem mục Kho bài
node scripts/kiem-that.mjs               # đi trên trình duyệt với Postgres thật: hai máy, admin, Mentor
node scripts/kiem-giao-dien.mjs &        # rồi ../scripts/kiem-nhanh.sh: bộ kiểm sẵn có của app, chạy trên bản Next
```

CI: việc *Bản Next.js* trong `ci.yml` (kiểm kiểu, đối chiếu máy chủ, nhập, build) hỏng thì ghi ✗ vào commit, **không chặn** bản GitHub Pages.

## Luật khi còn hai bản

- Thêm, đổi bảng, cột, trường trong cột JSON, dạng câu hay mục nội dung thì viết nghĩa vào `docs/so-do-database/mo-ta.mjs` (bảng, cột thì thêm lý do ở `vi-sao.mjs`), chạy `npm run so-do`, đẩy cùng lần. CI kiểm bằng `kiem-so-do`.
- Sửa `scripts/apps-script/*.gs` thì sửa file tương ứng trong `next/lib/may-chu/` cùng lần đẩy. `npm run kiem` bắt được chỗ lệch.
- Sửa `src/` hay `next/man/` thì cả hai bản cùng có. Khác nhau giữa hai bản hỏi `window.ITTS_MAY_CHU`.
- Google: `lib/may-chu/google.ts` quyết định trang nào lên Google; các `page.tsx` trong `app/(hoc-vien)/` dựng lại tối đa 5 phút một lần và ngay sau khi xuất bản; `app/robots.txt`, `app/sitemap.xml`. Kiểm: `npm run kiem-google`. Chi tiết: docs/03, mục Chặn hay cho Google hiện app.
- Thẻ `facebook-domain-verification` (xác minh app.thetutors.edu.vn trong Business Manager của Meta, 31/12/2026) nằm ở `<head>` trong `next/app/layout.tsx`, có ở mọi trang; đừng bỏ. Web thetutors.edu.vn xác minh qua DNS, không cần thẻ.
- Thêm file JS: ghi vào `src/thu-tu-ma.json`, `chuan-bi.mjs` tự đọc.
- **Không chạy Sheet và Postgres song song cho học viên thật**: hai bên không đồng bộ với nhau.

## Trang (App Router, từ 29/12/2026)

Trước đó mọi trang học viên chung một `pages/[[...duong]].tsx`. Nay mỗi địa chỉ một `page.tsx`, không dùng `ITTS_GOC`, `document.write()`; hai thứ đó chỉ còn ở bản GitHub Pages (`scripts/trang-tinh.js`).

- **Thêm trang:** khai ở `scripts/trang-tinh.js` như cũ (bản tĩnh và tiêu đề đọc từ đó), rồi thêm `next/app/(hoc-vien)/<trang>/page.tsx`. Quên thì `npm run kiem-trang` báo lệch thẻ đầu trang. Đề, khóa mới của nhóm có sẵn thì không phải thêm gì.
- **`npm run kiem-trang` cần database đã nạp bài** (`npm run bai -- nap`). GitHub chạy bài này trên `so_do_test` (đủ bài, cổng 3101), không dùng `itts_test` vì các bài kiểm trước đó để lại database không có bài, trang quản trị mở ra trống mà tưởng lỗi (30/12/2026).
- **Next lo trang mở đầu, app lo chuyển trang bên trong** (`src/js/duong-dan.js`), vì phần này dùng chung với bản GitHub Pages và chạy được khi mất mạng. `goi.tsx` không cho Next ghi `history` và để trống `event.state` khi Quay lại: mã của app đọc `history.state`, **không đọc `e.state`**. Đoạn này dựa vào cách chạy bên trong của Next nên `next` ghim đúng phiên bản; nâng cấp thì chạy `npm run kiem-trang` trước.
- **Mã của Next hỏng thì app vẫn mở:** quá 8 giây chưa có React của Next, hoặc file `/_next` lỗi, thì nạp `react-g` (React dự phòng).
- **Không chen `<div>` vào đầu `<body>`** lúc app khởi động: Next nhận nhầm là phần của nó rồi dựng lại cả trang. Cần chen thì dùng thẻ khác (`aside`, như dải "Đang xem bản nháp") hoặc thêm vào cuối. Tiện ích trình duyệt chen vào thì `GIU_APP` trong `goi.tsx` đặt lại đúng khung app đang chạy.
- **Còn lại nếu muốn đi hết theo Next:** đổi link trong app sang `<Link>`, mỗi màn trong `next/man/` thành component đặt thẳng trong `page.tsx` thay cho bảng `ROUTES` của `app.js`. Chỉ làm sau khi bỏ bản GitHub Pages, vì hai bản đang chung mã.
- **Vỏ tĩnh cũ đã xóa khỏi main (anh yêu cầu 29/12/2026):** 192 file html. `chuan-bi.mjs` không đọc file html nào: tiêu đề từng trang lấy từ `scripts/trang-tinh.js`, màn mở đầu và đoạn chạy sớm từ `scripts/trang-goi.js` + `src/man-dau.json`, thứ tự nạp mã từ `src/thu-tu-ma.json`. Bản GitHub Pages của đội ngũ, bộ kiểm, bản xem thử, repo web cần html thì `node scripts/khung.js` dựng ra. Đội ngũ thôi dùng GitHub Pages thì bỏ nốt `khung.js`, `dua-len-pages.sh`, phần viết file trong `trang-goi.js`, `trang-tinh.js` và `dist/`.

## Màn React (`next/man/`)

Kiểu dáng: lớp Tailwind ghi trong `className`, `next/scripts/goi-css.mjs` sinh CSS cho cả hai bản (`docs/17-tailwind.md`).

Một màn chỉ có một nguồn: chuyển xong thì xóa bản cũ trong `src/js/views/`. `next/scripts/goi-man.mjs` gói thành `src/js/react-nen.js` (React, 69 KB nén) , `src/js/man-react.js` (màn mở ngay sau khi đăng nhập và mảnh dùng chung, gói `react`) và `src/js/man-sau.js` (màn khác, gói `man`, chạy sau gói `react`); cả ba là file SINH RA, có vào git, tải ngầm sau trang đầu hoặc ngay khi mở màn cần tới, nên trang của khách không nặng thêm. Người đã đăng nhập mở Trang chủ, Khóa học thì `index.html` gọi gói này ngay từ đầu (`scripts/trang-goi.js`). `build.sh`, `npm run chuan-bi` tự gọi. Máy chưa cài npm trong `next/` vẫn dựng được app, chỉ khi sửa `next/man/` mới cần `cd next && npm ci`. Xung đột khi gộp main ở ba file này: lấy bản nào cũng được rồi chạy lại `build.sh`.

| File | Việc |
|---|---|
| `man/index.ts` | Màn mở ngay sau khi đăng nhập (Trang chủ, Khóa học, trang khóa, Lộ trình): chỉ giữ thứ thật cần, vì Trang chủ phải chờ gói này |
| `man/sau.ts` | Các màn khác; màn mới chuyển thêm vào đây |
| `man/nen/app.ts` | Kiểu của `window.App`: công thức, dữ liệu, tài khoản vẫn ở `src/js`, màn chỉ gọi |
| `man/nen/man.tsx` | `dangKy(tên, ...)` nối vào `A.views`; `useDuLieu` (vẽ lại khi dữ liệu chung đổi), `useChan` (hỏi trước khi rời bài dở), `useNghe` (nghe bấm, rời ô nhập trên cả màn, cho mảnh còn là chuỗi HTML), `useGiuCho` (bấm lọc mà trang không nhảy), `ChanLoi` (màn vẽ hỏng thì hiện `UI_TEXT.manLoi` và nút Thử lại) |
| `man/nen/html.tsx` | `<Html h={...}>`: mảnh chung còn trả chuỗi HTML (icon, bé, nút Xem thêm) thành phần tử React |
| `man/nen/chung.tsx` | Mảnh dùng chung: đầu trang, lời bé... |
| `man/nen/ChanTrang.tsx` | Chân trang của trung tâm ở mọi trang khách, `Khung.tsx` gắn. Chữ lấy từ web `assets/data/chan-trang.json`, dự phòng `src/js/data/chan-trang.js`; docs/02 mục "Chân trang trung tâm ở trang khách". Kiểm: `chan-trang-test.js` |
| `man/nen/Khung.tsx` | Khung app: menu trái, thanh trên, thanh dùng thử, thanh tab, chỗ đặt màn (`#view`, `#full`). `app.js` gọi `A.khung(ô, màn, địa chỉ, sang màn mới?)`; mục nào hiện trên menu, nhánh có mục con (Luyện tập, Module khác) tính ở `A.menuCua` (`app.js`). Gói React chưa tới thì `app.js` vẽ `khungCho`: menu bấm được, chưa có cụm nút bên phải |
| `man/nen/TheChan.tsx`, `KhongThay.tsx`, `man/bai-hoc/ChuaMo.tsx` | Thẻ mời đăng nhập, đề đang khóa; không tìm thấy; bài đang khóa, bài đang soạn |
| `man/tai-tro/*`, `man/quan-tri/tai-tro.tsx` | [afi] Trang nhập mã, nhận voucher; khung trang quản trị tài trợ |
| `lib/may-chu/tai-tro.ts` | [afi] Mã tài trợ trong PostgreSQL. Luật lấy nguyên từ `scripts/apps-script/afi-luat.gs` (`scripts/goi-ts.mjs`); database mới thì bắt đầu trống, không trường demo, không hỏi sang bản Sheet |
| `man/module/*.tsx` | 7 màn Module khác |
| `man/thi/*.tsx` | Đăng ký thi: danh sách, một đăng ký, biểu mẫu 3 bước. Dữ liệu, ngày tuần, máy chủ ở `A.thi` (`src/js/views/examreg.js`, admin dùng chung) |
| `man/nen/duong.tsx` | Đường bài học: đường to, đường nhỏ, bậc thang. Khung thông tin bài vẫn ở `src/js/duong-buoi.js` |
| `man/lo-trinh/*.tsx` | Lộ trình, thẻ Lộ trình ở Trang chủ, Nhà tiên tri. Lịch, số phút: `A.loTrinh` (`src/js/views/plan.js`) |
| `man/trang-chu/TrangChu.tsx` | Trang chủ người đã đăng nhập (khách: `man/khach/TrangKhach.tsx`) |
| `man/khoa-hoc/*.tsx` | Khóa học, trang khóa, thẻ khóa (`the.tsx`), bốn ô thông tin, danh sách bài và phần kể kỹ về chặng (`bai.tsx`). Phần tính: `src/js/views/khoa.js`, `account.js`. Bộ câu hỏi tư vấn: `man/tu-van/` |
| `man/tu-van/*` | Tư vấn đạt mục tiêu (trang riêng, tab ở Khóa học), kiểm tra đầu vào. `BoTuVan.tsx` vẽ câu hỏi, `khung.tsx` vẽ kết quả chia thẻ cho vừa một khung hình (docs/10 mục 71; khách dùng chung), `may.ts` giữ câu đang làm, `chung.tsx` có nút chọn `Chon` và thanh kéo `ThanhKeo`. Phần tính: `goal-calc.js`, câu trả lời: `src/js/views/goal.js` (`A.tuVan`, `A.goalState`) |
| `man/khach/*` | Màn khách: Trang chủ, Tư vấn từng câu (`HoiLoTrinh.tsx`), kết quả (`KetQuaKhach.tsx`), Học thử, Học phí. Phần tính: `src/js/views/guest.js` |
| `man/mua/*` | Giỏ hàng, thanh toán (chọn gói `ChonGoi.tsx`, trả tiền `ThanhToan.tsx`), biên nhận. Tính tiền, tạo đơn, chờ trung tâm xác nhận: `src/js/views/checkout.js` (`A.mua`, `A.orderCalc`) |
| `man/hoc-vien/*.tsx` | Tiến độ (phần tính ở `A.tienDo`, `src/js/views/pages.js`), Sổ câu sai (thẻ câu, danh sách ở `src/js/views/mistakes.js`, chung với ngăn Sổ tay trong màn học), Hồ sơ, Bộ sưu tập danh hiệu (tính ở `src/js/titles.js`), Tài liệu và bài thầy giao (`BaiGiao.tsx`, gom dòng ở `src/js/views/hub.js`) |
| `man/hoi-mentor/*` | Hỏi Mentor: `HoiMentor.tsx` ráp trang, `CachDung.tsx` khối Hỏi Mentor hoạt động thế nào (5 thẻ, react-icons, docs/10 mục 79), `Phong.tsx` khối phòng, `The.tsx` thẻ theo trạng thái, `OCauHoi.tsx` ô ghi câu hỏi, `TrongPhong.tsx` trong phòng và cột công cụ, `LichSu.tsx`. Việc của nút và theo dõi lượt mỗi giây: `may.ts`; vào, giữ, rời Zoom: `phong-zoom.ts`; ghi chú riêng của học viên: `ghi-chu.ts`. Luật hàng chờ ở `src/js/mentorq.js`, hộp Hỏi Mentor câu này ở `src/js/views/mentor.js` |
| `man/nen/thanh-ghim.tsx` | Thanh phần thi, số câu đứng yên, dùng chung Thi thử và Luyện tập |
| `man/nen/khung-de.tsx` | Khung màn làm đề, dùng chung Thi thử và Luyện tập (docs/10 mục 70) |
| `man/thi-thu/nghe-do.ts` | Nhớ đoạn nghe dở đang tới giây nào để nghe tiếp sau khi tải lại trang, mất mạng (đề VSTEP và đề nhiều phần dùng chung; kiểm `nghe-do-test.js`) |
| `man/nen/may.tsx`, `lam-bai.tsx` | Màn có đồng hồ, ghi âm, nghe: việc chạy ngoài React nằm trong một "máy" (lớp `May`), màn chỉ đọc máy mà vẽ. `ve()` vẽ lại cả bài, `nhip()` chỉ vẽ lại đồng hồ hay số câu đã làm. Mảnh chung của phòng thi: thanh đầu bài, phương án, ô nghe, bài mẫu, câu nói |
| `man/bai-hoc/*` | Màn học một bài: `BaiHoc.tsx` ráp trang, `ThanhTren.tsx` thanh trên và dãy số câu, `MucLuc.tsx` cột bài, `CauHoi.tsx` thẻ câu hỏi, `ThanCau.tsx` thân câu theo từng dạng, `PhanHoi.tsx` hàng nút và nhận xét, `HetPhan.tsx`, `CuoiBai.tsx`. Đang ở câu nào, chấm, lưu, làm lại, bấm giờ, ghi âm: `may.ts` (`MayBaiHoc`), kiểu dữ liệu `kieu.ts`. Các dạng câu của `qt.js` và trình phát video tương tác `src/js/views/tvideo.js` vẫn tự vẽ trong khung React chừa sẵn. Chọn mẹo: `src/js/views/lesson.js` |
| `man/luyen-tap/*` | Danh sách đề (`LuyenTap.tsx`, thẻ đề `the-de.tsx`), làm một đề (`MotDe.tsx`, `CauDe.tsx`, máy `may.ts`), đề Tổng hợp (`TongHop.tsx`, `mayTongHop.ts`), Luyện nhanh và luyện theo dạng (`LuyenNhanh.tsx`, chọn câu ở `qbank.js`), Sổ câu sai của đề (`SoCauSaiDe.tsx`, ghi câu ở `wbook.js`). Bài làm dở, bài đã nộp: `src/js/views/practice.js`, `mix.js` |
| `man/thi-thu/*` | Chọn đề (`ThiThu.tsx`), mở một đề (`Thi.tsx`), đề VSTEP (`ThiVstep.tsx`, `mayVstep.ts`), đề nhiều phần A2, APTIS, TOEIC (`ThiNhieuPhan.tsx`, `BoCau.tsx`, `mayNhieuPhan.ts`). Đánh số câu, giờ từng phần, tự phát câu kế, điểm ước lượng: `src/js/views/mock.js`, `mock-a2.js`, `mock-sets.js` |
| `man/mentor/*` | Luật hàng chờ Hỏi Mentor, hộp hỏi, Điều hành buổi (TypeScript, không vẽ màn): gói thành `mentorq.js`, `views/mentor.js`, `mentor-qt.js`. Từng file: `hoi-mentor.md` mục Mã hàng chờ |
| `man/quan-tri/*` | Trang quản trị và Cổng Mentor, gói riêng `src/admin/man-qt.js` (đầu vào `index.ts`), xem mục **Màn quản trị** bên dưới |

**Đã chuyển (24/12/2026):** Module khác, Bộ sưu tập từ vựng, Sổ tay từ vựng, Luyện gõ nhanh và Nghe chép, Nhìn tranh, Shadowing, Câu mẫu Writing, Đăng ký thi (3 màn), Tiến độ, Sổ câu sai, Hồ sơ, Lộ trình, Trang chủ, Khóa học, trang khóa, Luyện tập (danh sách, làm đề, đề Tổng hợp, Luyện nhanh, Sổ câu sai), Thi thử (danh sách, VSTEP, A2, APTIS, TOEIC), Tư vấn, kiểm tra đầu vào, màn khách (Trang chủ, Tư vấn, Học thử, Học phí), giỏ hàng, thanh toán, biên nhận, Bộ sưu tập danh hiệu, Tài liệu và bài thầy giao, Hỏi Mentor, màn học (mọi khóa, cả TOEIC và link câu mẫu), trang nhận voucher tài trợ, thẻ mời đăng nhập, đề đang khóa, bài đang khóa, bài đang soạn, không tìm thấy, khung app: **mọi màn học viên**. Trang chủ khách đời cũ (`guestHome`) đã bỏ.

Màn khách cần gói `react`: lúc gói đang tải thì giữ màn có sẵn trong `index.html` (`src/man-dau.json`), khách bấm sớm thì app bấm giúp khi vẽ xong; tải lỗi mới hiện nút Thử lại (`app.js` `render`, `sessionsload.js` `A.goiCan`).

### Màn quản trị (`next/man/quan-tri/`)

Vẽ ở đây, dữ liệu và nút bấm ở `src/admin/*.js`. `admin.js` nghe mọi thao tác ở gốc trang (`data-a`, `data-p`...), đổi dữ liệu rồi gọi `rerender()`: cả trang dựng lại, React chỉ sửa chỗ đổi.

| File | Việc |
|---|---|
| `quan-tri/index.ts` | Nối vào `A.qtrMan` (các hàm vẽ), `A.qtrVe` (đưa lên trang, dùng chung với trình soạn). `render()` trong `admin.js` chọn trang theo địa chỉ |
| `nen.tsx` | `Qt.tên` đọc, ghi biến của `admin.js` (danh sách ở `A.qtr`, cuối file đó); `qua('donQt')` cho file riêng; ô nhập `O`, `OVan`, `Chon`; `Song` (mảnh đổi theo từng phím) |
| `goc.tsx` | Gốc React, ruột trang (`Ruot`), gỡ dấu tạm trên nút |
| `khung.tsx`, `trang.tsx`, `chung.tsx` | Menu, thanh trên, đăng nhập; các trang có bố cục riêng; mảnh dùng chung |
| `o-nhap.tsx`, `form.tsx` | Trang sửa dữ liệu: ô nhập theo kiểu giá trị, bảng, nhóm ô |
| `don-chuyen-khoan.tsx`, `hoc-vien.tsx`, `bai-nop.tsx`, `dang-ky-thi.tsx`, `tro-ly.tsx`, `mo-ban.tsx` | Cặp với `orders.js`, `hoc-vien.js`, `homework.js`, `examregs.js`, `assist.js`, `mo-ban.js` |
| `soan.tsx` + `soan-*.tsx` | Trình soạn bài, cặp với `studio.js`, `toeic.js`, `qt-them.js`, thẻ tài liệu ở `homework.js`: khung (`soan`), ô nhập (`soan-o`), câu hỏi (`soan-cau`, `soan-cau-them`), khóa, đề, video, tài liệu và bài giao |
| `kho.tsx` | Kho bài tập, phần bài học ở trang Xuất bản, cặp với `src/admin/kho.js` (chỉ hiện ở bản Next) |
| `mentor-cong.tsx`, `mentor-phong.tsx`, `mentor-admin.tsx` | Cổng Mentor; Điều hành buổi; phân ca, máy chủ, theo dõi buổi |

- Biến, hàm mới của `admin.js` mà phần vẽ cần: thêm vào `A.qtr`. Biến bị gán lại thì thêm dạng `get x() { return x; }`.
- Khóa tạm một nút thì kèm `b.dataset.tat = '1'`, hỏi lại trên nút thì dùng `data-sure`: lần vẽ sau tự gỡ. Không đổi chữ, lớp, không gỡ thẻ con bằng tay.
- `navRedraw()` chỉ vẽ lại menu, ruột trang giữ nguyên: dùng khi số đỏ đổi mà người ta có thể đang gõ.
- Hộp thoại (`A.dialog`) vẫn nhận chuỗi HTML, nhớ `esc`.
- Dấu tạm trên nút là `data-tat`, `data-sure`, `data-dang`: đừng dùng mấy tên này cho dữ liệu, lần vẽ sau sẽ bị gỡ.
- **Mọi trang quản trị đã chuyển xong (25/12/2026)**, cả trình soạn bài. Trong trình soạn, `Mieng` là mảnh vẽ lại riêng (trạng thái lưu, đếm lỗi, cây), còn lại vẽ cả trang qua `render()` ở `studio.js`.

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

## Kho bài: bài học, câu hỏi, đề trong PostgreSQL (25/12/2026)

Anh yêu cầu: bài tập trong khóa và kho đề nằm trong database, admin quản lý, bỏ hết bài viết cứng trong mã nguồn.

| Bảng (`next/bang/002_bai_tap.sql`) | Giữ gì |
|---|---|
| `courses`, `lessons`, `lesson_parts` | Khóa và lộ trình, bài học, từng phần của bài |
| `questions` | Từng câu, từng trang học của bài học (tìm được theo chữ) |
| `vstep_tests`, `aptis_tests`, `toeic_tests` | Đề Luyện tập, đề Thi thử, mỗi kỳ thi một bảng (mục Đề từng kỳ thi) |
| `vstep_questions`, `aptis_questions`, `toeic_questions` | Câu của đề, mỗi câu một dòng, mỗi trường một cột |
| `content_drafts` | Nháp chung của đội: ai sửa, lúc nào, mỗi mục một dòng |
| `content_changes` | Mỗi lần xuất bản đổi mục nào, bản trước và bản sau |
| `content_packs` | Gói đã dựng cho học viên, mỗi khóa một gói, không sửa lại |

- **Mục** (đơn vị sửa, khóa, xuất bản): `khoa:<mã>`, `bai:<khóa>:<mã bài>`, `de:<mã>`, `thi:<mã>`, `tt:...` (thứ tự). Tách và ghép ở `don-vi.ts`, ghép lại phải đúng từng ký tự.
- **Soạn:** Admin › Nội dung học › Khóa học, Luyện tập, Thi thử như cũ. Sửa xong tự gửi nháp lên máy chủ. Hai người sửa cùng một mục thì app hỏi giữ bản nào, không đè âm thầm. Admin › Kho bài tập: số lượng, tìm câu, các lần sửa, dùng lại bản trước.
- **Xuất bản:** tích mục muốn đưa lên rồi bấm. Cả lượt nằm trong một giao dịch: gói học viên dựng xong mới đổi bản. Dùng lại một bản cũ thì giá, chữ, cài đặt về bản đó; bài học giữ nguyên trừ khi tích ô "Đưa cả bài học, đề về bản này" (kẻo mất bài đồng nghiệp vừa soạn). Nháp vừa bị người khác sửa thì hỏi lại trước khi xuất bản. Giữ 50 bản gần nhất.
- **Chữ "Buổi":** database giữ nguyên chữ gốc, `scripts/chu-bai.js` đổi thành "Bài học" lúc dựng gói.
- Đổi cách tính khung bài, thẻ đề thì sửa `scripts/khung-bai.js` (bản tĩnh và máy chủ dùng chung), rồi xuất bản lại một lần để dựng gói mới.

Lệnh `npm run bai -- ...` (cần `URL_DATABASE`):

| Lệnh | Việc |
|---|---|
| `nap` | Đưa bài trong `src/js/data/` vào database. Mục đã sửa, đã xóa trong admin hoặc đang có nháp thì giữ (xem dưới bảng). Vercel tự chạy mỗi lần triển khai bản chính (`--neu-co`), nên lần đầu triển khai là có đủ bài |
| `so` | Đối chiếu từng ký tự giữa file và database |
| `lay` | Viết lại file bài từ database, cho công cụ OLMS, bộ kiểm |
| `xuat`, `khoi-phuc` | Sao lưu ra một file; nạp vào database trống |
| `go`, `go --that --database=<tên lệnh in ra>` | Kiểm đủ điều kiện, sao lưu ra `../sao-luu-bai-*.json` cạnh repo rồi **bỏ bài khỏi mã nguồn**, kể cả `dist/` (bên trong có bài). Bài nào chưa vào database thì dừng |

**Nhập từ file mà không đè bài sửa tay** (`napNguon` ở `kho.ts`; phiên bản 16 bỏ bảng `content_sources` theo yêu cầu của anh 28/12/2026):

- Bài, đề, khóa có `updated_by = 'nguon'` là chưa ai sửa trong admin: file đổi thì nhận bản mới. Tên khác là có người sửa: giữ bản trong admin.
- Đề demo VSTEP, APTIS đã thay bằng đề OLMS (28/12/2026): lệnh `bai.mjs nap` dọn đúng các mã trong `DE_BO` (`don-vi.ts`, cùng danh sách `A.deCu` ở `content.js`). Đề đã sửa trong admin hoặc đang có nháp thì để lại, nhật ký triển khai liệt kê. TOEIC và kết quả học viên (`learning_records`) không đụng.
- Bài đổi mã, đổi khóa hay bỏ khỏi mã nguồn cũng dọn qua `DE_BO` (30/12/2026: VSTEP sang tốc độ Nhanh, 16 bài nháp APTIS B1 cấp tốc). Trước lần đồng bộ: nạp bản đang chạy vào một database trống, nạp tiếp bản mới, rồi `npm run bai -- so` phải khớp từng mục; dòng "chỉ có trong database" là mã cũ chưa khai. Database thật có thể còn mã cũ từ lần nạp trước mà bản tập dượt không có: đọc nhật ký triển khai, có dòng "CHÚ Ý: … mục chỉ còn trong database" thì khai thêm rồi triển khai lại.
- Mục đã xóa, thứ tự đã xếp lại trong admin: nhận bằng `content_changes`. Vì vậy lúc dọn bớt bản cũ (`CAT` ở `noi-dung.ts`) phải giữ lại lần xóa, lần xếp gần nhất của từng mục. File 016 ghi bù lần xóa cho mục đã mất mà lịch sử không còn.
- Khóa đã xóa trong admin thì bài mới của khóa đó trong file cũng không vào kho.
- Bản trong admin giống hệt file (vd vừa dùng lại bản cũ) thì tính là bản của file, lần sau file đổi sẽ nhận tiếp.
- Trang Kho bài tập không còn khung "OLMS có bản mới". Muốn biết mục nào đang khác file thì chạy `npm run bai -- so`; muốn lấy bản trong file thì sửa lại trong admin cho giống.
- Khôi phục từ file sao lưu thì mọi bài, đề được giữ như đã sửa tay, vì file sao lưu không ghi ai sửa. Thứ tự và mục từng xóa thì theo file.
- `lay` xếp đề thi thử `mock-olms-v…` vào `mock-olms-vstep.js`, `mock-olms-a…` vào `mock-olms-aptis.js`, đề khác vào `mock-toeic.js`; đề Luyện tập soạn tay vào `practice-mix.js`.

**Bỏ bài khỏi mã nguồn, làm theo thứ tự:** (1) bản Next chạy trên mạng, database thật đã đủ bài (`so` khớp); (2) đội ngũ đã chuyển sang bản Next, vì trang GitHub Pages đọc bài từ `dist/`, bỏ là hết cập nhật (giữ bản cuối); (3) đặt ô bí mật `URL_DATABASE` ở GitHub › Settings › Secrets › Actions; (4) `npm run bai -- go` để xem tên database, rồi `go --that --database=<tên>`, cất file sao lưu, commit. Lịch sử git vẫn còn bài cũ: repo đang công khai, muốn giấu hẳn thì chuyển repo sang riêng tư.

Sau đó `scripts/lay-bai.sh` tự lấy bài từ database cho `ci.yml` và `scripts/olms/chay.sh`; OLMS có bài mới thì ghi thẳng vào database bằng `nap --sau-lay`.

**Database phiên bản 18 (28/12/2026):** `orders.terms_agreed_at`, lúc khách đánh dấu đồng ý điều khoản khi gửi đơn, theo giờ máy chủ (Sheet: trường `dongY` của `order.gs`).

**Database phiên bản 20 (30/12/2026):** `020_quan_ly_hoc_vien.sql` thêm trạng thái `revoked` cho `orders.status` (mỗi lần thu hồi gói là một đơn 0 đồng) và ba cột `accounts.locked_at`, `lock_reason`, `locked_by` (tạm khóa). Mã: `hoc-vien.ts`, `tai-khoan.ts`. Đã chạy trên Vercel 31/12/2026, dấu ở `DAU`.

**Database phiên bản 19 (30/12/2026):** `019_quyen_mentor.sql` thêm `mentor_sessions.account_id`, `mentor_questions.account_id`, `orders.opened_at`, và ghi `orders.account_id` cho cả đơn mua, để máy chủ tự kiểm gói Mentor (`quyen-mentor.ts`, luật ở `hoi-mentor.md`). Đã chạy trên Vercel 31/12/2026, dấu ở `DAU`.

**Database phiên bản 24 (31/12/2026, đã chạy trên Vercel 02/01/2027, dấu ở `DAU`):** `024_nhan_vien_hoc_vien.sql` thêm 5 bảng, không đổi bảng cũ: `employees` và `students` (mỗi tài khoản một dòng, phần riêng của nhân viên, của học viên), `sponsor_members` (Leader tài trợ, trưởng nhóm), `sponsor_groups` (nhóm của trưởng nhóm), `policy_requests` (giảm giá, tài trợ chờ duyệt). `accounts` chỉ còn thông tin chung; họ tên, ngày thi vẫn ở `profiles`; tên nhóm, số suất vẫn ở `sponsor_records`. File tự tạo dòng `students` cho tài khoản đang có. Mã: `nhan-vien.ts`, quyền từng chức danh ở `quan-tri.md` mục Nhân viên.

**Database phiên bản 23 (31/12/2026):** `023_tai_tro.sql` thêm 3 bảng của tài trợ thành viên: `sponsor_records` (đợt, trường, câu lạc bộ, trưởng nhóm, cài đặt), `sponsor_codes` (mỗi mã một dòng), `sponsor_logs` (nhật ký). Luật chung với bản Sheet ở `scripts/apps-script/afi-luat.gs`, máy chủ `next/lib/may-chu/tai-tro.ts`. Đã chạy trên Vercel 02/01/2027, dấu ở `DAU`; bảng bắt đầu trống, mã của bản Sheet không dùng được ở đây (docs/luong/afi.md).

**Database phiên bản 22 (31/12/2026, đã chạy trên Vercel 02/01/2027, dấu ở `DAU`):** `022_ma_gioi_thieu.sql` thêm bảng `referral_codes` (mã giới thiệu lúc tạo tài khoản; để trống, mã ITTs của đợt dùng thử chỉ ở bản Google Sheet, anh chốt 31/12: bản này là dữ liệu sạch) và bảng `referral_code_uses` (tài khoản nào đã nhập mã nào, khóa ngoại `account_id` tới `accounts`, mỗi tài khoản một dòng cho mỗi mã; đếm lượt, xem ai dùng từ đây, không giữ số đếm riêng; rút lại gói chưa tới máy thì `traLuot` xóa dòng). Không đổi bảng đang có: từ 31/12 dev dặn chỉ được thêm bảng, không thêm cột, không sửa bảng cũ. Tháng Mentor được cấp là món mentor `item_code` `mm:<số tháng>` ở `order_items`.

**Database phiên bản 21 (30/12/2026):** `021_khoa_zoom.sql` thêm `mentor_rooms.zoom_keys` (dòng code `*`), 5 khóa Zoom và bộ cấu hình trước đó, mã hóa bằng DATA_KEY, để đổi được trong admin. Đã chạy trên Vercel 31/12/2026, dấu ở `DAU`. Mỗi lần đồng bộ có file bảng mới thì sửa `TREN_VERCEL`, `LAN_CUOI` ở `mo-ta.mjs` rồi `npm run so-do`: sơ đồ tô vàng các cột vừa thêm.

## Đề từng kỳ thi (phiên bản 17, 28/12/2026)

Anh chọn phương án 2: tách bảng `tests` theo kỳ thi, vì nhìn cột `data` không phân biệt được đề VSTEP, APTIS, TOEIC.

- **Cột nào lấy từ trường nào của app khai ở một chỗ:** `KY` trong `next/lib/may-chu/de-thi.ts`. Đọc, ghi, tìm đều qua file này, không viết riêng cho từng kỳ thi. App, trình soạn, gói học viên, nháp, lịch sử sửa vẫn dùng đề đúng hình dạng cũ, mã `de:<mã>`, `thi:<mã>` không đổi.
- **Một câu một dòng.** Đoạn nghe, bài đọc dùng chung nhiều câu nằm ở bảng đề (VSTEP: `conversations`, `talks`, `passages`; APTIS, TOEIC: mỗi kỹ năng một cột), câu trỏ tới bằng `part_number`, `group_number`. Trong các cột json của đề, `qs` là số câu.
- **Ghép lại phải đúng từng ký tự.** Trường chưa có cột thì vào `extra`; đề không theo mẫu thì giữ nguyên khối ở `extra._goc`, app vẫn đọc được. Đề trong mã nguồn không đề nào có `extra`; bài kiểm (`npm run kiem-don-vi`, `kiem-so-do`) báo ngay khi có trường mới chưa có cột.
- **Thêm trường cho đề, cho câu:** thêm cột bằng một phiên bản database mới (kèm `comment on`), thêm dòng vào `KY`, rồi `npm run so-do`.
- **Đề phải ghi kỳ thi** (ô Kỳ thi trong trình soạn, trường `exam`) hoặc gắn khóa `vstep-`, `aptis-`, `toeic-`. Thiếu thì không xuất bản, không nhập được, máy báo đúng tên đề. Đổi kỳ thi của đề thì đề sang bảng kia, `id` giữ nguyên.
- Mã đề không trùng giữa ba bảng là do máy chủ giữ (xóa mã cũ ở cả ba bảng rồi ghi, chung một giao dịch); database chỉ chặn trùng trong một bảng.
- **Lên từ phiên bản 16:** `017_tach_de_theo_ky_thi.sql` chép nguyên khối, `npm run tach-de` rã ra cột ngay sau lệnh nạp bài (Vercel tự gọi, chạy lại không sao). Đề cũ chưa ghi hay ghi sai kỳ thi vẫn nằm trong kho, app hiện như cũ, nhật ký triển khai liệt kê để vào trình soạn chọn lại.
- **Tìm câu trong admin:** chữ của bài đọc, đoạn nghe chung gom vào câu đầu nhóm (`search_text`).

## Nâng cấp database theo phiên bản

- Dùng migration chuẩn: thư viện `node-pg-migrate`, mỗi phiên bản là một file `next/bang/NNN_ten_viec.sql`, chạy đúng một lần, theo thứ tự. Các file còn thiếu chạy chung một giao dịch: hỏng ở đâu thì database đứng nguyên như trước khi chạy.
- Sổ ghi đã chạy file nào do thư viện tự giữ ở `migrations.pgmigrations`, ngoài schema `public` nên không lẫn với bảng của app. Không sửa tay, không xóa: mất sổ thì lần triển khai sau dừng lại. Sao lưu bằng `pg_dump` thì lấy cả hai schema, không thêm `-n public`.
- `npm run tao-bang` bọc thư viện này để thêm: chép sổ kiểu cũ (`app_migrations`) sang một lần, dừng khi gặp database của ứng dụng khác, `--xem`, `--toi`, `--moi`. Kết nối thẳng tới Neon, không qua bộ gom, để khóa chống chạy hai lượt giữ được; lượt sau chờ tối đa một phút.
- **Từ bản 22 chỉ thêm bảng, không thêm cột, không sửa bảng đang có** (dev dặn, anh chuyển lời 31/12/2026). Cần ghi thêm về một dòng cũ thì tạo bảng mới nối tới id của dòng đó, như `referral_code_uses`. `kiem-bang` chặn `alter table`, `drop table` lên bảng cũ.
- Đổi bảng thì **tạo file mới** (`npm run tao-bang -- --moi ten-viec`), không sửa file đã chạy, vì không ai chạy lại nó: database thật và database mới sẽ khác nhau. `kiem-bang` giữ dấu các file đã chạy thật, triển khai xong thì thêm dấu file mới vào đó. Chỉ thêm; bỏ hay đổi tên cột thì làm hai lần triển khai (thêm cột mới và chép sang trước, bỏ cột cũ sau), vì lúc triển khai bản mới và bản cũ cùng chạy vài phút.
- Lần đầu database phải trống: thấy bảng của ứng dụng khác thì lệnh dừng, triển khai báo hỏng.
- Vercel tự nâng cấp khi triển khai bản chính. Database mới hơn mã (vừa quay về bản triển khai cũ) thì lệnh dừng và báo.
- `/api/suc-khoe` trả `phienBan` (database đang ở) và `phienBanCan` (mã cần); thiếu thì `ok: false`.
- Lùi phiên bản: khôi phục từ bản sao của Neon, không viết lệnh lùi.

## Khóa chính uuid (phiên bản 8, 28/12/2026)

- Anh yêu cầu: khóa chính `id` là uuid hết, không để chữ hay số. Khóa ngoại đổi theo. Bảng mới cũng vậy: `id uuid primary key default gen_random_uuid()`.
- Mã có nghĩa (mã khóa, bài, đề, đơn, hồ sơ, lượt gặp...) nằm ở cột `code`, không trùng. **App, admin, file bài vẫn gọi bằng mã này dưới tên `id`**; máy chủ đổi qua lại (`code id` trong câu select). uuid không ra khỏi máy chủ.
- Cần biết trước sau thì dùng cột số tự tăng (`content_versions.version_number`, `content_changes.change_number`), không xếp theo `id`. Cột `last_changed_version` là số bản xuất bản, không phải khóa ngoại.
- Xuất bản lại một bài, một đề thì `id` của bài, đề giữ nguyên; `id` của câu thì đổi.
- Chưa có cột `id`: `lesson_parts`, `content_packs` (khóa ghép), `content_drafts` (tên là khóa), `orphan_lessons` (không khóa). Chờ anh quyết.
- **Phiên bản 8 tới 17 đã chạy trên Vercel tối 28/12/2026** (anh chọn không tạo bản lưu Neon). File 001 tới 017 không sửa nữa, dấu nằm ở `DAU` trong `next/scripts/kiem-bang.mjs`. Không Rollback Vercel về bản trước lần này: mã cũ không đọc được bảng mới. Lần sau đổi tên, bỏ cột cũng vậy: máy chủ báo lỗi từ lúc nâng cấp tới lúc bản mới lên; lệnh sau bước nâng cấp hỏng thì sửa rồi triển khai lại ngay.
- **Phiên bản 18** (`018_dong_y_dieu_khoan.sql`, giờ học viên đồng ý điều khoản) đã chạy trên Vercel 29/12/2026, dấu đã có trong `DAU`. Lần đồng bộ 30/12/2026 không có file bảng mới.
- **Phiên bản 19, 20, 21** chạy trên Vercel 04:34 ngày 31/12/2026, chỉ thêm 7 cột và một trạng thái của `orders.status`; không tạo bản lưu Neon. Đo sau khi máy chủ về cùng vùng với database: ô đăng nhập quản trị hiện sau 2,7 giây lần đầu, 1,4 giây lần sau (trước 26 và 4 giây); `/api/suc-khoe` 0,3 tới 0,7 giây.

## Tên bảng, tên cột (phiên bản 9, 28/12/2026)

- Anh yêu cầu: bảng không còn tiền tố `app_`; mỗi cột một tên tiếng Anh gọn, dễ hiểu; có chú thích trong source. Bảng cũ sang tên mới: đọc mục 1 của `next/bang/009_dat_ten.sql`. Các file 001 tới 008 dùng tên cũ, không sửa.
- Đọc cả cấu trúc hiện tại kèm chú thích từng cột trong một file: `docs/so-do-database/cau-truc.sql` (sinh ra bởi `npm run so-do`). Chú thích cũng nằm trong database (`comment on`), mở bằng công cụ nào cũng thấy.
- Quy ước: mã chữ là `code`; số thứ tự là `sort_order`; lúc tạo `created_at`, lúc sửa `updated_at`; cột tận cùng `_by` là tên người gõ tay; học viên ẩn danh là `learner_key`; phần chung một ô JSON là `data`. Cùng nghĩa thì cùng tên ở mọi bảng, khác nghĩa thì khác tên. Không dùng từ khóa dành riêng của PostgreSQL (`kiem-bang` chặn).
- Thêm bảng, thêm cột: viết `comment on` trong cùng file nâng cấp, thêm lời mô tả ở `mo-ta.mjs`, `vi-sao.mjs`. `npm run kiem-so-do` báo chỗ thiếu.
- App, admin vẫn gửi, nhận tên trường như cũ; chỉ câu lệnh SQL trong `lib/may-chu/` đổi. Trường bên trong cột `data`, giá trị `de`, `thi` không đổi.
- Không còn tiền tố nên database của app phải riêng, không dùng chung với web giới thiệu.

## Bỏ `settings`, `cache`, `schema_migrations` (phiên bản 10, 28/12/2026)

Anh yêu cầu bỏ ba bảng này, phần còn dùng chuyển sang chỗ khác. Dữ liệu cũ được `010_bo_ba_bang.sql` chép sang; gặp cài đặt lạ thì dừng, không xóa.

| Trước | Nay |
|---|---|
| `settings`: danh sách Mentor, thống kê | `mentors`, mỗi Mentor một dòng |
| `settings`: phòng Zoom, ca đang mở | `mentor_rooms`, mỗi phòng một dòng |
| `settings`: giờ trực, mã dùng thử, tình hình trong ngày | dòng `code = '*'` của `mentor_rooms` (phiên bản 10 tới 13 là bảng `mentor_desk`) |
| `cache`: đếm sai mật khẩu, gửi dồn | `rate_limits`, tới phiên bản 11 thì bỏ (mục dưới) |
| `cache`: tên phòng, vé gọi Zoom | `mentor_rooms.zoom_cache`, dòng `*` |
| `schema_migrations` | sổ của `node-pg-migrate`, ngoài các bảng của app |

- `lib/may-chu/kho-mentor.ts` đổi qua lại giữa tên cũ (`MENTOR_CFG`, `ROOM_p1`...) mà `mentor.ts` dùng và cột trong bảng. Thêm một cài đặt mới thì sửa cả chiều đọc và chiều ghi ở file này, không thì máy chủ báo lỗi.
- Xóa Mentor ở admin: dòng vẫn còn với `in_team` là false để giữ thống kê, mã đăng nhập bị xóa.

## Dữ liệu học (`learning_records`, phiên bản 15, 28/12/2026)

Anh yêu cầu bỏ `data`, `temp_password_issued_at`, `temp_password_used_at`, `failed_logins` khỏi `accounts`.

- **`data` thành `learning_records`:** mỗi bài học, đề đã làm, câu sai, khóa đã mua, đơn, mục cài đặt là một dòng. App không đổi, vẫn gửi và nhận cả gói; `lib/may-chu/hoc.ts` chẻ lúc lưu (`che`), ghép lúc trả (`ghep`).
- **Ghép chỉ đọc `state` và `sort_order`.** Các cột `is_done`, `correct_count`, `total_count`, `score`, `last_activity_at` tính từ `state` để tra cứu, sửa tay các cột này không đổi gì trên app. `state` là `json`, không đổi sang `jsonb` (mất thứ tự, không nhận vài ký tự).
- **Không mất dữ liệu:** trước khi ghi, máy chủ ghép thử; lệch thì giữ nguyên cả gói ở một dòng `raw`. Mục mới của app tự thành dòng `setting`, không cần sửa máy chủ. Muốn chẻ nhỏ thêm một mục thì thêm vào `CON`.
- **Lưu:** chỉ ghi dòng đổi, xóa dòng không còn trong gói, chung giao dịch với `accounts.revision`. Câu trả lời quá 3,5 MB thì trả bản nén. Mục quá 3.000 phần tử để nguyên một dòng.
- **Tài khoản có từ trước:** `015_don_accounts.sql` chép gói cũ thành dòng `raw`, `npm run tach-ho-so` chẻ ra ngay sau đó (Vercel tự gọi).
- **Mật khẩu tạm:** trung tâm cấp, dùng một lần thì thành mật khẩu chính. App nhắc đổi ở lần vào đó. Các giới hạn đăng nhập còn lại chờ phương án của anh (docs/04, danh sách trước khi mở bán). Bản Google Sheet (`tk.gs`) giữ luật cũ.

## Gộp bảng Mentor (phiên bản 14, 28/12/2026)

Anh yêu cầu gộp `mentor_desk` vào `mentor_rooms`, `mentor_credits` vào `mentor_sessions`.

- **`mentor_rooms`:** mỗi phòng một dòng, thêm đúng một dòng `code = '*'` giữ cài đặt chung. Đọc danh sách phòng thì lọc `code <> '*'`. Database từ chối dòng phòng mang cài đặt chung và ngược lại.
- **`mentor_sessions`:** lần cộng bù là một dòng `status = 'credit'`, `credited_session_id` trỏ tới lượt được bù (trống là cộng tay). Một lượt bù nhiều lần được.
- **Mọi câu đọc lượt gặp phải loại `status = 'credit'`** hoặc nêu rõ trạng thái cần lấy, không thì hàng chờ và số lượt bị sai. Ghi lần cộng qua `CONG_BU` ở `kho-mentor.ts`. `kiem-api` có ca cộng bù để bắt lỗi này.

## Bỏ `rate_limits`, `homework_images` (phiên bản 11, 28/12/2026)

Anh yêu cầu bỏ hai bảng này. Việc chặn vẫn giữ, chỉ đổi chỗ đếm:

| Chặn gì | Mức | Đếm ở đâu |
|---|---|---|
| Đăng nhập của học viên | chờ phương án của anh | bỏ cột đếm từ phiên bản 15 |
| Dò mật khẩu quản trị, mã Mentor | 20 mật khẩu khác nhau trong 10 phút từ một mạng | `mentor_rooms.failed_logins` dòng `*`, giữ 500 mạng, ưu tiên mạng đang bị chặn |
| Tạo tài khoản hàng loạt | 600 tài khoản một giờ, cả hệ thống | đếm dòng mới ở `accounts` |
| Gửi bài nộp dồn | 60 lượt trong 6 giờ mỗi học viên; người mới bị chặn khi cả hệ thống có 400 bài một giờ | đếm ở `homework`, theo `data.luot` (giờ của từng lần nộp) |
| Gửi hồ sơ thi dồn | 20 lượt trong 6 giờ mỗi học viên, 200 lượt một giờ cả hệ thống | đếm lịch sử trong `exam_registrations.data.hist` |

- Hai mục gửi dồn chỉ đếm lượt đã nhận: gửi sai, gửi lại y hệt không tính. Học viên xóa hồ sơ thi vừa gửi thì thông tin mất ngay, còn cái vỏ trống có `data.an` để vẫn đếm được, dọn sau 6 giờ; danh sách không hiện dòng này. Đổi câu "Học viên gửi thông tin", "Học viên sửa thông tin" thì sửa ở hằng `GUI`, `SUA` trong `thi.ts`.
- Xóa bài, hồ sơ quá 12 tháng: mỗi máy chủ tự nhớ, 6 giờ làm một lần (`toiLuot`).
- `homework.images` là danh sách ảnh theo thứ tự (`bytea[]`, tối đa 3). Đọc danh sách bài thì chọn đúng cột `data`, không `select *`, không thì kéo cả ảnh. Một ảnh: `images[số ảnh + 1]`.

## Món trong đơn, thanh toán (phiên bản 12, 28/12/2026)

Anh gửi mẫu `payments`, `payment_events` và yêu cầu tách `order_items` khỏi `orders`. Khóa chính để uuid như mọi bảng khác (mẫu ghi bigint).

- `order_items`: mỗi món một dòng, app gửi trong trường `items` khi tạo đơn (`views/checkout.js`). Cột `orders.item_summary` đã bỏ; admin vẫn thấy câu "mua gì", máy chủ nối từ tên các món. App bản cũ, đơn cũ, đơn nhập từ Sheet hay món gửi sai thì thành một món `other`. Tổng `price` trừ `orders.total_amount` là phần được giảm trên cả đơn.
- `payments`: chuyển khoản nhân viên xác nhận là `provider = 'bank_transfer'`, `ghiTien` trong `lib/may-chu/don.ts` ghi cho khớp mỗi khi đơn đổi. Còn thiếu tiền thì `amount` là phần đã nhận; hoàn tiền xong mà mua lại thì thêm dòng mới (`merchant_ref` thêm `-2`). Tiền đang giữ là tổng `amount` của các dòng `succeeded`.
- `payment_events`: chưa có dòng nào tới khi nối cổng. Khi nối VNPay, MoMo: thông báo tới thì ghi bảng này trước (trùng `event_key` thì bỏ qua), kiểm chữ ký, khớp `payments` bằng `merchant_ref`, rồi mới đổi đơn. Đơn trả qua cổng thì dòng `bank_transfer` đang chờ phải thành `expired`, sửa `ghiTien` cùng lúc, không thì tính tiền hai lần. Hoàn một phần, mã giao dịch hoàn: chưa có chỗ ghi.
- Số tiền và giá từng món vẫn do app gửi lên, máy chủ chưa tự tính lại theo bảng giá.

## Tài khoản và hồ sơ (28/12/2026)

- `accounts`: số đăng nhập, mật khẩu, máy đã vào. Tiến độ học ở `learning_records` (mục dưới). `profiles`: họ tên trên tài khoản (`registered_name`), tên hiển thị, họ tên đầy đủ, số liên hệ, email, ngày thi, trình độ mục tiêu, mỗi thứ một cột.
- Khóa chính là `id` kiểu uuid (anh yêu cầu 28/12/2026), không dùng số điện thoại. `login_phone` là số đăng nhập, không trùng; đổi số thì hồ sơ, tiến độ, khóa được cấp vẫn nối đúng. Chưa có nút đổi số trong admin.
- Quan hệ 1 - 1: hồ sơ dùng chung `id` với tài khoản, khóa ngoại hai chiều. Thiếu một bên thì database từ chối, xóa tài khoản thì hồ sơ xóa theo.
- App không đổi, vẫn gửi và nhận cả gói như với Google Sheet. `lib/may-chu/ho-so.ts` tách ra cột lúc lưu, ghép lại lúc trả. Ô trống, ngày sai, chữ quá 200 ký tự thì ở lại trong gói.
- Từ phiên bản 9 không bấm Rollback trên Vercel về bản triển khai trước đó: bản cũ còn đọc cột đã bỏ. Tài khoản cũ được `npm run tach-ho-so` tách một lần, Vercel tự chạy khi triển khai.
- **Khóa trung tâm cấp** (phiên bản 13, anh yêu cầu gộp `account_grants` vào `accounts` bằng `is_granted`): mỗi lần cấp là một đơn 0 đồng, `orders.status = 'granted'`, món ở `order_items`, lý do ở `note`, `processed_at` là lúc app học viên nhận, không có dòng `payments`. Đọc, ghi ở `tai-khoan.ts` (`cap`, `ghiCap`). `accounts.is_granted` chỉ để lọc nhanh, `danhDau` giữ cho khớp.
- Cấp trước cho số chưa có tài khoản: đơn để trống `account_id`, tìm theo `buyer_phone`, tài khoản tạo xong tự nối. Không tạo sẵn tài khoản.
- Đếm doanh thu, số món đã bán: lọc `status = 'paid'`. `don.ts` bỏ qua mọi đơn `granted`.
- Xóa tài khoản bằng SQL: đơn còn lại, `account_id` trống. Lần cấp chưa nhận sẽ thuộc về người đăng ký lại số đó, không muốn thì thu lại trước khi xóa.
- `orders.account_id` mới ghi cho đơn được cấp. Với đơn mua, `buyer_phone` là số người mua tự gõ, không phải khóa nối.
- Thêm ô cá nhân mới: thêm cột bằng phiên bản mới, thêm một dòng ở `TRUONG` và `COT_HO_SO` (`ho-so.ts`), câu đọc `tim` (`tai-khoan.ts`), lời mô tả (`mo-ta.mjs`).
- Tên, số, email người mua ghi trong từng đơn (`orders`, `buyer`, `itts-ord-wait`) là thông tin của đơn, vẫn nằm trong `data`.

## Biến môi trường

Danh sách và giải thích: `next/.env.example`. Bắt buộc: `URL_DATABASE`, `MENTOR_KEY`, `DATA_KEY`. Giá trị chỉ nhập ở Vercel › Settings › Environment Variables, không gửi qua chat, không đưa vào repo.

- `DATA_KEY` mã hóa số giấy tờ ở Đăng ký thi. **Mất khóa là mất các số đó**: giữ một bản ở nơi an toàn, tách khỏi bản sao lưu database.
- Đổi khóa: đặt khóa mới vào `DATA_KEY`, khóa cũ vào `DATA_KEY_CU`.
- Bản thử (Preview) dùng database riêng; Vercel chỉ tự tạo bảng khi triển khai bản chính.
- `URL_DATABASE` lấy địa chỉ có bộ gom kết nối (Neon ghi là pooled).

## Repo bản chép cho Vercel (anh chốt 26/12/2026)

Project Vercel của app nối với một repo riêng tư chép từ repo này. **Repo này là bản gốc, chỉ sửa mã ở đây.** **Đẩy `main` xong thì dừng, không tự đẩy sang bản chép** (anh chốt 28/12/2026). Chỉ khi anh nói "đồng bộ" hoặc "deploy" mới chạy `scripts/day-ban-chep.sh <địa chỉ>` để xem trước, thêm `--day` để đẩy; đẩy xong Vercel tự triển khai.

- Bản chép không có `.github/workflows`, để việc đưa lên GitHub Pages và lấy bài OLMS không chạy hai lần.
- Có ai sửa thẳng trên bản chép thì lệnh dừng và kể tên file, không ghi đè. Đưa chỗ sửa đó về bản gốc rồi chạy lại.
- Không workflow nào tự đẩy sang bản chép. Bài OLMS tự về `main` mỗi sáng cũng chờ tới lần anh nói đồng bộ.
- Bản trên Vercel vì vậy có thể cũ hơn `main`. Báo cáo ghi rõ "chưa lên Vercel, chờ anh nói đồng bộ".
- Đổi bảng phải chia hai đợt (thêm cột trước, bỏ cột cũ sau) thì chỉ đẩy đợt 2 lên `main` sau khi đợt 1 đã chạy trên Vercel. Một lần đồng bộ lấy hết `main`, gộp hai đợt thì mã cũ đọc cột đã mất trong lúc build.

## Đưa lên lần đầu

**Đã làm 27/12/2026** (bước 1 đến 3, và `/api/suc-khoe` trả `ok`). Database ở phiên bản 3, nạp 13 khóa, 184 bài học, 2.108 phần, 112 đề luyện, 10 đề thi thử, 10.573 câu và trang học; gói bài tải từ mạng khớp bản nạp từ mã nguồn. Bản này để thử: học viên và đội ngũ vẫn dùng bản GitHub Pages. Còn bước 4 (đi thử có ghi dữ liệu, cần nhánh Neon riêng) và bước 5.

1. Vercel: tạo project mới từ repo app, Root Directory `next`, giữ bật "Include files outside the root directory", Node 22.
2. Tạo PostgreSQL (Vercel Storage › Neon, vùng Singapore), nối vào project. **Vùng chạy hàm (`regions` ở `next/vercel.json`) phải trùng vùng database.** Database đang dùng nằm ở Mỹ (iad1), Neon không cho đổi vùng sau khi tạo; tới 30/12/2026 hàm lại chạy ở Singapore nên mỗi câu truy vấn mất thêm khoảng 230 ms, trang quản trị mở lần đầu hơn 25 giây. Nay `regions` là `iad1`. Dời database về Singapore: docs/04 dòng 14h.
3. Điền biến môi trường. Lệnh build `vercel-build` build, tự tạo bảng, rồi đưa mọi bài học và đề vào database.
4. Mở `/api/suc-khoe` thấy `ok`, rồi đi thử tạo tài khoản, đặt đơn, hỏi Mentor, xuất bản **trên bản thử có database riêng** (nhánh Neon, tự chạy `npm run tao-bang` với địa chỉ của nhánh đó; xem lại biến môi trường Preview không trỏ vào database chính). Database chính để trống: lệnh nhập từ Sheet từ chối khi bảng đã có dữ liệu.
5. Tên miền `app.thetutors.edu.vn`: đã trỏ 28/12/2026, đang chặn Google (docs/04 dòng 8g).

## Máy chủ thử cho bản mittomap.github.io (anh chọn 01/01/2027)

Bản GitHub Pages đội ngũ dùng thôi lưu ở Google Sheet, chuyển sang máy chủ và database **riêng** trên Vercel: project `itts-thu` (Root Directory `next`), database Neon riêng, `MENTOR_KEY` và `DATA_KEY` riêng. Không chung gì với app.thetutors.edu.vn. Trang vẫn do GitHub Pages phát, chỉ đổi `MENTOR_ROOM.api`.

- Project `itts-thu` **không nối Git** (anh báo 02/01/2027: tài khoản GitHub mittomap là của một thành viên trong đội, không nối lên Vercel được). Repo này công khai nên mỗi lần triển khai, Vercel tự tải mã của `main` về rồi dựng; không tự chạy theo lần đẩy, ai sửa phần máy chủ (`next/lib`, `next/app/api`, `next/bang`, `afi-luat.gs`) thì triển khai lại. Chưa chạy lần nào, chờ database được nối. Trang và bài học vẫn xem ở mittomap.github.io.
- Chép dữ liệu: `scripts/apps-script/chuyen.gs` gửi, `next/app/api/nhap-sheet` nhận rồi gọi `nhap.ts`. Cửa nhận chỉ mở khi có biến `NHAP_SHEET=1` và **mỗi lượt nhận xóa dữ liệu cũ rồi nhập lại**: không đặt biến này ở app.thetutors.edu.vn. Gọi: `POST /api/nhap-sheet` với `viec=goi`, `key=<MENTOR_KEY của máy chủ thử>`, `che=thu` (chép thử, Sheet vẫn chạy) hoặc `che=that` (chép lần cuối, Sheet thôi ghi và chuyển tiếp mọi yêu cầu sang máy chủ thử). Chuyển thật xong thì gỡ `NHAP_SHEET`.
- Khóa Zoom không nằm trong dữ liệu chép: nhập lại một lần trong admin.
- Quay về Sheet: xóa thuộc tính `CHUYEN_XONG` ở Apps Script. Dữ liệu ghi ở máy chủ thử sau lúc chuyển không tự về.
- Kiểm: `npm run kiem` (phần `kiem-nhap.mjs`).

## Chuyển hẳn (chỉ khi anh chốt ngày)

1. Báo đội ngũ ngưng dùng trong lúc chuyển. Chặn ghi vào Sheet: thêm dòng đầu `doPost` trả `{"ok":false,"error":"busy"}`, rồi Manage deployments › sửa **đúng bản triển khai đang dùng** › New version. Không Archive: giữ địa chỉ để còn đường quay về. Không chặn cả `doPost` thì ít nhất đặt `AFI_DICH` (docs/luong/afi.md, mục Máy chủ) để một mã tài trợ không dùng được ở hai bản.
2. Apps Script: dán `next/scripts/xuat-sheet.gs`, chạy `xuatDuLieu`, tải file về máy. File có số điện thoại, số giấy tờ: không gửi qua chat, xong thì xóa.
3. `npm run nhap-sheet -- <file>`: đếm lại từng bảng, lệch thì không ghi gì. Xuất Sheet thêm một lần rồi chạy với `--so-sanh`, làm **trước khi trỏ tên miền**: liệt kê dòng thiếu và dòng Sheet sửa sau lần xuất đầu. Giờ sửa chỉ so được ở tài khoản, đơn, đăng ký thi, bài nộp; các phần khác chỉ thấy dòng mới. Có lệch thì tạo database trống khác rồi nhập lại từ file mới nhất. `docMa` ở `/api/suc-khoe` phải là true.
4. Nhập lại nội dung đã xuất bản nếu có; đặt lại mật khẩu quản trị, khóa Zoom ở biến môi trường (không có trong file).
5. Trỏ tên miền. `appUrl` trong Quản trị web đổi sang địa chỉ mới; chạy đồng bộ web. Bản GitHub Pages đặt `MENTOR_ROOM.api` sang `<địa chỉ mới>/api/may-chu` để ai mở link cũ vẫn dùng chung dữ liệu.
6. Bỏ bài khỏi mã nguồn (mục Kho bài). Sửa theo: câu hướng dẫn trang Xuất bản (chữ đã tự đổi ở bản Next: `next/khach/chu-xuat-ban.js`); `scripts/tester-that.js`; trang gom link; QR; docs/03.

Dữ liệu nằm riêng trong từng trình duyệt (học thử, nháp admin, yêu cầu tư vấn) không theo sang tên miền mới. Tài khoản tạo bằng số điện thoại thì theo.

**Quay về:** trong vài giờ đầu, trỏ tên miền về bản cũ, Manage deployments chọn lại phiên bản Apps Script trước đó. **Không có lệnh chép ngược từ Postgres về Sheet**: đơn, đăng ký thi mới phải gõ tay, tài khoản mới và mật khẩu vừa đổi phải cấp lại. Đã có đơn mới thì nên sửa lỗi tại chỗ thay vì quay về.

**Sao lưu:** bật khôi phục theo thời điểm của nhà cung cấp, kèm `pg_dump` mỗi tuần, thử khôi phục một lần trước khi bán thật.
