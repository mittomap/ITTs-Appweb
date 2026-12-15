# Admin bản thật (Next.js + TypeScript)

Trang quản trị viết lại để chạy trên máy chủ thật. Code nằm ở thư mục `admin-next/`, tách hẳn khỏi app demo
(`index.html`, `admin.html`, `src/`), nên trang GitHub Pages và artifact không bị ảnh hưởng.

## Trạng thái (14/12/2026)

| Giai đoạn | Nội dung | Trạng thái |
|---|---|---|
| 1 | Khung trang (menu, thanh trên, thanh lưu), Bảng điều khiển, **mọi trang sửa nội dung dạng bảng / biểu mẫu** (52 khóa dữ liệu, cùng nhãn chữ với admin cũ), tìm kiếm toàn bộ nội dung, Xuất bản & sao lưu, Lịch sử thay đổi, API nội dung, kho dữ liệu dạng file | **Xong** |
| 2 | Trình soạn trực quan Khóa học / Luyện tập / Thi thử (port `src/admin/studio.js`: cây nội dung, kéo thả, xem trước như học viên, kiểm lỗi trước khi xuất bản) | Chưa làm. Tạm thời `/soan/...` liệt kê nội dung và mở bảng sửa chung |
| 3 | Phản ánh, Yêu cầu tư vấn, Hồ sơ đăng ký thi, Nội dung cần xem lại, Hướng dẫn sử dụng + tour, Sổ tay bằng ảnh; đăng nhập và phân quyền; kho PostgreSQL/Supabase; kho ảnh | Chưa làm. Các trang này hiện báo rõ “Đang chuyển sang bản mới” và vì sao |

## Chạy trên máy

```sh
cd admin-next
npm install
npm run sync          # lấy từ app demo: cấu hình trình sửa (menu, nhãn, icon, khóa), nội dung gốc, CSS, logo
npm run dev           # http://localhost:3000
npm run build && NODE_PATH=$(npm root -g) npm run smoke   # mở mọi trang + thử sửa → lưu → xuất bản
```

Biến môi trường: `DATA_BACKEND` (mặc định `file`), `DATA_DIR` (thư mục lưu bản nháp / bản xuất bản / lịch sử, mặc định `admin-next/.data`),
`NEXT_PUBLIC_APP_URL` (link nút “Mở app”).

## Kiến trúc

```
admin-next/
  data/seed/            nội dung gốc (content.json) + danh sách chọn (meta.json), sinh bằng npm run seed
  scripts/              export-seed.mjs, sync-styles.mjs, smoke.mjs
  src/app/              Next.js App Router: [[...slug]] (mọi trang), api/content/* (API nội dung)
  src/lib/content/      CONTENT_KEYS và kiểu dữ liệu chung
  src/lib/schema/       cấu hình trình sửa: sections.ts (menu, mục), labels.ts (nhãn chữ), enums.ts (ô chọn),
                        paths.ts (đi theo đường dẫn dữ liệu), routes.ts (sơ đồ URL)
  src/lib/data/         lớp dữ liệu: repository.ts (interface), file-repository.ts, index.ts (chọn kho)
  src/state/            bản làm việc trên trình duyệt (ContentStore) + Provider
  src/components/ui/    icon line chung, hộp thoại + thông báo (cùng kiểu app)
  src/components/shell/ khung trang
  src/components/editor/ trình sửa chung: FieldInput, bảng, map, biểu mẫu, trang sửa, trang gộp
  src/components/pages/ Bảng điều khiển, Xuất bản, Lịch sử, Tìm kiếm, Router, trang chờ
  src/styles/legacy/    CSS chép từ app (KHÔNG sửa tay, chạy npm run sync-styles); admin-next.css: kiểu riêng
```

**Đồng bộ với admin cũ.** Trong thời gian admin cũ (`admin.html`) còn dùng và các thread vẫn thêm tính năng vào đó,
admin cũ là nguồn gốc của cấu hình: `npm run sync` sinh lại `keys.ts`, `sections.ts`, `labels.ts`, `slugs.ts`, `icons.tsx`
(`scripts/sync-schema.mjs`), `data/seed/*` (`export-seed.mjs`) và `src/styles/legacy/*` (`sync-styles.mjs`). Không sửa tay các file này.
**Mỗi lần thêm / đổi mục nội dung ở admin cũ thì chạy `npm run sync` trong `admin-next/` và đẩy cùng lần.**
Khi bỏ hẳn admin cũ: xóa 3 script trên, từ đó sửa trực tiếp các file sinh ra.

Nguyên tắc để dễ nâng cấp:

- **Trình sửa chạy theo cấu hình.** Thêm nội dung mới cho app: thêm khóa ở `CONTENT_KEYS` (`src/lib/content/keys.ts` và `src/js/content.js` của app),
  thêm mục ở `SECTIONS` và nhãn ở admin cũ (`src/admin/admin.js`), chạy `npm run sync`. Không phải viết trang mới.
- **Giao diện dùng chung CSS với app.** Lớp `ad-*`, `dlg`, `toast`, `btn` giữ nguyên tên. Đổi kiểu ở app rồi `npm run sync-styles` là admin đổi theo.
- **Giao diện không gọi thẳng kho dữ liệu.** Trình duyệt → `src/lib/api.ts` → `/api/content/*` → `ContentRepository`. Đổi sang Supabase chỉ viết lớp mới.
- **URL giống admin cũ, bỏ dấu `#`**: `/khoa-hoc/0`, `/ban-dong-hanh/~cam/~lines`, `/thong-tin-ky-thi/vstep-format`, `/du-lieu/<KHÓA>`.

## API nội dung

| Đường dẫn | Việc |
|---|---|
| `GET /api/content` | Bản xuất bản (khóa nào chưa xuất bản thì nội dung gốc) + bản nháp + lịch sử |
| `PUT /api/content/draft` | `{ set: {KHÓA: giá trị}, remove: [KHÓA], note }`: lưu bản nháp. Giá trị giống bản xuất bản thì tự bỏ khỏi nháp |
| `DELETE /api/content/draft` | Bỏ toàn bộ bản nháp |
| `POST /api/content/publish` | Bản nháp thành bản xuất bản |
| `GET /api/content/published` | `window.ITTS_CONTENT = …` cho app học viên. `?draft=1` gộp bản nháp, `?download=1` tải thành file |
| `GET /api/content/defaults?key=` | Nội dung gốc của một khóa (nút “Về nội dung gốc”) |
| `GET /api/content/backup` | File sao lưu `.json` (cùng định dạng admin cũ, nhập lại được) |

## Khác với admin cũ

- Bản nháp lưu trên **máy chủ**, dùng chung giữa các người quản trị (admin cũ lưu theo từng trình duyệt).
- Nút **Xuất bản** ghi thẳng bản xuất bản trên máy chủ, thay cho “tải content-data.js rồi đưa lên website + Đánh dấu đã xuất bản”.
  Vẫn giữ nút tải `content-data.js` cho giai đoạn app còn chạy trên GitHub Pages.
- Bỏ ô “Xem trước bản nháp”: admin và app khác máy chủ nên không dùng chung `localStorage` được. Xem trước sẽ làm lại khi app đọc nội dung từ API.
- Chế độ nhúng (`admin.html?embed=1`, ngăn “Sửa trang này” của app) chưa chuyển.

## Đưa lên host thật (đề xuất)

1. **Supabase** (PostgreSQL, đăng nhập, kho ảnh), vùng Singapore.
2. **Vercel**: project nối repo này, Root Directory `admin-next`. Biến môi trường đặt trong Vercel, không đưa vào code.
3. Viết `SupabaseContentRepository` theo `ContentRepository`: bảng `content_draft(key, value jsonb, updated_by, updated_at)`,
   `content_published(key, value jsonb, version, published_at)`, `content_log`. Giữ các bản xuất bản cũ để quay lại.
4. Đăng nhập (Supabase Auth) + phân quyền theo vai trò (xem việc P0 #3 ở [04](04-viec-can-trien-khai.md)), chặn cả `/api/*`.
5. App học viên đọc `GET /api/content/published` (hoặc đọc thẳng bảng bản xuất bản) thay cho file `content-data.js`.

## Việc dev còn phải làm (theo thứ tự)

1. Giai đoạn 2: trình soạn trực quan (lớn nhất, ~150 KB code cũ trong `src/admin/studio.js` + `studio.css`).
2. Đăng nhập + phân quyền trước khi đưa lên mạng (hiện **chưa có đăng nhập**: chỉ chạy trên máy nội bộ).
3. Kho Supabase cho nội dung, phản ánh, hồ sơ thi; kho ảnh thay cho ảnh bìa nhúng dạng data URL.
4. Giai đoạn 3: các trang dữ liệu học viên, hướng dẫn và tour quản trị.
5. Kiểm tra dữ liệu khi lưu (giống `contentOK` của app) ở API, để bản nháp hỏng không làm trắng app.
