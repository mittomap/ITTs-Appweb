-- Phiên bản 23 (31/12/2026): tài trợ thành viên về app (docs/luong/afi.md). Trước đó nằm ở máy chủ web giới thiệu.
--   sponsor_records: đơn vị, câu lạc bộ, trưởng nhóm, phân công, đợt, cài đặt. Vài chục dòng, cùng một khuôn nên chung một bảng.
--   sponsor_codes: mỗi mã voucher một dòng. sponsor_logs: ai làm gì, lúc nào.
--   Bảng còn trống thì máy chủ chuyển mọi yêu cầu về bản Google Sheet, để một mã chỉ có một nơi giữ. Dữ liệu vào bằng npm run nhap-sheet lúc chuyển hẳn.
create table sponsor_records (
  id uuid primary key default gen_random_uuid(),
  record_type text not null check (record_type in ('school', 'club', 'leader', 'assignment', 'campaign', 'setting')),
  code text not null,
  sort_order bigint generated always as identity,
  name text not null default '',
  data json not null,
  updated_at timestamptz not null default now(),
  unique (record_type, code)
);
create table sponsor_codes (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  sort_order bigint generated always as identity,
  campaign_id uuid references sponsor_records(id) on delete set null,
  club_id uuid references sponsor_records(id) on delete set null,
  leader_id uuid references sponsor_records(id) on delete set null,
  recipient_name text not null default '',
  recipient_phone text not null default '',
  duration_months int not null default 0,
  created_at timestamptz not null default now(),
  expires_at timestamptz,
  activated_at timestamptz,
  revoked_at timestamptz,
  data json not null,
  updated_at timestamptz not null default now()
);
create index sponsor_codes_campaign_id_idx on sponsor_codes (campaign_id);
create index sponsor_codes_club_id_idx on sponsor_codes (club_id);
create index sponsor_codes_leader_id_idx on sponsor_codes (leader_id);
create index sponsor_codes_recipient_phone_idx on sponsor_codes (recipient_phone) where recipient_phone <> '';
create table sponsor_logs (
  id uuid primary key default gen_random_uuid(),
  sort_order bigint generated always as identity unique,
  action text not null,
  actor text not null default '',
  voucher_code text not null default '',
  data json not null,
  created_at timestamptz not null default now()
);
create index sponsor_logs_voucher_code_idx on sponsor_logs (voucher_code, sort_order desc) where voucher_code <> '';

comment on table sponsor_records is 'Tài trợ thành viên: đơn vị, câu lạc bộ, trưởng nhóm, phân công, đợt, cài đặt. Mỗi thứ một dòng';
comment on column sponsor_records.id is 'Khóa chính, uuid máy chủ tự sinh';
comment on column sponsor_records.record_type is 'school đơn vị, club câu lạc bộ hoặc phòng, leader trưởng nhóm, assignment ai phụ trách câu lạc bộ nào, campaign đợt tài trợ, setting cài đặt';
comment on column sponsor_records.code is 'Mã riêng trong app, không trùng trong cùng một loại, vd van-hien';
comment on column sponsor_records.sort_order is 'Thứ tự tạo, tăng dần';
comment on column sponsor_records.name is 'Tên đơn vị, câu lạc bộ, người hoặc đợt. Phân công, cài đặt thì trống';
comment on column sponsor_records.data is 'Nội dung đầy đủ của dòng này. Mã trưởng nhóm chỉ giữ bản băm';
comment on column sponsor_records.updated_at is 'Lúc sửa gần nhất';
comment on table sponsor_codes is 'Mã voucher tài trợ, mỗi mã một dòng';
comment on column sponsor_codes.id is 'Khóa chính, uuid máy chủ tự sinh';
comment on column sponsor_codes.code is 'Mã 8 ký tự, không trùng. Học viên thấy là TV-XXXX-XXXX';
comment on column sponsor_codes.sort_order is 'Thứ tự tạo, tăng dần';
comment on column sponsor_codes.campaign_id is 'Thuộc đợt nào (sponsor_records loại campaign)';
comment on column sponsor_codes.club_id is 'Mã của câu lạc bộ nào (sponsor_records loại club)';
comment on column sponsor_codes.leader_id is 'Trưởng nhóm đang giữ mã, tính vào số suất của người này (sponsor_records loại leader)';
comment on column sponsor_codes.recipient_name is 'Tên người nhận. Trống là chưa ai nhận';
comment on column sponsor_codes.recipient_phone is 'Số điện thoại người nhận, cũng là số đăng nhập. Trống là chưa ai nhận';
comment on column sponsor_codes.duration_months is 'Được học bao nhiêu tháng';
comment on column sponsor_codes.created_at is 'Lúc trưởng nhóm lấy mã';
comment on column sponsor_codes.expires_at is 'Hạn kích hoạt. Trống là không hạn';
comment on column sponsor_codes.activated_at is 'Lúc kích hoạt. Trống là chưa dùng';
comment on column sponsor_codes.revoked_at is 'Lúc trung tâm hoặc trưởng nhóm thu hồi. Trống là còn hiệu lực';
comment on column sponsor_codes.data is 'Nội dung đầy đủ: mức giảm, khóa được mở, add-on, máy đang học, tiền đã nhận';
comment on column sponsor_codes.updated_at is 'Lúc sửa gần nhất';
comment on table sponsor_logs is 'Nhật ký tài trợ: ai làm gì, lúc nào';
comment on column sponsor_logs.id is 'Khóa chính, uuid máy chủ tự sinh';
comment on column sponsor_logs.sort_order is 'Thứ tự ghi, tăng dần';
comment on column sponsor_logs.action is 'Việc đã làm, vd lay-ma trưởng nhóm lấy mã, thu-hoi thu hồi, sao-luu bản trước lần đổi hàng loạt';
comment on column sponsor_logs.actor is 'admin, thanh-vien, may, hoặc nhom: kèm mã trưởng nhóm';
comment on column sponsor_logs.voucher_code is 'Mã voucher liên quan. Trống là việc chung';
comment on column sponsor_logs.data is 'Chi tiết việc đã làm. Lần đổi hàng loạt thì kèm bản trước khi đổi ở truoc';
comment on column sponsor_logs.created_at is 'Lúc làm';
