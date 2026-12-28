-- Phiên bản 18 (28/12/2026): giờ khách đánh dấu đồng ý điều khoản, chính sách hoàn tiền khi gửi đơn, để trung tâm có bằng chứng riêng ngoài máy học viên.
alter table orders add column terms_agreed_at timestamptz;
comment on column orders.terms_agreed_at is 'Lúc khách đánh dấu đồng ý điều khoản và chính sách hoàn tiền, theo giờ máy chủ. Trống là đơn trước 28/12/2026 hoặc đơn trung tâm cấp';
