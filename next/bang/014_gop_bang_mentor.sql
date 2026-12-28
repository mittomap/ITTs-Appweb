-- Phiên bản 14 (28/12/2026): gộp hai cặp bảng của Hỏi Mentor.
--   mentor_desk → mentor_rooms: cài đặt chung là một dòng có code = '*' (mã phòng thật chỉ có chữ, số). Mỗi phòng vẫn một dòng.
--   mentor_credits → mentor_sessions: mỗi lần cộng bù là một dòng có status = 'credit', credited_session_id trỏ tới lượt được bù. Một lượt bù mấy lần cũng được, cộng tay thì để trống.
lock table mentor_rooms, mentor_desk, mentor_sessions, mentor_credits in access exclusive mode;

alter table mentor_rooms add column schedule json, add column demo_login json, add column shift_date date, add column late_requests json, add column closed_devices json, add column zoom_cache jsonb, add column failed_logins jsonb;
insert into mentor_rooms (id, code, schedule, demo_login, shift_date, late_requests, closed_devices, zoom_cache, failed_logins)
  select id, '*', schedule, demo_login, shift_date, late_requests, closed_devices, zoom_cache, failed_logins from mentor_desk;
drop table mentor_desk;
alter table mentor_rooms add constraint mentor_rooms_shared_check check (case when code = '*' then num_nonnulls(zoom_meeting_number, zoom_passcode, zoom_url, zoom_name, current_shift) = 0
  else num_nonnulls(schedule, demo_login, shift_date, late_requests, closed_devices, zoom_cache, failed_logins) = 0 end);
comment on table mentor_rooms is 'Phòng Mentor, mỗi phòng một dòng, và một dòng cài đặt chung có code là *. Mật mã phòng Zoom nằm ở đây, ai đọc được bảng là thấy.';
comment on column mentor_rooms.code is 'Mã phòng trong app, không trùng, vd p1. Dấu * là dòng cài đặt chung cho mọi phòng';
comment on column mentor_rooms.schedule is 'Dòng chung: khung giờ trực, danh sách phòng, luật hàng chờ, admin gửi sang. Null là dùng mặc định';
comment on column mentor_rooms.demo_login is 'Dòng chung: mã dùng thử của Cổng Mentor. Null là dùng mặc định';
comment on column mentor_rooms.shift_date is 'Dòng chung: hàng chờ đang là của ngày nào';
comment on column mentor_rooms.late_requests is 'Dòng chung: người xin vào lúc sắp hết ca';
comment on column mentor_rooms.closed_devices is 'Dòng chung: máy vừa kết thúc ca, không cho tự mở lại';
comment on column mentor_rooms.zoom_cache is 'Dòng chung: bản đệm hỏi Zoom gồm tên phòng, vé gọi Zoom, có hạn. Xóa thì máy chủ hỏi lại Zoom';
comment on column mentor_rooms.failed_logins is 'Dòng chung: mạng nào đang thử sai mật khẩu quản trị, mã Mentor trong 10 phút';

alter table mentor_sessions add column credited_session_id uuid references mentor_sessions(id) on delete set null;
insert into mentor_sessions (id, code, session_date, learner_key, status, data, created_at, credited_session_id)
  select id, code, (created_at at time zone 'Asia/Ho_Chi_Minh')::date, learner_key, 'credit', data, created_at, mentor_session_id from mentor_credits;
drop table mentor_credits;
alter table mentor_sessions add constraint mentor_sessions_credit_check check (status = 'credit' or credited_session_id is null);
create index mentor_sessions_credited_session_id_idx on mentor_sessions (credited_session_id) where credited_session_id is not null;
create index mentor_sessions_credit_created_at_idx on mentor_sessions (created_at desc) where status = 'credit';
comment on table mentor_sessions is 'Lượt gặp Mentor, mỗi lần xếp hàng gọi video một dòng; và mỗi lần trung tâm cộng bù một dòng, status credit';
comment on column mentor_sessions.code is 'Mã lượt gặp hoặc mã lượt cộng, không trùng';
comment on column mentor_sessions.session_date is 'Ngày của lượt gặp, hoặc ngày cộng bù, tính theo giờ Việt Nam';
comment on column mentor_sessions.status is 'wait đang chờ, call đang gọi, in trong phòng, done xong, skip bị bỏ lượt, left đã rời, credit trung tâm cộng bù';
comment on column mentor_sessions.room_code is 'Phòng, vd p1. Lần cộng bù thì trống';
comment on column mentor_sessions.data is 'Lượt gặp: câu hỏi, đồng hồ lượt, nhận xét của Mentor. Lần cộng bù: số buổi, lý do, ai cộng';
comment on column mentor_sessions.created_at is 'Lúc xếp hàng, hoặc lúc cộng bù';
comment on column mentor_sessions.credited_session_id is 'Lần cộng bù này bù cho lượt gặp nào. Trống là cộng tay, hoặc dòng này là lượt gặp';
