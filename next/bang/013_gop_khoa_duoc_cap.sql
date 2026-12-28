-- Phiên bản 13 (28/12/2026): gộp account_grants vào accounts bằng is_granted. Mỗi lần trung tâm cấp là một đơn 0 đồng: orders.status = 'granted', món ở order_items.
-- Cấp trước cho số chưa có tài khoản: đơn để trống account_id, tài khoản tạo sau tự nối. Đơn được cấp không có dòng payments.
lock table accounts, account_grants, orders, order_items in access exclusive mode;

alter table accounts add column is_granted boolean not null default false;
comment on column accounts.is_granted is 'Có khóa hay ngày Mentor do trung tâm cấp. Từng lần cấp nằm ở orders, status granted';

alter table orders add column account_id uuid references accounts(id) on delete set null;
alter table orders add column note text not null default '';
alter table orders drop constraint orders_status_check;
alter table orders drop constraint orders_total_amount_check;
alter table orders add constraint orders_status_check check (status in ('wait', 'paid', 'off', 'granted'));
alter table orders add constraint orders_total_amount_check check (case when status = 'granted' then total_amount = 0 else total_amount > 0 end);
comment on table orders is 'Đơn học viên mua bằng chuyển khoản, và mỗi lần trung tâm cấp khóa (0 đồng)';
comment on column orders.account_id is 'Của tài khoản nào. Hiện mới ghi cho đơn trung tâm cấp; trống là số đó chưa có tài khoản, tạo tài khoản thì tự điền';
comment on column orders.note is 'Ghi chú của trung tâm. Đơn trung tâm cấp thì là lý do cấp';
comment on column orders.code is 'Mã đơn, không trùng. Đơn mua: nằm trong nội dung chuyển khoản. Đơn trung tâm cấp: mã lượt cấp do trang quản trị sinh';
comment on column orders.token_hash is 'Mã riêng của đơn đã băm, để đúng người mua mới xem được. Đơn trung tâm cấp thì trống';
comment on column orders.status is 'wait chờ tiền, paid đã nhận, off đã hủy, granted trung tâm cấp';
comment on column orders.total_amount is 'Số tiền phải chuyển, đồng. Đơn trung tâm cấp là 0';
comment on column orders.buyer_phone is 'Số điện thoại người mua, hoặc số được cấp';
comment on column orders.processed_by is 'Người xác nhận, hủy hoặc cấp, là tên gõ tay. Học viên tự bỏ đơn thì ghi Học viên đổi đơn';
comment on column orders.created_at is 'Lúc đặt, hoặc lúc cấp';
comment on column orders.processed_at is 'Lúc xác nhận hoặc hủy. Đơn trung tâm cấp: lúc app của học viên nhận, trống là chưa nhận';

insert into orders (id, code, token_hash, status, total_amount, buyer_phone, account_id, note, processed_by, created_at, processed_at)
  select id, code, '', 'granted', 0, login_phone, account_id, reason, granted_by, granted_at, received_at from account_grants;
insert into order_items (order_id, sort_order, item_type, name, exam, months, price)
  select id, 0, 'course', exam || ' ' || months || ' tháng', exam, months, 0 from account_grants where months > 0;
insert into order_items (order_id, sort_order, item_type, name, quantity, price)
  select id, case when months > 0 then 1 else 0 end, 'mentor', mentor_days || ' ngày Mentor', mentor_days, 0 from account_grants where mentor_days > 0;
update accounts a set is_granted = true where exists (select 1 from account_grants g where g.account_id = a.id);
drop table account_grants;

create index orders_account_id_idx on orders (account_id);
create index orders_granted_pending_idx on orders (buyer_phone) where status = 'granted' and account_id is null and processed_at is null;
