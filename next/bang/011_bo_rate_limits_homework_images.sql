-- Phiên bản 11 (28/12/2026): bỏ hai bảng rate_limits, homework_images.
--   rate_limits: sai mật khẩu học viên đếm ngay ở accounts, sai mật khẩu quản trị và mã Mentor đếm ở mentor_desk;
--     gửi dồn thì đếm thẳng số dòng vừa gửi ở homework, exam_registrations, accounts. Các bộ đếm đang chạy về 0 (chỉ có hạn dưới 7 giờ).
--   homework_images → homework.images: danh sách ảnh theo đúng thứ tự.

alter table accounts add column failed_logins jsonb not null default '{}';
comment on column accounts.failed_logins is 'Số lần sai mật khẩu trong một giờ, theo từng mạng. Trống là không ai đang gõ sai';
create index accounts_created_at_idx on accounts (created_at);

alter table mentor_desk add column failed_logins jsonb not null default '{}';
comment on column mentor_desk.failed_logins is 'Mạng nào đang thử sai mật khẩu quản trị, mã Mentor trong 10 phút';

alter table homework add column images bytea[] not null default '{}';
comment on column homework.images is 'Ảnh bài nộp theo thứ tự, tối đa 3 ảnh. Danh sách bài không đọc cột này';
-- Thiếu ảnh giữa chừng thì để trống đúng chỗ, ảnh sau không nhảy lên
update homework h set images = (select array_agg(i.image order by n) from generate_series(0, (select max(sort_order) from homework_images where homework_id = h.id)) n left join homework_images i on i.homework_id = h.id and i.sort_order = n)
  where exists (select 1 from homework_images i where i.homework_id = h.id);
do $$ begin
  if (select count(*) from homework_images) <> (select coalesce(sum((select count(x) from unnest(images) x)), 0) from homework) then raise exception 'chép thiếu ảnh bài nộp'; end if;
end $$;

drop table homework_images;
drop table rate_limits;
