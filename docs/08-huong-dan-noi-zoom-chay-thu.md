# Hướng dẫn nối Hỏi Mentor với Zoom thật (bản chạy thử)

Bản chạy thử dùng Google Apps Script gắn vào chính Google Sheet nhận đăng ký của website. Hàng chờ, tin nhắn hỏi Mentor và các lần cộng bù được lưu ở 3 tab mới trong Sheet đó. Bản chính thức sẽ chuyển sang Vercel + Supabase (xem `docs/07-dac-ta-mentor-zoom.md`).

> **Đổi phòng Zoom, đổi tài khoản Zoom: làm ngay trong admin (từ 30/12/2026)**, xem mục dưới. Các bước 1 tới 7 chỉ cần khi dựng máy chủ mới từ đầu.
> Khóa Zoom chỉ dán vào hộp trong admin. Không dán vào mã, vào chat hay vào repo. Không ai cần anh gửi khóa.

## Đổi phòng, đổi tài khoản Zoom trong admin

Vào admin › Mentor › **Đang trực**, thẻ **Phòng và tài khoản Zoom**. Trang quản trị phải đăng nhập bằng tài khoản quản trị; đang ở phần chỉ soạn nội dung thì bấm Mở đủ mọi mục ở cuối menu.

**Đổi hoặc nối một phòng:** bấm **Đổi phòng** (hoặc **Nối phòng**), dán cả lời mời Zoom vào ô đầu, app tự tách số phòng, mật mã, link. Bấm **Lưu phòng**. Máy chủ hỏi Zoom trước, sai thì báo ngay và giữ phòng cũ.

**Đổi sang tài khoản Zoom khác:**
1. Đăng nhập [marketplace.zoom.us](https://marketplace.zoom.us) bằng tài khoản mới, tạo app Meeting SDK (Bước 1) và app Server-to-Server OAuth với 3 quyền (Bước 7).
2. Trên tài khoản mới, tạo cuộc họp cho từng phòng đang dùng (Bước 2).
3. Trong admin bấm **Đổi tài khoản Zoom**, dán 5 khóa và phòng mới của từng phòng, bấm **Kiểm tra và lưu**. Khóa và phòng đổi cùng một lúc.
4. Mở Cổng Mentor, bấm **Vào trực** để thử.

Đổi nhầm thì bấm **Quay lại cấu hình trước**. Đang có Mentor trực hoặc học viên trong phòng thì máy chủ không cho đổi, đợi hết ca rồi làm. Khóa đã lưu không xem lại được, trang chỉ hiện 4 ký tự cuối của Client ID.

Làm 1 lần, khoảng 30 phút. Có 6 bước.

---

## Bước 1. Tạo app Meeting SDK trên Zoom (lấy Client ID, Client Secret)

1. Đăng nhập [marketplace.zoom.us](https://marketplace.zoom.us) bằng **tài khoản Zoom của trung tâm** (tài khoản sở hữu các phòng Mentor; cần quyền chủ tài khoản hoặc admin).
2. Bấm **Develop › Build App**, chọn **General App** rồi bấm **Create**.
3. Đặt tên app, ví dụ "The Tutors Mentor".
4. Mở **Features › Embed**, bật **Meeting SDK**.
5. Mở **Basic Information** (có nơi ghi **App Credentials**), chép **Client ID** và **Client Secret**. Để tạm vào chỗ an toàn, bước 3 sẽ dán chúng vào Apps Script.

Bản chạy thử dùng được ngay khóa Development, vì app chỉ vào các phòng họp của chính tài khoản trung tâm. Muốn vào phòng của tài khoản Zoom khác thì Zoom phải duyệt app, bản chạy thử không cần.

## Bước 2. Tạo các phòng Zoom cho Mentor

1. Trong tài khoản Zoom của trung tâm, tạo **cuộc họp định kỳ, không cố định giờ** (Recurring, No fixed time) cho mỗi phòng: Phòng 1, Phòng 2.
2. Tên cuộc họp đặt tùy ý. Tên Mentor hiện trong app là tên tài khoản Mentor đang trực (admin › Mentor › Tài khoản).
3. Phòng chờ (Waiting Room): máy chủ tự tắt khi Mentor mở phòng nếu app Server-to-Server có quyền `meeting:update:meeting:admin`. Chưa có quyền này thì bỏ tích Waiting Room của phòng trên zoom.us; người lạ vẫn bị app mời ra sau 20 giây.
4. Với mỗi phòng, chép 3 thứ: **số phòng họp (Meeting ID)**, **mật mã (Passcode)** và **link mời**.

Mentor mở phòng ngay trong Cổng Mentor sau khi bấm Vào trực (xem phần Vào trực bên dưới).

## Bước 3. Đặt mã cài đặt, dán khóa vào Script Properties

Chỉ `MENTOR_KEY` là phải đặt ở đây. Khóa Zoom và phòng nhập trong admin cũng được, máy chủ ghi vào đúng các dòng dưới.

1. Mở Google Sheet nhận đăng ký của website, chọn **Tiện ích mở rộng › Apps Script**.
2. Bấm biểu tượng bánh răng **Cài đặt dự án**, kéo xuống **Thuộc tính tập lệnh (Script Properties)**, bấm **Thêm thuộc tính tập lệnh** và thêm từng dòng:

| Thuộc tính | Giá trị |
|---|---|
| `ZOOM_SDK_KEY` | Client ID ở bước 1 |
| `ZOOM_SDK_SECRET` | Client Secret ở bước 1 |
| `MENTOR_KEY` | Mã cài đặt anh tự đặt, ít nhất 8 ký tự. Chỉ gõ ở form Tạo tài khoản quản trị đầu tiên, sau đó đăng nhập bằng số điện thoại và mật khẩu (docs/03 mục Mã cài đặt) |
| `ROOM_p1` | `số phòng họp|mật mã|link mời` của Phòng 1, ví dụ `81234567890|abc123|https://us06web.zoom.us/j/81234567890?pwd=xxxx` |
| `ROOM_p2` | Như trên, cho Phòng 2. Không cần dán tay: nối trong admin (mục đầu trang) |

3. Bấm **Lưu thuộc tính tập lệnh**.

**Tùy chọn: để app tự đọc tên phòng từ Zoom.** Nếu bỏ qua, app hiện tên phòng đặt trong admin (Phòng 1, Phòng 2).
1. Trên Zoom Marketplace, tạo thêm app **Server-to-Server OAuth** và cấp quyền đọc cuộc họp (`meeting:read`).
2. Thêm 3 thuộc tính: `ZOOM_API_ACCOUNT` (Account ID), `ZOOM_API_ID` (Client ID), `ZOOM_API_SECRET` (Client Secret) của app đó.

## Bước 4. Thêm file mentor.gs và sửa file nhận đăng ký

Dự án Apps Script sẽ có **2 file**:

| File | Lấy ở đâu | Làm gì |
|---|---|---|
| File nhận đăng ký đang có (thường tên `Mã.gs` / `Code.gs`) | Repo web: `scripts/google-apps-script.gs` (bản mới) | **Xóa hết nội dung cũ, dán bản mới.** Bản mới giữ nguyên phần nhận đăng ký và trang quản lý đăng ký (ADMIN_KEY), chỉ thêm đoạn chuyển yêu cầu Hỏi Mentor sang file mentor.gs |
| File mới `mentor.gs` | Repo app: `scripts/apps-script/mentor.gs` | Bấm dấu **+** cạnh Tệp › **Tập lệnh**, đặt tên `mentor`, dán toàn bộ nội dung |

Lưu ý:
- Nếu file cũ đã điền `ADMIN_KEY` hoặc `NOTIFY_EMAIL`, **điền lại 2 dòng đó** vào bản mới trước khi lưu.
- Cả dự án chỉ được có **một** `doGet` và **một** `doPost`, cả hai nằm ở file nhận đăng ký. File `mentor.gs` không có hai hàm này. Đừng dán `doPost` vào `mentor.gs`.
- Bấm **Lưu** (biểu tượng đĩa).

**Chạy thử trong trình soạn:** chọn hàm `mqTest` ở thanh trên, bấm **Chạy**. Lần đầu Google hỏi cấp quyền (đọc và ghi Sheet, gọi Zoom), bấm cho phép. Mở **Nhật ký thực thi**:
- Thấy `"zoom":true` là đã đọc được khóa Zoom, thấy `"key":true` là đã đặt MENTOR_KEY.
- Thấy "Đã ký được vé Zoom cho phòng p1" là ổn.

## Bước 5. Triển khai phiên bản mới (giữ nguyên link /exec)

1. Bấm **Triển khai › Quản lý triển khai**.
2. Bấm **bút chì** ở bản triển khai đang dùng, mục **Phiên bản** chọn **Phiên bản mới**, rồi bấm **Triển khai**.
3. Link `/exec` giữ nguyên, nên form đăng ký của website vẫn chạy như cũ. **Đừng** bấm "Tùy chọn triển khai mới", vì làm vậy sẽ ra link khác.

## Bước 6. Bật trong admin app

1. Mở admin app › Mentor › **Khung giờ & phòng**.
2. Ô **Máy chủ chạy thử** đã điền sẵn link `/exec` của Sheet đăng ký (từ 15/12/2026), không cần dán. App chỉ dùng máy chủ khi máy chủ trả lời như máy chủ Hỏi Mentor (đã có mentor.gs và đã triển khai Phiên bản mới); chưa thì app vẫn chạy như bản demo và không gửi gì lên, nên điền sẵn trước không làm hỏng phần đăng ký. Mã phòng trong app là p1 (Phòng 1), p2 (Phòng 2), khớp với `ROOM_p1`, `ROOM_p2`. Muốn ép chạy bản demo thì gõ `demo` vào ô này. Mới đặt `ROOM_p1` thì học viên chỉ thấy Phòng 1; phòng nào chưa có `ROOM_...` sẽ tự ẩn, thêm vào Script Properties là hiện lại (không cần triển khai lại). Tên phòng hiện trong app là tên đặt trong admin (Phòng 1, Phòng 2); tên Mentor do Mentor nhập khi bắt đầu ca. Học viên đứng đầu hàng chỉ được mời vào phòng khi Mentor bấm **Mời người kế tiếp** ở Cổng Mentor › Điều hành buổi, hoặc bật **Tự mời người kế tiếp** (`autoNext`) ở Mentor › Khung giờ & phòng rồi mở lại trang Điều hành buổi để gửi cài đặt lên máy chủ.
3. Mở **Điều hành buổi**, đăng nhập trang quản trị bằng **tài khoản quản trị**. Thấy nhãn "Đã nối máy chủ" và "Zoom sẵn sàng" là xong. Cài đặt khung giờ, phòng và thời lượng lượt sẽ tự gửi lên máy chủ.

## Bước 7 (tuỳ chọn). Mentor điều hành ngay trong trang, không cần app Zoom

Để Mentor bắt đầu cuộc họp với vai chủ trì ngay trong admin › **Điều hành buổi**, máy chủ cần lấy "ZAK" của chủ phòng qua một app Zoom loại **Server-to-Server OAuth** (khác app Meeting SDK ở Bước 1):

1. Vào marketplace.zoom.us, đăng nhập tài khoản chủ phòng Zoom. Bấm **Phát triển › Xây dựng ứng dụng** (Develop › Build App), chọn **Server-to-Server OAuth**, đặt tên (vd. ITTs Mentor), bấm **Tạo**.
2. Tab **Thông tin đăng nhập ứng dụng** (App Credentials): chép **Account ID**, **Client ID**, **Client Secret**.
3. Tab **Thông tin** (Information): điền tên công ty, tên và email người liên hệ.
4. Tab **Phạm vi** (Scopes) › **Thêm phạm vi**: tìm và tích `meeting:read:meeting:admin` (xem cuộc họp) và `user:read:token:admin` (lấy token người dùng, có nơi ghi là `user:read:zak:admin`). Bấm **Xong**.
   Danh sách đủ quyền app đang gọi (16/12/2026), thêm một lần là đủ:
   - `meeting:read:meeting:admin`: đọc cuộc họp (tên phòng, chủ phòng). API: GET /meetings/{id}.
   - `user:read:zak:admin` (nơi khác ghi `user:read:token:admin`): lấy ZAK để Mentor vào vai chủ trì. API: GET /users/{id}/token?type=zak.
   - `meeting:update:meeting:admin`: tắt phòng chờ của cuộc họp. API: PATCH /meetings/{id}. Không phải `meeting:write`.
   Thêm quyền xong không cần làm gì thêm: máy chủ tự bỏ token cũ, lấy token mới khi Mentor vào phòng lần sau (kết quả lỗi chỉ nhớ 1 phút).
5. Tab **Kích hoạt** (Activation): bấm **Kích hoạt ứng dụng**.
6. Admin › Mentor › Đang trực › **Đổi tài khoản Zoom** (chưa có khóa nào thì nút ghi **Nhập khóa Zoom**), dán Account ID, Client ID, Client Secret vào phần App Server-to-Server OAuth, các ô khác để trống.
7. Thêm quyền (scope) `meeting:update:meeting:admin` cho app này để máy chủ tự tắt phòng chờ. Token cũ thiếu quyền thì máy chủ tự lấy token mới rồi thử lại.

Có app này thì app còn tự đọc tên cuộc họp làm tên phòng. Chưa có thì trang Điều hành vẫn mở phòng được nhưng Mentor vào như người tham gia; khi đó quản trị cần cuộc họp đã được chủ phòng bắt đầu trên zoom.us (việc kỹ thuật, học viên không thấy).

## Tắt bớt nút trên khung video (16/12/2026)

Khung Zoom nhúng trong app (Component View) không có tùy chọn ẩn từng nút trên thanh công cụ. App đã làm được những việc sau:
- Không cho kéo dãn khung video, khóa kéo thả các bảng của Zoom.
- Neo các bảng Cài đặt, Người tham gia, Trò chuyện, Thông tin ngay dưới khung video.
- Khung chính là người kia, hình của mình là ô nhỏ.

Các nút học viên không cần thì tắt trong cài đặt tài khoản Zoom của trung tâm. Vào zoom.us › Settings › Meeting, áp dụng cho cả 2 tài khoản phòng:
- **Chat:** tắt Meeting chat. Mentor dặn dò qua app.
- **Screen sharing:** để Who can share = Host Only.
- **Captions:** tắt Closed captioning và Automated captions.
- **Reactions:** tắt Meeting reactions và Non-verbal feedback.
- **Virtual background:** tắt nếu không cần.

Nút nào bị tắt ở tài khoản thì Zoom tự bỏ khỏi thanh công cụ. Mic, camera, Cài đặt (chọn mic, loa, camera) và nút rời phòng thì luôn còn.

## Đổi tên phòng, tên Mentor

- Tên phòng: admin › Mentor › Khung giờ & phòng › Phòng › ô **Tên**, Lưu rồi Xuất bản.
- Tên Mentor: tên tài khoản ở admin › Mentor › **Tài khoản Mentor**. Không ai trực thì app hiện tên phòng.

## Vào trực (từ 16/12/2026, không còn phân ca)

1. Mentor mở Cổng Mentor (`mentor.html`), nhập token đăng nhập (hoặc token dùng thử ở dòng gợi ý), cho phép mic và camera (nút "Cho phép mic, camera" ngay trên trang), bấm **Vào trực**. Máy chủ tự xếp vào phòng còn trống (Phòng 1 trước). Phòng sáng trong app, học viên xếp hàng được ngay. Ngoài khung giờ vẫn vào được, app chỉ ghi "Ngoài giờ gặp Mentor". Lần bấm này cũng bật âm thanh để app gọi thầy; trình duyệt chặn tiếng thì trang hiện nút Bật âm thanh.
2. Hàng trống thì không cần vào phòng, cứ để trang mở (trang ghi "Bạn đang trực"). Có người vào hàng, app đổ chuông, đọc to lặp lại mỗi 20 giây và tự mở phòng Mentor ngay trong trang (là chủ phòng nếu đã có app Server-to-Server OAuth). Học viên chỉ được gọi khi phòng của thầy đã mở xong. Hàng trống 3 phút thì app tự rời phòng, vẫn đang trực.
3. Giữ trang mở trong lúc trực. Đồng hồ lượt chỉ chạy khi cả Mentor và học viên có mặt. Mentor mất kết nối quá 3 phút thì học viên đang gặp về đầu hàng chờ. Xong thì bấm **Kết thúc ca**; học viên còn trong phòng về hàng chờ, giữ thứ tự. Quên bấm: hết giờ trực mà phòng rảnh 5 phút thì app tự kết thúc ca; đóng trang hoặc mất mạng quá 3 phút thì máy chủ tự tắt phòng.
4. Không ai trực thì học viên thấy form gửi tin nhắn hỏi Mentor.

## Tạo và nối Phòng 2

- **Phòng 2 phải nằm trong cùng tài khoản Zoom của trung tâm** (tài khoản có app Meeting SDK và app Server-to-Server). Phòng tạo ở tài khoản Zoom khác thì app Meeting SDK chưa duyệt không vào được, và trang Điều hành không lấy được vai chủ trì.
- **Hai phòng chạy cùng lúc:** một người dùng Zoom chỉ chủ trì được 1 cuộc họp tại một thời điểm (gói Pro). Nên tạo Phòng 2 dưới **một người dùng khác có giấy phép (Licensed) trong cùng tài khoản** (Zoom › Quản lý người dùng › Thêm người dùng), rồi người đó tạo cuộc họp. Máy chủ tự lấy vai chủ trì theo chủ của từng cuộc họp. Gói Business trở lên có thể bật cho 1 người chủ trì 2 cuộc họp cùng lúc thay cho cách này.
- Cài đặt cuộc họp giống Phòng 1: định kỳ, không cố định giờ; có mật mã; bật Phòng chờ; cho phép vào trước chủ phòng: tắt.
- Có số phòng, mật mã, link thì vào admin › Mentor › Đang trực, bấm **Nối phòng** ở dòng Phòng 2, dán vào, Lưu. Học viên thấy phòng ngay. Phòng không thuộc tài khoản trung tâm thì trang báo ngay khi lưu.

## Tự cập nhật mã Apps Script (không phải dán tay)

Các file đi kèm `mentor.gs` (`afi.gs`, `bai.gs`, `order.gs`, `hoi.gs`) cũng được đưa lên cùng lúc.

Từ 15/12/2026 repo app có GitHub Action `.github/workflows/apps-script.yml`. Mỗi khi main của app có mentor.gs mới (và mỗi sáng 8:15 để lấy file nhận form mới của repo web), Action lấy mã đang chạy trong dự án Apps Script của Sheet "ITTs - App data", thay **mentor.gs** bằng bản trong repo app, thay **file nhận form** bằng `scripts/google-apps-script.gs` của repo web (giữ nguyên `ADMIN_KEY`, `NOTIFY_EMAIL` đang điền trong Apps Script), rồi triển khai lại **đúng bản triển khai của link `/exec` app đang dùng** (lấy từ `MENTOR_ROOM.api` trong `src/js/data/settings.js`) nên link không đổi. Không có gì mới thì không triển khai. Script Properties (khóa Zoom, ROOM_…) không bị đụng tới.

Cài một lần (anh làm, không gửi gì qua chat):
1. Bật Apps Script API cho tài khoản Google sở hữu Sheet: mở https://script.google.com/home/usersettings, bật **Google Apps Script API**.
2. Trên máy tính đã cài Node.js (https://nodejs.org, bản LTS), mở Terminal / Command Prompt, chạy `npx @google/clasp@2.4.2 login`, đăng nhập đúng tài khoản Google đó và bấm Cho phép. Lệnh tạo file `.clasprc.json` trong thư mục người dùng (Windows: `C:\Users\<tên>\.clasprc.json`, Mac: `~/.clasprc.json`).
3. Mở Apps Script của Sheet › **Cài đặt dự án** (bánh răng), chép **Mã tập lệnh (Script ID)**.
4. Trên GitHub repo app: **Settings › Secrets and variables › Actions › New repository secret**, thêm 2 secret:
   - `CLASPRC_JSON`: toàn bộ nội dung file `.clasprc.json` ở bước 2.
   - `SCRIPT_ID`: Script ID ở bước 3.
5. Vào tab **Actions › Cập nhật mã Apps Script › Run workflow** để chạy thử. Chạy xong, mở link `/exec?action=mentor_ping` thấy `"ok":true` là được.

Chưa có đủ 2 secret thì Action tự bỏ qua, không báo lỗi. Đăng nhập clasp hết hạn hoặc bị thu hồi thì commit mang dấu ✗ *Mã Apps Script* (`node scripts/bao-loi.js xem`, không có mail): chạy lại bước 2 và thay secret `CLASPRC_JSON`. Secret `DEPLOYMENT_ID` (nếu có) chỉ dùng khi settings.js không có link `/exec`; đừng dùng mã của bản Head (bản thử) vì Google không cho sửa bản đó (lỗi "Read-only deployments may not be modified"). Bấm Run workflow thì luôn triển khai lại. Muốn dừng tự cập nhật: xóa secret `SCRIPT_ID`. Code gộp file: `scripts/apps-script/sync.js`.

## Thử một vòng

1. Trên máy tính, mở app (trang GitHub), vào **Hỏi Mentor** khi đã có Mentor vào trực, ghi câu hỏi rồi bấm **Xếp hàng**.
2. Ở máy Mentor, Cổng Mentor: bấm **Vào trực** (từ 16/12/2026 admin không vào trực nữa). Khi học viên vào hàng, app đổ chuông và tự mở phòng Mentor; phòng mở xong thì bấm **Mời người kế tiếp**.
3. App học viên đổ chuông, bấm **Vào phòng Mentor**: khung video hiện ngay trong trang, cả máy tính lẫn điện thoại. App không bao giờ mở link Zoom hay app Zoom ngoài.
4. Xong lượt, bấm **Rời phòng** hoặc **Xong lượt**. Trong admin, bảng **Lượt đã gặp và cộng bù** có dòng của lượt này. Thử bấm **Cộng bù**, rồi xem app học viên có hiện buổi được cộng lại không.
5. Mở Google Sheet: các tab `Mentor hang cho`, `Mentor cau hoi`, `Mentor cong bu` có dữ liệu.

Nên thử trên trang GitHub của app. Khung Zoom có thể không chạy bên trong khung xem trước của claude.ai, vì khung đó chặn camera và micro.

## Lỗi hay gặp

- **Học viên thấy "Chưa mở được phòng Mentor":** khung video trong trang bị lỗi; dòng báo có mã lỗi (mở Console của trình duyệt thấy dòng `[Hỏi Mentor] Zoom không nhúng được`). Từ 16/12/2026 app không mở tab hay app Zoom riêng nữa (để không lộ số phòng, mật mã), học viên bấm Thử lại, lượt vẫn giữ.
- **Mã lỗi Zoom `load`:** trình duyệt không tải được thư viện Zoom. App tải từ CDN chính của Zoom `source.zoom.us` (bản cũ tải từ jsDelivr bị chặn vì gói Zoom quá 50 MB). Nếu vẫn gặp: tắt tiện ích chặn quảng cáo cho trang app, hoặc mạng công ty đang chặn `source.zoom.us`.

| Hiện tượng | Cách xử lý |
|---|---|
| Admin báo "Không kết nối được máy chủ" | Link /exec sai, hoặc bản triển khai chưa để **Bất kỳ ai** truy cập |
| Màn đăng nhập admin báo "Tên đăng nhập hoặc mật khẩu chưa đúng" | Đăng nhập bằng số điện thoại và mật khẩu của tài khoản nhân viên, không phải `MENTOR_KEY`. Form tạo tài khoản báo "Mã cài đặt chưa đúng" thì mã vừa gõ khác `MENTOR_KEY` |
| "Máy chủ chưa có khóa Zoom" | Nhập khóa app Meeting SDK ở admin › Mentor › Đang trực › Đổi tài khoản Zoom |
| Thẻ Zoom ghi "Zoom chưa nhận khóa" | Bấm Vào trực ở Cổng Mentor để thử. Phòng mở được thì không sao; không mở được thì chép lại khóa |
| Báo "Đang có Mentor trực" khi đổi | Đợi Mentor kết thúc ca, hoặc bấm Mời ra ở bảng phòng, rồi đổi |
| Học viên bấm Vào phòng thì báo chưa nối Zoom | Phòng chưa nối: bấm Nối phòng ở thẻ Phòng và tài khoản Zoom |
| Khung Zoom không hiện, app mở Zoom ở tab mới | Trình duyệt chặn tải bộ Zoom. App tự chuyển sang mở link Zoom, lượt vẫn tính bình thường |
| Form đăng ký website lỗi | Kiểm tra lại bước 4: file nhận đăng ký phải là bản mới, và `ADMIN_KEY` đã điền lại |

## Giới hạn của bản chạy thử

- Chưa có đăng nhập. Học viên được nhận diện bằng mã ngẫu nhiên lưu trong trình duyệt, nên đổi máy hoặc xóa dữ liệu trình duyệt sẽ không thấy câu hỏi cũ. Gói Mentor, số buổi và lượt hỏi thử vẫn do app trên máy học viên tính.
- Tệp đính kèm chỉ lưu tên tệp, chưa lưu file.
- App hỏi máy chủ 4 giây một lần khi học viên ở trang Hỏi Mentor hoặc đang trong hàng, 30 giây một lần ở trang khác. Đủ cho vài chục học viên chạy thử. Nếu đông hơn, Apps Script có thể chậm.
- Phòng chờ Zoom: khi Mentor mở Zoom vai chủ trì, máy chủ thử tắt phòng chờ của cuộc họp qua Zoom API (cần quyền `meeting:update:meeting:admin` trong app Server-to-Server OAuth). Không tắt được thì trang Mentor nhắc bỏ tích Waiting Room của phòng trên zoom.us. App tự canh người lạ: ai trong Zoom không khớp lượt nào bị mời ra sau 20 giây (tắt ở cài đặt `autoKick`).
- Đếm lượt dựa vào app: trên máy tính, Zoom trong trang báo đã vào hoặc đã rời phòng. Điện thoại cũng dùng Zoom trong trang. Zoom không gửi được sự kiện vào/ra về Apps Script (Zoom chưa xác thực được địa chỉ Apps Script), nên bản chính thức trên Vercel sẽ nhận sự kiện này trực tiếp từ Zoom.

## Tạo tài khoản Cổng Mentor cho giáo viên

1. Vào admin › Mentor › Đang trực, đăng nhập trang quản trị bằng tài khoản quản trị, một lần trên máy đó.
2. Mở admin › Mentor › **Tài khoản Mentor**. Lần đầu đã điền sẵn Thầy Danh và Thầy Tín; sửa tên nếu cần. Không còn phân ca, phân phòng.
3. Bấm **Tạo token đăng nhập** ở từng thầy: app lưu lên máy chủ và hiện token kèm link cổng `https://mittomap.github.io/ITTs-Appweb/mentor.html`. Bấm Chép rồi gửi riêng cho từng thầy (Zalo, email). Máy chủ chỉ giữ bản mã hóa nên không xem lại mã được; quên mã thì tạo mã mới, mã cũ hết dùng ngay.
4. Thầy mở link, nhập token, bấm **Vào trực**: app tự xếp vào phòng còn trống (Phòng 1 trước, rồi Phòng 2). Các phòng đều có người thì báo đầy, không cho vào. Quản trị có nút **Mời ra và khóa** ở trang Điều hành buổi và Mentor › Đang trực: Mentor bị đẩy ra ngay, token hết dùng; mở lại ở Tài khoản (bật Đang dùng) hoặc tạo token mới. Mentor không cần mật khẩu quản trị và không thấy mật mã Zoom.
5. Thầy nghỉ: bật **Tạm khóa** rồi Lưu thay đổi, mã của thầy hết dùng.
