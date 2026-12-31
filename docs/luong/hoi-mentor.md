# Luồng Hỏi Mentor, Cổng Mentor

> Luồng của repo [app]. Bảng chọn luồng, file dùng chung, quy ước giữa các luồng: `docs/00-so-do-tri-thuc.md`. Đổi file, hàm chính của luồng thì sửa file này cùng lần đẩy.

Hàng chờ và phòng gặp Mentor qua Zoom, hai phía: học viên (`#/hoi-mentor`) và Mentor (`/mentor`).

| File | Việc |
|---|---|
| `next/man/mentor/` | Luật hàng chờ Hỏi Mentor qua Zoom, dùng chung app, admin, Cổng Mentor. TypeScript, từng file ở mục **Mã hàng chờ** bên dưới |
| `next/man/hoi-mentor/` | Trang `#/hoi-mentor`, viết bằng React, tông xanh riêng (`.mq-xanh` ở `app.css`, docs/10 mục 83) (từng file làm gì: `next-postgres.md` mục Màn React) |
| `next/man/mentor/hop-hoi.ts` | Hộp Hỏi Mentor câu này (`A.mentorAsk`), hộp sửa và hỏi thêm một câu, gửi câu hỏi, câu đang viết dở (`A.hoiMentor`) |
| `views/pages.js` `A.homeMentorState`, `A.homeMentor` | Dòng Mentor ở Trang chủ (đang trực / giờ mở lại / gói hết / câu hỏi thử), chữ `hmM*` |
| `tutor.js`, `bubble.js` | Bé nổi (đã đăng nhập thì ẩn) và Hướng dẫn › Hỏi bé mở trợ lý bé (`tro-ly-be.md`; từ đó có nút sang Hỏi Mentor), bong bóng lời |
| `next/man/quan-tri/mentor-*.tsx` | Phần vẽ của Cổng Mentor, Điều hành buổi, phân ca (React; luật ở `next-postgres.md` mục Màn quản trị) |
| `next/man/mentor/dieu-hanh/` | Dữ liệu, nút bấm của Điều hành buổi, Cổng Mentor, Tài khoản Mentor. `admin.js` chỉ còn menu, chọn trang và chuyển việc sang đây (`MT.bam`, `MT.khiGo`, `MT.khiDoi`) |
| `src/admin/flag-mentor.js` | Bật chế độ Mentor (nguồn, sửa tay); `mentor.html` SINH RA từ `admin.html` khi build |
| `scripts/apps-script/mentor.gs` | Máy chủ chạy thử trên Google Apps Script; workflow `apps-script.yml` tự đẩy lên |
| `A.xemVideo('hoi-mentor', 'vdMentor')` ở đầu trang | Nút Xem cách hỏi Mentor. Đổi nút, đổi bước xếp hàng, nhắn hỏi thì sửa `video/canh/mentor-hang.json`, `mentor-nhan.json` ở repo web |
| `A.MENTOR_ROOM` (`data/settings.js`) | Khung giờ, phòng, chữ, link máy chủ `/exec` ở `A.MENTOR_ROOM.api` |
| `assets/mentor/` | Chuông, câu gọi, hình minh họa đầu trang `hoi-mentor.webp` (hình nhân vật Mentor mẫu đã bỏ 30/12/2026) |

Giá và gói Mentor (`A.MENTOR_UNITS` theo ngày, tháng; Mentor theo ngày và theo tháng đều chỉ dùng khi đang có app, anh chốt 30/12/2026; `A.mq.right().cho` = còn gói Mentor mà app hết hạn; Mentor 1-1, Giáo viên 1-1 không cần app và không đi qua hàng chờ; `A.MENTOR` hiện trống, gói chấm 10 bài bỏ 29/12/2026) thuộc `luong/ban-khoa.md`.

**Quyền theo phòng (31/12/2026).** Ở cả hai máy chủ, vé chủ trì phòng Zoom, mời người, xong lượt, cho phòng tạm nghỉ chỉ nhận từ Mentor đang trực đúng phòng đó hoặc quản trị: hàm `phongToi` trong `mentor.gs`, `mentor.ts`. Đang trực là ca còn nhịp trong 3 phút, đúng người và đúng máy (`mine`). Quản trị mở cùng máy với Mentor thì nhịp của quản trị không đổi người trực. Thêm việc mới theo phòng thì gọi hàm này. Kiểm: ca cuối của `scripts/quyen-mentor-ca.js`.

**Máy chủ kiểm gói Mentor (30/12/2026).** Chỉ kiểm sau khi admin xuất bản Đang bán thật (cài đặt hàng chờ có `ban: 1`); trước đó đội ngũ thử bằng tài khoản mẫu như cũ. Đã bật thì bản admin khác không tự tắt được, chỉ tắt bằng chính công tắc đó. Xếp hàng, hỏi, hỏi tiếp, lấy vé, vào phòng đều phải có tài khoản đăng nhập và gói còn hạn. Máy chủ tự ghi ngày đã dùng, mỗi ngày trừ một lần. Hạn gói app chỉ app kiểm.

| Nơi | Giữ gì |
|---|---|
| `scripts/apps-script/mentor.gs` `mqTinh`, `mqQuyen`; `order.gs` `ordMon`, `ordMentor` | Luật ở bản Google Sheet |
| `next/lib/may-chu/quyen-mentor.ts`, `mentor.ts`, `don.ts` `tenMon` | Cùng luật ở bản Next.js, đọc bằng SQL |
| `src/js/account.js` `A.mentor` | Con số học viên nhìn thấy, phải bằng máy chủ |
| `src/js/dong-bo.js` `A.tk.kem`, `hang-cho.ts` `LOI_GOI` | Gửi kèm tài khoản; chữ báo lỗi `srvGoi`, `srvThu`, `srvTk` sửa ở admin |
| `scripts/quyen-mentor-ca.js` | Ca mẫu dùng chung cho cả hai máy chủ. **Đổi cách bán Mentor (loại gói mới, mã món mới) thì sửa đủ năm dòng này rồi thêm ca** |
| Thu hồi gói Mentor (30/12/2026) | Admin › Học viên. Máy chủ chỉ tính gói và lượt gặp **sau** lần thu hồi gần nhất (`mqQuyen`, `quyen-mentor.ts`); thu hồi hay tạm khóa thì mất chỗ xếp hàng, không vào lại phòng được. Chi tiết: docs/02 mục Trang Học viên |

> `mentorRoute` rẽ các action `mentor_afi_*` sang `afi.gs` (luồng [afi]): `docs/luong/afi.md`.

## Mã hàng chờ (`next/man/mentor/`, TypeScript từ 30/12/2026)

`node next/scripts/goi-man.mjs` (build.sh tự gọi) gói thành ba file SINH RA, nạp đúng chỗ cũ, dùng cho cả bản GitHub Pages và bản Next.js: `src/js/mentorq.js` (từ `index.ts`), `src/js/views/mentor.js` (từ `hop-hoi.ts`, gói tải sau), `src/admin/mentor-qt.js` (từ `dieu-hanh/quan-tri.ts`). Không sửa tay ba file này.

| File | Việc |
|---|---|
| `kieu.ts`, `gio.ts` | Kiểu dữ liệu (lượt chờ, câu hỏi, trả lời của máy chủ); cài đặt, giờ, chữ sửa được |
| `hang-cho.ts` | Luật hàng chờ, giờ trực, gọi máy chủ, `A.mq` |
| `zoom.ts` | Phòng Zoom nhúng trong trang |
| `thiet-bi.ts`, `chuong.ts`, `tab.ts` | Mic, camera, thông báo; tiếng chuông; nhiều tab cùng mở |
| `bao-luot.ts` | Hộp báo đến lượt ở mọi trang của học viên |
| `ghi-chu-cu.ts` | Chuyển ghi chú kiểu cũ |
| `dieu-hanh/trang-thai.ts` | Biến chung `S`, phần mượn của `admin.js` (`K`) |
| `dieu-hanh/phong.ts`, `khung-noi.ts` | Mở Zoom vai chủ trì (`mqZOpen`); khung gọi nổi (`mqDock`) |
| `dieu-hanh/ca-truc.ts`, `nhip.ts`, `tieng.ts` | Vào trực, kết thúc ca (`mqGoLive`, `mqEndShift`; xong ca giữ đăng nhập, về màn Sẵn sàng vào trực: `mqEndDone`); hỏi máy chủ mỗi giây; chuông gọi Mentor |
| `dieu-hanh/ghi-chu.ts` | Ghi chú lượt, nháp gõ dở, giao bài (`mqNoteSave`, `mqNdKeep`) |
| `dieu-hanh/cong.ts`, `doi-ngu.ts`, `cai-dat.ts` | Đăng nhập Cổng Mentor; Tài khoản Mentor; gửi cài đặt lên máy chủ (`mqCfgSync`) |
| `dieu-hanh/zoom-cau-hinh.ts` | Đổi phòng, đổi tài khoản Zoom trong admin: hộp nhập, tách lời mời Zoom, gửi `roomset`, `zoomset`. Thẻ vẽ ở `next/man/quan-tri/mentor-admin.tsx` `mqZoomCard`. Luật và chỗ giữ khóa: mục Cấu hình Zoom |
| `dieu-hanh/bam.ts`, `go.ts` | Việc của nút (`data-a` bắt đầu bằng mq, mp, mt) và ô gõ |

Thêm nút mới cho Mentor: đặt `data-a` bắt đầu bằng `mq`, `mp` hoặc `mt`, viết việc ở `bam.ts`. Thêm biến: khai ở `S`, màn React đọc được ngay qua `A.qtr`. Đặt tên biến trong hàm khác `S`, `K`, `A`.

## Cấu hình Zoom (admin › Mentor › Đang trực, 30/12/2026)

- Khóa nằm ở máy chủ: bản Google Sheet là Script Properties `ZOOM_*`, `ROOM_<phòng>`; bản Next là `mentor_rooms.zoom_keys` (mã hóa bằng DATA_KEY, chưa đổi trong admin lần nào thì dùng biến môi trường). Hai bên không chung khóa: chuyển sang bản Next thì nhập lại khóa một lần hoặc đặt biến môi trường.
- Luật ở `mqZoomSet`, `mqZoomGo`, `mqZoomLui`, `mqZoomXem` của `mentor.gs` và `mentor.ts`, sửa một bên thì sửa bên kia; so hai bên ở `next/scripts/kiem-api.mjs`, bấm thử ở `scripts/zoom-cau-hinh-test.js`.
- Không bao giờ trả Secret, mật mã phòng về trình duyệt. Thêm việc mới đụng khóa thì thêm vào danh sách cấm của Mentor (`MQ_ADM_ACT` và dòng ngay dưới) và `VIEC` ở `test/tich-hop/may-chu.test.mjs`.

## Docs và test

- **docs/11** (ma trận tình huống hai phía, sửa cùng lần đẩy), docs/07 (đặc tả), docs/08 (nối Zoom), docs/10 mục 12, 24, 79, 83; docs/02 mục 15 đến 15d.
- Chuông, câu gọi: `chuong.ts`, `bao-luot.ts` (`tabRing`, `dangVao`, `stopRing`), Cổng Mentor `dieu-hanh/tieng.ts` (`mqHush`). Chỉ một tab kêu, bấm Vào phòng là im ở mọi tab, mọi máy.
- Trong app, phía học viên chỉ nói có phòng đang mở hay không, không nói ca trực (anh 24/12/2026). Riêng khối giới thiệu Cách gặp Mentor ở trang Học cùng Mentor của khách, Mua thêm và web thì ghi giờ trực, số phút mỗi lượt (anh 30/12/2026).
- `node scripts/mentor-noi-test.js` (máy chủ chậm, mất mạng, thứ tự khối trên trang, chuông ở nhiều tab và hai máy, mã đăng nhập không mất khi màn vẽ lại, mất mạng không gọi dồn dập, ~2 phút).
- Hướng dẫn (tour) trong Cổng Mentor đang tạm tắt từ 30/12/2026: công tắc `A.DISPLAY.mentorTour` (`settings.js`), chặn ở `tour.js` (`TAT`), kiểm trong `smoke-test.js`.
- `node scripts/dieu-hanh-test.js` (Điều hành buổi: Phòng Mentor đứng đầu, thanh điều khiển và Hàng chờ ngay dưới, cùng bề rộng, nút thấy ngay ở 7 cỡ màn, ~1 phút).
- `node scripts/mentor-e2e.js` (hai phía cùng lúc, khoảng 8 phút; smoke-test tự gọi khi có đổi phần Mentor).
- `node scripts/quyen-mentor-test.js` (ai được gặp Mentor, trừ ngày thế nào, ~10 giây); bản Next.js chạy cùng ca trong `npm run kiem`.
- Gọi học viên là "bạn", gọi "Mentor", không "Thầy".
