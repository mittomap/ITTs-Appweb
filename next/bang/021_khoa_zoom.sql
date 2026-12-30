-- Phiên bản 20 (30/12/2026): đổi tài khoản Zoom ngay trong admin (Mentor › Đang trực), không phải vào Vercel sửa biến môi trường.
--   Một chuỗi đã mã hóa bằng DATA_KEY, ở dòng chung '*'. Trống thì máy chủ dùng ZOOM_* ở biến môi trường như trước.
alter table mentor_rooms add column zoom_keys text;
comment on column mentor_rooms.zoom_keys is 'Dòng chung: 5 khóa Zoom và bộ khóa ngay trước đó, đã mã hóa. Trống là dùng biến môi trường';
