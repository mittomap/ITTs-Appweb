# 09. Quy trình audit giao diện (app và web giới thiệu)

Ghi ngày 16/12/2026, sau khi anh chỉ ra lỗi mà lần audit trước bỏ sót: thanh Early bird trên web hiện ngay lúc trang vừa tải, đè lên dải số liệu và chen vào nút Sửa trực tiếp trên màn laptop thường. Lần audit đó chỉ chụp trang khi đã tải xong, ở 2 cỡ màn và chỉ với vai khách. Từ nay mỗi lần audit hay sửa giao diện đều làm đủ các bước dưới đây.

## 1. Chụp đúng lúc người dùng thật nhìn thấy
- Chụp ở **0,3 giây, 1 giây và 3 giây** sau khi mở trang, không chỉ lúc trang đã tải xong. Phần tải sau (giá Early bird đọc từ app, ảnh, bài học tải sau) hay làm trang nhảy, hoặc làm hiện thứ đè lên nội dung.
- Chụp ở **5 cỡ màn**: điện thoại 375 và 390, laptop thường 1280×720, 1440×900, màn lớn 1920×1080. Laptop 1280×720 là màn hay bị bỏ quên mà lại dễ chật nhất.
- Chụp với **cả 2 vai**: khách hoặc học viên, và admin (app: bật Sửa trực tiếp; web: bánh răng › Sửa trực tiếp trên giao diện).
- Cuộn tới **đầu, giữa, cuối** trang. Ở cuối trang, các thanh dưới và nút nổi không được che dòng chữ cuối hay footer.

## 2. Kiểm mọi thành phần nổi
Gồm thanh ưu đãi, nút nổi Tư vấn, bạn đồng hành và bong bóng lời nhắn, popup, thanh công cụ admin, bánh răng, thanh tab dưới, thanh tổng tiền.
- Không chồng lên nhau.
- Lúc trang vừa mở không che chữ hay nút của màn đầu. Thứ gì đã có sẵn trong màn đầu (nút Đăng ký tư vấn, dòng Early bird) thì bản nổi chỉ hiện khi người xem đã cuộn qua.
- Hiện lên thì tự thu lại, hoặc thu ngay khi người dùng cuộn hay bấm vào trang.
- Trên điện thoại, nút nổi nằm trên thanh tab, không đè nút chính của trang.

## 3. Công cụ
`node scripts/float-audit.js <tên> <guest|admin> <url> [url...]` (repo app; dùng được cho cả web). Chụp các mốc ở trên vào `/tmp/fa`, rồi in ra những chỗ **CHỒNG NHAU** và **CHE NỘI DUNG** kèm tên thành phần. Thanh đầu trang, thanh bên, thanh tab dưới chỉ bị tính khi che ở cuối trang. Công cụ chỉ là lưới lọc: vẫn phải xem tận mắt các ảnh 0,3s/1s/3s ở 1280 và 390.

Ví dụ:
```
node scripts/float-audit.js app guest "http://localhost:8000/index.html#/" "http://localhost:8000/index.html#/khoa-hoc"
node scripts/float-audit.js app admin "http://localhost:8000/index.html#/"
node scripts/float-audit.js web guest http://localhost:8001/ http://localhost:8001/vstep/
```

## 3b. Cỡ chữ và zoom
Theo [10. Nguyên tắc hiển thị](10-nguyen-tac-hien-thi.md): công cụ báo CHỮ NHỎ khi cỡ thật dưới 11px. Kiểm thêm với trình duyệt zoom 80% và 110%: chữ không nhỏ hơn mức đặt ở admin, thanh trên không vỡ.

## 4. Ngữ cảnh (giữ như cũ)
Từ ngữ có dễ hiểu nhầm với người đọc thật không, tính năng có đặt đúng chỗ không, chữ có quá kỹ thuật không, trang trống có nói rõ vì sao trống không. Ví dụ "30/30 buổi đã mở" dễ bị đọc thành đã học 30 buổi, nên đã đổi thành "Đã học 3/30 buổi".

## 5. Kết quả lần chạy 16/12/2026
- Web: thanh Early bird giờ chỉ trượt lên khi đã cuộn qua màn đầu (luồng web sửa). Nút nổi Tư vấn cũng chờ người xem cuộn xuống mới hiện.
- App: bong bóng bạn đồng hành từng hiện 9 giây ngay lúc trang mở, che nút "Làm" của Việc hôm nay ở màn 1280. Giờ bé chờ 1,5 giây mới nói, nói 6 giây, và thu lại ngay khi người học cuộn hay bấm vào trang.
- App, vai admin: thanh Sửa trang này / Chọn chỗ để sửa nằm đè lên nội dung, đây là công cụ đang dùng nên giữ, có nút × để ẩn. Cuối trang không còn bị che.
- Trên điện thoại bé không tự chào khi mở trang nữa (admin › Cỡ hiển thị › greetPhone để bật lại).
