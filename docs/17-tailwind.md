# Tailwind CSS trong app

> Lập 29/12/2026, anh yêu cầu "chuyển qua tailwindcss". Áp cho app học viên, trang quản trị, trình soạn, Cổng Mentor; chung cho bản GitHub Pages và bản Next.js. Web giới thiệu (repo itts-app-web-info) không đổi.

## 1. Luật khi làm giao diện mới

1. **Dùng thành phần có sẵn trước** (`.btn`, `.card`, `.tag`, `.sh-seg`, `A.pageHead`...). Không ghép lại nút, thẻ bằng lớp Tailwind.
2. **Bố cục, khoảng cách, cỡ chữ, màu riêng của một chỗ: ghi lớp Tailwind** ngay trong `className` (`next/man/`) hoặc `class="..."` (`src/js`, `src/admin`). Không thêm lớp mới vào `app.css` cho việc này.
3. **Viết CSS tay** (`src/css/app.css`, `src/admin/admin.css`, `studio.css`) chỉ khi thuộc mục 4.
4. Thêm, bớt lớp xong chạy `./scripts/build.sh` (tự sinh CSS), rồi `node scripts/tailwind-test.js`.

## 2. Đọc tên lớp

| Viết | Nghĩa |
|---|---|
| `p-3`, `gap-2.5`, `mt-1`, `w-0.25` | 1 đơn vị = 4px: 12px, 10px, 4px, 1px |
| `text-14`, `rounded-12` | Ghi thẳng số px (khác Tailwind gốc) |
| `text-ink2`, `bg-soft2`, `border-line` | Màu theo biến đầu `app.css`; đổi màu theo khóa, theo bé vẫn chạy |
| `max-640:hidden`, `min-760:flex` | Từ 640px trở xuống, từ 760px trở lên, đúng số như `@media` |
| `can-hover:bg-soft` | Chỉ khi máy có chuột |
| `[&.on]:bg-red` | Khi chính phần tử đó mang lớp trạng thái `on` |
| `[&_b]:text-20`, `[&>span]:text-mute` | Thẻ con bên trong |
| `text-[13.5px]`, `grid-cols-[1fr_auto]` | Trị lẻ; dấu cách viết thành `_` |

Màu, cỡ chữ, bo góc, mốc màn hình khai ở `src/css/tailwind.css`; ngoài đó ra là không có: `sm:`, `md:`, `text-lg`, `shadow-md`, `bg-gray-100`, `dark:` của Tailwind gốc không ra kiểu nào, `tailwind-test.js` báo.

## 3. Máy dựng thế nào

- `next/scripts/goi-css.mjs` quét mã giao diện, sinh `src/css/tien-ich.css` (app học viên) và `src/admin/tien-ich-qt.css` (quản trị, Cổng Mentor). Hai file SINH RA, có vào git, không sửa tay. Nạp **sau** CSS viết tay nên lớp Tailwind thắng khi cùng độ mạnh.
- `build.sh` và `npm run chuan-bi` cùng gọi; dòng đầu file có dấu của các tên lớp đang dùng, nên máy chưa `npm ci` vẫn dựng được khi không thêm, bớt lớp. Gộp main bị xung đột ở hai file này thì lấy bản nào cũng được rồi chạy lại `build.sh`. CI chạy `goi-css.mjs --kiem`.
- Không dùng phần đặt lại kiểu gốc (preflight): `app.css` đã lo, bật lên là lệch toàn app.
- Máy quét đọc chữ nguyên vẹn: **không ghép tên lớp từ biến** (`'gap-' + n`). Cần đổi theo điều kiện thì viết đủ hai tên, đặt ngay trong `className`, `class`: `on ? 'bg-red' : 'bg-soft'`.
- Lớp viết tay không được trùng tên lớp Tailwind. Đã đổi: `.grid` thành `.luoi`, `.sticky` thành `.dinh-tren`, `.ring` thành `.vong-pt`, `.blur` thành `.an-chu`.

- Một chuỗi lớp dài lặp từ 3 nơi trở lên thì gom thành thành phần React hoặc một lớp trong `app.css`.

## 4. Chỗ còn CSS viết tay, và vì sao

| Loại | Vì sao giữ |
|---|---|
| Thành phần dùng ở nhiều nơi (`.btn`, `.card`, `.tag`, `.field`...) | Sửa một chỗ đổi mọi nơi; trải ra thành lớp thì mỗi nút dài mười mấy lớp và dễ lệch nhau |
| Kiểu theo ngữ cảnh (`.exam .q-body`, `:has(...)`, `.shell` theo trang) | Phụ thuộc khối bao ngoài |
| Chuyển động (`@keyframes`), nền chuyển màu, họa tiết từng bé | Tailwind không diễn tả gọn hơn |
| Lớp ghép tên lúc chạy (`er-t-` + màu, `b-` + loại) và lớp nằm trong nội dung bài học | Máy quét không thấy đủ tên |
| Lớp web giới thiệu lấy về: `src/js/goal-calc.js`, `admin.css`, phần trang tài trợ của `app.css` | Web chép nguyên file và CSS; web không có Tailwind. **`goal-calc.js` không dùng lớp Tailwind** |

Tên lớp cũ còn đứng cạnh lớp Tailwind (`k1-t grid gap-5`) là móc cho mã JavaScript, bài kiểm, tour, clip của web tìm phần tử; đừng xóa khi chưa `grep`.

## 5. Kiểm

`node scripts/tailwind-test.js` (1 giây; smoke-test tự gọi) hỏng khi: hai file sinh ra cũ hơn mã; lớp gõ sai không ra kiểu nào; lớp viết tay trùng tên; biến thể nhắc một lớp không còn ai mang.
