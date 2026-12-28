-- Máy chủ app học The Tutors. Thay Google Sheet + Apps Script (scripts/apps-script/*.gs).
-- Postgres thường, từ bản 13. Mọi bảng có tiền tố app_ để dùng chung database với web giới thiệu (tiền tố web_) mà không đụng nhau.
-- Sửa bảng: thêm file 002_....sql, không sửa file đã chạy.

-- Tài khoản học viên (tk.gs)
create table app_accounts (
  phone       text primary key check (phone ~ '^0[0-9]{9}$'),
  name        text not null default '',
  pass_hash   text not null,                      -- scrypt
  temp_hash   text not null default '',           -- mật khẩu tạm quản trị cấp, dùng được 24 giờ
  temp_at     timestamptz,
  temp_used_at timestamptz,                       -- đã vào bằng mật khẩu tạm mà chưa đổi
  devices     text[] not null default '{}',       -- máy từng vào đúng mật khẩu
  owned       text not null default '',           -- khóa đang có, để người đọc
  rev         integer not null default 0,         -- số lần lưu, chống hai máy đè nhau
  data        json not null default '{}',         -- tiến độ học; kiểu json giữ nguyên văn app gửi
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- Khóa, ngày Mentor quản trị cấp. Cấp được trước khi số đó có tài khoản nên không ràng buộc khóa ngoại
create table app_account_grants (
  phone       text not null,
  id          text not null,
  exam        text not null default '',
  months      integer not null default 0 check (months between 0 and 36),
  mentor_days integer not null default 0 check (mentor_days between 0 and 60),
  reason      text not null default '',
  by_name     text not null default '',
  created_at  timestamptz not null default now(),
  received_at timestamptz,
  primary key (phone, id)
);

-- Đơn chuyển khoản QR (order.gs)
create table app_orders (
  id          text primary key,
  token_hash  text not null,
  status      text not null default 'wait' check (status in ('wait', 'paid', 'off')),
  total       bigint not null check (total > 0),
  ref         text not null default '',
  name        text not null default '',
  phone       text not null,
  email       text not null default '',
  what        text not null default '',
  got         bigint not null default 0,          -- số đã nhận khi chuyển thiếu hoặc đơn hủy
  why         text not null default '',
  refunded    bigint not null default 0,
  refund_by   text not null default '',
  done_by     text not null default '',
  created_at  timestamptz not null default now(),
  said_at     timestamptz,                        -- học viên báo đã chuyển
  lack_at     timestamptz,
  done_at     timestamptz,
  refund_at   timestamptz
);
create index app_orders_phone on app_orders (phone, status);
create index app_orders_created on app_orders (created_at desc);

-- Đăng ký thi (thi.gs). Số giấy tờ mã hóa AES-256-GCM, không nằm trong data
create table app_exam_regs (
  id          text primary key,
  owner       text not null,
  exam        text not null,
  status      text not null,
  id_no_enc   text not null default '',
  data        jsonb not null,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create index app_exam_regs_owner on app_exam_regs (owner);
create index app_exam_regs_updated on app_exam_regs (updated_at);

-- Tài liệu đã nhận, bài đã nộp (bai.gs). kind: d tài liệu, t bài nộp
create table app_homework (
  id          text primary key,
  kind        text not null check (kind in ('d', 't')),
  owner       text not null,
  graded_at   timestamptz,
  data        jsonb not null,
  created_at  timestamptz not null default now()  -- lần nộp gần nhất
);
create index app_homework_owner on app_homework (owner);
create index app_homework_list on app_homework (kind, created_at desc);
create table app_homework_images (
  homework_id text not null references app_homework (id) on delete cascade,
  n           integer not null,
  img         bytea not null,
  primary key (homework_id, n)
);

-- Câu trợ lý bé chưa trả lời được, phản ánh lỗi nội dung (hoi.gs)
create table app_assist_misses (
  id    text primary key,
  q     text not null,
  why   text not null,
  answer text not null default '',
  who   text not null default '',
  page  text not null default '',
  n     integer not null default 1,
  at    timestamptz not null default now()
);
create index app_assist_misses_q on app_assist_misses (lower(q), why);
create table app_reports (
  id     text primary key,
  status text not null default 'new',
  data   jsonb not null,
  at     timestamptz not null default now()
);

-- Hỏi Mentor (mentor.gs)
create table app_mentor_entries (                 -- lượt xếp hàng, gặp Mentor
  id     text primary key,
  day    date not null,
  owner  text not null,
  status text not null,
  room   text not null default '',
  data   jsonb not null,
  at     timestamptz not null
);
create index app_mentor_entries_day on app_mentor_entries (day, at);
create index app_mentor_entries_owner on app_mentor_entries (owner, at desc);
create table app_mentor_asks (                    -- tin nhắn hỏi Mentor
  id     text primary key,
  owner  text not null,
  status text not null,
  data   jsonb not null,
  at     timestamptz not null
);
create index app_mentor_asks_at on app_mentor_asks (at desc);
create index app_mentor_asks_owner on app_mentor_asks (owner, at desc);
create index app_mentor_asks_new on app_mentor_asks (at) where status = 'new';
create table app_mentor_credits (                 -- cộng bù buổi
  id     text primary key,
  owner  text not null,
  entry  text not null default '',
  data   jsonb not null,
  at     timestamptz not null
);
create index app_mentor_credits_at on app_mentor_credits (at desc);
create index app_mentor_credits_owner on app_mentor_credits (owner, at desc);
create table app_mentor_issues (                  -- sự cố Mentor báo
  id     text primary key,
  status text not null,
  data   jsonb not null,
  at     timestamptz not null
);

-- Cài đặt máy chủ sửa từ admin (MENTOR_CFG, MENTOR_TEAM, ROOM_p1...) và trạng thái ca trực. Khóa bí mật nằm ở biến môi trường, không ở đây
create table app_settings (
  key        text primary key,
  value      text not null,
  updated_at timestamptz not null default now()
);
-- Bộ đếm chống gửi dồn, chống dò mật khẩu, bản đệm ngắn hạn
create table app_cache (
  key        text primary key,
  value      text not null,
  expires_at timestamptz not null
);
create index app_cache_expires on app_cache (expires_at);

-- Nội dung xuất bản từ admin: mỗi lần xuất bản một phiên bản, bản mới nhất đang dùng, quay lại bản cũ = xuất bản lại
create table app_content_versions (
  id         bigint generated always as identity primary key,
  data       json not null,
  note       text not null default '',
  by_name    text not null default '',
  created_at timestamptz not null default now()
);

-- Sổ nâng cấp kiểu cũ, để các phiên bản 3 và 9 chạy được trên database mới. Phiên bản 10 bỏ bảng này: sổ do node-pg-migrate tự giữ
create table app_migrations (name text primary key, sum text not null, at timestamptz not null default now());
