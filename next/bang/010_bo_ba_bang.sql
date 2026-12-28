-- Phiên bản 10 (28/12/2026): bỏ ba bảng settings, cache, schema_migrations.
--   settings → mentors, mentor_rooms, mentor_desk: mỗi thứ một cột, thay cho một bảng tên và giá trị chứa mọi loại.
--   cache → rate_limits, chỉ còn bộ đếm chống dò mật khẩu và gửi dồn. Bản đệm của Zoom sang mentor_desk.zoom_cache.
--   schema_migrations → sổ do node-pg-migrate tự giữ ở migrations.pgmigrations, ngoài các bảng của app (scripts/tao-bang.mjs chép sang trước khi chạy).

create table mentors (
  id              uuid primary key default gen_random_uuid(),
  code            text not null unique,
  name            text not null default '',
  in_team         boolean not null default true,
  is_active       boolean not null default true,
  is_trial        boolean not null default false,
  pronoun         text not null default '',
  voice           text not null default '',
  room_codes      text[] not null default '{}',
  shifts          json not null default '[]',
  login_code_hash text not null default '',
  locked_at       timestamptz,
  sort_order      integer not null default 0,
  session_count   integer not null default 0,
  total_minutes   integer not null default 0,
  daily_sessions  json not null default '{}',
  rating_total    integer not null default 0,
  rating_count    integer not null default 0
);
comment on table mentors is 'Mentor. Tài khoản Mentor, ca trực, số lượt đã gặp. Thêm một dòng mã admin để đếm lượt do quản trị trực.';
comment on column mentors.id is 'Khóa chính, uuid máy chủ tự sinh';
comment on column mentors.code is 'Mã Mentor trong app, không trùng';
comment on column mentors.name is 'Tên';
comment on column mentors.in_team is 'Có trong danh sách ở admin. Mentor đã xóa và dòng admin là false, chỉ còn giữ thống kê';
comment on column mentors.is_active is 'Đang dùng. Tắt thì mã đăng nhập không vào được Cổng Mentor';
comment on column mentors.is_trial is 'Tài khoản dùng thử';
comment on column mentors.pronoun is 'Gọi là thầy hay cô';
comment on column mentors.voice is 'Giọng câu gọi vào phòng: nu, nam';
comment on column mentors.room_codes is 'Được trực phòng nào';
comment on column mentors.shifts is 'Ca trực trong tuần';
comment on column mentors.login_code_hash is 'Mã đăng nhập đã băm. Trống là chưa có mã';
comment on column mentors.locked_at is 'Lúc quản trị mời ra và khóa';
comment on column mentors.sort_order is 'Thứ tự trong danh sách';
comment on column mentors.session_count is 'Số lượt đã gặp';
comment on column mentors.total_minutes is 'Tổng số phút';
comment on column mentors.daily_sessions is 'Số lượt mỗi ngày, 35 ngày gần nhất';
comment on column mentors.rating_total is 'Tổng điểm đánh giá';
comment on column mentors.rating_count is 'Số lần đánh giá';

create table mentor_rooms (
  id                  uuid primary key default gen_random_uuid(),
  code                text not null unique,
  zoom_meeting_number text,
  zoom_passcode       text,
  zoom_url            text,
  zoom_name           text,
  current_shift       json
);
comment on table mentor_rooms is 'Phòng Mentor. Phòng Zoom đã nối và ai đang trực. Mật mã phòng Zoom nằm ở đây, ai đọc được bảng là thấy.';
comment on column mentor_rooms.id is 'Khóa chính, uuid máy chủ tự sinh';
comment on column mentor_rooms.code is 'Mã phòng trong app, không trùng, vd p1';
comment on column mentor_rooms.zoom_meeting_number is 'Số phòng họp Zoom. Chữ rỗng là đã gỡ, null là chưa nối lần nào';
comment on column mentor_rooms.zoom_passcode is 'Mật mã phòng Zoom';
comment on column mentor_rooms.zoom_url is 'Link mời vào Zoom';
comment on column mentor_rooms.zoom_name is 'Tên phòng, dùng khi không hỏi được Zoom';
comment on column mentor_rooms.current_shift is 'Ca đang mở: ai trực, nhịp báo gần nhất. Null là không ai trực';

create table mentor_desk (
  id               uuid primary key default gen_random_uuid(),
  is_single        boolean not null default true unique check (is_single),
  schedule         json,
  demo_login       json,
  shift_date       date,
  late_requests    json not null default '[]',
  closed_devices   json not null default '{}',
  zoom_cache       jsonb not null default '{}'
);
comment on table mentor_desk is 'Quầy trực Mentor. Chỉ một dòng: giờ trực chung và tình hình trong ngày.';
comment on column mentor_desk.id is 'Khóa chính, uuid máy chủ tự sinh';
comment on column mentor_desk.is_single is 'Luôn đúng và không trùng, để bảng chỉ có một dòng';
comment on column mentor_desk.schedule is 'Khung giờ trực, danh sách phòng, luật hàng chờ, admin gửi sang. Null là dùng mặc định';
comment on column mentor_desk.demo_login is 'Mã dùng thử của Cổng Mentor. Null là dùng mặc định';
comment on column mentor_desk.shift_date is 'Hàng chờ đang là của ngày nào';
comment on column mentor_desk.late_requests is 'Người xin vào lúc sắp hết ca';
comment on column mentor_desk.closed_devices is 'Máy vừa kết thúc ca, không cho tự mở lại';
comment on column mentor_desk.zoom_cache is 'Bản đệm hỏi Zoom: tên phòng, vé gọi Zoom, có hạn. Xóa thì máy chủ hỏi lại Zoom';

create table rate_limits (
  id            uuid primary key default gen_random_uuid(),
  name          text not null unique,
  attempt_count integer not null default 1,
  expires_at    timestamptz not null
);
create index rate_limits_expires_at_idx on rate_limits (expires_at);
comment on table rate_limits is 'Bộ đếm chặn dò mật khẩu, gửi dồn. Hết hạn thì tính lại từ đầu. Xóa hết thì các bộ đếm về 0.';
comment on column rate_limits.id is 'Khóa chính, uuid máy chủ tự sinh';
comment on column rate_limits.name is 'Đếm việc gì, của ai: số điện thoại và mạng, mạng, học viên, giờ';
comment on column rate_limits.attempt_count is 'Đã thử mấy lần';
comment on column rate_limits.expires_at is 'Hết hạn lúc nào';

-- Chép dữ liệu. Có cài đặt nào chưa biết chép đi đâu thì dừng, cả lượt nâng cấp quay lại như cũ
do $$ declare x text; begin
  select string_agg(key, ', ') into x from settings where key !~ '^(MENTOR_CFG|MENTOR_TEAM|MENTOR_DEMO|mentor_state|ROOM_\w+|MT_STAT_\w+)$';
  if x is not null then raise exception 'settings còn dòng chưa biết chép đi đâu: %', x; end if;
end $$;

insert into mentors (code, name, is_active, is_trial, pronoun, voice, room_codes, shifts, login_code_hash, locked_at, sort_order)
  select distinct on (m->>'id') m->>'id', coalesce(m->>'name', ''), coalesce(m->>'on', 'true') <> 'false', coalesce(m->>'open', '') = 'true', coalesce(m->>'xung', ''), coalesce(m->>'voice', ''),
    coalesce((select array_agg(r order by n) from json_array_elements_text(case json_typeof(m->'rooms') when 'array' then m->'rooms' else '[]' end) with ordinality y(r, n)), '{}'),
    case json_typeof(m->'shifts') when 'array' then m->'shifts' else '[]' end, coalesce(m->>'h', ''),
    case when coalesce(m->>'k', '0') ~ '^[1-9]\d*$' then timestamptz 'epoch' + (m->>'k')::float8 * interval '1 millisecond' end, i::int
  from settings s, json_array_elements(case json_typeof(coalesce(nullif(s.value, ''), '[]')::json) when 'array' then s.value::json else '[]' end) with ordinality t(m, i) where s.key = 'MENTOR_TEAM' and m->>'id' <> '' order by m->>'id', i;

insert into mentors (code, in_team, session_count, total_minutes, daily_sessions, rating_total, rating_count)
  select substr(key, 9), false, coalesce(substring(v->>'n' from '^-?\d{1,9}')::int, 0), coalesce(substring(v->>'m' from '^-?\d{1,9}')::int, 0), coalesce(v->'d', '{}'), coalesce(substring(v->>'rs' from '^-?\d{1,9}')::int, 0), coalesce(substring(v->>'rn' from '^-?\d{1,9}')::int, 0)
  from (select key, value::json v from settings where starts_with(key, 'MT_STAT_') and value <> '') s
  on conflict (code) do update set session_count = excluded.session_count, total_minutes = excluded.total_minutes, daily_sessions = excluded.daily_sessions, rating_total = excluded.rating_total, rating_count = excluded.rating_count;

insert into mentor_rooms (code, zoom_meeting_number, zoom_passcode, zoom_url, zoom_name)
  select substr(key, 6), split_part(value, '|', 1), split_part(value, '|', 2), split_part(value, '|', 3), split_part(value, '|', 4) from settings where starts_with(key, 'ROOM_');
insert into mentor_rooms (code, current_shift)
  select l.key, l.value from settings s, json_each(case json_typeof(nullif(s.value, '')::json->'live') when 'object' then s.value::json->'live' else '{}' end) l where s.key = 'mentor_state'
  on conflict (code) do update set current_shift = excluded.current_shift;

insert into mentor_desk (schedule, demo_login, shift_date, late_requests, closed_devices)
  select (select nullif(value, '')::json from settings where key = 'MENTOR_CFG'), (select nullif(value, '')::json from settings where key = 'MENTOR_DEMO'),
    case when st->>'day' ~ '^\d{4}-\d\d-\d\d$' then (st->>'day')::date end, coalesce(st->'late', '[]'), coalesce(st->'off', '{}')
  from (select (select nullif(value, '')::json from settings where key = 'mentor_state') st) x;

insert into rate_limits (name, attempt_count, expires_at) select key, value::int, expires_at from cache where not starts_with(key, 'mq_') and value ~ '^\d{1,9}$';

drop table settings;
drop table cache;
drop table schema_migrations;
