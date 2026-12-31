-- Phiên bản 22 (31/12/2026): mã giới thiệu dùng chung, nhập lúc tạo tài khoản thì máy chủ tự cấp gói.
-- Bảng để trống: mã ITTs của đợt nhân viên dùng thử là dữ liệu thử, chỉ có ở bản Google Sheet (MA_GOC trong ma.gs). Bản này cần mã nào thì thêm trong admin.
--   Mỗi lần nhập là một đơn 0 đồng như trung tâm cấp (orders.status = 'granted'), và một dòng referral_code_uses nối mã với tài khoản: đếm lượt, xem ai đã dùng đều đọc từ đó, không giữ thêm số đếm ở chỗ khác.
--   Tháng Mentor trung tâm cấp là món mentor có item_code 'mm:<số tháng>' ở order_items, không thêm cột.
--   Chỉ thêm bảng, không đổi bảng đang có (dev dặn 31/12/2026).
create table referral_codes (
  id uuid primary key default gen_random_uuid(),
  code text not null unique check (code ~ '^[A-Z0-9]{3,20}$'),
  display_code text not null,
  audience text not null,
  is_active boolean not null default true,
  max_uses integer not null check (max_uses between 1 and 1000),
  last_day date,
  exam text not null default '',
  app_months integer not null default 0 check (app_months between 0 and 12),
  mentor_months integer not null default 0 check (mentor_months between 0 and 12),
  mentor_days integer not null default 0 check (mentor_days between 0 and 60),
  updated_by text not null default '',
  updated_at timestamptz not null default now(),
  check (app_months + mentor_months + mentor_days > 0),
  check (app_months = 0 or exam <> '')
);
create table referral_code_uses (
  id uuid primary key default gen_random_uuid(),
  referral_code_id uuid not null references referral_codes(id) on delete restrict,
  account_id uuid not null references accounts(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (referral_code_id, account_id)
);
create index referral_code_uses_account_idx on referral_code_uses (account_id);

comment on table referral_codes is 'Mã giới thiệu dùng chung: nhiều người nhập một mã lúc tạo tài khoản, mỗi số điện thoại nhận một lần';
comment on column referral_codes.id is 'Khóa chính';
comment on column referral_codes.code is 'Mã viết hoa, chỉ chữ và số, để so';
comment on column referral_codes.display_code is 'Mã như trung tâm gõ, để hiện';
comment on column referral_codes.audience is 'Mã dành cho ai';
comment on column referral_codes.is_active is 'Đang nhận người mới. Tắt thì người đã nhận vẫn học tiếp';
comment on column referral_codes.max_uses is 'Tối đa bao nhiêu người';
comment on column referral_codes.last_day is 'Ngày cuối nhập được mã, trống là không hạn';
comment on column referral_codes.exam is 'Gói học của kỳ thi nào. VSTEP và APTIS chung một gói';
comment on column referral_codes.app_months is 'Số tháng học, tính từ lúc nhập mã';
comment on column referral_codes.mentor_months is 'Số tháng Mentor, tính từ lúc nhập mã';
comment on column referral_codes.mentor_days is 'Số ngày Mentor';
comment on column referral_codes.updated_by is 'Ai sửa lần cuối, là tên gõ tay';
comment on column referral_codes.updated_at is 'Sửa lần cuối lúc nào';
comment on table referral_code_uses is 'Ai đã nhập mã giới thiệu nào: mỗi tài khoản một dòng cho mỗi mã. Rút lại lần cấp chưa tới máy thì xóa dòng, mã có lại lượt';
comment on column referral_code_uses.id is 'Khóa chính';
comment on column referral_code_uses.referral_code_id is 'Mã được nhập';
comment on column referral_code_uses.account_id is 'Tài khoản đã nhập mã. Đơn 0 đồng của lượt này tìm theo orders.account_id';
comment on column referral_code_uses.created_at is 'Lúc nhập mã';
