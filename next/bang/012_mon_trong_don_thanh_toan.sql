-- Phiên bản 12 (28/12/2026): tách món mua khỏi orders thành order_items; thêm payments, payment_events theo mẫu anh gửi.
--   Khóa chính là uuid như mọi bảng khác (mẫu ghi bigint), vì orders.id là uuid thì order_id cũng phải là uuid.
--   Đơn cũ chỉ có một câu chữ ghi mua gì nên thành một món loại other, giá bằng số tiền của đơn.

create table order_items (
  id         uuid primary key default gen_random_uuid(),
  order_id   uuid not null references orders(id) on delete cascade,
  sort_order integer not null,
  item_type  text not null check (item_type in ('course', 'module', 'mentor', 'grading', 'other')),
  item_code  text not null default '',
  course_code text not null default '',
  name       text not null default '',
  exam       text not null default '',
  months     integer not null default 0 check (months >= 0),
  quantity   integer not null default 1 check (quantity > 0),
  price      bigint not null check (price >= 0),
  unique (order_id, sort_order)
);
comment on table order_items is 'Món trong đơn. Cộng price rồi trừ total_amount của đơn là phần được giảm trên cả đơn';
comment on column order_items.id is 'Khóa chính, uuid máy chủ tự sinh';
comment on column order_items.order_id is 'Của đơn nào';
comment on column order_items.sort_order is 'Món thứ mấy trong đơn, từ 0';
comment on column order_items.item_type is 'course gói học, module, mentor gói Mentor, grading gói chấm bài, other đơn cũ chỉ có tên';
comment on column order_items.item_code is 'Mã gói trong app, vd mo:6';
comment on column order_items.course_code is 'Mã khóa, như courses.code. Gói cả kỳ thi thì là chặng đầu. Trống là món không gắn khóa';
comment on column order_items.name is 'Tên món lúc mua';
comment on column order_items.exam is 'Kỳ thi. Trống là món không theo kỳ thi';
comment on column order_items.months is 'Số tháng. 0 là món không tính theo tháng';
comment on column order_items.quantity is 'Số lượng. Gói Mentor theo ngày là số ngày';
comment on column order_items.price is 'Tiền của cả món lúc mua, đồng, trước khi trừ phần giảm trên cả đơn';

create table payments (
  id              uuid primary key default gen_random_uuid(),
  order_id        uuid not null references orders(id),
  provider        text not null,
  merchant_ref    text not null,
  provider_txn_id text,
  amount          bigint not null check (amount > 0),
  status          text not null default 'pending' check (status in ('pending', 'succeeded', 'failed', 'expired', 'refunded')),
  paid_at         timestamptz,
  created_at      timestamptz not null default now(),
  unique (provider, merchant_ref),
  unique (provider, provider_txn_id)
);
create index payments_order_id_idx on payments (order_id);
comment on table payments is 'Từng lần thanh toán của một đơn. Một đơn có thể có nhiều lần';
comment on column payments.id is 'Khóa chính, uuid máy chủ tự sinh';
comment on column payments.order_id is 'Trả cho đơn nào';
comment on column payments.provider is 'Trả qua đâu: bank_transfer chuyển khoản nhân viên xác nhận; sau này vnpay, momo...';
comment on column payments.merchant_ref is 'Mã mình gửi sang cổng. Chuyển khoản thì là mã đơn, lần sau thêm -2, -3';
comment on column payments.provider_txn_id is 'Mã giao dịch cổng trả về. Chuyển khoản thì trống';
comment on column payments.amount is 'Số tiền, đồng. Đã nhận hay đã hoàn thì là số tiền thật';
comment on column payments.status is 'pending chờ tiền, succeeded đã nhận (đơn còn thiếu thì amount là phần đã nhận), failed cổng báo hỏng, expired đơn hủy khi chưa nhận tiền, refunded đã hoàn';
comment on column payments.paid_at is 'Lúc nhận tiền. Trống là chưa nhận';
comment on column payments.created_at is 'Lúc tạo';

create table payment_events (
  id           uuid primary key default gen_random_uuid(),
  payment_id   uuid references payments(id),
  provider     text not null,
  event_key    text not null,
  payload      jsonb not null,
  signature_ok boolean not null,
  received_at  timestamptz not null default now(),
  processed_at timestamptz,
  error        text,
  unique (provider, event_key)
);
create index payment_events_payment_id_idx on payment_events (payment_id);
comment on table payment_events is 'Thông báo cổng thanh toán gửi về, giữ nguyên bản gốc. Trống tới khi nối cổng';
comment on column payment_events.id is 'Khóa chính, uuid máy chủ tự sinh';
comment on column payment_events.payment_id is 'Của lần thanh toán nào. Trống là chưa khớp được';
comment on column payment_events.provider is 'Cổng nào gửi';
comment on column payment_events.event_key is 'Mã để nhận ra thông báo trùng';
comment on column payment_events.payload is 'Nội dung gốc cổng gửi';
comment on column payment_events.signature_ok is 'Chữ ký của cổng có đúng không';
comment on column payment_events.received_at is 'Lúc nhận';
comment on column payment_events.processed_at is 'Lúc xử lý xong. Trống là chưa xử lý xong';
comment on column payment_events.error is 'Lỗi khi xử lý. Trống là không lỗi';

insert into order_items (order_id, sort_order, item_type, name, price) select id, 0, 'other', item_summary, total_amount from orders;
-- Tiền đã hoàn là một lần thanh toán riêng; phần còn lại của đơn là lần đang tính. Cùng luật với ghiTien trong lib/may-chu/don.ts
insert into payments (order_id, provider, merchant_ref, amount, status, paid_at, created_at)
  select id, 'bank_transfer', code, refunded_amount, 'refunded', least(refunded_at, coalesce(underpaid_at, processed_at, refunded_at, created_at)), created_at from orders where refunded_amount > 0;
insert into payments (order_id, provider, merchant_ref, amount, status, paid_at, created_at)
  select id, 'bank_transfer', code || case when refunded_amount > 0 then '-2' else '' end, case when status <> 'paid' and received_amount > 0 then received_amount else total_amount end,
    case when status = 'paid' or received_amount > 0 then 'succeeded' when status = 'off' then 'expired' else 'pending' end,
    case when status = 'paid' then processed_at when received_amount > 0 then coalesce(underpaid_at, processed_at) end, greatest(created_at, refunded_at)
  from orders where not (status = 'off' and refunded_amount > 0 and received_amount = 0);
alter table orders drop column item_summary;
