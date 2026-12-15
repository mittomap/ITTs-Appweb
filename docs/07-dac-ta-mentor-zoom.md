# Đặc tả: Hỏi Mentor qua Zoom (hàng chờ trong app)

Anh chốt 15/12/2026: Mentor trả lời ngay trong app. Mỗi ngày có các khung giờ trực (mặc định **9:00–12:00** và **15:00–20:00**, đổi được), có **1–2 phòng Zoom**, học viên xếp hàng, ai đến trước vào trước, xong lượt thì người kế tiếp được mời. Ngoài giờ thì gửi câu hỏi bằng chữ. Mentor bắt đầu phục vụ từ **tháng 1/2027**.

Bản demo đã có đủ giao diện và luật chạy trên trình duyệt. Tài liệu này cho dev nối phần máy chủ và Zoom thật.
Stack đã chốt: **TypeScript, Next.js, Supabase, Vercel**.

## 1. Đã có trong bản demo

| Phần | File | Ghi chú |
|---|---|---|
| Trang học viên `#/hoi-mentor` | `src/js/views/mentor.js` | Giờ trực, các phòng, ô ghi câu hỏi (kỹ năng, câu hỏi, đính kèm, chép câu đã ghi khi học), vị trí trong hàng + giờ dự kiến, đến lượt (đếm ngược), phòng Zoom mô phỏng (đồng hồ lượt, mic, camera, rời phòng), câu hỏi bằng chữ + câu trả lời, lịch sử lượt |
| Luật hàng chờ, dữ liệu | `src/js/mentorq.js` (`A.mq`) | Dùng chung cho app và admin. Lưu ở `localStorage['itts-mentor-q']` |
| Hỏi Mentor câu này (trong bài học, Sổ câu sai, Tự đánh giá) | `A.mentorAsk` (`views/mentor.js`), nút `A.askBtn` (`report.js`) | Kèm ngữ cảnh `ctx` (`where`, `q`, `mine`, `right`), gửi chữ hoặc xếp hàng Zoom; chưa có gói: mời mua + `freeAsks` câu hỏi thử |
| Sửa, bổ sung, rút lại, hỏi thêm | `A.mq.editAsk`, `addTo`, `withdraw`, `followUp`, `threadHTML` | Chỉ khi câu còn Chờ trả lời (Hỏi thêm khi đã trả lời); câu trả lời đi vào phần mới nhất (`A.mq.cur`) |
| Thanh báo đến lượt | `src/js/mentorq.js` (cuối file) | Hiện trên mọi trang, bíp + rung, nút Vào phòng |
| Admin › Mentor trực tuyến › Hàng chờ Mentor `#/hang-cho-mentor` | `src/admin/admin.js` (`mentorQ`) | Phòng: người đang trong phòng, Mời người kế tiếp, Xong lượt; bảng người chờ; trả lời câu hỏi bằng chữ |
| Admin › Khung giờ, phòng & mentor `#/khung-gio-mentor` | `A.MENTOR_ROOM` (`src/js/data/settings.js`) | Khung giờ, ngày trực, phòng, mentor, thời lượng lượt, số giây chờ vào phòng, số lần gọi, số người tối đa, tự mời người kế tiếp, kỹ năng, chữ |
| Quyền dùng | `A.mq.right()` dựa trên `A.mentor()` (`src/js/account.js`) | Mentor không giới hạn còn hạn, hoặc còn buổi Mentor |

Bản demo có thanh "Bản demo: thử các tình huống" (xem như trong giờ / ngoài giờ, Mentor xong lượt mời người kế tiếp, làm lại hàng chờ) và 5 học viên mẫu. Tắt tài khoản mẫu (`RULES.demoAccount = false`) thì thanh và học viên mẫu ẩn.

## 2. Luật nghiệp vụ (giữ đúng khi lên máy chủ)

1. Chỉ trong khung giờ trực, ngày trực (`slots`, `days`) mới xếp hàng được. `on = false` là tạm dừng.
2. Chỉ học viên có quyền Mentor: Mentor không giới hạn còn hạn, hoặc còn buổi Mentor. Mỗi lượt **vào phòng** dùng 1 buổi nếu không có gói không giới hạn (trừ lúc bấm Vào phòng, không trừ lúc xếp hàng).
3. Mỗi học viên chỉ có 1 chỗ trong hàng. Hàng tối đa `maxQueue` người (0 = không giới hạn).
4. Ai xếp trước vào trước (theo thời điểm xếp, máy chủ cấp, không theo giờ trình duyệt).
5. Phòng trống: mentor bấm **Mời người kế tiếp** (hoặc `autoNext = true` thì máy chủ tự mời). Người được mời có `callSecs` giây để vào. Không vào thì gọi lại; quá `maxCalls` lần thì **bỏ lượt** (`skip`) và mời người sau. Học viên bị bỏ lượt được xếp lại từ cuối.
6. Mỗi lượt tối đa `turnMins` phút; còn `warnMins` phút thì báo học viên. Hết giờ thì lượt tự kết thúc (mentor có thể kết thúc sớm).
7. Hết ca mà còn người chờ: câu hỏi của họ chuyển thành **câu hỏi bằng chữ**, mentor trả lời trong ca kế tiếp.
8. Ngoài giờ: gửi câu hỏi bằng chữ. Mentor trả lời trong admin, học viên thấy trong app (có thông báo).
9. Giờ dự kiến: mỗi phòng rảnh lúc nào (người trong phòng vào lúc + `turnMins`), xếp lần lượt người đứng trước vào phòng rảnh sớm nhất (`A.mq.estimate`).

Trạng thái một lượt (`entry.status`): `wait` (đang chờ) › `call` (đang mời, `calls` = số lần gọi, `callAt`) › `in` (trong phòng, `inAt`) › `done` (`endWhy`: `time` hết giờ, `self` học viên rời, `mentor` mentor kết thúc). Nhánh phụ: `skip` (`nocall` gọi không vào, `mentor` mentor bỏ), `left` (`self` học viên rời hàng, `closed` hết ca).

## 3. Zoom

- Dùng **Zoom Meeting SDK for Web, Component View** (`@zoom/meetingsdk`, `ZoomMtgEmbedded`) để nhúng phòng họp vào đúng khung `.mq-zoom` của trang Hỏi Mentor. Không mở app Zoom riêng.
- Mỗi phòng là một cuộc họp định kỳ (recurring, không giờ cố định) do **một tài khoản Zoom có trả phí của trung tâm** làm chủ (host). 2 phòng chạy song song cần 2 tài khoản host (một tài khoản không chủ trì 2 cuộc họp cùng lúc). Mentor đăng nhập Zoom bằng tài khoản host của phòng mình.
- Tạo một ứng dụng Meeting SDK (Zoom Marketplace, loại General app) **trong cùng tài khoản Zoom của trung tâm**. Theo quy định Zoom áp từ 2/3/2026, SDK vào cuộc họp **của chính tài khoản chủ ứng dụng** chỉ cần chữ ký JWT; vào cuộc họp của tài khoản khác mới cần thêm OBF/ZAK. Vì vậy các phòng phải thuộc tài khoản của trung tâm (xem [FAQ Zoom](https://developers.zoom.us/docs/meeting-sdk/obf-faq/)).
- Bật phòng chờ (Waiting Room) của Zoom để chặn người lạ có link. Học viên không bao giờ thấy số phòng, mật khẩu: máy chủ chỉ trả về cho người đang ở trạng thái `call` của đúng phòng.
- Chữ ký (JWT) ký ở máy chủ bằng SDK Secret (biến môi trường, không đưa xuống trình duyệt), `role = 0` (người tham gia), hạn ngắn (vd. 5 phút).
- Chỗ nối trong code: `A.mq.zoom.join()` / `leave()` trong `src/js/mentorq.js` (có sẵn đoạn mẫu trong chú thích), gọi từ nút Vào phòng / Rời phòng ở `src/js/views/mentor.js`.
- Khi học viên rời cuộc họp (sự kiện `connection-change` của SDK) hoặc mentor đưa học viên ra, gọi API kết thúc lượt. Có thể nghe webhook `meeting.participant_left` để chắc chắn.

## 4. Máy chủ (Next.js trên Vercel + Supabase)

### Bảng (Postgres, bật RLS)

| Bảng | Cột chính |
|---|---|
| `mentor_settings` | một dòng JSON giống `A.MENTOR_ROOM` (admin sửa) |
| `mentor_rooms` | `id`, `name`, `mentor_id`, `zoom_meeting_number`, `zoom_password` (mã hóa / chỉ server đọc), `on` |
| `mentors` | `id`, `user_id` (tài khoản admin vai trò mentor), `name`, `skills`, `intro`, `on` |
| `mentor_queue` | `id`, `user_id`, `day`, `skill`, `text`, `files` (đường dẫn Storage), `status`, `room_id`, `calls`, `call_at`, `in_at`, `end_at`, `end_why`, `used_session`, `created_at` |
| `mentor_asks` | `id`, `user_id`, `skill`, `text`, `files`, `ctx` (jsonb: buổi/câu/đáp án học viên chọn), `from` (`text`/`queue`/`lesson`/`note`), `trial`, `status` (`new`/`ans`/`off` rút lại), `answer`, `answered_by`, `answered_at`, `edited_at`, `seen` |
| `mentor_ask_parts` | `id`, `ask_id`, `kind` (`add` bổ sung / `more` hỏi thêm), `text`, `files`, `answer`, `answered_by`, `answered_at`, `edited_at`, `created_at` (bản demo giữ trong `adds`, `more` của câu hỏi) |

- Học viên chỉ đọc được dòng của mình; xem số người chờ và trạng thái phòng qua view rút gọn (không lộ tên người khác). Mentor/quản trị đọc hết.
- Tệp đính kèm lên **Supabase Storage** (bucket riêng, link ký có hạn), giới hạn 3 tệp, 10 MB/tệp, ảnh/PDF/Word.

### API (Route Handlers, kiểm quyền bằng phiên Supabase)

| API | Việc |
|---|---|
| `POST /api/mentor/queue` | Xếp hàng (kiểm giờ trực, quyền Mentor, chưa có chỗ, `maxQueue`) |
| `PATCH /api/mentor/queue/:id` | Sửa câu hỏi; rời hàng |
| `POST /api/mentor/queue/:id/enter` | Vào phòng: chỉ khi `status = call`; trừ 1 buổi nếu cần (trong cùng giao dịch); trả về chữ ký Zoom |
| `POST /api/mentor/queue/:id/end` | Kết thúc lượt |
| `POST /api/mentor/rooms/:id/next` | Mentor mời người kế tiếp (khóa dòng `FOR UPDATE SKIP LOCKED` để 2 phòng không mời trùng một người) |
| `POST /api/mentor/asks`, `POST /api/mentor/asks/:id/answer` | Câu hỏi bằng chữ (kèm `ctx`; chưa có gói thì kiểm `freeAsks` phía máy chủ), trả lời (vào phần mới nhất) |
| `PATCH /api/mentor/asks/:id`, `POST /api/mentor/asks/:id/parts`, `DELETE /api/mentor/asks/:id` | Học viên sửa, bổ sung, hỏi thêm, rút lại: máy chủ chỉ cho khi đúng trạng thái (sửa/bổ sung/rút lại khi `new`, hỏi thêm khi `ans`) |

- **Thời gian thực:** Supabase Realtime (postgres_changes trên `mentor_queue`, `mentor_asks`) để app cập nhật vị trí, báo đến lượt, admin thấy người mới, không cần tải lại.
- **Luật theo giờ** (gọi lại, bỏ lượt, hết giờ lượt, hết ca chuyển câu hỏi bằng chữ, `autoNext`): một hàm chạy mỗi 10–15 giây (Supabase Edge Function + pg_cron, hoặc Vercel Cron mỗi phút kết hợp kiểm tra khi có thao tác). Logic giống `tick()` trong `src/js/mentorq.js`.
- **Báo đến lượt khi đã đóng app:** Web Push (service worker) hoặc Zalo ZNS; trong app đã có thanh báo + bíp.

## 5. Chi phí và việc trung tâm chuẩn bị

- Mỗi phòng một tài khoản Zoom trả phí (gói Pro trở lên) làm host; ứng dụng Meeting SDK miễn phí tạo trong Marketplace.
- Danh sách mentor, phòng, khung giờ nhập ở admin › Mentor trực tuyến › Khung giờ, phòng & mentor (tên mentor trong bản demo là mẫu).
- Quy định nội bộ: mentor mở Zoom trước giờ trực 5 phút, ghi chú ngắn sau mỗi lượt (có thể thêm ô ghi chú sau lượt ở bước sau).

## 6. Việc còn để ngỏ (cần anh quyết)

- Một lượt vào phòng có trừ 1 buổi của gói "Mentor theo buổi" không (bản demo: có trừ), hay buổi theo gói là buổi 1-1 đặt lịch riêng.
- Có giới hạn số lượt mỗi ngày cho gói không giới hạn không (bản demo: không giới hạn, chỉ 1 chỗ trong hàng cùng lúc).
- Có ghi hình các lượt không (cần báo học viên trước).
