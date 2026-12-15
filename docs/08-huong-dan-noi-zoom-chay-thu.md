# Hướng dẫn nối Hỏi Mentor với Zoom thật (bản chạy thử)

Bản chạy thử dùng Google Apps Script gắn vào chính Google Sheet nhận đăng ký của website. Hàng chờ, câu hỏi bằng chữ và các lần cộng bù được lưu ở 3 tab mới trong Sheet đó. Bản chính thức sẽ chuyển sang Vercel + Supabase (xem `docs/07-dac-ta-mentor-zoom.md`).

> **Khóa Zoom chỉ đặt ở Script Properties** (bước 3). Không dán khóa vào mã, vào chat hay vào repo. Không ai cần anh gửi khóa.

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

1. Trong tài khoản Zoom của trung tâm, tạo **cuộc họp định kỳ, không cố định giờ** (Recurring, No fixed time) cho mỗi phòng: Phòng 1, Phòng 2, Phòng đặc biệt.
2. **Tên cuộc họp chính là tên Mentor hiện trong app**, ví dụ `Cô Lan - Viết, Nói`. Muốn đổi tên hiện trong app thì đổi tên cuộc họp trên Zoom.
3. Nên bật **Phòng chờ (Waiting Room)** để Mentor cho từng học viên vào.
4. Với mỗi phòng, chép 3 thứ: **số phòng họp (Meeting ID)**, **mật mã (Passcode)** và **link mời**.

Mentor mở phòng của mình trên app Zoom như bình thường (là chủ phòng), trong giờ trực của phòng đó.

## Bước 3. Dán khóa vào Script Properties

1. Mở Google Sheet nhận đăng ký của website, chọn **Tiện ích mở rộng › Apps Script**.
2. Bấm biểu tượng bánh răng **Cài đặt dự án**, kéo xuống **Thuộc tính tập lệnh (Script Properties)**, bấm **Thêm thuộc tính tập lệnh** và thêm từng dòng:

| Thuộc tính | Giá trị |
|---|---|
| `ZOOM_SDK_KEY` | Client ID ở bước 1 |
| `ZOOM_SDK_SECRET` | Client Secret ở bước 1 |
| `MENTOR_KEY` | Mật khẩu Mentor anh tự đặt, ít nhất 8 ký tự. Mentor nhập 1 lần ở admin › Hàng chờ Mentor |
| `ROOM_p1` | `số phòng họp|mật mã|link mời` của Phòng 1, ví dụ `81234567890|abc123|https://us06web.zoom.us/j/81234567890?pwd=xxxx` |
| `ROOM_p2` | Như trên, cho Phòng 2 |
| `ROOM_p3` | Như trên, cho Phòng đặc biệt |

3. Bấm **Lưu thuộc tính tập lệnh**.

**Tùy chọn: để app tự đọc tên phòng từ Zoom.** Nếu bỏ qua, app hiện tên phòng đặt trong admin (Phòng 1, Phòng 2, Phòng đặc biệt).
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

1. Mở admin app › Mentor trực tuyến › **Khung giờ & phòng Mentor**.
2. Ô **Máy chủ chạy thử** đã điền sẵn link `/exec` của Sheet đăng ký (từ 15/12/2026), không cần dán. App chỉ dùng máy chủ khi máy chủ trả lời như máy chủ Hỏi Mentor (đã có mentor.gs và đã triển khai Phiên bản mới); chưa thì app vẫn chạy như bản demo và không gửi gì lên, nên điền sẵn trước không làm hỏng phần đăng ký. Mã phòng trong app là p1 (Phòng 1), p2 (Phòng 2), p3 (Phòng đặc biệt), khớp với `ROOM_p1`, `ROOM_p2`, `ROOM_p3`. Muốn ép chạy bản demo thì gõ `demo` vào ô này. Mới đặt `ROOM_p1` thì học viên chỉ thấy Phòng 1; phòng nào chưa có `ROOM_...` sẽ tự ẩn, thêm vào Script Properties là hiện lại (không cần triển khai lại). Tên phòng hiện trong app: thêm phần thứ 4 vào `ROOM_p1`, ví dụ `81234567890|abc123|https://...|Thầy Luân - Mentor` (khoảng 2 phút sau app đổi tên). Học viên đứng đầu hàng chỉ được mời vào phòng khi Mentor bấm **Mời người kế tiếp** ở admin › Hàng chờ Mentor, hoặc bật **Tự mời người kế tiếp** (`autoNext`) ở Khung giờ & phòng Mentor rồi mở lại trang Hàng chờ Mentor để gửi cài đặt lên máy chủ.
3. Mở **Hàng chờ Mentor**, nhập **mật khẩu Mentor** (MENTOR_KEY), bấm **Lưu mật khẩu**. Thấy nhãn "Đã nối máy chủ" và "Zoom sẵn sàng" là xong. Cài đặt khung giờ, phòng và thời lượng lượt sẽ tự gửi lên máy chủ.

## Bước 7 (tuỳ chọn). Mentor điều hành ngay trong trang, không cần app Zoom

Để Mentor bắt đầu cuộc họp với vai chủ trì ngay trong admin › **Điều hành phiên Mentor**, máy chủ cần lấy "ZAK" của chủ phòng qua một app Zoom loại **Server-to-Server OAuth** (khác app Meeting SDK ở Bước 1):

1. Vào marketplace.zoom.us, đăng nhập tài khoản chủ phòng Zoom. Bấm **Phát triển › Xây dựng ứng dụng** (Develop › Build App), chọn **Server-to-Server OAuth**, đặt tên (vd. ITTs Mentor), bấm **Tạo**.
2. Tab **Thông tin đăng nhập ứng dụng** (App Credentials): chép **Account ID**, **Client ID**, **Client Secret**.
3. Tab **Thông tin** (Information): điền tên công ty, tên và email người liên hệ.
4. Tab **Phạm vi** (Scopes) › **Thêm phạm vi**: tìm và tích `meeting:read:meeting:admin` (xem cuộc họp) và `user:read:token:admin` (lấy token người dùng, có nơi ghi là `user:read:zak:admin`). Bấm **Xong**.
5. Tab **Kích hoạt** (Activation): bấm **Kích hoạt ứng dụng**.
6. Apps Script › Cài đặt dự án › Script Properties, thêm 3 dòng: `ZOOM_API_ACCOUNT` (Account ID), `ZOOM_API_ID` (Client ID), `ZOOM_API_SECRET` (Client Secret). Không cần triển khai lại.
7. Trong cài đặt cuộc họp Zoom của phòng, bật **Phòng chờ** để học viên phải chờ Mentor bấm Cho vào phòng.

Có app này thì app còn tự đọc tên cuộc họp làm tên phòng. Chưa có thì trang Điều hành vẫn mở Zoom được nhưng Mentor vào như người tham gia, chủ phòng phải bắt đầu cuộc họp bằng app Zoom.

## Đổi tên phòng (tên Mentor)

Admin › Khung giờ & phòng Mentor › Phòng › ô **Tên**, gõ tên mới (vd. Cô Lan - Mentor), Lưu rồi Xuất bản. Để tên chung như "Phòng 1" thì app lấy theo tên cuộc họp Zoom hoặc đoạn cuối `ROOM_<mã>`.

## Phòng ngoài giờ (Mentor trực ngoài khung giờ)

1. Admin › Khung giờ & phòng Mentor: ở phòng muốn dùng ngoài giờ, tích **Phòng ngoài giờ**. Phòng đó không theo khung giờ nữa. Có thể dùng phòng `p4` có sẵn: thêm `ROOM_p4` (số phòng|mật mã|link|Tên) vào Script Properties.
2. Đến ca, Mentor vào admin › **Điều hành phiên Mentor**, chọn phòng ngoài giờ, bấm **Bắt đầu ca trực**. Phòng sáng trong app, học viên xếp hàng được ngay, kể cả ngoài giờ trực.
3. Giữ trang Điều hành mở trong ca. Xong ca bấm **Kết thúc ca trực**. Đóng trang quá 10 phút thì phòng tự tắt, người còn chờ chuyển thành câu hỏi bằng chữ.

## Thử một vòng

1. Trên máy tính, mở app (trang GitHub), vào **Hỏi Mentor** trong giờ trực của một phòng, ghi câu hỏi rồi bấm **Xếp hàng**.
2. Ở máy Mentor, mở phòng Zoom của phòng đó, vào admin › Hàng chờ Mentor, bấm **Mời người kế tiếp**.
3. App học viên đổ chuông, bấm **Vào phòng Zoom**: trên máy tính, khung Zoom hiện ngay trong trang; trên điện thoại, app Zoom tự mở.
4. Xong lượt, bấm **Rời phòng** hoặc **Xong lượt**. Trong admin, bảng **Lượt đã gặp và cộng bù** có dòng của lượt này. Thử bấm **Cộng bù**, rồi xem app học viên có hiện buổi được cộng lại không.
5. Mở Google Sheet: các tab `Mentor hang cho`, `Mentor cau hoi`, `Mentor cong bu` có dữ liệu.

Nên thử trên trang GitHub của app. Khung Zoom có thể không chạy bên trong khung xem trước của claude.ai, vì khung đó chặn camera và micro.

## Lỗi hay gặp

- **Zoom mở ở tab riêng thay vì trong trang:** trên máy tính app nhúng Zoom ngay trong trang; chỉ điện thoại, máy tính bảng mới mở bằng app Zoom. Nếu máy tính vẫn mở tab riêng thì nhúng bị lỗi: thông báo hiện "mã lỗi Zoom …" (mở Console của trình duyệt thấy dòng `[Hỏi Mentor] Zoom không nhúng được`). Phòng Zoom chưa bắt đầu (Mentor chưa bấm Bắt đầu, phòng tắt "Cho phép vào trước chủ phòng") thì app không mở tab riêng mà báo học viên chờ Mentor mở phòng rồi bấm Vào phòng lại.
- **Mã lỗi Zoom `load`:** trình duyệt không tải được thư viện Zoom. App tải từ CDN chính của Zoom `source.zoom.us` (bản cũ tải từ jsDelivr bị chặn vì gói Zoom quá 50 MB). Nếu vẫn gặp: tắt tiện ích chặn quảng cáo cho trang app, hoặc mạng công ty đang chặn `source.zoom.us`.

| Hiện tượng | Cách xử lý |
|---|---|
| Admin báo "Không kết nối được máy chủ" | Link /exec sai, hoặc bản triển khai chưa để **Bất kỳ ai** truy cập |
| Admin báo "Sai mật khẩu Mentor" | Mật khẩu nhập ở admin khác `MENTOR_KEY` |
| "Máy chủ chưa có khóa Zoom" | Thiếu `ZOOM_SDK_KEY` hoặc `ZOOM_SDK_SECRET`. Sau khi sửa Script Properties, triển khai lại Phiên bản mới |
| Học viên bấm Vào phòng thì báo chưa nối Zoom | Thiếu `ROOM_<mã phòng>`, hoặc sai dạng `số|mật mã|link` |
| Khung Zoom không hiện, app mở Zoom ở tab mới | Trình duyệt chặn tải bộ Zoom. App tự chuyển sang mở link Zoom, lượt vẫn tính bình thường |
| Form đăng ký website lỗi | Kiểm tra lại bước 4: file nhận đăng ký phải là bản mới, và `ADMIN_KEY` đã điền lại |

## Giới hạn của bản chạy thử

- Chưa có đăng nhập. Học viên được nhận diện bằng mã ngẫu nhiên lưu trong trình duyệt, nên đổi máy hoặc xóa dữ liệu trình duyệt sẽ không thấy câu hỏi cũ. Gói Mentor, số buổi và lượt hỏi thử vẫn do app trên máy học viên tính.
- Tệp đính kèm chỉ lưu tên tệp, chưa lưu file.
- App hỏi máy chủ 4 giây một lần khi học viên ở trang Hỏi Mentor hoặc đang trong hàng, 30 giây một lần ở trang khác. Đủ cho vài chục học viên chạy thử. Nếu đông hơn, Apps Script có thể chậm.
- Đếm lượt dựa vào app: trên máy tính, Zoom trong trang báo đã vào hoặc đã rời phòng. Trên điện thoại, app tính lúc học viên mở app Zoom, còn Mentor bấm Xong lượt khi xong. Zoom không gửi được sự kiện vào/ra về Apps Script (Zoom chưa xác thực được địa chỉ Apps Script), nên bản chính thức trên Vercel sẽ nhận sự kiện này trực tiếp từ Zoom.
