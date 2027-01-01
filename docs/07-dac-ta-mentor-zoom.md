# Đặc tả: Hỏi Mentor qua Zoom (hàng chờ trong app)

Anh chốt 15/12/2026: Mentor trả lời ngay trong app. Mỗi ngày có các khung giờ trực (mặc định **9:00–12:00** và **15:00–20:00**, đổi được), có **1–2 phòng Zoom**, học viên xếp hàng, ai đến trước vào trước, xong lượt thì người kế tiếp được mời. Ngoài giờ thì gửi tin nhắn hỏi Mentor. Mentor bắt đầu phục vụ từ **tháng 1/2027**.

Bản demo đã có đủ giao diện và luật chạy trên trình duyệt. Tài liệu này cho dev nối phần máy chủ và Zoom thật.
Stack đã chốt: **TypeScript, Next.js, Supabase, Vercel**.

> **Đang CHẠY THỬ bằng Google Apps Script (15/12/2026).** Anh duyệt chạy thử Zoom thật trước khi có máy chủ chính thức:
> máy chủ là file `scripts/apps-script/mentor.gs` gắn vào Google Sheet nhận đăng ký của website (tab `Mentor hang cho`, `Mentor cau hoi`, `Mentor cong bu`),
> admin điền link `/exec` vào `MENTOR_ROOM.api` là app chuyển sang dùng máy chủ. Cách cài: `docs/08-huong-dan-noi-zoom-chay-thu.md`.
> Đây chỉ là bản thử. **Bản chính thức chuyển sang Next.js trên Vercel + Supabase** theo mục 4, giữ nguyên các action và luật ở mục 2 (mục 0 bên dưới).

## 0. Bản chạy thử: Apps Script

- Cổng: mọi yêu cầu là POST dạng form tới `/exec` với `action=mentor_<tên>` (yêu cầu đơn giản, không cần CORS preflight). `doGet`/`doPost` của file nhận đăng ký website (`scripts/google-apps-script.gs` ở repo web) chuyển các action `mentor_*` sang `mentorRoute(e)`; phần đăng ký và trang quản lý đăng ký (ADMIN_KEY) giữ nguyên.
- Khóa nằm ở Script Properties (bản Next: `mentor_rooms.zoom_keys`, đã mã hóa), đổi trong admin từ 30/12/2026, không bao giờ trong mã hay repo: `ZOOM_SDK_KEY`, `ZOOM_SDK_SECRET` (Client ID/Secret của General App bật Meeting SDK), `MENTOR_KEY` (mã cài đặt, khóa nội bộ của máy chủ), `ROOM_<mã phòng>` = `số phòng|mật mã|link mời`, tùy chọn `ZOOM_API_ACCOUNT`/`ZOOM_API_ID`/`ZOOM_API_SECRET` (Server-to-Server OAuth, đọc tên cuộc họp).
- Học viên: mã ngẫu nhiên `localStorage['itts-mq-uid']` (máy chủ chỉ lưu SHA-256 làm `owner`); chỉ thấy đủ dòng của mình, dòng người khác chỉ còn trạng thái, phòng, giờ (để đếm người chờ). Bản sao gần nhất: `localStorage['itts-mq-remote']`.
- Action học viên: `state`, `join` (skill, text, files, ctx, want), `move` (đổi phòng 1 lần), `edit`, `leave`, `ticket` (vé Zoom, chỉ khi đang `call`/`in`), `enter` (session=1 nếu đã trừ buổi), `end`, `ask`, `askedit`, `askadd`, `withdraw`, `followup`, `seen`. Action Mentor (cần `key`): `admin`, `cfg` (cài đặt từ admin, lưu `MENTOR_CFG`), `next`, `callto`, `remove`, `finish`, `answer`, `credit`. `ping` không cần gì.
- Mọi trả lời có `state` (list, asks, hist, cred), `open`, `rooms` (`{ p1: { topic } }` tên cuộc họp Zoom), `zoomReady`.
- App hỏi lại 4 giây/lần ở trang Hỏi Mentor hoặc khi đang trong hàng, 30 giây/lần ở trang khác; admin 4 giây/lần ở trang Điều hành buổi. Thao tác đổi ngay trên màn hình rồi gửi lên, máy chủ trả bản chuẩn thay vào (`both()` trong `hang-cho.ts`).
- Vào phòng: mọi máy (cả điện thoại) tải Zoom Meeting SDK Component View từ source.zoom.us (`<zoomVer>`: `lib/vendor/*.min.js`, `zoom-meeting-embedded-<ver>.min.js`), nhúng vào `.mq-zslot`; Zoom báo đã vào thì `enter`, báo `Closed` thì `end`. Lỗi (tải SDK, chữ ký…): chỉ báo trong trang + Thử lại, lượt giữ nguyên. Từ 16/12/2026 không còn đường mở link mời hay app Zoom ngoài, vé không có link mời, khung video ẩn bảng thông tin cuộc họp. Chưa thử được trên mạng thật trong môi trường làm việc (chặn CDN Zoom): cần thử trên trang GitHub.
- Giới hạn: chưa đăng nhập (gói Mentor, số buổi do app trên máy học viên tính); tệp chỉ lưu tên; Zoom không xác thực được webhook tới Apps Script (Apps Script trả qua chuyển hướng 302 và không đọc được header chữ ký), nên chưa nhận `meeting.participant_joined/left` trực tiếp từ Zoom; hạn mức Apps Script đủ vài chục học viên.
- Thử máy chủ không cần Google: `scripts/apps-script/` chạy được bằng Node với bộ giả lập dịch vụ Apps Script (xem ghi chú trong `docs/03`).

## 1. Đã có trong bản demo

| Phần | File | Ghi chú |
|---|---|---|
| Trang học viên `#/hoi-mentor` | `next/man/hoi-mentor/` | Giờ trực, các phòng, ô ghi câu hỏi (kỹ năng, câu hỏi, đính kèm, chép câu đã ghi khi học), vị trí trong hàng + giờ dự kiến, đến lượt (đếm ngược), phòng Zoom mô phỏng (đồng hồ lượt, mic, camera, rời phòng), tin nhắn hỏi Mentor + câu trả lời, lịch sử lượt |
| Luật hàng chờ, dữ liệu | `next/man/mentor/hang-cho.ts` (`A.mq`) | Dùng chung cho app và admin. Lưu ở `localStorage['itts-mentor-q']` |
| Hỏi Mentor câu này (trong bài học, Sổ câu sai, Tự đánh giá) | `A.mentorAsk` (`next/man/mentor/hop-hoi.ts`), nút `A.askBtn` (`report.js`) | Kèm ngữ cảnh `ctx` (`where`, `q`, `mine`, `right`), gửi chữ hoặc xếp hàng Zoom; chưa có gói: mời mua + `freeAsks` câu hỏi thử |
| Sửa, bổ sung, rút lại, hỏi thêm | `A.mq.editAsk`, `addTo`, `withdraw`, `followUp`, `threadHTML` | Chỉ khi câu còn Chờ trả lời (Hỏi thêm khi đã trả lời); câu trả lời đi vào phần mới nhất (`A.mq.cur`) |
| Thanh báo đến lượt | `next/man/mentor/bao-luot.ts` | Hiện trên mọi trang, bíp + rung, nút Vào phòng |
| Cổng Mentor › Điều hành buổi `mentor.html#/hang-cho-mentor` | `next/man/mentor/dieu-hanh/` | Phòng: người đang trong phòng, Mời người kế tiếp, Xong lượt, mời tiếp, Xong lượt, tạm nghỉ 30s, Tạm nghỉ 30s / Nhận lại ngay, Kết thúc ca; bảng người chờ; trả lời tin nhắn hỏi |
| Admin › Mentor › Đang trực `#/hang-cho-mentor` | `next/man/quan-tri/`, `next/man/mentor/dieu-hanh/` | Chỉ theo dõi: mỗi phòng một dòng (Mentor trực, tình trạng), nút Mời ra và khóa (act `kick`), số người chờ và câu hỏi chữ chưa trả lời, Lượt đã gặp và cộng bù |
| Admin › Mentor › Khung giờ & phòng `#/khung-gio-mentor` | `A.MENTOR_ROOM` (`src/js/data/settings.js`) | Khung giờ, ngày trực, phòng (Phòng 1, Phòng 2), thời lượng lượt, số giây chờ vào phòng, số lần gọi, số người tối đa, tự mời người kế tiếp, kỹ năng, chữ, `api` (máy chủ chạy thử), `zoomVer` |
| Chọn phòng, đổi phòng, cộng bù | `A.mq.estimate(d, id, want)`, `roomStats`, `moveRoom`, `credit`, `bonus` | Học viên thấy số người chờ, giờ chờ từng phòng; admin cộng bù buổi kèm lý do, người cộng, giờ |
| Hồ sơ, ghi chú, đánh giá nhanh, tài liệu | `A.mq.prof`, `turnNote`, `turnsOf` (`hang-cho.ts`), `mqNoteSave` (`dieu-hanh/ghi-chu.ts`), hành động `turnnote` (mentor.gs) | Ghi chú, mức chấm, nhãn chỉ admin thấy; lời dặn và link tài liệu học viên thấy ở lượt đã gặp |
| Quyền dùng | `A.mq.right()` dựa trên `A.mentor()` (`src/js/account.js`) | Mentor theo tuần, tháng còn hạn, hoặc còn ngày Mentor |

Bản demo có thanh "Bản demo: thử các tình huống" (xem như trong giờ / ngoài giờ, Mentor xong lượt mời người kế tiếp, làm lại hàng chờ) và 5 học viên mẫu. Tắt tài khoản mẫu (`RULES.demoAccount = false`) thì thanh và học viên mẫu ẩn.

## 2. Luật nghiệp vụ (giữ đúng khi lên máy chủ)

1. Chỉ trong khung giờ trực, ngày trực (`slots`, `days`) mới xếp hàng được. `on = false` là tạm dừng.
2. Chỉ học viên có quyền Mentor: Mentor theo tuần, tháng còn hạn, hoặc còn ngày Mentor (gồm buổi được cộng bù). **Mentor theo ngày tính theo NGÀY** (anh chốt 15/12/2026): lượt vào phòng đầu tiên trong ngày trừ 1 buổi, các lượt sau cùng ngày không trừ; mỗi lượt tối đa `turnMins` phút, hỏi tiếp thì xếp hàng lại; hết ngày là hết buổi. Trừ lúc vào phòng (Zoom báo đã vào), không trừ lúc xếp hàng.
2a. **Máy chủ kiểm quyền (30/12/2026, khi đã bật Đang bán thật):** `join`, `ask`, `followup`, `ticket`, `enter` kèm tài khoản đăng nhập. Máy chủ tự tính từ đơn đã nhận tiền, ngày được cấp, ngày cộng bù, trừ ngày đã dùng. Lỗi trả về: `goi` (chưa có gói), `thu` (hết câu hỏi thử), `tk` (chưa nhận ra tài khoản). Mỗi tài khoản một chỗ trong hàng chờ. Đơn bị mở lại sau lúc xếp hàng thì không lấy được vé.
2b. **Cộng bù:** trung tâm ghi nhận sai sót (Zoom lỗi, mentor vắng, trừ nhầm) ở admin › Mentor › Đang trực › Lượt đã gặp và cộng bù: số buổi, lý do, người cộng, giờ (bản Next: bảng `mentor_sessions`, `status = 'credit'`). Học viên thấy trong trang Hỏi Mentor, số buổi còn lại tăng tương ứng.
2c. **Chọn phòng:** học viên thấy số người chọn từng phòng và giờ chờ dự kiến; mặc định "Mentor nào rảnh trước" (trước 16/12 ghi "Mentor nào rảnh trước") (`want = ''`), hoặc chọn đích danh (`want = mã phòng`). Phòng trống chỉ mời người chọn phòng đó hoặc chọn phòng nào trống trước. Đang chờ được đổi phòng **một lần** (`moved`), đổi xong xếp lại cuối hàng. Phòng chọn đích danh mà đang đóng thì người đó vào phòng nào trống trước.
2d. **Vào trực (16/12/2026, thay ca trực theo người):** Mentor đăng nhập Cổng Mentor bằng mã riêng, bấm Vào trực là máy chủ xếp vào phòng trống đầu tiên (`room=auto`); đầy thì báo. Một mã Mentor chỉ giữ một phòng: đang trực phòng khác ở máy khác (cùng `tid`) thì bị chặn, báo "Bạn đang trực Phòng X ở máy khác…". Không phân ca, không phân phòng. Quản trị kết thúc phòng của người khác bằng `force=1`; học viên trong phòng về hàng chờ, giữ thứ tự và thời gian đã dùng. Đồng hồ lượt chỉ cộng khi cả Mentor và học viên có mặt (Mentor vắng 3 phút: học viên về đầu hàng; học viên vắng 5 phút: hết lượt). *Bản cũ 15/12:* chỉ 2 phòng. Phòng mở khi có Mentor bắt đầu ca (trong hay ngoài khung giờ), mỗi phòng một Mentor; phòng đã có người thì Mentor khác chỉ chọn phòng còn lại. Khung giờ chỉ để ghi Trong giờ / Ngoài giờ. Hàng chờ mở khi có ít nhất một phòng có Mentor trực; không ai trực thì học viên gửi tin nhắn hỏi Mentor.
2e. **Đăng nhập bằng token (18/12/2026, anh yêu cầu; thay "vào phòng không cần mã" 17/12):** Từ 01/01/2027 Cổng Mentor đăng nhập bằng số điện thoại và mật khẩu như trang quản trị (docs/luong/quan-tri.md); token chỉ còn nhận trong lúc chuyển, khi để trống tên đăng nhập. Token riêng từng Mentor (máy chủ giữ bản băm, `MENTOR_TEAM[].h`) hoặc token dùng thử (`MENTOR_DEMO` = {tok, id}, rõ chữ vì hiện công khai; chưa đặt = `mentor-12345`, id rỗng = Mentor đầu tiên đang dùng; id đã đặt mà Mentor đó bị xóa/Tạm khóa thì token hết dùng). `ping` trả `tok` để cổng hiện dòng gợi ý; `teamset` nhận `demo` (kiểm ≥ 8 ký tự, không trùng `MENTOR_KEY`, không trùng token riêng). `openin` báo lỗi; phiên `ot:` đã cấp trước 18/12 vẫn hợp lệ tới khi hết ca. Kết thúc ca ở cổng thì vẫn đăng nhập, về màn Sẵn sàng vào trực (anh 31/12/2026, thay tự đăng xuất 18/12).
2e. **Tên Mentor = tên tài khoản Mentor đang trực** (16/12/2026). Không ai trực thì hiện tên phòng (tên trong admin, rồi tên cuộc họp Zoom).
3. Mỗi học viên chỉ có 1 chỗ trong hàng. Hàng tối đa `maxQueue` người (0 = không giới hạn).
4. Ai xếp trước vào trước (theo thời điểm xếp, máy chủ cấp, không theo giờ trình duyệt).
5. Phòng trống: mentor bấm **Mời người kế tiếp** (hoặc `autoNext = true` thì máy chủ tự mời). Người được mời có `callSecs` giây để vào (mặc định 30 giây, anh đổi 17/12/2026). Không vào thì gọi lại; quá `maxCalls` lần thì **bỏ lượt** (`skip`) và mời người sau. Học viên bị bỏ lượt được xếp lại từ cuối.
6. Mỗi lượt tối đa `turnMins` phút; còn `warnMins` phút thì báo học viên. Hết giờ thì lượt tự kết thúc (mentor có thể kết thúc sớm).
7. Hết ca mà còn người chờ: câu hỏi của họ chuyển thành **tin nhắn hỏi Mentor**, mentor trả lời trong ca kế tiếp.
8. Ngoài giờ: gửi tin nhắn hỏi Mentor. Mentor trả lời trong admin, học viên thấy trong app (có thông báo).
9. Giờ dự kiến: mỗi phòng đang mở rảnh lúc nào (người trong phòng vào lúc + `turnMins`), xếp lần lượt người đứng trước vào phòng rảnh sớm nhất trong các phòng họ chấp nhận (`A.mq.estimate`).

Trạng thái một lượt (`entry.status`): `wait` (đang chờ) › `call` (đang mời, `calls` = số lần gọi, `callAt`) › `in` (trong phòng, `inAt`) › `done` (`endWhy`: `time` hết giờ, `self` học viên rời, `mentor` mentor kết thúc). Nhánh phụ: `skip` (`nocall` gọi không vào, `mentor` mentor bỏ), `left` (`self` học viên rời hàng, `closed` hết ca).

## 3. Zoom

- Dùng **Zoom Meeting SDK for Web, Component View** (`@zoom/meetingsdk`, `ZoomMtgEmbedded`) để nhúng phòng họp vào đúng khung `.mq-zoom` của trang Hỏi Mentor. Không mở app Zoom riêng.
- Bố cục 2 người (16/12/2026): mỗi bên thấy người kia là khung chính, hình mình là ô nhỏ. Máy xem được nhiều video: `defaultViewType: 'speaker'`, `setViewType('speaker')` rồi `addPin(người kia)`, chọn lại khi có `user-added/removed/updated`. iPhone, iPad: SDK chỉ cho `gallery`/`minimized` (tối đa 2 ô bằng nhau), khung hẹp cho cao rộng × 9/8 để 2 ô xếp chồng. Khung rộng tối đa `zoomW` (mặc định 640px), căn giữa.
- Mỗi phòng là một cuộc họp định kỳ (recurring, không giờ cố định) do **một tài khoản Zoom có trả phí của trung tâm** làm chủ (host). 2 phòng chạy song song cần 2 tài khoản host (một tài khoản không chủ trì 2 cuộc họp cùng lúc). Mentor đăng nhập Zoom bằng tài khoản host của phòng mình.
- Tạo một ứng dụng Meeting SDK (Zoom Marketplace, loại General app) **trong cùng tài khoản Zoom của trung tâm**. Theo quy định Zoom áp từ 2/3/2026, SDK vào cuộc họp **của chính tài khoản chủ ứng dụng** chỉ cần chữ ký JWT; vào cuộc họp của tài khoản khác mới cần thêm OBF/ZAK. Vì vậy các phòng phải thuộc tài khoản của trung tâm (xem [FAQ Zoom](https://developers.zoom.us/docs/meeting-sdk/obf-faq/)).
- Bật phòng chờ (Waiting Room) của Zoom để chặn người lạ có link. Học viên không bao giờ thấy số phòng, mật khẩu: máy chủ chỉ trả về cho người đang ở trạng thái `call` của đúng phòng.
- Chữ ký (JWT) ký ở máy chủ bằng SDK Secret (biến môi trường, không đưa xuống trình duyệt), `role = 0` (người tham gia), hạn ngắn (vd. 5 phút).
- Chỗ nối trong code: `A.mq.zoom.join()` / `leave()` trong `next/man/mentor/zoom.ts` (có sẵn đoạn mẫu trong chú thích), gọi từ nút Vào phòng / Rời phòng ở `next/man/hoi-mentor/phong-zoom.ts`.
- Khi học viên rời cuộc họp (sự kiện `connection-change` của SDK) hoặc mentor đưa học viên ra, gọi API kết thúc lượt. Có thể nghe webhook `meeting.participant_left` để chắc chắn.

## 4. Máy chủ (Next.js trên Vercel + Supabase)

### Bảng (Postgres, bật RLS)

| Bảng | Cột chính |
|---|---|
| `mentor_settings` | một dòng JSON giống `A.MENTOR_ROOM` (admin sửa) |
| `mentor_rooms` | `id`, `name` (dự phòng khi chưa đọc được tên Zoom), `zoom_meeting_number`, `zoom_password`, `zoom_join_url` (chỉ server đọc), `zoom_topic` (tên cuộc họp = tên mentor hiển thị), `on`; ca trực: `mentor_duty` (`room_id`, `mentor_name`, `client_id`, `heartbeat_at`) |
| `mentor_queue` | `id`, `user_id`, `day`, `skill`, `text`, `files` (đường dẫn Storage), `ctx`, `want` (phòng chọn, rỗng = phòng nào trống trước), `moved`, `status`, `room_id`, `calls`, `call_at`, `in_at`, `end_at`, `end_why`, `used_session`, `created_at` |
| `mentor_credits` | `id`, `user_id`, `queue_id` (lượt liên quan), `n` (số buổi cộng), `why`, `by` (người cộng), `created_at` |
| `mentor_days` | `user_id`, `day` (ngày đã trừ 1 buổi; khóa chính 2 cột: mỗi ngày trừ tối đa 1 buổi) |
| `mentor_asks` | `id`, `user_id`, `skill`, `text`, `files`, `ctx` (jsonb: buổi/câu/đáp án học viên chọn), `from` (`text`/`queue`/`lesson`/`note`), `trial`, `status` (`new`/`ans`/`off` rút lại), `answer`, `answered_by`, `answered_at`, `edited_at`, `seen` |
| `mentor_ask_parts` | `id`, `ask_id`, `kind` (`add` bổ sung / `more` hỏi thêm), `text`, `files`, `answer`, `answered_by`, `answered_at`, `edited_at`, `created_at` (bản demo giữ trong `adds`, `more` của câu hỏi) |

- Học viên chỉ đọc được dòng của mình; xem số người chờ và trạng thái phòng qua view rút gọn (không lộ tên người khác). Mentor/quản trị đọc hết.
- Tệp đính kèm lên **Supabase Storage** (bucket riêng, link ký có hạn), giới hạn 3 tệp, 10 MB/tệp, ảnh/PDF/Word.

### API (Route Handlers, kiểm quyền bằng phiên Supabase)

| API | Việc |
|---|---|
| `POST /api/mentor/queue` | Xếp hàng (kiểm giờ trực, quyền Mentor, chưa có chỗ, `maxQueue`) |
| `PATCH /api/mentor/queue/:id` | Sửa câu hỏi; rời hàng |
| `POST /api/mentor/queue/:id/ticket` | Vé Zoom (JWT + số phòng, mật mã cho SDK; không gửi link mời): chỉ khi `status` là `call` hoặc `in` của đúng người |
| `POST /api/mentor/queue/:id/enter` | Vào phòng (Zoom báo đã vào): `call` › `in`; nếu hôm nay chưa trừ thì trừ 1 buổi (thêm dòng `mentor_days`, cùng giao dịch) |
| `POST /api/mentor/queue/:id/end` | Kết thúc lượt |
| `PATCH /api/mentor/queue/:id/room` | Đổi phòng một lần (`want`, `moved`, xếp lại cuối hàng) |
| `POST /api/mentor/credits` | Mentor/quản trị cộng bù (lượt, số buổi, lý do, người cộng) |
| `POST /api/zoom/webhook` | Nhận `meeting.participant_joined` / `participant_left` từ Zoom (xác thực chữ ký `x-zm-signature`): vào/ra phòng thật, khớp học viên theo tên hiển thị kèm mã lượt; thay cho việc app tự báo ở bản chạy thử |
| `POST /api/mentor/rooms/:id/next` | Mentor mời người kế tiếp (khóa dòng `FOR UPDATE SKIP LOCKED` để 2 phòng không mời trùng một người) |
| `POST /api/mentor/asks`, `POST /api/mentor/asks/:id/answer` | Tin nhắn hỏi Mentor (kèm `ctx`; chưa có gói thì kiểm `freeAsks` phía máy chủ), trả lời (vào phần mới nhất) |
| `PATCH /api/mentor/asks/:id`, `POST /api/mentor/asks/:id/parts`, `DELETE /api/mentor/asks/:id` | Học viên sửa, bổ sung, hỏi thêm, rút lại: máy chủ chỉ cho khi đúng trạng thái (sửa/bổ sung/rút lại khi `new`, hỏi thêm khi `ans`) |

- **Thời gian thực:** Supabase Realtime (postgres_changes trên `mentor_queue`, `mentor_asks`) để app cập nhật vị trí, báo đến lượt, admin thấy người mới, không cần tải lại.
- **Luật theo giờ** (gọi lại, bỏ lượt, hết giờ lượt, hết ca chuyển tin nhắn hỏi Mentor, `autoNext`): một hàm chạy mỗi 10–15 giây (Supabase Edge Function + pg_cron, hoặc Vercel Cron mỗi phút kết hợp kiểm tra khi có thao tác). Logic giống `tick()` trong `src/js/mentorq.js`.
- **Báo đến lượt khi đã đóng app:** Web Push (service worker) hoặc Zalo ZNS; trong app đã có hộp báo lớn ở mọi trang, chuông lặp lại, rung, nháy tiêu đề tab và thông báo của trình duyệt (khi học viên bật ở ô kiểm tra mic/camera, app còn mở ở tab khác).

## 5. Chi phí và việc trung tâm chuẩn bị

- Mỗi phòng một tài khoản Zoom trả phí (gói Pro trở lên) làm host; ứng dụng Meeting SDK miễn phí tạo trong Marketplace.
- Phòng, khung giờ nhập ở admin › Mentor › Khung giờ & phòng. Mentor có tài khoản riêng (admin › Mentor › Tài khoản) và làm việc ở Cổng Mentor `mentor.html`; tên trực theo tài khoản. Không phân ca: bấm Vào trực là vào phòng trống đầu tiên, đầy thì không vào được; quản trị bấm Mời ra và khóa thì Mentor bị đẩy ra và token hết dùng (18/12/2026). Bản chính thức nên chuyển đăng nhập Mentor sang hệ tài khoản chung (mục Phân quyền admin ở docs/04).
- Quy định nội bộ: mentor mở Zoom trước giờ trực 5 phút, ghi chú ngắn sau mỗi lượt (có thể thêm ô ghi chú sau lượt ở bước sau).

## 6. Việc còn để ngỏ (cần anh quyết)

- Có giới hạn số lượt mỗi ngày cho gói không giới hạn không (bản demo: không giới hạn, chỉ 1 chỗ trong hàng cùng lúc).
- Có ghi hình các lượt không (cần báo học viên trước).
