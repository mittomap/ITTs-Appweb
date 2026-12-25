-- Phiên bản 3 (25/12/2026): database tự biết mình đang ở phiên bản nào, và giữ khóa, bài học luôn đi cùng nhau.

-- Sổ nâng cấp: số phiên bản, mất bao lâu, bản app nào chạy. Các phiên bản đã chạy trước đó lấy số từ tên file
alter table app_migrations add column so int generated always as (left(name, 3)::int) stored;
alter table app_migrations add column ms int;
alter table app_migrations add column app_v text not null default '';
create unique index app_migrations_so on app_migrations (so);

-- Bài học phải thuộc một khóa đang có; xóa khóa thì bài đi theo. Kiểm lúc kết thúc giao dịch vì một lượt xuất bản ghi nhiều bảng
-- Bài không còn khóa nào (nếu có) chép sang app_lessons_mo_coi rồi mới bỏ, để còn lấy lại được
create table app_lessons_mo_coi as select *, now() as luc from app_lessons l where not exists (select 1 from app_courses c where c.id = l.course_id);
delete from app_lessons l where not exists (select 1 from app_courses c where c.id = l.course_id);
alter table app_lessons add constraint app_lessons_khoa foreign key (course_id) references app_courses (id) on delete cascade deferrable initially deferred;
