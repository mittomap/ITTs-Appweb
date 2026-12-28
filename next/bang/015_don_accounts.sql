-- Phiên bản 15 (28/12/2026): bỏ bốn cột data, temp_password_issued_at, temp_password_used_at, failed_logins của accounts.
--   data → learning_records: mỗi bài học, mỗi đề, mỗi câu sai, mỗi khóa đã mua một dòng. Bước này chép nguyên gói thành một dòng record_type = 'raw';
--     npm run tach-ho-so (Vercel tự gọi ngay sau) chẻ ra từng dòng. Dòng chưa chẻ thì app vẫn đọc được bình thường.
--   Mật khẩu tạm: không còn hạn dùng. Mật khẩu tạm đã quá 24 giờ thì xóa luôn, không để dùng lại được.
--   failed_logins: bỏ.
lock table accounts in access exclusive mode;

create table learning_records (
  id uuid primary key default gen_random_uuid(),
  account_id uuid not null references accounts(id) on delete cascade,
  record_type text not null,
  record_code text not null,
  sort_order int not null default 0,
  is_done boolean,
  correct_count numeric,
  total_count numeric,
  score numeric,
  last_activity_at timestamptz,
  state json not null,
  updated_at timestamptz not null default now(),
  unique (account_id, record_type, record_code)
);
insert into learning_records (account_id, record_type, record_code, state, updated_at) select id, 'raw', '*', data, updated_at from accounts;

update accounts set temp_password_hash = '' where temp_password_hash <> '' and (temp_password_issued_at is null or temp_password_issued_at < now() - interval '1 day');
alter table accounts drop column data, drop column temp_password_issued_at, drop column temp_password_used_at, drop column failed_logins;

comment on column accounts.temp_password_hash is 'Mật khẩu tạm trung tâm cấp lại, đã băm, chưa ai dùng. Dùng một lần thì thành mật khẩu chính. Trống là không có';
comment on table learning_records is 'Dữ liệu học của học viên: mỗi bài học, đề đã làm, câu sai, khóa đã mua, cài đặt là một dòng';
comment on column learning_records.id is 'Khóa chính, uuid máy chủ tự sinh';
comment on column learning_records.account_id is 'Của tài khoản nào';
comment on column learning_records.record_type is 'lesson bài học, test_result lượt làm đề, test_answer bài làm gần nhất của một đề, mixed_test đề Tổng hợp, mock_exam bài Thi thử đang mở, practice_mistake câu sai Luyện tập, mock_mistake câu sai Thi thử, owned_course khóa đã mua, purchase đơn đã xong, setting mục khác của app, store ô lưu riêng trên máy, raw gói chưa chẻ được';
comment on column learning_records.record_code is 'Mã bài, mã đề, mã câu, mã khóa, tên mục. Không trùng trong cùng tài khoản và loại';
comment on column learning_records.sort_order is 'Thứ tự trong gói app gửi lên';
comment on column learning_records.is_done is 'Bài đã xong, câu sai đã làm lại đúng. Trống khi loại dòng không có ý này';
comment on column learning_records.correct_count is 'Số câu đúng, có số lẻ khi đúng một phần';
comment on column learning_records.total_count is 'Tổng số câu đã chấm';
comment on column learning_records.score is 'Điểm quy về thang 10';
comment on column learning_records.last_activity_at is 'Lần học, lần làm gần nhất';
comment on column learning_records.state is 'Chi tiết của riêng dòng này, app gửi sao giữ vậy: đáp án từng câu, đang ở phần mấy';
comment on column learning_records.updated_at is 'Lần dòng này đổi gần nhất';
