-- Phiên bản 20 (30/12/2026): trang Học viên ở admin. Trung tâm thu hồi gói đã cấp hoặc đã mua, và tạm khóa đăng nhập.
--   Lệnh thu hồi đi cùng đường với lần cấp: một đơn 0 đồng, orders.status = 'revoked', món ở order_items (course là đóng gói của kỳ thi ở exam, mentor là đóng mọi gói Mentor có trước created_at).
--   Tạm khóa: ba cột ở accounts. Không thêm bảng.
alter table orders drop constraint orders_status_check;
alter table orders drop constraint orders_total_amount_check;
alter table orders add constraint orders_status_check check (status in ('wait', 'paid', 'off', 'granted', 'revoked'));
alter table orders add constraint orders_total_amount_check check (case when status in ('granted', 'revoked') then total_amount = 0 else total_amount > 0 end);
alter table accounts add column locked_at timestamptz;
alter table accounts add column lock_reason text not null default '';
alter table accounts add column locked_by text not null default '';

comment on table orders is 'Đơn học viên mua bằng chuyển khoản, và mỗi lần trung tâm cấp hoặc thu hồi gói (0 đồng)';
comment on column orders.status is 'wait chờ tiền, paid đã nhận, off đã hủy, granted trung tâm cấp, revoked trung tâm thu hồi';
comment on column orders.note is 'Ghi chú của trung tâm. Đơn trung tâm cấp, thu hồi thì là lý do, học viên đọc được';
comment on column orders.processed_at is 'Lúc xác nhận hoặc hủy. Đơn trung tâm cấp, thu hồi: lúc app của học viên nhận, trống là chưa nhận';
comment on column accounts.locked_at is 'Lúc trung tâm tạm khóa đăng nhập, trống là đang dùng bình thường. Dữ liệu học và gói giữ nguyên';
comment on column accounts.lock_reason is 'Lý do tạm khóa, học viên đọc được khi đăng nhập';
comment on column accounts.locked_by is 'Ai tạm khóa, là tên gõ tay';
