# Luồng bản Next.js + PostgreSQL

> Luồng của repo [app]. Bảng chọn luồng: `docs/00-so-do-tri-thuc.md`. Đổi file, lệnh chính thì sửa file này cùng lần đẩy.

Thư mục `next/` là app học viên, trang quản trị, Cổng Mentor và máy chủ chạy trên **Next.js**, dữ liệu trong **PostgreSQL** (anh yêu cầu 24/12/2026). Thay cho GitHub Pages + Google Apps Script + Google Sheet khi anh quyết chuyển hẳn. **Chưa chạy trên mạng**: chưa có project Vercel và database cho app. Đội ngũ vẫn dùng bản cũ, hai bản cùng một mã giao diện.

## Đã đổi gì, chưa đổi gì

| Phần | Bản Next.js |
|---|---|
| Trang, tiêu đề, thẻ chia sẻ, màn mở đầu | Next.js dựng sẵn hơn 190 trang; địa chỉ như cũ |
| Màn hình (bài học, thi thử, admin...) | **Vẫn là mã trong `src/`**, chưa viết lại bằng React. Trang không tải React xuống máy học viên để máy yếu, 3G khỏi chậm. Viết lại thì làm từng màn, sau khi chuyển hẳn |
| Máy chủ (tài khoản, đơn, thi, bài nộp, Hỏi Mentor, trợ lý bé, phản ánh) | Viết lại bằng TypeScript, cùng cách hỏi đáp với `scripts/apps-script/*.gs` nên giao diện không phải đổi |
| Xuất bản nội dung | Bấm nút trong admin là lên ngay, có lịch sử, dùng lại bản cũ được (bản tĩnh: vẫn tải file, đẩy lên GitHub) |
| Yêu cầu tư vấn (`itts-consults`), nháp admin | Vẫn nằm trong trình duyệt như bản cũ, chưa lên máy chủ |

## File

| Đường dẫn | Việc |
|---|---|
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
- Sửa `src/` thì cả hai bản cùng có; không chép mã giao diện vào `next/`. Khác nhau giữa hai bản hỏi `window.ITTS_MAY_CHU`.
- Thêm file JS vào `dev.html`, `admin.html`: `chuan-bi.mjs` tự đọc danh sách, không phải khai thêm.
- **Không chạy Sheet và Postgres song song cho học viên thật**: hai bên không đồng bộ với nhau.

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
