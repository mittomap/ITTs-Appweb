# Luồng Hỏi Mentor, Cổng Mentor

> Luồng của repo [app]. Bảng chọn luồng, file dùng chung, quy ước giữa các luồng: `docs/00-so-do-tri-thuc.md`. Đổi file, hàm chính của luồng thì sửa file này cùng lần đẩy.

Hàng chờ và phòng gặp Mentor qua Zoom, hai phía: học viên (`#/hoi-mentor`) và Mentor (`/mentor`).

| File | Việc |
|---|---|
| `mentorq.js` | Luật hàng chờ Hỏi Mentor qua Zoom (dùng chung app + admin + Cổng Mentor) |
| `next/man/hoi-mentor/` | Trang `#/hoi-mentor`, viết bằng React (từng file làm gì: `next-postgres.md` mục Màn React) |
| `views/mentor.js` | Hộp Hỏi Mentor câu này (`A.mentorAsk`), hộp sửa và hỏi thêm một câu, gửi câu hỏi, câu đang viết dở (`A.hoiMentor`) |
| `views/pages.js` `A.homeMentorState`, `A.homeMentor` | Dòng Mentor ở Trang chủ (đang trực / giờ mở lại / gói hết / câu hỏi thử), chữ `hmM*` |
| `tutor.js`, `bubble.js` | Bé nổi mở trợ lý bé (`tro-ly-be.md`; từ đó có nút sang Hỏi Mentor), bong bóng lời |
| `next/man/quan-tri/mentor-*.tsx` | Phần vẽ của Cổng Mentor, Điều hành buổi, phân ca (React; luật ở `next-postgres.md` mục Màn quản trị) |
| `src/admin/admin.js` | Dữ liệu, nút bấm của Cổng Mentor và mục Mentor trong admin; tìm hàm: `grep -noE "(const\|function\|let) mq[A-Za-z]+" src/admin/admin.js` (trong bảng `\|` là dấu gạch đứng). Chính: `mqHostBlock` (điều hành buổi), `mqStudent` (hồ sơ học viên), `mqWatch` (admin theo dõi), `mqDock` (khung gọi nổi), `mqGoLive`, `mqEndShift`, `mqShiftBox` (ca trực), `mqNoteSave` (ghi chú) |
| `src/admin/flag-mentor.js` | Bật chế độ Mentor (nguồn, sửa tay); `mentor.html` SINH RA từ `admin.html` khi build |
| `scripts/apps-script/mentor.gs` | Máy chủ chạy thử trên Google Apps Script; workflow `apps-script.yml` tự đẩy lên |
| `A.xemVideo('hoi-mentor', 'vdMentor')` ở đầu trang | Nút Xem cách hỏi Mentor. Đổi nút, đổi bước xếp hàng, nhắn hỏi thì sửa `video/canh/mentor-hang.json`, `mentor-nhan.json` ở repo web |
| `A.MENTOR_ROOM` (`data/settings.js`) | Khung giờ, phòng, chữ, link máy chủ `/exec` ở `A.MENTOR_ROOM.api` |
| `assets/mentor/` | Chuông, câu gọi, ảnh Mentor mẫu |

Giá và gói Mentor (`A.MENTOR_UNITS` theo ngày, tháng; ngày Mentor chỉ dùng khi gói app còn hạn, `A.mq.right().cho` = còn ngày mà app hết hạn; `A.MENTOR` hiện trống, gói chấm 10 bài bỏ 29/12/2026) thuộc `luong/ban-khoa.md`.

**Máy chủ kiểm gói Mentor (30/12/2026).** Chỉ kiểm sau khi admin xuất bản Đang bán thật (cài đặt hàng chờ có `ban: 1`); trước đó đội ngũ thử bằng tài khoản mẫu như cũ. Đã bật thì bản admin khác không tự tắt được, chỉ tắt bằng chính công tắc đó. Xếp hàng, hỏi, hỏi tiếp, lấy vé, vào phòng đều phải có tài khoản đăng nhập và gói còn hạn. Máy chủ tự ghi ngày đã dùng, mỗi ngày trừ một lần. Hạn gói app chỉ app kiểm.

| Nơi | Giữ gì |
|---|---|
| `scripts/apps-script/mentor.gs` `mqTinh`, `mqQuyen`; `order.gs` `ordMon`, `ordMentor` | Luật ở bản Google Sheet |
| `next/lib/may-chu/quyen-mentor.ts`, `mentor.ts`, `don.ts` `tenMon` | Cùng luật ở bản Next.js, đọc bằng SQL |
| `src/js/account.js` `A.mentor` | Con số học viên nhìn thấy, phải bằng máy chủ |
| `src/js/dong-bo.js` `A.tk.kem`, `mentorq.js` `LOI_GOI` | Gửi kèm tài khoản; chữ báo lỗi `srvGoi`, `srvThu`, `srvTk` sửa ở admin |
| `scripts/quyen-mentor-ca.js` | Ca mẫu dùng chung cho cả hai máy chủ. **Đổi cách bán Mentor (loại gói mới, mã món mới) thì sửa đủ năm dòng này rồi thêm ca** |

> `mentorRoute` rẽ các action `mentor_afi_*` sang `afi.gs` (luồng [afi], nay chỉ chuyển tiếp sang máy chủ web): `docs/luong/afi.md`.

## Docs và test

- **docs/11** (ma trận tình huống hai phía, sửa cùng lần đẩy), docs/07 (đặc tả), docs/08 (nối Zoom), docs/10 mục 12, 24; docs/02 mục 15 đến 15d.
- Chuông, câu gọi: `mentorq.js` (`tabRing`, `dangVao`, `stopRing`), Cổng Mentor `admin.js` (`mqHush`). Chỉ một tab kêu, bấm Vào phòng là im ở mọi tab, mọi máy.
- Phía học viên chỉ nói có phòng đang mở hay không, không nói ca trực, giờ trực (anh 24/12/2026).
- `node scripts/mentor-noi-test.js` (máy chủ chậm, mất mạng, thứ tự khối trên trang, chuông ở nhiều tab và hai máy, mã đăng nhập không mất khi màn vẽ lại, mất mạng không gọi dồn dập, ~2 phút).
- `node scripts/mentor-e2e.js` (hai phía cùng lúc, khoảng 8 phút; smoke-test tự gọi khi có đổi phần Mentor).
- `node scripts/quyen-mentor-test.js` (ai được gặp Mentor, trừ ngày thế nào, ~10 giây); bản Next.js chạy cùng ca trong `npm run kiem`.
- Gọi học viên là "bạn", gọi "Mentor", không "Thầy".
