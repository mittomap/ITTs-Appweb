# Video giới thiệu app (quay tự động)

Video ~3,5 phút giới thiệu cách dùng app cho học viên và nhân sự: Trang chủ, Khóa học, Học một buổi (các dạng hoạt động), Hỏi giáo viên và Phản ánh, Sổ câu sai, Luyện tập (Luyện nhanh, đề có bấm giờ), Thi thử, Lộ trình, Đăng ký thi, rồi phần quản trị (Bảng điều khiển, Phản ánh, Nội dung cần xem lại, Soạn nội dung, Sửa trực tiếp tại giao diện).

## Làm lại video sau khi app đổi giao diện

```bash
./scripts/demo-video/make.sh                 # ra demo-video/gioi-thieu-app.mp4 (thư mục này không commit)
./scripts/demo-video/make.sh /đường/dẫn/ra.mp4
```

Cần Node + Playwright (Chromium), Python 3 + numpy + Pillow, ffmpeg. Mất khoảng 8 đến 10 phút. Script quay đúng bản đã build trong repo (`index.html`, `admin.html`): kéo `main` mới nhất trước khi chạy, sửa `src/` thì chạy `scripts/build.sh` trước.

## Các file

| File | Việc |
|---|---|
| `scenes.js` | **Kịch bản**: thứ tự cảnh, chữ chú thích (`'Nhãn|Nội dung'`), thẻ tiêu đề, vùng phóng to, thao tác bấm/gõ. Sửa chữ ở đây |
| `record.js` | Chạy kịch bản bằng Chromium không giao diện (1280x720, chụp nét gấp đôi), ghi dòng thời gian (chú thích, zoom, con trỏ, chuyển trang) vào `timeline.json`, vẽ chú thích và thẻ tiêu đề thành PNG bằng font, màu và linh vật của app |
| `render.py` | Ghép video 1920x1080, 30 hình/giây: phóng to/thu nhỏ mượt, con trỏ và vòng bấm, chú thích hiện dần, thẻ tiêu đề kiểu trình chiếu, chuyển trang mờ dần; lồng nhạc |
| `music.py` | Tự tạo nhạc nền piano nhẹ bằng numpy (không dùng nhạc có bản quyền) |
| `make.sh` | Chạy tất cả bằng một lệnh |

## Khi một cảnh bị lỗi

Giao diện đổi (nút đổi chữ, đổi class) thì `record.js` dừng ở cảnh đó, in tên cảnh và lưu ảnh màn hình lúc lỗi `loi.png` trong thư mục làm việc (mặc định `/tmp/itts-demo-video`). Sửa bộ chọn trong `scenes.js`, thử riêng cảnh đó:

```bash
python3 -m http.server 8765 &
ONLY=lesson,ask node scripts/demo-video/record.js /tmp/thu http://localhost:8765/
python3 scripts/demo-video/render.py /tmp/thu - /tmp/thu.mp4      # "-" = không nhạc
```

Công cụ dùng trong kịch bản: `D.card({num,title,sub,dur})` thẻ tiêu đề, `D.cap('Nhãn|Nội dung')` chú thích (giữ đến chú thích sau), `D.zoom(bộ chọn hoặc {x,y,width,height}, độ phóng, giây giữ)`, `D.zoomOut()`, `D.click`, `D.type`, `D.move`, `D.scroll`, `D.scrollTo`, `D.go` (chuyển trang không lộ trang trắng). Dữ liệu học thử nằm trong trình duyệt riêng của lần quay (xóa sạch lúc bắt đầu), không ảnh hưởng dữ liệu thật.
