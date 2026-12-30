-- Phiên bản 19 (30/12/2026): máy chủ tự kiểm học viên có gói Mentor hay không, không tin số app gửi lên.
--   Lượt gặp, câu hỏi, lượt cộng bù nối với tài khoản (trước chỉ có learner_key ẩn danh). Đơn học viên mua từ nay cũng ghi account_id.
alter table mentor_sessions add column account_id uuid references accounts(id) on delete set null;
alter table mentor_questions add column account_id uuid references accounts(id) on delete set null;
alter table orders add column opened_at timestamptz;
create index mentor_sessions_account_idx on mentor_sessions (account_id) where account_id is not null;
create index mentor_questions_account_idx on mentor_questions (account_id) where account_id is not null;
comment on column mentor_sessions.account_id is 'Của tài khoản nào. Trống là lượt trước khi bật Đang bán thật';
comment on column mentor_questions.account_id is 'Của tài khoản nào. Trống là câu hỏi trước khi bật Đang bán thật';
comment on column orders.opened_at is 'Lúc app học viên thấy đơn đã nhận tiền và mở gói. Hạn Mentor tính từ đây, trống thì từ processed_at';
