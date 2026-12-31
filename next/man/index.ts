/* Các màn mở ngay sau khi đăng nhập: gói man-react.js, càng nhẹ càng tốt vì Trang chủ phải chờ. Màn khác đăng ký ở sau.ts.
   Mảnh dùng chung (nen/, the.tsx...) nằm ở gói này, sau.ts lấy lại qua window.ITTS_MAN (scripts/goi-man.mjs) */
import './nen/Khung';
import './nen/TheChan';
import './lo-trinh/LoTrinh';
import './trang-chu/TrangChu';
import './khoa-hoc/KhoaHoc';
import './khoa-hoc/MotKhoa';
import './tu-van/TuVan';
import './khach/HoiLoTrinh';
import './khach/HocThu';
import './khach/HocPhi';
import './khach/ChangKhach';
import './khach/NguoiDay';
import './mua/GioHang';
import './mua/ThanhToan';
import './mua/BienNhan';
import './nen/KhongThay';
